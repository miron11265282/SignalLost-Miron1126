# Поиск и загрузка свободных фото (CC0 / public domain) с Wikimedia Commons.
# python3 tools/commons.py search "запрос" [N]   -> raw/cand/<slug>/NN.jpg + list.json
import sys, json, time, os, re, urllib.request, urllib.parse
UA = "SignalLostBot/1.0 (https://github.com/miron11265282/SignalLost-Miron1126; game asset fetch)"
API = "https://commons.wikimedia.org/w/api.php"
def get(url, raw=False):
    for i in range(5):
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=40)
            b = r.read(); return b if raw else json.loads(b)
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(15 + i * 15); continue
            raise
    raise SystemExit("rate limited: " + url)
def search(q, n=24, width=250):
    lic = "(haswbstatement:P275=Q6938433|P6216=Q19652)"
    p = {"action": "query", "format": "json", "generator": "search", "gsrsearch": f"filetype:bitmap {q} haswbstatement:P275=Q6938433", "gsrnamespace": 6,
         "gsrlimit": n, "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": width}
    d = get(API + "?" + urllib.parse.urlencode(p))
    out = []
    for pg in sorted(d.get("query", {}).get("pages", {}).values(), key=lambda x: x.get("index", 0)):
        ii = pg["imageinfo"][0]; m = ii.get("extmetadata", {})
        out.append({"title": pg["title"], "thumb": ii.get("thumburl"), "page": ii.get("descriptionurl"), "w": ii.get("width"), "h": ii.get("height"),
                    "license": m.get("LicenseShortName", {}).get("value"), "artist": re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", ""))[:80]})
    return out
if __name__ == "__main__" and sys.argv[1] == "big":
    big(sys.argv[2], sys.argv[3]); print("ok", sys.argv[3]); sys.exit()
if __name__ == "__main__":
    cmd, q = sys.argv[1], sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 16
    slug = re.sub(r"\W+", "_", q)[:40]; d = f"raw/cand/{slug}"; os.makedirs(d, exist_ok=True)
    res = search(q, n)
    for i, r in enumerate(res):
        if not r["thumb"]: continue
        fn = f"{d}/{i:02d}.jpg"
        if not os.path.exists(fn):
            open(fn, "wb").write(get(r["thumb"].replace("thumb.wikimedia.org/wikipedia", "upload.wikimedia.org/wikipedia"), True)); time.sleep(0.6)
    json.dump(res, open(f"{d}/list.json", "w"), ensure_ascii=False, indent=1)
    print(slug, len(res))

def big(title, out):
    """скачать выбранное фото в 1920 (или 960/1280, если 1920 нет)"""
    p = {"action": "query", "format": "json", "titles": title, "prop": "imageinfo", "iiprop": "url|extmetadata|size"}
    d = get(API + "?" + urllib.parse.urlencode(p)); pg = list(d["query"]["pages"].values())[0]; ii = pg["imageinfo"][0]
    url = ii["url"]; w = ii["width"]
    for tw in (1920, 1280, 960, 500):
        if tw >= w: continue
        th = url.replace("/commons/", "/commons/thumb/") + f"/{tw}px-" + url.rsplit("/", 1)[1]
        try: open(out, "wb").write(get(th, True)); return
        except Exception: time.sleep(2)
    open(out, "wb").write(get(url, True))
