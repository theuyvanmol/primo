"""Targeted, idempotent enhancement; used by the existing page generator."""
import re

def apply(doc):
    if 'our-work-cinematic.css' in doc:
        return doc
    doc=doc.replace('</head>','<link rel="stylesheet" href="../assets/our-work-cinematic.css?v=1"></head>',1)
    doc=doc.replace('<section class="page-hero">','<section class="page-hero our-work-cinematic" aria-label="Selected client brands">',1)
    # Keep the photograph as a direct child of the hero so it can cover the full viewport.
    img=re.search(r'<div class="page-hero-image">.*?</div>',doc,re.S)
    if img:
        block=img.group(0)
        doc=doc.replace(block,'',1)
        doc=doc.replace('<section class="page-hero our-work-cinematic" aria-label="Selected client brands">','<section class="page-hero our-work-cinematic" aria-label="Selected client brands">'+block,1)
    doc=doc.replace('Different worlds. One creative approach.</h1>','Different worlds.<br>One creative<br>approach.</h1>',1)
    doc=doc.replace('<p class="page-kicker">SELECTED CLIENT BRANDS</p>','<p class="page-kicker">SELECTED CLIENT BRANDS</p><p class="work-proof">100+ UK &amp; Thailand client projects</p>',1)
    doc=doc.replace('width="1000" height="1050" fetchpriority="high"','width="1600" height="900" fetchpriority="high" decoding="async"',1)
    return doc.replace('</body>','<script src="../assets/our-work-cinematic.js?v=1" defer></script></body>',1)

if __name__=='__main__':
    from pathlib import Path
    p=Path(__file__).resolve().parents[1]/'work/index.html'
    p.write_text(apply(p.read_text()))
