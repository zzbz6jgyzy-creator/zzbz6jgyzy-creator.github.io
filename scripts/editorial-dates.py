"""Recover article revision dates from editorial content, not generated page furniture."""
import datetime
import functools
import hashlib
import json
from pathlib import Path
from html.parser import HTMLParser
import re
import subprocess

VOID = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
BLOCKS = [('seo:nav','/seo:nav'), ('seo:about','/seo:about'),
          ('related:start','related:end'), ('nl:start','nl:end'),
          ('sd:article-wayfinding','/sd:article-wayfinding'),
          # The reading toolbar (build-article-reader.py) is furniture: relabelling its buttons on 9 Nov 2026 re-stamped
          # 83 stories "Updated", and the redesign moves it below the lead photo.
          ('rs:tools','/rs:tools'),
          ('seo:updated','/seo:updated'), ('seo:disclosure','/seo:disclosure'),
          ('seo:topic-stories','/seo:topic-stories'), ('seo:context-links','/seo:context-links'),
          ('seo:ld','/seo:ld')]
# Furniture-only commits must not move sitemap lastmod or dateModified.
BOT_SUBJECT = re.compile(
    r'^(Refresh today|Pre-render homepage|Refresh Tesla software|Refresh upcoming launches|'
    r'Sync current Starlink|Keep saved pages|SEO\b|Audit fixes:|Switch:)',  # Switch: the redesign's presentation-only commits
    re.I,
)
SWITCH_SUBJECT = re.compile(r'Switch:', re.I)
# Data files whose git date is the honest lastmod for a tracker HTML shell.
TRACKER_SOURCES = {
    'starlink.html': ['data/starlink.json', 'starlink-live.js', 'data/starlink-history.json', 'data/starlink-missions.json'],
    'fsd-europe.html': ['data/fsd-europe.json'],
    'cybercab.html': ['data/robotaxi-tx.json', 'data/robotaxi-evidence.json', 'data/mobility-snapshot.json'],
    'updates.html': ['updates-live.json', 'data/updates-history.json', 'data/updates-extras.json'],
    'starship.html': ['starship-data.js', 'data/starship-studio.json'],
    'see-the-launch.html': ['data/launches.json', 'data/launch-viewing.json'],
    'calendar.html': ['data/events.json', 'data/launches.json', 'data/calendar-studio.json'],
    'fsd.html': ['data/fsd-global.json', 'data/fsd-europe.json'],
    'promise-tracker.html': ['data/promises.json'],
    'production.html': ['data/production.json'],
    'tsla.html': ['data/markets-studio.json'],
    'autonomy.html': ['data/autonomy-evidence.json'],
    'my-tesla.html': ['data/my-tesla-epa.json'],
    'news.html': ['data/articles.json', 'news-data.json'],
}


class Editorial(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.stack = []; self.text = []; self.media = []; self.found = False
        for start, end in BLOCKS:
            source = re.sub(r'<!--\s*' + re.escape(start) + r'\s*-->.*?<!--\s*' + re.escape(end) + r'\s*-->', '', source, flags=re.S)
        # Restrict the signature to the actual article, excluding head/nav/footer.
        match = re.search(r'<article\b[^>]*>(.*?)</article>', source, re.S | re.I)
        if match:
            self.found = True
            self.feed(match.group(1))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        ignored = (self.stack and self.stack[-1][1]) or tag in {'script','style','nav'} or bool(set(attrs.get('class','').split()) & {'meta','article-meta','article-byline','sd-about','sd-desk','sd-article-tools','newsletter','sd-nl','nl-end','sd-band','related-stories'})
        if not ignored:
            if tag in {'p','h1','h2','h3','h4','li','td','th','blockquote','figcaption','br'}:
                self.text.append(' ')
            keys = {'a': ('href',), 'img': ('src','alt'), 'video': ('src','poster'),
                    'audio': ('src',), 'iframe': ('src','title')}.get(tag, ())
            if tag == 'source' and any(parent in {'video','audio'} for parent, _ in self.stack):
                keys = ('src','type')
            if keys:
                self.media.append((tag, tuple((key, attrs.get(key,'')) for key in keys)))
        if tag not in VOID:
            self.stack.append((tag, bool(ignored)))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for i in range(len(self.stack)-1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break
        if tag in {'p','h1','h2','h3','h4','li','td','th','blockquote','figcaption'}:
            self.text.append(' ')

    def handle_data(self, data):
        if not self.stack or not self.stack[-1][1]:
            self.text.append(data)


def signature(source):
    parsed = Editorial(source)
    if not parsed.found:
        return None
    content = (' '.join(''.join(parsed.text).split()), parsed.media)
    return hashlib.sha256(repr(content).encode()).hexdigest()


def timestamp(value):
    try:
        date = datetime.datetime.fromisoformat(value.replace('Z','+00:00'))
        return date if date.tzinfo is not None else None
    except (ValueError, TypeError, AttributeError):
        return None


def _furniture(git, path, commit, parents, subject, author):
    """A furniture commit moves no date. A pull request's merge commit on main is furniture only when every commit it
    brings in that touches the path is a bot commit or one of the redesign's Switch: commits, so the redesign merged with
    "Merge pull request ..." stays presentation. Older merges keep their dates: an "Audit fixes:" branch has changed copy
    (PR #289 moved text on the trust pages), so merged branches are not reclassified by subject in general."""
    if 'github-actions' in author.lower() or BOT_SUBJECT.search(subject or ''):
        return True
    parents = parents.split()
    if len(parents) < 2:
        return False
    out = git('log', '--no-merges', '--format=%s%x09%an', parents[0] + '..' + parents[1], '--', path)
    if out.returncode:
        return False
    rows = [line.split('\t', 1) for line in out.stdout.decode().splitlines() if line]
    return bool(rows) and all(len(r) == 2 and ('github-actions' in r[1].lower() or SWITCH_SUBJECT.match(r[0]))
                              for r in rows)


@functools.lru_cache(maxsize=None)
def revision_date(root, path, published, current_source):
    """Return a supported ISO date, or None when complete history is unavailable.

    Publication comes from the article registry. Later dates require a change in
    article text, citations or media. Generated navigation, related stories,
    newsletter/author/contents blocks and presentation attributes do not qualify.
    Uncommitted editorial changes have no supported timestamp yet.
    """
    initial = timestamp(published)
    if initial is None:
        return None
    def git(*args):
        return subprocess.run(['git', *args], cwd=root, capture_output=True)
    shallow = git('rev-parse','--is-shallow-repository')
    if shallow.returncode or shallow.stdout.strip() != b'false':
        return None
    log = git('log','--first-parent','--reverse','--format=%H%x09%P%x09%aI%x09%s%x09%an','--',path)
    if log.returncode:
        return None
    revisions = []
    for line in log.stdout.decode().splitlines():
        parts = line.split('\t', 4)
        if len(parts) < 5:
            continue
        commit, parents, date, subject, author = parts
        furniture = _furniture(git, path, commit, parents, subject, author)
        revisions.append((commit, date, furniture))
    if not revisions:
        return None
    # One batch process, rather than one process per historical page revision.
    batch = subprocess.run(['git','cat-file','--batch'], cwd=root, capture_output=True,
                           input=''.join(commit + ':' + path + '\n' for commit, _, _ in revisions).encode())
    if batch.returncode:
        return None
    data = batch.stdout; offset = 0; previous = None; latest = published
    for _, date, furniture in revisions:
        end = data.find(b'\n', offset)
        if end < 0:
            return None
        header = data[offset:end].split(); offset = end + 1
        if len(header) != 3 or header[1] != b'blob':
            return None
        size = int(header[2]); source = data[offset:offset+size].decode('utf-8', errors='replace'); offset += size + 1
        fingerprint = signature(source)
        if fingerprint is None:
            continue
        changed_at = timestamp(date)
        # Always advance the fingerprint so a skipped furniture commit cannot
        # donate its timestamp to the next kept commit.
        if previous is not None and fingerprint != previous and not furniture:
            if changed_at is None:
                return None
            if changed_at > timestamp(latest):
                latest = date
        previous = fingerprint
    return latest if previous is not None and signature(current_source) == previous else None


def _strip_furniture(source):
    for start, end in BLOCKS:
        source = re.sub(
            r'<!--\s*' + re.escape(start) + r'\s*-->.*?<!--\s*' + re.escape(end) + r'\s*-->',
            '',
            source,
            flags=re.S,
        )
    source = re.sub(r'<div class="pn-wrap">[\s\S]*?</aside>', '', source, count=1)
    source = re.sub(r'<footer class="site-footer">[\s\S]*?</footer>', '', source)
    source = re.sub(r'<script\b[^>]*>[\s\S]*?</script>', '', source, flags=re.I)
    source = re.sub(r'<style\b[^>]*>[\s\S]*?</style>', '', source, flags=re.I)
    return source


def page_signature(source):
    """Hash of visible main copy, ignoring nav, footer, generated blocks and scripts."""
    source = _strip_furniture(source)
    match = re.search(r'<main\b[^>]*>(.*?)</main>', source, re.S | re.I)
    body = match.group(1) if match else source
    text = re.sub(r'<[^>]+>', ' ', body)
    text = re.sub(r'&(?:[a-z]+|#\d+);', ' ', text, flags=re.I)
    text = ' '.join(text.split())
    media = re.findall(r'(?:src|href)="([^"]+)"', body)
    return hashlib.sha256(repr((text, tuple(media[:40]))).encode()).hexdigest()


def git_file_date(root, path):
    """Last commit date for a path, skipping Actions bots and furniture-only subjects."""
    out = subprocess.run(
        ['git', 'log', '-20', '--format=%cI%x09%s%x09%an', '--', path],
        cwd=root, capture_output=True, text=True,
    )
    if out.returncode:
        return None
    for line in out.stdout.splitlines():
        parts = line.split('\t', 2)
        if len(parts) < 3:
            continue
        date, subject, author = parts[0], parts[1], parts[2]
        if 'github-actions' in author.lower():
            continue
        if BOT_SUBJECT.search(subject or ''):
            continue
        return date
    return None


def observation_stamp(value):
    """Normalise an audited provider timestamp or date to UTC for comparison."""
    if isinstance(value, str) and re.fullmatch(r'\d{4}-\d{2}-\d{2}', value):
        value += 'T00:00:00Z'
    return timestamp(value)


def latest_observation_change(rows, date_field, values):
    """Date of the latest *change* in the measured values, not the last poll.

    History rows with different timestamps but identical measurements do not
    move lastmod. Retain the first observation of the newest distinct value.
    A first observed value is meaningful when that is all the history has.
    """
    dated = [(observation_stamp(row.get(date_field)), row) for row in rows
             if isinstance(row, dict)]
    dated = sorted(((t, row) for t, row in dated if t is not None), key=lambda x: x[0])
    previous = None
    changed = None
    for t, row in dated:
        current = values(row)
        if current is None:
            continue
        # Some histories retain a source-observed change marker before
        # reducing samples. Trust it only when it is a valid, nonfuture
        # observation relative to the row carrying it.
        recorded = observation_stamp(row.get('changedAt'))
        if recorded is not None and recorded <= t:
            if changed is None or recorded > changed:
                changed = recorded
        elif changed is None or current != previous:
            changed = t
        previous = current
    return changed.astimezone(datetime.timezone.utc).isoformat().replace('+00:00', 'Z') if changed else None


def read_snapshot(root, path):
    try:
        return json.loads((Path(root) / path).read_text(encoding='utf-8'))
    except (OSError, ValueError):
        return {}


def max_observation_date(*dates):
    valid = [(observation_stamp(d), d) for d in dates if observation_stamp(d) is not None]
    return max(valid, key=lambda x: x[0])[1] if valid else None


def tracker_observed_date(root, rel):
    """Source-owned history, including substantive automated snapshots.

    Deliberately separate this from git author/subject filtering: scheduled
    updates are often the actual content of a tracker, not page furniture.
    The inputs are provider snapshots, not the build clock.
    """
    if rel == 'updates.html':
        rows = list(read_snapshot(root, 'data/updates-history.json').get('snapshots', []))
        live = read_snapshot(root, 'updates-live.json')
        if live.get('updated') and isinstance(live.get('versions'), list):
            rows.append({'t': live['updated'], 'fleet': live.get('fleet'),
                         'v': {v['id']: [v.get('count', 0), v.get('countryCounts') or {}]
                               for v in live['versions'] if isinstance(v, dict) and 'id' in v}})
        return latest_observation_change(rows, 't', lambda row:
            (row.get('fleet'), row.get('v')) if isinstance(row.get('v'), dict) and row['v'] else None)
    if rel == 'cybercab.html':
        registry = read_snapshot(root, 'data/robotaxi-tx.json')
        observations = list(registry.get('observations', []))
        key = lambda row: tuple(row.get(k) for k in ('cybercab', 'modelY', 'other')) if 'cybercab' in row else None
        # Merge daily and intraday records into one history. A truncated
        # intraday log cannot restamp a count that had already been recorded.
        observed_days = {row.get('date') for row in observations if isinstance(row, dict)}
        observations.extend({**row, 'at': row.get('date')} for row in registry.get('history', [])
                            if isinstance(row, dict) and row.get('date') not in observed_days)
        tx = latest_observation_change(observations, 'at', key)
        fleet = read_snapshot(root, 'data/robotaxi-fleet.json').get('history', [])
        regions = latest_observation_change(fleet, 'date', lambda row:
            {k: v.get('count') for k, v in row.items() if isinstance(v, dict) and 'count' in v} or None)
        cities = read_snapshot(root, 'data/robotaxi-areas-history.json').get('cities', {})
        area_events = [event.get('date') for city in cities.values() if isinstance(city, dict)
                       for event in city.get('log', []) if isinstance(event, dict)]
        return max_observation_date(tx, regions, *area_events)
    if rel == 'starlink.html':
        rows = list(read_snapshot(root, 'data/starlink-history.json').get('snapshots', []))
        try:
            live_src = (Path(root) / 'starlink-live.js').read_text(encoding='utf-8')
            live = json.loads(live_src[live_src.index('{'):live_src.rindex('}') + 1])
            rows.append({'updated': live.get('updated'), **live.get('totals', {})})
        except (OSError, ValueError, TypeError):
            pass
        counts = ('launched', 'inOrbit', 'working', 'operational')
        return latest_observation_change(rows, 'updated', lambda row:
            tuple(row[k] for k in counts) if all(k in row for k in counts) else None)
    return None


def tracker_date(root, rel):
    sources = TRACKER_SOURCES.get(rel)
    if not sources:
        return None
    dates = [git_file_date(root, p) for p in sources]
    return max_observation_date(tracker_observed_date(root, rel), *dates)


@functools.lru_cache(maxsize=None)
def page_revision_date(root, path, current_source):
    """Honest lastmod for a non-article page: tracker data files, else main-copy git history."""
    rel = path.replace('\\', '/')
    data_date = tracker_date(root, rel)
    initial = observation_stamp(data_date) if data_date else None
    def git(*args):
        return subprocess.run(['git', *args], cwd=root, capture_output=True)
    shallow = git('rev-parse', '--is-shallow-repository')
    if shallow.returncode or shallow.stdout.strip() != b'false':
        return data_date
    log = git('log', '--first-parent', '--reverse', '--format=%H%x09%P%x09%aI%x09%s%x09%an', '--', path)
    if log.returncode:
        return data_date
    revisions = []
    for line in log.stdout.decode().splitlines():
        parts = line.split('\t', 4)
        if len(parts) < 5:
            continue
        commit, parents, date, subject, author = parts
        furniture = _furniture(git, path, commit, parents, subject, author)
        revisions.append((commit, date, furniture))
    if not revisions:
        return data_date
    batch = subprocess.run(
        ['git', 'cat-file', '--batch'], cwd=root, capture_output=True,
        input=''.join(commit + ':' + path + '\n' for commit, _, _ in revisions).encode(),
    )
    if batch.returncode:
        return data_date
    data = batch.stdout
    offset = 0
    previous = None
    latest = data_date
    latest_ts = initial
    for _, date, furniture in revisions:
        end = data.find(b'\n', offset)
        if end < 0:
            return data_date
        header = data[offset:end].split()
        offset = end + 1
        if len(header) != 3 or header[1] != b'blob':
            return data_date
        size = int(header[2])
        source = data[offset:offset + size].decode('utf-8', errors='replace')
        offset += size + 1
        fingerprint = page_signature(source)
        changed_at = timestamp(date)
        if previous is not None and fingerprint != previous and changed_at and not furniture:
            if latest_ts is None or changed_at > latest_ts:
                latest = date
                latest_ts = changed_at
        previous = fingerprint
    if previous is not None and page_signature(current_source) != previous and data_date:
        return data_date
    return latest or data_date
