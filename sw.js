// Increment the version when changing a cached file or the puzzle bank.
const prefix = 'letter-relay:' + self.registration.scope + ':';
const cacheName = prefix + '12';
const shell = [
  './', './index.html', './assets/style.css', './assets/relay.svg', './assets/spaceout-planet.png',
  './assets/silkscreen.woff', './assets/open-sans-Regular.woff', './assets/open-sans-Bold.woff', './assets/open-sans-ExtraBold.woff',
  './game/app.js', './game/flight.js', './game/scenery.js', './game/december.js', './game/dates.js', './game/puzzles.js', './game/rules.js', './game/run.js',
];
const urls = new Set(shell.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  const requests = [...urls].map(url => new Request(url, { cache: 'reload' }));
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(requests)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))
  ).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  url.search = '';
  if (request.method !== 'GET' || !urls.has(url.href)) return;
  event.respondWith(caches.open(cacheName).then(async cache =>
    await cache.match(url.href) ?? fetch(request)
  ));
});
