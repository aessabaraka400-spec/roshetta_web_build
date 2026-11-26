// Roshetta PWA Service Worker v5.0.0
// Offline-First SPA Architecture with Instant Offline Re-launch and Stale-While-Revalidate

const CACHE_NAME = 'roshetta-pwa-v28';

const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/apple-touch-icon.png',
  '/apple-touch-icon-precomposed.png',
  '/icon-192.png',
  '/icon-512.png',
  '/_expo/static/js/web/index-cd625d3cccddeb5292a89325ecc76ec1.js',
  '/assets/assets/bop_logo.68cf3340992fbcccd6625f2a07360437.png',
  '/assets/assets/jawwalpay_logo.f53c157ca409c201f61e4680efead13e.jpg',
  '/assets/assets/logo.8f390e1f7259bf8cd5b34a7dc1e4313b.jpg',
  '/assets/assets/palpay_logo.25fe50368a86676b376fdbdf651e55d5.png',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/AntDesign.3f78af31cca60105799838a1a7a59fbd.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Entypo.31b5ffea3daddc69dd01a1f3d6cf63c5.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/EvilIcons.140c53a7643ea949007aa9a282153849.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome.b06871f281fee6b241d60582ae9369b9.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Brands.3b89dd103490708d19a95adcae52210e.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Regular.1f77739ca9ff2188b539c36f30ffa2be.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Solid.605ed7926cf39a2ad5ec2d1f9d391d3d.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Brands.56c8d80832e37783f12c05db7c8849e2.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Regular.370dd5af19f8364907b6e2c41f45dbbf.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Solid.adec7d6f310bc577f05e8fe06a5daccf.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Fontisto.b49ae8ab2dbccb02c4d11caaacf09eab.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Foundation.e20945d7c929279ef7a6f1db184a4470.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialIcons.4e85bc9ebe07e0340c9c4fc2f6c38908.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Octicons.871378c6eab492a3e689a9385dc45a12.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/SimpleLineIcons.d2285965fe34b05465047401b8595dd0.ttf',
  '/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Zocial.1681f34aaca71b8dfb70756bca331eb2.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/100Thin/IBMPlexMono_100Thin.119294763c9a5ce5b6762fd8df1fb305.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/100Thin_Italic/IBMPlexMono_100Thin_Italic.617320f8847c32583b9e849294fb27a8.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/200ExtraLight/IBMPlexMono_200ExtraLight.72d7acabbd9f17858d638b049fe87bc6.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/200ExtraLight_Italic/IBMPlexMono_200ExtraLight_Italic.c92ac9a46d0de975f1ccca34d12ff31b.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/300Light/IBMPlexMono_300Light.7848b2fce519a9a8c3ac44b47d3db2d4.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/300Light_Italic/IBMPlexMono_300Light_Italic.257ba83ed862d45892b95b4103b15e24.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/400Regular/IBMPlexMono_400Regular.b112f77f65b1766764ee122703ebdcd0.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/400Regular_Italic/IBMPlexMono_400Regular_Italic.5b8c577b4b3a99c8a74dc9ce48ace165.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/500Medium/IBMPlexMono_500Medium.eddb5e5647bc7910fd2417321769f58d.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/500Medium_Italic/IBMPlexMono_500Medium_Italic.ddd574b8f50b419619ec03cd46114bf0.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/600SemiBold/IBMPlexMono_600SemiBold.7a81255a8c5109e19bab1a2f27d49d1c.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/600SemiBold_Italic/IBMPlexMono_600SemiBold_Italic.573954e816738d21d275cb3cac49d593.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/700Bold/IBMPlexMono_700Bold.9d4c2f370e8ffd92a0da7d67c6e9d40f.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-mono/700Bold_Italic/IBMPlexMono_700Bold_Italic.5c251d7e87e219e65b15257780c7492f.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-sans-arabic/100Thin/IBMPlexSansArabic_100Thin.05287ff85e3898cad7f75a0d2feca90c.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-sans-arabic/200ExtraLight/IBMPlexSansArabic_200ExtraLight.5ce2a364d467e8bedde3d4404fcfb3c5.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-sans-arabic/300Light/IBMPlexSansArabic_300Light.ef8d0db460ac27257564b5079bdba9b0.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-sans-arabic/400Regular/IBMPlexSansArabic_400Regular.ba73b8c18f3ecabea995bfe7535607e1.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-sans-arabic/500Medium/IBMPlexSansArabic_500Medium.daa38886b4ccd0f6e51cf6d2f5c6fb92.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-sans-arabic/600SemiBold/IBMPlexSansArabic_600SemiBold.719a0ad23789571b3e5f40f95e50c791.ttf',
  '/assets/node_modules/@expo-google-fonts/ibm-plex-sans-arabic/700Bold/IBMPlexSansArabic_700Bold.db14cbdd87f0e4ad48c703f5313038f3.ttf'
];

// Install: precache application shell with fault tolerance
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.allSettled(
        PRECACHE_ASSETS.map(async (url) => {
          try {
            const res = await fetch(url, { cache: 'no-cache' });
            if (res && res.status === 200) {
              await cache.put(url, res.clone());
              if (url === '/') {
                await cache.put('/index.html', res.clone());
              }
            }
          } catch (e) {
            console.warn('[SW] Precache item failed:', url, e.message);
          }
        })
      );
    })()
  );
});

// Activate: clean up outdated caches and immediately take control
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[SW] Deleting old cache:', key);
            return caches.delete(key);
          }
        })
      );
      await self.clients.claim();
    })()
  );
});

// Support immediate update command from page
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Fetch: Smart routing for full offline-first experience
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // 1. Only handle GET requests
  if (request.method !== 'GET') {
    return;
  }

  // 2. Bypass API calls, socket connections, and browser extensions
  if (
    url.pathname.startsWith('/api') ||
    url.pathname.startsWith('/socket.io') ||
    url.hostname.includes('alwaysdata.net') ||
    (url.hostname.includes('localhost') && url.port === '3001') ||
    url.protocol.startsWith('chrome-extension')
  ) {
    return;
  }

  // 3. Navigation requests (HTML pages / Route changes / Page refresh / PWA Launch)
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);

        // Offline fast-path: if device is offline, skip network immediately
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          const cachedShell = (await cache.match('/')) || (await cache.match('/index.html'));
          if (cachedShell) return cachedShell;
        }

        // Online or uncertain: try network with quick timeout (2.5s), fallback to cache
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 2500);
          const networkResponse = await fetch(request, {
            cache: 'no-cache',
            signal: controller.signal,
          });
          clearTimeout(timer);
          if (networkResponse && networkResponse.status === 200) {
            await cache.put('/', networkResponse.clone());
            await cache.put('/index.html', networkResponse.clone());
            return networkResponse;
          }
        } catch (err) {
          // Network failed or timed out -> fall back to cached shell
        }

        // Return cached shell
        try {
          const cached =
            (await cache.match('/')) ||
            (await cache.match('/index.html')) ||
            (await cache.match(request));
          if (cached) {
            return cached;
          }

          // Fallback to any cached index across older caches if needed
          const allKeys = await caches.keys();
          for (const key of allKeys) {
            const oldCache = await caches.open(key);
            const fallback = (await oldCache.match('/')) || (await oldCache.match('/index.html'));
            if (fallback) return fallback;
          }
        } catch (err) {
          console.warn('[SW] Navigation cache lookup error:', err);
        }

        // Absolute inline fallback shell
        return new Response(
          '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>روشتة</title></head><body style="background:#093764;color:#FFF;text-align:center;padding:40px;font-family:sans-serif;"><h2>روشتة - إدارة الصيدليات</h2><p>يرجى فتح التطبيق مرة واحدة أثناء الاتصال بالإنترنت لتثبيت ملفات التشغيل بدون إنترنت.</p></body></html>',
          {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          }
        );
      })()
    );
    return;
  }

  // 4. Static assets (JS, CSS, fonts, images)
  // Cache-First with background revalidation
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const cached = await cache.match(request);
        if (cached) {
          // Revalidate in background when online
          if (typeof navigator === 'undefined' || navigator.onLine !== false) {
            fetch(request)
              .then(async (networkResponse) => {
                if (networkResponse && networkResponse.status === 200) {
                  await cache.put(request, networkResponse);
                }
              })
              .catch(() => {});
          }
          return cached;
        }

        // Fetch from network and store in cache before falling back to any cached bundle
        const networkResponse = await fetch(request);
        if (networkResponse && networkResponse.status === 200) {
          cache.put(request, networkResponse.clone());
        }
        return networkResponse;
      } catch (e) {
        // Offline bundle fallback: only after network fails, serve cached SPA bundle if hash changed
        if (url.pathname.includes('/_expo/static/js/web/index-')) {
          const keys = await cache.keys();
          const jsKey = keys.find((k) => k.url.includes('/_expo/static/js/web/index-'));
          if (jsKey) {
            const fallbackJs = await cache.match(jsKey);
            if (fallbackJs) return fallbackJs;
          }
        }

        // Fallback for failed image requests when offline:
        if (
          request.destination === 'image' ||
          url.pathname.endsWith('.png') ||
          url.pathname.endsWith('.jpg') ||
          url.pathname.endsWith('.ico')
        ) {
          // Transparent 1x1 pixel PNG
          return new Response(
            new Uint8Array([
              137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1,
              8, 6, 0, 0, 0, 31, 21, 196, 137, 0, 0, 0, 10, 73, 68, 65, 84, 120, 156, 99, 0, 1, 0,
              0, 5, 0, 1, 13, 10, 45, 180, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130,
            ]),
            { status: 200, headers: { 'Content-Type': 'image/png' } }
          );
        }
        return new Response('', { status: 503, statusText: 'Offline' });
      }
    })()
  );
});
