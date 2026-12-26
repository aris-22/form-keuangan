import os,subprocess
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE)
APP=os.path.join(ROOT,"index.html");ORIG="/tmp/fk_orig.html"
os.makedirs("shots",exist_ok=True)
open(ORIG,"wb").write(subprocess.check_output(["git","-C",ROOT,"show","main:index.html"]))
from playwright.sync_api import sync_playwright
import sys
SEED=open(os.path.join(os.path.dirname(__file__),"regress_pdf.py")).read().split('SEED = """')[1].split('"""')[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    ctx=b.new_context(viewport={"width":1500,"height":900}); pg=ctx.new_page(); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" and 'google' not in m.text and 'Failed to load' not in m.text else None)
    pg.goto("file://"+APP); pg.evaluate(SEED); pg.evaluate("renderPanel();draw()")
    pg.screenshot(path="shots/ui_reimb.png")
    # inline edit: ubah jabatan di kertas
    pg.click("#formdoc u[data-e=jabatan]"); pg.keyboard.press("Control+A"); pg.keyboard.type("Project Manager Officer"); pg.keyboard.press("Enter")
    pg.wait_for_timeout(200); print("jabatan:",pg.evaluate("S.jabatan"), "| di kertas:", pg.inner_text("#formdoc u[data-e=jabatan]"))
    # inline edit nominal
    pg.click("#formdoc td.a >> nth=0 >> span >> nth=1"); pg.keyboard.press("Control+A"); pg.keyboard.type("20000"); pg.keyboard.press("Enter"); pg.wait_for_timeout(200)
    print("nominal:",pg.evaluate("S.entries.find(e=>e.id==='e1').items[0].a"), "| total:", pg.inner_text("[data-gxtot]"))
    # edit uraian
    pg.click("#formdoc td.u >> nth=1"); pg.keyboard.press("Control+A"); pg.keyboard.type("KRL : St. Bekasi - St. Gambir"); pg.keyboard.press("Enter"); pg.wait_for_timeout(200)
    print("uraian:",pg.evaluate("JSON.stringify(S.entries.find(e=>e.id==='e1').items[1])"))
    # tabel: tambah item + dup + dnd
    pg.click("text=＋ KRL >> nth=0"); print("items e1:",pg.evaluate("S.entries.find(e=>e.id==='e1').items.length"))
    pg.click("[data-act=dupItem] >> nth=0"); print("setelah dup:",pg.evaluate("S.entries.find(e=>e.id==='e1').items.length"), "ganda terdeteksi:", pg.locator(".gr.dup").count())
    pg.screenshot(path="shots/ui_reimb2.png")
    # semua dokumen: tab Tabel muncul tanpa error
    for d in ["petty","report","barang","tunj"]:
        pg.click(f"#docs [data-v={d}]"); pg.wait_for_timeout(100)
        print(d,"tab:",pg.evaluate("tab"),"grup:",pg.locator(".gx .grp").count()); pg.screenshot(path=f"shots/ui_{d}.png")
    # varian pembayaran
    pg.click("#docs [data-v=barang]"); pg.click("#tabs [data-v=bdata]"); pg.select_option("[data-rv]","bayar"); pg.wait_for_timeout(200)
    pg.click("#tabs [data-v=tabel]"); pg.click("[data-act=addY]"); pg.wait_for_timeout(100)
    pg.fill("[data-p='barang.bayar.rows.0.material']","Kuping L 1U"); pg.fill("[data-p='barang.bayar.rows.0.harga']","89000"); pg.wait_for_timeout(100)
    print("bayar total:",pg.inner_text("[data-gxtot]"), "| kertas:", pg.inner_text("#formdoc .btit"))
    pg.screenshot(path="shots/ui_bayar.png")
    pg.evaluate("setTheme('dark')"); pg.wait_for_timeout(100); pg.screenshot(path="shots/ui_bayar_dark.png")
    print("ERR:",errs)
    b.close()
