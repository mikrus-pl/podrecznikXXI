# Fizyka, klasa I LO, zakres podstawowy (PP 2026) – `pp2026-lo-1-fizyka-podstawowy`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.2.1] – 2026-12-01

### Zmieniono
- `withoutLesson`: 7 wymagań przekrojowych (I.2, I.3, I.4, I.6, I.8, I.10, I.15) jest oznaczonych jako celowo bez własnej lekcji – ćwiczą je lekcje wszystkich działów. Nie obniżają już wskaźnika gotowości materiału klas 1–3.
- Scena `fizyka/rozszerzalnosc-cieplna`: podpis działki „0,01 mm” przeniesiony na środek tarczy czujnika – nie nachodzi na liczby 40–60.

## [0.2.0] – 2026-12-01

### Dodano
- 8 nowych lekcji do wymagań obecnej podstawy, których nie pokrywała żadna przeniesiona lekcja (status `szkic`, po korekcie językowej):
  - „Siła sprężystości i prawo Hooke'a. Od czego zależy okres drgań ciężarka?” (`sila-sprezystosci-i-okres-drgan`, IV.1, IV.5.a) – rozdział „Drgania, fale i promieniowanie”.
  - „Energia w ruchu drgającym i rezonans mechaniczny” (`energia-drgan-i-rezonans`, IV.3, IV.4, IV.5.b) – rozdział „Drgania, fale i promieniowanie”.
  - „Rozszerzalność cieplna ciał stałych, cieczy i gazów” (`rozszerzalnosc-cieplna`, V.1, V.6.b) – rozdział „Energia w zjawiskach cieplnych”.
  - „Ogniwa połączone szeregowo i I prawo Kirchhoffa w doświadczeniu” (`ogniwa-szeregowo-i-prawo-kirchhoffa`, VII.7, VII.9.a, VII.9.b) – rozdział „Prąd elektryczny”.
  - „Metale i półprzewodniki. Jak opór zależy od temperatury?” (`opor-metali-i-polprzewodnikow`, VII.2) – rozdział „Prąd elektryczny”.
  - „Dioda półprzewodnikowa: zawór dla prądu, prostownik i źródło światła” (`dioda-polprzewodnikowa`, VII.8, VII.9.c) – rozdział „Prąd elektryczny”.
  - „Rozpad promieniotwórczy i czas połowicznego rozpadu” (`czas-polowicznego-rozpadu`, XI.5) – rozdział „Fizyka jądrowa”.
  - „Promieniotwórczość w medycynie i technice” (`zastosowania-promieniotworczosci`, XI.8) – rozdział „Fizyka jądrowa”.
- Nowe sceny: `fizyka/dioda-i-prostownik`, `fizyka/drgania-i-rezonans`, `fizyka/ogniwa-szeregowo`, `fizyka/opor-a-temperatura`, `fizyka/polowiczny-rozpad`, `fizyka/rozszerzalnosc-cieplna`, `fizyka/sprezyna-i-ciezarek`.

### Zmieniono
- Opis podręcznika i opisy rozdziałów uzupełnione o nowe tematy.

### Do sprawdzenia
- `energia-drgan-i-rezonans`: daty kładki Millennium i masa tłumika w Taipei 101 – sprawdzić.
- `opor-metali-i-polprzewodnikow` (wymaganie fakultatywne): „krzem przewodzi ok. sto miliardów razy gorzej niż miedź” to szacunek, dane termistora modelowe.
- `zastosowania-promieniotworczosci` (wymaganie fakultatywne): dawki w badaniach izotopowych i zasięg elektronów jodu-131 – sprawdzić.

## [0.1.0] – 2026-12-01

### Dodano
- Pierwsze wydanie: 16 lekcji (6 rozdziałów) przeniesionych z podręczników przygotowanych dla nadchodzącej podstawy (`pp2027-lo-1-fizyka-podstawowy` – 16), bo ich treść pokrywa się z wymaganiami obecnie obowiązującej podstawy (podstawa dla liceum z 2018 r. po zmianach z 2024 r.). Kody wymagań przypisane od nowa według obecnej podstawy, układ rozdziałów dopasowany do jej działów. Treść lekcji, sceny i widżety bez zmian, poza zdaniami odwołującymi się do klas i przedmiotów nowej podstawy; odnośniki do innych lekcji prowadzą do ich kopii w podręcznikach obecnej podstawy, jeśli też zostały przeniesione.

### Do sprawdzenia
Lekcje, które wychodzą poza obecną podstawę albo pokrywają wymaganie tylko częściowo:
- „Fale mechaniczne i elektromagnetyczne” (`fale-mechaniczne-i-elektromagnetyczne`): Fale poprzeczne i podłużne, światło jako fala elektromagnetyczna; polaryzacja (reszta IX.6) jest w kl. III. Przegląd całego widma EM i jego wpływu na człowieka wykracza poza obecną podstawę.
- „Efekt cieplarniany i promieniowanie ciał” (`efekt-cieplarniany`): Promieniowanie termiczne i jego zależność od temperatury (Słońce, Ziemia, termometr bezdotykowy, temperatura gwiazd); sam mechanizm efektu cieplarnianego i rola gazów cieplarnianych wykraczają poza obecną podstawę fizyki.
- „Formy energii i zasada jej zachowania” (`t-ii-1`): Ogólna zasada zachowania energii, rozpraszanie energii i sprawność; z II.10 realizuje zasadę zachowania energii mechanicznej na przykładach, wzory na Ek i Ep są w następnej lekcji.
- „Energia wewnętrzna, ciepło i skale temperatur” (`t-iii-1`): Ciepło a praca jako dwa sposoby zmiany energii wewnętrznej; I zasada termodynamiki nie jest zapisana wprost (ΔU = Q + W). Skale temperatur i sposoby przekazywania ciepła to poszerzenie ze szkoły podstawowej.
- „Wartość energetyczna, lodówka i pompa ciepła” (`t-iii-5`): Lodówka i pompa ciepła jako zastosowanie bilansu Q i W (zasada zachowania energii w termodynamice); wartość energetyczna żywności i paliw wykracza poza obecną podstawę.
