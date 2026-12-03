const NODES = {
  e4: {
    title: 'Black’s reply to 1.e4',
    choices: {
      e5: ['Open Game', 'e4 e5 Nf3'],
      c5: ['Sicilian Defense'],
      e6: ['French Defense'],
      c6: ['Caro-Kann Defense'],
      d5: ['Scandinavian Defense'],
      d6: ['Pirc setup'],
      g6: ['Modern Defense'],
      Nf6: ['Alekhine Defense'],
      Nc6: ['Nimzowitsch Defense'],
      b6: ['Owen Defense'],
    },
  },
  'e4 e5 Nf3': {
    title: 'Black’s reply to 2.Nf3',
    choices: {
      Nc6: ['Continue to the Italian', 'e4 e5 Nf3 Nc6 Bc4'],
      Nf6: ['Petrov Defense'],
      d6: ['Philidor Defense'],
    },
  },
  'e4 e5 Nf3 Nc6 Bc4': {
    title: 'Black’s reply to 3.Bc4 in the Italian',
    choices: {
      Bc5: ['Giuoco Piano'],
      Nf6: ['Two Knights Defense'],
      h6: ['Early …h6'],
      d6: ['Semi-Italian'],
      Be7: ['Hungarian Defense'],
      Nd4: ['Blackburne Shilling'],
      f5: ['Rousseau Gambit'],
    },
  },
  'e4 c6': {
    title: 'White’s reply to 1…c6',
    choices: {
      d4: ['Main line', 'e4 c6 d4 d5'],
      Nf3: ['Early knight'],
      Nc3: ['Early knight on c3'],
      Bc4: ['Early bishop'],
      f4: ['Early f-pawn'],
      d3: ['King’s Indian Attack setup'],
      Qf3: ['Early queen'],
    },
  },
  'e4 c6 d4 d5': {
    title: 'White’s reply to 2…d5',
    choices: {
      e5: ['Advance'],
      exd5: ['Exchange and Panov'],
      Nc3: ['Classical with Nc3'],
      Nd2: ['Classical with Nd2'],
      f3: ['Fantasy'],
    },
  },
};

export function openingReplySteps(family, moves) {
  const steps = [];
  let position = family === 'caro' ? 'e4 c6' : 'e4';
  while (position && NODES[position]) {
    const { title, choices } = NODES[position];
    const played = moves[position.split(' ').length];
    const choice = Array.from(Object.entries(choices), ([move, [label, next]]) => ({
      move, label, next, prefix: position + ' ' + move,
    }));
    steps.push({ position, title, choices: choice, selected: played });
    position = choices[played]?.[1];
  }
  return steps;
}

export function followsOpeningPrefix(line, prefix) {
  if (!prefix) return true;
  const moves = prefix.split(' ');
  return moves.every((move, index) => line.moves[index] === move);
}

export function replyCount(sample, position, move) {
  const entry = sample.positions[position];
  if (!entry?.total) return null;
  return { count: entry.moves[move] ?? 0, total: entry.total };
}

export function normalizeOpeningSample(data) {
  if (!data || typeof data !== 'object' || !['label', 'period'].every(key =>
    typeof data[key] === 'string' && data[key].trim() && data[key].length <= 180
  ) || !Number.isSafeInteger(data.games) || data.games < 1) return null;
  const positions = {};
  for (const [position, entry] of Object.entries(data.positions ?? {})) {
    if (!/^[A-Za-z0-9+ #=\-]{2,80}$/.test(position) || !entry || typeof entry.moves !== 'object' || entry.moves === null) return null;
    if (!Number.isSafeInteger(entry.total) || entry.total < 1 || entry.total > data.games) return null;
    const moves = {};
    let sum = 0;
    for (const [move, count] of Object.entries(entry.moves)) {
      if (!/^[A-Za-z0-9+#=\-]{2,8}$/.test(move) || !Number.isSafeInteger(count) || count < 1) return null;
      sum += count;
      moves[move] = count;
    }
    if (sum !== entry.total) return null;
    positions[position] = { total: entry.total, moves };
  }
  if (!Object.keys(positions).length) return null;
  return { label: data.label, period: data.period, games: data.games, positions };
}

const CORE_GUIDES = {
  'italian-quiet': [6, 'Opening the center before castling can leave your king exposed.'],
  'italian-center': [6, 'After d4, watch for …Bb4+. Have a piece ready to block the check.'],
  'italian-two-knights-quiet': [6, 'Black’s f6 knight attacks e4. Secure the pawn before attacking f7.'],
  'italian-two-knights-attack': [6, 'After …d5 and exd5, …Na5 attacks your bishop. Be ready to move it.'],
  'italian-hungarian': [6, 'Develop and castle as the center opens.'],
  'italian-d6': [6, 'Open the center while Black is behind in development. Keep your king safe as pieces come off.'],
  'italian-petrov': [4, 'If Black plays …d6, retreat the knight. Keep an eye on the countercapture on e4.'],
  'caro-advance': [5, 'Develop the c8 bishop before …e6. Later, use …c5 against the base on d4.'],
  'caro-classical': [5, 'The bishop on g6 can get chased by h4–h5. Give it a retreat when White advances.'],
  'caro-nd2': [5, 'The bishop on g6 can get chased by h4–h5. Give it a retreat when White advances.'],
  'caro-exchange': [5, 'Keep development in step. White’s bishop on d3 can aim toward your kingside.'],
  'caro-panov': [7, 'The isolated d-pawn can give White active pieces. Secure your king before targeting it.'],
  'caro-fantasy': [5, 'White’s pawn on f3 supports e4. Challenge the center while White is still developing.'],
  'caro-two-knights': [5, 'If White plays h3, you can trade on f3 to avoid losing time.'],
  'caro-kia': [3, 'White can develop quietly and push e5 later. Use …d5 to claim space early.'],
};

const THREATS = {
  'italian-two-knights-quiet': { 6: ['f6', 'e4'] },
  'italian-two-knights-attack': { 6: ['f6', 'e4'], 10: ['a5', 'c4'] },
  'italian-petrov-boden': { 6: ['d7', 'd5'] },
  'italian-petrov-bc4-d3': { 6: ['d7', 'd5'] },
  'italian-rousseau': { 6: ['f5', 'e4'] },
  'italian-blackburne-shilling': { 6: ['d4', 'f3'] },
  'caro-classical': { 11: ['h4', 'h5'] },
  'caro-nd2': { 11: ['h4', 'h5'] },
};

export function openingGuide(line, ply) {
  const [focus = 0, risk = ''] = CORE_GUIDES[line.id] ?? [];
  return {
    focus: line.focusPly ?? focus,
    risk: line.risk ?? risk,
    threat: THREATS[line.id]?.[ply],
  };
}
