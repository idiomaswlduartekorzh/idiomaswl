import Link from 'next/link';
import { GOOGLE_REVIEWS_URL } from '@/app/(site)/home/home-voices';
import { LANGUAGES } from '@/lib/course-pricing/catalog';
import styles from './LanguageClassCommerce.module.css';

type Language = (typeof LANGUAGES)[number]['id'];
type Resource = { href: string; label: string };
type Review = { href: string; name: string; quote: string };

// These excerpts and their individual links were checked against the original Google reviews.
const reviewsByLanguage: Partial<Record<Language, readonly Review[]>> = {
  frances: [{
    name: 'Juan Sebastian Herrera',
    quote: 'Tuve una excelente experiencia que tuve aprendiendo inglés y francés aquí.',
    href: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2twRFZHZHJORWQxUW5ZNVprSlNZa2MyU0dweE5uYxAB!2m1!1s0x0:0x86e43c7b713fa484!3m1!1s2@1:CAIQACodChtycF9oOkpDVGdrNEd1QnY5ZkJSYkc2SGpxNnc%7C%7C',
  }],
  italiano: [{
    name: 'Jorge Carlos Orozco Camacho',
    quote: 'Con el aprendi italiano y ahora mismo me encuentro viviendo en Bologna.',
    href: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tWa1YwWTBjbTUzV0VaVVpqRnBWbXg0VGpsVk4wRRAB!2m1!1s0x0:0x86e43c7b713fa484!3m1!1s2@1:CAIQACodChtycF9oOkVkV0Y0cm53WEZUZjFpVmx4TjlVN0E%7C%7C',
  }],
  portugues: [{
    name: 'Daniel Zuluaga',
    quote: 'Más adelante, empecé a aprender portugués y, un año después, presenté el CELPE-Bras.',
    href: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25BdGR6bGphemRrUkZJeFltYzJWMlppUjJ0Zk9HYxAB!2m1!1s0x0:0x86e43c7b713fa484!3m1!1s2@1:CAIQACodChtycF9oOnAtdzljazdkRFIxYmc2V2ZiR2tfOGc%7C%7C',
  }],
};

function priceSelector(language: Language) {
  return `/precios?idioma=${language}`;
}

export function LanguageClassActions({
  language,
  whatsappHref,
  tracking,
  label = 'Consultar por WhatsApp',
  placement = 'hero',
}: {
  language: Language;
  whatsappHref: string;
  tracking: string;
  label?: string;
  placement?: 'hero' | 'final';
}) {
  const whatsapp = (
    <a className={styles.whatsapp} href={whatsappHref} data-wa-cta={tracking} target="_blank" rel="noopener noreferrer">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.494-1.761-1.667-2.058-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.174.198-.299.298-.497.099-.199.05-.373-.025-.522-.075-.149-.672-1.612-.92-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.015-1.04 2.477s1.065 2.87 1.213 3.068c.149.198 2.096 3.194 5.078 4.48.709.305 1.263.487 1.695.624.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.005-1.41.247-.691.247-1.283.173-1.407-.074-.123-.272-.197-.57-.346z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.852L.057 23.273c-.083.311.202.596.513.513l5.421-1.471A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.89 0-3.663-.497-5.197-1.367l-.373-.216-3.216.873.873-3.216-.216-.373A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
      </svg>
      {label}
    </a>
  );

  if (placement === 'final') return whatsapp;

  return (
    <div className={styles.actions}>
      {whatsapp}
      <Link href={priceSelector(language)} className={`${styles.link} ${styles.heroLink}`}>
        Ver planes y precios <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

export function LanguageClassStart({ language, practice, exam, offer }: {
  language: Language;
  practice: Resource;
  exam?: Resource;
  offer?: Resource;
}) {
  const headingId = `clases-${language}-inicio`;
  return (
    <section className={styles.start} aria-labelledby={headingId}>
      <div className={styles.wrap}>
        <h2 id={headingId} className={styles.title}>Cómo empezar</h2>
        <ol className={styles.steps}>
          <li>
            <span className={styles.stepNumber} aria-hidden="true">1</span>
            <div>
              <strong>Cuéntanos tu objetivo</strong>
              <p>Por WhatsApp puedes consultar la modalidad, la disponibilidad y el acompañamiento del tutor.</p>
            </div>
          </li>
          <li>
            <span className={styles.stepNumber} aria-hidden="true">2</span>
            <div>
              <strong>Prueba el idioma</strong>
              <p>Explora los recursos de práctica y cuéntanos qué quieres trabajar en clase.</p>
              <Link href={practice.href} className={styles.link}>{practice.label}</Link>
              {exam && <Link href={exam.href} className={styles.link}>{exam.label}</Link>}
            </div>
          </li>
          <li>
            <span className={styles.stepNumber} aria-hidden="true">3</span>
            <div>
              <strong>Elige tu ritmo</strong>
              <p>Compara la frecuencia semanal y los precios de los ciclos de cuatro semanas.</p>
              <Link href={priceSelector(language)} className={styles.link}>Abrir el selector de precios</Link>
              {offer && <Link href={offer.href} className={styles.link}>{offer.label}</Link>}
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function LanguageClassReviews({ language }: { language: Language }) {
  const reviews = reviewsByLanguage[language];
  const headingId = `clases-${language}-opiniones`;
  return (
    <section className={styles.reviews} aria-labelledby={headingId}>
      <div className={styles.wrap}>
        <h2 id={headingId} className={styles.title}>Experiencias de estudiantes en WeLearn</h2>
        {reviews && (
          <div className={styles.reviewCards}>
            {reviews.map(review => (
              <a className={styles.reviewCard} href={review.href} key={review.href} target="_blank" rel="noopener noreferrer">
                <strong>{review.name}</strong>
                <blockquote>“{review.quote}”</blockquote>
                <span className={styles.link}>Leer reseña en Google <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
        )}
        <div className={styles.reviewLinks}>
          <a href={GOOGLE_REVIEWS_URL} className={styles.link} target="_blank" rel="noopener noreferrer">
            Ver reseñas de WeLearn en Google <span aria-hidden="true">↗</span>
          </a>
          <Link href="/#resultados" className={styles.link}>Ver resultados de estudiantes <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
