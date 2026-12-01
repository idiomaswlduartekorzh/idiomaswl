import { hasGoetheA1Audio } from '@/lib/goethe/release';

const numberInRange = (id: string, prefix: string, max: number) => {
  const match = /^(.*-)(\d+)$/.exec(id);
  if (!match || match[1] !== prefix) return false;
  const n = Number(match[2]);
  return n >= 1 && n <= max && match[2] === String(n);
};

/** Only complete, published assessments enter the open practice offering. */
export function isOpenPracticeSet(exam: string, mockId: string): boolean {
  if (typeof mockId !== 'string') return false;
  switch (exam) {
    // The expansion has audio, but its independent release approval is pending.
    case 'ielts': return numberInRange(mockId, 'set-', 20);
    case 'toefl': return numberInRange(mockId, 'set-', 20);
    case 'icfes': return /^mock-(?:0[1-9]|1\d|20)$/.test(mockId) || mockId === 'welearn-2026-2-55';
    case 'goethe': return hasGoetheA1Audio(mockId);
    case 'sat': return numberInRange(mockId, 'set-', 5);
    case 'topik':
    case 'cambridge-b2': return numberInRange(mockId, 'set-', 10);
    case 'celpe-bras': return mockId !== 'set-1' && numberInRange(mockId, 'set-', 20);
    case 'delf-dalf': return mockId === 'set-2' || mockId === 'b2-set-1';
    case 'cils-celi':
      return mockId === 'set-1'
        || numberInRange(mockId, 'a2-', 5)
        || (mockId !== 'b1-1' && numberInRange(mockId, 'b1-', 5))
        || numberInRange(mockId, 'cils-b2-', 5)
        || numberInRange(mockId, 'cils-c1-', 3);
    default: return false;
  }
}
