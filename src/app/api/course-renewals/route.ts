import { after } from 'next/server';
import { json, readBody, sameOrigin, validOrderId } from '@/lib/course-pricing/http.server';
import { courseSalesEnabled } from '@/lib/course-pricing/release';
import { hasRenewalProof, prepareRenewal, renewalProofCookie, requestRenewal, sendRenewalCode, verifyRenewal } from '@/lib/course-pricing/renewal.server';
import { parseRenewalLookup, parseRenewalSigner, RENEWAL_TERMS_VERSION, RENEWAL_PRIVACY_VERSION } from '@/lib/course-pricing/renewal';
import type { Selection } from '@/lib/course-pricing/catalog';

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
    if (body.action === 'search') {
      const lookup = parseRenewalLookup(body);
      if (!lookup) return json({ message: 'Escribe al menos un dato válido de tu último pago.' }, 400);
      const { id, code, recipient } = await requestRenewal(lookup, request);
      if (recipient) after(async () => {
        try { await sendRenewalCode(recipient, code, id); }
        catch { console.error('[course-renewals] verification email failed'); }
      });
      return json({ challengeId: id }, 202);
    }

    const id = body.challengeId;
    if (typeof id !== 'string' || !validOrderId(id)) {
      return json({ message: 'Vuelve a buscar tu pago para solicitar un código.' }, 400);
    }

    if (body.action === 'verify') {
      if (typeof body.code !== 'string' || !/^\d{6}$/.test(body.code)) {
        return json({ message: 'Escribe los seis dígitos del código.' }, 400);
      }
      const result = await verifyRenewal(id, body.code);
      if (!result) return json({ message: 'El código es incorrecto, venció o agotaste los intentos. Revisa el correo o solicita otro código.' }, 403);
      return json(result, 200, { 'Set-Cookie': renewalProofCookie(id) });
    }

    if (body.action === 'confirm') {
      if (!hasRenewalProof(id, request)) return json({ message: 'Vuelve a verificar el código antes de pagar.' }, 403);
      const signer = parseRenewalSigner(body.signer);
      if (!signer || !body.selection || typeof body.selection !== 'object' || !Number.isSafeInteger(body.amountInCents) ||
          body.acceptedTerms !== RENEWAL_TERMS_VERSION || body.acceptedPrivacy !== RENEWAL_PRIVACY_VERSION || body.acceptedAdult !== true) {
        return json({ message: 'Confirma el plan, firma con tu nombre completo y acepta las condiciones.' }, 400);
      }
      const order = await prepareRenewal({ id, signer, selection: body.selection as Selection, amountInCents: body.amountInCents as number });
      return json({ orderId: order.orderId }, 201, { 'Set-Cookie': order.cookie });
    }
    return json({ message: 'Revisa los datos del formulario.' }, 400);
  } catch (error) {
    const code = error instanceof Error ? error.message : '';
    if (code === 'renewal_rate_limit') return json({ message: 'Hubo varios intentos. Espera un momento o escríbenos por WhatsApp.' }, 429);
    if (code === 'renewal_verification_required') return json({ message: 'La verificación venció. Solicita otro código para continuar.' }, 403);
    if (code === 'renewal_source_changed' || code === 'renewal_quote_changed') {
      return json({ message: 'El plan o el estado de pago cambió. Vuelve a buscar tu último pago.' }, 409);
    }
    if (code === 'open_order_exists' || code === 'renewal_payment_review') {
      return json({ message: 'Ya hay una orden abierta o un pago en revisión. Escríbenos por WhatsApp antes de pagar.' }, 409);
    }
    console.error('[course-renewals] request failed', { code });
    return json({ message: 'No pudimos completar la solicitud. Intenta de nuevo en unos minutos.' }, 503);
  }
}
