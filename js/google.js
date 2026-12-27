/* Sambungan ke Google lewat Apps Script milik pengguna. Alamat dan kunci hanya tersimpan di perangkat ini. */
const Google_=(()=>{
const sah=u=>/^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(u);
async function panggil(aksi,data={},g=db.g){if(!sah(g.url))throw new Error('Alamat web app harus berakhiran /exec');const ab=new AbortController(),t=setTimeout(()=>ab.abort(),12e4);
 try{const r=await fetch(g.url,{method:'POST',redirect:'follow',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({kunci:g.key,aksi,data}),signal:ab.signal});let j;try{j=await r.json()}catch(e){throw new Error('Jawaban Google tidak terbaca. Pastikan akses web app diatur ke "Siapa saja"')}if(!j.ok)throw new Error(j.pesan||'Permintaan ditolak');return j.hasil}
 catch(e){if(e.name==='AbortError')throw new Error('Google terlalu lama menjawab');if(e instanceof TypeError)throw Object.assign(new Error('Tidak bisa menghubungi Google'),{jaringan:true});throw e}finally{clearTimeout(t)}}
const ringkas=d=>({id:d.id,tanggal:d.date,jenis:T[d.type].n,judul:judul(d),proyek:codes(d).join(', '),klien:[...new Set(codes(d).map(kl))].join(', '),nilai:d.type==='tunj'?0:total(d),penugasan:d.type==='tunj'?orang(d):0,status:ST[d.status],nama:fname(d),folder:folder(d).split(' / ')});
async function berkas(d){await muatFoto(d);const L=[],pdf=await buatPdf(d);L.push({nama:fname(d)+'.pdf',isi:(await keTeks(pdf)).split(',')[1]});if(d.signed&&FOTO.get(d.signed.id))L.push({nama:fname(d)+'_Signed.pdf',isi:FOTO.get(d.signed.id).split(',')[1]});return L}
async function simpan(d){const r=await panggil('simpan',{...ringkas(d),berkas:db.g.drive?await berkas(d):[],catat:db.g.sheet});d.drive={link:r.link||'',at:Date.now()};if(d.status==='draf')d.status='ttd';save(d);return r}
const isiEmail=d=>({kepada:db.isi.email,subjek:fname(d),isi:`Halo tim Finance,\n\nTerlampir ${T[d.type].n}${d.type==='tunj'?` untuk ${orang(d)} penugasan`:` sebesar ${rupiah(total(d))}`}. Mohon diproses.\n\nTerima kasih,\n${db.me.nama}`});
async function email(d){const b=await berkas(d);return panggil('email',{...isiEmail(d),berkas:[b.at(-1)]})}
/* proyek, tim, pengingat, dan kiriman lembur dalam satu kali jalan */
async function sinkron(){const batas=db.g.cal?db.docs.filter(d=>d.type==='tunj'&&d.status==='draf'&&d.data.tunj.rows.length).map(d=>{const a=d.data.tunj.rows.map(r=>r.date).sort()[0];return{id:d.id,judul:judul(d),ingat:addD(a,5),batas:addD(a,7)}}):null;
 const cad=db.docs.length&&db.cadang!==TODAY?JSON.stringify(await buatCadangan(false)):null;
 const r=await panggil('sinkron',{alat:db.alat,proyek:db.g.sheet?db.projects.map(p=>({kode:p.code,klien:p.company,pic:p.pic,nama:p.name,userClient:p.client,aktif:!!p.aktif})):null,tim:db.g.sheet?db.staff:null,hapus:db.hapus,ubah:db.ubah,pengingat:batas,form:db.g.form,cadangan:cad});
 if(r.proyek)r.proyek.forEach(p=>{const x=db.projects.find(q=>kunciKode(q.code)===kunciKode(p.kode));if(x)Object.assign(x,{company:p.klien||x.company,pic:p.pic||x.pic,name:p.nama||x.name,client:p.userClient||x.client});else tambahProyek([{code:p.kode,company:p.klien,pic:p.pic,name:p.nama,client:p.userClient}],p.aktif)});
 if(r.tim)r.tim.forEach(s=>{const x=db.staff.find(q=>q.nama===s.nama);if(x)x.jabatan=s.jabatan||x.jabatan;else db.staff.push({nama:s.nama,jabatan:s.jabatan})});
 if(r.kiriman)db.inbox=r.kiriman;db.hapus={proyek:[],tim:[]};db.ubah={proyek:[],tim:[]};if(cad)db.cadang=TODAY;db.g.info=r.info||{};db.g.last=new Date().toISOString();save();return r}
/* antrean dikirim begitu internet kembali */
let jalan=false;
async function antrean(){if(jalan||!db.g.on||!navigator.onLine||!db.queue.length)return 0;jalan=true;let n=0;try{while(db.queue.length){const q=db.queue[0],d=db.docs.find(x=>x.id===q.id);if(d){try{if(q.aksi==='email')await email(d);else await simpan(d);n++}catch(e){if(e.jaringan)break;d.gagal=e.message;save(d)}}db.queue.shift();save();chrome()}}finally{jalan=false}return n}
return{panggil,simpan,email,isiEmail,sinkron,antrean,sah}})();
