import type { GrammarTopic } from '../../types'

const endings = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'] as const
const subjects = ['je / j’', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'] as const
const singularAndThirdPlural = ['je / j’', 'tu', 'il / elle / on', 'ils / elles'] as const

function conjugationRows(verbs: Array<[infinitive: string, stem: string]>): string[][] {
  const header = ['Sujeto', ...verbs.map(([infinitive]) => infinitive)]
  return [
    header,
    ...subjects.map((subject, index) => [subject, ...verbs.map(([, stem]) => `${stem}${endings[index]}`)]),
  ]
}

const topic: GrammarTopic = {
  slug: 'imparfait',
  order: '03',
  color: '#1a2ecc',
  category: 'Verbos',
  level: 'A2',
  title: "El imparfait en francés",
  shortTitle: "Imparfait",
  metaTitle: "L'imparfait en français A2 — formation et emploi: il faisait beau, je mangeais toujours",
  description: "Usa el imparfait para decir cómo eran las cosas, qué hacías habitualmente o qué estaba pasando en un momento del pasado.",
  lead: "Quand j’étais enfant, je jouais au football tous les samedis. De niño, jugaba al fútbol todos los sábados.",

  outcomes: [
    "Formar el imparfait a partir de nous en presente.",
    "Conjugar être con la raíz ét-.",
    "Elegir entre imparfait y passé composé en un relato.",
  ],

  guide: {
    goal: "Expresar descripciones, estados y hábitos pasados usando el imparfait.",
    model: "Il faisait beau. / Je mangeais toujours des céréales le matin. / Nous habitions à Lyon.",
    formula: "Nous en presente − ons + -ais / -ais / -ait / -ions / -iez / -aient",
    decisions: [
      "Busca nous en presente. Por ejemplo, nous finissons.",
      "Quita -ons para obtener la raíz finiss-.",
      "Elige la terminación del sujeto. Con vous, finiss- + -iez da vous finissiez.",
      "Para être, parte de ét-. Con je, usa la forma j’étais.",
      "Identifica qué describes: un hábito, un estado o una acción en curso.",
    ],
    table: [
      ["Uso", "Ejemplo", "Español"],
      ["Hábito", "Je lisais tous les soirs.", "Leía todas las noches."],
      ["Descripción", "Il faisait froid.", "Hacía frío."],
      ["Estado", "J’étais fatigué.", "Estaba cansado."],
      ["Acción en curso", "Nous dînions quand il a appelé.", "Estábamos cenando cuando llamó."],
    ],
    mistakes: [
      "Je parleais → je parlais. La raíz de nous parlons es parl-.",
      "Il étais → il était. Con il, la terminación es -ait.",
      "Nous mangeions → nous mangions. Delante de -ions, escribe mang-.",
    ],
  },

  seo: [
    {
      heading: 'Cómo se forma el imparfait',
      paragraphs: [
        "Empieza con nous en presente, quita -ons y añade la terminación de la persona. Por ejemplo, nous parlons → parl- → tu parlais. En cada cuadro, busca el infinitivo arriba y baja hasta la fila del sujeto. Con vous queda parl- + -iez → vous parliez.",
        "En parler, las formas parlais, parlait y parlaient suenan igual. Al escribir, guíate por el sujeto: La prof parlait lleva -ait porque el sujeto equivale a elle. Les élèves parlaient lleva -aient porque el sujeto equivale a ils. Con nous y vous oirás formas distintas: parlions y parliez.",
      ],
    },
    {
      heading: 'Los tres grupos de verbos',
      paragraphs: [
        "Los tres grupos comparten las terminaciones del imparfait, marcadas en rojo. Debajo de cada infinitivo tienes la forma de nous en presente para encontrar la raíz. De nous finissons sale finiss-, y de nous vendons sale vend-. Por eso escribimos je finissais y je vendais.",
        "Para ubicar un verbo en -ir, compara finir y sortir. Finir pertenece al segundo grupo y tiene nous finissons. Sortir pertenece al tercero y tiene nous sortons. Aller también es del tercer grupo. En el imparfait da j’allais porque su raíz sale de nous allons.",
      ],
      tables: [
        {
          caption: 'Primer grupo',
          intro: 'Modelo regular en -er, como parler.',
          kind: 'conjugation',
          endings,
          columnNotes: ['nous parlons', 'nous aimons', 'nous travaillons'],
          rows: conjugationRows([['parler', 'parl'], ['aimer', 'aim'], ['travailler', 'travaill']]),
        },
        {
          caption: 'Segundo grupo',
          intro: 'Modelo regular en -ir, con nous en -issons.',
          kind: 'conjugation',
          endings,
          columnNotes: ['nous finissons', 'nous choisissons', 'nous réussissons'],
          rows: conjugationRows([['finir', 'finiss'], ['choisir', 'choisiss'], ['réussir', 'réussiss']]),
        },
        {
          caption: 'Tercer grupo',
          intro: 'Incluye verbos irregulares en presente, como aller y faire. Aquí siguen la regla de nous.',
          kind: 'conjugation',
          endings,
          columnNotes: ['nous allons', 'nous sortons', 'nous voyons', 'nous vendons', 'nous prenons', 'nous faisons', 'nous lisons'],
          rows: conjugationRows([
            ['aller', 'all'], ['sortir', 'sort'], ['voir', 'voy'], ['vendre', 'vend'],
            ['prendre', 'pren'], ['faire', 'fais'], ['lire', 'lis'],
          ]),
        },
      ],
    },
    {
      heading: 'Más verbos irregulares del tercer grupo',
      paragraphs: [
        "En el presente, verbos como pouvoir y boire cambian de raíz según la persona. Para formar el imparfait, parte de nous. En croire, conserva la y delante de la i de -ions y -iez, como en nous croyions y vous croyiez.",
      ],
      tables: [
        {
          caption: 'Modelos en -ir y -oir',
          intro: 'Je peux → nous pouvons → je pouvais.',
          kind: 'conjugation',
          endings,
          columnNotes: ['nous venons', 'nous tenons', 'nous pouvons', 'nous voulons', 'nous devons', 'nous savons'],
          rows: conjugationRows([
            ['venir', 'ven'], ['tenir', 'ten'], ['pouvoir', 'pouv'],
            ['vouloir', 'voul'], ['devoir', 'dev'], ['savoir', 'sav'],
          ]),
        },
        {
          caption: 'Modelos en -re',
          intro: 'Je bois → nous buvons → je buvais.',
          kind: 'conjugation',
          endings,
          columnNotes: ['nous disons', 'nous écrivons', 'nous mettons', 'nous buvons', 'nous croyons'],
          highlightedSubjects: { croire: ['nous', 'vous'] },
          rows: conjugationRows([
            ['dire', 'dis'], ['écrire', 'écriv'], ['mettre', 'mett'],
            ['boire', 'buv'], ['croire', 'croy'],
          ]),
        },
      ],
    },
    {
      heading: 'La raíz irregular de être',
      paragraphs: [
        "Être tiene una raíz propia en el imparfait, ét-. Añádele las mismas terminaciones. Como étais empieza por vocal, je se convierte en j’. Escribe j’étais, como en J’étais à la maison (estaba en casa).",
        "Avoir sigue la regla general. Quita -ons de nous avons y obtienes av-. Puedes comparar j’étais fatigué (estaba cansado) con j’avais faim (tenía hambre). Las dos formas llevan -ais y la vocal inicial pide j’.",
      ],
      tables: [
        {
          caption: 'Être y avoir',
          intro: 'Las formas de être con raíz ét- aparecen resaltadas.',
          kind: 'conjugation',
          endings,
          columnNotes: ['raíz ét-', 'nous avons'],
          highlightedSubjects: { être: subjects },
          rows: conjugationRows([['être', 'ét'], ['avoir', 'av']]),
        },
      ],
    },
    {
      heading: 'Cambios de ortografía',
      paragraphs: [
        "Con manger, conserva la e de mange- delante de a para mantener el sonido de la g: je mangeais. Delante de i, escribe nous mangions y vous mangiez. Con commencer, usa ç delante de a, como en je commençais, y c delante de i, como en nous commencions.",
        "En étudier, la raíz étudi- ya termina en i. Al añadir -ions o -iez aparecen dos íes seguidas: nous étudiions y vous étudiiez. Puedes comprobarlo comparando el presente nous étudions con el imparfait nous étudiions.",
        "Fíjate también en voir, del tercer grupo. La raíz voy- termina en y. Al añadir -ions y -iez mantenemos la y seguida de i en nous voyions y vous voyiez.",
      ],
      tables: [
        {
          caption: 'Ortografía del primer grupo',
          intro: 'Fíjate en la e de manger, la ç de commencer y la doble i de étudier.',
          kind: 'conjugation',
          endings,
          columnNotes: ['nous mangeons', 'nous commençons', 'nous étudions'],
          highlightedSubjects: {
            manger: singularAndThirdPlural,
            commencer: singularAndThirdPlural,
            étudier: ['nous', 'vous'],
          },
          rows: [
            ['Sujeto', 'manger', 'commencer', 'étudier'],
            ['je / j’', 'mangeais', 'commençais', 'étudiais'],
            ['tu', 'mangeais', 'commençais', 'étudiais'],
            ['il / elle / on', 'mangeait', 'commençait', 'étudiait'],
            ['nous', 'mangions', 'commencions', 'étudiions'],
            ['vous', 'mangiez', 'commenciez', 'étudiiez'],
            ['ils / elles', 'mangeaient', 'commençaient', 'étudiaient'],
          ],
        },
      ],
    },
    {
      heading: 'Cuándo se usa el imparfait',
      paragraphs: [
        "Utilízalo para describir un lugar, el clima o el estado de una persona en el pasado. También sirve para contar lo que hacías por costumbre o lo que estaba en curso en un momento dado. En español puede corresponder a formas como jugaba, tenía y estaba leyendo.",
        "Para hablar del clima puedes usar il pleuvait (llovía). Para decir que hacía falta algo, usa il fallait. Aprende estas formas impersonales como expresiones con il.",
        "Expresiones como souvent, tous les jours y chaque été ayudan a presentar hábitos. Para describir un momento también puedes usar à ce moment-là. Por ejemplo, À ce moment-là, je travaillais à Lyon sitúa el trabajo en el tiempo que estás contando.",
      ],
      table: [
        ['Uso', 'Ejemplo en francés', 'En español'],
        ['Hábito', 'Tous les étés, nous allions à la mer.', 'Todos los veranos íbamos al mar.'],
        ['Descripción', 'Il faisait froid et les rues étaient vides.', 'Hacía frío y las calles estaban vacías.'],
        ['Estado', 'Elle avait peur du noir.', 'Le daba miedo la oscuridad.'],
        ['Acción en curso', 'À huit heures, nous dînions.', 'A las ocho estábamos cenando.'],
      ],
    },
    {
      heading: 'Imparfait o passé composé',
      paragraphs: [
        "En un relato, el imparfait puede mostrar lo que ya estaba pasando y el passé composé presentar lo que ocurrió. En Je lisais quand le téléphone a sonné, la lectura estaba en curso cuando sonó el teléfono. La misma frase te permite situar el evento dentro de su contexto.",
        "Una palabra como hier puede aparecer con los dos tiempos. En Hier à huit heures, je dînais cuentas qué hacías en ese momento. En Hier, j’ai dîné chez Léa cuentas dónde cenaste como un hecho completo. Para elegir, fíjate en cómo quieres presentar la acción.",
        "Un hecho completo también puede durar mucho tiempo. J’ai habité à Lyon pendant dix ans dice cuánto duró esa etapa de tu vida. J’habitais à Lyon quand j’ai rencontré Léa usa la misma acción para situar otro hecho.",
      ],
      table: [
        ['Qué quieres contar', 'Imparfait', 'Passé composé'],
        ['Una rutina o una ocasión', 'Le samedi, je jouais au tennis.', 'Samedi dernier, j’ai joué au tennis.'],
        ['El ambiente y lo que pasó', 'Il pleuvait.', 'J’ai ouvert mon parapluie.'],
        ['Cómo te sentías y qué hiciste', 'J’étais fatigué.', 'Je suis rentré tôt.'],
        ['Qué estaba pasando y qué ocurrió', 'Nous dînions.', 'Le téléphone a sonné.'],
      ],
    },
    {
      heading: 'Errores frecuentes',
      paragraphs: [
        "Para revisar una frase, identifica el sujeto y busca su fila. On usa la misma forma que il y elle, incluso cuando significa «nosotros»: On allait à la plage. Si cambias on por nous, cambia también el verbo: Nous allions à la plage.",
        "Practica con una frase corta. Empieza por Avant, je lisais le soir, pásala a nous y vuelve a escribirla con votre famille como sujeto. Después inventa un hecho que ocurrió en uno de esos momentos y combínalo con la escena. Por ejemplo, Nous lisions quand quelqu’un a frappé à la porte.",
      ],
      table: [
        ['Error', 'Forma correcta', 'Qué revisar'],
        ['je parleais', 'je parlais', 'Nous parlons da parl-.'],
        ['il étais', 'il était', 'Il lleva -ait.'],
        ['on allions', 'on allait', 'On se conjuga como il.'],
        ['nous mangeions', 'nous mangions', 'Delante de -ions se escribe mang-.'],
        ['vous étudiez', 'vous étudiiez', 'En imparfait aparecen dos íes.'],
      ],
    },
  ],

  visual: {
    mode: 'scene',
    teacherLens: "Parte de nous en presente y elige la terminación del sujeto. Para être, usa la raíz ét-.",
    graphicPrompt: "Línea de tiempo con una acción en curso y un hecho que ocurre durante ella: Je lisais quand le téléphone a sonné.",
    scene: [
      ["Quand j'étais enfant, j'habitais à Lyon.", "Cuando era niño(a), vivía en Lyon."],
      ["Il faisait beau et nous jouions dans le jardin.", "Hacía buen tiempo y jugábamos en el jardín."],
      ["Tous les soirs, elle lisait avant de dormir.", "Todas las noches, ella leía antes de dormir."],
      ["Nous allions souvent au marché le dimanche.", "Íbamos al mercado frecuentemente los domingos."],
      ["Il était tard et j'étais fatigué.", "Era tarde y estaba cansado."],
    ],
    learnerModes: ["reading", "choosing", "typing"],
    reviewFocus: ["raíz de nous + terminaciones", "être irrégulier", "marcadores temporales"],
  },

  practice: {
    levels: [
      {
        id: 'l1',
        title: "Reconocer el imparfait",
        tag: "Opción múltiple",
        intro: "Elige la forma correcta del imparfait para completar la frase.",
        type: 'choice',
        items: [
          {
            scene: "La infancia",
            lines: [["Mamá", "Quand j'étais petite, je ___ au tennis tous les samedis."]],
            options: ["jouais", "joue", "jouerai", "ai joué"],
            answer: "jouais",
            explain: "Imparfait de jouer (hábito pasado): je jouais. Raíz: jou- + -ais.",
          },
          {
            scene: "El clima",
            lines: [["Ana", "Il ___ très froid ce jour-là."]],
            options: ["faisait", "fait", "fera", "a fait"],
            answer: "faisait",
            explain: "Imparfait de faire (descripción): il faisait. Raíz: fais- + -ait.",
          },
          {
            scene: "El estado de ánimo",
            lines: [["Tom", "J'___ très heureux quand j'habitais à Paris."]],
            options: ["étais", "suis", "serai", "ai été"],
            answer: "étais",
            explain: "Imparfait de être (estado pasado): j'étais. Raíz irregular: ét- + -ais.",
          },
          {
            scene: "La rutina",
            lines: [["Prof", "Nous ___ au café tous les matins avant le travail."]],
            options: ["allions", "allons", "irons", "sommes allés"],
            answer: "allions",
            explain: "Imparfait de aller (hábito): nous allions. Raíz: all- + -ions.",
          },
          {
            scene: "La descripción",
            lines: [["Lucie", "Les rues ___ vides et il n'y avait personne."]],
            options: ["étaient", "sont", "seront", "ont été"],
            answer: "étaient",
            explain: "Imparfait de être (descripción): ils/elles étaient. Raíz: ét- + -aient.",
          },
          {
            scene: "La costumbre",
            lines: [["Carlos", "Vous ___ souvent ensemble quand vous étiez étudiants?"]],
            options: ["sortiez", "sortez", "sortirez", "êtes sortis"],
            answer: "sortiez",
            explain: "Imparfait de sortir (hábito): vous sortiez. Raíz de nous (nous sortons → sort-) + -iez.",
          },
        ],
      },
      {
        id: 'l2',
        title: "Dos formas del imparfait",
        tag: "2 espacios",
        intro: "Elige la raíz y la terminación correctas para formar el imparfait.",
        type: 'dual',
        items: [
          {
            scene: "Recuerdos de infancia",
            lines: [["Grand-père", "Quand j'[[0]] enfant, nous [[1]] souvent à la campagne."]],
            blanks: [
              { options: ["étais", "suis", "serai"], answer: "étais", explain: "Être en imparfait: j'étais." },
              { options: ["allions", "allons", "irons"], answer: "allions", explain: "Aller en imparfait: nous allions." },
            ],
          },
          {
            scene: "La descripción de una noche",
            lines: [["Marie", "Il [[0]] nuit et il [[1]] beaucoup."]],
            blanks: [
              { options: ["faisait", "fait", "fera"], answer: "faisait", explain: "Faire en imparfait: il faisait (nuit = era de noche)." },
              { options: ["pleuvait", "pleut", "pleuvra"], answer: "pleuvait", explain: "Pleuvoir en imparfait: il pleuvait." },
            ],
          },
          {
            scene: "Los hábitos de antes",
            lines: [["Sofía", "Avant, tu [[0]] souvent et tu [[1]] beaucoup de livres."]],
            blanks: [
              { options: ["sortais", "sors", "sortiras"], answer: "sortais", explain: "Sortir en imparfait: tu sortais." },
              { options: ["lisais", "lis", "liras"], answer: "lisais", explain: "Lire en imparfait: tu lisais." },
            ],
          },
          {
            scene: "El ambiente en el café",
            lines: [["Lucas", "Les gens [[0]] et il y [[1]] une belle musique."]],
            blanks: [
              { options: ["parlaient", "parlent", "parleront"], answer: "parlaient", explain: "Parler en imparfait: ils parlaient." },
              { options: ["avait", "a", "aura"], answer: "avait", explain: "Avoir en imparfait: il y avait." },
            ],
          },
        ],
      },
      {
        id: 'l3',
        title: "Los recuerdos de Emma",
        tag: "Texto guiado",
        intro: "Completa el texto eligiendo las formas correctas del imparfait.",
        type: 'guidedText',
        scene: "Emma recuerda su infancia en Bretaña",
        text: "Quand j'[[0]] enfant, nous [[1]] dans une petite maison en Bretagne. L'été, il [[2]] souvent beau et nous [[3]] à la plage tous les jours. Le soir, ma mère nous [[4]] des histoires avant de dormir.",
        blanks: [
          { options: ["étais", "suis", "serai"], answer: "étais", explain: "Être en imparfait, 1.ª pers. sing.: j'étais." },
          { options: ["habitions", "habitons", "habiterons"], answer: "habitions", explain: "Habiter en imparfait, 1.ª pers. pl.: nous habitions." },
          { options: ["faisait", "fait", "fera"], answer: "faisait", explain: "Faire en imparfait, 3.ª pers. sing.: il faisait." },
          { options: ["allions", "allons", "irons"], answer: "allions", explain: "Aller en imparfait, 1.ª pers. pl.: nous allions." },
          { options: ["racontait", "raconte", "racontera"], answer: "racontait", explain: "Raconter en imparfait, 3.ª pers. sing.: elle racontait." },
        ],
      },
      {
        id: 'l4',
        title: "Antes y ahora",
        tag: "Texto libre",
        intro: "Escribe las formas correctas del imparfait sin ayuda de opciones.",
        type: 'freeText',
        scene: "Julien compara su vida de antes con la de ahora",
        text: "Avant, j'[[0]] à Lyon. Tous les jours, j'[[1]] au bureau à pied. Mes collègues et moi, nous [[2]] souvent au café. Le week-end, il [[3]] généralement beau. Maintenant, tout ça [[4]] un beau souvenir.",
        blanks: [
          { answer: "habitais", accepted: ["habitais"], explain: "Habiter en imparfait: j'habitais." },
          { answer: "allais", accepted: ["allais"], explain: "Aller en imparfait: j'allais." },
          { answer: "allions", accepted: ["allions"], explain: "Aller en imparfait, nous: nous allions." },
          { answer: "faisait", accepted: ["faisait"], explain: "Faire en imparfait: il faisait (beau)." },
          { answer: "est", accepted: ["est", "reste"], explain: "\"Maintenant\" indica presente, no imparfait." },
        ],
      },
      {
        id: 'l5',
        title: "Construir frases en imparfait",
        tag: "Producción guiada",
        intro: "Escribe la frase completa en imparfait según las indicaciones.",
        type: 'write',
        items: [
          {
            scene: "Un hábito de infancia",
            prompt: "Escribe: \"De niño(a), yo leía todos los días.\" (Quand j'étais enfant / je / lire / tous les jours)",
            answer: "Quand j'étais enfant, je lisais tous les jours.",
            accepted: ["je lisais tous les jours", "j'étais enfant, je lisais"],
            explain: "Imparfait de lire: je lisais. Raíz de nous (nous lisons → lis-) + -ais.",
          },
          {
            scene: "La descripción del tiempo",
            prompt: "Escribe: \"Hacía buen tiempo y había mucha gente.\" (Il / faire / beau / et / il y avoir / beaucoup de monde)",
            answer: "Il faisait beau et il y avait beaucoup de monde.",
            accepted: ["il faisait beau et il y avait", "faisait beau", "y avait beaucoup de monde"],
            explain: "Faire → il faisait. Avoir (il y a) → il y avait. Ambos en imparfait para descripción.",
          },
          {
            scene: "La costumbre de los abuelos",
            prompt: "Escribe: \"Mis abuelos vivían en el campo.\" (Mes grands-parents / habiter / à la campagne)",
            answer: "Mes grands-parents habitaient à la campagne.",
            accepted: ["mes grands-parents habitaient", "habitaient à la campagne"],
            explain: "Habiter en imparfait: ils habitaient. Raíz: habit- + -aient.",
          },
        ],
      },
      {
        id: 'l6',
        title: "Mon enfance en imparfait",
        tag: "Escritura libre",
        intro: "Describe tu infancia usando el imparfait con al menos 3 verbos diferentes.",
        type: 'write',
        items: [
          {
            scene: "Tu ciudad o pueblo de infancia",
            prompt: "¿Dónde vivías y cómo era? (J'habitais... / C'était... / Il y avait...)",
            answer: "J'habitais à Bogotá. C'était une grande ville. Il y avait beaucoup de circulation.",
            accepted: ["j'habitais", "c'était", "il y avait", "nous habitions"],
            explain: "Imparfait para descripción: j'habitais, c'était, il y avait, il faisait...",
          },
          {
            scene: "Tus actividades de infancia",
            prompt: "¿Qué hacías habitualmente de niño(a)? (Quand j'étais enfant, je...)",
            answer: "Quand j'étais enfant, je jouais au football et je regardais des dessins animés.",
            accepted: ["je jouais", "je regardais", "j'allais", "nous allions", "je lisais", "je mangeais"],
            explain: "Imparfait para hábitos: jouer → je jouais; regarder → je regardais.",
          },
          {
            scene: "Una comparación",
            prompt: "Compara tu vida de antes con la de ahora. (Avant, je... / Maintenant, je...)",
            answer: "Avant, j'habitais à Lyon. Maintenant, j'habite à Paris.",
            accepted: ["avant", "maintenant", "imparfait"],
            explain: "Avant + imparfait para el pasado; maintenant + présent para el ahora.",
          },
        ],
      },
    ],
  },
}

export default topic
