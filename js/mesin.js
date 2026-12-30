/* Mesin dokumen: menyusun kertas untuk 6 jenis dokumen dan membaginya ke halaman.
   Empat template lama datang dari mesin-lama.js apa adanya. Pembayaran dan Tunjangan disalin dari sampel kantor. */
const Mesin=(()=>{
const {RENDER,esc,ea,BULAN,HARI,fmtDate,hariTgl,byDate,jamFmt,isWE}=MesinLama,MM=96/25.4;
const UKURAN={reimb:[297,210,10,10],petty:[297,210,10,10],report:[297,210,10,10],barang:[297,210,10,10],bayar:[215.9,279.4,0,0],tunj:[297,210,19,21.1]};
let S=null;

/* ---------- Pengajuan Pembayaran ---------- */
const ribu=n=>(+n||0).toLocaleString('id-ID'),miring=s=>esc(s).replace(/\*([^*\n]+)\*/g,'<i>$1</i>');
const ttd=o=>o&&o.img?`<div class="sg" data-mv="a" style="width:${o.size}mm;transform:translate(-50%,-50%) translate(${o.dx}mm,${o.dy}mm)"><img src="${o.img}"></div>`:'';
function bayar(){const Y=S.bayar;let tot=0;
 const rows=Y.rows.map((r,n)=>{const p='bayar.rows.'+n+'.';tot+=+r.harga||0;
  return`<tr><td>${n+1}</td><td class="l"${ea(p+'material')}>${esc(r.material)}</td><td class="l"${ea(p+'ket','ml')}>${miring(r.ket)}</td><td${ea(p+'qty','num')}>${esc(r.qty)}</td><td class="p"${ea(p+'satuan')}>${esc(r.satuan)}</td><td${ea(p+'harga','num')}>${ribu(r.harga)}</td><td class="p">${ribu(r.harga)}</td></tr>`}).join('');
 return`<div class="yk"><img src="${LOGO}"><svg viewBox="0 0 612 93.54" preserveAspectRatio="none"><path d="${KOP_BAYAR}"/></svg></div>
 <div class="yt">FORM PENGAJUAN PEMBAYARAN</div>
 <div class="ym"><span>Nama</span><span>:</span><span${ea('nama')}>${esc(S.nama)}</span><span>Posisi</span><span>:</span><span${ea('jabatan')}>${esc(S.jabatan)}</span><span>Project</span><span>:</span><span${ea('bayar.project')}>${esc(Y.project)}</span><span>Detail Kebutuhan</span><span>:</span><span${ea('bayar.detail')}>${esc(Y.detail)}</span></div>
 <div class="yl">LIST KEBUTUHAN</div>
 <table class="yb"><colgroup><col style="width:4.83%"><col style="width:24.7%"><col style="width:27.5%"><col style="width:7.24%"><col style="width:10.34%"><col style="width:15.5%"><col style="width:9.89%"></colgroup>
 <thead><tr><th>No</th><th>Material</th><th>Keterangan</th><th>Qty</th><th>Satuan</th><th>Estimasi<br>Harga</th><th>Jumlah</th></tr></thead><tbody>${rows}</tbody>
 <tfoot><tr><td colspan="6">TOTAL</td><td class="p">${ribu(tot)}</td></tr></tfoot></table>
 <div class="yd">Bekasi, ${fmtDate(Y.tgl)}</div>
 <table class="ys"><tr><th rowspan="2">Diajukan Oleh</th><th>Mengetahui</th><th rowspan="2">Finance</th></tr><tr><th>(General Manager)</th></tr>
 <tr><td>${ttd(Y.sg)}${esc(S.nama)}</td><td>${esc(Y.gm)}</td><td>${esc(Y.fin)}</td></tr></table>`}

/* ---------- Pengajuan Tunjangan: signer 'pm' = kolom Project Manager, 'client' = kolom User Client ---------- */
const hariTgl2=s=>{if(!s)return'';const d=new Date(s+'T00:00');return`${HARI[d.getDay()]}, ${String(d.getDate()).padStart(2,'0')} ${BULAN[d.getMonth()]} ${d.getFullYear()}`};
const cap=(k,o)=>o&&o.img?`<img class="mvb" data-mv="${esc(k)}" src="${o.img}" style="height:${o.h||12}mm;transform:translate(${o.dx||0}mm,${o.dy||0}mm)">`:'';
const karyawan=T=>[...new Set(T.rows.flatMap(r=>r.people.map(p=>p.nama)).filter(Boolean))];
function tunj(tanpaBukti){const T=S.tunj,ad=T.signer==='client',jam=v=>ad?String(v).replace('.',':'):jamFmt(v),tgl=ad?hariTgl:hariTgl2,names=karyawan(T),urut=[...T.rows].sort(byDate);
 const body=urut.map((e,n)=>{const b='tunj.rows.'+T.rows.indexOf(e)+'.',ps=e.people.length?e.people:[{nama:'',jabatan:''}],k=ps.length,same=ps.every(p=>p.jabatan===ps[0].jabatan),R=`rowspan="${k}"`;
  return'<tbody>'+ps.map((p,j)=>`<tr class="${k===1?(ad?'a1':'b1'):k>2?'m':'r'}">${j?'':`<td ${R}>${n+1}</td><td ${R}${!ad&&isWE(e.date)?' class="we"':''}>${esc(tgl(e.date))}</td>`}<td${ea(b+'people.'+j+'.nama')}>${esc(p.nama)}</td>${same?(j?'':`<td ${R}>${esc(p.jabatan)}</td>`):`<td>${esc(p.jabatan)}</td>`}${j?'':`<td ${R}${ea(b+'kode')}>${esc(e.kode)}</td><td ${R} class="w"${ea(b+'uraian','ml')}>${esc(e.uraian)}</td><td ${R} colspan="3" class="w"${ea(b+'hasil','ml')}>${esc(e.hasil)}</td><td ${R}${ea(b+'mulai')}>${esc(jam(e.mulai))}</td><td ${R}${ea(b+'selesai')}>${esc(jam(e.selesai))}</td>`}</tr>`).join('')+'</tbody>'}).join('');
 const sa=(k,nm)=>`<td rowspan="4" class="sa"><div class="sgc">${cap('@'+k,T.sg[k])}</div>${esc(nm)}</td>`,satu=ad&&names.length===1;
 return`<div class="xk"><img src="${LOGO}" style="left:${ad?38.7:35.8}%"><img src="${LOGO}" style="left:${ad?59.5:65.7}%">Pengajuan Tunjangan</div>
 <div class="xm"><span>Tanggal Pengajuan</span><span>: ${esc(hariTgl(T.tgl))}</span><span>Lokasi Lembur</span><span${ea('tunj.lokasi','colon')}>: ${esc(T.lokasi)}</span><span>Departemen</span><span${ea('tunj.dept','colon')}>: ${esc(T.dept)}</span><span>Alasan Lembur</span><span${ea('tunj.alasan','colon')}>: ${esc(T.alasan)}</span></div>
 <div class="xp">Memberikan perintah kepada :</div>
 <table class="x2"><colgroup>${(ad?[2.6,7.25,9.64,7.67,10.6,14.4,14.4,14.5,6.74,6.3,5.9]:[2.6,7.6,9.9,7.9,10.8,18.1,12.5,10.9,7,6.6,6.1]).map(w=>`<col style="width:${w}%">`).join('')}</colgroup>
 <thead><tr><th rowspan="2">No.</th><th rowspan="2">Hari / Tanggal</th><th rowspan="2">Nama Karyawan</th><th rowspan="2">Jabatan</th><th rowspan="2">Kode Projek</th><th rowspan="2">Uraian Tugas</th><th rowspan="2" colspan="3">Hasil Pekerjaan</th><th colspan="2">Jam</th></tr><tr><th>Mulai</th><th>Berakhir</th></tr></thead>
 ${body}
 <tbody><tr class="h"><th rowspan="2" colspan="4">Paraf Karyawan</th><th rowspan="2">${ad?'User Client':'Project Manager'}</th><th rowspan="2">Lead. Teknikal</th><th>Disetujui&nbsp; Oleh :</th><th colspan="3">Mengetahui</th><td rowspan="6" class="lg"><img src="${LOGO}"></td></tr>
 <tr class="h"><th>Manager</th><th>HRD</th><th colspan="2">Finance</th></tr>
 <tr class="n"><td>1</td><td rowspan="4" colspan="3" class="sa"><div class="pfl${satu?' one':''}">${names.map(n=>cap(n,(T.paraf||{})[n])).join('')}</div>${satu?esc(names[0]):''}</td>${sa('pm',ad?T.client:T.pm)}${sa('lead',T.lead)}${sa('mgr',T.mgr)}<td rowspan="4"></td><td rowspan="4" colspan="2"></td></tr><tr class="n"><td>2</td></tr><tr class="n"><td>3</td></tr><tr class="n"><td>4</td></tr></tbody></table>
 ${ad?`<div class="xn"><b class="t">Notes</b><div><span>1</span><span>Tanggal Pengajuan diisi sesuai dengan tanggal PM (<i>Project Manager</i>) mengajukan lembur kepada <i>Lead</i></span><span>2</span><span>Tanggal kegiatan diisi sesuai dengan tanggal kegiatan dilakukan&nbsp; (hari, tanggal dan bulan)</span><span>3</span><span>Pengajuan tunjangan dapat <b>diajukan maksimal 1 minggu setelah kegiatan dilakukan</b></span><span>4</span><span>Disetujui Oleh Manager : ditanda-tangani oleh ${esc(T.mgr||'Manager')}</span><span>5</span><span>Untuk melihat Kode &amp; Nama Projek silahkan klik link berikut<br><a class="tt" href="https://bit.ly/kodeprojectfan">https://bit.ly/kodeprojectfan</a></span></div></div>`:''}
 ${tanpaBukti?'':buktiTunj(T,ad,urut,tgl)}`}
/* batas: lebar tabel, dan tinggi yang masih muat satu halaman bersama judulnya */
const lebarMaks=ar=>Math.min(254.8,155*ar);
function buktiTunj(T,ad,urut,tgl){const P=S.proofs||[];if(!P.length)return ad?'<div class="xb">Lampirkan Bukti Aktivitas</div>':'';
 const hari=[...new Set(P.map(p=>p.date||''))].sort(),satu=ad&&hari.length===1&&urut.length<=1,W=254.8;
 /* Foto tanpa ukuran sendiri: dua per baris seperti sampel. Yang lebarnya diatur mengisi baris selama muat. */
 const dasar=p=>p.lebar?Math.min(p.lebar,lebarMaks(p.ar)):Math.min(125.4,(satu?66:84)*p.ar);
 const baris=L=>{const R=[];L.forEach(p=>{const r=R.at(-1),muat=r&&sum(r,q=>dasar(q)+4)+dasar(p)<=W+.05,bebas=r&&p.lebar&&r.every(q=>q.lebar);if(muat&&(bebas||r.length<2))r.push(p);else R.push([p])});
  return R.map(g=>`<div class="xg">${g.map(p=>{const w=p.lebar||g.length>1?dasar(p):Math.min(152,(satu?66:72)*p.ar);return`<img src="${p.src}" style="width:${w.toFixed(1)}mm;height:${(w/p.ar).toFixed(1)}mm">`}).join('')}</div>`)};
 const kotak='<div class="xb">Lampirkan Bukti Aktivitas</div>';
 return hari.map((d,i)=>{const r=urut.filter(e=>e.date===d),nm=[...new Set(r.flatMap(e=>e.people.map(p=>p.nama)))].join(', '),b=baris(P.filter(p=>(p.date||'')===d)),
  kepala=satu||!d?'':ad?`<div class="xd ad">${i+1}. ${esc(((r[0]||{}).uraian||'Aktivitas').split('\n')[0])} - ${esc(tgl(d))}${nm?` (${esc(nm)})`:''}</div>`:`<div class="xd">${esc(tgl(d))}</div>`;
  return`<div class="blok"${i||satu?'':' data-baru="1"'}>${i?'':kotak}${kepala}${b[0]}</div>${b.slice(1).join('')}`}).join('')}

/* ---------- menyusun dan membagi halaman ---------- */
let ukur=null;
const wadah=()=>{if(!ukur){ukur=document.createElement('div');ukur.setAttribute('aria-hidden','true');ukur.style.cssText='position:absolute;left:-12000px;top:0;width:420mm;visibility:hidden;contain:layout style';document.body.appendChild(ukur)}return ukur};
function siapkan(type,data,proyek){S={...data,doc:type,projects:proyek,logoL:null,logoR:null,mode:'smart',minW:80,smartGrid:!!data.susun,cols:data.susun?data.susun[0]:2,rows:data.susun?data.susun[1]:2,proofs:(data.proofs||[]).map(p=>({...p,tag:p.date||''}))};return S}
const akar=(type,lanjut)=>{const d=document.createElement('div');d.className='fd paper form '+(type==='tunj'?'tunjx'+(S.tunj.signer==='client'?' xad':''):type)+(lanjut?' lanjut':'');return d};
function isi(type,tanpaBukti){const d=akar(type);wadah().replaceChildren(d);if(RENDER[type]){MesinLama.pakai(S,d,LOGO_KOTAK);RENDER[type]()}else d.innerHTML=type==='bayar'?bayar():tunj(tanpaBukti);return d}
function halaman(type,data,proyek){siapkan(type,data,proyek);const [pw,ph,pt,pl]=UKURAN[type],H=(ph-pt-(type==='bayar'?15:10))*MM+.5,asal=isi(type),out=[];let p,awal;
 const baru=()=>{p=akar(type,out.length>0);p.style.minHeight=0;wadah().appendChild(p);out.push(p);awal=true},tinggi=()=>{const l=p.lastElementChild;return l?l.getBoundingClientRect().bottom-p.getBoundingClientRect().top:0};
 const taruh=n=>{p.appendChild(n);if(awal&&out.length>1)n.style.marginTop='0';if(tinggi()>H&&!awal){n.remove();n.style.marginTop='';baru();p.appendChild(n);n.style.marginTop='0'}awal=false};
 baru();[...asal.children].forEach(n=>{if(n.dataset.baru&&!awal)baru();
  const pecah=n.tagName==='TABLE'&&/(^|\s)(f|p2|rx|x2|bt|yb)(\s|$)/.test(n.className);if(!pecah)return taruh(n);
  const perBaris=/(^|\s)(bt|yb)(\s|$)/.test(n.className),kol=n.querySelector('colgroup'),kep=n.tHead,kaki=n.tFoot,unit=perBaris?[...n.tBodies[0].rows]:[...n.tBodies];if(kaki)unit.push(kaki);
  let t,tb,isiT;const mulai=()=>{t=n.cloneNode(false);if(kol)t.appendChild(kol.cloneNode(true));if(kep)t.appendChild(kep.cloneNode(true));if(perBaris){tb=document.createElement('tbody');t.appendChild(tb)}p.appendChild(t);if(awal&&out.length>1)t.style.marginTop='0';awal=false;isiT=0};
  const adaIsi=p.children.length>0;mulai();
  unit.forEach(u=>{const di=u===kaki?t:perBaris?tb:t;di.appendChild(u);if(tinggi()>H&&(isiT||(out.length===1||adaIsi)&&p.children.length>1)){u.remove();if(!isiT)t.remove();baru();mulai();(u===kaki?t:perBaris?tb:t).appendChild(u)}isiT++})});
 const hal=out.map(f=>{const h=document.createElement('section');h.className='hal';h.style.cssText=`width:${pw}mm;height:${ph}mm;padding:${pt}mm 0 0 ${pl}mm`;h.appendChild(f);return h});
 if(type!=='tunj'&&S.proofs.length){const L=MesinLama.bukti(S),n=Math.max(...L.map(q=>q.page));for(let k=1;k<=n;k++){const h=document.createElement('section');h.className='hal';h.style.cssText=type==='bayar'?'width:297mm;height:210mm;padding:10mm':`width:${pw}mm;height:${ph}mm;padding:10mm`;h.innerHTML=`<div class="bukti">${S.proofs.map((q,i)=>L[i].page!==k?'':`<div class="mv" style="left:${L[i].x}mm;top:${L[i].y}mm;width:${L[i].w}mm"><img src="${q.src}"></div>`).join('')}</div>`;hal.push(h)}}
 wadah().replaceChildren();return{hal,ukuran:[pw,ph]}}
/* kertas utuh tanpa dibagi, untuk Excel */
function utuh(type,data,proyek){siapkan(type,data,proyek);const d=isi(type,S.proofs.length>0);MesinLama.pakai(S,d,LOGO_KOTAK);return d}
const huruf=()=>Promise.all(['FK Calibri','FK Times','FK Arial'].flatMap(f=>['','bold ','italic ','italic bold '].map(s=>document.fonts.load(`${s}12px "${f}"`,'Aa').catch(()=>{}))));
return{halaman,utuh,lebarMaks,huruf,wadah,karyawan,UKURAN,MM,hariTgl,hariTgl2,BULAN,HARI,fmtDate}})();
