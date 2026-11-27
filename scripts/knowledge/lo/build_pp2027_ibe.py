#!/usr/bin/env python3
"""Parser eksperckich projektów podstaw programowych IBE PIB (22.10.2026) dla LO i technikum → pp2027.

Użycie:  python3 -I scripts/knowledge/lo/build_pp2027_ibe.py <repo_root>

UWAGA: to NIE jest projekt rozporządzenia MEN ani akt prawny – patrz knowledge/notes/lo-podstawy.md.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import annex  # noqa: E402
import build_2018_family as B  # noqa: E402
import structure as st  # noqa: E402

PARSER = "pdftotext -bbox (poppler) + parser v1 (scripts/knowledge/lo/build_pp2027_ibe.py)"
FOLDER = "knowledge/raw/lo/pp2027"
TEXTF = "knowledge/text/lo/pp2027"

R_FROM_II = [2, 3, 4]
GR_NOTE = ("Klasy orientacyjne – brak ramowego planu nauczania dla nowej podstawy; wg założeń IBE kl. I to „rok bazowy” "
           "(wspólny dla wszystkich), rozszerzenia od kl. II.")

# plik, subjectId, nazwa, poziom domyślny (gdy brak nagłówków ZAKRES …), klasy P, klasy R, uwaga
SUBJECTS = [
    ("LOiTECH_Jezyk_polski.pdf", "jezyk-polski", "Język polski", None, [1, 2, 3, 4], R_FROM_II, None),
    ("LOiTECH_Matematyka.pdf", "matematyka", "Matematyka", None, [1, 2, 3, 4], R_FROM_II, None),
    ("LOiTECH_Historia.pdf", "historia", "Historia", None, [1, 2, 3, 4], R_FROM_II, None),
    ("LOiTECH_Edukacja_obywatelska.pdf", "edukacja-obywatelska", "Edukacja obywatelska", None, [1, 2, 3, 4], R_FROM_II,
     "W projekcie IBE edukacja obywatelska ma zakres podstawowy i rozszerzony; brak projektu WOS (zakres rozszerzony EO zastępuje WOS)."),
    ("LOiTECH_Biologia.pdf", "biologia", "Biologia", None, [1, 2, 3], R_FROM_II, None),
    ("LOiTECH_Chemia.pdf", "chemia", "Chemia", None, [1, 2, 3], R_FROM_II, None),
    ("LOiTECH_Fizyka.pdf", "fizyka", "Fizyka", None, [1, 2, 3], R_FROM_II, None),
    ("LOiTECH_Geografia.pdf", "geografia", "Geografia", None, [1, 2, 3], R_FROM_II, None),
    ("LOiTECH_Informatyka.pdf", "informatyka", "Informatyka", None, [1, 2, 3], R_FROM_II, None),
    ("LOiTECH_Biznes_i_zarzadzanie.pdf", "biznes-i-zarzadzanie", "Biznes i zarządzanie", None, [1, 2], R_FROM_II, None),
    ("LOiTECH_Edukacja_dla_bezpieczenstwa.pdf", "edukacja-dla-bezpieczenstwa", "Edukacja dla bezpieczeństwa", "podstawowy", [1], R_FROM_II, None),
    ("LOiTECH_Etyka.pdf", "etyka", "Etyka", "podstawowy", [1, 2, 3, 4], R_FROM_II, None),
    ("LOiTECH_Jezyk_lacinski.pdf", "jezyk-lacinski", "Język łaciński", "podstawowy", [1, 2, 3, 4], R_FROM_II, None),
    ("LOiTECH_Filozofia_zakres_rozszerzony.pdf", "filozofia", "Filozofia", "rozszerzony", None, R_FROM_II, None),
    ("LOiTECH_Historia_muzyki.pdf", "historia-muzyki", "Historia muzyki", "rozszerzony", None, R_FROM_II, None),
    ("LOiTECH_Historia_sztuki_zakres_rozszerzony.pdf", "historia-sztuki", "Historia sztuki", "rozszerzony", None, R_FROM_II, None),
    ("LOiTECH_Historia_tanca.pdf", "historia-tanca", "Historia tańca", "rozszerzony", None, R_FROM_II, None),
    ("LOiTECH_Jezyk_lacinski_i_kultura_antyczna_zakres_rozszerzony.pdf", "jezyk-lacinski-i-kultura-antyczna",
     "Język łaciński i kultura antyczna", "rozszerzony", None, R_FROM_II, None),
    ("LOiTECH_Jezyk_mniejszosci_narodowej_lub_etnicznej.pdf", "jezyk-mniejszosci-narodowej-lub-etnicznej",
     "Język mniejszości narodowej lub etnicznej", None, [1, 2, 3, 4], R_FROM_II, None),
    ("LOiTECH_Jezyk_regionalny_jezyk_kaszubski.pdf", "jezyk-regionalny-kaszubski", "Język regionalny – język kaszubski",
     None, [1, 2, 3, 4], R_FROM_II, None),
    # przedmioty do wyboru dyrektora
    ("LOiTECH_do_wyboru_dyrektora_Analiza_i_modelowanie_danych.pdf", "analiza-i-modelowanie-danych", "Analiza i modelowanie danych", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Astronomia.pdf", "astronomia", "Astronomia", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Bezzalogowe_statki_powietrzne.pdf", "bezzalogowe-statki-powietrzne", "Bezzałogowe statki powietrzne", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Filozofia_zakres_podstawowy.pdf", "filozofia", "Filozofia", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Historia_sztuki_zakres_podst.pdf", "historia-sztuki", "Historia sztuki", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Jlac_i_kult_ant_zakres_podst.pdf", "jezyk-lacinski-i-kultura-antyczna", "Język łaciński i kultura antyczna", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Matematyka_wyzsza_WCAG_10.11.pdf", "matematyka-wyzsza", "Matematyka wyższa", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Muzyka.pdf", "muzyka", "Muzyka", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Sztuki_wizualne.pdf", "sztuki-wizualne", "Sztuki wizualne", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Technologie_przelomowe_WCAG.pdf", "technologie-przelomowe", "Technologie przełomowe", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Wiedza_o_mediach.pdf", "wiedza-o-mediach", "Wiedza o mediach", "podstawowy", R_FROM_II, None, "D"),
    ("LOiTECH_do_wyboru_dyrektora_Wstep_do_rozumowan_matem.pdf", "wstep-do-rozumowan-matematycznych", "Wstęp do rozumowań matematycznych", "podstawowy", R_FROM_II, None, "D"),
]
LANG = ("LOiTECH_Jezyk_obcy_nowozytny.pdf", "jezyk-obcy-nowozytny", "Język obcy nowożytny")
LANG_LEVELS = {"A1+": None, "A2": None, "A2+": None, "B1": None, "B2": None, "B2+": None}
LANG_NOTES = {
    "A1+": "Poziom oczekiwany na zakończenie nauki dla 2. języka rozpoczynanego w LO/technikum.",
    "A2": "Poziom oczekiwany dla 2. języka kontynuowanego ze szkoły podstawowej.",
    "B1": "Poziom oczekiwany dla 1. języka w zakresie podstawowym.",
    "B2": "Poziom oczekiwany dla 1. języka w zakresie rozszerzonym.",
    "B2+": "Poziom oczekiwany dla oddziałów/szkół dwujęzycznych.",
}

HEADING_STARTS = B.HEADING_STARTS + [r"^Wymagania szczegółowe dotyczące doświadczeń edukacyjnych",
                                    r"^Dzieła taneczne do omówienia podczas zajęć"]
DROP = B.DROP + [r"^Projekt podstawy programowej dla liceum ogólnokształcącego i technikum$"]
ROK_BAZOWY = re.compile(r"[–-]\s*rok\s+bazowy[;.,]?$")


def mark_rok_bazowy(items):
    n = 0
    for it in items:
        if ROK_BAZOWY.search(it["text"]):
            it["grades"] = [1]
            n += 1
        n += mark_rok_bazowy(it["items"])
    return n


def build(doc, i0, i1, level, force=None):
    lines = [l for l in doc.lines[i0:i1]]
    margin = sorted(l.x0 for l in lines)[min(5, len(lines) - 1)]
    hres = B.DEFAULT_HEADINGS + HEADING_STARTS
    paras = st.make_paragraphs(lines, center=doc.by_no[lines[0].page]["width"] / 2, drop=DROP, margin=margin,
                               hard_headings=B.DEFAULT_HEADINGS, break_before=B.BREAK_BEFORE + HEADING_STARTS)
    res = annex.build_subject(paras, level, heading_res=hres, force=force)
    res["pdfPages"] = (lines[0].page, lines[-1].page)
    res["coverage"] = annex.coverage([l for l in lines if not any(re.match(d, l.text.strip()) for d in DROP)], res)
    return res


def intro_text(doc, i0, i1):
    paras = st.make_paragraphs(doc.lines[i0:i1], drop=DROP)
    return "\n".join(p.raw for p in paras if p.raw and not re.match(r"^[A-ZĄĆĘŁŃÓŚŹŻ –]+$", p.raw))


def record(sid, name, level, variant, grades, res, fname, conditions, notes):
    rb = sum(mark_rok_bazowy(s["items"]) for s in res["sections"])
    for s in res["sections"]:
        if s.get("title") and ROK_BAZOWY.search(s["title"]):
            s["grades"] = [1]
            rb += 1
    n = list(notes)
    if rb:
        n.append("Działy/wymagania oznaczone w projekcie „– rok bazowy” (realizacja w kl. I) mają pole grades: [1].")
    if res["log"]:
        n.append("Parser scalił %d akapit(y/ów) niepasujące do numeracji (do weryfikacji)." % len(res["log"]))
    p0, p1 = res["pdfPages"]
    j = {
        "versionId": "pp2027",
        "school": "lo",
        "stage": "lo",
        "subjectId": sid,
        "subjectName": name,
        "level": level,
        "variant": variant,
        "grades": grades,
        "source": {
            "sourceId": "lo-pp2027-ibe-" + slug_for(fname),
            "act": "PROJEKT EKSPERCKI IBE PIB (22.10.2026) – nie jest aktem prawnym ani projektem rozporządzenia MEN",
            "textPath": "%s/%s" % (TEXTF, fname.replace(".pdf", ".txt")),
            "pages": "%d–%d" % (p0, p1) if p0 != p1 else str(p0),
        },
        "generalGoals": res["generalGoals"],
        "sections": res["sections"],
        "conditions": conditions,
        "extraction": {
            "method": PARSER,
            "confidence": "medium" if res["log"] else "high",
            "notes": " ".join(n),
            "includesBasicScope": None,
            "status": "projekt",
        },
    }
    parts = [sid] + ([level] if level else []) + ([variant.replace("+", "plus")] if variant else [])
    return ".".join(parts) + ".json", j


def slug_for(fname):
    import fetch_sources as F
    for subdir, f, slug, label in F.IBE_FILES:
        if f == fname:
            return slug
    return fname


def parse_subject(root, spec):
    fname, sid, name, deflevel, gP, gR, note = spec
    doc = annex.Doc(os.path.join(root, FOLDER, fname), footer_min_y=752.0)
    N = len(doc.lines)
    iP = doc.find(r"^ZAKRES PODSTAWOWY$")
    iR = doc.find(r"^ZAKRES ROZSZERZONY$")
    iW = doc.find(r"^Warunki i sposób realizacji$") or N
    iG = doc.find(r"^Cele kształcenia\s*[–-]\s*wymagania ogólne")
    first = min(x for x in (iP, iR, iG) if x is not None)
    intro = intro_text(doc, 0, first)
    wparas = st.make_paragraphs(doc.lines[iW + 1:N], drop=DROP) if iW < N else []
    conditions = st.paras_to_text(wparas) or None
    blocks = []
    if iP is not None and iR is not None:
        blocks = [("podstawowy", iP + 1, iR), ("rozszerzony", iR + 1, iW)]
    elif iP is not None:
        blocks = [("podstawowy", iP + 1, iW)]
    elif iR is not None:
        blocks = [("rozszerzony", iR + 1, iW)]
    else:
        blocks = [(deflevel, iG, iW)]
    out = []
    for level, a, b in blocks:
        res = build(doc, a, b, level)
        grades = gP if level == "podstawowy" else gR
        notes = []
        if intro:
            notes.append("Wstęp projektu: " + intro)
        if note == "D":
            notes.append("Przedmiot do wyboru dyrektora szkoły (wg projektu IBE: 2 godz., od kl. II).")
        elif note:
            notes.append(note)
        notes.append(GR_NOTE)
        if len(blocks) > 1:
            notes.append("„Warunki i sposób realizacji” wspólne dla obu zakresów – skopiowane do każdego pliku.")
        fn, j = record(sid, name, level, None, grades, res, fname, conditions, notes)
        out.append((fn, j, res))
    return out


def parse_lang(root):
    fname, sid, name = LANG
    doc = annex.Doc(os.path.join(root, FOLDER, fname), footer_min_y=752.0)
    N = len(doc.lines)
    iG = doc.find(r"^Cele kształcenia\s*[–-]\s*wymagania ogólne")
    iC = doc.find(r"^Treści nauczania\s*[–-]\s*wymagania szczegółowe", iG)
    iD = doc.find(r"^Wymagania szczegółowe dotyczące doświadczeń edukacyjnych", iC)
    iW = doc.find(r"^Warunki i sposób realizacji$", iC) or N
    pos = [(m.group(1), i) for i, l in enumerate(doc.lines[iC:iD], iC)
           for m in [re.match(r"^POZIOM (A1\+|A2\+?|B1|B2\+?)$", l.text.strip())] if m]
    intro = intro_text(doc, 0, iG)
    goals_res = build(doc, iG, iC, None)
    exp_res = build(doc, iD, iW, None, force="content") if iD else None
    wparas = st.make_paragraphs(doc.lines[iW + 1:N], drop=DROP)
    conditions = st.paras_to_text(wparas) or None
    out = []
    for k, (lev, i) in enumerate(pos):
        j_end = pos[k + 1][1] if k + 1 < len(pos) else iD
        res = build(doc, i + 1, j_end, None, force="content")
        # cele wspólne dla poziomów, doświadczenia edukacyjne wspólne – dołączone jako sekcja
        res["generalGoals"] = goals_res["generalGoals"]
        if exp_res:
            res["sections"] = res["sections"] + exp_res["sections"]
        res["pdfPages"] = (goals_res["pdfPages"][0], (exp_res or res)["pdfPages"][1])
        notes = ["Wariant = poziom biegłości (ESOKJ) z projektu IBE: POZIOM %s." % lev,
                 LANG_NOTES.get(lev, ""), "Cele kształcenia i wymagania dotyczące doświadczeń edukacyjnych są w projekcie "
                 "wspólne dla wszystkich poziomów – skopiowane do każdego pliku.",
                 "Wg projektu IBE wymagań języka obcego nie dzieli się na rok bazowy; zakres rozszerzony można rozpocząć od kl. I.",
                 "Wstęp projektu: " + intro]
        fn, j = record(sid, name, None, lev, [1, 2, 3, 4], res, fname, conditions, [x for x in notes if x])
        out.append((fn, j, res))
    return out


def main():
    root = os.path.abspath(sys.argv[1])
    outdir = os.path.join(root, "knowledge/structured/pp2027/lo")
    os.makedirs(outdir, exist_ok=True)
    produced = []
    for spec in SUBJECTS:
        produced += parse_subject(root, spec)
    produced += parse_lang(root)
    import fixes
    for fn, j, res in produced:
        if fixes.apply("pp2027", fn, j):
            for s_ in j["sections"]:
                mark_rok_bazowy(s_["items"])
        if j["subjectId"] in ("matematyka-wyzsza",):
            j["extraction"]["confidence"] = "medium"
            j["extraction"]["notes"] += (" Wzory z wielopoziomowego składu PDF (ułamki, granice, całki) mogą być "
                                         "zniekształcone (notacja ^{…}/_{…}) – wymagają ręcznej weryfikacji z PDF.")
        with open(os.path.join(outdir, fn), "w", encoding="utf-8") as f:
            json.dump(j, f, ensure_ascii=False, indent=2)
            f.write("\n")
        cov = res.get("coverage")
        n = sum(annex.count_items(s["items"]) for s in j["sections"])
        print("%-62s g=%2d s=%2d i=%3d log=%d words=%d missing=%d %s" % (fn, len(j["generalGoals"]), len(j["sections"]), n,
              len(res["log"]), cov[0], cov[1], cov[3][:5] if cov[1] > 15 else ""), file=sys.stderr)
    import lo_meta_2027 as M7
    M7.write_index(root, [(fn, j) for fn, j, _ in produced])


if __name__ == "__main__":
    main()
