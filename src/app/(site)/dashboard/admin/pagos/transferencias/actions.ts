'use server';

import { revalidatePath } from 'next/cache';
import { requireOwnerAdmin } from '@/lib/auth/require-admin.server';
import { fulfillPaidCourseOrder } from '@/lib/course-pricing/fulfillment.server';
import { validOrderId } from '@/lib/course-pricing/http.server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function confirmBankTransfer(
  _state: { ok: boolean; message: string },
  form: FormData,
): Promise<typeof _state> {
  let admin;
  try { admin = await requireOwnerAdmin(); }
  catch { return { ok: false, message: 'Esta operación requiere una cuenta de propietario.' }; }

  if (process.env.VERCEL_ENV !== 'production' || form.get('verifiedBankStatement') !== 'on') {
    return { ok: false, message: 'Confirma que verificaste el abono en el extracto bancario de producción.' };
  }

  const id = String(form.get('order') ?? '');
  const reference = String(form.get('bankReference') ?? '').trim().toUpperCase();
  const received = String(form.get('received') ?? '').trim().replace(',', '.');
  if (!validOrderId(id) || !/^[A-Z0-9][A-Z0-9./_-]{3,79}$/.test(reference) ||
      !/^\d{1,9}(\.\d{1,2})?$/.test(received) || Number(received) <= 0) {
    return { ok: false, message: 'Escribe la referencia bancaria y el valor que aparece abonado.' };
  }

  const { data, error } = await createAdminClient().rpc('confirm_course_renewal_transfer', {
    p_order: id, p_admin: admin.id, p_ref: reference, p_amount: Math.round(Number(received) * 100),
  }).abortSignal(AbortSignal.timeout(10000));
  if (error?.code === '23505') return { ok: false, message: 'Esa referencia bancaria ya se usó en otra orden.' };
  if (error?.message.includes('bank_amount_mismatch')) return { ok: false, message: 'El valor abonado debe coincidir con el total de la orden.' };
  if (error?.message.includes('bank_cycle_already_paid')) return { ok: false, message: 'El ciclo ya tiene otro pago en proceso o confirmado. Revisa ambos movimientos.' };
  if (error || data !== true) return { ok: false, message: 'No se pudo confirmar esta transferencia.' };

  try { await fulfillPaidCourseOrder(id); }
  catch { console.error('[course-renewals] bank transfer fulfillment queued'); }
  revalidatePath('/dashboard/admin/pagos/transferencias');
  revalidatePath('/dashboard/admin/pagos');
  return { ok: true, message: 'Transferencia confirmada y registrada en el historial de clases.' };
}
