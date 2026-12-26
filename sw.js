const CACHE_NAME="bal-ppic-public-shell-v75-stage2-cukai-source";
const BASE=new URL("./",self.registration.scope);
const SHELL=["./","./index.html","./auth.js","./cukai-sync.js","./sync-ui.js","./sync.css","./robot-ui.js","./robot.css","./ppic-qa-ui.js","./ppic-qa.css","./ppic-stage2-ui.js","./ppic-stage2.css","./ppic-stage3-ui.js","./ppic-stage3.css","./ppic-plan-ui.js","./ppic-plan.css","./ppic-skt-watch-ui.js","./ppic-skt-watch.css","./ppic-do-auto-ui.js","./ppic-do-auto.css","./ppic-sj-recon-ui.js","./ppic-sj-recon.css","./ppic-daily-intel-ui.js","./ppic-daily-intel.css","./ppic-charcoal-theme.css","./ppic-readable-ui.css","./ppic-reading-ui.js","./daily-info-data.js","./daily-info.js","./daily-info-ui.js","./payroll.js","./payroll-ui.js","./payroll.css","./logo.png","./bal-logo-user.webp","./icon-192.png","./icon-512.png","./icon.svg","./manifest.webmanifest"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("bal-ppic-public-shell-")&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin||!url.pathname.startsWith(BASE.pathname))return;
 if(req.mode==="navigate"){event.respondWith(fetch(req,{cache:"no-store"}).catch(()=>new Response('<!doctype html><html lang="id"><meta name="viewport" content="width=device-width"><title>BAL PPIC Offline</title><body style="font:16px system-ui;background:#151719;color:#f1f3f5;padding:30px"><h1>BAL PPIC</h1><p>Koneksi internet diperlukan untuk login dan membaca laporan privat.</p></body>',{status:503,headers:{"Content-Type":"text/html;charset=utf-8","Cache-Control":"no-store"}})));return}
 const asset=SHELL.some(x=>new URL(x,BASE).pathname===url.pathname);
 if(!asset)return;
 event.respondWith(caches.open(CACHE_NAME).then(async cache=>{
  try{const response=await fetch(req,{cache:"no-store"});if(response.ok)await cache.put(req,response.clone());return response}
  catch(_){return (await cache.match(req))||Response.error()}
 }));
});


