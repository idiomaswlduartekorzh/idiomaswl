import Link from 'next/link'
import TenseLessonReview from './TenseLessonReview'
import { getTopicsByLevel } from '@/data/grammar/registry'

/**
 * Navegación entre lecciones de gramática hermanas.
 *
 * Reemplaza el bloque que antes cerraba cada lección con «← Todos los temas» y un
 * recuadro muerto que decía «Próximamente · Siguiente tema».
 *
 * Por qué importa, más allá de la comodidad del lector: Search Console reportaba
 * 470 páginas en «Descubierta: actualmente sin indexar» — Google las conocía y
 * decidía no rastrearlas. La causa no era que estuvieran rotas (las 801 URLs del
 * sitemap responden 200), sino que cada lección era un callejón sin salida: su
 * único enlace saliente dentro del grupo era volver al índice, que a su vez está
 * a cuatro clics de la home. Con anterior/siguiente y la lista de hermanas, cada
 * lección pasa de 1 enlace a una decena, y el rastreador puede recorrer un nivel
 * entero sin volver a subir.
 */
export default function TopicNav({
  idioma, nivel, slug, indexLabel, uiLanguage = 'es',
}: {
  idioma: string
  nivel: string
  slug: string
  /** Etiqueta del índice, p. ej. «Gramática A1». */
  indexLabel: string
  uiLanguage?: 'es' | 'en' | 'fr' | 'de' | 'it' | 'pt' | 'ko' | 'ja' | 'ru'
}) {
  const english = uiLanguage === 'en'
  const french = uiLanguage === 'fr'
  const german = uiLanguage === 'de'
  const italian = uiLanguage === 'it'
  const portuguese = uiLanguage === 'pt'
  const korean = uiLanguage === 'ko'
  const japanese = uiLanguage === 'ja'
  const russian = uiLanguage === 'ru'
  const topics = getTopicsByLevel(idioma, nivel)
  const i = topics.findIndex(t => t.slug === slug)
  const prev = i > 0 ? topics[i - 1] : null
  const next = i >= 0 && i < topics.length - 1 ? topics[i + 1] : null
  const base = `/practica/${idioma}/${nivel}/gramatica`

  // Las demás lecciones del nivel, empezando por la siguiente para que el orden
  // de lectura tenga sentido y no repita las que ya salen como anterior/siguiente.
  const others = topics
    .filter((t, n) => n !== i && t.slug !== prev?.slug && t.slug !== next?.slug)
    .slice(0, 8)

  const box: React.CSSProperties = {
    border: '1.5px solid var(--line-soft)',
    borderRadius: 8,
    background: 'var(--surface)',
    padding: '1rem',
    textDecoration: 'none',
    display: 'block',
  }

  return (
    <>
      <TenseLessonReview language={idioma} level={nivel} slug={slug} />
      <nav className="topic-nav" aria-label={english ? 'Topic navigation' : french ? 'Navigation des thèmes' : german ? 'Themennavigation' : italian ? 'Navigazione degli argomenti' : portuguese ? 'Navegação dos temas' : korean ? '문법 주제 탐색' : japanese ? '文法テーマのナビゲーション' : russian ? 'Навигация по темам' : 'Navegación de temas'}>
        {prev ? (
          <Link href={`${base}/${prev.slug}`} className="topic-nav__link" style={box}>
            <span>← {english ? 'Previous topic' : french ? 'Thème précédent' : german ? 'Vorheriges Thema' : italian ? 'Argomento precedente' : portuguese ? 'Tema anterior' : korean ? '이전 주제' : japanese ? '前のテーマ' : russian ? 'Предыдущая тема' : 'Tema anterior'}</span>
            <strong>{prev.shortTitle}</strong>
          </Link>
        ) : (
          <Link href={base} className="topic-nav__link" style={box}>
            <span>← {english ? 'All topics' : french ? 'Tous les thèmes' : german ? 'Alle Themen' : italian ? 'Tutti gli argomenti' : portuguese ? 'Todos os temas' : korean ? '모든 주제' : japanese ? '全テーマ' : russian ? 'Все темы' : 'Todos los temas'}</span>
            <strong>{indexLabel}</strong>
          </Link>
        )}

        {next ? (
          <Link href={`${base}/${next.slug}`} className="topic-nav__link next" style={{ ...box, textAlign: 'right' }}>
            <span>{english ? 'Next topic' : french ? 'Thème suivant' : german ? 'Nächstes Thema' : italian ? 'Argomento successivo' : portuguese ? 'Próximo tema' : korean ? '다음 주제' : japanese ? '次のテーマ' : russian ? 'Следующая тема' : 'Tema siguiente'} →</span>
            <strong>{next.shortTitle}</strong>
          </Link>
        ) : (
          <Link href={base} className="topic-nav__link next" style={{ ...box, textAlign: 'right' }}>
            <span>{english ? 'Back to index' : french ? 'Retour à l’index' : german ? 'Zurück zur Übersicht' : italian ? 'Torna all’indice' : portuguese ? 'Voltar ao índice' : korean ? '목록으로 돌아가기' : japanese ? '一覧に戻る' : russian ? 'Вернуться к списку' : 'Volver al índice'} →</span>
            <strong>{indexLabel}</strong>
          </Link>
        )}
      </nav>

      {others.length > 0 && (
        <section style={{ margin: '2rem 0 3rem' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '0.9rem' }}>
            {english ? 'More grammar at this level' : french ? 'Plus de grammaire à ce niveau' : german ? 'Mehr Grammatik auf diesem Niveau' : italian ? 'Altra grammatica di questo livello' : portuguese ? 'Mais gramática deste nível' : korean ? '이 단계의 다른 문법' : japanese ? 'このレベルの他の文法' : russian ? 'Другие темы этого уровня' : 'Más gramática de este nivel'}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.7rem' }}>
            {others.map(t => (
              <Link
                key={t.slug}
                href={`${base}/${t.slug}`}
                style={{
                  ...box,
                  padding: '0.8rem 0.95rem',
                  borderLeft: `3px solid ${t.color}`,
                }}
              >
                <strong style={{ display: 'block', fontSize: '0.92rem', color: 'var(--ink)', lineHeight: 1.35 }}>
                  {t.shortTitle}
                </strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{t.category}</span>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: '0.9rem', fontSize: '0.86rem' }}>
            <Link href={base} style={{ fontWeight: 700 }}>{english ? `View all ${topics.length} ${indexLabel} topics` : french ? `Voir les ${topics.length} thèmes de ${indexLabel}` : german ? `Alle ${topics.length} Themen in ${indexLabel} anzeigen` : italian ? `Vedi tutti i ${topics.length} argomenti di ${indexLabel}` : portuguese ? `Ver os ${topics.length} temas de ${indexLabel}` : korean ? `${indexLabel}의 ${topics.length}개 주제 모두 보기` : japanese ? `${indexLabel}の全${topics.length}テーマを見る` : russian ? `Открыть все темы раздела «${indexLabel}»: ${topics.length}` : `Ver los ${topics.length} temas de ${indexLabel}`} →</Link>
          </p>
        </section>
      )}
    </>
  )
}
