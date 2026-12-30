"""Uji menyeluruh Form Keuangan. Semua nama dan proyek di sini karangan.
   python3 tests/uji.py             memakai Chrome
   PERAMBAN=webkit python3 tests/uji.py   memakai mesin Safari
Perlu: pip install playwright pillow openpyxl; node; poppler-utils (pdftotext, pdfinfo)."""
import base64,functools,http.server,json,os,re,subprocess,sys,tempfile,threading,time,urllib.request
from playwright.sync_api import sync_playwright
AKAR=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));DATA=os.path.join(AKAR,'tests','data-uji.json');PER=os.environ.get('PERAMBAN','chromium');KR=PER=='chromium'
TMP=os.environ.get('SIMPAN') or tempfile.mkdtemp();HASIL=[]
def ok(bagian,nama,syarat,ket=''):HASIL.append((bagian,nama,bool(syarat),str(ket)));print(('OK    ' if syarat else 'GAGAL ')+nama+(f'  [{ket}]' if ket!='' else ''),flush=True)
class Q(http.server.SimpleHTTPRequestHandler):
    ubah={}
    def log_message(s,*a):pass
    def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
    def do_GET(s):
        k=s.path.split('?')[0]
        if k in Q.ubah:
            b=Q.ubah[k].encode();s.send_response(200);s.send_header('Content-Type','text/javascript');s.send_header('Content-Length',str(len(b)));s.end_headers();s.wfile.write(b)
        else:super().do_GET()
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=AKAR));threading.Thread(target=srv.serve_forever,daemon=True).start();URL=f'http://127.0.0.1:{srv.server_port}/'
GP=8155;goo=subprocess.Popen(['node',os.path.join(AKAR,'tests','google-tiruan.js'),str(GP)],stdout=subprocess.PIPE);goo.stdout.readline()
OP=urllib.request.build_opener(urllib.request.ProxyHandler({}))
def gkirim(jalur,isi=None):return json.loads(OP.open(urllib.request.Request(f'http://127.0.0.1:{GP}{jalur}',data=isi.encode() if isi is not None else None)).read())
FOTO="""(n,w=900,h=600)=>Array.from({length:n},(_,i)=>{const c=document.createElement('canvas');c.width=i%2?w:h;c.height=i%2?h:w;const x=c.getContext('2d');x.fillStyle=['#246','#a53','#383','#557'][i%4];x.fillRect(0,0,c.width,c.height);x.fillStyle='#fff';x.font='120px sans-serif';x.fillText('Bukti '+(i+1),60,300);return c.toDataURL('image/jpeg',.85)})"""
PARAF="(()=>{const c=document.createElement('canvas');c.width=300;c.height=150;const x=c.getContext('2d');x.lineWidth=6;x.beginPath();x.moveTo(10,120);x.lineTo(90,20);x.lineTo(120,130);x.lineTo(280,30);x.stroke();return c.toDataURL()})()"
ISI="""()=>{const P=c=>db.projects.find(p=>p.code===c).id,a='101.MJU/2026',b='103.SJT/2026',c='102.PCT/2026',IT=n=>db.tpl.slice(0,n).map(x=>({...x}));
const mk=(t,fn)=>{const d=blank(t);fn(d.data);d.id='uji-'+t+(d.data.tunj&&d.data.tunj.signer==='client'?'2':'');d.date=tanggal(d);db.docs=db.docs.filter(x=>x.id!==d.id);db.docs.push(d);save(d)};
mk('reimb',s=>s.entries=[{id:'e1',date:'2026-12-01',pid:P(b),pem:'Weekly Meeting',hasil:'Done',items:IT(2)},{id:'e2',date:'2026-12-01',pid:P(a),pem:'Monitoring - Development',hasil:'Done',items:IT(3)},{id:'e3',date:'2026-12-03',pid:P(a),pem:'Monitoring - Development',hasil:'Done',items:IT(4)},...['04','07','08','09','10','11'].map((h,i)=>({id:'f'+i,date:'2026-12-'+h,pid:P(i%2?a:b),pem:'Monitoring - Development',hasil:'Done',items:IT(4)}))]);
mk('petty',s=>{s.petty.tgl='2026-12-08';s.petty.rows=[{id:'p1',date:'2026-12-10',pid:P(b),desc:'Go Live',people:'- FAN : 4 orang\\n- PDAM : Estimasi 8 orang',items:[{jenis:'Kopi',qty:12,harga:35000},{jenis:'Snack',qty:12,harga:20000}]}]});
mk('report',s=>{s.report.kegiatan='UAT';s.report.masuk=700000;s.report.rows=[{id:'r1',date:'2026-12-10',pid:P(b),people:'- FAN : 4 orang\\n- PDAM : 8 orang',pem:'UAT aplikasi',hasil:'Done',groups:[{name:'Kopi',lines:[{t:'Toko Kopi Contoh - 12 Pax',a:420000}]},{name:'Snack',lines:[{t:'Toko Roti Contoh',a:240000}]}]}]});
mk('barang',s=>{s.barang.tgl='2026-12-02';s.barang.detail=['Perangkat untuk akses proyek'];s.barang.rows=[{id:'b1',nama:'Laptop 14 inci Core i5 16GB 512GB',kode:a,desc:'Kebutuhan untuk akses proyek',qty:2,harga:14000000,link:'https://shopee.co.id/contoh-laptop'}]});
mk('bayar',s=>{Object.assign(s.bayar,{tgl:'2026-12-02',kode:a,project:'Pengadaan Solusi Log Terpusat - MJU',detail:'Penambahan SSD pada NAS'});s.bayar.rows=[{id:'y1',material:'Kuping Rack Mount',ket:'Part untuk *fixed shelf* server',qty:1,satuan:'Pasang',harga:89000},{id:'y2',material:'Cagenut M06',ket:'Baut tambahan',qty:10,satuan:'Pcs',harga:18640}]});
mk('tunj',s=>{Object.assign(s.tunj,{signer:'pm',tgl:'2026-12-11',lokasi:'PT Bank Maju Bersama',alasan:'Terdapat urgent request'});s.tunj.rows=[{id:'t1',date:'2026-12-08',kode:a,uraian:'Penambahan rules sesuai permintaan user',hasil:'Done',mulai:'17.23',selesai:'20.30',people:db.staff.slice(0,2).map(x=>({...x}))},{id:'t2',date:'2026-12-05',kode:a,uraian:'Penyesuaian field pada integrasi',hasil:'Done',mulai:'11.42',selesai:'13.41',people:db.staff.slice(0,2).map(x=>({...x}))}]});
mk('tunj',s=>{Object.assign(s.tunj,{signer:'client',client:'Andi Wijaya',tgl:'2026-12-11',lokasi:'PT Pembiayaan Contoh, Tbk',alasan:'Patching di luar jam kerja'});s.tunj.rows=[{id:'u1',date:'2026-12-07',kode:c,uraian:'Standby patching kernel',hasil:'Berjalan lancar',mulai:'22.00',selesai:'01.00',people:[{...db.staff[0]}]}]})}"""
def tunggu(g,syarat,detik=20):
    # wait_for_function bawaan memakai eval yang dilarang CSP aplikasi, jadi dicek berkala
    akhir=time.time()+detik
    while time.time()<akhir:
        try:
            if g.evaluate(syarat):return
        except Exception as e:
            if 'closed' in str(e):raise
        time.sleep(.06)
    raise TimeoutError('Tidak terjadi: '+syarat+' | '+g.inner_text('#toast'))
def pakai(ctx,data=True):
    g=ctx.new_page();g.set_default_timeout(20000);g.err=[];g.on('pageerror',lambda e:g.err.append(str(e)));g.on('console',lambda m:g.err.append(m.text) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else None);g.goto(URL);tunggu(g,"typeof db!=='undefined'&&db&&document.querySelector('#main').innerHTML")
    if data:g.set_input_files('#bukadata',DATA);tunggu(g,'db.staff.length===4')
    return g
def pdf(g,doc,nama):
    r=g.evaluate("""async id=>{const d=db.docs.find(x=>x.id===id);await muatFoto(d);return (await keTeks(await buatPdf(d))).split(',')[1]}""",doc);f=os.path.join(TMP,nama+'.pdf');open(f,'wb').write(base64.b64decode(r));return f
def kata(f):
    t=subprocess.run(['pdftotext','-bbox',f,'-'],capture_output=True).stdout.decode();return[[(w[4],float(w[0]),float(w[1])) for w in re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>',h)] for h in t.split('<page ')[1:]]
def geser(a,b):
    mx=0
    for x,y in zip(a,b):
        dipakai=set()
        for w in x:
            c=[(max(abs(w[1]-v[1]),abs(w[2]-v[2])),i) for i,v in enumerate(y) if v[0]==w[0] and i not in dipakai]
            if not c:return 999
            d,i=min(c);dipakai.add(i);mx=max(mx,d)
    return mx
def info(f):return subprocess.run(['pdfinfo',f],capture_output=True).stdout.decode()

with sync_playwright() as p:
    if KR:br=p.chromium.launch(executable_path=os.environ.get('CHROME') or ('/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None),args=['--no-sandbox'])
    else:br=getattr(p,PER).launch()
    # ---------- 1. format dokumen
    c=br.new_context(viewport={'width':1360,'height':840});g=pakai(c);g.evaluate(ISI);foto=g.evaluate(FOTO,5)
    g.evaluate("""async f=>{for(const id of['uji-reimb','uji-report']){const d=db.docs.find(x=>x.id===id),n=id==='uji-reimb'?5:3;for(let i=0;i<n;i++){const k=id+i;await Simpan.foto.put(k,f[i]);const m=await gambarDari(f[i]);d.data.proofs.push({id:k,ar:m.naturalWidth/m.naturalHeight})}save(d)}}""",foto)
    if KR:
        k=c.new_page();k.goto(URL+'klasik.html')
        for t in['reimb','petty','report','barang']:
            s=g.evaluate("""async t=>{const d=db.docs.find(x=>x.id==='uji-'+t);await muatFoto(d);return JSON.stringify({...isiFoto(d),doc:t,projects:db.projects})}""",t)
            k.evaluate("([s,l])=>{const o=JSON.parse(s);Object.assign(S,o);S.logoL=S.logoR=l;S.mode='smart';S.cmp='asli';draw();document.querySelector('#toast')?.remove()}",[s,g.evaluate('LOGO_KOTAK')])
            k.evaluate('(async()=>{await document.fonts.ready;await decodeAll()})()');fa=os.path.join(TMP,t+'_lama.pdf');k.pdf(path=fa,prefer_css_page_size=True,print_background=True);fb=pdf(g,'uji-'+t,t)
            a,b=kata(fa),kata(fb);sm=len(a)==len(b) and all(sorted(w[0] for w in x)==sorted(w[0] for w in y) for x,y in zip(a,b));gs=geser(a,b) if sm else 999
            ok('Format',f'{t}: teks dan letaknya sama dengan generator lama',sm and gs<1.5,f'{len(a)} halaman, geser terbesar {gs:.2f} pt')
    for t,h,uk in[('bayar',1,'612 x 792'),('tunj',1,'841'),('tunj2',1,'841')]:
        f=pdf(g,'uji-'+t,t);i=info(f);ok('Format',f'{t}: jumlah halaman dan ukuran kertas',f'Pages:           {h}' in i and uk in i,re.sub(r'\s+',' ',re.search('Page size:(.*)',i)[1]).strip())
    # letak setiap kata dibandingkan dengan acuan dari Chrome, supaya Safari dan perubahan berikutnya ikut terjaga
    AC=os.path.join(AKAR,'tests','acuan.json');W={t:kata(pdf(g,'uji-'+t,t)) for t in['reimb','petty','report','barang','bayar','tunj','tunj2']}
    if os.environ.get('BUAT_ACUAN'):json.dump({t:[[[w[0],round(w[1],1),round(w[2],1)] for w in h] for h in H] for t,H in W.items()},open(AC,'w'),ensure_ascii=False,separators=(',',':'))
    for t,H in json.load(open(AC)).items():
        sm=[sorted(w[0] for w in h) for h in H]==[sorted(w[0] for w in h) for h in W[t]];gs=geser(H,W[t]) if sm else 999;ok('Format',f'{t}: letak setiap kata sama dengan acuan',gs<2,f'geser terbesar {gs:.2f} pt' if sm else [(i+1,sorted(set(w[0] for w in h)^set(w[0] for w in k))[:8],len(h),len(k)) for i,(h,k) in enumerate(zip(H,W[t])) if sorted(w[0] for w in h)!=sorted(w[0] for w in k)])
    tx=lambda f:subprocess.run(['pdftotext','-layout',f,'-'],capture_output=True).stdout.decode()
    a,b=tx(TMP+'/tunj.pdf'),tx(TMP+'/tunj2.pdf')
    ok('Format','Tunjangan Project Manager: Project Manager, jam WIB, tanpa Notes','Project Manager' in a and '17.23 WIB' in a and 'Notes' not in a and 'User Client' not in a)
    ok('Format','Tunjangan User Client: User Client, jam 22:00, ada Notes','User Client' in b and '22:00' in b and 'Notes' in b and 'Andi Wijaya' in b)
    ok('Format','Tunjangan User Client satu kegiatan: bukti ada di halaman pertama',g.evaluate("""async f=>{const d=clone(db.docs.find(x=>x.id==='uji-tunj2'));for(const i of[1,3]){await Simpan.foto.put('sm'+i,f[i]);const m=await gambarDari(f[i]);d.data.proofs.push({id:'sm'+i,ar:m.naturalWidth/m.naturalHeight,date:'2026-12-07'})}const h=halamanDari(d).hal;return h.length===1&&h[0].querySelectorAll('.xg img').length===2}""",foto))
    ok('Format','Tunjangan: foto sebesar apa pun tetap muat di halaman',g.evaluate("""async f=>{for(const i of[0,1])await Simpan.foto.put('uk'+i,f[i]);const A=[];for(const i of[0,1])A.push((m=>m.naturalWidth/m.naturalHeight)(await gambarDari(f[i])));for(const id of['uji-tunj','uji-tunj2'])for(const k of['','kecil','sedang','besar']){const d=clone(db.docs.find(x=>x.id===id)),t=d.data.tunj.rows.map(r=>r.date);d.data.proofs=Array.from({length:7},(_,i)=>{const w=lebarPilihan(k,A[i%2]);return{id:'uk'+i%2,ar:A[i%2],date:t[i%t.length],...(w?{lebar:w}:{})}});const H=halamanDari(d).hal;Mesin.wadah().replaceChildren(...H);const pas=H.reduce((n,h)=>n+h.querySelectorAll('.xg img').length,0)===7&&H.every(h=>{const r=h.getBoundingClientRect();return[...h.querySelectorAll('.xg img')].every(i=>{const q=i.getBoundingClientRect();return q.bottom<=r.bottom-9*Mesin.MM&&q.right<=r.right-20*Mesin.MM&&q.left>=r.left+20*Mesin.MM})});Mesin.wadah().replaceChildren();if(!pas)return false}return true}""",foto))
    ok('Format','Pembayaran: Jumlah memakai harga baris, bukan dikali qty','107.640' in tx(TMP+'/bayar.pdf'))
    ok('Format','Huruf tertanam di semua PDF',all(re.search(r'\s(yes|no)\s+(yes|no)\s+(yes|no)\s+\d+\s+\d+\s*$',l)[1]=='yes' for n in['reimb','petty','report','barang','bayar','tunj','tunj2'] if os.path.exists(f'{TMP}/{n}.pdf') for l in subprocess.run(['pdffonts',f'{TMP}/{n}.pdf'],capture_output=True).stdout.decode().split('\n')[2:] if l.strip()))
    ok('Format','Kertas di layar sama dengan halaman PDF',g.evaluate("(async()=>{await openDoc('uji-reimb');return document.querySelectorAll('#box .hal').length})()")==int(re.search(r'Pages:\s+(\d+)',info(pdf(g,'uji-reimb','r2')))[1]))
    ok('Format','Mode gelap tidak mengubah kertas',g.evaluate("(()=>{const f=()=>{const h=halamanDari(cur).hal[0];$('#box').replaceChildren(h);const r=JSON.stringify([...h.querySelectorAll('*')].map(e=>{const s=getComputedStyle(e),b=e.getBoundingClientRect();return[s.color,s.backgroundColor,s.fontSize,b.width,b.height]}));return r};db.theme='light';theme();const a=f();db.theme='dark';theme();const b=f();db.theme='light';theme();paper();return a===b})()"))
    # ---------- 2. Excel
    import openpyxl
    for t,jml in[('reimb',None),('petty',660000),('report',660000),('barang',28000000),('tunj',None),('tunj2',None)]:
        r=g.evaluate("""async id=>{const d=db.docs.find(x=>x.id===id);await muatFoto(d);return (await keTeks(await buatExcel(d))).split(',')[1]}""",'uji-'+t);f=f'{TMP}/{t}.xlsx';open(f,'wb').write(base64.b64decode(r));wb=openpyxl.load_workbook(f);v=[x for w in wb for row in w.iter_rows(values_only=True) for x in row if x is not None];s=' '.join(map(str,v))
        ok('Excel',f'{t}: berkas terbuka dan isinya lengkap',len(v)>20 and ('Andi Wijaya' if t=='tunj2' else 'Raka Mahendra') in s and (jml is None or jml in v or f'{jml:,}' in s),f'{len(wb.worksheets)} lembar, {len(v)} sel')
    ok('Umum','Tidak ada error saat menyusun dokumen',not g.err,g.err[:2]);c.close()
    # ---------- 3. fungsi di tiga ukuran layar
    for nama,w,h,hp in[('HP',390,844,True),('Tablet',820,1100,True),('Komputer',1360,820,False)]:
        c=br.new_context(viewport={'width':w,'height':h},has_touch=hp,**({'is_mobile':hp} if PER!='firefox' else {}),accept_downloads=True);g=pakai(c);phone=g.evaluate("app.classList.contains('phone')");lebih=[]
        g.evaluate(ISI)
        for v in['home','docs','inbox','master','report','set']:
            g.evaluate(f"go('{v}')")
            if g.evaluate("$('#main').scrollWidth-$('#main').clientWidth")>1:lebih.append(v)
        ok(nama,'Enam layar muat tanpa geser samping',not lebih,lebih or '')
        for t in['reimb','petty','report','barang','bayar','tunj']:
            g.evaluate("go('home')");g.click(f'[data-new={t}]');g.fill('#wq','maju');g.click('[data-wp]');tunggu(g,"view==='edit'")
            pn=g.query_selector('#form input[data-num]');
            if pn:pn.fill('12500')
            g.wait_for_timeout(200)
            if phone:g.click('[data-tab=kertas]')
            n=g.locator('#box .hal').count();g.click('[data-a=finish]');b=g.query_selector('.sh').bounding_box()
            with g.expect_download() as d:g.click('[data-a=pdf]')
            f=f'{TMP}/x.pdf';d.value.save_as(f);ok(nama,f'{t}: buat, isi, lihat kertas, unduh PDF',n>=1 and open(f,'rb').read(5)==b'%PDF-' and b['x']>=0 and b['x']+b['width']<=w+1,d.value.suggested_filename);g.click('[data-a=close]')
        # ubah lewat kertas
        g.evaluate("openDoc('uji-petty')");tunggu(g,"cur&&cur.id==='uji-petty'")
        if phone:
            g.click('[data-tab=kertas]');g.click('#box [data-e="petty.rows.0.desc"]');g.fill('#pe2','Acara Uji');g.click('[data-pe]')
        else:
            g.click('#box [data-e="petty.rows.0.desc"]');g.keyboard.press('Control+A');g.keyboard.type('Acara Uji');g.keyboard.press('Enter');g.wait_for_timeout(150)
        ok(nama,'Ubah tulisan langsung di kertas',g.evaluate("cur.data.petty.rows[0].desc")=='Acara Uji' and 'Acara Uji' in g.inner_text('#box'));g.click('[data-a=undo]');g.wait_for_timeout(150);ok(nama,'Urungkan',g.evaluate("cur.data.petty.rows[0].desc")=='Go Live')
        # foto
        g.evaluate("openDoc('uji-tunj')");tunggu(g,"cur&&cur.id==='uji-tunj'");g.click('[data-tab=bukti]')
        fl=[]
        for i,s in enumerate(g.evaluate(FOTO,3)):fl.append(f'{TMP}/f{i}.jpg');open(fl[-1],'wb').write(base64.b64decode(s.split(',')[1]))
        g.set_input_files('#ph',fl);tunggu(g,'cur.data.proofs.length===3');g.select_option('[data-pd="2"]','2026-12-08')
        a=g.evaluate('cur.data.proofs[0].id');g.click('[data-geser="0"][data-k="1"]');ok(nama,'Foto: unggah tiga, atur tanggal, tukar urutan',g.evaluate('cur.data.proofs[1].id')==a and g.evaluate('cur.data.proofs[2].date')=='2026-12-08')
        g.click('[data-ubah="0"]');g.wait_for_selector('#efc');r0=g.evaluate('cur.data.proofs[0].ar');g.click('[data-a=efrot]');g.click('[data-a=efok]');tunggu(g,'!ef');ok(nama,'Foto: putar',abs(g.evaluate('cur.data.proofs[0].ar')*r0-1)<.02)
        g.click('[data-ubah="1"]');g.wait_for_selector('#efc');q=g.locator('#efc').bounding_box();g.mouse.move(q['x']+q['width']*.2,q['y']+q['height']*.2);g.mouse.down();g.mouse.move(q['x']+q['width']*.7,q['y']+q['height']*.7,steps=4);g.mouse.up();r1=g.evaluate('cur.data.proofs[1].ar');g.click('[data-a=efok]');tunggu(g,'!ef');ok(nama,'Foto: potong',g.evaluate('(async()=>(await gambarDari(FOTO.get(cur.data.proofs[1].id))).naturalWidth)()')<600)
        # ukuran foto dan nama penanda tangan
        g.select_option('#ukfoto','kecil');a=g.evaluate("cur.data.proofs.every(p=>p.lebar>0&&p.lebar<=60.7)");rs=g.locator('[data-uk="0"]');rs.evaluate("e=>{e.value=50;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}");lb=g.evaluate("parseFloat(halamanDari(cur).hal.flatMap(h=>[...h.querySelectorAll('.xg img')]).find(i=>i.src===FOTO.get(cur.data.proofs[0].id)).style.width)")
        ok(nama,'Foto: ukuran semua dan per foto',a and lb==50 and g.input_value('#ukfoto')=='atur',lb);g.click('[data-a=undo]');g.wait_for_timeout(150);b=g.evaluate("cur.data.proofs[0].lebar");g.select_option('#ukfoto','');ok(nama,'Foto: urungkan ukuran dan kembali ke otomatis',b!=50 and g.evaluate("cur.data.proofs.every(p=>!p.lebar)"))
        g.click('[data-tab=isi]');g.fill('[data-p="tunj.lead"]','Lead Lain');g.fill('[data-p="tunj.mgr"]','Manajer Lain');g.keyboard.press('Tab');tk=g.evaluate("halamanDari(cur).hal[0].textContent");ok(nama,'Nama Lead dan Manager diisi di form, tampil di kertas','Lead Lain' in tk and 'Manajer Lain' in tk and g.evaluate("db.isi.lead")=='Galih Prakoso')
        g.evaluate(f"cur.data.tunj.sg.lead.img={PARAF};form()");g.fill('[data-p="tunj.lead"]','Orang Baru');g.keyboard.press('Tab');g.wait_for_timeout(150);ok(nama,'Ganti nama melepas tanda tangan orang sebelumnya',g.evaluate("cur.data.tunj.sg.lead.img===null"))
        # paraf
        g.click('[data-tab=ttd]');g.click('[data-pf=draw][data-n="Budi Santoso"]');q=g.locator('#pad').bounding_box();g.mouse.move(q['x']+40,q['y']+100);g.mouse.down();[g.mouse.move(q['x']+40+i*18,q['y']+100+(-40 if i%2 else 30)) for i in range(8)];g.mouse.up();g.click('[data-a=padsave]')
        ok(nama,'Paraf: gambar, masuk ke kertas, dan tersimpan',g.evaluate("!!db.paraf['Budi Santoso']&&halamanDari(cur).hal[0].querySelectorAll('.pfl img').length")==1)
        pj=f'{TMP}/paraf.jpg';open(pj,'wb').write(base64.b64decode(g.evaluate("(()=>{const c=document.createElement('canvas');c.width=900;c.height=600;const x=c.getContext('2d');x.fillStyle='#ded8cd';x.fillRect(0,0,900,600);x.strokeStyle='#19203c';x.lineWidth=9;x.beginPath();x.moveTo(300,330);x.lineTo(380,220);x.lineTo(430,360);x.lineTo(620,300);x.stroke();return c.toDataURL('image/jpeg').split(',')[1]})()")))
        g.set_input_files('[data-ink="Rina Lestari"]',pj);tunggu(g,"!!db.paraf['Rina Lestari']");ok(nama,'Paraf dari foto: latar menjadi transparan',g.evaluate("(async()=>{const m=await gambarDari(db.paraf['Rina Lestari']),c=document.createElement('canvas');c.width=m.width;c.height=m.height;const x=c.getContext('2d');x.drawImage(m,0,0);return x.getImageData(0,0,1,1).data[3]===0&&m.width<420})()"))
        if phone:g.click('[data-tab=kertas]')
        e=g.locator('#box .mvb').first;e.scroll_into_view_if_needed();q=e.bounding_box();g.mouse.move(q['x']+q['width']/2,q['y']+q['height']/2);g.mouse.down();g.mouse.move(q['x']+q['width']/2+15,q['y']+q['height']/2+4,steps=3);g.mouse.up();ok(nama,'Paraf bisa digeser di kertas',g.evaluate("Object.values(cur.data.tunj.paraf).some(x=>x.dx>0)"))
        g.click('[data-a=finish]');g.click('[data-status=kirim]');ok(nama,'Status dokumen berubah',g.evaluate('cur.status')=='kirim');g.click('[data-a=dupdoc]');tunggu(g,"cur.id!=='uji-tunj'");n=g.evaluate('db.docs.length');g.click('[data-a=finish]');g.click('[data-a=deldoc]');g.click('#toast button');ok(nama,'Salin, hapus, lalu urungkan hapus',g.evaluate('db.docs.length')==n)
        g.evaluate("go('docs')");g.fill('#dq','pembiayaan');ok(nama,'Cari dokumen lewat nama klien',g.locator('#dl [data-open]').count()==1)
        g.evaluate("go('master')");g.click('[data-a=addp]');g.fill('#nk','201.BRU/2026');g.fill('#nn','Proyek Baru');g.click('[data-a=savep]');g.click('[data-mt=tim]');g.click('[data-a=adds]');g.fill('#sn','Tono');g.fill('#sj','Analis');g.click('[data-a=saves]');ok(nama,'Tambah proyek dan anggota tim',g.evaluate("db.projects.some(p=>p.code==='201.BRU/2026')&&db.staff.some(s=>s.nama==='Tono')"))
        g.evaluate('Simpan.tulis()');n=g.evaluate('db.docs.length');g.wait_for_timeout(200);g.reload();tunggu(g,"typeof db!=='undefined'&&db");ok(nama,'Data tetap ada setelah ditutup dan dibuka lagi',g.evaluate('db.docs.length')==n and g.evaluate("db.staff.some(s=>s.nama==='Tono')"))
        ok(nama,'Tidak ada error',not g.err,g.err[:2]);c.close()
    # ---------- 4. data
    c=br.new_context(viewport={'width':1360,'height':820},accept_downloads=True);g=pakai(c);g.evaluate(ISI);f1=f'{TMP}/f0.jpg';g.evaluate("openDoc('uji-report')");tunggu(g,"cur&&cur.id==='uji-report'");g.click('[data-tab=bukti]');g.set_input_files('#ph',f1);tunggu(g,'cur.data.proofs.length===1');g.evaluate("go('set')")
    with g.expect_download() as d:g.click('[data-a=cadang]')
    cad=f'{TMP}/cad.json';d.value.save_as(cad);ok('Data','Cadangan tidak memuat kunci Google',json.load(open(cad))['data']['g']['key']=='')
    c2=br.new_context(viewport={'width':1360,'height':820});g2=pakai(c2,False);g2.set_input_files('#bukadata',cad);tunggu(g2,'db.docs.length===7');g2.evaluate("openDoc('uji-report')");tunggu(g2,"cur&&cur.id==='uji-report'");ok('Data','Cadangan dibuka di perangkat baru, foto ikut',g2.evaluate('isiFoto(cur).proofs.length')==1 and g2.evaluate("total(cur)")==660000);g2.evaluate("go('set')");g2.set_input_files('#bukadata',cad);g2.wait_for_timeout(400);ok('Data','Cadangan yang sama dibuka dua kali tidak menggandakan',g2.evaluate('db.docs.length')==7);bad=f'{TMP}/b.json';open(bad,'w').write('{"a":1}');g2.set_input_files('#bukadata',bad);g2.wait_for_timeout(300);ok('Data','Berkas yang salah ditolak dengan pesan','bukan cadangan' in g2.inner_text('#toast'));c2.close()
    c3=br.new_context(viewport={'width':1360,'height':820});k=c3.new_page();k.goto(URL+'klasik.html');k.evaluate("async()=>{applyPriv(await(await fetch('tests/data-uji.json')).json());S.nama='Raka Mahendra';S.entries=[{id:'z',date:'2026-12-01',pid:S.projects[0].id,pem:'Rapat',hasil:'Done',items:[{t:'KRL',d:'A - B',a:3000}]}];localStorage.setItem(KEY,JSON.stringify(S))}");g3=c3.new_page();g3.goto(URL);tunggu(g3,"typeof db!=='undefined'&&db&&db.docs");g3.wait_for_timeout(300)
    ok('Data','Data generator lama di browser yang sama ikut pindah',g3.evaluate("db.staff.length===4&&db.projects.length===5&&db.docs.length===1&&total(db.docs[0])===3000&&codes(db.docs[0])[0]==='101.MJU/2026'"));c3.close()
    g.evaluate("""async()=>{const d=blank('tunj');d.id='lama-tunj';d.data.tunj.lead='';d.data.tunj.mgr='';db.docs.push(d);save(d);db.v=1;await Simpan.tulis()}""");g.reload();tunggu(g,"typeof db!=='undefined'&&db&&db.v===2");ok('Data','Draf lama yang nama Lead-nya kosong dilengkapi dari Pengaturan',g.evaluate("(t=>t.lead==='Galih Prakoso'&&t.mgr==='Maya Kartika')(db.docs.find(d=>d.id==='lama-tunj').data.tunj)"));g.evaluate("(()=>{const d=db.docs.find(d=>d.id==='lama-tunj');db.docs.splice(db.docs.indexOf(d),1);save(d)})()")
    # tempel kode proyek
    g.evaluate("go('master')");g.click('[data-a=kodes]');g.fill('#mt','Tahun\tKode Project\tCustomer\tProject\n2026\t150.TPL/2026\tPT Tempel\tProyek Tempel\n2024\t001.OLD/2024\tPT Lama\tLama');g.click('[data-a=tempelkode]');ok('Data','Tempel kode proyek dari Sheet, disaring menurut tahun',g.evaluate("db.projects.some(p=>p.code==='150.TPL/2026'&&p.company==='PT Tempel')&&!db.projects.some(p=>p.code==='001.OLD/2024')"))
    g.evaluate("""()=>{const d=blank('petty');d.data.petty.rows[0].desc='<img src=x onerror="window.JEBOL=1">';d.data.nama='<b onclick=1>x</b>';db.docs.push(d);save(d);openDoc(d.id)}""");g.wait_for_timeout(400);g.evaluate("go('docs')");g.wait_for_timeout(200);ok('Data','Isian berisi kode HTML tampil sebagai teks biasa',not g.evaluate('window.JEBOL'))
    # ---------- 5. impor struk
    g.evaluate("openDoc('uji-reimb')");tunggu(g,"cur&&cur.id==='uji-reimb'");n0=g.evaluate("sum(cur.data.entries,e=>e.items.length)");g.click('[data-a=impor]');fr=None
    for _ in range(80):
        fr=next((x for x in g.frames if 'klasik' in x.url),None)
        if fr:
            try:
                if fr.evaluate("typeof __isi!=='undefined'&&getComputedStyle(document.querySelector('#gmodal')).display==='flex'"):break
            except Exception:pass
        g.wait_for_timeout(100)
    fr.evaluate("f=>{const p=S.projects.find(x=>x.code==='103.SJT/2026').id;gMerge([{on:true,target:'reimb',date:'2026-12-14',pid:p,t:'Go Ride',d:'',o:'Stasiun Sudirman',s:'Kantor',amt:17500,ref:'RB-1',img:f,imgAr:1.5,kind:'ride'}]);G.forEach(r=>{r.on=true;r.target='reimb';r.pid=p});gRender()}",foto[1]);fr.click('[data-g=ok]');tunggu(g,"!document.querySelector('#impor')");g.wait_for_timeout(500)
    ok('Impor','Hasil impor struk masuk ke reimbursement beserta fotonya',g.evaluate("cur.data.entries.some(e=>e.date==='2026-12-14'&&e.items.some(i=>+i.a===17500))") and g.evaluate("sum(cur.data.entries,e=>e.items.length)")==n0+1 and g.evaluate('cur.data.proofs.length')>=1)
    ok('Data','Tidak ada error',not g.err,g.err[:2]);c.close()
    # ---------- 6. Google (skrip asli di atas layanan tiruan)
    c=br.new_context(viewport={'width':1360,'height':820},service_workers='block');K=gkirim('/keadaan')['kunci']
    putus=[False]
    def tuju(r):
        if putus[0]:return r.abort()
        b=OP.open(urllib.request.Request(f'http://127.0.0.1:{GP}/',data=r.request.post_data_buffer)).read();r.fulfill(status=200,body=b,headers={'Access-Control-Allow-Origin':'*','Content-Type':'application/json'})
    c.route('https://script.google.com/**',tuju);g=pakai(c);g.evaluate(ISI);g.evaluate("go('set')");g.click('[data-a=connect]');g.fill('#gu','https://script.google.com/macros/s/AKfyUji_123/exec');g.fill('#gk','salah');g.click('[data-a=doconnect]');tunggu(g,"document.querySelector('#toast').innerText.startsWith('Gagal')");ok('Google','Kunci yang salah ditolak','Kunci tidak cocok' in g.inner_text('#toast') and not g.evaluate('db.g.on'),g.inner_text('#toast'))
    g.fill('#gk',K);g.click('[data-a=doconnect]');tunggu(g,'db.g.on&&db.g.last');s=gkirim('/keadaan');ok('Google','Tersambung; proyek dan tim masuk ke Sheets',len(s['sheet']['Proyek'])==6 and len(s['sheet']['Tim'])==5);ok('Google','Pilihan Google Form mengikuti tim dan proyek aktif',s['form'][0][1]==['Budi Santoso','Rina Lestari','Dimas Pratama','Sari Wulandari'] and len(s['form'][1][1])==3)
    ac=s['acara'];ok('Google','Pengingat Calendar 2 hari sebelum batas',sorted(x['tanggal'] for x in ac)==['2026-12-10','2026-12-12'],[x['judul'] for x in ac])
    g.evaluate("openDoc('uji-tunj')");tunggu(g,"cur&&cur.id==='uji-tunj'");g.click('[data-a=finish]');g.click('[data-a=drive]');tunggu(g,"cur.drive&&cur.status==='ttd'");s=gkirim('/keadaan');n='261211 - Pengajuan Tunjangan - Solusi Log Terpusat - MJU.pdf';ok('Google','PDF tersimpan di folder yang benar',n in s['drive']['Pengajuan/'].get('Tunjangan/',{}).get('MJU/',{}).get('2612/',{}),n);ok('Google','Tercatat di Register',s['sheet']['Register'][1][0]=='uji-tunj' and s['sheet']['Register'][1][7]==4)
    g.wait_for_timeout(300);g.click('[data-a=drive]');g.wait_for_timeout(2500);s=gkirim('/keadaan');ok('Google','Simpan ulang memperbarui, tidak menggandakan',len(s['sheet']['Register'])==2 and len(s['drive']['Pengajuan/']['Tunjangan/']['MJU/']['2612/'])==1)
    sg=f'{TMP}/scan.pdf';open(sg,'wb').write(open(f'{TMP}/tunj.pdf','rb').read());g.set_input_files('#signed',sg);tunggu(g,'!!cur.signed');g.wait_for_timeout(300);g.click('[data-a=mail]');g.click('[data-a=domail]');tunggu(g,"document.querySelector('#toast').innerText.includes('Gmail')");s=gkirim('/keadaan');ok('Google','Email menjadi draf dengan lampiran bertanda tangan',len(s['draf'])==1 and s['draf'][0]['lampiran'][0][0].endswith('_Signed.pdf') and s['draf'][0]['lampiran'][0][2]=='%PDF-' and s['draf'][0]['kepada']=='finance.fanintek@gmail.com')
    putus[0]=True;g.evaluate("openDoc('uji-petty')");tunggu(g,"cur&&cur.id==='uji-petty'");g.click('[data-a=finish]');g.click('[data-a=drive]');tunggu(g,'db.queue.length===1');putus[0]=False;g.evaluate("dispatchEvent(new Event('online'))");tunggu(g,'db.queue.length===0');s=gkirim('/keadaan');ok('Google','Kiriman saat internet putus masuk antrean, lalu terkirim',len(s['sheet']['Register'])==3 and '261208 - Pengajuan Petty Cash - Raka.pdf' in json.dumps(s['drive']))
    J=foto[0].split(',')[1];P=base64.b64encode(open(pj,'rb').read()).decode();hr=g.evaluate('addD(TODAY,-2)')
    for nm in['Budi Santoso','Rina Lestari']:gkirim('/isiform',json.dumps({'Nama':nm,'Proyek':'101.MJU/2026 | PT Bank Maju Bersama','Tanggal lembur':hr,'Jam mulai':'19:00','Jam selesai':'21:30','Uraian tugas':'Pengecekan storage','Hasil pekerjaan':'Selesai','Foto bukti':[J,J,J],'Foto paraf':[P]}))
    g.evaluate("go('inbox')");g.click('[data-a=sync]');tunggu(g,'db.inbox.length===2');g.click('[data-acc]');tunggu(g,"view==='edit'&&cur&&cur.type==='tunj'&&cur.id!=='uji-tunj'");ok('Google','Kiriman form menjadi satu draf, tiga foto per orang dan paraf ikut',g.evaluate("cur.data.tunj.rows.length===1&&cur.data.tunj.rows[0].people.length===2&&cur.data.proofs.length===6&&Object.keys(cur.data.tunj.paraf).length===2&&cur.data.tunj.rows[0].mulai==='19.00'"))
    g.wait_for_timeout(500);g.evaluate("(async()=>{await Google_.sinkron()})()");g.wait_for_timeout(600);ok('Google','Kiriman yang sudah diproses tidak muncul lagi',g.evaluate('db.inbox.length')==0)
    g.evaluate("(async()=>{db.projects=db.projects.filter(p=>p.code!=='095.NSA/2025');db.hapus.proyek.push('095.NSA/2025');await Google_.sinkron()})()");g.wait_for_timeout(600);ok('Google','Proyek yang dihapus di aplikasi ikut hilang di Sheets','095.NSA/2025' not in json.dumps(gkirim('/keadaan')['sheet']['Proyek']) and not g.evaluate("db.projects.some(p=>p.code==='095.NSA/2025')"))
    g.evaluate("go('master')");g.evaluate("formProyek(db.projects.find(p=>p.code==='103.SJT/2026').id)");g.fill('#np','Lukman');g.click('[data-a=savep]');g.evaluate('(async()=>{await Google_.sinkron()})()');g.wait_for_timeout(500);ok('Google','Perubahan proyek di aplikasi ikut ke Sheets','Lukman' in json.dumps(gkirim('/keadaan')['sheet']['Proyek']) and g.evaluate("db.projects.find(p=>p.code==='103.SJT/2026').pic")=='Lukman')
    c4=br.new_context(viewport={'width':1360,'height':820},service_workers='block');c4.route('https://script.google.com/**',tuju);h=pakai(c4,False);h.evaluate("go('set')");h.click('[data-a=connect]');h.fill('#gu','https://script.google.com/macros/s/AKfyUji_123/exec');h.fill('#gk',K);h.click('[data-a=doconnect]');tunggu(h,'db.g.on&&db.g.last&&db.projects.length>0');h.evaluate("go('set')");h.click('[data-a=pulih]');tunggu(h,'db.docs.length>=7');ok('Google','Perangkat kedua memulihkan dokumen dari Drive',h.evaluate("db.docs.some(d=>d.id==='uji-reimb')"));n4=len(gkirim('/keadaan')['acara']);ok('Google','Perangkat baru tidak menimpa cadangan dan pengingat yang ada',n4>=1 and h.evaluate("db.alat.length>3"));c4.close()
    ok('Google','Tidak ada error',not g.err,g.err[:2]);c.close()
    # ---------- 7. offline dan pembaruan
    if PER!='webkit':
        c=br.new_context(viewport={'width':390,'height':844},accept_downloads=True);g=pakai(c);g.evaluate('navigator.serviceWorker.ready.then(()=>1)');tunggu(g,"caches.keys().then(k=>caches.open(k[0])).then(c=>c.keys()).then(k=>k.length>30)");g.reload();tunggu(g,'!!navigator.serviceWorker.controller&&typeof db!=="undefined"&&db');c.set_offline(True);srv.RequestHandlerClass=None if False else srv.RequestHandlerClass;g.reload();tunggu(g,"typeof db!=='undefined'&&db&&db.staff.length===4");ok('Offline','Aplikasi terbuka tanpa internet, data tetap ada','offline' in g.inner_text('#net').lower())
        g.click('[data-new=bayar]');g.click('[data-wp] >> nth=0');tunggu(g,"view==='edit'");g.click('[data-a=finish]')
        with g.expect_download() as d:g.click('[data-a=pdf]')
        ok('Offline','Membuat dokumen dan PDF tanpa internet',d.value.suggested_filename.endswith('.pdf'));c.set_offline(False)
        sw=open(os.path.join(AKAR,'sw.js')).read();v=re.search(r"VERSI='([\d.]+)'",sw)[1];Q.ubah['/sw.js']=sw.replace(f"VERSI='{v}'","VERSI='9.9.9'");g.evaluate("closeS();navigator.serviceWorker.getRegistration().then(r=>r.update())");tunggu(g,'vw.baru===true');g.evaluate("go('set')");g.click('[data-a=perbarui]');tunggu(g,"typeof vw!=='undefined'&&!vw.baru&&db&&caches.keys().then(k=>k.includes('form-keuangan-9.9.9')&&k.filter(x=>/-\\d/.test(x)).length===1)");ok('Offline','Versi baru dipasang lewat tombol Perbarui, data tetap ada',g.evaluate('db.docs.length')==1);Q.ubah.clear();c.close()
        ok('Offline','Nomor versi sama di sw.js dan data.js',f"VERSI='{v}'" in open(os.path.join(AKAR,'js/data.js')).read())
        m=json.load(open(os.path.join(AKAR,'manifest.webmanifest')));from PIL import Image
        ok('Offline','Manifest dan ikon lengkap',all(f"{Image.open(os.path.join(AKAR,i['src'])).width}x" in i['sizes'] for i in m['icons']) and m['display']=='standalone')
        br_=re.findall(r'"([^"]+)"',re.search(r'BERKAS=\[(.*?)\]',sw,re.S)[1]);ada=[x for x in br_ if x!='./' and not os.path.exists(os.path.join(AKAR,x))];ok('Offline','Semua berkas offline tersedia',not ada and all(f'js/{x}' in br_ for x in os.listdir(AKAR+'/js')),ada or len(br_))
    br.close()
goo.terminate()
gagal=[h for h in HASIL if not h[2]];print(f'\n{len(HASIL)-len(gagal)} dari {len(HASIL)} lolos ({PER})')
if os.environ.get('LAPORAN'):json.dump(HASIL,open(os.environ['LAPORAN'],'w'),ensure_ascii=False,indent=0)
sys.exit(1 if gagal else 0)
