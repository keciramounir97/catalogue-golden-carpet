
const CACHE="golden-catalogue-2a8201d8b908";
const PREFIX="golden-catalogue-";
const ASSETS=["./index.html", "./manifest.webmanifest", "./assets/01d1a1437964a513.jpg", "./assets/063eebbd0e742236.jpg", "./assets/072db0bd943af39b.jpg", "./assets/10f7431bef3ac765.jpg", "./assets/1c203484cfb3180e.jpg", "./assets/1c7f4a3aef963f2f.jpg", "./assets/226cf74341d08cfd.jpg", "./assets/2b222c40903db846.jpg", "./assets/2da3eb2be3f346cd.jpg", "./assets/30f528ec60de4893.jpg", "./assets/339664ed06e04276.jpg", "./assets/35dd762e833a8dc9.jpg", "./assets/361766f154ae7cab.ttf", "./assets/394c35e8b7052169.jpg", "./assets/4102fce525a537e3.jpg", "./assets/45c83a6c8d263761.jpg", "./assets/468d86e0ec5c114a.jpg", "./assets/6aabaa3798e33e80.jpg", "./assets/7e168ea2343c506e.jpg", "./assets/7ecb9b6a465072bc.ttf", "./assets/90249ec771f81eb0.jpg", "./assets/902af8f6c4ecd5ec.jpg", "./assets/96c755ddeae3cbf7.jpg", "./assets/aa6bfa39bc7da248.jpg", "./assets/accb750bc74f1b44.ttf", "./assets/ad4c9d541c31348c.jpg", "./assets/ad5f0dc5464553aa.jpg", "./assets/bbaa3e255bf91f8c.jpg", "./assets/bf4f599404a1fce7.png", "./assets/cad8564334938a58.ttf", "./assets/cbf023300f055b60.jpg", "./assets/d56d9476f0ca19c4.jpg", "./assets/e504b1592080f989.jpg", "./assets/ed4acaa1f0bc9976.ttf", "./assets/f011e3414cc49264.jpg", "./assets/fc41c66dde0961f2.jpg", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{await cache.addAll(ASSETS);await self.skipWaiting();}catch(error){await caches.delete(CACHE);throw error;}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(event.request.mode==='navigate')return await cache.match('./index.html')||fetch(event.request);
  return await cache.match(event.request,{ignoreSearch:true})||fetch(event.request);
 })());
});
