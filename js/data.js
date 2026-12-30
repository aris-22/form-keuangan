/* Data aplikasi: tersimpan di perangkat ini lewat IndexedDB. Foto disimpan terpisah dan dimuat saat dokumennya dibuka. */
const VERSI='1.1.0';
let db,cur=null,view='home',vw={type:'',st:'',q:'',pq:'',mon:'',tab:'isi',mt:'proyek',zoom:0,wz:null},undo=[],toastT;
const FOTO=new Map(),kotor=new Set();
const awal=()=>({v:1,me:{nama:'',jabatan:'',sign:null},isi:{posisiPetty:'',fin:'',dir:'',gm:'',lead:'',mgr:'',email:'finance.fanintek@gmail.com'},paraf:{},theme:'auto',projects:[],staff:[],tpl:[],alias:{},master:{url:'',suffix:'',synced:''},mutu:'sedang',asli:false,
 g:{on:false,url:'',key:'',last:'',drive:true,sheet:true,mail:true,cal:true,form:true,info:{}},queue:[],inbox:[],hapus:{proyek:[],tim:[]},ubah:{proyek:[],tim:[]},cadang:'',alat:uid()});
const Simpan=(()=>{let buka,t,kanal;
 const DB=()=>buka||(buka=new Promise((ok,no)=>{const r=indexedDB.open('form-keuangan',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('inti');d.createObjectStore('dok',{keyPath:'id'});d.createObjectStore('foto')};r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();ok(r.result)};r.onerror=()=>{buka=null;no(r.error)}}));
 const tx=async(st,mode,fn)=>{const d=await DB();return new Promise((ok,no)=>{const x=d.transaction(st,mode);let q;x.oncomplete=()=>ok(q&&q.result);x.onerror=x.onabort=()=>no(x.error||new Error('Penyimpanan gagal'));q=fn(x)})};
 const tulis=async()=>{clearTimeout(t);t=0;const {docs,...inti}=db,L=[...kotor];kotor.clear();
  try{await tx(['inti','dok'],'readwrite',x=>{x.objectStore('inti').put(JSON.parse(JSON.stringify(inti)),'db');L.forEach(id=>{const d=docs.find(q=>q.id===id);if(d)x.objectStore('dok').put(JSON.parse(JSON.stringify(d)));else x.objectStore('dok').delete(id)})});if(kanal)kanal.postMessage(1)}
  catch(e){L.forEach(i=>kotor.add(i));toast(e.name==='QuotaExceededError'?'Penyimpanan perangkat penuh. Unduh cadangan, lalu hapus dokumen lama.':'Perubahan belum tersimpan: '+e.message)}};
 return{
 async muat(){const i=await tx('inti','readonly',x=>x.objectStore('inti').get('db')),D=await tx('dok','readonly',x=>x.objectStore('dok').getAll()),a=awal();if(!i)return{...a,docs:D||[],baru:!0};return{...a,...i,me:{...a.me,...i.me},isi:{...a.isi,...i.isi},master:{...a.master,...i.master},g:{...a.g,...i.g},hapus:{...a.hapus,...i.hapus},ubah:{...a.ubah,...i.ubah},docs:D||[]}},
 tulis,nanti(){if(!t)t=setTimeout(tulis,250)},adaAntre:()=>!!t,
 foto:{put:(id,s)=>{FOTO.set(id,s);return tx('foto','readwrite',x=>x.objectStore('foto').put(s,id))},get:id=>tx('foto','readonly',x=>x.objectStore('foto').get(id)),del:id=>{FOTO.delete(id);return tx('foto','readwrite',x=>x.objectStore('foto').delete(id))},kunci:()=>tx('foto','readonly',x=>x.objectStore('foto').getAllKeys())},
 kosongkan:()=>tx(['inti','dok','foto'],'readwrite',x=>{['inti','dok','foto'].forEach(s=>x.objectStore(s).clear())}),
 dengar(fn){try{kanal=new BroadcastChannel('form-keuangan');kanal.onmessage=()=>{if(document.hidden&&!t)fn()}}catch(e){}}}})();
/* simpan: tanpa argumen menyimpan pengaturan, dengan dokumen menandainya untuk ditulis */
function save(d){const x=d||cur;if(x)kotor.add(x.id);Simpan.nanti()}
const muatFoto=async d=>{const p=[...d.data.proofs.map(x=>x.id),...(d.signed?[d.signed.id]:[])].filter(i=>!FOTO.has(i));await Promise.all(p.map(async i=>{const s=await Simpan.foto.get(i);if(s)FOTO.set(i,s)}))};
const isiFoto=d=>({...d.data,proofs:d.data.proofs.map(p=>({...p,src:FOTO.get(p.id)})).filter(p=>p.src)});
/* foto yang tidak dipakai dokumen mana pun dibuang saat aplikasi dibuka */
async function rapikanFoto(){const pakai=new Set(db.docs.flatMap(d=>[...d.data.proofs.map(p=>p.id),...(d.signed?[d.signed.id]:[])]));for(const k of await Simpan.foto.kunci())if(!pakai.has(k))await Simpan.foto.del(k)}

/* dokumen baru */
/* bentuk tunjangan mengikuti pengajuan terakhir untuk klien yang sama */
const namaTtd=k=>db.isi[k]||(db.docs.filter(d=>d.type==='tunj'&&d.data.tunj[k]).sort((a,b)=>b.up-a.up)[0]||{data:{tunj:{}}}).data.tunj[k]||'';
const bentukTunj=p=>{const k=kl(p.code),d=db.docs.filter(d=>d.type==='tunj'&&kl((d.data.tunj.rows[0]||{}).kode)===k).sort((a,b)=>b.up-a.up)[0];return d?d.data.tunj.signer:p.client?'client':'pm'};
const P0=()=>db.projects.find(p=>p.aktif)||db.projects[0]||{id:'',code:'',company:'',name:'',pic:'',client:''};
function blank(type,o={}){const p=o.proj||P0(),d=o.date||TODAY,b={nama:db.me.nama,jabatan:db.me.jabatan,title:['FORM REIMBURSEMENT','OPERASIONAL PROJEK','PT FAN Integrasi Teknologi'],entries:[],sign:{img:null,size:34,dx:0,dy:-3,w:80,h:26,fin:db.isi.fin},petty:{co:CO},proofs:[]};
 if(type==='reimb')b.entries=[{id:uid(),date:d,pid:p.id,pem:'Monitoring - Development',hasil:'Done',items:db.tpl.length?clone(db.tpl):[{t:'',d:'',a:0}]}];
 if(type==='petty')b.petty={co:CO,judul:'FORM PENGAJUAN ENTERTAIN',posisi:db.isi.posisiPetty||db.me.jabatan,detail:'Konsumsi',kota:'Bekasi',tgl:TODAY,dir:db.isi.dir,fin:'',note:['* NOTE','* Form Pengajuan Barang diperuntukan untuk Kebutuhan yang berkaitan dengan projek dan keperluan kantor','seoerti peralatan, perlengkapan dan lainnya','* kode projek pekerjaan diisi sesuai dengan pekerjaan yang sedang dikerjakan oleh karyawan','kode projek dapat diakses melalui https://bit.ly/kodeprojectfan','* dokumen yg sudah full tandatangan dikirim dengan format pdf ke email finance.fanintek@gmail.com'],sg:{a:sg(),b:sg(),c:sg()},rows:[{id:uid(),date:d,pid:p.id,desc:'',people:'- FAN : \n- Klien : ',items:[{jenis:'Kopi',qty:1,harga:0}]}]};
 if(type==='report')b.report={judul:'FORM REPORT PENGGUNAAN BIAYA ENTERTAIN ATAU PETTY CASH',posisi:db.isi.posisiPetty||db.me.jabatan,kegiatan:'',masuk:0,note:['Wajib Melampirkan Bukti Struk & Foto Kegiatan Meeting','untuk melihat Kode & Nama Projek silahkan klik link berikut','https://bit.ly/kodeprojectfan'],rows:[{id:uid(),date:d,pid:p.id,people:'- FAN : ',pem:'',hasil:'Done',groups:[{name:'Kopi',lines:[{t:'',a:0}]}]}]};
 if(type==='barang')b.barang={judul:'FORM PENGAJUAN BARANG',posisi:db.me.jabatan,kota:'Bekasi',tgl:d,detail:[''],pm:db.me.nama,gm:db.isi.gm,fin:'',minrows:1,note:['1. Form Pengajuan Barang diperuntukan untuk Kebutuhan yang berkaitan dengan projek dan keperluan kantor seperti peralatan, perlengkapan dan lainnya.','2. Kode projek pekerjaan diisi sesuai dengan pekerjaan yang sedang dikerjakan oleh karyawan.','3. Kode projek dapat diakses melalui https://bit.ly/kodeprojectfan','4. Dokumen yang sudah full tandatangan dikirim dengan format pdf ke email finance.fanintek@gmail.com'],sg:{a:{...sg(),size:22},b:sg(),c:sg(),d:sg()},rows:[{id:uid(),nama:'',kode:p.code,desc:'',qty:1,harga:0,link:''}]};
 if(type==='bayar')b.bayar={co:CO2,kode:p.code,project:p.name+(p.code?' - '+kl(p.code):''),detail:'',tgl:d,gm:db.isi.gm,fin:'',sg:sg(),rows:[{id:uid(),material:'',ket:'',qty:1,satuan:'Pcs',harga:0}]};
 if(type==='tunj')b.tunj={judul:'Pengajuan Tunjangan',signer:bentukTunj(p),client:p.client||'',tgl:TODAY,lokasi:p.company,dept:'System Administrator',alasan:'',pm:db.me.nama,lead:namaTtd('lead'),mgr:namaTtd('mgr'),hrd:'',fin:'',paraf:{},sg:{pm:sg(),lead:sg()},rows:[{id:uid(),date:d,kode:p.code,uraian:'',hasil:'Done',mulai:'19.00',selesai:'21.00',people:[]}]};
 return{id:uid(),type,status:'draf',date:TODAY,up:Date.now(),data:b}}
const kl=c=>(String(c).match(/\.\d*([A-Z]+)\//)||[,'-'])[1];

/* turunan */
const total=d=>{const s=d.data;return d.type==='reimb'?sum(s.entries,e=>sum(e.items,i=>i.a)):d.type==='petty'?sum(s.petty.rows,r=>sum(r.items,i=>i.qty*i.harga)):d.type==='report'?sum(s.report.rows,r=>sum(r.groups,g=>sum(g.lines,l=>l.a))):d.type==='barang'?sum(s.barang.rows,r=>r.qty*r.harga):d.type==='bayar'?sum(s.bayar.rows,r=>r.harga):0};
const orang=d=>sum(d.data.tunj.rows,r=>r.people.length),nilai=d=>d.type==='tunj'?orang(d)+' penugasan':rupiah(total(d));
const codes=d=>{const s=d.data,f=id=>(db.projects.find(p=>p.id===id)||{}).code;return[...new Set((d.type==='reimb'?s.entries.map(e=>f(e.pid)):d.type==='petty'||d.type==='report'?s[d.type].rows.map(r=>f(r.pid)):d.type==='bayar'?[s.bayar.kode]:s[d.type].rows.map(r=>r.kode)).filter(Boolean))]};
const judul=d=>{const s=d.data;return{reimb:()=>{const x=s.entries.map(e=>e.date).sort();const l=x[x.length-1];return x.length?`Reimbursement ${x[0]===l?tg(l):x[0].slice(0,7)===l.slice(0,7)?+x[0].slice(8)+' – '+tg(l):tg(x[0])+' – '+tg(l)}`:'Reimbursement baru'},petty:()=>'Petty Cash '+(s.petty.rows[0]?.desc||'baru'),report:()=>'Report '+(s.report.kegiatan||'baru'),barang:()=>s.barang.rows[0]?.nama||'Barang baru',bayar:()=>s.bayar.detail||'Pembayaran baru',tunj:()=>'Lembur '+(codes(d).map(kl).join(', ')||'baru')}[d.type]()};
const ymd=s=>s.slice(2).replace(/-/g,''),me1=()=>db.me.nama.split(' ')[0];
function fnama(d){const s=d.data;if(d.type==='reimb'){const x=s.entries.map(e=>e.date).sort();return`Pengajuan Reimburse Project - ${me1()} [${Mesin.fmtDate(x[0]||d.date)} - ${Mesin.fmtDate(x[x.length-1]||d.date)}]`}
 if(d.type==='tunj'){const p=db.projects.find(p=>p.code===codes(d)[0]);return`${ymd(s.tunj.tgl)} - Pengajuan Tunjangan - ${p?p.name.replace(/^Pengadaan /,''):'Proyek'} - ${kl(codes(d)[0]||'')}`}
 const t=d.type==='report'?d.date:s[d.type].tgl||d.date;return`${ymd(t)} - ${T[d.type].n} - ${d.type==='bayar'?(s.bayar.detail||'Detail'):me1()}`}
const fname=d=>aman(fnama(d));
function folder(d){const y=d.date.slice(0,4),m=ymd(d.date).slice(0,4);return'Pengajuan / '+({reimb:`Reimbursement / ${y} / ${m}`,petty:`Petty Cash / ${y} / ${ymd(d.date)}`,report:`Petty Cash / ${y} / ${ymd(d.date)}`,barang:'Barang',bayar:'Barang',tunj:`Tunjangan / ${kl(codes(d)[0]||'')} / ${m}`})[d.type]}
/* tanggal dokumen mengikuti isinya, supaya folder dan laporan bulanan tepat */
const tanggal=d=>{const s=d.data,ak=L=>L.map(r=>r.date).filter(Boolean).sort().at(-1);return(d.type==='reimb'?ak(s.entries):d.type==='report'?ak(s.report.rows):s[d.type].tgl)||d.date};
function checks(d){const s=d.data,o=[];
 if(d.type==='reimb'){const seen={};s.entries.forEach(e=>e.items.forEach(i=>{const k=[e.date,i.t,i.d,i.a].join('|');if(seen[k]&&i.d)o.push(`Mungkin ganda: ${i.t} ${tg(e.date)}, ${rupiah(i.a)}`);seen[k]=1;if(!+i.a)o.push(`Nominal kosong: ${i.t||'item'} ${tg(e.date)}`)}))}
 if(d.type==='tunj')s.tunj.rows.forEach(r=>{const g=gap(r.date,s.tunj.tgl);if(g>7)o.push(`Kegiatan ${tg(r.date)} diajukan ${g} hari kemudian, batasnya 7 hari`);if(!r.uraian)o.push(`Uraian tugas ${tg(r.date)} masih kosong`);if(!r.people.length)o.push(`Belum ada karyawan pada ${tg(r.date)}`)});
 if(d.type==='tunj'&&s.proofs.length)s.tunj.rows.forEach(r=>{if(!s.proofs.some(p=>p.date===r.date))o.push(`Kegiatan ${tg(r.date)} belum punya foto bukti`)});
 if(d.type==='reimb'||d.type==='petty'||d.type==='report')(d.type==='reimb'?s.entries:s[d.type].rows).forEach(r=>{if(!db.projects.some(p=>p.id===r.pid))o.push(`Proyek ${tg(r.date)} belum dipilih`)});
 if(d.type==='bayar')s.bayar.rows.forEach((r,i)=>{if(!r.material||!+r.harga)o.push(`Baris ${i+1} belum lengkap`)});
 if(d.type==='barang')s.barang.rows.forEach((r,i)=>{if(!r.nama||!+r.harga)o.push(`Baris ${i+1} belum lengkap`)});
 if((d.type==='petty'||d.type==='report')&&!total(d))o.push('Total masih nol');
 if((d.type==='report'||d.type==='tunj')&&!s.proofs.length)o.push(d.type==='report'?'Struk dan foto kegiatan wajib dilampirkan':'Bukti aktivitas belum dilampirkan');
 if(d.type==='tunj'){const t=s.tunj,k=orangNama(d).filter(n=>!t.paraf[n]?.img);if(k.length)o.push('Belum paraf: '+k.join(', '));if(t.signer==='client'&&!t.client)o.push('Nama User Client masih kosong');if(!t.lead)o.push('Nama Lead Teknikal masih kosong');if(!t.mgr)o.push('Nama Manager masih kosong');if(!t.sg.pm.img)o.push(t.signer==='client'?'User Client belum tanda tangan':'Belum ada tanda tangan Anda');if(!t.sg.lead.img)o.push('Lead Teknikal belum tanda tangan')}
 else if(!signOf(d).img)o.push('Belum ada tanda tangan Anda');return o}
const orangNama=d=>[...new Set(d.data.tunj.rows.flatMap(r=>r.people.map(p=>p.nama)).filter(Boolean))];
const signOf=d=>{const s=d.data;return d.type==='reimb'?s.sign:d.type==='petty'?s.petty.sg.a:d.type==='barang'?s.barang.sg.a:d.type==='bayar'?s.bayar.sg:d.type==='tunj'?s.tunj.sg.pm:(s.rsg=s.rsg||{img:1})};
const due=d=>d.type==='tunj'&&d.status==='draf'&&d.data.tunj.rows.length?7-Math.max(...d.data.tunj.rows.map(r=>gap(r.date,TODAY)),0):null;

/* data-privat.json: tim, kode proyek, dan nama penanda tangan. Hanya melengkapi yang kosong. */
const kunciKode=c=>String(c||'').trim().toLowerCase();
const urutKode=()=>{const no=c=>{const m=String(c).match(/^(\d+)\./);return m?+m[1]:0};db.projects.sort((a,b)=>(b.aktif?1:0)-(a.aktif?1:0)||no(b.code)-no(a.code)||String(a.code).localeCompare(b.code))};
function tambahProyek(L,aktif){let n=0;(L||[]).forEach(p=>{if(!p||!p.code||!p.name&&!p.company)return;const x=db.projects.find(q=>kunciKode(q.code)===kunciKode(p.code));if(x){['company','name','pic','client'].forEach(k=>{if(!x[k]&&p[k])x[k]=String(p[k])});if(aktif)x.aktif=true;return}n++;db.projects.push({id:p.id&&!db.projects.some(q=>q.id===p.id)?p.id:uid(),code:String(p.code).trim(),company:p.company||'',pic:p.pic||'',name:p.name||'',client:p.client||'',...(aktif?{aktif:true}:{})})});urutKode();return n}
function tambahTim(L){let n=0;(L||[]).forEach(s=>{const[a,b]=typeof s==='string'?s.split(';'):[s.nama,s.jabatan],nama=String(a||'').trim();if(!nama||db.staff.some(x=>x.nama===nama))return;n++;db.staff.push({nama,jabatan:String(b||'').trim()})});return n}
function pakaiPrivat(j){tambahTim(j.staff);tambahProyek(j.projects,true);if(j.master){tambahProyek(j.master.rows);if(!db.master.url)db.master.url=j.master.url||'';if(!db.master.suffix)db.master.suffix=j.master.suffix||''}
 if(j.alias)db.alias={...j.alias,...db.alias};if(!db.tpl.length&&Array.isArray(j.tpl))db.tpl=clone(j.tpl);const i=j.isi||{},isi=(o,k,v)=>{if(!o[k]&&v)o[k]=String(v)};
 isi(db.me,'nama',i.nama);isi(db.me,'jabatan',i.jabatan);isi(db.isi,'posisiPetty',i['petty.posisi']);isi(db.isi,'dir',i['petty.dir']);isi(db.isi,'gm',i['barang.gm']);isi(db.isi,'lead',i['tunj.lead']);isi(db.isi,'mgr',i['tunj.mgr']);isi(db.isi,'fin',i['sign.fin'])}
/* data dari generator versi lama di browser yang sama */
function pindahLama(){let o;try{o=JSON.parse(localStorage.getItem('reimb_v1'))}catch(e){}if(!o||typeof o!=='object')return 0;
 pakaiPrivat({staff:o.staff,projects:o.projects,master:o.master,alias:o.alias,tpl:o.tpl,isi:{nama:o.nama,jabatan:o.jabatan,'petty.posisi':o.petty?.posisi,'petty.dir':o.petty?.dir,'barang.gm':o.barang?.gm,'tunj.lead':o.tunj?.lead,'tunj.mgr':o.tunj?.mgr,'sign.fin':o.sign?.fin}});
 let n=0;const buat=(t,fn)=>{const d=blank(t);fn(d.data);d.date=tanggal(d);db.docs.push(d);kotor.add(d.id);n++},pid=L=>L.map(r=>({...r,id:r.id||uid(),pid:(db.projects.find(p=>kunciKode(p.code)===kunciKode((o.projects||[]).find(q=>q.id===r.pid)?.code))||{}).id||''}));
 if(o.entries?.length)buat('reimb',s=>s.entries=pid(o.entries));if(o.petty?.rows?.length)buat('petty',s=>Object.assign(s.petty,{rows:pid(o.petty.rows),detail:o.petty.detail||'',tgl:o.petty.tgl||TODAY}));if(o.report?.rows?.length)buat('report',s=>Object.assign(s.report,{rows:pid(o.report.rows),kegiatan:o.report.kegiatan||'',masuk:+o.report.masuk||0}));if(o.barang?.rows?.length)buat('barang',s=>Object.assign(s.barang,{rows:o.barang.rows.map(r=>({...r,id:r.id||uid()})),detail:o.barang.detail||[''],tgl:o.barang.tgl||TODAY}));
 return n}

/* cadangan ke satu berkas, termasuk foto */
async function buatCadangan(foto=true){const F={};if(foto)for(const k of await Simpan.foto.kunci())F[k]=await Simpan.foto.get(k);const {g,queue,alat,inbox,...x}=db;return{jenis:'cadangan-form-keuangan',versi:1,dibuat:new Date().toISOString(),data:{...x,g:{...g,url:'',key:'',on:false}},foto:F}}
async function bukaBerkas(j){if(j.jenis==='data-privat'){pakaiPrivat(j);await Simpan.tulis();return'Data tim dan proyek dimuat'}
 if(j.jenis!=='cadangan-form-keuangan'||!j.data||!Array.isArray(j.data.docs))throw new Error('Berkas ini bukan cadangan atau data-privat.json');
 for(const[k,v]of Object.entries(j.foto||{}))if(/^data:(image\/|application\/pdf)/.test(v)){await Simpan.foto.put(k,v);FOTO.delete(k)}
 const D=j.data,peta={};(D.projects||[]).forEach(p=>{tambahProyek([p],p.aktif);const x=db.projects.find(q=>kunciKode(q.code)===kunciKode(p.code));if(x)peta[p.id]=x.id});tambahTim(D.staff);
 ['nama','jabatan','sign'].forEach(k=>{if(!db.me[k]&&D.me?.[k])db.me[k]=D.me[k]});Object.entries(D.isi||{}).forEach(([k,v])=>{if(!db.isi[k])db.isi[k]=v});db.paraf={...D.paraf,...db.paraf};db.alias={...D.alias,...db.alias};if(!db.tpl.length)db.tpl=D.tpl||[];if(!db.master.url)db.master={...db.master,...D.master};
 let n=0;D.docs.forEach(d=>{if(!T[d.type]||!d.data)return;const L=d.type==='reimb'?d.data.entries:['petty','report'].includes(d.type)?d.data[d.type].rows:[];L.forEach(r=>{if(peta[r.pid])r.pid=peta[r.pid]});const i=db.docs.findIndex(x=>x.id===d.id);if(i<0){db.docs.push(d);n++}else if(d.up>db.docs[i].up){db.docs[i]=d;n++}else return;kotor.add(d.id)});
 await Simpan.tulis();return`${n} dokumen dipulihkan`}
