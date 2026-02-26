const CACHE_NAME = 'cnc-land-cache-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html', // نام فایل HTML خودتان را اینجا بگذارید (مثلا cnc-invoice.html)
  './manifest.json',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
];

// مرحله نصب: ذخیره فایل‌ها در کش مرورگر
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('فایل‌های CNC LAND با موفقیت کش شدند.');
        return cache.addAll(ASSETS_TO_CACHE);
      })
  );
});

// مرحله فراخوانی: خواندن از کش در صورت قطعی اینترنت
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // اگر فایل در کش بود همان را بده، در غیر این صورت از شبکه بگیر
        return response || fetch(event.request);
      })
  );
});