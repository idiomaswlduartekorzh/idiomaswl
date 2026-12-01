import { accessibleCourseOrder,reconcileCoursePayment } from '@/lib/course-pricing/payments.server';
import {json,readBody,sameOrigin,validOrderId} from '@/lib/course-pricing/http.server';
export const runtime='nodejs';
export async function POST(request:Request,{params}:{params:Promise<{orderId:string}>}) {
  if(!sameOrigin(request))return json({message:'Solicitud no permitida.'},403);
  const {orderId}=await params;if(!validOrderId(orderId))return json({message:'Inscripción no encontrada.'},404);
  let id;try{id=(await readBody(request)).transactionId;}catch{return json({message:'Transacción inválida.'},400);}
  if(typeof id!=='string'||!/^[A-Za-z0-9_-]{6,120}$/.test(id))return json({message:'Transacción inválida.'},400);
  try {
    const order = await accessibleCourseOrder(orderId,request);
    if(!order || order.renewal_payment_method === 'bre_b')return json({message:'Inscripción no encontrada.'},404);
    await reconcileCoursePayment(id,{ expectedOrderId: orderId });return json({saved:true});
  }catch(error){
    const code=error instanceof Error?error.message:'course_payment_verification_failed';
    console.error('[course-orders] payment verification failed',{orderId,code});
    if(code==='payment_order_mismatch' || code==='invalid_provider_payment')return json({message:'La transacción no corresponde a esta orden.'},409);
    if(code==='course_fulfillment_pending')return json({saved:true,fulfillmentPending:true},202);
    return json({message:'Tu pago está en verificación. No vuelvas a pagar; conservamos tu inscripción para revisarlo.'},503);
  }
}
