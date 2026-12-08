#!/usr/bin/env python3
from pathlib import Path
import sys, zlib, base64
path = Path(sys.argv[1] if len(sys.argv)>1 else "www/index.html")
html = path.read_text(encoding="utf-8")
# Embedded WC_EXPANSION_109 pack
_B64 = (
  "eNq9PduS20Z27/oKiJYWgHkZknMVKVCRx5KtlGTPasaRtyZTEgg0SHhAAAFAciYUq1x5Sl7iZHdT2dxq87CV5DX7svu8+wH"
)
js = zlib.decompress(base64.b64decode("".join(_B64))).decode("utf-8")
if "WC_EXPANSION_109" not in html:
    html = html.replace("</body>", "<script>\n" + js + "\n</script>\n</body>")
    path.write_text(html, encoding="utf-8")
    print("Injected expansion", path.stat().st_size)
else:
    print("Already expanded")
assert "WC_EXPANSION_109" in path.read_text(encoding="utf-8")
print("OK features marker present")
