import SpeakingPractice from '@/components/practica/SpeakingPractice'
import { FRENCH_A1_SPEAKING_PHRASES } from '@/data/practica/french-a1-speaking-phrases'

const CATEGORIES = ['Todos', 'Saludos', 'Presentación', 'Cortesía', 'Ayuda', 'Supervivencia', 'Despedidas'];

export default function HablaFrancesA1() {
  return (
    <SpeakingPractice
      hubHref="/practica/frances/a1"
      hubLabel="🇫🇷 Français A1"
      eyebrow="Expression orale · Français A1"
      title="Expressions de survie A1"
      lead="15 expresiones esenciales con guía fonética y notas especiales para hispanohablantes."
      categories={CATEGORIES.slice(1)}
      noteHeading="Note de prononciation"
      doneLabel="Dominada"
      todoLabel="Lo logré"
      completionTitle="¡Felicitaciones! Dominas las 15 expresiones."
      completionBody="Ahora úsalas en conversación real — practica con David o Zhanna."
      phrases={PHRASES.map((p) => ({
          id: p.id,
          phrase: p.phrase,
          phonetic: p.phonetic,
          es: p.es,
          note: p.note,
          category: p.category,
      }))}
      tip={
        <>
          🎯 <strong>Cómo practicar:</strong> Lee la guía fonética → di la frase 3 veces en voz alta → si sonó natural, marca ✓. Si no, deja sin marcar para volver después.
        </>
      }
    />
  )
}
