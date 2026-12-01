import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireOwnerAdmin } from '@/lib/auth/require-admin.server';
import { formatCOP, PLANS } from '@/lib/course-pricing/catalog';
import { createAdminClient } from '@/lib/supabase/admin';
import ConfirmBankTransferForm from './ConfirmBankTransferForm';
import styles from '../payments.module.css';

export const metadata: Metadata = { title: 'Transferencias de renovación · WeLearn', robots: { index: false, follow: false } };

export default async function RenewalTransfersPage() {
  try { await requireOwnerAdmin(); }
  catch { redirect('/dashboard/admin/pagos'); }

  const { data, error } = await createAdminClient().from('course_renewal_transfers')
    .select('order_id,reported_at,course_orders!inner(reference,amount_in_cents,selection,contact)')
    .is('confirmed_at', null).is('withdrawn_at', null).eq('course_orders.environment', 'production').order('reported_at', { ascending: true }).limit(100);
  const transfers = (data ?? []).flatMap(row => {
    const order = Array.isArray(row.course_orders) ? row.course_orders[0] : row.course_orders;
    return order ? [{ ...row, order }] : [];
  });

  return <div className={styles.bankAdmin}>
    <Link href="/dashboard/admin/pagos">Volver a pagos</Link>
    <h1>Transferencias de renovación</h1>
    <p>Revisa el comprobante de WhatsApp y confirma la referencia y el valor que aparecen abonados en el banco.</p>
    {error && <p role="alert">No pudimos consultar las transferencias.</p>}
    {!error && !transfers.length && <p>No hay transferencias pendientes de confirmación.</p>}
    {transfers.map(({ order_id: id, reported_at: reportedAt, order }) => <section className={styles.bankAdminOrder} key={id}>
      <h2>{order.contact?.studentName || 'Renovación'} · {formatCOP(Number(order.amount_in_cents) / 100)} COP</h2>
      <p>{PLANS.find(plan => plan.id === order.selection?.plan)?.name} · {new Date(reportedAt).toLocaleString('es-CO', { timeZone: 'America/Bogota' })}</p>
      <p>Orden <code>{order.reference}</code></p>
      <ConfirmBankTransferForm orderId={id} />
    </section>)}
  </div>;
}
