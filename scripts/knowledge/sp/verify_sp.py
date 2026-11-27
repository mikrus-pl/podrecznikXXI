#!/usr/bin/env python3
"""Weryfikacja wierności: każdy tekst celu/wymagania musi występować w pliku tekstowym źródła
(porównanie po usunięciu białych znaków, łączników i nagłówków stron).

Użycie: python3 -I scripts/knowledge/sp/verify_sp.py <repo_root>
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pplib as P  # noqa: E402

_cache = {}


def squash(s):
    return re.sub(r'[\s\-‐]+', '', s)


def source_squashed(root, rel):
    if rel not in _cache:
        lines = P.load_lines(os.path.join(root, rel))
        txt = ' '.join(ln.text for ln in lines if not ln.blank)
        txt = re.sub(r'(\s{2,}X)+', ' ', txt)
        _cache[rel] = squash(txt)
    return _cache[rel]


def walk(items):
    for it in items:
        yield it
        yield from walk(it.get('items', []))


def main(root):
    base = os.path.join(root, 'knowledge', 'structured')
    tot = miss = 0
    for v in sorted(os.listdir(base)):
        d = os.path.join(base, v, 'sp')
        if not os.path.isdir(d):
            continue
        for f in sorted(os.listdir(d)):
            if f == '_index.json':
                continue
            doc = json.load(open(os.path.join(d, f), encoding='utf-8'))
            srcs = {doc['source']['textPath']}
            # dokumenty pp2025 z I etapu łączą dwa źródła
            for rel in ('knowledge/text/sp/pp2024/D20240996.txt', 'knowledge/text/sp/pp2025/D20251052.txt',
                        'knowledge/text/sp/pp2025/D20250378.txt', 'knowledge/text/sp/pp2026/D20260958.txt'):
                if v in ('pp2025', 'pp2026') or rel.endswith('D20240996.txt'):
                    srcs.add(rel)
            hay = ''.join(source_squashed(root, r) for r in srcs if os.path.exists(os.path.join(root, r)))
            bad = []
            texts = [(g['code'], g['text']) for g in doc['generalGoals']]
            for g in doc['generalGoals']:
                texts += [(i['code'], i['text']) for i in walk(g.get('items', []))]
            for s in doc['sections']:
                texts += [(i['code'], i['text']) for i in walk(s['items'])]
            for code, t in texts:
                tot += 1
                for part in re.split(r'\n', t or ''):
                    if part and squash(part) not in hay:
                        bad.append((code, part))
                        break
            miss += len(bad)
            if bad:
                print(f'== {v}/{f}: {len(bad)} niezgodności')
                for code, t in bad[:8]:
                    print(f'   {code}: {t[:160]}')
    print(f'sprawdzono {tot} tekstów, niezgodnych: {miss}')


if __name__ == '__main__':
    main(sys.argv[1])
