import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import FoundersBand from '@/components/hub/FoundersBand';
import PracticeBand from '@/components/hub/PracticeBand';
import { AREA_PRESENCIAL, HAS_MAP, SEDE, localBusinessNode, davidNode, zhannaNode, courseInstances } from '@/components/hub/localBusiness';
import { GOOGLE_REVIEWS_URL } from '../home/home-voices';
import s from './page.module.css';

// ── WhatsApp ─────────────────────────────────────────────────────────────────
const WA = '573005004253';
const wa = (msg: string) =>
  `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

const WA_GENERAL  = wa('Hola, vi su página de clases de inglés en Bucaramanga. Quiero contarles mi objetivo y conocer la ruta, el tutor, la modalidad y el precio.');
const WA_HORARIOS = wa('Hola, vi las clases de inglés presencial de WeLearn en Bucaramanga. ¿Qué horarios tienen disponibles y cuánto cuestan las clases y el diagnóstico con tutor?');
const WA_CONVERSACION = wa('Hola, quiero mejorar mi conversación en inglés en Bucaramanga. ¿Cómo son las clases y cuánto cuesta el diagnóstico con tutor?');
const WA_TRABAJO = wa('Hola, busco clases de inglés en Bucaramanga para el trabajo. ¿Qué horarios y precios tienen?');
const WA_ESTUDIO = wa('Hola, busco clases de inglés en Bucaramanga para estudiar. ¿Cómo es la ruta y cuánto cuesta el diagnóstico?');
const WA_VIAJE = wa('Hola, quiero aprender inglés en Bucaramanga para viajar. ¿Qué modalidad y horarios tienen?');
const WA_PAQUETE  = wa('Hola, me interesa un paquete de horas de inglés con WeLearn. ¿Qué opciones tienen?');

const ENGLISH_PLANS = '/precios?idioma=ingles';

// ── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  // Search Console (18-29 jul 2026): lo que la gente teclea es «cursos de ingles en
  // bucaramanga presenciales» y «cursos de ingles bucaramanga presencial». El title
  // anterior no contenía ni «cursos» ni «presenciales».
  title: 'Cursos de inglés en Bucaramanga presenciales y online',
  description:
    'Cursos de inglés en Bucaramanga con clases presenciales en Sotomayor, tutor asignado y opción online. Aprende para conversación, estudio o trabajo.',
  alternates: { canonical: 'https://www.idiomaswl.com/clases-de-ingles-bucaramanga' },
  openGraph: {
    title: 'Cursos de inglés en Bucaramanga, presenciales y online',
    description: 'Clases presenciales en Sotomayor, Bucaramanga, con tutor asignado y opción online para conversación, estudio o trabajo.',
    url: 'https://www.idiomaswl.com/clases-de-ingles-bucaramanga',
  },
};

// ── JSON-LD ───────────────────────────────────────────────────────────────────
const buildJsonLd = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Course',
      name: 'Cursos de inglés en Bucaramanga',
      description: 'Clases de inglés presenciales en Bucaramanga y online con tutor asignado para conversación, estudio y trabajo.',
      provider: { '@type': 'EducationalOrganization', name: 'Idiomas WeLearn', url: 'https://www.idiomaswl.com' },
      hasCourseInstance: courseInstances('Inglés', 'en'),
    },
    localBusinessNode(
      'Clases particulares de inglés en la sede de Sotomayor, Bucaramanga, y online para toda Colombia.'
    ),
    davidNode(
      'Políglota activo en ocho idiomas y co-fundador de WeLearn. El inglés fue el primero que aprendió, y prepararlo hasta nivel de examen dio origen al método de WeLearn.'
    ),
    zhannaNode(
      'Co-fundadora y directora académica de WeLearn. Estudió en Inglaterra y en Francia, y lidera el diseño curricular y la preparación de IELTS, TOEFL y Cambridge.',
      ['en', 'es', 'fr', 'ru']
    ),
    faqPageNode(),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.idiomaswl.com' },
        { '@type': 'ListItem', position: 2, name: 'Clases de Inglés', item: 'https://www.idiomaswl.com/clases-de-ingles' },
        { '@type': 'ListItem', position: 3, name: 'Clases de Inglés en Bucaramanga', item: 'https://www.idiomaswl.com/clases-de-ingles-bucaramanga' },
      ],
    },
  ],
});

// ── Data ──────────────────────────────────────────────────────────────────────
const PAQUETES = [
  { label: '4 horas', desc: 'Para reforzar un tema específico o practicar una situación concreta.' },
  { label: '10 horas', desc: 'Para trabajar una unidad completa de preparación.' },
  { label: '20 horas', desc: 'Para preparación más extensa de IELTS, TOEFL o un nivel de inglés.' },
];

// Enlaces obtenidos con «Compartir» en la tarjeta original de cada reseña.
const GOOGLE_REVIEWS = [
  {
    name: 'Norman Gamboa',
    context: 'Inglés para trabajo y posgrado',
    quote: 'Mi experiencia fue espectacular y esencial para aprender inglés.',
    href: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tkNVl5MTJiVEY1WVRSaU5rMTRlRk5FV21abGNuYxAB!2m1!1s0x0:0x86e43c7b713fa484!3m1!1s2@1:CAIQACodChtycF9oOkd5Yy12bTF5YTRiNk14eFNEWmZlcnc%7C%7C',
  },
  {
    name: 'Viviana Andrade',
    context: 'Conversación en inglés',
    quote: 'Durante las clases se trabaja no solo en gramática sino en potenciar lo conversacional…',
    href: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xsMVNXbFdSVXBFZVdScGVqUnBSMmxJYW1WVlRuYxAB!2m1!1s0x0:0x86e43c7b713fa484!3m1!1s2@1:CAIQACodChtycF9oOll1SWlWRUpEeWRpejRpR2lIamVVTnc%7C%7C',
  },
  {
    name: 'Daniel Zuluaga',
    context: 'Preparación TOEFL',
    quote: 'Comencé con ellos preparándome para presentar el TOEFL y, gracias a su acompañamiento, logré obtener la nota que necesitaba (90+).',
    href: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25BdGR6bGphemRrUkZJeFltYzJWMlppUjJ0Zk9HYxAB!2m1!1s0x0:0x86e43c7b713fa484!3m1!1s2@1:CAIQACodChtycF9oOnAtdzljazdkRFIxYmc2V2ZiR2tfOGc%7C%7C',
  },
];

const FAQS_LOCAL = [
  {
    q: '¿Hay clases presenciales de inglés en Bucaramanga con WeLearn?',
    a: 'Las dos. Tenemos sede en la Calle 47 # 29-33, barrio Sotomayor, donde las clases pueden ser presenciales para Bucaramanga, Floridablanca, Girón y Piedecuesta. Si prefieres no desplazarte, o vives en otra ciudad, la misma clase se hace por videollamada con el mismo tutor y el mismo plan. También puedes alternar entre los dos formatos.',
  },
  {
    q: '¿Cuánto cuestan las clases de inglés en Bucaramanga?',
    a: 'El precio depende del plan, la modalidad y la intensidad semanal. Puedes consultar el precio de las clases y del diagnóstico con tutor antes de agendar. Escríbenos al 300 500 4253.',
  },
  {
    q: '¿WeLearn prepara para IELTS y TOEFL desde Bucaramanga?',
    a: 'Sí. Tenemos rutas específicas para IELTS Academic, IELTS General y TOEFL iBT. La preparación depende de tu nivel inicial y del puntaje que necesitas.',
  },
  {
    q: '¿Tienen paquetes de horas con descuento?',
    a: 'Sí. Paquetes de 4, 10 y 20 horas con precio por hora decreciente. Sin compromiso mensual. Escríbenos por WhatsApp para ver las opciones actuales.',
  },
  {
    q: '¿Puedo tomar clases si vivo en Floridablanca, Girón o Piedecuesta?',
    a: 'Sí. Puedes venir a la sede en Sotomayor desde Floridablanca, Girón o Piedecuesta, o tomar las clases online por videollamada. También atendemos a estudiantes de otras ciudades de Colombia.',
  },
  {
    q: '¿Qué diferencia a WeLearn de las academias de inglés en Bucaramanga?',
    a: 'Co-fundadores políglotas, dirección académica especializada, método propio y clases con tutor asignado. Preparamos IELTS, TOEFL e ICFES con una ruta para cada objetivo.',
  },
];

/**
 * FAQPage derivado del MISMO arreglo que se pinta en pantalla.
 *
 * Antes estaba escrito a mano, aparte, y ya había divergido: el marcado decía
 * «¿Hay clases de inglés presenciales...» y lo visible «¿Hay clases presenciales
 * de inglés...». Esa diferencia entre lo que ve Google y lo que ve la persona es
 * justo lo que se penaliza. Ahora una pregunta se escribe una sola vez.
 */
function faqPageNode() {
  return {
    '@type': 'FAQPage',
    mainEntity: FAQS_LOCAL.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.852L.057 23.273c-.083.311.202.596.513.513l5.421-1.471A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.89 0-3.663-.497-5.197-1.367l-.373-.216-3.216.873.873-3.216-.216-.373A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function ClasesInglessBucaramangaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
      />

      <section className={s.heroSection} aria-labelledby="ingles-presencial-titulo">
        <div className={`wrap ${s.heroGrid}`}>
          <div>
            <p className={s.heroEyebrow}>Clases de inglés · Bucaramanga y Área Metropolitana</p>
            <h1 id="ingles-presencial-titulo" className={s.heroTitle}>
              Cursos de inglés<br />{' '}
              en Bucaramanga,<br />{' '}
              <span>presenciales u online.</span>
            </h1>
            <p className={s.heroSummary}>
              Aprende inglés para conversación, estudio o trabajo con tutor asignado en nuestra sede en Sotomayor.
              Puedes alternar con clases por videollamada según tu horario.
            </p>
            <div className={s.location}>
              <div>
                <strong>{SEDE.streetAddress}</strong>
                <p>{AREA_PRESENCIAL.join(', ')}.</p>
              </div>
              <a href={HAS_MAP} target="_blank" rel="noopener noreferrer" className={s.secondaryLink}>
                Cómo llegar <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className={s.heroActions}>
              <a
                href={WA_HORARIOS}
                data-wa-cta="ingles-bucaramanga-hero"
                target="_blank"
                rel="noopener noreferrer"
                className={s.waButton}
              >
                <WhatsAppIcon />
                Consultar horarios por WhatsApp
              </a>
              <Link href={ENGLISH_PLANS} className={s.secondaryLink}>
                Ver planes y precios <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className={s.heroNote}>
              La orientación por chat es gratis. Las clases y el diagnóstico con tutor son pagos.
              Te confirmamos el precio antes de agendar.
            </p>
            <p className={s.heroNote}>
              Para familias, consulta las{' '}
              <Link href="/kids" className={s.secondaryLink}>
                clases de inglés para niños en Bucaramanga
              </Link>.
            </p>
          </div>
          <div className={s.heroPhoto}>
            <Image
              src="/images/david-duarte.jpg"
              alt="José David Duarte Silva — Políglota en 8 idiomas, co-fundador de Idiomas WeLearn Bucaramanga"
              fill
              sizes="(max-width: 860px) calc(100vw - 64px), 413px"
              style={{ objectFit: 'cover', objectPosition: '50% 38%' }}
              priority
            />
          </div>
        </div>
      </section>

      <section className={s.howSection} aria-labelledby="ingles-presencial-empezar">
        <div className="wrap">
          <h2 id="ingles-presencial-empezar" className="wlh-section-h2">Cómo empezar en Sotomayor</h2>
          <ol className={s.steps}>
            <li>
              <span className={s.stepNumber} aria-hidden="true">1</span>
              <div>
                <strong>Cuéntanos tu objetivo</strong>
                <p>Por WhatsApp, dinos para qué necesitas el inglés y cuándo puedes venir.</p>
              </div>
            </li>
            <li>
              <span className={s.stepNumber} aria-hidden="true">2</span>
              <div>
                <strong>Revisa tu punto de partida</strong>
                <p>Si eliges un diagnóstico con tutor, te confirmamos su precio antes de agendar.</p>
                <Link className={s.secondaryLink} href="/nivel-radar">Estimar mi nivel con Nivel Radar</Link>
              </div>
            </li>
            <li>
              <span className={s.stepNumber} aria-hidden="true">3</span>
              <div>
                <strong>Acuerda la primera clase</strong>
                <p>Confirma el horario presencial y la frecuencia. Si lo necesitas, consulta cómo alternar con videollamada.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* ── OBJETIVOS ────────────────────────────────────────────────────── */}
      <section className="wlh-section">
        <div className="wrap">
          <p className="wlh-section-eyebrow">¿Para qué necesitas el inglés?</p>
          <h2 className="wlh-section-h2">Clases de inglés para lo que necesitas hacer.</h2>
          <div className={s.objectiveGrid}>
            {[
              { icon: '💬', title: 'Conversación', sub: 'Hablar y escuchar', desc: 'Gana seguridad al hablar, mejora la pronunciación y entiende mejor las conversaciones cotidianas.', waUrl: WA_CONVERSACION, practice: '/practica/ingles/b1/habla' },
              { icon: '💼', title: 'Inglés para el trabajo', sub: 'Entrevistas y reuniones', desc: 'Practica las situaciones de tu empleo o búsqueda laboral con un tutor que adapta las clases a tu nivel.', waUrl: WA_TRABAJO, practice: '/practica/ingles/b1/habla/acompanada/the-client-moved-the-demo-forward' },
              { icon: '📚', title: 'Inglés para estudiar', sub: 'Lectura y comunicación', desc: 'Trabaja comprensión, vocabulario y expresión para usar el idioma en tus estudios.', waUrl: WA_ESTUDIO, practice: '/practica/ingles/historias' },
              { icon: '🌍', title: 'Inglés para viajar', sub: 'Situaciones reales', desc: 'Prepárate para pedir información, resolver imprevistos y conversar durante un viaje.', waUrl: WA_VIAJE, practice: '/practica/ingles/a1/vocabulario' },
            ].map(item => (
              <div key={item.title} style={{ background: 'var(--surface)', border: '1px solid var(--line-soft)', borderRadius: 16, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span style={{ fontSize: '2rem' }}>{item.icon}</span>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--ink)', marginBottom: '0.3rem' }}>{item.title}</h3>
                  <span style={{ display: 'inline-block', fontSize: '0.75rem', background: 'color-mix(in srgb, var(--accent) 12%, transparent)', color: 'var(--accent)', padding: '0.2rem 0.65rem', borderRadius: 20, fontWeight: 700 }}>{item.sub}</span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.6, flexGrow: 1 }}>{item.desc}</p>
                <div className={s.objectiveLinks}>
                  <Link href={item.practice} className={s.secondaryLink}>Practicar ahora</Link>
                  <a href={item.waUrl} target="_blank" rel="noopener noreferrer" className={s.secondaryLink}>
                    Consultar por WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className={s.examPaths}>
            <strong>¿Necesitas preparar un examen?</strong>
            <Link href="/preparacion-ielts" className={s.secondaryLink}>Preparación IELTS con tutor →</Link>
            <Link href="/preparacion-toefl" className={s.secondaryLink}>Preparación TOEFL iBT con tutor →</Link>
            <Link href="/preparacion-icfes" className={s.secondaryLink}>ICFES Inglés →</Link>
          </div>
        </div>
      </section>

      <section className={`wlh-section wlh-section--dark ${s.pricingSection}`} aria-labelledby="ingles-presencial-precios">
        <div className="wrap">
          <p className="wlh-section-eyebrow wlh-section-eyebrow--light">Precios en Bucaramanga</p>
          <h2 id="ingles-presencial-precios" className="wlh-section-h2 wlh-section-h2--light">
            Planes mensuales y paquetes de horas.
          </h2>
          <p className="wlh-section-desc wlh-section-desc--light">
            Compara los ciclos de cuatro semanas en el selector. Te confirmamos la tarifa presencial,
            los horarios y el costo del diagnóstico por WhatsApp.
          </p>
          <div className={s.plansLink}>
            <div>
              <h3>Selector de planes de inglés</h3>
              <p>Consulta la frecuencia semanal y el precio de cada ciclo. En los planes por ciclo, cada clase dura 100 minutos.</p>
            </div>
            <Link href={ENGLISH_PLANS} className={s.secondaryLink}>
              Abrir selector de precios <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className={s.plansGrid}>
            {[
              {
                name: 'Plan Intensivo',
                desc: 'De 2 a 4 sesiones en vivo por semana con tutor asignado, plan personalizado y evaluación mensual.',
                cta: 'Consultar disponibilidad presencial',
                url: WA_HORARIOS,
              },
              {
                name: 'Diagnóstico con tutor',
                desc: 'Evaluamos tu nivel y definimos un plan según tu objetivo. La sesión es paga.',
                cta: 'Consultar costo del diagnóstico',
                url: WA_GENERAL,
              },
              {
                name: 'Plan Preparación',
                desc: 'Simulacros, feedback escrito por sección y chat con tutor. Sin sesiones en vivo.',
                cta: 'Consultar Plan Preparación',
                url: WA_GENERAL,
              },
            ].map(plan => (
              <div key={plan.name} className={s.priceCard}>
                <h3>{plan.name}</h3>
                <p>{plan.desc}</p>
                <a href={plan.url} target="_blank" rel="noopener noreferrer" className={s.secondaryLink}>{plan.cta}</a>
              </div>
            ))}
          </div>
          <div className={s.packages}>
            <h3>Paquetes de horas</h3>
            <p>Compra horas por adelantado. A más horas, menor precio por hora, sin compromiso mensual.</p>
            <ul className={s.packageGrid}>
              {PAQUETES.map(pkg => (
                <li key={pkg.label} className={s.priceCard}>
                  <strong>{pkg.label}</strong>
                  <p>{pkg.desc}</p>
                </li>
              ))}
            </ul>
            <a
              href={WA_PAQUETE}
              data-wa-cta="ingles-bucaramanga-paquetes"
              target="_blank"
              rel="noopener noreferrer"
              className={s.secondaryLink}
            >
              Consultar paquetes por WhatsApp <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="wlh-section" aria-labelledby="ingles-presencial-opiniones">
        <div className="wrap">
          <h2 id="ingles-presencial-opiniones" className="wlh-section-h2">Experiencias de estudiantes de inglés en WeLearn.</h2>
          <p className="wlh-section-desc">Fragmentos de reseñas públicas. Abre cada tarjeta para leer el comentario completo en Google.</p>
          <div className={s.reviewsGrid}>
            {GOOGLE_REVIEWS.map(review => (
              <a key={review.name} href={review.href} target="_blank" rel="noopener noreferrer" className={s.reviewCard}>
                <div>
                  <p className={s.reviewerName}>{review.name}</p>
                  <p className={s.reviewContext}>{review.context}</p>
                </div>
                <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
                <span className={s.reviewAction}>Leer reseña en Google <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
          <div className={s.reviewLinks}>
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={s.secondaryLink}>
              Ver reseñas de WeLearn en Google <span aria-hidden="true">↗</span>
            </a>
            <Link href="/#resultados" className={s.secondaryLink}>Ver resultados de estudiantes <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* ── POR QUÉ WELEARN ──────────────────────────────────────────────── */}
      {/* ── FUNDADORES ──────────────────────────────────────────────────── */}
      <FoundersBand
        accent="#1a4fcc"
        title="Un método de inglés creado por dos políglotas en Bucaramanga."
        intro="Los fundadores diseñan el método y la ruta; un tutor asignado acompaña tu aprendizaje según tu objetivo."
        davidLine="Habla ocho idiomas. El inglés fue el primero, y su experiencia al preparar exámenes ayudó a crear el método que usamos hoy."
        zhannaLine="Estudió en Inglaterra y en Francia. Esa formación dentro del sistema académico británico respalda nuestra preparación de IELTS, TOEFL y Cambridge."
        zhannaTags={['Co-fundadora · Estudió en Inglaterra', 'Preparación IELTS / TOEFL', 'Diseño curricular']}
      />

      {/* ── PRACTICA GRATIS ─────────────────────────────────────────────── */}
      <PracticeBand
        accent="#1a4fcc"
        title="Practica gratis antes de venir a la primera clase"
        sub="Practica las cinco habilidades de A1 a B2, explora simulacros de IELTS, TOEFL e ICFES y usa Nivel Radar. El acceso y los resultados pueden requerir una cuenta o tus datos de contacto; las herramientas automáticas son gratuitas."
        cards={[
          { href: '/practica/ingles/a1/gramatica', title: 'Gramática A1 a B2', desc: 'Desde los cimientos hasta estructuras avanzadas, con corrección al instante en los cuatro niveles.' },
          { href: '/practica/ingles/a1/vocabulario', title: 'Vocabulario con audio', desc: 'Palabras de alta frecuencia con audio nativo, organizadas por nivel del Marco Europeo.' },
          { href: '/practica/ingles/b1/escucha', title: 'Comprensión auditiva', desc: 'Audio a velocidad real con preguntas, el formato que evalúan IELTS y TOEFL.' },
          { href: '/practica/ingles/b1/habla', title: 'Expresión oral', desc: 'La sección que más pesa y la que menos se practica sola. Estructuras y pronunciación modelo.' },
          { href: '/examenes/ielts', title: 'Simulacros IELTS', desc: 'Listening, Reading y Writing con formato real e informe por sección.' },
          { href: '/examenes/toefl', title: 'Simulacros TOEFL', desc: 'Reading, Listening, Speaking y Writing al estilo del iBT.' },
          { href: '/examenes/icfes', title: 'Simulacro ICFES', desc: 'La sección de inglés del Saber 11, con tu nivel estimado según la escala del examen.' },
          { href: '/nivel-radar', title: 'Explora tu nivel orientativo', desc: 'La herramienta automática es gratis y te da un punto de partida antes de agendar una sesión paga con tutor.' },
        ]}
      />

      <section className="wlh-section wlh-section--alt">
        <div className="wrap">
          <p className="wlh-section-eyebrow">Por qué WeLearn en Bucaramanga</p>
          <h2 className="wlh-section-h2">Clases con tutores reales y un método propio.</h2>
          <p className="wlh-section-desc" style={{ maxWidth: 580 }}>
            En Bucaramanga hay varias opciones para aprender inglés — grupos masivos, plataformas online genéricas, profesores particulares sin método.
            WeLearn combina plan por objetivo, tutor asignado y una ruta creada por co-fundadores políglotas con dirección académica especializada.
          </p>
          <div className={s.whyGrid}>
            {[
              { num: '01', title: 'Método estructurado', desc: 'Diseñado específicamente para hispanohablantes. Cada clase sigue un ciclo estructurado: vocabulario, gramática, escucha, producción oral y revisión. Nada improvisado.' },
              { num: '02', title: 'Dirección académica especializada', desc: 'Zhanna Korzh diseña el currículo y controla la calidad de todos los cursos. Rigor académico real, con años de experiencia en preparación de exámenes internacionales.' },
              { num: '03', title: 'Políglota en 8 idiomas', desc: 'David habla inglés, coreano, ruso, alemán y más. Conoce exactamente los errores que comete un hispanohablante — y cómo corregirlos más rápido.' },
            ].map(p => (
              <div key={p.num} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <span style={{ fontWeight: 800, fontSize: '1.75rem', color: 'var(--accent)', lineHeight: 1, minWidth: 44 }}>{p.num}</span>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--ink)' }}>{p.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.65 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ LOCAL ────────────────────────────────────────────────────── */}
      <section className="wlh-section wlh-section--alt">
        <div className="wrap" style={{ maxWidth: 720, margin: '0 auto' }}>
          <p className="wlh-section-eyebrow">Preguntas frecuentes</p>
          <h2 className="wlh-section-h2">Clases de inglés en Bucaramanga — FAQ</h2>
          <div style={{ marginTop: '2rem' }}>
            {FAQS_LOCAL.map((f, i) => (
              <details key={i} style={{ borderBottom: '1px solid var(--border, #e5e7eb)', paddingBlock: '1.1rem' }}>
                <summary style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--ink)', cursor: 'pointer', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                  {f.q}
                  <span style={{ fontSize: '1.25rem', flexShrink: 0, color: 'var(--accent)' }}>+</span>
                </summary>
                <p style={{ marginTop: '0.75rem', fontSize: '0.95rem', color: 'var(--muted)', lineHeight: 1.7 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIMULACROS ───────────────────────────────────────────────────── */}
      <section className="wlh-section">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <p className="wlh-section-eyebrow">Practica gratis ahora</p>
          <h2 className="wlh-section-h2">¿Quieres medir tu nivel antes de empezar?</h2>
          <p className="wlh-section-desc" style={{ maxWidth: 480, margin: '0 auto 2.5rem' }}>
            Explora un simulacro de IELTS, TOEFL o ICFES sin costo. El acceso y los resultados pueden requerir una cuenta o tus datos de contacto.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/examenes/ielts" className="btn">Simulacro IELTS →</Link>
            <Link href="/examenes/toefl" className="btn btn-ghost">Simulacro TOEFL →</Link>
            <Link href="/examenes/icfes" className="btn btn-ghost">Simulacro ICFES →</Link>
          </div>
        </div>
      </section>

      {/* ── BLOG LOCAL ──────────────────────────────────────────────────── */}
      <section style={{ padding: '4rem 0', background: 'var(--bg-2, #f9f9fb)' }}>
        <div className="wrap">
          <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.5rem' }}>
            Del blog WeLearn
          </p>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 1.5rem' }}>
            Guías de inglés para estudiantes de Bucaramanga
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
            {[
              { cat: 'Local', title: 'Academias de inglés en Bucaramanga: comparativa 2026 y cómo elegir', slug: 'academias-de-ingles-en-bucaramanga-comparativa-2026' },
              { cat: 'Local', title: '¿Cuánto cuesta aprender inglés en Bucaramanga en 2026?', slug: 'cuanto-cuesta-aprender-ingles-en-bucaramanga-2026' },
              { cat: 'Local', title: 'Inglés presencial vs online en Bucaramanga: guía 2026', slug: 'clases-de-ingles-presenciales-vs-online-bucaramanga' },
              { cat: 'IELTS', title: 'IELTS en Bucaramanga: centros de examen y cómo registrarse', slug: 'ielts-bucaramanga-centros-de-examen-y-registro' },
              { cat: 'IELTS', title: 'Cómo sacar Band 7 en el IELTS desde Bucaramanga', slug: 'como-sacar-band-7-en-ielts' },
              { cat: 'TOEFL', title: 'TOEFL iBT en Bucaramanga: centros autorizados y puntajes', slug: 'toefl-ibt-estructura-completa-y-estrategia-2026' },
            ].map(a => (
              <Link key={a.slug} href={`/blog/${a.slug}`} style={{ display: 'block', padding: '1rem 1.1rem', borderRadius: 10, border: '1px solid var(--line-soft)', background: 'var(--bg)', textDecoration: 'none' }}>
                <span style={{ display: 'inline-block', fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#1a4fcc', background: 'rgba(26,79,204,0.1)', padding: '2px 8px', borderRadius: 100, marginBottom: '0.55rem' }}>{a.cat}</span>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.4, color: 'var(--ink)', margin: 0 }}>{a.title} →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wlh-section wlh-section--alt" aria-labelledby="ingles-presencial-contacto">
        <div className={`wrap ${s.contact}`}>
          <h2 id="ingles-presencial-contacto" className="wlh-section-h2">Consulta tu primera clase en Bucaramanga.</h2>
          <p className="wlh-section-desc">
            Cuéntanos tu objetivo por chat sin costo. Te informamos el horario presencial, el precio
            y la duración del diagnóstico con tutor antes de agendar.
          </p>
          <a href={WA_GENERAL} data-wa-cta="ingles-bucaramanga-final" target="_blank" rel="noopener noreferrer" className={s.waButton}>
            <WhatsAppIcon />
            Consultar por WhatsApp
          </a>
          <p className={s.heroNote}>
            ¿Prefieres estudiar desde otra ciudad?{' '}
            <Link href="/clases-de-ingles" className={s.secondaryLink}>Ver clases de inglés online</Link>
          </p>
        </div>
      </section>

      {/* ── FOOTER MINI ──────────────────────────────────────────────────── */}
      <div style={{ background: 'var(--ink-bg)', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', textAlign: 'center', padding: '1.25rem' }}>
        <p>
          © 2026 Idiomas WeLearn ·{' '}
          <Link href="/" style={{ color: 'rgba(255,255,255,0.55)' }}>Inicio</Link> ·{' '}
          <Link href="/clases-de-ingles" style={{ color: 'rgba(255,255,255,0.55)' }}>Clases de Inglés</Link> ·{' '}
          <Link href="/examenes/ielts" style={{ color: 'rgba(255,255,255,0.55)' }}>IELTS</Link> ·{' '}
          <Link href="/examenes/toefl" style={{ color: 'rgba(255,255,255,0.55)' }}>TOEFL</Link> ·{' '}
        </p>
      </div>
    </>
  );
}
