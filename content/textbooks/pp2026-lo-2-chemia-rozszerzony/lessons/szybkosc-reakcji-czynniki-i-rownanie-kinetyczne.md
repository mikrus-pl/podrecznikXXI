---
title: "Szybkość reakcji chemicznej, czynniki kinetyczne i równanie kinetyczne"
requirements: ["IV.1", "IV.2", "IV.3"]
minutes: 50
status: recenzja
goals:
  - zdefiniujesz i obliczysz szybkość średnią reakcji na podstawie zmiany stężenia substratu lub produktu w czasie,
  - wyjaśnisz na gruncie teorii zderzeń skutecznych wpływ stężenia, ciśnienia, rozdrobnienia, temperatury i katalizatora na szybkość reakcji,
  - zaprojektujesz doświadczenia badające wpływ wybranych czynników na szybkość reakcji chemicznej,
  - wyznaczysz z danych doświadczalnych rząd reakcji względem każdego substratu, równanie kinetyczne oraz stałą szybkości k.
keywords: [szybkość reakcji, kinetyka chemiczna, teoria zderzeń skutecznych, katalizator, rząd reakcji, równanie kinetyczne, stała szybkości]
---

## Wybuch w ułamku sekundy czy rdza po latach?

Mieszanina wodoru z tlenem po zbliżeniu iskry reaguje w ciągu milisekund z ogłuszającym hukiem. Żelazna poręcz wystawiona na wilgotne powietrze utlenia się do rdzy całymi latami, a nadtlenek wodoru w aptecznej butelce rozkłada się tak wolno, że woda utleniona zachowuje przydatność przez wiele miesięcy – ale wystarczy wsypać do niej szczyptę czarnego proszku $\text{MnO}_2$, aby ciecz w sekundę zawrzała od pęcherzyków tlenu.

Równanie stechiometryczne mówi **co** reaguje i w jakich proporcjach, ale nie odpowiada na pytanie **jak szybko**. Tą częścią chemii zajmuje się **kinetyka chemiczna**.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli któreś z tych zagadnień wymaga odświeżenia, otwórz odpowiednią kartę.
tabs:
  - label: Równanie reakcji i katalizator
    text: 'Katalizator przyspiesza reakcję chemiczną, uczestnicząc w niej przejściowo, ale po jej zakończeniu pozostaje niezużyty – jego wzór zapisujemy nad strzałką równania.'
    link: /lekcja/pp2025-sp-7-chemia/odczytywanie-rownan-i-katalizator
    linkLabel: Wróć do lekcji o równaniach i katalizatorze
  - label: Stechiometria i proporcje molowe
    text: 'Współczynniki stechiometryczne w równaniu reakcji określają stosunek liczby moli (a przy stałej objętości – również stosunek zmian stężeń molowych) zużywanych substratów i powstających produktów.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: Przypomnij sobie obliczenia stechiometryczne
  - label: Aktywność metali wobec kwasów
    text: 'Metale leżące w szeregu elektrochemicznym przed wodorem (np. $\text{Mg}$, $\text{Zn}$) reagują z rozcieńczonym kwasem solnym z wydzieleniem gazowego wodoru $\text{H}_2$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-aktywnosc-metali-i-szereg
    linkLabel: Wróć do lekcji o metalach w kwasie
```

## Szybkość średnia reakcji chemicznej

Podczas przebiegu reakcji chemicznej w zamkniętym układzie o stałej objętości stężenie molowe substratów maleje, a stężenie molowe produktów rośnie. Miarą tempa przemiany jest **szybkość średnia reakcji** w przedziale czasu $\Delta t = t_2 - t_1$.

```callout
kind: definicja
title: Szybkość średnia reakcji chemicznej
text: |
  **Szybkość średnia** zużywania substratu lub tworzenia produktu w przedziale czasu $\Delta t$ to iloraz zmiany stężenia molowego tego reagenta i czasu trwania tej zmiany:

  $$
  v_{\text{sub}} = -\frac{\Delta c_{\text{sub}}}{\Delta t} = -\frac{c_2 - c_1}{t_2 - t_1}
  $$

  $$
  v_{\text{prod}} = +\frac{\Delta c_{\text{prod}}}{\Delta t} = \frac{c_2 - c_1}{t_2 - t_1}
  $$

  Podstawową jednostką szybkości reakcji jest $\frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}$ (zapisywane też jako $\text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$); spotyka się także $\text{mol}\cdot\text{dm}^{-3}\cdot\text{min}^{-1}$.
```

Znak minus przed ułamkiem dla substratu nie oznacza, że szybkość jest ujemna – wręcz przeciwnie. Ponieważ substratu ubywa ($c_2 < c_1$), różnica $\Delta c_{\text{sub}} = c_2 - c_1$ jest ujemna, więc dopisanie minusa sprawia, że szybkość reakcji jest zawsze **liczbą dodatnią** ($v > 0$).

### Szybkość a współczynniki stechiometryczne

Dla ogólnej reakcji przebiegającej w stałej objętości:

$$
a\,\text{A} + b\,\text{B} \longrightarrow c\,\text{C} + d\,\text{D}
$$

zmiany stężeń poszczególnych reagentów w tym samym czasie $\Delta t$ są proporcjonalne do współczynników stechiometrycznych. Jeżeli zdefiniujemy jedną wspólną **szybkość reakcji** $v$ odniesioną do całego równania, zachodzi zależność:

$$
v = -\frac{1}{a}\,\frac{\Delta c_{\text{A}}}{\Delta t} = -\frac{1}{b}\,\frac{\Delta c_{\text{B}}}{\Delta t} = +\frac{1}{c}\,\frac{\Delta c_{\text{C}}}{\Delta t} = +\frac{1}{d}\,\frac{\Delta c_{\text{D}}}{\Delta t}
$$

Stąd szybkość zużywania konkretnego substratu (np. $v_{\text{B}} = -\frac{\Delta c_{\text{B}}}{\Delta t}$) może różnić się od szybkości tworzenia produktu (np. $v_{\text{C}} = \frac{\Delta c_{\text{C}}}{\Delta t}$), jeśli współczynniki $b$ i $c$ są różne. Na maturze zawsze czytaj uważnie, czy zadanie pyta o szybkość względem **konkretnego reagenta**, czy o szybkość odniesioną do równania.

```callout
kind: wskazowka
title: Dlaczego mówimy o szybkości średniej?
text: |
  W typowej reakcji szybkość **nie jest stała w czasie** – jest największa na początku, gdy stężenie substratów jest najwyższe, a następnie maleje w miarę ich zużywania (wykres $c_{\text{sub}}(t)$ jest krzywą opadającą coraz łagodniej). Dlatego iloraz $-\frac{\Delta c}{\Delta t}$ daje wartość uśrednioną dla wybranego przedziału $\Delta t$.
```

```derivation
title: 'Przykład 1 – szybkość średnia i przeliczanie ze stechiometrii'
intro: 'W reaktorze o stałej objętości zachodzi synteza amoniaku: $\text{N}_2\text{(g)} + 3\text{H}_2\text{(g)} \rightarrow 2\text{NH}_3\text{(g)}$. W ciągu $60\ \text{s}$ stężenie azotu zmalało z $0{,}80\ \frac{\text{mol}}{\text{dm}^3}$ do $0{,}50\ \frac{\text{mol}}{\text{dm}^3}$. Oblicz średnią szybkość zużywania $\text{N}_2$, zużywania $\text{H}_2$ oraz powstawania $\text{NH}_3$.'
steps:
  - label: 'Krok 1 – Zmiana stężenia azotu'
    eq: '\Delta c_{\text{N}_2} = 0{,}50\ \frac{\text{mol}}{\text{dm}^3} - 0{,}80\ \frac{\text{mol}}{\text{dm}^3} = -0{,}30\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Obliczamy średnią szybkość zużywania $\text{N}_2$'
  - label: 'Krok 2 – Szybkość zużywania azotu'
    eq: 'v_{\text{N}_2} = -\frac{\Delta c_{\text{N}_2}}{\Delta t} = -\frac{-0{,}30\ \frac{\text{mol}}{\text{dm}^3}}{60\ \text{s}} = 0{,}0050\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
    op: 'Korzystamy ze stosunku molowego $\text{N}_2 : \text{H}_2 : \text{NH}_3 = 1 : 3 : 2$'
    why: 'Na każdy $1\ \text{mol}$ zużytego $\text{N}_2$ w tym samym czasie ubywają $3\ \text{mole}$ $\text{H}_2$ i powstają $2\ \text{mole}$ $\text{NH}_3$.'
  - label: 'Krok 3 – Szybkość zużywania wodoru'
    eq: 'v_{\text{H}_2} = 3 \cdot v_{\text{N}_2} = 3 \cdot 0{,}0050\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}} = 0{,}015\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
    op: 'Analogicznie wyznaczamy szybkość powstawania amoniaku'
  - label: 'Krok 4 – Szybkość tworzenia amoniaku'
    eq: 'v_{\text{NH}_3} = 2 \cdot v_{\text{N}_2} = 2 \cdot 0{,}0050\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}} = 0{,}010\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
final: 'v_{\text{N}_2} = 5{,}0 \cdot 10^{-3}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}},\quad v_{\text{H}_2} = 1{,}5 \cdot 10^{-2}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}},\quad v_{\text{NH}_3} = 1{,}0 \cdot 10^{-2}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
result: 'Wspólna szybkość reakcji odniesiona do równania wynosi $v = 5{,}0 \cdot 10^{-3}\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$, ponieważ współczynnik przy $\text{N}_2$ jest równy $1$.'
```

## Teoria zderzeń skutecznych i czynniki wpływające na szybkość reakcji

Aby między drobinami substratów zaszła reakcja chemiczna, muszą się one ze sobą zderzyć. Jednak tylko niewielki ułamek wszystkich zderzeń prowadzi do rozerwania starych wiązań i utworzenia nowych. Takie zderzenie nazywamy **zderzeniem skutecznym (efektywnym)**.

```callout
kind: zapamietaj
title: Dwa warunki zderzenia skutecznego
text: |
  Zderzenie drobin substratów kończy się reakcją tylko wtedy, gdy spełnione są jednocześnie dwa warunki:
  1. **Warunek energetyczny:** łączna energia kinetyczna zderzających się drobin jest nie mniejsza od **energii aktywacji ($E_a$)** danej reakcji.
  2. **Warunek przestrzenny (steryczny):** drobiny zderzają się we **właściwej orientacji przestrzennej**, umożliwiającej zbliżenie odpowiednich atomów.
```

Zobacz w poniższej scenie, jak zmiana temperatury wpływa jednocześnie na częstość zderzeń i na udział drobin posiadających energię co najmniej równą $E_a$.

```scene
model: chemia/szybkosc-reakcji-zderzenia
title: Temperatura a zderzenia skuteczne drobin
caption: 'Wybierz temperaturę wody, naciśnij **Start** i porównaj czasy zaniku tabletki. Czasy pochodzą z przykładowych pomiarów, czas w animacji biegnie szybciej. W powiększeniu różnice prędkości drobin są uwypuklone, a drobiny nie są w skali.'
height: 460
params: { doswiadczenie: temperatura }
controls:
  - id: temperatura
    label: Temperatura wody
    type: choice
    options: [{ value: 10, label: "10 °C" }, { value: 20, label: "20 °C" }, { value: 40, label: "40 °C" }, { value: 60, label: "60 °C" }]
    value: 20
steps:
  - title: Zderzenie skuteczne
    text: 'Drobiny uderzają w powierzchnię tabletki. Reakcja zachodzi tylko wtedy, gdy zderzenie ma **energię co najmniej równą $E_a$** – takie drobiny mają limonkową obwódkę. Naciśnij **Start**: błysk to zderzenie skuteczne, szary pierścień – odbicie bez reakcji.'
    focus: zderzenia
    state: { temperatura: 20 }
  - title: 'Zimna woda: 10 °C'
    text: 'W niższej temperaturze drobiny poruszają się wolniej i tylko nieliczne przekraczają barierę aktywacji (w modelu 1 na 12). Skutecznych zderzeń w jednostce czasu jest mało, więc czas zaniku wynosi $120\ \text{s}$.'
    state: { temperatura: 10 }
  - title: 'Ciepła woda: 60 °C'
    text: 'W $60\ ^\circ\text{C}$ rośnie średnia energia kinetyczna drobin – aż 10 na 12 ma energię wystarczającą do reakcji. Tabletka znika w $12\ \text{s}$, czyli $10$ razy szybciej niż w $10\ ^\circ\text{C}$.'
    state: { temperatura: 60 }
  - title: Cztery próby na jednym wykresie
    text: 'Szare krzywe ilustrują przebieg prób: $120$, $62$, $25$ i $12\ \text{s}$. Im bardziej stroma krzywa zaniku substratu, tym większa szybkość reakcji.'
    focus: wykres
    state: { temperatura: 60, wszystkie: true }
  - title: Twoja kolej
    text: 'Przełączaj temperaturę i uruchamiaj kolejne próby – każda ukończona zostaje na wykresie. Zmienną niezależną jest wyłącznie temperatura; masa tabletki i objętość wody pozostają stałe.'
    state: { temperatura: 20, wszystkie: false }
parts:
  - id: warunki
    name: Reakcja i zmienne kontrolne
    text: 'Tabletka musująca w $150\ \text{cm}^3$ wody. W każdej próbie zmieniamy wyłącznie temperaturę wody.'
  - id: drobiny
    name: Drobiny w roztworze
    text: 'Fioletowe kółka w powiększeniu. W wyższej temperaturze rośnie ich średnia prędkość i energia kinetyczna.'
  - id: energia
    name: Drobiny o energii $\ge E_a$
    text: 'Obwódka oznacza drobinę zdolną do zderzenia skutecznego. Wzrost temperatury gwałtownie zwiększa udział takich drobin.'
  - id: powierzchnia
    name: Powierzchnia kontaktu
    text: 'Granica faz ciało stałe–ciecz, na której dochodzi do zderzeń.'
  - id: zderzenia
    name: Zderzenia skuteczne i nieskuteczne
    text: 'Błysk – zderzenie skuteczne z wydzieleniem gazu. Szary pierścień – zderzenie nieskuteczne.'
  - id: kolba
    name: Zlewka z tabletką
    text: 'Pęcherzyki to tlenek węgla(IV). Czas mierzymy do całkowitego przereagowania tabletki.'
  - id: stoper
    name: Stoper
    text: 'Mierzy czas trwania przemiany. W animacji czas biegnie w przyspieszeniu.'
  - id: wykres
    name: Wykres kinetyczny
    text: 'Pokazuje ubytek substratu w czasie – krótszy czas zaniku oznacza większą szybkość reakcji.'
  - id: wynik
    name: Wynik pomiaru
    text: 'Czas całkowitego zaniku tabletki w danej temperaturze.'
```

### Pięć głównych czynników kinetycznych

Wszystkie czynniki przyspieszające reakcję działają przez zwiększenie liczby zderzeń skutecznych w jednostce objętości i jednostce czasu:

| Czynnik | Kierunek zmiany przyspieszający reakcję | Wyjaśnienie na gruncie teorii zderzeń |
| --- | --- | --- |
| **Stężenie substratów** (w roztworze lub fazie gazowej) | wzrost stężenia molowego | Więcej drobin substratów w tej samej objętości oznacza częstsze zderzenia, a więc więcej zderzeń skutecznych w $1\ \text{s}$. |
| **Ciśnienie** (dotyczy **wyłącznie** reakcji z udziałem gazów) | wzrost ciśnienia (zmniejszenie objętości w stałej $T$) | Z równania Clapeyrona $c = \frac{n}{V} = \frac{p}{RT}$: wzrost ciśnienia gazu w stałej temperaturze jest równoważny wzrostowi jego stężenia molowego. |
| **Stopień rozdrobnienia** (dotyczy ciał stałych w układach heterogenicznych) | rozdrobnienie ciała stałego (np. pył zamiast granulek) | Reakcja zachodzi na granicy faz; rozdrobnienie wielokrotnie zwiększa powierzchnię kontaktu substratów. |
| **Temperatura** | wzrost temperatury | Drobiny poruszają się szybciej, ale **decydujący** jest gwałtowny wzrost ułamka drobin o energii kinetycznej $\ge E_a$. Przybliżona **reguła van 't Hoffa**: wzrost $T$ o $10\ \text{K}$ przyspiesza wiele reakcji $2$–$4$ razy. |
| **Katalizator** | dodanie katalizatora | Otwiera alternatywny mechanizm reakcji o **niższej energii aktywacji $E_a$**, dzięki czemu znacznie większa część zderzeń staje się skuteczna. Sam katalizator nie zużywa się trwale. |

Substancję spowalniającą reakcję (np. przez blokowanie centrów aktywnych lub przerywanie mechanizmu łańcuchowego) nazywamy **inhibitorem** (przykładem są przeciwutleniacze dodawane do żywności i paliw).

Rozróżniamy **katalizę homogeniczną** (katalizator i substraty tworzą jedną fazę, np. roztwór wodny jonów $\text{H}^+$ w hydrolizie estrów albo tlenki azotu w fazie gazowej) oraz **katalizę heterogeniczną** (katalizator znajduje się w innej fazie niż substraty, np. stały $\text{MnO}_2$ w wodnym roztworze $\text{H}_2\text{O}_2$ lub stała platyna w katalizatorze samochodowym).

## Obowiązkowe doświadczenia w pracowni chemicznej

Projektując na maturze doświadczenie badające wpływ wybranego czynnika na szybkość reakcji, musisz ściśle pilnować **zasady jednej zmiennej**: między probówkami zmienia się wyłącznie badany czynnik (**zmienna niezależna**), a wszystkie pozostałe warunki (**zmienne kontrolne**: objętość i stężenie drugiego substratu, temperatura, masa ciała stałego) muszą pozostać identyczne.

### Doświadczenie 1: Wpływ katalizatora na rozkład nadtlenku wodoru

- **Zestaw:** Dwie probówki z jednakową objętością ($5\ \text{cm}^3$) roztworu $\text{H}_2\text{O}_2$ o tym samym stężeniu (np. $3\%$ lub $10\%$) w tej samej temperaturze. Do probówki **1** (próba kontrolna) nie dodajemy nic; do probówki **2** (próba badawcza) wsypujemy na końcu szpatułki tlenek manganu(IV) $\text{MnO}_2$.
- **Obserwacje:** W probówce 1 nie widać zauważalnych zmian (rozkład biegnie skrajnie wolno). W probówce 2 następuje natychmiastowe, burzliwe wydzielanie bezbarwnego gazu i rozgrzanie probówki; zbliżenie tlącego się łuczywka do wylotu probówki powoduje jego rozżarzenie (potwierdzenie obecności $\text{O}_2$). Na dnie pozostaje czarny osad $\text{MnO}_2$.
- **Równanie reakcji i wniosek:**

$$
2\text{H}_2\text{O}_2\text{(aq)} \xrightarrow{\text{MnO}_2} 2\text{H}_2\text{O(c)} + \text{O}_2\text{(g)}\uparrow
$$

Tlenek manganu(IV) jest **katalizatorem heterogenicznym**, który wielokrotnie przyspiesza rozkład nadtlenku wodoru i nie ulega trwałemu zużyciu.

### Doświadczenie 2: Wpływ stężenia, rozdrobnienia i temperatury na reakcję Zn lub CaCO₃ z HCl(aq)

Reakcje modelowe z łatwo mierzalnym wydzielaniem gazu:

$$
\text{Zn(s)} + 2\text{HCl(aq)} \longrightarrow \text{ZnCl}_2\text{(aq)} + \text{H}_2\text{(g)}\uparrow
$$

$$
\text{CaCO}_3\text{(s)} + 2\text{HCl(aq)} \longrightarrow \text{CaCl}_2\text{(aq)} + \text{H}_2\text{O(c)} + \text{CO}_2\text{(g)}\uparrow
$$

- **Badanie wpływu stężenia:** do dwóch probówek z równą masą jednakowo rozdrobnionego $\text{Zn}$ (lub $\text{CaCO}_3$) wlewamy po $5\ \text{cm}^3$ roztworu $\text{HCl}$ o tej samej temperaturze, lecz różnym stężeniu: $0{,}5\ \text{mol/dm}^3$ (probówka 1) i $2{,}0\ \text{mol/dm}^3$ (probówka 2). W probówce 2 gaz wydziela się znacznie intensywniej, a ciało stałe znika szybciej.
- **Badanie wpływu stopnia rozdrobnienia:** do probówki 1 wrzucamy $0{,}5\ \text{g}$ marmuru ($\text{CaCO}_3$) w jednym kawałku (lub granulkę $\text{Zn}$), a do probówki 2 – $0{,}5\ \text{g}$ sproszkowanego $\text{CaCO}_3$ (lub pyłu cynkowego); do obu wlewamy po $5\ \text{cm}^3$ tego samego kwasu solnego w tej samej temperaturze. W probówce z proszkiem reakcja jest nieporównywalnie gwałtowniejsza.
- **Badanie wpływu temperatury:** dwie identyczne porcje $\text{Zn}$ (lub $\text{CaCO}_3$) zalewamy równymi objętościami tego samego roztworu $\text{HCl}$ – jedną schłodzoną w łaźni lodowej ($5\,^\circ\text{C}$), drugą ogrzaną w łaźni wodnej ($50\,^\circ\text{C}$). W wyższej temperaturze czas całkowitego roztworzenia ciała stałego jest znacznie krótszy.

## Równanie kinetyczne i rząd reakcji

Zależność szybkości reakcji od stężeń substratów wyraża ilościowo **równanie kinetyczne**. Dla reakcji z udziałem substratów $\text{A}$ i $\text{B}$ ma ono postać:

$$
v = k \cdot c_{\text{A}}^a \cdot c_{\text{B}}^b
$$

gdzie:
- $k$ – **stała szybkości reakcji** (zależy od rodzaju reakcji, **temperatury** i obecności **katalizatora**; **nie zależy od stężeń substratów**),
- $a$ – **rząd reakcji względem substratu $\text{A}$**,
- $b$ – **rząd reakcji względem substratu $\text{B}$**,
- $n = a + b$ – **całkowity rząd reakcji**.

```callout
kind: uwaga
title: Najczęstsza pułapka maturalna – wykładniki a współczynniki
text: |
  Wykładników $a$ i $b$ w równaniu kinetycznym **NIE wolno automatycznie odczytywać ze współczynników stechiometrycznych** równania reakcji! Większość reakcji przebiega wieloetapowo, a o szybkości całego procesu decyduje etap najwolniejszy. Równanie kinetyczne wyznacza się **wyłącznie doświadczalnie** (chyba że treść zadania wyraźnie informuje, że reakcja jest **elementarna / jednoetapowa**).

  Dodatkowo w równaniu kinetycznym **nie umieszcza się stężeń czystych ciał stałych** – ich stężenie molowe jest stałe i zostaje włączone do wartości $k$.
```

### Jednostka stałej szybkości k

Jednostka stałej $k$ zależy od całkowitego rzędu reakcji $n$, ponieważ lewa strona ($v$) ma zawsze jednostkę $\text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$:

| Całkowity rząd reakcji $n$ | Postać równania kinetycznego | Jednostka stałej $k$ |
| --- | --- | --- |
| $0$ | $v = k$ | $\text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$ |
| $1$ | $v = k \cdot c_{\text{A}}$ | $\text{s}^{-1}$ |
| $2$ | $v = k \cdot c_{\text{A}}^2$ lub $v = k \cdot c_{\text{A}} \cdot c_{\text{B}}$ | $\text{dm}^3\cdot\text{mol}^{-1}\cdot\text{s}^{-1}$ |
| $3$ | $v = k \cdot c_{\text{A}}^2 \cdot c_{\text{B}}$ | $\text{dm}^6\cdot\text{mol}^{-2}\cdot\text{s}^{-1}$ |

### Wyznaczanie rzędu reakcji metodą szybkości początkowych

Aby wyznaczyć $a$ i $b$ z tabeli wyników doświadczalnych, wybieramy dwie próby, w których zmienia się stężenie **tylko jednego substratu**, a stężenia pozostałych są stałe. Jeśli stężenie substratu $\text{A}$ wzrośnie $m$-krotnie, to:
- $v$ bez zmian ($m^0 = 1$) $\Rightarrow$ rząd $a = 0$,
- $v$ rośnie $m$-krotnie ($m^1 = m$) $\Rightarrow$ rząd $a = 1$,
- $v$ rośnie $m^2$-krotnie $\Rightarrow$ rząd $a = 2$.

```derivation
title: 'Przykład 2 – wyznaczanie równania kinetycznego i stałej k z tabeli'
intro: |
  Dla reakcji $2\text{NO(g)} + \text{O}_2\text{(g)} \rightarrow 2\text{NO}_2\text{(g)}$ w stałej temperaturze zmierzono szybkości początkowe w trzech doświadczeniach:
  - Próba 1: $c_{\text{NO}} = 0{,}010\ \text{mol/dm}^3$, $c_{\text{O}_2} = 0{,}010\ \text{mol/dm}^3$, $v_1 = 7{,}0 \cdot 10^{-6}\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$
  - Próba 2: $c_{\text{NO}} = 0{,}020\ \text{mol/dm}^3$, $c_{\text{O}_2} = 0{,}010\ \text{mol/dm}^3$, $v_2 = 2{,}8 \cdot 10^{-5}\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$
  - Próba 3: $c_{\text{NO}} = 0{,}010\ \text{mol/dm}^3$, $c_{\text{O}_2} = 0{,}030\ \text{mol/dm}^3$, $v_3 = 2{,}1 \cdot 10^{-5}\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$

  Wyznacz rząd względem każdego substratu, całkowity rząd reakcji, równanie kinetyczne oraz wartość i jednostkę stałej $k$.
steps:
  - label: 'Krok 1 – Rząd względem NO (porównujemy próby 2 i 1)'
    eq: '\frac{v_2}{v_1} = \frac{k \cdot (0{,}020)^a \cdot (0{,}010)^b}{k \cdot (0{,}010)^a \cdot (0{,}010)^b} = 2^a'
    op: 'Podstawiamy zmierzone wartości szybkości $v_2$ i $v_1$'
    why: 'W próbach 1 i 2 stężenie $\text{O}_2$ jest takie samo, więc skraca się razem ze stałą $k$.'
  - eq: '\frac{2{,}8 \cdot 10^{-5}}{7{,}0 \cdot 10^{-6}} = 4 = 2^a \implies a = 2'
    op: 'Teraz wyznaczamy rząd względem $\text{O}_2$, porównując próby 3 i 1'
  - label: 'Krok 2 – Rząd względem O₂ (porównujemy próby 3 i 1)'
    eq: '\frac{v_3}{v_1} = \frac{k \cdot (0{,}010)^a \cdot (0{,}030)^b}{k \cdot (0{,}010)^a \cdot (0{,}010)^b} = 3^b'
    op: 'Podstawiamy wartości $v_3$ i $v_1$'
  - eq: '\frac{2{,}1 \cdot 10^{-5}}{7{,}0 \cdot 10^{-6}} = 3 = 3^b \implies b = 1'
    op: 'Zapisujemy równanie kinetyczne i całkowity rząd reakcji'
  - label: 'Krok 3 – Równanie kinetyczne i stała k'
    eq: 'v = k \cdot c_{\text{NO}}^2 \cdot c_{\text{O}_2}, \qquad n = a + b = 2 + 1 = 3'
    op: 'Wyznaczamy $k$, podstawiając dane z próby 1 wraz z jednostkami'
  - eq: 'k = \frac{v_1}{c_{\text{NO}}^2 \cdot c_{\text{O}_2}} = \frac{7{,}0 \cdot 10^{-6}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}}{\left(0{,}010\ \frac{\text{mol}}{\text{dm}^3}\right)^2 \cdot 0{,}010\ \frac{\text{mol}}{\text{dm}^3}} = \frac{7{,}0 \cdot 10^{-6}}{1{,}0 \cdot 10^{-6}}\ \frac{\text{dm}^6}{\text{mol}^2 \cdot \text{s}}'
final: 'v = k \cdot c_{\text{NO}}^2 \cdot c_{\text{O}_2}, \qquad k = 7{,}0\ \frac{\text{dm}^6}{\text{mol}^2 \cdot \text{s}}'
result: 'Reakcja jest drugiego rzędu względem $\text{NO}$, pierwszego względem $\text{O}_2$ i trzeciego rzędu w ujęciu całkowitym.'
```

```derivation
title: 'Przykład 3 – wpływ zmiany objętości reaktora na szybkość reakcji gazowej'
intro: 'Reakcja gazowa $\text{A(g)} + \text{B(g)} \rightarrow \text{C(g)}$ ma doświadczalne równanie kinetyczne $v = k \cdot c_{\text{A}}^2 \cdot c_{\text{B}}$. Ile razy zmieni się szybkość początkowa tej reakcji, jeśli w stałej temperaturze objętość reaktora zmniejszymy $3$-krotnie?'
steps:
  - label: 'Krok 1 – Zmiana stężeń molowych gazów'
    eq: 'V_2 = \frac{1}{3}\,V_1 \implies c_{\text{A},2} = 3\,c_{\text{A},1}, \quad c_{\text{B},2} = 3\,c_{\text{B},1}'
    op: 'Podstawiamy nowe stężenia do równania kinetycznego'
    why: 'Dla stałej liczby moli gazu w reaktorze stężenie $c = \frac{n}{V}$ jest odwrotnie proporcjonalne do objętości (i w stałej temperaturze wprost proporcjonalne do ciśnienia).'
  - label: 'Krok 2 – Stosunek szybkości reakcji'
    eq: '\frac{v_2}{v_1} = \frac{k \cdot (3\,c_{\text{A},1})^2 \cdot (3\,c_{\text{B},1})}{k \cdot c_{\text{A},1}^2 \cdot c_{\text{B},1}} = \frac{9 \cdot 3 \cdot k \cdot c_{\text{A},1}^2 \cdot c_{\text{B},1}}{k \cdot c_{\text{A},1}^2 \cdot c_{\text{B},1}} = 27'
final: '\frac{v_2}{v_1} = 27'
result: 'Szybkość reakcji wzrośnie $27$-krotnie (stała $k$ nie zmieniła się, ponieważ temperatura pozostała stała).'
```

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – szybkość rozkładu tlenku azotu(V)'
prompt: 'W reaktorze o stałej objętości zachodzi rozkład: $2\text{N}_2\text{O}_5\text{(g)} \rightarrow 4\text{NO}_2\text{(g)} + \text{O}_2\text{(g)}$. W ciągu pierwszych $200\ \text{s}$ stężenie tlenu wzrosło od $0$ do $0{,}040\ \text{mol/dm}^3$. Oblicz średnią szybkość: a) powstawania $\text{O}_2$, b) powstawania $\text{NO}_2$, c) zużywania $\text{N}_2\text{O}_5$.'
hint: 'Najpierw policz $v_{\text{O}_2} = \frac{\Delta c_{\text{O}_2}}{\Delta t}$, a następnie wykorzystaj stosunek współczynników stechiometrycznych $\text{N}_2\text{O}_5 : \text{NO}_2 : \text{O}_2 = 2 : 4 : 1$.'
parts:
  - label: 'a) Szybkość powstawania tlenu'
    task: 'v_{\text{O}_2} = \frac{\Delta c_{\text{O}_2}}{\Delta t}'
    steps:
      - eq: 'v_{\text{O}_2} = \frac{0{,}040\ \frac{\text{mol}}{\text{dm}^3} - 0}{200\ \text{s}} = 2{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
    final: 'v_{\text{O}_2} = 2{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
  - label: 'b) Szybkość powstawania NO₂'
    task: 'v_{\text{NO}_2} = 4 \cdot v_{\text{O}_2}'
    idea: 'Ze stechiometrii na każdy $1\ \text{mol}$ $\text{O}_2$ powstają $4\ \text{mole}$ $\text{NO}_2$.'
    steps:
      - eq: 'v_{\text{NO}_2} = 4 \cdot 2{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}} = 8{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
    final: 'v_{\text{NO}_2} = 8{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
  - label: 'c) Szybkość zużywania N₂O₅'
    task: 'v_{\text{N}_2\text{O}_5} = 2 \cdot v_{\text{O}_2}'
    idea: 'Na każdy $1\ \text{mol}$ powstałego $\text{O}_2$ ulegają rozkładowi $2\ \text{mole}$ $\text{N}_2\text{O}_5$.'
    steps:
      - eq: 'v_{\text{N}_2\text{O}_5} = 2 \cdot 2{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}} = 4{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
    final: 'v_{\text{N}_2\text{O}_5} = 4{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}'
```

```reveal
title: 'Zadanie 2 – uwaga na rząd zerowy!'
prompt: |
  Dla reakcji $\text{A} + \text{B} \rightarrow \text{C}$ w temperaturze $298\ \text{K}$ uzyskano następujące dane:
  - Pomiar 1: $c_{\text{A}} = 0{,}10\ \text{mol/dm}^3$, $c_{\text{B}} = 0{,}10\ \text{mol/dm}^3$, $v_1 = 4{,}0 \cdot 10^{-4}\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$
  - Pomiar 2: $c_{\text{A}} = 0{,}20\ \text{mol/dm}^3$, $c_{\text{B}} = 0{,}10\ \text{mol/dm}^3$, $v_2 = 8{,}0 \cdot 10^{-4}\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$
  - Pomiar 3: $c_{\text{A}} = 0{,}20\ \text{mol/dm}^3$, $c_{\text{B}} = 0{,}30\ \text{mol/dm}^3$, $v_3 = 8{,}0 \cdot 10^{-4}\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$

  Zapisz równanie kinetyczne tej reakcji oraz oblicz stałą szybkości $k$ wraz z jednostką.
hint: 'Porównaj pomiary 2 i 3 – stężenie B wzrosło $3$-krotnie, a co stało się z szybkością $v$?'
idea: 'Wyznacz osobno wykładnik przy $c_{\text{A}}$ (pomiary 2 i 1) oraz przy $c_{\text{B}}$ (pomiary 3 i 2), a potem wylicz $k$.'
steps:
  - eq: '\frac{v_2}{v_1} = \frac{8{,}0 \cdot 10^{-4}}{4{,}0 \cdot 10^{-4}} = 2 = \left(\frac{0{,}20}{0{,}10}\right)^a = 2^a \implies a = 1'
    op: 'Sprawdzamy wpływ $c_{\text{B}}$ na podstawie pomiarów 3 i 2'
  - eq: '\frac{v_3}{v_2} = \frac{8{,}0 \cdot 10^{-4}}{8{,}0 \cdot 10^{-4}} = 1 = \left(\frac{0{,}30}{0{,}10}\right)^b = 3^b \implies b = 0'
    op: 'Zapisujemy równanie kinetyczne ($c_{\text{B}}^0 = 1$) i obliczamy $k$'
    why: 'Skoro zmiana stężenia B nie wpływa na szybkość reakcji, substrat B nie uczestniczy w najwolniejszym etapie mechanizmu reakcji.'
  - eq: 'v = k \cdot c_{\text{A}}'
    op: 'Podstawiamy dane z pomiaru 1'
  - eq: 'k = \frac{v_1}{c_{\text{A},1}} = \frac{4{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3 \cdot \text{s}}}{0{,}10\ \frac{\text{mol}}{\text{dm}^3}} = 4{,}0 \cdot 10^{-3}\ \text{s}^{-1}'
final: 'v = k \cdot c_{\text{A}}, \qquad k = 4{,}0 \cdot 10^{-3}\ \text{s}^{-1}'
result: 'Reakcja jest pierwszego rzędu względem $\text{A}$, zerowego względem $\text{B}$ i pierwszego rzędu ogólnie.'
```

```reveal
title: 'Zadanie 3 – projektowanie doświadczenia kinetycznego'
prompt: 'Zaprojektuj doświadczenie pozwalające zbadać wpływ stopnia rozdrobnienia węglanu wapnia ($\text{CaCO}_3$) na szybkość jego reakcji z kwasem solnym ($\text{HCl}$). Podaj: zmienną niezależną, zmienną zależną, co najmniej dwie zmienne kontrolne, przewidywane obserwacje oraz równanie zachodzącej reakcji.'
hint: 'Pamiętaj, że w obu probówkach musi znaleźć się identyczna masa $\text{CaCO}_3$ oraz ta sama objętość i stężenie kwasu w tej samej temperaturze.'
answer: |
  - **Zmienna niezależna:** stopień rozdrobnienia $\text{CaCO}_3$ (probówka 1 – jeden kawałek marmuru o masie $1{,}0\ \text{g}$; probówka 2 – $1{,}0\ \text{g}$ sproszkowanego marmuru).
  - **Zmienna zależna:** szybkość wydzielania gazu (np. czas całkowitego przereagowania próbki albo objętość wydzielonego $\text{CO}_2$ w określonym czasie).
  - **Zmienne kontrolne (stałe):** masa $\text{CaCO}_3$ ($1{,}0\ \text{g}$), objętość i stężenie roztworu $\text{HCl}$ (np. po $10\ \text{cm}^3$ roztworu $1{,}0\ \text{mol/dm}^3$), temperatura otoczenia.
  - **Obserwacje:** w probówce ze sproszkowanym $\text{CaCO}_3$ pęcherzyki gazu wydzielają się znacznie burzliwiej, a ciało stałe znika w krótszym czasie niż w probówce z kawałkiem marmuru.
  - **Równanie reakcji:** $\text{CaCO}_3\text{(s)} + 2\text{HCl(aq)} \rightarrow \text{CaCl}_2\text{(aq)} + \text{H}_2\text{O(c)} + \text{CO}_2\text{(g)}\uparrow$.
```

```match
title: Połącz wielkość lub czynnik kinetyczny z jego własnością
task: Dopasuj każdy element z lewej kolumny do poprawnego opisu po prawej.
pairs:
  - left: 'Wzrost temperatury'
    right: 'Gwałtownie zwiększa ułamek drobin o energii kinetycznej $\ge E_a$'
  - left: 'Katalizator'
    right: 'Obniża energię aktywacji, otwierając inną drogę reakcji'
  - left: 'Jednostka $k$ dla reakcji I rzędu'
    right: '$\text{s}^{-1}$'
  - left: 'Jednostka $k$ dla reakcji II rzędu'
    right: '$\text{dm}^3 \cdot \text{mol}^{-1} \cdot \text{s}^{-1}$'
  - left: 'Wzrost ciśnienia gazów w stałej $T$'
    right: 'Zwiększa stężenie molowe substratów gazowych ($c = \frac{p}{RT}$)'
```

## Sprawdź się

```quiz
title: Sprawdź się – kinetyka i równanie kinetyczne
questions:
  - question: 'W reakcji $2\text{A} + \text{B} \rightarrow 3\text{C}$ średnia szybkość zużywania substratu $\text{B}$ w pewnej minucie wyniosła $0{,}020\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$. Ile wynosiła w tym samym czasie średnia szybkość tworzenia produktu $\text{C}$?'
    options:
      - text: '$0{,}060\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$'
        correct: true
      - text: '$0{,}020\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$'
        feedback: 'Współczynniki stechiometryczne $\text{B}$ i $\text{C}$ są różne ($1$ i $3$).'
      - text: '$0{,}040\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$'
        feedback: 'To byłaby szybkość zużywania substratu $\text{A}$, a nie powstawania $\text{C}$.'
      - text: '$0{,}0067\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$'
        feedback: 'Produktu $\text{C}$ powstaje $3$ razy więcej niż ubywa $\text{B}$, więc szybkość mnożymy przez $3$, a nie dzielimy.'
    explanation: 'Z proporcji stechiometrycznej $\text{B} : \text{C} = 1 : 3$ wynika $v_{\text{C}} = 3 \cdot v_{\text{B}} = 3 \cdot 0{,}020 = 0{,}060\ \text{mol}\cdot\text{dm}^{-3}\cdot\text{s}^{-1}$.'

  - question: 'Który czynnik **nie zmienia** wartości stałej szybkości reakcji $k$ dla danej przemiany chemicznej?'
    options:
      - text: 'Wzrost stężenia substratów w stałej temperaturze'
        correct: true
      - text: 'Wzrost temperatury układu'
        feedback: 'Temperatura silnie wpływa na wartość stałej $k$ (ze wzrostem $T$ stała $k$ rośnie).'
      - text: 'Dodanie odpowiedniego katalizatora'
        feedback: 'Katalizator obniża energię aktywacji, co powoduje znaczny wzrost stałej szybkości $k$.'
      - text: 'Zmiana rozpuszczalnika (środowiska reakcji)'
        feedback: 'Rozpuszczalnik może stabilizować stan przejściowy i zmieniać barierę $E_a$, a tym samym wartość $k$.'
    explanation: 'Wzrost stężenia zwiększa szybkość reakcji $v = k \cdot c_{\text{A}}^a \cdot c_{\text{B}}^b$ przez wzrost czynnika stężeniowego, natomiast sama stała $k$ zależy wyłącznie od natury reakcji, temperatury i katalizatora.'

  - question: 'Dla pewnej reakcji $2\text{X(g)} + \text{Y(g)} \rightarrow \text{Z(g)}$ wyznaczono doświadczalnie równanie kinetyczne $v = k \cdot c_{\text{X}} \cdot c_{\text{Y}}^2$. Jak zmieni się szybkość reakcji, jeśli podwoimy stężenie $\text{X}$ i jednocześnie dwukrotnie zmniejszymy stężenie $\text{Y}$?'
    options:
      - text: 'Zmaleje $2$-krotnie'
        correct: true
      - text: 'Wzrośnie $2$-krotnie'
        feedback: 'Sprawdź wykładniki: przy $c_{\text{X}}$ jest $1$, a przy $c_{\text{Y}}$ jest $2$, więc czynnik wynosi $2^1 \cdot (\frac{1}{2})^2$.'
      - text: 'Nie zmieni się'
        feedback: 'Nie zmieniłaby się tylko wtedy, gdyby wykładniki przy obu substratach były równe.'
      - text: 'Zmaleje $4$-krotnie'
        feedback: 'Pamiętaj o podwojeniu $c_{\text{X}}$, które częściowo kompensuje $4$-krotny spadek wynikający z $c_{\text{Y}}^2$.'
    explanation: '$\frac{v_2}{v_1} = 2^1 \cdot \left(\frac{1}{2}\right)^2 = 2 \cdot \frac{1}{4} = \frac{1}{2}$, czyli szybkość zmaleje $2$-krotnie.'

  - question: 'Dlaczego w doświadczeniu z rozkładem $\text{H}_2\text{O}_2$ wobec $\text{MnO}_2$ przygotowuje się również probówkę z samym roztworem $\text{H}_2\text{O}_2$ bez dodatku $\text{MnO}_2$?'
    options:
      - text: 'Stanowi ona próbę kontrolną, która pozwala ocenić tempo rozkładu bez katalizatora i przypisać obserwowane przyspieszenie działaniu $\text{MnO}_2$'
        correct: true
      - text: 'Bez próby kontrolnej tlenek manganu(IV) nie rozpocząłby reakcji'
        feedback: 'Reakcja w probówce badawczej przebiega niezależnie od obecności drugiej probówki.'
      - text: 'Służy do zużycia nadmiaru wydzielającego się tlenu'
        feedback: 'Obie probówki są osobnymi układami pomiarowymi.'
      - text: 'Jest potrzebna do wyznaczenia masy molowej tlenku manganu(IV)'
        feedback: 'Doświadczenie bada jakościowy wpływ katalizatora na szybkość reakcji, a nie masę molową.'
    explanation: 'Próba kontrolna w identycznych warunkach (bez zmiennej niezależnej, czyli bez katalizatora) pozwala udowodnić, że burzliwe wydzielanie $\text{O}_2$ jest skutkiem dodania $\text{MnO}_2$.'

  - question: 'Równanie kinetyczne reakcji $\text{CaCO}_3\text{(s)} + 2\text{HCl(aq)} \rightarrow \text{CaCl}_2\text{(aq)} + \text{H}_2\text{O(c)} + \text{CO}_2\text{(g)}$ w warunkach stałej powierzchni marmuru zależy od stężenia jonów $\text{H}^+$ w pierwszej potędze. Dlaczego w równaniu $v = k \cdot c_{\text{H}^+}$ nie zapisujemy stężenia $\text{CaCO}_3$?'
    options:
      - text: 'Ponieważ $\text{CaCO}_3$ jest czystym ciałem stałym, którego stężenie molowe jest stałe i zostaje włączone do stałej $k$'
        correct: true
      - text: 'Ponieważ $\text{CaCO}_3$ pełni w tej reakcji rolę katalizatora'
        feedback: '$\text{CaCO}_3$ zużywa się podczas reakcji, więc jest substratem, a nie katalizatorem.'
      - text: 'Ponieważ masa molowa $\text{CaCO}_3$ wynosi dokładnie $100\ \text{g/mol}$'
        feedback: 'Pomijanie czystych ciał stałych wynika z ich stałej gęstości (stałego stężenia), a nie z konkretnej wartości masy molowej.'
      - text: 'Ponieważ w równaniu kinetycznym zapisujemy wyłącznie gazy'
        feedback: 'Zapisujemy również substancje rozpuszczone w roztworach, jak $\text{H}^+$.'
    explanation: 'Czyste ciało stałe ma stałe stężenie molowe $c = \frac{\rho}{M}$, niezależne od jego masy w naczyniu – na szybkość wpływa natomiast jego powierzchnia kontaktu (stopień rozdrobnienia).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - **Szybkość średnia reakcji** to zmiana stężenia reagenta w czasie ($v_{\text{sub}} = -\frac{\Delta c_{\text{sub}}}{\Delta t}$, $v_{\text{prod}} = +\frac{\Delta c_{\text{prod}}}{\Delta t}$), a szybkości dla różnych reagentów tej samej reakcji pozostają w stosunku ich współczynników stechiometrycznych.
  - **Zderzenie skuteczne** wymaga energii kinetycznej drobin nie mniejszej od $E_a$ oraz odpowiedniej orientacji przestrzennej; szybkość zwiększają wzrost stężenia, ciśnienia (dla gazów), rozdrobnienia (dla ciał stałych), temperatury oraz dodatek katalizatora.
  - **Równanie kinetyczne** $v = k \cdot c_{\text{A}}^a \cdot c_{\text{B}}^b$ wyznacza się doświadczalnie; wykładniki $a, b$ są rzędami cząstkowymi, $a + b$ to rząd całkowity, a stała szybkości $k$ zależy od temperatury i katalizatora, lecz nie od stężeń.
  - W projektowaniu doświadczeń kinetycznych (np. rozkład $\text{H}_2\text{O}_2$ wobec $\text{MnO}_2$ lub $\text{Zn}/\text{CaCO}_3 + \text{HCl}$) zmieniamy wyłącznie jeden badany czynnik, zachowując identyczne zmienne kontrolne i próbę odniesienia.
```
