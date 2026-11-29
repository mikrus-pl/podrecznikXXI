# Przegląd redakcyjno-dydaktyczny treści – Podręcznik XXI

> **Stan:** uwagi z tego raportu rozpatrzono w rundzie jakości 2026-11-29 (wpisy `0.x.1` w `CHANGELOG.md` podręczników;
> słownik ma teraz 100 haseł, także dla chemii i genetyki). Raport zostaje jako zapis stanu sprzed rundy; gałęzie
> `feat/*` wymienione niżej są scalone z `main` i usunięte. Rzeczy odłożone – `docs/ROADMAP.md`.

**Zakres przeglądu:**
- Słownik pojęć: wszystkie 85 haseł z `content/catalog/glossary.json`.
- Głęboka lektura redakcyjno-dydaktyczna: **40 pełnych lekcji** przekrojowo ze wszystkich 12 podręczników (8 na gałęzi `main`, 3 na `feat/biologia8-chemia7-8`, 1 na `feat/lo1-chemia-rok-bazowy`).
- Automatyczny skan higieny językowej i redakcyjnej: wszystkie **479 lekcji**, 12 plików `textbook.json` oraz słownik `glossary.json`.

---

## 1. Podsumowanie ogólne

### Mocne strony projektu

1. **Świetny standard tłumaczenia pojęć od zera („Co to właściwie znaczy?”).** Najlepsze lekcje fizyki (`ladunek-i-pole`, `foton`, `co-plynie-w-przewodzie`, `t-iii-1`), matematyki (`ulamek-jako-czesc-calosci`, `co-to-jest-pole`, `odwrotnosc-i-dzielenie-ulamkow`, `logarytm`, `funkcja-i-jej-wykres`), biologii (`gatunek-i-dobor-naturalny`, `synapsa-uklad-nagrody-hormony`, `homeostaza-i-skora`) oraz chemii (`krysztal-jonowy-soli`, `ewolucja-modeli-atomu`) naprawdę uczą mechanizmów zamiast wrzucać suche definicje. Uczeń najpierw widzi zjawisko albo zagadkę, a nazwę dostaje dopiero jako etykietę dla zrozumianej intuicji.
2. **Wzorcowa dyscyplina małych porcji tekstu.** W całym korpusie 479 lekcji ciągłe „ściany tekstu” (akapity powyżej 85 słów) występują zaledwie **7 razy** (z czego 4 w jednym podręczniku chemii I LO). Większość lekcji trzyma świetny rytm krótkich akapitów, tabel porównawczych i kroków `steps`.
3. **Niemal idealna higiena typograficzna i neutralność płciowa.** W całych 479 lekcjach i 85 hasłach słownika nie ma ani jednej formy czasownikowej rodzaju męskiego lub żeńskiego w 2. osobie (`-łeś/-łaś/-łbyś`), a długa pauza (em-dash, U+2014) przetrwała w jednym, zupełnie technicznym miejscu (etykieta pustej opcji w kontrolce sceny).
4. **Rzetelne obalanie szkolnych mitów.** Lekcje aktywnie rozbrajają najczęstsze pułapki: woda „płynąca” z falą, elektrony „pędzące z prędkością światła”, „cząsteczka soli NaCl”, „żyrafa wyciągająca szyję”, „odkwaszanie organizmu wodą alkaliczną” czy mylenie temperatury z energią wewnętrzną.

### Główne wzorce do poprawy

1. **Przecieki żargonu podstawy programowej i surowych kodów wymagań do tekstu dla ucznia (127 wystąpień w 6 podręcznikach).** Zwłaszcza w sprawdzianach, powtórkach i laboratoriach biologii VII–VIII, fizyki VII oraz chemii VII–VIII i I LO w tekstach kierowanych wprost do ucznia pojawiają się dopiski typu `(wymaganie 4.2)`, `(12.p1.1)`, `wymaganie 3.5 jest zaliczone`, `z podstawy programowej` czy `Moduł klimatyczny`. Metadane wymagań powinny zostać wyłącznie we frontmatterze, a nie w pytaniach quizu czy nagłówkach lekcji.
2. **Drobne, ale ważne potknięcia merytoryczne w pojedynczych zdaniach.** W 40 przeczytanych lekcjach wychwycono kilkanaście miejsc, gdzie uproszczenie lub skrót myślowy tworzy błąd naukowy (np. melanina nazwana białkiem, sacharoza wśród węglowodanów prostych, „ciekły dwutlenek węgla” jako otwarty strumyczek, brom i jod zaliczone do gazów, podczerwień z fotonami „miliony razy za słabymi” do rozrywania DNA, nieaktualna masa mikrobioty 1–1,5 kg zamiast ok. 200 g).
3. **Przeładowane zdania (>35 i >45 słów) w nowszych podręcznikach chemii i biologii.** Matematyka i fizyka trzymają krótką, żywą frazę (0,18–0,83 długiego zdania na lekcję), natomiast w biologii VIII oraz chemii VII, VIII i I LO gęstość długich zdań rośnie 3–10-krotnie (do 2,54 zdania >35 słów na lekcję w chemii I LO). Winne są głównie wtrącenia w nawiasach pakowane w środek długiego zdania złożonego.
4. **Techniczny błąd formatowania `\n` w apostrofach YAML w matematyce IV–V (55 miejsc).** W polach widżetów `reveal` i `callout` użyto pojedynczych cudzysłowów z `\n` (`'Oblicz:  \na) ...'`), przez co parser YAML nie zamienia `\n` na nową linię i uczeń widzi na ekranie surowe znaki `\n`.
5. **Brak interpunkcji po wzorach wewnątrz widżetów YAML (16 miejsc) oraz 8 resztkowych zwrotów „sam”** w poleceniach do ucznia (plus 1 w słowniku).
6. **Rozjazd między nowymi gałęziami chemii i biologii VIII a słownikiem `glossary.json`.** Żadne z 85 haseł w słowniku nie ma jeszcze przypisanego przedmiotu `"chemia"` (więc po scaleniu nawet `atom`, `elektron` czy `energia` nie podświetlą się w lekcjach chemii), a w samym słowniku brakuje fundamentalnych pojęć dla nowych podręczników (m.in. `gen`, `allel`, `jon`, `izotop`, `wiązanie chemiczne`, `dysocjacja`, `elektroujemność`, `skala pH`).

---

## 2. Wyniki automatycznego skanu higieny

### Podsumowanie per podręcznik i gałąź

Legenda kolumn:
- **Lekcje** – liczba plików `.md` w katalogu `lessons/`.
- **Em-dash** – liczba wystąpień długiej pauzy (U+2014) w całym pliku.
- **Płeć (2. os.)** – zweryfikowane ręcznie formy nacechowane płciowo w zwrotach bezpośrednio do ucznia (wyłącznie resztkowe męskie `sam`; zero form `-łeś/-łaś/-łbyś`).
- **Żargon PP** – biurokratyczne wzmianki o podstawie programowej, „module klimatycznym”, „doświadczeniach edukacyjnych” oraz surowe kody wymagań typu `(3.2)`, `(I.1–I.10)`, `(S1.3)` w treści dla ucznia (poza frontmatterem).
- **Zdania >35 sł.** / **>45 sł.** – zdania w akapitach i tekstach widżetów przekraczające próg długości (z pominięciem tabel, wzorów i nagłówków).
- **Ściany ≥85 sł.** – ciągłe akapity prozy (bez wypunktowań) liczące 85 lub więcej słów.
- **Literal `\n`** – teksty widżetów w pojedynczych apostrofach YAML zawierające dosłowne `\n` zamiast nowej linii.

| Gałąź | Podręcznik | Lekcje | Em-dash | Płeć (2. os.) | Żargon PP | Zdania >35 sł. | Zdania >45 sł. | Ściany ≥85 sł. | Literal `\n` |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `main` | `pp2026-sp-4-matematyka` | 106 | 1 | 5 | 0 | 19 | 4 | 0 | 20 |
| `main` | `pp2026-sp-5-matematyka` | 56 | 0 | 0 | 0 | 16 | 3 | 0 | 35 |
| `main` | `pp2026-sp-7-biologia` | 62 | 0 | 2 | 18 | 84 | 32 | 0 | 0 |
| `main` | `pp2026-sp-7-fizyka` | 37 | 0 | 0 | 8 | 23 | 5 | 0 | 0 |
| `main` | `pp2026-sp-8-fizyka` | 40 | 0 | 0 | 0 | 33 | 6 | 0 | 0 |
| `main` | `pp2027-lo-1-biologia-podstawowy` | 15 | 0 | 0 | 0 | 29 | 3 | 1 | 0 |
| `main` | `pp2027-lo-1-fizyka-podstawowy` | 18 | 0 | 1 | 0 | 23 | 6 | 1 | 0 |
| `main` | `pp2027-lo-1-matematyka-podstawowy` | 14 | 0 | 0 | 0 | 8 | 1 | 0 | 0 |
| `feat/biologia8-chemia7-8` | `pp2026-sp-8-biologia` | 33 | 0 | 0 | 10 | 65 | 19 | 0 | 0 |
| `feat/biologia8-chemia7-8` | `pp2026-sp-7-chemia` | 28 | 0 | 0 | 17 | 45 | 19 | 1 | 0 |
| `feat/biologia8-chemia7-8` | `pp2026-sp-8-chemia` | 42 | 0 | 0 | 35 | 78 | 34 | 0 | 0 |
| `feat/lo1-chemia-rok-bazowy` | `pp2027-lo-1-chemia-podstawowy` | 28 | 0 | 0 | 39 | 71 | 23 | 4 | 0 |
| **RAZEM (lekcje)** | **12 podręczników** | **479** | **1** | **8** | **127** | **494** | **155** | **7** | **55** |
| `main` | `content/catalog/glossary.json` | 85 haseł | 0 | 1 | 0 | 3 | 0 | 0 | 0 |

Dodatkowe ustalenia ze skanu metadanych (`textbook.json`):
- Długie pauzy (em-dashe, U+2014) w `textbook.json`: **0**.
- Formy płciowe w `textbook.json`: **0**.
- W `pp2026-sp-7-fizyka/textbook.json` w opisie rozdziału widocznym dla ucznia przetrwało zdanie z kodami podstawy: `Wymagania do wyboru 2.p1.1 i 2.p1.3.` – warto je usunąć z pola `summary`.
- Dodatkowo w **16 miejscach** (głównie fizyka kl. VIII i matematyka I LO) po wzorze inline w widżecie YAML brakuje kropki lub przecinka przed kolejnym zdaniem (np. `$W = F \cdot s$ Podstawową jednostką...`).

---

## 3. Konkretne uwagi posegregowane priorytetowo

### P0 – Pilne (błąd merytoryczny, niejasność pojęciowa lub usterka psująca odbiór)

#### P0.1. Melanina nazwana białkiem
- **Gdzie:** `pp2026-sp-8-biologia / dna-instrukcja-zycia` (gałąź `feat/biologia8-chemia7-8`, krok 2 widżetu `steps`).
- **Problem:** Melanina nie jest białkiem – to związek barwnikowy powstający z aminokwasu tyrozyny dzięki działaniu białkowego enzymu (tyrozynazy). Rybosomy składają białka (w tym enzym wytwarzający melaninę), a nie samą melaninę.
- **PRZED:**
  > Na podstawie kopii przepisu rybosomy w komórce składają białko – na przykład barwnik melaninę w skórze albo enzym trawienny w jelicie.
- **PO:**
  > Na podstawie kopii przepisu rybosomy w komórce składają białko – na przykład enzym potrzebny do wytworzenia barwnika melaniny w skórze albo enzym trawienny w jelicie.

#### P0.2. Sacharoza zaliczona do węglowodanów prostych
- **Gdzie:** `pp2026-sp-7-biologia / skladniki-pokarmu` (`main`, opis w scenie i sekcja „Paliwo, cegiełki i środowisko życia”).
- **Problem:** Sacharoza jest dwucukrem (złożonym z glukozy i fruktozy), a nie węglowodanem prostym (monosacharydem). Taki skrót tworzy błędną intuicję, za którą uczeń straci punkty na chemii i w liceum.
- **PRZED:**
  > **Węglowodany proste** (np. glukoza w owocach, sacharoza w cukierkach i słodzonych napojach) są słodkie i błyskawicznie trafiają do krwi.
- **PO:**
  > **Węglowodany proste** (np. glukoza i fruktoza w owocach) oraz **dwucukry** (np. sacharoza, czyli zwykły cukier w słodyczach i słodzonych napojach) są słodkie i bardzo szybko trafiają do krwi.

#### P0.3. „Strumień ciekłego dwutlenku węgla” pod ciśnieniem atmosferycznym
- **Gdzie:** `pp2027-lo-1-chemia-podstawowy / elektroujemnosc-polaryzacja-i-dipol` (gałąź `feat/lo1-chemia-rok-bazowy`, wstęp „Zagadka wygiętego strumienia wody”).
- **Problem:** Pod ciśnieniem atmosferycznym ciekły $\text{CO}_2$ w ogóle nie istnieje (sublimuje w $-78{,}5\ ^\circ\text{C}$, a do skroplenia wymaga ciśnienia powyżej $5{,}1\ \text{atm}$). Nie można więc porównywać otwartego strumyczka z kranu do „strumienia ciekłego dwutlenku węgla”.
- **PRZED:**
  > Co jeszcze ciekawsze: gdyby zamiast wody użyć strumienia ciekłego dwutlenku węgla albo niepolarnego oleju, grzebień nie zrobiłby na nich wrażenia.
- **PO:**
  > Co jeszcze ciekawsze: gdyby zamiast wody użyć cienkiego strumyczka niepolarnego oleju (albo ciekłego heksanu w pracowni), naelektryzowany grzebień nie wygiąłby go w tak wyraźny sposób.

#### P0.4. Brom i jod zaliczone do „gazów dwuatomowych”
- **Gdzie:** `pp2026-sp-8-chemia / bilansowanie-rownan-chemicznych` (gałąź `feat/biologia8-chemia7-8`, sekcja „Złota zasada bilansowania”).
- **Problem:** W temperaturze pokojowej brom ($\text{Br}_2$) jest cieczą, a jod ($\text{I}_2$) ciałem stałym. Zapis w nawiasie sugeruje, że wszystkie pierwiastki dwuatomowe są gazami.
- **PRZED:**
  > **pierwiastki dwuatomowe** (gazy tworzące pary atomów) zapisujemy zawsze z indeksem dolnym $2$: $\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{Cl}_2$ (oraz pozostałe fluorowce: $\text{F}_2$, $\text{Br}_2$, $\text{I}_2$);
- **PO:**
  > **pierwiastki tworzące cząsteczki dwuatomowe** zapisujemy zawsze z indeksem dolnym $2$: gazy $\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{F}_2$, $\text{Cl}_2$ oraz ciekły brom ($\text{Br}_2$) i stały jod ($\text{I}_2$);

#### P0.5. Zasady utożsamione ze wszystkimi wodorotlenkami metali 1. i 2. grupy
- **Gdzie:** `pp2026-sp-8-chemia / dysocjacja-kwasow-i-zasad` (gałąź `feat/biologia8-chemia7-8`, sekcja „Dysocjacja elektrolityczna zasad”).
- **Problem:** Wodorotlenek berylu $\text{Be(OH)}_2$ (grupa 2) jest praktycznie nierozpuszczalny w wodzie i nie jest zasadą, a w podsumowaniu tej samej lekcji warunek rozpuszczalności już się pojawia. Warto ujednolicić definicję roboczą.
- **PRZED:**
  > A co łączy wszystkie **zasady**, czyli wodne roztwory wodorotlenków metali 1. i 2. grupy? Każda z nich rozpada się w wodzie na **kation metalu** oraz **aniony wodorotlenkowe $\text{OH}^-$**!
- **PO:**
  > A co łączy wszystkie **zasady**, czyli wodne roztwory rozpuszczalnych w wodzie wodorotlenków (przede wszystkim metali 1. i większości metali 2. grupy)? Każda z nich rozpada się w wodzie na **kation metalu** oraz **aniony wodorotlenkowe $\text{OH}^-$**!

#### P0.6. Fotony podczerwieni opisane jako „miliony razy za słabe” do rozerwania DNA
- **Gdzie:** `pp2027-lo-1-fizyka-podstawowy / fale-mechaniczne-i-elektromagnetyczne` (`main`, ramka `uwaga` „Wpływ fal na zdrowie”).
- **Problem:** Miliony razy mniejszą energię od progu jonizacji mają fotony fal radiowych i mikrofal. Fotony bliskiej podczerwieni mają energię rzędu $0{,}5\text{–}1{,}6\ \text{eV}$, czyli zaledwie kilka do kilkunastu razy mniejszą niż energia wiązań chemicznych (błąd o 5–6 rzędów wielkości; w lekcji `foton` dla kl. VII napisano to już precyzyjnie bez podczerwieni).
- **PRZED:**
  > Fale radiowe, mikrofale (w tym Wi-Fi i sieci komórkowe) oraz podczerwień są promieniowaniem **niejonizującym**. Ich fotony mają miliony razy za małą energię, aby rozerwać wiązania w cząsteczce DNA; przy bardzo dużych mocach mogą jedynie ogrzewać tkanki (dlatego kuchenka mikrofalowa ma metalową osłonę).
- **PO:**
  > Fale radiowe, mikrofale (w tym Wi-Fi i sieci komórkowe) oraz podczerwień są promieniowaniem **niejonizującym**. Ich fotony mają zbyt małą energię, aby rozerwać wiązania w cząsteczce DNA (dla fal radiowych i mikrofal aż miliony razy za małą). Przy bardzo dużych mocach mogą jedynie ogrzewać tkanki – dlatego kuchenka mikrofalowa ma metalową osłonę.

#### P0.7. Nieaktualny fakt naukowy o masie bakterii jelitowych („1–1,5 kg”)
- **Gdzie:** `pp2026-sp-7-biologia / trawienie-i-wchlanianie` (`main`, sekcja „Mikrobiota jelitowa”).
- **Problem:** Nowsze badania (Sender, Fuchs, Milo 2016) sprostowały dawny obiegowy szacunek „1–2 kg bakterii w jelitach” – realna mokra masa mikrobioty dorosłego człowieka wynosi około **200 g** ($0{,}2\ \text{kg}$), mimo że liczba komórek rzeczywiście sięga kilkudziesięciu bilionów.
- **PRZED:**
  > Wszystkie te bakterie razem ważą w organizmie dorosłego człowieka około $1\text{–}1{,}5\ \text{kg}$!
- **PO:**
  > Wszystkie te mikroskopijne bakterie razem mają w organizmie dorosłego człowieka masę około $200\ \text{g}$ – mniej więcej tyle, ile pełna szklanka wody!

#### P0.8. Niewyjaśniony paradoks w ogniwie Volty: dlaczego kationy (+) płyną do dodatniej katody (+)?
- **Gdzie:** `pp2027-lo-1-chemia-podstawowy / laboratorium-ogniwo-volty` (gałąź `feat/lo1-chemia-rok-bazowy`, sekcja „Budowa ogniwa Volty”).
- **Problem:** To jedno z najczęstszych pytań uczniów w I LO: skoro plus odpycha plus, dlaczego dodatnie kationy wędrują w elektrolicie do dodatniej katody (`+`)? Samo zdanie „aby roztwór pozostał obojętny” podaje skutek, ale nie wyjaśnia mechanizmu fizycznego.
- **PRZED:**
  > Aby roztwór pozostał elektrycznie obojętny, a obwód był zamknięty:
  > - dodatnie **kationy** ($\text{H}^+$ oraz powstające $\text{Zn}^{2+}$) wędrują w stronę **katody (`+`)**, gdzie jony $\text{H}^+$ pobierają napływające elektrony,
  > - ujemne **aniony** ($\text{SO}_4^{2-}$ lub $\text{Cl}^-$) wędrują w stronę **anody (`-`)**, równoważąc nadmiar dodatniego ładunku nowych kationów $\text{Zn}^{2+}$.
- **PO:**
  > Zastanawiasz się może, dlaczego dodatnie kationy płyną ku dodatniej katodzie (`+`), skoro jednakowe ładunki się odpychają? W samym roztworze tuż przy anodzie nieustannie przybywa nowych dodatnich jonów $\text{Zn}^{2+}$, a przy katodzie ubywa jonów $\text{H}^+$ (zostaje tam lokalny nadmiar ujemnych jonów $\text{SO}_4^{2-}$). Właśnie ta lokalna nierównowaga w roztworze pcha jony tak, by zachować obojętność i zamknąć obwód:
  > - dodatnie **kationy** ($\text{H}^+$ oraz powstające $\text{Zn}^{2+}$) wędrują w stronę **katody (`+`)**, gdzie jony $\text{H}^+$ pobierają napływające elektrony,
  > - ujemne **aniony** ($\text{SO}_4^{2-}$ lub $\text{Cl}^-$) wędrują w stronę **anody (`-`)**, równoważąc nadmiar ładunku nowych kationów $\text{Zn}^{2+}$.

#### P0.9. Niepełna definicja pracy mechanicznej w słowniku (ryzyko błędnej intuicji przy sile prostopadłej)
- **Gdzie:** `content/catalog/glossary.json` (`main`, hasło `praca-mechaniczna`, pole `short`).
- **Problem:** Zapis „za pomocą siły, która rzeczywiście przesuwa to ciało na pewną drogę (W = F · s)” pomija kierunek siły względem przesunięcia. Bez tego warunku uczeń uzna, że przy niesieniu walizki poziomo ($F > 0$, $s > 0$) praca jest niezerowa – wbrew lekcji fizyki VIII (`t-3-8`).
- **PRZED:**
  > Sposób przekazywania energii ciału za pomocą siły, która rzeczywiście przesuwa to ciało na pewną drogę (W = F · s). Mierzymy ją w dżulach (J).
- **PO:**
  > Sposób przekazywania energii ciału za pomocą siły działającej w kierunku jego ruchu (dla stałej siły zgodnej z przesunięciem: W = F · s; gdy nie ma przesunięcia albo siła jest prostopadła do ruchu, praca wynosi 0 J). Mierzymy ją w dżulach (J).

#### P0.10. Surowe znaki `\n` widoczne dla ucznia w 55 widżetach matematyki IV–V
- **Gdzie:** 20 wystąpień w `pp2026-sp-4-matematyka` (m.in. `dodawanie-ulamkow-dziesietnych`, `powtorka-ulamki-dziesietne`) oraz 35 wystąpień w `pp2026-sp-5-matematyka` (m.in. `odwrotnosc-i-dzielenie-ulamkow`, `ulamek-liczby-i-potegi-ulamkow`, `dodawanie-ulamkow-rozne-mianowniki`).
- **Problem:** W YAML-u łańcuch w pojedynczych apostrofach `'...'` nie interpretuje `\n` jako przejścia do nowej linii. Komponent `MiniMarkdown` przekazuje więc do przeglądarki dosłowny tekst z ukośnikiem i literą `n` (np. `\na)`).
- **PRZED:**
  > `prompt: 'Oblicz i zapisz wynik w najprostszej postaci:  \na) $\frac{4}{9} : \frac{2}{3}$  \nb) $\frac{8}{11} : 4$  \nc) $6 : \frac{3}{4}$  \nd) $2\frac{2}{3} : 1\frac{1}{9}$'`
- **PO:**
  ```yaml
  prompt: |
    Oblicz i zapisz wynik w najprostszej postaci:

    a) $\frac{4}{9} : \frac{2}{3}$
    b) $\frac{8}{11} : 4$
    c) $6 : \frac{3}{4}$
    d) $2\frac{2}{3} : 1\frac{1}{9}$
  ```

#### P0.11. Wewnętrzna sprzeczność w definicji cytoplazmy
- **Gdzie:** `pp2026-sp-7-biologia / komorka-czlowieka` (`main`, ramka `definicja` „Cytozol czy cytoplazma?”).
- **Problem:** Jądro komórkowe również jest organellum, więc zestawienie w jednym zdaniu „ze wszystkimi organellami” oraz „czyli całe wnętrze komórki poza jądrem” stawia przed uczniem sprzeczność logiczną.
- **PRZED:**
  > **Cytozol** to sama półpłynna substancja wypełniająca komórkę. **Cytoplazma** to cytozol razem ze wszystkimi organellami – czyli całe wnętrze komórki poza jądrem.
- **PO:**
  > **Cytozol** to sama półpłynna substancja wypełniająca komórkę. **Cytoplazma** to cytozol razem z zawieszonymi w nim organellami (poza jądrem komórkowym).

#### P0.12. Roślinożerny nornik zamieniony nagle w drapieżnika zjadającego gąsienice
- **Gdzie:** `pp2026-sp-8-biologia / obieg-materii-i-sieci-troficzne` (gałąź `feat/biologia8-chemia7-8`, rozwiązanie zadania projektowego).
- **Problem:** W treści lekcji i w tabeli nornik jest konsekwentnie podawany jako klasyczny roślinożerca (konsument I rzędu). W rozwiązaniu zadania staje się niespodziewanie ogniwem zjadającym gąsienicę (konsumentem II rzędu), co myli ucznia.
- **PRZED:**
  > Przykładowe połączenia w sieci: 1) `dąb → nornik → lis`, 2) `dąb → gąsienica → nornik → lis`, 3) `dąb → sarna → człowiek`, 4) `krzew borówki → lis`, 5) `krzew borówki → człowiek`.
- **PO:**
  > *(Po dopisaniu `sikorka` do zestawu organizmów w poleceniu zadania)*: Przykładowe połączenia w sieci: 1) `dąb → nornik → lis`, 2) `dąb → gąsienica → sikorka → lis`, 3) `dąb → sarna → człowiek`, 4) `krzew borówki → nornik → lis`, 5) `krzew borówki → człowiek`.

---

### P1 – Warto przepisać (żargon podstawy, nieścisłe uproszczenia, resztkowe formy płciowe, ciężka składnia)

#### P1.1. Żargon podstawy programowej i surowe kody wymagań w treści dla ucznia (127 miejsc)
- **Gdzie:** `pp2026-sp-7-biologia` (18), `pp2026-sp-7-fizyka` (8 + `textbook.json`), `pp2026-sp-8-biologia` (10), `pp2026-sp-7-chemia` (17), `pp2026-sp-8-chemia` (35), `pp2027-lo-1-chemia-podstawowy` (39).
- **Problem:** Uczeń nie powinien czytać w quizach, tytułach fiszek ani podsumowaniach o „wymaganiu 3.5”, „doświadczeniu S1.3” czy „witaminach z podstawy programowej”. To język dokumentacji urzędowej, który wybija z rytmu nauki.
- **Przykłady PRZED → PO:**
  1. `pp2026-sp-7-biologia / skladniki-pokarmu` (pytanie quizu):
     - **PRZED:** `Zaznacz wszystkie prawdziwe zdania o witaminach z podstawy programowej.`
     - **PO:** `Zaznacz wszystkie prawdziwe zdania o witaminach poznanych w tej lekcji.`
  2. `pp2026-sp-8-biologia / dobor-sztuczny-i-wymieranie` (nagłówek sekcji):
     - **PRZED:** `## Moduł klimatyczny: dlaczego dziś gatunki wymierają tak szybko?`
     - **PO:** `## Klimat i człowiek: dlaczego dziś gatunki wymierają tak szybko?`
  3. `pp2026-sp-7-chemia / powtorka-atom-i-uklad` (podsumowanie – 5 kolejnych punktów):
     - **PRZED:** `- Jeśli znasz różnice między reakcją chemiczną a jądrową oraz naturalne i ludzkie przykłady przemian jądrowych – wymaganie **3.5** jest zaliczone.`
     - **PO:** `- Jeśli rozróżniasz reakcję chemiczną od jądrowej i potrafisz podać ich przykłady – tę część materiału masz już pewnie opanowaną.`
  4. `pp2027-lo-1-chemia-podstawowy / laboratorium-otrzymywanie-zwiazku-jonowego` (nagłówek i akapit):
     - **PRZED:** `## Alternatywne syntezy z podstawy programowej (S1.3)` / `Podstawa programowa wskazuje również inne wartościowe ścieżki do realizacji doświadczenia S1.3 – wybierz tę, którą zaplanował nauczyciel...`
     - **PO:** `## Inne warianty tego doświadczenia` / `Tę samą zasadę otrzymywania związku jonowego można przećwiczyć także na innych zestawach odczynników – wybierz wariant zaplanowany na lekcji...`

#### P1.2. Resztkowe formy męskie „sam” w zwrotach do ucznia (8 miejsc w lekcjach + 1 w słowniku)
- **Gdzie:** `content/catalog/glossary.json` (`zmienna-badawcza`), `pp2026-sp-4-matematyka` (`diagramy`, `kolejnosc-dzialan`, `mnozenie-rowne-grupy`, `rysujemy-cyrklem`, `skala-i-plan`), `pp2026-sp-7-biologia` (`powtorka-pokarm-tlen-ruch`, `powtorka-tkanki`), `pp2027-lo-1-fizyka-podstawowy` (`t-i-2`).
- **PRZED:**
  - `glossary.json / zmienna-badawcza`: `zmienną niezależną zmieniasz celowo sam (to „pokrętło”, którym kręcisz)`
  - `pp2026-sp-4-matematyka / diagramy`: `Przesuń suwak sam i porównaj.`
  - `pp2026-sp-7-biologia / powtorka-tkanki`: `najpierw sam wybierasz nazwę tkanki pod obrazem`
  - `pp2027-lo-1-fizyka-podstawowy / t-i-2`: `Najpierw sprawdź to sam na wahadle – zmieniaj jedną rzecz naraz:`
- **PO:**
  - `glossary.json / zmienna-badawcza`: `zmienną niezależną zmieniasz celowo samodzielnie (to „pokrętło”, którym kręcisz)`
  - `pp2026-sp-4-matematyka / diagramy`: `Przesuń suwak samodzielnie i porównaj.` *(lub po prostu: `Przesuń suwak i porównaj.`)*
  - `pp2026-sp-7-biologia / powtorka-tkanki`: `najpierw samodzielnie wybierasz nazwę tkanki pod obrazem`
  - `pp2027-lo-1-fizyka-podstawowy / t-i-2`: `Najpierw sprawdź to samodzielnie na wahadle – zmieniaj jedną rzecz naraz:`

#### P1.3. Mylenie „oporności” bakterii z „odpornością” (5 miejsc w 3 lekcjach biologii)
- **Gdzie:** `pp2027-lo-1-biologia-podstawowy / lekoopornosc-bakterii` (3 miejsca), `pp2026-sp-8-biologia / dna-instrukcja-zycia` (1 miejsce), `pp2026-sp-8-biologia / ewolucja-i-dobor-naturalny` (1 miejsce).
- **Problem:** W polskiej terminologii biologicznej i medycznej układ immunologiczny człowieka ma **odporność**, a bakterie wobec antybiotyku wykazują **oporność** (są **oporne**). Lekcje same wprowadzają pojęcie „oporność”, ale w pojedynczych zdaniach zsuwają się w potoczną „odporność”.
- **PRZED:**
  - `lekoopornosc-bakterii`: `Te nieliczne, które miały wcześniej mutację dającą odporność, przeżywają jednak jego działanie.`
  - `dna-instrukcja-zycia`: `Pojawienie się w populacji bakterii szczepu odpornego na antybiotyk`
  - `ewolucja-i-dobor-naturalny`: `pozostawiamy przy życiu właśnie te najodporniejsze.`
- **PO:**
  - `lekoopornosc-bakterii`: `Te nieliczne, które miały wcześniej mutację dającą oporność, przeżywają jednak jego działanie.`
  - `dna-instrukcja-zycia`: `Pojawienie się w populacji bakterii szczepu opornego na antybiotyk`
  - `ewolucja-i-dobor-naturalny`: `pozostawiamy przy życiu właśnie te najbardziej oporne.`

#### P1.4. Zwrot „elektrony krążą” i analogia łopatek wentylatora podkopujące pojęcie chmury elektronowej
- **Gdzie:** `pp2026-sp-7-chemia / budowa-atomu-i-czastki` (gałąź `feat/biologia8-chemia7-8`, krok 2 `steps`, akapit o chmurze i komentarz w quizie).
- **Problem:** W tej samej lekcji najpierw pada zdanie „Wokół tego jądra krąży dokładnie 6 elektronów”, a zaraz potem tłumaczy się, że elektrony nie krążą po torach. Dodatkowo analogia wirującej łopatki wentylatora (która „w każdej chwili jest w jednym miejscu”) utrwala półklasyczny obraz twardej kulki latającej bardzo szybko.
- **PRZED:**
  > Wokół tego jądra krąży dokładnie 6 elektronów, każdy o ładunku $-1$.
  > *(oraz dalej:)* Wyobraź sobie szybko wirujące łopatki wentylatora albo śmigła helikoptera. W każdej chwili łopatka jest tylko w jednym miejscu, ale porusza się tak szybko, że widzisz niemal ciągły, półprzezroczysty krążek.
- **PO:**
  > W chmurze elektronowej wokół tego jądra znajduje się dokładnie 6 elektronów, każdy o ładunku $-1$.
  > *(oraz dalej:)* Wirujące łopatki wentylatora pomagają wyobrazić sobie, jak coś małego wypełnia całą przestrzeń, ale uwaga na ważną różnicę: łopatka jest w każdej chwili w jednym konkretnym punkcie, a elektron nie jest twardą kuleczką pędzącą po kółku. W skali atomu zachowuje się jak rozmyta fala – mówimy więc o chmurze prawdopodobieństwa, gęstszej tam, gdzie elektron najłatwiej wykryć.

#### P1.5. „Spalanie energii chemicznej” i „ciepło metalu” – kolizja z własnymi definicjami fizyki
- **Gdzie:** `pp2027-lo-1-fizyka-podstawowy / t-iii-1` (Zadanie 2), `pp2026-sp-7-fizyka / foton` (scena `foton-i-elektron`, krok 7) oraz `pp2026-sp-8-fizyka / t-3-8` (podpis sceny).
- **Problem:** Nie można „spalać energii” (utleniamy substancje odżywcze, uwalniając energię chemiczną), a z kolei nazywanie energii wewnętrznej ciała „ciepłem metalu” kłóci się z fundamentem fizyki cieplnej wyłożonym w słowniku (`cieplo`) i w lekcji `t-iii-1`.
- **PRZED:**
  - `t-iii-1`: `Źródłem ciepła jest **nasz organizm** (spalający energię chemiczną z pożywienia).`
  - `foton`: `Podskakuje i opada, a energia fotonu nie znika – zamienia się w **ciepło** metalu.`
- **PO:**
  - `t-iii-1`: `Źródłem ciepła jest **nasz organizm**, który w komórkach uwalnia energię chemiczną z pożywienia.`
  - `foton`: `Podskakuje i opada, a energia fotonu nie znika – zwiększa **energię wewnętrzną** metalu (czyli lekko go ogrzewa).`

#### P1.6. „Magnes elektryczny” dla dipola wody (mieszanie elektryczności z magnetyzmem)
- **Gdzie:** `pp2026-sp-8-chemia / dysocjacja-kwasow-i-zasad` (gałąź `feat/biologia8-chemia7-8`, sekcja „Co woda robi z kwasem i zasadą?”).
- **Problem:** W fizyce klasy VII uczniowie wyraźnie rozdzielają ładunki elektryczne (`+`/`−`) od biegunów magnetycznych (`N`/`S`). Określenie „magnes elektryczny” łatwo tworzy błędne skojarzenie, że woda działa na magnes albo ma bieguny magnetyczne.
- **PRZED:**
  > Nie jest ona całkiem symetryczna – zachowuje się jak maleńki „magnes elektryczny” (dipol): od strony atomów wodoru ma leciutki ładunek dodatni, a od strony atomu tlenu – leciutki ładunek ujemny.
- **PO:**
  > Nie jest ona całkiem symetryczna – tworzy **dipol elektryczny**, czyli drobinę o dwóch przeciwnych biegunach elektrycznych: od strony atomów wodoru ma lekki ładunek dodatni, a od strony atomu tlenu – lekki ładunek ujemny.

#### P1.7. Utożsamienie każdego uszkodzenia DNA z mutacją
- **Gdzie:** `pp2026-sp-7-biologia / homeostaza-i-skora` (`main`, opis elementu `dna` w scenie o UV i melaninie).
- **Problem:** Samo uszkodzenie nici DNA przez UV to jeszcze nie mutacja – komórka większość takich uszkodzeń naprawia. Mutacja powstaje dopiero wtedy, gdy zmiana w sekwencji zostanie utrwalona.
- **PRZED:**
  > Żywe komórki naskórka mają w jądrach DNA. Uszkodzenie DNA przez UV (różowy znaczek) to **mutacja**.
- **PO:**
  > Żywe komórki naskórka mają w jądrach DNA. Gdy promieniowanie UV uszkodzi DNA (różowy znaczek), a komórka nie zdąży tego naprawić, powstaje trwała zmiana – **mutacja**.

#### P1.8. Rozbieżność tytułu zadania z jego treścią (2 przypadki)
- **Gdzie:** `pp2027-lo-1-chemia-podstawowy / laboratorium-ogniwo-volty` (Zadanie 2) oraz `pp2026-sp-4-matematyka / co-to-jest-pole` (Zadanie 2).
- **Problem:** W tytule zadania pojawia się inny obiekt niż w treści polecenia (pozostałość po redakcji roboczej).
- **PRZED:**
  - `laboratorium-ogniwo-volty`: `title: 'Zadanie 2: Zamiana elektrody cynkowej na magnezową albo srebrną'` *(w treści: magnezowa albo miedziana!)*
  - `co-to-jest-pole`: `title: Zadanie 2 – latawiec z połówek kratki` *(w treści: Hania narysowała domek!)*
- **PO:**
  - `laboratorium-ogniwo-volty`: `title: 'Zadanie 2: Zamiana elektrody cynkowej na magnezową albo miedzianą'`
  - `co-to-jest-pole`: `title: Zadanie 2 – domek z połówek kratki`

#### P1.9. Bezpośrednie podłączenie amperomierza bez odbiornika w instrukcji laboratorium
- **Gdzie:** `pp2027-lo-1-chemia-podstawowy / laboratorium-ogniwo-volty` (gałąź `feat/lo1-chemia-rok-bazowy`, krok 4 instrukcji `steps`).
- **Problem:** Propozycja „połącz obie blaszki przewodnikiem przez amperomierz” uczy zwarcia źródła przez amperomierz bez obciążenia – stoi to w sprzeczności z zasadami bezpiecznych pomiarów elektrycznych z fizyki (gdzie ostrzega się przed przepaleniem bezpiecznika miernika).
- **PRZED:**
  > Połącz obie blaszki przez odbiornik (lub na kilka sekund przewodnikiem przez amperomierz) i spójrz na blaszkę **miedzianą**.
- **PO:**
  > Połącz obie blaszki przez niewielki odbiornik (np. mały opornik lub żaróweczkę, ewentualnie z amperomierzem wpiętym szeregowo) i spójrz na blaszkę **miedzianą**.

#### P1.10. Drobne luki logiczne i pojęciowe w pojedynczych akapitach (6 miejsc)
1. **Sok trzustkowy i witaminy w scenie trawienia** (`pp2026-sp-7-biologia / trawienie-i-wchlanianie`):
   - **PRZED (krok „Dwunastnica”):** `**Sok trzustkowy** tnie dalej skrobię i białko.` *(pomija tłuszcze, które w kolejnym kroku nagle są już strawione!)*
   - **PO:** `**Sok trzustkowy** tnie dalej skrobię i białko, a także zaczyna rozkładać drobne kropelki tłuszczu.`
   - **PRZED (krok „Woda, sole i witaminy” w scenie kosmka):** `Te małe cząsteczki nie wymagają trawienia – przechodzą prosto do krwi.` *(w opisie części w tej samej scenie słusznie zastrzeżono „witaminy rozpuszczalne w wodzie”)*
   - **PO:** `Te małe cząsteczki nie wymagają trawienia – przechodzą od razu przez ścianę kosmka (większość prosto do krwi, a witaminy A, D, E i K razem z tłuszczami do limfy).`
2. **Genotyp nazwany homozygotą** (`pp2026-sp-8-biologia / mendel-i-krzyzowki`, podpowiedź do Zadania 1):
   - **PRZED:** `Skoro mama ma cechę recesywną (niebieskie oczy), jej genotyp musi być homozygotą recesywną ($bb$).`
   - **PO:** `Skoro mama ma cechę recesywną (niebieskie oczy), musi być homozygotą recesywną – ma więc genotyp $bb$.`
3. **Powietrze nazwane „pustką” + nienaturalny zwrot „pod badaniami rentgenowskimi”** (`pp2026-sp-7-chemia / krysztal-jonowy-soli`):
   - **PRZED:** `ponieważ z części stron otacza go już pustka (powietrze), a nie kolejne warstwy sieci.` oraz `a pod badaniami rentgenowskimi okazało się, że składa się z osobnych, obojętnych zespołów atomów.`
   - **PO:** `ponieważ z części stron sąsiaduje już z powietrzem (otoczeniem), a nie z kolejnymi jonami sieci.` oraz `a badania rentgenowskie wykazały, że składa się z osobnych, obojętnych zespołów atomów.`
4. **Każdy ułamek niewłaściwy utożsamiony z większym od 1** (`pp2026-sp-5-matematyka / ulamek-liczby-i-potegi-ulamkow`):
   - **PRZED:** `Odwrotnie jest dla ułamków niewłaściwych (większych od $1$): tam potęgi rosną`
   - **PO:** `Odwrotnie jest dla ułamków większych od $1$: tam kolejne potęgi rosną` *(ułamek $\frac{3}{3} = 1$ też jest niewłaściwy, a jego potęgi nie rosną).*
5. **Nienaturalne „czwórka dwójek” i nieścisły cel lekcji** (`pp2027-lo-1-matematyka-podstawowy / potegi-i-pierwiastki`):
   - **PRZED:** `W szkole podstawowej potęga $2^4$ oznaczała prosty skrót: pomnóż czwórkę dwójek, czyli $2 \cdot 2 \cdot 2 \cdot 2 = 16$.`
   - **PO:** `W szkole podstawowej potęga $2^4$ oznaczała prosty skrót: pomnóż przez siebie cztery dwójki, czyli $2 \cdot 2 \cdot 2 \cdot 2 = 16$.`
6. **Pominięcie przypadku $a = 0$ w uzasadnieniu warunku $a > 0$** (`pp2027-lo-1-matematyka-podstawowy / logarytm`):
   - **PRZED:** `**Dlaczego $a > 0$?** Przy ujemnej podstawie potęgi o wykładnikach ułamkowych (np. $(-2)^{\frac{1}{2}} = \sqrt{-2}$) przestają istnieć w liczbach rzeczywistych.`
   - **PO:** `**Dlaczego $a > 0$?** Dla $a = 0$ każda dodatnia potęga daje $0$ (więc np. $\log_0 5$ nie ma rozwiązania), a przy podstawie ujemnej potęgi o wykładnikach ułamkowych (np. $(-2)^{\frac{1}{2}} = \sqrt{-2}$) przestają istnieć w liczbach rzeczywistych.`

#### P1.11. Zdania przeładowane (>45 słów) i ściany tekstu (>85 słów) – 5 przykładów do rozbicia
1. **`pp2027-lo-1-chemia-podstawowy / bledy-poznawcze-w-mediach` (58 słów w jednym zdaniu):**
   - **PRZED:** `Gdy jednak sięgniesz do pełnego raportu urzędu statystycznego za lata 2016–2024, okazuje się, że liczba zgłoszeń od lat wahała się między $960$ a $1040$ rocznie (np. w 2017 r. wynosiła $1035$, a w 2023 r. spadła do $965$, choć barwnik X nadal był w sprzedaży), a ponadto w 2020 r. otwarto w mieście dwie nowe poradnie alergologiczne.`
   - **PO:** `Pełny raport urzędu statystycznego za lata 2016–2024 pokazuje jednak zupełnie inny obraz. Liczba zgłoszeń od lat wahała się między $960$ a $1040$ rocznie: w 2017 r. wynosiła już $1035$, a w 2023 r. spadła do $965$, choć barwnik X nadal był w sprzedaży. Co więcej, w 2020 r. otwarto w mieście dwie nowe poradnie alergologiczne.`
2. **`pp2027-lo-1-chemia-podstawowy / ewolucja-modeli-atomu` (49 słów z ciężkim nawiasem + zgrzyt składniowy w tabeli):**
   - **PRZED:** `Kiedy jednak fizycy zbadali dokładnie atomy z wieloma elektronami, ich widma w polu magnetycznym oraz falowe właściwości samej materii (doświadczenia pokazały, że strumień elektronów potrafi zachowywać się jak fala!), okazało się, że elektron wcale nie biegnie po cienkim „drucianym okręgu” jak planeta wokół Słońca.`
   - **PO:** `Szybko pojawiły się jednak nowe fakty: dokładne widma atomów z wieloma elektronami, wpływ pola magnetycznego oraz doświadczenia pokazujące, że strumień elektronów potrafi zachowywać się jak fala. Okazało się, że elektron wcale nie biegnie po cienkim „drucianym okręgu” jak planeta wokół Słońca.`
   - **PRZED (tabela, wiersz Rutherford):** `dlaczego atom nie zapada się (elektron nie spada na jądro) oraz widm liniowych`
   - **PO:** `dlaczego atom się nie zapada (elektron nie spada na jądro) i dlaczego wzbudzone gazy dają widma liniowe`
3. **`pp2027-lo-1-fizyka-podstawowy / t-iii-5` (53 słowa o pompie ciepła):**
   - **PRZED:** `**Pompa ciepła** do ogrzewania domu wykorzystuje dokładnie ten sam czterostopniowy obieg, tylko odwracamy cel: zimny **parownik** znajduje się **na zewnątrz** (w powietrzu albo zakopany w gruncie pod ogrodem), skąd pobiera darmową energię cieplną otoczenia $Q_{\text{zimne}}$ nawet wtedy, gdy na dworze jest $0\ ^\circ\text{C}$ albo $-10\ ^\circ\text{C}$ (pamiętaj – w skali Kelvina $-10\ ^\circ\text{C}$ to wciąż aż $263\ \text{K}$!).`
   - **PO:** `**Pompa ciepła** wykorzystuje dokładnie ten sam czterostopniowy obieg co lodówka, tylko odwracamy cel. Zimny **parownik** stoi **na zewnątrz** (w powietrzu albo w gruncie pod ogrodem) i pobiera energię z otoczenia nawet przy mrozie $-10\ ^\circ\text{C}$ – pamiętaj, że w skali Kelvina to wciąż aż $263\ \text{K}$!`
4. **`pp2027-lo-1-biologia-podstawowy / t-vi-1` (57 słów w kluczowym ostrzeżeniu zdrowotnym):**
   - **PRZED:** `Natomiast **bardzo silny ból, który wyłącza z normalnego życia** (uniemożliwia pójście do szkoły, wywołuje wymioty albo nie mija po zwykłych lekach przeciwbólowych), bardzo obfite krwawienia (konieczność zmiany podpaski lub tamponu co godzinę, duże skrzepy, objawy anemii), brak miesiączki przez kilka miesięcy czy skrajnie nieregularne cykle **nie są normą** i wymagają konsultacji u lekarza (ginekologa lub ginekologa dziecięco-młodzieżowego).`
   - **PO:** `Są jednak sygnały, które **nie są normą** i wymagają konsultacji u lekarza (ginekologa lub ginekologa dziecięco-młodzieżowego). Należą do nich: bardzo silny ból wyłączający z codziennego życia (np. z wymiotami lub nieustępujący po zwykłych lekach), bardzo obfite krwawienia (konieczność zmiany podpaski co godzinę, duże skrzepy, objawy anemii), brak miesiączki przez kilka miesięcy oraz skrajnie nieregularne cykle.`
5. **`pp2027-lo-1-chemia-podstawowy / wiedza-naukowa-i-mity` (trzy akapity po 92–104 słowa):**
   - W sekcjach „Mit 1”, „Mit 2” i „Mit 3” każdy blok `**Co mówią fakty fizykochemiczne?**` ma około 100 słów ciurkiem. Warto każdy z nich podzielić w połowie pustą linią: pierwszy akapit na sam mechanizm chemiczny, drugi na praktyczny wniosek (np. w Micie 2 podział tuż przed `Ponadto pH krwi człowieka...`).

#### P1.12. Brakująca interpunkcja po wzorach wewnątrz widżetów YAML (16 miejsc)
- **Gdzie:** m.in. `pp2026-sp-8-fizyka / t-3-4` (`L38`), `t-3-8` (`L36`, `L142`), `t-3-7` (`L107`), `pp2027-lo-1-matematyka-podstawowy / t-ii-1` (`L263`), `t-iv-1` (`L231`, `L238`), `t-iv-2` (`L225`, `L232`, `L239`), `t-iv-4` (`L90`).
- **Problem:** Wewnątrz pojedynczych linii widżetu YAML po wzorze `$...$` od razu zaczyna się nowe zdanie wielką literą bez kropki albo słowo `gdzie` bez przecinka.
- **PRZED (`pp2026-sp-8-fizyka / t-3-8`):**
  > `...wykonana **praca mechaniczna** wynosi: $W = F \cdot s$ Podstawową jednostką pracy w układzie SI jest **dżul ($1\ \text{J}$)**: $1\ \text{J} = 1\ \text{N} \cdot 1\ \text{m}$`
- **PO:**
  > `...wykonana **praca mechaniczna** wynosi: $W = F \cdot s$. Podstawową jednostką pracy w układzie SI jest **dżul ($1\ \text{J}$)**: $1\ \text{J} = 1\ \text{N} \cdot 1\ \text{m}$.`

---

### P2 – Drobne szlify stylistyczne, gramatyczne i redakcyjne

| # | Lekcja / podręcznik | PRZED | PO | Powód |
|---|---|---|---|---|
| 1 | `pp2026-sp-8-fizyka / t-3-4` | `w tym **dokładnie tym samym** skafandrze` | `w **dokładnie tym samym** skafandrze` | Powtórzenie słowa |
| 2 | `pp2026-sp-8-fizyka / t-3-4` | `wartość $g$ wynosi dokładnie około **$9{,}81\ \text{N/kg}$**` | `wartość $g$ wynosi w przybliżeniu **$9{,}81\ \text{N/kg}$**` | Sprzeczność „dokładnie około” |
| 3 | `pp2026-sp-8-fizyka / t-3-4` (fiszka) | `Na Księżycu jest około 6 razy mniejsza niż na Ziemi.` *(odp.: Ciężar)* | `Na Księżycu ma wartość około 6 razy mniejszą niż na Ziemi.` | Rodzaj żeński kłóci się z „ciężarem” i myli ucznia |
| 4 | `pp2026-sp-7-biologia / skladniki-pokarmu` | `Dwie witaminy, na które łatwo uważać za mało` | `Dwie witaminy, których łatwo mieć za mało` | Nienaturalna kolokacja |
| 5 | `pp2027-lo-1-biologia / gatunek-i-dobor-naturalny` | `Ta **zmienność** istnieje od początku: biorą się z losowych mutacji...` | `Ta **zmienność** istnieje od początku: bierze się z losowych mutacji...` | Błąd liczby (pojedyncza + mnoga); dodatkowo usunąć wiszący dwukropek z akapitu przed tabelą (L122) |
| 6 | `pp2027-lo-1-biologia / synapsa-uklad-nagrody-hormony` | `nie stykają się ze sobą bezpośrednio... Całe takie miejsce styku dwóch komórek to **synapsa**.` | `...Całe takie miejsce połączenia (przekazywania sygnału między dwiema komórkami) to **synapsa**.` | Lekki zgrzyt logiczny między dwoma sąsiednimi zdaniami |
| 7 | `pp2026-sp-8-biologia / dna-instrukcja-zycia` | `trafiają w fragmenty DNA` | `trafiają we fragmenty DNA` | Błąd fonetyczny przyimka (`we` przed `fr-`) |
| 8 | `pp2026-sp-8-biologia / ewolucja-i-dobor-naturalny` | `np. barwą ubarwienia` oraz `ponad kilkanaście odrębnych gatunków zięb` | `np. ubarwieniem` oraz `kilkanaście odrębnych gatunków zięb` | Pleonazm + niejasne „ponad kilkanaście” |
| 9 | `pp2026-sp-8-biologia / mendel-i-krzyzowki` | `wyrosło 74 rośliny` | `wyrosły 74 rośliny` | Błąd składni liczebnika |
| 10 | `pp2026-sp-8-biologia / obieg-materii-i-sieci-troficzne` | `są ze sobą połączone jak naczynia połączone` | `są ze sobą ściśle powiązane jak naczynia połączone` | Powtórzenie słowa |
| 11 | `pp2026-sp-8-chemia / stezenie-procentowe-podstawy` | `Z wzoru:`, `znajduje się 3 g substancji`, `waży znacznie więcej niż 100 g` | `Ze wzoru:`, `znajdują się 3 g substancji`, `ma masę znacznie większą niż 100 g` | Przyimek `ze`, składnia liczebnika, spójność z fizyką (masa ≠ ciężar) |
| 12 | `pp2027-lo-1-chemia / elektroujemnosc-polaryzacja-i-dipol` | `w porównaniu z dwoma cząsteczkami $\text{CH}_4$` | `w porównaniu z dwiema cząsteczkami $\text{CH}_4$` | Błąd rodzaju liczebnika przy rzeczowniku żeńskim |
| 13 | `pp2026-sp-4-matematyka / co-to-jest-pole` | `Wszystkie te pięć figur ma zupełnie różne kształty` | `Każda z tych pięciu figur ma zupełnie inny kształt` | Zgrzyt składniowy przy liczebniku `pięć` |
| 14 | `pp2026-sp-4-matematyka / paragon` | `options: [{ value: '', label: '<em-dash U+2014>' }, ...]` | `options: [{ value: '', label: '–' }, ...]` *(lub `'brak'`)* | Jedyna pozostała długa pauza (U+2014) w całym repozytorium |
| 15 | `pp2026-sp-7-fizyka / fala-na-sznurze` | `Za wstążkę biegnie tylko **zaburzenie kształtu** i niesiona przez nie **energia** – strzałka pokazuje jej kierunek.` | `Dalej, za wstążką, biegnie już tylko **zaburzenie kształtu** i niesiona przez nie **energia** – strzałka pokazuje kierunek biegu fali.` | Niejednoznaczny zaimek `jej` i sztywne „za wstążkę” |
| 16 | `pp2027-lo-1-fizyka / fale-mechaniczne-i-elektromagnetyczne` | `Podczerwień wysyła każde ciepłe ciało;` | `Podczerwień wysyła niemal każde ciało wokół nas (tym silniej, im ma wyższą temperaturę);` | Również lód czy śnieg emitują podczerwień |
| 17 | `pp2027-lo-1-chemia` (`ewolucja-modeli-atomu`, `wiedza-naukowa-i-mity`) | `goals`: czas teraźniejszy (`odróżniasz`, `wyjaśniasz`) + wzory jako `` `H₂O` `` | Czas przyszły (`odróżnisz`, `wyjaśnisz`) + konsekwentny KaTeX `$\text{H}_2\text{O}$` | Spójność redakcyjna z resztą podręczników |

---

## 4. Ocena jakości słownika (`content/catalog/glossary.json`) i brakujące pojęcia

### Ocena obecnych 85 haseł („Co to właściwie znaczy?”)

Słownik stoi na **bardzo wysokim poziomie dydaktycznym**. Zdecydowana większość haseł nie poprzestaje na szkolnej etykiecie, lecz autentycznie tłumaczy naturę zjawiska od podstaw:
- **Wzory do naśladowania:** `elektron`, `ladunek-elektryczny`, `pole-elektryczne`, `pole-fizyczne`, `energia`, `temperatura`, `cieplo`, `fala-mechaniczna`, `ulamek`, `logarytm`, `wartosc-bezwzgledna`, `homeostaza`, `dobor-naturalny`, `sprzezenie-zwrotne-ujemne`. Hasła te skutecznie rozbrajają fałszywe wyobrażenia (np. że energia to „płyn”, ciepło „siedzi w ciele”, a elektron krąży jak kuleczka po druciku).

### Konkretne poprawki w istniejących hasłach słownika

1. **`praca-mechaniczna` (P0):** uzupełnić `short` o kierunek siły wobec przesunięcia (patrz P0.9).
2. **`zmienna-badawcza` (P1):** usunąć męską formę `sam` (patrz P1.2).
3. **`mediana` (P1):** dodać przypadek parzystej liczby danych, bez którego uczeń nie wyznaczy mediany np. z 4 ocen.
   - **PRZED:** `Wartość leżąca dokładnie w środku zbioru danych po ustawieniu wszystkich wyników od najmniejszego do największego.`
   - **PO:** `Wartość leżąca dokładnie w środku uporządkowanego rosnąco zbioru danych (a przy parzystej liczbie wyników – średnia arytmetyczna dwóch środkowych wartości).`
4. **`enzym` (P1):** nie ograniczać enzymów wyłącznie do trawiennego „cięcia” i zastąpić „skrobię na proste cukry” precyzyjniejszym sformułowaniem (amylaza ślinowa rozkłada skrobię do maltozy/dekstryn, a wiele enzymów w komórce łączy cząsteczki, np. buduje DNA).
   - **PRZED:** `Każdy enzym działa jak klucz pasujący do jednego konkretnego zamka: jeden tnie wyłącznie skrobię na proste cukry, inny wyłącznie białka, a jeszcze inny tłuszcze.`
   - **PO:** `Każdy enzym działa jak klucz pasujący do jednego konkretnego zamka: jedne rozkładają konkretny składnik (np. skrobię na mniejsze cukry albo białka na aminokwasy), a inne budują w komórkach nowe cząsteczki, na przykład DNA.`
5. **`potega` (P1):** w `deep` dopisać zastrzeżenie o podstawie różnej od zera: `wykładnik 0 daje 1 (dla każdej podstawy różnej od zera, bo dzielisz ją przez samą siebie)`.
6. **`efekt-cieplarniany` (P1):** zastąpić skrót `część ciepła (podczerwieni)` precyzyjniejszym `część promieniowania podczerwonego (cieplnego)`, spójnym z definicją hasła `cieplo`.
7. **`lekoopornosc` (P1):** w `deep` doprecyzować rolę przerwania kuracji, aby nie brzmiało to tak, jakby bakterie oporne przeżywały wyłącznie po przerwaniu leczenia.
   - **PRZED:** `Gdy w milionach bakterii trafi się kilka z losową mutacją chroniącą przed lekiem, a kuracja zostanie przerwana za wcześnie, wrażliwe bakterie giną, a oporne zajmują całe zwolnione miejsce.`
   - **PO:** `Gdy wśród milionów bakterii trafi się kilka z losową mutacją osłabiającą działanie leku, niepotrzebne stosowanie antybiotyku albo zbyt wczesne przerwanie kuracji niszczy bakterie wrażliwe, ale oszczędza słabiej oporne – te szybko zajmują całe zwolnione miejsce.`
8. **`foton` (P2):** usunąć z `deep` wyrwane z kontekstu lekcji sformułowanie `ani kawałkiem sznurka` (`Foton nie jest malutką świecącą kulką – światło podróżuje przez przestrzeń jak fala, ale przekazuje energię wyłącznie całymi „banknotami”...`).
9. **`pole-fizyczne` (P2):** poprawić błąd fleksyjny: `traktuje samą przestrzeń jak realny uczestnik zjawisk` → `traktuje samą przestrzeń jak realnego uczestnika zjawisk`.
10. **Ważna luka techniczno-redakcyjna (`subjects`):** w chwili obecnej **ani jedno** z 85 haseł słownika nie zawiera `"chemia"` w tablicy `subjects`. Przed scaleniem gałęzi chemii trzeba dopisać `"chemia"` przynajmniej do wspólnych haseł: `atom`, `jadro-atomowe`, `elektron`, `proton`, `neutron`, `ladunek-elektryczny`, `temperatura`, `cieplo`, `energia`, `hipoteza`, `proba-kontrolna`, `zmienna-badawcza`, `logarytm`.

### 15 brakujących pojęć, które najbardziej warto dodać po scaleniu gałęzi

*(Dodatkowo warto zauważyć dwie luki już na `main`: hasło **`procent`** dla matematyki kl. V–VIII oraz – w miarę rozbudowy mechaniki w LO – hasło **`pęd`**. Poniższa piętnastka skupia się na największych potrzebach po scaleniu biologii VIII oraz chemii VII–VIII i I LO.)*

1. **Gen** (`biologia`) – fundament genetyki (brakuje go mimo obecności haseł `dna` i `pula-genowa`). *Intuicja:* konkretny „przepis” zapisany na krótkim odcinku DNA, odpowiadający za budowę jednego białka (lub RNA) wpływającego na cechę organizmu.
2. **Allel** (`biologia`) – słowo już używane wewnątrz definicji `pula-genowa`, ale pozbawione własnego hasła. *Intuicja:* konkretna wersja tego samego genu (jak różne warianty tego samego przepisu – np. na fioletowe lub białe kwiaty grochu).
3. **Chromosom** (`biologia`) – brakujący łącznik między cząsteczką DNA a dziedziczeniem i podziałami komórki. *Intuicja:* długa nić DNA ciasno nawinięta na białka, tworząca pojedynczy „tom” encyklopedii genetycznej (w komórkach ciała występują parami – jeden od mamy, jeden od taty).
4. **Genotyp i fenotyp** (`biologia`) – kluczowe rozróżnienie między „zapisem w środku” (zestawem alleli) a widoczną cechą ukształtowaną wspólnie przez geny i środowisko.
5. **Poziom troficzny (producent, konsument, destruent)** (`biologia`) – rdzeń całej ekologii z klasy VIII i I LO: skąd bierze się pokarm w ekosystemie i dlaczego materia krąży w kółko dzięki destruentom.
6. **Jon (kation i anion)** (`chemia`, `fizyka`, `biologia`) – jedno z najważniejszych brakujących pojęć w całym słowniku; pojawia się już w fizyce VIII (`co-plynie-w-przewodzie`) i przewija przez całą chemię VII–VIII oraz I LO. *Intuicja:* atom (lub grupa atomów), w którym liczba elektronów nie równa się już liczbie protonów, więc ma nadmiar plusów (kation) albo minusów (anion).
7. **Izotop** (`chemia`, `fizyka`) – słowo pojawia się już w przykładzie hasła `neutron`, a nie ma własnej definicji. *Intuicja:* „rodzeństwo” tego samego pierwiastka: identyczna liczba protonów (więc ten sam pierwiastek i niemal te same właściwości chemiczne), ale inna liczba neutronów w jądrze (inna masa).
8. **Wiązanie chemiczne (kowalencyjne i jonowe)** (`chemia`, `biologia`) – odpowiedź na pytanie „co właściwie trzyma dwa atomy razem?”. *Intuicja:* przyciąganie elektryczne powstałe przez uwspólnienie elektronów (wiązanie kowalencyjne) albo przez przekazanie elektronu i przyciąganie przeciwnych jonów (wiązanie jonowe).
9. **Kryształ jonowy (sieć krystaliczna)** (`chemia`) – niezbędne odczarowanie szkolnego mitu „cząsteczki NaCl”: trójwymiarowa szachownica jonów, w której wzór podaje tylko ich najprostszy stosunek.
10. **Wartościowość** (`chemia`) – jedno z najczęściej mylonych pojęć w chemii VII–VIII. *Intuicja:* liczba połączeń („rąk”), jakie atom tworzy w cząsteczce (albo wartość bezwzględna ładunku prostego jonu) – zawsze liczba rzymska bez znaku plus czy minus.
11. **Elektroujemność** (`chemia`) – podstawa rozumienia polarności w chemii I LO. *Intuicja:* „siła w przeciąganiu liny” o wspólną parę elektronową w wiązaniu chemicznym, mierzona w skali Paulinga.
12. **Dipol elektryczny** (`chemia`, `fizyka`) – tłumaczy, dlaczego woda zakrzywia się przy naelektryzowanym grzebieniu, jest cieczą w temperaturze pokojowej i rozpuszcza sól. *Intuicja:* cząsteczka elektrycznie obojętna jako całość, ale niesymetryczna – z lekkim biegunem dodatnim ($\delta^+$) po jednej stronie i ujemnym ($\delta^-$) po drugiej.
13. **Stężenie procentowe** (`chemia`, `matematyka`) – centralne pojęcie rachunkowe chemii VIII i I LO. *Intuicja:* ile gramów czystej substancji rozpuszczonej kryje się w 100 g **całego roztworu** (a nie samej wody!).
14. **Dysocjacja elektrolityczna (i elektrolit)** (`chemia`, `fizyka`) – klucz do zrozumienia kwasów, zasad, soli i przewodzenia prądu w cieczach. *Intuicja:* rozdzielanie kryształu jonowego lub cząsteczki kwasu przez dipole wody na swobodnie pływające jony, które potrafią przenosić prąd elektryczny.
15. **Skala pH (odczyn roztworu)** (`chemia`, `biologia`) – pojęcie przywoływane już w hasłach `enzym` i `logarytm`, a pozbawione własnego wpisu. *Intuicja:* logarytmiczna miara przewagi kationów $\text{H}^+$ (odczyn kwasowy, $\text{pH} < 7$) albo anionów $\text{OH}^-$ (odczyn zasadowy, $\text{pH} > 7$), gdzie każdy 1 stopień skali oznacza 10-krotną zmianę stężenia jonów.

*(Warto też rozważyć jako kolejne rozszerzenie dla chemii VIII / I LO hasła **Katalizator** oraz **Utlenianie i redukcja (redoks)** / **Ogniwo galwaniczne**, które naturalnie spinają wiedzę z biologii, fizyki i chemii.)*
