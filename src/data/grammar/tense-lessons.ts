const tensePatterns: Record<string, readonly RegExp[]> = {
  ingles: [
    /^present-(?:simple|continuous(?!-future))|^advanced-present/,
    /^past-(simple|continuous)|^used-to/,
    /^present-perfect/,
    /^past-perfect|^narrative-tenses/,
    /^future-|^will-future|^going-to|^future-projection|^present-continuous-future/,
    /^tense-aspect|^sequence-tenses/,
  ],
  frances: [
    /^present-verbes|^valeurs-avancees-indicatif/,
    /^passe-compose|^imparfait|^plus-que-parfait|^temps-du-recit|^passe-simple|^passe-anterieur|^systeme-temps-litteraires/,
    /^futur/,
    /^conditionnel|^si-conditionnel|^contrefactualite/,
    /^subjonctif|^indicatif-ou-subjonctif/,
    /^accord-participe|^participe-present|^infinitif-passe/,
  ],
  aleman: [
    /^prasens|^zukunft-prasens/,
    /^(?:modalverben-|trennbare-verben-)?prae?teritum|^erzaehlzeiten/,
    /^perfekt|^partizip|^plusquamperfekt/,
    /^futur/,
    /^konjunktiv|^indirekte-rede-konjunktiv/,
  ],
  italiano: [
    /^presente-(verbi|storico)|^da-presente/,
    /^passato-|^imperfetto-|^trapassato-/,
    /^futuro-/,
    /^condizionale-/,
    /^congiuntivo-|^concordanza-congiuntivo|^indicativo-congiuntivo/,
    /^accordo-participio/,
  ],
  portugues: [
    /^presente-(verbos|historico)/,
    /^preterito-|^mais-que-perfeito|^tempos-da-narrativa|^aspecto-tempos-compostos/,
    /^ir-futuro|^futuro-(do-presente|presente|epistemico|composto|modal)/,
    /^futuro-do-preterito/,
    /^(?:sub|con)juntivo-|^futuro-conjuntivo|^concordancia-subjuntivo|^indicativo-subjuntivo|^alternancias-subjuntivo/,
    /^participio-passado/,
  ],
  coreano: [
    /^haeyo-presente/,
    /^pasado-|^passado-|^verbos-irregulares-pasado/,
    /^futuro-/,
  ],
  japones: [
    /^masu-kei-conjugacion|^desu-masu$|^(?:ta|ru|nai)-kei/,
    /^te-iru|^te-shimau|^toutsutsuaru|^tokoro|^narrative-aspect/,
    /^deshou|^kamoshirenai|^ta-koto-ga-aru/,
  ],
  ruso: [
    /^presente-verbos/,
    /^pasado-verbos|^aspecto-|^aspect-narrative|^tense-perspective|^viewpoint-tense/,
    /^futuro-|^future-modality/,
    /^condicional-subjuntivo/,
  ],
}

/** Variants on the same form are adjacent to useful contrasts across levels. */
export function getTenseLessonGroup(language: string, slug: string): number {
  return tensePatterns[language]?.findIndex((pattern) => pattern.test(slug)) ?? -1
}
