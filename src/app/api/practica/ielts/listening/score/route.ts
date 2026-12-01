import { openExamPracticeEnabled } from '@/lib/exams/open-practice.server';
import { canScoreExamPractice, hasDetailedExamResultsAccess } from '@/lib/exams/score-access.server';
import { scoreIeltsListeningRequest } from '@/lib/ielts/listening-score-request';

export async function POST(request: Request) {
  if (!openExamPracticeEnabled()) {
    return scoreIeltsListeningRequest(request, await hasDetailedExamResultsAccess('ielts'));
  }
  return scoreIeltsListeningRequest(request, mockId => canScoreExamPractice('ielts', mockId));
}
