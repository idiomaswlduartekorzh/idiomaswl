import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { openExamPracticeEnabled, openPracticeSet } from '@/lib/exams/open-practice.server';
import LegacyExamPracticeLeadGate from './LegacyExamPracticeLeadGate';
import OpenPracticeScoreGate from './OpenPracticeScoreGate';

export default function ExamPracticeLeadGate(props: {
  examSlug: 'ielts' | 'toefl';
  mockId: string;
  examName: string;
  children: ReactNode;
}) {
  if (!openExamPracticeEnabled()) return <LegacyExamPracticeLeadGate {...props} />;
  if (!openPracticeSet(props.examSlug, props.mockId)) notFound();
  return <OpenPracticeScoreGate {...props} />;
}
