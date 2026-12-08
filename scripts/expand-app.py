#!/usr/bin/env python3
from pathlib import Path
import sys, zlib, base64
path = Path(sys.argv[1] if len(sys.argv)>1 else "www/index.html")
html = path.read_text(encoding="utf-8")
candidates = [Path("scripts"), Path(__file__).resolve().parent]
parts = []
for base in candidates:
    parts = sorted(base.glob("mega_z*.b64"))
    if parts:
        break
if not parts:
    raise SystemExit("No mega_z*.b64 found")
b64 = "".join(p.read_text(encoding="utf-8").strip() for p in parts)
js = zlib.decompress(base64.b64decode(b64)).decode("utf-8")
if "WC_EXPANSION_MEGA" not in html:
    import re
    html = re.sub(r"<script>\\s*/\\* WC_EXPANSION_109 \\*/.*?</script>", "", html, count=1, flags=re.S)
    html = html.replace("</body>", "<script>\n" + js + "\n</script>\n</body>")
    path.write_text(html, encoding="utf-8")
    print("Injected mega expansion", path.stat().st_size)
else:
    print("Already mega-expanded")
assert "WC_EXPANSION_MEGA" in path.read_text(encoding="utf-8")
print("OK mega", len(parts), "parts", "features marker present")
