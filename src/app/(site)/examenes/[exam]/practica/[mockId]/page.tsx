import { notFound, redirect } from 'next/navigation';
import '@/app/goethe-a2-web.css';
import { EXAMS } from '@/data/exams';
import { getGoetheA2PracticeMock, getGoetheB1PracticeMock, getMock } from '@/data/mocks';
import PracticeClient from './PracticeClient';
import IELTSPracticeClient from './IELTSPracticeClient';
import Toefl2026PracticeClient from './Toefl2026PracticeClient';
import LanguagePracticeClient from './LanguagePracticeClient';
import TOPIKPracticeClient from './TOPIKPracticeClient';
import GoetheA1PracticeClient from './GoetheA1PracticeClient';
import { sanitizeIcfesMock } from '@/lib/icfes/exam-registry.server';
import { isIcfesPassEnabled } from '@/lib/icfes/product-config.server';
import { parseGoetheA2PracticeTeil, parseGoetheB1PracticeTeil, parseGoethePracticeTeil, type GoetheA2PracticeSkill, type GoetheB1PracticeSkill, type GoethePracticeSkill } from '@/lib/goethe/practice';
import { hasGoetheA1Audio } from '@/lib/goethe/release';
import { sanitizeExamMock, sanitizeIeltsMock } from '@/lib/ielts/public-mock';
import { getIeltsReviewBlueprint } from '@/lib/ielts/review-blueprint';
import { isIeltsMockOnePilot } from '@/lib/ielts/mock-one-pilot';
import ExamPracticeLeadGate from '@/components/exams/ExamPracticeLeadGate';
import { OpenExamPractice } from '@/components/exams/OpenExamPractice';
import { openExamPracticeEnabled, openPracticeSet } from '@/lib/exams/open-practice.server';
import ExamAccessGate from '@/components/exams/ExamAccessGate';
import { createClient } from '@/lib/supabase/server';
import { hasClaimedFreeExamAccess, parseXpressExamSlug, resolveExamAccessForUser } from '@/lib/xpress-commerce/access.server';
import type { ExamAccessDecision } from '@/lib/xpress-commerce/access';

const LANGUAGE_EXAMS = new Set(['goethe', 'cils-celi', 'delf-dalf', 'celpe-bras', 'cambridge-b2']);

export async function generateMetadata({ params }: { params: Promise<{ exam: string; mockId: string }> }) {
  const { exam: slug, mockId } = await params;
  const exam = EXAMS[slug];
  const mock = getMock(slug, mockId);
  if (!exam || !mock) return {};
  return {
    title: `${mock.title} — ${exam.name}`,
    description: `Simulacro de ${exam.name}: ${mock.subtitle ?? mock.title}. Practica con contenido original alineado al formato y recibe feedback pedagógico.`,
    robots: { index: false, follow: false }, // practice sessions are not indexable
  };
}

export default async function PracticePage({ params, searchParams }: { params: Promise<{ exam: string; mockId: string }>; searchParams: Promise<{ mode?: string; skill?: string; teil?: string; layout?: string }> }) {
  const { exam: slug, mockId } = await params;
  const query = await searchParams;
  const exam = EXAMS[slug];
  const a2Skill = slug === 'goethe'
    && /^a2-(?:[1-9]|10)$/.test(mockId)
    && query.mode === 'practice'
    && ['reading', 'writing', 'speaking'].includes(query.skill ?? '')
      ? query.skill as GoetheA2PracticeSkill
      : undefined;
  const a2PracticePart = a2Skill ? parseGoetheA2PracticeTeil(a2Skill, query.teil) : undefined;
  const b1Skill = slug === 'goethe'
    && /^b1-(?:[1-9]|10)$/.test(mockId)
    && query.mode === 'practice'
    && ['reading', 'writing', 'speaking'].includes(query.skill ?? '')
      ? query.skill as GoetheB1PracticeSkill
      : undefined;
  const b1PracticePart = b1Skill ? parseGoetheB1PracticeTeil(b1Skill, query.teil) : undefined;
  const goetheFullSkillMock = a2Skill
    ? getGoetheA2PracticeMock(mockId, a2Skill)
    : b1Skill
      ? getGoetheB1PracticeMock(mockId, b1Skill)
      : undefined;
  const mock = a2Skill
    ? getGoetheA2PracticeMock(mockId, a2Skill, a2PracticePart)
    : b1Skill
      ? getGoetheB1PracticeMock(mockId, b1Skill, b1PracticePart)
    : getMock(slug, mockId);

  if (!exam || !mock) notFound();

  const open = openPracticeSet(slug, mock.id);
  if (openExamPracticeEnabled() && !open) notFound();
  const examSlug = parseXpressExamSlug(slug);
  if (!examSlug) notFound();
  let user: { id: string; email_confirmed_at?: string | null } | null = null;
  if (!open) try {
    const supabase = await createClient();
    const result = await supabase.auth.getUser();
    user = result.data.user;
  } catch {
    // Keep public content discoverable while every protected action remains closed.
  }
  const authenticated = Boolean(user?.email_confirmed_at);
  let access: ExamAccessDecision = {
    examSlug,
    level: authenticated ? 'locked' : 'anonymous',
    planId: null,
    source: authenticated ? 'none' : 'anonymous',
    expiresAt: null,
  };
  let freeClaimAvailable = false;
  if (authenticated && user) {
    try {
      const [resolved, alreadyClaimed] = await Promise.all([
        resolveExamAccessForUser(user.id, examSlug),
        hasClaimedFreeExamAccess(user.id),
      ]);
      access = resolved;
      freeClaimAvailable = !alreadyClaimed;
    } catch {
      // Fail closed: an unavailable entitlement service must never unlock an exam.
    }
  }
  const language = examSlug === 'goethe' ? 'aleman'
    : examSlug === 'delf-dalf' ? 'frances'
      : examSlug === 'cils-celi' ? 'italiano'
        : examSlug === 'topik' ? 'coreano'
          : examSlug === 'celpe-bras' ? 'portugues'
            : 'ingles';
  const withAccessGate = (content: React.ReactNode) => open ? <OpenExamPractice>{content}</OpenExamPractice> : <ExamAccessGate
    access={access}
    authenticated={authenticated}
    freeClaimAvailable={freeClaimAvailable}
    examLabel={exam.name}
    language={language}
  >{content}</ExamAccessGate>;

  if (slug === 'icfes') return withAccessGate(<PracticeClient
    exam={exam}
    mock={sanitizeIcfesMock(mock)}
    secureIcfes={{ offerEnabled: !open && isIcfesPassEnabled() }}
  />);

  if (slug === 'ielts') {
    if (!getIeltsReviewBlueprint(mockId)) notFound();
    const practiceSkill = query.mode === 'practice' && ['reading', 'writing', 'speaking'].includes(query.skill ?? '')
      ? query.skill as 'reading' | 'writing' | 'speaking'
      : undefined;
    const runner = <IELTSPracticeClient exam={exam} mock={sanitizeIeltsMock(mock)} key={`${mock.id}:${practiceSkill ?? 'exam'}`} practiceSkill={practiceSkill} openAiPilot={!open && isIeltsMockOnePilot(mockId)} />;
    if (!open && isIeltsMockOnePilot(mockId) && !practiceSkill) return runner;
    return withAccessGate(practiceSkill
      ? <ExamPracticeLeadGate examSlug="ielts" mockId={mock.id} examName={`IELTS ${practiceSkill} · ${mock.title}`}>{runner}</ExamPracticeLeadGate>
      : runner);
  }
  if (slug === 'toefl') {
    // The legacy runner has no lead gate. Keep unsupported forms closed.
    if (mock.format !== 'toefl-2026') notFound();
    return withAccessGate(<Toefl2026PracticeClient exam={exam} mock={sanitizeExamMock(mock)} />);
  }
  // TOPIK: set-1 es el diagnóstico-gancho de leads (UI propia, sin timer);
  // los demás sets son simulacros completos con el blueprint unificado.
  if (slug === 'topik') {
    return withAccessGate(mockId === 'set-1'
      ? <TOPIKPracticeClient exam={exam} mock={sanitizeExamMock(mock)} />
      : <LanguagePracticeClient exam={exam} mock={sanitizeExamMock(mock)} />);
  }
  if (slug === 'goethe' && /^a1-(?:[1-9]|10)$/.test(mockId)) {
    const skill = query.mode === 'practice' && ['listening', 'reading', 'writing', 'speaking'].includes(query.skill ?? '')
      ? query.skill as GoethePracticeSkill
      : undefined;
    if (!hasGoetheA1Audio(mockId) && !skill) redirect(`/examenes/goethe/practica/${mockId}?mode=practice&skill=reading`);
    if (!hasGoetheA1Audio(mockId) && skill === 'listening') redirect('/practica/goethe/listening');
    const practicePart = skill ? parseGoethePracticeTeil(skill, query.teil) : undefined;
    return withAccessGate(<GoetheA1PracticeClient key={`${mock.id}:${skill ?? 'exam'}:${practicePart ?? 'all'}`} exam={exam} mock={sanitizeExamMock(mock)} practiceSkill={skill} practicePart={practicePart} />);
  }
  if (slug === 'goethe' && a2Skill) {
    const a2Layout = query.layout === 'sheet' ? 'sheet' : 'web';
    return withAccessGate(<LanguagePracticeClient
      key={`${mock.id}:${a2Skill}:${a2PracticePart ?? 'all'}:${a2Layout}`}
      exam={exam}
      mock={sanitizeExamMock(mock)}
      goetheFullSkillMock={goetheFullSkillMock ? sanitizeExamMock(goetheFullSkillMock) : undefined}
      focusedPractice={{ level: 'A2', skill: a2Skill, part: a2PracticePart }}
      goetheA2LayoutMode={a2Layout}
    />);
  }
  if (slug === 'goethe' && b1Skill) {
    const b1Layout = query.layout === 'sheet' ? 'sheet' : 'web';
    return withAccessGate(<LanguagePracticeClient
      key={`${mock.id}:${b1Skill}:${b1PracticePart ?? 'all'}:${b1Layout}`}
      exam={exam}
      mock={sanitizeExamMock(mock)}
      goetheFullSkillMock={goetheFullSkillMock ? sanitizeExamMock(goetheFullSkillMock) : undefined}
      focusedPractice={{ level: 'B1', skill: b1Skill, part: b1PracticePart }}
      goetheA2LayoutMode={b1Layout}
    />);
  }
  if (LANGUAGE_EXAMS.has(slug)) return withAccessGate(<LanguagePracticeClient exam={exam} mock={sanitizeExamMock(mock)} />);

  return withAccessGate(<PracticeClient exam={exam} mock={sanitizeExamMock(mock)} />);
}
