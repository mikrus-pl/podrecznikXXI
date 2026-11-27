"""Składanie linii w akapity, rozpoznawanie oficjalnych oznaczeń (I., 1., 1), a), –) i budowa drzewa wymagań
zgodnego z formatem knowledge/README.md (generalGoals / sections / items).
"""
import re

ROMAN_RE = re.compile(r"^(?:Dział\s+)?([IVXL]{1,8})\.(?:\s+(\S.*))?$")
ARABIC_RE = re.compile(r"^(\d{1,2})\.\s+(\S.*)$")
ARABIC_ALONE_RE = re.compile(r"^(\d{1,2})\.$")
PAREN_RE = re.compile(r"^(\d{1,2}[a-z]?)\)\s*(\S.*)?$")
LETTER_RE = re.compile(r"^([a-z])\)\s*(\S.*)?$")
DASH_RE = re.compile(r"^[–•▪−]\s+(\S.*)$")

RANK = {"R": 0, "A": 1, "P": 2, "L": 3, "D": 4}

GOALS_HDR = re.compile(r"^Cele kształcenia\s*[–-]\s*wymagania ogólne(?:\s*\(zakres (?:podstawowy|rozszerzony)\))?\.?$")
CONTENT_HDR = re.compile(r"^Treści (?:nauczania|kształcenia)\s*[–-]\s*wymagania szczegółowe(?: dotyczące wiedzy(?: i umiejętności)?)?"
                         r"(?:\s*\(zakres (?:podstawowy|rozszerzony)\))?\.?$|^Wymagania szczegółowe dotyczące wiedzy i umiejętności$")
COND_HDR = re.compile(r"^Warunki i sposób realizacji\.?$")


def roman_to_int(s):
    vals = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100}
    total, prev = 0, 0
    for ch in reversed(s):
        v = vals[ch]
        total = total - v if v < prev else total + v
        prev = max(prev, v)
    return total


def join_lines(texts):
    out = ""
    for t in texts:
        t = t.strip()
        if not t:
            continue
        if not out:
            out = t
            continue
        if re.search(r"[A-Za-zÀ-žĄĆĘŁŃÓŚŹŻąćęłńóśźż]-$", out):
            if t.startswith("-"):
                out = out + t[1:]            # „wyobrażeniowo-” + „-twórczymi” → wyobrażeniowo-twórczymi
            elif re.match(r"[a-ząćęłńóśźż]", t):
                out = out[:-1] + t           # dzielenie wyrazu
            else:
                out = out + t                # np. „PRL-” + „u”? (rzadkie) – zostaw łącznik
        else:
            out = out + " " + t
    out = re.sub(r"\s+", " ", out)
    out = re.sub(r"\(\s+", "(", out)
    out = re.sub(r"\s+\)", ")", out)
    out = re.sub(r"\s+([,;:.])(?=\s|$)", r"\1", out)
    return out.strip()


class Para:
    def __init__(self, lines, kind=None, label=None, num=None, text=None, centered=False):
        self.lines = lines
        self.kind = kind
        self.label = label
        self.num = num
        self.text = text
        self.centered = centered
        self.scope = None

    @property
    def page(self):
        return self.lines[0].page if self.lines else None

    def __repr__(self):
        return "<P %s %s %r>" % (self.kind, self.label, (self.text or "")[:70])


COMBINED_RE = re.compile(r"^([IVXL]{1,8}(?:\s*\+\s*[IVXL]{1,8})+)\.\s*(\S.*)$")


def classify(text):
    """Zwraca (kind, label, num, rest) dla początku akapitu."""
    m = COMBINED_RE.match(text)
    if m:
        parts = re.split(r"\s*\+\s*", m.group(1))
        return "R", m.group(1) + ".", roman_to_int(parts[-1]) + 0.5, m.group(2)
    m = ROMAN_RE.match(text)
    if m and m.group(1):
        lab = m.group(1)
        pre = "Dział " if text.startswith("Dział") else ""
        return "R", pre + lab + ".", roman_to_int(lab), (m.group(2) or "")
    m = ARABIC_RE.match(text) or ARABIC_ALONE_RE.match(text)
    if m:
        return "A", m.group(1) + ".", int(m.group(1)), (m.group(2) if m.lastindex and m.lastindex >= 2 else "") or ""
    m = PAREN_RE.match(text)
    if m:
        n = m.group(1)
        num = int(re.match(r"\d+", n).group(0))
        return "P", n + ")", num if n.isdigit() else num + 0.5, (m.group(2) or "")
    m = LETTER_RE.match(text)
    if m:
        return "L", m.group(1) + ")", ord(m.group(1)) - 96, (m.group(2) or "")
    m = DASH_RE.match(text)
    if m:
        return "D", "–", None, m.group(1)
    return None, None, None, text


def is_centered(line, center, margin_x):
    mid = (line.x0 + line.x1) / 2
    return abs(mid - center) < 22 and line.x0 > margin_x + 40


def make_paragraphs(lines, center=297.6, hard_headings=(), drop=(), margin=None, break_before=()):
    """Dzieli strumień linii na akapity.

    hard_headings – regexy linii, które zawsze są osobnym akapitem (nagłówki bez oznaczeń)."""
    paras = []
    cur = []
    prev = None
    prev_mid = False
    # typowa lewa krawędź (margines) per strona
    margins = {}
    rights = {}
    xcount = {}
    for l in lines:
        margins[l.page] = margin if margin is not None else min(margins.get(l.page, 999), l.x0)
        rights[(l.page, l.col)] = max(rights.get((l.page, l.col), 0), l.x1)
        k = (l.page, l.col, int(round(l.x0)))
        xcount[k] = xcount.get(k, 0) + 1

    def shared_x0(l):
        r = int(round(l.x0))
        return sum(xcount.get((l.page, l.col, r + d), 0) for d in (-1, 0, 1)) >= 3

    def flush():
        if cur:
            paras.append(cur[:])
            cur.clear()

    for l in lines:
        t = l.text.strip()
        if not t or any(re.match(d, t) for d in drop):
            continue
        mg = margins.get(l.page, 70)
        rt = rights.get((l.page, l.col), 520)
        lgap, rgap = l.x0 - mg, rt - l.x1
        centered = (is_centered(l, center, mg) and not re.search(r"[;,]$", t) and l.col == "S"
                    and lgap > 25 and rgap > 12 and abs(lgap - rgap) < 32 and not shared_x0(l))
        l_mid = abs((l.x0 + l.x1) / 2 - center) < 22 and l.x0 > mg + 15
        kind = classify(t)[0]
        hard = any(re.match(h, t) for h in hard_headings) or GOALS_HDR.match(t) or CONTENT_HDR.match(t) or COND_HDR.match(t)
        new = False
        head = False          # czy linia jest (częścią) wyśrodkowanego nagłówka
        if prev is None or not cur:
            new = True
            head = centered
        else:
            pt = prev.text.strip()
            prev_end = bool(re.search(r"[.;:!?]$", pt))
            same_page_gap = prev.page == l.page and (l.y0 - prev.y1) > 0.9 * max(prev.h, 8)
            prev_head = getattr(prev, "_centered", False)
            prev_w = prev.x1 - prev.x0
            col_w = rights.get((prev.page, prev.col), 520) - mg
            if hard or kind or any(re.match(h, t) for h in break_before):
                new = True
                head = centered
            elif same_page_gap:
                new = True
                head = centered
            elif getattr(prev, "_hard", False) and not (re.match(r"[a-ząćęłńóśźż(]", t) and prev.page == l.page
                                                         and (l.y0 - prev.y1) < 0.9 * max(prev.h, 8)):
                new = True
                head = centered
            elif cur and classify(cur[0].text.strip())[0] in ("P", "L", "A") and l.x0 < cur[0].x0 + 4 \
                    and (prev.page == l.page or (len(cur) > 1 and cur[1].x0 > cur[0].x0 + 8)):
                new = True       # powrót do kolumny oznaczeń bez nowego oznaczenia = nowy akapit (wcięcie wiszące)
            elif centered and (prev_head or prev_mid):
                # ciąg dalszy wieloliniowego nagłówka albo kolejny krótki nagłówek
                if prev_head and prev_w < 0.55 * col_w:
                    new = True
                head = True
            elif centered and prev_end:
                new = True
                head = True
            elif prev_head and not centered:
                new = True
            elif (prev.col == l.col and prev.x1 < rights.get((prev.page, prev.col), 520) - 120
                  and not (cur and l.x0 > cur[0].x0 + 8)
                  and not re.search(r"[,;:\-–(]$|\b(i|oraz|w|z|na|do|lub|a|o|u|od|po|przez|dla|ze|we)$", pt)
                  and re.match(r"[A-ZĄĆĘŁŃÓŚŹŻ]", t) and not pt.endswith(("r.", "w.", "np.", "tzw.", "m.in.", "itp.", "itd."))):
                new = True       # krótka linia bez kontynuacji + wielka litera = koniec akapitu/nagłówka
        if new:
            flush()
        l._centered = head
        l._hard = bool(hard)
        cur.append(l)
        prev = l
        prev_mid = l_mid
    flush()

    out = []
    for pl in paras:
        texts = [x.text for x in pl]
        full = join_lines(texts)
        kind, label, num, rest = classify(full)
        p = Para(pl, kind, label, num, rest if kind else full, centered=getattr(pl[0], "_centered", False))
        p.raw = full
        mk = [x.marks for x in pl if getattr(x, "marks", None)]
        p.marks = None
        if mk:
            p.marks = {"cele": sorted({c for m in mk for c in m["cele"]}),
                       "umiejetnosci": sorted({c for m in mk for c in m["umiejetnosci"]})}
        out.append(p)
    return out


class Node:
    def __init__(self, kind, label, num, text, rank, para=None):
        self.kind, self.label, self.num, self.text, self.rank = kind, label, num, text, rank
        self.children = []
        self.notes = []
        self.para = para
        self.group = False

    def __repr__(self):
        return "<N %s %s %r %d>" % (self.kind, self.label, self.text[:40], len(self.children))


def build_tree(paras, heading_res=()):
    """Buduje drzewo z akapitów. Zwraca (root, log)."""
    root = Node("ROOT", None, None, "", -1)
    stack = [root]
    log = []
    for p in paras:
        if p.kind:
            r = RANK[p.kind]
            j = len(stack) - 1
            while stack[j].rank >= r:
                j -= 1
            parent = stack[j]
            sibs = [c for c in parent.children if c.kind == p.kind and not c.group]
            ok = True
            if p.kind not in ("D", "R"):
                if sibs and sibs[-1].num is not None:
                    last = sibs[-1].num
                    ok = (p.num == int(last) + 1
                          or (isinstance(p.num, float) and int(p.num) == int(last))
                          or (isinstance(last, float) and p.num == int(last) + 1))
                else:
                    ok = p.num == 1
            elif p.kind == "R" and sibs and sibs[-1].num is not None:
                ok = (p.num == int(sibs[-1].num) + 1 or p.num == 1 or isinstance(p.num, float))
            if not ok:
                # nie pasuje do numeracji – traktuj jako kontynuację tekstu
                tgt = stack[-1]
                if tgt is root:
                    n = Node(None, None, None, p.raw, 0.5, p)
                    root.children.append(n)
                else:
                    tgt.text = (tgt.text + " " + p.raw).strip()
                log.append("seq-merge: %r" % p.raw[:80])
                continue
            del stack[j + 1:]
            n = Node(p.kind, p.label, p.num, p.text, r, p)
            parent.children.append(n)
            stack.append(n)
        else:
            txt = p.text
            is_heading = p.centered or any(re.match(h, txt) for h in heading_res)
            while len(stack) > 1 and getattr(stack[-1], "note", False):
                stack.pop()
            top = stack[-1]
            if is_heading:
                # nienumerowany nagłówek
                heads = [k for k, x in enumerate(stack) if x.group and x.kind is None and getattr(x, "heading", False)]
                n = Node(None, None, None, txt, -0.5, p)
                n.group = True
                n.heading = True
                ph = stack[heads[-1]] if heads else None
                if ph is not None and not ph.children and "\n" not in ph.text and len(ph.text) < 80 \
                        and not ph.text.rstrip().endswith("."):
                    par = stack[heads[-1]]
                    n.rank = par.rank + 0.25
                    del stack[heads[-1] + 1:]
                    par.children.append(n)
                elif heads and stack[heads[-1]].rank > -0.5:
                    k = heads[-1]
                    par = stack[k - 1]
                    n.rank = stack[k].rank
                    del stack[k:]
                    par.children.append(n)
                else:
                    del stack[1:]
                    root.children.append(n)
                stack.append(n)
                continue
            if top is root:
                n = Node(None, None, None, txt, 0.5, p)
                n.group = True
                root.children.append(n)
                stack.append(n)
                continue
            open_head = top.kind in ("R", None) or (top.kind == "A" and not re.search(r"[;.]$", top.text.strip()))
            if re.match(r"^Wymagania (?:do wyboru|fakultatywne)", txt) and txt.endswith(":"):
                # grupa wymagań do wyboru – na poziomie bezpośrednio pod działem
                ps = [i for i, x in enumerate(stack) if x.kind == "P"]
                if ps:
                    k = ps[-1] - 1          # rodzic najgłębszej listy punktów 1), 2)…
                    rank = stack[ps[-1]].rank - 0.5
                else:
                    k = max([i for i, x in enumerate(stack) if x.kind == "R" or getattr(x, "heading", False)] or [0])
                    rank = stack[k].rank + 0.5
                n = Node(None, None, None, txt, rank, p)
                n.group = True
                del stack[k + 1:]
                stack[-1].children.append(n)
                stack.append(n)
            elif not top.children and not open_head and txt.endswith(":"):
                # „Raz w trakcie etapu edukacyjnego uczeń:” po zamkniętym punkcie listy – nowa grupa (rodzeństwo)
                n = Node(None, None, None, txt, top.rank - 0.5, p)
                n.group = True
                j = len(stack) - 1
                while stack[j].rank >= n.rank:
                    j -= 1
                del stack[j + 1:]
                stack[-1].children.append(n)
                stack.append(n)
            elif not top.children and not open_head:
                lx = top.para.lines[0].x0 if (top.para is not None and top.para.lines) else None
                px = p.lines[0].x0 if p.lines else None
                if lx is not None and px is not None and px <= lx + 4:
                    n = Node(None, None, None, txt, top.rank, p)
                    n.group = True
                    n.note = True
                    j = len(stack) - 1
                    while stack[j].rank >= n.rank:
                        j -= 1
                    del stack[j + 1:]
                    stack[-1].children.append(n)
                    stack.append(n)
                else:
                    top.text = top.text + " " + txt
            elif not top.children and (top.kind in ("R", "A", None) or not txt.endswith(":")):
                top.text = top.text + "\n" + txt
            elif txt.endswith(":"):
                n = Node(None, None, None, txt, (top.children[-1].rank - 0.5) if top.children else (top.rank - 0.5), p)
                n.group = True
                # grupa jest rodzeństwem ostatniego elementu
                j = len(stack) - 1
                while stack[j].rank >= n.rank:
                    j -= 1
                del stack[j + 1:]
                stack[-1].children.append(n)
                stack.append(n)
            else:
                last = top
                while last.children:
                    last = last.children[-1]
                lx = last.para.lines[0].x0 if (last.para is not None and last.para.lines) else None
                px = p.lines[0].x0 if p.lines else None
                if (lx is not None and px is not None and px <= lx + 4 and last.kind is not None) or getattr(last, "note", False):
                    # osobny akapit (nie kontynuacja) po liście – zapisz jako element bez oznaczenia
                    n = Node(None, None, None, txt, last.rank, p)
                    n.group = True
                    n.note = True
                    j = len(stack) - 1
                    while stack[j].rank >= n.rank:
                        j -= 1
                    del stack[j + 1:]
                    stack[-1].children.append(n)
                    stack.append(n)
                else:
                    # kontynuacja tekstu ostatniego elementu
                    last.text = last.text + " " + txt
    return root, log


TRAIL_UCZEN = re.compile(r"^(.*?)[\s]*((?:Zakres (?:podstawowy|rozszerzony)\.\s*)?Uczeń(?: spełnia wymagania[^:]*)?:)$", re.S)


def split_title(text):
    """Dzieli tekst nagłówka na (title, intro)."""
    text = text.strip()
    first, _, rest = text.partition("\n")
    rest = rest.strip()
    m2 = re.match(r"^(.*?[.)])\s+(Uczeń\b.*)$", first, re.S)
    if m2 and not TRAIL_UCZEN.match(first):
        title, intro = m2.group(1), m2.group(2)
        if rest:
            intro = intro + "\n" + rest
        return re.sub(r"\.$", "", title.strip()), intro
    m = TRAIL_UCZEN.match(first)
    if m and not m.group(1).strip():
        return None, text
    if m and m.group(1):
        title, intro = m.group(1), m.group(2)
        if rest:
            intro = intro + "\n" + rest
    elif first.startswith("Uczeń"):
        title, intro = None, text
        return title, intro
    else:
        title, intro = first, rest or None
    if title:
        title = re.sub(r"\.$", "", title.strip())
    return title, intro


def code_part(node):
    if node.label is None:
        return None
    lab = node.label
    lab = re.sub(r"^Dział\s+", "", lab)
    lab = re.sub(r"\s*\+\s*", "+", lab)
    return lab.rstrip(".)").strip()


def item_json(node, prefix, gcount):
    part = code_part(node)
    if part is None:
        gcount[prefix] = gcount.get(prefix, 0) + 1
        part = "G%d" % gcount[prefix]
    elif node.kind == "D":
        key = ("t", prefix)
        gcount[key] = gcount.get(key, 0) + 1
        part = "t%d" % gcount[key]
    code = part if not prefix else prefix + "." + part
    out = {
        "code": code,
        "label": node.label,
        "text": node.text.strip(),
        "items": [item_json(c, code, gcount) for c in node.children],
    }
    marks = getattr(node.para, "marks", None) if node.para is not None else None
    if marks:
        out["goalRefs"] = marks
    return out


def render_node_text(node, depth=0):
    lines = []
    for c in node.children:
        lab = (c.label + " ") if c.label else ""
        lines.append(lab + c.text.strip())
        sub = render_node_text(c, depth + 1)
        if sub:
            lines.append(sub)
    return "\n".join(lines)


def goals_json(root):
    out = []
    gcount = {}
    scount = 0
    nodes = list(root.children)
    # „Przedmiot … realizuje następujące cele kształcenia:” + 1. … 2. … → wstęp + osobne cele
    if nodes and nodes[0].label is None and nodes[0].children and all(c.kind in ("A", "R") for c in nodes[0].children):
        head = nodes[0]
        intro = Node(None, None, None, head.text, 0.5, head.para)
        nodes = [intro] + list(head.children) + nodes[1:]
    for n in nodes:
        part = code_part(n)
        if part is None:
            scount += 1
        text = n.text.strip()
        children_text = render_node_text(n)
        t_title, t_intro = split_title(text)
        if t_title is None:
            title, body = None, "\n".join(x for x in [text, children_text] if x)
        elif t_intro or n.children:
            title = t_title
            body = "\n".join(x for x in [t_intro or "", children_text] if x)
        else:
            title = t_title
            body = text
        g = {"code": part, "title": title, "text": body}
        if n.children:
            if part is None:
                scount += 1
            g["items"] = [item_json(c, part or ("S%d" % scount), gcount) for c in n.children]
        out.append(g)
    return out


def sections_json(root):
    secs = []
    gcount = {}
    scount = 0
    for n in root.children:
        part = code_part(n)
        if part is None:
            if n.children:
                scount += 1
            part_code = "S%d" % scount if n.children else None
        else:
            part_code = part
        title, intro = split_title(n.text)
        if part is None and not n.children:
            secs.append({"code": None, "title": None, "intro": n.text.strip(), "items": []})
            continue
        secs.append({
            "code": part_code,
            "title": title,
            "intro": intro,
            "items": [item_json(c, part_code, gcount) for c in n.children],
        })
    return secs


def paras_to_text(paras):
    out = []
    for p in paras:
        out.append(((p.label + " ") if p.label else "") + p.text)
    return "\n".join(out)
