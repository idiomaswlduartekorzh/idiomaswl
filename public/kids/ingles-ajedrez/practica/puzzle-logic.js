export const RECENT_PUZZLE_LIMIT = 24;
export const RECENT_MOTIF_LIMIT = 10;

export function acceptsPuzzleMove(category, expected, played, isCheckmate) {
  return played === expected || (category.startsWith('mateIn') && isCheckmate);
}

export function puzzleMotif(category, themes, firstPiece, finalPiece, kingSquare) {
  const tags = String(themes || '').split(/\s+/);
  if (!category.startsWith('mateIn')) return tags.find(tag => tag !== category) || category;

  const namedMate = tags.find(tag => tag !== 'mate' && tag.endsWith('Mate'));
  const phase = ['opening', 'middlegame', 'endgame'].find(tag => tags.includes(tag)) || 'mixed';
  const file = kingSquare?.[0];
  const rank = kingSquare?.[1];
  const corner = (file === 'a' || file === 'h') && (rank === '1' || rank === '8');
  const edge = file === 'a' || file === 'h' || rank === '1' || rank === '8';
  const region = corner ? 'corner' : edge ? 'edge' : 'center';
  return [namedMate || `${finalPiece}-${region}`, firstPiece, phase].join(':');
}

export function choosePuzzle(pool, { target, completedIds = [], recentIds = [], recentMotifs = [], currentId = '', random = Math.random }) {
  if (!pool.length) return null;
  let candidates = pool.filter(item => `${item.category}:${item.id}` !== currentId);
  if (!candidates.length) candidates = pool;

  const completed = new Set(completedIds);
  const unsolved = candidates.filter(item => !completed.has(`${item.category}:${item.id}`));
  if (unsolved.length) candidates = unsolved;

  const recent = new Set(recentIds);
  const unseen = candidates.filter(item => !recent.has(`${item.category}:${item.id}`));
  if (unseen.length) candidates = unseen;

  const near = candidates.filter(item => Math.abs(item.rating - target) <= 450);
  if (near.length >= 32) candidates = near;
  else if (candidates.length > 32) {
    candidates = [...candidates]
      .sort((left, right) => Math.abs(left.rating - target) - Math.abs(right.rating - target))
      .slice(0, 32);
  }

  const recentPatterns = new Set(recentMotifs);
  const varied = candidates.filter(item => !recentPatterns.has(item.motif));
  if (varied.length >= 4) candidates = varied;

  const weights = candidates.map(item => 1 / (1 + Math.abs(item.rating - target) / 250));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let draw = Math.min(0.999999, Math.max(0, random())) * total;
  for (let index = 0; index < candidates.length; index++) {
    draw -= weights[index];
    if (draw < 0) return candidates[index];
  }
  return candidates[candidates.length - 1];
}
