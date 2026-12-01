'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { LeadCaptureModal } from '@/components/LeadCaptureModal';
import { OpenExamPractice } from './OpenExamPractice';

type Finish = () => void | Promise<void>;
type RequestResult = (finish: Finish) => void;
const PracticeResultContext = createContext<RequestResult>(finish => { void finish(); });

export function usePracticeResult() {
  return useContext(PracticeResultContext);
}

export default function OpenPracticeScoreGate({ examSlug, mockId, examName, children }: {
  examSlug: string; mockId: string; examName: string; children: ReactNode;
}) {
  const [finish, setFinish] = useState<Finish | null>(null);

  return <OpenExamPractice>
    <PracticeResultContext.Provider value={callback => setFinish(() => callback)}>
      {children}
    </PracticeResultContext.Provider>
    {finish && <LeadCaptureModal
      examSlug={examSlug}
      mockId={mockId}
      examName={examName}
      examScore="Práctica guiada completada"
      source={`${examSlug}-guided-practica`}
      mandatory
      onClose={() => { setFinish(null); void finish(); }}
    />}
  </OpenExamPractice>;
}
