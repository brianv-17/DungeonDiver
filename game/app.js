import { flightPlan, mountFlight, mountRoundFlight } from './flight.js';
import { dailyPuzzles, practicePuzzle } from './puzzles.js';
import { easternDate, dailyStreak, longestStreak, personalBest, previousDate } from './dates.js';
import { answerTier, answerTiers, matchAnswer, reviewChoice, roundFlightPower, roundRule, shareText, suggestAnswer, summarize } from './rules.js';
import { beginRun, continueRun, expire, ROUND_MS, submit } from './run.js';

const screen = document.querySelector('#screen');
const info = document.querySelector('#info');
const gameUrl = new URL('./', location.href);
const storageKey = 'letter-relay:v1:' + gameUrl.pathname;
const glyphs = {
  stats: '<path d="M5 19v-5m7 5V9m7 10V4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  practice: '<path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z"/><path d="m9 12 2 2 4-4"/>',
  spark: '<path d="M12 2.5 14.4 9.6 21.5 12l-7.1 2.4-2.4 7.1-2.4-7.1L2.5 12l7.1-2.4L12 2.5Z"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  play: '<path d="m9 5 11 7-11 7V5Z" fill="currentColor" stroke="none"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  dash: '<path d="M6 12h12"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  share: '<path d="M12 15V3m-4 4 4-4 4 4M5 13v7h14v-7"/>',
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</svg>`;
const html = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });

function readStorage() {
  try { return JSON.parse(localStorage.getItem(storageKey)) ?? { runs: {}, active: null }; }
  catch { return { runs: {}, active: null }; }
}

let data = readStorage();
let active = data.active;
let displayedDate = easternDate();
let stopFlight;
const playedFlights = new WeakSet();

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(data)); }
  catch { /* Play continues for this tab when storage is unavailable. */ }
}

function puzzleFor(key) {
  return key === 'practice' ? practicePuzzle : dailyPuzzles.find(puzzle => puzzle.date === key);
}

function getToday() {
  return puzzleFor(easternDate());
}

function completed() {
  return Object.fromEntries(dailyPuzzles.flatMap(puzzle => {
    const run = data.runs[puzzle.date];
    return run?.phase === 'results' ? [[puzzle.date, summarize(puzzle, run)]] : [];
  }));
}

function setRun(run) {
  data.runs[active] = run;
  data.active = active;
  save();
}

function begin(key) {
  const puzzle = puzzleFor(key);
  if (!puzzle) return;
  active = key;
  if (!data.runs[key] || (key === 'practice' && data.runs[key].phase === 'results')) {
    setRun(beginRun(puzzle, key === 'practice' ? 'practice' : 'daily', Date.now()));
  } else {
    setRun(expire(puzzle, data.runs[key], Date.now()));
  }
  render(true);
}

function labelDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC',
  }).format(new Date(date + 'T00:00:00Z'));
}

function home() {
  displayedDate = easternDate();
  const today = getToday();
  const oldDaily = dailyPuzzles.find(({ date }) => {
    const phase = data.runs[date]?.phase;
    return phase && phase !== 'results' && date !== today?.date;
  });
  const daily = oldDaily ?? today;
  const run = daily && data.runs[daily.date];
  const dailyAction = run?.phase === 'results' ? 'View results' : run ? 'Resume daily takeoff' : 'Start daily takeoff';
  const streak = dailyStreak(completed());
  screen.innerHTML = `
    <section class="intro">
      <div class="eyebrow intro-tag">${icon('spark')} DAILY WORD CHALLENGE</div>
      <h1>Spaceout</h1>
      <p>A trivia chain where every last letter counts.</p>
    </section>
    <section class="hero" aria-labelledby="daily-title">
      <img class="planet" src="./assets/spaceout-planet.png" alt="" fetchpriority="high">
      <div class="hero-content">
        <div class="eyebrow mission">${daily ? `DAILY TAKEOFF <b></b> #${String(daily.number).padStart(3, '0')}` : 'DAILY TAKEOFF'}</div>
        <h2 id="daily-title">${oldDaily ? 'Takeoff in progress' : 'Today’s takeoff'}</h2>
        ${daily ? `<div class="mission-date">${labelDate(daily.date)} <span>·</span> Eastern Time</div>
        <div class="meta"><span>${icon('layers')} ${daily.questions.length} rounds</span><span>${icon('clock')} ${ROUND_MS / 1000}s per round</span></div>
        <button class="button primary start" id="start-daily" type="button">${icon('play')} ${dailyAction}</button>`
        : '<p class="offline-copy">There’s no daily set for this Eastern date. The practice relay is open.</p>'}
      </div>
    </section>
    <div class="tiles">
      <button type="button" class="tile" id="practice">
        <span class="tile-icon">${icon('practice')}</span>
        <span><strong>${data.runs.practice && data.runs.practice.phase !== 'results' ? 'Resume practice' : 'Practice relay'}</strong><small>Untimed · Play at your own pace</small></span>
        <span class="tile-next">${icon('chevron')}</span>
      </button>
      <button type="button" class="tile" id="flight">
        <span class="tile-icon">${icon('stats')}</span>
        <span><strong>Flight log</strong><small>${streak ? `${streak}-day streak · View your stats` : 'Streaks and personal bests'}</small></span>
        <span class="tile-next">${icon('chevron')}</span>
      </button>
    </div>`;
  screen.querySelector('#start-daily')?.addEventListener('click', () => begin(daily.date));
  screen.querySelector('#practice').addEventListener('click', () => begin('practice'));
  screen.querySelector('#flight').addEventListener('click', showStats);
}

function progress(puzzle, run) {
  return `<ol class="progress" aria-label="Round progress">${puzzle.questions.map((_, i) => {
    const round = run.rounds[i];
    const state = round ? (round.canonical ? 'correct' : 'missed') : i === run.rounds.length ? 'current' : 'upcoming';
    return `<li class="${state}"><span class="sr-only">Round ${i + 1}: ${state === 'missed' ? 'fizzled out' : state}</span>${round ? icon(round.canonical ? 'check' : 'dash') : ''}</li>`;
  }).join('')}</ol>`;
}

function setLabel(puzzle) {
  return puzzle.number ? `DAILY TAKEOFF #${String(puzzle.number).padStart(3, '0')}` : 'PRACTICE RELAY';
}

function letterPanel(carried, rule) {
  if (rule.golden) return `
    <div class="letter-panel gold">
      <div class="letter-badge">${icon('spark')}</div>
      <div><strong>Golden Letter</strong><span>Any starting letter qualifies.</span></div>
    </div>`;
  return `<div class="letter-panel">
    <div class="letter-badge">${carried ?? 'A–Z'}</div>
    <div><strong>${carried ? `Starts with ${carried}` : 'Any starting letter'}</strong>
    <span>${carried ? 'Carry the last letter forward.' : 'Your answer starts the chain.'}</span></div>
  </div>`;
}

function frame(puzzle, run, contents) {
  return `<section class="play-wrap">
    <div class="round-heading">
      <span class="eyebrow">${setLabel(puzzle)}</span>
      <span class="round-count">Round ${Math.min(run.rounds.length + 1, puzzle.questions.length)} of ${puzzle.questions.length}</span>
    </div>
    ${progress(puzzle, run)}
    <div class="panel game-panel">${contents}</div>
  </section>`;
}

function play(puzzle, run) {
  const question = puzzle.questions[run.rounds.length];
  const rule = roundRule(question, run.carried);
  screen.innerHTML = frame(puzzle, run, `
    <div class="prompt-top">
      <span class="eyebrow category">${html(question.category)}</span>
      ${run.deadline === null
        ? `<span class="timer">${icon('clock')} Untimed</span>`
        : `<div class="timer" role="timer" aria-live="off">${icon('clock')} <span id="time-left"></span></div>`}
    </div>
    ${run.deadline === null ? '' : '<div class="fuel-tank" aria-hidden="true"><div id="time-fill" class="fuel-fill"></div></div>'}
    <h1 class="prompt" id="question">${html(question.prompt)}</h1>
    ${letterPanel(run.carried, rule)}
    <form id="answer-form">
      <label for="answer">Your answer</label>
      <div class="feedback" id="feedback" role="status"></div>
      <div class="answer-row">
        <input id="answer" type="text" required autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="160" placeholder="${rule.golden ? 'Any starting letter…' : run.carried ? `Starts with ${run.carried}…` : 'Type an answer…'}" ${rule.golden ? 'class="gold-input"' : ''} aria-describedby="feedback">
        <button class="button primary" type="submit">Submit</button>
      </div>
      <button class="answer-suggestion" type="button" hidden></button>
    </form>`);
  paintClock(run, Date.now());
  const form = screen.querySelector('#answer-form');
  const input = form.querySelector('#answer');
  const feedback = form.querySelector('#feedback');
  const suggestionButton = form.querySelector('.answer-suggestion');
  let suggestion;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const { run: updated, outcome } = submit(puzzle, data.runs[active], input.value, Date.now());
    if (outcome === 'wrong') {
      const wrongLetter = run.carried && !rule.golden && matchAnswer(question, null, input.value);
      suggestion = wrongLetter ? null : suggestAnswer(question, run.carried, input.value);
      feedback.innerHTML = wrongLetter ? `<span>STARTS WITH ${run.carried} · TRY AGAIN</span>`
        : suggestion ? '<span>DID YOU MEAN?</span>' : '<span>NO MATCH · TRY AGAIN</span>';
      suggestionButton.hidden = !suggestion;
      suggestionButton.textContent = suggestion ? `Use ${suggestion}` : '';
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      input.select();
    } else if (updated !== data.runs[active]) {
      setRun(updated);
      render(true);
    }
  });
  suggestionButton.addEventListener('click', () => {
    if (!suggestion) return;
    input.value = suggestion;
    form.requestSubmit();
  });
  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    feedback.textContent = '';
    suggestionButton.hidden = true;
    suggestion = null;
  });
}

function tierBadge(points) {
  const tier = answerTier(points);
  return tier ? `<span class="answer-tier ${tier.style}"><span aria-hidden="true">${tier.emoji}</span> <span class="tier-name">${tier.name}</span></span>` : '';
}

function intermission(puzzle, run) {
  const next = puzzle.questions[run.rounds.length];
  const prior = run.rounds.at(-1);
  const power = roundFlightPower(puzzle.questions[run.rounds.length - 1], prior);
  const rule = roundRule(next, run.carried);
  screen.innerHTML = frame(puzzle, run, `
    <div class="standby"><span class="eyebrow">BETWEEN ROUNDS</span></div>
    <dialog id="handoff" class="${rule.golden ? 'gold-dialog' : ''}" aria-labelledby="handoff-title">
      <div class="dialog-body">
        <div class="round-receipt">
          <div class="receipt ${prior.canonical ? 'success' : 'timeout'}">${icon(prior.canonical ? 'check' : 'clock')}
            ${prior.canonical ? `${html(prior.canonical)} · +${prior.points.total} points` : '🌑 Fizzled out · 0 points'}
          </div>
          ${tierBadge(prior.points?.total)}
        </div>
        <figure class="round-transit" aria-hidden="true">
          <canvas class="round-flight" width="256" height="94"></canvas>
          <figcaption></figcaption>
        </figure>
        <div class="eyebrow modal-kicker">NEXT CATEGORY</div>
        <h2 id="handoff-title">${html(next.category)}</h2>
        ${letterPanel(run.carried, rule)}
        ${rule.golden ? `<p class="modal-note">No answer in this bank starts with ${run.carried}.</p>` :
          !prior.canonical ? '<p class="modal-note">The starting letter stays the same after a timeout.</p>' : ''}
        <button class="button primary full" id="continue" type="button" autofocus>Continue</button>
      </div>
    </dialog>`);
  const dialog = screen.querySelector('#handoff');
  dialog.addEventListener('cancel', event => event.preventDefault());
  dialog.showModal();
  stopFlight = mountRoundFlight(dialog.querySelector('.round-transit'), run.rounds.length, puzzle.questions.length, power);
  dialog.querySelector('#continue').addEventListener('click', () => {
    setRun(continueRun(data.runs[active], Date.now()));
    render(true);
  });
}

function roundDetails(puzzle, run, choices) {
  return run.rounds.map((round, i) => {
    const question = puzzle.questions[i];
    const rule = roundRule(question, round.carried);
    const alternative = choices[i];
    const points = round.points ?? { base: 0, length: 0, rarity: 0, rareLetters: [], total: 0 };
    const ruleText = rule.golden ? 'Golden Letter · Any starting letter' : round.carried ? `Starts with ${round.carried}` : 'Any starting letter';
    const letters = points.rareLetters.map(entry => `${entry.letter} +${entry.points}`).join(' · ');
    return `<details class="round-detail">
      <summary>
        <span class="result-icon ${round.canonical ? 'success' : 'timeout'}">${icon(round.canonical ? 'check' : 'dash')}</span>
        <span class="detail-category"><small>Round ${i + 1}</small><strong>${html(question.category)}</strong></span>
        <span class="round-rating">
          <span class="round-total${round.canonical ? '' : ' fizzled'}">${round.canonical ? `${points.total} pts` : 'Fizzled out'}</span>
          ${tierBadge(points.total)}
        </span>${icon('chevron')}
      </summary>
      <div class="detail-body">
        <p class="detail-prompt">${html(question.prompt)}</p>
        <span class="eyebrow ${rule.golden ? 'gold-text' : ''}">${ruleText}</span>
        <dl>
          <div><dt>Accepted answer</dt><dd>${round.canonical ? html(round.canonical) : 'Fizzled out'}</dd></div>
          ${alternative ? `<div><dt>${alternative.gain > 0 && round.canonical ? 'Higher-scoring option' : 'Another qualifying answer'}</dt><dd>${html(alternative.entry.canonical)} · ${alternative.points} pts</dd></div>` : ''}
          <div><dt>Rare letters</dt><dd>${letters || 'None'}${points.rarity === 32 ? ' (32-point cap)' : ''}</dd></div>
        </dl>
        ${alternative?.next ? `<p class="chain-note">${chainNote(alternative)}</p>` : ''}
        <div class="breakdown"><span>Base <b>${points.base}</b></span><span>Length <b>${points.length}</b></span><span>Rarity <b>${points.rarity}</b></span></div>
        ${question.fact ? `<p class="fact">${icon('spark')} <span>${html(question.fact)}</span></p>` : ''}
      </div>
    </details>`;
  }).join('');
}

function chainNote(choice) {
  const { next, carried } = choice;
  return next.golden
    ? `${carried} would trigger a Golden Letter in ${html(next.category)}.`
    : `Your next answer in ${html(next.category)} would start with ${carried}.`;
}

function reviewHighlights(puzzle, run, choices) {
  const best = run.rounds.reduce((top, round) =>
    round.points && (!top || round.points.total > top.points.total) ? round : top, null);
  const fact = puzzle.questions.find(question => question.fact)?.fact;
  const other = choices.reduce((top, choice, index) =>
    choice?.gain > (top?.choice.gain ?? 0) ? { choice, index } : top, null);
  if (!best && !fact && !other) return '';
  return `<section class="panel highlights" aria-labelledby="highlights-title">
    <h2 id="highlights-title">Mission highlights</h2>
    ${best ? `<p><strong>Best answer</strong> ${html(best.canonical)} · ${best.points.total} pts ${tierBadge(best.points.total)}</p>` : ''}
    ${fact ? `<p class="fact">${icon('spark')} <span>${html(fact)}</span></p>` : ''}
    ${other ? `<p><strong>Round ${other.index + 1} alternative</strong> ${html(other.choice.entry.canonical)} · +${other.choice.gain} pts that round.
      ${other.choice.next ? chainNote(other.choice) : ''}</p>` : ''}
  </section>`;
}

function results(puzzle, run) {
  const { score, maximum, percent, rank, correct } = summarize(puzzle, run);
  const completions = completed();
  const streakDate = run.date && run.date < easternDate() ? run.date : easternDate();
  const streak = dailyStreak(completions, streakDate);
  const best = personalBest(completions);
  const text = shareText(puzzle, run, gameUrl.href);
  const plan = flightPlan(score, maximum);
  const choices = run.rounds.map((round, index) =>
    reviewChoice(puzzle.questions[index], round, puzzle.questions[index + 1])
  );
  screen.innerHTML = `
    <section class="play-wrap results-wrap">
      <div class="panel result-hero">
        <div class="eyebrow">${setLabel(puzzle)} · COMPLETE</div>
        <h1>${rank}<span class="period">.</span></h1>
        <p class="score"><strong>${score}</strong> / ${maximum} pts</p>
        <p class="result-meta">${percent}% of maximum <span>·</span> ${correct}/${puzzle.questions.length} correct</p>
        ${progress(puzzle, run)}
        <figure class="flight" aria-label="Flight path">
          <canvas width="256" height="100" aria-hidden="true"></canvas>
          <div class="flight-track" aria-hidden="true">
            <div class="flight-fill"></div>
            <i style="left:35%"></i><i style="left:55%"></i><i style="left:70%"></i><i style="left:85%"></i>
          </div>
          <figcaption class="flight-caption">
            <span class="sr-only">Final destination: ${plan.destination}, ${Math.round(plan.distance)} light-years.</span>
            <span><span class="flight-readout" id="flight-readout" aria-hidden="true"></span><small class="flight-landmark" aria-hidden="true"></small></span>
            <button type="button" class="flight-control" id="flight-control" hidden>Replay flight</button>
          </figcaption>
        </figure>
        <div class="result-actions">
          <button class="button primary" id="share" type="button">${icon('share')} Share emoji result</button>
          <button class="button secondary" id="return" type="button">Back to control</button>
        </div>
        <p id="share-status" role="status"></p>
      </div>
      <div class="record"><span>${icon('stats')} Daily best <b>${best ? best.percent + '%' : '–'}</b></span><span>${icon('spark')} Daily streak <b>${streak} ${streak === 1 ? 'day' : 'days'}</b></span></div>
      ${reviewHighlights(puzzle, run, choices)}
      <h2 class="review-title">Round review</h2>
      ${roundDetails(puzzle, run, choices)}
    </section>`;
  stopFlight = mountFlight(screen.querySelector('.flight'), plan, !playedFlights.has(run));
  playedFlights.add(run);
  screen.querySelector('#return').addEventListener('click', returnHome);
  screen.querySelector('#share').addEventListener('click', () => share(text));
}

async function share(text) {
  if (navigator.share) {
    try {
      await navigator.share({ text });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    const status = screen.querySelector('#share-status');
    if (status) status.textContent = 'Emoji result copied.';
  } catch {
    openInfo('Share emoji result', '<p>Select and copy your flight report.</p><label class="sr-only" for="share-text">Result text</label><textarea id="share-text" rows="6" readonly></textarea>');
    const box = info.querySelector('textarea');
    box.value = text;
    box.focus();
    box.select();
  }
}

function openInfo(title, body) {
  info.innerHTML = `<div class="dialog-body info-body">
    <div class="info-heading"><h2 id="info-title">${title}</h2>
    <form method="dialog"><button class="close" value="close" aria-label="Close">${icon('close')}</button></form></div>
    ${body}</div>`;
  if (!info.open) info.showModal();
}

function showHelp() {
  openInfo('How to play', `
    <ol class="instructions">
      <li><strong>Start anywhere.</strong> Give a trivia answer from the curated bank. Your first answer can start with any letter.</li>
      <li><strong>Carry the last letter.</strong> The final letter of the accepted answer starts the next round. A timeout keeps the same letter.</li>
      <li><strong>Watch for gold.</strong> When the carried letter has zero matches, a Golden Letter lets you answer with any starting letter.</li>
      <li><strong>Beat the clock.</strong> You get ${ROUND_MS / 1000} seconds per daily prompt and can try again after a wrong answer. If you see a spelling suggestion, choose it to submit it. The next clock starts when you select Continue.</li>
    </ol>
    <p class="instruction-note">Each answer earns base, length and rare-letter points. The total determines its answer tier. Practice follows the same chain rules at your own pace.</p>`);
}

function showStats() {
  const completions = completed();
  const best = personalBest(completions);
  const today = easternDate();
  const counts = new Map();
  for (const date of Object.keys(completions)) {
    for (const round of data.runs[date].rounds) {
      const tier = answerTier(round.points?.total);
      if (tier) counts.set(tier, (counts.get(tier) ?? 0) + 1);
    }
  }
  let date = today;
  const days = Array.from({ length: 14 }, () => {
    const day = date;
    date = previousDate(day);
    return day;
  }).reverse();
  openInfo('Flight log', `
    <div class="stats-grid">
      <div><strong>${Object.keys(completions).length}</strong><span>Daily takeoffs</span></div>
      <div><strong>${dailyStreak(completions, today)}</strong><span>Day streak</span></div>
      <div><strong>${longestStreak(completions)}</strong><span>Longest streak</span></div>
      <div><strong>${best ? best.percent + '%' : '–'}</strong><span>Personal best</span></div>
    </div>
    <h3 class="log-title">Last 14 days</h3>
    <ol class="log-calendar">
      ${days.map(day => {
        const played = Object.hasOwn(completions, day);
        const scheduled = Boolean(puzzleFor(day));
        const label = played ? `Completed, ${completions[day].percent}%` :
          scheduled ? (day === today ? 'Available' : 'Missed') : 'No scheduled mission';
        return `<li class="${played ? 'played' : ''}" title="${labelDate(day)} · ${label}"><time datetime="${day}" ${day === today ? 'aria-current="date"' : ''}><span aria-hidden="true">${played ? '✓' : scheduled ? (day === today ? '○' : '×') : '–'} ${Number(day.slice(-2))}</span><span class="sr-only">${labelDate(day)}, ${label}</span></time></li>`;
      }).join('')}
    </ol>
    <h3 class="log-title">Answer tiers earned</h3>
    <ul class="tier-tally">${[...answerTiers].reverse().map(tier =>
      `<li><span aria-hidden="true">${tier.emoji}</span> ${tier.name}<b>${counts.get(tier) ?? 0}</b></li>`
    ).join('')}</ul>`);
}

function returnHome() {
  active = null;
  data.active = null;
  save();
  render(true);
}

function render(focus = false) {
  stopFlight?.();
  stopFlight = undefined;
  if (info.open) info.close();
  const puzzle = puzzleFor(active);
  const run = puzzle && data.runs[active];
  if (!run) home();
  else if (run.phase === 'results') results(puzzle, run);
  else if (run.phase === 'intermission') intermission(puzzle, run);
  else play(puzzle, run);
  if (focus) {
    window.scrollTo(0, 0);
    if (run?.phase === 'play' && matchMedia('(pointer: fine)').matches) {
      screen.querySelector('#answer').focus();
    } else if (run?.phase !== 'intermission') screen.focus({ preventScroll: true });
  }
}

function paintClock(run, now) {
  const clock = screen.querySelector('#time-left');
  if (!clock) return;
  const left = Math.max(0, run.deadline - now);
  const content = Math.ceil(left / 1000) + 's';
  if (clock.textContent !== content) clock.textContent = content;
  clock.parentElement.classList.toggle('urgent', left <= 5000);
  const fuel = screen.querySelector('#time-fill');
  fuel.style.width = `${left / ROUND_MS * 100}%`;
  fuel.parentElement.classList.toggle('urgent', left <= 5000);
}

function tick() {
  const puzzle = puzzleFor(active);
  const run = puzzle && data.runs[active];
  const now = Date.now();
  if (run?.phase === 'play' && run.deadline !== null) {
    const next = expire(puzzle, run, now);
    if (next !== run) {
      setRun(next);
      render(true);
    } else paintClock(run, now);
  } else if (!run && displayedDate !== easternDate(now)) {
    home();
  }
}

document.querySelector('#home').addEventListener('click', returnHome);
document.querySelector('#help').addEventListener('click', showHelp);
document.querySelector('#stats').addEventListener('click', showStats);
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  const before = JSON.stringify(data.runs[active]);
  data = readStorage();
  if (active && JSON.stringify(data.runs[active]) !== before) render();
  else if (!active) home();
});
document.addEventListener('visibilitychange', tick);

if (puzzleFor(active) && data.runs[active]) {
  const run = data.runs[active];
  if (active !== 'practice' && run.phase === 'results' && run.date !== easternDate()) active = null;
  else setRun(expire(puzzleFor(active), run, Date.now()));
}
render();
setInterval(tick, 100);

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
