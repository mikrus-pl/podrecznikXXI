---
title: "Wykresy pomiarowe, dopasowanie prostej, nachylenie i modele fizyczne"
requirements: ["I.6", "I.7", "I.8", "I.9", "I.14", "I.16", "I.17", "I.18", "I.19"]
minutes: 45
status: recenzja
goals:
  - skonstruujesz poprawny wykres pomiarowy z właściwie dobranymi, równomiernie wyskalowanymi i podpisanymi osiami oraz odcinkami niepewności,
  - rozpoznasz na podstawie tabeli i wykresu zależność rosnącą, malejącą oraz proporcjonalność prostą,
  - dopasujesz prostą trendu do danych doświadczalnych oraz wyznaczysz i zinterpretujesz jej nachylenie wraz z jednostką oraz punkty przecięcia z osiami,
  - zlinearyzujesz zależność nieliniową (np. kwadratową), aby wyznaczyć stałą fizyczną z nachylenia prostej,
  - zbudujesz prosty model fizyczny zjawiska ze wskazaniem czynników istotnych i nieistotnych oraz wyodrębnisz główne tezy z tekstu popularnonaukowego i historii fizyki.
keywords: [wykres pomiarowy, słupki niepewności, proporcjonalność prosta, prosta trendu, współczynnik kierunkowy, nachylenie prostej, linearyzacja wykresu, model fizyczny, czynniki istotne, Galileusz]
---

## Jak Galileusz zamienił tabelę pomiarów w prawo przyrody?

Na początku XVII wieku w Padwie Galileusz chciał sprawdzić, w jaki sposób rośnie droga przebyta przez spadające ciało wraz z upływem czasu. Problem był poważny: kamień spuszczony z wysokości dwóch metrów spada w niewiele ponad pół sekundy, a w 1604 roku nikt nie miał ani stopera elektronicznego, ani szybkiej kamery. Galileusz wpadł na genialny pomysł: zamiast rzucać kulę pionowo w dół, **spowolnił jej ruch**, tocząc gładką kulę z brązu po długiej, łagodnie nachylonej drewnianej rynnie. Czas mierzył za pomocą wagi i cienkiego strumienia wody wylewającego się ze zbiornika (masa zebranej wody była proporcjonalna do czasu ruchu).

Kiedy porównał zapisane w tabeli czasy i przebyte odcinki, odkrył prostą, uderzającą prawidłowość: w dwukrotnie dłuższym czasie kula przebywała czterokrotnie dłuższą drogę, w trzykrotnie dłuższym czasie – dziewięciokrotnie dłuższą drogę. W ten sposób z serii niedoskonałych pomiarów narodziło się jedno z pierwszych ilościowych praw fizyki nowożytnej: droga w ruchu jednostajnie przyspieszonym ze stanu spoczynku jest proporcjonalna do kwadratu czasu ($s \propto t^2$). W tej lekcji opanujemy cały warsztat, którym fizyk posługuje się dziś, zamieniając tabelę liczb w wykres, równanie i model zjawiska.

```recap
title: Zanim zaczniesz – przypomnij sobie pomiary i równanie prostej
prompt: Otwórz wybraną kartę, jeśli chcesz przypomnieć sobie reguły niepewności pomiarowych lub własności funkcji liniowej.
tabs:
  - label: Jednostki SI i niepewność pomiarowa
    text: 'Każdy pomiar zapisujemy jako $x = (\bar{x} \pm \Delta x)\ \text{jednostka}$. Na wykresie niepewność $\Delta x$ oraz $\Delta y$ nie znika – rysujemy ją wokół każdego punktu pomiarowego jako odcinki lub prostokąty niepewności.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: 'Wróć do lekcji o jednostkach i niepewnościach'
  - label: Wykresy ruchu i dane z tabeli
    text: 'Wiersz tabeli pomiarowej wyznacza parę liczb $(x_i,\; y_i)$, czyli dokładnie jeden punkt na układzie współrzędnych. W fizyce nagłówki kolumn tabeli przenosimy bezpośrednio na podpisy osi wykresu.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/wykresy-ruchu-i-dane-pomiarowe
    linkLabel: 'Wróć do lekcji o wykresach ruchu i danych'
  - label: Funkcja i jej wykres
    text: 'Wykres funkcji pokazuje, jak wartość zmiennej na osi pionowej zależy od argumentu na osi poziomej. Funkcja jest rosnąca, gdy większemu argumentowi odpowiada większa wartość, i malejąca, gdy większemu argumentowi odpowiada mniejsza wartość.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: 'Wróć do funkcji i jej wykresu (matematyka)'
  - label: Równanie prostej i nachylenie
    text: 'Prosta o równaniu $y = ax + b$ ma współczynnik kierunkowy (nachylenie) $a = \frac{y_2 - y_1}{x_2 - x_1}$ oraz przecina oś pionową w punkcie $(0,\; b)$. Gdy $b = 0$, prosta przechodzi przez początek układu współrzędnych $(0,\; 0)$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: 'Wróć do równania prostej (matematyka)'
```

## Budowa poprawnego wykresu fizycznego i typy zależności

Wykres w fizyce nie jest ozdobą sprawozdania – jest **narzędziem pomiarowym i dowodowym**. Pozwala natychmiast zobaczyć kształt zależności między wielkościami, wykryć błędny pomiar (odstający punkt) oraz wyznaczyć stałe fizyczne. Aby wykres spełniał standard laboratoryjny i egzaminacyjny, musi mieć pięć cech:

1. **Właściwy dobór osi:** na osi poziomej odkładamy **zmienną niezależną** (tę, którą celowo ustalamy lub odliczamy, np. czas $t$ albo wydłużenie $x$), a na osi pionowej **zmienną zależną** (tę, której wartość mierzymy w odpowiedzi, np. drogę $s$, siłę sprężystości $F$ albo temperaturę $T$).
2. **Czytelne opisy osi wraz z jednostkami:** każda oś kończy się grotem i ma podpis z symbolem (lub nazwą) wielkości oraz jednostką, na przykład $t\ [\text{s}]$ oraz $v\ [\text{m/s}]$ albo $t,\ \text{s}$ oraz $v,\ \text{m/s}$.
3. **Równomierna i wygodna skala:** jednakowej odległości na kratce musi zawsze odpowiadać jednakowy przyrost wielkości (np. $1$ kratka $= 0{,}2\ \text{s}$ albo $1$ kratka $= 5\ \text{N}$). Nigdy nie wolno umieszczać w równych odstępach nierównych liczb wprost z tabeli (np. $1; 2; 4; 9$)!
4. **Dobry zakres osi:** zakres liczb na osiach dobieramy tak, aby naniesione punkty pomiarowe zajmowały co najmniej połowę szerokości i wysokości pola wykresu. Nie zawsze trzeba zaczynać osie od zera – jednak gdy sprawdzamy **proporcjonalność prostą**, punkt $(0,\; 0)$ powinien być widoczny na wykresie.
5. **Punkty pomiarowe z odcinkami niepewności:** każdy punkt $(x_i,\; y_i)$ zaznaczamy wyraźnym krzyżykiem lub kropką, a wokół niego rysujemy **słupki (odcinki) niepewności** o długościach $\pm\Delta x$ w poziomie i $\pm\Delta y$ w pionie (tworzą one tzw. krzyż lub prostokąt niepewności). Jeśli niepewność na jednej z osi jest mniejsza niż rozmiar samego punktu w wybranej skali, zaznaczamy słupki tylko na drugiej osi i dopisujemy stosowną uwagę.

```text
          ^ y [jednostka]
          |
          |         ---  y_i + Delta y
          |          |
          |     |----o----|   punkt (x_i, y_i)
          |  x_i-Dx  |  x_i+Dx
          |          |
          |         ---  y_i - Delta y
          |
          +--------------------------> x [jednostka]
```

### Zależność rosnąca, malejąca i proporcjonalność prosta

Z tabeli lub z wykresu natychmiast rozpoznajemy charakter zależności między dwiema wielkościami $x$ i $y$:

- **Zależność rosnąca:** gdy wartość $x$ rośnie, wartość $y$ również rośnie (np. wydłużenie sprężyny wraz z masą zawieszonego ciężarka).
- **Zależność malejąca:** gdy wartość $x$ rośnie, wartość $y$ maleje (np. prędkość hamującego samochodu w funkcji czasu).
- **Proporcjonalność prosta ($y = a \cdot x$, gdzie $a \neq 0$ jest stałą):** szczególny przypadek zależności liniowej, w którym zmiana wartości $x$ dowolną liczbę razy ($2\times, 3\times, \dots$) powoduje zmianę $y$ dokładnie tyle samo razy (dla $a > 0$ oba rosną w tym samym stosunku).

```callout
kind: uwaga
title: Nie każda linia prosta to proporcjonalność prosta!
text: |
  Aby zależność przedstawiona na wykresie była **proporcjonalnością prostą**, muszą być spełnione **dwa warunki naraz**:
  1. Punkty pomiarowe (w granicach niepewności) układają się wzdłuż **linii prostej**.
  2. Ta linia prosta **przechodzi przez początek układu współrzędnych $(0,\; 0)$** (wyraz wolny $b = 0$).

  Przykładowo, zależność składowej prędkości od czasu $v_x(t) = 5\ \text{m/s} + (2\ \text{m/s}^2)\cdot t$ jest **zależnością liniową rosnącą**, ale **NIE jest proporcjonalnością prostą**, ponieważ w chwili $t = 0\ \text{s}$ składowa prędkości wynosi $5\ \text{m/s} \neq 0\ \text{m/s}$.
```

## Prosta trendu – dlaczego nie łączymy punktów łamaną?

Wyobraź sobie doświadczenie z rozciąganiem sprężyny kolejnymi odważnikami. Po naniesieniu pięciu punktów pomiarowych na układ współrzędnych prawie nigdy nie leżą one z matematyczną perfekcją na jednej prostej – każdy pomiar ma bowiem niepewność losową. Najczęstszy błąd początkujących badaczy polega na połączeniu sąsiednich punktów od linijki w **łamaną (zygzak)**.

Dlaczego łamana jest fizycznie błędna? Ponieważ każdy załom łamanej udaje rzeczywistą zmianę właściwości badanego obiektu (jakby sprężyna nagle miękła i twardniała przy co drugim odważniku), podczas gdy w rzeczywistości odzwierciedla wyłącznie przypadkowy rozrzut pomiarów. Zamiast tego prowadzimy jedną gładką **prostą trendu** (prostą dopasowaną), która przechodzi przez wszystkie (lub niemal wszystkie) obszary niepewności tak, aby odchylenia punktów nad nią i pod nią możliwie się równoważyły.

Sprawdź to na żywo w poniższej scenie: porównaj łamaną i prostą trendu przy rosnącym rozrzucie pomiarów.

```scene
model: fizyka/wykres-z-punktow
title: 'Zygzak czy linia trendu?'
caption: 'Pomiar wydłużenia sprężyny pod kolejnymi odważnikami (masa w gramach, wydłużenie w centymetrach). Suwak rozrzutu udaje mniej staranny pomiar – zmienione liczby są w tabeli wyróżnione. Odcinków niepewności scena nie rysuje.'
height: 460
params: { dane: sprezyna, naniesione: 5, linia: brak, rozrzut: 0 }
controls:
  - id: linia
    label: Linia przez punkty
    type: choice
    options: [{ value: brak, label: bez linii }, { value: lamana, label: łamana }, { value: gladka, label: prosta trendu }, { value: obie, label: obie }]
  - { id: rozrzut, label: Rozrzut pomiarów, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Pięć pomiarów
    text: 'Pięć wierszy tabeli to pięć krzyżyków na wykresie. Układają się prawie wzdłuż jednej prostej – prawie, bo każdy pomiar ma niepewność.'
    state: { naniesione: 5, linia: brak, rozrzut: 0 }
  - title: Od kropki do kropki
    text: 'Łączymy sąsiednie punkty łamaną. Wychodzą drobne ząbki – jakby sprężyna raz była sztywniejsza, a raz bardziej miękka. To nie jest własność sprężyny, tylko ślad niepewności pomiarów.'
    state: { naniesione: 5, linia: lamana, rozrzut: 0 }
  - title: Mniej staranny pomiar
    text: 'Zwiększamy rozrzut. Punkty przesuwają się w górę i w dół, a łamana skacze razem z nimi. Gdyby powtórzyć doświadczenie, zygzak wyglądałby za każdym razem inaczej.'
    state: { naniesione: 5, linia: lamana, rozrzut: 2 }
  - title: Jedna prosta przez wszystkie punkty
    text: '**Prosta trendu** biegnie możliwie blisko wszystkich punktów naraz: część leży trochę nad nią, część trochę pod nią. Korzysta z informacji z każdego pomiaru, więc przypadkowe odchylenia w dużej mierze się znoszą.'
    state: { naniesione: 5, linia: obie, rozrzut: 2 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak rozrzutu i patrz na obie linie. Która z nich prawie nie zmienia położenia? To ona opisuje prawidłowość, a nie przypadek.'
    state: { naniesione: 5, linia: obie, rozrzut: 1 }
parts:
  - id: naglowek
    name: Nagłówek tabeli
    text: 'Nazwy wielkości z jednostkami – te same podpisy trafiają na osie wykresu.'
  - id: os-pozioma
    name: Oś pozioma
    text: 'Zmienna niezależna – to, co ustala osoba prowadząca pomiar (tu masa zawieszonych odważników).'
  - id: os-pionowa
    name: Oś pionowa
    text: 'Zmienna zależna – to, co mierzymy (tu wydłużenie sprężyny).'
  - id: punkt
    name: Punkty pomiarowe
    text: 'Każdy krzyżyk to jeden wiersz tabeli. Kliknij krzyżyk, a w tabeli podświetli się jego wiersz.'
  - id: linia
    name: Linia przez punkty
    text: 'Łamana łączy punkty po kolei i powtarza ich przypadkowe odchylenia. Prosta trendu biegnie jak najbliżej wszystkich punktów naraz (scena dopasowuje ją metodą najmniejszych kwadratów).'
```

## Fizyczny sens nachylenia prostej i wyrazu wolnego

Samo narysowanie prostej trendu to dopiero połowa sukcesu. Prawdziwa wartość wykresu kryje się w dwóch liczbach opisujących prostą $y = a \cdot x + b$: jej **nachyleniu (współczynniku kierunkowym) $a$** oraz **wyrazie wolnym $b$** (punkcie przecięcia z osią pionową).

```recap
title: Narzędzie matematyczne – jak wyznaczyć współczynnik kierunkowy prostej?
prompt: Przypomnij sobie wzór na współczynnik kierunkowy oraz reguły przekształcania wzorów, zanim obliczymy stałe fizyczne z wykresów.
tabs:
  - label: Współczynnik kierunkowy prostej
    text: 'Dla dowolnych dwóch różnych punktów $P_1 = (x_1,\; y_1)$ i $P_2 = (x_2,\; y_2)$ leżących na prostej jej nachylenie wynosi $a = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\Delta y}{\Delta x}$. Znak $a$ mówi, czy prosta jest rosnąca ($a > 0$), malejąca ($a < 0$), czy pozioma ($a = 0$).'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: 'Wróć do współczynnika kierunkowego prostej'
  - label: Czytanie wzorów na literach
    text: 'Zapis $y = a \cdot x + b$ można dopasować do dowolnych symboli fizycznych: na przykład we wzorze $v_x(t) = a_x \cdot t + v_{0x}$ rolę $y$ pełni $v_x$, rolę $x$ pełni czas $t$, rolę nachylenia $a$ pełni przyspieszenie $a_x$, a rolę $b$ – prędkość początkowa $v_{0x}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: 'Wróć do słownika symboli i wzorów'
```

W matematyce współczynnik kierunkowy jest czystą liczbą bez jednostki. **W fizyce nachylenie prostej ma konkretny sens fizyczny i obowiązkową jednostkę** równą ilorazowi jednostki osi pionowej i jednostki osi poziomej:

$$
a = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}, \qquad [a] = \frac{[y]}{[x]}
$$

Zobacz trzy kluczowe przykłady mechaniczne:

| Wykres | Równanie prostej | Fizyczny sens nachylenia $a = \frac{\Delta y}{\Delta x}$ | Jednostka nachylenia | Fizyczny sens wyrazu wolnego $b$ |
| --- | --- | --- | --- | --- |
| $F(x)$ – siła rozciągająca sprężynę od wydłużenia | $F = k \cdot x$ | współczynnik sprężystości sprężyny $k$ | $\frac{\text{N}}{\text{m}}$ | $0\ \text{N}$ (w zakresie sprężystym nieobciążona sprężyna nie jest wydłużona) |
| $v_x(t)$ – składowa prędkości w ruchu jednostajnie zmiennym | $v_x = a_x \cdot t + v_{0x}$ | składowa przyspieszenia $a_x$ | $\frac{\text{m/s}}{\text{s}} = \frac{\text{m}}{\text{s}^2}$ | prędkość początkowa $v_{0x}$ w chwili $t = 0\ \text{s}$ |
| $x(t)$ – położenie w ruchu jednostajnym prostoliniowym | $x = v_x \cdot t + x_0$ | składowa prędkości $v_x$ | $\frac{\text{m}}{\text{s}}$ | położenie początkowe $x_0$ w chwili $t = 0\ \text{s}$ |

```callout
kind: zapamietaj
title: Złote zasady odczytu nachylenia z dopasowanej prostej
text: |
  1. Do wzoru $a = \frac{y_2 - y_1}{x_2 - x_1}$ bierzemy **dwa punkty leżące dokładnie NA narysowanej prostej trendu** (najlepiej w miejscach, gdzie prosta przecina linie siatki wykresu) – **nie bierzemy na ślepo pary punktów pomiarowych**, które mogą lekko odstawać od prostej!
  2. Punkty $P_1$ i $P_2$ wybieramy **szeroko rozstawione** (blisko obu końców prostej). Im większe są różnice $\Delta x$ i $\Delta y$, tym mniejszy jest wpływ drobnego błędu odczytu z kratki.
  3. Zawsze podstawiamy do ułamka **liczby razem z jednostkami** z osi i sprawdzamy, czy wynikowa jednostka zgadza się z szukaną wielkością fizyczną.
```

Przećwiczmy tę procedurę na dwóch przykładach krok po kroku: najpierw dla proporcjonalności prostej (sprężyna), a następnie dla funkcji liniowej z niezerowym wyrazem wolnym i ujemnym nachyleniem (hamujący pociąg).

```derivation
title: 'Przykład 1 – Wyznaczanie współczynnika sprężystości z wykresu F(x)'
intro: 'Podczas rozciągania sprężyny (w zakresie odkształceń sprężystych, pomijając masę samej sprężyny) zmierzono pięć par danych $(x_i,\; F_i)$ z niepewnościami $\Delta x = 0{,}002\ \text{m}$ oraz $\Delta F = 0{,}1\ \text{N}$: $(0{,}040\ \text{m},\; 1{,}0\ \text{N})$, $(0{,}080\ \text{m},\; 2{,}1\ \text{N})$, $(0{,}120\ \text{m},\; 2{,}9\ \text{N})$, $(0{,}160\ \text{m},\; 4{,}1\ \text{N})$, $(0{,}200\ \text{m},\; 5{,}0\ \text{N})$. Dopasowana prosta trendu przechodzi przez początek układu współrzędnych oraz przez dwa szeroko rozstawione punkty siatki leżące dokładnie na prostej: $P_1 = (0{,}020\ \text{m},\; 0{,}50\ \text{N})$ i $P_2 = (0{,}180\ \text{m},\; 4{,}50\ \text{N})$. Szukane: współczynnik sprężystości $k$ sprężyny.'
idea: 'Z prawa Hooke''a $F = k \cdot x$ wynika, że współczynnik sprężystości $k$ jest równy nachyleniu prostej $F(x)$. Wyznaczamy go z ilorazu przyrostów dla dwóch szeroko rozstawionych punktów leżących dokładnie na dopasowanej prostej trendu.'
task: 'k = \frac{\Delta F}{\Delta x} = \frac{F_2 - F_1}{x_2 - x_1}'
steps:
  - eq: 'F = k \cdot x \quad \Longrightarrow \quad k = \frac{\Delta F}{\Delta x}'
    op: 'Zapisujemy przyrosty za pomocą współrzędnych punktów $P_1$ i $P_2$ na prostej'
    why: 'Prosta trendu wykorzystuje informację ze wszystkich pięciu pomiarów naraz, dlatego odczyt z punktów $P_1$ i $P_2$ leżących na prostej jest dokładniejszy niż wyliczanie $F/x$ z jednego przypadkowego pomiaru.'
  - eq: 'k = \frac{F_2 - F_1}{x_2 - x_1}'
    op: 'Sprawdzamy jednostkę i podstawiamy współrzędne $P_1$ oraz $P_2$ wraz z jednostkami'
    why: 'Iloraz niutonów przez metry daje $\text{N/m}$ – właściwą jednostkę współczynnika sprężystości (siłę potrzebną do jednostkowego wydłużenia).'
  - eq: 'k = \frac{4{,}50\ \text{N} - 0{,}50\ \text{N}}{0{,}180\ \text{m} - 0{,}020\ \text{m}}'
    op: 'Obliczamy osobno różnicę w liczniku i różnicę w mianowniku'
    why: 'Przyrost siły wynosi $4{,}50 - 0{,}50 = 4{,}00\ \text{N}$, a odpowiadający mu przyrost wydłużenia $0{,}180 - 0{,}020 = 0{,}160\ \text{m}$.'
  - eq: 'k = \frac{4{,}00\ \text{N}}{0{,}160\ \text{m}}'
    op: 'Dzielimy: $4{,}00 : 0{,}160 = 400 : 16 = 25{,}0$'
    why: 'Mnożąc licznik i mianownik przez $100$, pozbywamy się przecinka i dzielimy $400$ przez $16$. Zachowujemy $3$ cyfry znaczące, zgodne z odczytem z siatki.'
final: 'k = 25{,}0\ \frac{\text{N}}{\text{m}}'
result: 'Współczynnik sprężystości sprężyny wynosi $k = 25{,}0\ \text{N/m}$, co oznacza, że wydłużenie tej sprężyny o każde $0{,}10\ \text{m}$ wymaga zwiększenia siły rozciągającej o $2{,}5\ \text{N}$ (świetna zgodność z tabelą: przy $0{,}20\ \text{m}$ zmierzono $5{,}0\ \text{N}$).'
```

```derivation
title: 'Przykład 2 – Nachylenie, wyraz wolny i miejsce zerowe na wykresie v(t)'
intro: 'Pociąg hamuje ruchem jednostajnie opóźnionym wzdłuż prostoliniowego toru (oś $OX$ skierowana zgodnie z kierunkiem jazdy). Dopasowana prosta na wykresie składowej prędkości $v_x(t)$ przecina oś pionową w punkcie $A = (0\ \text{s},\; 18{,}0\ \text{m/s})$ i przechodzi przez punkt $B = (6{,}0\ \text{s},\; 6{,}0\ \text{m/s})$. Szukane: a) składowa przyspieszenia $a_x$ pociągu oraz prędkość początkowa $v_{0x}$, b) chwila zatrzymania pociągu $t_{\text{zatr}}$ (punkt przecięcia prostej z osią czasu).'
idea: 'Równanie prostej ma postać $v_x(t) = v_{0x} + a_x \cdot t$. Punkt przecięcia z osią pionową daje bezpośrednio prędkość początkową $v_{0x}$, nachylenie prostej daje przyspieszenie $a_x$, a warunek zatrzymania $v_x(t_{\text{zatr}}) = 0$ pozwala wyznaczyć czas hamowania.'
parts:
  - label: 'a) prędkość początkowa $v_{0x}$ i przyspieszenie $a_x$'
    task: 'v_x(t) = v_{0x} + a_x \cdot t, \quad a_x = \frac{\Delta v_x}{\Delta t}'
    steps:
      - eq: 'v_x(t) = v_{0x} + a_x \cdot t'
        op: 'Odczytujemy wyraz wolny $v_{0x} = v_x(0\ \text{s})$ z punktu $A$'
        why: 'Punkt przecięcia prostej z osią pionową ($t = 0\ \text{s}$) podaje wyraz wolny równania liniowego, czyli składową prędkości początkowej pociągu.'
      - eq: 'v_{0x} = v_x(0\ \text{s}) = 18{,}0\ \frac{\text{m}}{\text{s}}'
        op: 'Podstawiamy punkty $A$ i $B$ do wzoru na nachylenie $a_x = \frac{v_{x2} - v_{x1}}{t_2 - t_1}$'
        why: 'W równaniu $v_x(t) = v_{0x} + a_x \cdot t$ rolę współczynnika kierunkowego pełni składowa przyspieszenia $a_x$. Do jej obliczenia bierzemy oba szeroko rozstawione punkty z prostej.'
      - eq: 'a_x = \frac{6{,}0\ \text{m/s} - 18{,}0\ \text{m/s}}{6{,}0\ \text{s} - 0\ \text{s}}'
        op: 'Obliczamy różnicę w liczniku i różnicę w mianowniku (pilnujemy znaku minus!)'
        why: 'Prędkość maleje od $18{,}0\ \text{m/s}$ do $6{,}0\ \text{m/s}$, więc zmiana prędkości $\Delta v_x$ jest ujemna ($-12{,}0\ \text{m/s}$). Jednostka: $\frac{\text{m/s}}{\text{s}} = \frac{\text{m}}{\text{s}^2}$.'
      - eq: 'a_x = \frac{-12{,}0\ \text{m/s}}{6{,}0\ \text{s}}'
        op: 'Dzielimy: $-12{,}0 : 6{,}0 = -2{,}0$'
        why: 'Ujemna wartość składowej przyspieszenia $a_x$ oznacza, że wektor przyspieszenia $\vec{a}$ ma zwrot przeciwny do zwrotu osi $OX$ (i do prędkości $\vec{v}$), więc pociąg zwalnia o $2{,}0\ \text{m/s}$ w każdej sekundzie.'
    final: '\begin{gathered} v_{0x} = 18{,}0\ \frac{\text{m}}{\text{s}} \\ a_x = -2{,}0\ \frac{\text{m}}{\text{s}^2} \end{gathered}'
  - label: 'b) chwila zatrzymania $t_{\text{zatr}}$ (przecięcie z osią czasu)'
    task: 'v_x(t_{\text{zatr}}) = v_{0x} + a_x \cdot t_{\text{zatr}} = 0'
    steps:
      - eq: 'v_{0x} + a_x \cdot t_{\text{zatr}} = 0'
        op: 'Przenosimy $v_{0x}$ na prawą stronę równania ze zmianą znaku'
        why: 'Najpierw przekształcamy wzór na literach, aby otrzymać ogólne wyrażenie na czas hamowania.'
      - eq: 'a_x \cdot t_{\text{zatr}} = -v_{0x}'
        op: 'Dzielimy obie strony przez $a_x \neq 0$'
        why: 'Dzielenie przez ujemne $a_x$ razem ze znakiem minus w liczniku da dodatni czas $t_{\text{zatr}}$.'
      - eq: 't_{\text{zatr}} = -\frac{v_{0x}}{a_x}'
        op: 'Podstawiamy $v_{0x} = 18{,}0\ \text{m/s}$ i $a_x = -2{,}0\ \text{m/s}^2$'
        why: 'Sprawdzamy jednostkę: $\frac{\text{m/s}}{\text{m/s}^2} = \frac{\text{m}}{\text{s}} \cdot \frac{\text{s}^2}{\text{m}} = \text{s}$.'
      - eq: 't_{\text{zatr}} = -\frac{18{,}0\ \text{m/s}}{-2{,}0\ \text{m/s}^2}'
        op: 'Skracamy dwa minusy i dzielimy: $18{,}0 : 2{,}0 = 9{,}0$'
        why: 'Iloraz dwóch liczb ujemnych (z uwzględnieniem minusa przed ułamkiem) jest dodatni – pociąg zatrzyma się po $9{,}0\ \text{s}$.'
    final: 't_{\text{zatr}} = 9{,}0\ \text{s}'
result: 'Pociąg rozpoczął hamowanie z prędkością $v_{0x} = 18{,}0\ \text{m/s}$ ($64{,}8\ \text{km/h}$), hamował z przyspieszeniem $a_x = -2{,}0\ \text{m/s}^2$ i zatrzymał się dokładnie po czasie $t_{\text{zatr}} = 9{,}0\ \text{s}$ (punkt przecięcia prostej z osią czasu to $(9{,}0\ \text{s},\; 0\ \text{m/s})$).'
```

## Linearyzacja zależności nieliniowych – jak wyprostować parabolę?

Nie wszystkie prawa fizyki są liniowe! Już w doświadczeniu Galileusza wysokość spadku swobodnego ze stanu spoczynku (przy pominięciu oporu powietrza) zależy od **kwadratu** czasu:

$$
h = \frac{1}{2} g t^2
$$

Jeśli narysujemy wykres $h$ w funkcji $t$, otrzymamy fragment **paraboli**. Krzywa ta stwarza jednak w laboratorium dwa kłopoty: po pierwsze, ludzkie oko nie potrafi pewnie rozróżnić, czy punkty leżą dokładnie na paraboli $h \propto t^2$, czy na krzywej $h \propto t^{1{,}8}$; po drugie, nachylenie krzywej zmienia się w każdym punkcie, więc nie da się jednym prostym działaniem odczytać wartości $g$.

Rozwiązaniem jest **linearyzacja wykresu** – czyli taka zamiana zmiennych na osiach, aby przewidywany wzór przyjął postać **linii prostej** $Y = a \cdot X$ (gdzie $a$ oznacza stały współczynnik kierunkowy prostej, nie przyspieszenie).

Spójrz na równanie $h = \frac{1}{2} g t^2$:
- Jeśli na osi pionowej zostawimy $Y = h$ (w metrach),
- a na osi poziomej zamiast czasu $t$ odłożymy **kwadrat czasu** $X = t^2$ (w sekundach kwadratowych, $\text{s}^2$),
wówczas wzór przyjmuje postać proporcjonalności prostej:

$$
h = \underbrace{\left(\frac{1}{2} g\right)}_{a} \cdot t^2
$$

Teraz:
1. Jeśli punkty na wykresie $h(t^2)$ układają się wzdłuż **prostej przez początek układu współrzędnych**, mamy mocne doświadczalne potwierdzenie, że wysokość spadku rzeczywiście jest proporcjonalna do $t^2$!
2. Nachylenie tej prostej wynosi dokładnie $a = \frac{1}{2} g$, więc przyspieszenie ziemskie odczytujemy w jednej linijce jako **$g = 2a$**!

```recap
title: Przypomnienie – potęgi, pierwiastki i kontrola zmiennych
prompt: Przed wykonaniem linearyzacji sprawdź, jak potęgujemy jednostki i jakie czynniki trzeba kontrolować w doświadczeniu ze spadkiem kulki.
tabs:
  - label: Potęgi i pierwiastki jednostek
    text: 'Gdy tworzymy kolumnę $t^2$ w tabeli, podnosimy do kwadratu zarówno wartość liczbową czasu, jak i jego jednostkę: dla $t = 0{,}50\ \text{s}$ mamy $t^2 = (0{,}50\ \text{s})^2 = 0{,}25\ \text{s}^2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: 'Wróć do potęg i pierwiastków (matematyka)'
  - label: Czynniki istotne w doświadczeniu
    text: 'Aby wzór $h = \frac{1}{2}gt^2$ dobrze opisywał pomiar, trzeba zadbać o to, by prędkość początkowa wynosiła zero (np. elektromagnes zwalniający kulkę bez pchnięcia) oraz by opór powietrza był pomijalnie mały (gęsta, gładka kulka metalowa z niewielkiej wysokości).'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-i-2
    linkLabel: 'Wróć do lekcji o czynnikach istotnych'
```

Prześledźmy pełne wyznaczenie przyspieszenia ziemskiego $g$ metodą linearyzacji z wykresu $h(t^2)$.

```derivation
title: 'Przykład 3 – Linearyzacja spadku swobodnego i wyznaczenie przyspieszenia ziemskiego'
intro: 'Stalową kulkę zwalniano z elektromagnesu (bez prędkości początkowej, zaniedbujemy opór powietrza) z kilku wysokości $h$ i mierzono czas spadku $t$ bramką optyczną. Po obliczeniu kwadratu czasu $t^2$ naniesiono punkty na wykres $h(t^2)$ i dopasowano prostą trendu przechodzącą przez punkt $(0,\; 0)$. Dwa szeroko rozstawione punkty siatki leżące dokładnie na dopasowanej prostej mają współrzędne $P_1 = (0{,}050\ \text{s}^2,\; 0{,}245\ \text{m})$ oraz $P_2 = (0{,}450\ \text{s}^2,\; 2{,}205\ \text{m})$. Szukane: doświadczalna wartość przyspieszenia ziemskiego $g$.'
idea: 'Z równania modelu spadku swobodnego $h = \frac{1}{2}gt^2$ wynika, że nachylenie prostej na wykresie $h$ od $t^2$ wynosi $a = \frac{1}{2}g$. Najpierw obliczamy nachylenie $a$ wraz z jednostką, a następnie wyznaczamy $g = 2a$.'
task: '\begin{gathered} h = \frac{1}{2} g t^2 \\ g = 2 \cdot \frac{\Delta h}{\Delta (t^2)} \end{gathered}'
steps:
  - eq: 'a = \frac{\Delta h}{\Delta (t^2)} = \frac{h_2 - h_1}{t_2^2 - t_1^2}'
    op: 'Podstawiamy współrzędne punktów $P_1$ i $P_2$ leżących na prostej trendu'
    why: 'Na osi pionowej odłożono wysokość $h\ [\text{m}]$, a na osi poziomej kwadrat czasu $t^2\ [\text{s}^2]$, więc jednostką nachylenia będzie $\frac{\text{m}}{\text{s}^2}$.'
  - eq: 'a = \frac{2{,}205\ \text{m} - 0{,}245\ \text{m}}{0{,}450\ \text{s}^2 - 0{,}050\ \text{s}^2}'
    op: 'Obliczamy różnicę w liczniku i różnicę w mianowniku'
    why: 'W liczniku: $2{,}205 - 0{,}245 = 1{,}960\ \text{m}$. W mianowniku: $0{,}450 - 0{,}050 = 0{,}400\ \text{s}^2$.'
  - eq: 'a = \frac{1{,}960\ \text{m}}{0{,}400\ \text{s}^2}'
    op: 'Dzielimy: $1{,}960 : 0{,}400 = 19{,}6 : 4 = 4{,}90$'
    why: 'Mnożąc licznik i mianownik przez $10$, ułatwiamy dzielenie: $19{,}6 : 4 = 4{,}90$. Zachowujemy $3$ cyfry znaczące (bo mianownik $0{,}400$ ma $3$ cyfry znaczące).'
  - eq: 'a = 4{,}90\ \frac{\text{m}}{\text{s}^2}'
    op: 'Porównujemy nachylenie ze wzorem $a = \frac{1}{2} g$ i mnożymy obie strony przez $2$'
    why: 'Częsty błąd egzaminacyjny to uznanie samego nachylenia $4{,}90\ \text{m/s}^2$ za wartość $g$! We wzorze przed $t^2$ stoi czynnik $\frac{1}{2}g$, więc $g$ jest równe dwukrotności nachylenia.'
  - eq: 'g = 2 \cdot a = 2 \cdot 4{,}90\ \frac{\text{m}}{\text{s}^2}'
    op: 'Wykonujemy mnożenie: $2 \cdot 4{,}90 = 9{,}80$'
    why: 'Czynnik $2$ pochodzi dokładnie ze wzoru kinematycznego (ma nieskończoną dokładność), więc nie zmniejsza liczby cyfr znaczących.'
final: 'g = 9{,}80\ \frac{\text{m}}{\text{s}^2}'
result: 'Wyznaczona z wykresu wartość $g = 9{,}80\ \text{m/s}^2$ jest niemal idealnie zgodna z tablicowym przyspieszeniem ziemskim dla Polski ($9{,}81\ \text{m/s}^2$) – różnica wynosi zaledwie $0{,}1\%$!'
```

## Modele fizyczne, czynniki istotne i analiza tekstów naukowych

Rzeczywisty świat jest niezwykle złożony. Gdy spada jabłko z drzewa, działa na nie przyciąganie Ziemi, opór powietrza, wiatr, nieznaczna siła wyporu powietrza, a nawet minimalne przyciąganie Księżyca. Gdybyśmy próbowali uwzględnić wszystkie te wpływy naraz, równania stałyby się niemożliwe do rozwiązania.

Dlatego fizyka posługuje się **modelami fizycznymi** – świadomymi uproszczeniami rzeczywistości, w których:
- zachowujemy wyłącznie **czynniki istotne** dla danego zjawiska w danych warunkach (np. siłę grawitacji dla ciężkiej kulki spadającej z dwóch metrów),
- świadomie pomijamy **czynniki nieistotne** (np. opór powietrza i wypór w tym samym eksperymencie, rozmiary kulki – traktując ją jako **punkt materialny**, czy masę nici w wahadle – zakładając **nić nieważką i nierozciągliwą**).

```callout
kind: definicja
title: Model fizyczny i granice jego stosowalności
text: |
  **Model fizyczny** to uproszczony opis zjawiska lub obiektu, zbudowany na jawnie sformułowanych założeniach, które pozwalają zapisać zależność w języku matematyki (np. model spadku swobodnego, punkt materialny, ciało doskonale sztywne, gaz doskonały).

  Każdy model ma **granice stosowalności**. Model jest dobry nie wtedy, gdy „uwzględnia wszystko”, lecz wtedy, gdy jego przewidywania zgadzają się z pomiarami w granicach niepewności pomiarowej. Gdy warunki się zmieniają (np. zamiast stalowej kulki upuszczamy piórko albo prędkość zbliża się do prędkości światła), odrzucony wcześniej czynnik staje się **istotny** i model trzeba rozszerzyć.
```

W praktyce naukowej bardzo ważna jest również umiejętność **czytania tekstów popularnonaukowych i źródeł z historii nauki** – wyodrębniania głównych tez, rozpoznawania badanego zjawiska oraz założeń stojących za eksperymentem. Przeczytaj poniższą ramkę historyczną.

```callout
kind: ciekawostka
title: Z historii odkryć – od równi Galileusza po Księżyc (Apollo 15)
text: |
  *„Przez niemal dwa tysiące lat powtarzano za Arystotelesem, że cięższe ciała spadają szybciej niż lżejsze. Dopiero Galileusz w dziele z 1638 roku rozdzielił dwa różne zjawiska: samo przyciąganie grawitacyjne oraz opór ośrodka, w którym porusza się ciało. Przewidział, że w próżni – po usunięciu oporu powietrza – wszystkie ciała spadałyby z dokładnie takim samym przyspieszeniem, niezależnie od ich masy i kształtu. Przez ponad trzy stulecia na Ziemi udawało się to potwierdzić jedynie w szklanych rurach próżniowych. Dopiero 2 sierpnia 1971 roku dowódca misji Apollo 15, David Scott, stanął przed kamerą na pozbawionej atmosfery powierzchni Księżyca, trzymając w jednej dłoni geologiczny młotek o masie $1{,}32\ \text{kg}$, a w drugiej sokole pióro o masie $0{,}03\ \text{kg}$. Gdy puścił oba przedmioty równocześnie z tej samej wysokości, dotknęły księżycowego pyłu w tej samej chwili.”*

  **Jak wyodrębnić główne tezy takiego tekstu?**
  1. **Zjawisko i problem:** spadek ciał w polu grawitacyjnym oraz przyczyna różnicy w czasie spadania w powietrzu.
  2. **Główna teza modelu Galileusza:** przyspieszenie w spadku swobodnym nie zależy od masy ani kształtu ciała; za wolniejsze opadanie lekkich ciał na Ziemi odpowiada **opór powietrza** (czynnik istotny w atmosferze, nieobecny w próżni).
  3. **Weryfikacja doświadczalna:** eksperyment na Księżycu w 1971 roku bezpośrednio usunął czynnik oporu powietrza i potwierdził przewidywanie modelu dla młotka i pióra.
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Ruch wózka na torze powietrznym – nachylenie i wyraz wolny'
prompt: 'Wózek porusza się ruchem jednostajnym prostoliniowym po poziomym torze z poduszką powietrzną (pomijamy tarcie i opór powietrza). Do punktów pomiarowych na wykresie położenia $x(t)$ dopasowano prostą trendu przechodzącą przez dwa punkty siatki: $A = (1{,}0\ \text{s},\; 0{,}35\ \text{m})$ oraz $B = (5{,}0\ \text{s},\; 1{,}55\ \text{m})$. a) Oblicz składową prędkości $v_x$ wózka wraz z jednostką. b) Wyznacz położenie początkowe $x_0$ w chwili $t = 0\ \text{s}$, zapisz równanie ruchu $x(t)$ i rozstrzygnij, czy położenie $x$ jest wprost proporcjonalne do czasu $t$.'
hint: 'Składowa prędkości $v_x$ w ruchu jednostajnym jest równa nachyleniu prostej na wykresie $x(t)$: $v_x = \frac{x_2 - x_1}{t_2 - t_1}$. Aby znaleźć $x_0$, wstaw obliczone $v_x$ oraz współrzędne punktu $A$ do równania $x(t) = x_0 + v_x \cdot t$.'
idea: 'Korzystamy z równania ruchu jednostajnego $x(t) = x_0 + v_x \cdot t$. Z ilorazu przyrostów punktów $A$ i $B$ wyznaczamy prędkość $v_x$, z warunku przynależności punktu $A$ do prostej obliczamy wyraz wolny $x_0$, a następnie sprawdzamy, czy $x_0 = 0$.'
parts:
  - label: 'a) składowa prędkości $v_x$'
    task: 'v_x = \frac{\Delta x}{\Delta t} = \frac{x_2 - x_1}{t_2 - t_1}'
    steps:
      - eq: 'v_x = \frac{1{,}55\ \text{m} - 0{,}35\ \text{m}}{5{,}0\ \text{s} - 1{,}0\ \text{s}}'
        op: 'Obliczamy różnicę położeń w liczniku oraz przedział czasu w mianowniku'
        why: 'W liczniku: $1{,}55 - 0{,}35 = 1{,}20\ \text{m}$. W mianowniku: $5{,}0 - 1{,}0 = 4{,}0\ \text{s}$. Jednostką ilorazu będzie $\text{m/s}$.'
      - eq: 'v_x = \frac{1{,}20\ \text{m}}{4{,}0\ \text{s}}'
        op: 'Dzielimy: $1{,}20 : 4{,}0 = 0{,}30$'
        why: 'Mianownik $4{,}0\ \text{s}$ ma $2$ cyfry znaczące, więc zapisujemy wynik jako $0{,}30\ \text{m/s}$ ($2$ cyfry znaczące).'
    final: 'v_x = 0{,}30\ \frac{\text{m}}{\text{s}}'
  - label: 'b) położenie początkowe $x_0$ i sprawdzenie proporcjonalności prostej'
    task: 'x(t) = x_0 + v_x \cdot t'
    steps:
      - eq: 'x(t) = x_0 + v_x \cdot t'
        op: 'Odejmujemy $v_x \cdot t$ od obu stron, aby wyznaczyć $x_0$ na literach'
        why: 'Najpierw przekształcamy równanie symbolicznie, żeby otrzymać jawny wzór na szukane położenie początkowe $x_0$.'
      - eq: 'x_0 = x(t) - v_x \cdot t'
        op: 'Podstawiamy współrzędne punktu $A = (1{,}0\ \text{s},\; 0{,}35\ \text{m})$ oraz $v_x = 0{,}30\ \text{m/s}$'
        why: 'Punkt $A$ leży na dopasowanej prostej, więc jego współrzędne spełniają równanie ruchu.'
      - eq: 'x_0 = 0{,}35\ \text{m} - 0{,}30\ \frac{\text{m}}{\text{s}} \cdot 1{,}0\ \text{s}'
        op: 'Mnożymy $0{,}30 \cdot 1{,}0 = 0{,}30$ (sekundy się skracają) i odejmujemy'
        why: 'Oba wyrazy mają jednostkę metra: $0{,}35\ \text{m} - 0{,}30\ \text{m} = 0{,}05\ \text{m}$.'
    final: '\begin{gathered} x_0 = 0{,}05\ \text{m} \\ x(t) = 0{,}05\ \text{m} + (0{,}30\ \text{m/s}) \cdot t \end{gathered}'
result: 'Wózek porusza się z prędkością $v_x = 0{,}30\ \text{m/s}$, startując z położenia $x_0 = 0{,}05\ \text{m}$. Zależność $x(t)$ jest liniowa rosnąca, ale **NIE jest proporcjonalnością prostą**, ponieważ prosta nie przechodzi przez początek układu współrzędnych ($x_0 = 0{,}05\ \text{m} \neq 0$).'
```

```reveal
title: 'Zadanie 2: Linearyzacja wykresu dla wahadła matematycznego'
prompt: 'Okres małych drgań wahadła matematycznego opisuje wzór $T = 2\pi\sqrt{\frac{l}{g}}$, gdzie $l$ to długość wahadła, a $g$ to przyspieszenie ziemskie. a) Przekształć ten wzór do postaci liniowej i wskaż, jakie wielkości (wraz z jednostkami) należy odłożyć na osiach wykresu, aby otrzymać prostą przechodzącą przez początek układu współrzędnych. b) Dopasowana prosta na takim wykresie przechodzi przez punkty $(0\ \text{m},\; 0\ \text{s}^2)$ oraz $(1{,}00\ \text{m},\; 4{,}02\ \text{s}^2)$. Wyznacz przyspieszenie ziemskie $g$ z dokładnością do $3$ cyfr znaczących (przyjmij $\pi \approx 3{,}1416$).'
hint: 'Aby usunąć pierwiastek ze wzoru $T = 2\pi\sqrt{\frac{l}{g}}$, podnieś obie strony równania do kwadratu. Zauważysz wtedy, że $T^2$ jest wprost proporcjonalne do długości $l$, a współczynnik kierunkowy prostej wynosi $\frac{4\pi^2}{g}$.'
idea: 'Podnosimy wzór na okres wahadła do kwadratu, odczytujemy nachylenie $a = \frac{4\pi^2}{g}$ prostej $T^2(l)$ i wyznaczamy z niego $g = \frac{4\pi^2}{a}$.'
parts:
  - label: 'a) przekształcenie do postaci liniowej'
    task: 'T = 2\pi \sqrt{\frac{l}{g}}'
    steps:
      - eq: 'T = 2\pi \sqrt{\frac{l}{g}}'
        op: 'Podnosimy obie strony równania do kwadratu'
        why: 'Ponieważ $T > 0$, $l > 0$ i $g > 0$, podniesienie do kwadratu usuwa pierwiastek kwadratowy bez zmiany zbioru rozwiązań.'
      - eq: 'T^2 = \left(2\pi \sqrt{\frac{l}{g}}\right)^2'
        op: 'Podnosimy każdy czynnik po prawej stronie do kwadratu: $2^2 = 4$, $\pi^2$, $\left(\sqrt{\frac{l}{g}}\right)^2 = \frac{l}{g}$'
        why: 'Kwadrat iloczynu równa się iloczynowi kwadratów jego czynników.'
      - eq: 'T^2 = \frac{4\pi^2}{g} \cdot l'
        op: 'Porównujemy z równaniem proporcjonalności prostej $Y = a \cdot X$'
        why: 'Na osi pionowej odkładamy $Y = T^2$ w jednostce $\text{s}^2$, a na osi poziomej $X = l$ w jednostce $\text{m}$. Wtedy stałe nachylenie prostej wynosi $a = \frac{4\pi^2}{g}$.'
    final: 'T^2 = a \cdot l, \quad \text{gdzie } a = \frac{4\pi^2}{g}'
  - label: 'b) wyznaczenie przyspieszenia ziemskiego $g$'
    task: 'g = \frac{4\pi^2}{a}'
    steps:
      - eq: 'a = \frac{4{,}02\ \text{s}^2 - 0\ \text{s}^2}{1{,}00\ \text{m} - 0\ \text{m}}'
        op: 'Obliczamy nachylenie $a$ oraz wyznaczamy $g$ ze wzoru $a = \frac{4\pi^2}{g}$'
        why: 'Najpierw obliczamy nachylenie z danych punktów, a następnie wyznaczamy poszukiwane $g$ symbolicznie na literach (mnożymy przez $g$ i dzielimy przez $a$).'
      - eq: 'a = 4{,}02\ \frac{\text{s}^2}{\text{m}}, \qquad g = \frac{4\pi^2}{a}'
        op: 'Podstawiamy $\pi \approx 3{,}1416$ oraz $a = 4{,}02\ \text{s}^2/\text{m}$'
        why: 'Kontrola jednostki: $\frac{1}{\text{s}^2/\text{m}} = \frac{\text{m}}{\text{s}^2}$ – poprawna jednostka przyspieszenia! W krokach pośrednich używamy $\pi$ z $5$ cyframi znaczącymi, aby uniknąć błędu zaokrągleń.'
      - eq: 'g = \frac{4 \cdot (3{,}1416)^2}{4{,}02\ \text{s}^2/\text{m}}'
        op: 'Obliczamy licznik: $4 \cdot (3{,}1416)^2 \approx 39{,}4786$'
        why: 'Zachowujemy kilka cyfr zapasowych w liczniku ($3{,}1416^2 \approx 9{,}86965$, razy $4$ daje $39{,}4786$), aby błąd zaokrąglenia nie przeniósł się na wynik.'
      - eq: 'g \approx \frac{39{,}4786}{4{,}02}\ \frac{\text{m}}{\text{s}^2}'
        op: 'Dzielimy $39{,}4786 : 4{,}02 \approx 9{,}8205$ i zaokrąglamy do $3$ cyfr znaczących'
        why: 'Zarówno $1{,}00\ \text{m}$, jak i $4{,}02\ \text{s}^2$ mają $3$ cyfry znaczące, więc wynik podajemy z $3$ cyframi znaczącymi.'
    final: 'g \approx 9{,}82\ \frac{\text{m}}{\text{s}^2}'
result: 'Na osiach należy odłożyć $T^2\ [\text{s}^2]$ (pionowo) w funkcji $l\ [\text{m}]$ (poziomo). Wyznaczone z nachylenia prostej przyspieszenie ziemskie wynosi $g \approx 9{,}82\ \text{m/s}^2$.'
```

```reveal
title: 'Zadanie 3: Granice modelu fizycznego i analiza notatki doświadczalnej'
prompt: 'Przeczytaj fragment notatki z pokazu szkolnego: *„Z balkonu o wysokości $h = 10{,}0\ \text{m}$ puszczono równocześnie bez prędkości początkowej ciężką kulę do kręgli oraz papierowy filtr do kawy. Kula uderzyła w miękką matę po czasie $t_1 = 1{,}43\ \text{s}$, natomiast papierowy filtr opadał łagodnie i dotknął maty dopiero po $t_2 = 4{,}8\ \text{s}$.”* a) Oblicz czas spadku przewidywany przez idealny model spadku swobodnego $h = \frac{1}{2}gt^2$ (przyjmij $g = 9{,}81\ \text{m/s}^2$). b) Sformułuj główne tezy notatki oraz wskaż, które czynniki są istotne, a które nieistotne dla każdego z obu ciał.'
hint: 'Ze wzoru $h = \frac{1}{2}gt^2$ wyznacz najpierw $t$ na literach ($t = \sqrt{\frac{2h}{g}}$), a potem porównaj wynik z $t_1 = 1{,}43\ \text{s}$ i $t_2 = 4{,}8\ \text{s}$. Zastanów się, dlaczego filtr o małej masie i dużej powierzchni zachowuje się zupełnie inaczej niż kula.'
idea: 'Przekształcamy równanie modelu spadku swobodnego do postaci $t = \sqrt{\frac{2h}{g}}$, porównujemy przewidywanie modelu z pomiarami i oceniamy, w którym przypadku założenie o pomijalności oporu powietrza jest spełnione.'
parts:
  - label: 'a) przewidywany czas spadku w modelu bez oporu powietrza'
    task: 'h = \frac{1}{2} g t^2'
    steps:
      - eq: 'h = \frac{1}{2} g t^2'
        op: 'Mnożymy obie strony równania przez $2$'
        why: 'Pozbywamy się ułamka $\frac{1}{2}$, aby ułatwić wyizolowanie $t^2$.'
      - eq: '2h = g t^2'
        op: 'Dzielimy obie strony przez $g > 0$'
        why: 'Chcemy wyizolować kwadrat czasu $t^2$ po jednej stronie równania.'
      - eq: 't^2 = \frac{2h}{g}'
        op: 'Wyciągamy pierwiastek kwadratowy (czas ruchu spełnia $t > 0$)'
        why: 'Spośród dwóch rozwiązań równania kwadratowego fizyczny sens ma wyłącznie dodatni czas spadku.'
      - eq: 't = \sqrt{\frac{2h}{g}}'
        op: 'Podstawiamy $h = 10{,}0\ \text{m}$ oraz $g = 9{,}81\ \text{m/s}^2$'
        why: 'Kontrola jednostki: $\sqrt{\frac{\text{m}}{\text{m}/\text{s}^2}} = \sqrt{\text{s}^2} = \text{s}$.'
      - eq: 't = \sqrt{\frac{2 \cdot 10{,}0\ \text{m}}{9{,}81\ \text{m/s}^2}}'
        op: 'Mnożymy w liczniku ($2 \cdot 10{,}0 = 20{,}0$) i dzielimy przez $9{,}81$'
        why: 'Iloraz $20{,}0 : 9{,}81 \approx 2{,}0387$; w kroku pośrednim zachowujemy cztery cyfry znaczące przed wyciągnięciem pierwiastka.'
      - eq: 't \approx \sqrt{2{,}0387\ \text{s}^2}'
        op: 'Wyciągamy pierwiastek kwadratowy i zaokrąglamy do $3$ cyfr znaczących'
        why: 'Pierwiastek z $2{,}0387$ wynosi około $1{,}4278$, co po zaokrągleniu do $3$ cyfr znaczących (zgodnych z $10{,}0\ \text{m}$ i $9{,}81\ \text{m/s}^2$) daje $1{,}43\ \text{s}$.'
    final: 't \approx 1{,}43\ \text{s}'
  - label: 'b) analiza tez oraz czynników istotnych i nieistotnych'
    steps:
      - text: '**Główne tezy notatki:** w powietrzu dwa ciała puszczone z tej samej wysokości mogą spadać w bardzo różnym czasie (kula w $1{,}43\ \text{s}$, filtr w $4{,}8\ \text{s}$), mimo że oba rozpoczynają ruch bez prędkości początkowej.'
      - text: '**Dla kuli do kręgli:** czynnikiem istotnym jest siła grawitacji; siła oporu powietrza oraz siła wyporu powietrza są na tej wysokości **nieistotne** (małe wobec ciężaru kuli). Model spadku swobodnego przewiduje $1{,}43\ \text{s}$ – pełna zgodność z pomiarem.'
      - text: '**Dla papierowego filtru do kawy:** przy małej masie i dużej powierzchni czołowej **siła oporu powietrza staje się czynnikiem istotnym** (porównywalnym z ciężarem filtru), dlatego model bez oporu powietrza przekracza granice swojej stosowalności i daje wynik przeszło trzykrotnie za krótki.'
    final: '\begin{gathered} t_{\text{model}} = 1{,}43\ \text{s} \approx t_1 \\ t_{\text{model}} \ll t_2 \end{gathered}'
result: 'Model spadku swobodnego bez oporu powietrza doskonale opisuje ruch kuli do kręgli z wysokości $10\ \text{m}$, ale nie może być stosowany do papierowego filtru, dla którego konieczne jest uwzględnienie oporu powietrza.'
```

## Sprawdź się

```quiz
title: Sprawdź się – wykresy, nachylenie, linearyzacja i modele
questions:
  - question: 'Kiedy wykres zależności wielkości $y$ od wielkości $x$ przedstawia **proporcjonalność prostą**?'
    options:
      - text: 'Gdy wykres jest dowolną linią prostą o dodatnim nachyleniu.'
        feedback: 'Prosta $y = 2x + 5$ ma dodatnie nachylenie, ale nie jest proporcjonalnością prostą – podwojenie $x$ nie powoduje podwojenia $y$.'
      - text: 'Gdy wykres jest dowolną krzywą rosnącą przechodzącą przez punkt $(0,\; 0)$.'
        feedback: 'Parabola $y = x^2$ przechodzi przez $(0,\; 0)$ i jest rosnąca dla $x \ge 0$, ale nie jest prostą – przy podwojeniu $x$ wartość $y$ rośnie czterokrotnie, a nie dwukrotnie.'
      - text: 'Gdy wykres jest linią prostą przechodzącą przez początek układu współrzędnych $(0,\; 0)$.'
        correct: true
      - text: 'Gdy kolejne punkty pomiarowe połączone łamaną tworzą wykres rosnący.'
        feedback: 'Punktów pomiarowych nie łączymy łamaną, a sama monotoniczność (wzrost) nie wystarcza do proporcjonalności prostej.'
    explanation: |
      Proporcjonalność prosta ma wzór $y = a \cdot x$ ($a \neq 0$), czyli wyraz wolny wynosi $b = 0$. Jej wykresem jest linia prosta przechodząca przez początek układu współrzędnych $(0,\; 0)$.
  - question: 'Dlaczego podczas wyznaczania nachylenia prostej trendu wybieramy dwa szeroko rozstawione punkty leżące na samej prostej, a nie dwa sąsiednie punkty pomiarowe z tabeli?'
    options:
      - text: 'Ponieważ prosta trendu uśrednia losowe odchylenia wszystkich pomiarów, a duży odstęp między punktami zmniejsza względny błąd odczytu z siatki wykresu.'
        correct: true
      - text: 'Ponieważ punkty pomiarowe z tabeli nigdy nie leżą dokładnie w układzie współrzędnych.'
        feedback: 'Punkty pomiarowe jak najbardziej leżą w układzie współrzędnych, lecz każdy pojedynczy pomiar ma indywidualny rozrzut losowy.'
      - text: 'Ponieważ wzór $a = \frac{y_2 - y_1}{x_2 - x_1}$ wolno stosować wyłącznie do liczb całkowitych.'
        feedback: 'Wzór na współczynnik kierunkowy działa dla dowolnych liczb rzeczywistych – chodzi o dokładność statystyczną i odczytową.'
      - text: 'Ponieważ sąsiednie punkty pomiarowe mają różne jednostki na osiach.'
        feedback: 'Wszystkie punkty na tym samym wykresie wyrażone są w tych samych jednostkach przypisanych do osi.'
    explanation: |
      Prosta trendu korzysta z całej serii pomiarowej naraz, częściowo znosząc przypadkowe błędy w górę i w dół. Wybór dwóch szeroko rozstawionych punktów leżących na tej prostej dodatkowo minimalizuje wpływ niedokładności odczytu współrzędnych z kratki.
  - question: 'Na wykresie zależności siły rozciągającej sprężynę od jej wydłużenia $F(x)$ oś pionową wyskalowano w niutonach ($\text{N}$), a oś poziomą w centymetrach ($\text{cm}$). Nachylenie dopasowanej prostej odczytane w tych jednostkach wynosi $a = 0{,}40\ \text{N/cm}$. Ile wynosi współczynnik sprężystości $k$ w jednostce układu SI ($\text{N/m}$)?'
    options:
      - text: '$0{,}0040\ \text{N/m}$'
        feedback: 'Nastąpiło podzielenie przez $100$ zamiast pomnożenia przez $100$. Jeśli na rozciągnięcie sprężyny o $1\ \text{cm}$ potrzeba $0{,}40\ \text{N}$, to na rozciągnięcie o $100\ \text{cm}$ ($1\ \text{m}$) potrzeba stu razy większej siły!'
      - text: '$0{,}40\ \text{N/m}$'
        feedback: 'Nie wolno przepisywać samej liczby bez przeliczenia jednostki z mianownika ($\text{cm} \to \text{m}$).'
      - text: '$4{,}0\ \text{N/m}$'
        feedback: 'Jeden metr to $100\ \text{cm}$, a nie $10\ \text{cm}$ – pominięto jedno zero przy zamianie centymetrów na metry.'
      - text: '$40\ \text{N/m}$'
        correct: true
    explanation: |
      Zamieniamy centymetr w mianowniku na metr ($1\ \text{cm} = 0{,}01\ \text{m}$):

      $$
      k = 0{,}40\ \frac{\text{N}}{\text{cm}} = \frac{0{,}40\ \text{N}}{0{,}01\ \text{m}} = 40\ \frac{\text{N}}{\text{m}}
      $$
  - question: 'W badaniu energii kinetycznej wózka o stałej masie $m$ obowiązuje wzór $E_k = \frac{1}{2} m v^2$. Jakie wielkości należy odłożyć na osiach wykresu, aby zlinearyzować tę zależność i odczytać połowę masy $\frac{1}{2}m$ jako nachylenie prostej?'
    options:
      - text: '$E_k$ na osi pionowej oraz $v$ na osi poziomej'
        feedback: 'Wykres $E_k(v)$ jest parabolą, a nie linią prostą – jego nachylenie zmienia się w każdym punkcie.'
      - text: '$E_k$ na osi pionowej oraz $v^2$ na osi poziomej'
        correct: true
      - text: '$E_k^2$ na osi pionowej oraz $v$ na osi poziomej'
        feedback: 'Wtedy $E_k^2 = \frac{1}{4} m^2 v^4$, co nadal jest krzywą czwartego stopnia, a nie prostą.'
      - text: '$v$ na osi pionowej oraz $E_k$ na osi poziomej'
        feedback: 'Zależność $v = \sqrt{\frac{2E_k}{m}}$ jest krzywą pierwiastkową, a nie prostą.'
    explanation: |
      Zapisujemy wzór jako $E_k = \left(\frac{1}{2} m\right) \cdot v^2$. Po wprowadzeniu zmiennej $X = v^2$ (w jednostce $\text{m}^2/\text{s}^2$) na osi poziomej oraz $Y = E_k$ (w dżulach) na osi pionowej otrzymujemy prostą przez $(0,\; 0)$ o stałym nachyleniu $a = \frac{1}{2}m$ (w kilogramach).
  - question: 'Które zdanie najtrafniej opisuje rolę modelu fizycznego w badaniu przyrody?'
    options:
      - text: 'Dobry model fizyczny musi uwzględniać wszystkie istniejące we Wszechświecie oddziaływania na badane ciało.'
        feedback: 'Uwzględnianie pomijalnie małych efektów czyni obliczenia niewykonalnymi, nie poprawiając użyteczności modelu.'
      - text: 'Model fizyczny raz sformułowany obowiązuje bez żadnych ograniczeń w każdych warunkach.'
        feedback: 'Każdy model ma określone granice stosowalności – poza nimi pominięte czynniki stają się istotne.'
      - text: 'Model fizyczny świadomie pomija czynniki nieistotne w danych warunkach, aby opisać zjawisko matematycznie, a jego granice stosowalności sprawdzamy doświadczeniem.'
        correct: true
      - text: 'Modele fizyczne zastępują pomiary i sprawiają, że doświadczenia stają się niepotrzebne.'
        feedback: 'W fizyce to doświadczenie zawsze rozstrzyga, czy dany model poprawnie opisuje rzeczywistość.'
    explanation: |
      Istotą modelowania fizycznego jest wyodrębnienie czynników istotnych, jasne zapisanie założeń upraszczających i ciągła weryfikacja przewidywań modelu za pomocą doświadczeń.
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Poprawny wykres fizyczny** ma zmienną niezależną na osi poziomej, zależną na osi pionowej, czytelne podpisy z jednostkami, równomiernie wyskalowane osie oraz punkty pomiarowe zaznaczone wraz z odcinkami niepewności $\pm\Delta x$ i $\pm\Delta y$.
  - **Proporcjonalność prosta** $y = a \cdot x$ daje na wykresie prostą przechodzącą przez punkt $(0,\; 0)$; funkcja liniowa z $b \neq 0$ nie jest proporcjonalnością prostą.
  - **Prosta trendu** (nigdy łamana!) uśrednia przypadkowy rozrzut wszystkich pomiarów; jej nachylenie $a = \frac{y_2 - y_1}{x_2 - x_1}$ wyznaczamy z dwóch szeroko rozstawionych punktów leżących na samej prostej i zawsze podajemy **wraz z jednostką** $\frac{[y]}{[x]}$.
  - **Linearyzacja** (np. wykres $h$ od $t^2$ albo $T^2$ od $l$) zamienia krzywą w linię prostą i pozwala łatwo wyznaczyć stałe fizyczne (takie jak $g$) z jej nachylenia.
  - **Model fizyczny** zachowuje czynniki istotne i pomija nieistotne w obrębie wyraźnie określonych granic stosowalności, które weryfikujemy doświadczeniem.
```
