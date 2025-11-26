const CACHE_NAME = 'lsh-v1';
const ASSETS = [
    './',
    './index.html',
    './skills.html',
    './skill-details.html',
    './add-skill.html',
    './about.html',
    './login.html',
    './signup.html',
    './css/style.css',
    './js/app.js',
    './images/logo.png',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => response || fetch(e.request))
    );
});
