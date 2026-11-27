#!/usr/bin/env python3
"""Buduje knowledge/structured/pp20XX/sp/** z tekstów knowledge/text/sp/**.

Użycie (z katalogu repo):
    python3 -I scripts/knowledge/sp/build_sp.py .            # zapis JSON-ów
    python3 -I scripts/knowledge/sp/build_sp.py . --report R  # + raport QA (zarys) do pliku R

Wersje:
  pp2024 – zał. nr 1 do rozp. MEN z 28.06.2024 (Dz.U. 2024 poz. 996) = pełny nowy tekst zał. nr 2
           do rozp. z 14.02.2017 (Dz.U. 2017 poz. 356), stan od 1.09.2024;
  pp2025 – pp2024 + rozp. ME z 6.03.2025 (Dz.U. 2025 poz. 378) + rozp. ME z 21.07.2025
           (Dz.U. 2025 poz. 1052); tekst „ujednolicamy” sami (ISAP niedostępny dla automatów);
  pp2026 – rozp. ME z 11.03.2026 (Dz.U. 2026 poz. 378) w brzmieniu rozp. z 8.07.2026
           (Dz.U. 2026 poz. 958);
  pp2027 – brak nowych aktów: dziedziczenie z pp2026 (kolejny etap wdrażania).
"""
from __future__ import annotations

import copy
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pplib as P  # noqa: E402

PARSER = 'pdftotext -layout + scripts/knowledge/sp/pplib.py + build_sp.py (parser v1)'
G48 = [4, 5, 6, 7, 8]
G13 = [1, 2, 3]

REPORT: list[str] = []


# --------------------------------------------------------------------------- #
# Źródła tekstowe
# --------------------------------------------------------------------------- #

class Src:
    def __init__(self, root: str, version: str, fname: str, source_id: str, act: str,
                 dehyph: bool, tables: bool = False):
        self.rel = f'knowledge/text/sp/{version}/{fname}'
        self.source_id = source_id
        self.act = act
        self.dehyph = dehyph
        self.lines = P.prepare(P.load_lines(os.path.join(root, self.rel)), tables=tables)
        self.footnotes = P.extract_footnotes(self.lines) if not dehyph else []

    def find(self, rx, start=0, end=None, nth=1):
        return P.must_find(self.lines, rx, start, end, nth=nth)

    def source(self, lines) -> dict:
        return {'sourceId': self.source_id, 'act': self.act, 'textPath': self.rel,
                'pages': P.pages_of(lines)}


def strip_quotes(lines: list[P.Line]) -> list[P.Line]:
    """Usuwa cudzysłów otwierający „ w 1. wierszu i zamykający ”; / ”, / ”. w ostatnim."""
    out = list(lines)
    for i, ln in enumerate(out):
        if not ln.blank:
            if ln.text.startswith('„'):
                out[i] = P.Line(ln.no, ln.page, ln.indent, ln.text[1:], False, ln.raw)
            break
    for i in range(len(out) - 1, -1, -1):
        ln = out[i]
        if not ln.blank:
            t = re.sub(r'”[;,.]?$', '', ln.text)
            out[i] = P.Line(ln.no, ln.page, ln.indent, t, False, ln.raw)
            break
    return out


def footnotes_for(src: Src, lines) -> list[dict]:
    if not src.footnotes:
        return []
    pages = {ln.page for ln in lines if not ln.blank}
    body = ' '.join(ln.text for ln in lines if not ln.blank)
    res = []
    for fn in src.footnotes:
        num = fn['label'].rstrip(')')
        if fn['page'] in pages and re.search(rf'[^\s(\d]{num}\)', body):
            res.append({'label': fn['label'], 'text': fn['text']})
    return res


# --------------------------------------------------------------------------- #
# Przetwarzanie przedmiotu
# --------------------------------------------------------------------------- #

def paragraphs(text: str | None) -> list[str]:
    if not text:
        return []
    return [p.strip() for p in re.split(r'\n\n|\n', text) if p.strip()]


def postprocess(parsed: dict) -> dict:
    """Uzupełnienia: akapity bez numeracji jako cele/wymagania (warianty DJ itp.),
    wymaganie zapisane w tytule działu („III. … Uczeń charakteryzuje …”)."""
    if not parsed['generalGoals'] and parsed.get('generalGoalsNotes'):
        parsed['generalGoals'] = [{'code': f'0.{i}', 'label': None, 'title': None, 'text': t}
                                  for i, t in enumerate(paragraphs(parsed['generalGoalsNotes']), 1)]
        parsed['generalGoalsNotes'] = None
    if not parsed['sections'] and parsed.get('requirementsNotes'):
        parsed['sections'] = [{'code': '0', 'label': None, 'title': None, 'intro': None,
                               'items': [{'code': f'0.{i}', 'label': None, 'text': t, 'items': []}
                                         for i, t in enumerate(paragraphs(parsed['requirementsNotes']), 1)]}]
        parsed['requirementsNotes'] = None
    fix_unnumbered(parsed['sections'])
    return parsed


def fix_unnumbered(sections):
    """Sekcje bez punktów: wymaganie zapisane w tytule lub po „Uczeń:” → element z kodem „<sekcja>.0”."""
    for sec in sections:
        if sec['items']:
            continue
        title = sec.get('title') or ''
        intro = sec.get('intro') or ''
        m_i = re.match(r'^(.*?(?:Uczeń|Uczniowie)[^:]{0,40}:)\s+(\S.*)$', intro)
        m_t = re.match(r'^(.*?[.:])\s+(Uczeń\s.+)$', title)
        if m_i:
            sec['intro'] = m_i.group(1)
            text = m_i.group(2)
        elif m_t:
            sec['title'] = m_t.group(1)
            text = m_t.group(2)
        elif re.match(r'^(Uczeń|W zakresie)\s', title):
            text = title
        else:
            continue
        # pozostałość nagłówka tabeli (numer kolumny „1”) przed treścią wymagania
        text = re.sub(r'^\d{1,2} (?=[a-ząćęłńóśźż])', '', text)
        sec['items'] = [{'code': f'{sec["code"]}.0', 'label': None, 'text': text, 'items': []}]
        sec['unnumbered'] = True


def parse_block(src: Src, lines, **kw) -> dict:
    parsed = P.parse_subject_block(lines, src.dehyph, **kw)
    parsed.pop('_content_lines', None)
    parsed = postprocess(parsed)
    parsed['footnotes'] = footnotes_for(src, lines)
    parsed['source'] = src.source(lines)
    return parsed


def make_doc(version, stage, sid, name, level, variant, grades, parsed, *,
             description=None, confidence=None, notes='', method=PARSER) -> dict:
    doc = {
        'versionId': version, 'school': 'sp', 'stage': stage, 'subjectId': sid,
        'subjectName': name, 'level': level, 'variant': variant, 'grades': grades,
        'source': parsed['source'],
    }
    if description:
        doc['description'] = description
    if parsed.get('subjectIntro'):
        doc['subjectIntro'] = parsed['subjectIntro']
    doc['generalGoals'] = parsed['generalGoals']
    if parsed.get('generalGoalsNotes'):
        doc['generalGoalsNotes'] = parsed['generalGoalsNotes']
    doc['sections'] = parsed['sections']
    if parsed.get('requirementsNotes'):
        doc['requirementsNotes'] = parsed['requirementsNotes']
    doc['conditions'] = parsed.get('conditions')
    if parsed.get('footnotes'):
        doc['footnotes'] = parsed['footnotes']
    warns = P.validate_subject(doc)
    if confidence is None:
        confidence = 'high' if not warns else 'medium'
    n_items = P.count_items(doc)
    note_parts = [f'{n_items} wymagań szczegółowych (łącznie z podpunktami), {len(doc["generalGoals"])} celów ogólnych.']
    if notes:
        note_parts.append(notes)
    if warns:
        note_parts.append('Ostrzeżenia walidatora: ' + '; '.join(warns[:10]))
    doc['extraction'] = {'method': method, 'confidence': confidence, 'notes': ' '.join(note_parts)}
    REPORT.append(outline(doc))
    return doc


def outline(doc) -> str:
    out = [f'### {doc["versionId"]} {doc["subjectId"]} {doc.get("variant") or ""} [{doc["stage"]}] '
           f'conf={doc["extraction"]["confidence"]} :: {doc["extraction"]["notes"][:300]}']
    for g in doc['generalGoals']:
        out.append(f'  G {g["code"]:8s} {(g.get("title") or g["text"])[:120]}')
    def items(its, d):
        for it in its:
            out.append('  ' * d + f'{it["code"]:18s} {it["label"] or "-":5s} {it["text"][:140]}')
            items(it.get('items', []), d + 1)
    for s in doc['sections']:
        out.append(f'  S {s["code"]} {s.get("grades") or ""} | {(s.get("title") or "")[:100]} | intro={s.get("intro")}')
        items(s['items'], 2)
        if s.get('notes'):
            out.append(f'      NOTES: {s["notes"][:200]!r}')
    if doc.get('requirementsNotes'):
        out.append(f'  RNOTES: {doc["requirementsNotes"][:400]!r}')
    if doc.get('footnotes'):
        out.append(f'  FOOTNOTES: {doc["footnotes"]!r}'[:400])
    return '\n'.join(out)


def area_to_sections(area: dict, prefix_area: bool = True) -> list[dict]:
    """Obszar edukacji wczesnoszkolnej (np. „I. Edukacja polonistyczna.”) → sekcje = jego punkty."""
    secs = []
    for it in area['items']:
        title, intro = it['text'], None
        m = re.match(r'^(.*?)[\s]*((?:Uczeń|uczeń)[^:]{0,40}:)$', title)
        if m and m.group(1):
            title, intro = m.group(1).strip(), m.group(2)
        sec = {'code': it['code'], 'label': it['label'], 'title': title, 'intro': intro,
               'items': it['items']}
        if it.get('kind'):
            sec['kind'] = it['kind']
        if it['label'] is None:
            sec['kind'] = sec.get('kind', 'lista')
        if it.get('notes'):
            sec['notes'] = it['notes']
        secs.append(sec)
    fix_unnumbered(secs)
    return secs


def index_entry(doc_or_meta: dict, file: str | None, inherits: str | None, changed: bool,
                note: str) -> dict:
    d = doc_or_meta
    return {'subjectId': d['subjectId'], 'name': d.get('subjectName') or d.get('name'),
            'stage': d['stage'], 'level': d.get('level'), 'variant': d.get('variant'),
            'grades': d['grades'], 'file': file, 'inheritsFrom': inherits, 'changed': changed,
            'changeNote': note}


def file_name(sid, stage, level, variant, collide: set) -> str:
    parts = [sid]
    if level:
        parts.append(level)
    if variant:
        parts.append(variant.replace('+', 'plus'))
    if stage == 'sp-1-3' and sid in collide:
        parts.append('sp-1-3')
    return '.'.join(parts) + '.json'


STAGE_COLLIDE = {'wychowanie-fizyczne', 'jezyk-obcy-nowozytny', 'etyka',
                 'jezyk-mniejszosci-narodowej-lub-etnicznej', 'jezyk-regionalny-kaszubski'}


# --------------------------------------------------------------------------- #
# pp2024
# --------------------------------------------------------------------------- #

II_2024 = [
    ('JĘZYK POLSKI', 'Język polski', 'jezyk-polski', G48),
    ('JĘZYK OBCY NOWOŻYTNY', 'Język obcy nowożytny', None, None),
    ('JĘZYK ŁACIŃSKI', 'Język łaciński', 'jezyk-lacinski', [7, 8]),
    ('MUZYKA', 'Muzyka', 'muzyka', [4, 5, 6, 7]),
    ('PLASTYKA', 'Plastyka', 'plastyka', [4, 5, 6, 7]),
    ('HISTORIA', 'Historia', 'historia', G48),
    ('WIEDZA O SPOŁECZEŃSTWIE', 'Wiedza o społeczeństwie', 'wiedza-o-spoleczenstwie', [8]),
    ('PRZYRODA', 'Przyroda', 'przyroda', [4]),
    ('GEOGRAFIA', 'Geografia', 'geografia', [5, 6, 7, 8]),
    ('BIOLOGIA', 'Biologia', 'biologia', [5, 6, 7, 8]),
    ('CHEMIA', 'Chemia', 'chemia', [7, 8]),
    ('FIZYKA', 'Fizyka', 'fizyka', [7, 8]),
    ('MATEMATYKA', 'Matematyka', 'matematyka', G48),
    ('INFORMATYKA', 'Informatyka', 'informatyka', G48),
    ('TECHNIKA', 'Technika', 'technika', [4, 5, 6]),
    ('WYCHOWANIE FIZYCZNE', 'Wychowanie fizyczne', 'wychowanie-fizyczne', G48),
    ('EDUKACJA DLA BEZPIECZEŃSTWA', 'Edukacja dla bezpieczeństwa', 'edukacja-dla-bezpieczenstwa', [8]),
    ('WYCHOWANIE DO ŻYCIA W RODZINIE', 'Wychowanie do życia w rodzinie', 'wychowanie-do-zycia-w-rodzinie', G48),
    ('ETYKA', 'Etyka', 'etyka', G48),
    ('JĘZYK MNIEJSZOŚCI NARODOWEJ LUB ETNICZNEJ', 'Język mniejszości narodowej lub etnicznej',
     'jezyk-mniejszosci-narodowej-lub-etnicznej', G48),
    ('JĘZYK REGIONALNY – JĘZYK KASZUBSKI', 'Język regionalny – język kaszubski',
     'jezyk-regionalny-kaszubski', G48),
]

JON_2024 = {
    'II.1': ('jezyk-obcy-nowozytny', 'Język obcy nowożytny (nauczany jako pierwszy)', G48),
    'II.1.DJ': ('jezyk-obcy-nowozytny', 'Język obcy nowożytny (nauczany jako pierwszy, oddziały dwujęzyczne)', [7, 8]),
    'II.2': ('drugi-jezyk-obcy', 'Drugi język obcy nowożytny', [7, 8]),
    'II.2.DJ': ('drugi-jezyk-obcy', 'Drugi język obcy nowożytny (oddziały dwujęzyczne)', [7, 8]),
}

I_AREAS_2024 = {
    1: ('edukacja-polonistyczna', 'Edukacja polonistyczna'),
    2: ('edukacja-matematyczna', 'Edukacja matematyczna'),
    3: ('edukacja-spoleczna', 'Edukacja społeczna'),
    4: ('edukacja-przyrodnicza', 'Edukacja przyrodnicza'),
    5: ('edukacja-plastyczna', 'Edukacja plastyczna'),
    6: ('edukacja-techniczna', 'Edukacja techniczna'),
    7: ('edukacja-informatyczna', 'Edukacja informatyczna'),
    8: ('edukacja-muzyczna', 'Edukacja muzyczna'),
    9: ('wychowanie-fizyczne', 'Wychowanie fizyczne'),
    10: ('jezyk-obcy-nowozytny', 'Edukacja językowa. Język obcy nowożytny'),
    11: ('jezyk-mniejszosci-narodowej-lub-etnicznej', 'Edukacja językowa. Język mniejszości narodowej lub etnicznej'),
    12: ('jezyk-regionalny-kaszubski', 'Edukacja językowa. Język regionalny – język kaszubski'),
    13: ('etyka', 'Etyka'),
}


def split_by_heads(src: Src, heads: list[str], start: int, end: int) -> list[tuple[int, int]]:
    idx = []
    pos = start
    for h in heads:
        i = src.find(r'^' + re.escape(h) + r'$', pos, end)
        idx.append(i)
        pos = i + 1
    idx.append(end)
    return [(idx[k], idx[k + 1]) for k in range(len(heads))]


def descriptions(src: Src, start: int, end: int, names: list[str]) -> dict:
    """Opisy przedmiotów z części ogólnej („II etap edukacyjny: klasy IV–VIII” → „Język polski” …)."""
    res = {}
    pos = start
    found = []
    for n in names:
        i = P.find(src.lines, r'^' + re.escape(n) + r'$', pos, end)
        if i >= 0:
            found.append((n, i))
            pos = i + 1
    for k, (n, i) in enumerate(found):
        j = found[k + 1][1] if k + 1 < len(found) else end
        res[n] = P.text_of_region(src.lines[i + 1:j], src.dehyph)
    return res


def build_i_etap(version: str, src: Src, s: int, e: int, area_map: dict, *, goals_override=None,
                 notes='') -> tuple[dict, dict]:
    """Zwraca (wspólne: cele/warunki, {num_obszaru: dokument})."""
    blk = src.lines[s:e]
    gi = P.must_find(blk, P.RX_GOALS)
    ci = P.must_find(blk, P.RX_CONTENT, gi)
    wi = P.must_find(blk, P.RX_COND, ci)
    gtree = P.build_tree(blk[gi + 1:ci], src.dehyph)
    goals, gnotes = P.goals_from_tree(gtree, src.dehyph)
    ctree = P.build_tree(blk[ci + 1:wi], src.dehyph)
    cond = P.text_of_region(blk[wi + 1:], src.dehyph)
    areas = {}
    for node in ctree.children:
        if node.type not in ('ROMAN', 'ARABIC'):
            continue
        sec = P.section_from(node, '', None, src.dehyph)
        num = node.num
        areas[num] = (node, sec)
    common = {'generalGoals': goals, 'generalGoalsNotes': gnotes, 'conditions': cond}
    docs = {}
    for num, (node, sec) in areas.items():
        if num not in area_map:
            REPORT.append(f'!! {version}: nieznany obszar I etapu nr {num}: {sec["title"]}')
            continue
        sid, name = area_map[num]
        area_lines = node.lines + [ln for c in node.children for ln in collect_lines(c)]
        parsed = {
            'generalGoals': copy.deepcopy(goals), 'generalGoalsNotes': gnotes,
            'sections': area_to_sections(sec), 'requirementsNotes': None,
            'conditions': cond, 'footnotes': footnotes_for(src, area_lines),
            'source': src.source(area_lines),
        }
        parsed['source']['pages'] = P.pages_of(area_lines)
        docs[num] = (sid, name, parsed, sec['title'])
    return common, docs


def collect_lines(node):
    out = list(node.lines)
    for c in node.children:
        out.extend(collect_lines(c))
    return out


def build_pp2024(root: str) -> dict:
    v = 'pp2024'
    src = Src(root, v, 'D20240996.txt', 'sp-dzu-2024-996',
              'Dz.U. 2024 poz. 996 (zał. nr 1 – nowe brzmienie zał. nr 2 do rozp. MEN z 14.02.2017, Dz.U. 2017 poz. 356)',
              dehyph=False)
    z1 = src.find(r'^Załącznik nr 1$')
    z2 = src.find(r'^Załącznik nr 2$', z1 + 1)
    i1 = src.find(r'^I ETAP EDUKACYJNY: KLASY I–III – EDUKACJA WCZESNOSZKOLNA$', z1)
    i2 = src.find(r'^II ETAP EDUKACYJNY: KLASY IV–VIII$', i1)
    gd = src.find(r'^II etap edukacyjny: klasy IV–VIII$', z1)
    desc = descriptions(src, gd + 1, i1, [n for _, n, _, _ in II_2024])
    docs = {}

    # I etap
    common, areas = build_i_etap(v, src, i1, i2, I_AREAS_2024)
    for num, (sid, name, parsed, title) in sorted(areas.items()):
        doc = make_doc(v, 'sp-1-3', sid, name, None, None, G13, parsed,
                       notes='Cele ogólne (cztery obszary rozwoju) i „Warunki i sposób realizacji” są wspólne '
                             'dla całej edukacji wczesnoszkolnej i powtórzone w każdym obszarze. '
                             f'Kody wymagań zachowują numer obszaru z rozporządzenia ({P.int_to_roman(num)}).')
        docs[file_name(sid, 'sp-1-3', None, None, STAGE_COLLIDE)] = doc

    # II etap
    heads = [h for h, _, _, _ in II_2024]
    for (h, name, sid, grades), (a, b) in zip(II_2024, split_by_heads(src, heads, i2, z2)):
        blk = src.lines[a:b]
        if sid is None:   # języki obce – warianty
            vidx = [k for k, ln in enumerate(blk) if not ln.blank and
                    re.match(r'^Podstawa programowa – wariant (II\.\d(\.DJ)?)\.?$', ln.text)]
            wi = P.find(blk, P.RX_COND, vidx[-1])
            cond = P.text_of_region(blk[wi + 1:], src.dehyph)
            for k, vi in enumerate(vidx):
                var = re.match(r'^Podstawa programowa – wariant (II\.\d(\.DJ)?)', blk[vi].text).group(1)
                vend = vidx[k + 1] if k + 1 < len(vidx) else wi
                vsid, vname, vgr = JON_2024[var]
                parsed = parse_block(src, blk[vi:vend])
                parsed['conditions'] = cond
                parsed['subjectIntro'] = P.text_of_region(blk[vi + 1:P.find(blk, P.RX_GOALS, vi)], False)
                doc = make_doc(v, 'sp-4-8', vsid, vname, None, var, vgr, parsed,
                               description=desc.get('Język obcy nowożytny'),
                               notes='„Warunki i sposób realizacji” wspólne dla wszystkich wariantów.')
                docs[file_name(vsid, 'sp-4-8', None, var, STAGE_COLLIDE)] = doc
            continue
        parsed = parse_block(src, blk)
        doc = make_doc(v, 'sp-4-8', sid, name, None, None, grades, parsed, description=desc.get(name))
        docs[file_name(sid, 'sp-4-8', None, None, STAGE_COLLIDE)] = doc
    return docs


# --------------------------------------------------------------------------- #
# pp2025
# --------------------------------------------------------------------------- #

def norm(s: str) -> str:
    return re.sub(r'\s+', ' ', s).strip()


def _squash(s: str):
    """Usuwa białe znaki i łączniki (do porównań odpornych na łamanie wierszy); zwraca też mapę indeksów."""
    out, idx = [], []
    for i, ch in enumerate(s):
        if ch.isspace() or ch in '-‐':
            continue
        out.append(ch)
        idx.append(i)
    return ''.join(out), idx


def fix_hyphen_spaces(s: str) -> str:
    return re.sub(r'(\w) - -(\w)', r'\1-\2', s)


def replace_once(text: str, old: str, new: str, what: str) -> str:
    """Zamiana fragmentu (przepis zmieniający „wyrazy … zastępuje się wyrazami …”)."""
    if not text:
        REPORT.append(f'!! brak tekstu do zamiany ({what})')
        return text
    st, idx = _squash(text)
    so, _ = _squash(old)
    k = st.find(so)
    if k < 0:
        REPORT.append(f'!! nie znaleziono fragmentu do zamiany ({what}): {norm(old)[:120]}')
        return text
    a, b = idx[k], idx[k + len(so) - 1] + 1
    return text[:a] + fix_hyphen_spaces(norm(new)) + text[b:]


def joined(src: Src, a: int, b: int) -> str:
    return P.join_text([ln.text for ln in src.lines[a:b] if not ln.blank], src.dehyph)


def build_pp2025(root: str, d24: dict) -> dict:
    v = 'pp2025'
    s378 = Src(root, v, 'D20250378.txt', 'sp-dzu-2025-378', 'Dz.U. 2025 poz. 378', dehyph=True, tables=True)
    s1052 = Src(root, v, 'D20251052.txt', 'sp-dzu-2025-1052', 'Dz.U. 2025 poz. 1052', dehyph=True, tables=True)
    docs = {}

    # --- edukacja zdrowotna (nowy przedmiot; warunki – tabela powiązań wg 2025/1052)
    a = s378.find(r'^„EDUKACJA ZDROWOTNA$')
    b = s378.find(r'^2\) w załączniku nr 4a', a)
    blk = strip_quotes(s378.lines[a:b])
    parsed = parse_block(s378, blk)
    da = s378.find(r'^„Edukacja zdrowotna$')
    db = s378.find(r'^c\) w części zatytułowanej „II ETAP EDUKACYJNY', da)
    ez_desc = P.text_of_region(strip_quotes(s378.lines[da:db])[1:], True)
    # warunki: część „Powiązanie …” zastąpiona przez 2025/1052
    wa = P.must_find(blk, P.RX_COND)
    pw = P.must_find(blk, r'^Powiązanie podstawy programowej kształcenia ogólnego w zakresie przedmiotu edukacja', wa)
    cond_prose = P.text_of_region(blk[wa + 1:pw], True)
    ra = s1052.find(r'^„Powiązanie podstawy programowej kształcenia ogólnego w zakresie przedmiotu edukacja zdrowotna')
    rb = s1052.find(r'^2\) w załączniku nr 4a', ra)
    rblk = strip_quotes(s1052.lines[ra:rb])
    last_par = P.find(rblk, r'^Ważne jest także kształtowanie kompetencji')
    table = P.layout_block(rblk[:last_par])
    tail = P.text_of_region(rblk[last_par:], True)
    parsed['conditions'] = '\n'.join(x for x in [cond_prose, '[TABELA – układ jak w Dz.U. 2025 poz. 1052]', table, tail] if x)
    parsed['source']['act'] = 'Dz.U. 2025 poz. 378 (część „Warunki i sposób realizacji” – tabela powiązań w brzmieniu Dz.U. 2025 poz. 1052)'
    doc = make_doc(v, 'sp-4-8', 'edukacja-zdrowotna', 'Edukacja zdrowotna', None, None, G48, parsed,
                   description=ez_desc,
                   notes='Tekst z rozp. zmieniającego (składany w DzU): usunięto kolumny „X” tabel '
                         'przyporządkowania wymagań do celów (C1–C5) i umiejętności (U1–U6) – mapowanie nie jest '
                         'odtworzone. Tabela powiązań w warunkach realizacji przepisana w układzie kolumnowym.')
    docs['edukacja-zdrowotna.json'] = doc

    # --- wychowanie fizyczne II etap (2025/1052 – nowe brzmienie całej części)
    a = s1052.find(r'^„WYCHOWANIE FIZYCZNE$')
    b = s1052.find(r'^– w części zatytułowanej „EDUKACJA ZDROWOTNA” w części zatytułowanej „Warunki', a)
    blk = strip_quotes(s1052.lines[a:b])
    parsed = parse_block(s1052, blk)
    da = s1052.find(r'^„Wychowanie fizyczne$')
    db = s1052.find(r'^b\) w części zatytułowanej „I ETAP EDUKACYJNY', da)
    wf_desc = P.text_of_region(strip_quotes(s1052.lines[da:db])[1:], True)
    doc = make_doc(v, 'sp-4-8', 'wychowanie-fizyczne', 'Wychowanie fizyczne', None, None, G48, parsed,
                   description=wf_desc,
                   notes='Nowe brzmienie z rozp. Dz.U. 2025 poz. 1052 (składane w DzU, dzielenie wyrazów usunięte). '
                         'Usunięto kolumny „X” tabel przyporządkowania wymagań do celów/umiejętności.')
    docs['wychowanie-fizyczne.json'] = doc

    # --- I etap: cele (obszar fizyczny), IX. Wychowanie fizyczne, warunki – wg 2025/1052
    ga = s1052.find(r'^„I\. W zakresie fizycznego obszaru rozwoju uczeń osiąga:$')
    gb = s1052.find(r'^– w części zatytułowanej „Treści nauczania', ga)
    gtree = P.build_tree(strip_quotes(s1052.lines[ga:gb]), True)
    new_goal_i = P.goals_from_tree(gtree, True)[0][0]
    xa = s1052.find(r'^„IX\. Wychowanie fizyczne\.$')
    xb = s1052.find(r'^– w części zatytułowanej „Warunki i sposób realizacji” wyrazy', xa)
    xlines = strip_quotes(s1052.lines[xa:xb])
    xtree = P.build_tree(xlines, True)
    xsec = P.section_from(xtree.children[0], '', None, True)
    cb = s1052.find(r'^c\) w części zatytułowanej „II ETAP EDUKACYJNY: KLASY IV–VIII”', xb)
    ctext = joined(s1052, xb, cb)
    m = re.search(r'wyrazy „(.*?)” zastępuje się wyrazami „(.*?)”', ctext)
    old_c, new_c = m.group(1), m.group(2)
    old_g = 'Cele te uczeń osiąga w procesie wychowania i kształcenia przez rozwój prostych czynności praktycznych i intelektualnych w czynności bardziej złożone.'
    new_g = 'Cele te uczeń osiąga w procesie wychowania i kształcenia przez rozwój prostych czynności praktycznych, intelektualnych oraz ruchowych w czynności bardziej złożone.'
    for fname, d in d24.items():
        if d['stage'] != 'sp-1-3':
            continue
        nd = copy.deepcopy(d)
        nd['versionId'] = v
        nd['generalGoals'] = [new_goal_i if g['code'] == 'I' else g for g in nd['generalGoals']]
        if nd.get('generalGoalsNotes'):
            nd['generalGoalsNotes'] = replace_once(nd['generalGoalsNotes'], old_g, new_g, 'I etap – cele')
        nd['conditions'] = replace_once(nd['conditions'], old_c, new_c, 'I etap – warunki')
        nd['source'] = dict(nd['source'])
        nd['source']['act'] += '; zmiany: Dz.U. 2025 poz. 1052 (cele – obszar fizyczny, warunki realizacji' + \
            (', IX. Wychowanie fizyczne' if d['subjectId'] == 'wychowanie-fizyczne' else '') + ')'
        if d['subjectId'] == 'wychowanie-fizyczne':
            nd['sections'] = area_to_sections(xsec)
            nd['source']['sourceId'] = 'sp-dzu-2025-1052'
            nd['source']['textPath'] = s1052.rel
            nd['source']['pages'] = P.pages_of(xlines)
            nd.pop('footnotes', None)
        nd['extraction'] = dict(nd['extraction'])
        nd['extraction']['notes'] = ('Tekst ujednolicony odtworzony przez parser: pp2024 + zmiany z Dz.U. 2025 poz. 1052 '
                                     '(nowe brzmienie celu I, zdanie wprowadzające cele, zdanie w warunkach realizacji'
                                     + (', całe wymagania IX. Wychowanie fizyczne' if d['subjectId'] == 'wychowanie-fizyczne' else '')
                                     + '). ' + nd['extraction']['notes'])
        REPORT.append(outline(nd))
        docs[fname] = nd

    # --- technika: poprawka w warunkach realizacji (2025/378)
    t = copy.deepcopy(d24['technika.json'])
    t['versionId'] = v
    t['conditions'] = replace_once(
        t['conditions'],
        'Cele zawarte w podstawie programowej w zakresie przedmiotu informatyka można osiągnąć przede wszystkim przez działania praktyczne.',
        'Cele zawarte w podstawie programowej w zakresie przedmiotu technika można osiągnąć przede wszystkim przez działania praktyczne.',
        'technika – warunki')
    t['source'] = dict(t['source'])
    t['source']['act'] += '; zmiana: Dz.U. 2025 poz. 378 (§ 1 pkt 1 lit. c – warunki realizacji)'
    t['extraction'] = dict(t['extraction'])
    t['extraction']['notes'] = 'Tekst pp2024 z poprawką redakcyjną w „Warunkach i sposobie realizacji” (Dz.U. 2025 poz. 378). ' + t['extraction']['notes']
    docs['technika.json'] = t
    return docs


# --------------------------------------------------------------------------- #
# pp2026
# --------------------------------------------------------------------------- #

II_2026 = [
    ('JĘZYK POLSKI', 'Język polski', 'jezyk-polski', G48),
    ('JĘZYK OBCY NOWOŻYTNY', 'Język obcy nowożytny', None, None),
    ('JĘZYK ŁACIŃSKI', 'Język łaciński', 'jezyk-lacinski', [7, 8]),
    ('MUZYKA', 'Muzyka', 'muzyka', [4, 5, 6, 7]),
    ('PLASTYKA', 'Plastyka', 'plastyka', [4, 5, 6, 7]),
    ('HISTORIA', 'Historia', 'historia', G48),
    ('EDUKACJA OBYWATELSKA', 'Edukacja obywatelska', 'edukacja-obywatelska', [6, 7]),
    ('PRZYRODA', 'Przyroda', 'przyroda', [4, 5, 6]),
    ('GEOGRAFIA', 'Geografia', 'geografia', [7, 8]),
    ('BIOLOGIA', 'Biologia', 'biologia', [7, 8]),
    ('CHEMIA', 'Chemia', 'chemia', [7, 8]),
    ('FIZYKA', 'Fizyka', 'fizyka', [7, 8]),
    ('MATEMATYKA', 'Matematyka', 'matematyka', G48),
    ('INFORMATYKA', 'Informatyka', 'informatyka', G48),
    ('ZAJĘCIA PRAKTYCZNO-TECHNICZNE', 'Zajęcia praktyczno-techniczne', 'zajecia-praktyczno-techniczne', [4, 5, 6]),
    ('WYCHOWANIE FIZYCZNE', 'Wychowanie fizyczne', 'wychowanie-fizyczne', G48),
    ('EDUKACJA DLA BEZPIECZEŃSTWA', 'Edukacja dla bezpieczeństwa', 'SKIP', [8]),   # uchylone przez 2026/958
    ('EDUKACJA ZDROWOTNA', 'Edukacja zdrowotna', 'SKIP', G48),                     # zastąpione przez 2026/958
    ('ETYKA', 'Etyka', 'etyka', G48),
    ('JĘZYK MNIEJSZOŚCI NARODOWEJ LUB ETNICZNEJ', 'Język mniejszości narodowej lub etnicznej',
     'jezyk-mniejszosci-narodowej-lub-etnicznej', G48),
    ('JĘZYK REGIONALNY – JĘZYK KASZUBSKI', 'Język regionalny – język kaszubski',
     'jezyk-regionalny-kaszubski', G48),
]

I_AREAS_2026 = {
    1: ('edukacja-polonistyczna', 'Edukacja językowa – polonistyczna'),
    2: ('jezyk-obcy-nowozytny', 'Edukacja językowa – język obcy nowożytny'),
    3: ('jezyk-mniejszosci-narodowej-lub-etnicznej', 'Edukacja językowa – język mniejszości narodowej lub etnicznej'),
    4: ('jezyk-regionalny-kaszubski', 'Edukacja językowa – język regionalny – język kaszubski'),
    5: ('edukacja-matematyczna', 'Edukacja matematyczna'),
    6: ('edukacja-przyrodnicza', 'Edukacja przyrodnicza'),
    7: ('edukacja-spoleczna', 'Edukacja społeczna'),
    8: ('edukacja-artystyczna', 'Edukacja artystyczna – plastyka i muzyka'),
    9: ('edukacja-techniczna-i-informatyczna', 'Edukacja techniczna i informatyczna'),
    10: ('wychowanie-fizyczne', 'Wychowanie fizyczne'),
    11: ('etyka', 'Etyka'),
}

JON_LEVELS_2026 = {
    'A1': ('drugi-jezyk-obcy', 'Drugi język obcy nowożytny – poziom A1 (oczekiwany)', [7, 8]),
    'A1+': ('drugi-jezyk-obcy', 'Drugi język obcy nowożytny – poziom A1+ (wyższy)', [7, 8]),
    'A2': ('jezyk-obcy-nowozytny', 'Język obcy nowożytny – poziom A2 (oczekiwany)', G48),
    'B1': ('jezyk-obcy-nowozytny', 'Język obcy nowożytny – poziom B1 (wyższy)', G48),
}


def build_pp2026(root: str) -> dict:
    v = 'pp2026'
    src = Src(root, v, 'D20260378.txt', 'sp-dzu-2026-378',
              'Dz.U. 2026 poz. 378 (zał. nr 2), w brzmieniu Dz.U. 2026 poz. 958', dehyph=False)
    s958 = Src(root, v, 'D20260958.txt', 'sp-dzu-2026-958', 'Dz.U. 2026 poz. 958', dehyph=True, tables=True)
    z2 = src.find(r'^Załącznik nr 2$')
    z3 = src.find(r'^PODSTAWA PROGRAMOWA KSZTAŁCENIA OGÓLNEGO DLA UCZNIÓW$', z2)
    i1 = src.find(r'^I ETAP EDUKACYJNY \(KLASY I–III\) – EDUKACJA WCZESNOSZKOLNA$', z2, nth=1)
    # pierwszy nagłówek I etapu w spisie (tabela modułów) i właściwy – bierzemy ostatni przed II etapem
    i2 = src.find(r'^II ETAP EDUKACYJNY \(KLASY IV–VIII\)$', i1)
    while True:
        nxt = P.find(src.lines, r'^I ETAP EDUKACYJNY \(KLASY I–III\) – EDUKACJA WCZESNOSZKOLNA$', i1 + 1, i2)
        if nxt < 0:
            break
        i1 = nxt
    docs = {}

    # I etap
    blk = src.lines[i1:i2]
    gi = P.must_find(blk, P.RX_GOALS)
    ci = P.must_find(blk, P.RX_CONTENT, gi)
    wi = P.must_find(blk, P.RX_COND, ci)
    gtree = P.build_tree(blk[gi + 1:ci], False)
    goals, gnotes = P.goals_from_tree(gtree, False)
    ctree = P.build_tree(blk[ci + 1:wi], False)
    cond = P.text_of_region(blk[wi + 1:], False)
    content_notes = []
    exp_sections = []
    for node in ctree.children:
        if node.type == 'ARABIC' and node.num in I_AREAS_2026 and not exp_sections:
            sid, name = I_AREAS_2026[node.num]
            sec = P.section_from(node, '', None, False)
            area_lines = collect_lines(node)
            secs = area_to_sections(sec)
            if not secs:
                # obszar bez podziału na działy (np. „11. Etyka:” z listą 1)…)
                secs = [{'code': sec['code'], 'label': sec['label'], 'title': sec['title'],
                         'intro': sec['intro'], 'items': sec['items']}]
            # obszar: jeśli wszystkie elementy to „1) … – uczeń:” z podpunktami → sekcje; inaczej jedna sekcja
            if any(not s_['items'] for s_ in secs):
                secs = [{'code': sec['code'], 'label': sec['label'], 'title': sec['title'],
                         'intro': sec['intro'], 'items': sec['items']}]
            parsed = {'generalGoals': copy.deepcopy(goals), 'generalGoalsNotes': gnotes,
                      'sections': secs, 'requirementsNotes': None, 'conditions': cond,
                      'footnotes': footnotes_for(src, area_lines), 'source': src.source(area_lines)}
            fname = file_name(sid, 'sp-1-3', None, None, STAGE_COLLIDE)
            docs[fname] = (sid, name, parsed, node.num)
        else:
            content_notes.append(node)
    # „doświadczenia edukacyjne” (lista po obszarach) – wspólne dla I etapu → sekcja „DE”
    exp_secs, exp_notes = [], []
    for n in content_notes:
        if n.type == 'PARA' and n.children:
            sec = P.list_block_section(n, None, None, False)
            exp_secs.append(recode(sec, 'DE' if not exp_secs else f'DE{len(exp_secs) + 1}'))
        else:
            exp_notes.append(P.node_to_text(n, False))
    exp_text = '\n'.join(exp_notes).strip() or None
    out = {}
    for fname, (sid, name, parsed, num) in docs.items():
        parsed['sections'] = parsed['sections'] + copy.deepcopy(exp_secs)
        if exp_text:
            parsed['requirementsNotes'] = exp_text
        doc = make_doc(v, 'sp-1-3', sid, name, None, None, G13, parsed,
                       notes='Cele ogólne (1–8) i „Warunki i sposób realizacji” są wspólne dla edukacji '
                             'wczesnoszkolnej i powtórzone w każdym obszarze; wspólna część o doświadczeniach '
                             'edukacyjnych dołączona jako sekcja „DE”. Kody zachowują numer obszaru '
                             f'z rozporządzenia ({num}).')
        out[fname] = doc

    # II etap
    heads = [h for h, _, _, _ in II_2026]
    for (h, name, sid, grades), (a, b) in zip(II_2026, split_by_heads(src, heads, i2, z3)):
        if sid == 'SKIP':
            continue
        blk = src.lines[a:b]
        if sid is None:
            out.update(build_jon_2026(v, src, blk))
            continue
        parsed = parse_block(src, blk)
        if sid == 'edukacja-obywatelska' and parsed.get('conditions'):
            parsed['conditions'] = replace_once(
                parsed['conditions'],
                'Jednocześnie edukacja obywatelska buduje także fundament dla edukacji dla bezpieczeństwa.',
                'Jednocześnie edukacja obywatelska buduje także fundament dla kształcenia obronnego.',
                'edukacja obywatelska – warunki (2026/958)')
            parsed['source']['act'] += ' (zdanie w warunkach realizacji zmienione przez Dz.U. 2026 poz. 958)'
        doc = make_doc(v, 'sp-4-8', sid, name, None, None, grades, parsed)
        out[file_name(sid, 'sp-4-8', None, None, STAGE_COLLIDE)] = doc

    # 2026/958: kształcenie obronne, edukacja zdrowotna, edukacja zdrowotna – zdrowie seksualne
    for start_rx, end_rx, sid, name, grades, extra in [
        (r'^„KSZTAŁCENIE OBRONNE$', r'^– część zatytułowana „EDUKACJA ZDROWOTNA” otrzymuje brzmienie:$',
         'ksztalcenie-obronne', 'Kształcenie obronne', [8],
         'Nowy przedmiot zastępujący edukację dla bezpieczeństwa (Dz.U. 2026 poz. 958).'),
        (r'^„EDUKACJA ZDROWOTNA$', r'^– po części zatytułowanej „EDUKACJA ZDROWOTNA” dodaje się część',
         'edukacja-zdrowotna', 'Edukacja zdrowotna', G48,
         'Pełne nowe brzmienie z Dz.U. 2026 poz. 958 (zastępuje tekst z Dz.U. 2026 poz. 378 przed wejściem w życie).'),
        (r'^„EDUKACJA ZDROWOTNA – ZDROWIE SEKSUALNE$', r'^§ 2\. Rozporządzenie wchodzi w życie',
         'edukacja-zdrowotna-zdrowie-seksualne', 'Edukacja zdrowotna – zdrowie seksualne', G48,
         'Nowe zajęcia (Dz.U. 2026 poz. 958); udział nieobowiązkowy (rezygnacja rodziców), '
         'wymiar wg Dz.U. 2026 poz. 966.'),
    ]:
        a = s958.find(start_rx)
        b = s958.find(end_rx, a)
        blk = strip_quotes(s958.lines[a:b])
        parsed = parse_block(s958, blk)
        doc = make_doc(v, 'sp-4-8', sid, name, None, None, grades, parsed,
                       notes=extra + ' Tekst składany w DzU (dzielenie wyrazów usunięte; kolumny „X” tabel usunięte, jeśli były).')
        out[file_name(sid, 'sp-4-8', None, None, STAGE_COLLIDE)] = doc
    return out


def build_jon_2026(v, src, blk) -> dict:
    """Język obcy nowożytny 2026: wspólne cele, wymagania w 4 poziomach (A1, A1+, A2, B1)."""
    out = {}
    parsed = parse_block(src, blk)
    by_level: dict[str, list] = {}
    for s in parsed['sections']:
        lvl = s.get('level')
        by_level.setdefault(lvl, []).append(s)
    shared = [recode(s, 'DE') for s in by_level.get(None, [])]
    for lvl, (sid, name, grades) in JON_LEVELS_2026.items():
        secs = by_level.get(lvl, []) + copy.deepcopy(shared)
        if not secs:
            REPORT.append(f'!! {v}: brak poziomu {lvl} w języku obcym')
            continue
        p2 = dict(parsed)
        p2['sections'] = copy.deepcopy(secs)
        doc = make_doc(v, 'sp-4-8', sid, name, None, lvl, grades, p2,
                       notes='Podstawa wspólna dla języka nauczanego jako pierwszy i drugi; wymagania '
                             f'szczegółowe poziomu {lvl}. Poziom oczekiwany na koniec kl. VIII: A2 (pierwszy język), '
                             'A1 (drugi język); poziomy wyższe – B1 / A1+ (decyzja nauczyciela). '
                             'Kody z prefiksem poziomu (np. A2.1.3).')
        out[file_name(sid, 'sp-4-8', None, lvl, STAGE_COLLIDE)] = doc
    other = [k for k in by_level if k not in JON_LEVELS_2026 and k is not None]
    if other:
        REPORT.append(f'!! {v}: sekcje JON poza poziomami: {other}')
    return out


def recode(sec: dict, new: str) -> dict:
    """Zmienia prefiks kodów sekcji (np. „B1.p1” → „DE”)."""
    sec = copy.deepcopy(sec)
    old = sec['code']

    def fix(items):
        for it in items:
            if it['code'].startswith(old):
                it['code'] = new + it['code'][len(old):]
            fix(it.get('items', []))
    sec['code'] = new
    fix(sec['items'])
    sec.pop('level', None)
    return sec


# --------------------------------------------------------------------------- #
# Indeksy
# --------------------------------------------------------------------------- #

LEGAL = {
    'dzu-2017-356': {'title': 'Rozporządzenie Ministra Edukacji Narodowej z dnia 14 lutego 2017 r. w sprawie podstawy programowej wychowania przedszkolnego oraz podstawy programowej kształcenia ogólnego dla szkoły podstawowej, w tym dla uczniów z niepełnosprawnością intelektualną w stopniu umiarkowanym lub znacznym, kształcenia ogólnego dla branżowej szkoły I stopnia, kształcenia ogólnego dla szkoły specjalnej przysposabiającej do pracy oraz kształcenia ogólnego dla szkoły policealnej',
                     'dzU': 'Dz.U. 2017 poz. 356', 'date': '2017-02-14',
                     'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20170000356', 'sourceId': 'sp-dzu-2017-356'},
    'dzu-2024-996': {'title': 'Rozporządzenie Ministra Edukacji z dnia 28 czerwca 2024 r. zmieniające rozporządzenie w sprawie podstawy programowej wychowania przedszkolnego oraz podstawy programowej kształcenia ogólnego dla szkoły podstawowej (…)',
                     'dzU': 'Dz.U. 2024 poz. 996', 'date': '2024-06-28',
                     'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20240000996', 'sourceId': 'sp-dzu-2024-996'},
    'dzu-2025-378': {'title': 'Rozporządzenie Ministra Edukacji z dnia 6 marca 2025 r. zmieniające rozporządzenie w sprawie podstawy programowej wychowania przedszkolnego oraz podstawy programowej kształcenia ogólnego dla szkoły podstawowej (…)',
                     'dzU': 'Dz.U. 2025 poz. 378', 'date': '2025-03-06',
                     'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000378', 'sourceId': 'sp-dzu-2025-378'},
    'dzu-2025-1052': {'title': 'Rozporządzenie Ministra Edukacji z dnia 21 lipca 2025 r. zmieniające rozporządzenie w sprawie podstawy programowej wychowania przedszkolnego oraz podstawy programowej kształcenia ogólnego dla szkoły podstawowej (…)',
                      'dzU': 'Dz.U. 2025 poz. 1052', 'date': '2025-07-21',
                      'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250001052', 'sourceId': 'sp-dzu-2025-1052'},
    'dzu-2026-378': {'title': 'Rozporządzenie Ministra Edukacji z dnia 11 marca 2026 r. w sprawie podstawy programowej wychowania przedszkolnego oraz podstawy programowej kształcenia ogólnego dla szkoły podstawowej, w tym dla uczniów z niepełnosprawnością intelektualną w stopniu umiarkowanym lub znacznym',
                     'dzU': 'Dz.U. 2026 poz. 378', 'date': '2026-03-11',
                     'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000378', 'sourceId': 'sp-dzu-2026-378'},
    'dzu-2026-958': {'title': 'Rozporządzenie Ministra Edukacji z dnia 8 lipca 2026 r. zmieniające rozporządzenie w sprawie podstawy programowej wychowania przedszkolnego oraz podstawy programowej kształcenia ogólnego dla szkoły podstawowej, w tym dla uczniów z niepełnosprawnością intelektualną w stopniu umiarkowanym lub znacznym',
                     'dzU': 'Dz.U. 2026 poz. 958', 'date': '2026-07-08',
                     'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000958', 'sourceId': 'sp-dzu-2026-958'},
    'dzu-2026-966': {'title': 'Rozporządzenie Ministra Edukacji z dnia 17 lipca 2026 r. w sprawie sposobu nauczania szkolnego oraz zakresu treści dotyczących wiedzy o życiu seksualnym człowieka (…) zawartych w podstawie programowej kształcenia ogólnego',
                     'dzU': 'Dz.U. 2026 poz. 966', 'date': '2026-07-17',
                     'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000966', 'sourceId': 'sp-dzu-2026-966'},
    'dzu-2025-467': {'title': 'Rozporządzenie Ministra Edukacji z dnia 7 kwietnia 2025 r. w sprawie sposobu nauczania szkolnego oraz zakresu treści dotyczących wiedzy o życiu seksualnym człowieka (…) zawartych w podstawie programowej kształcenia ogólnego',
                     'dzU': 'Dz.U. 2025 poz. 467', 'date': '2025-04-07',
                     'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000467', 'sourceId': 'sp-dzu-2025-467'},
    'dzu-2024-781': {'title': 'Rozporządzenie Ministra Edukacji z dnia 20 maja 2024 r. w sprawie ramowych planów nauczania dla publicznych szkół',
                     'dzU': 'Dz.U. 2024 poz. 781', 'date': '2024-05-20',
                     'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20240000781', 'sourceId': 'sp-dzu-2024-781'},
    'dzu-2025-363': {'title': 'Rozporządzenie Ministra Edukacji z dnia 12 marca 2025 r. zmieniające rozporządzenie w sprawie ramowych planów nauczania dla publicznych szkół',
                     'dzU': 'Dz.U. 2025 poz. 363', 'date': '2025-03-12',
                     'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000363', 'sourceId': 'sp-dzu-2025-363'},
    'dzu-2026-1028': {'title': 'Rozporządzenie Ministra Edukacji z dnia 22 lipca 2026 r. w sprawie ramowych planów nauczania dla publicznych szkół',
                      'dzU': 'Dz.U. 2026 poz. 1028', 'date': '2026-07-22',
                      'url': 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001028', 'sourceId': 'sp-dzu-2026-1028'},
}

ROLLOUT_2026 = {
    '2026/2027': {'nowa (pp2026)': [1, 4], 'dotychczasowa (pp2025)': [2, 3, 5, 6, 7, 8],
                  'uwagi': 'edukacja zdrowotna oraz edukacja zdrowotna – zdrowie seksualne wg nowej podstawy także w kl. V–VIII'},
    '2027/2028': {'nowa (pp2026)': [1, 2, 4, 5], 'dotychczasowa (pp2025)': [3, 6, 7, 8],
                  'uwagi': 'kl. VI–VIII: edukacja zdrowotna (+ zdrowie seksualne) wg nowej podstawy; kl. VIII: kształcenie obronne wg nowej podstawy (zamiast edukacji dla bezpieczeństwa)'},
    '2028/2029': {'nowa (pp2026)': [1, 2, 3, 4, 5, 6], 'dotychczasowa (pp2025)': [7, 8],
                  'uwagi': 'kl. VII–VIII: edukacja zdrowotna (+ zdrowie seksualne) wg nowej; kl. VIII: kształcenie obronne wg nowej'},
    '2029/2030': {'nowa (pp2026)': [1, 2, 3, 4, 5, 6, 7], 'dotychczasowa (pp2025)': [8],
                  'uwagi': 'kl. VIII: edukacja zdrowotna (+ zdrowie seksualne) i kształcenie obronne wg nowej'},
    '2030/2031': {'nowa (pp2026)': [1, 2, 3, 4, 5, 6, 7, 8], 'dotychczasowa (pp2025)': []},
}


def same_content(a: dict, b: dict) -> bool:
    keys = ('generalGoals', 'sections', 'conditions', 'description', 'generalGoalsNotes', 'requirementsNotes')
    return all(a.get(k) == b.get(k) for k in keys)


EXTRA_NOTES = {
    ('pp2024', 'biologia.json'): ('high', 'W dziale III.9 (Narządy zmysłów) rozporządzenie przechodzi z pkt 4) do 6) – '
                                 'pkt 5) usunięty przy „uszczupleniu” 2024 bez przenumerowania (luka zachowana).'),
    ('pp2024', 'jezyk-lacinski.json'): ('medium', 'Błędy numeracji w samym akcie (Dz.U. 2024 poz. 996, s. 91): po „h)” '
                                        'następują ponownie „g)” i „h)”, a „2)” występuje dwukrotnie; zachowano kolejność '
                                        'z aktu, powtórzone numery mają kody z sufiksem „_2”. Część „Warunki realizacji” '
                                        '(bez „i sposób”) rozpoznana jako warunki.'),
    ('pp2024', 'historia.json'): ('high', 'W akcie numer działu „XVIIII.” (literówka) – zakodowano jako XVIII.'),
    ('pp2024', 'matematyka.json'): ('high', 'Przykładowe zadania z rysunkami: zdanie „Oblicz objętość ostrosłupa.” '
                                    '(po rysunku) trafiło do notes sekcji kl7-8.XI; rysunki i indeksy górne/dolne '
                                    '(np. cm2 zamiast cm²) nie są odtwarzane.'),
    ('pp2026', 'matematyka.json'): ('high', 'Indeksy górne/dolne i wzory zapisane liniowo (np. m2 zamiast m²).'),
    ('pp2024', 'przyroda.json'): ('high', 'Wymagania VI.3 i VII.3 bez końcowej interpunkcji – zgodnie z tekstem aktu.'),
    ('pp2024', 'jezyk-regionalny-kaszubski.json'): ('high', 'Wymaganie VIII.5 bez końcowej interpunkcji – zgodnie z tekstem aktu.'),
}


def write_version(root, v, docs: dict, index: dict):
    for fname, doc in docs.items():
        extra = EXTRA_NOTES.get((v, fname))
        if extra:
            doc['extraction'] = dict(doc['extraction'])
            doc['extraction']['confidence'] = extra[0]
            doc['extraction']['notes'] += ' ' + extra[1]
    out_dir = os.path.join(root, 'knowledge', 'structured', v, 'sp')
    os.makedirs(out_dir, exist_ok=True)
    # usuń stare pliki wygenerowane przez ten skrypt
    for f in os.listdir(out_dir):
        if f.endswith('.json'):
            os.remove(os.path.join(out_dir, f))
    for fname, doc in docs.items():
        P.write_json(os.path.join(out_dir, fname), doc)
    P.write_json(os.path.join(out_dir, '_index.json'), index)


def main():
    root = sys.argv[1]
    report_path = None
    if '--report' in sys.argv:
        report_path = sys.argv[sys.argv.index('--report') + 1]

    d24 = build_pp2024(root)
    d25_changed = build_pp2025(root, d24)
    d26 = build_pp2026(root)

    # ---------------- pp2024 index
    ent24 = []
    for fname, d in sorted(d24.items(), key=lambda kv: (kv[1]['stage'], kv[0])):
        note = 'Pełny tekst zał. nr 2 w brzmieniu nadanym rozp. Dz.U. 2024 poz. 996 („uszczuplona” podstawa).'
        if d['subjectId'] == 'technika':
            note += ' W roku szk. 2024/2025 w kl. VI stosowano jeszcze technikę w brzmieniu sprzed 1.09.2023 (§ 2 rozp. 2024/996) – tego tekstu nie strukturyzujemy.'
        if d['subjectId'] == 'wychowanie-do-zycia-w-rodzinie':
            note += ' Zajęcia realizowane na podstawie odrębnych przepisów (art. 4 ust. 3 ustawy o planowaniu rodziny); udział za zgodą rodziców.'
        if d['subjectId'] in ('etyka', 'jezyk-mniejszosci-narodowej-lub-etnicznej', 'jezyk-regionalny-kaszubski', 'jezyk-lacinski'):
            note += ' Zajęcia dodatkowe/fakultatywne lub alternatywne (wg ramowego planu i odrębnych przepisów) – klasy orientacyjnie.'
        ent24.append(index_entry(d, fname, None, True, note))
    idx24 = {
        'versionId': 'pp2024', 'school': 'sp', 'effectiveFrom': '2024-09-01',
        'legalBasis': [LEGAL['dzu-2017-356'], LEGAL['dzu-2024-996'], LEGAL['dzu-2024-781']],
        'summary': ('Podstawa programowa SP z rozp. MEN z 14.02.2017 (Dz.U. 2017 poz. 356) w brzmieniu nadanym '
                    'rozp. ME z 28.06.2024 (Dz.U. 2024 poz. 996), które zastąpiło w całości załącznik nr 2 '
                    '(„uszczuplenie” treści – usunięto część wymagań szczegółowych, zmieniono m.in. wykazy lektur; '
                    'w historii kl. IV wyodrębniono treści dodatkowe, nieobowiązkowe). Obowiązuje od 1.09.2024 we wszystkich klasach I–VIII '
                    '(wyjątek: technika w kl. VI w 2024/25 wg brzmienia sprzed 1.09.2023). Wcześniejsze zmiany '
                    '(2018/1679, 2021/1533, 2022/609, 2022/1717, 2023/312, 2023/1759) są w tym tekście już '
                    'uwzględnione. Wychowanie do życia w rodzinie jest jeszcze częścią podstawy.'),
        'subjects': ent24,
    }

    # ---------------- pp2025 index (+ dokumenty zmienione)
    d25 = {}
    ent25 = []
    for fname, d in sorted(d24.items(), key=lambda kv: (kv[1]['stage'], kv[0])):
        if d['subjectId'] == 'wychowanie-do-zycia-w-rodzinie':
            continue   # uchylone przez 2025/378
        if fname in d25_changed:
            nd = d25_changed[fname]
            d25[fname] = nd
            if d['subjectId'] == 'wychowanie-fizyczne' and d['stage'] == 'sp-4-8':
                note = 'Nowe brzmienie całej części (Dz.U. 2025 poz. 1052): działy z pytaniami wiodącymi, wymagania per klasa (IV, V, VI, VII, VIII), cele C1–C7 i umiejętności U1–U8.'
            elif d['subjectId'] == 'wychowanie-fizyczne':
                note = 'Nowe brzmienie „IX. Wychowanie fizyczne” oraz celu I (obszar fizyczny) i zdania w warunkach realizacji (Dz.U. 2025 poz. 1052).'
            elif d['subjectId'] == 'technika':
                note = 'Tylko poprawka redakcyjna w „Warunkach i sposobie realizacji” (Dz.U. 2025 poz. 378: „informatyka” → „technika”).'
            else:
                note = 'Zmienione wspólne cele edukacji wczesnoszkolnej (obszar fizyczny) i zdanie w warunkach realizacji (Dz.U. 2025 poz. 1052); wymagania szczegółowe bez zmian.'
            ent25.append(index_entry(nd, fname, None, True, note))
        else:
            ent25.append(index_entry(d, None, 'pp2024', False, 'Bez zmian względem pp2024.'))
    ez = d25_changed['edukacja-zdrowotna.json']
    d25['edukacja-zdrowotna.json'] = ez
    ent25.append(index_entry(ez, 'edukacja-zdrowotna.json', None, True,
                             'Nowy przedmiot (Dz.U. 2025 poz. 378) w kl. IV–VIII, zastąpił w podstawie „Wychowanie do życia w rodzinie”. '
                             'W r. szk. 2025/2026 udział nieobowiązkowy – rezygnacja na wniosek rodziców (Dz.U. 2025 poz. 467, § 6).'))
    idx25 = {
        'versionId': 'pp2025', 'school': 'sp', 'effectiveFrom': '2025-09-01',
        'legalBasis': [LEGAL['dzu-2017-356'], LEGAL['dzu-2024-996'], LEGAL['dzu-2025-378'],
                       LEGAL['dzu-2025-1052'], LEGAL['dzu-2025-467'], LEGAL['dzu-2025-363']],
        'summary': ('Stan od 1.09.2025: pp2024 zmieniona rozp. ME z 6.03.2025 (Dz.U. 2025 poz. 378) i z 21.07.2025 '
                    '(Dz.U. 2025 poz. 1052). Dodano nowy przedmiot edukacja zdrowotna (kl. IV–VIII), uchylono '
                    'w podstawie „Wychowanie do życia w rodzinie”; edukacja zdrowotna w 2025/26 była zajęciami, '
                    'z których rodzice mogli wypisać dziecko (Dz.U. 2025 poz. 467). Nowe brzmienie wychowania '
                    'fizycznego w kl. IV–VIII (działy, wymagania per klasa) oraz wychowania fizycznego i celów '
                    '(obszar fizyczny) w edukacji wczesnoszkolnej. Poprawka redakcyjna w warunkach realizacji '
                    'techniki. Pozostałe przedmioty bez zmian (dziedziczone z pp2024). Od 1.09.2026 ta wersja '
                    'obowiązuje już tylko w klasach wygaszanych (zob. pp2026.rollout).'),
        'subjects': ent25,
    }

    # ---------------- pp2026 index
    ent26 = []
    NEW_IDS = {'edukacja-obywatelska', 'zajecia-praktyczno-techniczne', 'ksztalcenie-obronne',
               'edukacja-zdrowotna-zdrowie-seksualne', 'edukacja-artystyczna',
               'edukacja-techniczna-i-informatyczna'}
    for fname, d in sorted(d26.items(), key=lambda kv: (kv[1]['stage'], kv[0])):
        note = 'Nowa podstawa programowa (Reforma26 „Kompas Jutra”), Dz.U. 2026 poz. 378.'
        if d['subjectId'] in NEW_IDS:
            note = {
                'edukacja-obywatelska': 'Nowy przedmiot (kl. VI–VII wg ramowego planu 2026/1028) zastępujący wiedzę o społeczeństwie.',
                'zajecia-praktyczno-techniczne': 'Nowy przedmiot (kl. IV–VI) zastępujący technikę.',
                'ksztalcenie-obronne': 'Nowy przedmiot (kl. VIII) zastępujący edukację dla bezpieczeństwa – wprowadzony rozp. Dz.U. 2026 poz. 958; stosowany w kl. VIII od r. szk. 2027/2028.',
                'edukacja-zdrowotna-zdrowie-seksualne': 'Nowe zajęcia wydzielone z edukacji zdrowotnej (Dz.U. 2026 poz. 958); nieobowiązkowe (rezygnacja rodziców), poza obowiązkowym wymiarem; godziny: kl. IV–VI 1 h/rok, kl. VII–VIII 2 h/rok (Dz.U. 2026 poz. 966); od 2026/27 we wszystkich kl. IV–VIII.',
                'edukacja-artystyczna': 'Nowy obszar edukacji wczesnoszkolnej łączący edukację plastyczną i muzyczną.',
                'edukacja-techniczna-i-informatyczna': 'Nowy obszar edukacji wczesnoszkolnej łączący edukację techniczną i informatyczną.',
            }[d['subjectId']]
        elif d['subjectId'] == 'edukacja-zdrowotna':
            note = 'Nowe brzmienie (Dz.U. 2026 poz. 958) – przedmiot obowiązkowy; od 2026/27 stosowany we wszystkich kl. IV–VIII (także w klasach uczących się wg starej podstawy); treści o zdrowiu seksualnym wydzielone do osobnych zajęć.'
        elif d['subjectId'] in ('jezyk-obcy-nowozytny', 'drugi-jezyk-obcy') and d['stage'] == 'sp-4-8':
            note = f'Wymagania poziomu {d["variant"]} (CEFR) – nowy układ zamiast wariantów II.1/II.2.'
        elif d['subjectId'] in ('przyroda', 'geografia', 'biologia'):
            note += ' Zmiana zakresu klas: przyroda kl. IV–VI, geografia i biologia kl. VII–VIII (ramowy plan Dz.U. 2026 poz. 1028).'
        elif d['subjectId'] in ('etyka', 'jezyk-mniejszosci-narodowej-lub-etnicznej', 'jezyk-regionalny-kaszubski', 'jezyk-lacinski'):
            note += ' Zajęcia dodatkowe/fakultatywne lub alternatywne – klasy orientacyjnie.'
        ent26.append(index_entry(d, fname, None, True, note))
    idx26 = {
        'versionId': 'pp2026', 'school': 'sp', 'effectiveFrom': '2026-09-01',
        'legalBasis': [LEGAL['dzu-2026-378'], LEGAL['dzu-2026-958'], LEGAL['dzu-2026-966'], LEGAL['dzu-2026-1028']],
        'summary': ('Nowa podstawa programowa SP (Reforma26 „Kompas Jutra”): rozp. ME z 11.03.2026 (Dz.U. 2026 poz. 378), '
                    'zmienione przed wejściem w życie rozp. z 8.07.2026 (Dz.U. 2026 poz. 958). Wchodzi stopniowo: '
                    'od 2026/27 w kl. I i IV, w kolejnych latach w następnych klasach (pełne wdrożenie 2030/31); '
                    'w pozostałych klasach obowiązuje pp2025. Wymagania opisane językiem efektów uczenia się, '
                    'w wielu przedmiotach przypisane do klas lub grup klas, z wymaganiami do wyboru i modułami '
                    'tematycznymi (bezpieczeństwo i obrona, medialny, filozoficzny, ekonomiczno-finansowy, '
                    'klimatyczny, kultura). Nowe przedmioty: edukacja obywatelska (zamiast WOS), zajęcia '
                    'praktyczno-techniczne (zamiast techniki), kształcenie obronne (zamiast EDB, kl. VIII od 2027/28), '
                    'edukacja zdrowotna – zdrowie seksualne (nieobowiązkowa). Edukacja zdrowotna obowiązkowa od 2026/27 '
                    'w kl. IV–VIII. Języki obce: poziomy A1/A1+/A2/B1 zamiast wariantów II.1/II.2. W edukacji '
                    'wczesnoszkolnej połączono obszary plastyczny z muzycznym i techniczny z informatycznym.'),
        'rollout': ROLLOUT_2026,
        'subjects': ent26,
    }

    # ---------------- pp2027 index (dziedziczenie)
    ent27 = [index_entry(e | {'subjectName': e['name']}, None, 'pp2026', False,
                         'Bez zmian w treści; kolejny etap wdrażania nowej podstawy (zob. pp2026.rollout).'
                         + (' Od 2027/28 przedmiot realizowany w kl. VIII.' if e['subjectId'] == 'ksztalcenie-obronne' else ''))
             for e in ent26]
    for e in ent27:
        e.pop('subjectName', None)
    idx27 = {
        'versionId': 'pp2027', 'school': 'sp', 'effectiveFrom': '2027-09-01',
        'legalBasis': [LEGAL['dzu-2026-378'], LEGAL['dzu-2026-958']],
        'summary': ('Dla szkoły podstawowej nie ogłoszono (stan na 27.11.2026) żadnego aktu zmieniającego podstawę '
                    'ze skutkiem od 1.09.2027 – pp2027 = pp2026 w kolejnym etapie wdrażania: w r. szk. 2027/28 nowa '
                    'podstawa w kl. I, II, IV, V oraz kształcenie obronne w kl. VIII i edukacja zdrowotna '
                    '(+ zdrowie seksualne) w kl. VI–VIII; kl. III, VI–VIII – pozostałe przedmioty wg pp2025. '
                    'Wszystkie wpisy dziedziczą z pp2026.'),
        'rollout': ROLLOUT_2026,
        'subjects': ent27,
    }

    write_version(root, 'pp2024', d24, idx24)
    write_version(root, 'pp2025', d25, idx25)
    write_version(root, 'pp2026', d26, idx26)
    write_version(root, 'pp2027', {}, idx27)
    print(f'pp2024: {len(d24)} plików, pp2025: {len(d25)} (+{len(ent25) - len(d25)} dziedziczonych), '
          f'pp2026: {len(d26)}, pp2027: 0 (+{len(ent27)} dziedziczonych)')
    if P.ANOMALIES:
        REPORT.append('ANOMALIE: ' + '; '.join(sorted(set(P.ANOMALIES))))
    if report_path:
        with open(report_path, 'w', encoding='utf-8') as fh:
            fh.write('\n\n'.join(REPORT))
        print('raport:', report_path)


if __name__ == '__main__':
    main()
