"""Dane ramowych planów nauczania (SP i LO) — przepisane ręcznie z tabel załączników do rozporządzeń.

Źródła (knowledge/raw/context/ramowe-plany/): D20240781.pdf (Dz.U. 2024 poz. 781), D20250363.pdf (Dz.U. 2025 poz. 363),
D20260380.pdf (Dz.U. 2026 poz. 380), D20261028.pdf (Dz.U. 2026 poz. 1028), D20240080.pdf (t.j. planów z 2019 r., Dz.U. 2024 poz. 80).
Godziny = tygodniowy wymiar godzin w danej klasie (klucze "1"–"8" dla SP, "1"–"4" dla LO).
Moduł importowany przez build_meta.py (nie uruchamiać samodzielnie).
"""


def E(year, poz):
    return f"https://api.sejm.gov.pl/eli/acts/DU/{year}/{poz}/text/O/D{year}{poz:04d}.pdf"


def h(grades, val):
    return {str(g): val for g in grades}


def s(subject_id, name, hours=None, notes=None, alternatives=None, total=None, flexible=None, block=None):
    d = {"subjectId": subject_id, "name": name, "hoursPerGrade": hours}
    if total is None and hours:
        total = sum(v for v in hours.values() if isinstance(v, (int, float)))
    d["hoursTotal"] = total
    if flexible:
        d["flexibleGrades"] = flexible
    if alternatives:
        d["alternatives"] = alternatives
    if block:
        d["block"] = block
    if notes:
        d["notes"] = notes
    return d


IV_VIII = [4, 5, 6, 7, 8]
I_III = [1, 2, 3]

OTHER_SP_COMMON = [
    {"name": "Religia/etyka", "subjectId": "etyka", "notes": "Wymiar wg przepisów wydanych na podstawie art. 12 ust. 2 ustawy o systemie oświaty (zwykle 2 h/tydz.); poza obowiązkowymi godzinami."},
    {"name": "Język mniejszości narodowej/etnicznej, język regionalny, własna historia i kultura", "subjectId": None, "notes": "Wymiar wg przepisów na podstawie art. 13 ust. 3 ustawy o systemie oświaty."},
    {"name": "Zajęcia z zakresu doradztwa zawodowego", "subjectId": None, "hoursPerYear": {"7": 10, "8": 10}, "notes": "Minimum 10 h w roku w kl. VII i VIII (20 h w dwuletnim okresie)."},
    {"name": "Zajęcia rewalidacyjne", "subjectId": None, "notes": "Min. 12 h/tydz. na oddział specjalny, 2 h/tydz. na ucznia w oddziale ogólnodostępnym/integracyjnym."},
]
EZZS_SP = {"name": "Edukacja zdrowotna – zdrowie seksualne (nieobowiązkowy)", "subjectId": "edukacja-zdrowotna-zdrowie-seksualne",
           "hoursPerYear": {"4": 1, "5": 1, "6": 1, "7": 2, "8": 2},
           "notes": "Godziny w ROKU szkolnym (Dz.U. 2026 poz. 966 § 2): kl. IV–VI po 1 h, kl. VII–VIII po 2 h; pisemna rezygnacja rodziców/pełnoletniego ucznia; bez oceny. Godziny pochodzą z pomniejszenia edukacji zdrowotnej."}

EW_NOTE_2024 = ("Kształcenie zintegrowane: edukacja polonistyczna, matematyczna, społeczna, przyrodnicza, plastyczna, techniczna, informatyczna, "
                "muzyczna, językowa (język obcy) i WF; podziału godzin dokonuje nauczyciel; WF 3 h/tydz. Przy nauczycielach specjalistach: "
                "plastyka/informatyka/muzyka po 1 h, WF 3 h, język obcy 2 h.")
EW_NOTE_2026 = ("Kształcenie zintegrowane (Reforma26): edukacja polonistyczna, w zakresie języka obcego, matematyczna, przyrodnicza, społeczna, "
                "artystyczna (plastyka, muzyka), techniczna i informatyczna oraz WF (3 h/tydz.); podziału godzin dokonuje nauczyciel. Przy nauczycielach "
                "specjalistach: plastyka i muzyka po 1 h, technika i informatyka po 1 h, WF 1, 2 lub 3 h, język obcy 2 h.")

# ---------------- SP: plan 2024 (stara podstawa) ----------------
SP_OLD_IV_VIII = [
    s("jezyk-polski", "Język polski", h(IV_VIII, 5)),
    s("jezyk-obcy-nowozytny", "Język obcy nowożytny", h(IV_VIII, 3), notes="+2 h w kl. VII i VIII w oddziałach dwujęzycznych."),
    s("drugi-jezyk-obcy", "Drugi język obcy nowożytny albo język łaciński", {"7": 2, "8": 2}, alternatives=["jezyk-lacinski"],
      notes="Nie dotyczy uczniów z niepełnosprawnością intelektualną w stopniu lekkim (na wniosek mogą); w planie 2024 – zamiast tego technika."),
    s("muzyka", "Muzyka", {"4": 1, "5": 1, "6": 1, "7": 1}),
    s("plastyka", "Plastyka", {"4": 1, "5": 1, "6": 1, "7": 1}),
    s("historia", "Historia", {"4": 1, "5": 2, "6": 2, "7": 2, "8": 2}),
    s("wiedza-o-spoleczenstwie", "Wiedza o społeczeństwie", {"8": 2}),
    s("przyroda", "Przyroda", {"4": 2}),
    s("geografia", "Geografia", {"5": 1, "6": 1, "7": 2, "8": 1}),
    s("biologia", "Biologia", {"5": 1, "6": 1, "7": 2, "8": 1}),
    s("chemia", "Chemia", {"7": 2, "8": 2}),
    s("fizyka", "Fizyka", {"7": 2, "8": 2}),
    s("matematyka", "Matematyka", h(IV_VIII, 4)),
    s("informatyka", "Informatyka", h(IV_VIII, 1)),
    s("technika", "Technika", {"4": 1, "5": 1, "6": 1}),
    s("wychowanie-fizyczne", "Wychowanie fizyczne", h(IV_VIII, 4)),
    s("edukacja-dla-bezpieczenstwa", "Edukacja dla bezpieczeństwa", {"8": 1}),
    s("zajecia-z-wychowawca", "Zajęcia z wychowawcą", h(IV_VIII, 1)),
]


def pick(subjects, grades, replace=None, drop=()):
    """Zwraca kopię listy przedmiotów z godzinami ograniczonymi do podanych klas (plany przejściowe)."""
    out = []
    keep = {str(g) for g in grades}
    for subj in subjects:
        if subj["subjectId"] in drop:
            continue
        hrs = {k: v for k, v in (subj["hoursPerGrade"] or {}).items() if k in keep}
        if not hrs:
            continue
        n = dict(subj)
        n["hoursPerGrade"] = hrs
        n["hoursTotal"] = sum(hrs.values())
        n["hoursTotalNote"] = "suma tylko dla klas objętych tym planem przejściowym"
        out.append(n)
    return out


PLANS = []

PLANS.append({
    "planId": "sp-2024",
    "name": "Ramowy plan nauczania dla szkoły podstawowej (zał. nr 1 do Dz.U. 2024 poz. 781)",
    "school": "sp",
    "status": "archiwalny",
    "validFor": "Rok szkolny 2024/2025, wszystkie klasy I–VIII (od 2025/26 zastąpiony brzmieniem z Dz.U. 2025 poz. 363).",
    "applies": [{"schoolYear": "2024/2025", "grades": [1, 2, 3, 4, 5, 6, 7, 8]}],
    "versionIds": ["pp2024"],
    "legalBasis": [{"title": "Rozporządzenie Ministra Edukacji z dnia 20 maja 2024 r. w sprawie ramowych planów nauczania dla publicznych szkół",
                    "dzU": "Dz.U. 2024 poz. 781", "date": "2024-05-20", "annex": "zał. nr 1", "url": E(2024, 781), "sourceId": "ctx-rp-dzu-2024-781"}],
    "subjects": [s("edukacja-wczesnoszkolna", "Edukacja wczesnoszkolna", h(I_III, 20), notes=EW_NOTE_2024)] + SP_OLD_IV_VIII,
    "totals": {"obligatoryPerGrade": {"1": 20, "2": 20, "3": 20, "4": 24, "5": 25, "6": 25, "7": 32, "8": 31},
               "bilingualExtra": {"7": 2, "8": 2},
               "stageTotals": {"1-3": 60, "4-8": 137},
               "directorHours": {"1-3": 3, "4-8": 4},
               "grandTotal": {"1-3": 63, "4-8": 141}},
    "otherActivities": OTHER_SP_COMMON + [
        {"name": "Wychowanie do życia w rodzinie", "subjectId": "wychowanie-do-zycia-w-rodzinie",
         "notes": "Kl. IV–VIII; wymiar wg przepisów na podstawie art. 4 ust. 3 ustawy o planowaniu rodziny; udział za zgodą (możliwa rezygnacja)."}],
    "rules": ["Godziny do dyspozycji dyrektora: 3 w kl. I–III i 4 w kl. IV–VIII (w całym etapie).",
              "Podział na grupy: informatyka i języki obce >24 uczniów; WF do 26 uczniów; ćwiczenia >30 uczniów (§ 7)."],
    "extended": None,
})

PLANS.append({
    "planId": "sp-2025",
    "name": "Ramowy plan nauczania dla szkoły podstawowej (zał. nr 1 do Dz.U. 2024 poz. 781 w brzmieniu Dz.U. 2025 poz. 363)",
    "school": "sp",
    "status": "archiwalny",
    "validFor": "Rok szkolny 2025/2026, wszystkie klasy I–VIII (od 2026/27 zastąpiony przez Dz.U. 2026 poz. 1028).",
    "applies": [{"schoolYear": "2025/2026", "grades": [1, 2, 3, 4, 5, 6, 7, 8]}],
    "versionIds": ["pp2025"],
    "legalBasis": [{"title": "Rozporządzenie Ministra Edukacji z dnia 12 marca 2025 r. zmieniające rozporządzenie w sprawie ramowych planów nauczania dla publicznych szkół",
                    "dzU": "Dz.U. 2025 poz. 363", "date": "2025-03-12", "annex": "zał. nr 1 (nowe brzmienie zał. nr 1 do Dz.U. 2024 poz. 781)",
                    "url": E(2025, 363), "sourceId": "ctx-rp-dzu-2025-363"}],
    "subjects": [s("edukacja-wczesnoszkolna", "Edukacja wczesnoszkolna", h(I_III, 20), notes=EW_NOTE_2024)] + SP_OLD_IV_VIII,
    "totals": {"obligatoryPerGrade": {"1": 20, "2": 20, "3": 20, "4": 24, "5": 25, "6": 25, "7": 32, "8": 31},
               "bilingualExtra": {"7": 2, "8": 2},
               "stageTotals": {"1-3": 60, "4-8": 137},
               "directorHours": {"1-3": 3, "4-8": 4},
               "grandTotal": {"1-3": 63, "4-8": 141}},
    "otherActivities": OTHER_SP_COMMON + [
        {"name": "Edukacja zdrowotna (2025/26 – z możliwością rezygnacji)", "subjectId": "edukacja-zdrowotna", "hoursPerGrade": h(IV_VIII, 1),
         "notes": "Zamiast WDŻ. Wymiar wg Dz.U. 2025 poz. 467 § 3: 1 h/tydz. w kl. IV–VIII (kl. VIII do końca stycznia); rezygnacja pisemna do 25 września; zajęcia nieoceniane."}],
    "rules": ["Godziny do dyspozycji dyrektora: 3 (kl. I–III) i 4 (kl. IV–VIII)."],
    "extended": None,
})

SP_T15 = pick(SP_OLD_IV_VIII, [5, 6, 7, 8]) + [
    s("edukacja-zdrowotna", "Edukacja zdrowotna (obowiązkowa)", {"5": 1, "6": 1, "7": 1, "8": 1},
      notes="Wg nowej podstawy (pp2026). Wymiar pomniejszany w roku o 1 h (kl. V, VI) i 2 h (kl. VII, VIII) na rzecz „zdrowia seksualnego”; kl. VIII do końca stycznia.")]
PLANS.append({
    "planId": "sp-2026-przejsciowy-2026-27",
    "name": "Ramowy plan nauczania dla SP w zakresie klas II, III oraz V–VIII w roku 2026/2027 (zał. nr 15 do Dz.U. 2026 poz. 1028)",
    "school": "sp",
    "status": "obowiazujacy-przejsciowy",
    "validFor": "Tylko rok szkolny 2026/2027: klasy II, III i V–VIII (roczniki uczące się wg starej podstawy).",
    "applies": [{"schoolYear": "2026/2027", "grades": [2, 3, 5, 6, 7, 8]}],
    "versionIds": ["pp2025", "pp2026"],
    "legalBasis": [{"title": "Rozporządzenie Ministra Edukacji z dnia 22 lipca 2026 r. w sprawie ramowych planów nauczania dla publicznych szkół",
                    "dzU": "Dz.U. 2026 poz. 1028", "date": "2026-07-22", "annex": "zał. nr 15 (§ 9 pkt 1, § 10 ust. 2)", "url": E(2026, 1028),
                    "sourceId": "ctx-rp-dzu-2026-1028"}],
    "subjects": [s("edukacja-wczesnoszkolna", "Edukacja wczesnoszkolna", {"2": 20, "3": 20}, notes=EW_NOTE_2024)] + SP_T15,
    "totals": {"obligatoryPerGrade": {"2": 20, "3": 20, "5": 26, "6": 26, "7": 33, "8": 32},
               "bilingualExtra": {"7": 2, "8": 2},
               "stageTotals": {"1-3": 60, "4-8": 141},
               "stageTotalsNote": "sumy pięcioletnie z tabeli (uwzględniają godziny klasy IV zrealizowane wcześniej)",
               "directorHours": {"1-3": 3, "4-8": 4},
               "grandTotal": {"1-3": 63, "4-8": 145}},
    "otherActivities": OTHER_SP_COMMON + [EZZS_SP],
    "rules": ["Nie stosuje się przeznaczenia godzin dyrektorskich na kompetencje fundamentalne (§ 11 ust. 1) ani obowiązkowych bloków (§ 11 ust. 2) w tych klasach.",
              "Tydzień projektowy w 2026/27 fakultatywny w kl. IV–VIII (§ 12 ust. 2)."],
    "extended": None,
})

SP_T16 = pick(SP_OLD_IV_VIII, [6, 7, 8], drop=("edukacja-dla-bezpieczenstwa",)) + [
    s("ksztalcenie-obronne", "Kształcenie obronne", {"8": 1}, notes="Wg nowej podstawy (pp2026) zamiast edukacji dla bezpieczeństwa (od 2027/28)."),
    s("edukacja-zdrowotna", "Edukacja zdrowotna (obowiązkowa)", {"6": 1, "7": 1, "8": 1},
      notes="Wg nowej podstawy (pp2026); pomniejszenie roczne jak w planie sp-2026; kl. VIII do końca stycznia.")]
PLANS.append({
    "planId": "sp-2026-przejsciowy-2027-30",
    "name": "Ramowy plan nauczania dla SP w zakresie klas III oraz VI–VIII w latach 2027/2028–2029/2030 (zał. nr 16 do Dz.U. 2026 poz. 1028)",
    "school": "sp",
    "status": "przyszly-przejsciowy",
    "validFor": "2027/28: kl. III i VI–VIII; 2028/29: kl. VII–VIII; 2029/30: kl. VIII (wygaszanie starej podstawy).",
    "applies": [{"schoolYear": "2027/2028", "grades": [3, 6, 7, 8]}, {"schoolYear": "2028/2029", "grades": [7, 8]},
                {"schoolYear": "2029/2030", "grades": [8]}],
    "versionIds": ["pp2025", "pp2026"],
    "legalBasis": [{"title": "Rozporządzenie Ministra Edukacji z dnia 22 lipca 2026 r. w sprawie ramowych planów nauczania dla publicznych szkół",
                    "dzU": "Dz.U. 2026 poz. 1028", "date": "2026-07-22", "annex": "zał. nr 16 (§ 9 pkt 2, § 10 ust. 3)", "url": E(2026, 1028),
                    "sourceId": "ctx-rp-dzu-2026-1028"}],
    "subjects": [s("edukacja-wczesnoszkolna", "Edukacja wczesnoszkolna", {"3": 20}, notes=EW_NOTE_2024)] + SP_T16,
    "totals": {"obligatoryPerGrade": {"3": 20, "6": 26, "7": 33, "8": 32},
               "bilingualExtra": {"7": 2, "8": 2},
               "stageTotals": {"1-3": 60, "4-8": 140},
               "directorHours": {"1-3": 3, "4-8": 4},
               "grandTotal": {"1-3": 63, "4-8": 144}},
    "otherActivities": OTHER_SP_COMMON + [EZZS_SP],
    "rules": ["Tydzień projektowy fakultatywny w klasach tego planu (2027/28: VI–VIII; 2028/29: VII–VIII; 2029/30: VIII – § 12 ust. 2)."],
    "extended": None,
})

PLANS.append({
    "planId": "sp-2026",
    "name": "Ramowy plan nauczania dla szkoły podstawowej – Reforma26 (zał. nr 1 do Dz.U. 2026 poz. 1028)",
    "school": "sp",
    "status": "obowiazujacy",
    "validFor": "Od 2026/2027 w kl. I i IV, w kolejnych latach także w kolejnych klasach (2027/28: I, II, IV, V; 2028/29: I–VI; 2029/30: I–VII; od 2030/31: I–VIII).",
    "applies": [{"schoolYear": "2026/2027", "grades": [1, 4]}, {"schoolYear": "2027/2028", "grades": [1, 2, 4, 5]},
                {"schoolYear": "2028/2029", "grades": [1, 2, 3, 4, 5, 6]}, {"schoolYear": "2029/2030", "grades": [1, 2, 3, 4, 5, 6, 7]},
                {"schoolYear": "2030/2031", "grades": [1, 2, 3, 4, 5, 6, 7, 8]}],
    "versionIds": ["pp2026", "pp2027"],
    "legalBasis": [
        {"title": "Rozporządzenie Ministra Edukacji z dnia 22 lipca 2026 r. w sprawie ramowych planów nauczania dla publicznych szkół",
         "dzU": "Dz.U. 2026 poz. 1028", "date": "2026-07-22", "annex": "zał. nr 1 (§ 10 ust. 1)", "url": E(2026, 1028), "sourceId": "ctx-rp-dzu-2026-1028"},
        {"title": "Rozporządzenie Ministra Edukacji z dnia 12 marca 2026 r. zmieniające rozporządzenie w sprawie ramowych planów nauczania (pierwsza wersja planu Reformy26; zastąpiona przed wejściem w życie)",
         "dzU": "Dz.U. 2026 poz. 380", "date": "2026-03-12", "annex": "zał. nr 1", "url": E(2026, 380), "sourceId": "ctx-rp-dzu-2026-380"}],
    "subjects": [
        s("edukacja-wczesnoszkolna", "Edukacja wczesnoszkolna", h(I_III, 21), notes=EW_NOTE_2026),
        s("jezyk-polski", "Język polski", h(IV_VIII, 5), block="2 z 5 godzin w dwugodzinnym bloku, 3 h poza blokiem (§ 4 ust. 3 pkt 3)"),
        s("jezyk-obcy-nowozytny", "Język obcy nowożytny", h(IV_VIII, 3), notes="+2 h w kl. VII i VIII w oddziałach dwujęzycznych."),
        s("drugi-jezyk-obcy", "Drugi język obcy nowożytny albo język łaciński", {"7": 2, "8": 2}, alternatives=["jezyk-lacinski"],
          notes="Nie dotyczy uczniów z niepełnosprawnością intelektualną w stopniu lekkim (na wniosek mogą)."),
        s("muzyka", "Muzyka", {"4": 1, "5": 1, "6": 1, "7": 1}),
        s("plastyka", "Plastyka", {"4": 1, "5": 1, "6": 1, "7": 1}),
        s("historia", "Historia", {"4": 1, "5": 2, "6": 2, "7": 2, "8": 2}),
        s("edukacja-obywatelska", "Edukacja obywatelska", {"6": 1, "7": 1}, notes="Nowy przedmiot w SP; zastępuje WOS (dotychczas kl. VIII, 2 h)."),
        s("przyroda", "Przyroda", {"4": 3, "5": 3, "6": 3}, block="3-godzinny blok albo 2-godzinny blok + 1 h (§ 4 ust. 3 pkt 2)",
          notes="Przedmiot interdyscyplinarny (biologia, geografia, chemia, fizyka) – zastępuje przyrodę kl. IV i biologię/geografię kl. V–VI."),
        s("geografia", "Geografia", {"7": 2, "8": 1}),
        s("biologia", "Biologia", {"7": 2, "8": 1}),
        s("chemia", "Chemia", {"7": 1, "8": 2}),
        s("fizyka", "Fizyka", {"7": 1, "8": 2}),
        s("matematyka", "Matematyka", h(IV_VIII, 4)),
        s("informatyka", "Informatyka", h(IV_VIII, 1)),
        s("zajecia-praktyczno-techniczne", "Zajęcia praktyczno-techniczne", {"4": 2, "5": 2, "6": 2}, block="dwugodzinny blok (§ 4 ust. 3 pkt 1)",
          notes="Nowy przedmiot zamiast techniki."),
        s("wychowanie-fizyczne", "Wychowanie fizyczne", h(IV_VIII, 4)),
        s("ksztalcenie-obronne", "Kształcenie obronne", {"8": 1}, notes="Nazwa od Dz.U. 2026 poz. 958/1028 (wcześniej w planie z 12.03.2026: edukacja dla bezpieczeństwa)."),
        s("edukacja-zdrowotna", "Edukacja zdrowotna", h(IV_VIII, 1),
          notes="Obowiązkowa. W każdym roku wymiar zmniejsza się o 1 h w kl. IV–VI i o 2 h w kl. VII–VIII (godziny na „zdrowie seksualne”); w kl. VIII do końca stycznia."),
        s("zajecia-z-wychowawca", "Zajęcia z wychowawcą", h(IV_VIII, 1),
          notes="Co najmniej 1 h w miesiącu na bezpieczne zachowanie w sytuacjach zagrożeń w czasie pokoju i wojny (§ 4 ust. 4)."),
    ],
    "totals": {"obligatoryPerGrade": {"1": 21, "2": 21, "3": 21, "4": 27, "5": 28, "6": 29, "7": 32, "8": 30},
               "bilingualExtra": {"7": 2, "8": 2},
               "stageTotals": {"1-3": 63, "4-8": 146},
               "directorHours": {"1-3": 3, "4-8": 6},
               "grandTotal": {"1-3": 66, "4-8": 152}},
    "otherActivities": OTHER_SP_COMMON + [EZZS_SP],
    "rules": [
        "Godziny dyrektorskie (6 w kl. IV–VIII) także na zajęcia rozwijające kompetencje fundamentalne: językowe, matematyczne, cyfrowe i ruchowe (§ 2 ust. 1 pkt 4 lit. b).",
        "Tydzień projektowy (§ 8, § 12): 5 dni bez zajęć klasowo-lekcyjnych, międzyprzedmiotowe projekty w grupach; obowiązkowo 2027/28 kl. IV–V, 2028/29 IV–VI, 2029/30 IV–VII, od 2030/31 IV–VIII; fakultatywnie w pozostałych klasach.",
        "Bloki: przyroda (3 h lub 2+1), zajęcia praktyczno-techniczne (2 h), język polski (2 z 5 h).",
        "Organ prowadzący może przyznać do 3 dodatkowych godzin tygodniowo na oddział (§ 3).",
    ],
    "extended": None,
})

# ---------------- LO ----------------
LO_ALL = [1, 2, 3, 4]
FPM = s("filozofia", "Filozofia lub plastyka, lub muzyka, lub język łaciński i kultura antyczna (jeden przedmiot ustala dyrektor)", {"1": 1},
        alternatives=["plastyka", "muzyka", "jezyk-lacinski-i-kultura-antyczna"])
LO_CORE_2024 = [
    s("jezyk-polski", "Język polski", h(LO_ALL, 4)),
    s("jezyk-obcy-nowozytny", "Język obcy nowożytny", h(LO_ALL, 3), notes="Oddziały dwujęzyczne: +3, +3, +3, +2 h (łącznie +11)."),
    s("drugi-jezyk-obcy", "Drugi język obcy nowożytny albo język łaciński", h(LO_ALL, 2), alternatives=["jezyk-lacinski"]),
    FPM,
    s("historia", "Historia", {"1": 2, "2": 2, "3": 2, "4": 1}, notes="W kl. IV nie dłużej niż do końca stycznia."),
    s("biznes-i-zarzadzanie", "Biznes i zarządzanie", None, total=2, flexible=[1, 2],
      notes="2 h w cyklu: tylko w kl. I, tylko w kl. II albo w kl. I i II – decyduje dyrektor."),
    s("geografia", "Geografia", {"1": 1, "2": 2, "3": 1}),
    s("biologia", "Biologia", {"1": 1, "2": 2, "3": 1}),
    s("chemia", "Chemia", {"1": 1, "2": 2, "3": 1}),
    s("fizyka", "Fizyka", {"1": 1, "2": 1, "3": 2}),
    s("matematyka", "Matematyka", {"1": 3, "2": 4, "3": 3, "4": 4}),
    s("informatyka", "Informatyka", {"1": 1, "2": 1, "3": 1}),
    s("wychowanie-fizyczne", "Wychowanie fizyczne", h(LO_ALL, 3)),
    s("edukacja-dla-bezpieczenstwa", "Edukacja dla bezpieczeństwa", {"1": 1}),
    s("zajecia-z-wychowawca", "Zajęcia z wychowawcą", h(LO_ALL, 1)),
]
EO_LO = s("edukacja-obywatelska", "Edukacja obywatelska", {"2": 2, "3": 1}, notes="Od roczników rozpoczynających naukę 1.09.2024 (zastępuje godziny HiT).")

EXT_SUBJECTS_8 = ["jezyk-polski", "wiedza-o-spoleczenstwie", "historia-muzyki", "historia-tanca", "historia-sztuki",
                  "jezyk-lacinski-i-kultura-antyczna", "filozofia", "biznes-i-zarzadzanie"]
EXT_SUBJECTS_6 = ["jezyk-obcy-nowozytny", "historia", "geografia", "biologia", "chemia", "fizyka", "matematyka", "informatyka"]


def lo_ext(note_extra=None):
    d = {
        "minSubjects": 2,
        "maxSubjects": 3,
        "hoursTotal": 22,
        "hoursPerGrade": {"1": 4, "2": 5, "3": 7, "4": 6},
        "subjects": EXT_SUBJECTS_8 + EXT_SUBJECTS_6,
        "hoursPerSubject": {**{k: 8 for k in EXT_SUBJECTS_8}, **{k: 6 for k in EXT_SUBJECTS_6}},
        "hoursPerSubjectNote": "Łączna tygodniowa liczba godzin w czteroletnim cyklu ponad zakres podstawowy: 8 h (polski, WOS, historia muzyki, historia tańca, historia sztuki, łacina i k.a., filozofia, biznes i zarządzanie) albo 6 h (język obcy, historia, geografia, biologia, chemia, fizyka, matematyka, informatyka).",
        "startRules": "Rozszerzenia realizowane w kl. I–IV; WOS, historia muzyki, historia tańca, historia sztuki, łacina i k.a., filozofia oraz biznes i zarządzanie mogą rozpocząć się w kl. I, II lub III.",
        "notes": ("Przedmioty rozszerzone ustala dyrektor (po opinii rady szkoły/rady pedagogicznej, rady rodziców i samorządu), uczeń wybiera 2 albo 3. "
                  "Jeżeli w oddziale suma godzin rozszerzeń < 22, dyrektor może zwiększyć godziny rozszerzeń albo przydzielić przedmioty uzupełniające (min. 2 h w cyklu)."),
    }
    if note_extra:
        d["notes"] += " " + note_extra
    return d


LO_OTHER = [
    {"name": "Religia/etyka", "subjectId": "etyka", "notes": "Wymiar wg przepisów na podstawie art. 12 ust. 2 ustawy o systemie oświaty."},
    {"name": "Zajęcia z zakresu doradztwa zawodowego", "subjectId": None, "notes": "Minimum 10 h w czteroletnim okresie nauczania."},
    {"name": "Zajęcia z przygotowania wojskowego / mundurowe", "subjectId": None, "notes": "Tylko oddziały przygotowania wojskowego / o profilu mundurowym."},
]
EZZS_LO = {"name": "Edukacja zdrowotna – zdrowie seksualne (nieobowiązkowy)", "subjectId": "edukacja-zdrowotna-zdrowie-seksualne",
           "notes": "3 h w roku szkolnym w każdej z dwóch klas, w których realizowana jest edukacja zdrowotna (Dz.U. 2026 poz. 966 § 2 ust. 1 pkt 3); pisemna rezygnacja."}

PLANS.append({
    "planId": "lo-2019-wczesniejsze-roczniki",
    "name": "Ramowe plany LO z 2019 r. w brzmieniach sprzed 1.09.2022 / 1.09.2023 (roczniki 2021 i 2022)",
    "school": "lo",
    "status": "archiwalny",
    "validFor": "Rocznik 2021: kl. IV w 2024/25 (brzmienie sprzed 1.09.2022 – z WOS w zakresie podstawowym, bez HiT). Rocznik 2022: kl. III 2024/25 i kl. IV 2025/26 (brzmienie sprzed 1.09.2023 – z HiT w kl. I–II i podstawami przedsiębiorczości).",
    "applies": [{"schoolYear": "2024/2025", "grades": [3, 4]}, {"schoolYear": "2025/2026", "grades": [4]}],
    "versionIds": ["pp2024", "pp2025"],
    "legalBasis": [{"title": "Rozporządzenie MEN z dnia 3 kwietnia 2019 r. w sprawie ramowych planów nauczania dla publicznych szkół (Dz.U. 2019 poz. 639 z późn. zm.; t.j. Dz.U. 2024 poz. 80) – stosowane na podstawie § 8 ust. 3–4 Dz.U. 2024 poz. 781",
                    "dzU": "Dz.U. 2024 poz. 80 (t.j.)", "date": "2019-04-03", "annex": "zał. nr 4 (brzmienia historyczne)", "url": E(2024, 80),
                    "sourceId": "ctx-rp-dzu-2024-80-tj-2019"}],
    "subjects": [],
    "subjectsNote": "Nie strukturyzowano (roczniki kończące naukę w 2025 i 2026 r.) – godziny w historycznych brzmieniach zał. nr 4; patrz notes/ramowe-plany.md.",
    "totals": None,
    "otherActivities": [],
    "rules": [],
    "extended": lo_ext(),
})

PLANS.append({
    "planId": "lo-2019-rocznik-2023",
    "name": "Ramowy plan nauczania dla LO z 2019 r. (t.j. Dz.U. 2024 poz. 80, zał. nr 4) – rocznik 2023 (z HiT)",
    "school": "lo",
    "status": "archiwalny",
    "validFor": "Rocznik rozpoczynający naukę 1.09.2023: kl. I 2023/24, kl. II 2024/25, kl. III 2025/26 (z edukacją zdrowotną zamiast WDŻ – § 4 ust. 3 Dz.U. 2025 poz. 363); kl. IV 2026/27 wg zał. nr 20 do Dz.U. 2026 poz. 1028 (plan lo-2026-przejsciowy-kl4-2026-27).",
    "applies": [{"schoolYear": "2024/2025", "grades": [2]}, {"schoolYear": "2025/2026", "grades": [3]}],
    "versionIds": ["pp2024", "pp2025"],
    "legalBasis": [{"title": "Obwieszczenie Ministra Edukacji z dnia 27 grudnia 2023 r. w sprawie ogłoszenia jednolitego tekstu rozporządzenia MEN w sprawie ramowych planów nauczania dla publicznych szkół (stosowane na podstawie § 8 ust. 2 Dz.U. 2024 poz. 781)",
                    "dzU": "Dz.U. 2024 poz. 80", "date": "2023-12-27", "annex": "zał. nr 4", "url": E(2024, 80), "sourceId": "ctx-rp-dzu-2024-80-tj-2019"}],
    "subjects": LO_CORE_2024[:5] + [s("historia-i-terazniejszosc", "Historia i teraźniejszość", {"1": 2, "2": 1})] + LO_CORE_2024[5:],
    "totals": {"obligatoryPerGrade": {"1": "27–29", "2": "28–30", "3": 24, "4": 18}, "bilingualExtra": {"1": 3, "2": 3, "3": 3, "4": 2},
               "basicTotal": 99, "extendedTotal": 22, "obligatoryTotal": 121, "directorHours": 3, "grandTotal": 124,
               "note": "Wartości 27–29 / 28–30: zależnie od rozłożenia biznesu i zarządzania (kl. I/II)."},
    "otherActivities": LO_OTHER + [{"name": "Wychowanie do życia w rodzinie (do 2024/25), edukacja zdrowotna (2025/26 w kl. III)", "subjectId": "edukacja-zdrowotna"}],
    "rules": [],
    "extended": lo_ext(),
})

PLANS.append({
    "planId": "lo-2024",
    "name": "Ramowy plan nauczania dla LO (zał. nr 4 do Dz.U. 2024 poz. 781, brzmienie pierwotne) – rocznik 2024 (bez HiT)",
    "school": "lo",
    "status": "archiwalny",
    "validFor": "Rocznik rozpoczynający naukę 1.09.2024: kl. I 2024/25; kl. II 2025/26 (dodatkowo edukacja obywatelska 2 h i edukacja zdrowotna zamiast WDŻ – § 4 ust. 2 Dz.U. 2025 poz. 363); kl. III 2026/27 i IV 2027/28 wg zał. nr 19 do Dz.U. 2026 poz. 1028.",
    "applies": [{"schoolYear": "2024/2025", "grades": [1]}, {"schoolYear": "2025/2026", "grades": [2]}],
    "versionIds": ["pp2024", "pp2025"],
    "legalBasis": [{"title": "Rozporządzenie Ministra Edukacji z dnia 20 maja 2024 r. w sprawie ramowych planów nauczania dla publicznych szkół",
                    "dzU": "Dz.U. 2024 poz. 781", "date": "2024-05-20", "annex": "zał. nr 4 (§ 8 ust. 1)", "url": E(2024, 781), "sourceId": "ctx-rp-dzu-2024-781"},
                   {"title": "Rozporządzenie Ministra Edukacji z dnia 12 marca 2025 r. zmieniające rozporządzenie w sprawie ramowych planów nauczania (§ 4 ust. 2 – EO i EZ dla rocznika 2024)",
                    "dzU": "Dz.U. 2025 poz. 363", "date": "2025-03-12", "annex": "§ 4 ust. 2", "url": E(2025, 363), "sourceId": "ctx-rp-dzu-2025-363"}],
    "subjects": LO_CORE_2024 + [dict(EO_LO, notes="Dodana dla tego rocznika od 2025/26 (kl. II – 2 h, kl. III – 1 h) na podstawie § 4 ust. 2 Dz.U. 2025 poz. 363.")],
    "totals": {"obligatoryPerGrade": {"1": "25–27", "2": "27–29 (+2 h EO od 2025/26)", "3": 24, "4": 18}, "bilingualExtra": {"1": 3, "2": 3, "3": 3, "4": 2},
               "basicTotal": 96, "basicTotalNote": "bez edukacji obywatelskiej dodanej w 2025 r. (z EO: 99)",
               "extendedTotal": 22, "obligatoryTotal": 118, "directorHours": 3, "grandTotal": 121},
    "otherActivities": LO_OTHER + [{"name": "Wychowanie do życia w rodzinie (2024/25) → edukacja zdrowotna (od 2025/26)", "subjectId": "edukacja-zdrowotna"}],
    "rules": [],
    "extended": lo_ext(),
})

PLANS.append({
    "planId": "lo-2025",
    "name": "Ramowy plan nauczania dla LO (zał. nr 4 do Dz.U. 2024 poz. 781 w brzmieniu Dz.U. 2025 poz. 363) – rocznik 2025",
    "school": "lo",
    "status": "archiwalny",
    "validFor": "Rocznik rozpoczynający naukę 1.09.2025: kl. I w 2025/26; od 2026/27 (kl. II) rocznik przechodzi na plan lo-2026 (zał. nr 4 do Dz.U. 2026 poz. 1028).",
    "applies": [{"schoolYear": "2025/2026", "grades": [1]}],
    "versionIds": ["pp2025"],
    "legalBasis": [{"title": "Rozporządzenie Ministra Edukacji z dnia 12 marca 2025 r. zmieniające rozporządzenie w sprawie ramowych planów nauczania dla publicznych szkół",
                    "dzU": "Dz.U. 2025 poz. 363", "date": "2025-03-12", "annex": "zał. nr 3 (nowe brzmienie zał. nr 4 do Dz.U. 2024 poz. 781), § 4 ust. 1",
                    "url": E(2025, 363), "sourceId": "ctx-rp-dzu-2025-363"}],
    "subjects": LO_CORE_2024[:5] + [EO_LO] + LO_CORE_2024[5:],
    "totals": {"obligatoryPerGrade": {"1": "25–27", "2": "29–31", "3": 25, "4": 18}, "bilingualExtra": {"1": 3, "2": 3, "3": 3, "4": 2},
               "basicTotal": 99, "extendedTotal": 22, "obligatoryTotal": 121, "directorHours": 3, "grandTotal": 124},
    "otherActivities": LO_OTHER + [{"name": "Edukacja zdrowotna (2025/26 – z możliwością rezygnacji)", "subjectId": "edukacja-zdrowotna",
                                    "notes": "1 h/tydz. w dwóch klasach spośród I–III (łącznie 2 h), poza obowiązkowymi godzinami; rezygnacja do 25 września (Dz.U. 2025 poz. 467)."}],
    "rules": [],
    "extended": lo_ext(),
})

PLANS.append({
    "planId": "lo-2026",
    "name": "Ramowy plan nauczania dla liceum ogólnokształcącego (zał. nr 4 do Dz.U. 2026 poz. 1028)",
    "school": "lo",
    "status": "obowiazujacy",
    "validFor": "Od 2026/2027 w kl. I i II LO, w kolejnych latach w kolejnych klasach – dla roczników 2025 (od kl. II) i 2026 (od kl. I). Rocznik 2027 ma uczyć się wg nowej podstawy (pp2027) i – zapewne – nowego ramowego planu, którego na 2026-11-27 nie ma (formalnie § 15 ust. 1 obejmowałby także kolejne kl. I).",
    "applies": [{"schoolYear": "2026/2027", "grades": [1, 2]}, {"schoolYear": "2027/2028", "grades": [2, 3]},
                {"schoolYear": "2028/2029", "grades": [3, 4]}, {"schoolYear": "2029/2030", "grades": [4]}],
    "versionIds": ["pp2026"],
    "legalBasis": [{"title": "Rozporządzenie Ministra Edukacji z dnia 22 lipca 2026 r. w sprawie ramowych planów nauczania dla publicznych szkół",
                    "dzU": "Dz.U. 2026 poz. 1028", "date": "2026-07-22", "annex": "zał. nr 4 (§ 15 ust. 1)", "url": E(2026, 1028), "sourceId": "ctx-rp-dzu-2026-1028"}],
    "subjects": LO_CORE_2024[:5] + [EO_LO] + LO_CORE_2024[5:-1] + [
        s("edukacja-zdrowotna", "Edukacja zdrowotna", None, total=2, flexible=[1, 2, 3],
          notes="Obowiązkowa: 1 h/tydz. w dwóch klasach (I i II, II i III albo I i III – ustala dyrektor); w każdym roku realizacji wymiar zmniejsza się o 3 h (na „zdrowie seksualne”). Rocznik 2025: kl. II i III (§ 20 ust. 1)."),
        LO_CORE_2024[-1]],
    "totals": {"obligatoryPerGrade": {"1": "25–28", "2": "29–32", "3": "25–26", "4": 18}, "bilingualExtra": {"1": 3, "2": 3, "3": 3, "4": 2},
               "basicTotal": 101, "extendedTotal": 22, "obligatoryTotal": 123, "directorHours": 3, "grandTotal": 126,
               "note": "W roku z edukacją zdrowotną łączną liczbę godzin w klasie zmniejsza się o 3 (w skali roku)."},
    "otherActivities": LO_OTHER + [EZZS_LO],
    "rules": ["W ramach zajęć z wychowawcą: istotne problemy społeczne (zdrowotne, prawne, finansowe, klimatyczne) oraz nauka pierwszej pomocy (nie w kl. I) – § 2 ust. 3.",
              "Rozszerzenia mogą być realizowane w oddziale, grupie oddziałowej, międzyoddziałowej, a za zgodą organu prowadzącego – międzyszkolnej (§ 4 ust. 6)."],
    "extended": lo_ext(),
})

PLANS.append({
    "planId": "lo-2026-przejsciowy-kl3-kl4",
    "name": "Ramowy plan LO w zakresie kl. III (2026/2027) i kl. IV (2027/2028) – zał. nr 19 do Dz.U. 2026 poz. 1028 (rocznik 2024)",
    "school": "lo",
    "status": "obowiazujacy-przejsciowy",
    "validFor": "Rocznik rozpoczynający naukę 1.09.2024: kl. III w 2026/27 i kl. IV w 2027/28.",
    "applies": [{"schoolYear": "2026/2027", "grades": [3]}, {"schoolYear": "2027/2028", "grades": [4]}],
    "versionIds": ["pp2026"],
    "legalBasis": [{"title": "Rozporządzenie Ministra Edukacji z dnia 22 lipca 2026 r. w sprawie ramowych planów nauczania dla publicznych szkół",
                    "dzU": "Dz.U. 2026 poz. 1028", "date": "2026-07-22", "annex": "zał. nr 19 (§ 15 ust. 2)", "url": E(2026, 1028), "sourceId": "ctx-rp-dzu-2026-1028"}],
    "subjects": [
        s("jezyk-polski", "Język polski", {"3": 4, "4": 4}), s("jezyk-obcy-nowozytny", "Język obcy nowożytny", {"3": 3, "4": 3}),
        s("drugi-jezyk-obcy", "Drugi język obcy nowożytny albo język łaciński", {"3": 2, "4": 2}, alternatives=["jezyk-lacinski"]),
        s("historia", "Historia", {"3": 2, "4": 1}, notes="Kl. IV do końca stycznia."),
        s("edukacja-obywatelska", "Edukacja obywatelska", {"3": 1}),
        s("geografia", "Geografia", {"3": 1}), s("biologia", "Biologia", {"3": 1}), s("chemia", "Chemia", {"3": 1}), s("fizyka", "Fizyka", {"3": 2}),
        s("matematyka", "Matematyka", {"3": 3, "4": 4}), s("informatyka", "Informatyka", {"3": 1}),
        s("wychowanie-fizyczne", "Wychowanie fizyczne", {"3": 3, "4": 3}),
        s("edukacja-zdrowotna", "Edukacja zdrowotna", {"3": 1}, notes="Tylko w kl. III w 2026/27; wymiar zmniejszony o 3 h w roku."),
        s("zajecia-z-wychowawca", "Zajęcia z wychowawcą", {"3": 1, "4": 1}),
    ],
    "totals": {"obligatoryPerGrade": {"3": 26, "4": 18}, "extendedPerGrade": {"3": 7, "4": 6}, "bilingualExtra": {"3": 3, "4": 2},
               "basicTotal": 100, "extendedTotal": 22, "obligatoryTotal": 122, "directorHours": 3, "grandTotal": 125,
               "note": "Sumy czteroletnie z tabeli (z godzinami kl. I–II zrealizowanymi wcześniej); w kl. III w 2026/27 łączna liczba godzin –3 w roku."},
    "otherActivities": LO_OTHER + [EZZS_LO],
    "rules": [],
    "extended": lo_ext(),
})

PLANS.append({
    "planId": "lo-2026-przejsciowy-kl4-2026-27",
    "name": "Ramowy plan LO w zakresie kl. IV w 2026/2027 – zał. nr 20 do Dz.U. 2026 poz. 1028 (rocznik 2023, z HiT)",
    "school": "lo",
    "status": "obowiazujacy-przejsciowy",
    "validFor": "Rocznik rozpoczynający naukę 1.09.2023: kl. IV w 2026/27 (matura 2027).",
    "applies": [{"schoolYear": "2026/2027", "grades": [4]}],
    "versionIds": ["pp2026"],
    "legalBasis": [{"title": "Rozporządzenie Ministra Edukacji z dnia 22 lipca 2026 r. w sprawie ramowych planów nauczania dla publicznych szkół",
                    "dzU": "Dz.U. 2026 poz. 1028", "date": "2026-07-22", "annex": "zał. nr 20 (§ 15 ust. 3)", "url": E(2026, 1028), "sourceId": "ctx-rp-dzu-2026-1028"}],
    "subjects": [
        s("jezyk-polski", "Język polski", {"4": 4}), s("jezyk-obcy-nowozytny", "Język obcy nowożytny", {"4": 3}),
        s("drugi-jezyk-obcy", "Drugi język obcy nowożytny albo język łaciński", {"4": 2}, alternatives=["jezyk-lacinski"]),
        s("historia", "Historia", {"4": 1}, notes="Do końca stycznia."), s("matematyka", "Matematyka", {"4": 4}),
        s("wychowanie-fizyczne", "Wychowanie fizyczne", {"4": 3}), s("zajecia-z-wychowawca", "Zajęcia z wychowawcą", {"4": 1}),
    ],
    "totals": {"obligatoryPerGrade": {"4": 18}, "extendedPerGrade": {"4": 6}, "bilingualExtra": {"4": 2},
               "grandTotal": 124, "note": "Suma czteroletnia z tabeli (HiT 3 h w kl. I–II zrealizowane wcześniej)."},
    "otherActivities": LO_OTHER,
    "rules": [],
    "extended": lo_ext(),
})

PLANS.append({
    "planId": "lo-2027-projekt",
    "name": "Ramowy plan dla LO wg Reformy26 (kl. I od 2027/2028) – BRAK AKTU, tylko założenia z propozycji IBE",
    "school": "lo",
    "status": "projekt",
    "validFor": "Planowany od 2027/2028 w kl. I LO (rocznikowo do 2030/31). Na 2026-11-27 nie ma projektu rozporządzenia ani nowego ramowego planu dla LO – poniżej wyłącznie założenia z propozycji IBE PIB z 22.10.2026.",
    "applies": [{"schoolYear": "2027/2028", "grades": [1]}, {"schoolYear": "2028/2029", "grades": [1, 2]},
                {"schoolYear": "2029/2030", "grades": [1, 2, 3]}, {"schoolYear": "2030/2031", "grades": [1, 2, 3, 4]}],
    "versionIds": ["pp2027"],
    "legalBasis": [{"title": "IBE PIB – Propozycje podstaw programowych dla szkół ponadpodstawowych (aktualność z 22.10.2026; nie jest aktem prawnym)",
                    "dzU": None, "date": "2026-10-22", "annex": None, "url": "https://ibe.edu.pl/pl/zmiany-w-szkolach-aktualnosci/4023-propozycje-podstaw-programowych-dla-szkol-ponadpodstawowych-2",
                    "sourceId": "lo-pp2027-ibe-aktualnosc-2026-10-22"}],
    "subjects": [],
    "subjectsNote": ("Godzin nie ustalono. Lista przedmiotów wg projektu części ogólnej IBE: język polski, matematyka, język obcy nowożytny, język łaciński, historia, "
                     "edukacja obywatelska, biznes i zarządzanie, geografia, biologia, chemia, fizyka, informatyka, wychowanie fizyczne, edukacja dla bezpieczeństwa, "
                     "edukacja zdrowotna, historia muzyki, historia tańca, historia sztuki, język łaciński i kultura antyczna, filozofia, etyka, języki mniejszości/regionalny; "
                     "w propozycjach brak odrębnego WOS (edukacja obywatelska ma zakres rozszerzony) oraz plastyki/muzyki jako przedmiotów obowiązkowych (sztuki wizualne i muzyka – do wyboru dyrektora)."),
    "directorChoiceSubjects": ["sztuki-wizualne", "muzyka", "jezyk-lacinski-i-kultura-antyczna", "filozofia", "wiedza-o-mediach", "historia-sztuki",
                               "wstep-do-rozumowan-matematycznych", "matematyka-wyzsza", "analiza-i-modelowanie-danych", "astronomia",
                               "technologie-przelomowe", "bezzalogowe-statki-powietrzne"],
    "directorChoiceNote": "Propozycja IBE: 12 przedmiotów do wyboru dyrektora (zamiast 4), po 2 h (zamiast 1), plus możliwość godziny na przedmiot autorski; dowolność rozłożenia godzin od kl. II.",
    "totals": None,
    "otherActivities": [],
    "rules": ["Rok bazowy: kl. I z jednakową podstawą dla wszystkich (wymagania „roku bazowego” wyodrębnione w podstawach przedmiotów) – propozycja IBE.",
              "Tydzień projektowy obowiązkowy we wszystkich szkołach od 2027 r. (zapowiedź MEN/IBE; wymaga przepisów)."],
    "extended": {
        "minSubjects": None, "maxSubjects": None,
        "hoursTotal": 22, "hoursTotalNote": "IBE: „21 + 1” – 21 h z ramowego planu + 1 h z godzin dyrektorskich; każde rozszerzenie ≥ 6 h; rozkład ustala dyrektor; rozszerzenia od kl. II.",
        "startRules": "Od kl. II (po roku bazowym) – propozycja.",
        "subjects": ["jezyk-polski", "matematyka", "jezyk-obcy-nowozytny", "historia", "edukacja-obywatelska", "biznes-i-zarzadzanie", "geografia",
                     "biologia", "chemia", "fizyka", "informatyka", "historia-muzyki", "historia-tanca", "historia-sztuki",
                     "jezyk-lacinski-i-kultura-antyczna", "filozofia"],
        "notes": "Lista wg projektów IBE zawierających zakres rozszerzony (pliki w knowledge/raw/lo/pp2027/); nie przesądza o kształcie rozporządzenia MEN.",
    },
})

RP_NOTES = (
    "Godziny tygodniowe w poszczególnych klasach wg tabel załączników (SP: klucze 1–8, LO: 1–4). hoursTotal = suma w cyklu; "
    "dla planów przejściowych sumy obejmują tylko klasy objęte planem (pole hoursTotalNote), a 'totals' – sumy z tabeli rozporządzenia. "
    "flexibleGrades = przedmiot, którego rozkład na klasy ustala dyrektor. Nowe subjectId (spoza listy w README): edukacja-wczesnoszkolna, "
    "zajecia-praktyczno-techniczne, ksztalcenie-obronne, edukacja-zdrowotna-zdrowie-seksualne, zajecia-z-wychowawca, historia-tanca, jezyk-lacinski "
    "oraz przedmioty do wyboru dyrektora z propozycji IBE (sztuki-wizualne, wiedza-o-mediach, wstep-do-rozumowan-matematycznych, matematyka-wyzsza, "
    "analiza-i-modelowanie-danych, astronomia, technologie-przelomowe, bezzalogowe-statki-powietrzne) – opis w notes/ramowe-plany.md. "
    "Technikum, BS I/II st., szkoły dla dorosłych i specjalne pominięto. Stan prawny na 2026-11-27."
)
