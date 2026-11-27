#!/usr/bin/env python3
"""Generuje knowledge/structured/pp2024…pp2026/lo/*.json (podstawa LO z rozporządzenia z 2018 r. i zmian).

Użycie:  python3 -I scripts/knowledge/lo/run_lo.py <repo_root> [pp2024 pp2025 pp2026]

pp2027 (projekty IBE) – patrz build_pp2027_ibe.py.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import annex  # noqa: E402
import build_2018_family as B  # noqa: E402
import fixes  # noqa: E402
import lo_meta as M  # noqa: E402
import structure as st  # noqa: E402


def write(root, version, rec):
    d = os.path.join(root, "knowledge/structured", version, "lo")
    os.makedirs(d, exist_ok=True)
    path = os.path.join(d, rec["file"])
    fixes.apply(version, rec["file"], rec["json"])
    with open(path, "w", encoding="utf-8") as f:
        json.dump(rec["json"], f, ensure_ascii=False, indent=2)
        f.write("\n")
    return path


def strip_quotes(paras):
    """Usuwa cudzysłowy otwierające/zamykające cytowane brzmienie w akcie zmieniającym („…”;)."""
    if paras:
        p = paras[-1]
        for attr in ("raw", "text"):
            v = getattr(p, attr)
            if v:
                v = re.sub(r"”\s*[;.,]?\s*$", "", v.rstrip())
                setattr(p, attr, v)
    for p in paras[:1]:
        for attr in ("raw", "text"):
            v = getattr(p, attr)
            if v and v.startswith("„"):
                setattr(p, attr, v[1:])
    return paras


def parse_block(doc, i0, i1, sid, name, level, tables=False, headings=(), drop_extra=(), variant=None):
    lines = doc.lines[i0 + 1:i1]
    if tables:
        lines, info = annex.strip_table_marks(lines)
    margin = sorted(l.x0 for l in lines)[min(5, len(lines) - 1)]
    hres = list(headings) + B.DEFAULT_HEADINGS
    drop = B.DROP + [r"^„?ZAKRES PODSTAWOWY$"] + list(drop_extra)
    paras = st.make_paragraphs(lines, center=doc.by_no[lines[0].page]["width"] / 2, drop=drop, margin=margin,
                               hard_headings=hres, break_before=B.BREAK_BEFORE)
    strip_quotes(paras)
    res = annex.build_subject(paras, level, heading_res=hres + B.HEADING_STARTS)
    res.update(sid=sid, name=name, level=level, variant=variant, pdfPages=(lines[0].page, lines[-1].page))
    res["coverage"] = annex.coverage([l for l in lines if not any(re.match(d, l.text.strip()) for d in drop)], res)
    return res


def find_after(doc, pattern, start=0, end=None, centered=None):
    i = doc.find(pattern, start, end, centered=centered)
    if i is None:
        raise SystemExit("Nie znaleziono: %s" % pattern)
    return i


# ----------------------------------------------------------------------------------------------------------------------

def run_pp2024(root):
    src = M.SOURCES["2024/1019"]
    doc = annex.Doc(os.path.join(root, src["rawPath"]))
    end = find_after(doc, B.ANNEX1_END)
    out = []
    results = B.parse_specs(doc, B.ANNEX1_2024, 0, end)
    # HiT – zał. nr 5 (w Dz.U. 2024 poz. 1019 jako załącznik nr 4)
    hit_head = find_after(doc, r"^HISTORIA I TERAŹNIEJSZOŚĆ$", end, centered=True)
    results += B.parse_specs(doc, B.ANNEX5_HIT, hit_head - 1, len(doc.lines))
    for res in results:
        key = (res["sid"], res["level"], res["variant"])
        meta = M.subject_meta("pp2024", *key)
        source = dict(sourceId=src["id"], act=meta.get("act", M.ACT_2024), textPath=src["textPath"])
        rec = B.to_record(res, "pp2024", source, meta["grades"], meta.get("note"), meta.get("confidence"))
        out.append((rec, res))
        write(root, "pp2024", rec)
    return out


def run_pp2025(root):
    out = []
    # Dz.U. 2025 poz. 382 – edukacja obywatelska, edukacja zdrowotna
    src = M.SOURCES["2025/382"]
    doc = annex.Doc(os.path.join(root, src["rawPath"]))
    i_eo = find_after(doc, r"^„?EDUKACJA OBYWATELSKA$", centered=True)
    i_eo_end = find_after(doc, r"^7\)\s+w części zatytułowanej „WYCHOWANIE FIZYCZNE", i_eo)
    i_ez = find_after(doc, r"^„?EDUKACJA ZDROWOTNA$", i_eo_end, centered=True)
    i_ez_end = find_after(doc, r"^§ 2\. 1\. Podstawę programową", i_ez)
    eo = parse_block(doc, i_eo, i_eo_end, "edukacja-obywatelska", "Edukacja obywatelska", "podstawowy", tables=True)
    ez = parse_block(doc, i_ez, i_ez_end, "edukacja-zdrowotna", "Edukacja zdrowotna", "podstawowy", tables=True)
    # Dz.U. 2025 poz. 1035 – wychowanie fizyczne (nowe brzmienie) + zmiana tabeli powiązań EZ
    src2 = M.SOURCES["2025/1035"]
    doc2 = annex.Doc(os.path.join(root, src2["rawPath"]))
    i_wf_cmd = find_after(doc2, r"^b\)\s*część zatytułowana „WYCHOWANIE FIZYCZNE ZAKRES PODSTAWOWY”")
    i_wf = find_after(doc2, r"^„?WYCHOWANIE FIZYCZNE$", i_wf_cmd, centered=True)
    i_wf_end = find_after(doc2, r"^c\)\s*w części zatytułowanej „EDUKACJA ZDROWOTNA”", i_wf)
    wf = parse_block(doc2, i_wf, i_wf_end, "wychowanie-fizyczne", "Wychowanie fizyczne", "podstawowy", tables=True)
    i_pw = find_after(doc2, r"^„?Powiązanie podstawy programowej kształcenia ogólnego w zakresie przedmiotu edukacja", i_wf_end)
    i_pw_end = find_after(doc2, r"^2\)\s*w załączniku nr 3", i_pw)
    new_tab = "\n".join(l.text for l in doc2.lines[i_pw:i_pw_end]).strip()
    new_tab = re.sub(r"^„", "", re.sub(r"”;\s*$", "", new_tab))
    if ez["conditions"]:
        k = ez["conditions"].find("Powiązanie podstawy programowej kształcenia ogólnego w zakresie przedmiotu edukacja zdrowotna")
        if k >= 0:
            ez["conditions"] = ez["conditions"][:k] + new_tab + "\n"
            ez["patched"] = True
    for res, src_ in ((eo, src), (ez, src), (wf, src2)):
        key = (res["sid"], res["level"], res["variant"])
        meta = M.subject_meta("pp2025", *key)
        source = dict(sourceId=src_["id"], act=meta["act"], textPath=src_["textPath"])
        extra = meta.get("note")
        if res.get("patched"):
            extra = (extra + " " if extra else "") + ("Tabela „Powiązanie podstawy programowej…” w „Warunkach i sposobie "
                     "realizacji” w brzmieniu nadanym przez Dz.U. 2025 poz. 1035 (tekst tabeli wklejony liniami z PDF).")
        rec = B.to_record(res, "pp2025", source, meta["grades"], extra, meta.get("confidence"))
        out.append((rec, res))
        write(root, "pp2025", rec)
    return out


def run_pp2026(root):
    out = []
    src = M.SOURCES["2026/947"]
    doc = annex.Doc(os.path.join(root, src["rawPath"]))
    i_ez = find_after(doc, r"^„?EDUKACJA ZDROWOTNA$", centered=True)
    i_ez_end = find_after(doc, r"^6\)\s+po części zatytułowanej „EDUKACJA ZDROWOTNA ZAKRES PODSTAWOWY”", i_ez)
    i_zs = find_after(doc, r"^„?EDUKACJA ZDROWOTNA – ZDROWIE SEKSUALNE$", i_ez_end, centered=True)
    i_zs_end = find_after(doc, r"^§ 2\. Podstawę programową", i_zs)
    ez = parse_block(doc, i_ez, i_ez_end, "edukacja-zdrowotna", "Edukacja zdrowotna", "podstawowy")
    zs = parse_block(doc, i_zs, i_zs_end, "edukacja-zdrowotna-zdrowie-seksualne", "Edukacja zdrowotna – zdrowie seksualne",
                     "podstawowy", headings=[r"^W (?:pierwszym|drugim|trzecim) roku nauczania uczeń:$"])
    for res in (ez, zs):
        key = (res["sid"], res["level"], res["variant"])
        meta = M.subject_meta("pp2026", *key)
        source = dict(sourceId=src["id"], act=meta["act"], textPath=src["textPath"])
        rec = B.to_record(res, "pp2026", source, meta["grades"], meta.get("note"), meta.get("confidence"))
        out.append((rec, res))
        write(root, "pp2026", rec)
    return out


def main():
    root = os.path.abspath(sys.argv[1])
    versions = sys.argv[2:] or ["pp2024", "pp2025", "pp2026"]
    produced = {}
    for v in versions:
        produced[v] = {"pp2024": run_pp2024, "pp2025": run_pp2025, "pp2026": run_pp2026}[v](root)
        for rec, res in produced[v]:
            j = rec["json"]
            n = sum(annex.count_items(s["items"]) for s in j["sections"])
            cov = res.get("coverage")
            print("%-8s %-58s g=%2d s=%2d i=%3d log=%d words=%d missing=%d extra=%d %s" % (v, rec["file"], len(j["generalGoals"]),
                  len(j["sections"]), n, len(res["log"]), cov[0], cov[1], cov[2], cov[3][:6] if cov[1] else ""), file=sys.stderr)
    M.write_indexes(root, {v: [r for r, _ in produced[v]] for v in produced})


if __name__ == "__main__":
    main()
