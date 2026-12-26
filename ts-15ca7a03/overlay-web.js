'use strict';

/*
 * The floating top-four window, in a browser.
 *
 * A page cannot own an always-on-top window, so this is the browser's own
 * answer: a small popup window opened by the app, which stays open beside the
 * work and redraws whenever the numbers change. It talks to the app over a
 * BroadcastChannel, so it is the same overlay markup and the same overlay.js the
 * desktop build ships, fed the same payload the desktop window gets.
 */

(function () {
  const channel = 'BroadcastChannel' in window ? new BroadcastChannel('ts-overlay') : null;
  let handler = null;

  if (channel) {
    channel.onmessage = (event) => {
      const message = event.data || {};
      if (message.type === 'state' && handler) handler(message.payload);
    };
    // Ask the app for the numbers the moment this window opens.
    channel.postMessage({ type: 'hello' });
  }

  window.taskSupport = {
    onOverlayState: (fn) => {
      handler = fn;
      return () => {
        handler = null;
      };
    },
    hideOverlay: () => {
      window.close();
      return Promise.resolve({ ok: true });
    },
    getOverlayState: () => Promise.resolve(null),
    copyText: () => Promise.resolve(),
    saveSettings: () => Promise.resolve()
  };

  // A popup that is closed from its own header tells the app, so the app's own
  // control does not stay stuck on "shown".
  window.addEventListener('beforeunload', () => {
    if (channel) channel.postMessage({ type: 'closed' });
  });
})();
