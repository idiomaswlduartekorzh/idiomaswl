'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { formatCOP, type Selection } from '@/lib/course-pricing/catalog';
import { RENEWAL_TERMS, RENEWAL_TERMS_VERSION, RENEWAL_PRIVACY_VERSION, RENEWAL_PRIVACY_NOTICE, type renewalQuote } from '@/lib/course-pricing/renewal';
import receipt from '../inscripcion/course-order.module.css';
import styles from './renewal.module.css';

type Offer = { selection: Selection; quote: ReturnType<typeof renewalQuote> };
type Step = { kind: 'search' } | { kind: 'code'; id: string } | { kind: 'plan'; id: string; offer: Offer };
const supportUrl = 'https://wa.me/573005004253?text=' + encodeURIComponent('Hola, necesito ayuda con la renovación de mi plan en WeLearn.');

async function post<T>(body: Record<string, unknown>): Promise<T> {
  const response = await fetch('/api/course-renewals', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok) throw new Error(result?.message || 'No pudimos completar la solicitud. Intenta de nuevo.');
  return result as T;
}

export default function RenewalForm() {
  const [step, setStep] = useState<Step>({ kind: 'search' });
  const [lookup, setLookup] = useState({ name: '', email: '', phone: '' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const focusTarget = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step.kind !== 'search') focusTarget.current?.focus();
  }, [step.kind]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMessage('');
    try {
      if (step.kind === 'search') {
        const fields = { name: String(form.get('name')), email: String(form.get('email')), phone: String(form.get('phone')) };
        setLookup(fields);
        const { challengeId } = await post<{ challengeId: string }>({ action: 'search', ...fields });
        setStep({ kind: 'code', id: challengeId });
      } else if (step.kind === 'code') {
        const offer = await post<Offer>({ action: 'verify', challengeId: step.id, code: form.get('code') });
        setStep({ kind: 'plan', id: step.id, offer });
      } else {
        const { orderId } = await post<{ orderId: string }>({
          action: 'confirm',
          challengeId: step.id,
          selection: step.offer.selection,
          amountInCents: step.offer.quote.amountInCents,
          signer: form.get('signer'),
          acceptedTerms: form.has('terms') ? RENEWAL_TERMS_VERSION : null,
          acceptedPrivacy: form.has('privacy') ? RENEWAL_PRIVACY_VERSION : null,
          acceptedAdult: form.has('adult'),
        });
        window.location.assign('/inscripcion?orden=' + encodeURIComponent(orderId));
        return;
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Intenta de nuevo en unos minutos.');
    }
    setBusy(false);
  }

  const quote = step.kind === 'plan' ? step.offer.quote : null;

  return <div className={receipt.page}>
    <div className={receipt.shell}>
      <header className={receipt.heading}>
        <h1>Renueva tus clases</h1>
        <p className={receipt.courseName}>Continúa con tu plan por cuatro semanas más.</p>
      </header>
      <form className={`${receipt.receipt} ${styles.form}`} key={step.kind} onSubmit={submit} aria-busy={busy}>
        {step.kind === 'search' && <>
          <h2>Busca tu último pago</h2>
          <p className={styles.hint}>Escribe al menos uno de los datos que usaste al pagar.</p>
          <label className={styles.field}>Nombre completo
            <input name="name" autoComplete="name" maxLength={100} defaultValue={lookup.name} />
          </label>
          <label className={styles.field}>Correo electrónico
            <input type="email" name="email" autoComplete="email" maxLength={254} defaultValue={lookup.email} />
          </label>
          <label className={styles.field}>Teléfono o WhatsApp
            <input type="tel" name="phone" autoComplete="tel" maxLength={30} defaultValue={lookup.phone} />
          </label>
        </>}
        {step.kind === 'code' && <>
          <h2 ref={focusTarget} tabIndex={-1}>Verifica tu correo</h2>
          <p className={styles.hint}>Si encontramos un pago con esos datos, enviaremos un código al correo registrado en ese pago. Revisa también la carpeta de spam.</p>
          <label className={styles.field}>Código de seis dígitos
            <input className={styles.code} name="code" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required />
          </label>
        </>}
        {quote && <>
          <h2 ref={focusTarget} tabIndex={-1}>¿Sigues con el mismo plan?</h2>
          <p className={styles.hint}>Encontramos tu plan <strong>{quote.plan}</strong> de {quote.language} · {quote.objective}.</p>
          <dl className={`${receipt.breakdown} ${styles.breakdown}`}>
            <div><dt>Clases en cuatro semanas</dt><dd>{quote.classes}</dd></div>
            <div><dt>Inscripción</dt><dd>$0 COP</dd></div>
            <div className={styles.total}><dt>Total del ciclo</dt><dd>{formatCOP(quote.amountInCents / 100)} COP</dd></div>
          </dl>
          <details className={`${receipt.terms} ${styles.terms}`}>
            <summary>Leer las condiciones de renovación <span className={receipt.chevron} aria-hidden="true">⌄</span></summary>
            <div className={receipt.termsBody}>
              {RENEWAL_TERMS.map(section => <div key={section.title}>
                <h3>{section.title}</h3><p>{section.text}</p>
              </div>)}
            </div>
          </details>
          <label className={styles.field}>Firma con tu nombre completo
            <input name="signer" autoComplete="name" minLength={2} maxLength={100} required />
          </label>
          <label className={styles.check}><input type="checkbox" name="terms" required /> <span>Leí y acepto las condiciones de renovación.</span></label>
          <label className={styles.check}><input type="checkbox" name="adult" required /> <span>Soy mayor de edad y tengo autorización para contratar las clases.</span></label>
          <label className={styles.check}><input type="checkbox" name="privacy" required /> <span>{RENEWAL_PRIVACY_NOTICE}</span></label>
        </>}
        {message && <p className={styles.error} role="alert">{message}</p>}
        <button className={receipt.primary} type="submit" disabled={busy}>
          {busy ? 'Un momento…' : step.kind === 'search' ? 'Buscar mi pago' : step.kind === 'code' ? 'Ver mi plan' : 'Sí, renovar este plan'}
          <span aria-hidden="true">→</span>
        </button>
        {step.kind === 'plan' && <p className={styles.hint}>Pago único por este ciclo.</p>}
      </form>
      <nav className={receipt.footerActions} aria-label="Opciones de renovación">
        {step.kind !== 'search' && <button type="button" disabled={busy} onClick={() => { setMessage(''); setStep({ kind: 'search' }); }}>
          {step.kind === 'code' ? 'Cambiar datos o pedir otro código' : 'Buscar otro pago'}
        </button>}
        <a href={supportUrl} target="_blank" rel="noreferrer">{step.kind === 'plan' ? 'Quiero cambiar de plan' : 'Ayuda por WhatsApp'}</a>
      </nav>
    </div>
  </div>;
}
