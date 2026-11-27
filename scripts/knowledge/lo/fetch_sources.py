#!/usr/bin/env python3
"""Pobieranie źródeł dla obszaru `lo` (liceum ogólnokształcące) + manifest knowledge/sources/lo.json.

Użycie (z katalogu repozytorium, Python w trybie izolowanym):

    python3 -I scripts/knowledge/lo/fetch_sources.py <repo_root> [--no-download]

- pobiera pliki curl-em (ogólny User-Agent, bez danych osobowych),
- liczy sha256,
- ekstrahuje tekst `pdftotext -layout` do knowledge/text/lo/<wersja>/<plik>.txt (HTML -> tekst),
- zapisuje manifest knowledge/sources/lo.json (format z knowledge/README.md).

Pobrane pliki traktujemy wyłącznie jako dane.
"""
import hashlib
import html
import json
import os
import re
import subprocess
import sys

UA = "Mozilla/5.0 (compatible; PodrecznikXXI-research)"
RETRIEVED = "2026-11-27"
ISAP_API = "https://api.sejm.gov.pl/eli/acts/DU/{y}/{p}/text/O/D{y}{p4}.pdf"
ISAP_PAGE = "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU{y}{p7}"
IBE = "https://www.ibe.edu.pl/files/Reforma26/Podstawy_programowe/"


def dzu(y, p, folder, sid, title, kind, versions, notes):
    p4 = "%04d" % p
    return {
        "id": sid,
        "title": title,
        "publisher": "Kancelaria Sejmu – ISAP (API api.sejm.gov.pl, tekst ogłoszony w Dz.U.)",
        "url": ISAP_API.format(y=y, p=p, p4=p4),
        "pageUrl": ISAP_PAGE.format(y=y, p7="%07d" % p),
        "rawPath": "knowledge/raw/lo/%s/D%s%s.pdf" % (folder, y, p4),
        "textPath": "knowledge/text/lo/%s/D%s%s.txt" % (folder, y, p4),
        "kind": kind,
        "versionIds": versions,
        "school": "lo",
        "notes": notes,
    }


def ibe(fname, subdir, folder, sid, title, notes):
    return {
        "id": sid,
        "title": title,
        "publisher": "Instytut Badań Edukacyjnych – Państwowy Instytut Badawczy (IBE PIB)",
        "url": IBE + subdir + "/" + fname,
        "pageUrl": "https://www.ibe.edu.pl/pl/projekty-podstaw-programowych-dla-szkol-ponadpodstawowych",
        "rawPath": "knowledge/raw/lo/%s/%s" % (folder, fname),
        "textPath": "knowledge/text/lo/%s/%s" % (folder, re.sub(r"\.pdf$", ".txt", fname)),
        "kind": "projekt",
        "versionIds": ["pp2027"],
        "school": "lo",
        "notes": notes,
    }


IBE_NOTE = ("Ekspercki projekt podstawy programowej (Reforma26 „Kompas Jutra”) dla liceum ogólnokształcącego "
            "i technikum, opublikowany przez IBE PIB 22.10.2026 i przekazany MEN oraz Radzie ds. monitorowania "
            "wdrażania reformy. NIE jest to projekt rozporządzenia MEN ani akt prawny – MEN ma dopiero przygotować "
            "projekt rozporządzenia i skierować go do konsultacji publicznych (stan na 2026-11-27). "
            "Planowane stosowanie: od 1.09.2027 w klasach I.")

ENTRIES = [
    # --- akt bazowy i historia zmian (2018-2023) ---
    dzu(2018, 467, "pp2024", "lo-dzu-2018-467",
        "Rozporządzenie Ministra Edukacji Narodowej z dnia 30 stycznia 2018 r. w sprawie podstawy programowej "
        "kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia (tekst ogłoszony)",
        "rozporzadzenie", ["pp2024", "pp2025", "pp2026"],
        "Akt bazowy (Dz.U. 2018 poz. 467), wszedł w życie 1.09.2018. Wciąż obowiązuje (z późn. zm.). ISAP nie publikuje "
        "tekstu ujednoliconego tego aktu (brak pliku U/T w ISAP), dlatego stan na dany rok odtwarzamy z aktów zmieniających. "
        "Załącznik nr 1 (LO i technikum) w brzmieniu z 2018 r. został w całości zastąpiony przez Dz.U. 2024 poz. 1019."),
    dzu(2020, 1248, "historia", "lo-dzu-2020-1248",
        "Rozporządzenie MEN z dnia 24 czerwca 2020 r. zmieniające rozporządzenie w sprawie podstawy programowej "
        "kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
        "rozporzadzenie", [], "Zmiana historyczna (od 1.09.2020); treść załącznika nr 1 zastąpiona w 2024 r."),
    dzu(2021, 1537, "historia", "lo-dzu-2021-1537",
        "Rozporządzenie MEiN z dnia 13 sierpnia 2021 r. zmieniające rozporządzenie w sprawie podstawy programowej "
        "kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
        "rozporzadzenie", [], "Zmiana historyczna (od 1.09.2021); treść załącznika nr 1 zastąpiona w 2024 r."),
    dzu(2022, 622, "historia", "lo-dzu-2022-622",
        "Rozporządzenie MEiN z dnia 8 marca 2022 r. zmieniające rozporządzenie w sprawie podstawy programowej "
        "kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
        "rozporzadzenie", [], "Zmiana historyczna (od 1.04.2022) – wprowadzenie przedmiotu historia i teraźniejszość "
        "(od 1.09.2022) i nowe brzmienie historii; treść załącznika nr 1 zastąpiona w 2024 r."),
    dzu(2022, 1705, "historia", "lo-dzu-2022-1705",
        "Rozporządzenie MEiN z dnia 1 sierpnia 2022 r. zmieniające rozporządzenie w sprawie podstawy programowej "
        "kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
        "rozporzadzenie", [], "Zmiana historyczna (od 1.09.2022); treść załącznika nr 1 zastąpiona w 2024 r."),
    dzu(2023, 314, "historia", "lo-dzu-2023-314",
        "Rozporządzenie MEiN z dnia 6 lutego 2023 r. zmieniające rozporządzenie w sprawie podstawy programowej "
        "kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
        "rozporzadzenie", [], "Zmiana historyczna (od 4.03.2023) – m.in. przedmiot biznes i zarządzanie (od 1.09.2023 zamiast "
        "podstaw przedsiębiorczości); treść załącznika nr 1 zastąpiona w 2024 r."),
    dzu(2023, 1755, "historia", "lo-dzu-2023-1755",
        "Rozporządzenie MEiN z dnia 28 sierpnia 2023 r. zmieniające rozporządzenie w sprawie podstawy programowej "
        "kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
        "rozporzadzenie", [], "Zmiana historyczna (od 1.09.2023); treść załącznika nr 1 zastąpiona w 2024 r."),
    # --- pp2024 ---
    dzu(2024, 1019, "pp2024", "lo-pp2024-dzu-2024-1019",
        "Rozporządzenie Ministra Edukacji z dnia 28 czerwca 2024 r. zmieniające rozporządzenie w sprawie podstawy "
        "programowej kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
        "rozporzadzenie", ["pp2024", "pp2025", "pp2026"],
        "Dz.U. 2024 poz. 1019 (ogł. 10.07.2024, w życie 1.09.2024) – „uszczuplenie” podstawy. Załącznik nr 1 do tego "
        "rozporządzenia zawiera PEŁNY nowy tekst załącznika nr 1 (podstawa dla LO i technikum) – jest to główne źródło "
        "wersji pp2024 (i bazowe dla pp2025/pp2026). Załącznik nr 3 = historia i WOS dla uczniów, którzy rozpoczęli naukę "
        "przed 1.09.2022 (zał. nr 4 do rozp.); załącznik nr 4 = historia i teraźniejszość dla uczniów, którzy rozpoczęli "
        "naukę przed 1.09.2024 (zał. nr 5 do rozp.)."),
    dzu(2024, 781, "pp2024", "lo-pp2024-ramowe-dzu-2024-781",
        "Rozporządzenie Ministra Edukacji z dnia 20 maja 2024 r. w sprawie ramowych planów nauczania dla publicznych szkół",
        "ramowy-plan", ["pp2024"],
        "Ramowe plany nauczania od 1.09.2024 (załącznik nr 4 – LO). Użyte do ustalenia klas (grades) przedmiotów w pp2024."),
    # --- pp2025 ---
    dzu(2025, 382, "pp2025", "lo-pp2025-dzu-2025-382",
        "Rozporządzenie Ministra Edukacji z dnia 6 marca 2025 r. zmieniające rozporządzenie w sprawie podstawy "
        "programowej kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
        "rozporzadzenie", ["pp2025", "pp2026"],
        "Dz.U. 2025 poz. 382 (w życie 1.09.2025): dodaje edukację obywatelską (zakres podstawowy; od 2025/26 w kl. II, "
        "od 2026/27 w kl. III LO) i edukację zdrowotną (kl. I–III), uchyla wychowanie do życia w rodzinie."),
    dzu(2025, 1035, "pp2025", "lo-pp2025-dzu-2025-1035",
        "Rozporządzenie Ministra Edukacji z dnia 21 lipca 2025 r. zmieniające rozporządzenie w sprawie podstawy "
        "programowej kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
        "rozporzadzenie", ["pp2025", "pp2026"],
        "Dz.U. 2025 poz. 1035 (w życie 1.09.2025): nowe brzmienie wychowania fizycznego (zakres podstawowy) oraz "
        "zmiana tabeli powiązań w „Warunkach i sposobie realizacji” edukacji zdrowotnej."),
    dzu(2025, 363, "pp2025", "lo-pp2025-ramowe-dzu-2025-363",
        "Rozporządzenie Ministra Edukacji z dnia 12 marca 2025 r. zmieniające rozporządzenie w sprawie ramowych "
        "planów nauczania dla publicznych szkół",
        "ramowy-plan", ["pp2025"],
        "Ramowy plan LO od 2025/26: edukacja obywatelska (kl. II – 2 godz., kl. III – 1 godz.), edukacja zdrowotna "
        "zamiast wychowania do życia w rodzinie."),
    # --- pp2026 ---
    dzu(2026, 947, "pp2026", "lo-pp2026-dzu-2026-947",
        "Rozporządzenie Ministra Edukacji z dnia 8 lipca 2026 r. zmieniające rozporządzenie w sprawie podstawy "
        "programowej kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
        "rozporzadzenie", ["pp2026"],
        "Dz.U. 2026 poz. 947 (ogł. 15.07.2026, w życie 1.09.2026): nowe brzmienie edukacji zdrowotnej (9 działów, bez "
        "zdrowia seksualnego) i nowy przedmiot „edukacja zdrowotna – zdrowie seksualne”; stosuje się od 2026/27 w kl. I–III."),
    dzu(2026, 1028, "pp2026", "lo-pp2026-ramowe-dzu-2026-1028",
        "Rozporządzenie Ministra Edukacji z dnia 22 lipca 2026 r. w sprawie ramowych planów nauczania dla publicznych szkół",
        "ramowy-plan", ["pp2026"],
        "Nowe ramowe plany od 1.09.2026 (zał. nr 4 – LO, stosowany od 2026/27 w kl. I i II): edukacja zdrowotna jako "
        "obowiązkowy przedmiot (2 godz. w cyklu: kl. I i II albo II i III, albo I i III), edukacja zdrowotna – zdrowie "
        "seksualne wg odrębnych przepisów."),
]

IBE_FILES = [
    ("LOiTECH", "LOiTECH_Podstawa_programowa_ksztalcenia_ogolnego.pdf", "podstawa-ksztalcenia-ogolnego", "Część ogólna (wstęp) podstawy programowej kształcenia ogólnego dla LO i technikum"),
    ("LOiTECH", "LOiTECH_Jezyk_polski.pdf", "jezyk-polski", "Język polski"),
    ("LOiTECH", "LOiTECH_Jezyk_obcy_nowozytny.pdf", "jezyk-obcy-nowozytny", "Język obcy nowożytny"),
    ("LOiTECH", "LOiTECH_Matematyka.pdf", "matematyka", "Matematyka"),
    ("LOiTECH", "LOiTECH_Historia.pdf", "historia", "Historia"),
    ("LOiTECH", "LOiTECH_Edukacja_obywatelska.pdf", "edukacja-obywatelska", "Edukacja obywatelska"),
    ("LOiTECH", "LOiTECH_Biologia.pdf", "biologia", "Biologia"),
    ("LOiTECH", "LOiTECH_Chemia.pdf", "chemia", "Chemia"),
    ("LOiTECH", "LOiTECH_Fizyka.pdf", "fizyka", "Fizyka"),
    ("LOiTECH", "LOiTECH_Geografia.pdf", "geografia", "Geografia"),
    ("LOiTECH", "LOiTECH_Informatyka.pdf", "informatyka", "Informatyka"),
    ("LOiTECH", "LOiTECH_Biznes_i_zarzadzanie.pdf", "biznes-i-zarzadzanie", "Biznes i zarządzanie"),
    ("LOiTECH", "LOiTECH_Edukacja_dla_bezpieczenstwa.pdf", "edukacja-dla-bezpieczenstwa", "Edukacja dla bezpieczeństwa"),
    ("LOiTECH", "LOiTECH_Etyka.pdf", "etyka", "Etyka"),
    ("LOiTECH", "LOiTECH_Filozofia_zakres_rozszerzony.pdf", "filozofia-rozszerzony", "Filozofia – zakres rozszerzony"),
    ("LOiTECH", "LOiTECH_Historia_muzyki.pdf", "historia-muzyki", "Historia muzyki – zakres rozszerzony"),
    ("LOiTECH", "LOiTECH_Historia_sztuki_zakres_rozszerzony.pdf", "historia-sztuki-rozszerzony", "Historia sztuki – zakres rozszerzony"),
    ("LOiTECH", "LOiTECH_Historia_tanca.pdf", "historia-tanca", "Historia tańca – zakres rozszerzony"),
    ("LOiTECH", "LOiTECH_Jezyk_lacinski.pdf", "jezyk-lacinski", "Język łaciński"),
    ("LOiTECH", "LOiTECH_Jezyk_lacinski_i_kultura_antyczna_zakres_rozszerzony.pdf", "jezyk-lacinski-i-kultura-antyczna-rozszerzony", "Język łaciński i kultura antyczna – zakres rozszerzony"),
    ("LOiTECH", "LOiTECH_Jezyk_mniejszosci_narodowej_lub_etnicznej.pdf", "jezyk-mniejszosci", "Język mniejszości narodowej lub etnicznej"),
    ("LOiTECH", "LOiTECH_Jezyk_regionalny_jezyk_kaszubski.pdf", "jezyk-kaszubski", "Język regionalny – język kaszubski"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Analiza_i_modelowanie_danych.pdf", "analiza-i-modelowanie-danych", "Analiza i modelowanie danych (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Astronomia.pdf", "astronomia", "Astronomia (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Bezzalogowe_statki_powietrzne.pdf", "bezzalogowe-statki-powietrzne", "Bezzałogowe statki powietrzne (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Filozofia_zakres_podstawowy.pdf", "filozofia-podstawowy", "Filozofia – zakres podstawowy (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Historia_sztuki_zakres_podst.pdf", "historia-sztuki-podstawowy", "Historia sztuki – zakres podstawowy (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Jlac_i_kult_ant_zakres_podst.pdf", "jezyk-lacinski-i-kultura-antyczna-podstawowy", "Język łaciński i kultura antyczna – zakres podstawowy (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Matematyka_wyzsza_WCAG_10.11.pdf", "matematyka-wyzsza", "Matematyka wyższa (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Muzyka.pdf", "muzyka", "Muzyka (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Sztuki_wizualne.pdf", "sztuki-wizualne", "Sztuki wizualne (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Technologie_przelomowe_WCAG.pdf", "technologie-przelomowe", "Technologie przełomowe (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Wiedza_o_mediach.pdf", "wiedza-o-mediach", "Wiedza o mediach (przedmiot do wyboru dyrektora)"),
    ("Dyrektor_LOiTECH", "LOiTECH_do_wyboru_dyrektora_Wstep_do_rozumowan_matem.pdf", "wstep-do-rozumowan-matematycznych", "Wstęp do rozumowań matematycznych (przedmiot do wyboru dyrektora)"),
]
for subdir, fname, slug, label in IBE_FILES:
    ENTRIES.append(ibe(fname, subdir, "pp2027", "lo-pp2027-ibe-" + slug,
                       "IBE PIB, projekt podstawy programowej dla liceum i technikum (Reforma26) – " + label,
                       IBE_NOTE))

# strony WWW (kontekst statusu pp2027)
ENTRIES += [
    {
        "id": "lo-pp2027-ibe-strona-projekty",
        "title": "IBE PIB – Projekty podstaw programowych dla szkół ponadpodstawowych (strona z listą plików)",
        "publisher": "IBE PIB",
        "url": "https://www.ibe.edu.pl/pl/projekty-podstaw-programowych-dla-szkol-ponadpodstawowych",
        "rawPath": "knowledge/raw/lo/pp2027/ibe-projekty-podstaw-programowych-ponadpodstawowe.html",
        "textPath": "knowledge/text/lo/pp2027/ibe-projekty-podstaw-programowych-ponadpodstawowe.txt",
        "kind": "inne", "versionIds": ["pp2027"], "school": "lo",
        "notes": "Strona źródłowa listy projektów (stan 2026-11-27): projekty przekazane MEN; MEN przygotuje propozycje przepisów do konsultacji.",
    },
    {
        "id": "lo-pp2027-ibe-aktualnosc-2026-10-22",
        "title": "IBE PIB – „Propozycje podstaw programowych dla szkół ponadpodstawowych” (aktualność z 22.10.2026)",
        "publisher": "IBE PIB",
        "url": "https://ibe.edu.pl/pl/zmiany-w-szkolach-aktualnosci/4023-propozycje-podstaw-programowych-dla-szkol-ponadpodstawowych-2",
        "rawPath": "knowledge/raw/lo/pp2027/ibe-aktualnosc-4023-propozycje-podstaw-2026-10-22.html",
        "textPath": "knowledge/text/lo/pp2027/ibe-aktualnosc-4023-propozycje-podstaw-2026-10-22.txt",
        "kind": "komentarz", "versionIds": ["pp2027"], "school": "lo",
        "notes": "Założenia: rok bazowy (kl. I wspólna), rozszerzenia od kl. II, 21+1 godz. na rozszerzenia (min. 6 godz. każde), "
                 "przedmioty do wyboru dyrektora 4→12 (po 2 godz.), nowa matura od 2031.",
    },
]


def run(cmd):
    return subprocess.run(cmd, check=True, capture_output=True)


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def html_to_text(src, dst):
    s = open(src, encoding="utf-8", errors="replace").read()
    s = re.sub(r"(?is)<(script|style|noscript)[^>]*>.*?</\1>", " ", s)
    s = re.sub(r"(?i)<br\s*/?>|</(p|div|li|h[1-6]|tr)>", "\n", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    lines = [re.sub(r"[ \t ]+", " ", l).strip() for l in s.split("\n")]
    out, blank = [], False
    for l in lines:
        if not l:
            if not blank:
                out.append("")
            blank = True
        else:
            out.append(l)
            blank = False
    with open(dst, "w", encoding="utf-8") as f:
        f.write("\n".join(out).strip() + "\n")


def main():
    root = os.path.abspath(sys.argv[1])
    download = "--no-download" not in sys.argv
    manifest = []
    for e in ENTRIES:
        raw = os.path.join(root, e["rawPath"])
        txt = os.path.join(root, e["textPath"])
        os.makedirs(os.path.dirname(raw), exist_ok=True)
        os.makedirs(os.path.dirname(txt), exist_ok=True)
        if download and not os.path.exists(raw):
            run(["curl", "-sSfL", "--retry", "3", "-A", UA, "-o", raw, e["url"]])
            print("pobrano", e["rawPath"], file=sys.stderr)
        if not os.path.exists(raw):
            print("BRAK", e["rawPath"], file=sys.stderr)
            continue
        if not os.path.exists(txt):
            if raw.endswith(".pdf"):
                run(["pdftotext", "-layout", "-enc", "UTF-8", raw, txt])
            else:
                html_to_text(raw, txt)
        rec = {k: e[k] for k in ("id", "title", "publisher", "url")}
        rec["retrieved"] = RETRIEVED
        rec["sha256"] = sha256(raw)
        rec["sizeBytes"] = os.path.getsize(raw)
        for k in ("rawPath", "textPath", "kind", "versionIds", "school", "notes"):
            rec[k] = e[k]
        if e.get("pageUrl"):
            rec["notes"] = rec["notes"] + " Strona: " + e["pageUrl"]
        manifest.append(rec)
    out = os.path.join(root, "knowledge/sources/lo.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print("zapisano", out, len(manifest), "pozycji", file=sys.stderr)


if __name__ == "__main__":
    main()
