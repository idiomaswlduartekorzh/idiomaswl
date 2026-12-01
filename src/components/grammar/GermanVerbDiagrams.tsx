import { participleFamilies, participlePlacements, type VerbDecision } from '@/data/grammar/aleman/verb-matrix'
import styles from './GermanVerbGuide.module.css'

type Branch = VerbDecision['choices'][number]
type BranchGroup = Branch & { next: VerbDecision }
type Stage = 'present' | 'past' | 'auxiliary'

function isGroup(branch: Branch): branch is BranchGroup {
  return 'choices' in branch.next
}

export function FlowDiagram({ id, title, start, stage }: { id: string; title: string; start: VerbDecision; stage: Stage }) {
  const tdmn = stage === 'present'
    ? start.choices.filter(isGroup).flatMap(({ next }) => next.choices).find(isGroup)
    : undefined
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
        {tdmn && <TdmnRoute branch={tdmn} />}
      </div>
    </figure>
  )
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
                  <b className={styles.badge}>1 o 2</b>
                  <span>{child.label}<strong>Ver la decisión TDMN ↓</strong></span>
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
      <div>
        <span className={styles.condition}>{branch.label}</span>
        <strong lang="de">{rule.example}</strong>
        {stage === 'auxiliary' && <span>{rule.detail}</span>}
      </div>
    </div>
  )
}

function TdmnRoute({ branch }: { branch: BranchGroup }) {
  return (
    <div id="rama-tdmn" className={styles.tdmn}>
      <strong>TDMN · {branch.next.prompt}</strong>
      <ul role="list">
        {branch.next.choices.map((item) => {
          if ('choices' in item.next) return null
          const { code, rule } = item.next
          return (
            <li key={item.label}>
              <b className={styles.badge} data-code={code}>{code}</b>
              <span>{item.label}</span>
              <strong lang="de">{rule.example}</strong>
            </li>
          )
        })}
      </ul>
    </div>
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
