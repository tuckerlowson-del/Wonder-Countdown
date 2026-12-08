#!/usr/bin/env python3
from pathlib import Path
import sys, zlib, base64
path = Path(sys.argv[1] if len(sys.argv)>1 else "www/index.html")
html = path.read_text(encoding="utf-8")
scripts = Path("scripts")
js = None
parts_js = sorted(scripts.glob("inject_p*.js"))
if parts_js:
    js = "".join(p.read_text(encoding="utf-8") for p in parts_js)
    print("Loaded inject_p*.js parts", len(js), "from", len(parts_js), "files")
elif (scripts / "inject.js").exists():
    js = (scripts / "inject.js").read_text(encoding="utf-8")
    print("Loaded plain inject.js", len(js))
else:
    parts = sorted(scripts.glob("inject_z*.b64"))
    if not parts:
        raise SystemExit("No inject sources found")
    b64 = "".join(p.read_text(encoding="utf-8").strip() for p in parts)
    js = zlib.decompress(base64.b64decode(b64)).decode("utf-8")
    print("Loaded zlib inject", len(js))
if "WC_EXPANSION_109" not in html:
    html = html.replace("</body>", "<script>\n" + js + "\n</script>\n</body>")
    path.write_text(html, encoding="utf-8")
    print("Injected expansion", path.stat().st_size)
else:
    print("Already expanded")
assert "WC_EXPANSION_109" in path.read_text(encoding="utf-8")
print("OK features marker present")
