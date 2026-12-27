/* Membuat PDF langsung dari kertas di layar: huruf tertanam, teks bisa disalin, hasil sama di semua perangkat. */
const Pdf=(()=>{
const KE=72/96,muat={},skrip=u=>muat[u]||(muat[u]=new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{delete muat[u];no(new Error('Berkas aplikasi '+u+' tidak terbaca'))};document.head.appendChild(e)}));
const BERKAS={'FK Calibri':['Carlito-Regular','Carlito-Bold','Carlito-Italic','Carlito-BoldItalic'],'FK Times':['LiberationSerif-Regular','LiberationSerif-Bold','LiberationSerif-Italic','LiberationSerif-BoldItalic'],'FK Arial':['LiberationSans-Regular','LiberationSans-Bold','LiberationSans-Regular','LiberationSans-Bold']};
const ASLI={'FK Calibri':['Calibri','Calibri-Bold','Calibri-Italic','Calibri-BoldItalic'],'FK Times':['TimesNewRomanPSMT','TimesNewRomanPS-BoldMT','TimesNewRomanPS-ItalicMT','TimesNewRomanPS-BoldItalicMT'],'FK Arial':['ArialMT','Arial-BoldMT','Arial-ItalicMT','Arial-BoldItalicMT']};
const bita={};let lokal=null;
/* Chrome dan Edge di komputer bisa memberi huruf asli (Calibri, Times New Roman, Arial) setelah diizinkan */
const bisaAsli=()=>'queryLocalFonts'in self;
async function izinAsli(){const L=await self.queryLocalFonts({postscriptNames:Object.values(ASLI).flat()});lokal=new Map(L.map(f=>[f.postscriptName,f]));return lokal.size}
async function ambilHuruf(fam,i,asli){const k=fam+i+(asli?'*':'');if(bita[k])return bita[k];
 if(asli&&lokal&&lokal.has(ASLI[fam][i])){try{const b=await(await lokal.get(ASLI[fam][i]).blob()).arrayBuffer();if(new DataView(b).getUint32(0)!==0x74746366)return bita[k]=b}catch(e){}}
 const r=await fetch('fonts/'+BERKAS[fam][i]+'.ttf');if(!r.ok)throw new Error('Berkas huruf tidak terbaca');return bita[k]=await r.arrayBuffer()}
const warna=c=>{const m=/rgba?\(([^)]+)\)/.exec(c||'');if(!m)return null;const p=m[1].split(/[ ,/]+/).map(parseFloat);return p.length>3&&p[3]===0?null:PDFLib.rgb(p[0]/255,p[1]/255,p[2]/255)};
const keBita=s=>{const b=atob(s.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
const lukis=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.naturalWidth||300;c.height=i.naturalHeight||150;c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/png'))};i.onerror=()=>no(new Error('Gambar tidak terbaca'));i.src=src});
async function buat(hal,opt={}){await skrip('vendor/pdf-lib.min.js');await skrip('vendor/fontkit.umd.min.js');
 const {PDFDocument,PDFName,PDFString,PDFArray,setCharacterSpacing}=PDFLib,doc=await PDFDocument.create();doc.registerFontkit(fontkit);doc.setTitle(opt.judul||'Dokumen');doc.setCreator('Form Keuangan');doc.setProducer('Form Keuangan');
 const dpi=(MesinLama.PRESETS[opt.mutu||'sedang']||[300,.92]),cache=new Map(),fc={},w=Mesin.wadah();w.replaceChildren(...hal);await Mesin.huruf();
 await Promise.all([...w.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0));
 const gambar=async(el,r)=>{let s=el.src;const besar=s.length>60000&&s.startsWith('data:image/jp');const kunci=s.length+s.slice(-60)+(besar?Math.round(r.width):'');if(cache.has(kunci))return cache.get(kunci);
  if(besar)s=await MesinLama.shrink(s,Math.ceil(Math.max(r.width,r.height)/96*dpi[0]),dpi[1]);if(!/^data:image\/(png|jpe?g)/.test(s))s=await lukis(s);const im=s.startsWith('data:image/png')?await doc.embedPng(keBita(s)):await doc.embedJpg(keBita(s));cache.set(kunci,im);return im};
 const huruf=async cs=>{const fam=cs.fontFamily.split(',')[0].replace(/["']/g,'').trim(),F=BERKAS[fam]?fam:'FK Calibri',i=(+cs.fontWeight>=600?1:0)+(cs.fontStyle==='italic'?2:0),k=F+i;
  if(!fc[k]){const b=await ambilHuruf(F,i,opt.asli),f=await doc.embedFont(b,{subset:true}),fk=f.embedder.font;fc[k]={f,naik:fk.hhea.ascent/(fk.hhea.ascent-fk.hhea.descent),ada:c=>fk.hasGlyphForCodePoint(c),rapat:s=>fk.layout(s).positions.reduce((a,p)=>a+p.xAdvance,0)/fk.unitsPerEm}}return fc[k]};
 for(const h of hal){const R=h.getBoundingClientRect(),W=R.width*KE,H=R.height*KE,pg=doc.addPage([W,H]),X=x=>(x-R.left)*KE,Y=y=>H-(y-R.top)*KE,akhir=[],garis=[],teks=[];
  const semua=[h,...h.querySelectorAll('*')];
  for(const el of semua){const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='collapse')continue;const r=el.getBoundingClientRect();if(!r.width&&!r.height)continue;
   if(el.tagName==='IMG'){const im=await gambar(el,r),t=()=>pg.drawImage(im,{x:X(r.left),y:Y(r.bottom),width:r.width*KE,height:r.height*KE});el.closest('.sg,.mvb')?akhir.push(t):t();continue}
   if(el.tagName==='path'){const v=el.closest('svg'),q=v.getBoundingClientRect(),b=v.viewBox.baseVal;pg.drawSvgPath(el.getAttribute('d'),{x:X(q.left),y:Y(q.top),scale:q.width*KE/b.width,color:PDFLib.rgb(0,0,0),borderWidth:0});continue}
   if(el.namespaceURI!=='http://www.w3.org/1999/xhtml')continue;
   const bg=warna(cs.backgroundColor);if(bg&&el!==h)pg.drawRectangle({x:X(r.left),y:Y(r.bottom),width:r.width*KE,height:r.height*KE,color:bg});
   const sel=/^T[DH]$/.test(el.tagName)&&cs.borderCollapse==='collapse';
   [['Top',r.left,r.top,r.right,r.top],['Bottom',r.left,r.bottom,r.right,r.bottom],['Left',r.left,r.top,r.left,r.bottom],['Right',r.right,r.top,r.right,r.bottom]].forEach(([s,x1,y1,x2,y2])=>{const b=parseFloat(cs['border'+s+'Width']);if(!b||cs['border'+s+'Style']==='none')return;
    const g=sel?0:b/2;if(s==='Top'){y1+=g;y2+=g}if(s==='Bottom'){y1-=g;y2-=g}if(s==='Left'){x1+=g;x2+=g}if(s==='Right'){x1-=g;x2-=g}
    const e=sel?b/2:0,c=warna(cs['border'+s+'Color']);garis.push(()=>pg.drawLine({start:{x:X(x1-(y1===y2?e:0)),y:Y(y1-(x1===x2?e:0))},end:{x:X(x2+(y1===y2?e:0)),y:Y(y2+(x1===x2?e:0))},thickness:b*KE,color:c}))});
   if(el.tagName==='A'&&el.getAttribute('href'))for(const q of el.getClientRects()){const a=doc.context.register(doc.context.obj({Type:'Annot',Subtype:'Link',Rect:[X(q.left),Y(q.bottom),X(q.right),Y(q.top)],Border:[0,0,0],A:{Type:'Action',S:'URI',URI:PDFString.of(encodeURI(decodeURI(el.href)))}}));let an=pg.node.lookupMaybe(PDFName.of('Annots'),PDFArray);if(!an){an=doc.context.obj([]);pg.node.set(PDFName.of('Annots'),an)}an.push(a)}
   for(const n of el.childNodes){if(n.nodeType!==3||!n.data.trim())continue;const F=await huruf(cs),sz=parseFloat(cs.fontSize),col=warna(cs.color)||PDFLib.rgb(0,0,0),ls=parseFloat(cs.letterSpacing)||0,rg=document.createRange(),kata=[];let k=null;
    const D=n.data;for(let i=0;i<D.length;){const cp=D.codePointAt(i),pj=cp>65535?2:1,ch=D.substr(i,pj);rg.setStart(n,i);rg.setEnd(n,i+pj);const q=rg.getClientRects(),z=q[q.length-1];i+=pj;
     if(!z||(!z.width&&/\s/.test(ch))){k=null;continue}if(/\s/.test(ch)&&ch!=='\u00a0'){if(k){k.s+=' ';k=null}continue}
     if(k&&Math.abs(k.top-z.top)<1){k.s+=ch;k.r=z.right}else kata.push(k={s:ch,l:z.left,r:z.right,top:z.top,h:z.height})}
    const garisB=cs.textDecorationLine.includes('underline')||(el.closest('u')&&true);
    /* Safari membulatkan letak huruf ke piksel utuh, jadi lebar kata diambil dari hurufnya sendiri bila selisihnya kecil */
    for(const t of kata){let s=[...t.s].map(c=>F.ada(c.codePointAt(0))?c:'?').join('');const inti=s.trimEnd(),lebar=F.f.widthOfTextAtSize(inti,sz*KE),mau0=(t.r-t.l)*KE-(ls?ls*KE:0),pas=ls?mau0:F.rapat(inti)*sz*KE,beda=mau0-pas,dekat=Math.abs(beda)<1.6*KE,mau=dekat?pas:mau0,nn=[...inti].length,tc=nn>1?(mau-lebar)/(nn-1):0,dasar=t.top+t.h*F.naik;
     teks.push(()=>{pg.pushOperators(setCharacterSpacing(Math.abs(tc)<sz*.2?tc:0));pg.drawText(s,{x:X(t.l)+(dekat?beda/2:0),y:Y(dasar),size:sz*KE,font:F.f,color:col});pg.pushOperators(setCharacterSpacing(0))})}
    if(garisB){const L=[];kata.forEach(t=>{const g=L[L.length-1];if(g&&Math.abs(g.top-t.top)<1)g.r=t.r;else L.push({...t})});L.forEach(g=>{const y=Y(g.top+g.h*F.naik+sz*.11);teks.push(()=>pg.drawLine({start:{x:X(g.l),y},end:{x:X(g.r),y},thickness:Math.max(.5,sz*.06*KE),color:col}))})}}}
  garis.forEach(f=>f());teks.forEach(f=>f());akhir.forEach(f=>f())}
 w.replaceChildren();return new Blob([await doc.save()],{type:'application/pdf'})}
return{buat,bisaAsli,izinAsli,adaAsli:()=>!!(lokal&&lokal.size),skrip}})();
