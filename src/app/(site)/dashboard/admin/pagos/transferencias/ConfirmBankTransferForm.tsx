'use client';

import { useActionState } from 'react';
import { confirmBankTransfer } from './actions';
import styles from '../payments.module.css';

export default function ConfirmBankTransferForm({ orderId }: { orderId: string }) {
  const [state, action, pending] = useActionState(confirmBankTransfer, { ok: false, message: '' });
  return <form action={action} className={styles.bankAdminForm}>
    <input type="hidden" name="order" value={orderId} />
    <label>Referencia bancaria<input name="bankReference" required minLength={4} maxLength={80} /></label>
    <label>Valor abonado en COP<input name="received" inputMode="decimal" required maxLength={12} /></label>
    <label className={styles.bankStatementCheck}>
      <input type="checkbox" name="verifiedBankStatement" required />
      Verifiqué la referencia y el abono en el extracto bancario.
    </label>
    <button className={styles.primaryButton} type="submit" disabled={pending || state.ok}>
      {pending ? 'Confirmando…' : 'Confirmar abono'}
    </button>
    {state.message && <p role="status">{state.message}</p>}
  </form>;
}
