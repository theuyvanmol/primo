"""Targeted, idempotent enhancement; used by the existing page generator."""
import re

def apply(doc):
    if 'our-work-cinematic.css' in doc:
        return doc
    doc=doc.replace('</head>','<link rel="stylesheet" href="../assets/our-work-cinematic.css?v=1"></head>',1)
    doc=doc.replace('<section class="page-hero">','<section class="page-hero our-work-cinematic" aria-label="Selected client brands">',1)
    doc=doc.replace('Different worlds. One creative approach.</h1>','Different worlds.<br>One creative<br>approach.</h1>',1)
    doc=doc.replace('width="1000" height="1050" fetchpriority="high"','width="1100" height="1650" fetchpriority="high" decoding="async"',1)
    return doc.replace('</body>','<script src="../assets/our-work-cinematic.js?v=1" defer></script></body>',1)

if __name__=='__main__':
    from pathlib import Path
    p=Path(__file__).resolve().parents[1]/'work/index.html'
    p.write_text(apply(p.read_text()))
