import os,subprocess
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE)
APP=os.path.join(ROOT,"index.html");ORIG="/tmp/fk_orig.html"
os.makedirs("shots",exist_ok=True)
open(ORIG,"wb").write(subprocess.check_output(["git","-C",ROOT,"show","main:index.html"]))
from playwright.sync_api import sync_playwright
SEED=open(os.path.join(os.path.dirname(__file__),"regress_pdf.py")).read().split('SEED = """')[1].split('"""')[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    pg=b.new_context(viewport={"width":1500,"height":900},accept_downloads=True).new_page(); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.on("dialog",lambda d:d.accept())
    pg.goto("file://"+APP); pg.evaluate(SEED); pg.evaluate("renderPanel();draw()")
    # simpan riwayat
    pg.click("#btnSaveHist"); pg.wait_for_timeout(200)
    pg.click("#nav [data-go=hist]"); pg.wait_for_timeout(200)
    print("riwayat baris:",pg.locator("#view-hist tbody tr").count(), pg.inner_text("#view-hist tbody tr td.m"))
    pg.screenshot(path="shots/v_hist.png")
    # ganti isi lalu buka dari riwayat
    pg.evaluate("S.entries=[];renderPanel();draw()")
    pg.click("[data-ho]"); pg.wait_for_timeout(300)
    print("setelah buka entries:",pg.evaluate("S.entries.length"),"view:",pg.evaluate("document.body.dataset.view"))
    # simpan lagi -> update, bukan duplikat
    pg.click("#btnSaveHist"); print("record setelah simpan ulang:",pg.evaluate("JSON.parse(localStorage.fk_hist_v1).length"))
    # master
    pg.click("#nav [data-go=master]"); pg.wait_for_timeout(200)
    print("master baris:",pg.locator("#view-master tbody tr").count())
    pg.fill("#mq2","PAM"); pg.wait_for_timeout(200); print("filter PAM:",pg.locator("#view-master tbody tr").count())
    pg.click("[data-mact=addform]"); pg.fill("#mk2","999.TES/2026"); pg.fill("#mc3","PT Tes"); pg.fill("#mn2","Proyek Uji"); pg.click("[data-mact=add]")
    pg.fill("#mq2","999.TES"); pg.wait_for_timeout(200); print("proyek baru:",pg.locator("#view-master tbody tr").count())
    pg.click("[data-mt=tim]"); pg.wait_for_timeout(100); print("tim:",pg.inner_text("#staffN"))
    pg.screenshot(path="shots/v_master.png")
    # laporan
    pg.click("#nav [data-go=lap]"); pg.wait_for_timeout(200)
    print("KPI:",pg.inner_text("#view-lap .kpi").replace("\n"," | "))
    pg.screenshot(path="shots/v_lap.png")
    # pengaturan
    pg.click("#nav [data-go=set]"); pg.wait_for_timeout(200)
    pg.fill("[data-p='title.0']","FORM REIMBURSEMENT X"); print("judul:",pg.evaluate("S.title[0]"))
    pg.click("[data-th=dark]"); print("tema:",pg.evaluate("document.documentElement.dataset.theme||document.body.dataset.theme"))
    pg.screenshot(path="shots/v_set_dark.png")
    # wizard
    pg.click("#nav [data-go=doc]"); pg.click("#btnNew"); pg.click("[data-wd=reimb]"); pg.click("[data-wx=n]")
    pg.fill("#wq","BTN"); pg.click(".pi >> nth=0"); pg.screenshot(path="shots/v_wiz.png"); pg.click("[data-wx=n]")
    pg.fill("#wdays","2"); pg.click("[data-wx=n]"); pg.click("[data-wx=go]"); pg.wait_for_timeout(300)
    print("wizard reimb hari:",pg.evaluate("S.entries.length"),"item/hari:",pg.evaluate("S.entries[0].items.length"))
    for k in ["bayar","tunj","barang","petty","report"]:
        pg.click("#btnNew"); pg.click(f"[data-wd={k}]"); pg.click("[data-wx=n]"); pg.click("[data-wx=n]"); pg.click("[data-wx=n]"); pg.click("[data-wx=go]"); pg.wait_for_timeout(200)
        print("wizard",k,"doc:",pg.evaluate("S.doc"),"variant:",pg.evaluate("S.barang.variant"))
    # pembayaran: print media
    pg.click("#btnNew"); pg.click("[data-wd=bayar]"); [pg.click("[data-wx=n]") for _ in range(3)]; pg.click("[data-wx=go]")
    pg.evaluate("S.barang.bayar.rows=[{id:'a',material:'Kuping L 1U',ket:'Kuping Rack 1U',qty:2,satuan:'Pasang',harga:89000},{id:'b',material:'Mur baut',ket:'M6',qty:10,satuan:'Pcs',harga:3814}];S.barang.bayar.project='230.BSN/2026';S.barang.bayar.detail='Pengadaan rack';renderPanel();draw()")
    pg.emulate_media(media="print"); pg.wait_for_timeout(200)
    pg.screenshot(path="shots/v_bayar_print.png",clip={"x":0,"y":0,"width":1500,"height":900})
    pdf=pg.pdf(path="shots/bayar.pdf",format="A4",landscape=True,print_background=True); 
    import re; print("pdf halaman:",len(re.findall(rb"/Type\s*/Page[^s]",open('shots/bayar.pdf','rb').read())))
    print("ERR:",errs); b.close()
