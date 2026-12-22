/*
 * Service Worker — لاقِي LAQI
 * استراتيجية بسيطة وآمنة:
 *  - هيكل التطبيق (نفس الأصل): network-first حتى تصل التحديثات فورًا،
 *    والكاش بديل عند انقطاع الاتصال فقط.
 *  - طلبات التنقّل (صفحات): network-first مع الرجوع إلى index.html المخزّنة.
 *  - أي طلب cross-origin (Supabase API، CDN، خطوط...): يُترك للشبكة مباشرة
 *    ولا يُخزَّن أبدًا، حتى لا تُحفظ بيانات المستخدمين أو ردود الـ API.
 */
'use strict';

var CACHE_NAME = 'laqi-v3';

// ملفات هيكل التطبيق التي تُخزَّن عند التثبيت
var APP_SHELL = [
  './',
  './index.html',
  './css/styles.css',
  './js/config.js',
  './js/app.js',
  './manifest.webmanifest',
  './privacy.html',
  './assets/icon.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        // addAll يفشل كليًا إن غاب ملف واحد؛ لذا نضيف كل ملف على حدة
        return Promise.all(APP_SHELL.map(function (url) {
          return cache.add(url).catch(function () { /* ملف غائب: نتجاوزه */ });
        }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          // تنظيف أي كاش قديم من إصدارات سابقة
          return key === CACHE_NAME ? Promise.resolve(false) : caches.delete(key);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;

  // نتعامل فقط مع طلبات GET من نفس الأصل؛ الباقي (Supabase/CDN/POST...) للشبكة مباشرة
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // طلبات التنقّل: network-first مع fallback إلى الهيكل المخزّن
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put('./index.html', copy);
          });
          return response;
        })
        .catch(function () {
          return caches.match('./index.html', { ignoreSearch: true });
        })
    );
    return;
  }

  // ملفات التطبيق: الشبكة أولًا حتى تصل التحديثات فورًا، والكاش للعمل دون اتصال
  event.respondWith(
    fetch(request).then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(request, copy);
        });
      }
      return response;
    }).catch(function () {
      return caches.match(request, { ignoreSearch: true });
    })
  );
});

// السماح للصفحة بطلب تفعيل النسخة الجديدة فورًا عند توفر تحديث
self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
