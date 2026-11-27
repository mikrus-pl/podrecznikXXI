# Oś czasu zmian podstaw programowych 2017 → 2027 (SP i LO)

> Notatka badawcza, stan na **27.11.2026**. Fakty sprawdzałem w tekstach aktów z Dziennika Ustaw (pobranych przez API Sejmu/ELI),
> w uzasadnieniach projektów z RCL i na stronach MEN/IBE. Kopie: `knowledge/raw/context/{reforma,ramowe-plany}/`, a akty
> o podstawie programowej trzymają agenci SP i LO w `knowledge/raw/{sp,lo}/`. Manifest: `knowledge/sources/context.json`.
> Dane maszynowe: `knowledge/structured/_meta/versions.json`, `implementation-matrix.json`, `ramowe-plany.json`
> (generuje je `scripts/knowledge/context/build_meta.py`).
> Oznaczenia: **[akt]** to obowiązujący akt prawny, **[projekt]** to dokument bez mocy prawnej, **[zapowiedź]** to deklaracja MEN/IBE.

## TL;DR: harmonogram wdrażania

| Od | SP (kl. 1–8) | LO (kl. 1–4) | Akt / status |
|---|---|---|---|
| 1.09.2024 | uszczuplona podstawa we **wszystkich** klasach | uszczuplona podstawa we wszystkich klasach; koniec HiT od rocznika 2024 | **[akt]** Dz.U. 2024 poz. 996 (SP), 1019 (LO), ramowe plany 781 → `pp2024` |
| 1.09.2025 | edukacja zdrowotna (kl. IV–VIII, z prawem rezygnacji), nowe WF | edukacja zdrowotna (kl. I–III), **edukacja obywatelska** (kl. II 2025/26, kl. III 2026/27), nowe WF | **[akt]** Dz.U. 2025 poz. 378, 382, 1052, 1035, 467, 363 → `pp2025` |
| 1.09.2026 | **nowa podstawa Reformy26** w kl. **I i IV**, potem rocznikowo; edukacja zdrowotna obowiązkowa we wszystkich kl. IV–VIII | edukacja zdrowotna **obowiązkowa**, zdrowie seksualne jako osobny przedmiot nieobowiązkowy; reszta bez zmian | **[akt]** Dz.U. 2026 poz. 378 (+958), 947, 966, 1028 → `pp2026` |
| 1.09.2027 | kl. I, II, IV, V na nowej podstawie; **kształcenie obronne** w kl. VIII (wszyscy) | **nowa podstawa** w kl. I (rok bazowy) | SP: **[akt]**; LO: **[projekt]**, tylko propozycje IBE z 22.10.2026 → `pp2027` |
| 1.09.2028 | kl. I–VI na nowej podstawie | kl. I–II na nowej | j.w. |
| 1.09.2029 | kl. I–VII na nowej podstawie | kl. I–III na nowej | informatory CKE o nowych egzaminach (IX 2029) **[zapowiedź]** |
| 1.09.2030 | **wszystkie** klasy na nowej podstawie | wszystkie klasy na nowej (plan) | — |
| V 2031 | **nowy egzamin ósmoklasisty** | **nowa matura (LO)** | **[zapowiedź]** MEN/IBE; podstawa prawna egzaminów bez zmian |
| V 2032 | — | (nowa matura w technikach) | **[zapowiedź]** |

Pełna macierz (rok × klasa → wersja) jest w `implementation-matrix.json`. Kluczowe przepisy przejściowe:
- **§ 4 Dz.U. 2026 poz. 378** w brzmieniu Dz.U. 2026 poz. 958: kolejność wdrażania w SP, stara podstawa w wygaszanych klasach, wyjątki dla edukacji zdrowotnej i kształcenia obronnego.
- **§ 9–20 Dz.U. 2026 poz. 1028**: ramowe plany przejściowe.

## 0. Tło (2017–2023)

- **2017, SP:** rozporządzenie MEN z 14.02.2017 r. (**Dz.U. 2017 poz. 356**) wprowadziło podstawę dla 8-letniej SP, w życie od 1.09.2017.
  Wdrażano ją stopniowo na podstawie ustawy *Przepisy wprowadzające ustawę – Prawo oświatowe* (Dz.U. 2017 poz. 60).
  Z pamięci, nie sprawdzałem tego w tym przebiegu: 2017/18 kl. I, IV, VII; 2018/19 kl. II, V, VIII; 2019/20 kl. III, VI.
  Zmiany: Dz.U. 2018 poz. 1679, 2021 poz. 1533, 2022 poz. 609 i 1717, 2023 poz. 312 i 1759, 2024 poz. 996, 2025 poz. 378 i 1052.
  Wykaz zmian wziąłem z odnośnika 2 do Dz.U. 2026 poz. 378.
- **2018, LO/technikum:** rozporządzenie MEN z 30.01.2018 r. (**Dz.U. 2018 poz. 467**) wprowadziło podstawę dla 4-letniego LO (pierwszy rocznik 2019/20). Zmiany:
  - Dz.U. 2020 poz. 1248, 2021 poz. 1537, 2022 poz. 1705, 2023 poz. 1755;
  - Dz.U. 2022 poz. 622: **historia i teraźniejszość** od 1.09.2022, w miejsce WOS w zakresie podstawowym;
  - Dz.U. 2023 poz. 314: **biznes i zarządzanie** od 1.09.2023, w miejsce podstaw przedsiębiorczości;
  - Dz.U. 2024 poz. 1019.

  Szczegóły w notatkach i manifestach agentów SP/LO (`sources/lo.json`).
- **Egzaminy 2023–2024:** obowiązywały zredukowane „wymagania egzaminacyjne” (pocovidowe). Od 2025 r. E8 i matura sprawdzają całą podstawę (patrz `notes/egzaminy.md`).

## 1. 2024: uszczuplenie podstaw (`pp2024`)

| Akt | Data aktu | Publikacja | Zakres |
|---|---|---|---|
| Rozp. ME zmieniające podstawę SP, **Dz.U. 2024 poz. 996** | 28.06.2024 | 5.07.2024 | nowe brzmienie zał. nr 2 (SP) do Dz.U. 2017 poz. 356 |
| Rozp. ME zmieniające podstawę LO, **Dz.U. 2024 poz. 1019** | 28.06.2024 | 10.07.2024 | nowe brzmienie zał. nr 1 (LO i technikum) do Dz.U. 2018 poz. 467 |
| Rozp. ME w sprawie ramowych planów nauczania, **Dz.U. 2024 poz. 781** | 20.05.2024 | 24.05.2024 | nowe ramowe plany (zastąpiły Dz.U. 2019 poz. 639, t.j. Dz.U. 2024 poz. 80) |

- **Wszystkie klasy naraz od 1.09.2024.** SP: § 2 Dz.U. 2024 poz. 996, jedyny wyjątek to technika w kl. VI w 2024/25 w starym brzmieniu.
  LO: § 2 Dz.U. 2024 poz. 1019, z wyjątkami w § 3–6:
  - podstawy przedsiębiorczości w kl. III w 2024/25;
  - historia i WOS wg zał. 4 w kl. IV w 2024/25 (rocznik sprzed 2022);
  - HiT wg zał. 5 tylko w kl. II w 2024/25 (rocznik 2023).
- **Treść:** MEN deklarował ograniczenie wymagań szczegółowych o ok. 20%. Zmienił się kanon lektur.
  W LO pojawiły się język łaciński (alternatywa dla drugiego języka obcego) i historia tańca (zakres rozszerzony).
  **HiT nie ma w nowym zał. 1**: rocznik 2024 HiT nie ma wcale, a jego godziny w kl. II–III od 2025/26 przejęła edukacja obywatelska.
- **Ramowe plany 2024** (LO rocznikowo od kl. I; kl. II–IV wg planów z 2019 r.): `ramowe-plany.json` → `sp-2024`, `lo-2024`, `lo-2019-*`.

## 2. 2025: edukacja zdrowotna, edukacja obywatelska, nowe WF (`pp2025`)

| Akt | Data aktu | Publikacja | Zakres |
|---|---|---|---|
| **Dz.U. 2025 poz. 378** (SP) | 6.03.2025 | 26.03.2025 | edukacja zdrowotna zamiast WDŻ (kl. IV–VIII od 2025/26) |
| **Dz.U. 2025 poz. 382** (LO) | 6.03.2025 | 26.03.2025 | edukacja zdrowotna (kl. I–III od 2025/26); **edukacja obywatelska**: 2025/26 kl. II, 2026/27 kl. III (LO), 2027/28 kl. IV technikum |
| **Dz.U. 2025 poz. 363** (ramowe plany) | 12.03.2025 | 24.03.2025 | EZ i EO w planach; LO: nowy plan od kl. I 2025/26, dla rocznika 2024 dodatkowo EO i EZ |
| **Dz.U. 2025 poz. 467** (sposób nauczania EZ) | 7.04.2025 | 9.04.2025 | EZ 1 h/tydz. w SP IV–VIII, w LO 2 h w cyklu; **pisemna rezygnacja do 25 września**; zajęcia nieoceniane |
| **Dz.U. 2025 poz. 1052** (SP), **1035** (LO) | 21.07.2025 | 1.08 / 30.07.2025 | nowa podstawa wychowania fizycznego (w SP także w kl. I–III) |

- MEN nazywa to pierwszym etapem Reformy26 („we wrześniu 2025 do szkół weszły edukacja obywatelska, edukacja zdrowotna oraz zmieniona podstawa WF” – gov.pl, P47).
- W **2025/26 edukacja zdrowotna była „dobrowolna”**: formalnie zajęcia edukacyjne, ale z prawem rezygnacji. Od 2026/27 jest obowiązkowa (sekcja 3).

## 3. 2026: Reforma26 w SP, obowiązkowa edukacja zdrowotna (`pp2026`)

### 3.1. Droga legislacyjna (z wetem w środku)
1. **III 2024 – XII 2024:** IBE PIB opracował *Profil absolwenta i absolwentki przedszkola i SP*. Profil dla szkół ponadpodstawowych powstawał IV–VI 2025.
2. **16.01.2025:** powołano Radę ds. monitorowania wdrażania reformy oświaty im. KEN. **III 2025:** ok. 200 ekspertów zaczyna pisać podstawy SP. Wstępny projekt był gotowy 30.08.2025 (IBE, „Plan prac”).
3. **17.10.2025:** rządowy projekt ustawy o zmianie ustawy – Prawo oświatowe (**druk 1857**). Dawał ustawowe ramy reformy:
   - nowa definicja podstawy: efekty uczenia się i doświadczenia edukacyjne;
   - definicja ramowego planu;
   - harmonogram wdrażania;
   - wygaszanie dopuszczeń podręczników.

   Sejm uchwalił ustawę **21.11.2025**, Senat przyjął ją bez poprawek 27.11.2025.
4. **19.11.2025:** konsultacje projektów podstawy SP i ramowego planu SP (do 18.12.2025).
5. **18.12.2025: weto Prezydenta** (wniosek o ponowne rozpatrzenie, **druk 2125**; OCR w `text/context/reforma/`). Ustawa **nie weszła w życie**.
   Prezydent zarzucał m.in. „rezygnację z obowiązkowych treści nauczania” na rzecz efektów uczenia się, ryzyko dla egzaminów i za szybkie tempo wdrażania.
   MEN zapowiedział (19.12.2025), że wprowadzi reformę rozporządzeniami.
6. **21.01.2026:** nowe projekty rozporządzeń „po wecie” (RCL **12406306** – podstawa, **12406304** – ramowe plany). Konsultacje trwały 7 dni, do 28.01.2026.
7. **11.03.2026:** podpisano nową podstawę SP. **12.03.2026:** podpisano zmianę ramowych planów. Oba akty opublikowano 20.03.2026: **Dz.U. 2026 poz. 378** i **poz. 380**.
8. **13.02.2026:** Sejm uchwalił ustawę z druku **2178** (projekt UD353), opublikowaną jako **Dz.U. 2026 poz. 319**.
   Zmieniła ustawę o systemie oświaty i ustawę o finansowaniu zadań oświatowych: podręczniki, limity wydatków na 10 lat (szczegóły: `notes/materialy.md`).
   Według gov.pl (P47) przez weto „harmonogram wymagał modyfikacji”. Na stronach MEN nie znalazłem opisu, co dokładnie przesunięto.
   Daty kluczowych etapów (IX 2026 SP, IX 2027 ponadpodstawowe) są takie same jak przed wetem.
9. **21–22.05.2026:** projekty „zdrowotne” (RCL 12410502, 12410503, 12410552 i inne; konsultacje do 11.06.2026).
   Podpisane i opublikowane w lipcu 2026:
   - Dz.U. 2026 poz. **958**: zmiana nowej podstawy SP, akt z 8.07, publ. 17.07;
   - Dz.U. 2026 poz. **947**: zmiana podstawy LO, akt z 8.07, publ. 15.07;
   - Dz.U. 2026 poz. **1012**: podstawa dla BS I st., szkoły przysposabiającej i policealnej, akt z 14.07, publ. 29.07;
   - Dz.U. 2026 poz. **966**: sposób nauczania zdrowia seksualnego, akt z 17.07, publ. 20.07;
   - Dz.U. 2026 poz. **1028**: nowe rozporządzenie o ramowych planach, akt z 22.07, publ. 31.07; uchyla Dz.U. 2024 poz. 781 wraz ze zmianami z 2025 i 2026 r.

   **Rozbieżność:** komunikat MEN z 23.07.2026 podaje datę 13.07.2026 dla aktu poz. 1012, a tekst w Dz.U. – „z dnia 14 lipca 2026 r.”. Przyjmuję Dz.U.
10. **20.08.2026:** zmiana rozporządzenia o ocenianiu (**Dz.U. 2026 poz. 1122**, publ. 24.08.2026):
    - od 1.09.2026: nowe obszary oceny zachowania; pisemne prace domowe w kl. IV–VIII muszą być sprawdzane, praktyczno-technicznych nie zadaje się;
    - od 1.09.2027: egzaminy klasyfikacyjne i poprawkowe tylko stacjonarnie.
11. **1.09.2026:** start w przedszkolach oraz w kl. I i IV SP.

### 3.2. Co obowiązuje od 1.09.2026
- **SP, nowa podstawa (Dz.U. 2026 poz. 378):**
  - kl. I i IV od 2026/27, potem kolejne klasy (§ 4 ust. 1);
  - stara podstawa (2017 z późn. zm. = `pp2025`) zostaje: 2026/27 w kl. II, III, V–VIII; 2027/28 w kl. III, VI–VIII; 2028/29 w kl. VII–VIII; 2029/30 w kl. VIII (§ 4 ust. 2);
  - wyjątki wg brzmienia z **Dz.U. 2026 poz. 958**: **edukacja zdrowotna** i **zdrowie seksualne** w klasach starej podstawy są realizowane wg nowej podstawy (2026/27 kl. V–VIII … 2029/30 kl. VIII);
  - **kształcenie obronne** (dawne EDB) w kl. VIII od 2027/28 wg nowej podstawy, także dla roczników starej podstawy.

  W pierwotnym brzmieniu poz. 378 był to „EDB w kl. VIII od 2027/28”. Poz. 958 zmieniła nazwę przedmiotu na kształcenie obronne i dodała wyjątek dla edukacji zdrowotnej.
- **SP dla dorosłych:** nowa podstawa od semestru I kl. VII w 2029/30. Poza zakresem portalu.
- **LO (Dz.U. 2026 poz. 947):** od 2026/27 w kl. I–III obowiązkowa **edukacja zdrowotna** (nowe brzmienie, 9 działów; „zdrowie seksualne” wydzielono do osobnego przedmiotu).
  Przepisy przejściowe w ramowym planie (§ 20 Dz.U. 2026 poz. 1028):
  - rocznik 2025 ma EZ w kl. II i III;
  - rocznik 2024 ma EZ tylko w kl. III.

  Pozostałe przedmioty LO są bez zmian (stara podstawa 2018 w brzmieniu `pp2025`).
- **Edukacja zdrowotna – zdrowie seksualne** (Dz.U. 2026 poz. 966): przedmiot nieobowiązkowy z pisemną rezygnacją, nieoceniany.
  Wymiar w roku szkolnym: SP kl. IV–VI 1 h, kl. VII–VIII 2 h; szkoły ponadpodstawowe 3 h w każdej z dwóch klas, w których jest EZ.
  Godziny pochodzą z pomniejszenia obowiązkowej EZ.
- **Ramowe plany:** Dz.U. 2026 poz. 1028, opis w `notes/ramowe-plany.md`.

## 4. 2027: szkoły ponadpodstawowe (`pp2027`, PROJEKT)

- **Zapowiedź (MEN, IBE, gov.pl P47):** od **1.09.2027** nowe podstawy w kl. I LO, technikum i BS I st.
  Tydzień projektowy ma być obowiązkowy „w każdej szkole” – w SP wynika to wprost z § 12 Dz.U. 2026 poz. 1028 (kl. IV–V od 2027/28).
- **Stan na 27.11.2026:**
  - **22.10.2026:** IBE PIB przekazał MEN i Radzie ds. reformy projekty podstaw (292 ekspertów, 26 zespołów).
    Opublikował je jako propozycje (pliki w `knowledge/raw/lo/pp2027/`, agent LO). Od 28.10.2026 trwają webinary z autorami.
  - **MEN „przeanalizuje projekty i przygotuje propozycje przepisów, które zostaną skierowane do konsultacji publicznych”** (IBE, 22.10.2026).
    Wyszukiwarka RCL (legislacja.rcl.gov.pl, dane z 26.11.2026) **nie pokazuje** projektu rozporządzenia o nowej podstawie dla LO.
    Znalazłem tam tylko projekty z 2025–2026, które już zostały aktami.
  - Prasa (strefaedukacji.pl, za planem IBE) wspominała o konsultacjach „na przełomie 2026/2027”. Terminu oficjalnie nie ogłoszono.
  - **Nowego ramowego planu dla LO nie ma.** Zał. nr 4 do Dz.U. 2026 poz. 1028 formalnie stosuje się „w latach następnych również w kolejnych klasach”.
    Rocznik 2027 będzie więc wymagał nowelizacji planów – **niepewne**.
  - **BS I st., szkoła przysposabiająca i policealna:** Dz.U. 2026 poz. 1012 utrzymuje dotychczasową podstawę „do czasu ukończenia nauki przez uczniów, którzy rozpoczęli ją przed 1.09.2027”.
    To pośrednie potwierdzenie, że reforma ponadpodstawowa ma ruszyć 1.09.2027.
- **Propozycje IBE** (nie są prawem; szczegóły w `notes/reforma-kompas-jutra.md`):
  - „rok bazowy” w kl. I, rozszerzenia od kl. II, 21+1 h na rozszerzenia;
  - 12 przedmiotów do wyboru dyrektora;
  - brak odrębnego WOS – edukacja obywatelska z zakresem rozszerzonym;
  - w technikum dwa przedmioty przyrodnicze w mniejszym zakresie.
- **SP w 2027:** brak nowych aktów. Snapshot `pp2027` dla SP = `pp2026`, kolejne roczniki przechodzą na ten sam tekst.

## 5. Egzaminy (skrót; pełna analiza: `notes/egzaminy.md`)
- **E8 2025–2030:** stara podstawa SP w brzmieniu z 2024 r.
  **E8 2031:** pierwszy rocznik nowej podstawy (kl. IV w 2026/27). MEN: „wymagania do wyboru nie będą obowiązywały na egzaminie ósmoklasisty”.
- **Matura 2025–2030 (formuła 2023):** podstawa LO w brzmieniu z 2024 r. **Matura 2031 (LO), 2032 (technikum):** nowa formuła.
  Informatory CKE mają się ukazać we wrześniu 2029 r.
- Ustawa wdrażająca (zawetowana) miała m.in. zapisać ustawowo „egzamin na nowej podstawie od 2030/31”. Po wecie wynika to z rocznikowego wdrażania podstawy i z art. 44zs USO: E8 sprawdza wymagania podstawy.

## 6. Niepewności i sprzeczności (do sprawdzenia przy kolejnej aktualizacji)
1. **pp2027 (LO):** tylko propozycje ekspertów. Data 1.09.2027 to zapowiedź. Brak projektu w RCL na 26.11.2026 przy ok. 9 miesiącach do startu, a podręczniki trzeba jeszcze dopuścić.
   Ryzyko przesunięcia lub istotnych zmian treści jest realne.
2. **Skutki weta dla harmonogramu:** gov.pl pisze o „modyfikacji harmonogramu”. Porównanie zapowiedzi sprzed i po wecie pokazuje te same daty startu (IX 2026 SP, IX 2027 ponadpodstawowe).
   Zmieniła się podstawa prawna: harmonogram jest w rozporządzeniach, a nie w ustawie. Zmiany w podręcznikach przeszły do ustawy Dz.U. 2026 poz. 319.
3. **Data rozporządzenia Dz.U. 2026 poz. 1012:** MEN podaje 13.07, Dz.U. – 14.07.2026.
4. **Wdrażanie podstawy 2017 (kl. I/IV/VII w 2017/18 …):** podaję z pamięci, bez weryfikacji (nie dotyczy lat 2024+).
5. **Model wersji:** stara podstawa SP w latach 2026–2030 to w macierzy `pp2025` z nadpisaniami EZ i kształcenia obronnego na `pp2026`.
   Jeśli MEN znowelizuje starą podstawę SP lub LO w kolejnych latach, trzeba będzie dodać nowe snapshoty dla klas wygaszanych.

## Źródła (wybór; pełna lista: `knowledge/sources/context.json`)
- MEN, Reforma26: <https://reforma26.men.gov.pl/> (harmonogram), <https://reforma26.men.gov.pl/o-reformie/>, <https://reforma26.men.gov.pl/nauczyciel-nauczycielka/> – zrzuty 27.11.2026.
- Gov.pl, Priorytet P47 (status na 30.06.2026): <https://www.gov.pl/web/priorytety/p47>.
- IBE PIB, Plan prac: <https://ibe.edu.pl/pl/plan-prac>; propozycje podstaw ponadpodstawowych (22.10.2026): <https://ibe.edu.pl/pl/projekty-podstaw-programowych-dla-szkol-ponadpodstawowych>.
- Komunikaty MEN:
  - 19.11.2025 (konsultacje): <https://www.gov.pl/web/edukacja/reforma26-kompas-jutra-ruszaja-konsultacje-publiczne-nowych-podstaw-programowych>;
  - 21.01.2026 (nowe projekty po wecie): <https://www.gov.pl/web/edukacja/kompas-jutra-konsultacje-publiczne-podstawy-programowej-i-ramowych-planow-nauczania>;
  - 12.03.2026 (podpisanie): <https://www.gov.pl/web/edukacja/nowe-podstawy-programowe-wychowania-przedszkolnego-i-ksztalcenia-ogolnego-dla-szkoly-podstawowej-wraz-ze-zmianami-w-ramowych-planach-nauczania-dla-publicznych-szkol-podstawowych--rozporzadzenia-podpisane>;
  - 23.07.2026 (edukacja zdrowotna): <https://www.gov.pl/web/edukacja/edukacja-zdrowotna-i-edukacja-zdrowotna---zdrowie-seksualne---rozporzadzenia-ministra-edukacji-podpisane>;
  - 20.08.2026 (ocenianie): <https://www.gov.pl/web/edukacja/rozporzadzenie-zmieniajace-rozporzadzenie-w-sprawie-oceniania-klasyfikowania-i-promowania-uczniow-i-sluchaczy-w-szkolach-publicznych--podpisane>.
- Sejm: proces druku 1857 <https://api.sejm.gov.pl/sejm/term10/processes/1857>, weto – druk 2125 <https://api.sejm.gov.pl/sejm/term10/prints/2125/2125.pdf>.
- RCL:
  - <https://legislacja.rcl.gov.pl/projekt/12406306> (podstawa SP);
  - <https://legislacja.rcl.gov.pl/projekt/12406304> (ramowe plany III 2026);
  - <https://legislacja.rcl.gov.pl/projekt/12410552> (ramowe plany VII 2026);
  - <https://legislacja.rcl.gov.pl/projekt/12410502>, <https://legislacja.rcl.gov.pl/projekt/12410503> (edukacja zdrowotna SP/LO).
- Głos Nauczycielski, 19.12.2025, co zawierała zawetowana ustawa: <https://glos.pl/definicje-postaw-i-ramowek-terminy-wprowadzania-zmian-nowa-nazwa-ibe-kapitula-ds-profesorow-oswiaty-co-dokladnie-zawetowal-prezydent>. To źródło wtórne.
