import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowDownRight, ArrowRight, BookOpen } from 'lucide-react'
import { getVerb, verbCount } from '@/lib/conjugador/catalog'
import { createFormHighlighter } from '@/lib/conjugador/form-highlights'
import { conjugatorPath, isLanguage, LANGUAGES, verbSlug } from '@/lib/conjugador/shared'
import type { Language, VerbEntry } from '@/lib/conjugador/shared'
import SearchVerb from '../SearchVerb'
import styles from '../conjugador.module.css'

type Props = { params: Promise<{ verb?: string[] }> }
const languages = Object.keys(LANGUAGES) as Language[]
const siteUrl = 'https://www.idiomaswl.com'
const hubDescription = 'Busca un infinitivo o una forma conjugada y consulta sus tiempos y modos en los ocho idiomas de WeLearn.'
const attributions: Partial<Record<Language, { text: string; notice: string }>> = {
  aleman: { text: 'Paradigmas de UniMorph y German Verbs Database.', notice: 'unimorph' },
  portugues: { text: 'Paradigmas de UniMorph.', notice: 'unimorph' },
  italiano: { text: 'Paradigmas de Wikizionario y UniMorph.', notice: 'italiano' },
  ruso: { text: 'Flexiones de OpenRussian y UniMorph.', notice: 'ruso' },
  japones: { text: 'Lemas, lecturas y clases de JMdict, del Electronic Dictionary Research and Development Group (EDRDG).', notice: 'japones' },
  coreano: { text: 'Flexiones de UniMorph Korean, a partir de Wiktionary.', notice: 'coreano' },
}

export const dynamic = 'force-static'

export function generateStaticParams() {
  return [
    { verb: [] },
    ...languages.flatMap((language) => [
      { verb: [language] },
      ...LANGUAGES[language].examples.map((lemma) => ({ verb: [language, verbSlug(lemma)] })),
    ]),
  ]
}

async function readRoute(params: Props['params']) {
  const { verb = [] } = await params
  const [segment, pathSlug] = verb
  if (verb.length > 2 || (segment && !isLanguage(segment))) notFound()
  const language = isLanguage(segment) ? segment : 'ingles'
  let slug = pathSlug
  if (pathSlug?.includes('%')) {
    // The prerendered catch-all can receive the encoded spelling of a native-script slug.
    try { slug = decodeURIComponent(pathSlug) } catch { notFound() }
  }
  const entry = slug ? getVerb(language, slug) : undefined
  if (slug && !entry) notFound()
  return { language, entry, slug, hub: verb.length === 0 }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { language, entry, slug, hub } = await readRoute(params)
  const { name, description: languageDescription } = LANGUAGES[language]
  const title = entry ? 'Conjugación de ' + entry.lemma + ' en ' + name + ' | WeLearn'
    : (hub ? `Conjugador de verbos en ${languages.length} idiomas` : 'Conjugador de verbos en ' + name) + ' | WeLearn'
  const description = entry
    ? 'Consulta los tiempos y las formas del verbo ' + entry.lemma + ' en ' + name + '.'
    : hub ? hubDescription : `Conjugador gratuito de ${name}. ${languageDescription}`
  const path = hub ? conjugatorPath() : conjugatorPath(language, slug)
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'website', siteName: 'Idiomas WeLearn', locale: 'es_CO' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

function Conjugation({ entry, language }: { entry: VerbEntry; language: Language }) {
  const lang = LANGUAGES[language]
  const highlight = createFormHighlighter(language, entry)
  const groups = entry.groups.map((group) => ({
    ...group,
    tables: group.tables.map((table) => ({
      ...table,
      rows: table.rows.map((row) => ({
        ...row,
        forms: row.forms.map((form) => ({ form, parts: highlight(table.title, row.label, form) })),
      })),
    })),
  }))
  const hasHighlights = groups.some((group) => group.tables.some((table) =>
    table.rows.some((row) => row.forms.some(({ parts }) => parts.some((part) => part.kind))),
  ))
  const captionLanguage = ['frances', 'aleman', 'portugues', 'italiano'].includes(language) ? lang.code : undefined
  return (
    <section className={styles.result} id="conjugacion" tabIndex={-1} aria-labelledby="verbo">
      <header className={styles.resultHead}>
        <div>
          <p className={styles.kicker}>{lang.label}</p>
          <h2 id="verbo" lang={lang.code}>{entry.lemma}</h2>
          {entry.reading && <p className={styles.gloss} lang={lang.code}>{entry.reading}</p>}
          {entry.gloss && <p className={styles.gloss}>{entry.gloss}</p>}
        </div>
        <Link href={lang.study} className={styles.study} prefetch={false}>
          <BookOpen size={18} aria-hidden="true" /> {lang.studyLabel} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </header>
      {entry.note && <p className={styles.note}>{entry.note}</p>}
      {hasHighlights && (
        <ul className={styles.formLegend} aria-label="Colores de las formas verbales">
          <li className={styles.ending}>Terminación</li>
          <li className={styles.change}>Cambio en la forma</li>
        </ul>
      )}
      {groups.length > 1 && (
        <nav className={styles.jumpLinks} aria-label="Grupos de conjugaciones">
          {groups.map((group, index) => (
            <a key={group.title} href={'#formas-' + index}>{group.title} <ArrowDownRight size={14} aria-hidden="true" /></a>
          ))}
        </nav>
      )}
      {groups.map((group, index) => (
        <section key={group.title} id={'formas-' + index} className={styles.group} aria-labelledby={'titulo-' + index}>
          <h3 id={'titulo-' + index}>{group.title}</h3>
          {group.note && <p className={styles.note}>{group.note}</p>}
          <div className={styles.tables}>
            {group.tables.map((table) => (
              <div className={styles.tableCard} key={table.title}>
                <table>
                  <caption lang={captionLanguage}>{table.title}</caption>
                  <tbody>
                    {table.rows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        <td lang={lang.code}>
                          {row.forms.map(({ form, parts }) => (
                            <span key={form} className={styles.formValue}>
                              {parts.map((part, index) => part.kind ? (
                                <span key={index} className={styles[part.kind]} data-form-part={part.kind}>{part.text}</span>
                              ) : part.text)}
                            </span>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {table.note && <p className={styles.tableNote}>{table.note}</p>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </section>
  )
}

export default async function Conjugador({ params }: Props) {
  const { language, entry, slug, hub } = await readRoute(params)
  const lang = LANGUAGES[language]
  const attribution = attributions[language]
  const breadcrumbs = [
    { name: 'Herramientas', path: '/herramientas' },
    { name: 'Conjugador de verbos', path: conjugatorPath() },
    ...(!hub ? [{ name: lang.label, path: conjugatorPath(language) }] : []),
    ...(entry ? [{ name: entry.lemma, path: conjugatorPath(language, slug) }] : []),
  ]
  const breadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: new URL(path, siteUrl).href,
    })),
  }
  return (
    <div className={styles.page} data-language={language}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(breadcrumbList).replace(/</g, '\\u003c'),
      }} />
      <div className={'wrap ' + styles.container}>
        <nav className={styles.breadcrumb} aria-label="Ubicación">
          <ol>
            {breadcrumbs.map(({ name, path }, index) => (
              <li key={path}>
                {index > 0 && <span aria-hidden="true">/</span>}
                {index === breadcrumbs.length - 1 ? <span aria-current="page">{name}</span> : <Link href={path}>{name}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <section className={styles.hero} aria-labelledby="conjugador-titulo">
          <div className={styles.heroTop}>
            <div>
              <h1 id="conjugador-titulo">{hub ? 'Conjugador de verbos' : entry ? 'Conjugación de ' : 'Conjugador de verbos en '}{entry
                ? <span lang={lang.code}>{entry.lemma}</span> : !hub && <span>{lang.name}</span>}</h1>
              <p>{hub ? hubDescription : entry ? 'Busca por infinitivo, forma de diccionario o una conjugación.' : lang.description}</p>
            </div>
            <nav className={styles.languages} aria-label="Idioma del verbo">
              {languages.map((choice) => (
                <Link key={choice} href={conjugatorPath(choice)} aria-current={choice === language ? 'true' : undefined} prefetch={false}>
                  {LANGUAGES[choice].label}
                </Link>
              ))}
            </nav>
          </div>
          <SearchVerb key={language + '/' + (entry?.lemma ?? '')} language={language} />
          <div className={styles.examples}>
            <span>Prueba con</span>
            {lang.examples.map((lemma) => (
              <Link key={lemma} href={conjugatorPath(language, lemma) + '#conjugacion'} lang={lang.code} prefetch={false}>{lemma}</Link>
            ))}
          </div>
        </section>
        {entry ? <Conjugation entry={entry} language={language} /> : (
          <aside className={styles.catalog}>
            <p><strong>{verbCount(language).toLocaleString('es-CO')} {language === 'coreano' ? 'verbos y predicados descriptivos' : 'verbos'} en {lang.name}</strong>
              {language === 'ingles' && <span>Regulares, irregulares, modales y phrasal verbs.</span>}
            </p>
            <Link href={lang.study} className={styles.study} prefetch={false}>
              <BookOpen size={18} aria-hidden="true" /> {lang.studyLabel} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </aside>
        )}
        {language === 'ingles' && (
          <p className={styles.attribution}>
            Flexiones de AGID, con aportes de WeLearn. Derechos de Kevin Atkinson, Princeton University y J Ross Beresford.{' '}
            <a href="/conjugador-datos/agid-fuente.txt">Fuente y licencias</a> ·{' '}
            <a href="/conjugador-datos/ingles.json" download>Descargar datos</a> ·{' '}
            <a href="/conjugador-datos/wordnet-fuente.txt">Usos transitivos y licencia de WordNet</a>
          </p>
        )}
        {attribution && (
          <p className={styles.attribution}>
            {attribution.text}{' '}
            <a href={'/conjugador-datos/' + attribution.notice + '-fuente.txt'}>Fuentes y licencias</a> ·{' '}
            <a href={'/conjugador-datos/' + language + '.json'} download>Descargar datos</a>
          </p>
        )}
        {language === 'frances' && (
          <p className={styles.attribution}>
            Paradigmas de Lefff, con una selección de WeLearn.{' '}
            <a href="/conjugador-datos/lefff-fuente.txt">Fuente</a> ·{' '}
            <a href="/conjugador-datos/lefff-licencia.txt">Licencia LGPL-LR</a> ·{' '}
            <a href="/conjugador-datos/frances.json" download>Descargar datos</a>
          </p>
        )}
      </div>
    </div>
  )
}
