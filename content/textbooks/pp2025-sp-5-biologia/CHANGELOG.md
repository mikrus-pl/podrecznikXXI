# Biologia, klasa V (PP 2025) – `pp2025-sp-5-biologia`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.2.1] – 2026-12-01

### Poprawiono
- Scena `biologia/bakterie-podzial` (lekcja „bakterie-gdzie-i-jak-zyja”): podpis krętków mieści się w ramce („spiralne, np. w boreliozie”).

## [0.2.0] – 2026-12-01

### Dodano
- 11 nowych lekcji do wymagań obecnej podstawy, których nie pokrywała żadna przeniesiona lekcja (status `szkic`, po korekcie językowej):
  - „Pięć królestw – do której grupy należy organizm?” (`krolestwa-organizmow`, II.1.2, II.1.1) – rozdział „Systematyka, wirusy, bakterie i grzyby”.
  - „Wirusy – na granicy życia” (`wirusy`, II.2.1, II.2.2) – rozdział „Systematyka, wirusy, bakterie i grzyby”.
  - „Bakterie – gdzie żyją i jak żyją?” (`bakterie-gdzie-i-jak-zyja`, II.3.1, II.3.2) – rozdział „Systematyka, wirusy, bakterie i grzyby”.
  - „Bakterie pożyteczne i chorobotwórcze” (`znaczenie-bakterii`, II.3.4, II.3.3) – rozdział „Systematyka, wirusy, bakterie i grzyby”.
  - „Grzyby – ani rośliny, ani zwierzęta” (`grzyby-budowa-i-srodowisko`, II.5.1, II.5.2, II.5.3) – rozdział „Systematyka, wirusy, bakterie i grzyby”.
  - „Jak żyją grzyby i do czego są potrzebne?” (`zycie-i-znaczenie-grzybow`, II.5.4, II.5.5) – rozdział „Systematyka, wirusy, bakterie i grzyby”.
  - „Atlas: rozpoznaj mech, paproć, skrzyp i widłak” (`rozpoznawanie-mchow-i-paprociowych`, II.4.1.b, II.4.2.b) – rozdział „Rośliny – od mchów do drzew liściastych”.
  - „Sosna, świerk, jodła… Nasze drzewa iglaste” (`drzewa-iglaste`, II.4.3.b, II.4.3.c) – rozdział „Rośliny – od mchów do drzew liściastych”.
  - „Zielne, krzewinki, krzewy i drzewa. Nasze drzewa liściaste” (`formy-roslin-i-drzewa-lisciaste`, II.4.4.a, II.4.4.f) – rozdział „Rośliny – od mchów do drzew liściastych”.
  - „Jak podróżują nasiona?” (`rozprzestrzenianie-nasion`, II.4.4.e) – rozdział „Rośliny – od mchów do drzew liściastych”.
  - „Doświadczenie: co jest potrzebne do kiełkowania nasion?” (`kielkowanie-nasion`, II.4.4.d) – rozdział „Rośliny – od mchów do drzew liściastych”.
- Nowy rozdział: „Systematyka, wirusy, bakterie i grzyby”.
- Nowe sceny: `biologia/bakterie-podzial`, `biologia/budowa-grzybow`, `biologia/drzewa-rodzime`, `biologia/klucz-roslin-zarodnikowych`, `biologia/krolestwa-organizmow`, `biologia/nasiona-podroz-i-kielkowanie`.

### Zmieniono
- Opis podręcznika i opisy rozdziałów uzupełnione o nowe tematy.
- Do rozdziału „Systematyka, wirusy, bakterie i grzyby” przeniesiono lekcje: `systematyka-i-fotosynteza`.
- Tytuł rozdziału „Systematyka, fotosynteza i rośliny” → „Rośliny – od mchów do drzew liściastych”.

### Do sprawdzenia
- `rozpoznawanie-mchow-i-paprociowych`, `drzewa-iglaste`: status ochrony gatunkowej (wszystkie widłaki, cis) – sprawdzić z aktualnym rozporządzeniem.
- `krolestwa-organizmow`: pięć królestw z protistami, jak w podręcznikach szkolnych, choć obecna podstawa nie ma działu o protistach.
- `kielkowanie-nasion`: liczby w doświadczeniu z fasolą są przykładowe.

## [0.1.0] – 2026-12-01

### Dodano
- Pierwsze wydanie: 12 lekcji (2 rozdziały) przeniesionych z podręczników przygotowanych dla nadchodzącej podstawy (`pp2026-sp-7-biologia` – 9, `pp2026-sp-8-biologia` – 3), bo ich treść pokrywa się z wymaganiami obecnie obowiązującej podstawy (stara podstawa z 2017 r. po zmianach z 2024 r.). Kody wymagań przypisane od nowa według obecnej podstawy, układ rozdziałów dopasowany do jej działów. Treść lekcji, sceny i widżety bez zmian, poza zdaniami odwołującymi się do klas i przedmiotów nowej podstawy; odnośniki do innych lekcji prowadzą do ich kopii w podręcznikach obecnej podstawy, jeśli też zostały przeniesione.

### Do sprawdzenia
Lekcje, które wychodzą poza obecną podstawę albo pokrywają wymaganie tylko częściowo:
- „Jak pracuje biolog? Pytanie, hipoteza, eksperyment” (`jak-pracuje-biolog`): Główna treść to metoda naukowa (poza wymaganiami szczegółowymi); doświadczenie z drożdżami wydzielającymi CO₂ realizuje część doświadczalną I.5, bez omówienia fermentacji jako sposobu uwalniania energii.
- „Mikroskop – okno do niewidzialnego świata” (`mikroskop`): Budowa mikroskopu i obliczanie powiększenia – przygotowanie do obserwacji mikroskopowych z I.2.
- „Zajrzyj do wnętrza komórki” (`komorka-czlowieka`): Błona, cytoplazma, jądro i mitochondrium zgodne z I.2; rybosomy, siateczka śródplazmatyczna i aparat Golgiego wykraczają poza podstawę.
- „Wszystko, co żyje, składa się z komórek” (`teoria-komorkowa`): Komórka jako podstawowa jednostka życia (I.2); historia odkryć i przebieg podziału komórki wykraczają poza podstawę kl. V.
- „Sprawdzian: komórka” (`sprawdzian-komorka`): Zadania z planowania doświadczenia i z organelli spoza I.2 wykraczają poza podstawę.
- „Imiona gatunków i moc fotosyntezy” (`systematyka-i-fotosynteza`): Z II.1.1 tylko nazewnictwo dwuimienne i jednostki gatunek–rodzaj; fotosynteza bez doświadczenia wymaganego w I.4.
