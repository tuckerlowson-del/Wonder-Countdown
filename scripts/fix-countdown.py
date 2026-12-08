#!/usr/bin/env python3
"""Patch assembled www/index.html: replace broken 3D flip digits with WebView-safe cards."""
from pathlib import Path
import re, sys

path = Path(sys.argv[1] if len(sys.argv) > 1 else "www/index.html")
html = path.read_text(encoding="utf-8")

new_css = """
.countdown-row {
  display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;
  margin: 0.5rem 0 0.35rem;
}
.time-box {
  display: flex; flex-direction: column; align-items: center; gap: 0.4rem;
  min-width: 0;
}
.time-lbl {
  font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em;
  color: var(--muted); font-weight: 600;
}
.cd-card {
  position: relative;
  width: 70px;
  height: 78px;
  border-radius: 12px;
  background: linear-gradient(180deg, #1a2436 0%, #0f1520 100%);
  box-shadow: 0 6px 18px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.07);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.06);
}
[data-theme="light"] .cd-card {
  background: linear-gradient(180deg, #1e293b 0%, #151c2a 100%);
}
.cd-card::after {
  content: '';
  position: absolute; left: 0; right: 0; top: 50%;
  height: 1px;
  background: rgba(0,0,0,0.45);
  z-index: 2;
  pointer-events: none;
}
.cd-card::before {
  content: '';
  position: absolute; left: 0; right: 0; top: 0; bottom: 50%;
  background: rgba(255,255,255,0.03);
  pointer-events: none;
  z-index: 1;
}
.cd-num {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 2.35rem;
  font-weight: 700;
  color: #00d4aa;
  line-height: 1;
  z-index: 3;
  position: relative;
  letter-spacing: 0.02em;
}
.cd-num.tick {
  animation: digitPop 0.28s ease;
}
@keyframes digitPop {
  0% { transform: translateY(-8px); opacity: 0.35; }
  100% { transform: translateY(0); opacity: 1; }
}
@media (max-width: 600px) {
  .cd-card { width: 58px; height: 66px; border-radius: 10px; }
  .cd-num { font-size: 1.9rem; }
  .countdown-row { gap: 0.5rem; }
}
"""

html = re.sub(
    r"\.countdown-row\s*\{.*?(?=\.prog-wrap\s*\{)",
    new_css + "\n",
    html,
    count=1,
    flags=re.S,
)

cd_html = (
    '<div class="countdown-row" id="flipCountdown">'
    '<div class="time-box"><div class="cd-card"><span class="cd-num" id="days">00</span></div>'
    '<div class="time-lbl">Days</div></div>'
    '<div class="time-box"><div class="cd-card"><span class="cd-num" id="hours">00</span></div>'
    '<div class="time-lbl">Hours</div></div>'
    '<div class="time-box"><div class="cd-card"><span class="cd-num" id="mins">00</span></div>'
    '<div class="time-lbl">Mins</div></div>'
    '<div class="time-box"><div class="cd-card"><span class="cd-num" id="secs">00</span></div>'
    '<div class="time-lbl">Secs</div></div>'
    '</div>\n'
)

html = re.sub(
    r'<div class="countdown-row"[^>]*>.*?</div>\s*(?=<div class="prog-wrap")',
    cd_html,
    html,
    count=1,
    flags=re.S,
)

new_js = (
    "\nconst flipValues = { days: '00', hours: '00', mins: '00', secs: '00' };\n"
    "function setDigitEl(id, valueStr, animate) {\n"
    "  const el = document.getElementById(id);\n"
    "  if (!el) return 0;\n"
    "  const str = String(valueStr).padStart(2, '0');\n"
    "  if (flipValues[id] === str) return 0;\n"
    "  flipValues[id] = str;\n"
    "  el.textContent = str;\n"
    "  if (animate) {\n"
    "    el.classList.remove('tick');\n"
    "    void el.offsetWidth;\n"
    "    el.classList.add('tick');\n"
    "  }\n"
    "  return 1;\n"
    "}\n"
)

html = re.sub(
    r"// ===== FLIP CLOCK =====[\s\S]*?(?=function updateCountdown\s*\()",
    new_js + "\n",
    html,
    count=1,
)
if "setDigitEl" not in html:
    html = re.sub(
        r"const flipValues\s*=\s*\{[\s\S]*?function setFlipUnit[\s\S]*?\n\}",
        new_js.strip(),
        html,
        count=1,
    )

html = html.replace("setFlipUnit('days'", "setDigitEl('days'")
html = html.replace("setFlipUnit('hours'", "setDigitEl('hours'")
html = html.replace("setFlipUnit('mins'", "setDigitEl('mins'")
html = html.replace("setFlipUnit('secs'", "setDigitEl('secs'")
html = html.replace("String(d).padStart(2,'0')", "d")
html = html.replace("String(h).padStart(2,'0')", "h")
html = html.replace("String(m).padStart(2,'0')", "m")
html = html.replace("String(s).padStart(2,'0')", "s")

path.write_text(html, encoding="utf-8")
print(f"Patched {path} size={path.stat().st_size}")
if "cd-num" not in html or "setDigitEl" not in html:
    raise SystemExit("patch failed validation")
print("OK")
