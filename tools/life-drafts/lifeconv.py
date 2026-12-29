# -*- coding: utf-8 -*-
"""lifeconv.py [--write] life/a_phone.txt ...
The short text form of a life section -> js/life/<id>.js in the shape the other sections have.
Without --write it only checks. Lines:
  ## id | icon | English title | Arabic title
  T/t tile, K keys (both languages, commas), D/d lead (¶ = blank line)
  > href | English | Arabic
  = s:a[-b]     then: K keys, W/w when, S/s say, L/l live, E/e example, H en|ar|src|srcAr, N/n note
"""
import io, json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
R = 'C:/Users/User/islam-is-the-way-site/'
AR = re.compile('[\u0621-\u064a]')
LAT = re.compile('[A-Za-z]')

def q(t):
    return json.dumps(t.replace('¶', '\n\n'), ensure_ascii=False)

def parse(path):
    secs, sec, it = [], None, None
    for n, raw in enumerate(io.open(path, encoding='utf-8').read().split('\n'), 1):
        l = raw.strip()
        if not l:
            continue
        def bad(msg):
            raise SystemExit('%s:%d %s: %s' % (path, n, msg, l[:90]))
        if l.startswith('## '):
            p = [x.strip() for x in l[3:].split(' | ')]
            if len(p) != 4: bad('head needs 4 parts')
            sec = dict(id=p[0], icon=p[1], title=p[2], titleAr=p[3], see=[], items=[]); it = None
            secs.append(sec); continue
        if l.startswith('> '):
            p = [x.strip() for x in l[2:].split(' | ')]
            if len(p) != 3: bad('link needs 3 parts')
            sec['see'].append(dict(href=p[0], en=p[1], ar=p[2])); continue
        if l.startswith('= '):
            it = dict(v=l[2:].strip(), ex=[], exAr=[], hadith=[]); sec['items'].append(it); continue
        m = re.match(r'([A-Za-z]): (.*)$', l)
        if not m: bad('what is this line')
        k, t = m.group(1), m.group(2).strip()
        if k == 'K':
            ks = [x.strip() for x in t.split(',') if x.strip()]
            (it if it is not None else sec)['keys'] = ks; continue
        if it is None:
            name = {'T': 'tile', 't': 'tileAr', 'D': 'lead', 'd': 'leadAr'}.get(k) or bad('unknown letter')
            sec[name] = t; continue
        if k == 'E': it['ex'].append(t); continue
        if k == 'e': it['exAr'].append(t); continue
        if k == 'H':
            p = [x.strip() for x in t.split(' | ')]
            if len(p) != 4: bad('hadith needs 4 parts')
            it['hadith'].append(dict(en=p[0], ar=p[1], src=p[2], srcAr=p[3])); continue
        name = {'W': 'when', 'w': 'whenAr', 'S': 'say', 's': 'sayAr', 'L': 'live', 'l': 'liveAr',
                'N': 'note', 'n': 'noteAr'}.get(k) or bad('unknown letter')
        if name in it: bad('twice')
        it[name] = t
    return secs

def problems(sec):
    out = []
    def lang(where, t, ar):
        if t is None: out.append('%s missing' % where); return
        u = re.sub(r'ﷺ|عليه السلام|عليها السلام|رضي الله عن(?:ه|ها|هما|هم)', '', t)
        if ar and LAT.search(re.sub(r'«[^«»]*»', '', u)): out.append('%s: English in the Arabic: %s' % (where, u[:60]))
        if not ar and AR.search(u): out.append('%s: Arabic in the English: %s' % (where, u[:60]))
        if t.count('“') != t.count('”') or t.count('«') != t.count('»'): out.append('%s: quotes do not close: %s' % (where, t[:70]))
        if '  ' in t: out.append('%s: two spaces' % where)
    for a, b in (('tile', 'tileAr'), ('lead', 'leadAr')):
        lang(sec['id'] + ' ' + a, sec.get(a), False); lang(sec['id'] + ' ' + b, sec.get(b), True)
        if (sec.get(a) or '').count('¶') != (sec.get(b) or '').count('¶'): out.append('%s: paragraphs differ' % a)
    for it in sec['items']:
        w = '%s %s' % (sec['id'], it['v'])
        for a, b in (('when', 'whenAr'), ('say', 'sayAr'), ('live', 'liveAr')):
            lang(w + ' ' + a, it.get(a), False); lang(w + ' ' + b, it.get(b), True)
            if (it.get(a) or '').count('¶') != (it.get(b) or '').count('¶'): out.append('%s %s: paragraphs differ' % (w, a))
        if bool(it.get('note')) != bool(it.get('noteAr')): out.append(w + ': one note only')
        if it.get('note'): lang(w + ' note', it['note'], False); lang(w + ' noteAr', it['noteAr'], True)
        if len(it['ex']) != len(it['exAr']) or len(it['ex']) < 2: out.append('%s: %d/%d examples' % (w, len(it['ex']), len(it['exAr'])))
        for x in it['ex']: lang(w + ' ex', x, False)
        for x in it['exAr']: lang(w + ' exAr', x, True)
        for h in it['hadith']:
            lang(w + ' hadith en', h['en'], False); lang(w + ' hadith ar', h['ar'], True)
            lang(w + ' src', h['src'], False); lang(w + ' srcAr', h['srcAr'], True)
            west = lambda t: re.findall(r'\d+', t.translate(str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789')))
            if west(h['src']) != west(h['srcAr']): out.append('%s: hadith numbers differ: %s / %s' % (w, h['src'], h['srcAr']))
    return out

def js(sec):
    o = ['/* THE QURAN IN YOUR LIFE — %s. See js/life/_index.js. */' % sec['title'],
         '(window.LIFE = window.LIFE || {})[%s] = {' % json.dumps(sec['id'])]
    for k in ('id', 'icon', 'title', 'titleAr', 'tile', 'tileAr'):
        o.append('  %s: %s,' % (k, q(sec[k])))
    o.append('  keys: [%s],' % ', '.join(q(k) for k in sec['keys']))
    o.append('  lead: %s,' % q(sec['lead'])); o.append('  leadAr: %s,' % q(sec['leadAr']))
    if sec['see']:
        o.append('  see: [')
        o.append(',\n'.join('    { href: %s, en: %s, ar: %s }' % (q(x['href']), q(x['en']), q(x['ar'])) for x in sec['see']))
        o.append('  ],')
    o.append('  items: [')
    cards = []
    for it in sec['items']:
        c = ['    { v: %s,' % q(it['v'])]
        if it.get('keys'): c.append('      keys: [%s],' % ', '.join(q(k) for k in it['keys']))
        for k in ('when', 'whenAr', 'say', 'sayAr', 'live', 'liveAr'):
            c.append('      %s: %s,' % (k, q(it[k])))
        for k in ('ex', 'exAr'):
            c.append('      %s: [%s],' % (k, (',\n' + ' ' * (len(k) + 9)).join(q(x) for x in it[k])))
        if it['hadith']:
            c.append('      hadith: [%s],' % ',\n        '.join(
                '{\n        en: %s,\n        ar: %s,\n        src: %s,\n        srcAr: %s,\n        s: "hadith" }'
                % (q(h['en']), q(h['ar']), q(h['src']), q(h['srcAr'])) for h in it['hadith']))
        if it.get('note'):
            c.append('      note: %s,' % q(it['note'])); c.append('      noteAr: %s,' % q(it['noteAr']))
        c[-1] = c[-1][:-1] + ' }'
        cards.append('\n'.join(c))
    o.append(',\n'.join(cards)); o.append('  ]'); o.append('};')
    return '\n'.join(o) + '\n'

write = '--write' in sys.argv; total = 0; badn = 0; seen = {}
for p in [a for a in sys.argv[1:] if not a.startswith('--')]:
    for sec in parse(p):
        bad = problems(sec)
        en = [k for k in sec['keys'] if LAT.search(k)]; ar = [k for k in sec['keys'] if AR.search(k)]
        if len(en) < 5 or len(ar) < 5: bad.append('%s: keys %d/%d' % (sec['id'], len(en), len(ar)))
        for b in bad: print('  !', b)
        badn += len(bad); total += len(sec['items'])
        for it in sec['items']:
            seen.setdefault(it['v'], []).append(sec['id'])
        text = js(sec)
        print('%-12s %2d cards, %5d characters%s' % (sec['id'], len(sec['items']), len(text), '' if not bad else ', %d PROBLEMS' % len(bad)))
        if write:
            io.open(R + 'js/life/%s.js' % sec['id'], 'w', encoding='utf-8', newline='\n').write(text)
print('cards', total, 'problems', badn, '| in two sections:', {k: v for k, v in seen.items() if len(v) > 1})
