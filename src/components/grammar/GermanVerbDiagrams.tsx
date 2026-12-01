import { participleFamilies, participlePlacements, presentTdmn, tdmnRule, type VerbDecision } from '@/data/grammar/aleman/verb-matrix'
import styles from './GermanVerbGuide.module.css'

type Branch = VerbDecision['choices'][number]
type BranchGroup = Branch & { next: VerbDecision }
type Stage = 'present' | 'past' | 'auxiliary'

function isGroup(branch: Branch): branch is BranchGroup {
  return 'choices' in branch.next
}

export function FlowDiagram({ id, title, start, stage }: { id: string; title: string; start: VerbDecision; stage: Stage }) {
  return (
    <figure id={id} className={styles.diagram} data-stage={stage} aria-labelledby={id + '-titulo'}>
      <figcaption id={id + '-titulo'}>{title}</figcaption>
      <div className={styles.flowMap}>
        <p className={styles.root}>{start.prompt}</p>
        <ul className={styles.paths} role="list" aria-label="Ramas principales">
          {start.choices.map((branch) => (
            <li className={styles.path} key={branch.label}>
              <Route branch={branch} stage={stage} />
            </li>
          ))}
        </ul>
        {stage === 'present' && <TdmnRoute />}
      </div>
    </figure>
  )
}

export function AuxiliaryFlowDiagram({ id, plusquamperfekt = false }: { id: string; plusquamperfekt?: boolean }) {
  const haben = plusquamperfekt ? 'hatte' : 'haben'
  const sein = plusquamperfekt ? 'war' : 'sein'
  const start: VerbDecision = {
    prompt: '¿El verbo lleva un objeto directo o se usa con un pronombre reflexivo?',
    choices: [
      { label: 'Sí', next: {
        code: haben,
        rule: {
          title: `Usa ${haben}`,
          example: plusquamperfekt ? 'Sie hatte das Buch gelesen.' : 'Sie hat das Buch gelesen.',
          detail: 'Das Buch es el objeto directo.',
        },
      } },
      { label: 'Sin objeto directo ni reflexivo', next: {
        prompt: '¿El sujeto se desplaza, cambia de estado o el verbo es sein, bleiben o werden?',
        choices: [
          { label: 'Sí', next: {
            code: sein,
            rule: {
              title: `Usa ${sein}`,
              example: plusquamperfekt ? 'Er war nach Hause gegangen.' : 'Er ist nach Hause gegangen.',
              detail: plusquamperfekt ? 'También se dice Das Kind war eingeschlafen.' : 'También se dice Das Kind ist eingeschlafen.',
            },
          } },
          { label: 'La mayoría de los demás casos', next: {
            code: haben,
            rule: {
              title: `Usa ${haben}`,
              example: plusquamperfekt ? 'Wir hatten lange gearbeitet.' : 'Wir haben lange gearbeitet.',
              detail: plusquamperfekt ? 'Algunos verbos se aprenden con su auxiliar, como Es war passiert.' : 'Aprende también casos como Es ist passiert.',
            },
          } },
        ],
      } },
    ],
  }
  return <FlowDiagram id={id} title={plusquamperfekt ? 'Flujo para elegir hatte o war' : 'Diagrama de flujo de haben o sein'}
    start={start} stage="auxiliary" />
}

function Route({ branch, stage }: { branch: Branch; stage: Stage }) {
  if ('choices' in branch.next) {
    return (
      <>
        <div className={styles.pathTitle}>
          <strong>{branch.label}</strong>
          <span>{branch.next.prompt}</span>
        </div>
        <ul className={styles.options} role="list">
          {branch.next.choices.map((child) => (
            <li key={child.label}>
              {stage === 'present' && isGroup(child) ? (
                <a className={styles.result} href="#rama-tdmn">
                  <b className={styles.badge} data-code="2">Regla 2</b>
                  <div className={styles.resultCopy}>
                    <strong>{tdmnRule.title}</strong>
                    <p>{tdmnRule.detail}</p>
                    <b lang="de" className={styles.ruleExample}>{tdmnRule.diagramExample}</b>
                    <span className={styles.caseLink}>Ver cuándo se añade la e ↓</span>
                  </div>
                </a>
              ) : <Route branch={child} stage={stage} />}
            </li>
          ))}
        </ul>
      </>
    )
  }

  const { code, rule } = branch.next
  return (
    <div className={styles.result}>
      <b className={styles.badge} data-code={code}>{stage === 'auxiliary' ? code : 'Regla ' + code}</b>
      <div className={styles.resultCopy}>
        {stage !== 'present' && <span className={styles.condition}>{branch.label}</span>}
        <strong>{rule.title}</strong>
        <p>{rule.detail}</p>
        <b lang="de" className={styles.ruleExample}>{rule.diagramExample ?? rule.example}</b>
      </div>
    </div>
  )
}

function TdmnRoute() {
  return (
    <section id="rama-tdmn" className={styles.tdmn} aria-labelledby="titulo-tdmn">
      <h3 id="titulo-tdmn">TDMN · ¿Cuándo añades una e de apoyo?</h3>
      <p>Si la raíz termina en -m o -n, fíjate en la letra anterior. Compara los dos grupos.</p>
      <div className={styles.tdmnPaths}>
        <section className={styles.tdmnPath} aria-labelledby="tdmn-con-e">
          <h4 id="tdmn-con-e"><span className={styles.badge}>Regla 2</span> Añade una e de apoyo</h4>
          <p>Raíces en -t o -d y ciertos grupos como -tm y -fn. Inserta la e antes de -st o -t con du, er/sie/es e ihr.</p>
          <TdmnExamples rows={presentTdmn.withSupport} withSupport labelId="tdmn-con-e" />
        </section>
        <section className={styles.tdmnPath} aria-labelledby="tdmn-sin-e">
          <h4 id="tdmn-sin-e"><span className={styles.badge}>Regla 1</span> Usa la terminación normal</h4>
          <p>En estas seis excepciones, con du añade -st directamente.</p>
          <TdmnExamples rows={presentTdmn.exceptions} labelId="tdmn-sin-e" />
          <p>El mismo patrón aparece después de l o r, como en {' '}
            <b lang="de">{presentTdmn.afterLOrR.map(({ stem }) => 'du ' + stem + 'st').join(' · ')}</b>.
          </p>
        </section>
      </div>
    </section>
  )
}

function TdmnExamples({ rows, withSupport = false, labelId }: {
  rows: typeof presentTdmn.exceptions
  withSupport?: boolean
  labelId: string
}) {
  return (
    <table className={styles.tdmnExamples} aria-labelledby={labelId}>
      <thead>
        <tr><th scope="col">Final de la raíz</th><th scope="col">Ejemplo con du</th></tr>
      </thead>
      <tbody>
        {rows.map(({ ending, infinitive, stem }) => (
          <tr key={ending}>
            <th scope="row">{ending}</th>
            <td lang="de">
              <span className={styles.tdmnInfinitive}>{infinitive} <span aria-hidden="true">→</span></span>{' '}
              <b>du {stem}{withSupport && <span className={styles.suffix}>e</span>}st</b>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const endings = [
  { suffix: 't', label: '-t' },
  { suffix: 'et', label: '-et' },
  { suffix: 'en', label: '-en / -n' },
]
const positions = [
  { formula: 'ge- + raíz', example: 'gemacht' },
  { formula: 'prefijo + ge- + raíz', example: 'aufgemacht' },
  { formula: 'raíz sin ge-', example: 'bezahlt' },
]

export function ParticipleDiagram() {
  return (
    <figure id="diagrama-verbal" className={styles.diagram} data-stage="participle" aria-labelledby="diagrama-verbal-titulo">
      <figcaption id="diagrama-verbal-titulo">Diagrama de formación del Partizip II</figcaption>
      <div className={styles.participle}>
        <section className={styles.step} aria-labelledby="terminacion-partizip">
          <h3 id="terminacion-partizip"><b>1.ª cifra</b> Elige la terminación y la familia</h3>
          <ul className={styles.panels} role="list">
            {endings.map(({ suffix, label }) => (
              <li key={suffix}>
                <strong className={styles.suffix}>{label}</strong>
                <ul className={styles.families} role="list">
                  {participleFamilies.filter((family) => family.ending === suffix).map(({ digit, label, forms }) => (
                    <li key={digit}>
                      <b className={styles.badge} data-family={digit}>{digit}</b>
                      <span>{label}<em lang="de">{forms[0].stem}<span className={styles.suffix}>-{suffix}</span></em></span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.stepArrow} aria-hidden="true">↓</div>

        <section className={styles.step} aria-labelledby="posicion-partizip">
          <h3 id="posicion-partizip"><b>2.ª cifra</b> Coloca ge-</h3>
          <ul className={styles.panels} role="list">
            {participlePlacements.map(({ label, detail }, index) => (
              <li key={label}>
                <div className={styles.placementTitle}><b className={styles.badge} data-placement={index + 1}>{index + 1}</b><strong>{label}</strong></div>
                <span>{positions[index].formula}</span>
                <p>{detail}</p>
                <strong lang="de">{positions[index].example}</strong>
              </li>
            ))}
          </ul>
          <p className={styles.diagramNote}>La familia 3 termina siempre en el código <strong>33</strong>. Fíjate en <i lang="de">studiert</i> y <i lang="de">einstudiert</i>.</p>
        </section>

        <div className={styles.combine}>
          <strong lang="de">aufmachen</strong>
          <span><b>1</b> Débil en <i className={styles.suffix}>-t</i></span>
          <span><b>2</b> <i className={styles.prefix}>ge-</i> tras <i lang="de">auf-</i></span>
          <span><b>12</b> <strong lang="de">auf<span className={styles.prefix}>ge</span>mach<span className={styles.suffix}>t</span></strong></span>
        </div>
        <a className={styles.diagramLink} href="#codigos-partizip">Ver los 13 códigos en la tabla ↓</a>
      </div>
    </figure>
  )
}
