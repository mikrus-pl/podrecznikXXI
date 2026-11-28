# Brief dla agenta od animacji (Opus / Fable) – Matematyka kl. IV i V (PP 2026)

> **Stan 2026-11-28:** sceny są już dopięte do 98 ze 106 lekcji kl. IV (bez sceny zostało 8 sprawdzianów – celowo) i do wszystkich 56 lekcji kl. V. Akapit poniżej opisuje stan sprzed dopinania scen.

Wszystkie **152 nowe lekcje** matematyki (96 dopełniających klasę IV do **106/106** oraz 56 kompletnych lekcji klasy V – **56/56**) są napisane z pełnym tekstem, intuicyjnymi wyprowadzeniami i widżetami (`steps`, `callout`, `quiz`, `reveal`, `match`, `order`, `flashcards`, `fraction`, `numberline`). Celowo nie umieszczono w nich bloków `scene`, żeby można było bezpiecznie dopinać gotowe sceny 3D/SVG w miarę ich powstawania.

Poniżej znajduje się priorytetyzowana lista **sceny → docelowe lekcje → co dokładnie ma pokazywać interakcja**, pogrupowana według największego efektu dydaktycznego.

---

## Priorytet 1 – „Najwyższy zysk zrozumienia” (kluczowe modele pojęciowe)

### Klasa IV
1. **Klockowy słupek z wymianą i sztafetą rozmieniania** (`dodawanie-pisemne`, `odejmowanie-pisemne`)
   - Zsynchronizowane klocki dziesiątkowe (zgodne z kodem kolorów klasy IV: jedności żółte, dziesiątki niebieskie, setki różowe, tysiące fioletowe) obok słupka pisemnego.
   - W dodawaniu (`3687 + 2548`): 10 kostek łączy się w słupek i przelatuje do kolumny dziesiątek razem z jedynką w pamięci.
   - W odejmowaniu przez zera (`3002 − 1457`): kliknięcie „Rozmień” uruchamia reakcję łańcuchową `1 tysiąc → 10 setek → 9 + 10 dziesiątek → 9 + 10 jedności`, pokazując, skąd biorą się dziewiątki nad zerami.
2. **Obracany i rozcinany prostokąt mnożenia** (`mnozenie-rowne-grupy`, `rozdzielnosc-mnozenia`, `mnozenie-przez-dwucyfrowe`)
   - Siatka prostokątna z suwakami boków, obrotem o 90° (dowód przemienności $3 \cdot 4 = 4 \cdot 3$), przesuwaną linią cięcia dla rozdzielności ($6 \cdot 14 = 6 \cdot 10 + 6 \cdot 4$) oraz cięciem krzyżowym na 4 pokoje dla $23 \cdot 14$ ($200 + 30 + 80 + 12$) zsynchronizowanym z dwoma iloczynami częściowymi w słupku.
3. **Podział kontra mieszczenie + banknoty w dzieleniu pisemnym** (`dzielenie-podzial-i-mieszczenie`, `dzielenie-z-reszta`, `dzielenie-pisemne`)
   - Przełącznik *Podział* (rozdawanie na $b$ talerzy) vs *Mieszczenie* (pakowanie po $b$ sztuk do pudełek) oraz blokada reszty $\ge b$ („zmieści się jeszcze jedno pudełko!”).
   - W dzieleniu pisemnym ($738 : 3$ i pułapka z zerem $832 : 4$): rozmienianie banknotów `100 zł → 10 × 10 zł → 1 zł` krok po kroku przy kresce nad dzielną.
4. **Rozmienianie jednej całości i krojenie pasków ułamkowych** (`liczby-mieszane`, `porownywanie-ulamkow`, `ulamki-rowne`, `dodawanie-liczb-mieszanych`)
   - Animowane krojenie jednej całej pizzy na $4$ ćwiartki przy $3\frac{1}{4} - 1\frac{3}{4} = 2\frac{5}{4} - 1\frac{3}{4}$, porównanie dwóch pasków o tym samym liczniku ($\frac{1}{3}$ vs $\frac{1}{5}$) oraz dokładanie pionowych cięć dla ułamków równych ($\frac{1}{2} = \frac{2}{4} = \frac{3}{6}$).
5. **Płot kontra trawnik i 10 000 kwadracików w 1 m²** (`pole-i-obwod`, `jednostki-pola`, `pola-figur-z-prostokatow`)
   - Ogródek ze stałym płotem `16 m` zmieniający się od `7 × 1` do `4 × 4` z rosnącym licznikiem pola (`7 → 16 m²`), wariant ze stałym polem `12` oraz wycięcie narożnika `2 × 2` dowodzące, że obwód się nie zmienia.
   - Kwadrat `1 m × 1 m` wypełniany najpierw jednym paskiem `100 cm²`, a potem `100` takimi paskami aż do `10 000 cm²`.
   - Pokój w kształcie litery L z przełącznikiem trzech metod: *Cięcie pionowe / Cięcie poziome / Dopełnienie*.
6. **Składane siatki sześcianu i prostopadłościanu 3D + budowle z sześcianów** (`prostopadloscian-i-szescian`, `siatka-szescianu`, `siatka-prostopadloscianu`, `budowle-z-szescianow`)
   - Suwak składania `0% → 100%` dla wszystkich 11 poprawnych siatek sześcianu i 3 klasycznych pułapek (z kolizją nakładających się ścian w 3D!), model `6 × 4 × 2 cm` z kolorowaniem par krawędzi oraz budowla z sześcianów zsynchronizowana z planem z góry i trybem rentgena (ukryte klocki pod spodem).

### Klasa V
7. **Jedno laboratorium pól wielokątów (cięcie i podwajanie)** (`wysokosci-w-figurach`, `pole-rownolegloboku-i-rombu`, `pole-trojkata`, `pole-trapezu`, `pola-figur-zlozonych-5`)
   - Przesuwanie wierzchołka trójkąta wzdłuż prostej równoległej (ostrokątny → prostokątny → rozwartokątny z wysokością poza figurą przy stałym polu!).
   - Przecięcie i przesunięcie trójkąta w równoległoboku w prostokąt $a \times h$, składanie dwóch kopii trójkąta lub trapezu (obrót o 180°) w równoległobok oraz ramka przekątnych rombu ($P = \frac{e \cdot f}{2}$).
8. **Składanie kartki 3D (symetria), odrywanie rogów trójkąta (180°) i 3 patyki** (`mierzenie-i-rysowanie-katow`, `trojkaty-rodzaje-i-nierownosc`, `suma-katow-w-trojkacie`, `trapez-i-suma-katow-czworokata`, `osie-symetrii-figur`)
   - Interaktywny kątomierz podświetlający aktywną skalę od `0°` (koniec z myleniem `60°` i `120°`).
   - Trzy patyki na zawiasach dla nierówności trójkąta (`2, 3, 6` nie sięgają; `3, 4, 6` zamykają trójkąt).
   - Odrywanie 3 rogów dowolnego trójkąta w kąt półpełny `180°` oraz cięcie czworokąta przekątną na 2 trójkąty (`360°`).
   - Składanie w 3D równoległoboku i prostokąta wzdłuż przekątnej – rogi wystają, obalając mit „przekątna prostokąta to oś symetrii”.
9. **Siatka mnożenia ułamków i nalewanie kubków (dzielenie ułamków)** (`mnozenie-ulamkow`, `odwrotnosc-i-dzielenie-ulamkow`, `ulamek-liczby-i-potegi-ulamkow`)
   - Podwójnie zakratkowany prostokąt dla $\frac{a}{b} \cdot \frac{c}{d}$ i kwadrat/kostka malejących potęg ułamka właściwego $(\frac{1}{2})^2 = \frac{1}{4}$, $(\frac{1}{2})^3 = \frac{1}{8}$.
   - Przezroczyste dzbanki i kubki wizualizujące $2 : \frac{1}{3} \to 2 : \frac{2}{3}$ (dlaczego dzielenie to mnożenie przez odwrotność).
10. **Waga szalkowa dla równań i termometr/balon dla liczb ujemnych** (`liczby-ujemne-wokol-nas`, `dodawanie-i-odejmowanie-calkowitych`, `uklad-wspolrzednych`, `proste-rownania`)
    - Obrót pionowego termometru/windy o 90° w poziomą oś całkowitą oraz balon z workami piasku (`−1`) pokazujący, że odczepienie worków (`5 − (−3) = 8`) unosi balon w górę.
    - Interaktywny układ współrzędnych („korytarz $x$, potem winda $y$”) z porównaniem `(a, b)` i `(b, a)`.
    - Fizyczna waga szalkowa dla równań z niewiadomą po jednej stronie (`2x + 5 = 17` → `−5` z obu szalek → podział na połowę).
11. **Rozkładane pudełko 3D (pole powierzchni) + kostki 1 cm³ i litr wody (objętość)** (`graniastoslupy-i-ostroslupy`, `pole-powierzchni-prostopadloscianu`, `objetosc-prostopadloscianu`)
    - Pudełko prezentowe rozkładane na 3 kolorowe pary ścian (z przełącznikiem „bez wieczka”).
    - Układanie kostek `1 cm³` warstwa po warstwie ($a \cdot b \cdot c$) oraz kostka `1 dm³` ($10 \times 10 \times 10 = 1000\text{ cm}^3$) napełniana kartonem `1 litra` wody.
    - Obrót 2D→3D dla brył obrotowych (prostokąt → walec, trójkąt prostokątny → stożek, półkole → kula).

---

## Priorytet 2 – Bardzo wartościowe uzupełnienia

### Klasa IV
- **Kąty i obrót ramienia** (`katy`, `kat-jako-obrot`): jedno ramię stałe, drugie obracane `0°–360°` + suwak długości ramion dowodzący, że kąt nie zależy od długości ramion.
- **Ekierka na szynie z linijki i obracany prostokąt w kratkę** (`proste-prostopadle-rownolegle`, `na-kartce-w-kratke`): rysowanie równoległych i prostopadłych oraz obrót schodków kratowych o `90°`.
- **Koło vs okrąg i przesuwana cięciwa aż do średnicy** (`kolo-i-okrag`, `rysujemy-cyrklem`): sznurek na boisku, detektor punktu wewnątrz/na brzegu oraz cięciwa osiągająca maksimum w środku ($d = 2r$).
- **Tabliczka 10×10 dla ułamków dziesiętnych i lupa na osi** (`zapis-dziesietny`, `porownywanie-ulamkow-dziesietnych`, `ulamki-dziesietne-na-osi`, `dodawanie-ulamkow-dziesietnych`): `0,3 = 0,30` obok `0,25` na siatce stu kwadratów, lupa powiększająca dziesiąte na setne oraz kolumna ze „szyną przecinka”.
- **Kwadrat 2D → sześcian 3D i koło dni tygodnia (reszty)** (`kwadraty-i-szesciany`, `reszty-w-kalendarzu`, `kolejnosc-dzialan`): budowanie `n²` i `n³`, tarcza modulo-7 oraz „paczki działań” w kolejności działań.
- **Skoki po zegarze, kostki pięści (kalendarz), skala planu pokoju i „uczciwa vs ucięta oś” wykresu** (`kalendarz-i-zegar`, `obliczenia-zegarowe`, `skala-i-plan`, `diagramy`).

### Klasa V
- **Sito Eratostenesa (1–100), prostokąty dzielników, skrzynie 99+1 (cecha 3 i 9) oraz wyścig autobusów / cięcie wstążek (NWD/NWW)** (`dzielniki-i-wielokrotnosci`, `cechy-podzielnosci`, `liczby-pierwsze-i-zlozone`, `rozklad-na-czynniki-pierwsze`, `nwd-i-nww`).
- **Potrójna lupa tysięcznych, ruchomy pas rzędów (×/÷ 10, 100, 1000), siatka 10×10 mnożenia dziesiętnych i pętla reszt ułamków okresowych** (`ulamki-dziesietne-rozszerzenie`, `mnozenie-dziesietnych-przez-10-100`, `mnozenie-ulamkow-dziesietnych`, `dzielenie-ulamkow-dziesietnych`, `zamiana-ulamkow-i-okresowe`).
- **Siatka 10×10 procentów + budowanie rabatu z klocków 10% i 5%** (`co-to-jest-procent`, `procent-danej-liczby`).
- **Tor wyścigowy `5 m/s = 18 km/h`** (`predkosc-droga-czas`) oraz **wyrównywanie wież klocków dla średniej arytmetycznej** z przełącznikiem wartości odstającej (`srednia-arytmetyczna-i-budzet`).
- **Drabinka powiększeń jednostek pola `1 cm² → 1 m² → 1 a → 1 ha → 1 km²`** (`jednostki-pola-ary-hektary`).
