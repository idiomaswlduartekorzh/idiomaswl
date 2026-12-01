import { json, readBody, sameOrigin, validOrderId } from '@/lib/course-pricing/http.server';
import { courseSalesEnabled } from '@/lib/course-pricing/release';
import { hasRenewalProof, lookupRenewal, prepareRenewal, renewalProofCookie } from '@/lib/course-pricing/renewal.server';
import { parseRenewalLookup, parseRenewalSigner, RENEWAL_TERMS_VERSION, RENEWAL_PRIVACY_VERSION } from '@/lib/course-pricing/renewal';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ message: 'Solicitud no permitida.' }, 403);
  if (!courseSalesEnabled()) return json({ message: 'Las renovaciones están temporalmente fuera de servicio.' }, 503);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await readBody(request);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('invalid_body');
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ message: 'Revisa los datos del formulario.' }, 400);
  }

  try {
    if (body.action === 'lookup') {
      const lookup = parseRenewalLookup(body);
      if (!lookup?.name || !lookup.email || !lookup.phone) return json({ message: 'Escribe tu nombre completo, correo y teléfono.' }, 400);
      const found = await lookupRenewal(lookup, request);
      if (!found) return json({ message: 'Revisa que los datos sean los que usaste con WeLearn. Si necesitas ayuda para encontrar tu plan, escríbenos por WhatsApp.' }, 404);
      return json(found, 200, { 'Set-Cookie': renewalProofCookie(found.id) });
    }

    if (body.action !== 'checkout') {
      return json({ message: 'Actualizamos la renovación. Recarga la página para continuar.' }, 409);
    }

    const id = body.lookupId;
    if (typeof id !== 'string' || !validOrderId(id) || !hasRenewalProof(id, request)) {
      return json({ message: 'Vuelve a ingresar tus datos para continuar.' }, 403);
    }

    const signer = parseRenewalSigner(body.signer);
    const method = body.paymentMethod ?? 'wompi';
    if ((method !== 'wompi' && method !== 'bre_b') || !signer || !Number.isSafeInteger(body.amountInCents) || body.acceptedTerms !== RENEWAL_TERMS_VERSION ||
        body.acceptedPrivacy !== RENEWAL_PRIVACY_VERSION || body.acceptedAdult !== true ||
        (body.planId !== undefined && typeof body.planId !== 'string')) {
      return json({ message: 'Acepta las condiciones para continuar al pago.' }, 400);
    }

    const order = await prepareRenewal({
      id, signer, method, planId: body.planId as string | undefined,
      amountInCents: body.amountInCents as number, origin: request.headers.get('origin')!,
    });
    const response = json({ orderId: order.orderId, checkoutUrl: order.checkoutUrl }, 201, { 'Set-Cookie': order.cookie });
    if (order.cancellationCookie) response.headers.append('Set-Cookie', order.cancellationCookie);
    return response;
  } catch (error) {
    const code = error instanceof Error ? error.message : '';
    if (code === 'bank_transfer_unavailable') return json({ message: 'La transferencia está temporalmente fuera de servicio. Puedes pagar con Wompi.' }, 503);
    if (code === 'renewal_rate_limit') return json({ message: 'Hubo varios intentos. Espera un momento o escríbenos por WhatsApp.' }, 429);
    if (code === 'renewal_verification_required') return json({ message: 'La consulta venció. Vuelve a ingresar tus datos para continuar.' }, 403);
    if (code === 'renewal_source_changed' || code === 'renewal_quote_changed') {
      return json({ message: 'El plan o el precio cambió. Vuelve a ingresar tus datos para consultarlo.' }, 409);
    }
    if (code === 'open_order_exists') {
      return json({ message: 'Ya tienes una orden de renovación abierta. Consulta su vencimiento o estado. Si elegiste Bre-B por error y aún no transferiste, puedes cancelar desde esa orden.' }, 409);
    }
    if (code === 'renewal_payment_review') {
      return json({ message: 'Hay un pago pendiente de revisión. Escríbenos por WhatsApp para consultar el estado antes de volver a pagar.' }, 409);
    }
    console.error('[course-renewals] request failed', { code });
    return json({ message: 'No pudimos completar la solicitud. Intenta de nuevo en unos minutos.' }, 503);
  }
}
