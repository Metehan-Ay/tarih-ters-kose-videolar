# Video sonu sessiz CTA kartı (BEĞEN + ABONE OL / TAKİP ET) PNG üretir.
# Kullanım: python3 cta.py <font.ttf> <yt.png> <ig.png>
import sys, math
from PIL import Image, ImageDraw, ImageFont
font_path, yt_out, ig_out = sys.argv[1:4]
W, H, Y = 1080, 1920, 1530
def font(sz):
    f = ImageFont.truetype(font_path, sz)
    try: f.set_variation_by_axes([900])
    except Exception: pass
    return f
def pill(d, x0, x1, fill, text, tcol, icon=None):
    d.rounded_rectangle([x0 + 6, Y - 52 + 8, x1 + 6, Y + 52 + 8], 52, fill=(29, 22, 34, 90))
    d.rounded_rectangle([x0, Y - 52, x1, Y + 52], 52, fill=fill, outline=(29, 22, 34, 255), width=7)
    f = font(50); tw = d.textlength(text, font=f)
    ix = 0
    if icon: ix = 62
    tx = (x0 + x1) / 2 - (tw + ix) / 2
    if icon == "thumb":
        cx, cy = tx + 22, Y
        d.rectangle([cx - 22, cy - 8, cx - 10, cy + 26], fill=(29, 22, 34, 255))
        d.rounded_rectangle([cx - 6, cy - 12, cx + 26, cy + 26], 8, fill=(29, 22, 34, 255))
        d.polygon([(cx - 4, cy - 10), (cx + 6, cy - 34), (cx + 14, cy - 30), (cx + 10, cy - 10)], fill=(29, 22, 34, 255))
    if icon == "heart":
        cx, cy, r = tx + 24, Y - 4, 13
        col = (232, 52, 82, 255)
        d.ellipse([cx - 2 * r, cy - r, cx, cy + r], fill=col); d.ellipse([cx, cy - r, cx + 2 * r, cy + r], fill=col)
        d.polygon([(cx - 2 * r + 1, cy + 4), (cx + 2 * r - 1, cy + 4), (cx, cy + 2.3 * r)], fill=col)
    d.text((tx + ix, Y), text, font=f, fill=tcol, anchor="lm")
for out, right, rcol, icon in [(yt_out, "ABONE OL", (204, 32, 40, 255), "thumb"), (ig_out, "TAKİP ET", (45, 108, 223, 255), "heart")]:
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    pill(d, 110, 500, (255, 255, 255, 255), "BEĞEN", (29, 22, 34, 255), icon)
    pill(d, 560, 970, rcol, right, (255, 255, 255, 255))
    im.save(out)
