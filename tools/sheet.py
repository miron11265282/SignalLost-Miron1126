# контактный лист кандидатов: python3 tools/sheet.py raw/cand/<slug>
import sys, glob
from PIL import Image, ImageDraw
d = sys.argv[1]; fs = sorted(glob.glob(d + "/*.jpg")); W = 6; S = 260
sh = Image.new("RGB", (W * S, ((len(fs) + W - 1) // W) * S), "black"); dr = ImageDraw.Draw(sh)
for i, f in enumerate(fs):
    try: im = Image.open(f).convert("RGB"); im.thumbnail((S - 6, S - 20))
    except Exception: continue
    x, y = (i % W) * S, (i // W) * S; sh.paste(im, (x + 3, y + 3)); dr.text((x + 5, y + S - 16), f.split("/")[-1], fill="yellow")
sh.save(d + "/_sheet.jpg", quality=80); print(d + "/_sheet.jpg")
