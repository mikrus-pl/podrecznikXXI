#!/usr/bin/env python3
"""Generator metadanych przekrojowych: knowledge/structured/_meta/{versions,implementation-matrix,ramowe-plany}.json

Dane są kuratorowane ręcznie na podstawie aktów prawnych (patrz knowledge/notes/timeline.md, ramowe-plany.md,
reforma-kompas-jutra.md) — skrypt jedynie składa je w spójne pliki JSON i wylicza macierz wdrażania.
Uruchamianie:  python3 -I scripts/knowledge/context/build_meta.py
Stan wiedzy: 2026-11-27.
"""
import json, os, sys

sys.dont_write_bytecode = True

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
OUT = os.path.join(ROOT, "knowledge", "structured", "_meta")
ASOF = "2026-11-27"


def eli(year, poz):
    return f"https://api.sejm.gov.pl/eli/acts/DU/{year}/{poz}/text/O/D{year}{poz:04d}.pdf"


def isap(year, poz):
    return f"https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU{year}{poz:07d}"


def act(title, year, poz, date, published, role, school=None, source_id=None, note=None):
    a = {
        "title": title,
        "dzU": f"Dz.U. {year} poz. {poz}",
        "date": date,
        "published": published,
        "url": eli(year, poz),
        "isap": isap(year, poz),
        "role": role,
        "school": school,
    }
    if source_id:
        a["sourceId"] = source_id
    if note:
        a["note"] = note
    return a


SP_BASE = act("Rozporządzenie MEN z dnia 14 lutego 2017 r. w sprawie podstawy programowej wychowania przedszkolnego oraz podstawy "
              "programowej kształcenia ogólnego dla szkoły podstawowej, w tym dla uczniów z niepełnosprawnością intelektualną "
              "w stopniu umiarkowanym lub znacznym, kształcenia ogólnego dla branżowej szkoły I stopnia, kształcenia ogólnego dla "
              "szkoły specjalnej przysposabiającej do pracy oraz kształcenia ogólnego dla szkoły policealnej",
              2017, 356, "2017-02-14", "2017-02-24", "akt-bazowy", "sp",
              note="W zakresie SP uchylone z dniem 1.09.2026 (§ 6 Dz.U. 2026 poz. 378), ale stosowane przejściowo w klasach uczących się wg starej podstawy (§ 4 ust. 2).")
LO_BASE = act("Rozporządzenie MEN z dnia 30 stycznia 2018 r. w sprawie podstawy programowej kształcenia ogólnego dla liceum "
              "ogólnokształcącego, technikum oraz branżowej szkoły II stopnia",
              2018, 467, "2018-01-30", "2018-03-02", "akt-bazowy", "lo", source_id="lo-dzu-2018-467")

VERSIONS = [
    {
        "versionId": "pp2024",
        "name": "Podstawa programowa 2024 (uszczuplona)",
        "shortName": "PP 2024 (uszczuplona)",
        "status": "archiwalna",
        "statusBySchool": {"sp": "archiwalna", "lo": "archiwalna"},
        "effectiveFrom": "2024-09-01",
        "legalActs": [
            SP_BASE,
            act("Rozporządzenie Ministra Edukacji z dnia 28 czerwca 2024 r. zmieniające rozporządzenie w sprawie podstawy programowej "
                "wychowania przedszkolnego oraz podstawy programowej kształcenia ogólnego dla szkoły podstawowej … (uszczuplenie SP)",
                2024, 996, "2024-06-28", "2024-07-05", "zmiana", "sp"),
            LO_BASE,
            act("Rozporządzenie Ministra Edukacji z dnia 28 czerwca 2024 r. zmieniające rozporządzenie w sprawie podstawy programowej "
                "kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły II stopnia (uszczuplenie LO)",
                2024, 1019, "2024-06-28", "2024-07-10", "zmiana", "lo", source_id="lo-pp2024-dzu-2024-1019"),
            act("Rozporządzenie Ministra Edukacji z dnia 20 maja 2024 r. w sprawie ramowych planów nauczania dla publicznych szkół",
                2024, 781, "2024-05-20", "2024-05-24", "ramowy-plan", None, source_id="ctx-rp-dzu-2024-781"),
        ],
        "summary": ("Stan podstawy od 1.09.2024 po tzw. uszczupleniu (MEN, czerwiec 2024): w SP nowe brzmienie całego załącznika nr 2 "
                    "do rozporządzenia z 2017 r., w LO – całego załącznika nr 1 do rozporządzenia z 2018 r. Usunięto lub przeniesiono "
                    "do części fakultatywnej ok. 20% wymagań szczegółowych w większości przedmiotów i zmieniono kanon lektur. "
                    "Uszczuplona podstawa objęła od razu wszystkie klasy SP i LO (wyjątki przejściowe: technika w kl. VI SP 2024/25, "
                    "HiT w kl. II LO 2024/25 wg zał. 5, historia i WOS w kl. IV LO 2024/25 wg zał. 4). W LO dodano język łaciński "
                    "(alternatywa drugiego języka obcego) i historię tańca w zakresie rozszerzonym; HiT zniknął z nowego zał. 1 "
                    "(rocznik 2024 nie ma HiT). Ta treść jest podstawą E8 2025–2030 i matury (formuła 2023) 2025–2030 – w przedmiotach "
                    "egzaminacyjnych późniejsze snapshoty starej podstawy (pp2025, pp2026) jej nie zmieniają."),
        "highlights": [
            "Uszczuplenie wymagań szczegółowych (ok. 20%) we wszystkich przedmiotach SP i LO",
            "Nowy, krótszy kanon lektur (polski SP i LO)",
            "LO: język łaciński jako alternatywa drugiego języka obcego; historia tańca (rozszerzony)",
            "LO: koniec HiT dla roczników od 2024 (HiT tylko przejściowo w kl. II 2024/25)",
            "Nowe ramowe plany nauczania (Dz.U. 2024 poz. 781) – w LO rocznikowo od kl. I",
            "Od 2025 r. E8 i matura sprawdzają całą (uszczuploną) podstawę – koniec odrębnych wymagań egzaminacyjnych",
        ],
        "rollout": [
            {"schoolYear": "2024/2025", "school": "sp", "grades": [1, 2, 3, 4, 5, 6, 7, 8]},
            {"schoolYear": "2024/2025", "school": "lo", "grades": [1, 2, 3, 4]},
        ],
        "supersededBy": "pp2025",
        "notes": "Snapshot archiwalny (zastąpiony 1.09.2025). Pliki struktur: structured/pp2024/{sp,lo}/ (agenci SP/LO).",
    },
    {
        "versionId": "pp2025",
        "name": "Podstawa programowa 2025 (edukacja zdrowotna, edukacja obywatelska, nowe WF)",
        "shortName": "PP 2025",
        "status": "obowiazujaca",
        "statusBySchool": {"sp": "obowiazujaca", "lo": "archiwalna"},
        "effectiveFrom": "2025-09-01",
        "legalActs": [
            SP_BASE,
            act("Rozporządzenie Ministra Edukacji z dnia 6 marca 2025 r. zmieniające rozporządzenie w sprawie podstawy programowej "
                "wychowania przedszkolnego oraz … kształcenia ogólnego dla szkoły podstawowej … (edukacja zdrowotna zamiast WDŻ)",
                2025, 378, "2025-03-06", "2025-03-26", "zmiana", "sp"),
            act("Rozporządzenie Ministra Edukacji z dnia 21 lipca 2025 r. zmieniające rozporządzenie w sprawie podstawy programowej "
                "… dla szkoły podstawowej … (nowa podstawa wychowania fizycznego)",
                2025, 1052, "2025-07-21", "2025-08-01", "zmiana", "sp"),
            LO_BASE,
            act("Rozporządzenie Ministra Edukacji z dnia 6 marca 2025 r. zmieniające rozporządzenie w sprawie podstawy programowej "
                "kształcenia ogólnego dla LO, technikum oraz BS II st. (edukacja zdrowotna, edukacja obywatelska)",
                2025, 382, "2025-03-06", "2025-03-26", "zmiana", "lo", source_id="lo-pp2025-dzu-2025-382"),
            act("Rozporządzenie Ministra Edukacji z dnia 21 lipca 2025 r. zmieniające rozporządzenie w sprawie podstawy programowej "
                "kształcenia ogólnego dla LO, technikum oraz BS II st. (nowa podstawa wychowania fizycznego)",
                2025, 1035, "2025-07-21", "2025-07-30", "zmiana", "lo", source_id="lo-pp2025-dzu-2025-1035"),
            act("Rozporządzenie Ministra Edukacji z dnia 7 kwietnia 2025 r. w sprawie sposobu nauczania szkolnego oraz zakresu treści "
                "dotyczących wiedzy o życiu seksualnym człowieka … (organizacja edukacji zdrowotnej 2025/26, prawo rezygnacji)",
                2025, 467, "2025-04-07", "2025-04-09", "organizacja-zajec", None,
                note="Uchylone z dniem 1.09.2026 przez Dz.U. 2026 poz. 966."),
            act("Rozporządzenie Ministra Edukacji z dnia 12 marca 2025 r. zmieniające rozporządzenie w sprawie ramowych planów nauczania "
                "dla publicznych szkół", 2025, 363, "2025-03-12", "2025-03-24", "ramowy-plan", None, source_id="ctx-rp-dzu-2025-363"),
        ],
        "summary": ("Stan podstawy od 1.09.2025 – pierwszy etap Reformy26 „Kompas Jutra”. W SP (kl. IV–VIII) i w szkołach "
                    "ponadpodstawowych (kl. I–III) wprowadzono przedmiot edukacja zdrowotna w miejsce wychowania do życia w rodzinie; "
                    "w roku 2025/26 był nieobowiązkowy w tym sensie, że rodzice/pełnoletni uczeń mogli z niego zrezygnować do 25 września "
                    "(Dz.U. 2025 poz. 467). W LO wprowadzono edukację obywatelską (kl. II – 2 h, kl. III – 1 h) dla roczników od 2024 "
                    "(2025/26 w kl. II, 2026/27 w kl. III). Wymieniono podstawę wychowania fizycznego w SP (także w kl. I–III) i LO. "
                    "Pozostałe przedmioty bez zmian względem pp2024. W SP snapshot pp2025 = „stara podstawa” (2017 z późn. zm.), "
                    "która przejściowo obowiązuje w klasach nieobjętych jeszcze Reformą26 (2026/27: kl. II, III, V–VIII; ostatnio "
                    "2029/30 w kl. VIII) – z wyjątkiem edukacji zdrowotnej i kształcenia obronnego, realizowanych już wg pp2026."),
        "highlights": [
            "Edukacja zdrowotna (nowy przedmiot) zamiast WDŻ: SP kl. IV–VIII (1 h/tydz.), LO 2 h w cyklu",
            "2025/26: edukacja zdrowotna z możliwością rezygnacji (deklaracja do 25 września)",
            "LO: edukacja obywatelska (3 h w cyklu: kl. II – 2 h, kl. III – 1 h) dla roczników od 2024",
            "Nowa podstawa wychowania fizycznego (SP i LO)",
            "SP: stara podstawa (pp2025) wygaszana rocznikowo do 2029/30",
        ],
        "rollout": [
            {"schoolYear": "2025/2026", "school": "sp", "grades": [1, 2, 3, 4, 5, 6, 7, 8]},
            {"schoolYear": "2025/2026", "school": "lo", "grades": [1, 2, 3, 4]},
            {"schoolYear": "2026/2027", "school": "sp", "grades": [2, 3, 5, 6, 7, 8]},
            {"schoolYear": "2027/2028", "school": "sp", "grades": [3, 6, 7, 8]},
            {"schoolYear": "2028/2029", "school": "sp", "grades": [7, 8]},
            {"schoolYear": "2029/2030", "school": "sp", "grades": [8]},
        ],
        "supersededBy": "pp2026",
        "notes": ("Od 2026/27 w klasach SP uczących się wg pp2025 przedmioty edukacja zdrowotna (+ zdrowie seksualne) i – od 2027/28 w kl. VIII "
                  "– kształcenie obronne realizuje się wg pp2026 (§ 4 ust. 2 Dz.U. 2026 poz. 378 w brzmieniu Dz.U. 2026 poz. 958); "
                  "szczegóły w implementation-matrix.json → overrides. W LO snapshot pp2025 zastąpiony 1.09.2026 przez pp2026 we wszystkich klasach."),
    },
    {
        "versionId": "pp2026",
        "name": "Podstawa programowa 2026 – Reforma26 „Kompas Jutra” (nowa podstawa SP; LO: obowiązkowa edukacja zdrowotna)",
        "shortName": "PP 2026 (Kompas Jutra – SP)",
        "status": "wdrazana",
        "statusBySchool": {"sp": "wdrazana", "lo": "obowiazujaca"},
        "effectiveFrom": "2026-09-01",
        "legalActs": [
            act("Rozporządzenie Ministra Edukacji z dnia 11 marca 2026 r. w sprawie podstawy programowej wychowania przedszkolnego oraz "
                "podstawy programowej kształcenia ogólnego dla szkoły podstawowej, w tym dla uczniów z niepełnosprawnością intelektualną "
                "w stopniu umiarkowanym lub znacznym (nowa podstawa SP – Reforma26)",
                2026, 378, "2026-03-11", "2026-03-20", "akt-bazowy", "sp",
                note="Projekt RCL 12406306; uzasadnienie/OSR: ctx-ref-rcl-12406306-*."),
            act("Rozporządzenie Ministra Edukacji z dnia 8 lipca 2026 r. zmieniające rozporządzenie w sprawie podstawy programowej "
                "wychowania przedszkolnego oraz podstawy programowej kształcenia ogólnego dla szkoły podstawowej … (edukacja zdrowotna "
                "obowiązkowa, edukacja zdrowotna – zdrowie seksualne, EDB → kształcenie obronne)",
                2026, 958, "2026-07-08", "2026-07-17", "zmiana", "sp",
                note="Projekt RCL 12410502; uzasadnienie: ctx-ref-rcl-12410502-uzasadnienie."),
            LO_BASE,
            act("Rozporządzenie Ministra Edukacji z dnia 8 lipca 2026 r. zmieniające rozporządzenie w sprawie podstawy programowej "
                "kształcenia ogólnego dla LO, technikum oraz BS II st. (edukacja zdrowotna obowiązkowa + zdrowie seksualne)",
                2026, 947, "2026-07-08", "2026-07-15", "zmiana", "lo", source_id="lo-pp2026-dzu-2026-947",
                note="Projekt RCL 12410503; uzasadnienie: ctx-ref-rcl-12410503-uzasadnienie."),
            act("Rozporządzenie Ministra Edukacji z dnia 17 lipca 2026 r. w sprawie sposobu nauczania szkolnego oraz zakresu treści "
                "dotyczących wiedzy o życiu seksualnym człowieka … (organizacja przedmiotu edukacja zdrowotna – zdrowie seksualne)",
                2026, 966, "2026-07-17", "2026-07-20", "organizacja-zajec", None),
            act("Rozporządzenie Ministra Edukacji z dnia 12 marca 2026 r. zmieniające rozporządzenie w sprawie ramowych planów nauczania "
                "dla publicznych szkół", 2026, 380, "2026-03-12", "2026-03-20", "ramowy-plan", "sp", source_id="ctx-rp-dzu-2026-380",
                note="Zastąpione (przed wejściem w życie) nowym rozporządzeniem Dz.U. 2026 poz. 1028."),
            act("Rozporządzenie Ministra Edukacji z dnia 22 lipca 2026 r. w sprawie ramowych planów nauczania dla publicznych szkół",
                2026, 1028, "2026-07-22", "2026-07-31", "ramowy-plan", None, source_id="ctx-rp-dzu-2026-1028"),
            act("Rozporządzenie Ministra Edukacji z dnia 20 sierpnia 2026 r. zmieniające rozporządzenie w sprawie oceniania, klasyfikowania "
                "i promowania uczniów i słuchaczy w szkołach publicznych", 2026, 1122, "2026-08-20", "2026-08-24", "ocenianie", None,
                source_id="ctx-ref-dzu-2026-1122-ocenianie"),
        ],
        "summary": ("Stan od 1.09.2026 – główny etap Reformy26 „Kompas Jutra”. W SP nowa podstawa (Dz.U. 2026 poz. 378) zastępuje "
                    "podstawę z 2017 r. rocznikowo: 2026/27 kl. I i IV, potem co roku kolejne klasy (pełne wdrożenie 2030/31). Nowa "
                    "konstrukcja: kompetencje fundamentalne i przekrojowe, sprawczość, wymagania szczegółowe językiem efektów uczenia się, "
                    "doświadczenia edukacyjne, sześć modułów tematycznych i wymagania do wyboru (nieobjęte E8). Nowe przedmioty: przyroda "
                    "w kl. IV–VI (3 h), zajęcia praktyczno-techniczne IV–VI (zamiast techniki), edukacja obywatelska VI–VII (zamiast WOS "
                    "w kl. VIII), kształcenie obronne w kl. VIII (zamiast EDB, od 2027/28 także dla rocznika starej podstawy). Edukacja "
                    "zdrowotna staje się obowiązkowa (SP IV–VIII, LO dwie klasy z I–III), a treści o seksualności wydzielono do "
                    "nieobowiązkowego przedmiotu edukacja zdrowotna – zdrowie seksualne (z prawem rezygnacji). W LO zmienia się tylko "
                    "edukacja zdrowotna (Dz.U. 2026 poz. 947) – reszta jak w pp2025. Nowy ramowy plan (Dz.U. 2026 poz. 1028)."),
        "highlights": [
            "SP: nowa podstawa (Reforma26) od 2026/27 w kl. I i IV, potem rocznikowo do 2030/31",
            "Kl. I–III: edukacja wczesnoszkolna 21 h/tydz. (było 20), zintegrowana, wokół kompetencji fundamentalnych",
            "Przyroda w kl. IV–VI (3 h/tydz., bloki); biologia/geografia/chemia/fizyka od kl. VII",
            "Zajęcia praktyczno-techniczne IV–VI (2 h w bloku) zamiast techniki",
            "Edukacja obywatelska w SP kl. VI–VII zamiast WOS w kl. VIII",
            "Kształcenie obronne (kl. VIII, od 2027/28) zamiast edukacji dla bezpieczeństwa",
            "Edukacja zdrowotna obowiązkowa; „zdrowie seksualne” jako odrębny przedmiot nieobowiązkowy",
            "Moduły tematyczne: bezpieczeństwo i obrona, medialny, filozoficzny, ekonomiczno-finansowy, klimatyczny, kultura",
            "Wymagania do wyboru (fakultatywne) – nie obowiązują na E8",
            "Tydzień projektowy w kl. IV–VIII (obowiązkowy rocznikowo od 2027/28)",
            "6 godzin dyrektorskich w kl. IV–VIII (było 4), m.in. na kompetencje fundamentalne",
        ],
        "rollout": [
            {"schoolYear": "2026/2027", "school": "sp", "grades": [1, 4]},
            {"schoolYear": "2027/2028", "school": "sp", "grades": [1, 2, 4, 5]},
            {"schoolYear": "2028/2029", "school": "sp", "grades": [1, 2, 3, 4, 5, 6]},
            {"schoolYear": "2029/2030", "school": "sp", "grades": [1, 2, 3, 4, 5, 6, 7]},
            {"schoolYear": "2030/2031", "school": "sp", "grades": [1, 2, 3, 4, 5, 6, 7, 8]},
            {"schoolYear": "2026/2027", "school": "lo", "grades": [1, 2, 3, 4]},
            {"schoolYear": "2027/2028", "school": "lo", "grades": [2, 3, 4]},
            {"schoolYear": "2028/2029", "school": "lo", "grades": [3, 4]},
            {"schoolYear": "2029/2030", "school": "lo", "grades": [4]},
        ],
        "partialRollout": [
            {"schoolYear": "2026/2027", "school": "sp", "grades": [5, 6, 7, 8],
             "subjects": ["edukacja-zdrowotna", "edukacja-zdrowotna-zdrowie-seksualne"]},
            {"schoolYear": "2027/2028", "school": "sp", "grades": [6, 7, 8],
             "subjects": ["edukacja-zdrowotna", "edukacja-zdrowotna-zdrowie-seksualne"]},
            {"schoolYear": "2027/2028", "school": "sp", "grades": [8], "subjects": ["ksztalcenie-obronne"]},
            {"schoolYear": "2028/2029", "school": "sp", "grades": [7, 8],
             "subjects": ["edukacja-zdrowotna", "edukacja-zdrowotna-zdrowie-seksualne"]},
            {"schoolYear": "2028/2029", "school": "sp", "grades": [8], "subjects": ["ksztalcenie-obronne"]},
            {"schoolYear": "2029/2030", "school": "sp", "grades": [8],
             "subjects": ["edukacja-zdrowotna", "edukacja-zdrowotna-zdrowie-seksualne", "ksztalcenie-obronne"]},
        ],
        "supersededBy": None,
        "notes": ("Rollout LO dotyczy „starej” podstawy LO (2018 z późn. zm.) w brzmieniu od 1.09.2026; od 2027/28 kl. I LO ma przejść na nową "
                  "podstawę (pp2027 – na dziś projekt). Dla SP snapshot pp2027 (o ile nie pojawi się nowa nowelizacja) = pp2026."),
    },
    {
        "versionId": "pp2027",
        "name": "Podstawa programowa 2027 – Reforma26 „Kompas Jutra” dla szkół ponadpodstawowych (projekt)",
        "shortName": "PP 2027 (Kompas Jutra – LO, projekt)",
        "status": "projekt",
        "statusBySchool": {"sp": None, "lo": "projekt"},
        "effectiveFrom": "2027-09-01",
        "effectiveFromCertainty": "planowana (zapowiedź MEN/IBE; brak aktu prawnego i brak projektu rozporządzenia w RCL na 2026-11-26)",
        "legalActs": [],
        "drafts": [
            {"title": "IBE PIB – propozycje (projekty eksperckie) podstaw programowych dla liceum i technikum, branżowej szkoły I i II "
                      "stopnia oraz szkoły specjalnej przysposabiającej do pracy (przekazane MEN i Radzie ds. monitorowania reformy)",
             "date": "2026-10-22",
             "url": "https://ibe.edu.pl/pl/projekty-podstaw-programowych-dla-szkol-ponadpodstawowych",
             "status": "propozycja ekspercka (nie jest projektem rozporządzenia)",
             "sourceIds": ["lo-pp2027-ibe-strona-projekty", "lo-pp2027-ibe-aktualnosc-2026-10-22"]},
            {"title": "IBE PIB – Profil absolwenta i absolwentki. Etap II: szkoły ponadpodstawowe",
             "date": "2025-06", "url": "https://www.ibe.edu.pl/files/BIBLIOTEKA/IBE-PIB/profil-absolwenta-szkoly-ponadpodstawowe.pdf",
             "status": "dokument koncepcyjny", "sourceIds": ["ctx-ref-ibe-profil-absolwenta-ponadpodstawowe"]},
        ],
        "summary": ("Planowany stan od 1.09.2027: nowa podstawa kształcenia ogólnego dla szkół ponadpodstawowych (LO, technikum, BS I/II st.) "
                    "w ramach Reformy26, wdrażana rocznikowo od kl. I (LO: 2027/28 kl. I … 2030/31 kl. I–IV), z nową maturą dla LO w 2031 r. "
                    "(technikum 2032). Na 27.11.2026 istnieją wyłącznie propozycje ekspertów IBE PIB (opublikowane 22.10.2026) – MEN zapowiedział "
                    "przygotowanie na ich podstawie projektu rozporządzenia i konsultacje publiczne; w RCL nie ma jeszcze projektu, nie ma też "
                    "nowego ramowego planu dla LO. Propozycje IBE: wspólny „rok bazowy” w kl. I (rozszerzenia od kl. II), utrzymanie 21+1 godzin "
                    "na rozszerzenia (min. 6 h każde), 12 przedmiotów do wyboru dyrektora po 2 h, doświadczenia edukacyjne w każdym przedmiocie, "
                    "kontynuacja kategorii z podstawy SP 2026. Dla SP brak odrębnej wersji – obowiązuje pp2026."),
        "highlights": [
            "Status: tylko propozycje IBE (22.10.2026); brak projektu MEN w RCL i brak rozporządzenia",
            "Planowany start: 1.09.2027 w kl. I LO/technikum/BS I st.",
            "Rok bazowy w kl. I – wspólna podstawa, rozszerzenia od kl. II (propozycja)",
            "Rozszerzenia: 21+1 h, każde ≥ 6 h, rozkład godzin ustala dyrektor (propozycja)",
            "Przedmioty do wyboru dyrektora: 12 zamiast 4, po 2 h (propozycja)",
            "Nowa matura dla LO w 2031 r., informatory CKE do 1.09.2029",
        ],
        "rollout": [
            {"schoolYear": "2027/2028", "school": "lo", "grades": [1]},
            {"schoolYear": "2028/2029", "school": "lo", "grades": [1, 2]},
            {"schoolYear": "2029/2030", "school": "lo", "grades": [1, 2, 3]},
            {"schoolYear": "2030/2031", "school": "lo", "grades": [1, 2, 3, 4]},
        ],
        "rolloutCertainty": "planowany (wg MEN/IBE); zależy od wydania rozporządzenia",
        "supersededBy": None,
        "notes": ("Uwaga modelowa: jeśli MEN znowelizuje w 2027 r. starą podstawę LO dla kl. II–IV, w snapshot pp2027 dla LO będą dwa teksty "
                  "(nowa podstawa dla kl. I, stara dla kl. II–IV) – w macierzy kl. II–IV wskazują wtedy na tekst, który się zmienił. "
                  "Na dziś kl. II–IV w 2027/28 → pp2026."),
    },
]

YEARS = ["2024/2025", "2025/2026", "2026/2027", "2027/2028", "2028/2029", "2029/2030", "2030/2031"]


def sp_version(year, grade):
    y = int(year[:4])
    if y == 2024:
        return "pp2024"
    if y == 2025:
        return "pp2025"
    # nowa podstawa: rocznik, który w 2026/27 był w kl. 1 lub 4 oraz młodsze
    new_lower = y - 2026 + 1          # kl. 1..new_lower (rocznik od kl. I)
    new_upper = 4 + (y - 2026)        # kl. 4..new_upper (rocznik od kl. IV)
    if grade <= 3:
        return "pp2026" if grade <= new_lower else "pp2025"
    return "pp2026" if grade <= new_upper else "pp2025"


def lo_version(year, grade):
    y = int(year[:4])
    if y == 2024:
        return "pp2024"
    if y == 2025:
        return "pp2025"
    if y == 2026:
        return "pp2026"
    return "pp2027" if grade <= (y - 2027 + 1) else "pp2026"


def sp_plan(year, grade):
    y = int(year[:4])
    if y == 2024:
        return "sp-2024"
    if y == 2025:
        return "sp-2025"
    if sp_version(year, grade) == "pp2026":
        return "sp-2026"
    return "sp-2026-przejsciowy-2026-27" if y == 2026 else "sp-2026-przejsciowy-2027-30"


def lo_plan(year, grade):
    y = int(year[:4])
    cohort = y - grade + 1  # rok rozpoczęcia nauki w kl. I
    if cohort >= 2027:
        return "lo-2027-projekt"
    if cohort == 2026:
        return "lo-2026"
    if cohort == 2025:
        return "lo-2025" if y == 2025 else "lo-2026"
    if cohort == 2024:
        if y == 2024:
            return "lo-2024"
        if y == 2025:
            return "lo-2024"  # + EO i EZ wg § 4 ust. 2 Dz.U. 2025 poz. 363
        return "lo-2026-przejsciowy-kl3-kl4"  # zał. 19 (kl. III 2026/27, kl. IV 2027/28)
    if cohort == 2023:
        return "lo-2026-przejsciowy-kl4-2026-27" if y == 2026 else "lo-2019-rocznik-2023"
    return "lo-2019-wczesniejsze-roczniki"


def build_matrix():
    matrix, overrides, plans = {}, {}, {}
    for yr in YEARS:
        y = int(yr[:4])
        matrix[yr] = {"sp": {str(g): sp_version(yr, g) for g in range(1, 9)},
                      "lo": {str(g): lo_version(yr, g) for g in range(1, 5)}}
        plans[yr] = {"sp": {str(g): sp_plan(yr, g) for g in range(1, 9)},
                     "lo": {str(g): lo_plan(yr, g) for g in range(1, 5)}}
        ov = {"sp": {}, "lo": {}}
        if y == 2024:
            ov["sp"]["6"] = [{"subjectId": "technika", "versionId": "pp2024",
                              "note": "Technika w kl. VI w 2024/25 wg brzmienia podstawy sprzed 1.09.2023 (§ 2 Dz.U. 2024 poz. 996)."}]
            ov["lo"]["2"] = [{"subjectId": "historia-i-terazniejszosc", "versionId": "pp2024",
                              "note": "HiT tylko dla rozpoczynających naukę przed 1.09.2024 – zał. nr 5 (§ 6 Dz.U. 2024 poz. 1019)."}]
            ov["lo"]["3"] = [{"subjectId": "podstawy-przedsiebiorczosci", "versionId": None,
                              "note": "W kl. III 2024/25 podstawy przedsiębiorczości wg brzmienia sprzed 1.09.2023 (§ 3 Dz.U. 2024 poz. 1019) – "
                                      "dotyczy rocznika 2022, który realizował przedmiot w kl. III."}]
            ov["lo"]["4"] = [{"subjectId": s, "versionId": "pp2024",
                              "note": "Rocznik rozpoczynający przed 1.09.2022: historia i WOS wg zał. nr 4 (§ 5 Dz.U. 2024 poz. 1019)."}
                             for s in ("historia", "wiedza-o-spoleczenstwie")]
        if 2026 <= y <= 2029:
            for g in range(1, 9):
                if sp_version(yr, g) == "pp2025" and g >= 4:
                    items = [{"subjectId": "edukacja-zdrowotna", "versionId": "pp2026",
                              "note": "Edukacja zdrowotna wg nowej podstawy także w klasach starej podstawy (§ 4 ust. 2 Dz.U. 2026 poz. 378 w brzmieniu Dz.U. 2026 poz. 958)."},
                             {"subjectId": "edukacja-zdrowotna-zdrowie-seksualne", "versionId": "pp2026",
                              "note": "Przedmiot nieobowiązkowy (rezygnacja pisemna) – Dz.U. 2026 poz. 966."}]
                    if g == 8 and y >= 2027:
                        items.append({"subjectId": "ksztalcenie-obronne", "versionId": "pp2026", "replaces": "edukacja-dla-bezpieczenstwa",
                                      "note": "Od 2027/28 w kl. VIII kształcenie obronne wg nowej podstawy zamiast EDB (§ 4 ust. 2 Dz.U. 2026 poz. 378 w brzmieniu Dz.U. 2026 poz. 958)."})
                    ov["sp"][str(g)] = items
        ov = {k: v for k, v in ov.items() if v}
        if ov:
            overrides[yr] = ov
    return matrix, overrides, plans


def manifest_index():
    """(rok, poz) -> lista id z knowledge/sources/*.json (pliki aktów z Dziennika Ustaw)."""
    import re
    idx = {}
    src = os.path.join(ROOT, "knowledge", "sources")
    for fn in sorted(os.listdir(src)):
        if not fn.endswith(".json"):
            continue
        try:
            with open(os.path.join(src, fn), encoding="utf-8") as f:
                items = json.load(f)
        except Exception:
            continue
        for e in items:
            if e.get("kind") == "inne":
                continue
            u = e.get("url") or ""
            m = re.search(r"/DU/(\d{4})/(\d+)/text", u) or re.search(r"D(\d{4})(\d{7})01\.pdf", u)
            if m:
                idx.setdefault((int(m.group(1)), int(m.group(2))), []).append(e["id"])
    return idx


def attach_source_ids(obj, idx):
    """Dopisuje 'sourceIds' do każdego słownika z polem dzU = 'Dz.U. RRRR poz. N'."""
    import re
    if isinstance(obj, dict):
        dz = obj.get("dzU")
        if isinstance(dz, str):
            m = re.match(r"Dz\.U\. (\d{4}) poz\. (\d+)", dz)
            if m:
                ids = idx.get((int(m.group(1)), int(m.group(2))), [])
                if ids:
                    obj["sourceIds"] = sorted(set(ids))
        for v in obj.values():
            attach_source_ids(v, idx)
    elif isinstance(obj, list):
        for v in obj:
            attach_source_ids(v, idx)


def main():
    os.makedirs(OUT, exist_ok=True)
    idx = manifest_index()
    attach_source_ids(VERSIONS, idx)
    with open(os.path.join(OUT, "versions.json"), "w", encoding="utf-8") as f:
        json.dump(VERSIONS, f, ensure_ascii=False, indent=2)
        f.write("\n")
    matrix, overrides, plans = build_matrix()
    im = {
        "asOf": ASOF,
        "schoolYears": YEARS,
        "matrix": matrix,
        "overrides": overrides,
        "ramowePlany": plans,
        "certainty": {
            "2024/2025": "prawo", "2025/2026": "prawo", "2026/2027": "prawo",
            "2027/2028": "sp: prawo; lo kl. I: plan (pp2027 = projekt)",
            "2028/2029": "sp: prawo; lo kl. I–II: plan", "2029/2030": "sp: prawo; lo kl. I–III: plan",
            "2030/2031": "sp: prawo; lo: plan",
        },
        "exams": {
            "e8": {"2025": "pp2024", "2026": "pp2024", "2027": "pp2024", "2028": "pp2024", "2029": "pp2024", "2030": "pp2024",
                   "2031": "pp2026"},
            "maturaLO": {"2025": "pp2024", "2026": "pp2024", "2027": "pp2024", "2028": "pp2024", "2029": "pp2024", "2030": "pp2024",
                         "2031": "pp2027"},
            "note": ("Wersja, której treść sprawdza egzamin (przedmioty egzaminacyjne starej podstawy są identyczne w pp2024–pp2026). "
                     "Szczegóły i niepewności: notes/egzaminy.md."),
        },
        "notes": (
            "Wartość w matrix = versionId snapshotu, którego TEKST podstawy obowiązuje uczniów danej klasy w danym roku szkolnym "
            "(dla nowej podstawy SP zawsze pp2026 – kolejne roczniki przechodzą na ten sam tekst; snapshot pp2027 dla SP nie wprowadza zmian). "
            "Stara podstawa SP (rozp. 2017 z późn. zm.) jest stosowana przejściowo jako pp2025 (§ 4 ust. 2 Dz.U. 2026 poz. 378): 2026/27 kl. II, III, V–VIII; "
            "2027/28 kl. III, VI–VIII; 2028/29 kl. VII–VIII; 2029/30 kl. VIII. Wyjątki przedmiotowe (edukacja zdrowotna, zdrowie seksualne, kształcenie obronne "
            "wg pp2026 w klasach starej podstawy; przejściowe HiT/historia/WOS w LO 2024/25) są w 'overrides'. "
            "LO: snapshoty pp2024→pp2025→pp2026 obejmują od razu wszystkie klasy (zmiany 2024 r. objęły wszystkie klasy; nowe przedmioty – edukacja obywatelska "
            "rocznikowo od rocznika 2024, edukacja zdrowotna w kl. I–III – są częścią tych snapshotów). Od 2027/28 kl. I LO → pp2027 (PROJEKT, brak rozporządzenia na "
            "2026-11-27), kl. II–IV → pp2026; pełne wdrożenie 2030/31. 'ramowePlany' wskazuje planId z ramowe-plany.json. Technikum, BS i szkoły dla dorosłych pominięto."
        ),
        "sources": ["Dz.U. 2024 poz. 996, 1019, 781", "Dz.U. 2025 poz. 363, 378, 382", "Dz.U. 2026 poz. 378, 958, 947, 1028",
                    "IBE PIB 22.10.2026 (propozycje podstaw ponadpodstawowych)", "reforma26.men.gov.pl (harmonogram)"],
    }
    with open(os.path.join(OUT, "implementation-matrix.json"), "w", encoding="utf-8") as f:
        json.dump(im, f, ensure_ascii=False, indent=2)
        f.write("\n")
    import importlib.util
    spec = importlib.util.spec_from_file_location(
        "ramowe_plany_data", os.path.join(os.path.dirname(os.path.abspath(__file__)), "ramowe_plany_data.py"))
    rp = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(rp)
    PLANS, RP_NOTES = rp.PLANS, rp.RP_NOTES
    attach_source_ids(PLANS, idx)
    with open(os.path.join(OUT, "ramowe-plany.json"), "w", encoding="utf-8") as f:
        json.dump({"asOf": ASOF, "notes": RP_NOTES, "plans": PLANS}, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print("OK:", ", ".join(sorted(os.listdir(OUT))))


if __name__ == "__main__":
    main()
