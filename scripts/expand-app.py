#!/usr/bin/env python3
from pathlib import Path
import sys
scripts = Path(__file__).resolve().parent
parts = sorted(scripts.glob("expand_part_*.py.txt"))
if not parts:
    raise SystemExit("No expand_part_*.py.txt found")
src = "".join(p.read_text(encoding="utf-8") for p in parts)
ns = {"__name__": "__main__", "__file__": str(scripts / "expand-app.py")}
sys.argv = [str(scripts / "expand-app.py")] + sys.argv[1:]
exec(compile(src, "expand-joined.py", "exec"), ns)
