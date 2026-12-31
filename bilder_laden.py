# Lädt alle Bilder von Wix nach images/  ->  python bilder_laden.py
import re, pathlib, urllib.request
root = pathlib.Path(__file__).parent
for name, mid in re.findall(r'\["([\w-]+\.\w+)","([\w~.]+)"\]', (root/"js/app.js").read_text(encoding="utf-8")):
    req = urllib.request.Request("https://static.wixstatic.com/media/" + mid, headers={"User-Agent": "Mozilla/5.0"})
    (root/"images"/name).write_bytes(urllib.request.urlopen(req).read()); print("OK", name)
