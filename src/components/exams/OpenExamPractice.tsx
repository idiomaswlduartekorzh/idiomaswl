'use client';

import { createContext, useContext, useId, useState, type ReactNode } from 'react';
import { sendExamEmailCode, confirmExamEmailCode } from '@/lib/actions/verifyExamEmail';
import { isPlausibleEmail } from '@/lib/leads/contact';

const OpenExamContext = createContext(false);

export function OpenExamPractice({ children }: { children: ReactNode }) {
  return <OpenExamContext.Provider value>{children}</OpenExamContext.Provider>;
}

export function useOpenExamPractice() {
  return useContext(OpenExamContext);
}

export function ExamEmailVerification({ exam, mockId, email }: { exam: string; mockId: string; email: string }) {
  const open = useOpenExamPractice();
  const inputId = useId();
  const [sentTo, setSentTo] = useState('');
  const [verified, setVerified] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const address = email.trim().toLowerCase();
  if (!open) return null;

  async function send() {
    setBusy(true);
    setMessage('');
    try {
      const result = await sendExamEmailCode({ exam, mockId, email: address });
      if (result.ok) {
        setSentTo(address);
        setCode('');
        setMessage('Enviamos un código. Revisa también la carpeta de correo no deseado.');
      } else setMessage(result.error ?? 'No pudimos enviar el código.');
    } catch {
      setMessage('Se interrumpió la conexión. Intenta nuevamente.');
    } finally {
      setBusy(false);
    }
  }

  async function confirm() {
    setBusy(true);
    setMessage('');
    try {
      const result = await confirmExamEmailCode({ exam, mockId, email: address, code });
      if (result.ok) setVerified(address);
      else setMessage(result.error ?? 'No pudimos confirmar el código.');
    } catch {
      setMessage('Se interrumpió la conexión. Intenta nuevamente.');
    } finally {
      setBusy(false);
    }
  }

  if (verified && verified === address) return <p role="status">Correo confirmado.</p>;

  return <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
    {sentTo !== address || !sentTo
      ? <button type="button" className="btn btn-sm btn-ghost" onClick={() => void send()} disabled={busy || !isPlausibleEmail(address)}>
          {busy ? 'Enviando…' : 'Enviar código al correo'}
        </button>
      : <>
          <label htmlFor={inputId}>Código de confirmación</label>
          <input id={inputId} type="text" autoComplete="one-time-code" inputMode="numeric" maxLength={6}
            value={code} onChange={event => setCode(event.target.value.replace(/\D/g, ''))} />
          <button type="button" className="btn btn-sm" onClick={() => void confirm()} disabled={busy || code.length !== 6}>Confirmar correo</button>
          <button type="button" className="btn btn-sm btn-ghost" onClick={() => void send()} disabled={busy}>Reenviar código</button>
        </>}
    {message && <small role="status">{message}</small>}
  </div>;
}
