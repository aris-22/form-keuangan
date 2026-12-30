"""Membuat ulang tangkapan layar di docs/gambar. Semua isinya karangan. Jalankan: python3 tests/tangkap.py"""
import functools,http.server,io,json,os,subprocess,threading,time,urllib.request,base64
from PIL import Image
from playwright.sync_api import sync_playwright
AKAR=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=os.path.join(AKAR,'docs','gambar')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=AKAR));threading.Thread(target=srv.serve_forever,daemon=True).start();URL=f'http://127.0.0.1:{srv.server_port}/'
GP=8156;goo=subprocess.Popen(['node',os.path.join(AKAR,'tests','google-tiruan.js'),str(GP)],stdout=subprocess.PIPE);goo.stdout.readline();OP=urllib.request.build_opener(urllib.request.ProxyHandler({}))
def gk(j,d=None):return json.loads(OP.open(urllib.request.Request(f'http://127.0.0.1:{GP}{j}',data=d)).read())
GBR="""()=>{const c=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c.toDataURL('image/jpeg',.85)};
const struk=(toko,isi,tot)=>c(600,900,(x,w,h)=>{x.fillStyle='#e9e4da';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(70,40,460,820);x.fillStyle='#222';x.textAlign='center';x.font='bold 34px sans-serif';x.fillText(toko,300,110);x.font='22px monospace';x.fillText('Jl. Contoh No. 1',300,150);x.fillText('------------------------------',300,190);x.textAlign='left';isi.forEach((r,i)=>{x.fillText(r[0],100,250+i*46);x.textAlign='right';x.fillText(r[1],500,250+i*46);x.textAlign='left'});x.fillText('------------------------------',100,250+isi.length*46);x.font='bold 28px monospace';x.fillText('TOTAL',100,310+isi.length*46);x.textAlign='right';x.fillText(tot,500,310+isi.length*46)});
const layar=(judul,warna)=>c(1100,680,(x,w,h)=>{x.fillStyle='#10192b';x.fillRect(0,0,w,h);x.fillStyle=warna;x.fillRect(0,0,w,54);x.fillStyle='#fff';x.font='bold 26px sans-serif';x.fillText(judul,24,37);x.font='20px monospace';x.fillStyle='#8fe3c0';for(let i=0;i<14;i++)x.fillText('$ service-'+(i+1)+' status: running   uptime '+(3+i*7)+'m',30,110+i*38);x.fillStyle='#2b6cb0';for(let i=0;i<9;i++)x.fillRect(680+i*42,600-(60+i*37%190),26,60+i*37%190)});
return{a:struk('KEDAI CONTOH',[['Kopi susu x12','300.000'],['Air mineral x12','120.000']],'420.000'),b:struk('ROTI CONTOH',[['Roti isi x12','240.000']],'240.000'),c:layar('Pemantauan server','#1f4b99'),d:layar('Hasil penyesuaian','#7a3b9a'),e:layar('Standby patching','#1c6b4a')}}"""
TTD="""b=>{const c=document.createElement('canvas');c.width=420;c.height=190;const x=c.getContext('2d');x.lineWidth=6;x.lineCap=x.lineJoin='round';x.strokeStyle='#111';x.beginPath();let y=95;x.moveTo(20,120);for(let i=0;i<9;i++){const p=20+i*44,q=95+Math.sin(i*b+b)*70;x.quadraticCurveTo(p+12,y-40*Math.cos(i*b),p+40,q);y=q}x.stroke();x.beginPath();x.moveTo(40,160);x.quadraticCurveTo(220,130+b*8,400,150);x.stroke();return c.toDataURL()}"""
ISI="""async f=>{const G=f.g,P=c=>db.projects.find(p=>p.code===c),a='101.MJU/2026',b='103.SJT/2026',c='102.PCT/2026',D=n=>addD(TODAY,n),foto=async(k,d)=>{const id=uid()+uid();await Simpan.foto.put(id,G[k]);const m=await gambarDari(G[k]);return{id,ar:m.width/m.height,...(d?{date:d}:{})}};
db.me.sign=f.t[0];['Budi Santoso','Rina Lestari','Dimas Pratama','Galih Prakoso','Andi Wijaya'].forEach((n,i)=>db.paraf[n]=f.t[i+1]);db.docs=[];
const mk=async(id,t,st,up,p,fn)=>{const d=blank(t,{proj:P(p)});await fn(d.data);d.id=id;d.status=st;d.date=tanggal(d);d.up=Date.now()-up*36e5;db.docs.push(d);save(d)},IT=(...L)=>L.map(([t,d,a])=>({t,d,a})),org=(...n)=>n.map(x=>({...db.staff.find(s=>s.nama===x)}));
await mk('d1','reimb','draf',1,a,s=>{s.sign.img=f.t[0];s.entries=[{id:'1',date:D(-9),pid:P(b).id,pem:'Weekly Meeting',hasil:'Done',items:IT(['Go Ride','St. Sudirman - Kantor PDAM',15500],['Go Ride','Kantor PDAM - Bank Maju',15500])},{id:'2',date:D(-9),pid:P(a).id,pem:'Monitoring - Development',hasil:'Done',items:IT(['Go Ride','Bank Maju - St. Tanah Abang',9000])},{id:'3',date:D(-6),pid:P(a).id,pem:'Monitoring - Development',hasil:'Done',items:IT(['KRL','St. Bekasi - St. Sudirman',3000],['Go Ride','St. Sudirman - Bank Maju',15500],['Go Ride','Bank Maju - St. Tanah Abang',9000],['KRL','St. Tanah Abang - St. Bekasi',3000])}]});
await mk('d2','tunj','draf',3,a,async s=>{Object.assign(s.tunj,{signer:'pm',tgl:TODAY,lokasi:'PT Bank Maju Bersama',alasan:'Terdapat urgent request'});s.tunj.rows=[{id:'1',date:D(-6),kode:a,uraian:'Pertemuan koordinasi integrasi data dan perubahan konfigurasi',hasil:'Done',mulai:'17.23',selesai:'20.30',people:org('Budi Santoso','Rina Lestari')},{id:'2',date:D(-2),kode:a,uraian:'Penambahan rules sesuai permintaan user',hasil:'Done',mulai:'19.00',selesai:'21.30',people:org('Budi Santoso','Rina Lestari')}];s.tunj.paraf={'Budi Santoso':{img:f.t[1],h:9,dx:0,dy:0},'Rina Lestari':{img:f.t[2],h:9,dx:0,dy:0}};s.tunj.sg.pm={img:f.t[0],h:10,dx:0,dy:0};s.tunj.sg.lead={img:f.t[4],h:10,dx:0,dy:0};s.proofs=[await foto('c',D(-6)),await foto('d',D(-2)),await foto('c',D(-2))]});
await mk('d3','tunj','ttd',30,c,async s=>{Object.assign(s.tunj,{signer:'client',client:'Andi Wijaya',tgl:D(-3),lokasi:'PT Pembiayaan Contoh, Tbk',alasan:'Aktivitas dilakukan di luar jam kerja'});s.tunj.rows=[{id:'1',date:D(-7),kode:c,uraian:'Standby patching kernel',hasil:'Proses patching berjalan lancar',mulai:'22.00',selesai:'01.00',people:org('Dimas Pratama')}];s.tunj.paraf={'Dimas Pratama':{img:f.t[3],h:9,dx:0,dy:0}};s.tunj.sg.pm={img:f.t[5],h:10,dx:0,dy:0};s.tunj.sg.lead={img:f.t[4],h:10,dx:0,dy:0};s.proofs=[await foto('e',D(-7)),await foto('c',D(-7))]});
await mk('d4','petty','bayar',200,b,s=>{s.petty.tgl=D(-17);s.petty.sg.a.img=f.t[0];s.petty.rows=[{id:'1',date:D(-16),pid:P(b).id,desc:'UAT aplikasi',people:'- FAN : 4 orang\\n- PDAM : Estimasi 8 orang',items:[{jenis:'Kopi',qty:12,harga:35000},{jenis:'Snack',qty:12,harga:20000}]}]});
await mk('d5','report','kirim',150,b,async s=>{s.report.kegiatan='UAT aplikasi';s.report.masuk=660000;s.report.rows=[{id:'1',date:D(-16),pid:P(b).id,people:'- FAN : 4 orang\\n- PDAM : 8 orang',pem:'UAT aplikasi',hasil:'Done',groups:[{name:'Kopi',lines:[{t:'Kedai Contoh - 12 Pax',a:420000}]},{name:'Snack',lines:[{t:'Roti Contoh - 12 Pax',a:240000}]}]}];s.proofs=[await foto('a'),await foto('b')]});
await mk('d6','bayar','kirim',90,a,s=>{Object.assign(s.bayar,{tgl:D(-20),detail:'Penambahan SSD pada NAS'});s.bayar.sg.img=f.t[0];s.bayar.rows=[{id:'1',material:'Kuping Rack Mount',ket:'Part untuk menyesuaikan *fixed shelf* server',qty:1,satuan:'Pasang',harga:89000},{id:'2',material:'Cagenut & Screw M06',ket:'Baut tambahan untuk pemasangan dan cadangan',qty:10,satuan:'Pcs',harga:18640}]});
await mk('d7','barang','bayar',400,a,s=>{s.barang.tgl=D(-24);s.barang.detail=['Perangkat untuk akses proyek'];s.barang.sg.a.img=s.barang.sg.b.img=f.t[0];s.barang.rows=[{id:'1',nama:'Laptop 14 inci Core i5 16GB 512GB SSD',kode:a,desc:'Kebutuhan untuk akses proyek sesuai ketentuan klien',qty:2,harga:14000000,link:'https://shopee.co.id/contoh-laptop'}]});
db.docs.find(d=>d.id==='d1').up=Date.now();await Simpan.tulis();go('home')}"""
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--no-sandbox'])
    K=gk('/keadaan')['kunci']
    def tuju(r):r.fulfill(status=200,body=OP.open(urllib.request.Request(f'http://127.0.0.1:{GP}/',data=r.request.post_data_buffer)).read(),headers={'Access-Control-Allow-Origin':'*','Content-Type':'application/json'})
    def baru(w,h,s,hp):
        c=br.new_context(viewport={'width':w,'height':h},device_scale_factor=s,has_touch=hp,is_mobile=hp,locale='id-ID',timezone_id='Asia/Jakarta');c.route('https://script.google.com/**',tuju);g=c.new_page();g.goto(URL);g.wait_for_timeout(700);return g
    def foto(g,n,el=None):
        g.evaluate("document.querySelector('#toast').classList.remove('on')");g.wait_for_timeout(350);b=(g.locator(el) if el else g).screenshot();i=Image.open(io.BytesIO(b)).convert('RGB');i.save(os.path.join(OUT,n+'.jpg'),quality=86);print(n,i.size)
    def isi(g):
        g.set_input_files('#bukadata',os.path.join(AKAR,'tests','data-uji.json'));g.wait_for_timeout(400);g.evaluate(ISI,{'g':g.evaluate(GBR),'t':[g.evaluate(TTD,x) for x in(1.3,.9,1.7,2.1,2.6,3.2)]});g.wait_for_timeout(600)
    k=baru(1280,800,1.25,False);foto(k,'01-siapkan');isi(k);foto(k,'02-beranda')
    k.click('[data-a=new]');foto(k,'04-dokumen-baru');k.click('[data-wt=tunj]');foto(k,'05-pilih-proyek');k.click('[data-a=close]')
    k.evaluate("openDoc('d1')");k.wait_for_timeout(700);foto(k,'06-editor')
    k.evaluate("openDoc('d2')");k.wait_for_timeout(600);foto(k,'09-tunjangan');k.click('[data-tab=bukti]');k.select_option('#ukfoto','sedang');k.wait_for_timeout(300);k.evaluate("$('#desk').scrollTop=1e5");foto(k,'10-bukti');k.select_option('#ukfoto','');k.click('[data-ubah="0"]');k.wait_for_timeout(300);q=k.locator('#efc').bounding_box();k.mouse.move(q['x']+q['width']*.05,q['y']+q['height']*.05);k.mouse.down();k.mouse.move(q['x']+q['width']*.6,q['y']+q['height']*.85,steps=3);k.mouse.up();foto(k,'11-ubah-foto');k.click('[data-a=close]');k.click('[data-tab=ttd]');foto(k,'12-paraf')
    k.click('[data-a=finish]');foto(k,'14-periksa');k.click('[data-a=close]')
    k.evaluate("go('docs')");foto(k,'03-dokumen');k.evaluate("go('master')");foto(k,'17-proyek');k.click('[data-a=kodes]');foto(k,'18-kode-proyek');k.click('[data-a=close]');k.evaluate("go('report')");foto(k,'19-laporan')
    k.evaluate("go('set')");foto(k,'20-pengaturan');k.click('[data-a=connect]');foto(k,'21-sambungkan');k.fill('#gu','https://script.google.com/macros/s/AKfyContoh/exec');k.fill('#gk',K);k.click('[data-a=doconnect]');k.wait_for_timeout(2500)
    J=k.evaluate(GBR);hr=k.evaluate('addD(TODAY,-2)')
    for nm,q in[('Budi Santoso','101.MJU/2026 | PT Bank Maju Bersama'),('Rina Lestari','101.MJU/2026 | PT Bank Maju Bersama'),('Dimas Pratama','102.PCT/2026 | PT Pembiayaan Contoh, Tbk')]:gk('/isiform',json.dumps({'Nama':nm,'Proyek':q,'Tanggal lembur':hr,'Jam mulai':'19:00','Jam selesai':'21:30','Uraian tugas':'Pengecekan storage dan pembersihan index lama','Hasil pekerjaan':'Selesai','Foto bukti':[J['c'].split(',')[1]]}).encode())
    k.evaluate("go('inbox')");k.click('[data-a=sync]');k.wait_for_timeout(1500);foto(k,'16-lembur-masuk');k.evaluate("go('set')");foto(k,'22-tersambung')
    k.evaluate("openDoc('d1')");k.wait_for_timeout(300);k.click('[data-a=finish]');k.click('[data-a=mail]');foto(k,'15-email');k.click('[data-a=close]')
    k.click('[data-a=impor]');k.wait_for_timeout(2500);foto(k,'13-impor');k.evaluate("document.querySelector('#impor').remove()")
    k.evaluate("db.theme='dark';theme();openDoc('d3')");k.wait_for_timeout(700);foto(k,'08-gelap')
    # kertas tiap jenis, langsung dari PDF
    for i,(d,n) in enumerate([('d1','reimbursement'),('d4','petty-cash'),('d5','report'),('d7','barang'),('d6','pembayaran'),('d2','tunjangan-pm'),('d3','tunjangan-client')]):
        b=k.evaluate("async id=>{const d=db.docs.find(x=>x.id===id);await muatFoto(d);return(await keTeks(await buatPdf(d))).split(',')[1]}",d);open('/tmp/_k.pdf','wb').write(base64.b64decode(b));subprocess.run('rm -f /tmp/_k-*.png;pdftoppm -r 96 -png /tmp/_k.pdf /tmp/_k',shell=True);L=[Image.open('/tmp/'+x).convert('RGB') for x in sorted(os.listdir('/tmp')) if x.startswith('_k-')][:2]
        w=sum(x.width for x in L)+20*(len(L)+1);h=max(x.height for x in L)+40;o=Image.new('RGB',(w,h),'#dfe5ec');X=20
        for x in L:o.paste(x,(X,20));X+=x.width+20
        o.save(os.path.join(OUT,f'kertas-{n}.jpg'),quality=86);print(n,len(L))
    # HP: tiga layar berdampingan
    h=baru(390,844,2,True);isi(h);S=[]
    def hp():h.evaluate("document.querySelector('#toast').classList.remove('on')");h.wait_for_timeout(400);S.append(Image.open(io.BytesIO(h.screenshot())).convert('RGB'))
    def gabung(n):
        o=Image.new('RGB',(sum(x.width for x in S)+40*(len(S)+1),S[0].height+80),'#dfe5ec');X=40
        for x in S:o.paste(x,(X,40));X+=x.width+40
        o=o.resize((o.width*2//3,o.height*2//3),Image.LANCZOS);o.save(os.path.join(OUT,n+'.jpg'),quality=86);print(n,o.size);S.clear()
    hp();h.evaluate("openDoc('d1')");h.wait_for_timeout(600);hp();h.click('[data-tab=kertas]');hp();gabung('hp-1-isi')
    h.click('#box [data-e]:not(:empty)');hp();h.click('[data-a=close]');h.evaluate("openDoc('d2')");h.wait_for_timeout(500);h.click('[data-tab=ttd]');hp();h.evaluate("(()=>{cur.data.tunj.paraf={};form()})()");h.click('[data-pf=draw]');q=h.locator('#pad').bounding_box();h.mouse.move(q['x']+50,q['y']+110);h.mouse.down();[h.mouse.move(q['x']+50+i*22,q['y']+100+(-48 if i%2 else 34),steps=3) for i in range(11)];h.mouse.up();hp();gabung('hp-2-paraf')
    h.evaluate("closeS();db.theme='dark';theme();go('home')");h.wait_for_timeout(400);hp();h.evaluate("go('docs')");hp();h.evaluate("openDoc('d1')");h.wait_for_timeout(500);h.click('[data-a=finish]');hp();gabung('hp-3-gelap')
    br.close()
goo.terminate()
