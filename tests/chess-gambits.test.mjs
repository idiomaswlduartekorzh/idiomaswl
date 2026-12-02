import assert from 'node:assert/strict';
import test from 'node:test';
import { Chess } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js';
import { GAMBIT_FAMILIES, GAMBIT_LEVELS, GAMBIT_LINES } from '../public/kids/ingles-ajedrez/practica/gambits.js';
import { OPENING_LINES } from '../public/kids/ingles-ajedrez/practica/openings.js';

test('each gambit level offers legal, distinct rival responses for both sides', () => {
  assert.deepEqual(GAMBIT_LEVELS.map(level => level.id), ['starter', 'middle', 'advanced']);
  assert.deepEqual(Object.keys(GAMBIT_FAMILIES).sort(), ['benko', 'budapest', 'danish', 'fried', 'king', 'leonhardt', 'portsmouth', 'queen', 'stafford']);
  const allIds = [...OPENING_LINES, ...GAMBIT_LINES].map(line => line.id);
  assert.equal(new Set(allIds).size, allIds.length, 'saved progress cannot collide');

  for (const [family, details] of Object.entries(GAMBIT_FAMILIES)) {
    const lines = GAMBIT_LINES.filter(line => line.family === family);
    assert.ok(lines.length >= 2, `${family}: more than one rival response`);
    assert.equal(new Set(lines.map(line => line.moves.join(' '))).size, lines.length, `${family}: unique move sequences`);
    assert.ok(GAMBIT_LEVELS.some(level => level.id === details.level), `${family}: valid level`);
    assert.ok(['w', 'b'].includes(details.side), `${family}: known student side`);
    assert.ok(details.name && details.description, `${family}: clear introduction`);
    for (const line of lines) {
      assert.ok(line.trigger && line.reply && line.plan, `${line.id}: rival response and plan`);
      const game = new Chess();
      for (const san of line.moves) {
        assert.doesNotThrow(() => game.move(san), `${line.id}: ${san} must be legal`);
      }
      assert.notEqual(game.turn(), details.side, `${line.id}: student plays the last move`);
      for (const ply of Object.keys(line.ideas).map(Number)) {
        assert.equal(ply % 2 === 0 ? 'w' : 'b', details.side, `${line.id}: explanation is for the student's move`);
        assert.ok(line.ideas[ply], `${line.id}: move has an explanation`);
      }
    }
  }

  for (const level of GAMBIT_LEVELS) {
    const sides = new Set(Object.values(GAMBIT_FAMILIES).filter(family => family.level === level.id).map(family => family.side));
    assert.deepEqual([...sides].sort(), ['b', 'w'], `${level.id}: White and Black practice`);
  }
  assert.match(GAMBIT_FAMILIES.fried.category, /not a gambit/);
  assert.match(GAMBIT_FAMILIES.portsmouth.name, /Smirnov.*Ígor/);
  assert.match(GAMBIT_FAMILIES.leonhardt.name, /Lionheart/);
});
