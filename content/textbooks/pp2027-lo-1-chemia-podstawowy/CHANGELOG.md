# Chemia, klasa I LO – rok bazowy (PP 2027) – `pp2027-lo-1-chemia-podstawowy`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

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
