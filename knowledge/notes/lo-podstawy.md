# Podstawy programowe – liceum ogólnokształcące (LO), wersje pp2024–pp2027

Stan wiedzy: **2026-11-27**. Obszar: `lo` (III etap edukacyjny, kl. I–IV LO; ten sam załącznik obejmuje technikum).
Opracowanie automatyczne + ręczna weryfikacja (agent badawczy). Wszystkie decyzje i niepewności opisane niżej.

## TL;DR

* **Akt bazowy** dla wszystkich wersji pp2024–pp2026: rozporządzenie MEN z 30.01.2018 r. (**Dz.U. 2018 poz. 467**) z późn. zm.
  ISAP **nie publikuje tekstu ujednoliconego** tego aktu (w API ISAP brak plików typu U/T – tylko tekst ogłoszony), więc stan
  na dany rok odtwarzamy z aktów zmieniających. Hipoteza o „tekście ujednoliconym w ISAP” – **nie potwierdziła się**.
* **pp2024** = załącznik nr 1 w brzmieniu **Dz.U. 2024 poz. 1019** (ME, 28.06.2024, w życie 1.09.2024). To rozporządzenie
  zastąpiło **cały** załącznik nr 1 (LO i technikum) – „uszczuplenie” – więc jest pełnym, samodzielnym źródłem tekstu pp2024.
* **pp2025** = pp2024 + **Dz.U. 2025 poz. 382** (edukacja obywatelska, edukacja zdrowotna, uchylenie WDŻ) + **Dz.U. 2025 poz. 1035**
  (nowe wychowanie fizyczne, korekta tabeli powiązań EZ). Oba w życie 1.09.2025.
* **pp2026** = pp2025 + **Dz.U. 2026 poz. 947** (nowa edukacja zdrowotna + nowy przedmiot „edukacja zdrowotna – zdrowie seksualne”),
  w życie 1.09.2026. **Reforma „Kompas Jutra” NIE objęła LO od 1.09.2026** (objęła przedszkola i SP – Dz.U. 2026 poz. 378).
* **pp2027** – nowa podstawa dla szkół ponadpodstawowych ma obowiązywać **od 1.09.2027 (kl. I)**, ale **nie ma jeszcze
  rozporządzenia ani nawet projektu rozporządzenia MEN** (sprawdzone w RCL – brak). Istnieją **eksperckie projekty IBE PIB
  z 22.10.2026** – pobrane i ustrukturyzowane jako pp2027 z flagą `status: "projekt"`.

## Oś czasu aktów (LO, 2018 → 2027)

| Data aktu | Publikacja | W życie | Akt | Co zmienił (dla LO) |
|---|---|---|---|---|
| 2018-01-30 | Dz.U. 2018 poz. 467 | 2018-09-01 | [rozp. MEN – podstawa LO, technikum, BS II](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20180000467) | akt bazowy; zał. nr 1 – LO i technikum |
| 2020-06-24 | Dz.U. 2020 poz. 1248 | 2020-09-01 | [zmiana](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20200001248) | m.in. język łaciński i kultura antyczna (P i R), lista zakresów |
| 2021-08-13 | Dz.U. 2021 poz. 1537 | 2021-09-01 | [zmiana](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20210001537) | korekty zał. nr 1 (szczegółów nie analizowano) |
| 2022-03-08 | Dz.U. 2022 poz. 622 | 2022-04-01 | [zmiana](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20220000622) | **historia i teraźniejszość** (od 1.09.2022), nowa historia; WOS w LO tylko w zakresie rozszerzonym |
| 2022-08-01 | Dz.U. 2022 poz. 1705 | 2022-09-01 | [zmiana](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20220001705) | m.in. nowa edukacja dla bezpieczeństwa |
| 2023-02-06 | Dz.U. 2023 poz. 314 | 2023-03-04 | [zmiana](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230000314) | **biznes i zarządzanie** (P i R, od 1.09.2023 zamiast podstaw przedsiębiorczości) |
| 2023-08-28 | Dz.U. 2023 poz. 1755 | 2023-09-01 | [zmiana](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230001755) | m.in. warunki realizacji WF; uchylenie zał. nr 2 (BS II po gimnazjum) |
| **2024-06-28** | **Dz.U. 2024 poz. 1019** (ogł. 10.07.2024) | **2024-09-01** | [zmiana – „uszczuplenie”](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20240001019) | **nowe brzmienie całego zał. nr 1**; nowe: język łaciński (P, 2 warianty), historia tańca (R); HiT usunięta z zał. nr 1 → przejściowy zał. nr 5; historia i WOS dla rozpoczynających przed 1.09.2022 → zał. nr 4 |
| 2025-03-06 | **Dz.U. 2025 poz. 382** (ogł. 26.03.2025) | 2025-09-01 | [zmiana](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000382) | **edukacja obywatelska** (P; kl. II od 2025/26, kl. III od 2026/27), **edukacja zdrowotna** (kl. I–III), uchylenie **wychowania do życia w rodzinie** |
| 2025-07-21 | **Dz.U. 2025 poz. 1035** (ogł. 30.07.2025) | 2025-09-01 | [zmiana](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250001035) | nowe **wychowanie fizyczne** (P); nowa tabela powiązań w warunkach realizacji EZ |
| 2026-07-08 | **Dz.U. 2026 poz. 947** (ogł. 15.07.2026) | 2026-09-01 | [zmiana](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000947) | nowa **edukacja zdrowotna** (6 celów, 9 działów), nowy przedmiot **edukacja zdrowotna – zdrowie seksualne**; stosuje się od 2026/27 w kl. I–III |
| 2026-10-22 | — (projekt ekspercki) | plan: 2027-09-01 | [IBE PIB – projekty podstaw dla szkół ponadpodstawowych](https://www.ibe.edu.pl/pl/projekty-podstaw-programowych-dla-szkol-ponadpodstawowych) | Reforma26 „Kompas Jutra”: rok bazowy (kl. I), rozszerzenia od kl. II, 12 przedmiotów do wyboru dyrektora; **nie jest to akt prawny ani projekt MEN** |

Ramowe plany nauczania (źródło klas `grades`): **Dz.U. 2024 poz. 781** (od 2024/25), zm. **Dz.U. 2025 poz. 363** (od 2025/26),
nowe rozporządzenie **Dz.U. 2026 poz. 1028** (od 2026/27; uchyliło 2024/781, 2025/363 i 2026/380). WDŻ: rozp. MEN z 12.08.1999
(t.j. Dz.U. 2023 poz. 2431; uchylone 1.09.2025 przez Dz.U. 2025 poz. 467) – kl. I–III LO.

Pobierane przez API Kancelarii Sejmu (`api.sejm.gov.pl/eli/acts/DU/<rok>/<poz>/text/O/…pdf` = tekst ogłoszony; strona ISAP
blokuje boty). Status w RCL (legislacja.rcl.gov.pl, lista projektów rozporządzeń z frazą „podstawy programowej”): ostatni projekt
dotyczący LO to nr 12410503 (utw. 21.05.2026) = Dz.U. 2026 poz. 947. Projektu nowej podstawy LO (2027) **brak** na 2026-11-27.

## Co się zmieniało w poszczególnych wersjach

### pp2024 (od 1.09.2024)
* Cały zał. nr 1 w nowym brzmieniu (Dz.U. 2024 poz. 1019) – stosowany od 2024/25 we wszystkich klasach LO, z wyjątkami
  przejściowymi (§ 3–6): podstawy przedsiębiorczości (stara podstawa) w kl. III w 2024/25; historia i WOS w brzmieniu
  sprzed 1.09.2022 (zał. nr 4) w kl. IV w 2024/25; **HiT (zał. nr 5) tylko w kl. II w 2024/25** (w LO dla młodzieży).
* **HiT → edukacja obywatelska**: HiT wyłączono z zał. nr 1 już w 2024 r. (uczniowie kl. I w 2024/25 nie mieli HiT);
  dla rozpoczynających przed 1.09.2024 HiT kontynuowano w kl. II w 2024/25 (zał. nr 5), potem przedmiot wygasa w LO.
  Od 2025/26 w kl. II (2 godz.) i od 2026/27 w kl. III (1 godz.) – **edukacja obywatelska** (Dz.U. 2025 poz. 382).
* Zakresy: tylko P – język łaciński, muzyka, plastyka, (HiT), WF, EDB, WDŻ, etyka; P i R – język polski, język obcy,
  filozofia, JŁiKA, historia, geografia, biznes i zarządzanie, biologia, chemia, fizyka, matematyka, informatyka, język
  mniejszości, język kaszubski; tylko R – WOS, historia muzyki, historia tańca, historia sztuki.
* **Rozszerzenia (ramowy plan)**: uczeń wybiera **2 albo 3** przedmioty R spośród ustalonych przez dyrektora; łącznie
  22 godz. w cyklu (4+5+7+6); po 8 godz. (polski, WOS, historia muzyki/tańca/sztuki, JŁiKA, filozofia, biznes) lub 6 godz.
  (język obcy, historia, geografia, biologia, chemia, fizyka, matematyka, informatyka); R realizowane w kl. I–IV, a WOS,
  historia muzyki/tańca/sztuki, JŁiKA, filozofia, biznes R mogą startować w kl. I, II lub III.
* Język obcy: warianty **III.1.P** (1. język, P), **III.1.R** (1. język, R), **III.DJ** (dwujęzyczne), **III.2.0** (2. język od początku),
  **III.2** (2. język – kontynuacja); „Warunki i sposób realizacji” wspólne.

### pp2025 (od 1.09.2025)
* Nowe: edukacja obywatelska (P), edukacja zdrowotna (P, kl. I–III; w 2025/26 – jak wcześniej WDŻ – wymiar i zasady udziału wg rozp. wydanego na podst. ustawy o planowaniu rodziny (Dz.U. 2025 poz. 467 i nast.; nie analizowano), w ramowym planie 2025 EZ figuruje poza tabelą przedmiotów obowiązkowych – udział faktycznie dobrowolny; zasady wg rozp. o sposobie
  nauczania, nie wg podstawy). Uchylone: WDŻ. Nowe brzmienie: WF (Dz.U. 2025 poz. 1035). HiT – brak w LO dla młodzieży.
* EO i EZ (2025) oraz WF (2025) mają tabele wymagań ze znakami „X” (powiązanie wymagania z celami i umiejętnościami) –
  zapisane w polu `goalRefs`.

### pp2026 (od 1.09.2026)
* Nowa EZ (bez treści o zdrowiu seksualnym, 9 działów) i nowy przedmiot EZ – zdrowie seksualne (wymagania „w pierwszym/drugim
  roku nauczania”). Ramowy plan 2026: EZ obowiązkowa, 2 godz. w cyklu (kl. I i II albo II i III, albo I i III); EZ-ZS wg odrębnych
  przepisów. Pozostałe przedmioty bez zmian. Kompas Jutra w LO – dopiero od 2027.

### pp2027 (plan: od 1.09.2027, kl. I) – PROJEKT
* Tylko projekty eksperckie IBE PIB (22.10.2026). MEN zapowiada przygotowanie projektu rozporządzenia i konsultacje
  (harmonogram MEN „P47”: nowe podstawy w kl. I szkół ponadpodstawowych 1.09.2027; nowa matura 2031). Daty rozporządzenia
  w prasie rozbieżne (I kw. 2027 / marzec 2027) – niepotwierdzone.
* Założenia projektów: **rok bazowy** w kl. I (wspólna podstawa, wymagania oznaczone „– rok bazowy” → `grades: [1]`),
  **rozszerzenia od kl. II** (poza językiem obcym), liczba godzin na rozszerzenia 21+1 (min. 6 godz./rozszerzenie),
  **12 przedmiotów do wyboru dyrektora** (po 2 godz.): sztuki wizualne, muzyka, JŁiKA, filozofia, wiedza o mediach, historia
  sztuki, wstęp do rozumowań matematycznych, matematyka wyższa, analiza i modelowanie danych, astronomia, technologie
  przełomowe, bezzałogowe statki powietrzne. **Brak WOS** (rozszerzenie edukacji obywatelskiej), brak HiT, brak plastyki
  (→ sztuki wizualne). Język obcy: 6 poziomów **A1+, A2, A2+, B1, B2, B2+** zamiast wariantów III.x.
* Na liście przedmiotów IBE są WF i edukacja zdrowotna, ale IBE nie opublikował dla nich projektów → w `_index.json` pp2027
  wskazano dziedziczenie z pp2025/pp2026 (**niepewne**).

## Tabela pokrycia

Legenda: **S** = ustrukturyzowane z rozporządzenia, **P** = ustrukturyzowane z projektu IBE, **D←ppXXXX** = dziedziczone
(`file: null`, `inheritsFrom`), **—** = przedmiot nie występuje w danej wersji; H/M = confidence high/medium; w nawiasie liczba
elementów `items` (wszystkie poziomy zagnieżdżenia). Wszystkie pobrane źródła mają tekst w `knowledge/text/lo/`.

| przedmiot | poziom | wariant | pp2024 | pp2025 | pp2026 | pp2027 |
|---|---|---|---|---|---|---|
| jezyk-polski | podstawowy |  | S H (255) | D←pp2024 | D←pp2024 | P H (84) |
| jezyk-polski | rozszerzony |  | S H (196) | D←pp2024 | D←pp2024 | P H (310) |
| jezyk-obcy-nowozytny | podstawowy | III.1.P | S H (90) | D←pp2024 | D←pp2024 | — |
| jezyk-obcy-nowozytny | – | III.DJ | S H (86) | D←pp2024 | D←pp2024 | — |
| jezyk-obcy-nowozytny | rozszerzony | III.1.R | S H (97) | D←pp2024 | D←pp2024 | — |
| drugi-jezyk-obcy | – | III.2 | S H (74) | D←pp2024 | D←pp2024 | — |
| drugi-jezyk-obcy | – | III.2.0 | S H (73) | D←pp2024 | D←pp2024 | — |
| jezyk-lacinski | podstawowy | kontynuacja | S H (66) | D←pp2024 | D←pp2024 | — |
| jezyk-lacinski | podstawowy | od-podstaw | S H (65) | D←pp2024 | D←pp2024 | — |
| matematyka | podstawowy |  | S M (76) | D←pp2024 | D←pp2024 | P H (49) |
| matematyka | rozszerzony |  | S M (44) | D←pp2024 | D←pp2024 | P H (43) |
| historia | podstawowy |  | S H (224) | D←pp2024 | D←pp2024 | P H (118) |
| historia | rozszerzony |  | S H (182) | D←pp2024 | D←pp2024 | P H (83) |
| historia-i-terazniejszosc | podstawowy |  | S H (108) | — | — | — |
| wiedza-o-spoleczenstwie | rozszerzony |  | S H (128) | D←pp2024 | D←pp2024 | — |
| biologia | podstawowy |  | S H (173) | D←pp2024 | D←pp2024 | P H (62) |
| biologia | rozszerzony |  | S H (330) | D←pp2024 | D←pp2024 | P H (82) |
| chemia | podstawowy |  | S H (125) | D←pp2024 | D←pp2024 | P H (62) |
| chemia | rozszerzony |  | S H (163) | D←pp2024 | D←pp2024 | P M (133) |
| fizyka | podstawowy |  | S H (106) | D←pp2024 | D←pp2024 | P H (97) |
| fizyka | rozszerzony |  | S H (204) | D←pp2024 | D←pp2024 | P H (129) |
| geografia | podstawowy |  | S H (108) | D←pp2024 | D←pp2024 | P H (46) |
| geografia | rozszerzony |  | S H (125) | D←pp2024 | D←pp2024 | P H (77) |
| informatyka | podstawowy |  | S H (30) | D←pp2024 | D←pp2024 | P H (59) |
| informatyka | rozszerzony |  | S H (48) | D←pp2024 | D←pp2024 | P H (71) |
| biznes-i-zarzadzanie | podstawowy |  | S H (64) | D←pp2024 | D←pp2024 | P H (46) |
| biznes-i-zarzadzanie | rozszerzony |  | S H (97) | D←pp2024 | D←pp2024 | P H (85) |
| filozofia | podstawowy |  | S H (42) | D←pp2024 | D←pp2024 | P H (34) |
| filozofia | rozszerzony |  | S H (119) | D←pp2024 | D←pp2024 | P H (195) |
| jezyk-lacinski-i-kultura-antyczna | podstawowy |  | S H (81) | D←pp2024 | D←pp2024 | P H (61) |
| jezyk-lacinski-i-kultura-antyczna | rozszerzony |  | S H (186) | D←pp2024 | D←pp2024 | P H (122) |
| muzyka | podstawowy |  | S H (28) | D←pp2024 | D←pp2024 | P H (20) |
| historia-muzyki | rozszerzony |  | S H (64) | D←pp2024 | D←pp2024 | P H (247) |
| plastyka | podstawowy |  | S H (25) | D←pp2024 | D←pp2024 | — |
| historia-sztuki | rozszerzony |  | S H (58) | D←pp2024 | D←pp2024 | P H (562) |
| historia-tanca | rozszerzony |  | S H (70) | D←pp2024 | D←pp2024 | P H (67) |
| wychowanie-fizyczne | podstawowy |  | S H (59) | S H (51) | D←pp2025 | D←pp2025 (niepewne) |
| edukacja-dla-bezpieczenstwa | podstawowy |  | S H (133) | D←pp2024 | D←pp2024 | P H (18) |
| wychowanie-do-zycia-w-rodzinie | podstawowy |  | S H (54) | — | — | — |
| etyka | podstawowy |  | S H (82) | D←pp2024 | D←pp2024 | P H (81) |
| jezyk-mniejszosci-narodowej-lub-etnicznej | podstawowy |  | S H (68) | D←pp2024 | D←pp2024 | P H (90) |
| jezyk-mniejszosci-narodowej-lub-etnicznej | rozszerzony |  | S H (15) | D←pp2024 | D←pp2024 | P H (43) |
| jezyk-regionalny-kaszubski | podstawowy |  | S H (66) | D←pp2024 | D←pp2024 | P H (114) |
| jezyk-regionalny-kaszubski | rozszerzony |  | S H (41) | D←pp2024 | D←pp2024 | P H (37) |
| edukacja-obywatelska | podstawowy |  | — | S H (117) | D←pp2025 | P H (118) |
| edukacja-obywatelska | rozszerzony |  | — | — | — | P H (122) |
| edukacja-zdrowotna | podstawowy |  | — | S H (83) | S H (92) | D←pp2026 (niepewne) |
| edukacja-zdrowotna-zdrowie-seksualne | podstawowy |  | — | — | S H (6) | D←pp2026 (niepewne) |
| jezyk-obcy-nowozytny | – | A1+ / A2 / A2+ / B1 / B2 / B2+ | — | — | — | P H (98 / 105 / 108 / 112 / 120 / 108) |
| jezyk-lacinski | podstawowy |  | — (warianty jw.) | — | — | P H (47) |
| historia-sztuki | podstawowy |  | — | — | — | P H (16) |
| analiza-i-modelowanie-danych | podstawowy |  | — | — | — | P H (25) |
| astronomia | podstawowy |  | — | — | — | P H (25) |
| bezzalogowe-statki-powietrzne | podstawowy |  | — | — | — | P H (17) |
| matematyka-wyzsza | podstawowy |  | — | — | — | P M (19) |
| sztuki-wizualne | podstawowy |  | — | — | — | P H (18) |
| technologie-przelomowe | podstawowy |  | — | — | — | P H (18) |
| wiedza-o-mediach | podstawowy |  | — | — | — | P H (20) |
| wstep-do-rozumowan-matematycznych | podstawowy |  | — | — | — | P H (14) |

Nie strukturyzowano (tekst jest w `knowledge/text/lo/pp2024/D20241019.txt`): zał. nr 4 (historia i WOS dla rozpoczynających
przed 1.09.2022 – tylko kl. IV w 2024/25), podstawy przedsiębiorczości (kl. III w 2024/25), część ogólna podstawy (wstęp,
zadania szkoły), załączniki dla branżowej szkoły II stopnia; projekt IBE części ogólnej (`LOiTECH_Podstawa_programowa_ksztalcenia_ogolnego`).

## Konwencje i decyzje (odstępstwa od README)

* **Nowe `subjectId`** (kebab-case wg README): `jezyk-lacinski` (przedmiot od 2024 – inny niż JŁiKA), `historia-tanca`,
  `jezyk-mniejszosci-narodowej-lub-etnicznej`, `jezyk-regionalny-kaszubski`, `edukacja-zdrowotna-zdrowie-seksualne`
  (pp2026); pp2027: `sztuki-wizualne`, `wiedza-o-mediach`, `wstep-do-rozumowan-matematycznych`, `matematyka-wyzsza`,
  `analiza-i-modelowanie-danych`, `astronomia`, `technologie-przelomowe`, `bezzalogowe-statki-powietrzne`.
* **Języki obce**: III.1.P / III.1.R → `jezyk-obcy-nowozytny` z poziomem P/R; III.DJ → `jezyk-obcy-nowozytny`, `level: null`;
  III.2.0 / III.2 → **`drugi-jezyk-obcy`**, `level: null` (w ramowym planie osobny przedmiot „drugi język obcy nowożytny”).
  Nazwy plików: `<przedmiot>[.<poziom>].<wariant>.json`. Język łaciński: warianty bez oficjalnych kodów → `od-podstaw`, `kontynuacja`.
  pp2027: warianty = poziomy biegłości; w nazwie pliku `+` → `plus` (np. `jezyk-obcy-nowozytny.A1plus.json`), w polu `variant` – `A1+`.
* **Zakres rozszerzony**: plik `.rozszerzony.json` zawiera wymagania R dokładnie jak w akcie. Gdy akt odsyła do P („spełnia
  wymagania określone dla zakresu podstawowego, a ponadto:”), tekst odesłania jest w `intro` działu/punktu, a
  `extraction.includesBasicScope = true` (pełny R = plik P + plik R). Gdy R jest samodzielną listą (biologia, chemia, fizyka,
  filozofia, JŁiKA, języki obce, WOS, historia muzyki/tańca/sztuki) – `includesBasicScope = false`. Dla polskiego i historii
  (tabele dwukolumnowe w akcie) kolumny rozdzielono geometrycznie; nagłówki działów są w obu plikach.
* **Dodatkowe pola** (addytywne, nie łamią schematu): `generalGoals[].items` (punkty celu – `text` i tak zawiera pełną treść),
  `items[].goalRefs` = `{cele: [...], umiejetnosci: [...]}` (znaki „X” w tabelach EO/EZ 2025 i WF 2025),
  `items[].grades` / `sections[].grades` = `[1]` dla wymagań „– rok bazowy” (pp2027), `extraction.includesBasicScope`,
  `extraction.status: "projekt"` (pp2027), w `_index.json` pp2027: `status: "projekt"`; w `sources/lo.json`: `sizeBytes`.
* **Kody**: ścieżka oznaczeń (`I.1.3.a`). Elementy bez oznaczeń (nagłówki „Wymagania fakultatywne… Uczeń:”, „Proza:”,
  akapity-notatki po listach) mają kody syntetyczne `…G1`, `…G2`; nienumerowane działy (np. „Lektura obowiązkowa”,
  „Doświadczenia edukacyjne”) – `S1`, `S2`; tiret (–) – `t1`, `t2`; wstęp do treści bez działu – sekcja z `code: null`.
* **Wzory**: indeksy górne/dolne – Unicode (a², H₂SO₄, Fe³⁺), gdy się da; inaczej `^{…}`/`_{…}`. Ułamki, symbol Newtona,
  pierwiastki, układy równań w matematyce (pp2024 i część pp2027) przepisano ręcznie z obrazu strony w notacji **LaTeX `$…$`**
  (`scripts/knowledge/lo/fixes.py`).
* **Klasy (`grades`)**: wg ramowego planu (Dz.U. 2024 poz. 781 / 2025 poz. 363 / 2026 poz. 1028); dla przedmiotów R – kl. I–IV;
  WDŻ – kl. I–III; HiT w pp2024 – `[2]` (tylko kl. II w 2024/25); EO – `[2, 3]`; EZ – `[1, 2, 3]`. pp2027 – orientacyjne.
* „Warunki i sposób realizacji” wspólne dla wariantów/zakresów (języki, łacina, geografia, biznes, JŁiKA, projekty IBE) – skopiowane.

## Znane luki i niepewności

1. **pp2027 to nie prawo** – projekty IBE mogą zostać istotnie zmienione przez MEN (konsultacje dopiero przed nami).
   Klasy w pp2027 orientacyjne (brak ramowego planu). WF / EZ / EZ-ZS w pp2027 – dziedziczenie przyjęte arbitralnie.
2. Szczegółowej treści zmian 2020–2023 nie analizowano (nieistotne dla pp2024, bo zał. nr 1 zastąpiono w całości);
   opisy w osi czasu dla tych aktów są skrótowe.
3. Matematyka pp2024: wzory w „Warunkach i sposobie realizacji” (pole `conditions`) nie były poprawiane ręcznie – mogą zawierać
   zniekształcone ułamki. Matematyka wyższa (pp2027) – wzory częściowo zniekształcone (confidence medium).
4. Przypisy w tekście (np. fizyka: „Wymaganie fakultatywne…”) zachowano jako notatki w dziale, w którym występują
   (oznaczenie przypisu ⁵⁾ zostaje w tekście wymagania). Redakcyjne przypisy Dz.U. („Zmiany tekstu jednolitego…”) usunięto.
5. Podział akapitów jest heurystyczny (geometria PDF): rzadkie przypadki sklejenia akapitu-notatki z ostatnim punktem listy
   lub odwrotnie są możliwe – sprawdzono losowe próbki (zgodne) i wszystkie zgłoszenia `seq-merge` parsera.
6. `changed: true` w pp2024 oznacza „brzmienie z Dz.U. 2024 poz. 1019” – nie porównywano treści z brzmieniem 2018–2023.
7. Edukacja zdrowotna 2025/26 – dobrowolność udziału wynika z rozporządzenia o sposobie nauczania (nie z podstawy), nie pobierano go.

## Jak odtworzyć

```
python3 -I scripts/knowledge/lo/fetch_sources.py <repo>          # pobranie + sha256 + teksty + sources/lo.json
python3 -I scripts/knowledge/lo/run_lo.py <repo>                 # pp2024–pp2026 (+ _index.json)
python3 -I scripts/knowledge/lo/build_pp2027_ibe.py <repo>       # pp2027 (projekty IBE) + _index.json
python3 -I scripts/knowledge/lo/validate_lo.py <repo>            # kontrola schematu i heurystyki jakości
```
Parser: `pdftotext -bbox` (poppler) → linie z wykrywaniem indeksów górnych/dolnych i kolumn → akapity → drzewo oznaczeń
(I. / 1. / 1) / a) / –) → JSON. Kontrola kompletności: porównanie multizbioru słów źródła i wyniku (różnica = tylko nagłówki
„Cele kształcenia…/Treści nauczania…/Warunki…”).
