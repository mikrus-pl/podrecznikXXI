# Chemia, klasa I LO, zakres rozszerzony (PP 2026) – `pp2026-lo-1-chemia-rozszerzony`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.2.0] – 2026-12-07

### Dodano
- Przegląd merytoryczny i sceny – 21 osadzeń (wcześniej 11), w tym siedem nowych scen:
  - `chemia/orbitale-i-klatki-hunda` – klatki od 1s do 5s, reguła Hunda, zakaz Pauliego, liczby kwantowe elektronu, wyjątki Cr i Cu, jony Fe²⁺ i Fe³⁺.
  - `chemia/hybrydyzacja-i-vsepr-3d` (3D) – orbitale zhybrydyzowane, kształty cząsteczek z wolnymi parami, kąty 109,5° → 107° → 104,5°, dipole (CO₂ a SO₂), płaty π.
  - `chemia/lewis-wiazanie-koordynacyjne` – skąd pochodzi para elektronowa w wiązaniu koordynacyjnym.
  - `chemia/krysztal-alotropia-wegla` (3D) – diament, grafit, grafen, fuleren C₆₀.
  - `chemia/stechiometria-niedomiar` – „porcje reakcji” i substrat w niedomiarze.
  - `chemia/gaz-clapeyron-lab` – cylinder z tłokiem: pV = nRT na żywo, objętość molowa, gęstość gazu; prawo Avogadra w reakcji.
  - `chemia/mieszanina-tyndall` – roztwór, koloid i zawiesina: efekt Tyndalla, sączek, odstawienie.
- „Przypomnij sobie w obrazie” w powtórce.

### Zmieniono
- Usunięto ramki „Szkic roboczy” i dopiski o szkicu w opisie podręcznika; lekcje mają status `recenzja`. Nagłówki i tytuły widżetów bez wzorów (menu boczne pokazywało je jako surowy tekst).
- Scena `stechiometria-waga` dostała opcjonalny parametr `procenty` (skład procentowy i wzór empiryczny); dawne lekcje działają jak wcześniej.

### Poprawiono
- M.in. fosfor czerwony (polimer, nie kryształ molekularny), różnica elektroujemności w NaCl, przykłady kątów w tabeli VSEPR, krok układu okresowego bez danych o bloku d.

## [0.1.0] – 2026-12-06

### Dodano (wyłącznie jako szkice – przed przeglądem wizualizacji Opus 5.5)
- Pierwszy pełny szkic podręcznika klasy I LO w zakresie rozszerzonym (obecna podstawa programowa 2026/27): 4 rozdziały i 12 lekcji o statusie `szkic`, pokrywających 100% wymagań działów I, II, III i V:
  - Rozdział 1 – Budowa atomu, liczby kwantowe, układ okresowy i przemiany jądrowe (3 szkice lekcji).
  - Rozdział 2 – Wiązania chemiczne, hybrydyzacja, VSEPR i budowa kryształów (3 szkice lekcji).
  - Rozdział 3 – Stechiometria chemiczna, gazy i równanie Clapeyrona (3 szkice lekcji).
  - Rozdział 4 – Roztwory, stężenia, koloidy i powtórka klasy I (3 szkice lekcji).
- Tymczasowo osadzono wyłącznie istniejące, zweryfikowane sceny z biblioteki chemii; pełna lista brakujących i wymagających rozbudowy wizualizacji rozszerzonych dla Opus 5.5 znajduje się w `docs/ANIMACJE-LO-CHEMIA-ROZSZERZONY.md`.
