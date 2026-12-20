---
title: 'Teoria kinetyczno-molekularna gazu doskonałego i równanie Clapeyrona'
requirements: ["VI.9", "VI.10", "VI.12"]
minutes: 50
status: recenzja
goals:
  - wymienisz założenia modelu gazu doskonałego i wyjaśnisz mikroskopowe pochodzenie ciśnienia gazu jako skutku sprężystych zderzeń cząsteczek ze ścianką,
  - powiążesz temperaturę w skali bezwzględnej Kelvina ze średnią energią kinetyczną ruchu postępowego cząsteczki $\bar{E}_k = \frac{3}{2} k_B T$ oraz obliczysz prędkość średnią kwadratową cząsteczek,
  - wyprowadzisz i zastosujesz wzór na energię wewnętrzną gazu doskonałego jednoatomowego $U = \frac{3}{2} n R T = \frac{3}{2} p V$,
  - rozwiążesz zadania ilościowe z równania Clapeyrona $pV = nRT$, wzoru na gęstość gazu $\rho = \frac{p\mu}{RT}$ oraz przemian przy stałej i zmiennej liczbie moli gazu.
keywords: [gaz doskonały, teoria kinetyczno-molekularna, ciśnienie gazu, skala Kelvina, zero bezwzględne, stała Boltzmanna, średnia energia kinetyczna, prędkość średnia kwadratowa, energia wewnętrzna gazu, równanie Clapeyrona, stała gazowa, gęstość gazu]
---

## Dlaczego w atmosferze Ziemi praktycznie nie ma helu, choć bez przerwy ucieka z głębi skorupy ziemskiej?

Każdej sekundy w każdym metrze sześciennym powietrza wokół Ciebie pędzi około $2{,}5 \cdot 10^{25}$ cząsteczek azotu i tlenu. Nie czujesz poszczególnych uderzeń, bo pojedyncza cząsteczka ma masę rzędu $10^{-26}\ \text{kg}$, ale ich nieustanny grad na każdy metr kwadratowy Twojej skóry wytwarza makroskopowe ciśnienie atmosferyczne równe $100\,000\ \text{N/m}^2$ – odpowiadające ciężarowi dziesięciotonowej masy spoczywającej na powierzchni $1\ \text{m}^2$!

A teraz zastanów się nad zagadką atmosfery: w tej samej temperaturze pokojowej cząsteczki ciężkiego azotu i lekkiego helu mają **dokładnie taką samą średnią energię kinetyczną**. Skoro jednak atom helu jest siedmiokrotnie lżejszy od cząsteczki azotu, musi poruszać się ponad dwa i pół razy szybciej – z prędkością rzędu $1{,}4\ \text{km/s}$, a najszybsze atomy w górnych warstwach atmosfery osiągają prędkość ucieczki z Ziemi ($11{,}2\ \text{km/s}$) i bezpowrotnie odlatują w kosmos! W tej lekcji zbudujemy pełny most między światem mikroskopowym (zderzeniami pojedynczych cząsteczek) a światem makroskopowym (ciśnieniem, objętością, temperaturą i równaniem Clapeyrona).

```recap
title: Zanim zaczniesz – odśwież skale temperatur, zderzenia sprężyste, ciśnienie i przedrostki SI
prompt: W tej lekcji łączymy mechanikę zderzeń z klasy I z termodynamiką oraz rachunkiem na potęgach dziesiątki. Rozwiń kartę, jeśli chcesz szybko odświeżyć fundamenty.
tabs:
  - label: Skale Celsjusza i Kelvina
    text: 'Skala Kelvina jest bezwzględną skalą temperatur w układzie SI: zaczyna się od zera bezwzględnego $0\ \text{K} = -273{,}15\ ^\circ\text{C}$. Przeliczanie: $T[\text{K}] = t[^\circ\text{C}] + 273{,}15$, przy czym przyrosty są równe: $\Delta T[\text{K}] = \Delta t[^\circ\text{C}]$.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-iii-1
    linkLabel: Otwórz lekcję o temperaturze i skalach
  - label: Zderzenia sprężyste i popęd
    text: 'Gdy kulka o masie $m_0$ i prędkości $v_x$ odbija się doskonale sprężyście od nieruchomej ścianki prostopadle do niej, jej prędkość zmienia znak na $-v_x$, a zmiana pędu wynosi $|\Delta p_x| = 2 m_0 v_x$. Z II zasady Newtona średnia siła to $F_{\text{śr}} = \frac{\sum |\Delta p_x|}{\Delta t}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste
    linkLabel: Otwórz lekcję o zderzeniach sprężystych
  - label: Ciśnienie i jednostki objętości
    text: 'Ciśnienie to siła parcia na jednostkę pola powierzchni: $p = \frac{F_{\perp}}{S}$, w jednostce $1\ \text{Pa} = 1\ \text{N/m}^2$. Pamiętaj przeliczniki: $1\ \text{hPa} = 10^2\ \text{Pa}$, $1\ \text{bar} = 10^5\ \text{Pa}$, $1\ \text{MPa} = 10^6\ \text{Pa}$ oraz $1\ \text{dm}^3 = 1\ \text{l} = 10^{-3}\ \text{m}^3$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/cisnienie-hydrostatyczne-naczynia-polaczone-i-archimedes
    linkLabel: Otwórz lekcję o ciśnieniu i hydrostatyce
  - label: Notacja wykładnicza i cyfry znaczące
    text: 'W fizyce molekularnej spotkasz skrajne skale od $10^{-27}$ do $10^{25}$. Działania na potęgach dziesiątki ($10^a \cdot 10^b = 10^{a+b}$, $\frac{10^a}{10^b} = 10^{a-b}$) pozwalają panować nad rzędem wielkości wyniku bez ryzyka pomyłki o kilka zer.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach SI i szacowaniu
```

## Założenia teorii kinetyczno-molekularnej i model gazu doskonałego

Aby opisać miliardy miliardów cząsteczek zamkniętych w naczyniu prostymi i dokładnymi prawami, fizycy wprowadzają wyidealizowany model zwany **gazem doskonałym**. Rzeczywiste gazy (takie jak hel, azot, tlen czy powietrze) w temperaturze pokojowej i pod umiarkowanym ciśnieniem zachowują się bardzo blisko tego modelu; istotne odstępstwa pojawiają się dopiero pod bardzo wysokim ciśnieniem (gdy cząsteczki są ściśnięte blisko siebie) lub w bardzo niskich temperaturach bliskich skropleniu.

```callout
kind: definicja
title: Cztery założenia modelu gazu doskonałego
text: |
  1. **Ogromna liczba cząsteczek w nieustannym, chaotycznym ruchu:** gaz składa się z bardzo dużej liczby identycznych cząsteczek poruszających się bezładnie we wszystkich kierunkach (każdy kierunek w przestrzeni jest jednakowo prawdopodobny).
  2. **Pomijalnie mała objętość własna cząsteczek:** traktujemy cząsteczki jak punkty materialne – suma ich własnych objętości jest znikomo mała w porównaniu z objętością $V$ całego naczynia.
  3. **Brak oddziaływań międzycząsteczkowych na odległość:** między zderzeniami cząsteczki nie przyciągają się ani nie odpychają, więc poruszają się ruchem jednostajnym prostoliniowym (energia potencjalna oddziaływań między cząsteczkami wynosi zero!).
  4. **Doskonale sprężyste zderzenia:** zderzenia cząsteczek ze sobą nawzajem oraz ze ściankami naczynia są doskonale sprężyste (zachowują pęd i energię kinetyczną) i trwają pomijalnie krótko w porównaniu z czasem swobodnego lotu.
```

### Skąd bierze się ciśnienie gazu?

Wyobraź sobie szczelny sześcian o ścianie o polu powierzchni $S$, wypełniony cząsteczkami gazu. Gdy pojedyncza cząsteczka o masie $m_0$ uderza w prawą ściankę z dodatnią składową prędkości $v_x > 0$ (prostopadłą do ścianki) i odbija się sprężyście ze składową $-v_x$, przekazuje ściance popęd o wartości $|\Delta p_x| = 2 m_0 v_x$ (nie myl składowej pędu cząsteczki $p_x$ z symbolem ciśnienia $p$). Ponieważ w każdej sekundzie w ściankę uderza niewyobrażalnie wiele cząsteczek, pojedyncze mikroimpulsy zlewają się w gładką, stałą makroskopową siłę parcia $F = \frac{\sum |\Delta p_x|}{\Delta t}$. Dzieląc wartość tej siły przez pole ścianki $S$, otrzymujemy **ciśnienie gazu $p = \frac{F}{S}$**.

Z mikroskopowego mechanizmu zderzeń wynikają trzy kluczowe zależności, które za chwilę zapiszemy w równaniu stanu:
- **Więcej cząsteczek w tej samej objętości** (większa koncentracja $n_0 = \frac{N}{V}$) $\implies$ częstsze uderzenia w ściankę $\implies$ **większe ciśnienie**.
- **Mniejsza objętość naczynia $V$** przy tej samej liczbie cząsteczek i temperaturze $\implies$ krótsza droga między ściankami i większa koncentracja $\implies$ częstsze zderzenia $\implies$ **większe ciśnienie**.
- **Wyższa temperatura** $\implies$ cząsteczki lecą szybciej, więc uderzają w ściankę jednocześnie **mocniej** (większy przekaz pędu $2m_0 v_x$) i **częściej** $\implies$ **większe ciśnienie** (proporcjonalnie do $v^2$, czyli do średniej energii kinetycznej!).

Dokładne uśrednienie zderzeń we wszystkich trzech prostopadłych kierunkach ($x, y, z$) daje podstawowe równanie teorii kinetycznej:

$$
p = \frac{2}{3} \frac{N}{V} \bar{E}_k \qquad \Longleftrightarrow \qquad p V = \frac{2}{3} N \bar{E}_k
$$

gdzie $N$ to całkowita liczba cząsteczek gazu w objętości $V$, a $\bar{E}_k$ to średnia energia kinetyczna ruchu postępowego jednej cząsteczki.

## Skala bezwzględna Kelvina, temperatura i średnia energia kinetyczna

Zanim połączymy równanie $pV = \frac{2}{3} N \bar{E}_k$ z temperaturą, przyjrzyj się jeszcze raz skali Kelvina i znaczeniu zera bezwzględnego w poniższej symulacji.

```scene
experiment: 'Wyłącz przykład ze stygnącą herbatą. Ustaw kolejno 20 °C i 40 °C. Odczytaj obie temperatury w kelwinach. O ile kelwinów wzrosła temperatura? Czy wzrosła dwukrotnie?'
model: fizyka/temperatura-i-energia-wewnetrzna
title: Dwie skale obok siebie
caption: 'Lewa oś – stopnie Celsjusza, prawa – kelwiny. Znacznik wskazuje na obu osiach tę samą temperaturę.'
height: 470
start: steps
params: { tryb: skale, t: 20, roznica: false }
controls:
  - { id: t, label: Temperatura, type: slider, min: -280, max: 120, step: 1, value: 20, unit: "°C" }
  - { id: roznica, label: Herbata stygnie z 80 °C do 30 °C, type: toggle, value: false }
steps:
  - title: Skala Celsjusza
    text: 'Lewa oś: $0\ ^\circ\text{C}$ – lód topnieje, $100\ ^\circ\text{C}$ – woda wrze. Te dwa punkty wybrano umownie, więc zdarzają się temperatury ujemne.'
    state: { t: 0, roznica: false }
  - title: W dół, do samego dna
    text: 'Przesuwamy znacznik w dół. Zatrzymuje się na $-273{,}15\ ^\circ\text{C}$: tu chaotycznego ruchu cząsteczek nie da się już bardziej spowolnić. To **zero bezwzględne** – niżej się nie da.'
    state: { t: -280, roznica: false }
  - title: Skala Kelvina zaczyna się od dna
    text: 'Prawa oś zaczyna się właśnie od zera bezwzględnego: $0\ \text{K}$. Topnienie lodu wypada na $273{,}15\ \text{K}$, wrzenie wody na $373{,}15\ \text{K}$.'
    state: { t: 0, roznica: false }
  - title: Przeliczanie
    text: 'Osie są spięte: przesunięte o $273{,}15$, ale z działkami tej samej szerokości. Dla $t = 20\ ^\circ\text{C}$ otrzymujemy $T = 20 + 273{,}15 = 293{,}15\ \text{K}$.'
    state: { t: 20, roznica: false }
  - title: Różnica temperatur
    text: 'Herbata stygnie z $80\ ^\circ\text{C}$ do $30\ ^\circ\text{C}$. Na obu osiach to ten sam odcinek: $\Delta t = 50\ ^\circ\text{C}$ i $\Delta T = 50\ \text{K}$.'
    state: { t: 30, roznica: true }
  - title: Twoja kolej
    text: 'Przesuń znacznik aż na sam dół suwaka. Czy w skali Kelvina zdarzają się liczby ujemne?'
    state: { t: 20, roznica: false }
parts:
  - id: os-celsjusza
    name: Skala Celsjusza
    text: 'Punkty odniesienia: topnienie lodu ($0\ ^\circ\text{C}$) i wrzenie wody ($100\ ^\circ\text{C}$) pod normalnym ciśnieniem.'
  - id: os-kelvina
    name: Skala Kelvina
    text: 'Zaczyna się od zera bezwzględnego. Jednostka SI temperatury, piszemy $\text{K}$ bez kółka stopnia.'
  - id: zero-bezwzgledne
    name: Zero bezwzględne
    text: '$0\ \text{K} = -273{,}15\ ^\circ\text{C}$ – najniższa możliwa temperatura.'
  - id: znacznik
    name: Znacznik temperatury
    text: 'Pokazuje tę samą temperaturę na obu osiach: $T = t + 273{,}15$.'
  - id: roznica
    name: Różnica temperatur
    text: 'Widoczna po włączeniu przełącznika. Ten sam odcinek na obu osiach: $\Delta t = 50\ ^\circ\text{C}$ i $\Delta T = 50\ \text{K}$.'
```

Skala Kelvina nie jest zwykłym „przesunięciem dla wygody” – w równaniach gazu doskonałego **jedyną poprawną miarą temperatury jest temperatura bezwzględna $T$ w kelwinach**, ponieważ to ona jest wprost proporcjonalna do średniej energii kinetycznej ruchu postępowego cząsteczki!

```callout
kind: definicja
title: Temperatura bezwzględna a średnia energia kinetyczna i prędkość średnia kwadratowa
text: |
  1. **Średnia energia kinetyczna ruchu postępowego jednej cząsteczki** gazu doskonałego w temperaturze bezwzględnej $T$ (wyrażonej w kelwinach!) wynosi:

  $$
  \bar{E}_k = \frac{3}{2} k_B T
  $$

  gdzie $k_B$ to **stała Boltzmanna**:

  $$
  k_B = \frac{R}{N_A} \approx 1{,}38 \cdot 10^{-23}\ \text{J/K}
  $$

  ($R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$ to uniwersalna stała gazowa, a $N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$ to stała Avogadra – liczba cząsteczek w jednym molu substancji).

  2. **Prędkość średnia kwadratowa cząsteczek $v_{\text{śr, kw}}$:** ponieważ średnia energia kinetyczna cząsteczki o masie $m_0$ wynosi $\bar{E}_k = \frac{1}{2} m_0 \overline{v^2} = \frac{1}{2} m_0 v_{\text{śr, kw}}^2$, przyrównując oba wzory na $\bar{E}_k$ dostajemy:

  $$
  \frac{1}{2} m_0 v_{\text{śr, kw}}^2 = \frac{3}{2} k_B T \qquad \implies \qquad v_{\text{śr, kw}} = \sqrt{\frac{3 k_B T}{m_0}} = \sqrt{\frac{3 R T}{\mu}}
  $$

  gdzie $\mu = m_0 N_A\ [\text{kg/mol}]$ to **masa molowa gazu wyrażona w kilogramach na mol** (uwaga na częstą pułapkę: w tablicach chemicznych masę molową podaje się w $\text{g/mol}$ – przed wstawieniem pod pierwiastek ZAWSZE zamieniaj ją na $\text{kg/mol}$, mnożąc przez $10^{-3}$!).
```

Zwróć uwagę na fascynujący wniosek ze wzoru $\bar{E}_k = \frac{3}{2} k_B T$: **w tej samej temperaturze średnia energia kinetyczna ruchu postępowego cząsteczki zależy WYŁĄCZNIE od temperatury $T$**, a w ogóle nie zależy od rodzaju gazu ani od masy jego cząsteczek! W pokoju o temperaturze $20\ ^\circ\text{C}$ lekki atom helu i ciężka cząsteczka dwutlenku węgla mają dokładnie taką samą średnią energię kinetyczną $\bar{E}_k$. Różnią się natomiast **prędkością** ($v_{\text{śr, kw}} \propto \frac{1}{\sqrt{\mu}}$): im lżejsza cząsteczka, tym szybciej się porusza!

```recap
title: Potęgi dziesiątki i pierwiastki przed rachunkami molekularnymi
prompt: Wyznaczanie prędkości średniej kwadratowej $v_{\text{śr, kw}}$ i liczby cząsteczek $N$ wymaga sprawnego operowania potęgami $10^k$ oraz pierwiastkami. Rozwiń kartę, jeśli chcesz odświeżyć zasady.
tabs:
  - label: Pierwiastek z potęgi dziesiątki
    text: 'Aby wygodnie wyciągnąć pierwiastek kwadratowy z liczby w notacji naukowej, zapisz wykładnik jako liczbę **parzystą**! Na przykład $\sqrt{2{,}7 \cdot 10^5} = \sqrt{27 \cdot 10^4} = \sqrt{27} \cdot 10^2 \approx 5{,}2 \cdot 10^2 = 520$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Kontrola rzędu wielkości
    text: 'Prędkości cząsteczek gazów w temperaturze pokojowej wynoszą zawsze od kilkuset $\text{m/s}$ (powietrze, $\text{CO}_2$) do ok. $1{,}4$–$1{,}9\ \text{km/s}$ (hel, wodór). Jeśli z rachunku wyjdzie $15\ \text{m/s}$ albo $40\,000\ \text{m/s}$, niemal na pewno zapomniano zamienić $\text{g/mol}$ na $\text{kg/mol}$!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o szacowaniu i jednostkach SI
```

### Energia wewnętrzna gazu doskonałego jednoatomowego

W modelu gazu doskonałego cząsteczki nie oddziałują ze sobą na odległość, więc ich energia potencjalna wynosi **zero**. Ponadto w gazie **jednoatomowym** (hel $\text{He}$, neon $\text{Ne}$, argon $\text{Ar}$) pojedynczy atom można traktować jak punkt materialny, który nie gromadzi energii w ruchu obrotowym ani drganiach wiązań – całą jego energię stanowi energia kinetyczna ruchu postępowego w trzech kierunkach ($x, y, z$).

Mnożąc średnią energię kinetyczną jednej cząsteczki $\bar{E}_k = \frac{3}{2} k_B T$ przez całkowitą liczbę cząsteczek $N = n N_A$ i korzystając z $N_A k_B = R$, otrzymujemy ścisły wzór na **energię wewnętrzną $n$ moli gazu doskonałego jednoatomowego**:

$$
U = N \cdot \bar{E}_k = (n N_A) \cdot \frac{3}{2} k_B T = \frac{3}{2} n (N_A k_B) T = \frac{3}{2} n R T
$$

A skoro za chwilę pokażemy, że $nRT = pV$, dostajemy dwie bezcenne, równoważne postacie:

$$
U = \frac{3}{2} n R T = \frac{3}{2} p V \qquad (\text{gaz doskonały jednoatomowy})
$$

*(Warto już teraz zapamiętać na kolejną lekcję: w gazie dwuatomowym w temperaturze pokojowej, takim jak $\text{N}_2$, $\text{O}_2$ czy $\text{H}_2$, cząsteczki mogą dodatkowo się obracać wokół dwóch osi prostopadłych do osi wiązania, dlatego ich energia wewnętrzna wynosi $U = \frac{5}{2} n R T = \frac{5}{2} p V$!)*

```callout
kind: zapamietaj
title: Energia wewnętrzna gazu doskonałego jest funkcją stanu zależną TYLKO od temperatury i liczby moli
text: |
  Dla ustalonej ilości ($n = \text{const}$) gazu doskonałego jego energia wewnętrzna $U$ zależy **wyłącznie od temperatury bezwzględnej $T$**. Jeśli temperatura gazu nie zmienia się ($\Delta T = 0$), to niezależnie od tego, jak bardzo zmienią się ciśnienie i objętość, zmiana energii wewnętrznej wynosi dokładnie **zero** ($\Delta U = 0$)!
```

## Równanie stanu gazu doskonałego (równanie Clapeyrona) i gęstość gazu

Podstawmy teraz wzór $\bar{E}_k = \frac{3}{2} k_B T$ do wyprowadzonego wcześniej z teorii zderzeń równania $pV = \frac{2}{3} N \bar{E}_k$:

$$
p V = \frac{2}{3} N \cdot \frac{3}{2} k_B T = N k_B T
$$

Czynniki $\frac{2}{3}$ i $\frac{3}{2}$ skracają się idealnie! Korzystając z $N = n N_A$ oraz $N_A k_B = R$, gdzie $n = \frac{m}{\mu}$ to liczba moli gazu o masie $m$ i masie molowej $\mu$, otrzymujemy najsłynniejsze równanie termodynamiki – **równanie stanu gazu doskonałego (równanie Clapeyrona)**.

```callout
kind: definicja
title: Równanie Clapeyrona, gęstość gazu i prawo przemiany dla stałej masy
text: |
  1. **Równanie Clapeyrona** wiąże wszystkie cztery makroskopowe parametry stanu gazu doskonałego (ciśnienie $p$, objętość $V$, temperaturę bezwzględną $T$ i liczbę moli $n$):

  $$
  p V = n R T = \frac{m}{\mu} R T = N k_B T
  $$

  Jednostki SI obowiązkowe w tym równaniu: $p\ [\text{Pa}]$, $V\ [\text{m}^3]$, $T\ [\text{K}]$, $n\ [\text{mol}]$, $m\ [\text{kg}]$, $\mu\ [\text{kg/mol}]$ (lub jednocześnie $m\ [\text{g}]$ i $\mu\ [\text{g/mol}]$, bo gramy skracają się w ilorazie $n = \frac{m}{\mu}$!), $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$.

  2. **Gęstość gazu doskonałego** (otrzymana przez podzielenie $pV = \frac{m}{\mu}RT$ przez $V$ i wyznaczenie $\rho = \frac{m}{V}$):

  $$
  p = \frac{m}{V} \frac{RT}{\mu} = \rho \frac{RT}{\mu} \qquad \implies \qquad \rho = \frac{p \mu}{R T}
  $$

  3. **Równanie stanu dla stałej masy (stałej liczby moli $n = \text{const}$) gazu:** jeśli gaz nie ucieka z naczynia ani nie jest dopompowywany, iloczyn $nR$ jest stały, więc przy przejściu ze stanu $1$ do stanu $2$:

  $$
  \frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2} = \text{const}
  $$
```

```callout
kind: uwaga
title: Dwie śmiertelne pułapki w równaniu Clapeyrona!
text: |
  1. **ZAKAZ stopni Celsjusza w $pV = nRT$ oraz w $\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$!** Jeśli ogrzejesz gaz w zamkniętej butli od $20\ ^\circ\text{C}$ do $40\ ^\circ\text{C}$, to ciśnienie NIE wzrośnie dwukrotnie – temperatura bezwzględna wzrosła zaledwie z $293\ \text{K}$ do $313\ \text{K}$ (o niecałe $7\%$!). W stopniach Celsjusza można zapisać wyłącznie *różnicę* $\Delta T$, nigdy pojedynczą wartość $T$!
  2. **Sprawdzaj, czy liczba moli $n$ jest stała!** Wzór $\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$ obowiązuje TYLKO dla szczelnej porcji gazu ($n_1 = n_2$). Jeśli otwierasz zawór butli, wypuszczasz powietrze albo dopompowujesz oponę, liczba moli się ZMIENIA ($n_1 \neq n_2$) i musisz zapisać dwa osobne równania Clapeyrona: $p_1 V_1 = n_1 R T_1$ oraz $p_2 V_2 = n_2 R T_2$!
```

```recap
title: Przekształcanie iloczynów i proporcji w równaniu Clapeyrona
prompt: W poniższych przykładach wielokrotnie wyznaczamy jedną zmienną z $pV = \frac{m}{\mu}RT$ oraz dzielimy dwa równania stanu stronami. Rozwiń kartę, jeśli chcesz utrwalić bezpieczne przekształcanie wzorów.
tabs:
  - label: Wyznaczanie niewiadomej ze wzoru
    text: 'W równaniu $pV = \frac{m}{\mu}RT$ każdą zmienną wyznaczasz mnożeniem lub dzieleniem obu stron przez sąsiednie czynniki, np. $m = \frac{pV\mu}{RT}$ albo $T = \frac{pV}{nR}$. Zawsze kontroluj jednostki po wyznaczeniu wzoru na literach!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz lekcję o znakach i przekształcaniu wzorów
  - label: Dzielenie równań stronami
    text: 'Gdy w dwóch stanach pewne wielkości (np. $V$ i $T$) są równe, podzielenie $p_2 V = n_2 R T$ przez $p_1 V = n_1 R T$ natychmiast skraca niezmienne czynniki i daje prostą proporcję $\frac{p_2}{p_1} = \frac{n_2}{n_1} = \frac{m_2}{m_1}$!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o równaniach i układach równań
```

### Przykład 1: Masa i liczba cząsteczek tlenu w butli nurkowej

```derivation
title: 'Przykład 1: Ile kilogramów tlenu mieści się w sprężonej butli nurkowej?'
intro: 'Stalowa butla o objętości wewnętrznej $V = 12{,}0\ \text{dm}^3$ została napełniona tlenem ($\text{O}_2$, masa molowa $\mu = 32{,}0\ \text{g/mol}$) pod ciśnieniem $p = 20{,}0\ \text{MPa}$ w temperaturze $t = 27\ ^\circ\text{C}$. Traktując tlen w przybliżeniu jako gaz doskonały ($R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$, $N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$, przyjmujemy $T[\text{K}] = t[^\circ\text{C}] + 273$), oblicz: a) liczbę moli $n$ oraz masę $m$ tlenu w butli, b) całkowitą liczbę cząsteczek $N$ tlenu w butli.'
parts:
  - label: 'a) Liczba moli i masa tlenu z równania Clapeyrona'
    task: '\begin{gathered}V = 12{,}0\ \text{dm}^3,\; p = 20{,}0\ \text{MPa},\; t = 27\ ^\circ\text{C}, \\ \mu = 32{,}0\ \text{g/mol} \implies n,\; m =\;?\end{gathered}'
    idea: 'Najpierw przeliczamy WSZYSTKIE dane na podstawowe jednostki SI: ciśnienie na paskale, objętość na metry sześcienne, temperaturę na kelwiny i masę molową na $\text{kg/mol}$. Potem wyznaczamy $n = \frac{pV}{RT}$ oraz $m = n\mu$.'
    steps:
      - label: 'Zamiana danych na układ SI'
        eq: '\begin{gathered}p = 20{,}0\ \text{MPa} = 2{,}00 \cdot 10^7\ \text{Pa} \\ V = 12{,}0\ \text{dm}^3 = 12{,}0 \cdot 10^{-3}\ \text{m}^3 = 1{,}20 \cdot 10^{-2}\ \text{m}^3 \\ T = (27 + 273)\ \text{K} = 300\ \text{K}, \quad \mu = 0{,}0320\ \text{kg/mol}\end{gathered}'
        op: 'Przekształcamy równanie Clapeyrona $pV = nRT$ względem liczby moli $n$'
        why: 'Pamiętaj o $1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$ oraz $1\ \text{MPa} = 10^6\ \text{Pa}$ – pominięcie tych przeliczników to najczęstszy błąd rachunkowy.'
      - eq: 'n = \frac{p V}{R T}'
        op: 'Sprawdzamy jednostki i podstawiamy dane liczbowe'
        why: 'Kontrola jednostek: $\frac{\text{Pa}\cdot\text{m}^3}{\text{J/(mol}\cdot\text{K)}\cdot\text{K}} = \frac{(\text{N/m}^2)\cdot\text{m}^3}{\text{J/mol}} = \frac{\text{N}\cdot\text{m}}{\text{J/mol}} = \frac{\text{J}}{\text{J/mol}} = \text{mol}$!'
      - eq: '\begin{gathered}n = \frac{2{,}00 \cdot 10^7\ \text{Pa} \cdot 1{,}20 \cdot 10^{-2}\ \text{m}^3}{8{,}31\ \text{J/(mol}\cdot\text{K)} \cdot 300\ \text{K}} \\ = \frac{2{,}40 \cdot 10^5}{2493}\ \text{mol}\end{gathered}'
        op: 'Wykonujemy dzielenie $240\,000 : 2493 \approx 96{,}3\ \text{mol}$'
        why: 'Następnie obliczymy masę tlenu ze wzoru $m = n \cdot \mu$.'
      - eq: '\begin{gathered}n \approx 96{,}3\ \text{mol} \\ m = n \cdot \mu = 96{,}3\ \text{mol} \cdot 0{,}0320\ \text{kg/mol}\end{gathered}'
        op: 'Mnożymy $96{,}3 \cdot 0{,}0320 \approx 3{,}08$'
        why: 'Jednostka: $\text{mol} \cdot \frac{\text{kg}}{\text{mol}} = \text{kg}$. Sprężony tlen w małej 12-litrowej butli waży ponad $3\ \text{kg}$!'
    final: 'n \approx 96{,}3\ \text{mol}, \quad m \approx 3{,}08\ \text{kg}'
  - label: 'b) Całkowita liczba cząsteczek tlenu w butli'
    task: 'n = 96{,}3\ \text{mol},\; N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1} \implies N =\;?'
    idea: 'Każdy mol zawiera dokładnie $N_A = 6{,}02 \cdot 10^{23}$ cząsteczek, więc całkowita liczba cząsteczek to $N = n \cdot N_A$.'
    steps:
      - eq: 'N = n \cdot N_A'
        op: 'Podstawiamy $n = 96{,}3\ \text{mol}$ oraz $N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$'
        why: 'Jednostki $\text{mol}$ i $\text{mol}^{-1}$ skracają się, dając czystą liczbę cząsteczek.'
      - eq: 'N = 96{,}3\ \text{mol} \cdot 6{,}02 \cdot 10^{23}\ \text{mol}^{-1} \approx 580 \cdot 10^{23}'
        op: 'Zapisujemy wynik w znormalizowanej notacji naukowej (z dokładnością do trzech cyfr znaczących)'
        why: 'Przesunięcie przecinka o dwa miejsca w lewo zwiększa wykładnik potęgi $10$ z $23$ do $25$.'
    final: 'N \approx 5{,}80 \cdot 10^{25}'
result: 'W 12-litrowej butli pod ciśnieniem $20\ \text{MPa}$ znajduje się aż $96{,}3\ \text{mol}$ ($3{,}08\ \text{kg}$) tlenu, czyli około $5{,}80 \cdot 10^{25}$ cząsteczek – po rozprężeniu do ciśnienia atmosferycznego ten gaz zająłby ok. $2400\ \text{litrów}$!'
```

### Przykład 2: Dlaczego hel ucieka z atmosfery, a azot zostaje?

```derivation
title: 'Przykład 2: Średnia energia kinetyczna i prędkości cząsteczek helu oraz azotu w 27 °C'
intro: 'W temperaturze $t = 27\ ^\circ\text{C}$ ($T = 300\ \text{K}$) porównaj: a) średnią energię kinetyczną ruchu postępowego $\bar{E}_k$ atomu helu ($\mu_{\text{He}} = 4{,}00\ \text{g/mol}$) i cząsteczki azotu ($\mu_{\text{N}_2} = 28{,}0\ \text{g/mol}$), b) prędkości średnie kwadratowe cząsteczek obu gazów. Przyjmij $k_B = 1{,}38 \cdot 10^{-23}\ \text{J/K}$ oraz $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$.'
parts:
  - label: 'a) Średnia energia kinetyczna ruchu postępowego'
    task: 'T = 300\ \text{K},\; k_B = 1{,}38 \cdot 10^{-23}\ \text{J/K} \implies \bar{E}_k =\;?'
    idea: 'Średnia energia kinetyczna ruchu postępowego zależy WYŁĄCZNIE od temperatury bezwzględnej $T$, więc dla atomu helu i cząsteczki azotu jest dokładnie taka sama!'
    steps:
      - eq: '\bar{E}_k = \frac{3}{2} k_B T'
        op: 'Zamieniamy temperaturę na kelwiny ($T = 27 + 273{,}15 \approx 300\ \text{K}$) i podstawiamy stałą Boltzmanna'
        why: 'Kontrola jednostek: $\frac{\text{J}}{\text{K}} \cdot \text{K} = \text{J}$.'
      - eq: '\bar{E}_k = 1{,}5 \cdot 1{,}38 \cdot 10^{-23}\ \text{J/K} \cdot 300\ \text{K}'
        op: 'Mnożymy $1{,}5 \cdot 300 = 450$, a następnie $450 \cdot 1{,}38 = 621$'
        why: 'Zapisujemy wynik w notacji naukowej: $621 \cdot 10^{-23} = 6{,}21 \cdot 10^{-21}$.'
    final: '\bar{E}_{k,\text{He}} = \bar{E}_{k,\text{N}_2} \approx 6{,}21 \cdot 10^{-21}\ \text{J}'
  - label: 'b) Prędkości średnie kwadratowe helu i azotu'
    task: '\begin{gathered}T = 300\ \text{K},\; \mu_{\text{He}} = 4{,}00 \cdot 10^{-3}\ \text{kg/mol}, \\ \mu_{\text{N}_2} = 28{,}0 \cdot 10^{-3}\ \text{kg/mol} \implies v_{\text{He}},\; v_{\text{N}_2} =\;?\end{gathered}'
    idea: 'Stosujemy wzór $v_{\text{śr, kw}} = \sqrt{\frac{3RT}{\mu}}$ z obowiązkową zamianą mas molowych na $\text{kg/mol}$. Najpierw wyznaczamy $v_{\text{He}}$, a dla azotu wykorzystujemy też stosunek mas molowych $\frac{v_{\text{He}}}{v_{\text{N}_2}} = \sqrt{\frac{\mu_{\text{N}_2}}{\mu_{\text{He}}}} = \sqrt{7}$!'
    steps:
      - label: 'Prędkość średnia kwadratowa atomów helu'
        eq: 'v_{\text{He}} = \sqrt{\frac{3 R T}{\mu_{\text{He}}}}'
        op: 'Sprawdzamy jednostki i podstawiamy $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$, $T = 300\ \text{K}$ oraz $\mu_{\text{He}} = 4{,}00 \cdot 10^{-3}\ \text{kg/mol}$'
        why: 'Kontrola jednostek pod pierwiastkiem: $\frac{\text{J/(mol}\cdot\text{K)}\cdot\text{K}}{\text{kg/mol}} = \frac{\text{J}}{\text{kg}} = \frac{\text{kg}\cdot\text{m}^2/\text{s}^2}{\text{kg}} = \frac{\text{m}^2}{\text{s}^2}$, po spierwiastkowaniu dostajemy $\text{m/s}$!'
      - eq: '\begin{gathered}v_{\text{He}} = \sqrt{\frac{3 \cdot 8{,}31 \cdot 300}{4{,}00 \cdot 10^{-3}}}\ \text{m/s} \\ = \sqrt{\frac{7479}{4{,}00 \cdot 10^{-3}}}\ \text{m/s}\end{gathered}'
        op: 'Dzielimy $7479 : 4{,}00 = 1869{,}75$ i przenosimy $10^{-3}$ do licznika jako $10^3$'
        why: 'Otrzymujemy pod pierwiastkiem $1{,}86975 \cdot 10^6$ – wykładnik $6$ jest parzysty, więc pierwiastek liczy się błyskawicznie!'
      - eq: 'v_{\text{He}} = \sqrt{1{,}86975 \cdot 10^6}\ \text{m/s} \approx 1367\ \text{m/s} \approx 1{,}37 \cdot 10^3\ \text{m/s}'
        op: 'Obliczamy prędkość azotu z proporcji $v_{\text{N}_2} = \frac{v_{\text{He}}}{\sqrt{\mu_{\text{N}_2}/\mu_{\text{He}}}} = \frac{v_{\text{He}}}{\sqrt{7}}$'
        why: 'W tej samej temperaturze $v_{\text{śr, kw}}$ jest odwrotnie proporcjonalna do $\sqrt{\mu}$, a cząsteczka azotu ma masę $\frac{28{,}0}{4{,}00} = 7{,}00$ razy większą od atomu helu.'
      - eq: 'v_{\text{N}_2} = \frac{1367\ \text{m/s}}{\sqrt{7}} \approx \frac{1367\ \text{m/s}}{2{,}646}'
        op: 'Wykonujemy dzielenie $1367 : 2{,}646 \approx 517\ \text{m/s}$'
        why: 'Sprawdzenie bezpośrednie: $\sqrt{\frac{7479}{28{,}0 \cdot 10^{-3}}} = \sqrt{2{,}671 \cdot 10^5} = \sqrt{26{,}71 \cdot 10^4} \approx 5{,}17 \cdot 10^2 = 517\ \text{m/s}$!'
    final: 'v_{\text{He}} \approx 1370\ \text{m/s}, \quad v_{\text{N}_2} \approx 517\ \text{m/s}'
result: 'Choć oba gazy mają identyczną średnią energię kinetyczną ($6{,}21 \cdot 10^{-21}\ \text{J}$), atomy helu pędzą średnio $1370\ \text{m/s}$ (prawie $5000\ \text{km/h}$!), ponad $2{,}6$ razy szybciej niż cząsteczki azotu ($517\ \text{m/s}$). W gorących górnych warstwach atmosfery (termosferze) szybkie atomy z ogona rozkładu prędkości przekraczają prędkość ucieczki Ziemi i opuszczają planetę.'
```

### Przykład 3: Zbiornik zamknięty vs otwarcie zaworu – kiedy n jest stałe, a kiedy się zmienia?

```derivation
prediction:
  question: 'W pierwszym etapie butla pozostaje zamknięta. Jakie wyrażenie ma tę samą wartość przed ogrzaniem i po nim?'
  choices:
    - label: '$pT$'
      spoken: 'Ciśnienie razy temperatura'
      correct: false
      feedback: 'Stały iloczyn przewidywałby spadek ciśnienia podczas ogrzewania. Szybsze atomy przy tej samej objętości przekazują ściankom więcej pędu w jednostce czasu.'
    - label: '$p/T$'
      spoken: 'Ciśnienie przez temperaturę'
      correct: true
      feedback: 'Z $pV=nRT$ wynika $p/T=nR/V$. Prawa strona jest stała, więc wystarczy pomnożyć pierwsze ciśnienie przez stosunek temperatur w kelwinach.'
title: 'Przykład 3: Ogrzewanie szczelnej butli, a następnie upuszczenie części gazu przez zawór'
intro: 'Szczelna stalowa butla o stałej objętości zawiera $m_1 = 2{,}00\ \text{kg}$ argonu w temperaturze $t_1 = 7\ ^\circ\text{C}$ pod ciśnieniem $p_1 = 1{,}40\ \text{MPa}$. Najpierw butlę ogrzano w słonecznym pomieszczeniu do temperatury $t_2 = 47\ ^\circ\text{C}$ (zawór zamknięty). Następnie otwarto zawór i wypuszczono część gazu tak, że w tej samej temperaturze $t_2 = 47\ ^\circ\text{C}$ ciśnienie spadło do $p_3 = 1{,}20\ \text{MPa}$. Oblicz: a) ciśnienie $p_2$ po ogrzaniu szczelnej butli, b) masę $\Delta m$ gazu wypuszczonego przez zawór.'
parts:
  - label: 'a) Ogrzewanie szczelnej butli (n = const, V = const)'
    task: '\begin{gathered}p_1 = 1{,}40\ \text{MPa},\; T_1 = 280\ \text{K}, \\ T_2 = 320\ \text{K},\; V = \text{const},\; n = \text{const} \implies p_2 =\;?\end{gathered}'
    idea: 'Zawór jest zamknięty, więc liczba moli $n$ i objętość $V$ są stałe. Możemy więc zastosować równanie $\frac{p_1}{T_1} = \frac{p_2}{T_2}$ (z obowiązkową zamianą temperatur na kelwiny!).'
    steps:
      - label: 'Przeliczenie temperatur na kelwiny i równanie stanu'
        eq: '\begin{gathered}T_1 = 7 + 273 = 280\ \text{K}, \quad T_2 = 47 + 273 = 320\ \text{K} \\ \frac{p_1}{T_1} = \frac{p_2}{T_2}\end{gathered}'
        op: 'Mnożymy obie strony przez $T_2$, wyznaczając $p_2$ na literach'
        why: 'Przy stałej objętości i stałej masie ciśnienie gazu doskonałego jest wprost proporcjonalne do temperatury bezwzględnej.'
      - eq: 'p_2 = p_1 \cdot \frac{T_2}{T_1}'
        op: 'Podstawiamy $p_1 = 1{,}40\ \text{MPa}$, $T_2 = 320\ \text{K}$ oraz $T_1 = 280\ \text{K}$'
        why: 'Kelwiny w ilorazie $\frac{T_2}{T_1}$ skracają się, więc ciśnienie $p_2$ dostaniemy bezpośrednio w $\text{MPa}$.'
      - eq: '\begin{gathered}p_2 = 1{,}40\ \text{MPa} \cdot \frac{320\ \text{K}}{280\ \text{K}} \\ = 1{,}40\ \text{MPa} \cdot \frac{8}{7}\end{gathered}'
        op: 'Dzielimy $1{,}40 : 7 = 0{,}20$ i mnożymy przez $8$'
        why: 'Temperatura bezwzględna wzrosła o $\frac{1}{7}$, więc ciśnienie wzrosło dokładnie o $\frac{1}{7}$ swojej wartości początkowej.'
    final: 'p_2 = 1{,}60\ \text{MPa}'
  - label: 'b) Wypuszczenie gazu przez zawór (n się ZMIENIA!)'
    task: '\begin{gathered}m_2 = 2{,}00\ \text{kg},\; p_2 = 1{,}60\ \text{MPa},\; p_3 = 1{,}20\ \text{MPa}, \\ V = \text{const},\; T = T_2 = \text{const} \implies \Delta m =\;?\end{gathered}'
    idea: 'Tym razem liczba moli NIE jest stała! Zapisujemy osobno równanie Clapeyrona przed otwarciem zaworu ($p_2 V = \frac{m_2}{\mu} R T_2$) i po zamknięciu zaworu ($p_3 V = \frac{m_3}{\mu} R T_2$). Dzieląc je stronami, dostajemy prosty związek $\frac{m_3}{m_2} = \frac{p_3}{p_2}$, a masa wypuszczonego gazu to $\Delta m = m_2 - m_3$.'
    steps:
      - label: 'Dwa równania Clapeyrona dla różnej masy gazu'
        eq: '\begin{gathered}p_2 V = \frac{m_2}{\mu} R T_2 \\ p_3 V = \frac{m_3}{\mu} R T_2\end{gathered}'
        op: 'Dzielimy drugie równanie stronami przez pierwsze'
        why: 'Stałe wielkości $V$, $\mu$, $R$ oraz $T_2$ skracają się bez konieczności ich znajomości!'
      - eq: '\frac{p_3}{p_2} = \frac{m_3}{m_2}'
        op: 'Wyznaczamy masę gazu pozostałego w butli $m_3 = m_2 \frac{p_3}{p_2}$ i podstawiamy dane'
        why: 'W stałej objętości i stałej temperaturze ciśnienie jest wprost proporcjonalne do masy gazu w zbiorniku.'
      - eq: '\begin{gathered}m_3 = 2{,}00\ \text{kg} \cdot \frac{1{,}20\ \text{MPa}}{1{,}60\ \text{MPa}} \\ = 2{,}00\ \text{kg} \cdot \frac{3}{4} = 1{,}50\ \text{kg}\end{gathered}'
        op: 'Odejmujemy masę pozostałą $m_3$ od masy początkowej $m_2$: $\Delta m = m_2 - m_3$'
        why: 'Zadanie pyta o masę gazu WYPUSZCZONEGO przez zawór, a nie pozostałego w butli.'
      - eq: '\Delta m = 2{,}00\ \text{kg} - 1{,}50\ \text{kg}'
        op: 'Wykonujemy odejmowanie'
        why: 'Skoro ciśnienie spadło o $\frac{1}{4}$ (z $1{,}60$ do $1{,}20\ \text{MPa}$), to z butli uleciała dokładnie $\frac{1}{4}$ początkowej masy argonu.'
    final: '\Delta m = 0{,}50\ \text{kg}'
result: 'Po ogrzaniu szczelnej butli ciśnienie wzrosło do $1{,}60\ \text{MPa}$. Otwarcie zaworu obniżyło ciśnienie do $1{,}20\ \text{MPa}$ poprzez wypuszczenie dokładnie $0{,}50\ \text{kg}$ argonu.'
```

```scene
experiment: 'Spróbuj zmienić temperaturę i objętość tak, by ciśnienie pozostało stałe. Jak musi zmienić się iloraz $T/V$?'
model: fizyka/gaz-doskonaly
title: 'Jak odróżnić izotermy na wykresie p(V)?'
caption: 'W cylindrze jest 0,10 mola gazu doskonałego. Każda linia odpowiada jednej temperaturze. W tych jednostkach 1 kPa · 1 dm³ = 1 J.'
height: 434
start: steps
controls:
  - { id: 'temperatura', label: 'Temperatura', type: 'slider', min: 200, max: 600, step: 100, unit: 'K', value: 300 }
  - { id: 'objetosc', label: 'Objętość', type: 'slider', min: 1, max: 6, step: 0.25, unit: 'dm³', value: 2 }
steps:
  - title: 'Wybierz stan'
    text: 'Odczytaj ciśnienie. Przewidź, co stanie się z iloczynem pV po podwojeniu objętości przy tej samej temperaturze.'
    state: { temperatura: 300, objetosc: 2 }
  - title: 'Rozprężanie'
    text: 'Punkt przesunął się wzdłuż izotermy. Ciśnienie zmalało o połowę, a iloczyn pV jest stały.'
    state: { temperatura: 300, objetosc: 4 }
  - title: 'Ogrzewanie'
    text: 'Przy tej samej objętości podwajamy temperaturę w kelwinach. Punkt wraca na poziom ciśnienia z pierwszej próby.'
    state: { temperatura: 600, objetosc: 4 }
```

## Zadania do samodzielnej próby

Rozwiąż trzy zadania samodzielnie. Zwracaj baczną uwagę na przeliczanie jednostek do układu SI (kelwiny, paskale, metry sześcienne, kilogramy na mol) oraz sprawdzaj, czy liczba moli gazu jest w danym procesie stała!

```reveal
title: 'Zadanie 1: Gęstość powietrza w zimie i latem ze wzoru Clapeyrona'
prompt: 'Oblicz gęstość suchego powietrza (traktowanego jako gaz doskonały o średniej masie molowej $\mu = 29{,}0\ \text{g/mol}$) pod ciśnieniem atmosferycznym $p = 1000\ \text{hPa}$ w mroźny dzień przy $t_1 = -23\ ^\circ\text{C}$ oraz w upalny dzień przy $t_2 = +37\ ^\circ\text{C}$. Przyjmij $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$. O ile procent gęstsze jest powietrze zimą niż latem?'
hint: 'Użyj wzoru $\rho = \frac{p\mu}{RT}$. Pamiętaj o zamianie: $1000\ \text{hPa} = 1{,}00 \cdot 10^5\ \text{Pa}$, $\mu = 0{,}0290\ \text{kg/mol}$, $T_1 = 250\ \text{K}$, $T_2 = 310\ \text{K}$.'
idea: 'Wyznaczamy gęstość $\rho_1$ w $T_1 = 250\ \text{K}$ i $\rho_2$ w $T_2 = 310\ \text{K}$ ze wzoru $\rho = \frac{p\mu}{RT}$, a następnie obliczamy stosunek $\frac{\rho_1}{\rho_2} = \frac{T_2}{T_1}$.'
steps:
  - label: 'Zamiana na jednostki SI i zapis wzoru na gęstość'
    eq: '\begin{gathered}p = 1{,}00 \cdot 10^5\ \text{Pa}, \quad \mu = 0{,}0290\ \text{kg/mol} \\ T_1 = 250\ \text{K}, \quad T_2 = 310\ \text{K}, \quad \rho = \frac{p\mu}{RT}\end{gathered}'
    op: 'Sprawdzamy jednostki i obliczamy iloczyn $p\mu$ oraz $\rho_1$ i $\rho_2$'
    why: 'Kontrola jednostek: $\frac{\text{Pa}\cdot\text{kg/mol}}{\text{J/(mol}\cdot\text{K)}\cdot\text{K}} = \frac{(\text{N/m}^2)\cdot\text{kg}}{\text{N}\cdot\text{m}} = \frac{\text{kg}}{\text{m}^3}$.'
  - eq: '\begin{gathered}p\mu = 1{,}00 \cdot 10^5 \cdot 0{,}0290\ \text{Pa}\cdot\text{kg/mol} = 2900\ \text{Pa}\cdot\text{kg/mol} \\ \rho_1 = \frac{2900}{8{,}31 \cdot 250}\ \text{kg/m}^3 = \frac{2900}{2077{,}5}\ \text{kg/m}^3 \\ \rho_2 = \frac{2900}{8{,}31 \cdot 310}\ \text{kg/m}^3 = \frac{2900}{2576{,}1}\ \text{kg/m}^3\end{gathered}'
    op: 'Wykonujemy oba dzielenia oraz obliczamy stosunek $\frac{\rho_1}{\rho_2} = \frac{T_2}{T_1} = \frac{310}{250}$'
    why: 'Stosunek gęstości przy stałym ciśnieniu zależy wyłącznie od stosunku temperatur bezwzględnych.'
  - eq: '\begin{gathered}\rho_1 \approx 1{,}40\ \text{kg/m}^3, \quad \rho_2 \approx 1{,}13\ \text{kg/m}^3 \\ \frac{\rho_1}{\rho_2} = \frac{310}{250} = 1{,}24\end{gathered}'
    op: 'Odczytujemy nadwyżkę procentową z ilorazu $1{,}24 - 1 = 0{,}24 = 24\%$'
    why: 'Zimne powietrze ma wyraźnie większą gęstość – właśnie dlatego samoloty potrzebują krótszego rozbiegu zimą niż w letni upał!'
final: '\rho_1 \approx 1{,}40\ \text{kg/m}^3,\quad \rho_2 \approx 1{,}13\ \text{kg/m}^3\quad (\text{o } 24\% \text{ gęstsze zimą})'
result: 'Gęstość powietrza w $-23\ ^\circ\text{C}$ wynosi około $1{,}40\ \text{kg/m}^3$, a w $+37\ ^\circ\text{C}$ spada do $1{,}13\ \text{kg/m}^3$ – zimowe powietrze jest aż o $24\%$ gęstsze.'
```

```reveal
title: 'Zadanie 2: Pęcherzyk powietrza wypływający z dna jeziora (hydrostatyka + Clapeyron)'
prompt: 'Z dna jeziora o głębokości $h = 20{,}0\ \text{m}$, gdzie temperatura wody wynosi $t_1 = 7\ ^\circ\text{C}$, wypływa ku powierzchni pęcherzyk powietrza o objętości początkowej $V_1 = 1{,}4\ \text{cm}^3$. Tuż pod powierzchnią temperatura wody wynosi $t_2 = 27\ ^\circ\text{C}$, a ciśnienie atmosferyczne $p_0 = 1{,}00 \cdot 10^5\ \text{Pa}$. Przyjmując $\rho_w = 1000\ \text{kg/m}^3$ oraz $g = 10\ \text{m/s}^2$, oblicz objętość $V_2$ pęcherzyka tuż pod powierzchnią wody (zakładamy, że powietrze jest gazem doskonałym i nie rozpuszcza się w wodzie, oraz pomijamy napięcie powierzchniowe).'
hint: 'Na dnie na pęcherzyk działa ciśnienie całkowite $p_1 = p_0 + \rho_w g h$. Ponieważ liczba moli powietrza w pęcherzyku jest stała, zastosuj $\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$ z temperaturami w kelwinach!'
idea: 'Najpierw obliczamy ciśnienie na dnie jeziora $p_1 = p_0 + \rho_w g h$ oraz temperatury bezwzględne $T_1, T_2$. Następnie z prawa stanu dla stałej masy gazu wyznaczamy $V_2$.'
steps:
  - label: 'Ciśnienie na dnie i temperatury w kelwinach'
    eq: '\begin{gathered}p_1 = p_0 + \rho_w g h = (1{,}00 \cdot 10^5 + 1000 \cdot 10 \cdot 20{,}0)\ \text{Pa} \\ = 3{,}00 \cdot 10^5\ \text{Pa}, \quad p_2 = p_0 = 1{,}00 \cdot 10^5\ \text{Pa} \\ T_1 = (7 + 273)\ \text{K} = 280\ \text{K}, \quad T_2 = (27 + 273)\ \text{K} = 300\ \text{K}\end{gathered}'
    op: 'Zapisujemy równanie $\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$ i wyznaczamy $V_2$ na literach'
    why: 'Każde $10\ \text{m}$ słupa wody dokłada dokładnie $10^5\ \text{Pa}$ ciśnienia hydrostatycznego, więc na $20\ \text{m}$ panuje łącznie $3 \cdot 10^5\ \text{Pa}$.'
  - eq: 'V_2 = V_1 \cdot \frac{p_1}{p_2} \cdot \frac{T_2}{T_1}'
    op: 'Podstawiamy $V_1 = 1{,}4\ \text{cm}^3$, $\frac{p_1}{p_2} = 3{,}00$ oraz $\frac{T_2}{T_1} = \frac{300}{280}$'
    why: 'Zarówno ciśnienia, jak i temperatury tworzą bezwymiarowe ilorazy, więc $V_2$ otrzymujemy bezpośrednio w $\text{cm}^3$.'
  - eq: '\begin{gathered}V_2 = 1{,}4\ \text{cm}^3 \cdot \frac{3{,}00 \cdot 10^5\ \text{Pa}}{1{,}00 \cdot 10^5\ \text{Pa}} \cdot \frac{300\ \text{K}}{280\ \text{K}} \\ = 1{,}4\ \text{cm}^3 \cdot 3{,}00 \cdot \frac{15}{14}\end{gathered}'
    op: 'Skracamy $1{,}4$ z $14$ ($\frac{1{,}4}{14} = 0{,}10$) i mnożymy $0{,}10 \cdot 3{,}00 \cdot 15$'
    why: 'Zarówno trzykrotny spadek ciśnienia, jak i wzrost temperatury powodują powiększenie pęcherzyka.'
final: 'V_2 = 4{,}5\ \text{cm}^3'
result: 'Tuż pod powierzchnią wody pęcherzyk osiąga objętość $4{,}5\ \text{cm}^3$ – ponad trzykrotnie większą niż na dnie!'
```

```reveal
title: 'Zadanie 3: Dopompowanie helu do sztywnego zbiornika a energia wewnętrzna'
prompt: 'Sztywny zbiornik o objętości $V = 5{,}0\ \text{dm}^3$ zawiera hel (gaz doskonały jednoatomowy) w temperaturze $t = 27\ ^\circ\text{C}$ pod ciśnieniem $p_1 = 2{,}0 \cdot 10^5\ \text{Pa}$. Do zbiornika dopompowano dodatkową porcję helu w tej samej temperaturze $27\ ^\circ\text{C}$, przez co ciśnienie wzrosło do $p_2 = 5{,}0 \cdot 10^5\ \text{Pa}$. Przyjmując $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$, oblicz: a) ile moli $\Delta n$ helu dopompowano, b) o ile wzrosła całkowita energia wewnętrzna $\Delta U$ helu w zbiorniku.'
hint: 'Liczba moli wzrosła od $n_1 = \frac{p_1 V}{RT}$ do $n_2 = \frac{p_2 V}{RT}$, więc $\Delta n = \frac{(p_2 - p_1)V}{RT}$. Do podpunktu b) użyj niezwykle wygodnej postaci $U = \frac{3}{2} p V$!'
parts:
  - label: 'a) Liczba dopompowanych moli helu'
    task: '\begin{gathered}V = 5{,}0 \cdot 10^{-3}\ \text{m}^3,\; T = 300\ \text{K}, \\ p_1 = 2{,}0 \cdot 10^5\ \text{Pa},\; p_2 = 5{,}0 \cdot 10^5\ \text{Pa} \implies \Delta n =\;?\end{gathered}'
    idea: 'Odejmujemy stronami dwa równania Clapeyrona ($p_2 V = n_2 RT$ oraz $p_1 V = n_1 RT$) i wyznaczamy $\Delta n = n_2 - n_1$.'
    steps:
      - eq: '\Delta n = n_2 - n_1 = \frac{(p_2 - p_1) V}{R T}'
        op: 'Podstawiamy $\Delta p = 3{,}0 \cdot 10^5\ \text{Pa}$, $V = 5{,}0 \cdot 10^{-3}\ \text{m}^3$, $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$ i $T = 300\ \text{K}$'
        why: 'Kontrola jednostek: $\frac{\text{Pa}\cdot\text{m}^3}{\text{J/(mol}\cdot\text{K)}\cdot\text{K}} = \text{mol}$.'
      - eq: '\begin{gathered}\Delta n = \frac{3{,}0 \cdot 10^5\ \text{Pa} \cdot 5{,}0 \cdot 10^{-3}\ \text{m}^3}{8{,}31\ \text{J/(mol}\cdot\text{K)} \cdot 300\ \text{K}} \\ = \frac{1500}{2493}\ \text{mol}\end{gathered}'
        op: 'Wykonujemy dzielenie $1500 : 2493 \approx 0{,}602$'
        why: 'Dodano ok. $0{,}60\ \text{mol}$ helu (ok. $2{,}4\ \text{g}$).'
    final: '\Delta n \approx 0{,}60\ \text{mol}'
  - label: 'b) Przyrost całkowitej energii wewnętrznej gazu w zbiorniku'
    task: 'V = 5{,}0 \cdot 10^{-3}\ \text{m}^3,\; \Delta p = 3{,}0 \cdot 10^5\ \text{Pa} \implies \Delta U =\;?'
    idea: 'Mimo stałej temperatury energia wewnętrzna CAŁEGO gazu w zbiorniku wzrosła, ponieważ przybyło cząsteczek ($\Delta n > 0$). Ze wzoru $U = \frac{3}{2} p V$ dostajemy $\Delta U = \frac{3}{2}(p_2 - p_1)V$.'
    steps:
      - eq: '\Delta U = U_2 - U_1 = \frac{3}{2}(p_2 - p_1) V'
        op: 'Podstawiamy $\Delta p = 3{,}0 \cdot 10^5\ \text{Pa}$ oraz $V = 5{,}0 \cdot 10^{-3}\ \text{m}^3$'
        why: 'Kontrola jednostek: $\text{Pa}\cdot\text{m}^3 = \text{N}\cdot\text{m} = \text{J}$. Sprawdzenie przez $\frac{3}{2}\Delta n R T$: $1{,}5 \cdot 0{,}6017 \cdot 8{,}31 \cdot 300 = 2250\ \text{J}$!'
      - eq: '\Delta U = 1{,}5 \cdot 3{,}0 \cdot 10^5\ \text{Pa} \cdot 5{,}0 \cdot 10^{-3}\ \text{m}^3'
        op: 'Mnożymy $1{,}5 \cdot 1500 = 2250\ \text{J}$'
        why: 'Każda z dopompowanych cząsteczek wniosła ze sobą własną energię kinetyczną.'
    final: '\Delta U = 2250\ \text{J} = 2{,}25\ \text{kJ}'
result: 'Dopompowano około $0{,}60\ \text{mol}$ helu, zwiększając całkowitą energię wewnętrzną gazu w zbiorniku dokładnie o $2{,}25\ \text{kJ}$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie stosujesz teorię kinetyczną i równanie Clapeyrona
questions:
  - question: 'Które z poniższych zdań jest fałszywe w modelu gazu doskonałego?'
    options:
      - text: 'Objętość własna cząsteczek jest pomijalnie mała w porównaniu z objętością naczynia'
        feedback: 'To zdanie jest prawdziwe – właśnie jedno z głównych założeń modelu gazu doskonałego.'
      - text: 'Zderzenia cząsteczek między sobą i ze ściankami naczynia są doskonale sprężyste'
        feedback: 'To zdanie jest prawdziwe – dzięki sprężystym zderzeniom całkowita energia kinetyczna gazu izolowanego nie maleje.'
      - text: 'Cząsteczki silnie przyciągają się na odległość, tworząc istotną energię potencjalną gazu'
        correct: true
      - text: 'Cząsteczki poruszają się nieustannie w sposób chaotyczny we wszystkich kierunkach'
        feedback: 'To zdanie jest prawdziwe i stanowi fundament teorii kinetyczno-molekularnej.'
    explanation: 'W modelu gazu doskonałego zakładamy całkowity brak oddziaływań międzycząsteczkowych poza chwilą zderzenia – dlatego energia potencjalna wzajemnych oddziaływań cząsteczek wynosi zero.'
  - question: 'W tym samym zamkniętym pokoju o temperaturze $20\ ^\circ\text{C}$ zmieszano tlen ($\mu_{\text{O}_2} = 32\ \text{g/mol}$) oraz wodór ($\mu_{\text{H}_2} = 2\ \text{g/mol}$). Jak mają się do siebie średnia energia kinetyczna ruchu postępowego oraz prędkość średnia kwadratowa cząsteczek wodoru i tlenu?'
    options:
      - text: 'Cząsteczki wodoru mają 16 razy większą średnią energię kinetyczną i 4 razy większą prędkość'
        feedback: 'Średnia energia kinetyczna $\bar{E}_k = \frac{3}{2} k_B T$ zależy wyłącznie od temperatury – w tym samym pokoju jest taka sama dla obu gazów!'
      - text: 'Cząsteczki obu gazów mają taką samą średnią energię kinetyczną ruchu postępowego, a prędkość średnia kwadratowa cząsteczek wodoru jest 4 razy większa niż tlenu'
        correct: true
      - text: 'Cząsteczki obu gazów mają taką samą średnią energię kinetyczną ruchu postępowego i taką samą prędkość średnią kwadratową'
        feedback: 'Skoro $\frac{1}{2}m_0 v^2$ jest równe, a cząsteczka wodoru jest 16 razy lżejsza, to jej prędkość musi być znacznie większa!'
      - text: 'Cząsteczki tlenu mają większą energię kinetyczną, bo mają większą masę'
        feedback: 'Większa masa tlenu jest dokładnie zrekompensowana mniejszą prędkością cząsteczek – iloczyn $\frac{1}{2}m_0 \overline{v^2} = \frac{3}{2}k_B T$ zależy tylko od $T$.'
    explanation: 'Ponieważ oba gazy mają tę samą temperaturę $T$, mają identyczną średnią energię kinetyczną $\bar{E}_k = \frac{3}{2}k_B T$. Ze wzoru $v_{\text{śr, kw}} = \sqrt{\frac{3RT}{\mu}}$ stosunek prędkości wynosi $\frac{v_{\text{H}_2}}{v_{\text{O}_2}} = \sqrt{\frac{32}{2}} = \sqrt{16} = 4$.'
  - question: 'Szczelnie zamkniętą butlę z gazem doskonałym ogrzano od $27\ ^\circ\text{C}$ do $327\ ^\circ\text{C}$. Ile razy wzrosło ciśnienie gazu w butli?'
    options:
      - text: 'Wzrosło w przybliżeniu 2 razy'
        correct: true
      - text: 'Wzrosło około 12 razy (bo $\frac{327}{27} \approx 12{,}1$)'
        feedback: 'Klasyczna pułapka stopni Celsjusza! Do równania stanu wolno podstawiać WYŁĄCZNIE temperaturę w kelwinach: $T_1 = 300\ \text{K}$, $T_2 = 600\ \text{K}$.'
      - text: 'Wzrosło 4 razy'
        feedback: 'Przy stałej objętości ciśnienie jest proporcjonalne do pierwszej potęgi temperatury $T$ (a nie do $T^2$): $\frac{p_2}{p_1} = \frac{600\ \text{K}}{300\ \text{K}} = 2$.'
      - text: 'Wzrosło $\sqrt{2}$ razy'
        feedback: 'Wartość prędkości średniej kwadratowej cząsteczek wzrosła $\sqrt{2}$ razy, natomiast ciśnienie rośnie liniowo z $T$ (czyli 2 razy).'
    explanation: 'Po przeliczeniu na kelwiny mamy $T_1 = 27 + 273{,}15 \approx 300\ \text{K}$ oraz $T_2 = 327 + 273{,}15 \approx 600\ \text{K}$. Dla stałej objętości i stałej masy $\frac{p_2}{p_1} = \frac{T_2}{T_1} \approx \frac{600}{300} = 2$.'
  - question: 'Pod jakim warunkiem dwukrotne zmniejszenie objętości porcji gazu doskonałego jednoatomowego (bez zmiany liczby moli) NIE zmieni jego energii wewnętrznej $U$?'
    options:
      - text: 'Gdy ciśnienie gazu pozostanie stałe'
        feedback: 'Przy stałym ciśnieniu i zmniejszeniu objętości 2 razy temperatura (a więc i $U = \frac{3}{2}pV$) zmalałaby 2 razy!'
      - text: 'Gdy ciśnienie gazu wzrośnie czterokrotnie'
        feedback: 'Wtedy iloczyn $pV$ (czyli również $U = \frac{3}{2}pV$) wzrósłby dwukrotnie!'
      - text: 'Gdy temperatura gazu pozostanie stała (wówczas ciśnienie wzrośnie dokładnie dwukrotnie)'
        correct: true
      - text: 'To niemożliwe – zmiana objętości zawsze zmienia energię wewnętrzną gazu doskonałego'
        feedback: 'Energia wewnętrzna gazu doskonałego zależy wyłącznie od temperatury ($U = \frac{3}{2}nRT$), a nie od odległości między cząsteczkami, bo cząsteczki nie oddziałują na odległość.'
    explanation: 'Dla stałej liczby moli gazu doskonałego jednoatomowego $U = \frac{3}{2}nRT = \frac{3}{2}pV$. Aby $U$ pozostało niezmienione, temperatura $T$ (a tym samym iloczyn $pV$) musi pozostać stała.'
  - question: 'Ile wynosi energia wewnętrzna $U$ jednoatomowego gazu doskonałego o objętości $V = 4{,}0\ \text{dm}^3$ pod ciśnieniem $p = 1{,}0 \cdot 10^5\ \text{Pa}$?'
    options:
      - text: '$400\ \text{J}$'
        feedback: 'Iloczyn $pV = 400\ \text{J}$, ale w energii wewnętrznej gazu jednoatomowego stoi jeszcze czynnik $\frac{3}{2}$: $U = \frac{3}{2} p V$!'
      - text: '$600\,000\ \text{J}$'
        feedback: 'Zapomniano zamienić decymetry sześcienne na metry sześcienne ($1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$) – wynik jest tysiąc razy za duży.'
      - text: '$200\ \text{J}$'
        feedback: 'Pomnożono $pV$ przez $\frac{1}{2}$ zamiast przez $\frac{3}{2}$.'
      - text: '$600\ \text{J}$'
        correct: true
    explanation: 'Zamieniamy objętość na układ SI: $V = 4{,}0\ \text{dm}^3 = 4{,}0 \cdot 10^{-3}\ \text{m}^3$. Ze wzoru $U = \frac{3}{2} p V$ otrzymujemy $U = 1{,}5 \cdot 1{,}0 \cdot 10^5\ \text{Pa} \cdot 4{,}0 \cdot 10^{-3}\ \text{m}^3 = 600\ \text{J}$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – teoria kinetyczna gazu doskonałego i równanie Clapeyrona
text: |
  - **Model gazu doskonałego:** ogromna liczba punktowych cząsteczek w chaotycznym ruchu, brak oddziaływań na odległość (zero energii potencjalnej) i doskonale sprężyste zderzenia, z których makroskopowo wynika ciśnienie gazu.
  - **Temperatura a ruch cząsteczek:** w skali Kelvina ($T[\text{K}] = t[^\circ\text{C}] + 273{,}15$) średnia energia kinetyczna ruchu postępowego cząsteczki wynosi $\bar{E}_k = \frac{3}{2} k_B T$ i zależy wyłącznie od $T$, a prędkość średnia kwadratowa wynosi $v_{\text{śr, kw}} = \sqrt{\frac{3k_B T}{m_0}} = \sqrt{\frac{3RT}{\mu}}$ (z $\mu$ w $\text{kg/mol}$!).
  - **Energia wewnętrzna gazu jednoatomowego:** $U = \frac{3}{2} n R T = \frac{3}{2} p V$ (dla stałej ilości gazu doskonałego $U$ zależy wyłącznie od temperatury bezwzględnej $T$).
  - **Równanie Clapeyrona i gęstość gazu:** $p V = n R T = \frac{m}{\mu} R T$ oraz $\rho = \frac{p\mu}{RT}$ (zawsze w układzie SI: $\text{Pa}$, $\text{m}^3$, $\text{K}$, $\text{kg/mol}$). Równanie $\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$ stosuj wyłącznie wtedy, gdy liczba moli gazu się nie zmienia!
```
