# Fizyka, klasa I LO, zakres rozszerzony (PP 2026) – `pp2026-lo-1-fizyka-rozszerzony`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.2.0] – 2026-12-07

### Dodano
- Sceny tam, gdzie pomagają coś zobaczyć – 28 osadzeń (wcześniej 15), w tym osiem nowych scen:
  - `fizyka/wektor-rozklad-i-wypadkowa` – rzuty siły na osie (cos przy kącie, sin naprzeciw), znak składowej z ćwiartki, wypadkowa i siła równoważąca (`wektory-i-rozkladanie-na-skladowe`).
  - `fizyka/kinematyka-wykres-predkosci` – wózek na torze i wykres v(t): nachylenie to przyspieszenie, pole ze znakiem to przemieszczenie, zawracanie (`kinematyka-prostoliniowa-i-wykresy-ruchu`).
  - `fizyka/rzut-poziomy` – paczka z drona i paczka spadająca obok: ruch poziomy jednostajny, pionowy jak spadek swobodny (`ruchy-zlozone-wzglednosc-i-rzut-poziomy`).
  - `fizyka/ruch-po-okregu-niejednostajny` – Δv celuje w środek okręgu; pociąg na łuku z przyspieszeniem stycznym i dośrodkowym (`ruch-po-okregu-jednostajny-i-niejednostajny`).
  - `fizyka/dynamika-uklad-z-bloczkiem` – klocek i ciężarek na nici: siły na każdym ciele osobno, wspólne przyspieszenie, ten sam naciąg (`zasady-dynamiki-tarcie-i-uklady-cial`, `ruch-na-rowni-pochylej-i-pomiar-tarcia`).
  - `fizyka/rownia-sily-i-tarcie` – rozkład ciężaru z kątami α i 90° − α; tarcie statyczne do kąta granicznego, zsuwanie i wjazd pod górę (lekcja o równi, powtórka).
  - `fizyka/energia-mechaniczna-praca-sily-zmiennej` – praca jako pole pod wykresem F(x), także dla sprężyny (`praca-moc-i-pole-pod-wykresem`).
  - `fizyka/energia-mechaniczna-petla` – wózek w pionowej pętli: z jakiej wysokości przejedzie, gdzie odpada (`energia-mechaniczna-twierdzenie-o-pracy-i-tarcie`).
- Drugie osadzenie autobusu (wahadełko i balonik z chodnika i z wnętrza), szafa z tarciem statycznym zamiast wózka z zakupami, nowe kroki w zderzeniach; „Przypomnij sobie w obrazie” w powtórce.

### Zmieniono
- Osadzenia przeniesione z innych podręczników mają kroki na przykładach z tych lekcji; usunięto scenę sanek, która nie pokazywała równi. Sceny `wozek-sily` (`tk`) i `autobus-uklad-nieinercjalny` (`g`) dostały opcjonalne parametry – dawne lekcje działają jak wcześniej.

### Poprawiono
- Hamulec magnetyczny w przykładzie z kinematyki, zdublowany nagłówek przykładu w lekcji o energii, oznaczenie naciągu nici w powtórce (Fₙ, nie N), tytuły widżetów bez wzorów.

## [0.1.0] – 2026-12-05

### Dodano
- Pierwsze wydanie podręcznika dla klasy I LO w zakresie rozszerzonym (obecna podstawa programowa 2026/27): 4 rozdziały i 15 lekcji pokrywających 100% wymagań działów I (Wymagania przekrojowe) oraz II (Mechanika i hydrostatyka), po pełnej recenzji merytoryczno-redakcyjnej (Carbon High):
  - Rozdział 1 – Warsztat fizyka: jednostki, niepewności, wykresy i wektory (3 lekcje).
  - Rozdział 2 – Kinematyka: ruch prostoliniowy, rzut poziomy i ruch po okręgu (3 lekcje).
  - Rozdział 3 – Dynamika Newtona, tarcie, równia, układy nieinercjalne, pęd i zderzenia (5 lekcji).
  - Rozdział 4 – Praca, moc, energia mechaniczna, hydrostatyka i powtórka klasy I (4 lekcje).
- W każdej lekcji zastosowano wyprowadzenia rozbite na osobne wiersze z przypisami przejść (`derivation` / `reveal`), zweryfikowane sceny interaktywne oraz kontekstowe zakładki przypomnienia (`recap`) łączące fizykę rozszerzoną z podstawami fizyki i matematyki.
