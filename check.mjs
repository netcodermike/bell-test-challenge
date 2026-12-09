import assert from 'node:assert/strict';
import { test } from 'node:test';
import { emptyRun, observedScore, prediction, PRESETS, QUANTUM_LIMIT, sampleRound } from './model.mjs';

test('optical axes are periodic and finite angles do not overflow', () => {
  const expected = prediction(PRESETS.optimal);
  assert.ok(Math.abs(expected.win - QUANTUM_LIMIT) < 1e-14);
  assert.deepEqual(prediction([180, 225, 202.5, -202.5]), expected);
  assert.equal(prediction([1e308, 0, -1e308, 0]).score, prediction([1e308 % 180, 0, -1e308 % 180, 0]).score);
  assert.throws(() => prediction([0, 0, Infinity, 0]), RangeError);
});

test('observed S needs all settings and weights them equally', () => {
  const run = emptyRun();
  assert.equal(observedScore(run), null);
  const pairs = prediction(PRESETS.aligned).pairs;
  for (const question of [0, 0, 0, .25, .5, .75]) {
    const randomValues = [question, 0, 0];
    sampleRound(run, pairs, () => randomValues.shift());
  }
  assert.equal(run.quantumWins / run.rounds, 5 / 6);
  assert.equal(observedScore(run), 2);
});
