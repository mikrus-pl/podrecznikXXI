#!/usr/bin/env python3
"""Parser podstawy programowej LO w brzmieniu z rozporządzenia MEN z 30.01.2018 (Dz.U. 2018 poz. 467) i aktów
zmieniających (Dz.U. 2024 poz. 1019, 2025 poz. 382, 2025 poz. 1035, 2026 poz. 947).

Użycie:
  python3 -I scripts/knowledge/lo/build_2018_family.py <repo_root> <job> [--debug SUBJECT] [--dry]

job: pp2024 | pp2025 | pp2026
Wynik: knowledge/structured/<wersja>/lo/<przedmiot>[.<poziom>][.<wariant>].json
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import annex  # noqa: E402
import structure as st  # noqa: E402

PARSER = "pdftotext -bbox (poppler) + parser v1 (scripts/knowledge/lo/build_2018_family.py)"

DROP = [r"^ZAKRES PODSTAWOWY( I ROZSZERZONY)?$", r"^ZAKRES ROZSZERZONY$",
        r"^ZAKRES PODSTAWOWY ZAKRES ROZSZERZONY$"]

BREAK_BEFORE = [r"^Zakres (?:podstawowy|rozszerzony)\.", r"^[IVX]+(?:\s*\+\s*[IVX]+)+\.\s*Zakres rozszerzony",
                r"^Wymagania (?:do wyboru|fakultatywne)", r"^Pytanie wiodące:"]
DEFAULT_HEADINGS = [r"^Lektur[ay] (?:obowiązkow[ae]|uzupełniając[ae])\s*:?$", r"^Lektury\s*:$"]
# nagłówki-akapity (wieloliniowe): wymuszają nowy akapit i są traktowane jako nienumerowany nagłówek sekcji
HEADING_STARTS = [r"^Realizacja celów kształcenia", r"^Z uwagi na cele kształcenia",
                  r"^Ze względu na cele (?:edukacji|wychowania|kształcenia)",
                  r"^Wymagania szczegółowe dotyczące działań obywatelskich",
                  r"^W ramach zajęć [a-ząćęłńóśźż ]+ uczniowie zdobywają (?:unikalne )?doświadczenia"]
BREAK_BEFORE = BREAK_BEFORE + HEADING_STARTS

# Specyfikacja przedmiotów załącznika nr 1 (LO i technikum) w brzmieniu Dz.U. 2024 poz. 1019.
# blocks: (regex nagłówka bloku, poziom/poziomy, wariant, tryb)
ANNEX1_2024 = [
    dict(sid="jezyk-polski", name="Język polski", head=r"^JĘZYK POLSKI$",
         headings=[r"^Lektura obowiązkowa$", r"^Lektury uzupełniające$", r"^Przykładowe lektury uzupełniające$",
                   r"^Utwory (?:do|z) [XVI]+ w\.", r"^Proponowane dzieła teatralne i filmowe:$",
                   r"^Teksty proponowane do samokształcenia:$"],
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY I ROZSZERZONY$", levels=["podstawowy", "rozszerzony"], mode="2col",
                      two_col=(r"^ZAKRES PODSTAWOWY ZAKRES ROZSZERZONY$", r"^Lektury uzupełniające$"))]),
    dict(sid="jezyk-obcy-nowozytny", name="Język obcy nowożytny", head=r"^JĘZYK OBCY NOWOŻYTNY$", shared_conditions=True,
         blocks=[dict(hdr=r"^Podstawa programowa – wariant III\.1\.P\.?$", levels=["podstawowy"], variant="III.1.P"),
                 dict(hdr=r"^Podstawa programowa – wariant III\.1\.R\.?$", levels=["rozszerzony"], variant="III.1.R"),
                 dict(hdr=r"^Podstawa programowa – wariant III\.DJ\.?$", levels=[None], variant="III.DJ"),
                 dict(hdr=r"^Podstawa programowa – wariant III\.2\.0\.?$", levels=[None], variant="III.2.0",
                      sid="drugi-jezyk-obcy", name="Drugi język obcy nowożytny"),
                 dict(hdr=r"^Podstawa programowa – wariant III\.2\.?$", levels=[None], variant="III.2",
                      sid="drugi-jezyk-obcy", name="Drugi język obcy nowożytny")]),
    dict(sid="jezyk-lacinski", name="Język łaciński", head=r"^JĘZYK ŁACIŃSKI$", shared_conditions=True,
         blocks=[dict(hdr=r"^Wariant – nauka języka od podstaw$", levels=["podstawowy"], variant="od-podstaw"),
                 dict(hdr=r"^Wariant – kontynuacja ze szkoły podstawowej$", levels=["podstawowy"], variant="kontynuacja")]),
    dict(sid="filozofia", name="Filozofia", head=r"^FILOZOFIA$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"]),
                 dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="jezyk-lacinski-i-kultura-antyczna", shared_conditions=True, name="Język łaciński i kultura antyczna",
         head=r"^JĘZYK ŁACIŃSKI I KULTURA ANTYCZNA$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"]),
                 dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="muzyka", name="Muzyka", head=r"^MUZYKA$", blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"])]),
    dict(sid="historia-muzyki", name="Historia muzyki", head=r"^HISTORIA MUZYKI$",
         blocks=[dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="historia-tanca", name="Historia tańca", head=r"^HISTORIA TAŃCA$",
         blocks=[dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="plastyka", name="Plastyka", head=r"^PLASTYKA$", blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"])]),
    dict(sid="historia-sztuki", name="Historia sztuki", head=r"^HISTORIA SZTUKI$",
         blocks=[dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="historia", name="Historia", head=r"^HISTORIA$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY I ROZSZERZONY$", levels=["podstawowy", "rozszerzony"], mode="2col",
                      two_col=(r"^ZAKRES PODSTAWOWY ZAKRES ROZSZERZONY$", r"^Warunki i sposób realizacji$"))]),
    dict(sid="wiedza-o-spoleczenstwie", name="Wiedza o społeczeństwie", head=r"^WIEDZA O SPOŁECZEŃSTWIE$",
         blocks=[dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="geografia", shared_conditions=True, name="Geografia", head=r"^GEOGRAFIA$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"]),
                 dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="biznes-i-zarzadzanie", shared_conditions=True, name="Biznes i zarządzanie", head=r"^BIZNES I ZARZĄDZANIE$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"]),
                 dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="biologia", name="Biologia", head=r"^BIOLOGIA$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"]),
                 dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="chemia", name="Chemia", head=r"^CHEMIA$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"]),
                 dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="fizyka", name="Fizyka", head=r"^FIZYKA$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"]),
                 dict(hdr=r"^ZAKRES ROZSZERZONY$", levels=["rozszerzony"])]),
    dict(sid="matematyka", name="Matematyka", head=r"^MATEMATYKA$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY I ROZSZERZONY$", levels=["podstawowy", "rozszerzony"], mode="scoped")]),
    dict(sid="informatyka", name="Informatyka", head=r"^INFORMATYKA$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY I ROZSZERZONY$", levels=["podstawowy", "rozszerzony"], mode="scoped")]),
    dict(sid="wychowanie-fizyczne", name="Wychowanie fizyczne", head=r"^WYCHOWANIE FIZYCZNE$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"])]),
    dict(sid="edukacja-dla-bezpieczenstwa", name="Edukacja dla bezpieczeństwa", head=r"^EDUKACJA DLA BEZPIECZEŃSTWA$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"])]),
    dict(sid="wychowanie-do-zycia-w-rodzinie", name="Wychowanie do życia w rodzinie",
         head=r"^WYCHOWANIE DO ŻYCIA W RODZINIE$", blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"])]),
    dict(sid="etyka", name="Etyka", head=r"^ETYKA$", blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"])]),
    dict(sid="jezyk-mniejszosci-narodowej-lub-etnicznej", name="Język mniejszości narodowej lub etnicznej",
         head=r"^JĘZYK MNIEJSZOŚCI NARODOWEJ LUB ETNICZNEJ$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY I ROZSZERZONY$", levels=["podstawowy", "rozszerzony"], mode="2col",
                      two_col=(r"^ZAKRES PODSTAWOWY ZAKRES ROZSZERZONY$", r"^Warunki i sposób realizacji$"))]),
    dict(sid="jezyk-regionalny-kaszubski", name="Język regionalny – język kaszubski",
         head=r"^JĘZYK REGIONALNY – JĘZYK KASZUBSKI$", headings=[r"^Lista lektur$", r"^Proza:$", r"^Dramat:$"],
         heading_starts=[r"^Poezja – wybór wierszy", r"^Przekłady: ", r"^Inne propozycje literackie"],
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY I ROZSZERZONY$", levels=["podstawowy", "rozszerzony"], mode="2col",
                      two_col=(r"^ZAKRES PODSTAWOWY ZAKRES ROZSZERZONY$", r"^Lista lektur$"))]),
]
ANNEX1_END = r"^PODSTAWA PROGRAMOWA KSZTAŁCENIA OGÓLNEGO DLA BRANŻOWEJ SZKOŁY II STOPNIA$"

# Załącznik nr 5 do rozporządzenia (= zał. nr 4 do Dz.U. 2024 poz. 1019) – HiT dla rozpoczynających naukę przed 1.09.2024
ANNEX5_HIT = [
    dict(sid="historia-i-terazniejszosc", name="Historia i teraźniejszość", head=r"^HISTORIA I TERAŹNIEJSZOŚĆ$",
         blocks=[dict(hdr=r"^ZAKRES PODSTAWOWY$", levels=["podstawowy"])]),
]


def locate(doc, specs, start, end):
    """Zwraca listę bloków: (spec, block, i0, i1)."""
    heads = []
    pos = start
    for sp in specs:
        i = doc.find(sp["head"], pos, end, centered=True)
        if i is None:
            raise SystemExit("Nie znaleziono nagłówka %s" % sp["head"])
        heads.append(i)
        pos = i + 1
    out = []
    for k, sp in enumerate(specs):
        s0 = heads[k]
        s1 = heads[k + 1] if k + 1 < len(heads) else end
        bpos = []
        p = s0
        for b in sp["blocks"]:
            i = doc.find(b["hdr"], p, s1)
            if i is None:
                raise SystemExit("Brak bloku %s w %s" % (b["hdr"], sp["sid"]))
            bpos.append(i)
            p = i + 1
        for j, b in enumerate(sp["blocks"]):
            i0 = bpos[j]
            i1 = bpos[j + 1] if j + 1 < len(bpos) else s1
            out.append((sp, b, i0, i1))
    return out


def block_streams(doc, b, i0, i1):
    mode = b.get("mode")
    if mode == "2col":
        a = doc.find(b["two_col"][0], i0, i1)
        z = doc.find(b["two_col"][1], a + 1, i1) or i1
        return annex.streams(doc, i0 + 1, i1, (a, z))
    lines = doc.lines[i0 + 1:i1]
    return {lv: lines for lv in b["levels"]}


def file_name(sid, level, variant):
    parts = [sid]
    if level:
        parts.append(level)
    if variant:
        parts.append(variant)
    return ".".join(parts) + ".json"


def parse_specs(doc, specs, start, end, debug=None):
    results = []
    for sp, b, i0, i1 in locate(doc, specs, start, end):
        sid = b.get("sid", sp["sid"])
        name = b.get("name", sp["name"])
        strs = block_streams(doc, b, i0, i1)
        for level in b["levels"]:
            lines = strs.get(level) if level in strs else strs.get(None)
            margin = sorted(l.x0 for l in doc.lines[i0:i1])[min(5, i1 - i0 - 1)]
            hres = list(sp.get("headings", ())) + DEFAULT_HEADINGS
            hs = list(sp.get("heading_starts", ()))
            paras = st.make_paragraphs(lines, center=doc.by_no[lines[0].page]["width"] / 2, drop=DROP, margin=margin,
                                       hard_headings=hres, break_before=BREAK_BEFORE + hs)
            res = annex.build_subject(paras, level, scoped=b.get("mode") == "scoped", heading_res=hres + HEADING_STARTS + hs)
            res.update(sid=sid, name=name, level=level, variant=b.get("variant"), spec=sp, block=b,
                       pdfPages=(lines[0].page, lines[-1].page))
            res["coverage"] = annex.coverage([l for l in lines if not any(re.match(d, l.text.strip()) for d in DROP)], res)
            if debug and debug in (sid, "ALL"):
                print("=" * 100)
                print(sid, level, b.get("variant"), "pages", res["pdfPages"])
                for p in paras:
                    print("   [%s %s] %s%s" % (p.kind or "-", p.label or "", "C " if p.centered else "", (p.raw or "")[:150]))
                for l in res["log"]:
                    print("   LOG", l)
            results.append(res)
    # wspólne „Warunki i sposób realizacji” dla wariantów (języki obce, język łaciński)
    by_spec = {}
    for r in results:
        by_spec.setdefault(r["spec"]["sid"], []).append(r)
    for sid, rs in by_spec.items():
        if rs[0]["spec"].get("shared_conditions"):
            cond = next((r["conditions"] for r in reversed(rs) if r["conditions"]), None)
            for r in rs:
                if not r["conditions"]:
                    r["conditions"] = cond
                    r["sharedConditions"] = True
    return results


def write_json(root, version, rec):
    path = os.path.join(root, "knowledge/structured", version, "lo", rec["file"])
    with open(path, "w", encoding="utf-8") as f:
        json.dump(rec["json"], f, ensure_ascii=False, indent=2)
        f.write("\n")
    return path


# ----------------------------------------------------------------------------------------------------------------------
# Składanie rekordów JSON zgodnych z knowledge/README.md

STANDALONE_R = {"biologia", "chemia", "fizyka", "filozofia", "jezyk-lacinski-i-kultura-antyczna",
                "jezyk-obcy-nowozytny", "wiedza-o-spoleczenstwie", "historia-muzyki", "historia-tanca",
                "historia-sztuki"}


def r_note(sid, level):
    if level != "rozszerzony":
        return None, None
    if sid in STANDALONE_R:
        return False, ("Zakres rozszerzony jest w akcie samodzielną, pełną listą wymagań (nie odsyła do zakresu "
                       "podstawowego) – plik zawiera komplet wymagań R w brzmieniu aktu.")
    return True, ("Zakres rozszerzony w akcie OBEJMUJE zakres podstawowy przez odesłanie („spełnia wymagania określone "
                  "dla zakresu podstawowego, a ponadto:”) – plik zawiera wymagania R dokładnie tak jak w akcie (odesłanie "
                  "+ wymagania dodatkowe); pełny zakres R = plik .podstawowy.json + ten plik.")


def to_record(res, version, source, grades, extra_notes=None, confidence=None):
    sid, level, variant = res["sid"], res["level"], res["variant"]
    inc, note = r_note(sid, level)
    notes = []
    if note:
        notes.append(note)
    if res.get("sharedConditions"):
        notes.append("„Warunki i sposób realizacji” są w akcie wspólne dla wszystkich wariantów/poziomów przedmiotu – "
                     "skopiowano je do każdego pliku.")
    pre = [p.raw for p in res["pre"] if p.raw and not re.match(r"^(Podstawa programowa – wariant|Wariant –)", p.raw)]
    if pre:
        notes.append("Opis w akcie przed celami kształcenia: " + " ".join(pre))
    if res["log"]:
        notes.append("Parser scalił %d akapit(y/ów) niepasujące do numeracji (do weryfikacji)." % len(res["log"]))
    if extra_notes:
        notes.append(extra_notes)
    conf = confidence or ("high" if not res["log"] else "medium")
    p0, p1 = res["pdfPages"]
    rec = {
        "versionId": version,
        "school": "lo",
        "stage": "lo",
        "subjectId": sid,
        "subjectName": res["name"],
        "level": level,
        "variant": variant,
        "grades": grades,
        "source": {
            "sourceId": source["sourceId"],
            "act": source["act"],
            "textPath": source["textPath"],
            "pages": "%d–%d" % (p0, p1) if p0 != p1 else str(p0),
        },
        "generalGoals": res["generalGoals"],
        "sections": res["sections"],
        "conditions": res["conditions"],
        "extraction": {
            "method": PARSER,
            "confidence": conf,
            "notes": " ".join(notes) if notes else "",
            "includesBasicScope": inc,
        },
    }
    return {"file": file_name(sid, level, variant), "json": rec}
