#!/usr/bin/env python3
"""Tekstowe streszczenia metadanych (ELI API Sejmu, wyniki wyszukiwania legislacja.gov.pl).

Użycie: python3 -I scripts/knowledge/sp/meta_to_text.py <wejście.json|.html> <wyjście.txt>
"""
import html
import json
import re
import sys


def eli_act(d):
    out = [f'{d.get("displayAddress")} — {d.get("title")}',
           f'data aktu: {d.get("announcementDate")}; ogłoszono: {d.get("promulgation")}; '
           f'wejście w życie: {d.get("entryIntoForce")}; status: {d.get("status")} ({d.get("inForce")})']
    if d.get('repealDate'):
        out.append(f'uchylony z dniem: {d["repealDate"]}')
    for k, v in (d.get('references') or {}).items():
        out.append(f'{k}: ' + ', '.join(x.get('id', '') + (f' (od {x["date"]})' if x.get('date') else '') for x in v))
    out.append('pliki: ' + ', '.join(f'{t["fileName"]} [{t["type"]}]' for t in d.get('texts', [])))
    return '\n'.join(out)


def main(src, dst):
    raw = open(src, encoding='utf-8', errors='replace').read()
    if src.endswith('.json'):
        d = json.loads(raw)
        if 'items' in d:
            lines = [f'Wyniki wyszukiwania ELI ({d.get("count")} z {d.get("totalCount")}), stan na dzień pobrania:']
            for it in d['items']:
                lines.append(f'- {it.get("displayAddress")} | {it.get("announcementDate")} | {it.get("status")} | {it.get("title")}')
            txt = '\n'.join(lines)
        else:
            txt = eli_act(d)
    else:
        rows = re.findall(r'<tr[^>]*>(.*?)</tr>', raw, flags=re.S)
        lines = ['Wyniki wyszukiwania legislacja.gov.pl (tytuł zawiera „podstawy programowej”, sortowanie wg daty utworzenia malejąco)',
                 'kolumny: tytuł | wnioskodawca | numer | data utworzenia | data modyfikacji | link']
        for r in rows:
            cells = [html.unescape(re.sub(r'<[^>]+>|\s+', ' ', c)).strip() for c in re.findall(r'<td[^>]*>(.*?)</td>', r, flags=re.S)]
            links = re.findall(r'href="(/projekt/[^"]+)"', r)
            if cells:
                lines.append(' | '.join(cells[:5]) + (f' | https://legislacja.gov.pl{links[0]}' if links else ''))
        txt = '\n'.join(lines)
    with open(dst, 'w', encoding='utf-8') as fh:
        fh.write(txt + '\n')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
