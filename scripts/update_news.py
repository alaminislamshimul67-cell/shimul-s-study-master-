import json, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

FEEDS = [
    ("Bangladesh Jobs", "https://news.google.com/rss/search?q=Bangladesh+job+circular+graduate&hl=en-BD&gl=BD&ceid=BD:en", "Job"),
    ("Bangladesh Government Jobs", "https://news.google.com/rss/search?q=Bangladesh+government+job+circular+recruitment&hl=en-BD&gl=BD&ceid=BD:en", "Job"),
    ("Fully Funded Scholarships", "https://news.google.com/rss/search?q=fully+funded+Masters+scholarship+international+students&hl=en&gl=US&ceid=US:en", "Scholarship"),
    ("Bangladesh Scholarships", "https://news.google.com/rss/search?q=scholarship+Bangladesh+students+Masters&hl=en-BD&gl=BD&ceid=BD:en", "Scholarship"),
]
items=[]
for source, url, category in FEEDS:
    req=urllib.request.Request(url, headers={"User-Agent":"Mozilla/5.0 StudyCareerCompanion/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=25) as response:
            root=ET.fromstring(response.read())
        for node in root.findall('./channel/item')[:15]:
            title=(node.findtext('title') or '').strip()
            link=(node.findtext('link') or '').strip()
            pub=(node.findtext('pubDate') or '').strip()
            if not title or not link: continue
            try: published=parsedate_to_datetime(pub).astimezone(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
            except Exception: published=pub
            items.append({"category":category,"source":source,"title":title,"link":link,"published":published})
    except Exception as exc:
        print(f"Feed failed: {source}: {exc}")
# Deduplicate by URL, retain feed order
seen=set(); unique=[]
for item in items:
    if item['link'] not in seen:
        seen.add(item['link']); unique.append(item)
unique=unique[:60]
out={"updated_at":datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC'),"items":unique}
Path('updates.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f"Wrote {len(unique)} items to updates.json")
