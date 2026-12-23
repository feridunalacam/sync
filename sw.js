// Keeps the app itself (page, code, cue sounds) for training without a
// connection. Music streams and account requests always use the network.
// scripts/build-web.mjs writes the version and the file list of each build.
const VERSION = '8034907b0330';
const FILES = ["_expo/static/js/web/index-e559e482268c8533c6d0110fbfc8fe67.js","assets/assets/brands/google-sign-in-icon.a01630a674770636f2294e64a7780434.png","assets/assets/editorial/boxing.c388d1981a24efafcd870bb5e4a7d353.jpg","assets/assets/editorial/endurance.5a92c4234daff12dba72a937c109bee0.jpg","assets/assets/editorial/interval-starter.b43f5d4ce7cb4fcd1d51c7a2119fc581.jpg","assets/assets/editorial/onboarding-hero.ccc7e38271c214f5638b4953ea0fc353.jpg","assets/assets/editorial/quick-burst.49fadccb3f5a9b566239698c86885c30.jpg","assets/assets/editorial/run.daad6a03f20e264c15e282075a39780e.jpg","assets/assets/icon.c8007325840208fa352bd3a9b81aba5d.png","assets/assets/sounds/arena/complete.bfaf725d930f3d1d96ab646841c96eec.wav","assets/assets/sounds/arena/count-1.f3cf243cac65a7dd4fafcf58c22eb4ed.wav","assets/assets/sounds/arena/count-2.7e9953b09396a658473c318fb2581a95.wav","assets/assets/sounds/arena/count-3.952cb5149e55eb06c83764e1c75585ec.wav","assets/assets/sounds/arena/count-4.e3327c58d96a93f7804703fdce5882ca.wav","assets/assets/sounds/arena/count-5.47f0ccb61f8337159e875e808bfe04a8.wav","assets/assets/sounds/arena/go.0725bd877b9a2907be51a69e144628e6.wav","assets/assets/sounds/arena/rest.9509f00b3533edf1349afb147320fc79.wav","assets/assets/sounds/arena/tick-soft.14765e8df03cdfd618c86574c97d2343.wav","assets/assets/sounds/coach-en/complete.e0ede1a5befa4765b6dbcbfc55938b06.wav","assets/assets/sounds/coach-en/count-1.f68e94cbd721968d2f0d62a1951abf86.wav","assets/assets/sounds/coach-en/count-10.af6fcc29cc41648d14f627e7f7b71542.wav","assets/assets/sounds/coach-en/count-2.10d9338d757f40b7fcf0e1c6e8b6b383.wav","assets/assets/sounds/coach-en/count-3.9bc593e550607ac54e1e300e6d25b340.wav","assets/assets/sounds/coach-en/count-4.bbbf891c3c1cd45417ee612aed5c41f5.wav","assets/assets/sounds/coach-en/count-5.6cad2e6afbc3c84ac94559847abe1ffa.wav","assets/assets/sounds/coach-en/count-6.87f7da0e1f5b8d1c7fbd08c977b78c23.wav","assets/assets/sounds/coach-en/count-7.7abff9168d29321bc2a7ef1d7209b840.wav","assets/assets/sounds/coach-en/count-8.a58fe47d3c82a96b4230b4933730e4a5.wav","assets/assets/sounds/coach-en/count-9.ec89c9c14ba0ef57a05b205614dc299c.wav","assets/assets/sounds/coach-en/go.171647467b240f53438f220b4a503a8a.wav","assets/assets/sounds/coach-en/rest.9c6f9906b87333f2c682e78ebe2d1d35.wav","assets/assets/sounds/coach-en/start.64786ecd9ad2c5786d23932ef06011de.wav","assets/assets/sounds/cues/air-horn.2d133f42257920ea1dd8e5b5679e1df2.wav","assets/assets/sounds/cues/boxing-bell.80cfebd57a77f40e1d893b3fb1baec25.wav","assets/assets/sounds/cues/buzzer.5e73aed96ff8f9814e6ad78fc65c9dfe.wav","assets/assets/sounds/cues/finish-chime.d0fe94db01eb9ab583a3445d2722f412.wav","assets/assets/sounds/cues/gong.539119720311f2060db24d1026e19725.wav","assets/assets/sounds/cues/long-beep.ba679b7dd08a7c12fbf634d23625bf1c.wav","assets/assets/sounds/cues/tick.9ccd66585aa731d009ec1072814588ae.wav","assets/assets/sounds/cues/whistle.f6d1ca4783d282519fc065f198077fc4.wav","assets/assets/sounds/hype/complete.4e3e4f786ef199004c63f7b32124ab8a.wav","assets/assets/sounds/hype/count-1.210e9964675225fa2df2367fcce0d705.wav","assets/assets/sounds/hype/count-2.8722c9e2abd0cb6bf16ff7d270f7bc20.wav","assets/assets/sounds/hype/count-3.fffe8bfc2b985bdb89e25eda39d73a6d.wav","assets/assets/sounds/hype/count-4.dfb7fe315dc8f576ab3f4b754b6af942.wav","assets/assets/sounds/hype/count-5.b15aef711faed0cfdf088c15581f38de.wav","assets/assets/sounds/hype/go.bba4ab0e042c5ce7b6d08e266daba82a.wav","assets/assets/sounds/hype/rest.8454eeb2344eb94aa56cd66813229eae.wav","assets/assets/sounds/hype/tick-soft.ea89eff6443e3c9a18e35525a9b7dd6d.wav","assets/assets/spotify-icon.5fd4f2780c741d3959a8b19e29e57d86.png","assets/node_modules/@react-navigation/elements/lib/module/assets/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/@react-navigation/elements/lib/module/assets/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/@react-navigation/elements/lib/module/assets/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","manifest.webmanifest"];
const CACHE = `sync-app-${VERSION}`;
const PAGE = new URL('./', self.registration.scope).href;
const own = new Set(FILES.map((file) => new URL(file, PAGE).href));

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll([PAGE, ...own]);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith('sync-app-') && name !== CACHE)
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

// Safari plays sound only from a server that answers with the part it asked for.
const part = async (request, response) => {
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range') || '');
  if (!range) return response;
  const body = await response.blob();
  const start = Number(range[1]);
  const end = Math.min(range[2] ? Number(range[2]) : body.size - 1, body.size - 1);
  if (start > end)
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${body.size}` },
    });
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Range': `bytes ${start}-${end}/${body.size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    // A new version is used as soon as it can be reached.
    if (request.url.startsWith(PAGE))
      event.respondWith(
        fetch(request).catch(async () => (await caches.match(PAGE)) || Response.error()),
      );
    return;
  }
  const address = request.url.split(/[?#]/)[0];
  if (!own.has(address)) return;
  event.respondWith(
    (async () => {
      const saved = await caches.match(address, { cacheName: CACHE });
      return saved ? part(request, saved) : fetch(request);
    })(),
  );
});
