"""_index.json dla pp2027 (LO) – projekty eksperckie IBE PIB + przedmioty bez projektu (dziedziczone, niepewne)."""
import json
import os

import lo_meta as M

SUMMARY = (
    "STATUS: PROJEKT – brak rozporządzenia. Nowa podstawa programowa dla szkół ponadpodstawowych w ramach reformy "
    "„Reforma26. Kompas Jutra” ma obowiązywać od 1.09.2027 r. w klasach I LO i technikum (harmonogram MEN), ale na dzień "
    "2026-11-27 MEN nie opublikował projektu rozporządzenia (brak w RCL/legislacja.gov.pl; ostatni projekt dotyczący LO "
    "nr 12410503 = Dz.U. 2026 poz. 947). Pliki w tej wersji to eksperckie projekty IBE PIB z 22.10.2026, przekazane MEN "
    "i Radzie ds. monitorowania wdrażania reformy. Główne założenia projektów: wspólny „rok bazowy” w kl. I (wymagania "
    "oznaczone „– rok bazowy”), rozszerzenia od kl. II (z wyjątkiem języka obcego), zachowana liczba godzin na rozszerzenia "
    "(21+1, min. 6 godz. na rozszerzenie), 12 przedmiotów do wyboru dyrektora (po 2 godz.), w tym nowe: wiedza o mediach, "
    "wstęp do rozumowań matematycznych, matematyka wyższa, analiza i modelowanie danych, astronomia, technologie "
    "przełomowe, bezzałogowe statki powietrzne, sztuki wizualne (zamiast plastyki). Brak WOS (zakres rozszerzony edukacji "
    "obywatelskiej), brak historii i teraźniejszości. Język obcy: 6 poziomów biegłości (A1+…B2+) zamiast wariantów III.x. "
    "Projektów dla wychowania fizycznego i edukacji zdrowotnej (choć są na liście przedmiotów) IBE nie opublikował – "
    "w indeksie wskazano dziedziczenie z obecnej podstawy (niepewne). Nowa matura od 2031 r. Klasy (grades) są orientacyjne."
)

INHERITED = [
    # (subjectId, level, variant, from_version, note)
    ("wychowanie-fizyczne", "podstawowy", None, "pp2025",
     "Brak projektu IBE (przedmiot jest na liście przedmiotów projektu części ogólnej). NIEPEWNE: do czasu wydania nowego "
     "rozporządzenia przyjęto podstawę WF z Dz.U. 2025 poz. 1035."),
    ("edukacja-zdrowotna", "podstawowy", None, "pp2026",
     "Brak projektu IBE (przedmiot jest na liście przedmiotów projektu części ogólnej). NIEPEWNE: przyjęto podstawę EZ z "
     "Dz.U. 2026 poz. 947."),
    ("edukacja-zdrowotna-zdrowie-seksualne", "podstawowy", None, "pp2026",
     "Brak projektu IBE i brak tego przedmiotu na liście przedmiotów projektu IBE. NIEPEWNE: przyjęto podstawę z Dz.U. 2026 poz. 947."),
]

NEW_SUBJECTS = {"analiza-i-modelowanie-danych", "astronomia", "bezzalogowe-statki-powietrzne", "matematyka-wyzsza",
                "sztuki-wizualne", "technologie-przelomowe", "wiedza-o-mediach", "wstep-do-rozumowan-matematycznych"}

ORDER = M.SUBJECT_ORDER + sorted(NEW_SUBJECTS)


def write_index(root, produced):
    base = os.path.join(root, "knowledge/structured")
    entries = []
    for fn, j in produced:
        sid = j["subjectId"]
        note = "Projekt ekspercki IBE PIB (22.10.2026)."
        if sid in NEW_SUBJECTS:
            note += " Nowy przedmiot (do wyboru dyrektora)."
        if j["variant"]:
            note += " Poziom biegłości językowej %s." % j["variant"]
        note += " Klasy orientacyjne (brak ramowego planu nauczania)."
        entries.append({"subjectId": sid, "name": j["subjectName"], "stage": "lo", "level": j["level"],
                        "variant": j["variant"], "grades": j["grades"], "file": fn, "inheritsFrom": None,
                        "changed": True, "changeNote": note})
    for sid, level, variant, frm, note in INHERITED:
        g = M.GRADES.get((sid, level, variant), ([1, 2, 3, 4], None))[0]
        entries.append({"subjectId": sid, "name": M.NAMES[sid], "stage": "lo", "level": level, "variant": variant,
                        "grades": g, "file": None, "inheritsFrom": frm, "changed": False, "changeNote": note})

    def key(e):
        sid = e["subjectId"]
        lv = {"podstawowy": 0, None: 1, "rozszerzony": 2}.get(e["level"], 3)
        return (ORDER.index(sid) if sid in ORDER else 99, lv, e["variant"] or "")
    entries.sort(key=key)
    idx = {
        "versionId": "pp2027",
        "school": "lo",
        "effectiveFrom": "2027-09-01",
        "status": "projekt",
        "legalBasis": [{
            "title": "BRAK ROZPORZĄDZENIA (stan na 2026-11-27). Podstawa merytoryczna: projekty podstaw programowych dla "
                     "liceum ogólnokształcącego i technikum opracowane przez IBE PIB (Reforma26 „Kompas Jutra”), opublikowane "
                     "22.10.2026",
            "dzU": None,
            "date": "2026-10-22",
            "url": "https://www.ibe.edu.pl/pl/projekty-podstaw-programowych-dla-szkol-ponadpodstawowych",
            "sourceId": "lo-pp2027-ibe-strona-projekty",
        }],
        "summary": SUMMARY,
        "subjects": entries,
    }
    with open(os.path.join(base, "pp2027", "lo", "_index.json"), "w", encoding="utf-8") as f:
        json.dump(idx, f, ensure_ascii=False, indent=2)
        f.write("\n")
