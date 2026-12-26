import os,subprocess
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE)
APP=os.path.join(ROOT,"index.html");ORIG="/tmp/fk_orig.html"
os.makedirs("shots",exist_ok=True)
open(ORIG,"wb").write(subprocess.check_output(["git","-C",ROOT,"show","main:index.html"]))
import json, re, sys
from playwright.sync_api import sync_playwright
SEED = """
(()=>{
 const p1=S.projects[0].id,p2=S.projects[1].id,p3=S.projects[2].id;
 S.entries=[
  {id:'e1',date:'2026-11-13',pid:p2,pem:'Weekly Meeting',hasil:'Done',items:[{t:'Go Ride',d:'St. Sudirman - Bank DKI Pamjaya',a:15500},{t:'Go Ride',d:'Pam Lama - Learning Center BTN',a:15500}]},
  {id:'e2',date:'2026-11-13',pid:p1,pem:'Monitoring - Development',hasil:'Done',items:[{t:'KRL',d:'St. Bekasi - St. Sudirman',a:3000}]},
  {id:'e3',date:'2026-11-17',pid:p1,pem:'Monitoring - Development',hasil:'Done',items:[]}];
 S.sign.fin='Dina';
 S.petty.rows=[{id:'p1',date:'2026-12-10',pid:p2,desc:'Go Live',people:'- FAN : Aris, Gyga [4]\\n- PAM Jaya : 8 orang',items:[{jenis:'Kopi',qty:12,harga:35000},{jenis:'Snack',qty:2,harga:50000}]}];
 S.report.rows=[{id:'r1',date:'2026-12-08',pid:p2,people:'- FAN : Aris, Aula',pem:'UAT',hasil:'Done',groups:[{name:'Kopi',lines:[{t:'Toko Kopi Tuku',a:283500},{t:'Tambahan',a:10000}]},{name:'Transportasi',lines:[{t:'Go Car',a:50000}]}]}];
 S.report.masuk=500000;
 S.barang.rows=[{id:'b1',nama:'Laptop Lenovo',kode:'229.BSN/2026',desc:'Untuk akses proyek',qty:2,harga:14000000,link:'https://shopee.co.id/abc'},{id:'b2',nama:'Adaptor LAN',kode:'166.BTN/2025',desc:'Koneksi LAN',qty:3,harga:90000,link:''}];
 S.tunj.rows=[{id:'t1',date:'2026-12-05',kode:'166.BTN/2025',uraian:'Menambah rules baru\\nparsing field',hasil:'Done',mulai:'11.42',selesai:'13.41',people:[{nama:'Syauqi Nur Muhammad',jabatan:'Sys. Admin',jf:''},{nama:'Pratama Varian',jabatan:'Sys. Admin',jf:''}]},
  {id:'t2',date:'2026-12-01',kode:'166.BTN/2025',uraian:'Meeting',hasil:'Done',mulai:'17.23',selesai:'20.30',people:[{nama:'Syauqi Nur Muhammad',jabatan:'Sys. Admin',jf:''}]}];
})()
"""
DUMP = """
(doc)=>{S.doc=doc;renderForm();setZoom(1);
 const root=document.querySelector('#formdoc'),R=root.getBoundingClientRect();
 const html=root.innerHTML.replace(/ data-e="[^"]*"/g,'').replace(/ data-et="[^"]*"/g,'').replace(/ contenteditable="[^"]*"/g,'').replace(/ spellcheck="[^"]*"/g,'');
 const rects=[...root.querySelectorAll('*')].map(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return [e.tagName,Math.round((r.left-R.left)*10)/10,Math.round((r.top-R.top)*10)/10,Math.round(r.width*10)/10,Math.round(r.height*10)/10,c.fontSize,c.fontWeight,c.color,c.backgroundColor,c.borderTopWidth,c.textAlign].join('|')});
 return {html,rects}}
"""
def run(path, theme=None):
    out={}
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        ctx=b.new_context(viewport={"width":1500,"height":1000})
        if theme: ctx.add_init_script(f"localStorage.setItem('fk_theme','{theme}')")
        pg=ctx.new_page(); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e)))
        pg.goto("file://"+path); pg.emulate_media(media="print")
        pg.evaluate(SEED)
        for d in ["reimb","petty","report","barang","tunj"]:
            out[d]=pg.evaluate(DUMP,d)
            pg.screenshot(path=f"shots/reg_{path.split('/')[-1][:-5]}_{theme or 'x'}_{d}.png",clip=pg.evaluate("(()=>{const r=document.querySelector('#formdoc').getBoundingClientRect();return {x:r.left,y:r.top,width:r.width,height:Math.min(r.height,1100)}})()"))
        b.close()
    return out,errs
o,e1=run(ORIG)
ok=True
for theme in [None,"dark"]:
    n,e2=run(APP,theme)
    print("errors new:",e2)
    for d in o:
        same_html=o[d]["html"]==n[d]["html"]; same_rect=o[d]["rects"]==n[d]["rects"]
        print(f"{theme or 'light':6} {d:7} html_same={same_html} geometry_same={same_rect}  ({len(o[d]['rects'])} elemen)")
        if not same_html:
            a,b=o[d]["html"],n[d]["html"]; i=next((k for k in range(min(len(a),len(b))) if a[k]!=b[k]),min(len(a),len(b))); print("  beda di:",a[max(0,i-60):i+80],"|||",b[max(0,i-60):i+80]); ok=False
        if not same_rect:
            ok=False
            for x,y in zip(o[d]["rects"],n[d]["rects"]):
                if x!=y: print("  ",x,"\n  ",y); break
print("SEMUA SAMA" if ok else "ADA BEDA")
