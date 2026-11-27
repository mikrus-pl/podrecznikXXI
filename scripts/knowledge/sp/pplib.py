"""Parser podstaw programowych (tekst z `pdftotext -layout`) — biblioteka wspólna.

Model:
  * tekst dzielony jest na wiersze (Line) z numerem strony PDF i wcięciem,
    nagłówki/stopki stron Dziennika Ustaw są usuwane (zastępowane pustym wierszem);
  * ciąg wierszy zamieniany jest w drzewo węzłów (Node) wg znaczników:
      GRADE  „KLASY IV–VI”, „Klasa IV”      (ranga 0)
      LEVEL  „Poziom A1” (języki obce 2026)  (ranga 0)
      ROMAN  „I. …”, DZIAL „Dział I. …”      (ranga 1)
      ARABIC „1. …”                          (ranga 2)
      PNUM   „1) …”                          (ranga 3)
      PLET   „a) …”                          (ranga 4)
      DASH   „– …”                           (ranga 5)
      PARA   akapit bez znacznika            (ranga 9; z dwukropkiem na końcu może
                                              zawierać listę)
    Znacznik jest przyjmowany tylko wtedy, gdy zachowuje ciągłość numeracji
    (1, 2, 3… / a, b, c… / I, II, III…) i — dla pierwszego elementu listy —
    poprzedni wiersz kończy się znakiem interpunkcyjnym lub jest pusty;
    w przeciwnym razie wiersz jest traktowany jako kontynuacja tekstu.
  * drzewo jest serializowane do formatu z knowledge/README.md.

Wszystkie teksty są przepisywane dosłownie; poprawiane jest jedynie łamanie
wierszy, podwójne spacje z justowania i dzielenie wyrazów (tylko w tekstach
składanych w DzU — `dehyphenate=True`).
"""
from __future__ import annotations

import hashlib
import json
import os
import re
from dataclasses import dataclass, field
from typing import Optional

# --------------------------------------------------------------------------- #
# Wiersze
# --------------------------------------------------------------------------- #

RE_HDR_DU = re.compile(r'^Dziennik Ustaw\b')
RE_HDR_COMPACT = re.compile(r'^[–−-]*\d{0,3}[–−-]*\d{0,3}[–−-]*(Poz\.\d+)?$')


def is_header(raw: str) -> bool:
    """Nagłówek/stopka strony DzU: „Dziennik Ustaw … Poz. N”, numery stron „– 12 –”."""
    st = raw.strip()
    if RE_HDR_DU.match(st):
        return True
    compact = re.sub(r'\s+', '', st)
    return bool(compact) and bool(RE_HDR_COMPACT.match(compact))


@dataclass
class Line:
    no: int          # numer wiersza w pliku tekstowym (1-based)
    page: int        # numer strony PDF (1-based)
    indent: int
    text: str        # treść bez wcięcia, z pojedynczymi spacjami
    blank: bool = False
    raw: str = ''    # oryginalny wiersz (do tabel przepisywanych „jak w układzie”)


def read_pages(path: str) -> list[list[str]]:
    with open(path, encoding='utf-8') as fh:
        data = fh.read()
    return [p.split('\n') for p in data.split('\f')]


def load_lines(path: str) -> list[Line]:
    """Wczytuje plik pdftotext -layout; zwraca listę Line (nagłówki stron → puste)."""
    out: list[Line] = []
    no = 0
    for pi, page in enumerate(read_pages(path), start=1):
        for raw in page:
            no += 1
            raw = raw.replace('﻿', '').replace('­', '').rstrip()
            if not raw.strip() or is_header(raw):
                out.append(Line(no, pi, 0, '', True))
                continue
            indent = len(raw) - len(raw.lstrip(' '))
            out.append(Line(no, pi, indent, raw.strip(), False, raw))
    return out


RE_XCOLS = re.compile(r'(\s{2,}X)+\s*$')
RE_NUMCOLS = re.compile(r'(\s{2,}\d{1,2}){3,}\s*$')
RE_TABLE_JUNK = [
    re.compile(r'^(Cele|Umiejętności)$'),
    re.compile(r'^(\d{1,2}\s+){2,}\d{1,2}$'),
    re.compile(r'^X(\s+X)*$'),
]


def prepare(lines: list[Line], tables: bool = False) -> list[Line]:
    """Normalizuje treść wierszy: zbija spacje; opcjonalnie usuwa kolumny tabel „X”."""
    res = []
    for ln in lines:
        if ln.blank:
            res.append(ln)
            continue
        t = ln.text
        if tables:
            t = RE_XCOLS.sub('', t)
            t = RE_NUMCOLS.sub('', t)
            t = re.sub(r'\s{2,}(Cele|Umiejętności)$', '', t)
            t = RE_NUMCOLS.sub('', t)
        t = re.sub(r'\s{2,}', ' ', t).strip()
        if tables and any(r.match(t) for r in RE_TABLE_JUNK):
            res.append(Line(ln.no, ln.page, 0, '', True))
            continue
        if not t:
            res.append(Line(ln.no, ln.page, 0, '', True))
            continue
        res.append(Line(ln.no, ln.page, ln.indent, t, False, ln.raw))
    return res


def layout_block(lines: list[Line]) -> str:
    """Tekst „jak w układzie” (np. tabela) — wiersze oryginalne, bez pustych nadmiarowych."""
    rows = [ln.raw.rstrip() for ln in lines if not ln.blank]
    if not rows:
        return ''
    cut = min(len(r) - len(r.lstrip(' ')) for r in rows)
    return '\n'.join(r[cut:] for r in rows)


RE_FN_LABEL = re.compile(r'^(\d{1,2})\)$')


def extract_footnotes(lines: list[Line]) -> list[dict]:
    """Przypisy dolne w tekście z Worda: wiersz „7)” bez treści + kolejne wiersze do
    pustego wiersza. Usuwa je z ciągu (zamienia na puste) i zwraca listę przypisów."""
    notes = []
    i = 0
    while i < len(lines):
        ln = lines[i]
        m = RE_FN_LABEL.match(ln.text) if not ln.blank else None
        if m:
            j = i + 1
            parts = []
            while j < len(lines) and not lines[j].blank and not RE_FN_LABEL.match(lines[j].text):
                parts.append(lines[j].text)
                j += 1
            if parts:
                notes.append({'label': m.group(1) + ')', 'page': ln.page,
                              'text': join_text(parts, False)})
                for k in range(i, j):
                    lines[k] = Line(lines[k].no, lines[k].page, 0, '', True)
                i = j
                continue
        i += 1
    return notes


def find(lines: list[Line], pattern: str, start: int = 0, end: Optional[int] = None,
         flags=0, nth: int = 1) -> int:
    """Indeks n-tego wiersza (od `start`) pasującego do regexu; -1 gdy brak."""
    rx = re.compile(pattern, flags)
    end = len(lines) if end is None else end
    k = 0
    for i in range(start, end):
        if not lines[i].blank and rx.search(lines[i].text):
            k += 1
            if k == nth:
                return i
    return -1


def must_find(lines, pattern, start=0, end=None, flags=0, nth=1) -> int:
    i = find(lines, pattern, start, end, flags, nth)
    if i < 0:
        raise ValueError(f'Nie znaleziono wzorca {pattern!r} (od {start} do {end})')
    return i


# --------------------------------------------------------------------------- #
# Łączenie wierszy
# --------------------------------------------------------------------------- #

def join_text(parts: list[str], dehyphenate: bool) -> str:
    acc = ''
    for p in parts:
        p = p.strip()
        if not p:
            continue
        if not acc:
            acc = p
            continue
        if acc.endswith('-') and len(acc) >= 2 and acc[-2].isalpha():
            if re.match(r'(i|lub|albo|oraz|czy|bądź|a|ani)\b', p):
                acc = acc + ' ' + p              # dywiz zawieszony: „nektaro- i pyłkodajnymi”
            elif p.startswith('-'):
                acc = acc + p[1:]            # „informacyjno-” + „-komunikacyjnych”
            elif dehyphenate and p[0].islower():
                acc = acc[:-1] + p           # „różnorod-” + „nych”
            else:
                acc = acc + p                # łącznik w wyrazie złożonym (tekst z Worda)
        else:
            acc = acc + ' ' + p
    return acc


# --------------------------------------------------------------------------- #
# Znaczniki
# --------------------------------------------------------------------------- #

ROMAN_VALUES = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100}


def roman_to_int(s: str) -> int:
    total, prev = 0, 0
    for ch in reversed(s):
        v = ROMAN_VALUES[ch]
        total = total - v if v < prev else total + v
        prev = max(prev, v)
    return total


RANK = {'ROOT': -1, 'GRADE': 0, 'LEVEL': 0, 'DZIAL': 1, 'ROMAN': 1, 'ARABIC': 2,
        'PNUM': 3, 'PLET': 4, 'DASH': 5, 'PARA': 9}

RE_GRADE = re.compile(r'^(KLASY|Klasy|KLASA|Klasa)\s+([IVX]+)(?:\s*(–|−|-|i)\s*([IVX]+))?\s*:?$')
RE_LEVEL = re.compile(r'^Poziom\s+(A1\+?|A2\+?|B1\+?|B2\+?)$')
RE_DZIAL = re.compile(r'^Dział\s+([IVXL]+)\.?(?:\s+(\S.*))?$')
RE_ROMAN = re.compile(r'^([IVXL]+)\.\s*(\S.*)?$')
RE_ARABIC = re.compile(r'^(\d{1,2})\.\s+(\S.*)$')
RE_PNUM = re.compile(r'^(\d{1,2})\)\s*(\S.*)?$')
RE_PLET = re.compile(r'^([a-z])\)\s*(\S.*)?$')
RE_DASH = re.compile(r'^[–−•-]\s+(\S.*)$')

PUNCT_END = tuple('.;:,!?)”"')


@dataclass
class Marker:
    type: str
    label: str
    num: object      # int dla numeracji, str dla poziomu, lista klas dla GRADE
    rest: str


def detect(text: str, allow_roman: bool = True) -> Optional[Marker]:
    m = RE_GRADE.match(text)
    if m:
        a = roman_to_int(m.group(2))
        if m.group(4):
            b = roman_to_int(m.group(4))
            grades = list(range(a, b + 1))
        else:
            grades = [a]
        return Marker('GRADE', text.rstrip(':'), grades, '')
    m = RE_LEVEL.match(text)
    if m:
        return Marker('LEVEL', text, m.group(1), '')
    m = RE_DZIAL.match(text)
    if m:
        return Marker('DZIAL', f'Dział {m.group(1)}.', roman_to_int(m.group(1)), m.group(2) or '')
    if allow_roman:
        m = RE_ROMAN.match(text)
        if m and all(c in ROMAN_VALUES for c in m.group(1)):
            return Marker('ROMAN', m.group(1) + '.', roman_to_int(m.group(1)), m.group(2) or '')
    m = RE_ARABIC.match(text)
    if m:
        return Marker('ARABIC', m.group(1) + '.', int(m.group(1)), m.group(2))
    m = RE_PNUM.match(text)
    if m:
        return Marker('PNUM', m.group(1) + ')', int(m.group(1)), m.group(2) or '')
    m = RE_PLET.match(text)
    if m:
        return Marker('PLET', m.group(1) + ')', ord(m.group(1)) - ord('a') + 1, m.group(2) or '')
    m = RE_DASH.match(text)
    if m:
        return Marker('DASH', '–', None, m.group(1))
    return None


# --------------------------------------------------------------------------- #
# Drzewo
# --------------------------------------------------------------------------- #

@dataclass
class Node:
    type: str
    label: str = ''
    num: object = None
    lines: list = field(default_factory=list)     # list[Line] (pierwszy: wiersz znacznika)
    first: str = ''                               # treść pierwszego wiersza (bez etykiety)
    parts: list = field(default_factory=list)     # fragmenty tekstu do złączenia
    children: list = field(default_factory=list)
    indent: int = 0

    def text(self, dehyph: bool) -> str:
        return join_text(self.parts, dehyph)

    @property
    def rank(self) -> float:
        if self.type == 'PARA' and self.children:
            return RANK[self.children[0].type] - 0.5
        return RANK[self.type]

    def page_range(self):
        pages = [ln.page for ln in self.lines]
        for c in self.children:
            pr = c.page_range()
            if pr:
                pages.extend(pr)
        return (min(pages), max(pages)) if pages else None


def int_to_roman(n: int) -> str:
    vals = [(100, 'C'), (90, 'XC'), (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'),
            (5, 'V'), (4, 'IV'), (1, 'I')]
    out = ''
    for v, sym in vals:
        while n >= v:
            out += sym
            n -= v
    return out


ANOMALIES: list[str] = []      # niekanoniczne numery rzymskie itp. (raport)


def _expected_ok(marker: Marker, parent: Node) -> tuple[bool, bool]:
    """(zgodne z numeracją, czy to pierwszy element nowej listy)."""
    if marker.type in ('GRADE', 'LEVEL'):
        return True, False
    if marker.type == 'DASH':
        prev = [c for c in parent.children if c.type == 'DASH']
        return True, not prev
    same = [c for c in parent.children if c.type == marker.type or
            (marker.type in ('ROMAN', 'DZIAL') and c.type in ('ROMAN', 'DZIAL'))]
    if not same:
        return marker.num == 1, True
    expected = same[-1].num + 1
    if marker.num != expected and marker.type in ('ROMAN', 'DZIAL'):
        raw = marker.label.replace('Dział ', '').rstrip('.')
        if raw != int_to_roman(marker.num) and len(raw) >= len(int_to_roman(expected)):
            # literówka w numeracji rzymskiej (np. „XVIIII.” zamiast „XVIII.”) — przyjmij
            ANOMALIES.append(f'niekanoniczny numer rzymski {raw!r} przyjęty jako {int_to_roman(expected)}')
            marker.num = expected
            return True, False
    if isinstance(marker.num, int) and expected < marker.num <= expected + 5 and \
            marker.type in ('PNUM', 'PLET', 'ARABIC') and _LINE_CTX.get('indent') is not None and \
            abs(_LINE_CTX['indent'] - same[-1].indent) <= 1 and _LINE_CTX.get('prev_punct'):
        # luka w numeracji (np. punkty uchylone przy „uszczupleniu” 2024 bez przenumerowania)
        ANOMALIES.append(f'luka w numeracji: po {same[-1].label} następuje {marker.label} '
                         f'(str. {_LINE_CTX.get("page")})')
        return True, False
    if isinstance(marker.num, int) and marker.num < expected and \
            marker.type in ('PNUM', 'PLET') and _LINE_CTX.get('indent') is not None and \
            abs(_LINE_CTX['indent'] - same[-1].indent) <= 1 and _LINE_CTX.get('prev_punct'):
        # błąd numeracji w samym akcie (np. powtórzone „2)” / „g) h)” po „h)”) — zachowujemy kolejność
        ANOMALIES.append(f'numeracja niezgodna z kolejnością w akcie: po {same[-1].label} '
                         f'następuje {marker.label} (str. {_LINE_CTX.get("page")})')
        return True, False
    return marker.num == expected, False


_LINE_CTX: dict = {}
LEAF_ITEMS = ('PNUM', 'PLET', 'DASH')


def build_tree(lines: list[Line], dehyph: bool, allow_roman: bool = True,
               para_indent: Optional[int] = None) -> Node:
    root = Node('ROOT')
    stack: list[Node] = [root]
    prev_blank = True
    prev_text = ''
    prev_end = 0
    ends = sorted(ln.indent + len(ln.text) for ln in lines if not ln.blank)
    full_end = ends[int(len(ends) * 0.9)] if ends else 0

    for ln in lines:
        if ln.blank:
            prev_blank = True
            continue
        mk = detect(ln.text, allow_roman)
        accepted = False
        _LINE_CTX.update(indent=ln.indent, page=ln.page,
                         prev_punct=prev_text.endswith(('.', ';', ':', ',')))
        if mk is not None:
            # symulacja zdjęcia ze stosu
            i = len(stack) - 1
            while i > 0 and stack[i].rank >= RANK[mk.type]:
                # akapit bez potomków może „otworzyć” nową listę (pierwszy element)
                if stack[i].type == 'PARA' and not stack[i].children and RANK[mk.type] >= 2 \
                        and (mk.num == 1 or mk.type == 'DASH'):
                    if not prev_blank or stack[i].text(dehyph).endswith(':'):
                        break
                    # restart numeracji (np. drugi blok „1. …” po akapicie) — akapit jako kontener
                    j = i - 1
                    while j > 0 and stack[j].rank >= RANK[mk.type]:
                        j -= 1
                    if any(c.type == mk.type for c in stack[j].children):
                        break
                i -= 1
            parent = stack[i]
            ok, first = _expected_ok(mk, parent)
            if mk.type in ('GRADE', 'LEVEL'):
                accepted = True
            elif ok:
                if first:
                    accepted = prev_blank or prev_text.endswith(PUNCT_END) or \
                        (stack[-1].type in ('GRADE', 'LEVEL')) or \
                        (stack[-1].type == 'PARA' and full_end and prev_end < 0.7 * full_end)
                    if mk.type == 'DASH':
                        accepted = prev_blank or prev_text.endswith((':', ';', ',', '.'))
                else:
                    accepted = True
            if accepted:
                del stack[i + 1:]
                node = Node(mk.type, mk.label, mk.num, [ln], mk.rest,
                            [mk.rest] if mk.rest else [], [], ln.indent)
                parent.children.append(node)
                stack.append(node)
        if not accepted:
            cur = stack[-1]
            ctext = join_text(cur.parts, dehyph) if cur.parts else ''
            is_para = False
            if cur.type in ('ROOT', 'GRADE', 'LEVEL'):
                is_para = True
            elif cur.type == 'PARA':
                is_para = ctext.endswith(('.', ':', '!', '?')) and (
                    prev_blank or ln.indent < cur.indent or
                    (full_end and prev_end < 0.85 * full_end))
            elif ctext.endswith(('.', ':', ';', '!', '?')) and \
                    (prev_blank or ln.indent <= cur.indent):
                is_para = True
            if is_para:
                while stack[-1].type == 'PARA' and len(stack) > 1:
                    stack.pop()
                # akapit po zakończonej liście należy do kontenera listy (lub wyżej)
                popped_leaf = None
                uczen = re.fullmatch(r'(Uczeń|Uczniowie)[^.]{0,60}:', ln.text) is not None
                while len(stack) > 1 and not (uczen and not stack[-1].children and
                                              stack[-1].type in ('ROMAN', 'DZIAL', 'ARABIC')) and \
                        (stack[-1].type in LEAF_ITEMS or
                                          (stack[-1].type == 'ARABIC' and not stack[-1].children
                                           and not stack[-1].text(dehyph).endswith(':'))):
                    popped_leaf = stack.pop()
                while stack[-1].type == 'PARA' and len(stack) > 1:
                    stack.pop()
                if popped_leaf is not None and len(stack) > 1 \
                        and stack[-1].type in ('ROMAN', 'DZIAL', 'ARABIC') \
                        and stack[-1].children and ln.indent <= stack[-1].indent:
                    stack.pop()
                while stack[-1].type == 'PARA' and len(stack) > 1:
                    stack.pop()
                parent = stack[-1]
                node = Node('PARA', '', None, [ln], ln.text, [ln.text], [], ln.indent)
                parent.children.append(node)
                stack.append(node)
            else:
                cur.parts.append(ln.text)
                cur.lines.append(ln)
        prev_blank = False
        prev_text = ln.text
        prev_end = ln.indent + len(ln.text)
    return root


# --------------------------------------------------------------------------- #
# Serializacja
# --------------------------------------------------------------------------- #

GRADE_ROMAN = {1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V', 6: 'VI', 7: 'VII', 8: 'VIII'}


def grade_key(grades: list[int]) -> str:
    if len(grades) == 1:
        return f'kl{grades[0]}'
    return f'kl{grades[0]}-{grades[-1]}'


def code_of(node: Node) -> str:
    if node.type in ('ROMAN', 'DZIAL'):
        return node.label.replace('Dział ', '').rstrip('.')
    if node.type == 'ARABIC':
        return str(node.num)
    if node.type in ('PNUM',):
        return str(node.num)
    if node.type == 'PLET':
        return node.label.rstrip(')')
    return ''


def node_to_text(node: Node, dehyph: bool) -> str:
    """Pełny tekst węzła wraz z potomkami (do notatek i warunków realizacji)."""
    head = node.text(dehyph)
    if node.type not in ('PARA', 'ROOT', 'GRADE', 'LEVEL'):
        head = f'{node.label} {head}'.strip()
    elif node.type in ('GRADE', 'LEVEL'):
        head = node.label
    out = [head] if head else []
    for c in node.children:
        out.append(node_to_text(c, dehyph))
    return '\n'.join(out)


def items_from(nodes: list[Node], prefix: str, dehyph: bool, notes: list[str]) -> list[dict]:
    items = []
    dash_i = 0
    pk = 0
    for n in nodes:
        if n.type == 'PARA':
            if n.children:
                # akapit wprowadzający podlistę (np. „Wymagania do wyboru. Uczeń:”)
                pk += 1
                c = f'{prefix}.p{pk}' if prefix else f'p{pk}'
                t = n.text(dehyph)
                it = {'code': c, 'label': None, 'text': t,
                      'items': items_from(n.children, c, dehyph, notes)}
                if t.startswith(('Wymagania do wyboru', 'Wymagania fakultatywne')):
                    it['kind'] = 'wymagania-do-wyboru'
                items.append(it)
            else:
                # akapit wewnątrz listy — notatka do sekcji
                notes.append(node_to_text(n, dehyph))
            continue
        if n.type == 'DASH':
            dash_i += 1
            c = f'{prefix}.t{dash_i}' if prefix else f't{dash_i}'
        else:
            c = f'{prefix}.{code_of(n)}' if prefix else code_of(n)
        if any(it['code'] == c for it in items):
            # powtórzony numer w akcie — kod unikalny z sufiksem
            k = 2
            while any(it['code'] == f'{c}_{k}' for it in items):
                k += 1
            c = f'{c}_{k}'
        sub_notes: list[str] = []
        it = {'code': c, 'label': n.label, 'text': n.text(dehyph),
              'items': items_from(n.children, c, dehyph, sub_notes)}
        if sub_notes:
            it['notes'] = '\n'.join(sub_notes)
        items.append(it)
    return items


def split_title(node: Node, dehyph: bool) -> tuple[str, Optional[str]]:
    """Tytuł sekcji i ewentualne „Uczeń:” na końcu."""
    full = node.text(dehyph)
    m = re.match(r'^(.*?)[\s]*((?:Uczeń|uczeń)(?:[^:]{0,40})?:)$', full)
    if m and m.group(1):
        return m.group(1).strip(), m.group(2)
    return full, None


def section_from(node: Node, prefix: str, grades: Optional[list[int]], dehyph: bool) -> dict:
    code = f'{prefix}.{code_of(node)}' if prefix else code_of(node)
    title, intro = split_title(node, dehyph)
    question = None
    unnumbered = None
    m = re.match(r'^(.*?)\s*Pytanie wiodące:\s*(.*)$', title)
    if m:
        title, question = m.group(1).strip(), m.group(2).strip()
        mq = re.match(r'^(.*?\?)\s+(Uczeń\s.+)$', question)
        if mq:
            question, unnumbered = mq.group(1), mq.group(2)
    notes: list[str] = []
    children = []
    intro_parts = [intro] if intro else []
    seen_item = False
    for c in node.children:
        if c.type == 'PARA' and not seen_item:
            intro_parts.append(c.text(dehyph))
            children.extend(c.children)        # lista „wciągnięta” pod akapit z dwukropkiem
            if c.children:
                seen_item = True
            continue
        if c.type != 'PARA':
            seen_item = True
        children.append(c)
    sec = {'code': code, 'label': node.label, 'title': title}
    if grades:
        sec['grades'] = grades
    if question:
        sec['guidingQuestion'] = question
    sec['intro'] = ' '.join(p for p in intro_parts if p).strip() or None
    sec['items'] = items_from(children, code, dehyph, notes)
    if unnumbered and not sec['items']:
        sec['items'] = [{'code': f'{code}.0', 'label': None, 'text': unnumbered, 'items': []}]
        sec['unnumbered'] = True
    elif unnumbered:
        sec['intro'] = ' '.join(x for x in [unnumbered, sec['intro']] if x)
    if notes:
        sec['notes'] = '\n'.join(notes)
    return sec


def grade_section(node: Node, dehyph: bool, code: str) -> dict:
    """Sekcja = cała grupa klasowa (gdy wewnątrz nie ma działów)."""
    notes: list[str] = []
    intro_parts = []
    children = []
    for c in node.children:
        if c.type == 'PARA' and not children:
            intro_parts.append(c.text(dehyph))
            children.extend(c.children)
            continue
        children.append(c)
    sec = {'code': code, 'label': node.label, 'title': node.label,
           'grades': node.num if node.type == 'GRADE' else None,
           'intro': ' '.join(intro_parts) or None,
           'items': items_from(children, code, dehyph, notes)}
    if node.type == 'LEVEL':
        sec.pop('grades')
        sec['level'] = node.num
    if not sec['items'] and sec['intro'] and not re.fullmatch(r'Uczeń:?', sec['intro']):
        # wymaganie sformułowane bez numeracji
        sec['items'] = [{'code': f'{code}.0', 'label': None, 'text': sec['intro'], 'items': []}]
        sec['intro'] = None
    if notes:
        sec['notes'] = '\n'.join(notes)
    return sec


STRUCT = ('ROMAN', 'DZIAL', 'ARABIC', 'PNUM')


RX_KLASY = re.compile(r'klas(?:ach|y|ie)?\s+([IVX]+)(?:\s*(–|-|i)\s*([IVX]+))?')
RX_WPRZYP = re.compile(r'^(.*?)\s*(W przypadku klas\s+([IVX]+)(?:\s*(–|-|i)\s*([IVX]+))?\b.*)$')


def _grades_from(m_a: str, m_b: Optional[str]) -> list[int]:
    a = roman_to_int(m_a)
    b = roman_to_int(m_b) if m_b else a
    return list(range(a, b + 1))


def _kind_of(blob: str) -> str:
    blob = blob.lower()
    if 'doświadcze' in blob and 'edukacyjn' in blob:
        return 'doswiadczenia-edukacyjne'
    if 'lektur' in blob or 'teksty do omówienia' in blob:
        return 'lektury'
    if 'do wyboru' in blob or 'fakultatywn' in blob or 'nieobowiązkow' in blob:
        return 'wymagania-do-wyboru'
    return 'lista'


def list_block_section(node: Node, gkey: Optional[str], grades, dehyph: bool, intro=None,
                       existing=(), prev_kind: Optional[str] = None) -> dict:
    """Akapit wprowadzający + lista (np. „Lektury obowiązkowe …:” 1) … 2) …).

    Jeżeli tekst wskazuje klasy („W przypadku klas IV–VI uczeń:”, „… w klasach IV–VIII”),
    sekcja dostaje te klasy i prefiks kodu wg nich (np. kl4-6.p1), niezależnie od grupy,
    w której stoi w tekście. Bloki doświadczeń edukacyjnych dostają tytuł
    „Doświadczenia edukacyjne (klasy …)”, a oryginalny tekst trafia do `intro`.
    """
    notes: list[str] = []
    title = node.text(dehyph)
    kind = _kind_of(f'{intro or ""} {title}')
    m = RX_WPRZYP.match(title)
    if m and all(c in ROMAN_VALUES for c in m.group(3)) and \
            (not m.group(5) or all(c in ROMAN_VALUES for c in m.group(5))):
        grades = _grades_from(m.group(3), m.group(5))
        pre, phrase = m.group(1).strip(), m.group(2).strip()
        if kind == 'doswiadczenia-edukacyjne' or prev_kind == 'doswiadczenia-edukacyjne' or \
                any(s_.get('kind') == 'doswiadczenia-edukacyjne' for s_ in existing):
            kind = 'doswiadczenia-edukacyjne'
            rng = f'{m.group(3)} i {m.group(5)}' if m.group(4) == 'i' else \
                (f'{m.group(3)}–{m.group(5)}' if m.group(5) else m.group(3))
            intro = ' '.join(x for x in [intro, pre, phrase] if x) or None
            title = f'Doświadczenia edukacyjne (klasy {rng})'
    else:
        mk = RX_KLASY.search(title) if len(title) < 120 else None
        if mk and all(c in ROMAN_VALUES for c in mk.group(1)) and \
                (not mk.group(3) or all(c in ROMAN_VALUES for c in mk.group(3))):
            grades = _grades_from(mk.group(1), mk.group(3))
        if kind == 'lista' and prev_kind == 'doswiadczenia-edukacyjne':
            kind = 'doswiadczenia-edukacyjne'
        if kind == 'doswiadczenia-edukacyjne':
            intro = ' '.join(x for x in [intro, title] if x)
            title = 'Doświadczenia edukacyjne'
            if not (mk and all(c in ROMAN_VALUES for c in mk.group(1))):
                # blok bez wskazania klas dotyczy całego przedmiotu, nie ostatniej grupy klas
                grades = None
                gkey = None
    prefix = grade_key(grades) if grades else (gkey or '')
    k = sum(1 for s_ in existing if re.fullmatch(re.escape(f'{prefix}.p' if prefix else 'p') + r'\d+', s_['code'])) + 1
    code = f'{prefix}.p{k}' if prefix else f'p{k}'
    sec = {'code': code, 'label': None, 'title': title}
    if grades:
        sec['grades'] = grades
    sec['intro'] = intro
    sec['items'] = items_from(node.children, code, dehyph, notes)
    sec['kind'] = kind
    if notes:
        sec['notes'] = '\n'.join(notes)
    return sec


def _hoist(children: list) -> list:
    """Akapit, który „przechwycił” listę działów (np. „W poszczególnych działach przewidziano…”
    + „1. Dział …” z własnymi podpunktami) — rozwija: akapit osobno, działy jako sekcje."""
    out = []
    seen_struct = False
    for x in children:
        if x.type in ('ROMAN', 'DZIAL', 'ARABIC'):
            seen_struct = True
        if x.type == 'PARA' and x.children and not seen_struct and any(
                ch.type in ('ROMAN', 'DZIAL', 'ARABIC') and ch.children for ch in x.children):
            seen_struct = True
            out.append(Node('PARA', '', None, x.lines, x.first, x.parts, [], x.indent))
            out.extend(x.children)
        else:
            out.append(x)
    return out


def sections_from_tree(root: Node, dehyph: bool, prefix_groups: Optional[bool] = None) -> tuple[list[dict], Optional[str]]:
    """Zwraca (sekcje, notatki ogólne do wymagań)."""
    root = Node('ROOT', children=_hoist(root.children))
    for c in root.children:
        if c.type in ('GRADE', 'LEVEL'):
            c.children = _hoist(c.children)
    sections: list[dict] = []
    notes: list[str] = []
    groups = [c for c in root.children if c.type in ('GRADE', 'LEVEL')]
    if prefix_groups is None:
        prefix_groups = len(groups) > 0
    for c in root.children:
        if c.type in ('GRADE', 'LEVEL'):
            gkey = grade_key(c.num) if c.type == 'GRADE' else str(c.num)
            grades = c.num if c.type == 'GRADE' else None
            struct = [x for x in c.children if x.type in ('ROMAN', 'DZIAL', 'ARABIC')]
            if struct:
                pending_intro = []
                for x in c.children:
                    if x.type == 'PARA':
                        if x.children:
                            # akapit z listą (np. lektury, treści dodatkowe) — osobna sekcja
                            lb = list_block_section(x, gkey if prefix_groups else None, grades, dehyph,
                                                    intro=' '.join(pending_intro) or None,
                                                    existing=sections,
                                                    prev_kind=sections[-1].get('kind') if sections else None)
                            pending_intro = []
                            sections.append(lb)
                        else:
                            pending_intro.append(x.text(dehyph))
                        continue
                    if x.type not in ('ROMAN', 'DZIAL', 'ARABIC'):
                        notes.append(node_to_text(x, dehyph))
                        continue
                    sec = section_from(x, gkey if prefix_groups else '', grades, dehyph)
                    if c.type == 'LEVEL':
                        sec['level'] = c.num
                    if pending_intro:
                        sec['groupIntro'] = ' '.join(pending_intro)
                        pending_intro = []
                    sections.append(sec)
                if pending_intro:
                    notes.append(' '.join(pending_intro))
            else:
                sections.append(grade_section(c, dehyph, gkey))
        elif c.type in ('ROMAN', 'DZIAL', 'ARABIC'):
            sections.append(section_from(c, '', None, dehyph))
        elif c.type == 'PNUM':
            # lista bez działów — jedna sekcja zbiorcza
            if not sections or sections[-1].get('_implicit') is not True:
                sections.append({'code': '0', 'label': None, 'title': None, 'intro': None,
                                 'items': [], '_implicit': True})
            sections[-1]['items'].extend(items_from([c], '', dehyph, notes))
        elif c.type == 'PARA' and c.children and sections and root.children.index(c) > 0 and \
                root.children[root.children.index(c) - 1].type == 'PARA' and \
                not root.children[root.children.index(c) - 1].children:
            prev_txt = root.children[root.children.index(c) - 1].text(dehyph)
            if notes and notes[-1] == prev_txt:
                notes.pop()
            sections.append(list_block_section(c, None, None, dehyph, intro=prev_txt, existing=sections,
                                               prev_kind=sections[-1].get('kind') if sections else None))
        elif c.type == 'PARA':
            if c.children and not sections and not any(
                    x.type in ('GRADE', 'LEVEL', 'ROMAN', 'DZIAL', 'ARABIC') for x in root.children):
                sections.append({'code': '0', 'label': None, 'title': None,
                                 'intro': c.text(dehyph),
                                 'items': items_from(c.children, '', dehyph, notes),
                                 '_implicit': True})
            elif c.children:
                sections.append(list_block_section(c, None, None, dehyph, existing=sections,
                                                   prev_kind=sections[-1].get('kind') if sections else None))
            else:
                notes.append(node_to_text(c, dehyph))
        else:
            notes.append(node_to_text(c, dehyph))
    for s in sections:
        s.pop('_implicit', None)
    return sections, ('\n\n'.join(n for n in notes if n) or None)


def goals_from_tree(root: Node, dehyph: bool) -> tuple[list[dict], Optional[str]]:
    goals: list[dict] = []
    notes: list[str] = []

    def goal_of(n: Node, prefix: str, grades) -> dict:
        c = f'{prefix}.{code_of(n)}' if prefix else code_of(n)
        first = join_text([n.first], dehyph)
        full = n.text(dehyph)
        title = None
        text = full
        paras = [x for x in n.children if x.type == 'PARA' and not x.children]
        subs = [x for x in n.children if not (x.type == 'PARA' and not x.children)]
        if n.type in ('ROMAN', 'DZIAL') and paras:
            title, text = full, '\n'.join(p.text(dehyph) for p in paras)
        elif n.type in ('ROMAN', 'DZIAL') and first.endswith('.') and len(n.parts) > 1 \
                and not subs:
            title, text = first, join_text(n.parts[1:], dehyph)
        elif n.type in ('ROMAN', 'DZIAL') and subs:
            title = full
        else:
            m = re.match(r'^((?:Cel|Umiejętność) – .*?\.)(\s+[A-ZĄĆĘŁŃÓŚŹŻ].*)?$', full)
            if m:
                title, text = m.group(1), full
            if paras:
                text = full + '\n' + '\n'.join(p.text(dehyph) for p in paras)
        g = {'code': c, 'label': n.label, 'title': title, 'text': text}
        if grades:
            g['grades'] = grades
        if subs:
            sub_notes: list[str] = []
            g['items'] = items_from(subs, c, dehyph, sub_notes)
            if sub_notes:
                g['notes'] = '\n'.join(sub_notes)
        return g

    def walk(children, prefix, grades):
        for n in children:
            if n.type in ('GRADE', 'LEVEL'):
                gk = grade_key(n.num) if n.type == 'GRADE' else str(n.num)
                walk(n.children, gk, n.num if n.type == 'GRADE' else None)
            elif n.type == 'PARA':
                if n.children and all(x.type in ('ARABIC', 'ROMAN') for x in n.children):
                    notes.append(n.text(dehyph))
                    walk(n.children, prefix, grades)
                else:
                    notes.append(node_to_text(n, dehyph))
            else:
                goals.append(goal_of(n, prefix, grades))

    walk(root.children, '', None)
    # „Cel – …” / „Umiejętność – …” (np. edukacja zdrowotna, WF 2025) — osobne listy C/U
    for g in goals:
        t = g.get('title') or g['text'] or ''
        if t.startswith('Cel –'):
            g['code'] = 'C' + g['code']
        elif t.startswith('Umiejętność –'):
            g['code'] = 'U' + g['code']
    seen: dict[str, int] = {}
    for g in goals:
        if g['code'] in seen:
            seen[g['code']] += 1
            g['code'] = f'{g["code"]}#{seen[g["code"]]}'
        else:
            seen[g['code']] = 1
    return goals, ('\n\n'.join(x for x in notes if x) or None)


def text_of_region(lines: list[Line], dehyph: bool) -> Optional[str]:
    """Tekst ciągły (np. „Warunki i sposób realizacji”) — akapity rozdzielone \n."""
    if not lines:
        return None
    root = build_tree(lines, dehyph)
    txt = '\n'.join(node_to_text(c, dehyph) for c in root.children).strip()
    return txt or None


def pages_of(lines: list[Line]) -> Optional[str]:
    ps = [ln.page for ln in lines if not ln.blank]
    if not ps:
        return None
    a, b = min(ps), max(ps)
    return f'{a}' if a == b else f'{a}–{b}'


# --------------------------------------------------------------------------- #
# Przedmiot
# --------------------------------------------------------------------------- #

RX_GOALS = r'^Cele kształcenia\s*[–−-]\s*wymagania ogólne'
RX_CONTENT = r'^(Treści (nauczania|kształcenia)\s*[–−-]\s*wymagania szczegółowe|Wymagania szczegółowe dotyczące wiedzy i umiejętności$)'
RX_COND = r'^Warunki (i sposób )?realizacji$'


def parse_subject_block(lines: list[Line], dehyph: bool, *, goals_rx=RX_GOALS,
                        content_rx=RX_CONTENT, cond_rx=RX_COND) -> dict:
    """Dzieli blok przedmiotu na cele / treści / warunki i parsuje każdą część."""
    gi = find(lines, goals_rx)
    ci = find(lines, content_rx, max(gi, 0))
    wi = find(lines, cond_rx, max(ci, 0)) if ci >= 0 else find(lines, cond_rx)
    res: dict = {}
    intro_end = gi if gi >= 0 else (ci if ci >= 0 else len(lines))
    res['subjectIntro'] = text_of_region(lines[1:intro_end], dehyph) if intro_end > 1 else None
    if gi >= 0:
        g_end = ci if ci >= 0 else (wi if wi >= 0 else len(lines))
        tree = build_tree(lines[gi + 1:g_end], dehyph)
        res['generalGoals'], res['generalGoalsNotes'] = goals_from_tree(tree, dehyph)
    else:
        res['generalGoals'], res['generalGoalsNotes'] = [], None
    if ci >= 0:
        c_end = wi if wi >= 0 else len(lines)
        # tekst w tym samym wierszu co nagłówek treści (np. „… szczegółowe: Uczeń:”)
        tree = build_tree(lines[ci + 1:c_end], dehyph)
        res['sections'], res['requirementsNotes'] = sections_from_tree(tree, dehyph)
        res['_content_lines'] = lines[ci + 1:c_end]
    else:
        res['sections'], res['requirementsNotes'] = [], None
        res['_content_lines'] = []
    res['conditions'] = text_of_region(lines[wi + 1:], dehyph) if wi >= 0 else None
    res['pages'] = pages_of(lines)
    return res


# --------------------------------------------------------------------------- #
# Walidacja
# --------------------------------------------------------------------------- #

def iter_items(items, depth=0):
    for it in items:
        yield it, depth
        yield from iter_items(it.get('items', []), depth + 1)


def validate_subject(doc: dict) -> list[str]:
    """Proste kontrole jakości: puste teksty, duplikaty kodów, podejrzane końcówki."""
    warns = []
    codes = set()
    n = 0
    for s in doc.get('sections', []):
        if s['code'] in codes:
            warns.append(f'duplikat kodu sekcji {s["code"]}')
        codes.add(s['code'])
        for it, _d in iter_items(s.get('items', [])):
            n += 1
            if it['code'] in codes:
                warns.append(f'duplikat kodu {it["code"]}')
            codes.add(it['code'])
            t = it['text'] or ''
            if not t.strip():
                warns.append(f'pusty tekst {it["code"]}')
            if len(t) > 1500:
                warns.append(f'bardzo długi tekst {it["code"]} ({len(t)} zn.) — możliwe sklejenie')
            if re.search(r'[;:]\s\d{1,2}\)\s+[a-ząćęłńóśźż]', t):
                warns.append(f'możliwy niewykryty punkt w {it["code"]}: …{t[:80]}…')
    if n == 0:
        warns.append('brak wymagań szczegółowych')
    return warns


def count_items(doc: dict) -> int:
    return sum(1 for s in doc.get('sections', []) for _ in iter_items(s.get('items', [])))


# --------------------------------------------------------------------------- #
# I/O
# --------------------------------------------------------------------------- #

def write_json(path: str, data) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
        fh.write('\n')


def sha256_file(path: str) -> str:
    h = hashlib.sha256()
    with open(path, 'rb') as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()
