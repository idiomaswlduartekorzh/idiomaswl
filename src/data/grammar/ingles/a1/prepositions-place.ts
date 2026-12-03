import type { GrammarTopic } from '../../types'

export const prepositionsPlaceReference: Array<[preposition: string, use: string, example: string, translation: string]> = [
  ['in', 'Dentro de un espacio', 'The cat is in the box.', 'El gato está dentro de la caja.'],
  ['on', 'Sobre una superficie', 'The phone is on the desk.', 'El celular está sobre el escritorio.'],
  ['at', 'En un punto concreto', 'She is at the bus stop.', 'Ella está en la parada del bus.'],
  ['under', 'Debajo de', 'The bag is under the chair.', 'El bolso está debajo de la silla.'],
  ['next to', 'Al lado de', 'He is next to the window.', 'Él está al lado de la ventana.'],
  ['between', 'Entre', 'The park is between the bank and the café.', 'El parque está entre el banco y el café.'],
  ['behind', 'Detrás de', 'The car is behind the house.', 'El carro está detrás de la casa.'],
  ['in front of', 'Delante de', 'There is a tree in front of the building.', 'Hay un árbol delante del edificio.'],
]

const topic: GrammarTopic = {
  slug: 'prepositions-place',
  order: '14',
  color: '#b45309',
  category: 'Prepositions',
  level: 'A1',
  title: 'Preposiciones de lugar en inglés (Prepositions of Place)',
  shortTitle: 'Prepositions of Place',
  metaTitle: 'Prepositions of Place en Inglés A1 — in, on, at, under, next to',
  description:
    'Las preposiciones de lugar en inglés (in, on, at, under, next to, between, behind, in front of) indican dónde está algo o alguien. A diferencia del español, en inglés no cambian según el género o número del sustantivo, y su elección depende del tipo de espacio o relación física.',
  lead: 'Usa in, on, at y otras cinco preposiciones para decir dónde está algo o alguien. Consulta los ejemplos en inglés y español y practica con situaciones cotidianas.',
  outcomes: ['Ubica objetos con in/on/at', 'Describe posiciones relativas', 'Construye frases con be + preposición'],

  guide: {
    goal: 'Usar las preposiciones de lugar más comunes para indicar dónde está algo o alguien.',
    model: 'The book is on the table. / She is in the kitchen. / He is next to the door.',
    formula: 'Subject + be + preposition + place',
    decisions: [
      'in → para interiores, contenedores y áreas (in the room, in the box, in Colombia)',
      'on → para superficies (table, wall, floor)',
      'at → para puntos específicos o lugares funcionales (school, work, the bus stop)',
      'under → debajo de; above → encima de; behind → detrás de; in front of → delante de',
      'next to / beside → al lado de; between → entre referencias, como el banco y el café',
    ],
    table: [
      ['Preposición', 'Uso principal', 'Ejemplo'],
      ...prepositionsPlaceReference.map(([preposition, use, example]): [string, string, string] => [preposition, use, example]),
    ],
    mistakes: [
      'Si el libro está apoyado sobre la mesa, di "on the table".',
      '"At school" expresa que alguien está en el colegio en su actividad habitual. "At the school" señala un colegio concreto como ubicación.',
      'Para decir "delante de" un edificio, escribe "in front of" en tres palabras.',
    ],
  },

  seo: [
    {
      heading: '¿Qué son las preposiciones de lugar en inglés?',
      paragraphs: [
        'Las preposiciones de lugar (prepositions of place) son palabras que indican la posición o ubicación de algo o alguien en el espacio. Las más esenciales para el nivel A1 son: in, on, at, under, next to, between, behind e in front of.',
        'A diferencia del español, las preposiciones en inglés no cambian según el género o número del sustantivo que las acompañan. Siempre mantienen su forma base, lo que simplifica mucho su aprendizaje.',
      ],
    },
    {
      heading: 'In, on y at: los tres más importantes',
      paragraphs: [
        '"In" se usa con espacios cerrados o que contienen algo: in the room (en el cuarto), in the bag (en la bolsa), in Spain (en España). También para barrios, ciudades y países.',
        '"On" se usa con superficies: on the table (en/sobre la mesa), on the wall (en la pared), on the floor (en el piso). También con pisos de edificios: on the second floor.',
        '"At" indica un punto de referencia: at the bus stop (en la parada del bus). También se usa en expresiones como at school (en el colegio, como estudiante), at work (en el trabajo) y at home (en casa).',
      ],
      table: [
        ['Preposición', 'Espacio', 'Ejemplo'],
        ['in', 'Interior / contenedor', 'The keys are in the drawer.'],
        ['on', 'Superficie', 'The cup is on the counter.'],
        ['at', 'Punto / función', 'She is at the office.'],
      ],
    },
    {
      heading: 'Preposiciones de posición relativa',
      paragraphs: [
        '"Under" (debajo de) y "above/over" (encima de) describen relaciones verticales. "Behind" (detrás de) e "in front of" (delante de) describen relaciones de profundidad.',
        '"Next to" y "beside" significan "al lado de". Usa "between" para indicar que algo está entre referencias concretas. Por ejemplo, un café puede quedar between the bank and the pharmacy y un botón puede quedar between two shelves.',
        'Después de la preposición, indica qué objeto, lugar o persona tomas como referencia: next to the door, under the bed, behind me.',
      ],
    },
    {
      heading: 'Estructura: be + preposición de lugar',
      paragraphs: [
        'En inglés A1, las preposiciones de lugar funcionan con el verbo "be" (is/are/am): The book is on the table. My parents are at home. I am in the kitchen.',
        'También pueden usarse con "there is/there are": There is a cat under the chair. There are books on the shelf.',
        'En estas descripciones, coloca la preposición antes de la referencia: on the table o next to me.',
      ],
    },
    {
      heading: 'Errores comunes de hispanohablantes',
      paragraphs: [
        'En español usamos "en" para casi todo: en la mesa, en la caja, en el trabajo. En inglés hay que elegir entre in, on y at según el tipo de espacio, lo que requiere práctica.',
        'Otro error frecuente es traducir "al lado de" como "in the side of" — la forma correcta es "next to" o "beside".',
        'En una descripción de lugar, usa "in front of" para decir "delante de": The car is in front of the house. Escribe la expresión en tres palabras.',
      ],
    },
    {
      heading: '¿Cuándo se usa in, on y at para lugar en inglés?',
      paragraphs: [
        'Usa "in" para interiores o áreas (in the room, in Bogotá, in the car), "on" para superficies (on the table, on the wall) y "at" para puntos concretos (at the door, at the bus stop). En transportes como el bus se suele decir "on the bus".',
      ],
    },
    {
      heading: '¿Cuál es la diferencia entre "in" y "at" para lugares?',
      paragraphs: [
        '"In the school" significa que estás dentro del edificio. "At the school" ubica a alguien en ese colegio concreto: I’ll meet you at the school (nos vemos en el colegio). "At school" suele indicar que la persona está en el colegio como parte de su jornada de estudiante.',
      ],
    },
    {
      heading: '¿Cómo se dice "en" (lugar) en inglés?',
      paragraphs: [
        'Depende: espacio cerrado → in ("en la habitación" = in the room); superficie → on ("en la mesa" = on the table); punto concreto → at ("en la parada" = at the bus stop). El "en" español se reparte entre in, on y at según el tipo de lugar.',
      ],
    },
  ],

  visual: {
    mode: 'scene',
    teacherLens: 'Preposiciones de lugar más frecuentes en contextos cotidianos del nivel A1.',
    graphicPrompt: 'Ilustración de una habitación con objetos claramente etiquetados en distintas posiciones.',
    scene: [
      ['in', 'The phone is in the bag.'],
      ['on', 'The bag is on the chair.'],
      ['at', 'She is at home.'],
      ['under', 'The cat is under the table.'],
      ['next to', 'The lamp is next to the bed.'],
      ['between', 'The café is between the bank and the pharmacy.'],
      ['behind', 'The key is behind the door.'],
      ['in front of', 'There is a car in front of the house.'],
    ],
    learnerModes: ['reading', 'typing', 'choosing'],
    reviewFocus: ['in vs on vs at', 'next to vs between', 'multi-word prepositions'],
  },

  practice: {
    levels: [
      {
        id: 'level-1',
        title: 'Reconocimiento en contexto',
        tag: 'Opción múltiple',
        intro: 'Lee la pista y elige la preposición que describe la posición.',
        type: 'choice',
        items: [
          {
            scene: 'Pista: El peso del libro descansa sobre la repisa.',
            lines: [['', 'The book is ___ the shelf.']],
            options: ['in', 'on', 'at', 'under'],
            answer: 'on',
            explain: '"On" para superficies: the shelf (el estante) es una superficie.',
          },
          {
            scene: 'Pista: Tengo que abrir el bolso para sacar las llaves.',
            lines: [['', 'My keys are ___ my bag.']],
            options: ['on', 'in', 'at', 'next to'],
            answer: 'in',
            explain: '"In" para contenedores: la bolsa contiene las llaves.',
          },
          {
            scene: 'Pista: Ella está en el colegio tomando clase.',
            lines: [['', 'She is ___ school right now.']],
            options: ['under', 'on', 'at', 'behind'],
            answer: 'at',
            explain: '"At school" indica aquí que está en el colegio como estudiante.',
          },
          {
            scene: 'Pista: El gato duerme sobre la colcha, apoyado en el colchón.',
            lines: [['', 'The cat is sleeping ___ the bed.']],
            options: ['on', 'in', 'at', 'in front of'],
            answer: 'on',
            explain: '"On" porque el gato está sobre la superficie de la cama.',
          },
          {
            scene: 'Pista: El perro está en el piso, entre las patas de la mesa.',
            lines: [['', 'The dog is ___ the table.']],
            options: ['on', 'in', 'under', 'at'],
            answer: 'under',
            explain: '"Under" significa "debajo de": el perro está debajo de la mesa.',
          },
          {
            scene: 'Pista: De izquierda a derecha ves el supermercado, la farmacia y la panadería.',
            lines: [['', 'The pharmacy is ___ the supermarket and the bakery.']],
            options: ['between', 'next to', 'behind', 'in front of'],
            answer: 'between',
            explain: '"Between" cuando algo está en medio de dos referencias.',
          },
          {
            scene: 'Pista: El carro quedó frente a la fachada principal, del lado de la calle.',
            lines: [['', 'My car is parked ___ the building.']],
            options: ['in front of', 'in', 'on', 'behind'],
            answer: 'in front of',
            explain: '"In front of" significa "delante de" y se escribe en tres palabras.',
          },
          {
            scene: 'Pista: La lámpara está justo a la derecha del sofá, a la altura del apoyabrazos.',
            lines: [['', 'The lamp is ___ the sofa.']],
            options: ['next to', 'in front of', 'behind', 'under'],
            answer: 'next to',
            explain: '"Next to" = al lado de. También se puede decir "beside the sofa".',
          },
        ],
      },
      {
        id: 'level-2',
        title: 'Dos decisiones',
        tag: '2 espacios',
        intro: 'Completa las dos partes de cada descripción de lugar.',
        type: 'dual',
        items: [
          {
            scene: 'Pista: El esfero está apoyado en la parte superior del escritorio. Abre el cajón para sacar el cuaderno.',
            lines: [['', 'The pen is [[0]] the desk and the notebook is [[1]] the drawer.']],
            blanks: [
              { options: ['on', 'in', 'at', 'under'], answer: 'on', explain: '"On the desk" — superficie.' },
              { options: ['in', 'on', 'at', 'next to'], answer: 'in', explain: '"In the drawer" — contenedor.' },
            ],
          },
          {
            scene: 'Pista: Ella está en su jornada laboral. Su bolso está en el piso entre las patas de su escritorio.',
            lines: [['', 'She is [[0]] work and her bag is [[1]] her desk.']],
            blanks: [
              { options: ['at', 'in', 'on', 'behind'], answer: 'at', explain: '"At work" — lugar funcional.' },
              { options: ['under', 'in', 'at', 'on'], answer: 'under', explain: '"Under her desk" — debajo de la superficie.' },
            ],
          },
          {
            scene: 'Pista: El gato se metió en la caja. La base de la caja está apoyada sobre la mesa.',
            lines: [['', 'The cat is [[0]] the box and the box is [[1]] the table.']],
            blanks: [
              { options: ['in', 'on', 'under', 'behind'], answer: 'in', explain: '"In the box" — contenedor.' },
              { options: ['on', 'in', 'at', 'next to'], answer: 'on', explain: '"On the table" — superficie.' },
            ],
          },
          {
            scene: 'Pista: El banco y la farmacia comparten una pared lateral. Desde la calle, el banco tapa el café.',
            lines: [['', 'The bank is [[0]] the pharmacy and the café is [[1]] the bank.']],
            blanks: [
              { options: ['next to', 'between', 'behind', 'in front of'], answer: 'next to', explain: '"Next to the pharmacy" — al lado de.' },
              { options: ['behind', 'next to', 'in front of', 'between'], answer: 'behind', explain: '"Behind the bank" — detrás de.' },
            ],
          },
        ],
      },
      {
        id: 'level-3',
        title: 'Completa el texto',
        tag: 'Texto guiado',
        intro: 'Elige la preposición que corresponde a cada pista en la descripción.',
        type: 'guidedText',
        scene: 'Mi habitación',
        text: 'My bed touches the wall. It is [[0]] the wall. To the right of the bed is my desk. It is [[1]] the bed. The lamp and the books are side by side. The lamp is [[2]] the books. My shoes are on the floor below my bed. They are [[3]] the bed. The mirror moves with the door because it is fixed [[4]] the door. My backpack covers the seat of my chair. It is [[5]] the chair. My chair is just to the left of my desk. It is [[6]] my desk.',
        blanks: [
          { options: ['against', 'under', 'in', 'behind'], answer: 'against', explain: '"Against the wall" indica que la cama toca la pared.' },
          { options: ['next to', 'in', 'at', 'under'], answer: 'next to', explain: '"Next to the bed" — al lado de la cama.' },
          { options: ['next to', 'on', 'in', 'at'], answer: 'next to', explain: '"Next to the books" — al lado de los libros.' },
          { options: ['under', 'on', 'in', 'at'], answer: 'under', explain: '"Under the bed" — debajo de la cama.' },
          { options: ['on', 'in', 'behind', 'next to'], answer: 'on', explain: '"On the door" — pegado a la puerta (superficie).' },
          { options: ['on', 'in', 'under', 'at'], answer: 'on', explain: '"On the chair" — sobre la silla (superficie).' },
          { options: ['next to', 'in', 'at', 'on'], answer: 'next to', explain: '"Next to my desk" — al lado de mi escritorio.' },
        ],
      },
      {
          id: 'level-4',
          title: 'Escribe sin ayuda',
          tag: 'Texto libre',
        intro: 'Completa cada espacio con on, in front of, behind o between. Puedes repetir una opción.',
          type: 'freeText',
        scene: 'Escribe on, in front of, behind o between en cada espacio.',
        text: 'The keys are [[0]] the table. Pick them up from the tabletop. The sofa is [[1]] the TV, facing the screen. My coat is [[2]] the door. You can only see the coat when you close the door. The supermarket is [[3]] the bank and the pharmacy. The bank is to its left and the pharmacy is to its right. My apartment is [[4]] the third floor, one floor above the second.',
        blanks: [
          { answer: 'on', explain: '"On the table" indica que las llaves están sobre la mesa.' },
          { answer: 'in front of', explain: '"In front of the TV" ubica el sofá delante de la pantalla.' },
          { answer: 'behind', explain: '"Behind the door" indica que la puerta oculta el abrigo cuando está abierta.' },
          { answer: 'between', explain: '"Between the bank and the pharmacy" indica que el supermercado queda en medio de los dos.' },
          { answer: 'on', explain: 'En inglés se usa "on" para indicar la planta de un edificio: "on the third floor".' },
        ],
      },
      {
        id: 'level-5',
        title: 'Producción escrita',
        tag: 'Producción',
        intro: 'Escribe frases completas describiendo dónde están estos objetos.',
        type: 'write',
        items: [
          {
            scene: 'Diálogo en contexto',
            prompt: 'Di dónde está tu teléfono ahora mismo. Usa "on", "in" o "next to".',
            answer: 'My phone is on the table.',
            accepted: ['My phone is on the desk.', 'My phone is in my bag.', 'My phone is next to the keyboard.'],
            explain: 'Ejemplo: My phone is on the desk. / My phone is in my bag. / My phone is next to the keyboard.',
          },
          {
            scene: 'Diálogo en contexto',
            prompt: 'Describe dónde está la silla en tu habitación o aula. Usa "next to", usa "behind" o usa "in front of".',
            answer: 'The chair is next to the desk.',
            accepted: ['The chair is next to the window.', 'The chair is behind the desk.', 'The chair is in front of the desk.'],
            explain: 'Ejemplo: The chair is next to the window. / The chair is in front of the desk.',
          },
          {
            scene: 'Diálogo en contexto',
            prompt: 'Di qué hay debajo de tu escritorio o tu cama. Usa "under".',
            answer: 'There are shoes under my bed.',
            accepted: ['There is a box under my desk.'],
            explain: 'Ejemplo: There are shoes under the bed. / There is a box under my desk.',
          },
          {
            scene: 'Diálogo en contexto',
            prompt: 'Describe dónde queda un lugar de tu barrio. Usa "between" o usa "next to".',
            answer: 'The pharmacy is next to the supermarket.',
            accepted: ['The park is next to the school.', 'The café is between the bank and the pharmacy.'],
            explain: 'Ejemplo: The park is next to the school. / The café is between the bank and the pharmacy.',
          },
        ],
      },
      {
        id: 'level-6',
        title: 'Producción escrita',
        tag: 'Producción',
        intro: 'Misión: Un amigo te pregunta cómo es tu habitación. Describe al menos 3 objetos y sus posiciones en frases completas.',
        type: 'write',
        items: [
          {
            scene: 'Diálogo en contexto',
            prompt: 'Describe la posición de tu cama. Usa "next to", usa "against" o usa "near".',
            answer: 'My bed is next to the window.',
            accepted: ['My bed is against the wall.', 'My bed is near the door.'],
            explain: 'Ejemplo: My bed is next to the window. / My bed is against the wall.',
          },
          {
            scene: 'Diálogo en contexto',
            prompt: 'Describe dónde tienes tus libros o tu mochila. Elige entre on, in y under.',
            answer: 'My books are on the shelf.',
            accepted: ['My books are on the desk.', 'My books are in the bag.', 'My bag is under the chair.'],
            explain: 'Ejemplo: My books are on the desk. / My bag is under the chair.',
          },
          {
            scene: 'Diálogo en contexto',
            prompt: 'Di dónde está tu escritorio o tu clóset con respecto a otro objeto o lugar de la habitación.',
            answer: 'My desk is next to the door.',
            accepted: ['My desk is in front of the window.', 'My closet is between the door and the wall.'],
            explain: 'Ejemplo: My desk is in front of the window. / My closet is between the door and the wall.',
          },
        ],
      },
    ],
  },
}

export default topic
