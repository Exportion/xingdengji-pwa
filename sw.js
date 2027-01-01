/* eslint-env serviceworker */
const cacheName='xingdengji-pwa-438b664061e38685f4';
const prefix=self.registration.scope;
const resources=["_expo/static/css/style-44d2db0dcd2000e609d28ce651334f29.css","_expo/static/js/web/__common-666fbd3df43be715fb4c2f6731ff1895.js","_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js","_expo/static/js/web/_layout-a38dc70efa331c8d04bbdca65c31477a.js","_expo/static/js/web/assets-9e9179f369ce4af714d5397991dc17a4.js","_expo/static/js/web/index-ac7263bcf82ed6c0d7cba346f3b9a412.js","_expo/static/js/web/index-ba870e8bcc531c134bca61a26b90870f.js","_expo/static/js/web/profile-8ef0c81de213e139d8d82546b6d449cc.js","_expo/static/js/web/stats-f4ad17bd190e41ed8b0a7ec8b7e755c3.js","assets/index.html","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","companions.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","profile/index.html","sql-wasm-browser.js","sql-wasm-browser.wasm","sqljs-license.txt","stats/index.html"];
const urls=new Set(resources.map(path=>prefix+path));

// Reject a mixed release if Pages still serves the previous HTML during rollout.
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    try{
      await cache.addAll(Array.from(urls,url=>new Request(url,{cache:'reload'})));
      const html=await (await cache.match(prefix+'index.html')).text();
      const bytes=new TextEncoder().encode(html.replaceAll('\r\n','\n'));
      const digest=await crypto.subtle.digest('SHA-256',bytes);
      const hex=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
      if(hex!=='127217f68a7412cd274918663eea4a0485e440b5245806308b2fd083c35f0c3a')throw Error('网页版本不一致');
    }catch(error){
      await caches.delete(cacheName);
      throw error;
    }
  })());
});
self.addEventListener('message',event=>{
  if(!event.source?.url.startsWith(prefix))return;
  if(event.data==='VERSION')event.ports[0]?.postMessage('0.1.1');
  if(event.data!=='RESTART')return;
  event.waitUntil((async()=>{
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    if(windows.some(w=>w.url.startsWith(prefix)&&w.id!==event.source.id)){
      event.source.postMessage('OTHER_WINDOWS');
      return;
    }
    await self.skipWaiting();
  })());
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
