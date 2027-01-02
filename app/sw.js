'use strict';

/*
 * The service worker is what makes this an installed app rather than a tab: the
 * shell is cached so the window opens offline, and it keeps opening.
 *
 * Two rules it must not break:
 *   - the sheet is never cached. Those numbers are only worth showing fresh, and
 *     caching them would leave old figures on a screen with no way to tell.
 *   - a new build is picked up on the next open, not in the middle of a shift.
 */

const CACHE = "task-support-shell-myegeasa";

// Everything the app needs to draw a window with no network. Built by
// scripts/build-web.js, which writes this list into the file.
const SHELL = ["./assets/README.md","./assets/app-icon.ico","./assets/app-icon.png","./assets/fonts/anton.woff2","./assets/fonts/baloo2.woff2","./assets/fonts/inter-latin-400-normal.woff2","./assets/fonts/inter-latin-500-normal.woff2","./assets/fonts/inter-latin-600-normal.woff2","./assets/fonts/inter-latin-700-normal.woff2","./assets/fonts/licenses/anton-OFL.txt","./assets/fonts/licenses/baloo2-OFL.txt","./assets/fonts/licenses/nunito-OFL.txt","./assets/fonts/licenses/poppins-OFL.txt","./assets/fonts/licenses/sora-OFL.txt","./assets/fonts/noto-sans-arabic.woff2","./assets/fonts/nunito.woff2","./assets/fonts/poppins-500.woff2","./assets/fonts/poppins-600.woff2","./assets/fonts/poppins-700.woff2","./assets/fonts/poppins-800.woff2","./assets/fonts/poppins.woff2","./assets/fonts/sora-600.woff2","./assets/fonts/sora-800.woff2","./assets/fonts/sora.woff2","./assets/logo-light.png","./assets/logo-report.png","./assets/logo.png","./assets/sounds/bell.wav","./assets/sounds/break-soon.wav","./assets/sounds/error.wav","./assets/sounds/rank-down.wav","./assets/sounds/rank-enter.wav","./assets/sounds/rank-up-1.wav","./assets/sounds/rank-up-2.wav","./assets/sounds/rank-up-3.wav","./assets/sounds/rank-up-4.wav","./assets/sounds/rank_down.wav","./assets/sounds/rank_enter.wav","./assets/sounds/rank_up_1.wav","./assets/sounds/rank_up_2.wav","./assets/sounds/rank_up_3.wav","./assets/sounds/rank_up_4.wav","./assets/sounds/rescue.wav","./assets/sounds/target.wav","./assets/sounds/unlock.wav","./craft.css","./direction8.css","./glass.css","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./","./js/assets-inline.js","./js/engine.js","./js/local-config.js","./js/platform.js","./js/web.js","./js/xlsx.full.min.js","./linear.css","./manifest.webmanifest","./motion.js","./overlay-web.js","./overlay.html","./overlay.js","./polish.js","./renderer.js","./styles.css","./theme-motion.css"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // The sheet, and anything else off this origin, goes to the network only.
  // Caching those numbers would leave old figures on a screen with no way to
  // tell they are old.
  if (url.origin !== self.location.origin) return;

  // A page open: take the newest build when there is a network, fall back to the
  // cached one when there is not. Without this a new release would never arrive,
  // because a cache-first worker keeps serving the build it first saw.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || caches.match('./')))
    );
    return;
  }

  // Assets: answer from the cache straight away, then refresh it in the
  // background so the next open has the current file.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
