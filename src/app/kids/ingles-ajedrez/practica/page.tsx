import type { Metadata } from 'next';
import Link from 'next/link';
import DocumentLanguage from '@/components/spanish/DocumentLanguage';
import styles from './page.module.css';

const canonical = 'https://www.idiomaswl.com/kids/ingles-ajedrez/practica';
const title = 'Chess Practice in English | WeLearn Kids';
const description = 'Solve checkmate and tactics puzzles, practice endgames, and learn Italian, Caro-Kann, and gambit variations by level.';
const shareImage = {
  url: '/images/kids/kids-ajedrez-docente.jpg',
  alt: 'Children practicing chess with a teacher',
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  manifest: '/kids/ingles-ajedrez/practica/manifest.webmanifest?v=20261201-gambits',
  openGraph: { title, description, url: canonical, type: 'website', locale: 'en_US', images: [shareImage] },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
};

export default function ChessPracticePage() {
  return (
    <main className={styles.page} lang="en">
      <DocumentLanguage lang="en" />
      <div className={styles.topbar}>
        <Link className={styles.backLink} href="/kids/ingles-ajedrez">
          ← Back to Kids Chess
        </Link>
        <span className={styles.title}>Matecraft · Practice</span>
      </div>
      {/* The same-origin trainer sets the frame height before React hydrates. */}
      <iframe
        className={styles.frame}
        suppressHydrationWarning
        src="/kids/ingles-ajedrez/practica/index.html?v=20261203-repertoire"
        title="Matecraft checkmates, tactics, openings, and gambits practice"
        allow="fullscreen"
      />
    </main>
  );
}
