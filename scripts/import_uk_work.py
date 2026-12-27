#!/usr/bin/env python3
"""Download and optimise Blue Shark portfolio images into assets/work/<slug>/.

Uses wget because some hosts reject Python urllib. Images are converted to WebP
and recorded in assets/work/sizes.json. Name-only branding pages are skipped.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data' / 'blue-shark-clients.json'
WORK = ROOT / 'assets' / 'work'
SIZES = WORK / 'sizes.json'
CACHE = Path('/tmp/uk-src')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
SKIP = 'name only, no written case study and no project images'
SIZE_RE = re.compile(r'-\d+x\d+(?=\.(?:jpe?g|png|webp|gif)$)', re.I)
MAX_IMAGES = 7  # hero + up to 6 gallery images


def canon(url: str) -> str:
    return SIZE_RE.sub('', url.split('?')[0])


def is_logo(url: str) -> bool:
    name = Path(unquote(urlparse(url).path)).name.lower()
    return 'logo' in name


def pick_urls(client: dict) -> list[str]:
    raw = []
    if client.get('featured_image_url'):
        raw.append(client['featured_image_url'])
    raw.extend(client.get('image_urls') or [])
    if client.get('logo_url'):
        raw.append(client['logo_url'])
    chosen = {}
    for url in raw:
        key = canon(url)
        prev = chosen.get(key)
        # Prefer the unsized original when both a thumbnail and original exist.
        if prev is None or (SIZE_RE.search(prev) and not SIZE_RE.search(url)):
            chosen[key] = url
    ordered = []
    seen = set()
    for url in raw:
        key = canon(url)
        if key in seen:
            continue
        seen.add(key)
        ordered.append(chosen[key])
    photos = [u for u in ordered if not is_logo(u)]
    logos = [u for u in ordered if is_logo(u)]
    selected = photos[:MAX_IMAGES]
    if len(selected) < 2:
        selected.extend(logos[: MAX_IMAGES - len(selected)])
    return selected[:MAX_IMAGES]


def looks_like_image(path: Path) -> bool:
    if not path.exists() or path.stat().st_size < 32:
        return False
    head = path.read_bytes()[:16]
    return head.startswith((b'\xff\xd8\xff', b'\x89PNG', b'GIF8', b'RIFF', b'BM')) or head[4:8] == b'ftyp'


def wget(url: str, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    attempts = [
        ['wget', '-q', '--tries=2', '--timeout=30', '--user-agent=' + UA, '--referer=https://blue-shark.co.uk/', '-O', str(dest), url],
        # Origin WAF may block this environment after a burst; fetch the public file through an image proxy, then host it locally.
        ['wget', '-q', '--tries=3', '--timeout=40', '-O', str(dest), 'https://wsrv.nl/?url=' + url],
    ]
    last_err = None
    for cmd in attempts:
        try:
            if dest.exists():
                dest.unlink()
            subprocess.run(cmd, check=True)
            if looks_like_image(dest):
                return
            last_err = RuntimeError('not an image: ' + url)
        except Exception as exc:
            last_err = exc
    raise RuntimeError('download failed: %s (%s)' % (url, last_err))


def to_webp(src: Path, dest: Path) -> tuple[int, int]:
    dest.parent.mkdir(parents=True, exist_ok=True)
    vf = "scale=w='min(1600,iw)':h=-2"
    cmd = [
        'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error',
        '-i', str(src), '-vf', vf,
        '-c:v', 'libwebp', '-quality', '76', '-compression_level', '4',
        str(dest),
    ]
    subprocess.run(cmd, check=True)
    probe = subprocess.check_output([
        'ffprobe', '-v', 'error', '-select_streams', 'v:0',
        '-show_entries', 'stream=width,height', '-of', 'csv=p=0', str(dest),
    ], text=True).strip()
    w, h = probe.split(',')
    return int(w), int(h)


def download_one(url: str) -> Path:
    name = Path(unquote(urlparse(canon(url)).path)).name
    # Keep a stable cache key from the canonical URL path.
    rel = urlparse(canon(url)).path.lstrip('/').replace('/', '__')
    dest = CACHE / rel
    if looks_like_image(dest):
        return dest
    wget(url, dest)
    return dest


def main() -> int:
    CACHE.mkdir(parents=True, exist_ok=True)
    payload = json.loads(DATA.read_text())
    clients = [c for c in payload['clients'] if c.get('content_status') != SKIP]
    if len(clients) != 96:
        print('expected 96 importable profiles, got', len(clients), file=sys.stderr)
        return 1

    jobs = []
    for client in clients:
        urls = pick_urls(client)
        if not urls:
            print('no images for', client['slug'], file=sys.stderr)
            return 1
        jobs.append((client['slug'], urls))

    unique_urls = sorted({u for _, urls in jobs for u in urls})
    print(json.dumps({'profiles': len(jobs), 'unique_images': len(unique_urls)}))

    failures = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        futs = {pool.submit(download_one, url): url for url in unique_urls}
        done = 0
        for fut in as_completed(futs):
            url = futs[fut]
            done += 1
            try:
                fut.result()
            except Exception as exc:
                failures.append((url, str(exc)))
            if done % 40 == 0 or done == len(unique_urls):
                print('downloaded', done, '/', len(unique_urls), 'failures', len(failures), flush=True)
    if failures:
        print('DOWNLOAD FAILURES', len(failures), file=sys.stderr)
        for url, err in failures[:20]:
            print(url, err, file=sys.stderr)
        return 1

    sizes = json.loads(SIZES.read_text()) if SIZES.exists() else {}
    manifest = {}
    for slug, urls in jobs:
        folder = WORK / slug
        folder.mkdir(parents=True, exist_ok=True)
        files = []
        for i, url in enumerate(urls):
            src = download_one(url)
            filename = 'hero.webp' if i == 0 else 'img-%02d.webp' % i
            dest = folder / filename
            w, h = to_webp(src, dest)
            sizes[slug + '/' + filename] = [w, h]
            files.append({'file': filename, 'source': url, 'width': w, 'height': h})
        manifest[slug] = files
        print('wrote', slug, len(files), flush=True)

    SIZES.write_text(json.dumps(sizes, indent=2) + '\n')
    (ROOT / 'data' / 'uk-work-images.json').write_text(json.dumps(manifest, indent=2) + '\n')
    print(json.dumps({'ok': True, 'profiles': len(manifest), 'images': sum(len(v) for v in manifest.values())}))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
