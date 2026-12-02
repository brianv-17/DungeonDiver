const eastern = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function easternDate(now = Date.now()) {
  const { year, month, day } = Object.fromEntries(eastern.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${year}-${month}-${day}`;
}

export function previousDate(date) {
  const day = new Date(date + 'T00:00:00Z');
  day.setUTCDate(day.getUTCDate() - 1);
  return day.toISOString().slice(0, 10);
}

export function dailyStreak(completions, today = easternDate()) {
  let date = Object.hasOwn(completions, today) ? today : previousDate(today);
  let streak = 0;
  while (Object.hasOwn(completions, date)) {
    streak++;
    date = previousDate(date);
  }
  return streak;
}

export function personalBest(completions) {
  return Object.values(completions).reduce((best, result) =>
    !best || result.score * best.maximum > best.score * result.maximum ? result : best, null);
}
