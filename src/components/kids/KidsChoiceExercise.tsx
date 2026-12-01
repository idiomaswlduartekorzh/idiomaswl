'use client';

import { useState } from 'react';
import styles from './KidsPractice.module.css';

type Props = {
  label: string;
  options: readonly string[];
  correctIndex: number;
  explanation: string;
  hint: string;
};

export default function KidsChoiceExercise({ label, options, correctIndex, explanation, hint }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const correct = selected === correctIndex;

  return (
    <>
      <div className={styles.answers} role="group" aria-label={label}>
        {options.map((option, index) => (
          <button
            key={option}
            className={styles.answer}
            lang="en"
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {option}
          </button>
        ))}
      </div>
      <p className={styles.feedback} role="status" data-result={selected === null ? undefined : correct ? 'correct' : 'retry'}>
        {selected === null ? 'Elige una opción.' : correct ? `¡Correcto! ${explanation}` : `Inténtalo de nuevo. ${hint}`}
      </p>
      <noscript>
        <details className={styles.solution}>
          <summary>Ver la solución</summary>
          <p><strong lang="en">{options[correctIndex]}</strong> · {explanation}</p>
        </details>
      </noscript>
    </>
  );
}
