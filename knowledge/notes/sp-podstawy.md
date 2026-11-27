# Podstawy programowe – szkoła podstawowa (pp2024–pp2027)

Stan wiedzy: **27.11.2026**. Źródła: Dziennik Ustaw (pliki PDF z ELI API Sejmu RP – ten sam tekst co ISAP),
legislacja.gov.pl (RCL), reforma26.men.gov.pl. Manifest plików: `knowledge/sources/sp.json`
(45 pozycji, ok. 62 MB, wszystkie z sha256).

## TL;DR

| wersja | co obowiązuje w SP | akt(y) |
|---|---|---|
| **pp2024** (od 1.09.2024) | „uszczuplona” podstawa z 2017 r. – nowe pełne brzmienie zał. nr 2 | Dz.U. 2017 poz. 356 w brzmieniu **Dz.U. 2024 poz. 996** |
| **pp2025** (od 1.09.2025) | pp2024 + **edukacja zdrowotna** (zamiast WDŻ) + nowe **wychowanie fizyczne** | **Dz.U. 2025 poz. 378**, **Dz.U. 2025 poz. 1052** |
| **pp2026** (od 1.09.2026) | **nowa podstawa** (Reforma26 „Kompas Jutra”), wdrażana stopniowo od kl. I i IV | **Dz.U. 2026 poz. 378** w brzmieniu **Dz.U. 2026 poz. 958** |
| **pp2027** (od 1.09.2027) | bez nowych aktów – pp2026 w kolejnym etapie wdrażania (kl. I, II, IV, V; KO w kl. VIII) | jw. (dziedziczenie) |

Hipotezy z zadania – weryfikacja: pp2024 = 2024/996 ✔ (data aktu 28.06.2024, ogłoszony 5.07.2024);
edukacja zdrowotna od 1.09.2025 ✔ (2025/378); nowa podstawa od 1.09.2026 w kl. 1 i 4 ✔ (2026/378 § 4) –
nic nie przesunięto, ale **przed wejściem w życie** zmieniono ją rozp. 2026/958 (EDB → kształcenie obronne,
nowa EZ, nowe zajęcia „edukacja zdrowotna – zdrowie seksualne”). pp2027 dla SP = pp2026 (inheritsFrom) ✔.

## Oś czasu aktów (SP)

Linki: karta ISAP `https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU<rok><poz 7 cyfr>`;
PDF: `https://api.sejm.gov.pl/eli/acts/DU/<rok>/<poz>/text/O/D<rok><poz 4 cyfry>.pdf`.

| data aktu | Dz.U. | w życie | treść dla SP | status (27.11.2026) |
|---|---|---|---|---|
| 14.02.2017 | [2017 poz. 356](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20170000356) | 1.09.2017 | rozp. MEN – podstawa programowa (zał. nr 2 = SP) | uchylony 1.09.2026 (§ 6 rozp. 2026/378 w zakresie SP; w całości – 2026/1012); zał. nr 2 stosowany przejściowo |
| 26.07.2018 | [2018 poz. 1679](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20180001679) | 1.09.2018/2019 | m.in. poprawka matematyki kl. VII–VIII | uchylony |
| 13.08.2021 | [2021 poz. 1533](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20210001533) | 1.09.2021 | wykazy lektur (I etap, j. polski) | uchylony |
| 8.03.2022 | [2022 poz. 609](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20220000609) | 31.03.2022 | historia | uchylony |
| 1.08.2022 | [2022 poz. 1717](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20220001717) | 1.09.2022 | edukacja dla bezpieczeństwa (nowe brzmienie) | uchylony |
| 6.02.2023 | [2023 poz. 312](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230000312) | 4.03.2023 | technika (nowe brzmienie, wdrażane od 2023/24) | uchylony |
| 28.08.2023 | [2023 poz. 1759](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230001759) | 1.09.2023 | WF – testy sprawnościowe (warunki realizacji) | uchylony |
| 20.05.2024 | [2024 poz. 781](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20240000781) | 1.09.2024 | **ramowe plany nauczania** | uchylony (2026/1028) |
| **28.06.2024** | **[2024 poz. 996](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20240000996)** | **1.09.2024** | **nowe pełne brzmienie zał. nr 2 („uszczuplenie”)**; § 2: w 2024/25 kl. VI technika wg brzmienia sprzed 1.09.2023 | uchylony 1.09.2026 |
| 6.03.2025 | **[2025 poz. 378](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000378)** | 1.09.2025 | **edukacja zdrowotna** (kl. IV–VIII, § 2), uchylenie „Wychowania do życia w rodzinie” w podstawie SP, poprawki w warunkach realizacji techniki i WF | uchylony 1.09.2026 |
| 12.03.2025 | [2025 poz. 363](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000363) | 1.09.2025 | ramowe plany: EZ zamiast WDŻ | uchylony |
| 7.04.2025 | [2025 poz. 467](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000467) | – | sposób realizacji EZ: 1 h/tydz. w kl. IV–VIII (kl. VIII do końca stycznia), **rodzice mogą wypisać dziecko** (§ 6) | uchylony 1.09.2026 (2026/966) |
| 21.07.2025 | **[2025 poz. 1052](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250001052)** | 1.09.2025 | **nowe brzmienie WF** (kl. IV–VIII i I etap), cel I edukacji wczesnoszkolnej, tabela powiązań w warunkach EZ | uchylony 1.09.2026 |
| **11.03.2026** | **[2026 poz. 378](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000378)** | **1.09.2026** | **nowa podstawa SP (Reforma26)**; § 4 – harmonogram wdrażania; ogłoszony 20.03.2026 | obowiązuje |
| 12.03.2026 | [2026 poz. 380](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000380) | – | zmiana ramowych planów pod nową podstawę | uchylony (2026/1028) |
| **8.07.2026** | **[2026 poz. 958](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000958)** | 1.09.2026 | zmiana 2026/378 przed wejściem w życie: **kształcenie obronne** zamiast EDB, nowe brzmienie **EZ**, nowe zajęcia **„edukacja zdrowotna – zdrowie seksualne”**, nowy § 4 | obowiązuje |
| 14.07.2026 | [2026 poz. 1012](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001012) | 1.09.2026 | nowa podstawa dla branżowej I st./SPdP/policealnej; **uchyla w całości** rozp. z 2017 r. i wszystkie akty zmieniające | obowiązuje |
| 17.07.2026 | [2026 poz. 966](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000966) | 1.09.2026 | sposób realizacji „EZ – zdrowie seksualne”: kl. IV–VI 1 h/rok, kl. VII–VIII 2 h/rok; rezygnacja na wniosek rodziców; bez oceny | obowiązuje |
| 22.07.2026 | [2026 poz. 1028](https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001028) | 1.09.2026 | **nowe ramowe plany** (przyroda IV–VI, geografia/biologia VII–VIII, EO VI–VII, ZPT IV–VI, KO VIII, EZ IV–VIII) | obowiązuje |

Procedura RCL: projekt nowej podstawy – legislacja.gov.pl/projekt/12404400 (19.11.2025) → 12406306 (21.01.2026,
→ Dz.U. 2026 poz. 378); zmiana – 12410502 (21.05.2026 → Dz.U. 2026 poz. 958). Uzasadnienia i OSR „do podpisu”
pobrane do `raw/sp/pp2026/legislacja/`. Wyszukiwanie RCL i ELI z 27.11.2026 (zapisane w `raw/sp/pp2027/`)
nie pokazuje nowszego projektu ani aktu dla SP.

### Harmonogram wdrażania nowej podstawy (§ 4 rozp. 2026/378 w brzmieniu 2026/958)

| rok szk. | nowa (pp2026) | dotychczasowa (pp2025) | uwagi |
|---|---|---|---|
| 2026/27 | I, IV | II, III, V–VIII | EZ i „EZ – zdrowie seksualne” wg nowej podstawy także w V–VIII |
| 2027/28 | I, II, IV, V | III, VI–VIII | VIII: **kształcenie obronne** wg nowej podstawy (zamiast EDB); EZ wg nowej w VI–VIII |
| 2028/29 | I–VI | VII, VIII | jw. |
| 2029/30 | I–VII | VIII | jw. |
| 2030/31 | I–VIII | – | pełne wdrożenie |

(SP dla dorosłych: nowa podstawa od 2029/30, sem. I kl. VII.) Zapisane też w `_index.json` pp2026/pp2027 jako pole `rollout`.

## Co się zmieniało w poszczególnych wersjach

**pp2024** – tekst „uszczuplony”: rozp. 2024/996 nadało nowe brzmienie całemu zał. nr 2 (usunięto/przeniesiono
do wymagań fakultatywnych część treści, nowe wykazy lektur). Przedmioty: I etap (13 obszarów, w tym etyka,
j. obcy, j. mniejszości, j. kaszubski), II etap: j. polski, j. obcy (II.1, II.1.DJ, II.2, II.2.DJ), j. łaciński,
muzyka, plastyka, historia, WOS, przyroda, geografia, biologia, chemia, fizyka, matematyka, informatyka, technika,
WF, EDB, WDŻ, etyka, j. mniejszości, j. kaszubski.

**pp2025** – (a) 2025/378: nowy przedmiot **edukacja zdrowotna** (kl. IV–VIII, 10 działów, wymagania dla IV–VI
i VII–VIII, cele C1–C5 i umiejętności U1–U6), uchylona część „Wychowanie do życia w rodzinie”, poprawka
redakcyjna w warunkach realizacji techniki („informatyka” → „technika”); (b) 2025/1052: nowe brzmienie
**wychowania fizycznego** kl. IV–VIII (działy z pytaniami wiodącymi, wymagania osobno dla kl. IV, V–VI, VII–VIII,
cele C1–C7, umiejętności U1–U8), nowe „IX. Wychowanie fizyczne” w I etapie, nowe brzmienie celu I (obszar
fizyczny) i zdania wprowadzającego w celach edukacji wczesnoszkolnej, nowe zdanie w warunkach I etapu,
nowa tabela powiązań w warunkach EZ. W r. szk. 2025/26 EZ była zajęciami z możliwością wypisania (2025/467).

**pp2026** – zupełnie nowy tekst (efekty uczenia się wg PRK), wymagania w większości przedmiotów przypisane do
grup klas (IV–VI, VII–VIII) lub pojedynczych klas, **wymagania do wyboru**, **moduły tematyczne** (bezpieczeństwo
i obrona, medialny, filozoficzny, ekonomiczno-finansowy, klimatyczny, kultura – oznaczone w tekście wymagań
„– moduł …”), **doświadczenia edukacyjne** w każdym przedmiocie. Zmiany przedmiotów: WOS → **edukacja obywatelska**
(kl. VI–VII), technika → **zajęcia praktyczno-techniczne** (IV–VI), EDB → **kształcenie obronne** (VIII; 2026/958),
nowe **EZ – zdrowie seksualne** (nieobowiązkowe), przyroda wydłużona do kl. VI, geografia i biologia tylko VII–VIII;
języki obce: zamiast wariantów II.1/II.2 – poziomy **A1, A1+, A2, B1** (oczekiwane: A2 dla pierwszego, A1 dla
drugiego języka; wyższe B1/A1+); I etap: 11 obszarów, połączone **plastyka+muzyka** („edukacja artystyczna”)
i **technika+informatyka**. Treść EDB i EZ z pierwotnego 2026/378 nie weszła w życie (zastąpiona przez 2026/958) –
nie strukturyzujemy jej.

**pp2027** – brak zmian treści; tylko kolejny etap wdrażania (wszystkie wpisy `inheritsFrom: "pp2026"`).

## Pokrycie (wersja × przedmiot)

`S <confidence> (n)` = ustrukturyzowane, n = liczba wymagań szczegółowych z podpunktami; `D←ppXXXX` = dziedziczone
(inheritsFrom); `—` = przedmiotu nie ma w tej wersji podstawy.

| etap | przedmiot (subjectId) | wariant | pp2024 | pp2025 | pp2026 | pp2027 |
|---|---|---|---|---|---|---|
| sp-1-3 | `edukacja-polonistyczna` | – | S high (65) | S high (65) | S high (67) | D←pp2026 |
| sp-1-3 | `edukacja-matematyczna` | – | S high (26) | S high (26) | S high (63) | D←pp2026 |
| sp-1-3 | `edukacja-spoleczna` | – | S high (17) | S high (17) | S high (63) | D←pp2026 |
| sp-1-3 | `edukacja-przyrodnicza` | – | S high (31) | S high (31) | S high (50) | D←pp2026 |
| sp-1-3 | `edukacja-plastyczna` | – | S high (18) | S high (18) | — | — |
| sp-1-3 | `edukacja-muzyczna` | – | S high (30) | S high (30) | — | — |
| sp-1-3 | `edukacja-artystyczna` (nowy) | – | — | — | S high (60) | D←pp2026 |
| sp-1-3 | `edukacja-techniczna` | – | S high (14) | S high (14) | — | — |
| sp-1-3 | `edukacja-informatyczna` | – | S high (14) | S high (14) | — | — |
| sp-1-3 | `edukacja-techniczna-i-informatyczna` (nowy) | – | — | — | S high (41) | D←pp2026 |
| sp-1-3 | `wychowanie-fizyczne` | – | S high (25) | S high (35) | S high (46) | D←pp2026 |
| sp-1-3 | `jezyk-obcy-nowozytny` | – | S high (36) | S high (36) | S high (62) | D←pp2026 |
| sp-1-3 | `jezyk-mniejszosci-narodowej-lub-etnicznej` | – | S high (21) | S high (21) | S high (58) | D←pp2026 |
| sp-1-3 | `jezyk-regionalny-kaszubski` | – | S high (70) | S high (70) | S high (66) | D←pp2026 |
| sp-1-3 | `etyka` | – | S high (17) | S high (17) | S high (37) | D←pp2026 |
| sp-4-8 | `jezyk-polski` | – | S high (238) | D←pp2024 | S high (237) | D←pp2026 |
| sp-4-8 | `matematyka` | – | S high (166) | D←pp2024 | S high (173) | D←pp2026 |
| sp-4-8 | `jezyk-obcy-nowozytny` | II.1 | S high (79) | D←pp2024 | — | — |
| sp-4-8 | `jezyk-obcy-nowozytny` | II.1.DJ | S high (3) | D←pp2024 | — | — |
| sp-4-8 | `jezyk-obcy-nowozytny` | A2 / B1 | — | — | S high (95 / 100) | D←pp2026 |
| sp-4-8 | `drugi-jezyk-obcy` | II.2 | S high (73) | D←pp2024 | — | — |
| sp-4-8 | `drugi-jezyk-obcy` | II.2.DJ | S high (1) | D←pp2024 | — | — |
| sp-4-8 | `drugi-jezyk-obcy` | A1 / A1+ | — | — | S high (86 / 90) | D←pp2026 |
| sp-4-8 | `historia` | – | S high (182) | D←pp2024 | S high (252) | D←pp2026 |
| sp-4-8 | `wiedza-o-spoleczenstwie` | – | S high (58) | D←pp2024 | — | — |
| sp-4-8 | `edukacja-obywatelska` | – | — | — | S high (64) | D←pp2026 |
| sp-4-8 | `przyroda` | – | S high (63) | D←pp2024 | S high (120) | D←pp2026 |
| sp-4-8 | `biologia` | – | S high (197) | D←pp2024 | S high (113) | D←pp2026 |
| sp-4-8 | `geografia` | – | S high (121) | D←pp2024 | S high (92) | D←pp2026 |
| sp-4-8 | `chemia` | – | S high (80) | D←pp2024 | S high (61) | D←pp2026 |
| sp-4-8 | `fizyka` | – | S high (113) | D←pp2024 | S high (64) | D←pp2026 |
| sp-4-8 | `informatyka` | – | S high (54) | D←pp2024 | S high (59) | D←pp2026 |
| sp-4-8 | `edukacja-zdrowotna` | – | — | S high (120) | S high (124) | D←pp2026 |
| sp-4-8 | `edukacja-zdrowotna-zdrowie-seksualne` | – | — | — | S high (10) | D←pp2026 |
| sp-4-8 | `technika` | – | S high (58) | S high (58) | — | — |
| sp-4-8 | `zajecia-praktyczno-techniczne` | – | — | — | S high (52) | D←pp2026 |
| sp-4-8 | `muzyka` | – | S high (88) | D←pp2024 | S high (58) | D←pp2026 |
| sp-4-8 | `plastyka` | – | S high (21) | D←pp2024 | S high (70) | D←pp2026 |
| sp-4-8 | `wychowanie-fizyczne` | – | S high (149) | S high (154) | S high (151) | D←pp2026 |
| sp-4-8 | `edukacja-dla-bezpieczenstwa` | – | S high (74) | D←pp2024 | — | — |
| sp-4-8 | `ksztalcenie-obronne` | – | — | — | S high (42) | D←pp2026 |
| sp-4-8 | `wychowanie-do-zycia-w-rodzinie` | – | S high (64) | — (uchylone) | — | — |
| sp-4-8 | `etyka` | – | S high (102) | D←pp2024 | S high (113) | D←pp2026 |
| sp-4-8 | `jezyk-lacinski` | – | S medium (41) | D←pp2024 | S high (49) | D←pp2026 |
| sp-4-8 | `jezyk-mniejszosci-narodowej-lub-etnicznej` | – | S high (103) | D←pp2024 | S high (159) | D←pp2026 |
| sp-4-8 | `jezyk-regionalny-kaszubski` | – | S high (86) | D←pp2024 | S high (149) | D←pp2026 |

Razem ok. 6,5 tys. wymagań szczegółowych (z podpunktami) w 89 plikach przedmiotowych + 4 `_index.json`.
Nie strukturyzowano: podstawy dla uczniów z niepełnosprawnością intelektualną w stopniu umiarkowanym/znacznym
(zał. nr 3) ani wychowania przedszkolnego (zał. nr 1) – poza zakresem kl. 1–8.

## Decyzje modelowania (odchylenia/rozszerzenia względem knowledge/README.md)

1. **Drugi język obcy**: osobny `subjectId` **`drugi-jezyk-obcy`** + `variant` z rozporządzenia (II.2, II.2.DJ;
   w pp2026 poziomy A1, A1+). Pierwszy język: `jezyk-obcy-nowozytny` (II.1, II.1.DJ; w pp2026 A2, B1).
   Uzasadnienie: osobny przedmiot w ramowym planie (kl. VII–VIII), inne klasy i godziny; wariant zachowuje
   oznaczenie z rozporządzenia. W pp2026 podstawa jest wspólna – każdy plik poziomu zawiera wspólne cele
   i sekcję „DE” (doświadczenia edukacyjne). Plik dla A1+ nazywa się `…A1plus.json` (wariant w JSON: `A1+`).
2. **Nowe subjectId**: `jezyk-lacinski`, `jezyk-mniejszosci-narodowej-lub-etnicznej`, `jezyk-regionalny-kaszubski`,
   `zajecia-praktyczno-techniczne`, `ksztalcenie-obronne`, `edukacja-zdrowotna-zdrowie-seksualne`,
   `edukacja-artystyczna` (I etap 2026: plastyka i muzyka), `edukacja-techniczna-i-informatyczna` (I etap 2026).
3. **Nazwy plików I etapu**: gdy ten sam `subjectId` występuje w obu etapach, plik I etapu ma sufiks
   `.sp-1-3` (np. `wychowanie-fizyczne.sp-1-3.json`, `etyka.sp-1-3.json`, `jezyk-obcy-nowozytny.sp-1-3.json`).
   Importer powinien brać nazwę z pola `file` w `_index.json`.
4. **Edukacja wczesnoszkolna**: każdy obszar to osobny plik; wspólne cele ogólne i „Warunki i sposób realizacji”
   powtórzono w każdym pliku. Kody zachowują numer obszaru z rozporządzenia (2024: `I.1.3` = Edukacja
   polonistyczna, pkt 1, ppkt 3; 2026: `5.1.a`). W pp2026 wspólna lista doświadczeń edukacyjnych I etapu = sekcja `DE`.
5. **Kody** (`code`): ścieżka oznaczeń z aktu połączona kropkami; gdy treści są podzielone na klasy, prefiks
   grupy: `kl4-6.`, `kl7-8.`, `kl4.`, `kl5-6.` (np. `kl7-8.XI.3`), w JON 2026 prefiks poziomu (`A2.4.1`).
   Sekcje bez numeru w akcie: bloki list (lektury, treści dodatkowe, doświadczenia) – `p1`, `p2`… z prefiksem
   klas wynikającym z ich treści (np. „W przypadku klas IV–VI” → `kl4-6.p1`, „…w klasach IV–VIII” → `kl4-8.p1`;
   blok bez wskazania klas → `p1` bez prefiksu i bez `grades`); grupy „Wymagania do wyboru. Uczeń:” wewnątrz działu
   – `<dział>.p1`. Wymaganie bez numeracji w akcie – `<sekcja>.0` (`label: null`). Cele „Cel – …” / „Umiejętność – …”
   (EZ, WF 2025) – `C1…`, `U1…`. Powtórzony numer w akcie – sufiks `_2`.
6. **Dodatkowe pola** (opcjonalne, importer może je ignorować): w dokumencie `description` (opis przedmiotu
   z części ogólnej, pp2024/25), `subjectIntro`, `generalGoalsNotes`, `requirementsNotes` (akapity bez numeracji),
   `footnotes`; w celu `label`, `grades`, `items` (cele zagnieżdżone, np. matematyka 2024 I.1); w sekcji `label`,
   `kind` (`lektury`, `doswiadczenia-edukacyjne`, `wymagania-do-wyboru`, `lista`), `guidingQuestion`
   („Pytanie wiodące”), `groupIntro`, `level` (JON 2026), `unnumbered`, `notes`; w wymaganiu `kind`, `notes`;
   w `_index.json` pp2026/pp2027 – `rollout`. Tytuły bloków doświadczeń: „Doświadczenia edukacyjne (klasy IV–VI)”,
   oryginalny tekst w `intro`.
7. **grades w _index**: wg ramowych planów (2024/781 dla pp2024–25, 2026/1028 dla pp2026–27); dla etyki,
   j. mniejszości/kaszubskiego i łaciny – orientacyjnie (zajęcia dodatkowe/alternatywne; zaznaczone w changeNote).
   `grades` w pp2026 oznacza zakres docelowy, nie klasy objęte nową podstawą w danym roku (to opisuje `rollout`).
8. **pp2025 – „tekst ujednolicony”** odtworzony automatycznie: pp2024 + przepisy zmieniające (wymiana całych części
   – EZ, WF; zamiany zdań „wyrazy … zastępuje się wyrazami …” sprawdzane programowo). Zmienione pliki: EZ, WF
   (oba etapy), wszystkie obszary I etapu (wspólne cele i warunki), technika (warunki). Reszta – `inheritsFrom`.

## Metoda i kontrola jakości

- `pdftotext -layout` (zachowuje wcięcia – kluczowe dla odróżnienia kontynuacji od nowych punktów);
  usuwane nagłówki/stopki stron DzU i przypisy dolne (przypisy z Worda → pole `footnotes`).
- Parser (`scripts/knowledge/sp/pplib.py`): drzewo znaczników (KLASY/Klasa/Poziom → I./Dział I. → 1. → 1) → a) → –)
  z kontrolą ciągłości numeracji; dzielenie wyrazów usuwane tylko w tekstach składanych w DzU (akty zmieniające),
  w załącznikach z Worda łącznik na końcu wiersza = łącznik wyrazu złożonego (zachowany); zasada „-\n-” (powtórzony
  łącznik) obsłużona; kolumny „X” tabel przyporządkowania wymagań do celów usuwane.
- `scripts/knowledge/sp/verify_sp.py`: **każdy** tekst celu/wymagania (8141) musi występować w tekście źródła
  (po usunięciu białych znaków i łączników) – 5 rozbieżności, wszystkie wyjaśnione (nagłówek „Wymagania fakultatywne …
  Uczeń:” w EZ 2025 jest w PDF przeplatany nagłówkiem tabeli; tekst w JSON poprawny).
- `scripts/knowledge/sp/audit_sp.py`: ciągłość numeracji, puste sekcje, pozostałości nagłówków, brak interpunkcji –
  pozostałe flagi to cechy samego aktu (zob. niżej).
- Ręcznie porównano m.in.: matematykę, j. polski, historię, informatykę, EZ 2025, WF 2025, KO 2026, EZ-ZS 2026, JON 2026.
- Odtworzenie: `python3 -I scripts/knowledge/sp/extract_text.py knowledge/raw/sp knowledge/text/sp`;
  `python3 -I scripts/knowledge/sp/build_sp.py . [--report plik]`; `python3 -I scripts/knowledge/sp/build_sources.py .`;
  `python3 -I scripts/knowledge/sp/verify_sp.py .`; `python3 -I scripts/knowledge/sp/audit_sp.py knowledge/structured`.

## Znane luki i niepewności

- **ISAP (tekst ujednolicony) niedostępny** dla pobierania automatycznego (ochrona antybotowa Incapsula) – nie
  obchodzono jej. Teksty pobrano z ELI API Sejmu (te same PDF-y DzU). pp2025 to nasza rekonstrukcja – warto
  porównać z ujednoliconym tekstem ISAP ręcznie (zwłaszcza warunki realizacji I etapu i EZ).
- **Błędy/właściwości samego aktu 2024/996** zachowane: biologia III.9 (pkt 4 → 6, luka po usuniętym pkt 5),
  j. łaciński (dwukrotne „2)”, „g) h)” po „h)”; confidence medium), historia „XVIIII.”, brak interpunkcji
  w przyrodzie VI.3/VII.3 i kaszubskim VIII.5.
- **Tabele**: w EZ 2025 i WF 2025 pominięto przyporządkowanie wymagań do celów/umiejętności (kolumny „X”);
  tabela powiązań EZ z innymi przedmiotami zapisana w warunkach jako blok kolumnowy; tabele poziomów JON 2026
  w `generalGoalsNotes` jako tekst. Indeksy górne/dolne i rysunki w matematyce/chemii/fizyce zapisane liniowo
  (np. `cm2`, `H2O`) lub pominięte.
- **Technika 2024/25 kl. VI** – wg § 2 rozp. 2024/996 brzmienie sprzed 1.09.2023 (z 2023/312 i wcześniej);
  nie strukturyzowano tego przejściowego tekstu.
- **pp2025 – status EZ**: przedmiot w podstawie, ale w 2025/26 z możliwością wypisania (2025/467 § 6). Od 2026/27
  EZ obowiązkowa (ramowy plan 2026/1028; zapowiedź MEN z 9.04.2026), wypisać można tylko z „EZ – zdrowie seksualne”.
- **pp2027**: brak aktów/projektów dla SP na 27.11.2026 (ELI + legislacja.gov.pl). Jeśli MEN/IBE opublikuje
  korektę podstawy SP przed 1.09.2027 (np. po pierwszym roku wdrażania), trzeba będzie utworzyć pliki pp2027.
  Dla szkół ponadpodstawowych nowe podstawy są planowane od 2027 (osobny obszar – `lo`).
- **grades** dla zajęć dodatkowych (etyka, języki mniejszości/regionalny, łacina jako alternatywa dla drugiego
  języka) są orientacyjne.
- Podstawa dla uczniów z niepełnosprawnością intelektualną w stopniu umiarkowanym/znacznym i podstawa wychowania
  przedszkolnego – pobrane w PDF (te same akty), ale nieustrukturyzowane.
