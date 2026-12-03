'use client';

import PdfDownloadButton from '@/components/practica/PdfDownloadButton';

export default function TaskOneWorksheetDownload({ question }: {
  question: { text: string; minWords: number; imageUrl: string };
}) {
  return <PdfDownloadButton label="Writing Task 1 PDF" generate={async () => {
    const { generateIeltsWritingTaskOnePdf } = await import('@/lib/pdf/generateExamWorksheetPdf');
    await generateIeltsWritingTaskOnePdf(question);
  }} />;
}
