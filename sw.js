/* Berkas aplikasi disimpan per versi. Naikkan VERSI di sini dan di js/data.js setiap kali ada perubahan. */
const VERSI='1.0.0',CACHE='form-keuangan-'+VERSI,PUSTAKA='form-keuangan-pustaka';
const BERKAS=[
 "./",
 "index.html",
 "klasik.html",
 "manifest.webmanifest",
 "apps-script/Code.gs",
 "css/app.css",
 "css/kertas-lama.css",
 "css/kertas.css",
 "fonts/Carlito-Bold.ttf",
 "fonts/Carlito-BoldItalic.ttf",
 "fonts/Carlito-Italic.ttf",
 "fonts/Carlito-Regular.ttf",
 "fonts/LiberationSans-Bold.ttf",
 "fonts/LiberationSans-Regular.ttf",
 "fonts/LiberationSerif-Bold.ttf",
 "fonts/LiberationSerif-BoldItalic.ttf",
 "fonts/LiberationSerif-Italic.ttf",
 "fonts/LiberationSerif-Regular.ttf",
 "icons/ikon-180.png",
 "icons/ikon-192.png",
 "icons/ikon-512.png",
 "icons/ikon-maskable-512.png",
 "js/app.js",
 "js/data.js",
 "js/editor.js",
 "js/foto.js",
 "js/gambar.js",
 "js/google.js",
 "js/layar.js",
 "js/mesin-lama.js",
 "js/mesin.js",
 "js/pdf.js",
 "js/tema.js",
 "js/umum.js",
 "vendor/exceljs.min.js",
 "vendor/fontkit.umd.min.js",
 "vendor/pdf-lib.min.js",
 "vendor/pdf.min.js",
 "vendor/pdf.worker.min.js"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BERKAS.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('form-keuangan-')&&n!==CACHE&&n!==PUSTAKA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='pakai')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin)return e.respondWith(caches.open(CACHE).then(async c=>await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&!/\.\w+$/.test(u.pathname)&&await c.match('index.html'))||fetch(r)));
 /* pembaca OCR dan HEIC diunduh sekali saat pertama dipakai */
 if(/^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|tessdata\.projectnaptha\.com)$/.test(u.hostname))e.respondWith(caches.open(PUSTAKA).then(async c=>{const a=await c.match(r);if(a)return a;const b=await fetch(r);if(b.ok||b.type==='opaque')c.put(r,b.clone());return b}))});
