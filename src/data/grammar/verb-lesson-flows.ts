export type VerbFlow = {
  slugs: string
  prompt: string
  kind?: 'timeline'
  cases: [condition: string, form: string, example: string, translation?: string][]
}

export const verbLessonFlows: VerbFlow[] = [
  {
    slugs: 'present-simple-affirmative',
    prompt: '¿Qué sujeto tiene el verbo?',
    cases: [
      ['I, you, we o they', 'Usa la forma base', 'They work on Mondays.', 'Trabajan los lunes.'],
      ['He, she o it', 'Añade -s, -es o -ies', 'She works. He watches TV. She studies.', 'Ella trabaja. Él ve la tele. Ella estudia.'],
    ],
  },
  {
    slugs: 'present-simple-negative present-simple-questions be-vs-do-questions-negatives',
    prompt: '¿Cuál es el verbo de la frase?',
    cases: [
      ['El verbo es be', 'Invierte be o añade not', 'Is she here? She is not here.', '¿Está aquí? Ella no está aquí.'],
      ['El verbo principal es work, study u otro similar', 'Usa do o does y la forma base', 'Does she work here? She does not work here.', '¿Trabaja aquí? Ella no trabaja aquí.'],
    ],
  },
  {
    slugs: 'past-simple-regular past-simple-irregular past-simple-questions',
    prompt: '¿Cómo quieres expresar el hecho pasado?',
    cases: [
      ['Afirmación con un verbo regular', 'Raíz + -ed o su variante ortográfica', 'They worked.', 'Trabajaron.'],
      ['Afirmación con un verbo irregular', 'Forma propia del verbo', 'They went.', 'Se fueron.'],
      ['Pregunta o negación', 'Did + verbo base', 'Did they go? They did not go.', '¿Se fueron? No se fueron.'],
    ],
  },
  {
    slugs: 'present-perfect-basic present-perfect-ever-never present-perfect-simple-b1 present-perfect-vs-past-simple',
    prompt: '¿Cómo sitúas la acción pasada?',
    cases: [
      ['Una experiencia o un resultado relevante ahora', 'Have / has + participio', 'She has already seen the film.', 'Ella ya ha visto la película.'],
      ['Un hecho dentro de un periodo pasado cerrado', 'Past simple', 'She saw the film yesterday.', 'Ella vio la película ayer.'],
    ],
  },
  {
    slugs: 'past-perfect-b1 narrative-tenses-b2',
    prompt: 'Del hecho anterior al presente',
    kind: 'timeline',
    cases: [
      ['Primero', 'Past perfect · had + participio', 'The train had left.', 'El tren ya había salido.'],
      ['Después', 'Past simple · momento de referencia', 'We arrived at the station.', 'Llegamos a la estación.'],
      ['Ahora', 'Momento desde el que se cuenta', 'We can take another train now.', 'Ya podemos tomar otro tren.'],
    ],
  },
  {
    slugs: 'past-perfect-continuous-b2',
    prompt: 'Una actividad en curso antes de otro momento pasado',
    kind: 'timeline',
    cases: [
      ['Primero', 'Past perfect continuous · had been + -ing', 'I had been waiting for twenty minutes.', 'Llevaba veinte minutos esperando.'],
      ['Después', 'Past simple · momento de referencia', 'The train arrived.', 'Llegó el tren.'],
    ],
  },
  {
    slugs: 'passato-prossimo-avere-a2 passato-prossimo-essere-a2',
    prompt: '¿Qué auxiliar lleva el verbo en el passato prossimo?',
    cases: [
      ['Transitivo con objeto directo en voz activa', 'Avere + participio', 'Ho scritto una lettera.', 'Escribí una carta.'],
      ['Reflexivo o un verbo como andare y partire', 'Essere + participio concordado', 'Giulia è partita.', 'Giulia se fue.'],
      ['Otro verbo intransitivo', 'Comprueba el auxiliar según el uso', 'Ha dormito. È arrivata.', 'Durmió. Ella llegó.'],
    ],
  },
  {
    slugs: 'trapassato-prossimo-a2 trapassato-prossimo-b1',
    prompt: 'Dos momentos del pasado',
    kind: 'timeline',
    cases: [
      ['Primero', 'Trapassato prossimo', 'Il treno era già partito.', 'El tren ya había salido.'],
      ['Después', 'Momento pasado de referencia', 'Siamo arrivati alla stazione.', 'Llegamos a la estación.'],
    ],
  },
  {
    slugs: 'congiuntivo-presente-b1 congiuntivo-passato-b1 congiuntivo-presente-passato-b2',
    prompt: '¿Cuándo ocurre lo que introduces con che?',
    cases: [
      ['A la vez o después de la referencia presente', 'Congiuntivo presente', 'Spero che tu venga domani.', 'Espero que vengas mañana.'],
      ['Antes de la referencia presente', 'Congiuntivo passato', 'Credo che siano già partiti.', 'Creo que ya se fueron.'],
    ],
  },
  {
    slugs: 'preterito-perfeito-irregular-a2',
    prompt: '¿Qué verbo quieres usar en un pasado terminado?',
    cases: [
      ['Identidad o desplazamiento', 'Ser e ir comparten fui, foi, fomos, foram', 'Fui professor. Fui ao mercado.', 'Fui profesor. Fui al mercado.'],
      ['Verbos como ter, fazer, vir o ver', 'Escoge la raíz irregular de la tabla', 'Tive tempo e fiz a tarefa.', 'Tuve tiempo e hice la tarea.'],
    ],
  },
  {
    slugs: 'futuro-conjuntivo-b1',
    prompt: '¿Qué forma va tras quando o se?',
    cases: [
      ['Verbo regular en una condición futura', 'Futuro do subjuntivo regular', 'Quando nós chegarmos, eu ligo.', 'Cuando lleguemos, llamo.'],
      ['Verbo con raíz irregular', 'Usa la raíz del futuro del subjuntivo', 'Quando ele fizer a tarefa, poderá sair.', 'Cuando haga la tarea, podrá salir.'],
    ],
  },
  {
    slugs: 'mais-que-perfeito-b2',
    prompt: 'Dos momentos del pasado',
    kind: 'timeline',
    cases: [
      ['Primero', 'Ter en imperfeito + participio', 'Ela já tinha saído.', 'Ella ya se había ido.'],
      ['Después', 'Pretérito perfeito simple', 'Eu cheguei.', 'Yo llegué.'],
    ],
  },
  {
    slugs: 'futuro-byt futuro-imperfectivo futuro-perfectivo futuro-perfectivo-b1 aspecto-verbal aspecto-perfectivo-imperfectivo-b1',
    prompt: '¿Cómo quieres presentar la acción futura?',
    cases: [
      ['Actividad, proceso o repetición', 'Imperfectivo · forma de быть + infinitivo', 'Завтра я буду читать книгу.', 'Mañana voy a leer un libro.'],
      ['Hecho completo o resultado', 'Perfectivo · una forma personal', 'К вечеру я прочитаю книгу.', 'Para la noche habré leído el libro.'],
    ],
  },
  {
    slugs: 'pasado-verbos',
    prompt: '¿Con quién concuerda el verbo en pasado?',
    cases: [
      ['Una persona o cosa de género masculino', 'Terminación regular -л', 'Он читал.', 'Él leía.'],
      ['Una persona o cosa de género femenino o neutro', 'Terminación regular -ла o -ло', 'Она читала.', 'Ella leía.'],
      ['Varias personas o cosas', 'Terminación regular -ли', 'Они читали.', 'Ellos leían.'],
    ],
  },
  {
    slugs: 'desu-masu masu-kei-conjugacion',
    prompt: '¿De qué grupo es el verbo?',
    cases: [
      ['Grupo 1 · godan', 'Pasa la sílaba final de la serie u a la serie i', '書く → 書きます', 'escribir'],
      ['Grupo 2 · ichidan', 'Quita る y añade ます', '食べる → 食べます', 'comer'],
      ['Grupo 3 · formas irregulares', 'Usa し o 来〔き〕 con ます', 'する → します · 来る → 来ます', 'hacer · venir'],
    ],
  },
  {
    slugs: 'te-form-permission te-form-sequence-a2 te-iru-a2 te-mo-ii-a2',
    prompt: '¿Qué cambio pide el verbo antes de て o で?',
    cases: [
      ['Godan', 'La última sílaba determina el cambio', '書く → 書いて · 読む → 読んで', 'escribir · leer'],
      ['Ichidan', 'Sustituye る por て', '食べる → 食べて', 'comer'],
      ['Irregulares y la excepción 行く', 'Aprende la forma propia', 'する → して · 来る → 来て · 行く → 行って', 'hacer · venir · ir'],
    ],
  },
  {
    slugs: 'haeyo-presente pasado-asseoyo',
    prompt: '¿Cuál es la última vocal de la raíz?',
    cases: [
      ['ㅏ o ㅗ', 'Presente -아요 · pasado -았어요', '가요 → 갔어요', 'voy → fui'],
      ['Otra vocal', 'Presente -어요 · pasado -었어요', '먹어요 → 먹었어요', 'como → comí'],
      ['Verbos con 하다', 'Presente 해요 · pasado 했어요', '공부해요 → 공부했어요', 'estudio → estudié'],
    ],
  },
  {
    slugs: 'forma-formal-habnida',
    prompt: '¿Cómo termina la raíz?',
    cases: [
      ['Vocal', 'Añade -ㅂ니다', '가다 → 갑니다', 'ir'],
      ['Consonante distinta de ㄹ', 'Añade -습니다', '먹다 → 먹습니다', 'comer'],
      ['Consonante ㄹ', 'Quita ㄹ y añade -ㅂ니다', '살다 → 삽니다', 'vivir'],
    ],
  },
  {
    slugs: 'futuro-rl-geoyeyo-a2',
    prompt: '¿Qué va antes de 거예요?',
    cases: [
      ['Raíz que acaba en vocal', 'Añade ㄹ al final de la sílaba', '가다 → 갈 거예요', 'iré'],
      ['Raíz que acaba en consonante distinta de ㄹ', 'Añade 을', '먹다 → 먹을 거예요', 'comeré'],
      ['Raíz que ya acaba en ㄹ', 'Conserva ㄹ', '살다 → 살 거예요', 'viviré'],
    ],
  },
]
