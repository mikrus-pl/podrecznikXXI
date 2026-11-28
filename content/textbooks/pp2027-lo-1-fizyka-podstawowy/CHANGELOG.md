# Fizyka – pp2027-lo-1-fizyka-podstawowy

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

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
