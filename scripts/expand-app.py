#!/usr/bin/env python3
from pathlib import Path
import sys
path = Path(sys.argv[1] if len(sys.argv)>1 else "www/index.html")
html = path.read_text(encoding="utf-8")
scripts = Path("scripts")
parts = sorted(scripts.glob("inject_p*.txt"))
if not parts:
    parts = sorted(Path(__file__).parent.glob("inject_p*.txt"))
js = "".join(p.read_text(encoding="utf-8") for p in parts)
if "WC_EXPANSION_109" not in html:
    if not js.strip():
        raise SystemExit("missing inject parts")
    html = html.replace("</body>", "<script>\n" + js + "\n</script>\n</body>")
    path.write_text(html, encoding="utf-8")
    print("Injected expansion", path.stat().st_size)
else:
    print("Already expanded")
assert "WC_EXPANSION_109" in path.read_text(encoding="utf-8")
print("OK feature count marker present")
