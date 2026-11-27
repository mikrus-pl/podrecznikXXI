#!/usr/bin/env python3
"""Audyt jakości plików knowledge/structured/pp20XX/sp/*.json (heurystyki do ręcznego przeglądu).

Użycie: python3 -I scripts/knowledge/sp/audit_sp.py knowledge/structured
"""
import json
import os
import re
import sys


def walk(items, path=()):
    for it in items:
        yield it, path
        yield from walk(it.get('items', []), path + (it['code'],))


def num_of(label):
    if not label:
        return None
    m = re.match(r'^(\d+)[.)]$', label)
    if m:
        return int(m.group(1))
    m = re.match(r'^([a-z])\)$', label)
    if m:
        return ord(m.group(1)) - 96
    return None


def check_seq(items, where, out):
    nums = [num_of(it['label']) for it in items if num_of(it['label']) is not None]
    if nums and nums != list(range(1, len(nums) + 1)):
        out.append(f'{where}: nieciągła numeracja {nums[:30]}')
    for it in items:
        check_seq(it.get('items', []), it['code'], out)


def main(root):
    total = 0
    for v in sorted(os.listdir(root)):
        d = os.path.join(root, v, 'sp')
        if not os.path.isdir(d):
            continue
        for f in sorted(os.listdir(d)):
            if f == '_index.json' or not f.endswith('.json'):
                continue
            doc = json.load(open(os.path.join(d, f), encoding='utf-8'))
            out = []
            for s in doc['sections']:
                if not s['items']:
                    out.append(f'sekcja bez wymagań {s["code"]}: {(s.get("title") or "")[:80]}')
                check_seq(s['items'], s['code'], out)
                for it, _p in walk(s['items']):
                    t = it['text'] or ''
                    if re.search(r'Dziennik Ustaw|Poz\. \d', t):
                        out.append(f'{it["code"]}: pozostałość nagłówka strony')
                    if len(t) > 900:
                        out.append(f'{it["code"]}: długi tekst {len(t)} zn.')
                    if re.search(r'(?<![(\w])\d{1,2}\)\s+[a-ząćęłńóśźż]{3,}', t[3:]):
                        out.append(f'{it["code"]}: możliwy wtopiony punkt: …{t[:90]}')
                    if t and not re.search(r'[.;:,!?)”"–\-]$', t.strip()):
                        out.append(f'{it["code"]}: brak końcowej interpunkcji: …{t[-60:]}')
                    if it.get('notes'):
                        out.append(f'{it["code"]}: ma notes: {it["notes"][:80]!r}')
                if s.get('notes'):
                    out.append(f'sekcja {s["code"]} ma notes: {s["notes"][:80]!r}')
            n = sum(1 for s in doc['sections'] for _ in walk(s['items']))
            total += n
            print(f'== {v}/{f}: {n} wymagań, {len(doc["generalGoals"])} celów, conf={doc["extraction"]["confidence"]}')
            for o in out[:25]:
                print('   ', o)
            if len(out) > 25:
                print(f'    … (+{len(out) - 25})')
    print('RAZEM wymagań:', total)


if __name__ == '__main__':
    main(sys.argv[1])
