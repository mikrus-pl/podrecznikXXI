#!/usr/bin/env python3
"""Generuje knowledge/sources/sp.json (manifest pobranych plików SP z sumami sha256).

Użycie (z katalogu repo):
    python3 -I scripts/knowledge/sp/build_sources.py .
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pplib as P  # noqa: E402

RETRIEVED = '2026-11-27'
API = 'https://api.sejm.gov.pl/eli/acts/DU/{y}/{p}/text/O/D{y}{p:04d}.pdf'
ISAP = 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU{y}{p:07d}'

PP = 'Rozporządzenie {organ} z dnia {date} {what}'
SP17 = ('w sprawie podstawy programowej wychowania przedszkolnego oraz podstawy programowej kształcenia ogólnego '
        'dla szkoły podstawowej, w tym dla uczniów z niepełnosprawnością intelektualną w stopniu umiarkowanym lub '
        'znacznym, kształcenia ogólnego dla branżowej szkoły I stopnia, kształcenia ogólnego dla szkoły specjalnej '
        'przysposabiającej do pracy oraz kształcenia ogólnego dla szkoły policealnej')
SP26 = ('w sprawie podstawy programowej wychowania przedszkolnego oraz podstawy programowej kształcenia ogólnego '
        'dla szkoły podstawowej, w tym dla uczniów z niepełnosprawnością intelektualną w stopniu umiarkowanym lub znacznym')

# (wersja, rok, poz., tytuł, rodzaj, wersje, notatka)
ACTS = [
    ('pp2024', 2017, 356, PP.format(organ='Ministra Edukacji Narodowej', date='14 lutego 2017 r.', what=SP17),
     'rozporzadzenie', ['pp2024'],
     'Akt pierwotny (tekst ogłoszony). Zał. nr 2 = podstawa SP w brzmieniu pierwotnym; od 1.09.2024 zastąpiony w całości '
     'przez zał. nr 1 do Dz.U. 2024 poz. 996. Uchylony z dniem 1.09.2026 (§ 6 Dz.U. 2026 poz. 378 w zakresie SP; '
     'Dz.U. 2026 poz. 1012 w całości), ale zał. nr 2 stosuje się przejściowo w klasach wygaszanych (§ 4 ust. 2 Dz.U. 2026 poz. 378). '
     'Tekst ujednolicony ISAP niedostępny dla pobierania automatycznego (ochrona antybotowa) – nie pobierano.'),
    ('pp2024', 2018, 1679, PP.format(organ='Ministra Edukacji Narodowej', date='26 lipca 2018 r.', what='zmieniające rozporządzenie ' + SP17),
     'rozporzadzenie', ['pp2024'], 'Zmiana historyczna (m.in. matematyka kl. VII–VIII dz. VIII pkt 9a); treść uwzględniona w tekście z 2024/996.'),
    ('pp2024', 2021, 1533, PP.format(organ='Ministra Edukacji i Nauki', date='13 sierpnia 2021 r.', what='zmieniające rozporządzenie ' + SP17),
     'rozporzadzenie', ['pp2024'], 'Zmiana historyczna (wykazy lektur, od 1.09.2021); uwzględniona w tekście z 2024/996.'),
    ('pp2024', 2022, 609, PP.format(organ='Ministra Edukacji i Nauki', date='8 marca 2022 r.', what='zmieniające rozporządzenie ' + SP17),
     'rozporzadzenie', ['pp2024'], 'Zmiana historyczna (historia, od 31.03.2022); uwzględniona w tekście z 2024/996.'),
    ('pp2024', 2022, 1717, PP.format(organ='Ministra Edukacji i Nauki', date='1 sierpnia 2022 r.', what='zmieniające rozporządzenie ' + SP17),
     'rozporzadzenie', ['pp2024'], 'Zmiana historyczna (edukacja dla bezpieczeństwa, od 1.09.2022); uwzględniona w tekście z 2024/996.'),
    ('pp2024', 2023, 312, PP.format(organ='Ministra Edukacji i Nauki', date='6 lutego 2023 r.', what='zmieniające rozporządzenie ' + SP17),
     'rozporzadzenie', ['pp2024'], 'Zmiana historyczna (technika – nowe brzmienie, wdrażana od 2023/24); uwzględniona w tekście z 2024/996.'),
    ('pp2024', 2023, 1759, PP.format(organ='Ministra Edukacji i Nauki', date='28 sierpnia 2023 r.', what='zmieniające rozporządzenie ' + SP17),
     'rozporzadzenie', ['pp2024'], 'Zmiana historyczna (wychowanie fizyczne – testy sprawnościowe w warunkach realizacji, od 1.09.2023).'),
    ('pp2024', 2024, 996, PP.format(organ='Ministra Edukacji', date='28 czerwca 2024 r.', what='zmieniające rozporządzenie ' + SP17),
     'rozporzadzenie', ['pp2024', 'pp2025'],
     'GŁÓWNE ŹRÓDŁO pp2024: zał. nr 1 = pełne nowe brzmienie zał. nr 2 (podstawa SP, „uszczuplenie”), od 1.09.2024. '
     'Parsowane do knowledge/structured/pp2024/sp/.'),
    ('pp2024', 2024, 781, 'Rozporządzenie Ministra Edukacji z dnia 20 maja 2024 r. w sprawie ramowych planów nauczania dla publicznych szkół',
     'ramowy-plan', ['pp2024', 'pp2025'], 'Ramowe plany nauczania (od 2024/25) – źródło pól grades w _index pp2024/pp2025.'),
    ('pp2025', 2025, 378, PP.format(organ='Ministra Edukacji', date='6 marca 2025 r.', what='zmieniające rozporządzenie ' + SP17),
     'rozporzadzenie', ['pp2025'],
     'Edukacja zdrowotna (nowy przedmiot kl. IV–VIII), uchylenie „Wychowania do życia w rodzinie” w podstawie SP, '
     'poprawki w warunkach realizacji techniki i WF; od 1.09.2025.'),
    ('pp2025', 2025, 1052, PP.format(organ='Ministra Edukacji', date='21 lipca 2025 r.', what='zmieniające rozporządzenie ' + SP17),
     'rozporzadzenie', ['pp2025'],
     'Nowe brzmienie wychowania fizycznego (kl. IV–VIII i I etap), cel I edukacji wczesnoszkolnej, tabela powiązań '
     'w warunkach realizacji edukacji zdrowotnej; od 1.09.2025.'),
    ('pp2025', 2025, 363, 'Rozporządzenie Ministra Edukacji z dnia 12 marca 2025 r. zmieniające rozporządzenie w sprawie ramowych planów nauczania dla publicznych szkół',
     'ramowy-plan', ['pp2025'], 'Ramowe plany od 2025/26 (edukacja zdrowotna zamiast WDŻ).'),
    ('pp2025', 2025, 467, 'Rozporządzenie Ministra Edukacji z dnia 7 kwietnia 2025 r. w sprawie sposobu nauczania szkolnego oraz zakresu treści dotyczących wiedzy o życiu seksualnym człowieka, o zasadach świadomego i odpowiedzialnego rodzicielstwa, o wartości rodziny, życia w fazie prenatalnej oraz metodach i środkach świadomej prokreacji zawartych w podstawie programowej kształcenia ogólnego',
     'rozporzadzenie', ['pp2025'],
     'Sposób realizacji edukacji zdrowotnej w 2025/26: 1 h tygodniowo w kl. IV–VIII (w kl. VIII do końca stycznia), '
     'możliwość rezygnacji na wniosek rodziców (§ 6). Uchylone od 1.09.2026 przez Dz.U. 2026 poz. 966.'),
    ('pp2026', 2026, 378, PP.format(organ='Ministra Edukacji', date='11 marca 2026 r.', what=SP26),
     'rozporzadzenie', ['pp2026', 'pp2027'],
     'GŁÓWNE ŹRÓDŁO pp2026: nowa podstawa SP (Reforma26 „Kompas Jutra”), zał. nr 2; wdrażana od 2026/27 w kl. I i IV '
     'i kolejno w następnych klasach (§ 4). Parsowane do knowledge/structured/pp2026/sp/.'),
    ('pp2026', 2026, 958, PP.format(organ='Ministra Edukacji', date='8 lipca 2026 r.', what='zmieniające rozporządzenie ' + SP26),
     'rozporzadzenie', ['pp2026', 'pp2027'],
     'Zmiany przed wejściem w życie (od 1.09.2026): kształcenie obronne zamiast edukacji dla bezpieczeństwa, nowe brzmienie '
     'edukacji zdrowotnej, nowy przedmiot „edukacja zdrowotna – zdrowie seksualne”, zmiany § 4 (EZ wg nowej podstawy także w kl. V–VIII).'),
    ('pp2026', 2026, 1012, 'Rozporządzenie Ministra Edukacji z dnia 14 lipca 2026 r. w sprawie podstawy programowej kształcenia ogólnego dla branżowej szkoły I stopnia, szkoły specjalnej przysposabiającej do pracy oraz szkoły policealnej',
     'rozporzadzenie', ['pp2026'],
     'Dotyczy branżowej I st./SPdP/policealnej; istotne dla SP tylko jako akt uchylający w całości rozp. z 14.02.2017 '
     '(Dz.U. 2017 poz. 356) i wszystkie akty zmieniające – z dniem 1.09.2026.'),
    ('pp2026', 2026, 1028, 'Rozporządzenie Ministra Edukacji z dnia 22 lipca 2026 r. w sprawie ramowych planów nauczania dla publicznych szkół',
     'ramowy-plan', ['pp2026', 'pp2027'], 'Nowe ramowe plany (od 2026/27) – źródło pól grades w _index pp2026/pp2027.'),
    ('pp2026', 2026, 380, 'Rozporządzenie Ministra Edukacji z dnia 12 marca 2026 r. zmieniające rozporządzenie w sprawie ramowych planów nauczania dla publicznych szkół',
     'ramowy-plan', ['pp2026'], 'Pierwsza zmiana ramowych planów pod nową podstawę; uchylona (zastąpiona przez Dz.U. 2026 poz. 1028).'),
    ('pp2026', 2026, 966, 'Rozporządzenie Ministra Edukacji z dnia 17 lipca 2026 r. w sprawie sposobu nauczania szkolnego oraz zakresu treści dotyczących wiedzy o życiu seksualnym człowieka, o zasadach świadomego i odpowiedzialnego rodzicielstwa, o wartości rodziny, życia w fazie prenatalnej oraz metodach i środkach świadomej prokreacji zawartych w podstawie programowej kształcenia ogólnego',
     'rozporzadzenie', ['pp2026', 'pp2027'],
     'Zajęcia „edukacja zdrowotna – zdrowie seksualne”: kl. IV–VI 1 h/rok, kl. VII–VIII 2 h/rok; rezygnacja na wniosek '
     'rodziców; zajęcia nieoceniane. Od 1.09.2026.'),
]

LEGIS = [
    ('rcl-12406306-uzasadnienie-do-podpisu', 'Uzasadnienie do projektu rozp. ME w sprawie podstawy programowej wychowania przedszkolnego i kształcenia ogólnego dla SP (wersja do podpisu)',
     'https://legislacja.gov.pl/docs//579/12406306/13181164/dokument767013.docx', ['pp2026'],
     'RCL, projekt nr 100 (legislacja.gov.pl/projekt/12406306) – uzasadnienie aktu Dz.U. 2026 poz. 378.'),
    ('rcl-12406306-osr-do-podpisu', 'OSR do projektu rozp. ME w sprawie podstawy programowej wychowania przedszkolnego i kształcenia ogólnego dla SP (wersja do podpisu)',
     'https://legislacja.gov.pl/docs//579/12406306/13181164/dokument767014.docx', ['pp2026'],
     'Ocena skutków regulacji do Dz.U. 2026 poz. 378.'),
    ('rcl-12410502-uzasadnienie-do-podpisu', 'Uzasadnienie do rozp. ME zmieniającego rozp. w sprawie podstawy programowej dla SP (wersja do podpisu)',
     'https://legislacja.gov.pl/docs//579/12410502/13205227/dokument786602.docx', ['pp2026'],
     'RCL, projekt nr 118 (legislacja.gov.pl/projekt/12410502) – uzasadnienie aktu Dz.U. 2026 poz. 958 (EZ, EZ–zdrowie seksualne, '
     'zmiana nazwy EDB na kształcenie obronne, § 4).'),
    ('rcl-12410502-osr-do-podpisu', 'OSR do rozp. ME zmieniającego rozp. w sprawie podstawy programowej dla SP (wersja do podpisu)',
     'https://legislacja.gov.pl/docs//579/12410502/13205227/dokument786603.docx', ['pp2026'],
     'Ocena skutków regulacji do Dz.U. 2026 poz. 958.'),
]

EVIDENCE = [
    ('eli-search-podstawy-programowej-2026-11-27.json', 'ELI API Sejmu – wyszukiwanie aktów DU z „podstawy programowej” w tytule (od 2023), stan 27.11.2026',
     'https://api.sejm.gov.pl/eli/acts/search?publisher=DU&title=podstawy%20programowej&dateFrom=2023-01-01&limit=100',
     'Dowód do pp2027: brak aktu zmieniającego podstawę SP ze skutkiem od 1.09.2027 (najnowsze: 2026/958, 2026/1012).'),
    ('eli-search-ramowe-plany-2026-11-27.json', 'ELI API Sejmu – wyszukiwanie aktów DU z „ramowych planów nauczania” w tytule (od 2019), stan 27.11.2026',
     'https://api.sejm.gov.pl/eli/acts/search?publisher=DU&title=ramowych%20plan%C3%B3w%20nauczania&dateFrom=2019-01-01&limit=100',
     'Historia ramowych planów nauczania.'),
    ('legislacja-szukaj-podstawy-programowej-2026-11-27.html', 'legislacja.gov.pl – lista projektów z „podstawy programowej” w tytule, sortowanie wg daty utworzenia, stan 27.11.2026',
     'https://legislacja.gov.pl/szukaj?title=podstawy+programowej&sKey=createDate&sOrder=desc',
     'Dowód do pp2027: najnowszy projekt dotyczący SP to nr 118 z 21.05.2026 (= Dz.U. 2026 poz. 958); brak nowszych projektów dla SP.'),
]


def entry(root, sid, title, publisher, url, raw_rel, text_rel, kind, versions, notes):
    raw_abs = os.path.join(root, raw_rel)
    e = {'id': sid, 'title': title, 'publisher': publisher, 'url': url, 'retrieved': RETRIEVED,
         'sha256': P.sha256_file(raw_abs), 'bytes': os.path.getsize(raw_abs), 'rawPath': raw_rel,
         'textPath': text_rel if text_rel and os.path.exists(os.path.join(root, text_rel)) else None,
         'kind': kind, 'versionIds': versions, 'school': 'sp', 'notes': notes}
    return e


def main(root):
    out = []
    for v, y, p, title, kind, versions, notes in ACTS:
        f = f'D{y}{p:04d}'
        raw = f'knowledge/raw/sp/{v}/{f}.pdf'
        txt = f'knowledge/text/sp/{v}/{f}.txt'
        out.append(entry(root, f'sp-dzu-{y}-{p}', f'{title} (Dz.U. {y} poz. {p}) – tekst ogłoszony', 'Dziennik Ustaw RP / ELI API Sejmu RP',
                         API.format(y=y, p=p), raw, txt, kind, versions,
                         notes + f' Karta aktu: {ISAP.format(y=y, p=p)}'))
        meta = f'knowledge/raw/sp/eli/DU_{y}_{p}.json'
        if os.path.exists(os.path.join(root, meta)):
            out.append(entry(root, f'sp-eli-{y}-{p}', f'Metadane ELI aktu Dz.U. {y} poz. {p} (status, akty zmieniające/uchylające)',
                             'ELI API Sejmu RP', f'https://api.sejm.gov.pl/eli/acts/DU/{y}/{p}', meta,
                             f'knowledge/text/sp/eli/DU_{y}_{p}.txt', 'inne', versions,
                             'Metadane do osi czasu aktów (wejście w życie, uchylenie, relacje).'))
    for name, title, url, versions, notes in LEGIS:
        out.append(entry(root, f'sp-{name}', title, 'Rządowe Centrum Legislacji (legislacja.gov.pl)', url,
                         f'knowledge/raw/sp/pp2026/legislacja/{name}.docx', f'knowledge/text/sp/pp2026/legislacja/{name}.txt',
                         'komentarz', versions, notes))
    for name, title, url, notes in EVIDENCE:
        base = os.path.splitext(name)[0]
        out.append(entry(root, f'sp-pp2027-{base}', title,
                         'ELI API Sejmu RP' if name.startswith('eli') else 'Rządowe Centrum Legislacji (legislacja.gov.pl)', url,
                         f'knowledge/raw/sp/pp2027/{name}', f'knowledge/text/sp/pp2027/{base}.txt', 'inne', ['pp2027'], notes))
    # kontrola: każdy plik w raw/sp jest w manifeście
    listed = {e['rawPath'] for e in out}
    for dirpath, _d, files in os.walk(os.path.join(root, 'knowledge/raw/sp')):
        for fn in files:
            rel = os.path.relpath(os.path.join(dirpath, fn), root)
            if rel not in listed and not fn.startswith('.'):
                print('UWAGA: plik spoza manifestu:', rel)
    P.write_json(os.path.join(root, 'knowledge/sources/sp.json'), out)
    total = sum(e['bytes'] for e in out)
    print(f'{len(out)} pozycji, {total / 1e6:.1f} MB')


if __name__ == '__main__':
    main(sys.argv[1])
