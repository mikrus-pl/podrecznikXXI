# Matematyka, klasa VI (PP 2026) – `pp2026-sp-6-matematyka`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.3.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 44 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (783 → 490). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- „Powtórka – algebra”: tytuł zadania 4 zgodny z treścią – „zadanie tekstowe o biegaczkach” (było: „z obwodem”).
- „Szacowanie i kalkulator z głową”, przykład 1: „w rachunku nie ma pomyłki o przecinek ani o zero” zamiast „rachunek jest bezbłędny” – szacowanie tego nie dowodzi.

## [0.3.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 45 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

### Poprawiono
- Powtórka całej klasy 6: przywrócone sumy par $32 + 32 + 16 = 80$ w podpowiedzi.

## [0.2.1] – 2026-11-29

### Poprawiono
- Neutralne zwroty do ucznia zamiast „sam” w podpisach scen: `powtorka-i-sprawdzian-pola-kl6`, `powtorka-calej-klasy-6`.
- Sceny pokazują te same liczby co tekst lekcji:
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 16 lekcji.
  - `objetosc-bryly-z-prostopadloscianow-i-litry`: nowa scena `kostki-objetosci` (schodki, `stopien: 4`) z bryłą w kształcie litery L z przykładu 1 – 120 + 48 = 240 − 72 = 168 cm³ obiema metodami.
  - `czworokaty-wlasnosci-i-symetria`: trapezy w scenie `rogi-trojkata` mają kąty z przykładów pod sceną (68°/65°, 54°, 90°/38°, parametr `katy`).
  - `liczby-calkowite-i-wymierne-na-osi`: termometr co pół kratki (`krok: 0.5`, oś −12…4); dwa nowe kroki z Tatr: odległość −11,5 i −6,5 oraz ocieplenie −6,5 + 8 = 1,5.
- `rownania-metoda-rownowagi`: „Przyciskami pod wagą zdejmij…” zamiast „Sam zdejmij…” w kroku sceny.

## [0.2.0] – 2026-11-29

### Dodano

- **Sceny interaktywne (SVG, bryły także 3D) we wszystkich lekcjach poza sprawdzianami**, z przewodnikami na liczbach z lekcji:
  - **Liczby i działania:** `matematyka/kolejnosc-i-nawiasy-drzewko` (drzewko działań, pułapki (−2)² i −2², błędny odczyt prostego kalkulatora); istniejące `kolo-tygodnia`, `drzewko-czynnikow`, `nwd-nww`, `petla-reszt`, `lupa-na-osi`, `termometr-i-os`.
  - **Procenty, finanse, ruch i skala:** `matematyka/budzet-i-waluty` (oszczędzanie, kantor, ceny jednostkowe, koszt wycieczki), `matematyka/zegar-i-podroz` (minuty jako ułamki godziny, etapy podróży, spotkanie, skala mapy); istniejące `setka-procentow`, `klocki-rabatu`, `tor-predkosci`, `zegar-skoki`, `tablica-jednostek`.
  - **Wyrażenia i równania:** `matematyka/wyrazenie-z-literami` (litera jako pudełko, maszyna działań, równanie od końca, zadania tekstowe jako pudełka); istniejące `waga-rownan`, `wyrownywanie-wiez`, `uczciwa-os`, `tabela-proporcji`, `plotki-i-diagram`.
  - **Geometria płaska i pola:** `matematyka/katy-przy-rownoleglych`, `matematyka/kolo-cieciwa-srednica`; istniejące `trzy-patyki`, `rogi-trojkata`, `uklad-wspolrzednych`, `laboratorium-pol` i inne.
  - **Bryły:** `matematyka/siatka-skladana` (3D, składanie siatki ostrosłupa i graniastosłupa); istniejące `rodziny-bryl`, `graniastoslup-czy-ostroslup`, `bryly-obrotowe`, `pudelko-powierzchnia`, `kostki-objetosci`.

## [0.1.0] – 2026-11-29

### Dodano

- **Kompletny podręcznik matematyki dla klasy VI szkoły podstawowej (8 rozdziałów, 46 lekcji po 45 minut)**, zamykający spiralny etap klas IV–VI w pełnym pokryciu (100% wszystkich wymagań i doświadczeń edukacyjnych `kl4-6` razem z klasami IV i V).
- Szczególny nacisk na intuicyjne rozumienie rachunków (łączenie ułamków zwykłych i dziesiętnych, liczby ujemne, potęgi, nawiasy i kolejność działań), finanse codzienne (rabaty, budżet, waluty, symulacja kosztów), geometrię ze zrozumieniem wzorów na pola i objętości brył złożonych oraz strategie myślenia matematycznego.
