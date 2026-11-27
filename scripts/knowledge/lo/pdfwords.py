"""Ekstrakcja słów z PDF (pdftotext -bbox) i składanie ich w linie z obsługą indeksów górnych/dolnych
oraz podziału na dwie kolumny (tabele „ZAKRES PODSTAWOWY | ZAKRES ROZSZERZONY”).

Moduł bez zależności zewnętrznych (tylko stdlib + poppler `pdftotext`).
"""
import html
import re
import statistics
import subprocess

WORD_RE = re.compile(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', re.S)
PAGE_RE = re.compile(r'<page width="([\d.]+)" height="([\d.]+)">(.*?)</page>', re.S)

SUP = {"0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
       "+": "⁺", "-": "⁻", "−": "⁻", "–": "⁻", "=": "⁼", "(": "⁽", ")": "⁾", "n": "ⁿ", "i": "ⁱ"}
SUB = {"0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉",
       "+": "₊", "-": "₋", "−": "₋", "=": "₌", "(": "₍", ")": "₎"}

# Znaki matematyczne z bloku U+1D400–U+1D7FF bywają w PDF zdublowane (np. „𝑥𝑥” zamiast „𝑥”).
MATH_DUP_RE = re.compile(r"([\U0001D400-\U0001D7FF])\1")
MATH_ALNUM_RE = re.compile(r"[\U0001D400-\U0001D7FF]")


def _math_plain(ch):
    """Zamiana kursywy matematycznej (𝑥, 𝑛, 𝐴…) na zwykłe litery łacińskie/greckie."""
    import unicodedata
    name = unicodedata.name(ch, "")
    m = re.match(r"MATHEMATICAL (?:[A-Z\- ]*?)(CAPITAL|SMALL) ([A-Z]+)$", name)
    if not m:
        return ch
    case, letter = m.groups()
    if len(letter) == 1:
        return letter if case == "CAPITAL" else letter.lower()
    try:
        return unicodedata.lookup("GREEK %s LETTER %s" % (case, letter))
    except KeyError:
        return ch


def clean_math(text):
    text = MATH_DUP_RE.sub(r"\1", text)
    return MATH_ALNUM_RE.sub(lambda m: _math_plain(m.group(0)), text)


class Word:
    __slots__ = ("x0", "y0", "x1", "y1", "t", "kind")

    def __init__(self, x0, y0, x1, y1, t):
        self.x0, self.y0, self.x1, self.y1, self.t = x0, y0, x1, y1, t
        self.kind = "n"

    @property
    def h(self):
        return self.y1 - self.y0


class Line:
    __slots__ = ("page", "x0", "x1", "y0", "y1", "text", "words", "col", "h", "_centered", "_hard", "marks")

    def __init__(self, page, words, col=None):
        self.page = page
        self.words = words
        self.x0 = min(w.x0 for w in words)
        self.x1 = max(w.x1 for w in words)
        main = [w for w in words if w.kind == "n"] or words
        self.y0 = statistics.median(w.y0 for w in main)
        self.y1 = statistics.median(w.y1 for w in main)
        self.h = self.y1 - self.y0
        self.col = col
        self.text = render(words)
        self.marks = None

    def __repr__(self):
        return "<L p%d x%.0f y%.0f %s %r>" % (self.page, self.x0, self.y0, self.col, self.text[:60])


def load_pages(pdf, first=None, last=None):
    cmd = ["pdftotext", "-bbox", "-enc", "UTF-8"]
    if first:
        cmd += ["-f", str(first)]
    if last:
        cmd += ["-l", str(last)]
    cmd += [pdf, "-"]
    out = subprocess.run(cmd, check=True, capture_output=True).stdout.decode("utf-8", "replace")
    pages = []
    pno = first or 1
    for pm in PAGE_RE.finditer(out):
        w, h, body = float(pm.group(1)), float(pm.group(2)), pm.group(3)
        words = []
        for m in WORD_RE.finditer(body):
            t = html.unescape(m.group(5)).replace("﻿", "").replace("­", "")
            if not t.strip():
                continue
            words.append(Word(float(m.group(1)), float(m.group(2)), float(m.group(3)), float(m.group(4)), t))
        pages.append({"page": pno, "width": w, "height": h, "words": words})
        pno += 1
    return pages


def _dominant_height(words):
    hs = sorted(round(w.h, 0) for w in words)
    best, cnt = hs[len(hs) // 2], 0
    for h in set(hs):
        c = sum(1 for x in hs if abs(x - h) <= 1)
        if c > cnt or (c == cnt and h > best):
            best, cnt = h, c
    return best


def _mark_scripts(words):
    """Oznacza indeksy górne (s) i dolne (b) w obrębie jednej linii (względem dominującej wysokości słów)."""
    if len(words) < 2:
        return
    dom = _dominant_height(words)
    main = [w for w in words if abs(w.h - dom) <= 0.15 * dom]
    if not main:
        return
    base = statistics.median(w.y1 for w in main)
    top = statistics.median(w.y0 for w in main)
    mh = base - top
    for w in words:
        if w.h >= 0.8 * dom:
            continue
        if w.y1 < base - 0.18 * mh:
            w.kind = "s"
        elif w.y0 > top + 0.18 * mh:
            w.kind = "b"


def _script_text(run, kind):
    raw = "".join(w.t for w in run)
    table = SUP if kind == "s" else SUB
    if all(c in table for c in raw):
        return "".join(table[c] for c in raw)
    return ("^{%s}" if kind == "s" else "_{%s}") % clean_math(raw)


def render(words):
    out = ""
    prev = None
    i = 0
    while i < len(words):
        w = words[i]
        if w.kind in ("s", "b"):
            j = i
            while j + 1 < len(words) and words[j + 1].kind == w.kind and words[j + 1].x0 - words[j].x1 < 2.5:
                j += 1
            seg = _script_text(words[i:j + 1], w.kind)
            gap = w.x0 - prev.x1 if prev is not None else 99
            out += seg if gap < 1.5 else (" " + seg if out else seg)
            prev = words[j]
            i = j + 1
            continue
        if prev is None:
            out = w.t
        else:
            gap = w.x0 - prev.x1
            glue = gap < 0.6 or (prev.kind in ("s", "b") and gap < 1.2 and re.match(r"[,.;:)]", w.t))
            out += w.t if glue else " " + w.t
        prev = w
        i += 1
    return clean_math(out)


def group_lines(page, header_max_y=66.0, footer_min_y=None):
    """Grupuje słowa strony w linie (po pionowym nakładaniu się)."""
    words = [w for w in page["words"] if w.y1 > header_max_y and (footer_min_y is None or w.y0 < footer_min_y)]
    words.sort(key=lambda w: (w.y0 + w.y1) / 2)
    rows = []
    for w in words:
        placed = False
        for row in reversed(rows[-4:]):
            ry0 = statistics.median(x.y0 for x in row)
            ry1 = statistics.median(x.y1 for x in row)
            ov = min(ry1, w.y1) - max(ry0, w.y0)
            if ov > 0.45 * min(ry1 - ry0, w.h):
                row.append(w)
                placed = True
                break
        if not placed:
            rows.append([w])
    for row in rows:
        row.sort(key=lambda w: w.x0)
        _mark_scripts(row)
    rows.sort(key=lambda r: statistics.median(w.y0 for w in r if w.kind == "n") if any(w.kind == "n" for w in r) else r[0].y0)
    return rows


def split_segments(row, min_gap):
    """Dzieli wiersz słów na segmenty rozdzielone dużą przerwą poziomą."""
    segs = [[row[0]]]
    for w in row[1:]:
        if w.x0 - segs[-1][-1].x1 > min_gap:
            segs.append([w])
        else:
            segs[-1].append(w)
    return segs


def page_lines(page, gutter=None, header_max_y=66.0, footer_min_y=None, center=None):
    """Zwraca linie strony. Gdy podano `gutter`, linie są przypisywane do kolumn: L (lewa), R (prawa),
    S (pełna szerokość / wyśrodkowany nagłówek nad obiema kolumnami)."""
    rows = group_lines(page, header_max_y, footer_min_y)
    if center is None:
        center = page["width"] / 2
    lines = []
    for row in rows:
        if gutter is None:
            lines.append(Line(page["page"], row, "S"))
            continue
        if any(w.x0 < gutter - 2 and w.x1 > gutter + 2 for w in row):
            lines.append(Line(page["page"], row, "S"))
            continue
        left = [w for w in row if w.x1 <= gutter + 2]
        right = [w for w in row if w.x0 >= gutter - 2 and w not in left]
        if left and right:
            gap = min(w.x0 for w in right) - max(w.x1 for w in left)
            if gap < 6.0:
                lines.append(Line(page["page"], row, "S"))
            else:
                lines.append(Line(page["page"], left, "L"))
                lines.append(Line(page["page"], right, "R"))
        elif left:
            x0 = min(w.x0 for w in left)
            x1 = max(w.x1 for w in left)
            if abs((x0 + x1) / 2 - center) < 25 and x0 > center - 170:
                lines.append(Line(page["page"], left, "S"))
            else:
                lines.append(Line(page["page"], left, "L"))
        else:
            lines.append(Line(page["page"], right, "R"))
    return lines
