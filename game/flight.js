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

const landmarks = [
  { at: 0, y: 110, size: 42, colors: ['#374b5c', '#213747', '#698782'], rings: false },
  { at: 32, y: 48, size: 23, colors: ['#a8a1c1', '#5b527d', '#e0d9eb'], rings: false },
  { at: 48, y: 17, size: 6, colors: ['#a8839e', '#684e73', '#cba6ac'], rock: true },
  { at: 52, y: 61, size: 10, colors: ['#aa8299', '#715274', '#e3aeae'], rock: true },
  { at: 56, y: 30, size: 9, colors: ['#a481a8', '#72527a', '#dbacc5'], rock: true },
  { at: 59, y: 73, size: 5, colors: ['#9e7b9c', '#674f72', '#ce9aab'], rock: true },
  { at: 70, y: 43, size: 26, colors: ['#a897dd', '#6c5b9d', '#e5c4e9'], rings: true },
  { at: 86, y: 38, size: 26, colors: ['#4a326e', '#432b60', '#784b8d'], nebula: true },
  { at: 98, y: 45, size: 19, colors: ['#68428e', '#312047', '#a56ed1'], nebula: true },
];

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

function disk(ctx, x, y, radius, colors, rock) {
  for (let row = -radius; row <= radius; row++) {
    const width = Math.floor(Math.sqrt(radius * radius - row * row));
    const edge = rock ? Math.max(0, width - Math.abs((row * 5) % 3)) : width;
    ctx.fillStyle = row > radius * .34 ? colors[1] : colors[0];
    ctx.fillRect(x - edge, y + row, edge * 2 + 1, 1);
    const glow = Math.round(edge * (row < 0 ? .55 : .18));
    ctx.fillStyle = colors[2];
    if (row < radius * .3 && glow) ctx.fillRect(x - edge + 1, y + row, glow, 1);
  }
  ctx.fillStyle = colors[1];
  ctx.fillRect(x + Math.round(radius * .2), y - Math.round(radius * .35), Math.max(2, radius >> 2), 2);
  ctx.fillRect(x - Math.round(radius * .45), y + 1, Math.max(2, radius >> 2), 2);
}

function ring(ctx, x, y, radius, color, front) {
  ctx.fillStyle = color;
  for (let i = 0; i <= 60; i++) {
    const angle = (i / 60 + (front ? 0 : 1)) * Math.PI;
    const along = Math.cos(angle) * radius * 1.7;
    const height = Math.sin(angle) * radius * .34;
    ctx.fillRect(x + Math.round(along), y + Math.round(height - along * .32), 2, 1);
  }
}

function cloud(ctx, x, y, radius, colors) {
  for (let row = -radius; row < radius; row += 2) {
    const width = Math.round(2 * Math.sqrt(radius * radius - row * row));
    for (let col = -width; col <= width; col += 2) {
      const density = Math.abs(Math.sin(col * 1.1 + row * .62) * Math.cos(row * 1.7 - col * .23));
      if (density < .33) continue;
      ctx.fillStyle = colors[density > .82 ? 2 : density > .55 ? 0 : 1];
      ctx.fillRect(x + col, y + row - Math.round(col * .22), 2, 2);
    }
  }
}

function frame(ctx, distance, moving, time, shipX = 41, power = 1) {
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
    ctx.fillRect(x, star.y, moving && star.near ? 4 : 1, star.near ? 2 : 1);
  }
  for (const body of landmarks) {
    const x = Math.round((body.at - distance) * 13 + (body.at === 0 ? 39 : 151));
    const { y, size, colors } = body;
    if (x < -65 || x > width + 65) continue;
    if (body.nebula) {
      cloud(ctx, x, y, size, colors);
      continue;
    }
    if (body.rings) ring(ctx, x, y, size, colors[2], false);
    disk(ctx, x, y, size, colors, body.rock);
    if (body.rings) ring(ctx, x, y, size, colors[2], true);
  }

  const x = shipX;
  const y = Math.floor(height / 2) - 2 + (moving ? Math.round(Math.sin(time / 240) * 2) : 0);
  if (moving && power > 0) {
    const tail = Math.round(3 + power * (10 + Math.sin(time / 55) * 3));
    ctx.fillStyle = '#a766bf';
    ctx.fillRect(x - tail, y + 4, tail + 1, 1);
    ctx.fillStyle = '#ffd893';
    ctx.fillRect(x - Math.ceil(tail / 2), y + 3, Math.ceil(tail / 2) + 1, 2);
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
}

export function mountRoundFlight(canvas, completed, total, power) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const start = (completed - 1) * 100 / total;
  const end = start + power * 100 / total;
  const travel = power ? (canvas.width - 60) * power : 12;
  const duration = power ? 650 + 600 * power : 850;
  let pending;

  function draw(progress, elapsed) {
    const eased = progress * progress * (3 - 2 * progress);
    frame(context, start + (end - start) * eased, progress < 1, elapsed,
      Math.round(20 + travel * eased), power);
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
  const control = panel.querySelector('#flight-control');
  let pending = null;

  function show(distance, moving = false, time = 0) {
    if (context) frame(context, distance, moving, time);
    readout.textContent = `${zones[zoneAt(distance)].title} · ${Math.round(distance)} LY`;
    track.style.width = `${distance}%`;
  }

  function stop() {
    if (pending !== null) cancelAnimationFrame(pending);
    pending = null;
    control.textContent = 'Replay flight';
    show(plan.distance);
  }

  function launch() {
    const started = performance.now();
    const duration = 900 + plan.distance * 38;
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
