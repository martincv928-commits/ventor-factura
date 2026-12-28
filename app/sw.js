const C='ventrolia-web-v520858',F='ventrolia-fotos';
const A=['./','zxing.min.js','jsbarcode.min.js','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(a=>fetch(a,{cache:'no-cache'}).then(async r=>r.ok?c.put(a==='./'?'index.html':self.location.href.replace(/sw\.js.*$/,'')+a,r.redirected?new Response(await r.blob(),{headers:{'content-type':r.headers.get('content-type')||''}}):r):0).catch(()=>0)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==F).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const llave=u=>{const p=u.pathname.split('/').pop();return p&&p!=='index.html'?u.origin+u.pathname:'index.html'};
const red=(q,ms)=>new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('lento')),ms);fetch(q).then(r=>{clearTimeout(t);ok(r)},x=>{clearTimeout(t);no(x)})});
async function pagina(e,u){const c=await caches.open(C),k=llave(u),hay=await c.match(k);
try{const r=await red(e.request,hay?8000:60000);if(r.ok&&r.status===200){const cp=r.clone();e.waitUntil(c.put(k,cp).catch(()=>0))}else if(r.status>=500&&hay)return hay;return r}
catch(x){if(hay)return hay;if(e.request.mode==='navigate'&&k==='index.html'){const i=await c.match('index.html');if(i)return i}return Response.error()}}
async function foto(q){const c=await caches.open(F),h=await c.match(q.url);if(h)return h;
try{const r=await fetch(q.url,{mode:'cors',credentials:'omit'});if(r.ok){const cp=r.clone();c.put(q.url,cp).then(()=>c.keys()).then(k=>{if(k.length>400)return Promise.all(k.slice(0,k.length-400).map(x=>c.delete(x)))}).catch(()=>0)}return r}catch(x){return fetch(q)}}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
if(u.origin===location.origin){e.respondWith(pagina(e,u));return}
if(e.request.destination==='image'&&/supabase\.co$/.test(u.hostname)&&u.pathname.indexOf('/storage/v1/object/public/')===0)e.respondWith(foto(e.request))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={titulo:'Ventrolia',texto:e.data?e.data.text():''}}e.waitUntil(self.registration.showNotification(d.titulo||'Ventrolia',{body:d.texto||'',icon:'icon-512.png',badge:'icon-512.png',tag:d.id||undefined}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./')}))});
