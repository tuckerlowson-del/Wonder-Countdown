#!/usr/bin/env python3
"""Patch getCurrentPeriod: Term4 end -> Christmas -> New Year -> Term1."""
from pathlib import Path
import sys
import re

path = Path(sys.argv[1] if len(sys.argv) > 1 else "www/index.html")
html = path.read_text(encoding="utf-8")

NEW_FN = r"""
function getCurrentPeriod(now){
  const christmas = new Date('2026-12-25T00:00:00+02:00');
  const newYear = new Date('2027-01-01T00:00:00+02:00');
  const term1Next = new Date('2027-01-14T00:00:00+02:00');
  const term4End = TERMS[3].end;

  for (const t of TERMS){
    if (now >= t.start && now <= t.end){
      return { type:'term', term:t, target:t.end, label:'Currently in', title:t.name,
        dates: fmtShort(t.start)+' – '+fmtShort(t.end)+' 2026',
        progStart: fmtShort(t.start), progEnd: fmtShort(t.end) };
    }
  }

  if (now > term4End){
    if (now < christmas){
      return { type:'holiday', term:null, target:christmas, label:'Festive countdown', title:'🎄 Christmas',
        dates:'25 December 2026', progStart: fmtShort(term4End), progEnd:'25 Dec' };
    }
    if (now < newYear){
      return { type:'holiday', term:null, target:newYear, label:'Festive countdown', title:'🎆 New Year',
        dates:'1 January 2027', progStart:'25 Dec', progEnd:'1 Jan' };
    }
    if (now < term1Next){
      return { type:'holiday', term:null, target:term1Next, label:'Holiday', title:'Back to Term 1',
        dates:'School starts '+fmtShort(term1Next)+' 2027', progStart:'1 Jan', progEnd: fmtShort(term1Next) };
    }
    return { type:'holiday', term:null, target:term1Next, label:'School year', title:'Term 1 2027',
      dates:'Update terms when DBE publishes 2027 dates', progStart:'—', progEnd: fmtShort(term1Next) };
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
  return { type:'holiday', term:null, target:christmas, label:'Festive countdown', title:'🎄 Christmas',
    dates:'25 December 2026', progStart:'Now', progEnd:'25 Dec' };
}
"""

pat = re.compile(r"function getCurrentPeriod\(now\)\{.*?\n\}", re.S)
m = pat.search(html)
if not m:
    print("ERROR: getCurrentPeriod not found")
    sys.exit(1)
html = pat.sub(NEW_FN.strip(), html, count=1)
path.write_text(html, encoding="utf-8")
print("Patched getCurrentPeriod chain", path.stat().st_size)
text = path.read_text(encoding="utf-8")
assert "Christmas" in text and "term1Next" in text
print("OK chain")
