# Chemia, klasa I LO – rok bazowy (PP 2027) – `pp2027-lo-1-chemia-podstawowy`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.3.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 10 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę lub prawo, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia; dane i szukane na początku zadania, jednostki w każdym wierszu. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (130 → 117). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- „Masa atomowa, cząsteczkowa i stechiometria”: masa wzoru w unitach i masa w gramach nie mają już tego samego symbolu (np. „Masa wzoru $\text{AgNO}_3$: $170\ \text{u}$”).

## [0.3.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 11 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

### Poprawiono
- „Wiązanie jonowe i dysocjacja”: przywrócony rachunek $+6 - 6 = 0$ w sumie stopni utlenienia.
- Powtórka „Powietrze i wiązania”: przywrócone elektroujemności C i H w $\Delta E = 2{,}5 - 2{,}2 = 0{,}3$.

## [0.2.1] – 2026-11-29

### Poprawiono

- *Elektroujemność, polaryzacja i dipol*: usunięto „strumień ciekłego dwutlenku węgla” (pod ciśnieniem atmosferycznym ciekły CO₂ nie istnieje) – zostaje strumyczek niepolarnej cieczy, np. oleju; „dwiema cząsteczkami” zamiast „dwoma”.
- *Laboratorium: ogniwo Volty*: krótkie wyjaśnienie, dlaczego kationy płyną do katody oznaczonej `+` (znaki opisują bieguny od strony przewodu, a w roztworze przy anodzie przybywa Zn²⁺, przy katodzie ubywa H⁺); bezpieczne zamknięcie obwodu przez odbiornik (amperomierz tylko szeregowo z odbiornikiem); tytuł zadania 2 zgodny z treścią (elektroda magnezowa albo miedziana).
- *Błędy poznawcze w mediach*: wzrost z 985 do 1020 to ok. 3,6%, a na uciętej osi słupek rośnie ponad trzykrotnie (15 → 50) – wcześniej „3,5%” i „niemal trzykrotny”; zdanie z 58 słów rozbite na trzy.
- *Ewolucja modeli atomu* i *Wiedza naukowa i mity*: cele w czasie przyszłym, wzory w KaTeX zamiast `H₂O`; rozbite zdanie z 49 słów i poprawiony wiersz tabeli (Rutherford); trzy akapity „Co mówią fakty fizykochemiczne?” podzielone na mechanizm i wniosek.
- *Jony proste i stopień utlenienia*: lekcja mieści się na telefonie (375 px) – długie listy jonów w jednym wzorze (np. osiem kationów ze stopniami utlenienia w ramce definicji) rozbito na osobne wzory, które mogą się łamać między wierszami. Tak samo szereg elektrochemiczny w trzech lekcjach rozdziału 4 i lista gazów śladowych w powtórce rozdziału 2.
- Język podstawy programowej i kody wymagań usunięte z tekstu dla ucznia (ok. 100 miejsc w 10 lekcjach): numery wymagań w pytaniach, tytułach zadań i nagłówkach sprawdzianów i powtórek („(III.2)”, „[III.2]”, „2 pkt | I.2”), tabela autodiagnozy („Wymaganie podstawy” → „Zagadnienie”), kody doświadczeń S1.1–S1.4 w lekcjach projektowych i laboratoryjnych („Projekt badawczy 1/2”), „Alternatywne syntezy z podstawy programowej” → „Inne warianty tego doświadczenia”, „dział I/II/III” → „rozdział”, „rok bazowy”. Kody zostają we frontmatterze.
- *Skład powietrza i konfiguracje*: „znajdujące się na niej elektrony” zamiast „krążące”.
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 10 lekcji.

## [0.2.0] – 2026-11-29

### Dodano

- **Sceny interaktywne chemii (SVG)** we wszystkich lekcjach poza sprawdzianami:
  - **Metoda naukowa i modele atomu:** `chemia/ewolucja-modeli-atomu` (pięć modeli, doświadczenie Rutherforda z torami liczonymi z prawa Coulomba), `chemia/metoda-naukowa` (spalanie magnezu kontra flogiston, wykres z uciętą osią), `chemia/powloki-elektronowe` (skład powietrza, powłoki K, L, M).
  - **Powietrze i wiązania:** `chemia/wiazanie-kowalencyjne-i-dipol` (wzory Lewisa, polaryzacja, dipol, strużka wody, stopnie utlenienia), `chemia/hydratacja-jonow`, `chemia/wiazanie-metaliczne`; `chemia/gazy-powietrza-lab`, `chemia/kwasne-opady-i-ocean`, `chemia/pyly-pm`; w lekcji o metalach także `fizyka/przewodnik-od-srodka`.
  - **Związki jonowe i stechiometria:** `chemia/stracanie-osadow`, `chemia/synteza-i-wydajnosc`, `chemia/stechiometria-waga`.
  - **Metale, redoks i ogniwa:** `chemia/uklad-okresowy` (trendy elektroujemności i promienia), `chemia/szereg-metali-i-kwas`, `chemia/ogniwo-volty-i-daniella`.

### Zmieniono

- *Metale, niemetale i metaloidy – trendy w układzie okresowym*, zadanie 2: german ma w skali Paulinga nieco większą elektroujemność niż krzem (2,01 wobec 1,90) – wcześniej odpowiedź twierdziła, że mniejszą.

## [0.1.0] – 2026-11-29

### Dodano

- **Kompletny podręcznik chemii dla klasy I liceum – rok bazowy (4 rozdziały, 28 jednostek po 45 minut)**, pokrywający 100% wszystkich wymagań roku bazowego z projektu podstawy programowej 2027 (działy I, II, III, przekrojowy dział VI – proces badawczy i krytyczne myślenie – oraz wszystkie 4 doświadczenia edukacyjne roku bazowego `S1.1`–`S1.4`). Działy IV i V (chemia organiczna) oraz `S1.G1.1`–`S1.G1.5` pozostają na klasy II–III zakresu podstawowego.

  | rozdział | działy podstawy | jednostki |
  |---|---|---|
  | Jak myśli chemik: metoda naukowa i modele atomu | VI | 3 |
  | Powietrze i jego składniki – od atomu do chemii środowiska | I, S1 (S1.1, S1.2) | 8 |
  | Związki jonowe – roztwory, strącanie osadów i stechiometria | II, S1 (S1.3) | 9 |
  | Budowa metali, reakcje redoks i ogniwa jako źródła prądu | III, S1 (S1.4) | 8 |
