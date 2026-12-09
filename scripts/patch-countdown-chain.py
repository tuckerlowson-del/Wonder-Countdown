#!/usr/bin/env python3
"""Fix end-of-term stats UX and reinforce festive countdown chain."""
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
      const leftMs = t.end - now;
      const leftDays = Math.floor(leftMs/86400000);
      const label = leftDays < 1 ? 'Last day' : 'Currently in';
      return { type:'term', term:t, target:t.end, label:label, title:t.name,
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
if pat.search(html):
    html = pat.sub(NEW_FN.strip(), html, count=1)
    print("Patched getCurrentPeriod")
else:
    print("WARN getCurrentPeriod not found")

NEW_STATS = r"""  // Stats (honest end-of-term UX)
  const hoursLeft = Math.floor(diff/3600000);
  if (period.type==='term' && period.term){
    if (d < 1){
      document.getElementById('statDaysLeft').textContent = hoursLeft;
      document.getElementById('statDaysLabel').textContent = 'Hours left in '+period.term.name;
    } else {
      document.getElementById('statDaysLeft').textContent = d;
      document.getElementById('statDaysLabel').textContent = 'Days left in '+period.term.name;
    }
  } else if (period.target){
    const clean = (period.title||'').replace(/^[^A-Za-z0-9]*/, '');
    if (d < 1){
      document.getElementById('statDaysLeft').textContent = hoursLeft;
      document.getElementById('statDaysLabel').textContent = 'Hours until '+clean;
    } else {
      document.getElementById('statDaysLeft').textContent = d;
      document.getElementById('statDaysLabel').textContent = 'Days until '+clean;
    }
  } else {
    document.getElementById('statDaysLeft').textContent = '0';
    document.getElementById('statDaysLabel').textContent = 'Year complete';
  }
  document.getElementById('statSchoolDays').textContent = Math.max(0, Math.ceil((Math.max(0,yearEnd-now)/86400000)*5/7));
  const daysToYear = daysBetween(now, yearEnd);
  document.getElementById('statYearLeft').textContent = now > yearEnd ? 0 : daysToYear;
  let yearPct = ((now-yearStart)/(yearEnd-yearStart))*100;
  if (now > yearEnd) yearPct = 100;
  else yearPct = Math.min(99.9, Math.max(0, yearPct));
  document.getElementById('statYearPct').textContent = (now > yearEnd ? 100 : yearPct).toFixed(0)+'%';"""

pat2 = re.compile(
    r"document\.getElementById\('statDaysLeft'\)\.textContent = d;.*?statYearPct'\)\.textContent = yearPct\.toFixed\(0\)\+'%';",
    re.S,
)
if pat2.search(html):
    html = pat2.sub(NEW_STATS.strip(), html, count=1)
    print("Patched stats")
else:
    print("WARN stats block not found")

path.write_text(html, encoding="utf-8")
print("Wrote", path.stat().st_size)
assert "hoursLeft" in path.read_text(encoding="utf-8") or "Christmas" in path.read_text(encoding="utf-8")
print("OK")
