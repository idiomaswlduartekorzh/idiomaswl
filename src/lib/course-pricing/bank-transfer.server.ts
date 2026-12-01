import 'server-only';

import { readFile } from 'node:fs/promises';

import { createAdminClient } from '@/lib/supabase/admin';

const BUCKET = 'welearn-renewal-transfer';

export async function bankTransferDetails() {
  if (process.env.VERCEL_ENV !== 'production') {
    return process.env.COURSE_RENEWAL_BANK_DEMO === 'true'
      ? { key: '@welearn-prueba', demo: true, originalQr: !!process.env.COURSE_RENEWAL_BANK_DEMO_QR_PATH }
      : null;
  }
  const { data } = await createAdminClient().storage.from(BUCKET).download('details.json', {}, { signal: AbortSignal.timeout(5000) });
  if (!data) return null;
  try {
    const value = JSON.parse(await data.text()) as { key?: unknown };
    return typeof value.key === 'string' && /^@[a-z0-9]{3,39}$/i.test(value.key)
      ? { key: value.key, demo: false }
      : null;
  } catch { return null; }
}

export async function bankTransferQr() {
  if (process.env.VERCEL_ENV !== 'production') {
    const path = process.env.COURSE_RENEWAL_BANK_DEMO_QR_PATH;
    if (process.env.COURSE_RENEWAL_BANK_DEMO !== 'true' || !path) return null;
    return new Blob([new Uint8Array(await readFile(path))], { type: 'image/png' });
  }
  const { data } = await createAdminClient().storage.from(BUCKET).download('bre-b.png', {}, { signal: AbortSignal.timeout(8000) });
  return data;
}

export async function getBankTransferNotice(orderId: string) {
  const { data, error } = await createAdminClient().from('course_renewal_transfers')
    .select('reported_at').eq('order_id', orderId).is('withdrawn_at', null).abortSignal(AbortSignal.timeout(8000)).maybeSingle();
  if (error) throw new Error('bank_transfer_storage_unavailable');
  return data;
}

export async function reportBankTransfer(orderId: string) {
  const { data, error } = await createAdminClient().rpc('report_course_renewal_transfer', {
    p_order: orderId,
  }).abortSignal(AbortSignal.timeout(8000));
  if (error) throw new Error('bank_transfer_storage_unavailable');
  return data === true;
}


export async function cancelUnpaidBankTransfer(orderId: string) {
  const { data, error } = await createAdminClient().rpc('cancel_unpaid_renewal_transfer', {
    p_order: orderId,
  }).abortSignal(AbortSignal.timeout(8000));
  if (error) throw new Error('bank_transfer_storage_unavailable');
  return data === true;
}
