"""Tarih Ters Köşe — kapak karesi üretir ve videonun ilk karelerine yerleştirir.

Kullanım (cizgi-short proje klasöründe, render bittikten sonra, finish.py'den ÖNCE):
  python3 kapak.py <proje_klasoru> "SATIR 1" "SATIR 2" [--vurgu 2] [--kare 2]

- <proje>/kapak.png (1080x1920) üretir.
- <proje>/frames/f00000.jpg ... (kare sayısı kadar) dosyalarını kapakla değiştirir.
  Böylece videonun İLK KARESİ kapak olur (YouTube Shorts kareden seçer, Instagram thumbnailOffset=0).
Ağ gerekmez; Playwright + Chromium kullanır (cizgi-short render.py ile aynı).
"""
import argparse, functools, http.server, os, shutil, sys, threading, urllib.parse
from playwright.sync_api import sync_playwright
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument("proje"); ap.add_argument("satirlar", nargs="+")
ap.add_argument("--vurgu", type=int, default=0); ap.add_argument("--kare", type=int, default=2)
a = ap.parse_args()
proje = os.path.abspath(a.proje)
here = os.path.dirname(os.path.abspath(__file__))
os.makedirs(os.path.join(proje, "araclar"), exist_ok=True)
shutil.copy(os.path.join(here, "kapak.html"), os.path.join(proje, "araclar", "kapak.html"))

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=proje))
threading.Thread(target=srv.serve_forever, daemon=True).start()
qs = urllib.parse.urlencode({**{f"l{i+1}": s for i, s in enumerate(a.satirlar[:3])}, "vurgu": a.vurgu})
out = os.path.join(proje, "kapak.png")
errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(f"http://127.0.0.1:{srv.server_port}/araclar/kapak.html?{qs}")
    pg.wait_for_function("document.title==='ok'", timeout=30000)
    pg.locator("canvas").screenshot(path=out)
    b.close()
srv.shutdown()
if errs: print("HATA:", errs); sys.exit(1)
im = Image.open(out).convert("RGB")
fr = os.path.join(proje, "frames")
if os.path.isdir(fr):
    ref = os.path.join(fr, "f00000.jpg")
    size = Image.open(ref).size if os.path.exists(ref) else im.size
    for k in range(a.kare):
        im.resize(size, Image.LANCZOS).save(os.path.join(fr, f"f{k:05d}.jpg"), quality=95)
print("kapak:", out, "| ilk", a.kare, "kare kapakla değiştirildi")
