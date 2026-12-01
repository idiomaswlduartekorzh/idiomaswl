import { accessibleCourseOrder, canCancelBankOrder, courseOrderState } from '@/lib/course-pricing/payments.server';
import { bankTransferDetails, getBankTransferNotice } from '@/lib/course-pricing/bank-transfer.server';
import { json, validOrderId } from '@/lib/course-pricing/http.server';
export const runtime='nodejs';
export async function GET(request:Request,{params}:{params:Promise<{orderId:string}>}) {
  const {orderId}=await params;if(!validOrderId(orderId))return json({message:'Inscripción no encontrada.'},404);
  try {
    const order=await accessibleCourseOrder(orderId,request);if(!order)return json({message:'Inscripción no encontrada.'},404);
    const state=await courseOrderState(orderId);
    const bank = order.renewal_payment_method === 'bre_b';
    const expiresInMs = Math.max(0, Date.parse(order.expires_at) - Date.now());
    let status = state.status;
    let transfer = null;
    let canCancelTransfer = false;
    if (bank && status === 'created') {
      const reported = await getBankTransferNotice(orderId);
      if (reported) status = 'transfer_review';
      else if (order.renewal_cancelled_at) status = 'cancelled';
      else if (expiresInMs === 0) status = 'expired';
      else transfer = await bankTransferDetails();
      if (status === 'created' || status === 'transfer_review') {
        canCancelTransfer = await canCancelBankOrder(order, request, !!reported);
      }
    } else if (!bank && (status === 'created' || status === 'not_completed') && expiresInMs === 0) {
      status = 'expired';
    }
    return json({order:{id:order.id,reference:order.reference,selection:order.selection,amountInCents:order.amount_in_cents,enrollmentFeeInCents:order.enrollment_fee_in_cents??0,platformFeeInCents:order.platform_fee_in_cents??0,feeReason:order.enrollment_fee_reason??null,platformFeeReason:order.platform_fee_reason??null,classes:order.classes,sessions:order.sessions,createdAt:order.created_at,expiresAt:order.expires_at,expiresInMs,acceptedAt:order.contact?.acceptance?.acceptedAt??order.created_at,signedBy:order.contact?.acceptance?.signedBy??null,termsVersion:order.terms_version,legalSnapshot:order.contact?.acceptance?.snapshot??null,paymentMethod:bank?'bre_b':'wompi'},status,transfer,canCancelTransfer,transferDemo:bank && process.env.VERCEL_ENV!=='production'});
  }catch{return json({message:'No podemos consultar el pago ahora. No pagues de nuevo; vuelve a consultar en unos minutos.'},503);}
}
