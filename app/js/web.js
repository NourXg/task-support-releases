'use strict';
// Web-only page touches. Nothing here changes what the app does; it only tells a
// person the two things a browser cannot do and keeps the tab honest when the
// network drops.
(function () {
  window.addEventListener('offline', function () {
    document.body.classList.add('is-offline');
  });
  window.addEventListener('online', function () {
    document.body.classList.remove('is-offline');
  });

  // Registering the service worker is what makes this installable and what lets
  // it open with no network. It never caches the sheet, only the app's own files.
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker
        .register('sw.js')
        .then(function (registration) {
          console.log('SW registered', registration.scope);
        })
        .catch(function (error) {
          console.log('SW failed', error && error.message);
        });
    });
  }
})();
