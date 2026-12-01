import { hasOpenExamResult, openExamPracticeEnabled } from '@/lib/exams/open-practice.server';
import { NextResponse } from 'next/server';
import { getIcfesSecureExam } from '@/lib/icfes/exam-registry.server';
import { gradeIcfesAttempt, persistIcfesAttempt, persistIcfesSubmissionSummary } from '@/lib/icfes/grading.server';
import { toIcfesTotalResult, validateIcfesAnswers } from '@/lib/icfes/attempt-contract';
import { ICFES_ATTEMPT_COOKIE, verifyIcfesAttemptToken } from '@/lib/icfes/attempt-token.server';
import { isIcfesPersistenceEnabled } from '@/lib/icfes/product-config.server';
import type { MCQQuestion } from '@/data/mocks/types';
import { currentExamScoreAccess } from '@/lib/exams/score-access.server';
import { examCan } from '@/lib/xpress-commerce/access';

export const runtime = 'nodejs';

function json(body: unknown, status = 200) {
  const response = NextResponse.json(body, { status });
  response.headers.set('cache-control', 'private, no-store, max-age=0');
  return response;
}

export async function POST(request: Request): Promise<Response> {
  const open = openExamPracticeEnabled();
  const access = open ? null : await currentExamScoreAccess('icfes');
  if (!open && (!access || !examCan(access.level, 'start-exam') || !examCan(access.level, 'save-result'))) {
    return json({ ok: false, error: 'Inicia sesión y activa ICFES para guardar el resultado.' }, 403);
  }
  let body: Record<string, unknown>;
  try { body = await request.json() as Record<string, unknown>; }
  catch { return json({ ok: false, error: 'Solicitud inválida.' }, 400); }
  const examId = typeof body.examId === 'string' ? body.examId : '';
  if (open && (typeof examId !== 'string' || !await hasOpenExamResult('icfes', examId))) {
    return json({ ok: false, error: 'Confirma tus datos para ver el resultado.' }, 403);
  }
  const payload = verifyIcfesAttemptToken(body.attemptToken, examId);
  if (!payload) return json({ ok: false, error: 'El intento no es válido o venció.' }, 403);
  const found = getIcfesSecureExam(examId);
  if (!found) return json({ ok: false, error: 'El simulacro no existe.' }, 404);
  const questions = found.exam.sections.flatMap((section) => section.questions)
    .filter((question): question is MCQQuestion => question.type === 'mcq' || question.type === 'dialog');
  const answers = validateIcfesAnswers(body.responses, questions);
  if (!answers) return json({ ok: false, error: 'Las respuestas no corresponden a este simulacro.' }, 400);
  const result = gradeIcfesAttempt(examId, payload.attemptId, answers);
  if (!result) return json({ ok: false, error: 'No fue posible calificar el intento.' }, 404);
  try {
    await persistIcfesSubmissionSummary({ examId, examTitle: found.exam.title, result });
  }
  catch (error) {
    console.error('[icfes-grade] admin summary persistence failed:', error instanceof Error ? error.message : 'unknown');
    return json({ ok: false, error: 'No pudimos registrar el resultado. Intenta nuevamente.' }, 503);
  }
  // Mocks remain usable until the private attempt schema is approved and enabled.
  // The admin summary above is always stored, but no attempt cookie is issued because
  // there is no persisted paid report to access while private persistence is disabled.
  const browserResult = open || (access && examCan(access.level, 'view-detailed-results')) ? result : toIcfesTotalResult(result);
  if (!isIcfesPersistenceEnabled()) return json({ ok: true, result: browserResult });
  try {
    const persisted = await persistIcfesAttempt({ attemptId: payload.attemptId, examId, token: String(body.attemptToken), answers, result });
    if (!persisted) return json({ ok: false, error: 'El guardado privado del intento no está habilitado.' }, 503);
  }
  catch (error) {
    console.error('[icfes-grade] secure persistence failed:', error instanceof Error ? error.message : 'unknown');
    return json({ ok: false, error: 'No pudimos guardar el intento seguro.' }, 503);
  }
  const response = json({ ok: true, result: browserResult });
  response.cookies.set(ICFES_ATTEMPT_COOKIE, String(body.attemptToken), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 6 * 60 * 60,
  });
  return response;
}
