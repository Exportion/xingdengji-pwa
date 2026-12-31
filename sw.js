/* eslint-env serviceworker */
const cacheName='xingdengji-pwa-92a3bced498e239be5';
const prefix=self.registration.scope;
const resources=["_expo/static/css/style-eafd84b6b4747f6266b5370bb3d32b06.css","_expo/static/js/web/__common-d304df946d91e84e5bfc2a245d80c914.js","_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js","_expo/static/js/web/_layout-ce11299e124f875dd47e35a46b6e4fd8.js","_expo/static/js/web/assets-122c96855a89d5a828add08050792783.js","_expo/static/js/web/index-5b7ced01fcd7dc708140493e143ee57e.js","_expo/static/js/web/index-a77ccb386186cc60c870afe2ab1a2c15.js","_expo/static/js/web/profile-39e92e2a298f239b7493f0d16214bf63.js","_expo/static/js/web/stats-9dcd293875b1d441ee9cad87a8aab647.js","assets/index.html","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","companions.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","profile/index.html","sql-wasm-browser.js","sql-wasm-browser.wasm","sqljs-license.txt","stats/index.html"];
const urls=new Set(resources.map(path=>prefix+path));

// Leave the previous worker in charge until its last open window closes.
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(
    Array.from(urls,url=>new Request(url,{cache:'reload'}))
  )));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()){
      if(name.startsWith('xingdengji-pwa-')&&name!==cacheName)await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(prefix))return;
  const url=req.mode==='navigate'?prefix+'index.html':req.url;
  if(!urls.has(url))return;
  event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(url))||fetch(url)));
});
