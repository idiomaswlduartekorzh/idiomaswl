// Guided branches, in international SAN. The levels describe teaching order,
// not an Elo requirement. Every line is checked with chess.js before display.
// Names/move orders: https://github.com/lichess-org/chess-openings (CC0).
// Portsmouth/Smirnov alias: https://chess-teacher.com/portsmouth-gambit/
export const GAMBIT_LEVELS = [
  { id: 'starter', name: 'Beginner', description: 'Learn the pawn offer and a simple plan.' },
  { id: 'middle', name: 'Intermediate', description: 'Calculate the response before attacking.' },
  { id: 'advanced', name: 'Advanced', description: 'Study the defense as carefully as the trap.' },
];

export const GAMBIT_FAMILIES = {
  queen: {
    name: "Queen’s Gambit", shortName: "Queen’s Gambit", level: 'starter', side: 'w',
    description: 'Play White after 1.d4 d5 2.c4. Learn what changes when Black accepts, declines, or builds a Slav setup. The c-pawn offer is often temporary.',
  },
  danish: {
    name: 'Danish Gambit', shortName: 'Danish', level: 'starter', side: 'w',
    description: 'Play White after 1.e4 e5 2.d4 exd4 3.c3. Give up a pawn for fast development; practice both acceptance and a central refusal.',
  },
  budapest: {
    name: 'Budapest Gambit', shortName: 'Budapest', level: 'starter', side: 'b',
    description: 'Play Black after 1.d4 Nf6 2.c4 e5. If White takes e5, use piece activity to challenge the extra pawn. Also prepare for a refusal.',
  },
  king: {
    name: "King’s Gambit", shortName: "King’s Gambit", level: 'middle', side: 'w',
    description: 'Play White after 1.e4 e5 2.f4. The f-pawn offers central activity but opens your king, so development and safety matter.',
  },
  fried: {
    name: 'Fried Liver Attack', shortName: 'Fried Liver', level: 'middle', side: 'w', category: 'Attack · not a gambit',
    description: 'Play White in the Italian Two Knights. 6.Nxf7 is the Fried Liver Attack only after Black takes on d5 with the knight. Learn the ...Na5 defense too.',
  },
  stafford: {
    name: 'Stafford Gambit', shortName: 'Stafford', level: 'middle', side: 'b', category: 'Surprise weapon',
    description: 'Play Black after 1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6. You offer a pawn for initiative. White can accept or simply retreat; a trap is never guaranteed.',
  },
  portsmouth: {
    name: 'Portsmouth Gambit (Smirnov / Ígor)', shortName: 'Portsmouth · Ígor', level: 'advanced', side: 'w', category: 'Surprise weapon',
    description: 'Play White against the Sicilian: 1.e4 c5 2.Nf3 Nc6 3.b4. GM Ígor Smirnov also calls it the Smirnov Gambit. Learn both pawn and knight captures.',
  },
  leonhardt: {
    name: 'Leonhardt Gambit (Lionheart)', shortName: 'Leonhardt · Lionheart', level: 'advanced', side: 'w', category: 'Blitz surprise',
    description: 'Play White against the Scandinavian: 1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5 4.b4. “Lionheart” is a nickname. Practice the queen capture and a safe retreat.',
  },
  benko: {
    name: 'Benko Gambit', shortName: 'Benko', level: 'advanced', side: 'b',
    description: 'Play Black after 1.d4 Nf6 2.c4 c5 3.d5 b5. The b-pawn offer buys queenside activity; White may take or decline.',
  },
};

export const GAMBIT_LINES = [
  {
    id: 'gambit-queen-accepted', family: 'queen', name: 'Accepted: recover c4',
    trigger: 'After 2...dxc4', reply: '3.Nf3, 4.e3 and 5.Bxc4',
    plan: 'Develop first, then regain c4 with your bishop. Keep the center ready for e4.',
    moves: ['d4', 'd5', 'c4', 'dxc4', 'Nf3', 'Nf6', 'e3', 'e6', 'Bxc4', 'c5', 'O-O'],
    ideas: { 2: 'Offer the c-pawn to challenge d5.', 4: 'Develop a knight before chasing the pawn.', 6: 'Open the bishop’s path to c4.', 8: 'Regain c4 while developing.', 10: 'Castle before opening the center.' },
  },
  {
    id: 'gambit-queen-declined', family: 'queen', name: 'Declined: central tension',
    trigger: 'After 2...e6', reply: '3.Nc3 and 4.Bg5',
    plan: 'Keep pressure on d5 while developing. Black has declined the c-pawn.',
    moves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3'],
    ideas: { 2: 'Attack d5 with the c-pawn.', 4: 'Develop the knight and add pressure to d5.', 6: 'Pin the f6 knight.', 8: 'Open the diagonal for the bishop on f1.', 10: 'Develop the kingside knight.' },
  },
  {
    id: 'gambit-queen-slav', family: 'queen', name: 'Slav setup: ...c6',
    trigger: 'After 2...c6', reply: '3.Nc3 and 4.Nf3',
    plan: 'Black supports d5 with the c-pawn. Develop patiently and keep the option to challenge the center.',
    moves: ['d4', 'd5', 'c4', 'c6', 'Nc3', 'Nf6', 'Nf3', 'e6', 'e3', 'Nbd7', 'Bd3'],
    ideas: { 2: 'Challenge the d5 pawn.', 4: 'Develop and pressure d5.', 6: 'Develop before committing the center.', 8: 'Prepare to develop the bishop.', 10: 'Aim the bishop at the center and prepare to castle.' },
  },
  {
    id: 'gambit-danish-accepted', family: 'danish', name: 'Accepted: open diagonals',
    trigger: 'After 3...dxc3', reply: '4.Bc4 and 5.Bxb2',
    plan: 'You have given up pawns for two active bishops. Develop quickly; do not assume an automatic attack.',
    moves: ['e4', 'e5', 'd4', 'exd4', 'c3', 'dxc3', 'Bc4', 'cxb2', 'Bxb2', 'Nf6', 'Nc3'],
    ideas: { 2: 'Challenge the central e5 pawn.', 4: 'Offer another pawn to open lines.', 6: 'Develop the bishop onto the a2–g8 diagonal.', 8: 'Develop the second bishop while recovering on b2.', 10: 'Bring another piece into the attack.' },
  },
  {
    id: 'gambit-danish-declined', family: 'danish', name: 'Declined: ...d5',
    trigger: 'After 3...d5', reply: '4.exd5 and 5.cxd4',
    plan: 'Black refuses the second pawn and strikes in the center. Exchange, then develop in a balanced position.',
    moves: ['e4', 'e5', 'd4', 'exd4', 'c3', 'd5', 'exd5', 'Qxd5', 'cxd4', 'Nc6', 'Nf3'],
    ideas: { 2: 'Open the center.', 4: 'Offer the c-pawn for development.', 6: 'Exchange the central pawns.', 8: 'Recapture on d4 and restore your center.', 10: 'Develop while the queen remains exposed.' },
  },
  {
    id: 'gambit-budapest-accepted', family: 'budapest', name: 'Accepted: pressure e5',
    trigger: 'After 3.dxe5 and 4.Nf3', reply: '3...Ng4 and 4...Nc6',
    plan: 'Pressure the extra pawn on e5 with your pieces. Develop before trying to recover it.',
    moves: ['d4', 'Nf6', 'c4', 'e5', 'dxe5', 'Ng4', 'Nf3', 'Nc6', 'Bf4', 'Bb4+', 'Nbd2', 'Qe7'],
    ideas: { 1: 'Develop the knight and prepare ...e5.', 3: 'Offer the e-pawn for activity.', 5: 'The knight immediately attacks e5.', 7: 'Add pressure to e5.', 9: 'Develop with check.', 11: 'Keep pressure on e5 and support the bishop on b4.' },
  },
  {
    id: 'gambit-budapest-declined', family: 'budapest', name: 'Declined: 3.Nf3',
    trigger: 'After 3.Nf3', reply: '3...exd4',
    plan: 'White keeps the center instead of taking e5. Exchange on d4 and develop normally.',
    moves: ['d4', 'Nf6', 'c4', 'e5', 'Nf3', 'exd4', 'Nxd4', 'Nc6', 'Nc3', 'Bb4'],
    ideas: { 1: 'Develop and prepare the central break.', 3: 'Offer a pawn on e5.', 5: 'Exchange in the center when White declines.', 7: 'Develop and attack d4.', 9: 'Pin the knight and prepare to castle.' },
  },
  {
    id: 'gambit-king-accepted', family: 'king', name: 'Accepted: develop quickly',
    trigger: 'After 2...exf4', reply: '3.Nf3 and 4.Bc4',
    plan: 'Black took your f-pawn. Use your lead in development to pressure f4 and watch your exposed king.',
    moves: ['e4', 'e5', 'f4', 'exf4', 'Nf3', 'g5', 'Bc4', 'Bg7', 'd4', 'd6', 'O-O'],
    ideas: { 2: 'Offer the f-pawn to open lines.', 4: 'Develop and guard h4.', 6: 'Target f7 with the bishop.', 8: 'Claim the center.', 10: 'Secure the king before attacking.' },
  },
  {
    id: 'gambit-king-declined', family: 'king', name: 'Declined: ...Bc5',
    trigger: 'After 2...Bc5', reply: '3.Nf3 and 4.c3',
    plan: 'Black keeps the e-pawn and develops. Build a center with c3 and d4 instead of chasing tactics.',
    moves: ['e4', 'e5', 'f4', 'Bc5', 'Nf3', 'd6', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb6', 'Nc3'],
    ideas: { 2: 'Offer the f-pawn.', 4: 'Develop and prepare to castle.', 6: 'Support the d4 advance.', 8: 'Challenge e5.', 10: 'Recapture and keep central space.', 12: 'Develop your second knight.' },
  },
  {
    id: 'gambit-fried-accepted', family: 'fried', name: 'Fried Liver: 6.Nxf7',
    trigger: 'After 5...Nxd5', reply: '6.Nxf7 and 7.Qf3+',
    plan: 'The knight sacrifice works only in this move order. Calculate checks and threats; Black can defend.',
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'd5', 'exd5', 'Nxd5', 'Nxf7', 'Kxf7', 'Qf3+', 'Ke6', 'Nc3'],
    ideas: { 6: 'Attack f7 with both bishop and knight.', 8: 'Capture on d5 and watch how Black recaptures.', 10: 'The knight captures f7 and draws out the king.', 12: 'Check before Black can consolidate.', 14: 'Develop with pressure on d5.' },
  },
  {
    id: 'gambit-fried-avoided', family: 'fried', name: 'Black avoids it: ...Na5',
    trigger: 'After 5...Na5', reply: '6.Bb5+ and 7.dxc6',
    plan: 'There is no Fried Liver sacrifice after ...Na5. Save the bishop and use the check to keep activity.',
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'd5', 'exd5', 'Na5', 'Bb5+', 'c6', 'dxc6', 'bxc6', 'Be2'],
    ideas: { 6: 'Threaten f7.', 8: 'Take on d5.', 10: 'Check while saving the bishop from ...Na5.', 12: 'Capture on c6 before the bishop retreats.', 14: 'Preserve the bishop and prepare to castle.' },
  },
  {
    id: 'gambit-stafford-accepted', family: 'stafford', name: 'Accepted: active pieces',
    trigger: 'After 4.Nxc6 and 5.d3', reply: '4...dxc6 and 5...Bc5',
    plan: 'The pawn is gone, but your bishops and open lines create activity. Play sound developing moves even if no trap appears.',
    moves: ['e4', 'e5', 'Nf3', 'Nf6', 'Nxe5', 'Nc6', 'Nxc6', 'dxc6', 'd3', 'Bc5', 'Be2', 'O-O', 'O-O', 'Re8'],
    ideas: { 1: 'Match White in the center.', 3: 'Attack the e4 pawn.', 5: 'Develop and attack the knight on e5.', 7: 'Recapture the knight and create a half-open d-file.', 9: 'Activate the bishop.', 11: 'Secure your king.', 13: 'Put the rook on the central file.' },
  },
  {
    id: 'gambit-stafford-nc3', family: 'stafford', name: 'Accepted: 5.Nc3',
    trigger: 'After 4.Nxc6 and 5.Nc3', reply: '5...Bc5 and 6...Ng4',
    plan: 'Develop the bishop, then add pressure to f2. White can defend, so continue with normal development.',
    moves: ['e4', 'e5', 'Nf3', 'Nf6', 'Nxe5', 'Nc6', 'Nxc6', 'dxc6', 'Nc3', 'Bc5', 'd3', 'Ng4'],
    ideas: { 1: 'Occupy the center.', 3: 'Attack e4.', 5: 'Develop and attack the knight on e5.', 7: 'Recapture the knight and create a half-open d-file.', 9: 'Point the bishop at f2.', 11: 'The knight joins the attack on f2.' },
  },
  {
    id: 'gambit-stafford-declined', family: 'stafford', name: 'Declined: knight retreats',
    trigger: 'After 4.Nf3', reply: '4...Nxe4',
    plan: 'White retreats the knight to f3. Capture the e4 pawn to restore material balance and continue developing.',
    moves: ['e4', 'e5', 'Nf3', 'Nf6', 'Nxe5', 'Nc6', 'Nf3', 'Nxe4', 'd4', 'd5', 'Bd3', 'Bd6'],
    ideas: { 1: 'Claim equal central space.', 3: 'Challenge e4.', 5: 'Develop and attack the knight on e5.', 7: 'Capture the e4 pawn after White retreats.', 9: 'Support the center.', 11: 'Develop and prepare to castle.' },
  },
  {
    id: 'gambit-portsmouth-pawn', family: 'portsmouth', name: 'Accepted with the c-pawn',
    trigger: 'After 3...cxb4', reply: '4.d4 and 5.exd5',
    plan: 'Open central lines while Black’s c-pawn is on b4. Gain a tempo on the queen when you can.',
    moves: ['e4', 'c5', 'Nf3', 'Nc6', 'b4', 'cxb4', 'd4', 'd5', 'exd5', 'Qxd5', 'c4'],
    ideas: { 0: 'Claim central space.', 2: 'Develop and watch d4.', 4: 'Offer b4 to distract the c-pawn.', 6: 'Strike in the center.', 8: 'Exchange before Black consolidates.', 10: 'Attack the queen with the c-pawn.' },
  },
  {
    id: 'gambit-portsmouth-knight', family: 'portsmouth', name: 'Accepted with the knight',
    trigger: 'After 3...Nxb4', reply: '4.c3 and 5.d4',
    plan: 'Gain time against the knight and build a pawn center. The sacrificed b-pawn does not promise a forced win.',
    moves: ['e4', 'c5', 'Nf3', 'Nc6', 'b4', 'Nxb4', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4'],
    ideas: { 0: 'Take central space.', 2: 'Develop and prepare d4.', 4: 'Offer the b-pawn.', 6: 'Attack the knight and prepare the center.', 8: 'Use the gained time to play d4.', 10: 'Recapture with a strong central pawn.' },
  },
  {
    id: 'gambit-leonhardt-accepted', family: 'leonhardt', name: 'Queen takes b4',
    trigger: 'After 4...Qxb4', reply: '5.Nb5 and 6.Bc4',
    plan: 'The queen is lured away while you develop. The famous king hunt needs Black’s cooperation, so learn the idea rather than assuming mate.',
    moves: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'b4', 'Qxb4', 'Nb5', 'Qa5', 'Bc4', 'c6', 'Bxf7+', 'Kxf7', 'Qh5+', 'g6', 'Nd6+', 'exd6', 'Qxa5'],
    ideas: { 0: 'Claim the center.', 2: 'Exchange the central pawn.', 4: 'Develop with a tempo on the queen.', 6: 'Offer b4 to chase the queen.', 8: 'Attack c7 with your knight.', 10: 'Aim the bishop at f7.', 12: 'This sacrifice is specific to Black’s ...c6.', 14: 'Give check from h5.', 16: 'Give check while clearing the fifth rank for your queen.', 18: 'Capture Black’s queen on a5.' },
  },
  {
    id: 'gambit-leonhardt-declined', family: 'leonhardt', name: 'Queen declines b4',
    trigger: 'After 4...Qb6', reply: '5.Nf3 and 6.d4',
    plan: 'Black saves the queen. Do not force a trap: develop and occupy the center.',
    moves: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'b4', 'Qb6', 'Nf3', 'Nf6', 'd4', 'e6', 'Bd3'],
    ideas: { 0: 'Take central space.', 2: 'Exchange the central pawn.', 4: 'Develop with a tempo on the queen.', 6: 'Offer the b-pawn.', 8: 'Develop your kingside knight.', 10: 'Build the center.', 12: 'Develop the bishop and prepare to castle.' },
  },
  {
    id: 'gambit-benko-accepted', family: 'benko', name: 'Accepted: queenside activity',
    trigger: 'After 4.cxb5 and 5.bxa6', reply: '4...a6 and 5...g6',
    plan: 'White gains a pawn. You gain half-open queenside files and active bishops. Develop before seeking tactics.',
    moves: ['d4', 'Nf6', 'c4', 'c5', 'd5', 'b5', 'cxb5', 'a6', 'bxa6', 'g6', 'Nc3', 'Bxa6', 'Nf3', 'd6'],
    ideas: { 1: 'Develop and watch e4.', 3: 'Challenge the center.', 5: 'Offer the b-pawn for queenside play.', 7: 'Offer the a-pawn to clear the a-file for your pieces.', 9: 'Prepare to fianchetto the bishop.', 11: 'Recover the pawn on a6 with the bishop.', 13: 'Support the center.' },
  },
  {
    id: 'gambit-benko-declined', family: 'benko', name: 'Declined: 4.Nf3',
    trigger: 'After 4.Nf3', reply: '4...g6 and 5...Bg7',
    plan: 'White leaves b5 alone. Develop your kingside and keep queenside pressure without giving away more material.',
    moves: ['d4', 'Nf6', 'c4', 'c5', 'd5', 'b5', 'Nf3', 'g6', 'Nc3', 'Bg7', 'e4', 'O-O'],
    ideas: { 1: 'Develop the knight.', 3: 'Challenge d4.', 5: 'Offer the b-pawn.', 7: 'Prepare the kingside bishop.', 9: 'Develop the bishop to pressure the center.', 11: 'Castle before opening more lines.' },
  },
];
