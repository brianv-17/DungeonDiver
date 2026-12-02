import { matchAnswer, scoreAnswer } from './rules.js';

export const ROUND_MS = 30000;

export function beginRun(puzzle, mode, now) {
  return {
    mode, date: puzzle.date ?? null, number: puzzle.number ?? null,
    carried: null, rounds: [], phase: 'play',
    deadline: mode === 'daily' ? now + ROUND_MS : null,
  };
}

function record(puzzle, run, entry) {
  const round = {
    carried: run.carried,
    canonical: entry?.canonical ?? null,
    points: entry ? scoreAnswer(entry.canonical) : null,
  };
  const rounds = [...run.rounds, round];
  return {
    ...run, rounds,
    carried: entry ? entry.letters.at(-1) : run.carried,
    phase: rounds.length === puzzle.questions.length ? 'results' : 'intermission',
    deadline: null,
  };
}

export function expire(puzzle, run, now) {
  return run.phase === 'play' && run.deadline !== null && now >= run.deadline
    ? record(puzzle, run, null) : run;
}

export function submit(puzzle, run, input, now) {
  const current = expire(puzzle, run, now);
  if (current !== run) return { run: current, outcome: 'late' };
  if (run.phase !== 'play') return { run, outcome: 'inactive' };
  const entry = matchAnswer(puzzle.questions[run.rounds.length], run.carried, input);
  return entry ? { run: record(puzzle, run, entry), outcome: 'correct' } : { run, outcome: 'wrong' };
}

export function continueRun(run, now) {
  return run.phase === 'intermission'
    ? { ...run, phase: 'play', deadline: run.mode === 'daily' ? now + ROUND_MS : null }
    : run;
}
