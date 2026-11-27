"""Wspólne narzędzia do cięcia załącznika z podstawą (Dz.U.) na przedmioty/poziomy i budowy plików JSON."""
import re
import statistics

import pdfwords
import structure as st


def detect_gutter(page, lo=230, hi=390, header_max_y=66.0, ymin=None, ymax=None):
    """Znajduje pionową „rynnę” między dwiema kolumnami na stronie.

    score(x) = liczba wierszy ze słowami po obu stronach x i przerwą w x  –  2 × liczba wierszy, które x przecinają
    (z pominięciem wierszy przecinających cały zakres, np. wyśrodkowanych nagłówków). Wynik: środek plateau maksimum."""
    rows = pdfwords.group_lines(page, header_max_y)
    if ymin is not None:
        rows = [r for r in rows if r[0].y0 >= ymin - 2]
    if ymax is not None:
        rows = [r for r in rows if r[0].y0 <= ymax + 2]
    spans = []
    for row in rows:
        spans.append([(w.x0, w.x1) for w in row])
    scores = []
    for x in range(lo, hi):
        sc = 0
        for sp in spans:
            covered = any(a < x + 2 and b > x - 2 for a, b in sp)
            left = any(b <= x - 2 for a, b in sp)
            right = any(a >= x + 2 for a, b in sp)
            if covered:
                # wiersz przecinający całe okno (nagłówek, pełna szerokość) – neutralny
                if min(a for a, b in sp) < lo and max(b for a, b in sp) > hi:
                    continue
                sc -= 2
            elif left and right:
                sc += 1
        scores.append((x, sc))
    best = max(sc for x, sc in scores)
    if best < 3:
        return None
    runs, cur = [], []
    for x, sc in scores:
        if sc == best:
            cur.append(x)
        elif cur:
            runs.append(cur)
            cur = []
    if cur:
        runs.append(cur)
    run = max(runs, key=len)
    return (run[0] + run[-1]) / 2


class Doc:
    def __init__(self, pdf, first=None, last=None, header_max_y=66.0, footer_min_y=None):
        self.pdf = pdf
        self.header_max_y = header_max_y
        self.footer_min_y = footer_min_y
        self.pages = pdfwords.load_pages(pdf, first, last)
        self.by_no = {p["page"]: p for p in self.pages}
        self.lines = []
        for p in self.pages:
            self.lines.extend(pdfwords.page_lines(p, None, header_max_y, footer_min_y))
        self._gutters = {}

    def find(self, pattern, start=0, end=None, centered=None):
        rx = re.compile(pattern)
        end = len(self.lines) if end is None else end
        for i in range(start, end):
            l = self.lines[i]
            if rx.match(l.text.strip()):
                if centered is not None:
                    c = abs((l.x0 + l.x1) / 2 - self.by_no[l.page]["width"] / 2) < 25
                    if c != centered:
                        continue
                return i
        return None

    def gutter(self, pno, ymin=None, ymax=None):
        key = (pno, ymin, ymax)
        if key not in self._gutters:
            self._gutters[key] = detect_gutter(self.by_no[pno], header_max_y=self.header_max_y, ymin=ymin, ymax=ymax)
        return self._gutters[key]

    def two_col_lines(self, i0, i1):
        """Linie z podziałem na kolumny dla zakresu indeksów [i0, i1) linii jednokolumnowych."""
        a, b = self.lines[i0], self.lines[i1 - 1]
        out = []
        gs = {}
        for pno in range(a.page, b.page + 1):
            gs[pno] = self.gutter(pno, a.y0 if pno == a.page else None, b.y0 if pno == b.page else None)
        known = [g for g in gs.values() if g]
        for pno in range(a.page, b.page + 1):
            g = gs[pno]
            if not g:
                # najbliższa znana rynna
                cand = [(abs(q - pno), gs[q]) for q in gs if gs[q]]
                g = min(cand)[1] if cand else 318.0
            for l in pdfwords.page_lines(self.by_no[pno], g, self.header_max_y, self.footer_min_y):
                if (pno, l.y0) < (a.page, a.y0 - 1) or (pno, l.y0) > (b.page, b.y0 + 1):
                    continue
                out.append(l)
        return out


def streams(doc, i0, i1, two_col=None):
    """Zwraca dict poziom→lista linii. two_col = (start_idx, end_idx) obszaru dwukolumnowego (lub None)."""
    if not two_col:
        return {None: doc.lines[i0:i1]}
    t0, t1 = two_col
    before = doc.lines[i0:t0]
    after = doc.lines[t1:i1]
    mid = doc.two_col_lines(t0, t1)
    P = before + [l for l in mid if l.col in ("S", "L")] + after
    R = before + [l for l in mid if l.col in ("S", "R")] + after
    return {"podstawowy": P, "rozszerzony": R}


def split_parts(paras):
    """Dzieli akapity na części: pre / goals / content / conditions."""
    parts = {"pre": [], "goals": [], "content": [], "conditions": []}
    cur = "pre"
    for p in paras:
        t = (p.raw or "").strip()
        if st.GOALS_HDR.match(t):
            cur = "goals"
            continue
        if st.CONTENT_HDR.match(t):
            cur = "content"
            continue
        if st.COND_HDR.match(t):
            cur = "conditions"
            continue
        parts[cur].append(p)
    return parts


SCOPE_P = re.compile(r"^Zakres podstawowy\.")
SCOPE_R = re.compile(r"^(?:[IVX]+(?:\s*\+\s*[IVX]+)+\.\s*)?Zakres rozszerzony\.")


def scope_filter(paras, level):
    """Dla przedmiotów z akapitami „Zakres podstawowy./Zakres rozszerzony.” w obrębie działów."""
    out = []
    scope = None
    for p in paras:
        raw = (p.raw or "").strip()
        if SCOPE_P.match(raw):
            scope = "podstawowy"
        elif SCOPE_R.match(raw):
            scope = "rozszerzony"
        elif p.kind == "R":
            scope = None
        if scope is None or scope == level:
            out.append(p)
    return out


EDITORIAL_FOOTNOTE = re.compile(r"^[⁰¹²³⁴⁵⁶⁷⁸⁹]+⁾\s*(?:Zmiany (?:tekstu jednolitego|wymienionego)|Minister Edukacji kieruje)")


def build_subject(paras, level=None, scoped=False, heading_res=(), force=None):
    paras = [p for p in paras if not EDITORIAL_FOOTNOTE.match((p.raw or "").strip())]
    parts = split_parts(paras)
    if force:
        parts = {"pre": [], "goals": [], "content": [], "conditions": []}
        parts[force] = list(paras)
    content = parts["content"]
    if scoped:
        content = scope_filter(content, level)
    groot, glog = st.build_tree(parts["goals"], heading_res)
    croot, clog = st.build_tree(content, heading_res)
    return {
        "pre": parts["pre"],
        "generalGoals": st.goals_json(groot),
        "sections": st.sections_json(croot),
        "conditions": st.paras_to_text(parts["conditions"]) or None,
        "log": glog + clog,
        "pages": (paras[0].page, paras[-1].lines[-1].page) if paras else None,
    }


def count_items(items):
    n = 0
    for it in items:
        n += 1 + count_items(it.get("items", []))
    return n


# ----------------------------------------------------------------------------------------------------------------------
# Tabele z oznaczeniami „X” (edukacja obywatelska, edukacja zdrowotna 2025): cele / umiejętności

HDR_TOKENS = {"Cele", "Umiejętności", "1", "2", "3", "4", "5", "6"}


def _clusters(xs, gap=12.0):
    xs = sorted(xs)
    out = [[xs[0]]] if xs else []
    for x in xs[1:]:
        if x - out[-1][-1] > gap:
            out.append([x])
        else:
            out[-1].append(x)
    return [sum(c) / len(c) for c in out]


def _header_digit_rows(lines):
    rows = []
    for l in lines:
        ds = [w for w in l.words if re.fullmatch(r"[1-9]", w.t) and w.x0 > 200]
        if len(ds) >= 4 and not any(w.t == "X" for w in l.words):
            xs = [w.x0 for w in ds]
            if xs == sorted(xs):
                rows.append(min(xs))
    return rows


def strip_table_marks(lines, xcut=None):
    """Usuwa z linii znaczniki X oraz nagłówki kolumn tabeli (Cele/Umiejętności/cyfry) leżące na prawo od xcut.
    Każdy znacznik X przypisywany jest do najbliższej (w poziomie) cyfry w wierszu nagłówka „Cele” oraz w wierszu
    „Umiejętności” bieżącej tabeli (cyfry bywają wyśrodkowane nad 1 lub 2 fizycznymi kolumnami – reguła najbliższej
    cyfry daje poprawne przypisanie w obu przypadkach). Wynik: (linie, info); linia.marks = {"cele": [...], "umiejetnosci": [...]}."""
    if xcut is None:
        hr = _header_digit_rows(lines)
        xcut = (min(hr) - 8.0) if hr else 305.0
    out = []
    header_rows = []
    n_marked = 0
    for l in lines:
        keep = [w for w in l.words if not (w.x0 > xcut and (w.t in HDR_TOKENS or w.t in {"7", "8", "X"}))]
        digits = [(int(w.t), (w.x0 + w.x1) / 2) for w in l.words if w.x0 > xcut and re.fullmatch(r"[1-9]", w.t)]
        xmarks = [(w.x0 + w.x1) / 2 for w in l.words if w.x0 > xcut and w.t == "X"]
        if len(digits) >= 4 and not xmarks:
            header_rows.append(digits)
        if not keep:
            continue
        nl = pdfwords.Line(l.page, keep, l.col)
        if xmarks and len(header_rows) >= 2:
            cel_row, um_row = header_rows[-2], header_rows[-1]
            near = lambda row, x: min(row, key=lambda d: abs(d[1] - x))[0]
            nl.marks = {"cele": sorted({near(cel_row, x) for x in xmarks}),
                        "umiejetnosci": sorted({near(um_row, x) for x in xmarks})}
            n_marked += 1
        out.append(nl)
    return out, {"headerRows": len(header_rows), "markedLines": n_marked, "xcut": xcut}


# ----------------------------------------------------------------------------------------------------------------------
# Kontrola kompletności: porównanie multizbioru słów ze źródła i z wyniku

TOKEN_RE = re.compile(r"[0-9A-Za-zÀ-žĄĆĘŁŃÓŚŹŻąćęłńóśźżÀ-ÿ]+")


def _tokens(text):
    return [t.lower() for t in TOKEN_RE.findall(text or "")]


def json_text(res):
    parts = []

    def walk(items):
        for it in items:
            parts.append(it.get("label") or "")
            parts.append(it.get("text") or "")
            walk(it.get("items", []))
    for g in res["generalGoals"]:
        parts += [g.get("code") or "", g.get("title") or "", g.get("text") or ""]
    for s in res["sections"]:
        parts += [s.get("code") or "", s.get("title") or "", s.get("intro") or ""]
        walk(s["items"])
    parts.append(res.get("conditions") or "")
    for p in res.get("pre", []):
        parts.append(p.raw or "")
    return "\n".join(parts)


def coverage(lines, res):
    from collections import Counter
    # usuwamy dzielenie wyrazów, by tokeny były porównywalne
    src_text = st.join_lines([l.text for l in lines])
    src = Counter(_tokens(src_text))
    out = Counter(_tokens(json_text(res)))
    missing = src - out
    extra = out - src
    return sum(src.values()), sum(missing.values()), sum(extra.values()), missing.most_common(12), extra.most_common(8)
