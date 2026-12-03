'use client'

import PdfDownloadButton from '@/components/practica/PdfDownloadButton'
import { FRENCH_A1_SPEAKING_PHRASES } from '@/data/practica/french-a1-speaking-phrases'

export default function SpeakingWorksheetDownload() {
  return <PdfDownloadButton label="Descargar ficha de habla" generate={async () => {
    const { generateFrenchSpeakingPdf } = await import('@/lib/pdf/featuredPracticePdf')
    await generateFrenchSpeakingPdf(FRENCH_A1_SPEAKING_PHRASES)
  }} />
}
