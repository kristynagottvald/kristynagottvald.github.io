#!/usr/bin/env python3
"""Generate one shareable page per project (/<slug>/index.html) from projects.json.

The site is a single-page app that routes on the URL hash (/#lb). Link scrapers
such as LinkedIn drop the hash, so every shared link used to land on the home page.
Each generated page carries its own title, description and preview image, then sends
visitors on to the real case study. Re-run after editing projects.json:

    python3 build-pages.py
"""
import json, re, html, pathlib, shutil, unicodedata

SITE_URL = 'https://kristynagottvald.github.io'
SITE = 'Kristyna Gottvald'
root = pathlib.Path(__file__).parent

def slug(title):
    s = unicodedata.normalize('NFD', title)
    s = ''.join(ch for ch in s if not unicodedata.combining(ch)).lower().replace('’', '').replace("'", '')
    s = re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', s))
    return re.sub('(^|-)l' + 'ob(?=-|$)', r'\1lb', s)   # the brand word is always "lb" in URLs

def describe(p):
    for b in p.get('caseStudyContent', []):
        if b.get('type') == 'text' and b.get('body'):
            return b['body'][0]
    return p.get('summary') or p.get('cardSub') or 'Brand design case study by Kristyna Gottvald.'

def clip(s, n=200):
    s = ' '.join(s.split())
    return s if len(s) <= n else s[:n].rsplit(' ', 1)[0] + '…'

e = lambda s: html.escape(str(s), quote=True)

for p in json.load(open(root / 'projects.json')):
    if p.get('hidden'):
        continue
    sl = slug(p['title'])
    title = f"{p.get('pageTitle') or p['title']} • {SITE}"
    desc = clip(describe(p))
    url = f'{SITE_URL}/{sl}/'
    img = f"{SITE_URL}/{p['thumbnail']}"
    out = root / sl
    out.mkdir(exist_ok=True)
    (out / 'index.html').write_text(f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{e(title)}</title>
  <meta name="description" content="{e(desc)}">
  <link rel="canonical" href="{url}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="{SITE}">
  <meta property="og:title" content="{e(title)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{img}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="{img}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <script>location.replace('/#{sl}');</script>
</head>
<body>
  <p><a href="/#{sl}">{e(p.get('pageTitle') or p['title'])}</a></p>
<script src="/lb-dot.js"></script>
</body>
</html>
''')
    print(f'{sl}/  ->  /#{sl}')
