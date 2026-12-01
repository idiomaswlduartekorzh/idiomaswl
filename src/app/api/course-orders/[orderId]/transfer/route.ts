import { accessibleCourseOrder } from '@/lib/course-pricing/payments.server';
import { bankTransferQr, reportBankTransfer } from '@/lib/course-pricing/bank-transfer.server';
import { json, sameOrigin, validOrderId } from '@/lib/course-pricing/http.server';

export const runtime = 'nodejs';
type Context = { params: Promise<{ orderId: string }> };

async function bankOrder(request: Request, context: Context) {
  const { orderId } = await context.params;
  return validOrderId(orderId) ? accessibleCourseOrder(orderId, request) : null;
}

export async function GET(request: Request, context: Context) {
  try {
    const order = await bankOrder(request, context);
    if (order?.renewal_payment_method !== 'bre_b' || Date.parse(order.expires_at) <= Date.now()) {
      return json({ message: 'Transferencia no encontrada.' }, 404);
    }
    const qr = await bankTransferQr();
    if (!qr) return json({ message: 'QR no disponible.' }, 404);
    return new Response(qr, { headers: {
      'Content-Type': 'image/png', 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff',
    } });
  } catch { return json({ message: 'No podemos cargar el QR en este momento.' }, 503); }
}

export async function POST(request: Request, context: Context) {
  if (!sameOrigin(request)) return json({ message: 'Solicitud no permitida.' }, 403);
  try {
    const order = await bankOrder(request, context);
    if (order?.renewal_payment_method !== 'bre_b') return json({ message: 'Transferencia no encontrada.' }, 404);
    if (!await reportBankTransfer(order.id)) {
      return json({ message: 'La ventana de pago venció. Escríbenos para revisar tu transferencia.' }, 409);
    }
    return json({ reported: true });
  } catch { return json({ message: 'No pudimos registrar el aviso. Intenta nuevamente.' }, 503); }
}
