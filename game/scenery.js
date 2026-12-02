// Positions are measured along the same 0–100 route used by the flight readout.
const landmarks = [
  { at: 1, y: 104, size: 43, kind: 'world', name: 'Homeworld', colors: ['#37678a', '#203853', '#9cddd3'] },
  { at: 8, y: 25, size: 17, kind: 'satellite', name: 'Relay satellite' },
  { at: 18, y: 68, size: 24, kind: 'station', name: 'Orbital station' },
  { at: 25, y: 22, size: 14, kind: 'satellite', name: 'Survey satellite' },
  { at: 33, y: 63, size: 28, kind: 'moon', name: 'Cratered moon', colors: ['#a8a1c1', '#5b527d', '#e0d9eb'] },
  { at: 42, y: 24, size: 13, kind: 'moon', name: 'Ice moon', colors: ['#7aafc9', '#3d5c83', '#c1f1ee'] },
  { at: 55, y: 66, size: 15, kind: 'rock', name: 'Asteroid belt', colors: ['#a6869d', '#674b70', '#ddafad'] },
  { at: 68, y: 70, size: 29, kind: 'world', name: 'Striped gas giant', colors: ['#d38864', '#793f66', '#ffc38a'] },
  { at: 73, y: 23, size: 8, kind: 'moon', name: 'Outer moon', colors: ['#cab0ba', '#68557c', '#e7d4cd'] },
  { at: 78, y: 58, size: 26, kind: 'ringed', name: 'Ringed planet', colors: ['#a897dd', '#6c5b9d', '#e5c4e9'] },
  { at: 85, y: 22, size: 16, kind: 'comet', name: 'Long-period comet' },
  { at: 91, y: 39, size: 30, kind: 'nebula', name: 'Violet nebula', colors: ['#674286', '#452568', '#a279c1'] },
  { at: 99, y: 55, size: 27, kind: 'nebula', name: 'Nebula frontier', colors: ['#774381', '#412557', '#d37dae'] },
];

const belt = Array.from({ length: 28 }, (_, i) => ({
  at: 45 + ((i * 173) % 181) / 10,
  y: 12 + (i * 47) % 78,
  size: 2 + (i * 11) % 8,
  colors: i % 2 ? ['#bd8e9c', '#704f76', '#edbaad'] : ['#89769e', '#53466f', '#c2a8b7'],
  near: i % 4 === 0,
}));

export function landmarkAt(distance) {
  return landmarks.reduce((nearest, body) =>
    Math.abs(distance - body.at) < Math.abs(distance - nearest.at) ? body : nearest).name;
}

function disk(ctx, x, y, radius, colors, kind) {
  for (let row = -radius; row <= radius; row++) {
    const width = Math.floor(Math.sqrt(radius * radius - row * row));
    const edge = kind === 'rock' ? Math.max(0, width - Math.abs((row * 5) % 3)) : width;
    const stripe = (row + radius) % 9;
    ctx.fillStyle = row > radius * .37 || (kind === 'world' && stripe < 2) ? colors[1] : colors[0];
    ctx.fillRect(x - edge, y + row, edge * 2 + 1, 1);
    const light = Math.round(edge * (row < 0 ? .52 : .12));
    ctx.fillStyle = colors[2];
    if (light > 0) ctx.fillRect(x - edge + 1, y + row, light, 1);
  }
  if (kind === 'moon') {
    ctx.fillStyle = colors[1];
    for (const [dx, dy, size] of [[.22, -.42, .24], [-.38, .1, .22], [.42, .25, .16]]) {
      ctx.fillRect(x + Math.round(radius * dx), y + Math.round(radius * dy), Math.ceil(radius * size), Math.ceil(radius * size * .6));
    }
  }
}

function ring(ctx, x, y, radius, front) {
  for (let i = 0; i <= 92; i++) {
    const angle = (i / 92 + (front ? 0 : 1)) * Math.PI;
    const along = Math.cos(angle) * radius * 1.83;
    const height = Math.sin(angle) * radius * .31;
    const px = x + Math.round(along);
    const py = y + Math.round(height - along * .35);
    ctx.fillStyle = front ? '#edd5ff' : '#9f88be';
    ctx.fillRect(px, py, 2, 1);
    ctx.fillStyle = '#a386c6';
    ctx.fillRect(px + 3, py + 3, 2, 1);
  }
}

function spacecraft(ctx, x, y, kind, time) {
  const span = kind === 'station' ? 21 : 14;
  ctx.fillStyle = '#adb8d5';
  ctx.fillRect(x - span, y, span * 2 + 1, 2);
  ctx.fillStyle = '#274b82';
  ctx.fillRect(x - span, y - 5, span - 4, 10);
  ctx.fillRect(x + 5, y - 5, span - 4, 10);
  ctx.fillStyle = '#71b6ef';
  for (let cell = 0; cell < span - 5; cell += 4) {
    ctx.fillRect(x - span + cell, y - 4, 3, 2);
    ctx.fillRect(x - span + cell, y + 1, 3, 2);
    ctx.fillRect(x + 5 + cell, y - 4, 3, 2);
    ctx.fillRect(x + 5 + cell, y + 1, 3, 2);
  }
  ctx.fillStyle = '#ece8ed';
  ctx.fillRect(x - 4, y - 7, 9, 14);
  ctx.fillStyle = '#7c8ba9';
  ctx.fillRect(x + 2, y - 5, 3, 11);
  ctx.fillRect(x, y - 11, 2, 5);
  ctx.fillStyle = time % 1100 < 600 ? '#fbce82' : '#c2828a';
  ctx.fillRect(x, y - 12, 2, 2);
  if (kind === 'station') {
    ctx.fillStyle = '#c3aace';
    ctx.fillRect(x - 11, y + 8, 23, 3);
    ctx.fillRect(x - 1, y + 5, 3, 8);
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

export function drawScenery(ctx, distance, time, descent, foreground = false) {
  if (!foreground) {
    for (const body of landmarks) {
      const x = Math.round(113 + (body.at - distance) * 13);
      if (x < -66 || x > ctx.canvas.width + 66) continue;
      const y = body.y - Math.round(descent * .62);
      const { kind, size, colors } = body;
      if (kind === 'station' || kind === 'satellite') {
        spacecraft(ctx, x, y, kind, time);
      } else if (kind === 'comet') {
        for (let tail = 36; tail > 0; tail -= 3) {
          ctx.fillStyle = tail > 20 ? '#463e82' : '#92b8e5';
          ctx.fillRect(x - tail, y + Math.round(tail * .27), 4, Math.max(1, 5 - Math.floor(tail / 8)));
        }
        disk(ctx, x, y + 1, 4, ['#cfddfa', '#8b88bd', '#ffffff'], kind);
      } else if (kind === 'nebula') {
        cloud(ctx, x, y, size, colors);
      } else {
        if (kind === 'ringed') ring(ctx, x, y, size, false);
        disk(ctx, x, y, size, colors, kind);
        if (kind === 'ringed') ring(ctx, x, y, size, true);
      }
    }
  }
  for (const rock of belt) {
    if (rock.near !== foreground) continue;
    const x = Math.round(113 + (rock.at - distance) * (foreground ? 18 : 11));
    if (x < -12 || x > ctx.canvas.width + 12) continue;
    const y = rock.y - Math.round(descent * (foreground ? .85 : .42)) + Math.round(Math.sin(time / 460 + rock.at) * 2);
    disk(ctx, x, y, rock.size, rock.colors, 'rock');
  }
}
