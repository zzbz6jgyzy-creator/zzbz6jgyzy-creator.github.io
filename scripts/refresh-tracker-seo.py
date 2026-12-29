#!/usr/bin/env python3
"""Synchronise source-backed dates for the three independently refreshed trackers."""
import argparse
import json
from pathlib import Path
import re
import runpy

ROOT = Path(__file__).resolve().parents[1]
DATES = runpy.run_path(str(ROOT / 'scripts/editorial-dates.py'))
PAGES = ('updates.html', 'cybercab.html', 'starlink.html')
SITE = 'https://superchargeddaily.com/'
LD = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S)


def refresh(root, page):
    observed = DATES['tracker_observed_date'](root, page)
    if not observed:
        return False
    html_path = root / page
    map_path = root / 'sitemap.xml'
    source = html_path.read_text(encoding='utf-8')
    sitemap = map_path.read_text(encoding='utf-8')
    seen = 0

    def update(match):
        nonlocal seen
        obj = json.loads(match[2])
        if not isinstance(obj, dict) or obj.get('@type') != 'Dataset':
            return match[0]
        seen += 1
        # Preserve a later editorial dataset correction. An older provider
        # observation must never roll dates back, nor move them on a poll.
        old = obj.get('dateModified')
        latest = DATES['max_observation_date'](old, observed)
        if latest == old:
            return match[0]
        obj['dateModified'] = latest
        raw = json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
        return match[1] + raw + match[3]

    new_html = LD.sub(update, source)
    if seen != 1:
        raise ValueError(f'{page}: expected exactly one Dataset, found {seen}')
    row = re.compile(r'(<url><loc>' + re.escape(SITE + page) + r'</loc>)(?:<lastmod>([^<]+)</lastmod>)?(</url>)')
    matches = list(row.finditer(sitemap))
    if len(matches) != 1:
        raise ValueError(f'{page}: expected exactly one sitemap row, found {len(matches)}')

    def update_row(match):
        day = DATES['observation_stamp'](observed).date().isoformat()
        latest = max(match[2] or '', day)
        return match[1] + '<lastmod>' + latest + '</lastmod>' + match[3]

    new_sitemap = row.sub(update_row, sitemap)
    if new_html != source:
        html_path.write_text(new_html, encoding='utf-8')
    if new_sitemap != sitemap:
        map_path.write_text(new_sitemap, encoding='utf-8')
    return new_html != source or new_sitemap != sitemap


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('page', choices=PAGES, nargs='+')
    opts = parser.parse_args()
    for page in opts.page:
        result = refresh(ROOT, page)
        print(f'{page}: ' + ('SEO dates updated' if result else 'no significant source change'))
