import assert from 'node:assert/strict';
import test from 'node:test';
import { Chess } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js';
import { OPENING_FAMILIES, OPENING_LINES } from '../public/kids/ingles-ajedrez/practica/openings.js';
import { followsOpeningPrefix, normalizeOpeningSample, openingGuide, openingReplySteps } from '../public/kids/ingles-ajedrez/practica/opening-replies.js';
import { PUBLIC_OPENING_SAMPLE } from '../public/kids/ingles-ajedrez/practica/opening-stats.js';

test('the Italian and Caro-Kann repertoires cover distinct, legal responses', () => {
  const whiteOpenings = OPENING_LINES.filter(line => line.family === 'italian');
  assert.equal(new Set(whiteOpenings.map(line => line.moves[1])).size, 10);
  assert.equal(new Set(OPENING_LINES.map(line => line.id)).size, OPENING_LINES.length);

  for (const line of OPENING_LINES) {
    const side = OPENING_FAMILIES[line.family]?.side;
    assert.ok(side === 'w' || side === 'b', `${line.id}: family has a player side`);
    assert.ok(line.trigger && line.reply && line.plan, `${line.id}: shows a response and plan`);
    const game = new Chess();
    const { focus, risk } = openingGuide(line, 0);
    assert.ok(focus > 0 && line.ideas[focus] && risk, `${line.id}: starts with guidance at a decision`);
    assert.ok(openingReplySteps(line.family, line.moves).every(step =>
      step.choices.some(choice => choice.move === step.selected && followsOpeningPrefix(line, choice.prefix))
    ), `${line.id}: reachable through the response explorer`);
    for (const [ply, san] of line.moves.entries()) {
      if (ply === focus) assert.equal(game.turn(), side, `${line.id}: focus position is playable`);
      assert.doesNotThrow(() => game.move(san, { strict: true }), `${line.id}: ${san} is legal SAN`);
    }
    assert.notEqual(game.turn(), side, `${line.id}: the student plays the final move`);
    for (const ply of Object.keys(line.ideas).map(Number)) {
      assert.equal(ply % 2 === 0 ? 'w' : 'b', side, `${line.id}: explanation belongs to the student's move`);
      assert.ok(line.ideas[ply], `${line.id}: explanation is present`);
    }
  }
});

test('the opening sample denominators balance and every counted reply is legal', () => {
  assert.ok(normalizeOpeningSample(PUBLIC_OPENING_SAMPLE));
  for (const [position, entry] of Object.entries(PUBLIC_OPENING_SAMPLE.positions)) {
    const game = new Chess();
    for (const san of position.split(' ')) game.move(san, { strict: true });
    const moves = new Set(game.moves());
    for (const reply of Object.keys(entry.moves)) assert.ok(moves.has(reply), `${position}: ${reply}`);
  }
  assert.equal(normalizeOpeningSample({games: 1, label: 'Sample', period: '2026', positions: { e4: { total: 1, moves: { e5: 2 } } } }), null);
});
