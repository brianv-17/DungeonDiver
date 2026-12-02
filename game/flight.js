import { drawScenery, landmarkAt } from './scenery.js';

const zones = [
  { at: 0, title: 'Launchpad', sky: [17, 17, 37] },
  { at: 35, title: 'Lunar orbit', sky: [24, 20, 53] },
  { at: 55, title: 'Asteroid belt', sky: [32, 22, 52] },
  { at: 70, title: 'Outer planets', sky: [29, 19, 61] },
  { at: 85, title: 'Nebula frontier', sky: [32, 19, 68] },
];

function zoneAt(distance) {
  return zones.findLastIndex(zone => distance >= zone.at);
}

export function flightPlan(score, maximum) {
  const distance = maximum > 0 ? Math.min(100, Math.max(0, score * 100 / maximum)) : 0;
  return { distance, destination: zones[zoneAt(distance)].title };
}

const stars = Array.from({ length: 110 }, (_, i) => ({
  x: (i * 127 + i * i * 37) % 256,
  y: (i * 67 + i * i * 13) % 86,
  light: ['#433866', '#635887', '#9786b9', '#d0c4e4'][i % 4],
  near: i % 4 === 0,
}));

const ship = [
  '       b      ',
  '      bb      ',
  '   wwwwwww    ',
  ' bbwwppwwwww  ',
  'bbwwwwwwwwwwww',
  ' bbwwwwwwbbb  ',
  '   bbbbb      ',
];
const hull = { w: '#f5f5ff', b: '#a29ec9', p: '#5750a6' };

const exhaustStages = [
  { outer: '#cf623c', middle: '#ffae52', core: '#fff2b2' },
  { outer: '#3069a9', middle: '#53d9e7', core: '#e1fffe' },
  { outer: '#7634b9', middle: '#dc66ff', core: '#fbe1ff' },
  { outer: '#e36291', middle: '#ffc45f', core: '#fff5d2' },
];

function drawExhaust(ctx, x, y, time, intensity) {
  const stage = Math.min(3, Math.floor(intensity * 4));
  const { outer, middle, core } = exhaustStages[stage];
  const beat = Math.floor(time / 42);
  const length = Math.round(9 + 62 * intensity + (beat % 3) * (2 + 4 * intensity));
  const spread = 2 + Math.floor(8 * intensity);
  for (let step = 0; step < length; step += 2) {
    const fraction = step / length;
    const width = Math.max(1, Math.round(spread * Math.sin((1 - fraction) * 2.4)));
    const wave = Math.round(Math.sin(step * .26 - beat * .75) * fraction * stage);
    ctx.fillStyle = outer;
    ctx.fillRect(x - step - 2, y + wave - width, 2, width * 2 + 1);
    if (fraction < .8) {
      ctx.fillStyle = middle;
      ctx.fillRect(x - step - 2, y + wave - (width >> 1), 2, width + 1);
    }
    if (fraction < .48) {
      ctx.fillStyle = core;
      ctx.fillRect(x - step - 2, y + wave, 2, stage > 1 ? 2 : 1);
    }
  }

  for (let i = 0; i < 3 + stage * 3; i++) {
    const age = (beat * (2 + stage) + i * 17) % 38;
    const sparkX = x - Math.floor(length * .58) - age;
    const spreadY = Math.floor(age * (.17 + stage * .16));
    const sparkY = y + (i % 2 ? -1 : 1) * (spreadY + i % 3);
    ctx.fillStyle = age < 14 ? middle : outer;
    ctx.fillRect(sparkX, sparkY, stage > 0 && age < 21 ? 3 : 1, 1);
  }

  if (stage >= 2) {
    // Twin trails coil behind the drive once the ship reaches the outer sectors.
    for (let offset = 8; offset < length; offset += 3) {
      const wave = Math.round(Math.sin(offset * .19 - beat * .48) * (spread + offset * .13));
      ctx.fillStyle = middle;
      ctx.fillRect(x - offset, y + wave, 2, 1);
      ctx.fillStyle = stage === 3 ? '#71e6ec' : outer;
      ctx.fillRect(x - offset, y - wave, 2, 1);
    }
  }

  if (stage === 3) {
    // Small shock rings peel off the engine as the longest flights reach the frontier.
    for (let i = 0; i < 3; i++) {
      const age = (beat * 3 + i * 17) % 51;
      const radius = Math.floor(3 + age * .28);
      ctx.fillStyle = age < 28 ? middle : outer;
      for (let row = -radius; row <= radius; row += 2) {
        const edge = Math.round(4 * Math.sqrt(1 - (row / radius) ** 2));
        ctx.fillRect(x - 6 - age - edge, y + row, 1, 1);
        ctx.fillRect(x - 6 - age + edge, y + row, 1, 1);
      }
    }
  }
}

function frame(ctx, distance, moving, time, shipX, power, intensity, descent = 0) {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;
  const index = zoneAt(distance);
  const current = zones[index];
  const next = zones[index + 1] ?? current;
  const blend = next === current ? 0 : (distance - current.at) / (next.at - current.at);
  const sky = current.sky.map((value, i) => Math.round(value + (next.sky[i] - value) * blend));
  ctx.fillStyle = `rgb(${sky.join(',')})`;
  ctx.fillRect(0, 0, width, height);

  const camera = distance * 13;
  for (const star of stars) {
    const shift = Math.round(camera * (star.near ? .31 : .10));
    const x = ((star.x - shift) % width + width) % width;
    ctx.fillStyle = star.light;
    const y = (star.y + height - Math.round(descent * (star.near ? .8 : .33))) % height;
    ctx.fillRect(x, y, moving && star.near ? 2 + Math.floor(intensity * 9) : 1, star.near ? 2 : 1);
  }
  drawScenery(ctx, distance, moving ? time : 0, descent);

  const x = shipX;
  const y = Math.floor(height / 2) - 2 + descent + (moving ? Math.round(Math.sin(time / 240) * 2) : 0);
  if (moving && power > 0) {
    drawExhaust(ctx, x, y + 4, time, intensity);
  } else if (moving && time < 475) {
    const spark = Math.floor(time / 90);
    ctx.fillStyle = spark < 2 ? '#ffa866' : '#776787';
    ctx.fillRect(x - spark * 2 - 2, y + 4 - spark % 2, 2, 1);
  }
  for (const [row, pixels] of ship.entries()) {
    for (const [col, pixel] of [...pixels].entries()) {
      if (pixel === ' ') continue;
      ctx.fillStyle = hull[pixel];
      ctx.fillRect(x + col, y + row, 1, 1);
    }
  }
  drawScenery(ctx, distance, moving ? time : 0, descent, true);
}

export function mountRoundFlight(panel, completed, total, power) {
  const canvas = panel.querySelector('canvas');
  const caption = panel.querySelector('figcaption');
  const context = canvas.getContext('2d');
  if (!context) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const start = (completed - 1) * 100 / total;
  const end = start + power * 100 / total;
  const travel = power ? (canvas.width - 115) * power : 12;
  const duration = power ? 1100 + 740 * power : 980;
  let pending;

  function draw(progress, elapsed) {
    const eased = progress * progress * (3 - 2 * progress);
    const distance = start + (end - start) * eased;
    const sight = landmarkAt(distance);
    if (caption.textContent !== sight) caption.textContent = sight;
    const intensity = power * (.38 + .40 * distance / 100 + .22 * eased);
    const descent = Math.round(18 * power * eased);
    frame(context, distance, progress < 1, elapsed, Math.round(30 + travel * eased), power, intensity, descent);
  }

  if (motion.matches) {
    draw(1, 0);
    return;
  }

  const started = performance.now();
  draw(0, 0);
  function advance(now) {
    const elapsed = now - started;
    const progress = motion.matches ? 1 : Math.min(1, elapsed / duration);
    draw(progress, elapsed);
    if (progress < 1) pending = requestAnimationFrame(advance);
  }
  pending = requestAnimationFrame(advance);
  return () => cancelAnimationFrame(pending);
}

export function mountFlight(panel, plan, autoplay) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const context = panel.querySelector('canvas').getContext('2d');
  const readout = panel.querySelector('#flight-readout');
  const track = panel.querySelector('.flight-fill');
  const sight = panel.querySelector('.flight-landmark');
  const control = panel.querySelector('#flight-control');
  let pending = null;

  function show(distance, moving = false, time = 0) {
    if (context) frame(context, distance, moving, time, Math.round(30 + distance * .95), 1, distance / 100);
    readout.textContent = `${zones[zoneAt(distance)].title} · ${Math.round(distance)} LY`;
    track.style.width = `${distance}%`;
    const name = landmarkAt(distance);
    if (sight.textContent !== name) sight.textContent = name;
  }

  function stop() {
    if (pending !== null) cancelAnimationFrame(pending);
    pending = null;
    control.textContent = 'Replay flight';
    show(plan.distance);
  }

  function launch() {
    const started = performance.now();
    const duration = 1200 + plan.distance * 50;
    control.textContent = 'Skip flight';
    show(0, true);
    function advance(now) {
      if (motion.matches) return stop();
      const time = now - started;
      const fraction = Math.min(1, time / duration);
      if (fraction === 1) return stop();
      const ease = fraction * fraction * (3 - 2 * fraction);
      show(plan.distance * ease, true, time);
      pending = requestAnimationFrame(advance);
    }
    pending = requestAnimationFrame(advance);
  }

  function updateMotion() {
    control.hidden = motion.matches || !context || plan.distance === 0;
    if (control.hidden) stop();
  }
  control.addEventListener('click', () => pending === null ? launch() : stop());
  motion.addEventListener('change', updateMotion);
  updateMotion();
  if (autoplay && !control.hidden) launch();
  else stop();

  return () => {
    if (pending !== null) cancelAnimationFrame(pending);
    motion.removeEventListener('change', updateMotion);
  };
}
