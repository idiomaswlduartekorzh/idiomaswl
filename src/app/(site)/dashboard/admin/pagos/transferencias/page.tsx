import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireOwnerAdmin } from '@/lib/auth/require-admin.server';
import { formatCOP, PLANS } from '@/lib/course-pricing/catalog';
import { createAdminClient } from '@/lib/supabase/admin';
import ConfirmBankTransferForm from './ConfirmBankTransferForm';
import styles from '../payments.module.css';

export const metadata: Metadata = { title: 'Transferencias de clases · WeLearn', robots: { index: false, follow: false } };

export default async function CourseTransfersPage() {
  try { await requireOwnerAdmin(); }
  catch { redirect('/dashboard/admin/pagos'); }

  const db = createAdminClient();
  const [{ data, error }, reviews] = await Promise.all([
    db.from('course_renewal_transfers')
      .select('order_id,reported_at,course_orders!inner(reference,amount_in_cents,selection,contact)')
      .is('confirmed_at', null).is('withdrawn_at', null).eq('course_orders.environment', 'production')
      .order('reported_at', { ascending: true }).limit(100),
    db.from('course_coordination_jobs')
      .select('order_id,created_at,course_orders!inner(reference,amount_in_cents,renewal_payment_method)')
      .eq('kind', 'financial_review').neq('status', 'completed').eq('course_orders.environment', 'production')
      .order('created_at', { ascending: true }).limit(100),
  ]);
  const transfers = (data ?? []).flatMap(row => {
    const order = Array.isArray(row.course_orders) ? row.course_orders[0] : row.course_orders;
    return order ? [{ ...row, order }] : [];
  });

  return <div className={styles.bankAdmin}>
    <Link href="/dashboard/admin/pagos">Volver a pagos</Link>
    <h1>Transferencias de clases</h1>
    <p>Revisa el comprobante de WhatsApp y confirma la referencia y el valor que aparecen abonados en el banco.</p>
    {error && <p role="alert">No pudimos consultar las transferencias.</p>}
    {!error && !transfers.length && <p>No hay transferencias pendientes de confirmación.</p>}
    {transfers.map(({ order_id: id, reported_at: reportedAt, order }) => <section className={styles.bankAdminOrder} key={id}>
      <h2>{order.contact?.studentName || 'Orden de clases'} · {formatCOP(Number(order.amount_in_cents) / 100)} COP</h2>
      <p>{PLANS.find(plan => plan.id === order.selection?.plan)?.name} · {new Date(reportedAt).toLocaleString('es-CO', { timeZone: 'America/Bogota' })}</p>
      <p>Orden <code>{order.reference}</code></p>
      <ConfirmBankTransferForm orderId={id} />
    </section>)}
    <section aria-labelledby="payments-under-review">
      <h2 id="payments-under-review">Pagos de clases por revisar</h2>
      <p>Contrasta el movimiento con Wompi o el extracto bancario antes de coordinar clases o devolver un pago.</p>
      {reviews.error && <p role="alert">No pudimos consultar los pagos en revisión.</p>}
      {!reviews.error && !reviews.data?.length && <p>No hay pagos de clases en revisión.</p>}
      {reviews.data?.map(({ order_id: id, created_at: createdAt, course_orders: related }) => {
        const order = Array.isArray(related) ? related[0] : related;
        return order && <article key={id} className={styles.bankAdminOrder}>
          <h3>{formatCOP(Number(order.amount_in_cents) / 100)} COP · {order.renewal_payment_method === 'bre_b' ? 'Bre-B' : 'Wompi'}</h3>
          <p>Orden <code>{order.reference}</code> · {new Date(createdAt).toLocaleString('es-CO', { timeZone: 'America/Bogota' })}</p>
        </article>;
      })}
    </section>
  </div>;
}
