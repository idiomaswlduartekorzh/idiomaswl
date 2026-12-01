type Answer = {
  question: string
  answer: string
  example: string
  translation: string
}

type Guide = {
  heading: string
  summary: string
  answers: [Answer, Answer]
  sources: readonly { label: string; href: string }[]
}

const weak = { label: 'IDS grammis · Verbos débiles y mixtos', href: 'https://grammis.ids-mannheim.de/progr@mm/4073' }
const strong = { label: 'IDS grammis · Clases de conjugación', href: 'https://grammis.ids-mannheim.de/kontrastive-grammatik/3618' }
const umlaut = { label: 'IDS grammis · Cambios de vocal en la conjugación', href: 'https://grammis.ids-mannheim.de/systematische-grammatik/2775' }
const participle = { label: 'IDS grammis · Formación del Partizip II', href: 'https://grammis.ids-mannheim.de/systematische-grammatik/1283' }
const auxiliary = { label: 'IDS grammis · Elección del auxiliar del Perfekt', href: 'https://grammis.ids-mannheim.de/systematische-grammatik/1219' }

const guides: Partial<Record<string, Guide>> = {
  'prasens-regelmaessig': {
    heading: 'Cómo se conjugan los verbos regulares en Präsens',
    summary: 'Conjuga el presente alemán con la regla general, la e de apoyo de TDMN, las silbantes y los verbos en -ern y -eln. Sigue el diagrama y compara las tablas.',
    answers: [
      {
        question: '¿Cómo se forma el Präsens en alemán?',
        answer: 'El Präsens sirve para hablar de hábitos, hechos generales y acciones actuales. Para conjugar un verbo del modelo general, separa la raíz del infinitivo y añade -e, -st, -t, -en, -t o -en según la persona. En spielen, por ejemplo, la raíz es spiel-. En las tablas, sigue la columna del verbo y cruza con la fila del sujeto.',
        example: 'Ich spiele jeden Samstag. Du spielst heute.',
        translation: 'Juego todos los sábados. Tú juegas hoy.',
      },
      {
        question: '¿Cuándo se añade una e de apoyo con la regla TDMN?',
        answer: 'En el patrón regular se añade e en du, er/sie/es e ihr si la raíz acaba en -t, -d o en ciertos grupos consonánticos con -m o -n. Así salen du arbeitest y du atmest. Los finales -mm, -hm, vocal + m, -nn, -hn y vocal + n conservan las terminaciones generales. En lernen y filmen ocurre lo mismo después de r y l. Si la raíz acaba en una silbante, como la z de tanzen, du toma -t.',
        example: 'Du arbeitest. Du wohnst. Du tanzt.',
        translation: 'Tú trabajas. Tú vives. Tú bailas.',
      },
    ],
    sources: [weak],
  },
  'prasens-unregelmaessig': {
    heading: 'Cómo cambian los verbos irregulares en Präsens',
    summary: 'Aprende qué formas cambian en du y er/sie/es. Compara los patrones e → i, e → ie y a → ä en el diagrama del presente alemán.',
    answers: [
      {
        question: '¿En qué personas cambia la vocal de la raíz?',
        answer: 'En estos verbos fuertes, el cambio aparece en du y er/sie/es. En la matriz, la regla 4 agrupa e → i, la 5 agrupa e → ie y la 6 reúne a → ä, au → äu y el caso o → ö de stoßen. Las otras personas conservan la vocal del infinitivo. Aprende el infinitivo junto con la forma de er/sie/es para reconocer el patrón cuando vuelvas a encontrarlo.',
        example: 'Ich sehe den Bus. Du siehst den Bus. Wir sehen den Bus.',
        translation: 'Veo el autobús. Tú ves el autobús. Vemos el autobús.',
      },
      {
        question: '¿Qué pasa si un cambio de raíz coincide con otra regla?',
        answer: 'En el diagrama toma primero la rama del cambio de vocal. Después comprueba cómo se une la terminación a esa raíz. En essen, la vocal cambia y la silbante hace que du tome -t. En halten, el cambio aparece en du hältst y er hält. La e de apoyo se conserva en ihr haltet.',
        example: 'Du isst jetzt. Er hält die Tür auf. Ihr haltet die Tür auf.',
        translation: 'Estás comiendo ahora. Él mantiene abierta la puerta. Ustedes mantienen abierta la puerta.',
      },
    ],
    sources: [umlaut, strong],
  },
  'praeteritum-basic-a2': {
    heading: 'Cómo se forma el Präteritum en alemán',
    summary: 'Distingue las cuatro reglas del pasado simple alemán. Compara machte, arbeitete, aß y dachte en el diagrama y las tablas por persona.',
    answers: [
      {
        question: '¿Cuándo se usa el Präteritum?',
        answer: 'El Präteritum es un pasado simple. Aparece con frecuencia en relatos escritos y noticias. En conversación también son habituales las formas de sein, haben y los modales, como war, hatte y konnte. Para aplicar el diagrama, compara el infinitivo con la forma de ich en pasado y fíjate en la raíz y la terminación.',
        example: 'Gestern war ich müde. Trotzdem arbeitete ich bis acht.',
        translation: 'Ayer estaba cansado. Aun así, trabajé hasta las ocho.',
      },
      {
        question: '¿Cómo distingo las cuatro reglas del Präteritum?',
        answer: 'Los débiles conservan la raíz: machen añade -te (regla 1) y arbeiten añade -ete con e de apoyo (regla 2). Los fuertes, como essen → aß, tienen una raíz de pasado y dejan ich y er/sie/es sin terminación (regla 3). Los mixtos, como denken → dachte, cambian la raíz y siguen usando las terminaciones débiles (regla 4).',
        example: 'Ich machte das Essen. Du dachtest an das Dessert.',
        translation: 'Preparé la comida. Tú pensaste en el postre.',
      },
    ],
    sources: [weak, strong],
  },
  'trennbare-verben-praeteritum-a2': {
    heading: 'Cómo se conjugan los verbos separables en Präteritum',
    summary: 'Clasifica la raíz del verbo en pasado y decide dónde va el prefijo. Compara aufmachen, ankommen y mitbringen con el diagrama del Präteritum.',
    answers: [
      {
        question: '¿Dónde va el prefijo separable en pasado?',
        answer: 'En una oración principal, conjuga la base en Präteritum y coloca el prefijo al final. Aufmachen sigue el modelo débil de machen: machte … auf. Ankommen sigue el modelo fuerte de kommen: kam … an. En una subordinada con weil, el verbo flexionado y el prefijo se escriben juntos al final: weil sie ankam.',
        example: 'Sie kam spät an. Ich machte die Tür auf.',
        translation: 'Ella llegó tarde. Yo abrí la puerta.',
      },
      {
        question: '¿Cómo uso el diagrama si el verbo tiene prefijo?',
        answer: 'Compara primero el infinitivo de la base con la forma de ich en pasado. En mitbringen, la base bringen cambia a brach- y toma -te. Eso lo coloca en la regla 4, igual que brachte. En una oración principal, vuelve a añadir mit al final. Para un prefijo inseparable, como ver- en verstehen, conserva el prefijo unido al verbo: verstand.',
        example: 'Er brachte Brot mit. Ich verstand die Frage.',
        translation: 'Trajo pan. Entendí la pregunta.',
      },
    ],
    sources: [weak, strong],
  },
  'prateritum-starke-verben-b1': {
    heading: 'Cómo distinguir verbos fuertes y mixtos en Präteritum',
    summary: 'Reconoce el Präteritum fuerte y el mixto por la raíz y la terminación. Compara essen → aß y denken → dachte en el diagrama.',
    answers: [
      {
        question: '¿Qué diferencia hay entre un verbo fuerte y uno mixto?',
        answer: 'En esta matriz ambos tienen una raíz de pasado. El fuerte usa esa raíz sola con ich y er/sie/es: ich aß, er aß. El mixto añade las terminaciones débiles: ich dachte, du dachtest, er dachte. Una e de apoyo en otra persona, como en du fandest, puede aparecer en un verbo fuerte. Comprueba primero la forma de ich.',
        example: 'Ich aß früh. Du fandest das Rezept. Sie dachte an das Salz.',
        translation: 'Comí temprano. Encontraste la receta. Ella pensó en la sal.',
      },
      {
        question: '¿El presente me dice cuál será la forma del pasado?',
        answer: 'La matriz permite comparar los patrones de un mismo verbo. Machen, trinken y denken tienen la misma regla general en Präsens. En Präteritum, machte es débil, trank es fuerte y dachte es mixto. Cuando estudies un verbo nuevo, memoriza sus tres formas de referencia y usa la tabla para conjugarlas.',
        example: 'machen – machte – gemacht / trinken – trank – getrunken / denken – dachte – gedacht',
        translation: 'hacer / beber / pensar',
      },
    ],
    sources: [strong, weak],
  },
  'perfekt-haben-a2': {
    heading: 'Cómo se forma el Perfekt con haben y Partizip II',
    summary: 'Forma el Perfekt con haben y el Partizip II. Decide la terminación y la posición de ge- con el diagrama de los códigos 11 a 53.',
    answers: [
      {
        question: '¿Cómo se forma el Perfekt con haben en alemán?',
        answer: 'Conjuga haben en presente según el sujeto y añade el Partizip II del verbo principal. En una oración principal declarativa como Ich habe gestern gearbeitet, el auxiliar ocupa la segunda posición y el participio cierra la oración. Haben se usa con la mayoría de verbos, incluidos los que llevan objeto directo y los que se usan reflexivamente.',
        example: 'Ich habe gestern gearbeitet. Sie hat das Buch gelesen.',
        translation: 'Ayer trabajé. Ella leyó el libro.',
      },
      {
        question: '¿Cómo leo los códigos del Partizip II?',
        answer: 'En la matriz WeLearn, la primera cifra distingue cinco grupos: débiles en -t, débiles en -et, verbos con el sufijo -ieren, fuertes en -en o -n y mixtos en -t. La segunda marca dónde va ge-: 1 al inicio, 2 después de un prefijo separable y 3 sin ge-. Aufmachen es 12, arbeiten es 21 y studieren es 33. La tercera familia siempre termina en 33, incluso en einstudiert.',
        example: 'machen → gemacht / aufmachen → aufgemacht / studieren → studiert',
        translation: 'hacer → hecho / abrir → abierto / estudiar → estudiado',
      },
    ],
    sources: [participle, auxiliary],
  },
  'perfekt-sein-a2': {
    heading: 'Cuándo usar sein en el Perfekt alemán',
    summary: 'Aprende a usar sein en el Perfekt con verbos de desplazamiento y cambio de estado. Compara el auxiliar y el participio en dos diagramas.',
    answers: [
      {
        question: '¿Qué verbos usan sein en el Perfekt?',
        answer: 'Sein suele acompañar verbos intransitivos que expresan el desplazamiento del sujeto o un cambio de estado. También se usa con sein, bleiben y werden. Conjuga el auxiliar según el sujeto: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. El participio conserva la misma forma: ich bin gefahren, wir sind gefahren.',
        example: 'Wir sind nach Hause gegangen. Das Kind ist eingeschlafen.',
        translation: 'Fuimos a casa. El niño se quedó dormido.',
      },
      {
        question: '¿El participio con sein siempre es irregular?',
        answer: 'Con sein también hay participios débiles. Reisen forma gereist (código 11) y passieren forma passiert (código 33 por el sufijo -ieren). Gehen forma el participio fuerte gegangen (41) y bleiben forma geblieben (41). Usa el diagrama del auxiliar para elegir sein y el del Partizip II para elegir la forma que va después.',
        example: 'Wir sind viel gereist. Was ist passiert?',
        translation: 'Viajamos mucho. ¿Qué pasó?',
      },
    ],
    sources: [auxiliary, participle],
  },
  'perfekt-haben-sein-b1': {
    heading: 'Cómo elegir entre haben y sein en el Perfekt',
    summary: 'Elige haben o sein según el uso del verbo. Compara ist gefahren y hat den Wagen gefahren, y separa esa decisión de la forma del Partizip II.',
    answers: [
      {
        question: '¿Cuándo se usa haben y cuándo se usa sein?',
        answer: 'Mira la oración completa. Con objeto directo, con uso reflexivo o con la mayoría de las actividades, el auxiliar suele ser haben. Con desplazamiento del sujeto o cambio de estado sin objeto directo, suele ser sein. Sein, bleiben y werden se construyen con sein. Con sitzen, stehen y liegen también hay variación regional.',
        example: 'Sie hat das Buch gelesen. Er hat sich beeilt. Das Kind ist eingeschlafen.',
        translation: 'Ella leyó el libro. Él se dio prisa. El niño se quedó dormido.',
      },
      {
        question: '¿Por qué fahren puede ir con los dos auxiliares?',
        answer: 'Cuando el sujeto se desplaza él mismo, se usa sein. Si el verbo tiene un objeto directo como den Wagen y significa conducirlo a un lugar, se usa haben. En los dos casos, gefahren conserva su código 41. Compara las oraciones del ejemplo para ver en qué parte aparece el cambio.',
        example: 'Er ist in die Garage gefahren. Er hat den Wagen in die Garage gefahren.',
        translation: 'Él entró conduciendo al garaje. Él metió el carro en el garaje.',
      },
    ],
    sources: [auxiliary, participle],
  },
}

export function getGermanVerbMatrixGuide(slug: string) {
  return guides[slug]
}
