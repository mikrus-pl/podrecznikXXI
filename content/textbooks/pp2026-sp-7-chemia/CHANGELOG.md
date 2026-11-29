# Chemia, klasa VII (PP 2026) – `pp2026-sp-7-chemia`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.2.0] – 2026-11-29

### Dodano

- **Pierwsze sceny chemii** (nowa rodzina `scenes/chemia/`, SVG, wspólny pomocnik `chemia/svg-wspolne.tsx` – kolory pierwiastków, wzory z indeksami, atomy i jony) we wszystkich lekcjach poza sprawdzianami:
  - **Chemia wokół nas i bezpieczne laboratorium:** `chemia/piktogramy-i-szklo` (stół ze sprzętem, karty 9 piktogramów GHS do dopasowania), `chemia/plan-doswiadczenia` (próba kontrolna i badawcza, obserwacja i wniosek, rozdzielanie soli i piasku, Lavoisier kontra flogiston); istniejące `fizyka/menzurka`, `fizyka/efekt-cieplarniany` z nowymi przewodnikami.
  - **Atom, jądro i układ okresowy:** `chemia/budowa-atomu-i-izotopy` (kreator atomu, jonu i izotopu), `chemia/uklad-okresowy` (118 pierwiastków, grupy, okresy, charakter, wartościowość, karta pierwiastka); w lekcji o reakcjach jądrowych także `fizyka/rozpad-jadra` i `fizyka/reaktor-jadrowy`.
  - **Cząsteczki, kryształy i wartościowość:** `chemia/modele-czasteczek` (model kulkowo-pręcikowy i czaszowy, współczynnik i indeks), `chemia/krysztal-jonowy-vs-molekularny` (sieć NaCl, uderzenie młotkiem, lód), `chemia/ukladanka-wartosciowosci` (metoda rąk, ładunki jonów, wzory strukturalne).

## [0.1.0] – 2026-11-29

### Dodano

- **Kompletny podręcznik chemii dla klasy VII (3 rozdziały, 28 jednostek po 45 minut)**, dopasowany do wymiaru 1 godziny tygodniowo z ramowego planu nauczania PP 2026 (Dz.U. 2026 poz. 1028). Obejmuje w całości działy 1–3 podstawy programowej oraz doświadczenia edukacyjne `p1.1` (dziennik laboratoryjny) i `p1.2` (udział w wydarzeniu popularyzującym naukę). Działy 4–7 oraz `p1.3`–`p1.4` trafiają do klasy VIII (2 godziny tygodniowo), tworząc spójny dwuletni cykl pokrywający 100% podstawy.

  | rozdział | działy podstawy | jednostki | tygodnie (1 h) |
  |---|---|---|---|
  | Chemia wokół nas i bezpieczne laboratorium | 1, 2, p1 (p1.1) | 8 | 8 |
  | Atom, jądro i układ okresowy | 3 (3.1–3.6) | 8 | 8 |
  | Cząsteczki, kryształy i wartościowość | 3 (3.7–3.13), p1 (p1.2) | 12 | 12 |
