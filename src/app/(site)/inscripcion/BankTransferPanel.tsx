'use client';

import Image from 'next/image';
import { useState } from 'react';
import { formatCOP } from '@/lib/course-pricing/catalog';
import styles from './course-order.module.css';

export default function BankTransferPanel({ orderId, reference, amountInCents, details, reported, demo, onReport }: {
  orderId: string;
  reference: string;
  amountInCents: number;
  details: { key: string; demo: boolean } | null;
  reported: boolean;
  demo: boolean;
  onReport: () => void;
}) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const amount = `${formatCOP(amountInCents / 100)} COP`;
  const qr = `/api/course-orders/${encodeURIComponent(orderId)}/transfer`;
  const whatsapp = 'https://wa.me/573005004253?text=' + encodeURIComponent(
    `Hola, hice una transferencia por Bre-B para mi renovación de WeLearn por ${amount}. Referencia de la orden: ${reference}. Adjunto el comprobante.`,
  );

  async function report() {
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(qr, { method: 'POST' });
      if (!response.ok) throw new Error((await response.json()).message);
      onReport();
      if (!demo) window.location.assign(whatsapp);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No pudimos guardar el aviso.');
    } finally {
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

  if (reported) return <div className={styles.transferPanel}>
    <p>{demo ? 'Aviso de prueba registrado.' : 'Envía el comprobante por WhatsApp. WeLearn revisará el abono para confirmar tu renovación.'}</p>
    {!demo && <a href={whatsapp} className={styles.support}>Enviar comprobante</a>}
  </div>;

  if (!details) return <p>Escríbenos para consultar los datos de transferencia de esta orden.</p>;

  return <section className={styles.transferPanel} aria-label="Transferencia por Bre-B">
    <h2>Transferencia por Bre-B</h2>
    <p>{demo ? 'Prueba local con llave ficticia.' : <>Escanea el QR o ingresa la llave desde la sección Bre-B de tu banco. Transfiere <strong>{amount}</strong>.</>}</p>
    {!demo && <a href={qr} target="_blank" rel="noopener noreferrer" aria-label="Abrir QR de Bancolombia a tamaño completo">
      <Image className={styles.bankQr} src={qr} alt="QR Bre-B de Bancolombia para transferir" width={880} height={1569} unoptimized />
    </a>}
    <div className={styles.bankKey}>
      <span>Llave Bre-B</span><code>{details.key}</code>
      <button type="button" className={styles.bankCopy} onClick={copyKey}>Copiar llave</button>
    </div>
    <button type="button" className={styles.primary} disabled={busy} onClick={report}>
      {busy ? 'Registrando…' : demo ? 'Simular envío del comprobante' : 'Ya transferí · enviar comprobante'}
      <span aria-hidden="true">→</span>
    </button>
    {message && <p className={styles.message} role="status">{message}</p>}
  </section>;
}
