/* Disalin dari generator versi lama. Jangan diubah: format dokumen terkunci. */
const MesinLama=(()=>{
let S=null,host=null,LOGO="",ukur=null;
const $=s=>s==="#formdoc"?host:null,PW=277,PH=189,ps=x=>x,sigSrc=o=>o.img,sigProc=null,drag=()=>{},tab="",zoom={value:1},setZoom=()=>{};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),fmt=n=>(+n||0).toLocaleString("en-US");
const PHDR=()=>S.doc==="tunj"?15:0,pos=(p,i)=>smartPos()[i];
const document={querySelectorAll:()=>[],createElement:t=>self.document.createElement(t)};
function proofGroups(){if(S.doc!=="tunj")return[{label:"",idx:S.proofs.map((_,i)=>i)}];const m=new Map();S.proofs.forEach((p,i)=>{const k=p.tag||"";if(!m.has(k))m.set(k,[]);m.get(k).push(i)});return[...m.entries()].sort((a,b)=>(a[0]||"9999").localeCompare(b[0]||"9999")).map(([k,idx])=>({label:k?hariTgl(k):"",idx}))}
const BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmtDate=s=>{if(!s)return'';const[y,m,d]=s.split('-');return`${+d} ${BULAN[m-1]} ${y}`};
const dShort=d=>{if(!d)return'';const[y,m,x]=d.split('-');return`${+x}-${MON[m-1]}-${y.slice(2)}`};
const byDate=(a,b)=>a.date<b.date?-1:a.date>b.date?1:0;
const projOf=id=>S.projects.find(x=>x.id===id)||{company:'',pic:'',name:'',code:''};
const ea=(p,t)=>(!p||/undefined|-1|NaN/.test(p))?'':` data-e="${p}"${t?` data-et="${t}"`:''}`;
const rp=n=>`<div class="rp"><span>Rp</span><span>${fmt(n)}</span></div>`;
const rpe=(n,p)=>`<div class="rp"><span>Rp</span><span${ea(p,'num')}>${fmt(n)}</span></div>`;
const acc=n=>`<div class="rp"><span>Rp</span><span>${fmt(n)}</span></div>`;
const nrm=s=>String(s??'').replace(/\s+/g,' ').trim();
const nkey=s=>nrm(s).toLowerCase();
const kop=()=>{const c=S.petty.co;return`<div class="pk"><img class="lg" src="${ps(S.logoL||LOGO)}"><div class="n"${ea('petty.co.0')}>${esc(c[0])}</div><div class="s"${ea('petty.co.1')}>${esc(c[1])}</div><div class="a"${ea('petty.co.2')}>${esc(c[2])}</div></div>`};
const hariTgl=s=>{if(!s)return'';const d=new Date(s+'T00:00');return isNaN(d)?s:`${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`};
const pkey=nm=>nkey(nm).replace(/[^a-z0-9]+/g,'_')||'x';
const jamFmt=v=>{v=nrm(v);if(!v)return'';if(/wib|wita|wit/i.test(v))return v;return/^\d{1,2}([.:]\d{2})?$/.test(v)?v.replace(':','.')+' WIB':v};
const isWE=d=>{const x=new Date(d+'T00:00');return x.getDay()===0||x.getDay()===6};
const shortLink=u=>{const t=String(u||'').replace(/^https?:\/\/(www\.)?/,'');return t.length>42?t.slice(0,40)+'…':t};
const PRESETS={asli:null,tinggi:[300,.92],sedang:[220,.85],hemat:[150,.75]};
const GAP=4,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const SM=7,SG=6;
const GM=()=>S.mode==='auto'&&S.gridMax!==false,SMD=()=>S.mode==='smart'||GM();
const pageMeta=k=>{smartPos();return smMeta[k]||{label:'',first:k===1}};
const K=96/25.4;
const clus=(arr,tol)=>{arr=[...arr].sort((a,b)=>a-b);const o=[];let g=[arr[0]];for(let i=1;i<arr.length;i++){if(arr[i]-g[g.length-1]<=tol)g.push(arr[i]);else{o.push(g.reduce((a,b)=>a+b)/g.length);g=[arr[i]]}}o.push(g.reduce((a,b)=>a+b)/g.length);return o};
const nearest=(a,v)=>{let b=0,d=1e9;a.forEach((x,i)=>{const e=Math.abs(x-v);if(e<d){d=e;b=i}});return b};
const nat=(a,v)=>{let i=0;while(i<a.length-2&&v>=a[i+1])i++;return[i,Math.round(Math.max(0,v-a[i])*K*9525)]};
const frac=(a,v)=>{let i=0;while(i<a.length-2&&v>=a[i+1])i++;return Math.max(0,i+(v-a[i])/(a[i+1]-a[i]))};
const hex=c=>{const m=(c||'').match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(',').map(x=>parseFloat(x));if(p.length>3&&p[3]===0)return null;return'FF'+p.slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase()};
const colW=px=>px<=12?Math.max(.1,px/12):(px-5)/7;
const PG={paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,margins:{left:.39,right:.39,top:.39,bottom:.39,header:.1,footer:.1},horizontalCentered:true};
let smKey='',smVal=[],smMeta=[];
function renderReimb(){
 const es=[...S.entries].sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);let total=0;
 const days=[];es.forEach(e=>{const g=days[days.length-1];if(g&&g.date===e.date)g.es.push(e);else days.push({date:e.date,es:[e]})});
 const rows=days.map((g,n)=>{
  const ents=g.es.map(e=>({e,p:S.projects.find(x=>x.id===e.pid)||{company:'',pic:'',name:'',code:''},it:e.items.length?e.items:[{t:'',d:'',a:0}]})),span=ents.reduce((a,q)=>a+q.it.length,0);let first=true;
  return'<tbody>'+ents.map(({e,p,it})=>it.map((x,j)=>{total+=+x.a||0;
   const dh=first?`<td rowspan="${span}">${n+1}</td><td rowspan="${span}">${fmtDate(g.date)}</td>`:'';first=false;
   const head=j?'':`${dh}<td rowspan="${it.length}"${ea('projects.'+S.projects.indexOf(p)+'.company')}>${esc(p.company)}</td><td rowspan="${it.length}"${ea('projects.'+S.projects.indexOf(p)+'.pic')}>${esc(p.pic)}</td><td rowspan="${it.length}"${ea('projects.'+S.projects.indexOf(p)+'.name')}>${esc(p.name)}</td><td rowspan="${it.length}"${ea('projects.'+S.projects.indexOf(p)+'.code')}>${esc(p.code)}</td><td rowspan="${it.length}"${ea('entries.'+S.entries.indexOf(e)+'.pem')}>${esc(e.pem)}</td><td rowspan="${it.length}"${ea('entries.'+S.entries.indexOf(e)+'.hasil')}>${esc(e.hasil)}</td>`;
   return`<tr>${head}<td class="u"${e.items.length?ea('entries.'+S.entries.indexOf(e)+'.items.'+j,'uraian'):''}>${x.t?`<b>${esc(x.t)}</b>`:''}${x.d?` : ${esc(x.d)}`:''}</td><td class="a">${e.items.length?rpe(x.a,'entries.'+S.entries.indexOf(e)+'.items.'+j+'.a'):rp(x.a)}</td></tr>`}).join('')).join('')+'</tbody>'}).join('');
 const s=S.sign;
 $('#formdoc').innerHTML=`
 <div class="head"><img src="${ps(S.logoL||LOGO)}"><div class="t"${ea('title','lines')}>${S.title.map(esc).join('<br>')}</div><img src="${ps(S.logoR||LOGO)}"></div>
 <div class="meta"><span>Nama</span><span>: <u${ea('nama')}>${esc(S.nama)}</u></span><span>Jabatan</span><span>: <u${ea('jabatan')}>${esc(S.jabatan)}</u></span></div>
 <table class="f"><colgroup><col style="width:3%"><col style="width:8%"><col style="width:9%"><col style="width:5%"><col style="width:10%"><col style="width:7%"><col style="width:11%"><col style="width:10%"><col style="width:26%"><col style="width:11%"></colgroup>
 <thead><tr><th>No</th><th>Tanggal</th><th>Nama Perusahaan</th><th>PIC Klien</th><th>Nama Projek</th><th>Kode Projek</th><th>Pembahasan</th><th>Hasil Kegiatan</th><th>Uraian Transaksi</th><th>Jumlah</th></tr></thead>
 ${rows}<tfoot><tr><td colspan="9">TOTAL</td><td class="a">${rp(total)}</td></tr></tfoot></table>
 <div class="signwrap"><table class="sign" style="width:${s.w}mm"><tr><th>Diajukan Oleh</th><th>Finance</th></tr>
 <tr><td style="height:${s.h}mm">${s.img?`<div class="sg" id="sg" style="width:${s.size}mm;transform:translate(-50%,-50%) translate(${s.dx}mm,${s.dy}mm)"><img src="${ps((s.rm!==false&&sigProc)||s.img)}"><i class="hnd"></i></div>`:''}<div class="nm">${esc(S.nama)}</div></td><td><div class="nm"${ea('sign.fin')}>${esc(s.fin)}</div></td></tr></table></div>`;
 const sg=$('#sg');if(sg){
  const k=()=>$('#formdoc').getBoundingClientRect().width/PW;
  const sync=()=>{if(tab==='ttd')renderPanel()};
  drag(sg,()=>({k:k(),dx:s.dx,dy:s.dy}),(o,x,y)=>{s.dx=+(o.dx+x).toFixed(1);s.dy=+(o.dy+y).toFixed(1);sg.style.transform=`translate(-50%,-50%) translate(${s.dx}mm,${s.dy}mm)`},sync);
  drag(sg.querySelector('.hnd'),()=>({k:k(),w:s.size}),(o,x)=>{s.size=+Math.max(8,o.w+x*2).toFixed(1);sg.style.width=s.size+'mm'},sync);
 }
}
function renderPetty(){
 const P=S.petty,rows=[...P.rows].sort(byDate);let tot=0;
 const body=rows.map((e,n)=>{const p=projOf(e.pid),it=e.items.length?e.items:[{jenis:'',qty:'',harga:0}],k=it.length;
  return'<tbody>'+it.map((x,j)=>{const jm=(+x.qty||0)*(+x.harga||0);tot+=jm;
   return`<tr class="r">${j?'':`<td rowspan="${k}">${n+1}</td><td rowspan="${k}">${dShort(e.date)}</td><td rowspan="${k}">${esc(p.company)}</td><td rowspan="${k}">${esc(p.code)}</td><td rowspan="${k}"${ea('petty.rows.'+S.petty.rows.indexOf(e)+'.desc')}>${esc(e.desc)}</td><td rowspan="${k}" class="l"${ea('petty.rows.'+S.petty.rows.indexOf(e)+'.people','ml')}>${esc(e.people)}</td>`}<td${e.items.length?ea('petty.rows.'+S.petty.rows.indexOf(e)+'.items.'+j+'.jenis'):''}>${esc(x.jenis)}</td><td${e.items.length?ea('petty.rows.'+S.petty.rows.indexOf(e)+'.items.'+j+'.qty','num'):''}>${x.qty}</td><td${e.items.length?ea('petty.rows.'+S.petty.rows.indexOf(e)+'.items.'+j+'.harga','num'):''}>Rp${fmt(x.harga)}</td><td>Rp${fmt(jm)}</td></tr>`}).join('')+'</tbody>'}).join('');
 const sgd=k=>{const o=P.sg[k];return o.img?`<div class="sg" data-k="${k}" style="width:${o.size}mm;transform:translate(-50%,-50%) translate(${o.dx}mm,${o.dy}mm)"><img src="${sigSrc(o)}"><i class="hnd"></i></div>`:''};
 const tgl=P.tgl||new Date().toISOString().slice(0,10);
 $('#formdoc').innerHTML=`
 ${kop()}
 <div class="ptit"${ea('petty.judul')}>${esc(P.judul)}</div>
 <div class="mr"><span>Nama :</span><div class="gv"${ea('nama')}>${esc(S.nama)}</div></div><div class="mr"><span>Posisi :</span><div class="gv"${ea('petty.posisi')}>${esc(P.posisi)}</div></div><div class="mr"><span>Detail Kebutuhan :</span><div class="gv"${ea('petty.detail')}>${esc(P.detail)}</div></div>
 <div class="pl">LIST KEBUTUHAN ENTERTAIN</div>
 <table class="p2"><colgroup><col style="width:4%"><col style="width:8%"><col style="width:11%"><col style="width:9%"><col style="width:18%"><col style="width:19%"><col style="width:10%"><col style="width:4.5%"><col style="width:8.5%"><col style="width:8%"></colgroup>
 <thead><tr><th>No</th><th>Tanggal</th><th>Nama Perusahan</th><th>Kode Projek</th><th>Deskripsi Kegiatan</th><th>Nama Yang Terlibat Kegiatan</th><th>Jenis Konsumsi</th><th>Qty</th><th>Estimasi Harga</th><th>Jumlah</th></tr></thead>
 ${body}<tfoot><tr class="tot"><td colspan="9">TOTAL</td><td>Rp${fmt(tot)}</td></tr></tfoot></table>
 <div class="pbk"><div class="pdt">${esc(P.kota)}, ${fmtDate(tgl)}</div>
 <div class="psg"><table class="ps"><colgroup><col style="width:32%"><col style="width:36%"><col style="width:32%"></colgroup>
 <tr><th rowspan="2">Diajukan Oleh</th><th>Mengetahui</th><th rowspan="2">Finance</th></tr><tr><th>(Direktur)</th></tr>
 <tr><td class="sa">${sgd('a')}</td><td class="sa">${sgd('b')}</td><td class="sa">${sgd('c')}</td></tr>
 <tr><td class="nm"${ea('nama')}>${esc(S.nama)}</td><td class="nm"${ea('petty.dir')}>${esc(P.dir)}</td><td class="nm"${ea('petty.fin')}>${esc(P.fin)}</td></tr></table></div></div>
 ${P.note.some(x=>String(x).trim())?`<div class="pn">${P.note.map(l=>`<div>${esc(l)}</div>`).join('')}</div>`:''}`;
 document.querySelectorAll('#formdoc .sg[data-k]').forEach(el=>{const o=P.sg[el.dataset.k],k=()=>$('#formdoc').getBoundingClientRect().width/PW,sync=()=>{if(tab==='psign')renderPanel()};
  drag(el,()=>({k:k(),dx:o.dx,dy:o.dy}),(q,x,y)=>{o.dx=+(q.dx+x).toFixed(1);o.dy=+(q.dy+y).toFixed(1);el.style.transform=`translate(-50%,-50%) translate(${o.dx}mm,${o.dy}mm)`},sync);
  drag(el.querySelector('.hnd'),()=>({k:k(),w:o.size}),(q,x)=>{o.size=+Math.max(8,q.w+x*2).toFixed(1);el.style.width=o.size+'mm'},sync)});
}
function renderReport(){
 const R=S.report,rows=[...R.rows].sort(byDate);let total=0;
 const body=rows.map((e,n)=>{const p=projOf(e.pid),ls=[];
  e.groups.forEach(g=>g.lines.forEach((l,i)=>ls.push({g,l,first:!i,span:g.lines.length,li:i,gi:e.groups.indexOf(g)})));
  if(!ls.length)ls.push({g:{name:''},l:{t:'',a:0},first:true,span:1});const k=ls.length;
  return'<tbody>'+ls.map((q,j)=>{total+=+q.l.a||0;
   return`<tr class="u">${j?'':`<td rowspan="${k}">${n+1}</td><td rowspan="${k}">${dShort(e.date)}</td><td rowspan="${k}">${esc(p.company)}</td><td rowspan="${k}">${esc(p.code)}</td><td rowspan="${k}">${esc(p.name)}</td><td rowspan="${k}" class="l"${ea('report.rows.'+S.report.rows.indexOf(e)+'.people','ml')}>${esc(e.people)}</td><td rowspan="${k}"${ea('report.rows.'+S.report.rows.indexOf(e)+'.pem')}>${esc(e.pem)}</td><td rowspan="${k}" class="l"${ea('report.rows.'+S.report.rows.indexOf(e)+'.hasil','ml')}>${esc(e.hasil)}</td>`}${q.first?`<td rowspan="${q.span}"${ea('report.rows.'+S.report.rows.indexOf(e)+'.groups.'+q.gi+'.name')}>${esc(q.g.name)}</td>`:''}<td class="l"${ea('report.rows.'+S.report.rows.indexOf(e)+'.groups.'+q.gi+'.lines.'+q.li+'.t')}>${esc(q.l.t)}</td><td class="a">${rpe(q.l.a,'report.rows.'+S.report.rows.indexOf(e)+'.groups.'+q.gi+'.lines.'+q.li+'.a')}</td></tr>`}).join('')+'</tbody>'}).join('');
 const W=[3,6.4,6.4,7,11,9.5,9,17,8.7,14,8];
 $('#formdoc').innerHTML=`
 ${kop()}<div class="ptit"${ea('report.judul')}>${esc(R.judul)}</div>
 <div class="rm"><span>Nama</span><span>:</span><span${ea('nama')}>${esc(S.nama)}</span><span>Posisi</span><span>:</span><span${ea('report.posisi')}>${esc(R.posisi)}</span><span>Kegiatan</span><span>:</span><span${ea('report.kegiatan')}>${esc(R.kegiatan)}</span></div>
 <div class="rl">RINCIAN PETTYCASH</div>
 <table class="rs"><colgroup><col style="width:21%"><col style="width:40%"><col style="width:39%"></colgroup><tr><td>No</td><td>Uraian</td><td>Saldo</td></tr>
 <tr><td style="text-align:center">1</td><td>Pemasukan</td><td>${rpe(R.masuk,'report.masuk')}</td></tr><tr><td style="text-align:center">2</td><td>Pengeluaran</td><td>${acc(total)}</td></tr>
 <tr><td colspan="2" style="text-align:center">SISA SALDO</td><td class="g">${acc((+R.masuk||0)-total)}</td></tr></table>
 <div class="rl" style="margin-top:6mm;break-after:avoid">RINCIAN PENGELUARAN</div>
 <table class="rx"><colgroup>${W.map(w=>`<col style="width:${w}%">`).join('')}</colgroup>
 <thead><tr><th>No</th><th>Tanggal</th><th>Nama Perusahaan</th><th>Kode Projek</th><th>Nama Projek</th><th>Nama yang terlibat kegiatan</th><th>Pembahasan</th><th>Hasil Kegiatan</th><th>Pembelian/Item</th><th>Transaksi</th><th>Total</th></tr></thead>
 ${body}<tfoot><tr><td colspan="10" class="y">SUB TOTAL</td><td class="y a">${acc(total)}</td></tr></tfoot></table>
 ${R.note.some(x=>String(x).trim())?`<div style="margin-top:6mm;font-size:9pt;break-inside:avoid"><div class="rm"><b>Note</b><b>:</b><b>${esc(R.note[0]||'')}</b></div>${R.note.slice(1).map((l,i)=>`<div class="rm"><span></span><span></span>${i?`<span>${esc(l)}</span>`:`<b>${esc(l)}</b>`}</div>`).join('')}</div>`:''}`;
}
function renderBarang(){
 const B=S.barang,ph='(……………………)';let tot=0;
 const rows=B.rows.map((e,n)=>{const jm=(+e.qty||0)*(+e.harga||0);tot+=jm;
  return`<tr><td>${n+1}</td><td class="l"${ea('barang.rows.'+n+'.nama')}>${esc(e.nama)}</td><td${ea('barang.rows.'+n+'.kode')}>${esc(e.kode)}</td><td class="l"${ea('barang.rows.'+n+'.desc')}>${esc(e.desc)}</td><td${ea('barang.rows.'+n+'.qty','num')}>${esc(e.qty)}</td><td class="a">${rpe(e.harga,'barang.rows.'+n+'.harga')}</td><td class="a">${acc(jm)}</td><td>${e.link?`<a href="${esc(e.link)}">${esc(shortLink(e.link))}</a>`:''}</td></tr>`}).join('');
 const blank=Array.from({length:Math.max(0,(+B.minrows||0)-B.rows.length)},(_,i)=>`<tr><td>${B.rows.length+i+1}</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('');
 const sgd=k=>{const o=B.sg[k];return o.img?`<div class="sg" data-k="${k}" style="width:${o.size}mm;transform:translate(-50%,-50%) translate(${o.dx}mm,${o.dy}mm)"><img src="${sigSrc(o)}"><i class="hnd"></i></div>`:''};
 const nm=v=>v?`(${esc(v)})`:ph;
 const tgl=B.tgl||new Date().toISOString().slice(0,10);
 const c=S.petty.co;
 $('#formdoc').innerHTML=`
 <div class="bk"><img class="lg" src="${ps(S.logoL||LOGO)}"><div class="n">${esc(c[0])}</div><div class="s">${esc(c[1])}</div><div class="a">${esc(c[2])}</div></div>
 <div class="btit"${ea('barang.judul')}>${esc(B.judul)}</div>
 <div class="bm"><span>Nama</span><span>:</span><div class="v"${ea('nama')}>${esc(S.nama)}</div><span>Posisi</span><span>:</span><div class="v"${ea('barang.posisi')}>${esc(B.posisi)}</div><span>Detail Kebutuhan</span><span>:</span><div>${B.detail.map((l,i)=>`<div class="v"${ea('barang.detail.'+i)}>${esc(l)}</div>`).join('')}</div></div>
 <div class="blist">LIST KEBUTUHAN</div>
 <table class="bt"><colgroup><col style="width:4%"><col style="width:21%"><col style="width:10%"><col style="width:23%"><col style="width:5%"><col style="width:12%"><col style="width:12%"><col style="width:13%"></colgroup>
 <thead><tr><th>No</th><th>Nama Barang</th><th>Kode Projek</th><th>Deskripsi</th><th>Qty</th><th>Estimasi Harga</th><th>Jumlah</th><th>Link Rekomendasi<br><span style="font-weight:400;font-size:7.5pt">[via e-commerce]</span></th></tr></thead>
 <tbody>${rows}${blank}</tbody><tfoot><tr><td colspan="6" class="tl">TOTAL</td><td class="a">${acc(tot)}</td><td></td></tr></tfoot></table>
 <div class="bbk"><div class="bdt">${esc(B.kota)}, ${fmtDate(tgl)}</div>
 <table class="bs"><colgroup><col style="width:25%"><col style="width:25%"><col style="width:25%"><col style="width:25%"></colgroup>
 <tr><th>Diajukan Oleh</th><th>Persetujuan<small>(PM/Leader Dept.)</small></th><th>Mengetahui<small>(General Manager)</small></th><th>Finance</th></tr>
 <tr>${['a','b','c','d'].map(k=>`<td class="sa">${sgd(k)}</td>`).join('')}</tr>
 <tr><td class="nm"${ea('nama','paren')}>${nm(S.nama)}</td><td class="nm"${B.pm?ea('barang.pm','paren'):''}>${nm(B.pm)}</td><td class="nm"${B.gm?ea('barang.gm','paren'):''}>${nm(B.gm)}</td><td class="nm"${B.fin?ea('barang.fin','paren'):''}>${nm(B.fin)}</td></tr></table></div>
 ${B.note.some(x=>String(x).trim())?`<div class="bn"><div><b>* NOTE</b></div>${B.note.map(l=>`<div>${esc(l)}</div>`).join('')}</div>`:''}`;
 document.querySelectorAll('#formdoc .sg[data-k]').forEach(el=>{const o=B.sg[el.dataset.k],k=()=>$('#formdoc').getBoundingClientRect().width/PW,sync=()=>{if(tab==='bsign')renderPanel()};
  drag(el,()=>({k:k(),dx:o.dx,dy:o.dy}),(q,x,y)=>{o.dx=+(q.dx+x).toFixed(1);o.dy=+(q.dy+y).toFixed(1);el.style.transform=`translate(-50%,-50%) translate(${o.dx}mm,${o.dy}mm)`},sync);
  drag(el.querySelector('.hnd'),()=>({k:k(),w:o.size}),(q,x)=>{o.size=+Math.max(8,q.w+x*2).toFixed(1);el.style.width=o.size+'mm'},sync)});
}
function shrink(src,maxPx,q,png){return new Promise(r=>{const im=new Image();im.onload=()=>{
 const k=Math.min(1,maxPx/Math.max(im.width,im.height));if(k>=.98)return r(src);
 const w=Math.max(1,Math.round(im.width*k)),h=Math.max(1,Math.round(im.height*k)),mk=(a,b)=>{const c=document.createElement('canvas');c.width=a;c.height=b;const x=c.getContext('2d');x.imageSmoothingQuality='high';return[c,x]};
 let[c,x]=mk(im.width,im.height);if(!png){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(im,0,0);
 while((c.width>>1)>=w&&(c.height>>1)>=h){const[n,y]=mk(c.width>>1,c.height>>1);y.drawImage(c,0,0,n.width,n.height);c=n}
 if(c.width!==w||c.height!==h){const[n,y]=mk(w,h);y.drawImage(c,0,0,w,h);c=n}
 if(png)return r(c.toDataURL('image/png'));
 const j=c.toDataURL('image/jpeg',q),pn=c.toDataURL('image/png');r(pn.length<=j.length*1.5?pn:j)};im.onerror=()=>r(src);im.src=src})}
function shelf(items,s){
 const rows=[];let cur={it:[],w:0,h:0};
 for(const it of items){const w=it.w*s,h=w/it.ar;if(w>PW+.01||h>PH+.01)return null;
  if(cur.it.length&&cur.w+GAP+w>PW){rows.push(cur);cur={it:[],w:0,h:0}}
  cur.w+=(cur.it.length?GAP:0)+w;cur.h=Math.max(cur.h,h);cur.it.push({it,w,h})}
 rows.push(cur);const H=rows.reduce((a,r)=>a+r.h,0)+GAP*(rows.length-1);return H>PH+.01?null:{rows,H}}
function placePage(items,fill){
 let lo=.01,hi=6;
 for(let k=0;k<30;k++){const m=(lo+hi)/2;shelf(items,m)?lo=m:hi=m}
 const L=shelf(items,fill?lo:Math.min(1,lo))||shelf(items,lo);let y=(PH-L.H)/2;
 for(const r of L.rows){let x=(PW-r.w)/2;for(const q of r.it){Object.assign(q.it.p,{x:+x.toFixed(1),y:+(y+(r.h-q.h)/2).toFixed(1),w:+q.w.toFixed(1)});x+=q.w+GAP}y+=r.h+GAP}}
function smShelf(its,s,W,H,g){
 const rows=[];let cur={it:[],w:0,h:0};
 for(const it of its){const w=it.w0*s,h=it.h0*s;if(w>W+.01||h>H+.01)return null;
  if(cur.it.length&&cur.w+g+w>W){rows.push(cur);cur={it:[],w:0,h:0}}
  cur.w+=(cur.it.length?g:0)+w;cur.h=Math.max(cur.h,h);cur.it.push({it,w,h})}
 rows.push(cur);const T=rows.reduce((a,r)=>a+r.h,0)+g*(rows.length-1);return T>H+.01?null:rows}
function smFit(its,H){let lo=.001,hi=20;const W=PW-2*SM;for(let k=0;k<40;k++){const m=(lo+hi)/2;smShelf(its,m,W,H,SG)?lo=m:hi=m}return lo}
function smChunks(n,P){const o=[],b=Math.floor(n/P),r=n%P;let i=0;for(let k=0;k<P;k++){const c=b+(k<r?1:0);o.push([i,i+c]);i+=c}return o}
function smLayout(its,AH,Y0){
 const N=its.length,W=PW-2*SM,H=AH-2*SM,out=new Array(N);if(!N)return{out,pages:0};
 if(GM()&&!S.smartGrid){ /* Grid + maksimalkan ruang: tiap baris dibuat selebar halaman (rasio tetap), lalu semua baris dimuat ke tinggi halaman */
  const C=Math.max(1,+S.cols||1),R=Math.max(1,+S.rows||1),per=C*R,g=SG,pgs=Math.ceil(N/per);
  for(let pi=0;pi<pgs;pi++){const rows=[];for(let r=pi*per;r<Math.min(N,(pi+1)*per);r+=C)rows.push(its.slice(r,Math.min(N,r+C)).map((q,k)=>({q,i:r+k,ar:q.w0/q.h0})));
   let hs=rows.map(r=>(W-g*(r.length-1))/r.reduce((t,x)=>t+x.ar,0));
   const full=hs.filter((h,k)=>rows[k].length===C);if(full.length)hs=hs.map(h=>Math.min(h,Math.min(...full)));
   const tot=hs.reduce((t,h)=>t+h,0)+g*(rows.length-1),k=Math.min(1,H/tot);hs=hs.map(h=>h*k);
   const T=hs.reduce((t,h)=>t+h,0),gy=(AH-T)/(rows.length+1);let y=Y0+gy;const A=[];let areaA=0;
   rows.forEach((r,ri)=>{const ws=r.map(x=>x.ar*hs[ri]),wr=ws.reduce((t,w)=>t+w,0),gx=(PW-wr)/(r.length+1);let x=gx;
    r.forEach((o,j)=>{A.push({i:o.i,x:+x.toFixed(1),y:+y.toFixed(1),w:+ws[j].toFixed(1)});areaA+=ws[j]*hs[ri];x+=ws[j]+gx});y+=hs[ri]+gy});
   /* kandidat B: tiap gambar sebesar mungkin di selnya; dipakai bila totalnya lebih luas */
   const cw=(W-g*(C-1))/C,ch=(H-g*(rows.length-1))/rows.length,B=[];let areaB=0;
   rows.forEach((r,ri)=>r.forEach((o,j)=>{const w=Math.min(cw,ch*o.ar),h=w/o.ar;areaB+=w*h;B.push({i:o.i,x:+(SM+j*(cw+g)+(cw-w)/2).toFixed(1),y:+(Y0+SM+ri*(ch+g)+(ch-h)/2).toFixed(1),w:+w.toFixed(1)})}));
   (areaB>areaA?B:A).forEach(o=>{out[o.i]={pg:pi,x:o.x,y:o.y,w:o.w}})}
  return{out,pages:pgs}}
 if(S.smartGrid||GM()){
  const C=Math.max(1,+S.cols||1),R=Math.max(1,+S.rows||1),per=C*R,g=SG,pages=[];
  for(let a=0;a<N;a+=per){const rows=[];for(let r=a;r<Math.min(N,a+per);r+=C)rows.push(its.slice(r,Math.min(N,r+C)).map((q,k)=>({q,i:r+k})));pages.push(rows)}
  let sc=1e9;
  pages.forEach(rows=>{rows.forEach(r=>{sc=Math.min(sc,(W-g*(r.length-1))/r.reduce((q,x)=>q+x.q.w0,0))});
   sc=Math.min(sc,(H-g*(rows.length-1))/rows.reduce((q,r)=>q+Math.max(...r.map(x=>x.q.h0)),0))});
  sc*=.94;
  pages.forEach((rows,pi)=>{const hs=rows.map(r=>Math.max(...r.map(x=>x.q.h0*sc))),gy=(AH-hs.reduce((q,x)=>q+x,0))/(rows.length+1);let y=Y0+gy;
   rows.forEach((r,ri)=>{const wr=r.reduce((q,x)=>q+x.q.w0*sc,0),gx=(PW-wr)/(r.length+1);let x=gx;
    r.forEach(o=>{const w=o.q.w0*sc,h=o.q.h0*sc;out[o.i]={pg:pi,x:+x.toFixed(1),y:+(y+(hs[ri]-h)/2).toFixed(1),w:+w.toFixed(1)};x+=w+gx});y+=hs[ri]+gy})});
  return{out,pages:pages.length}}
 const minW=+S.minW||80;let pick=null;
 for(let P=1;P<=N;P++){
  const ch=smChunks(N,P),fit=ch.map(([a,b])=>smFit(its.slice(a,b),H)),
   mw=Math.min(...ch.map(([a,b],i)=>Math.min(...its.slice(a,b).map(t=>t.w0*fit[i]))));
  if(!pick||mw>pick.mw+.01)pick={P,ch,fit,mw};
  if(mw>=minW){pick={P,ch,fit,mw};break}}
 pick.ch.forEach(([a,b],gi)=>{
  const sub=its.slice(a,b),sFit=pick.fit[gi],mn=Math.min(...sub.map(t=>t.w0));
  /* pakai ~90% ukuran maksimum (tetap >= lebar minimum) agar sisa ruang menjadi jarak */
  let sc=Math.min(sFit,Math.max(.9*sFit,minW/mn)),rows=smShelf(sub,sc,W,H,SG);if(!rows){sc=sFit;rows=smShelf(sub,sc,W,H,SG)}
  const totH=rows.reduce((q,r)=>q+r.h,0),gy=(AH-totH)/(rows.length+1);let y=Y0+gy,idx=a;
  rows.forEach(r=>{const wr=r.it.reduce((q,t)=>q+t.w,0),gx=(PW-wr)/(r.it.length+1);let x=gx;
   r.it.forEach(t=>{out[idx++]={pg:gi,x:+x.toFixed(1),y:+(y+(r.h-t.h)/2).toFixed(1),w:+t.w.toFixed(1)};x+=t.w+gx});y+=r.h+gy})});
 return{out,pages:pick.P}}
function smartPos(){
 const key=S.doc+'#'+S.proofs.map(p=>p.id+':'+(+p.ar).toFixed(4)+':'+(p.tag||'')).join('|')+'#'+S.minW+'#'+(S.smartGrid||GM()?S.cols+'x'+S.rows:'auto');if(key===smKey)return smVal;
 const out=new Array(S.proofs.length),meta=[],hd=PHDR();let page=0;
 proofGroups().forEach(g=>{const its=g.idx.map(i=>{const ar=S.proofs[i].ar||1;return{w0:100*Math.sqrt(ar),h0:100/Math.sqrt(ar)}});
  const r=smLayout(its,PH-hd,hd);r.out.forEach((o,k)=>{out[g.idx[k]]={page:page+o.pg+1,x:o.x,y:o.y,w:o.w}});
  for(let q=0;q<r.pages;q++)meta[page+q+1]={label:g.label,first:page+q===0};page+=r.pages});
 smKey=key;smVal=out;smMeta=meta;return out}
function gridPos(i,ar){const{cols,rows}=S,per=cols*rows,g=4,cw=(PW-g*(cols-1))/cols,ch=(PH-g*(rows-1))/rows,k=i%per,c=k%cols,r=Math.floor(k/cols);let w=cw,h=w/ar;if(h>ch){h=ch;w=h*ar}return{page:Math.floor(i/per)+1,x:+(c*(cw+g)+(cw-w)/2).toFixed(1),y:+(r*(ch+g)+(ch-h)/2).toFixed(1),w:+w.toFixed(1)}}
function runsOf(el){
 const out=[],last=()=>out[out.length-1];
 const walk=n=>{
  if(n.nodeType===3){const cs=getComputedStyle(n.parentElement);let t=n.textContent;if(!/pre/.test(cs.whiteSpace))t=t.replace(/\s+/g,' ');if(t)out.push({t,b:+cs.fontWeight>=600,sz:parseFloat(cs.fontSize)*.75,u:cs.textDecorationLine.includes('underline'),c:hex(cs.color)});return}
  if(n.nodeType!==1)return;if(n.tagName==='BR'){out.push({t:'\n'});return}
  const cs=getComputedStyle(n);if(cs.display==='none'||n.classList.contains('hnd'))return;
  const blk=n!==el&&/^(block|flex|grid|table|list-item)/.test(cs.display);
  if(blk&&out.length&&!/\n$/.test(last().t))out.push({t:'\n'});
  [...n.childNodes].forEach(walk);
  if(blk&&out.length&&!/\n$/.test(last().t))out.push({t:'\n'})};
 walk(el);
 while(out.length&&!out[out.length-1].t.trim())out.pop();
 if(out.length){out[0].t=out[0].t.replace(/^\s+/,'');last().t=last().t.replace(/\s+$/,'')}
 return out.filter(r=>r.t!=='')}
function snapshotSheet(wb){
 const root=$('#formdoc'),z0=zoom.value;setZoom(1);
 try{
  const R0=root.getBoundingClientRect(),kk=R0.width/PW;
  const rc=el=>{const r=el.getBoundingClientRect();return{x:(r.left-R0.left)/kk,y:(r.top-R0.top)/kk,w:r.width/kk,h:r.height/kk}};
  const SKIP=/^(TABLE|TBODY|THEAD|TFOOT|TR|COLGROUP|COL|I|BR)$/,skip=new Set(),boxes=[],imgs=[];
  const sides=cs=>({top:parseFloat(cs.borderTopWidth)>0&&cs.borderTopStyle!=='none'?cs.borderTopColor:null,right:parseFloat(cs.borderRightWidth)>0&&cs.borderRightStyle!=='none'?cs.borderRightColor:null,bottom:parseFloat(cs.borderBottomWidth)>0&&cs.borderBottomStyle!=='none'?cs.borderBottomColor:null,left:parseFloat(cs.borderLeftWidth)>0&&cs.borderLeftStyle!=='none'?cs.borderLeftColor:null});
  root.querySelectorAll('*').forEach(el=>{
   if(el.tagName==='IMG'){if(!el.closest('.hnd'))imgs.push({el,...rc(el)});return}
   if(skip.has(el)||SKIP.test(el.tagName)||el.classList.contains('hnd'))return;
   const cs=getComputedStyle(el);if(cs.display==='none')return;
   const cell=/^T[DH]$/.test(el.tagName),txt=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()),sd=sides(cs),bg=hex(cs.backgroundColor),border=Object.values(sd).some(Boolean);
   if(cell||txt){el.querySelectorAll('*').forEach(d=>skip.add(d));boxes.push({el,cs,sd,bg,text:true,cell,...rc(el)})}
   else if(border||bg){const r=rc(el);if(r.w>0&&r.h>0)boxes.push({el,cs,sd,bg,text:false,...r})}
  });
  if(!boxes.length)return;
  const xs=clus(boxes.flatMap(b=>[b.x,b.x+b.w]),.7),ys=clus(boxes.flatMap(b=>[b.y,b.y+b.h]),.7);
  const ws=wb.addWorksheet('Form',{views:[{showGridLines:false}]});
  xs.slice(0,-1).forEach((x,i)=>ws.getColumn(i+1).width=colW((xs[i+1]-x)*K));
  ys.slice(0,-1).forEach((y,j)=>ws.getRow(j+1).height=Math.max(1,(ys[j+1]-y)*72/25.4));
  const occ=new Set(),font=cs=>{const f=cs.fontFamily.split(',')[0].replace(/["']/g,'').trim().replace(/^FK Times$/,'Times New Roman').replace(/^FK /,'');return /Times|Arial|Calibri/.test(f)?f:'Calibri'};
  boxes.forEach(b=>{
   let c0=nearest(xs,b.x),c1=nearest(xs,b.x+b.w),r0=nearest(ys,b.y),r1=nearest(ys,b.y+b.h);if(c1<=c0)c1=c0+1;if(r1<=r0)r1=r0+1;
   const cell=ws.getCell(r0+1,c0+1);
   if(b.text&&(c1-c0>1||r1-r0>1)){let free=true;for(let r=r0;r<r1;r++)for(let c=c0;c<c1;c++)if(occ.has(r+','+c))free=false;
    if(free){ws.mergeCells(r0+1,c0+1,r1,c1);for(let r=r0;r<r1;r++)for(let c=c0;c<c1;c++)occ.add(r+','+c)}}
   if(b.bg)for(let r=r0;r<r1;r++)for(let c=c0;c<c1;c++)ws.getCell(r+1,c+1).fill={type:'pattern',pattern:'solid',fgColor:{argb:b.bg}};
   const bd=(r,c,k,col)=>{const ce=ws.getCell(r+1,c+1);ce.border={...ce.border,[k]:{style:'thin',color:{argb:hex(col)||'FF000000'}}}};
   for(let c=c0;c<c1;c++){if(b.sd.top)bd(r0,c,'top',b.sd.top);if(b.sd.bottom)bd(r1-1,c,'bottom',b.sd.bottom)}
   for(let r=r0;r<r1;r++){if(b.sd.left)bd(r,c0,'left',b.sd.left);if(b.sd.right)bd(r,c1-1,'right',b.sd.right)}
   if(!b.text)return;
   const rp=b.el.querySelector('.rp'),runs=runsOf(b.el),plain=runs.map(r=>r.t).join('');
   const f0=runs[0]||{sz:parseFloat(b.cs.fontSize)*.75,b:false,c:null};
   let nf=null;
   if(rp&&rp.lastElementChild){cell.value=+rp.lastElementChild.textContent.replace(/[^\d.-]/g,'')||0;nf='_("Rp"* #,##0_);_("Rp"* (#,##0);_("Rp"* "-"_);_(@_)'}
   else if(/^Rp[\d,.]+$/.test(plain)){cell.value=+plain.replace(/[^\d.]/g,'');nf='"Rp"#,##0'}
   else if(/^\d+$/.test(plain)&&plain.length<9)cell.value=+plain;
   else{const a=b.el.querySelector('a[href]');
    if(a&&a.textContent.trim()===plain)cell.value={text:plain,hyperlink:a.href};
    else if(runs.some(r=>r.b!==f0.b||Math.abs(r.sz-f0.sz)>.3))cell.value={richText:runs.map(r=>({text:r.t,font:{name:font(b.cs),size:Math.round(r.sz*2)/2,bold:r.b,underline:r.u,color:r.c?{argb:r.c}:undefined}}))};
    else cell.value=plain}
   if(nf)cell.numFmt=nf;
   const ta=b.cs.textAlign,one=b.h*K<parseFloat(b.cs.fontSize)*1.9&&!/\n/.test(plain);
   cell.font={name:font(b.cs),size:Math.round(f0.sz*2)/2,bold:f0.b,underline:f0.u,color:f0.c?{argb:f0.c}:undefined};
   cell.alignment={horizontal:ta==='center'?'center':(ta==='right'||ta==='end')?'right':'left',vertical:b.cell&&b.cs.verticalAlign==='top'?'top':'middle',wrapText:!one,shrinkToFit:one}});
  imgs.forEach(o=>{const src=o.el.getAttribute('src');if(!src||!src.startsWith('data:image'))return;
   const id=wb.addImage({base64:src,extension:src.startsWith('data:image/jpeg')?'jpeg':'png'});
   const[ci,co]=nat(xs,o.x),[ri,ro]=nat(ys,o.y);ws.addImage(id,{tl:{nativeCol:ci,nativeColOff:co,nativeRow:ri,nativeRowOff:ro},ext:{width:o.w*K,height:o.h*K},editAs:'oneCell'})});
  const nR=ys.length-1,pages={};
  /* ---- paginasi: potong sheet hanya di batas grup baris, header tabel diulang di halaman lanjutan ---- */
  const colsPx=xs.slice(0,-1).reduce((q,x,i)=>q+colW((xs[i+1]-x)*K)*7,0),
   scale=Math.max(40,Math.min(100,Math.floor(1040/colsPx*100))),capPt=539*100/scale*.97,
   rowH=Array.from({length:nR},(_,j)=>(ys[j+1]-ys[j])*72/25.4),noBrk=new Set(),
   rng=el=>{const r=rc(el);return[nearest(ys,r.y),nearest(ys,r.y+r.h)]},
   forbid=(u,v)=>{for(let q=u+1;q<v;q++)noBrk.add(q)};let th=null;
  root.querySelectorAll('table').forEach(t=>{
   const multi=/\b(f|p2|rx|x2)\b/.test(t.className),flat=/\bbt\b/.test(t.className);
   if(!multi&&!flat){const[u,v]=rng(t);forbid(u,v);return}
   if(t.tHead){const[u,v]=rng(t.tHead);noBrk.add(v);if(!th)th=[u,v]}
   if(multi)Array.from(t.tBodies).forEach(tb=>{const[u,v]=rng(tb);forbid(u,v)});
   if(t.tFoot){const[u]=rng(t.tFoot);noBrk.add(u)}});
  root.querySelectorAll('.signwrap,.pbk,.bbk,.pn,.bn,.tsgw,.tjn').forEach(el=>{const[u,v]=rng(el);forbid(u,v)});
  const tH=th?rowH.slice(th[0],th[1]).reduce((q,x)=>q+x,0):0,brks=[];let used=0;
  for(let j=0;j<nR;){let e=j+1;while(e<nR&&noBrk.has(e))e++;
   const h=rowH.slice(j,e).reduce((q,x)=>q+x,0);
   if(used>0&&used+h>capPt){brks.push(j);used=th&&j>=th[1]?tH:0}
   used+=h;j=e}
  brks.forEach(j=>ws.getRow(j).addPageBreak());
  const setup=extra=>({paperSize:9,orientation:'landscape',scale,margins:PG.margins,horizontalCentered:true,...extra});
  ws.pageSetup=setup(brks.length&&th?{printTitlesRow:`${th[0]+1}:${th[1]}`}:{});
  S.proofs.forEach((p,i)=>{const g=pos(p,i);(pages[g.page]=pages[g.page]||[]).push({p,...g})});
  const pk=Object.keys(pages).sort((u,v)=>u-v);
  if(pk.length){
   /* tabel lebih dari 1 halaman -> bukti di sheet "Bukti" agar judul kolom tidak ikut berulang di halaman gambar */
   const sep=brks.length>0&&!!th,wp=sep?wb.addWorksheet('Bukti',{views:[{showGridLines:false}]}):ws,off=sep?0:nR;
   if(sep){xs.slice(0,-1).forEach((x,i)=>wp.getColumn(i+1).width=colW((xs[i+1]-x)*K));wp.pageSetup=setup({})}
   else ws.getRow(nR).addPageBreak();
   const RP=36,RH=14.8,rpx=RH*96/72;
   pk.forEach((pg,gi)=>{const base=off+gi*RP;
    for(let r=1;r<=RP;r++)wp.getRow(base+r).height=RH;
    if(gi<pk.length-1)wp.getRow(base+RP).addPageBreak();
    if(S.doc==='tunj'&&SMD()){const m=pageMeta(+pg),nc=xs.length-1,put=(r,txt,fill)=>{wp.mergeCells(r,1,r,nc);const c=wp.getCell(r,1);c.value=txt;c.alignment={horizontal:'center',vertical:'middle'};c.font={name:'Times New Roman',size:9};c.border={top:{style:'thin'},left:{style:'thin'},bottom:{style:'thin'},right:{style:'thin'}};if(fill)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFFFFF00'}}};
     if(m.first)put(base+1,'Lampirkan Bukti Aktivitas');if(m.label)put(base+2,m.label,true)}
    pages[pg].forEach(o=>{const[ci,co]=nat(xs,o.x),yp=o.y*K,ri=Math.floor(yp/rpx),src=ps(o.p.src);
     const id=wb.addImage({base64:src,extension:src.startsWith('data:image/png')?'png':'jpeg'});
     wp.addImage(id,{tl:{nativeCol:ci,nativeColOff:co,nativeRow:base+ri,nativeRowOff:Math.round((yp-ri*rpx)*9525)},ext:{width:o.w*K,height:o.w/o.p.ar*K},editAs:'oneCell'})})})}
 }finally{setZoom(z0)}
}
return{RENDER:{reimb:renderReimb,petty:renderPetty,report:renderReport,barang:renderBarang},
 pakai(s,h,logo){S=s;host=h;LOGO=logo},bukti(s){S=s;smKey="";return smartPos()},excel(wb){smKey="";snapshotSheet(wb)},
 esc,ea,fmt,BULAN,HARI,fmtDate,hariTgl,byDate,jamFmt,isWE,shrink,PRESETS}})();
