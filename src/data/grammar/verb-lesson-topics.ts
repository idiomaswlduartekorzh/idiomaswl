import type { Language } from '@/lib/conjugador/shared'

// Lessons in which the learner chooses, builds or compares a verb form.
// Slugs are kept explicit so a lesson on a neighboring topic (for example,
// adverbs of time) does not inherit an unrelated conjugation guide.
const topics: Record<Language, string> = {
  ingles: `
    verb-to-be present-simple-affirmative present-simple-negative there-is-there-are can-ability
    present-simple-questions present-continuous have-got imperative going-to like-ing
    present-simple-vs-present-continuous be-vs-do-questions-negatives would-like
    past-simple-be past-simple-regular past-simple-irregular past-simple-questions will-future
    first-conditional should-advice have-to-must present-perfect-basic present-perfect-ever-never
    present-perfect-vs-past-simple used-to-a2 present-continuous-future-a2 past-continuous-a2 infinitive-of-purpose
    past-continuous-b1 past-perfect-b1 future-will-going-to-b1 present-perfect-simple-b1 present-perfect-continuous-b1
    first-conditional-b1 second-conditional-b1 modals-must-have-to-b1 passive-voice-b1 gerunds-infinitives-b1
    reported-speech-b1 phrasal-verbs-common-b1 time-clauses-b1 question-tags-b1 wish-clauses-b1
    modal-deduction-b1 third-conditional-b1 mixed-conditionals-b2 modal-perfects-b2 reporting-passives-b2
    participle-clauses-b2 third-conditional-b2 wish-if-only-regrets-b2 conditional-alternatives-b2
    future-continuous-perfect-b2 narrative-tenses-b2 past-perfect-continuous-b2 present-perfect-simple-continuous-b2
    future-in-the-past-b2 modal-deduction-present-future-b2 obligation-permission-necessity-b2
    past-ability-achievement-b2 passives-across-tenses-b2 causative-have-get-b2 reporting-verb-patterns-b2
    reduced-relative-clauses-b2 reported-questions-commands-b2 gerunds-infinitives-change-meaning-b2
    conditional-inversion-c1 auxiliary-emphasis-fronting-c1 advanced-probability-modals-c1
    evidential-reporting-distance-c1 impersonal-passive-stance-c1 advanced-participle-clauses-c1
    advanced-present-forms-c1 tense-aspect-viewpoint-c1 future-projection-c1 unreal-past-diplomacy-c1
    subjunctive-formulaic-c1 advanced-verb-patterns-c1 complex-reporting-verbs-c1
    condition-concession-clauses-c1 advanced-question-forms-c1 notional-agreement-c1
    existential-presentational-structures-c2 stance-complement-clauses-c2 deontic-epistemic-interplay-c2
    counterfactual-remoteness-c2 irrealis-without-if-c2 viewpoint-shifts-free-indirect-style-c2
    sequence-tenses-backshift-c2 advanced-passive-agency-c2 concessive-conditionals-c2
  `,
  // The existing French and German boards, and the French imparfait tables,
  // already appear in their specialized lessons.
  frances: '',
  aleman: '',
  italiano: `
    verbo-essere verbo-avere presente-verbi-are presente-verbi-ere-ire negazione domande-interrogativi
    ce-ci-sono verbi-irregolari stare-gerundio imperativo
    passato-prossimo-avere-a2 passato-prossimo-essere-a2 imperfetto-a2 futuro-semplice-a2 verbi-riflessivi-a2
    condizionale-presente-a2 ci-vuole-vogliono-a2 da-presente-a2 stare-per-a2 forma-cortesia-a2
    piacere-verbi-simili-a2 futuro-probabilita-a2 periodo-ipotetico-reale-a2 trapassato-prossimo-a2
    congiuntivo-presente-b1 congiuntivo-passato-b1 condizionale-passato-b1 trapassato-prossimo-b1
    futuro-anteriore-b1 periodo-ipotetico-b1 passato-remoto-b1 passato-prossimo-imperfetto-b1 forma-passiva-b1
    si-impersonale-passivante-b1 discorso-indiretto-b1 gerundio-participio-b1 accordo-participio-passato-b1 imperativo-pronomi-b1
    tempi-del-racconto-b2 passato-remoto-prossimo-b2 futuro-epistemico-b2 futuro-anteriore-relazioni-b2
    condizionale-composto-riferito-b2 congiuntivo-presente-passato-b2 congiuntivo-imperfetto-trapassato-b2
    concordanza-congiuntivo-b2 indicativo-congiuntivo-sfumature-b2 periodo-ipotetico-tre-tipi-b2 passivo-tempi-b2
    si-passivante-impersonale-b2 fare-lasciare-causativi-b2 relative-congiuntivo-b2 gerundio-relazioni-b2
    participio-frasi-ridotte-b2 infinito-soggetto-controllo-b2 relazioni-temporali-b2 scopo-condizione-b2
    concordanza-tempi-modi-c1 congiuntivo-alternanze-c1 condizionale-epistemico-c1 futuro-modale-c1
    presente-storico-c1 passivo-tempi-modi-c1 si-passivante-impersonale-c1 causativi-percezione-c1
    subordinate-implicite-c1 gerundio-controllo-c1 participio-assoluto-c1 condizioni-implicite-c1 discorso-riferito-c1
    prospettiva-temporale-c2 aspetto-riformulazione-c2 controfattuali-misti-c2 modo-relative-comparative-c2
    discorso-indiretto-libero-c2 passivo-deagentivazione-c2 alternanze-valenza-c2 medio-riflessivo-c2
    infinito-sostantivato-c2 gerundio-marcato-c2
  `,
  portugues: `
    ser-e-estar verbo-ter presente-verbos-ar presente-verbos-er-ir negacao perguntas-interrogativas
    ha-tem-existe verbos-irregulares estar-gerundio ir-futuro imperativo-afirmativo-a1
    preterito-perfeito-irregular-a2 preterito-imperfeito-a2 futuro-do-presente-a2 verbos-reflexivos-a2
    verbo-ficar-a2 ha-faz-tempo-a2 condicional-a2 ser-vs-estar-a2 voz-passiva-a2 subjuntivo-presente-a2
    gerundio-a2 verbos-modais-a2 expressoes-com-fazer-a2
    conjuntivo-imperfeito-b1 futuro-conjuntivo-b1 condicional-b1 discurso-indireto-b1 voz-passiva-b1
    preterito-perfeito-vs-imperfeito-b1 subjuntivo-presente-b1 gerundio-b1 tempos-compostos-b1
    participio-passado-b1 ser-vs-estar-b1 imperativo-b1 futuro-presente-b1 periodo-hipotico-b1 verbos-reflexos-b1
    tempos-da-narrativa-b2 mais-que-perfeito-b2 futuro-epistemico-b2 futuro-composto-b2 futuro-do-preterito-b2
    subjuntivo-presente-perfeito-b2 subjuntivo-imperfeito-mais-que-perfeito-b2 concordancia-subjuntivo-b2
    indicativo-subjuntivo-b2 periodos-hipoteticos-b2 infinitivo-pessoal-b2 voz-passiva-tempos-b2
    se-passivador-indeterminador-b2 causativos-perceptivos-b2 relativas-subjuntivo-b2 gerundio-relacoes-b2
    participio-oracoes-reduzidas-b2 infinitivo-controle-b2 relacoes-temporais-b2 finalidade-condicao-b2
    concordancia-tempos-modos-c1 alternancias-subjuntivo-c1 condicional-evidencial-c1 futuro-modal-c1
    presente-historico-c1 aspecto-tempos-compostos-c1 passiva-estado-processo-c1 construcoes-com-se-c1
    causativos-perceptivos-c1 infinitivo-pessoal-avancado-c1 oracoes-reduzidas-c1 gerundio-controle-c1
    participio-absoluto-c1 condicoes-implicitas-c1 discurso-relatado-c1
    perspectiva-temporal-c2 aspecto-reformulacao-c2 contrafactuais-mistos-c2 modo-relativas-comparativas-c2
    discurso-indireto-livre-c2 passiva-desagentivacao-c2 alternancias-valencia-c2 medio-reflexivo-c2
    infinitivo-substantivado-c2 gerundio-marcado-c2
  `,
  ruso: `
    presente-verbos negacion-ne verbos-movimiento futuro-byt verbos-irregulares-basicos imperativo
    pasado-verbos aspecto-verbal futuro-imperfectivo futuro-perfectivo verbos-prefijados condicional
    verbos-movimiento-prefijados-b1 participios-activos-b1 participios-pasivos-b1 deeprichastiya-b1
    aspecto-perfectivo-imperfectivo-b1 condicional-subjuntivo-b1 discurso-indirecto-b1 prefijos-verbos-b1
    verbos-reflexivos-b1 impersonales-modales-b1 futuro-perfectivo-b1 participios-adjetivales-b1
    aspect-narrative-b2 aspect-negation-b2 aspect-imperative-b2 future-modality-b2 temporal-relations-b2
    motion-prefix-direction-b2 motion-habitual-b2 motion-transport-b2 participles-b2 gerunds-b2 passive-reflexive-b2
    condition-concession-b2 reported-speech-b2 prefix-aspect-c1 aktionsart-c1 aspect-modal-infinitive-c1
    tense-perspective-c1 epistemic-modality-c1 impersonal-modal-c1 motion-metaphor-c1 participle-compression-c1
    gerund-constraints-c1 agent-suppression-c1 counterfactual-c1 asyndetic-condition-c1
    aspect-context-c2 aspect-scope-negation-c2 viewpoint-tense-c2 event-packaging-c2 impersonal-responsibility-c2
    detached-constructions-c2 negation-readings-c2 free-indirect-discourse-c2 historical-forms-c2
  `,
  japones: `
    desu-masu arimasu-imasu masu-kei-conjugacion tai-form te-form-permission negacion-completa
    invitaciones-masenka-mashou te-form-sequence-a2 te-iru-a2 ta-koto-ga-aru-a2 tari-tari-a2 kanoukei-a2 ukemi-a2
    nakereba-naranai-a2 te-mo-ii-a2 to-omoimasu-a2 kamoshirenai-a2 deshou-a2 n-desu-a2 tara-condicional-a2
    to-condicional-a2 noun-modification-a2 nagara-a2 mae-ni-ato-de-a2 ageru-morau-kureru-a2
    you-ni-naru-b1 koto-ni-suru-naru-b1 shieki-saseru-b1 ukemi-rareru-b1 te-shimau-b1 bakari-b1
    sou-b1 hazu-da-b1 nakerebanaranai-b1 toutsutsuaru-b1 ni-chigainai-b1 tokoro-b1 beki-b1 tameni-b1 yooni-b1
    narrative-aspect-b2 completion-result-b2 change-development-b2 duration-since-b2 obligation-necessity-b2
    permission-prohibition-b2 risk-tendency-b2 certainty-inference-b2 evidence-appearance-b2 reported-information-b2
    advanced-conditionals-b2 sequence-immediacy-b2 correlated-change-b2 nominalization-b2 relative-clauses-b2
    causative-passive-b2 honorific-system-b2 giving-receiving-b2 quotation-transformation-b2 wake-mono-koto-b2
    temporal-outcomes-c1 unavoidable-response-c1 institutional-constraint-c1 unique-condition-c1
    high-stakes-condition-c1 impossibility-restraint-c1 advanced-inference-c1 academic-nominalization-c1
    impersonal-passive-c1 causative-responsibility-c1 honorific-register-shift-c1 written-style-consistency-c1
    compound-predicates-c1 stance-sentence-final-c1 scope-negation-c2 modality-gradient-c2 narrative-viewpoint-c2
    perspective-shift-c2 free-indirect-discourse-c2 nominal-density-c2 politeness-switching-c2 honorific-social-stance-c2
  `,
  coreano: `
    ieoyo-yeyo isseoyo-eopsoyo haeyo-presente negacion querer-goshipda conjuncion-hago pasado-asseoyo forma-formal-habnida
    verbos-irregulares-pasado-a2 futuro-rl-geoyeyo-a2 condicional-eumyeon-a2 conector-aseo-a2 razon-gittaemune-a2
    intencion-ryogo-hada-a2 capacidad-rl-su-itda-a2 obligacion-aya-hada-a2 negacion-ji-anta-a2 razon-niikka-a2
    durante-neun-dongane-a2 clausulas-relativas-a2 parecer-neun-geot-gatda-a2 honorificos-a2 antes-despues-a2
    progresivo-go-itda-a2 discurso-reportado-a2
    passado-reminiscencia-b1 futuro-intencion-b1 ge-doeda-b1 kiro-hada-b1 condicional-erado-eurely-b1
    causal-gi-ttaemune-b1 posibilidad-su-itda-b1 estado-mantener-chae-b1 alternativa-geona-b1 proporcion-euttorok-b1
    oportunidad-gime-b1 inmediato-jamaja-b1 despues-gona-seo-b1 simultaneo-eumyeonseo-b1 obligacion-eoyahada-b1
    forzosidad-subakkeneopsda-b1 pasiva-jeosudo-b1 causativa-shichang-b1 proposito-dorok-b1 observacion-neyo-b1
    deoreo-hoesang-b2 deon-atdeon-b2 gon-hada-b2 eo-oda-gada-b2 eo-beorida-b2 go-malda-b2 l-ppeonhada-b2
    l-ri-eopda-b2 l-beophada-b2 neun-moyangida-b2 neun-semida-b2 gi-maryeonida-b2 gi-nareumida-b2
    neun-barame-b2 neun-tonge-b2 deorado-b2 l-jirado-b2 neun-han-b2 daganeun-b2 l-surok-b2 gie-gillae-b2
    neurago-b2 neun-daesine-b2 nopimmal-hwache-b2 myeongsahwa-gi-eum-b2
    deoni-atdeoni-c1 gie-mangjeongiji-c1 neun-mankeum-c1 neun-banmyeone-c1 l-ppundeoreo-c1 gineunkeonyeong-c1
    goseoya-c1 eo-ya-biroso-c1 gi-sipsangida-c1 gi-ilssuida-c1 neun-deuthada-c1 eun-chaero-c1 eo-notda-duda-c1
    l-manhada-c1 ji-aneul-su-eopda-c1 ji-aneulkka-sipda-c1 dago-haeseo-c1 dago-chida-c1 l-kka-bwa-c1
    neun-dedaga-c1 inyong-chukyak-c1 honorific-perspective-c1 myeongsahwa-nonmun-c1 bokhap-gwanhyeongjeol-c1
    eogam-jonggyeol-c1 register-jeonhwan-c1 seosa-sije-gwanjeom-c2 dongsa-sang-gangjeon-c2 jeungeonseong-cheungwi-c2
    yangtae-beomwi-c2 honhap-banjasils-c2 jayu-ganjeop-hwabeop-c2 inyong-daseongseong-c2 yeongyeoleomi-beomwi-c2
    bujeong-beomwi-c2 junggando-pidong-c2 sadong-chaegim-c2 gwanhyeongjeol-jungcheop-c2 myeongsahwa-mildo-c2
    gwanhyeong-yeonsoe-c2 susajeok-jogeon-c2 jonggyeol-honhap-c2
  `,
}

export const verbLessonSlugs: Record<string, ReadonlySet<string>> = Object.fromEntries(
  Object.entries(topics).map(([language, slugs]) => [language, new Set(slugs.trim().split(/\s+/).filter(Boolean))]),
)
