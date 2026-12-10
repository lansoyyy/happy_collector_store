importScripts('https://www.gstatic.com/firebasejs/13.1.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.1.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyCBOj86Uav8LQzr3Al3LsFmKrkol6sgwQ4',
  authDomain: 'happy-collector-1fd87.firebaseapp.com',
  projectId: 'happy-collector-1fd87',
  storageBucket: 'happy-collector-1fd87.firebasestorage.app',
  messagingSenderId: '742654990893',
  appId: '1:742654990893:web:4ebc610ee72440252eb6a4',
});

const messaging = firebase.messaging();

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

messaging.onBackgroundMessage((payload) => {
  const data = payload.data || {};
  const title = data.title || 'Happy Collector';
  const body = data.body || 'New items are waiting for you.';

  self.registration.showNotification(title, {
    body,
    icon: '/icons/Icon-192.png',
    badge: '/icons/Icon-192.png',
    data: { url: data.link || '/' },
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = event.notification.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
      for (const client of windows) {
        if ('focus' in client) {
          client.navigate(target);
          return client.focus();
        }
      }
      return clients.openWindow(target);
    }),
  );
});
