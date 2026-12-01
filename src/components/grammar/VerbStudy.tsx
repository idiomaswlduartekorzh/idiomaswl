import { useId, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { LANGUAGES, type Language } from '@/lib/conjugador/shared'
import type { GrammarConjugationTable } from '@/data/grammar/types'
import type { VerbPlate, VerbStudy, VerbStudyLanguage } from '@/data/grammar/verb-study-types'
import { verbStudyPlatePath, type GrammarVisualLevel } from '@/lib/grammar-visual'
import styles from './KoreanGrammarLesson.module.css'
import tableStyles from './VerbStudy.module.css'

export function VerbPoster({ plate, level, slug, index, hero = false, language = 'frances' }: {
  plate: VerbPlate
  level: GrammarVisualLevel
  slug: string
  index: number
  hero?: boolean
  language?: VerbStudyLanguage
}) {
  const path = verbStudyPlatePath(language, level, slug, index)
  const { title, examples, note } = plate
  return (
    <figure className={tableStyles.verbPoster}>
      <a href={path} aria-label={`Abrir la lámina: ${title}`}>
        <Image
          src={path}
          alt={[title, ...examples.map(([label, form]) => label + " · " + form), note].filter(Boolean).join(". ")}
          width={1200}
          height={760}
          sizes="(max-width: 900px) 94vw, 520px"
          preload={hero}
          unoptimized
        />
      </a>
      <figcaption>{title}</figcaption>
    </figure>
  )
}

export function VerbStudyBoard({ study, level, slug, showAllPosters = false, language = 'frances', children }: {
  study: VerbStudy
  level: GrammarVisualLevel
  slug: string
  children?: ReactNode
  showAllPosters?: boolean
  language?: VerbStudyLanguage
}) {
  const headingId = useId()
  const lead = study.plates[0]
  const posters = showAllPosters ? study.plates : study.plates.slice(1)
  return (
    <section className={tableStyles.verbStudy} data-language={language} aria-labelledby={headingId}>
      <h2 id={headingId}>{lead.title}</h2>
      <ol className={tableStyles.verbCases} data-kind={lead.kind}>
        {lead.examples.map(([label, form, detail], index) => (
          <li key={label + form}>
            <span className={tableStyles.caseLabel}>
              {(lead.kind === 'sequence' || lead.kind === 'timeline') && <b aria-hidden="true">{index + 1}</b>}
              {label}
            </span>
            <strong lang={language === 'aleman' ? 'de' : 'fr'}>{form}</strong>
            <span className={tableStyles.caseDetail}>{detail}</span>
          </li>
        ))}
      </ol>
      {lead.note && <p className={tableStyles.verbNote}>{lead.note}</p>}
      {children}
      {study.tables.length > 0 && <div className={tableStyles.verbTables}>
        {study.tables.map((table) => table.kind === 'conjugation'
          ? <ConjugationTable key={table.caption} table={table} language={language} />
          : <ReferenceTable key={table.caption} caption={table.caption} rows={table.rows} study />)}
      </div>}
      {posters.length > 0 && <div className={tableStyles.verbPosterGrid}>
        {posters.map((plate, index) => <VerbPoster key={plate.title} plate={plate} level={level} language={language} slug={slug} index={showAllPosters ? index : index + 1} />)}
      </div>}
      {study.links && <nav className={tableStyles.verbLinks} aria-label="Lecciones relacionadas">
        {study.links.map((link) => <Link key={link.slug} href={`/practica/${language}/${link.level}/gramatica/${link.slug}`}>{link.title}</Link>)}
      </nav>}
    </section>
  )
}

export function ReferenceTable({ rows, caption, study = false, rowHeaders = false }: { rows: string[][]; caption?: string; study?: boolean; rowHeaders?: boolean }) {
  const captionId = useId()
  const [headers, ...body] = rows
  if (!headers) return null

  const table = (
    <div
      className={study ? tableStyles.studyReference : styles.tableWrap}
      role="region"
      aria-labelledby={caption ? captionId : undefined}
      aria-label={caption ? undefined : 'Tableau de référence'}
      tabIndex={0}
    >
      <table aria-labelledby={caption ? captionId : undefined}>
        <thead>
          <tr>{headers.map((cell, index) => (
            <th key={`${index}-${cell}`} scope="col">{cell}</th>
          ))}</tr>
        </thead>
        <tbody>
          {body.map((row, rowIndex) => (
            <tr key={`${rowIndex}-${row.join('|')}`}>
              {row.map((cell, index) => rowHeaders && index === 0
                ? <th key={index} scope="row">{cell}</th>
                : <td key={index}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  if (!caption) return table
  return (
    <figure className={study ? tableStyles.studyFigure : tableStyles.tableFigure}>
      <figcaption id={captionId}>{caption}</figcaption>
      {table}
    </figure>
  )
}

export function ConjugationTable({ table, language = 'frances', compact = false, rowLanguage }: {
  table: GrammarConjugationTable
  language?: Language
  compact?: boolean
  rowLanguage?: string
}) {
  const lang = LANGUAGES[language].code
  const captionId = useId()
  const descriptionId = useId()
  const { anchor, caption, intro, rows: [headers, ...body], endings, columnEndings, columnNotes, highlightedSubjects } = table
  if (!headers) return null
  const [subjectLabel, ...verbs] = headers

  return (
    <figure id={anchor} className={tableStyles.conjugationFigure} data-compact={compact || undefined}>
      <figcaption>
        <span id={captionId} className={tableStyles.tableTitle}>{caption}</span>
        {intro && <span id={descriptionId} className={tableStyles.tableIntro}>{intro}</span>}
      </figcaption>
      <div className={tableStyles.conjugationTable} role="region" aria-labelledby={captionId} tabIndex={0}>
        <table aria-labelledby={captionId} aria-describedby={intro ? descriptionId : undefined}>
          <thead>
            <tr>
              <th scope="col">{subjectLabel}</th>
              {verbs.map((verb, columnIndex) => (
                <th key={verb} scope="col">
                  <span lang={lang}>{verb}</span>
                  {columnNotes?.[columnIndex] && (
                    <span className={tableStyles.columnNote}>{columnNotes[columnIndex]}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map(([subject, ...forms], rowIndex) => (
              <tr key={subject}>
                <th scope="row" lang={rowLanguage ?? lang}>{subject}</th>
                {forms.map((form, columnIndex) => {
                  const verb = verbs[columnIndex]
                  const ending = (columnEndings?.[verb] ?? endings)[rowIndex]
                  const special = highlightedSubjects?.[verb]?.includes(subject)
                  const hasEnding = ending && form.endsWith(ending)
                  return (
                    <td key={verb} lang={lang} data-special={special || undefined}>
                      {hasEnding ? <>{form.slice(0, -ending.length)}<strong className={tableStyles.ending}>{ending}</strong></> : form}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(verbs.length > 2 || compact && verbs.length > 1) && (
        <span className={verbs.length > 4 ? tableStyles.wideScrollHint : tableStyles.scrollHint}>
          Desliza para ver todos los verbos <span aria-hidden="true">→</span>
        </span>
      )}
    </figure>
  )
}

