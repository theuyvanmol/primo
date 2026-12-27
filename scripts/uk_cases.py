"""Build PRIMO case-study records from imported Blue Shark UK portfolio profiles."""
from __future__ import annotations

import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data' / 'blue-shark-clients.json'
SKIP = 'name only, no written case study and no project images'
VISUAL = 'visual project, no written case study'

SERVICE_MAP = [
    (re.compile(r'seo|search engine|content writing', re.I), 'seo-content'),
    (re.compile(r'ppc|adwords|advertis|paid|social media', re.I), 'paid-advertising'),
    (re.compile(r'digital marketing|social', re.I), 'digital-marketing'),
    (re.compile(r'.', re.I), 'website-development'),
]


TYPOS = (
    ("franchisee's", 'franchisees'),
    ('franchisee’s', 'franchisees'),
    ('0 to 60 months children', 'children aged 0 to 60 months'),
    ('has been experienced excellent', 'has experienced excellent'),
)


def clean(text: str) -> str:
    text = html.unescape(text or '')
    text = text.replace('\xa0', ' ').replace('\u200b', '').replace('\r', '')
    text = re.sub(r'[ \t]+', ' ', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    for bad, good in TYPOS:
        text = text.replace(bad, good)
    return text.strip()


def sentences(text: str) -> list[str]:
    text = clean(text)
    if not text:
        return []
    parts = re.split(r'(?<=[.!?])\s+', text)
    return [p.strip() for p in parts if p.strip()]


def clip(text: str, n: int) -> str:
    text = clean(text)
    if len(text) <= n:
        return text
    first = sentences(text)
    if first and len(first[0]) <= n:
        return first[0]
    cut = text[: n - 1].rsplit(' ', 1)[0]
    return (cut or text[: n - 1]).rstrip('.,;:') + '…'


def paras_from(*blocks: str) -> list[str]:
    out = []
    for block in blocks:
        block = clean(block)
        if not block:
            continue
        chunks = [clean(p) for p in re.split(r'\n+', block) if clean(p)]
        # Drop a trailing service dump that repeats the services list.
        kept = []
        for chunk in chunks:
            if kept and len(chunk) < 48 and chunk[0].isupper() and '.' not in chunk:
                continue
            kept.append(chunk)
        out.extend(kept or chunks)
    # Keep the page readable: at most four substantial paragraphs.
    return out[:4]


def primo_services(raw: list[str], categories: list[str]) -> list[str]:
    blob = ' '.join(raw or []) + ' ' + ' '.join(categories or [])
    found = []
    for rx, slug in SERVICE_MAP:
        if rx.search(blob) and slug not in found:
            found.append(slug)
        if len(found) == 3:
            break
    return found or ['website-development']


def image_files(slug: str) -> list[str]:
    folder = ROOT / 'assets' / 'work' / slug
    if not folder.is_dir():
        return []
    files = []
    if (folder / 'hero.webp').exists():
        files.append('hero.webp')
    files.extend(sorted(p.name for p in folder.glob('img-*.webp')))
    return files


def display_names(clients: list[dict]) -> dict[str, str]:
    counts = {}
    for c in clients:
        counts[c['client_name']] = counts.get(c['client_name'], 0) + 1
    names = {}
    used = set()
    for c in clients:
        name = clean(c['client_name'])
        if counts[c['client_name']] > 1:
            extra = clean(c.get('subtitle') or '')
            if extra:
                name = '%s — %s' % (name, extra)
            else:
                name = '%s (%s)' % (name, c['slug'].replace('-', ' '))
        base = name
        n = 2
        while name.lower() in used:
            name = '%s (%d)' % (base, n)
            n += 1
        used.add(name.lower())
        names[c['slug']] = name
    return names


def title_for(name: str, client: dict, used: set[str]) -> str:
    cats = client.get('portfolio_categories') or []
    if client.get('content_status') == VISUAL:
        label = 'Visual portfolio'
    elif 'eCommerce' in cats:
        label = 'Ecommerce website'
    elif 'Branding' in cats and 'Web' not in cats:
        label = 'Brand identity'
    elif any(re.search(r'seo|marketing|ppc', s, re.I) for s in (client.get('services') or [])):
        label = 'Website & marketing'
    else:
        label = 'Website project'
    title = '%s: %s | PRIMO' % (name, label)
    if title in used:
        title = '%s: %s (%s) | PRIMO' % (name, label, client['slug'])
    used.add(title)
    return title


def build_case(client: dict, name: str, used_titles: set[str]) -> dict:
    slug = client['slug']
    files = image_files(slug)
    if not files:
        raise RuntimeError('missing local images for ' + slug)
    sizes = json.loads((ROOT / 'assets/work/sizes.json').read_text())
    usable = [f for f in files if sizes.get(slug + '/' + f, (0, 0))[0] >= 400]
    if usable:
        files = usable
    sector = clean(client.get('sector_inferred') or '') or 'UK client work'
    cats = client.get('portfolio_categories') or []
    services_raw = [clean(s) for s in (client.get('services') or []) if clean(s)]
    visual = client.get('content_status') == VISUAL
    subtitle = clean(client.get('subtitle') or '')
    challenge = clean(client.get('challenge') or '')
    response = clean(client.get('response') or '')
    delivered = clean(client.get('delivered') or '')
    summary = clean(client.get('summary') or challenge)
    gallery_files = files[1:7]
    gallery = [(f, '%s project image from the UK portfolio.' % name) for f in gallery_files]
    if visual:
        intro = subtitle or ('A visual portfolio profile for %s, showing the website and brand imagery published for this UK project.' % name)
        lead = subtitle or 'The published project record is visual: website screens, device mock-ups and brand imagery.'
        paras = [
            '%s is included here as a UK visual portfolio profile. A written Challenge, Response and Delivered case study was not published for this project, so the page presents the original imagery rather than a reconstructed narrative.' % name,
            'The images show the website and brand presentation as they appeared in the Blue Shark portfolio, now hosted on PRIMO for the UK studio handover.',
        ]
        if cats:
            paras.append('Portfolio categories recorded for this project: %s.' % ', '.join(cats))
        did = services_raw or ([c + ' project imagery' for c in cats] or ['Website and brand presentation'])
    else:
        intro = summary or challenge or ('UK website and digital work for %s.' % name)
        lead_src = sentences(challenge) or sentences(summary) or [intro]
        lead = clip(lead_src[0], 180)
        paras = paras_from(challenge, response, delivered)
        if not paras:
            paras = [intro]
        # Keep original published copy, and make the handover explicit without rewriting history.
        paras.append('This profile is part of the Blue Shark UK portfolio now presented on PRIMO. The copy follows the published project record.')
        did = services_raw or ['Website design and build']
    services = primo_services(services_raw, cats)
    title = title_for(name, client, used_titles)
    description = clip(intro, 158)
    facts = [
        ('Client', name),
        ('Sector', sector),
        ('Market', 'United Kingdom'),
        ('Studio', 'Blue Shark UK portfolio'),
    ]
    return {
        'slug': slug,
        'name': name,
        'short': name,
        'sector': sector,
        'logo': None,
        'market': 'United Kingdom',
        'live': '',
        'origin': 'uk',
        'region': 'uk',
        'visual': visual,
        'categories': cats,
        'services': services,
        'title': title,
        'description': description,
        'keywords': [name, sector, 'UK website', 'Blue Shark portfolio', 'PRIMO UK'],
        'intro': intro,
        'hero_alt': '%s UK portfolio image showing the website or brand presentation.' % name,
        'facts': facts,
        'lead': lead,
        'paras': paras,
        'gallery': gallery,
        'feature': None,
        'strip': [],
        'did': did[:8],
        'search': ' '.join([name, sector, subtitle, ' '.join(cats), ' '.join(services_raw), slug]).lower(),
    }


def load_uk_cases() -> list[dict]:
    payload = json.loads(DATA.read_text())
    clients = [c for c in payload['clients'] if c.get('content_status') != SKIP]
    names = display_names(clients)
    used_titles: set[str] = set()
    cases = [build_case(c, names[c['slug']], used_titles) for c in clients]
    if len(cases) != 96:
        raise RuntimeError('expected 96 UK cases, got %d' % len(cases))
    return cases


UK_CASES = load_uk_cases()
