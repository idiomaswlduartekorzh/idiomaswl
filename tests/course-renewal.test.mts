import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SELECTION, PLANS } from '../src/lib/course-pricing/catalog.ts';
import { parseRenewalLookup, parseRenewalSigner, renewalQuote, RENEWAL_LEGAL_SNAPSHOT } from '../src/lib/course-pricing/renewal.ts';

test('name, email and Colombian or international phone can each find a paid course', () => {
  assert.deepEqual(parseRenewalLookup({ name: '  María   Lozano ' }), { name: 'María Lozano', email: null, phone: null });
  assert.deepEqual(parseRenewalLookup({ email: ' ESTUDIANTE@EXAMPLE.COM ' }), { name: null, email: 'estudiante@example.com', phone: null });
  assert.deepEqual(parseRenewalLookup({ phone: '300 234 0101' }), { name: null, email: null, phone: '573002340101' });
  assert.deepEqual(parseRenewalLookup({ phone: '+33 123 45 67 89' }), { name: null, email: null, phone: '33123456789' });
  assert.equal(parseRenewalLookup({}), null);
  assert.equal(parseRenewalLookup({ email: 'not an email' }), null);
  assert.equal(parseRenewalLookup({ phone: 573002340101 }), null);
  assert.equal(parseRenewalSigner('<script>'), null);
});

test('renewal quotes use only the current cycle price for the verified plan and exam objective', () => {
  for (const plan of PLANS) {
    const quote = renewalQuote({ ...DEFAULT_SELECTION, plan: plan.id, objective: 'IELTS Academic' });
    assert.equal(quote.amountInCents, plan.price * 100);
    assert.equal(quote.classes, plan.weekly * 4);
    assert.equal(quote.objective, 'IELTS Academic');
  }
  assert.equal(renewalQuote(DEFAULT_SELECTION, 49500000).amountInCents, 49500000);
  assert.throws(() => renewalQuote({ ...DEFAULT_SELECTION, plan: 'invented' }));
  const orderTerms = JSON.parse(RENEWAL_LEGAL_SNAPSHOT);
  assert.match(orderTerms.sections[1].text, /sin tarifa de inscripción ni un nuevo cobro de plataforma/);
});
