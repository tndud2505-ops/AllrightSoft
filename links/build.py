"""Generate the SNS landing page from the existing public catalog; no private export."""
import argparse
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
# Keep the existing SNS priority, with both new releases immediately after Mirroru.
# This is presentation order only, not a second operational-status register.
PRIORITY = ['woori-journey', 'mirror-focus', 'yeobaek-memo', 'salary-clock', 'doll-toss', 'mori-cam', 'train-gallery', 'used-pick-app']
ICONS = {'woori-journey': 'woori-journey.png', 'mirror-focus': 'mirror-focus.png',
         'yeobaek-memo': 'yeobaek-memo.png', 'salary-clock': 'salary-clock.png', 'doll-toss': 'doll-toss.png',
         'mori-cam': 'mori-cam.png', 'train-gallery': 'train-gallery.png', 'used-pick-app': 'used-pick.png',
         'punch-fx': 'punch-fx.png', 'fitroom': 'fitroom.png'}
ESC = lambda value: html.escape(str(value), quote=True)
PLAY = '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="#35a8e0" d="M3 2v20l11-10Z"/><path fill="#56c46b" d="m3 2 14 8-3 2Z"/><path fill="#ffc43b" d="m14 12 3-2 4 2-4 2Z"/><path fill="#ef5751" d="m3 22 14-8-3-2Z"/></svg>'
WEB = '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/></svg>'

def build():
    source = (ROOT / 'script.js').read_text(encoding='utf-8')
    match = re.search(r'const products\s*=\s*(\[.*?\]);', source, re.S)
    if not match:
        raise ValueError('Public catalog array not found')
    products = json.loads(match.group(1))
    active = [p for p in products if p['operationalStatus'] == '서비스 중' and p.get('url')]
    by_id = {p['id']: p for p in active}
    ids = [i for i in PRIORITY if i in by_id]
    ids += [p['id'] for p in active if p['id'] not in ids and not (p['id'] == 'used-pick-web' and 'used-pick-app' in by_id)]
    cards = []
    for i in ids:
        p = by_id[i]
        name = 'USED PICK' if i == 'used-pick-app' else p['name']
        description = p['description']
        is_play = p['url'].startswith('https://play.google.com/')
        links = [(p['url'], 'Google Play', PLAY, 'play')] if is_play else [(p['url'], p.get('linkLabel', '웹 바로가기'), WEB, 'web')]
        if i == 'used-pick-app' and 'used-pick-web' in by_id:
            description = by_id['used-pick-web']['description']
            links.insert(0, (by_id['used-pick-web']['url'], '웹 바로가기', WEB, 'web'))
        if p.get('secondary'):
            links.insert(0, (p['secondary']['url'], p['secondary']['label'], WEB, 'web'))
        kind = '웹 · Android 앱' if len(links) > 1 else p['kind']
        icon = ICONS.get(i)
        if icon and not (ROOT / 'links' / 'icons' / icon).is_file():
            raise ValueError(f'Missing icon: {icon}')
        icon_html = f'<img class="app-icon" src="icons/{ESC(icon)}" width="68" height="68" alt="" decoding="async">' if icon else '<span class="app-icon placeholder" aria-hidden="true">'+ESC(name[0])+'</span>'
        actions = ''.join(f'<a class="action {style}" href="{ESC(url)}" aria-label="{ESC(name)} {ESC(label)}">{svg}<span>{ESC(label)}</span><span class="arrow" aria-hidden="true">↗</span></a>' for url, label, svg, style in links)
        cards.append(f'''      <article class="service" data-product="{ESC(i)}">
        <div class="service-top">{icon_html}<div class="service-copy"><span class="kind">{ESC(kind)}</span><h2>{ESC(name)}</h2><p>{ESC(description)}</p></div></div>
        <div class="actions">{actions}</div>
      </article>''')
    template = (ROOT / 'links' / 'template.html.in').read_text(encoding='utf-8')
    return template.replace('<!-- SERVICE_CARDS -->', '\n'.join(cards))

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    target = ROOT / 'links' / 'index.html'
    content = build()
    if args.check:
        if not target.exists() or target.read_text(encoding='utf-8') != content:
            raise SystemExit('SNS landing page is stale: run python links/build.py')
        print('SNS landing page is up to date')
    else:
        target.write_text(content, encoding='utf-8', newline='\n')
        print('Built links/index.html')
