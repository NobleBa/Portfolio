// SW minimal : permet l'installation PWA (pas de cache agressif ici)
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());