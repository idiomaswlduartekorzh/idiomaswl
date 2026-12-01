import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  JsonLd,
  KidsBreadcrumbs,
  KidsCta,
  KidsFaq,
  kidsWhatsApp,
  type FaqItem,
} from '@/components/kids/KidsShared';
import { BUSINESS_ID, HAS_MAP, SEDE, localBusinessNode } from '@/components/hub/localBusiness';
import KidsChoiceExercise from '@/components/kids/KidsChoiceExercise';
import practice from '@/components/kids/KidsPractice.module.css';
import styles from './kids.module.css';

const BASE = 'https://www.idiomaswl.com';
const CANONICAL = `${BASE}/kids`;
const TITLE = 'Clases de inglés para niños en Bucaramanga | WeLearn Kids';
const DESCRIPTION =
  'Clases de inglés para niños de 8 a 12 años en Bucaramanga y online. Prueba ejercicios y conoce inglés general, ajedrez y programación de videojuegos.';
const IMAGE = {
  url: '/images/kids/kids-hero-colaboracion.jpg',
  width: 1881,
  height: 836,
  alt: 'Ilustración de niños colaborando con un computador y un tablero de ajedrez',
};
const CONSULTA =
  'Hola, quiero información sobre las clases de inglés de WeLearn Kids. Edad: ___. Modalidad (Bucaramanga u online): ___. ¿Qué opciones, horarios y precios tienen?';
const CONSULTA_GENERAL =
  'Hola, me interesa inglés general para niños en WeLearn Kids. Edad: ___. Modalidad (Bucaramanga u online): ___. ¿Qué horarios y precios tienen?';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: 'website',
    locale: 'es_CO',
    siteName: 'Idiomas WeLearn',
    images: [IMAGE],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

const options = [
  {
    name: 'Inglés general para niños',
    description: 'Para niños que quieren empezar desde cero o seguir avanzando con clases de inglés acordes a su nivel.',
    outcome: 'Escuchar, conversar, leer y escribir sobre situaciones de su día a día.',
    href: '#ingles-general',
    link: 'Probar ejercicios de inglés general',
  },
  {
    name: 'Programación de videojuegos con inglés',
    description: 'Para niños a quienes les gusta inventar personajes, juegos y reglas, con o sin experiencia programando.',
    outcome: 'Construir un videojuego con bloques y usar inglés para probarlo y explicar cómo se juega.',
    href: '/kids/ingles-programacion-videojuegos',
    link: 'Ver programación para niños',
  },
  {
    name: 'Ajedrez con inglés',
    description: 'Para quienes disfrutan los retos de lógica o quieren aprender a jugar ajedrez desde cero.',
    outcome: 'Jugar partidas guiadas y usar inglés para nombrar piezas, tomar turnos y explicar jugadas.',
    href: '/kids/ingles-ajedrez',
    link: 'Ver clases de ajedrez para niños',
  },
];

const faqs: FaqItem[] = [
  {
    question: '¿A qué edad puede empezar mi hijo?',
    answer: 'WeLearn Kids está pensado para niños de 8 a 12 años. Si tu hijo tiene otra edad, consúltanos para saber si hay una opción adecuada para él.',
  },
  {
    question: '¿Puede tomar solo clases de inglés general?',
    answer: 'Sí. Inglés general es una opción independiente que trabaja conversación, comprensión oral, lectura y escritura según el punto de partida. La programación y el ajedrez son opciones por separado.',
  },
  {
    question: '¿Puede empezar si sabe poco inglés?',
    answer: 'Sí. Un principiante puede empezar con demostraciones, apoyos visuales, palabras y frases breves. A medida que gana confianza, puede sostener intercambios y explicar sus ideas con más detalle.',
  },
  {
    question: '¿Qué ejercicios de inglés puede hacer en casa un niño de 8 a 12 años?',
    answer: 'Puede leer un perfil corto, buscar una palabra que confirme su respuesta y decir en voz alta una frase sobre sus gustos. Si ya puede formar frases, puede ampliar la respuesta con una razón o hacerle la misma pregunta a otra persona.',
  },
  {
    question: '¿Puedo consultar durante el año escolar?',
    answer: 'Sí. Recibimos consultas durante todo el año. Por WhatsApp te confirmamos qué opciones tienen cupo y cuándo puedes empezar.',
  },
  {
    question: '¿Hay clases presenciales y clases online?',
    answer: 'Puedes consultar por clases presenciales en Bucaramanga o por clases online desde otras ciudades de Colombia. Te confirmamos la modalidad disponible para la opción que elijas.',
  },
  {
    question: '¿Cuánto cuestan las clases y cuál es el horario?',
    answer: 'El valor, los horarios y la duración se confirman según la opción y modalidad disponibles. El adulto responsable puede solicitar esos datos por WhatsApp antes de inscribir.',
  },
  {
    question: '¿Necesita equipo o experiencia para programación o ajedrez?',
    answer: 'Ambas actividades pueden empezar desde los fundamentos. Para programar suele hacer falta un computador. El equipo, acceso y materiales exactos se confirman antes de inscribir.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    localBusinessNode('Clases de idiomas con tutores en Bucaramanga y online. WeLearn Kids ofrece inglés general, programación de videojuegos con inglés y ajedrez con inglés para niños.'),
    {
      '@type': 'WebPage',
      '@id': `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'es-CO',
      mainEntity: { '@id': `${CANONICAL}#service` },
      breadcrumb: { '@id': `${CANONICAL}#breadcrumb` },
    },
    {
      '@type': 'Service',
      '@id': `${CANONICAL}#service`,
      url: CANONICAL,
      name: 'WeLearn Kids — Clases de inglés para niños',
      description: DESCRIPTION,
      provider: { '@id': BUSINESS_ID },
      serviceType: 'Clases de inglés para niños',
      audience: {
        '@type': 'EducationalAudience',
        educationalRole: 'student',
        audienceType: 'Niños de 8 a 12 años',
      },
      areaServed: [
        { '@type': 'City', name: 'Bucaramanga' },
        { '@type': 'Country', name: 'Colombia' },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'Opciones de WeLearn Kids',
      itemListElement: options.map(({ name, description, href }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name,
          description,
          url: new URL(href, CANONICAL).href,
          provider: { '@id': BUSINESS_ID },
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${CANONICAL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Kids', item: CANONICAL },
      ],
    },
  ],
};

export default function KidsPage() {
  return (
    <div className={styles.page} lang="es-CO">
      <JsonLd data={jsonLd} />

      <section className={`${styles.hero} ${styles.kidsHomeHero}`}>
        <KidsBreadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Kids' }]} />
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>WeLearn Kids · De 8 a 12 años</p>
            <h1>Clases de inglés para niños en Bucaramanga</h1>
            <p className={styles.heroLead}>
              En Idiomas WeLearn, tu hijo puede tomar inglés general o practicar el idioma
              creando videojuegos y jugando ajedrez. Consulta opciones presenciales en Bucaramanga
              y clases online.
            </p>
            <div className={styles.ctaActions}>
              <a
                className={styles.primaryButton}
                href={kidsWhatsApp(CONSULTA)}
                data-wa-cta="kids_hero"
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar horarios y precios
              </a>
              <a className={styles.secondaryButton} href="#experiencias">Comparar opciones</a>
            </div>
            <p className={styles.ctaNote}>Atendemos por WhatsApp durante todo el año.</p>
            <a className={styles.heroPracticeLink} href="#ingles-general">Probar ejercicios de inglés para niños</a>
          </div>
          <figure className={styles.heroFigure}>
            <div className={styles.imageFrame}>
              <Image
                src={IMAGE.url}
                alt={IMAGE.alt}
                fill
                preload
                sizes="(max-width: 980px) 100vw, 520px"
              />
            </div>
            <figcaption className={styles.imageCaption}>Imagen ilustrativa de las actividades.</figcaption>
          </figure>
        </div>
      </section>

      <section className={`${styles.section} ${styles.kidsHomeSection}`} id="experiencias" aria-labelledby="kids-options">
        <div className={styles.wrap}>
          <header className={styles.sectionHeading}>
            <h2 id="kids-options">Elige cómo quiere aprender tu hijo</h2>
            <p>
              Las tres opciones admiten principiantes. Elige según el objetivo de tu hijo
              y la actividad que más le interese.
            </p>
          </header>
          <div className={`${styles.offerGrid} ${styles.kidsOptions}`}>
            {options.map(({ name, description, outcome, href, link }) => (
              <article className={styles.offerCard} key={href}>
                <h3>{name}</h3>
                <p>{description}</p>
                <p><strong>Qué practica</strong> {outcome}</p>
                <Link className={styles.textLink} href={href}>{link} <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSoft} ${styles.kidsHomeSection}`} id="ingles-general" aria-labelledby="kids-general">
        <div className={styles.wrap}>
          <header className={styles.sectionHeading}>
            <h2 id="kids-general">Ejercicios de inglés para niños de 8 a 12 años</h2>
            <p>
              Prueba una muestra de inglés general sobre los pasatiempos. Tu hijo lee dos perfiles,
              completa una frase y cuenta qué le gusta hacer. Puede empezar aquí mismo, sin registrarse.
            </p>
          </header>
          <div className={practice.grid}>
            <article className={practice.card}>
              <h3>Lee y encuentra la pista</h3>
              <p className={practice.prompt} lang="en">
                <strong>Ana:</strong> I like to draw cats.<br />
                <strong>Nico:</strong> I like to play chess after school.
              </p>
              <p lang="en">Who likes to draw cats?</p>
              <KidsChoiceExercise
                label="¿A quién le gusta dibujar gatos?"
                options={['Nico', 'Ana', 'Both']}
                correctIndex={1}
                explanation="Ana dice que le gusta dibujar gatos."
                hint="Busca quién escribió «draw cats»."
              />
            </article>
            <article className={practice.card}>
              <h3>Completa la frase</h3>
              <p>Imagina que te gusta nadar. Elige la palabra que falta.</p>
              <p className={practice.prompt} lang="en">I like to ___.</p>
              <KidsChoiceExercise
                label="Completa la frase sobre nadar"
                options={['swim', 'swimming', 'swims']}
                correctIndex={0}
                explanation="Después de «like to» usamos el verbo base, como «swim»."
                hint="Elige el verbo sin las terminaciones «-ing» o «-s»."
              />
            </article>
            <article className={practice.card}>
              <h3>Cuenta qué te gusta hacer</h3>
              <p className={practice.prompt} lang="en">What do you like to do?</p>
              <p>Responde en voz alta o en un cuaderno. Puedes empezar con <span lang="en">“I like to…”</span> y, si quieres explicar por qué, añadir <span lang="en">“because…”</span>.</p>
              <details className={practice.solution}>
                <summary>Ver una respuesta de ejemplo</summary>
                <p lang="en">I like to draw because I like colors.</p>
                <p>Me gusta dibujar porque me gustan los colores.</p>
              </details>
            </article>
          </div>
          <div className={styles.practiceFollowup}>
            <div className={styles.prose}>
              <h3>¿Cómo se practica en una clase con tutor?</h3>
              <p>
                En inglés general se trabajan comprensión oral, conversación, lectura y escritura según el nivel.
                Con este mismo tema, el tutor puede hacerle la pregunta en voz alta, darle tiempo para responder
                y ayudarle a hacer una pregunta de vuelta. Si ya arma frases, puede pedirle que compare dos
                pasatiempos o explique por qué prefiere uno.
              </p>
            </div>
            <a
              className={styles.textLink}
              href={kidsWhatsApp(CONSULTA_GENERAL)}
              data-wa-cta="kids_ingles_general"
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar clases de inglés general <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.kidsHomeSection}`} id="modalidades" aria-labelledby="kids-location">
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <header className={styles.sectionHeading}>
              <h2 id="kids-location">¿Dónde estudiar inglés para niños en Bucaramanga?</h2>
              <p>
                La sede de Idiomas WeLearn está en {SEDE.streetAddress}, {SEDE.addressLocality}, {SEDE.addressRegion}.
                Consulta qué clases Kids se ofrecen en la sede y cuáles están disponibles online.
              </p>
            </header>
            <a className={styles.textLink} href={HAS_MAP} target="_blank" rel="noopener noreferrer">
              Ver la sede de Bucaramanga en Google Maps <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={styles.prose}>
            <h3>Cómo empezar</h3>
            <ol className={styles.kidsSkills}>
              <li>Cuéntanos la edad del niño, si ya ha estudiado inglés y qué opción le interesa.</li>
              <li>Dinos si prefieren la sede en Bucaramanga o clases virtuales.</li>
              <li>Confirma con el equipo el cupo, el horario, la duración y el valor antes de inscribir.</li>
            </ol>
            <p>El primer contacto lo hace un adulto responsable. Para preguntar basta con la edad y el nivel aproximado.</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSoft} ${styles.kidsHomeSection}`} aria-labelledby="kids-questions">
        <div className={`${styles.wrap} ${styles.split}`}>
          <header className={styles.sectionHeading}>
            <h2 id="kids-questions">Preguntas frecuentes sobre WeLearn Kids</h2>
          </header>
          <KidsFaq items={faqs} />
        </div>
      </section>

      <KidsCta
        title="Encuentra una clase para tu hijo"
        text="Dinos su edad, cuál de las tres opciones le interesa y si prefieren Bucaramanga u online. Te contamos los horarios, precios y cupos disponibles."
        message={CONSULTA}
        secondaryHref="#experiencias"
        secondaryLabel="Comparar las tres opciones"
      />
    </div>
  );
}
