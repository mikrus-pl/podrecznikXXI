# Fizyka – pp2027-lo-1-fizyka-podstawowy

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

## [0.6.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 15 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę lub prawo, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia; dane i szukane na początku zadania, jednostki w każdym wierszu. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (166 → 147). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- Lekcja o energii jądrowej (`t-vi-6`), zadanie 2: „szybkie neutrony znacznie rzadziej wywołują kolejne rozszczepienia” zamiast niejasnego „mniej szybkich neutronów wywołuje…”.

## [0.6.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 16 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.5.2] – 2026-11-29

### Zmieniono
- „Fale mechaniczne i elektromagnetyczne”: scena widma nie obraca się; taśmę można przeciągnąć w bok, kliknąć nazwę fali albo wybrać ją przyciskiem „Rodzaj fali”. Numerowane znaczniki w tej scenie są wyłączone.

## [0.5.1] – 2026-11-29

### Poprawiono
- „Fale mechaniczne i elektromagnetyczne”: fotony podczerwieni mają „zbyt małą energię” do rozerwania wiązań w DNA – „miliony razy za małą” dotyczy tylko fal radiowych i mikrofal; podczerwień wysyła „niemal każde ciało wokół nas (tym silniej, im ma wyższą temperaturę)” (było: „każde ciepłe ciało”).
- „Energia wewnętrzna, ciepło i skale temperatur” (`t-iii-1`), zadanie 2: organizm „w komórkach uwalnia energię chemiczną z pożywienia” (było: „spalający energię chemiczną”); `t-ii-4`: bez „spalania energii” (2 miejsca).
- `t-iii-5`: rozbite zdanie o pompie ciepła (53 słowa).
- `t-i-2`: „sprawdź to samodzielnie” zamiast „sprawdź to sam”.
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 12 lekcji.

## [0.5.0] – 2026-11-28

### Dodano

- **Sceny interaktywne w 15 nowych lekcjach** – scenę ma każda z 18 lekcji. Teksty lekcji zostały bez zmian – doszły bloki `scene` i pojedyncze zdania-pomosty.
  - *Dociekanie naukowe:* istniejące sceny `stygniecie`, `wahadlo`, `spadanie`, `menzurka` i `rozrzut` z nowymi krokami (hipoteza i jej sprawdzenie, kontrola zmiennych, niepewność odczytu i serii).
  - *Energia i ruch:* `kolejka-energii` (bilans E_p, E_k i energii rozproszonej, poziom odniesienia), `praca-i-moc`.
  - *Zjawiska cieplne:* `temperatura-i-energia-wewnetrzna`, `krzywa-grzania` (prawdziwe proporcje odcinków, okno z cząsteczkami), `obieg-lodowki` (lodówka, otwarte drzwi, pompa ciepła i COP).
  - *Energia elektryczna:* `laboratorium-obwodow` (układ szeregowy i równoległy, wpinanie mierników, także błędne), `rachunek-za-prad`, `rozdzielnica-domowa` (przeciążenie obwodu, przebicie na obudowę, PE i wyłącznik różnicowoprądowy – symulacja).
  - *Klimat i fizyka jądrowa:* `efekt-cieplarniany` z nowymi krokami, `zrodla-energii` (emisje, miks, doba), `rozpad-jadra`, `przenikliwosc-promieniowania`, `reaktor-jadrowy`, `synteza-jadrowa`.

### Poprawiono

- „Formy energii”: tytuł zadania 1 zgodny z treścią (silnik windy).
- „Jądro atomowe”: natężenie promieniowania maleje odwrotnie proporcjonalnie do kwadratu odległości.

## [0.4.0] – 2026-11-28

### Dodano

- **Domknięcie całego roku bazowego (klasa I LO, 18/18 lekcji, 100%)** – dopisano wszystkie 15 brakujących lekcji w pięciu pozostałych rozdziałach (status `szkic`), każdą z intuicyjnym wprowadzeniem, przykładami z życia, zadaniami rachunkowymi i problemowymi oraz quizem:
  - **Wstęp do dociekania naukowego (3 lekcje):** *Badanie naukowe, hipoteza i opinia* (I.1), *Projektowanie doświadczenia: czynniki istotne i nieistotne* (I.2), *Niepewności pomiarowe i wiarygodność wyników* (I.3).
  - **Energia i ruch (3 lekcje):** *Formy energii i zasada jej zachowania* (II.1), *Energia kinetyczna i potencjalna grawitacji* (II.2, II.3), *Praca i moc w fizyce* (II.4).
  - **Energia w zjawiskach cieplnych (3 lekcje):** *Energia wewnętrzna, ciepło i skale temperatur* (III.1, III.2), *Ciepło właściwe i przemiany stanów skupienia* (III.3, III.4, III.6), *Wartość energetyczna, lodówka i pompa ciepła* (III.5, III.7).
  - **Energia elektryczna (3 lekcje):** *Obwody szeregowe i równoległe, pomiary napięcia i prądu* (IV.1), *Moc i energia elektryczna: dżule i kilowatogodziny* (IV.2), *Domowa sieć elektryczna i bezpieczeństwo* (IV.3).
  - **Wyzwania energetyczne i fizyka jądrowa (3 lekcje):** *Ochrona klimatu oraz odnawialne i nieodnawialne źródła energii* (VI.1, VI.2), *Jądro atomowe, izotopy i promieniowanie jądrowe* (VI.3, VI.4, VI.5), *Równoważność masy i energii, elektrownie jądrowe i synteza w gwiazdach* (VI.6, VI.7, VI.8).

## [0.3.0] – 2026-11-28

### Dodano

- **Trzy nowe sceny 3D wplecione w lekcje rozdziału „Drgania, fale i energia”** (teksty lekcji bez zmian, dopisane tylko zdania-pomosty przed scenami):
  - *Ciężarek rysuje swój ruch* (`fizyka/drgania-wykres`, lekcja o drganiach) – ciężarek na sprężynie kreśli wykres położenia na przesuwającym się papierze; klamry amplitudy i okresu mierzone na wykresie, f = 1/T; twardość sprężyny zmienia okres, amplituda – nie. Obraz przed definicjami czterech wielkości.
  - *Fala na sprężynie* (`fizyka/fala-na-linie`, lekcja o falach, sekcja „Dwa wielkie rodzaje fal”) – fala poprzeczna i podłużna na długiej sprężynie, wyróżniony zwój drgający w miejscu (energia biegnie, materia nie), klamra długości fali, odczyt v = λ · f, przełącznik „zabierz ośrodek” jako pomost do fali elektromagnetycznej.
  - *Słońce, Ziemia i atmosfera* (`fizyka/efekt-cieplarniany`) – światło widzialne Słońca i podczerwień Ziemi jako paczki fal (wspólny język scen o świetle), cząsteczki azotu i tlenu oraz gazów cieplarnianych pochłaniające i oddające podczerwień w losową stronę, termometr dochodzący do równowagi (−18 °C → +15 °C → ok. +18 °C) i bilans energii. Model jednej warstwy atmosfery; uproszczenia opisane w podpisie i elementach sceny.
- Scena `fala-na-linie` ma parametr `liczby` (domyślnie włączony): w wersji bez liczb chowa klamrę λ i odczyt prędkości – tak używa jej podręcznik fizyki kl. VII.

### Poprawiono

- Przecinek dziesiętny we wzorach zapisany jako `{,}` (27 miejsc w trzech lekcjach) – KaTeX wstawiał po zwykłym przecinku odstęp („0, 8 s” zamiast „0,8 s”).

## [0.2.0] – 2026-11-28

### Dodano

- Uporządkowano spis treści roku bazowego (klasa I LO, działy I–VI z projektu podstawy 2027) z przyjaznymi tytułami rozdziałów i tematów, wysuwając gotowy rozdział na początek spisu.
- **Trzy pełne lekcje rozdziału „Drgania, fale i energia”** (status `szkic`):
  1. *Drgania: amplituda, okres i częstotliwość* (V.1) – ze sceną 3D wahadła,
  2. *Fale mechaniczne i elektromagnetyczne* (V.2, V.3) – ze scenami 3D fali elektromagnetycznej i widma,
  3. *Efekt cieplarniany i promieniowanie ciał* (V.4, V.G1.1) – widmo emisji a temperatura, selektywna przepuszczalność atmosfery, bilans radiacyjny Ziemi i pirometr.

## [0.1.0] – 2026-11-28

- Szkielet spisu treści wygenerowany z projektu podstawy programowej (pp2027).
