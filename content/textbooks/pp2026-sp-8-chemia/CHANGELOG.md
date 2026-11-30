# Chemia, klasa VIII (PP 2026) – `pp2026-sp-8-chemia`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.3.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 18 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę lub prawo, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia; dane i szukane na początku zadania, jednostki w każdym wierszu. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (205 → 173). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- „Alkany – budowa i modele”: tytuł zadania zgodny z treścią – „Detektyw wiązań i model butanu”.

## [0.3.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 18 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.2.1] – 2026-11-29

### Poprawiono

- *Bilansowanie równań*: brom i jod nie są gazami – „gazy H₂, O₂, N₂, F₂, Cl₂ oraz ciekły brom i stały jod”.
- *Dysocjacja kwasów i zasad*: zasady to roztwory wodorotlenków **rozpuszczalnych** w wodzie (nie wszystkich wodorotlenków metali 1. i 2. grupy); „magnes elektryczny” zastąpiono pojęciem dipolu elektrycznego.
- *Oranż metylowy* (laboratorium skali pH, powtórka i sprawdzian z rozdziału 4): w roztworze obojętnym jest żółty, nie pomarańczowy – barwę zmienia przy pH ok. 3,1–4,4, więc nie odróżnia roztworu obojętnego od zasadowego. Ujednolicono z paskiem barw w scenie `chemia/skala-ph-i-zobojetnianie` (tabele, dopasowania, fiszka, zadania detektywistyczne, pytanie quizu o żółty roztwór).
- *Stężenie procentowe – podstawy*: „Ze wzoru”, „znajdują się 3 g”, „ma masę większą” zamiast „waży”.
- Język podstawy programowej i kody wymagań usunięte z tekstu dla ucznia (ok. 50 miejsc w 10 lekcjach): tytuły zadań i pytania sprawdzianów oraz powtórek („(wymaganie 4.2)”, „(5.6a, 5.6b)”), „dział 5/7” → „rozdział”, „z podstawy programowej”, „wymaganych”, słowo kluczowe „moduł klimatyczny”. Kody zostają we frontmatterze.
- *Sole – budowa, wzory, nazwy*: przełącznik „Układam samodzielnie” zamiast męskiej formy „Układam sam”.
- Scena `chemia/skala-ph-i-zobojetnianie`: oranż metylowy od pH ok. 4,4 jest żółty (także w wodzie destylowanej) – wcześniej scena podpisywała barwę przy pH 4,4–7,5 jako „żółtopomarańczową”; w strefie przejścia 3,1–4,4 barwa przechodzi od czerwonej przez pomarańczową do żółtej.
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 17 lekcji.

## [0.2.0] – 2026-11-29

### Dodano

- **Sceny interaktywne chemii (SVG)** we wszystkich lekcjach poza sprawdzianami:
  - **Roztwory wodne:** `chemia/roztwor-i-rozpuszczalnosc` (model drobinowy, krzywe rozpuszczalności KNO₃, NaCl, CuSO₄), `chemia/stezenie-procentowe` (waga i klocki masy, rozcieńczanie, zatężanie, sporządzanie roztworu).
  - **Reakcje chemiczne:** `chemia/bilans-i-masa-reakcji` (bilansowanie z wagą, modele reakcji, prawo zachowania masy, skład procentowy, katalizator), `chemia/szybkosc-reakcji-zderzenia` (cztery czynniki, dane z tabel lekcji).
  - **Paliwa, węglowodory, alkohole i wodór:** `chemia/wieza-destylacyjna-i-spalanie` (destylacja ropy, palnik z dopływem tlenu, spalanie węgla i siarki), `chemia/alkany-i-alkohole`, `chemia/denaturacja-bialka`, `chemia/katalizator-samochodowy`, `chemia/elektroliza-i-wodor` (aparat Hofmanna, cykl wodorowy, laboratorium wodoru); istniejące `fizyka/efekt-cieplarniany`, `fizyka/zrodla-energii`, `fizyka/reaktor-jadrowy` z nowymi przewodnikami.
  - **Kwasy, wodorotlenki, pH i sole:** `chemia/dysocjacja`, `chemia/skala-ph-i-zobojetnianie` (cztery wskaźniki, wkraplanie kwasu do zasady), `chemia/sole-skladanka` (bilans ładunków, reguła krzyża, dziewięć soli z zastosowaniami).

## [0.1.0] – 2026-11-29

### Dodano

- **Kompletny podręcznik chemii dla klasy VIII (4 rozdziały, 42 jednostki po 45 minut)**, dopasowany do wymiaru 2 godzin tygodniowo z ramowego planu nauczania PP 2026 (Dz.U. 2026 poz. 1028). Obejmuje w całości działy 4–7 podstawy programowej oraz doświadczenia edukacyjne `p1.3` (wizyta w laboratorium chemicznym) i `p1.4` (debata o chemii w życiu, zdrowiu i klimacie). Razem z podręcznikiem klasy VII (`pp2026-sp-7-chemia`) pokrywa 100% wszystkich 61 wymagań chemii w szkole podstawowej.

  | rozdział | działy podstawy | jednostki | tygodnie (2 h) |
  |---|---|---|---|
  | Roztwory wodne i rozpuszczalność | 4 | 8 | 4 |
  | Reakcje chemiczne – równania, masa i szybkość | 5 | 10 | 5 |
  | Paliwa, węglowodory, alkohole i wodór | 6 | 12 | 6 |
  | Kwasy, wodorotlenki, pH i sole | 7, p1 (p1.3, p1.4) | 12 | 6 |
