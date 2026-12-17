# Biologia, klasa VIII (PP 2026) – `pp2026-sp-8-biologia`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.6.0] – 2026-12-16

### Dodano
- Interaktywna szachownica Punnetta w rozwiązaniu zadania 4 o dziedziczeniu długości sierści.

## [0.5.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 3 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę lub prawo, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia; dane i szukane na początku zadania, jednostki w każdym wierszu. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (37 → 17). Rachunki i wyniki bez zmian (przeliczone automatycznie).

## [0.5.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 3 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.4.0] – 2026-11-29

### Dodano
- „Dziedziczenie płci, choroby genetyczne i poradnictwo”: nowy rysunek z cząstek „Dwudziesta trzecia para: XX albo XY” (scena `biologia/chromosomy-z-czastek`) – dwa chromosomy X, a w drugim kroku X i około trzy razy krótszy Y; wyjaśnienie, że nazwy chromosomów nie pochodzą od kształtu.

## [0.3.0] – 2026-11-29

### Dodano
- „DNA i mutacje”: nowy rysunek z cząstek (scena `biologia/dna-z-czastek`) – podwójna helisa, która rozkręca się w drabinę używaną w kolejnym modelu.

## [0.2.1] – 2026-11-29

### Poprawiono

- **Błędy merytoryczne:** melanina nie jest białkiem – rybosomy składają enzym potrzebny do jej wytworzenia (`dna-instrukcja-zycia`); w zadaniu projektowym nornik pozostaje roślinożercą – do zestawu organizmów doszła sikorka, która zjada gąsienicę (`obieg-materii-i-sieci-troficzne`).
- **Oporność, nie odporność** bakterii na antybiotyk (`dna-instrukcja-zycia`, `ewolucja-i-dobor-naturalny`).
- **Kody wymagań i żargon podstawy usunięte z tekstu dla ucznia** – 11 miejsc w 3 lekcjach: kody w ośmiu pytaniach sprawdzianu `powtorka-i-sprawdzian-biologia-jutra`, „moduł klimatyczny” w celu lekcji i nagłówku (`dobor-sztuczny-i-wymieranie` – teraz „Klimat i człowiek”), „pojęcia z podstawy programowej” w tytule fiszek (`mendel-i-krzyzowki`).
- **`ai-w-biologii-i-medycynie`:** zadanie „Detektyw danych” powtarzało przypadek z litery P, który scena pokazuje krok po kroku razem z rozwiązaniem. Teraz to zadanie na przeniesienie wiedzy: model z fotopułapek uczy się śniegu zamiast wilka. Ostatni krok sceny bez „sam”.
- Językowe: „musi być homozygotą recesywną – ma więc genotyp $bb$”, „wyrosły 74 rośliny” (`mendel-i-krzyzowki`); „trafiają we fragmenty DNA” (`dna-instrukcja-zycia`); „ubarwieniem” zamiast „barwą ubarwienia”, „kilkanaście” zamiast „ponad kilkanaście” gatunków zięb (`ewolucja-i-dobor-naturalny`); „ściśle powiązane jak naczynia połączone” (`obieg-materii-i-sieci-troficzne`).
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 2 lekcje.

### Słownik pojęć (`content/catalog/glossary.json`, wspólny dla portalu)

- **15 nowych haseł** (od najprostszego pojęcia, z odmianami do podświetlania w lekcjach): biologia – `gen`, `allel`, `chromosom`, `genotyp-i-fenotyp`, `poziom-troficzny` (z producentami, konsumentami I–IV rzędu i destruentami); chemia – `jon` (kation i anion; także fizyka i biologia), `izotop`, `wiazanie-chemiczne` (kowalencyjne i jonowe), `krysztal-jonowy`, `wartosciowosc` (także „zmienna/stała wartościowość”), `elektroujemnosc`, `dipol`, `stezenie-procentowe`, `dysocjacja-elektrolityczna` (i elektrolit), `skala-ph` (odczyn).
- **Przedmiot `chemia`** dopisany do 19 wspólnych haseł: `atom`, `jadro-atomowe`, `elektron`, `elektrony-swobodne`, `proton`, `neutron`, `ladunek-elektryczny`, `temperatura`, `cieplo`, `energia`, `hipoteza`, `proba-kontrolna`, `logarytm`, `cisnienie`, `prad-elektryczny`, `napiecie-elektryczne`, `promieniowanie-jonizujace`, `efekt-cieplarniany`, `enzym`.
- **Poprawione hasła:** `praca-mechaniczna` (kierunek siły, praca 0 J przy sile prostopadłej; mięśnie „zużywają energię”, nie „spalają”), `zmienna-badawcza` (bez „sam”), `mediana` (parzysta liczba danych), `enzym` (enzymy także budują cząsteczki), `potega` (podstawa różna od zera), `efekt-cieplarniany` (promieniowanie podczerwone zamiast „ciepła”), `lekoopornosc` (rola niepotrzebnych i przerwanych kuracji), `foton`, `pole-fizyczne`.

## [0.2.0] – 2026-11-29

### Dodano

- **Sceny interaktywne (SVG) we wszystkich lekcjach poza sprawdzianami**, każda z przewodnikiem krok po kroku i trybem „Odkrywaj”:
  - **Dziedziczność, zmienność i ewolucja:** `biologia/dna-i-mutacje` (chromosom → pary zasad → gen → białko → cecha, mutacja jednej litery), `biologia/krzyzowka-mendla` (szachownica Punnetta: groch, dziedziczenie płci, mukowiscydoza, hemofilia), `biologia/zmiennosc-roslin` (mniszek w słońcu i w cieniu), `biologia/dobor-sztuczny` (odmiany kapusty); istniejące `dobor-naturalny`, `lekoopornosc`, `tempo-zmian-klimatu` z nowymi przewodnikami.
  - **Różnorodność roślin i zwierząt:** `biologia/fotosynteza-i-oddychanie` (czynnik ograniczający, bilans dnia i nocy, nazwy gatunków), `biologia/rosliny-ladowe` (mech, paproć, sosna, jabłoń; okazy pod lupą), `biologia/klucz-zwierzat` (klucz do oznaczania z podświetlaniem cechy), `biologia/zmienno-stalocieplne`, `biologia/cykl-pasozyta` (tasiemiec, owsik, glista; nawyki przerywające cykl).
  - **Ekologia:** `biologia/oddzialywania-miedzygatunkowe` (znaki +/−/0, model drapieżnik–ofiara), `biologia/zakres-tolerancji` (pstrąg, karaś, koralowce); istniejące `wzrost-populacji`, `porosty-i-miasto`, `siec-pokarmowa` z nowymi przewodnikami.
  - **Ochrona przyrody i klimatu:** `biologia/blekitno-zielone-miasto` (ulewa i upał nad betonem i zieloną infrastrukturą), `biologia/slad-weglowy-i-wodny` (jeden dzień nawyków), `biologia/gatunki-inwazyjne` (inwazja, droga plastiku, sukcesja łąki).
  - **Biologia jutra:** `biologia/grupy-krwi` (AB0 i Rh, dobór biorcy narządu), `biologia/komorki-macierzyste-rozwoj`, `biologia/biomimetyka-galeria` (natura → technika, mikroorganizmy w recyklingu), `biologia/bioinformatyka` (porównywanie sekwencji, AI uczące się na skrótach w danych).
- Powtórki mają kroki „przypomnij → sprawdź”, dobrane tak, żeby nie zdradzały odpowiedzi do testów z tej samej lekcji.

## [0.1.0] – 2026-11-29

### Dodano

- **Kompletny podręcznik biologii dla klasy VIII (5 rozdziałów, 33 jednostki po 45 minut)**, dopasowany do wymiaru 1 godziny tygodniowo z ramowego planu nauczania PP 2026 (Dz.U. 2026 poz. 1028). Razem z podręcznikiem klasy VII (`pp2026-sp-7-biologia`) domyka 100% wszystkich wymagań podstawy programowej biologii dla szkoły podstawowej (działy 1–12 oraz wszystkie doświadczenia edukacyjne).

  | rozdział | działy podstawy | jednostki | tygodnie (1 h) |
  |---|---|---|---|
  | Dziedziczność, zmienność i ewolucja | 8, 1 (1.p1.2), p1 (p1.3) | 8 | 8 |
  | Różnorodność roślin i zwierząt | 9 (9.2–9.5, 9.p1.2–9.p1.5), 1 (1.p1.2) | 8 | 8 |
  | Ekologia – jak organizmy żyją razem | 11 | 5 | 5 |
  | Ochrona przyrody i klimatu | 10, 1 (1.3), p1 (p1.1.a, p1.1.c, p1.2, p1.4) | 6 | 6 |
  | Biologia jutra – nauka dla człowieka i planety | 12, 1 (1.p1.2) | 6 | 6 |
