export function normalize(value) {
  return value.normalize('NFKD').toUpperCase().replace(/[^A-Z]/g, '');
}

export function answer(raw) {
  const [canonical, ...aliases] = raw.split('|');
  return { canonical, aliases, letters: normalize(canonical) };
}

export function roundRule(question, carried = null) {
  const bank = question.answers.map(answer);
  const matching = carried ? bank.filter(entry => entry.letters[0] === carried) : bank;
  const golden = Boolean(carried && !matching.length && bank.length);
  return { matching: matching.length, golden, eligible: golden ? bank : matching };
}

const weights = Object.fromEntries(
  ['AEIOULNRST', 'DGBCMP', 'FHVWY', 'K', 'JX', 'QZ']
    .flatMap((letters, weight) => [...letters].map(letter => [letter, weight])),
);

export function scoreAnswer(canonical) {
  const letters = normalize(canonical);
  const rareLetters = [...new Set(letters)]
    .filter(letter => weights[letter] > 0)
    .map(letter => ({ letter, points: 2 * weights[letter] }));
  const base = 20;
  const length = 3 * Math.min(letters.length, 16);
  const rarity = Math.min(32, rareLetters.reduce((sum, letter) => sum + letter.points, 0));
  return { base, length, rarity, rareLetters, total: base + length + rarity };
}

export const answerTiers = [
  { minimum: 70, name: 'Beyond the Stars', style: 'beyond', emoji: '🌌' },
  { minimum: 60, name: 'Pulsar', style: 'pulsar', emoji: '💫' },
  { minimum: 50, name: 'Meteor', style: 'meteor', emoji: '🌠' },
  { minimum: 41, name: 'Comet', style: 'comet', emoji: '☄️' },
  { minimum: 1, name: 'Moon Dust', style: 'moon-dust', emoji: '🌙' },
];

export function answerTier(points) {
  return answerTiers.find(tier => points >= tier.minimum) ?? null;
}

export function roundFlightPower(question, round) {
  if (!round.points) return 0;
  const best = Math.max(0, ...roundRule(question, round.carried).eligible.map(entry =>
    scoreAnswer(entry.canonical).total
  ));
  return best ? Math.min(1, round.points.total / best) : 0;
}

export function reviewChoice(question, round, nextQuestion) {
  let best = null;
  for (const entry of roundRule(question, round.carried).eligible) {
    if (entry.canonical === round.canonical) continue;
    const points = scoreAnswer(entry.canonical).total;
    if (!best || points > best.points) best = { entry, points };
  }
  if (!best) return null;
  const carried = best.entry.letters.at(-1);
  return {
    ...best,
    carried,
    gain: best.points - (round.points?.total ?? 0),
    next: nextQuestion ? { category: nextQuestion.category, golden: roundRule(nextQuestion, carried).golden } : null,
  };
}

export function matchAnswer(question, carried, input) {
  const guess = normalize(input);
  if (!guess) return null;
  return roundRule(question, carried).eligible.find(entry =>
    entry.letters === guess || entry.aliases.some(alias => normalize(alias) === guess)
  ) ?? null;
}

function spellingDistance(left, right) {
  let before;
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let row = 1; row <= left.length; row++) {
    const current = [row];
    for (let col = 1; col <= right.length; col++) {
      current[col] = Math.min(
        current[col - 1] + 1, previous[col] + 1,
        previous[col - 1] + Number(left[row - 1] !== right[col - 1]),
      );
      if (row > 1 && col > 1 && left[row - 1] === right[col - 2] && left[row - 2] === right[col - 1]) {
        current[col] = Math.min(current[col], before[col - 2] + 1);
      }
    }
    before = previous;
    previous = current;
  }
  return previous[right.length];
}

export function suggestAnswer(question, carried, input) {
  const guess = normalize(input);
  if (guess.length < 4 || matchAnswer(question, null, input)) return null;
  let best;
  let tied = false;
  let distance = guess.length >= 8 ? 2 : 1;
  for (const entry of roundRule(question, carried).eligible) {
    const spellings = [entry.letters, ...entry.aliases.map(normalize)];
    const difference = Math.min(Infinity, ...spellings
      .filter(value => value.length >= 4 && Math.abs(value.length - guess.length) <= distance)
      .map(value => spellingDistance(guess, value)));
    if (difference < distance || (difference === distance && !best)) {
      best = entry;
      tied = false;
      distance = difference;
    } else if (difference === distance) {
      tied = true;
    }
  }
  if (tied) return null;
  return best?.canonical ?? null;
}

export function puzzleMaximum(puzzle) {
  const carriedLetters = [null, ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  let next = new Map(carriedLetters.map(letter => [letter, 0]));
  for (const question of [...puzzle.questions].reverse()) {
    next = new Map(carriedLetters.map(carried => [
      carried,
      Math.max(next.get(carried), ...roundRule(question, carried).eligible.map(entry =>
        scoreAnswer(entry.canonical).total + next.get(entry.letters.at(-1))
      )),
    ]));
  }
  return next.get(null);
}

export function rankFor(score, maximum) {
  const tier = maximum ? [85, 70, 55, 35].find(cutoff => score * 100 >= maximum * cutoff) : null;
  const names = { 85: 'Supernova', 70: 'Deep Space', 55: 'Orbit', 35: 'Liftoff' };
  return names[tier] ?? 'Grounded';
}

export function summarize(puzzle, run) {
  const score = run.rounds.reduce((sum, round) => sum + (round.points?.total ?? 0), 0);
  const maximum = puzzleMaximum(puzzle);
  return {
    score, maximum,
    percent: maximum ? Math.round(score / maximum * 100) : 0,
    rank: rankFor(score, maximum),
    correct: run.rounds.filter(round => round.canonical).length,
  };
}

export function shareText(puzzle, run, url) {
  const result = summarize(puzzle, run);
  const set = puzzle.number == null ? 'Practice' : '#' + puzzle.number;
  const rankIcon = { Grounded: '🌍', Liftoff: '🌙', Orbit: '🛰️', 'Deep Space': '🪐', Supernova: '🌌' };
  return [
    `🚀 Spaceout ${set} · ${rankIcon[result.rank]} ${result.rank}`,
    `⭐ ${result.score}/${result.maximum} · ${result.percent}%`,
    run.rounds.map(round => answerTier(round.points?.total)?.emoji ?? '🌑').join(''),
    url,
  ].join('\n');
}
