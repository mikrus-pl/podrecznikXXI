# Fizyka, klasa VIII (PP 2025) – `pp2025-sp-8-fizyka`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.3.0] – 2026-12-16

### Dodano
- Regulowany kąt promienia względem powierzchni lustra w rozwiązaniu zadania 3 o świetle.

## [0.2.1] – 2026-12-01

### Poprawiono
- Scena `fizyka/magnes-i-zelazo`: kierunki domen bez magnesu znoszą się dokładnie. Wcześniej przypadkowy układ dawał namagnesowanie ok. 0,3 i podpis twierdził, że sztabka żelaza, która nie spotkała magnesu (krok 1) albo od której magnes zabrano (krok 4), „jest magnesem” – wbrew tekstowi lekcji.

## [0.2.0] – 2026-12-01

### Dodano
- 10 nowych lekcji do wymagań obecnej podstawy, których nie pokrywała żadna przeniesiona lekcja (status `szkic`, po korekcie językowej):
  - „Dotyk przenosi ładunek: elektroskop i ładunek elementarny” (`elektroskop`, VI.1, VI.5, VI.6, VI.15.a) – rozdział „Ładunek i pole elektryczne”.
  - „Ładunek bez dotykania: indukcja elektrostatyczna” (`indukcja-elektrostatyczna`, VI.4, VI.5, VI.15.a) – rozdział „Ładunek i pole elektryczne”.
  - „Magnes i żelazo: materiały magnetyczne” (`magnes-i-zelazo`, VII.3) – rozdział „Magnetyzm”.
  - „Elektromagnes: magnes, który można wyłączyć” (`elektromagnes`, VII.5) – rozdział „Magnetyzm”.
  - „Silnik elektryczny: magnesy, które się gonią” (`silnik-elektryczny`, VII.6, VII.5) – rozdział „Magnetyzm”.
  - „Przewodnik czy izolator? Badamy to w obwodzie” (`przewodnik-czy-izolator`, VI.3, VI.15.c) – rozdział „Prąd elektryczny”.
  - „Zwierciadła wklęsłe i wypukłe” (`zwierciadla-kuliste`, IX.2, IX.4) – rozdział „Światło: cienie, lustra, soczewki i barwy”.
  - „Soczewki skupiające i rozpraszające” (`soczewki`, IX.7, IX.12.a) – rozdział „Światło: cienie, lustra, soczewki i barwy”.
  - „Krótkowzroczność i dalekowzroczność: soczewki w okularach” (`wady-wzroku`, IX.8) – rozdział „Światło: cienie, lustra, soczewki i barwy”.
  - „Światło białe i barwy tęczy: rozszczepienie w pryzmacie” (`rozszczepienie-swiatla`, IX.9, IX.10, IX.12.b) – rozdział „Światło: cienie, lustra, soczewki i barwy”.
- Nowy rozdział: „Magnetyzm”.
- Nowe sceny: `fizyka/elektromagnes`, `fizyka/elektroskop`, `fizyka/magnes-i-zelazo`, `fizyka/pryzmat`, `fizyka/przewodnik-czy-izolator`, `fizyka/soczewki`, `fizyka/zwierciadla-kuliste`.

### Zmieniono
- Opis podręcznika i opisy rozdziałów uzupełnione o nowe tematy.
- Tytuł rozdziału „Ładunek, pole i magnes” → „Ładunek i pole elektryczne”.
- Do rozdziału „Magnetyzm” przeniesiono lekcje: `magnes-kompas-prad`.
- Tytuł rozdziału „Światło: cienie, lustra i załamanie” → „Światło: cienie, lustra, soczewki i barwy”.

### Do sprawdzenia
- `magnes-i-zelazo`: monety 1, 2 i 5 gr od 2014 r. ze stali pokrytej mosiądzem – sprawdzić.
- `elektroskop`: ładunek potartego balonu (rząd 10⁻⁷ C) i pioruna (ok. 15 C) – wartości orientacyjne.
- Powtórka i sprawdzian rozdziałów nie obejmują jeszcze nowych lekcji.

## [0.1.0] – 2026-12-01

### Dodano
- Pierwsze wydanie: 30 lekcji (6 rozdziałów) przeniesionych z podręczników przygotowanych dla nadchodzącej podstawy (`pp2026-sp-7-fizyka` – 19, `pp2026-sp-8-fizyka` – 11), bo ich treść pokrywa się z wymaganiami obecnie obowiązującej podstawy (stara podstawa z 2017 r. po zmianach z 2024 r.). Kody wymagań przypisane od nowa według obecnej podstawy, układ rozdziałów dopasowany do jej działów. Treść lekcji, sceny i widżety bez zmian, poza zdaniami odwołującymi się do klas i przedmiotów nowej podstawy; odnośniki do innych lekcji prowadzą do ich kopii w podręcznikach obecnej podstawy, jeśli też zostały przeniesione.

### Do sprawdzenia
Lekcje, które wychodzą poza obecną podstawę albo pokrywają wymaganie tylko częściowo:
- „Siła bez dotyku: ładunek i jego pole” (`ladunek-i-pole`): Pole elektryczne wykracza poza podstawę; brak elektroskopu, indukcji elektrostatycznej i ładunku elementarnego.
- „Obwód: elektrony krążą, a energia?” (`kto-niesie-energie`): Przepływ energii przez pole elektromagnetyczne wokół przewodów wykracza poza podstawę.
- „Próbnik napięcia: bezpieczne sprawdzanie gniazdka” (`t-4-p1-2`): Próbnik napięcia nie występuje w podstawie; lekcja realizuje warunki bezpiecznego korzystania z sieci i obliczenia I = U/R.
- „Spacer badawczy: rzeczywista instalacja elektryczna” (`t-p1-2-f`): Spacer badawczy po instalacji; realizuje rolę izolacji i bezpieczników oraz obliczenia z tabliczki znamionowej (I = P/U, kWh).
- „Odbicie światła: kąt padania i kąt odbicia” (`prawo-odbicia`): Tylko zwierciadło płaskie – bez odbicia od powierzchni sferycznej.
- „Camera obscura: pudełko, które rysuje światłem” (`camera-obscura`): Camera obscura jako zastosowanie prostoliniowego biegu światła; obraz rzeczywisty wykracza poza podstawę.
- „Potrząśnij ładunkiem: skąd się bierze światło” (`skad-sie-bierze-swiatlo`): Mechanizm powstawania fali elektromagnetycznej (drgający ładunek, dwa pola) wykracza poza podstawę; z IX.11 – fale radiowe i światło jako fale elektromagnetyczne.
- „Projekt interdyscyplinarny: fizyka w codziennym życiu” (`t-p1-2-b`): Projekt interdyscyplinarny: organizacja pracy wykracza poza podstawę; realizuje obliczenia E = P·t w kWh (audyt energetyczny) i energii kinetycznej.
