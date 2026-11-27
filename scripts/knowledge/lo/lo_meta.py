"""Metadane LO: źródła, klasy (wg ramowych planów nauczania), podstawy prawne i generowanie _index.json."""
import json
import os

ISAP = "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU%s"


def _src(y, p, folder, sid):
    p4 = "%04d" % p
    return {"id": sid, "rawPath": "knowledge/raw/lo/%s/D%s%s.pdf" % (folder, y, p4),
            "textPath": "knowledge/text/lo/%s/D%s%s.txt" % (folder, y, p4),
            "isap": ISAP % ("%s%07d" % (y, p))}


SOURCES = {
    "2018/467": _src(2018, 467, "pp2024", "lo-dzu-2018-467"),
    "2024/1019": _src(2024, 1019, "pp2024", "lo-pp2024-dzu-2024-1019"),
    "2025/382": _src(2025, 382, "pp2025", "lo-pp2025-dzu-2025-382"),
    "2025/1035": _src(2025, 1035, "pp2025", "lo-pp2025-dzu-2025-1035"),
    "2026/947": _src(2026, 947, "pp2026", "lo-pp2026-dzu-2026-947"),
    "2024/781": _src(2024, 781, "pp2024", "lo-pp2024-ramowe-dzu-2024-781"),
    "2025/363": _src(2025, 363, "pp2025", "lo-pp2025-ramowe-dzu-2025-363"),
    "2026/1028": _src(2026, 1028, "pp2026", "lo-pp2026-ramowe-dzu-2026-1028"),
}

ACT_BASE = "Dz.U. 2018 poz. 467 z późn. zm."
ACT_2024 = ACT_BASE + " – załącznik nr 1 w brzmieniu nadanym przez Dz.U. 2024 poz. 1019"

LB = {
    "2018/467": {"title": "Rozporządzenie Ministra Edukacji Narodowej z dnia 30 stycznia 2018 r. w sprawie podstawy "
                          "programowej kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz branżowej szkoły "
                          "II stopnia", "dzU": "Dz.U. 2018 poz. 467", "date": "2018-01-30"},
    "2024/1019": {"title": "Rozporządzenie Ministra Edukacji z dnia 28 czerwca 2024 r. zmieniające rozporządzenie w sprawie "
                           "podstawy programowej kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz "
                           "branżowej szkoły II stopnia", "dzU": "Dz.U. 2024 poz. 1019", "date": "2024-06-28"},
    "2025/382": {"title": "Rozporządzenie Ministra Edukacji z dnia 6 marca 2025 r. zmieniające rozporządzenie w sprawie "
                          "podstawy programowej kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz "
                          "branżowej szkoły II stopnia", "dzU": "Dz.U. 2025 poz. 382", "date": "2025-03-06"},
    "2025/1035": {"title": "Rozporządzenie Ministra Edukacji z dnia 21 lipca 2025 r. zmieniające rozporządzenie w sprawie "
                           "podstawy programowej kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz "
                           "branżowej szkoły II stopnia", "dzU": "Dz.U. 2025 poz. 1035", "date": "2025-07-21"},
    "2026/947": {"title": "Rozporządzenie Ministra Edukacji z dnia 8 lipca 2026 r. zmieniające rozporządzenie w sprawie "
                          "podstawy programowej kształcenia ogólnego dla liceum ogólnokształcącego, technikum oraz "
                          "branżowej szkoły II stopnia", "dzU": "Dz.U. 2026 poz. 947", "date": "2026-07-08"},
}


def legal(key):
    d = dict(LB[key])
    d["url"] = SOURCES[key]["isap"]
    d["sourceId"] = SOURCES[key]["id"]
    return d


ALL = [1, 2, 3, 4]
R_LATE = ("Zakres rozszerzony realizowany w kl. I–IV; dla WOS, historii muzyki, historii tańca, historii sztuki, "
          "języka łacińskiego i kultury antycznej, filozofii oraz biznesu i zarządzania realizacja może się rozpocząć "
          "w kl. I, II lub III (ramowy plan nauczania).")

# Klasy wg ramowego planu nauczania LO (Dz.U. 2024 poz. 781 zał. nr 4; od 2025/26 – Dz.U. 2025 poz. 363;
# od 2026/27 – Dz.U. 2026 poz. 1028). Klucz: (subjectId, level, variant) -> (grades, uwaga)
GRADES = {
    ("jezyk-polski", "podstawowy", None): (ALL, None),
    ("jezyk-polski", "rozszerzony", None): (ALL, None),
    ("jezyk-obcy-nowozytny", "podstawowy", "III.1.P"): (ALL, None),
    ("jezyk-obcy-nowozytny", "rozszerzony", "III.1.R"): (ALL, None),
    ("jezyk-obcy-nowozytny", None, "III.DJ"): (ALL, "Wariant dla oddziałów/szkół dwujęzycznych (dodatkowe godziny wg ramowego planu)."),
    ("drugi-jezyk-obcy", None, "III.2.0"): (ALL, "Ramowy plan: „Drugi język obcy nowożytny albo język łaciński” – 2 godz. w kl. I–IV."),
    ("drugi-jezyk-obcy", None, "III.2"): (ALL, "Ramowy plan: „Drugi język obcy nowożytny albo język łaciński” – 2 godz. w kl. I–IV."),
    ("jezyk-lacinski", "podstawowy", "od-podstaw"): (ALL, "Nowy przedmiot od 2024/25 (zamiast drugiego języka obcego nowożytnego); warianty nie mają oficjalnych kodów – nazwy wariantów nadane przez nas."),
    ("jezyk-lacinski", "podstawowy", "kontynuacja"): (ALL, "Nowy przedmiot od 2024/25 (zamiast drugiego języka obcego nowożytnego); warianty nie mają oficjalnych kodów – nazwy wariantów nadane przez nas."),
    ("filozofia", "podstawowy", None): ([1], "Jeden z przedmiotów do wyboru dyrektora (filozofia/plastyka/muzyka/język łaciński i kultura antyczna) – 1 godz. w kl. I."),
    ("filozofia", "rozszerzony", None): (ALL, R_LATE),
    ("jezyk-lacinski-i-kultura-antyczna", "podstawowy", None): ([1], "Jeden z przedmiotów do wyboru dyrektora – 1 godz. w kl. I."),
    ("jezyk-lacinski-i-kultura-antyczna", "rozszerzony", None): (ALL, R_LATE),
    ("muzyka", "podstawowy", None): ([1], "Jeden z przedmiotów do wyboru dyrektora – 1 godz. w kl. I."),
    ("plastyka", "podstawowy", None): ([1], "Jeden z przedmiotów do wyboru dyrektora – 1 godz. w kl. I."),
    ("historia-muzyki", "rozszerzony", None): (ALL, R_LATE),
    ("historia-tanca", "rozszerzony", None): (ALL, R_LATE + " Przedmiot nowy w załączniku z 2024 r."),
    ("historia-sztuki", "rozszerzony", None): (ALL, R_LATE),
    ("historia", "podstawowy", None): (ALL, "W kl. IV realizowana nie dłużej niż do końca stycznia."),
    ("historia", "rozszerzony", None): (ALL, None),
    ("wiedza-o-spoleczenstwie", "rozszerzony", None): (ALL, "Od 2022 r. WOS w LO tylko w zakresie rozszerzonym. " + R_LATE),
    ("geografia", "podstawowy", None): ([1, 2, 3], None),
    ("geografia", "rozszerzony", None): (ALL, None),
    ("biznes-i-zarzadzanie", "podstawowy", None): ([1, 2], "Realizowany tylko w kl. I albo tylko w kl. II, albo w kl. I i II (decyzja dyrektora)."),
    ("biznes-i-zarzadzanie", "rozszerzony", None): (ALL, R_LATE),
    ("biologia", "podstawowy", None): ([1, 2, 3], None),
    ("biologia", "rozszerzony", None): (ALL, None),
    ("chemia", "podstawowy", None): ([1, 2, 3], None),
    ("chemia", "rozszerzony", None): (ALL, None),
    ("fizyka", "podstawowy", None): ([1, 2, 3], None),
    ("fizyka", "rozszerzony", None): (ALL, None),
    ("matematyka", "podstawowy", None): (ALL, None),
    ("matematyka", "rozszerzony", None): (ALL, None),
    ("informatyka", "podstawowy", None): ([1, 2, 3], None),
    ("informatyka", "rozszerzony", None): (ALL, None),
    ("wychowanie-fizyczne", "podstawowy", None): (ALL, None),
    ("edukacja-dla-bezpieczenstwa", "podstawowy", None): ([1], None),
    ("wychowanie-do-zycia-w-rodzinie", "podstawowy", None): ([1, 2, 3], "Zajęcia nieobowiązkowe (rodzic/pełnoletni uczeń może zgłosić rezygnację); kl. I–III LO wg rozp. MEN z 12.08.1999 (t.j. Dz.U. 2023 poz. 2431), 14 godz. rocznie."),
    ("etyka", "podstawowy", None): (ALL, "Wymiar godzin religii/etyki wg odrębnych przepisów (rozp. w sprawie organizacji nauki religii)."),
    ("jezyk-mniejszosci-narodowej-lub-etnicznej", "podstawowy", None): (ALL, "Wymiar godzin wg odrębnych przepisów (art. 13 ust. 3 ustawy o systemie oświaty)."),
    ("jezyk-mniejszosci-narodowej-lub-etnicznej", "rozszerzony", None): (ALL, "Wymiar godzin wg odrębnych przepisów."),
    ("jezyk-regionalny-kaszubski", "podstawowy", None): (ALL, "Wymiar godzin wg odrębnych przepisów (art. 13 ust. 3 ustawy o systemie oświaty)."),
    ("jezyk-regionalny-kaszubski", "rozszerzony", None): (ALL, "Wymiar godzin wg odrębnych przepisów."),
    ("historia-i-terazniejszosc", "podstawowy", None): ([2], "Podstawa przejściowa (zał. nr 5) – tylko dla uczniów, którzy rozpoczęli naukę przed 1.09.2024; w LO w r. szk. 2024/2025 tylko w kl. II (przedmiot w kl. I–II wg ramowego planu z 2022 r.). Od 2025/26 nie występuje w LO dla młodzieży."),
    ("edukacja-obywatelska", "podstawowy", None): ([2, 3], "Ramowy plan od 2025/26: kl. II – 2 godz., kl. III – 1 godz.; podstawę stosuje się od 2025/26 w kl. II, od 2026/27 także w kl. III."),
    ("edukacja-zdrowotna", "podstawowy", None): ([1, 2, 3], None),
    ("edukacja-zdrowotna-zdrowie-seksualne", "podstawowy", None): ([1, 2, 3], "Nowy przedmiot od 2026/27 (wydzielony z edukacji zdrowotnej); wymiar godzin i zasady udziału wg przepisów wydanych na podstawie art. 4 ust. 3 ustawy o planowaniu rodziny. Wymagania podzielone wg lat nauczania przedmiotu (nie klas)."),
}

ACT_OVERRIDES = {
    ("pp2024", "historia-i-terazniejszosc"): ACT_BASE + " – załącznik nr 5 dodany przez Dz.U. 2024 poz. 1019 (HiT dla uczniów, którzy rozpoczęli kształcenie przed 1.09.2024)",
    ("pp2025", "edukacja-obywatelska"): ACT_BASE + " – część „EDUKACJA OBYWATELSKA ZAKRES PODSTAWOWY” dodana do zał. nr 1 przez Dz.U. 2025 poz. 382",
    ("pp2025", "edukacja-zdrowotna"): ACT_BASE + " – część „EDUKACJA ZDROWOTNA ZAKRES PODSTAWOWY” dodana do zał. nr 1 przez Dz.U. 2025 poz. 382 (zm. Dz.U. 2025 poz. 1035)",
    ("pp2025", "wychowanie-fizyczne"): ACT_BASE + " – część „WYCHOWANIE FIZYCZNE ZAKRES PODSTAWOWY” zał. nr 1 w brzmieniu nadanym przez Dz.U. 2025 poz. 1035",
    ("pp2026", "edukacja-zdrowotna"): ACT_BASE + " – część „EDUKACJA ZDROWOTNA ZAKRES PODSTAWOWY” zał. nr 1 w brzmieniu nadanym przez Dz.U. 2026 poz. 947",
    ("pp2026", "edukacja-zdrowotna-zdrowie-seksualne"): ACT_BASE + " – część „EDUKACJA ZDROWOTNA – ZDROWIE SEKSUALNE ZAKRES PODSTAWOWY” dodana do zał. nr 1 przez Dz.U. 2026 poz. 947",
}

CONFIDENCE = {
    # przedmioty z wzorami / tabelami – patrz notatki
    ("matematyka", "podstawowy", None): "medium",
    ("matematyka", "rozszerzony", None): "medium",
}

EXTRA_NOTES = {
    ("matematyka", "podstawowy", None): "Wzory matematyczne odtworzone z PDF: indeksy górne/dolne zapisano znakami Unicode (np. a², aₙ) lub notacją ^{…}/_{…}; ułamki i symbole Newtona z wielopoziomowego składu PDF poprawiono ręcznie tam, gdzie wskazano w notatkach (knowledge/notes/lo-podstawy.md).",
    ("matematyka", "rozszerzony", None): "Wzory matematyczne odtworzone z PDF: indeksy górne/dolne zapisano znakami Unicode (np. a², aₙ) lub notacją ^{…}/_{…}; ułamki i symbole Newtona z wielopoziomowego składu PDF poprawiono ręcznie tam, gdzie wskazano w notatkach (knowledge/notes/lo-podstawy.md).",
    ("chemia", "podstawowy", None): "Wzory chemiczne: indeksy dolne/górne zapisano znakami Unicode (np. H₂SO₄, Fe³⁺).",
    ("chemia", "rozszerzony", None): "Wzory chemiczne: indeksy dolne/górne zapisano znakami Unicode (np. H₂SO₄, Fe³⁺).",
    ("edukacja-obywatelska", "podstawowy", None): "Tabele wymagań: znaki „X” zapisano w polu goalRefs elementu ({cele: […], umiejetnosci: […]}) – numery celów kształcenia i umiejętności z nagłówków tabel.",
    ("edukacja-zdrowotna", "podstawowy", None): None,
    ("wychowanie-fizyczne", "podstawowy", None): None,
}


def subject_meta(version, sid, level, variant):
    g = GRADES.get((sid, level, variant))
    if g is None:
        raise SystemExit("Brak klas dla %s %s %s" % (sid, level, variant))
    grades, note = g
    act = ACT_OVERRIDES.get((version, sid), ACT_2024)
    extra = EXTRA_NOTES.get((sid, level, variant))
    if version == "pp2025" and sid in ("edukacja-zdrowotna", "wychowanie-fizyczne"):
        extra = ("Tabele wymagań: znaki „X” zapisano w polu goalRefs elementu ({cele: […], umiejetnosci: […]}) – numery "
                 "celów kształcenia i umiejętności z nagłówków tabel.")
    return {"grades": grades, "act": act, "note": " ".join(x for x in (note, extra) if x) or None,
            "confidence": CONFIDENCE.get((sid, level, variant)), "gradesNote": note}


# ----------------------------------------------------------------------------------------------------------------------
# _index.json

SUBJECT_ORDER = [
    "jezyk-polski", "jezyk-obcy-nowozytny", "drugi-jezyk-obcy", "jezyk-lacinski", "matematyka", "historia",
    "historia-i-terazniejszosc", "edukacja-obywatelska", "wiedza-o-spoleczenstwie", "biologia", "chemia", "fizyka",
    "geografia", "informatyka", "biznes-i-zarzadzanie", "filozofia", "jezyk-lacinski-i-kultura-antyczna", "muzyka",
    "historia-muzyki", "plastyka", "historia-sztuki", "historia-tanca", "wychowanie-fizyczne",
    "edukacja-dla-bezpieczenstwa", "edukacja-zdrowotna", "edukacja-zdrowotna-zdrowie-seksualne",
    "wychowanie-do-zycia-w-rodzinie", "etyka", "jezyk-mniejszosci-narodowej-lub-etnicznej", "jezyk-regionalny-kaszubski",
]

NAMES = {
    "jezyk-polski": "Język polski", "jezyk-obcy-nowozytny": "Język obcy nowożytny",
    "drugi-jezyk-obcy": "Drugi język obcy nowożytny", "jezyk-lacinski": "Język łaciński", "matematyka": "Matematyka",
    "historia": "Historia", "historia-i-terazniejszosc": "Historia i teraźniejszość",
    "edukacja-obywatelska": "Edukacja obywatelska", "wiedza-o-spoleczenstwie": "Wiedza o społeczeństwie",
    "biologia": "Biologia", "chemia": "Chemia", "fizyka": "Fizyka", "geografia": "Geografia",
    "informatyka": "Informatyka", "biznes-i-zarzadzanie": "Biznes i zarządzanie", "filozofia": "Filozofia",
    "jezyk-lacinski-i-kultura-antyczna": "Język łaciński i kultura antyczna", "muzyka": "Muzyka",
    "historia-muzyki": "Historia muzyki", "plastyka": "Plastyka", "historia-sztuki": "Historia sztuki",
    "historia-tanca": "Historia tańca", "wychowanie-fizyczne": "Wychowanie fizyczne",
    "edukacja-dla-bezpieczenstwa": "Edukacja dla bezpieczeństwa", "edukacja-zdrowotna": "Edukacja zdrowotna",
    "edukacja-zdrowotna-zdrowie-seksualne": "Edukacja zdrowotna – zdrowie seksualne",
    "wychowanie-do-zycia-w-rodzinie": "Wychowanie do życia w rodzinie", "etyka": "Etyka",
    "jezyk-mniejszosci-narodowej-lub-etnicznej": "Język mniejszości narodowej lub etnicznej",
    "jezyk-regionalny-kaszubski": "Język regionalny – język kaszubski",
}

SUMMARY = {
    "pp2024": ("Podstawa programowa LO (i technikum) z rozporządzenia MEN z 30.01.2018 r. (Dz.U. 2018 poz. 467) w brzmieniu "
               "nadanym rozporządzeniem ME z 28.06.2024 r. (Dz.U. 2024 poz. 1019), stosowana od 1.09.2024 we wszystkich klasach "
               "LO (z wyjątkami przejściowymi). Rozporządzenie z 2024 r. zastąpiło w całości załącznik nr 1 – tzw. „uszczuplenie” "
               "podstawy (ograniczenie zakresu wymagań w większości przedmiotów). Wprowadzono przedmiot język łaciński (alternatywa "
               "dla drugiego języka obcego) i historię tańca w zakresie rozszerzonym. Historia i teraźniejszość nie występuje już "
               "w nowym brzmieniu zał. nr 1 – dla uczniów, którzy zaczęli naukę przed 1.09.2024, obowiązuje przejściowo zał. nr 5 "
               "(HiT tylko w kl. II w 2024/25). WOS w LO tylko w zakresie rozszerzonym (od 2022). Dla uczniów, którzy rozpoczęli "
               "naukę przed 1.09.2022, historia i WOS wg zał. nr 4 (kl. IV w 2024/25) – tej podstawy przejściowej nie strukturyzowano. "
               "Podstawy przedsiębiorczości (stara podstawa) tylko w kl. III w 2024/25 – nie strukturyzowano."),
    "pp2025": ("Od 1.09.2025 obowiązują zmiany z Dz.U. 2025 poz. 382 i poz. 1035. Nowy przedmiot edukacja obywatelska (zakres "
               "podstawowy; kl. II od 2025/26 i kl. III od 2026/27, 2+1 godz.) – zastępuje w praktyce historię i teraźniejszość, "
               "która w LO dla młodzieży wygasła po r. szk. 2024/25. Nowy przedmiot edukacja zdrowotna (kl. I–III) w miejsce "
               "uchylonego wychowania do życia w rodzinie (w 2025/26 udział w EZ był dobrowolny – wg odrębnego rozporządzenia "
               "o sposobie nauczania). Nowe brzmienie wychowania fizycznego (Dz.U. 2025 poz. 1035), który zmienił też tabelę "
               "powiązań w warunkach realizacji edukacji zdrowotnej. Pozostałe przedmioty – bez zmian względem pp2024 (dziedziczone)."),
    "pp2026": ("Od 1.09.2026 obowiązuje zmiana z Dz.U. 2026 poz. 947: nowe brzmienie edukacji zdrowotnej (9 działów, bez treści "
               "o zdrowiu seksualnym; obowiązkowa wg ramowego planu Dz.U. 2026 poz. 1028 – 2 godz. w cyklu w dwóch z klas I–III) "
               "oraz nowy przedmiot „edukacja zdrowotna – zdrowie seksualne” (wymagania wg lat nauczania; udział wg przepisów "
               "wydanych na podstawie ustawy o planowaniu rodziny). Reforma „Kompas Jutra” w LO NIE weszła od 1.09.2026 – nowa "
               "podstawa dla szkół ponadpodstawowych planowana jest od 1.09.2027 (klasy I). Pozostałe przedmioty bez zmian "
               "(dziedziczone z pp2024/pp2025)."),
}

LEGAL = {
    "pp2024": ["2018/467", "2024/1019"],
    "pp2025": ["2018/467", "2024/1019", "2025/382", "2025/1035"],
    "pp2026": ["2018/467", "2024/1019", "2025/382", "2025/1035", "2026/947"],
}

REMOVED = {
    "pp2025": {"wychowanie-do-zycia-w-rodzinie", "historia-i-terazniejszosc"},
}

CHANGE_NOTES = {
    ("pp2024", None): "Brzmienie z Dz.U. 2024 poz. 1019 (nowy zał. nr 1, „uszczuplenie” podstawy z 2024 r.); szczegółowego porównania z brzmieniem 2018–2023 nie wykonano.",
    ("pp2024", "jezyk-lacinski"): "Nowy przedmiot w zał. nr 1 od 1.09.2024 (stosowany od 2024/25 w kl. I i II, dalej w kolejnych klasach).",
    ("pp2024", "historia-tanca"): "Nowy przedmiot (zakres rozszerzony) od 1.09.2024 (stosowany od 2024/25 w kl. I i II, dalej w kolejnych).",
    ("pp2024", "historia-i-terazniejszosc"): "Podstawa przejściowa – zał. nr 5 (HiT dla rozpoczynających naukę przed 1.09.2024); tylko kl. II w 2024/25.",
    ("pp2025", "edukacja-obywatelska"): "Nowy przedmiot (Dz.U. 2025 poz. 382), kl. II od 2025/26, kl. III od 2026/27.",
    ("pp2025", "edukacja-zdrowotna"): "Nowy przedmiot (Dz.U. 2025 poz. 382) zamiast wychowania do życia w rodzinie; tabela powiązań w warunkach realizacji zmieniona przez Dz.U. 2025 poz. 1035.",
    ("pp2025", "wychowanie-fizyczne"): "Nowe brzmienie podstawy WF (Dz.U. 2025 poz. 1035), m.in. 9 działów w tabelach z odniesieniami do celów i umiejętności.",
    ("pp2026", "edukacja-zdrowotna"): "Nowe brzmienie (Dz.U. 2026 poz. 947): 6 celów, 9 działów; treści o zdrowiu seksualnym przeniesione do osobnego przedmiotu.",
    ("pp2026", "edukacja-zdrowotna-zdrowie-seksualne"): "Nowy przedmiot (Dz.U. 2026 poz. 947) od 2026/27, kl. I–III.",
}


def _entry_from_rec(version, rec, changed=True, change_note=None, inherits=None, file=None):
    j = rec["json"] if "json" in rec else rec
    note = change_note
    gn = GRADES.get((j["subjectId"], j["level"], j["variant"]), (None, None))[1]
    if gn and note:
        note = note + " Klasy: " + gn
    elif gn:
        note = "Klasy: " + gn
    return {
        "subjectId": j["subjectId"],
        "name": j["subjectName"],
        "stage": "lo",
        "level": j["level"],
        "variant": j["variant"],
        "grades": j["grades"],
        "file": file,
        "inheritsFrom": inherits,
        "changed": changed,
        "changeNote": note,
    }


def _sort_key(e):
    sid = e["subjectId"]
    lv = {"podstawowy": 0, None: 1, "rozszerzony": 2}.get(e["level"], 3)
    return (SUBJECT_ORDER.index(sid) if sid in SUBJECT_ORDER else 99, lv, e["variant"] or "")


def write_indexes(root, produced):
    """produced: {version: [rec,…]} – rekordy wygenerowane w tym przebiegu. Dziedziczenie liczone z plików na dysku."""
    base = os.path.join(root, "knowledge/structured")

    def load_dir(v):
        d = os.path.join(base, v, "lo")
        recs = {}
        if os.path.isdir(d):
            for fn in sorted(os.listdir(d)):
                if fn.endswith(".json") and not fn.startswith("_"):
                    with open(os.path.join(d, fn), encoding="utf-8") as f:
                        recs[fn] = json.load(f)
        return recs

    order = ["pp2024", "pp2025", "pp2026"]
    state = {}   # (sid, level, variant) -> (version_with_file, fname, json)
    for v in order:
        recs = load_dir(v)
        if not recs and v not in produced:
            continue
        entries = []
        own = {}
        for fn, j in recs.items():
            own[(j["subjectId"], j["level"], j["variant"])] = (fn, j)
        # usunięte przedmioty
        for key in list(state):
            if key[0] in REMOVED.get(v, set()):
                del state[key]
        keys = set(state) | set(own)
        for key in keys:
            if key in own:
                fn, j = own[key]
                note = CHANGE_NOTES.get((v, key[0])) or (CHANGE_NOTES.get((v, None)) if v == "pp2024" else None)
                entries.append(_entry_from_rec(v, j, changed=True, change_note=note, file=fn))
                state[key] = (v, fn, j)
            else:
                pv, fn, j = state[key]
                e = _entry_from_rec(v, j, changed=False, change_note="Bez zmian – dziedziczone z %s." % pv,
                                    inherits=pv, file=None)
                # klasy mogą się zmieniać między wersjami
                g = GRADES.get(key)
                if g:
                    e["grades"] = g[0]
                entries.append(e)
        entries.sort(key=_sort_key)
        idx = {
            "versionId": v,
            "school": "lo",
            "effectiveFrom": "%s-09-01" % v[2:],
            "legalBasis": [legal(k) for k in LEGAL[v]],
            "summary": SUMMARY[v],
            "subjects": entries,
        }
        with open(os.path.join(base, v, "lo", "_index.json"), "w", encoding="utf-8") as f:
            json.dump(idx, f, ensure_ascii=False, indent=2)
            f.write("\n")
