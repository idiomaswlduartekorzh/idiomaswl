import 'server-only';

import { createHash, createHmac, randomInt, randomUUID, timingSafeEqual } from 'node:crypto';
import { createAdminClient } from '@/lib/supabase/admin';
import { getWompiServerConfig } from '@/lib/wompi/server';
import { CATALOG_VERSION, type Selection } from './catalog';
import { sendCourseEmail } from './email.server';
import { courseOrderAccessHash, courseOrderCookie } from './payments.server';
import { parseRenewalLookup, renewalQuote, RENEWAL_LEGAL_SNAPSHOT, RENEWAL_TERMS_VERSION, RENEWAL_PRIVACY_VERSION } from './renewal';

function renewalEnvironment() {
  const { environment } = getWompiServerConfig();
  if (process.env.VERCEL_ENV !== 'production' && environment === 'production') {
    throw new Error('production_disabled_outside_production');
  }
  return environment;
}

function digest(scope: string, value: string) {
  const secret = process.env.COURSE_ORDER_ACCESS_SECRET;
  if (!secret || secret.length < 32) throw new Error('course_access_not_configured');
  return createHmac('sha256', secret).update(`renewal:${scope}:${value}`).digest('hex');
}

function codeHash(challengeId: string, code: string) {
  return digest('code', `${challengeId}:${code}`);
}

export async function requestRenewal(input: NonNullable<ReturnType<typeof parseRenewalLookup>>, request: Request) {
  const id = randomUUID();
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  const requester = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const { data, error } = await createAdminClient().rpc('request_course_renewal', {
    p_id: id, p_environment: renewalEnvironment(), p_hash: codeHash(id, code), p_requester: digest('requester', requester),
    p_email: input.email, p_phone: input.phone, p_name: input.name,
  }).abortSignal(AbortSignal.timeout(8000));
  if (error) throw new Error(error.message.includes('renewal_rate_limit') ? 'renewal_rate_limit' : 'renewal_lookup_failed');
  return { id, code, recipient: typeof data === 'string' ? data : null };
}

export function sendRenewalCode(recipient: string, code: string, id: string) {
  return sendCourseEmail({
    to: recipient,
    subject: 'Tu código de renovación · WeLearn',
    idempotencyKey: `course-renewal-code/${id}`,
    html: `<h1>Renueva tus clases de WeLearn</h1><p>Ingresa este código en la página de renovación:</p><p style="font-size: 28px; letter-spacing: 0.2em"><strong>${code}</strong></p><p>El código vence en 15 minutos. Si no lo solicitaste, puedes ignorar este mensaje.</p>`,
  });
}

export async function verifyRenewal(id: string, code: string) {
  const { data, error } = await createAdminClient().rpc('verify_course_renewal', {
    p_id: id, p_environment: renewalEnvironment(), p_hash: codeHash(id, code),
  }).abortSignal(AbortSignal.timeout(8000));
  if (error) throw new Error('renewal_verification_failed');
  return data ? { selection: data as Selection, quote: renewalQuote(data as Selection) } : null;
}

export function renewalProofCookie(id: string) {
  const secure = process.env.VERCEL_ENV === 'production' ? '; Secure' : '';
  return `wl_course_renewal=${digest('proof', id)}; Path=/api/course-renewals; HttpOnly; SameSite=Strict; Max-Age=1200${secure}`;
}

export function hasRenewalProof(id: string, request: Request) {
  const proof = request.headers.get('cookie')?.match(/(?:^|;\s*)wl_course_renewal=([a-f0-9]{64})(?:;|$)/)?.[1];
  return !!proof && timingSafeEqual(Buffer.from(proof, 'hex'), Buffer.from(digest('proof', id), 'hex'));
}

export async function prepareRenewal(input: { id: string; selection: Selection; amountInCents: number; signer: string }) {
  const quote = renewalQuote(input.selection);
  if (quote.amountInCents !== input.amountInCents) throw new Error('renewal_quote_changed');
  const snapshot = RENEWAL_LEGAL_SNAPSHOT;
  const { data, error } = await createAdminClient().rpc('prepare_course_renewal', {
    p_id: input.id, p_environment: renewalEnvironment(), p_access_hash: courseOrderAccessHash(input.id),
    p_offer: CATALOG_VERSION, p_selection: input.selection, p_amount: quote.amountInCents, p_classes: quote.classes,
    p_terms: RENEWAL_TERMS_VERSION, p_acceptance: {
      termsVersion: RENEWAL_TERMS_VERSION, privacyVersion: RENEWAL_PRIVACY_VERSION,
      adultConfirmed: true, termsReviewed: true, signedBy: input.signer, signatureMethod: 'typed-full-name',
      snapshot, sha256: createHash('sha256').update(snapshot).digest('hex'),
    },
  }).abortSignal(AbortSignal.timeout(10000));
  if (error) {
    const known = ['renewal_verification_required', 'renewal_source_changed', 'renewal_quote_changed', 'open_order_exists', 'renewal_payment_review']
      .find(code => error.message.includes(code));
    throw new Error(known ?? 'renewal_storage_unavailable');
  }
  if (!data || Number(data.amount_in_cents) !== quote.amountInCents || data.terms_version !== RENEWAL_TERMS_VERSION ||
      Number(data.enrollment_fee_in_cents) !== 0 || Number(data.platform_fee_in_cents) !== 0 ||
      data.access_token_hash !== courseOrderAccessHash(data.idempotency_key)) {
    throw new Error('renewal_quote_changed');
  }
  return { orderId: data.id as string, cookie: courseOrderCookie(data.id, data.idempotency_key) };
}
