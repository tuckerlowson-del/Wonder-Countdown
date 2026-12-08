#!/usr/bin/env python3
"""Patch getCurrentPeriod: after Term 4 -> Christmas -> New Year -> Term 1 (next year)."""
from pathlib import Path
import re, sys

path = Path(sys.argv[1] if len(sys.argv) > 1 else "www/index.html")
html = path.read_text(encoding="utf-8")

NEW_FN = r"""
function getCurrentPeriod(now){
  const CHRISTMAS = new Date('2026-12-25T00:00:00+02:00');
  const NEW_YEAR = new Date('2027-01-01T00:00:00+02:00');
  const TERM1_2027 = new Date('2027-01-13T00:00:00+02:00');
  const YEAR_END = TERMS[3].end;

  for (const t of TERMS){
    if (now >= t.start && now <= t.end){
      return { type:'term', term:t, target:t.end, label:'Currently in', title:t.name,
        dates: fmtShort(t.start)+' – '+fmtShort(t.end)+' 2026',
        progStart: fmtShort(t.start), progEnd: fmtShort(t.end) };
    }
  }
  if (now < TERMS[0].start){
    return { type:'holiday', term:null, target:TERMS[0].start, label:'Holiday', title:'Before Term 1',
      dates:'School starts '+fmtShort(TERMS[0].start), progStart:'Now', progEnd:fmtShort(TERMS[0].start) };
  }
  for (let i=0;i<TERMS.length-1;i++){
    if (now > TERMS[i].end && now < TERMS[i+1].start){
      return { type:'holiday', term:null, target:TERMS[i+1].start, label:'Holiday', title:'Break before '+TERMS[i+1].name,
        dates: fmtShort(TERMS[i].end)+' – '+fmtShort(TERMS[i+1].start),
        progStart: fmtShort(TERMS[i].end), progEnd: fmtShort(TERMS[i+1].start) };
    }
  }
  // After Term 4: Christmas -> New Year -> Term 1 2027
  if (now > YEAR_END && now < CHRISTMAS){
    return { type:'holiday', term:null, target:CHRISTMAS, label:'Festive countdown', title:'Christmas',
      dates: fmtShort(YEAR_END)+' – 25 Dec 2026', progStart:fmtShort(YEAR_END), progEnd:'25 Dec' };
  }
  if (now >= CHRISTMAS && now < NEW_YEAR){
    return { type:'holiday', term:null, target:NEW_YEAR, label:'Festive countdown', title:'New Year',
      dates:'25 Dec – 1 Jan 2027', progStart:'25 Dec', progEnd:'1 Jan' };
  }
  if (now >= NEW_YEAR && now < TERM1_2027){
    return { type:'holiday', term:null, target:TERM1_2027, label:'Holiday', title:'Before Term 1 2027',
      dates:'School opens ~ '+fmtShort(TERM1_2027)+' 2027', progStart:'1 Jan', progEnd:fmtShort(TERM1_2027) };
  }
  if (now >= TERM1_2027){
    return { type:'holiday', term:null, target:null, label:'New school year', title:'Term 1 2027+',
      dates:'Update official 2027 term dates when published', progStart:'Jan 2027', progEnd:'—' };
  }
  return { type:'holiday', term:null, target:null, label:'School year over', title:'Summer Holiday',
    dates:'Year ended 9 Dec 2026', progStart:'9 Dec', progEnd:'—' };
}
"""

pat = re.compile(r"function getCurrentPeriod\(now\)\{.*?\n\}", re.S)
if not pat.search(html):
    raise SystemExit("getCurrentPeriod not found")
html2, n = pat.subn(NEW_FN.strip() + "\n", html, count=1)
if n != 1:
    raise SystemExit(f"replace count {n}")
path.write_text(html2, encoding="utf-8")
print("Patched getCurrentPeriod: T4 -> Christmas -> New Year -> Term1 2027")
assert "CHRISTMAS" in path.read_text(encoding="utf-8")
print("OK")
