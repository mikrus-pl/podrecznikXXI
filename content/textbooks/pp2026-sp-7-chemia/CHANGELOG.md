# Chemia, klasa VII (PP 2026) – `pp2026-sp-7-chemia`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.5.0] – 2026-12-16

### Dodano
- Rozpoznawanie piktogramów z etykiety w zadaniu 4 sprawdzianu z zasad pracy w laboratorium.

## [0.4.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 10 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę lub prawo, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia; dane i szukane na początku zadania, jednostki w każdym wierszu. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (117 → 105). Rachunki i wyniki bez zmian (przeliczone automatycznie).

## [0.4.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 10 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

### Poprawiono
- „Wzory związków jonowych”: przywrócony rachunek $2 \cdot (+3) + 3 \cdot (-2) = +6 - 6 = 0$.

## [0.3.0] – 2026-11-29

### Dodano
- „Wnętrze atomu: jądro i chmura elektronowa”: nowy rysunek z cząstek na początku lekcji (scena `chemia/atom-z-czastek`) – znany obrazek z torami elektronów, chmura elektronowa i jądro z bliska, w trzech krokach.

## [0.2.1] – 2026-11-29

### Poprawiono

- *Budowa atomu i cząstki subatomowe*: jądro skupia „ponad 99,9%” masy atomu (wcześniej 99,95%, co nie zgadza się dla wodoru); zamiast „elektrony krążą” – elektrony w chmurze elektronowej; analogię łopatek wentylatora zastąpiono krótkim opisem elektronu jako rozmytej fali (to samo „krąży” poprawiono w trzech innych lekcjach rozdziału 2 i w powtórce).
- *Kryształ jonowy soli*: powietrze zamiast „pustki” wokół jonów na ścianie kryształu, „badania rentgenowskie wykazały” zamiast „pod badaniami rentgenowskimi”.
- Język podstawy programowej i kody wymagań usunięte z tekstu dla ucznia (18 miejsc w 6 lekcjach): tytuły zadań sprawdzianu z rozdziału 2, podsumowanie powtórki („wymaganie 3.5 jest zaliczone” → opis tego, co uczeń już umie), cel sprawdzianu, tytuł mini-zadania badawczego, wstęp projektu „Chemia na żywo”, „wymagane w klasie VII”. Kody zostają we frontmatterze.
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 3 lekcje.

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
