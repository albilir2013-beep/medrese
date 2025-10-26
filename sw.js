const CACHE_NAME = 'student-success-tracker-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/index.tsx',
  '/App.tsx',
  '/index.css',
  '/types.ts',
  '/components/StudentList.tsx',
  '/components/Leaderboard.tsx',
  '/components/AddStudentForm.tsx',
  '/components/LogAchievementForm.tsx',
  '/components/StudentProfile.tsx',
  '/components/StudentOfTheDay.tsx',
  '/components/Challenges.tsx',
  '/components/Modal.tsx',
  '/data/initialData.ts',
  '/data/badges.ts',
  '/data/challenges.ts',
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});