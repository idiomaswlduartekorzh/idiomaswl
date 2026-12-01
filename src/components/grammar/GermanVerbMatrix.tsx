import { useId, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import {
  participleFamilies, participlePlacements, verbDecisionFlows, verbMatrixRoutes,
} from '@/data/grammar/aleman/verb-matrix'
import styles from './GermanVerbMatrix.module.css'

type Stage = keyof typeof verbDecisionFlows

export default function GermanVerbMatrix({ stage, slug, guide }: { stage: Stage; slug: string; guide?: ReactNode }) {
  const { title, intro, start } = verbDecisionFlows[stage]
  const [answers, setAnswers] = useState<number[]>([])
  const headingId = useId()
  const nextHeading = useRef<HTMLHeadingElement>(null)
  const steps: string[] = []
  let node: typeof start | (typeof start.choices)[number]['next'] = start
  for (const answer of answers) {
    if (!('choices' in node)) break
    const { label, next }: (typeof start.choices)[number] = node.choices[answer]
    steps.push(label)
    node = next
  }

  function tableHref(code: string) {
    if (stage === 'past') return '#regla-praeteritum-' + code
    const target = ['4', '5', '6'].includes(code) ? 'prasens-unregelmaessig' : 'prasens-regelmaessig'
    const anchor = '#regla-prasens-' + code
    return slug === target ? anchor : '/practica/aleman/a1/gramatica/' + target + anchor
  }

  function navigate(path: number[]) {
    setAnswers(path)
    requestAnimationFrame(() => nextHeading.current?.focus())
  }

  return (
    <section id="matriz-verbal" className={styles.matrix} lang="es" aria-label="Matriz verbal">
      <nav aria-label="Tiempos de la matriz verbal" className={styles.tabs}>
        {verbMatrixRoutes.map((item) => item.stage === stage
          ? <span key={item.stage} aria-current="true" lang="de">{item.title}</span>
          : <Link key={item.stage} href={item.href} lang="de">{item.title}</Link>)}
      </nav>
      {guide && <>
        <nav className={styles.jumps} aria-label="Ir a una sección de la matriz">
          <a href="#explicacion-verbal">Resumen</a>
          <a href="#guia-verbal-completa">Guía completa</a>
          <a href="#diagrama-verbal">Diagrama de flujo</a>
          {stage === 'participle' && <><a href="#diagrama-auxiliar">Haben o sein</a><a href="#codigos-partizip">Los 13 códigos</a></>}
          <a href="#practica-verbal">Practicar las reglas</a>
        </nav>
        <div className={styles.guide}>{guide}</div>
      </>}

      <section id="practica-verbal" className={styles.practice} aria-labelledby={headingId}>
        <h2 id={headingId}>{title}</h2>
        <p className={styles.intro}>{intro}</p>

        <div className={styles.flow}>
          {steps.length > 0 && <ol className={styles.trail} aria-label="Decisiones tomadas">
            {steps.map((step, index) => <li key={step}>
              <span aria-hidden="true">{index + 1}</span>{step}
            </li>)}
          </ol>}
          {'choices' in node ? (
            <>
              <h3 ref={nextHeading} tabIndex={-1} className={styles.prompt}>{node.prompt}</h3>
              <div className={styles.choices}>
                {node.choices.map(({ label }, index) => (
                  <button key={label} type="button" onClick={() => navigate([...answers, index])}>
                    {label}<span aria-hidden="true">→</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className={styles.result}>
              <span className={styles.code} aria-hidden="true">{node.code}</span>
              <div>
                <h3 ref={nextHeading} tabIndex={-1} className={styles.prompt}>
                  <span className={styles.srOnly}>{node.participle ? 'Código ' : 'Regla '}{node.code} · </span>{node.rule.title}
                </h3>
                {node.participle
                  ? <p className={styles.resultExample} lang="de">{node.participle.infinitive} <span aria-hidden="true">→</span>{' '}
                      <Word form={node.participle} />
                    </p>
                  : <p className={styles.resultExample} lang="de">{node.rule.example}</p>}
                <p className={styles.detail}>{node.rule.detail}</p>
                {!node.participle && <TableLink href={tableHref(node.code)} code={node.code} />}
                {node.participle?.alternatives && <p className={styles.detail}>{node.participle.alternatives}</p>}
              </div>
            </div>
          )}
          {answers.length > 0 && <div className={styles.controls}>
            <button type="button" onClick={() => navigate(answers.slice(0, -1))}>← Volver</button>
            {answers.length > 1 && <button type="button" onClick={() => navigate([])}>Reiniciar</button>}
          </div>}
        </div>
      </section>

      {stage === 'participle' && <ParticipleGrid />}
    </section>
  )
}

function TableLink({ href, code }: { href: string; code: string }) {
  const label = `Ver la tabla de la regla ${code} ↓`
  return href.startsWith('#')
    ? <a className={styles.tableLink} href={href}>{label}</a>
    : <Link className={styles.tableLink} href={href}>{label}</Link>
}

type Form = (typeof participleFamilies)[number]['forms'][number]

function Word({ form }: { form: Form }) {
  return <strong lang="de" className={styles.word}>{form.prefix}<span className={styles.ge}>{form.ge}</span>{form.stem}<span className={styles.ending}>{form.ending}</span></strong>
}

function ParticipleGrid() {
  const captionId = useId()
  return (
    <figure id="codigos-partizip" className={styles.grid}>
      <figcaption id={captionId}>Matriz del Partizip II</figcaption>
      <div className={styles.scroller} role="region" aria-labelledby={captionId} tabIndex={0}>
        <table aria-labelledby={captionId}>
          <thead>
            <tr>
              <th scope="col">Modelo verbal</th>
              {participlePlacements.map(({ label }, index) => <th scope="col" key={label}>
                <span className={styles.axisDigit}>{index + 1}</span>{label}
              </th>)}
            </tr>
          </thead>
          <tbody>
            {participleFamilies.map(({ digit, label, forms }) => <tr key={digit}>
              <th scope="row"><span className={styles.axisDigit}>{digit}</span>{label}</th>
              {participlePlacements.map(({ label: position }, index) => {
                const form = forms.find(({ placement }) => placement === index + 1)
                return <td key={position} data-empty={!form || undefined}>
                  {form ? <>
                    <span className={styles.cellCode}>{form.code}</span>
                    <Word form={form} />
                    <span lang="de" className={styles.infinitive}>{form.infinitive}</span>
                  </> : <span aria-label="No se usa">—</span>}
                </td>
              })}
            </tr>)}
          </tbody>
        </table>
      </div>
      <p className={styles.legend}>
        <span><b className={styles.ge}>ge</b> lleva color azul</span>
        <span>La <b className={styles.ending}>terminación</b> va en rojo</span>
      </p>
      <p className={styles.footnote}>El sufijo -ieren da el código 33, incluso en <i lang="de">einstudieren → einstudiert</i>.
        En <i lang="de">frieren → gefroren</i>, la grafía coincide, pero el verbo es fuerte y no lleva el sufijo -ieren.
        <i lang="de"> Bemachen</i> es coloquial. <i lang="de">Bezahlen → bezahlt</i> también es 13.</p>
    </figure>
  )
}
