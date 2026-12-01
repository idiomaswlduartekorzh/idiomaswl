'use client';

import Image from 'next/image';
import { useState } from 'react';
import { formatCOP } from '@/lib/course-pricing/catalog';
import styles from './course-order.module.css';

export default function BankTransferPanel({ orderId, reference, amountInCents, expiresAt, details, reported, closed, demo, canCancel, retryPath, isRenewal, onReport }: {
  orderId: string;
  reference: string;
  amountInCents: number;
  expiresAt: string;
  details: { key: string; demo: boolean; originalQr?: boolean } | null;
  reported: boolean;
  closed: boolean;
  demo: boolean;
  canCancel: boolean;
  retryPath: string;
  isRenewal: boolean;
  onReport: () => void;
}) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const amount = `${formatCOP(amountInCents / 100)} COP`;
  const transferUrl = `/api/course-orders/${encodeURIComponent(orderId)}/transfer`;
  const fakeQr = demo && !details?.originalQr;
  const qr = fakeQr ? '/images/welearn-renewal-demo-qr.png' : transferUrl;
  const expiry = new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Bogota',
  }).format(new Date(expiresAt));
  const purchase = isRenewal ? 'renovación' : 'inscripción';
  const whatsapp = 'https://wa.me/573005004253?text=' + encodeURIComponent(
    `Hola, hice una transferencia por Bre-B para mi ${purchase} de WeLearn por ${amount}. Referencia de la orden: ${reference}. Adjunto el comprobante.`,
  );

  async function report() {
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(transferUrl, { method: 'POST' });
      if (!response.ok) throw new Error((await response.json()).message);
      onReport();
      if (!demo) window.location.assign(whatsapp);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No pudimos guardar el aviso.');
    } finally {
      setBusy(false);
    }
  }

  async function cancel() {
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(transferUrl, { method: 'DELETE' });
      if (!response.ok) throw new Error((await response.json()).message);
      window.location.assign(retryPath);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No pudimos cancelar el intento.');
      setBusy(false);
    }
  }

  async function copyKey() {
    if (!details) return;
    try {
      await navigator.clipboard.writeText(details.key);
      setMessage('Llave copiada.');
    } catch { setMessage('Puedes seleccionar y copiar la llave que aparece arriba.'); }
  }

  const cancelOption = canCancel && <details className={styles.bankCancel}>
    <summary>← Volver y cambiar el pago</summary>
    <button type="button" className={styles.bankCopy} disabled={busy} onClick={cancel}>
      Aún no transferí · Cancelar y volver
    </button>
  </details>;

  const sendReceipt = <button type="button" className={styles.primary} disabled={busy} onClick={report}>
    {busy ? 'Registrando…' : demo ? 'Simular envío del comprobante' : 'Ya transferí · enviar comprobante'}
    <span aria-hidden="true">→</span>
  </button>;

  const feedback = message && <p className={styles.message} role="status">{message}</p>;

  if (reported) return <div className={styles.transferPanel}>
    <p>{demo ? 'Aviso de prueba registrado.' : `Envía el comprobante por WhatsApp. WeLearn revisará el abono para confirmar tu ${purchase}.`}</p>
    {!demo && <a href={whatsapp} className={styles.support}>Enviar comprobante</a>}
    {cancelOption}
    {feedback}
  </div>;

  if (closed) return <div className={styles.transferPanel}>
    <p>Si ya transferiste con esta orden, envía el comprobante para que WeLearn revise el abono.</p>
    {sendReceipt}
    {feedback}
  </div>;

  if (!details) return <p>Escríbenos para consultar los datos de transferencia de esta orden.</p>;

  return <section className={styles.transferPanel} aria-label="Transferencia por Bre-B">
    <h2>Transferencia por Bre-B</h2>
    <p>{fakeQr ? 'QR y llave ficticios para probar la pantalla.' : demo
      ? 'QR bancario original de WeLearn. Esta orden y su importe son de prueba.'
      : <>Escanea el QR o ingresa la llave desde la sección Bre-B de tu banco. Transfiere <strong>{amount}</strong>.</>}</p>
    <a href={qr} target="_blank" rel="noopener noreferrer">
      <Image className={styles.bankQr} src={qr} alt={fakeQr ? 'QR de prueba de WeLearn' : 'QR Bre-B de Bancolombia'}
        width={fakeQr ? 387 : 880} height={fakeQr ? 387 : 1569} unoptimized />
    </a>
    <p><small>Puedes iniciar el pago hasta el {expiry}, hora de Colombia.</small></p>
    {(!demo || fakeQr) && <div className={styles.bankKey}>
      <span>Llave Bre-B</span><code>{details.key}</code>
      <button type="button" className={styles.bankCopy} onClick={copyKey}>Copiar llave</button>
    </div>}
    {sendReceipt}
    {cancelOption}
    {feedback}
  </section>;
}
