#!/usr/bin/env python3
from pathlib import Path
import sys, re
path = Path(sys.argv[1] if len(sys.argv)>1 else "www/index.html")
html = path.read_text(encoding="utf-8")
base = Path(__file__).resolve().parent
parts = sorted(base.glob("mega_p*.js"))
if not parts:
    parts = sorted(Path("scripts").glob("mega_p*.js"))
# skip tiny placeholder files
parts = [p for p in parts if p.stat().st_size > 500]
if not parts:
    raise SystemExit("No mega_p*.js parts found")
js = "".join(p.read_text(encoding="utf-8") for p in parts)
if "WC_EXPANSION_MEGA" not in js:
    raise SystemExit("mega pack missing WC_EXPANSION_MEGA marker")
if "WC_EXPANSION_MEGA" not in html:
    html = re.sub(r"<script>\s*/\* WC_EXPANSION_109 \*/.*?</script>", "", html, count=1, flags=re.S)
    html = html.replace("</body>", "<script>\n" + js + "\n</script>\n</body>")
    path.write_text(html, encoding="utf-8")
    print("Injected mega expansion", path.stat().st_size)
else:
    print("Already mega-expanded")
assert "WC_EXPANSION_MEGA" in path.read_text(encoding="utf-8")
print("OK mega", len(parts), "parts", "bytes", len(js))
