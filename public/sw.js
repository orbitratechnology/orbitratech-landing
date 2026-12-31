// This site has no service worker. An advertising worker was served from this
// path from 27 to 31 December 2026, so browsers that installed it need this
// file to replace and unregister it. Unregistering also ends any push
// subscription. Safe to delete once returning visitors have picked it up.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(self.registration.unregister());
});
