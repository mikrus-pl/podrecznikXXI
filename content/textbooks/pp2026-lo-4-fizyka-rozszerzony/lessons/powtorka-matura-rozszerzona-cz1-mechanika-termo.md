---
title: 'Powtórka przed maturą rozszerzoną cz. 1: mechanika, bryła sztywna, grawitacja, drgania i termodynamika'
requirements: ["I.9", "I.14", "II.16", "II.20", "III.5", "III.7", "IV.5", "IV.7", "V.5", "VI.8", "VI.15"]
minutes: 50
status: recenzja
goals:
  - rozpoznasz po treści zadania maturalnego właściwy model fizyczny i odpowiedni zestaw praw dla mechaniki, bryły sztywnej, grawitacji, drgań i termodynamiki,
  - unikniesz ośmiu najczęstszych pułapek egzaminacyjnych z fizyki makroskopowej, w tym błędów w tarciu statycznym, zderzeniach, toczeniu bez poślizgu, orbitach i konwencji znaków w termodynamice,
  - rozwiążesz pięć przekrojowych zadań otwartych w formacie maturalnym z pełną kontrolą jednostek SI, założeń i niepewności pomiarowych,
  - ocenisz samodzielnie swój poziom opanowania pierwszej połowy kursu rozszerzonego w ośmiopytaniowym sprawdzianie diagnostycznym.
keywords:
  - powtórka maturalna cz. 1
  - mechanika klasyczna
  - bryła sztywna i toczenie
  - prawa Keplera i orbity
  - drgania harmoniczne
  - pierwsza zasada termodynamiki
  - cykl termodynamiczny i sprawność
  - niepewności pomiarowe i wykresy
---

## Pierwsza połowa matury rozszerzonej: od pomiaru i ruchu po cykle cieplne

Pierwsze dwa lata kursu fizyki rozszerzonej budują spójny obraz świata makroskopowego: od warsztatu pomiarowego i kinematyki, przez dynamikę punktu materialnego i bryły sztywnej, pole grawitacyjne i drgania harmoniczne, aż po termodynamikę gazów i silniki cieplne. Na egzaminie maturalnym zadania z tych działów rzadko stoją osobno – niemal zawsze wymagają **doboru właściwego prawa zachowania** oraz **czujnej kontroli założeń modelu**.

Najwięcej punktów w tej części arkusza traci się nie przez brak znajomości wzorów z karty, lecz przez osiem powtarzalnych pułapek: mylenie tarcia statycznego z jego wartością maksymalną, stosowanie zasady zachowania energii w zderzeniu niesprężystym, pomijanie energii obrotowej przy toczeniu, mylenie wysokości nad planetą z promieniem orbity albo odwrócenie znaku pracy w pierwszej zasadzie termodynamiki. Poniżej masz kompletną mapę ratunkową, zestawienie tych ośmiu pułapek, pięć przekrojowych zadań otwartych i ośmiopytaniowy sprawdzian diagnostyczny.

```recap
title: Mapa ratunkowa – mechanika, bryła sztywna, grawitacja, drgania i termodynamika
prompt: Otwórz wybraną kartę, aby błyskawicznie odświeżyć najważniejsze zależności z pierwszych dwóch lat kursu fizyki rozszerzonej.
tabs:
  - label: Kinematyka, dynamika i pęd
    text: 'W ruchu jednostajnie zmiennym: $v_x = v_{0x} + a_x t$, $\Delta x = v_{0x} t + \frac{1}{2} a_x t^2$, a pole pod wykresem $v_x(t)$ daje przemieszczenie. W rzucie poziomym $t = \sqrt{\frac{2H}{g}}$ i $Z = v_0 t$. W układzie izolowanym pęd całkowity jest zachowany w **każdym** zderzeniu, a energia kinetyczna wyłącznie w zderzeniu doskonale sprężystym.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste
    linkLabel: Otwórz lekcję o zderzeniach i pędzie
  - label: Bryła sztywna i moment pędu
    text: 'Analogia ruchu postępowego i obrotowego: $m \leftrightarrow I$, $F \leftrightarrow M = rF\sin\alpha$, $a \leftrightarrow \varepsilon$, $p \leftrightarrow L = I\omega$. Dla toczenia bez poślizgu $v_{\text{SM}} = \omega R$, a całkowita energia kinetyczna wynosi $E_k = \frac{1}{2}mv_{\text{SM}}^2 + \frac{1}{2}I_{\text{SM}}\omega^2$. Gdy wypadkowy moment sił zewnętrznych wynosi zero, moment pędu $L = I\omega$ jest zachowany.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/dynamika-ruchu-obrotowego-i-moment-bezwladnosci
    linkLabel: Otwórz lekcję o dynamice bryły sztywnej
  - label: Grawitacja i drgania harmoniczne
    text: 'Na orbicie kołowej o promieniu $r = R + h$: $v = \sqrt{\frac{GM}{r}}$, $\frac{T_1^2}{r_1^3} = \frac{T_2^2}{r_2^3}$ oraz energia całkowita $E = -\frac{GMm}{2r}$. W ruchu harmonicznym $x(t) = A\sin(\omega t + \varphi_0)$, $v_{\max} = \omega A$, $a_{\max} = \omega^2 A$; okres sprężyny to $T = 2\pi\sqrt{\frac{m}{k}}$, a wahadła matematycznego (dla małych kątów) $T = 2\pi\sqrt{\frac{l}{g}}$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/orbity-prawa-keplera-i-predkosci-kosmiczne
    linkLabel: Otwórz lekcję o orbitach i prawach Keplera
  - label: Termodynamika i silniki cieplne
    text: 'Równanie stanu gazu doskonałego: $pV = nRT$ (temperatura ZAWSZE w kelwinach!). Pierwsza zasada termodynamiki w konwencji szkolnej: $\Delta U = Q + W$, gdzie $W > 0$ oznacza pracę sił zewnętrznych nad gazem (sprężanie, $\Delta V < 0$), a praca wykonana przez gaz to $W_{\text{gazu}} = -W = p\Delta V > 0$ przy rozprężaniu. Sprawność silnika: $\eta = \frac{W_{\text{uż}}}{Q_{\text{pob}}} \le 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}}$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/cykle-termodynamiczne-silniki-pompy-i-druga-zasada
    linkLabel: Otwórz lekcję o cyklach i silnikach cieplnych
```

## Osiem kluczowych pułapek maturalnych z mechaniki i termodynamiki

Przejrzyj poniższą tabelę przed rozpoczęciem zadań otwartych. Przy każdej pułapce znajdziesz bezpośredni link do lekcji z klasy I lub II, w której dana zasada została wyprowadzona od podstaw.

| Pułapka maturalna | Na czym polega błąd | Jak rozwiązać bezbłędnie |
|---|---|---|
| **1. Podstawienie $T_s = \mu_s N$ bez sprawdzenia, czy ciało ruszy** | Wartość $\mu_s N$ to wyłącznie **górna granica** tarcia statycznego. Jeśli siła usiłująca przesunąć ciało jest mniejsza niż $\mu_s N$, ciało stoi i tarcie statyczne jest równe dokładnie tej sile. | Zawsze najpierw oblicz granicę $T_{s,\max} = \mu_s N$ i porównaj ją z siłą ciągnącą lub zsuwającą $mg\sin\alpha$. Dopiero przekroczenie $T_{s,\max}$ uruchamia ruch i tarcie kinetyczne $T_k = \mu_k N$. Powtórka: [Zasady dynamiki, tarcie i układy ciał](/lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial). |
| **2. Zachowanie energii kinetycznej w zderzeniu niesprężystym** | Przy sczepieniu się ciał (np. kulka z plasteliną, pocisk w klocku) znaczna część energii kinetycznej zamienia się w energię wewnętrzną – równanie $E_{k,\text{przed}} = E_{k,\text{po}}$ jest fałszywe! | Rozdziel zadanie na etapy: podczas zderzenia stosuj wyłącznie **zasadę zachowania pędu**, a dopiero po zderzeniu (np. podczas wznoszenia wahadła lub lotu bez oporu) stosuj zasadę zachowania energii mechanicznej. Powtórka: [Zderzenia sprężyste i niesprężyste](/lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste). |
| **3. Pominięcie energii obrotowej $\frac{1}{2}I_{\text{SM}}\omega^2$ w toczeniu** | Zapis $mgh = \frac{1}{2}mv^2$ działa dla klocka zsuwającego się bez tarcia, ale zawodzi dla kuli, walca czy obręczy staczających się bez poślizgu, bo część $mgh$ rozpędza obrót bryły. | W toczeniu bez poślizgu łącz warunek $v = \omega R$ z pełnym bilansem $mgh = \frac{1}{2}mv^2 + \frac{1}{2}I_{\text{SM}}\omega^2$. Jeśli $I_{\text{SM}} = c\,mR^2$, prędkość wynosi $v = \sqrt{\frac{2gh}{1 + c}}$. Powtórka: [Dynamika ruchu obrotowego i moment bezwładności](/lekcja/pp2026-lo-2-fizyka-rozszerzony/dynamika-ruchu-obrotowego-i-moment-bezwladnosci). |
| **4. Mylenie wysokości nad planetą $h$ z promieniem orbity $r$** | W prawie powszechnego ciążenia $F = G\frac{Mm}{r^2}$ oraz w III prawie Keplera odległość $r$ mierzy się od **środka** planety, a nie od jej powierzchni ($r = R + h$). | Gdy w treści zadania podano wysokość $h$ (np. „na wysokości równej promieniowi Ziemi”), natychmiast zapisuj $r = R_Z + h = 2 R_Z$, zanim podstawisz do jakiegokolwiek wzoru. Powtórka: [Prawo powszechnego ciążenia i pole grawitacyjne](/lekcja/pp2026-lo-2-fizyka-rozszerzony/prawo-powszechnego-ciazenia-i-pole-grawitacyjne). |
| **5. Brak znaku minus w energii potencjalnej $E_p = -G\frac{Mm}{r}$** | Energia wiązania grawitacyjnego satelity jest ujemna; pominięcie minusa sugerowałoby błędnie, że przeniesienie satelity na wyższą orbitę uwalnia energię, a nie wymaga pracy silników! | Pamiętaj oba znaki naraz: na orbicie kołowej $E_k = +\frac{GMm}{2r}$, $E_p = -\frac{GMm}{r}$, a energia całkowita $E = -\frac{GMm}{2r}$. Na wyższej orbicie prędkość $v$ maleje, lecz energia całkowita $E$ **rośnie** (jest bliższa zeru). Powtórka: [Orbity, prawa Keplera i prędkości kosmiczne](/lekcja/pp2026-lo-2-fizyka-rozszerzony/orbity-prawa-keplera-i-predkosci-kosmiczne). |
| **6. Mylenie zależności okresu wahadła i sprężyny od masy oraz $g$** | Intuicja podpowiada mylnie, że cięższe wahadło waha się wolniej, albo że sprężyna na Księżycu ma dłuższy okres drgań niż na Ziemi. | Okres wahadła matematycznego $T = 2\pi\sqrt{\frac{l}{g}}$ zależy od $l$ i $g$, ale **nie zależy od masy**; okres ciężarka na sprężynie $T = 2\pi\sqrt{\frac{m}{k}}$ zależy od $m$ i $k$, ale **nie zależy od $g$** (zmienia się tylko położenie równowagi!). Powtórka: [Wahadło, sprężyna i wyznaczanie g](/lekcja/pp2026-lo-2-fizyka-rozszerzony/wahadlo-sprezyna-i-wyznaczanie-g). |
| **7. Zły znak pracy w $\Delta U = Q + W$ lub temperatura w $^\circ\text{C}$** | Wstawienie $t = 27^\circ\text{C}$ zamiast $T = 300\ \text{K}$ do $pV = nRT$ niszczy wynik o rząd wielkości, a pomylenie pracy gazu $W_{\text{gazu}} = p\Delta V$ z pracą sił zewnętrznych $W = -p\Delta V$ odwraca bilans ciepła. | W konwencji szkolnej $\Delta U = Q + W$ sprężanie ($\Delta V < 0$) daje $W > 0$, a rozprężanie ($\Delta V > 0$) daje $W < 0$ (wtedy $W_{\text{gazu}} = -W > 0$). Każdą temperaturę natychmiast przeliczaj na kelwiny: $T[\text{K}] = t[^\circ\text{C}] + 273{,}15$. Powtórka: [Pierwsza zasada termodynamiki i przemiany gazowe](/lekcja/pp2026-lo-2-fizyka-rozszerzony/pierwsza-zasada-termodynamiki-i-przemiany-gazowe). |
| **8. Dzielenie przez ciepło netto zamiast ciepła pobranego w sprawności $\eta$** | Wstawienie do mianownika $Q_{\text{netto}} = Q_{\text{pob}} - |Q_{\text{odd}}|$ zamiast wyłącznie ciepła pobranego $Q_{\text{pob}}$ daje zawsze $W_{\text{uż}}/Q_{\text{netto}} = 100\%$, co łamie II zasadę termodynamiki! | Sprawność silnika cieplnego to stosunek pracy użytecznej (pola pętli na wykresie $p(V)$) do sumy **wyłącznie dodatnich** porcji ciepła $Q_{\text{pob}}$ dostarczonych do gazu w trakcie cyklu: $\eta = \frac{W_{\text{uż}}}{Q_{\text{pob}}}$. Powtórka: [Zadania przekrojowe: termodynamika i cykle](/lekcja/pp2026-lo-2-fizyka-rozszerzony/zadania-przekrojowe-termodynamika-i-cykle). |

```scene
experiment: 'Porównaj położenia po takim samym czasie. Której bryle obrót zabiera największą część energii? Sprawdź kolejność na mecie przy innej wysokości.'
model: fizyka/wyscig-bryl
title: 'Która bryła pierwsza dotrze do mety?'
caption: 'Wspólna równia, start ze spoczynku i toczenie bez poślizgu. Każdy tor przedstawia tę samą długość równi. Przewiń wyścig suwakiem czasu. Wyniki pojawiają się dopiero na mecie. Po dotarciu do mety rysunek bryły zatrzymuje się.'
height: 434
start: steps
controls:
  - { id: 'czas', playbackSeconds: 6, label: 'Czas w % czasu kuli', type: 'slider', min: 0, max: 120, step: 1, unit: '%', value: 0 }
  - { id: 'wysokosc', label: 'Wysokość startu', type: 'slider', min: 0.5, max: 3, step: 0.5, unit: 'm', value: 1 }
steps:
  - title: 'Przed startem'
    text: 'Porównaj wartości k. Która bryła potrzebuje najmniej energii na obrót przy tej samej masie i szybkości środka masy? Wytypuj zwycięzcę i uruchom wyścig.'
    state: { czas: 0, wysokosc: 1 }
  - title: 'Meta kuli'
    text: 'Kula właśnie kończy zjazd. Przesuwaj czas co 1% i odczytaj kolejność pozostałych brył.'
    state: { czas: 100, wysokosc: 1 }
  - title: 'Dwa razy wyżej'
    text: 'Zmień wysokość startu. Kolejność zostaje taka sama. Sprawdź, czy dwukrotnie większa wysokość oznacza dwukrotnie większą szybkość.'
    state: { czas: 120, wysokosc: 2 }
```

## Pięć przekrojowych zadań otwartych do samodzielnej próby

Zanim sięgniesz po kartkę, rozwiń w razie potrzeby kartę szybkich narzędzi matematycznych wykorzystywanych w mechanice, grawitacji i termodynamice.

```recap
title: Szybkie narzędzia matematyczne do części 1
prompt: Rozwiń kartę, jeśli chcesz odświeżyć nachylenie prostej na wykresie, trygonometrię na równi, równania kwadratowe lub działania na potęgach ułamkowych.
tabs:
  - label: Prosta trendu i współczynnik kierunkowy
    text: 'Dla prostej $y = a_{\text{pr}} x + b$ współczynnik kierunkowy obliczamy z dwóch szeroko rozstawionych punktów leżących **na samej prostej**: $a_{\text{pr}} = \frac{y_B - y_A}{x_B - x_A}$, zachowując jednostki obu osi! Jeśli z modelu $T^2 = \frac{4\pi^2}{g} l$ wynika liniowa zależność $T^2(l)$, to $a_{\text{pr}} = \frac{4\pi^2}{g}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: Otwórz lekcję o wykresach i dopasowaniu prostej
  - label: Trygonometria na równi i w wektorach
    text: 'Dla równi o kącie $\alpha$: składowa równoległa ciężaru $Q_\parallel = mg\sin\alpha$, nacisk $N = mg\cos\alpha$, a stosunek $\frac{\sin\alpha}{\cos\alpha} = \tan\alpha$. Zawsze wykonuj test graniczny: dla $\alpha = 30^\circ$ mamy $\sin 30^\circ = \frac{1}{2}$ i $\cos 30^\circ = \frac{\sqrt{3}}{2} \approx 0{,}866$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o trygonometrii kąta ostrego
  - label: Potęgi i pierwiastki w III prawie Keplera
    text: 'Gdy z relacji $\frac{T_2^2}{T_1^2} = \left(\frac{r_2}{r_1}\right)^3$ wyznaczasz stosunek okresów, wyciągasz pierwiastek kwadratowy: $\frac{T_2}{T_1} = \left(\frac{r_2}{r_1}\right)^{3/2} = \sqrt{\left(\frac{r_2}{r_1}\right)^3}$. Dla dwukrotnie większego promienia orbity daje to $2^{3/2} = 2\sqrt{2} \approx 2{,}83$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Pola figur pod wykresem
    text: 'W fizyce pole pod wykresem ma ścisły sens fizyczny: pod $v(t)$ daje przemieszczenie, pod $F(x)$ pracę siły zmiennej, a pod $p(V)$ pracę objętościową gazu (pole trójkąta $\frac{1}{2}\Delta p\Delta V$, pole trapezu $\frac{p_1 + p_2}{2}\Delta V$). Pamiętaj o przeliczeniu osi na jednostki SI ($\text{Pa}$ i $\text{m}^3$), bo $1\ \text{Pa}\cdot\text{m}^3 = 1\ \text{J}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Otwórz lekcję o pracy i polu pod wykresem
```

Rozwiąż poniższe pięć zadań samodzielnie na kartce, pilnując wyprowadzeń na literach, znaków i jednostek, a dopiero potem sprawdź rozwiązanie krok po kroku.

```reveal
title: 'Zadanie 1: Linearyzacja wykresu wahadła, zapis z niepewnością i drgania harmoniczne'
prompt: 'a) W doświadczeniu z wahadłem matematycznym (małe kąty wychylenia) zlinearyzowano zależność okresu $T$ od długości nici $l$, sporządzając wykres $T^2(l)$. Dopasowana prosta trendu przechodzi przez dwa szeroko rozstawione punkty odczytane z samej prostej: $A(0{,}00\ \text{m};\; 0{,}00\ \text{s}^2)$ oraz $B(1{,}00\ \text{m};\; 4{,}04\ \text{s}^2)$. Oblicz współczynnik kierunkowy tej prostej $a_{\text{pr}}$ (wraz z jednostką), wyznacz wartość przyspieszenia ziemskiego $g$ oraz zapisz poprawnie wynik $g \pm \Delta g$, jeśli niepewność wynosi $\Delta g = 0{,}23\ \text{m/s}^2$ (zaokrąglij niepewność do jednej cyfry znaczącej). b) Dla wahadła o długości $l = 1{,}00\ \text{m}$ (przy wyznaczonym $g = 9{,}8\ \text{m/s}^2$) wychylonego na małą amplitudę liniową $A = 6{,}0\ \text{cm}$ oblicz częstość kołową $\omega$, maksymalną wartość prędkości $v_{\max}$ oraz maksymalną wartość przyspieszenia stycznego $a_{\max}$ ciężarka.'
hint: 'W podpunkcie a) podnieś do kwadratu wzór $T = 2\pi\sqrt{\frac{l}{g}}$, aby zobaczyć, że $a_{\text{pr}} = \frac{4\pi^2}{g}$, skąd $g = \frac{4\pi^2}{a_{\text{pr}}}$. Zaokrąglij niepewność $\Delta g = 0{,}23\ \text{m/s}^2$ do jednej cyfry znaczącej, a wynik $g$ dopasuj do tego samego rzędu dziesiętnego. W podpunkcie b) zamień $A$ na metry i użyj zależności $v_{\max} = \omega A$ oraz $a_{\max} = \omega^2 A$.'
idea: 'Zadanie łączy analizę danych pomiarowych (linearyzacja zależności pierwiastkowej i reguły zapisu z niepewnością) z kinematyką drgań harmonicznych.'
parts:
  - label: 'a) Nachylenie prostej T²(l) i zapis wyniku g ± Δg'
    task: 'a_{\text{pr}} = \;?, \quad g \pm \Delta g = \;?'
    steps:
      - text: 'Podnosimy obustronnie do kwadratu wzór na okres wahadła matematycznego dla małych kątów wychylenia $T = 2\pi\sqrt{\frac{l}{g}}$, aby otrzymać funkcję liniową $T^2(l)$:'
        eq: 'T^2 = \frac{4\pi^2}{g} \cdot l \implies a_{\text{pr}} = \frac{4\pi^2}{g}'
        op: 'Obliczamy współczynnik kierunkowy $a_{\text{pr}}$ z dwóch odległych punktów prostej trendu $A$ i $B$'
        why: 'Punkt $A$ i punkt $B$ leżą daleko od siebie na dopasowanej prostej, co minimalizuje błąd odczytu nachylenia.'
      - eq: '\begin{gathered} a_{\text{pr}} = \frac{T_B^2 - T_A^2}{l_B - l_A} \\ = \frac{4{,}04\ \text{s}^2 - 0{,}00\ \text{s}^2}{1{,}00\ \text{m} - 0{,}00\ \text{m}} = 4{,}04\ \frac{\text{s}^2}{\text{m}} \end{gathered}'
        op: 'Wyznaczamy przyspieszenie ziemskie $g$ ze związku $a_{\text{pr}} = \frac{4\pi^2}{g}$ i podstawiamy $\pi \approx 3{,}1416$'
        why: 'Kontrola jednostek: $\frac{1}{\text{s}^2/\text{m}} = \text{m/s}^2$, co jest poprawną jednostką przyspieszenia.'
      - eq: '\begin{gathered} g = \frac{4\pi^2}{a_{\text{pr}}} = \frac{4 \cdot (3{,}1416)^2}{4{,}04\ \text{s}^2/\text{m}} \\ = \frac{39{,}478}{4{,}04}\ \frac{\text{m}}{\text{s}^2} \approx 9{,}77\ \text{m/s}^2 \end{gathered}'
        op: 'Zaokrąglamy niepewność $\Delta g = 0{,}23\ \text{m/s}^2$ do jednej cyfry znaczącej ($\Delta g = 0{,}2\ \text{m/s}^2$) i dopasowujemy rząd dziesiętny wyniku $g$'
        why: 'Niepewność $\Delta g = 0{,}2\ \text{m/s}^2$ ma ostatnią cyfrę na pierwszym miejscu po przecinku (części dziesiąte), więc wynik $9{,}77$ zaokrąglamy również do części dziesiątych: $9{,}8$.'
    final: '\begin{gathered} a_{\text{pr}} = 4{,}04\ \text{s}^2/\text{m} \\ g = (9{,}8 \pm 0{,}2)\ \text{m/s}^2 \end{gathered}'
  - label: 'b) Częstość kołowa, prędkość maksymalna i przyspieszenie maksymalne'
    task: '\omega = \;?, \quad v_{\max} = \;?, \quad a_{\max} = \;?'
    steps:
      - text: 'Dla wahadła matematycznego częstość kołowa wynosi $\omega = \frac{2\pi}{T} = \sqrt{\frac{g}{l}}$. Zamieniamy amplitudę na metry: $A = 6{,}0\ \text{cm} = 0{,}060\ \text{m}$.'
        eq: '\omega = \sqrt{\frac{g}{l}} = \sqrt{\frac{9{,}8\ \text{m/s}^2}{1{,}00\ \text{m}}} = \sqrt{9{,}8\ \text{s}^{-2}} \approx 3{,}13\ \text{rad/s}'
        op: 'Obliczamy maksymalną wartość prędkości ciężarka (w położeniu równowagi) ze wzoru $v_{\max} = \omega A$'
        why: 'W ruchu harmonicznym prędkość osiąga maksimum przy przejściu przez położenie równowagi, a jednostka $\text{s}^{-1} \cdot \text{m} = \text{m/s}$ zgadza się z jednostką prędkości.'
      - eq: '\begin{gathered} v_{\max} = \omega A \\ = 3{,}13\ \text{rad/s} \cdot 0{,}060\ \text{m} \approx 0{,}188\ \text{m/s} \end{gathered}'
        op: 'Obliczamy maksymalną wartość przyspieszenia stycznego (w skrajnym wychyleniu) ze wzoru $a_{\max} = \omega^2 A = \frac{g}{l} A$'
        why: 'Użycie dokładnego $\omega^2 = \frac{g}{l} = 9{,}8\ \text{s}^{-2}$ uniknie błędu z zaokrąglenia $\omega$.'
      - eq: '\begin{gathered} a_{\max} = \omega^2 A = \frac{g}{l} A \\ = 9{,}8\ \text{s}^{-2} \cdot 0{,}060\ \text{m} \end{gathered}'
        op: 'Wykonujemy mnożenie ($0{,}588\ \text{m/s}^2$) i zaokrąglamy wszystkie wyniki końcowe do dwóch cyfr znaczących (tyle mają dane $A = 6{,}0\ \text{cm}$ i $g = 9{,}8\ \text{m/s}^2$)'
        why: 'Znakomita kontrola fizyczna: dla $A = 0{,}060\ \text{m}$ i $l = 1{,}00\ \text{m}$ maksymalny kąt wychylenia to $\sin\theta_{\max} \approx 0{,}060$ ($\approx 3{,}4^\circ$), więc warunek małych kątów jest spełniony, a $a_{\max} = g\sin\theta_{\max} \approx 0{,}59\ \text{m/s}^2$.'
    final: '\omega \approx 3{,}1\ \text{rad/s}, \quad v_{\max} \approx 0{,}19\ \text{m/s}, \quad a_{\max} \approx 0{,}59\ \text{m/s}^2'
result: 'Współczynnik kierunkowy prostej $T^2(l)$ wynosi $4{,}04\ \text{s}^2/\text{m}$, skąd $g = (9{,}8 \pm 0{,}2)\ \text{m/s}^2$. Dla wahadła o długości $1{,}00\ \text{m}$ i amplitudzie $6{,}0\ \text{cm}$ mamy $\omega \approx 3{,}1\ \text{rad/s}$, $v_{\max} \approx 0{,}19\ \text{m/s}$ oraz $a_{\max} \approx 0{,}59\ \text{m/s}^2$.'
```

```reveal
title: 'Zadanie 2: Zderzenie doskonale niesprężyste na krawędzi stołu i rzut poziomy'
prompt: 'Po idealnie gładkim poziomym blacie stołu o wysokości $H = 0{,}80\ \text{m}$ ślizga się bez tarcia metalowy krążek o masie $m_1 = 0{,}20\ \text{kg}$ z prędkością $v_1 = 6{,}0\ \text{m/s}$. Tuż przy samej krawędzi stołu uderza centralnie w spoczywający krążek z plasteliny o masie $m_2 = 0{,}40\ \text{kg}$ i skleja się z nim w jedną bryłę. Przyjmujemy $g = 10\ \text{m/s}^2$ i zaniedbujemy opór powietrza. a) Oblicz wartość prędkości $u$ połączonych krążków tuż po zderzeniu oraz ilość energii mechanicznej $\Delta E_{\text{wew}}$ zamienionej w ciepło i odkształcenie. b) Oblicz czas lotu $t$, zasięg poziomy $Z$ oraz wartość prędkości końcowej $v_k$ połączonych krążków tuż przed uderzeniem o podłogę.'
hint: 'W podpunkcie a) w zderzeniu doskonale niesprężystym zachowany jest wyłącznie **pęd**, a nie energia kinetyczna! Energię zamienioną w ciepło policz jako różnicę $E_{k,\text{przed}} - E_{k,\text{po}}$. W podpunkcie b) połączona bryła wykonuje rzut poziomy z prędkością początkową $u$ z wysokości $H$.'
idea: 'Klasyczny dwuetapowy model maturalny: etap 1 (zderzenie) rozwiązujemy z zasady zachowania pędu, a etap 2 (lot swobodny bez oporów) z kinematyki rzutu poziomego i twierdzenia Pitagorasa dla składowych prędkości.'
parts:
  - label: 'a) Prędkość po zderzeniu i strata energii kinetycznej'
    task: 'u = \;?, \quad \Delta E_{\text{wew}} = \;?'
    steps:
      - text: 'Podczas bardzo krótkiego zderzenia układ obu krążków jest izolowany w kierunku poziomym, więc stosujemy zasadę zachowania pędu (oś $Ox$ zgodnie z kierunkiem ruchu pierwszego krążka):'
        eq: 'm_1 v_1 + m_2 \cdot 0 = (m_1 + m_2) u'
        op: 'Dzielimy obie strony przez sumę mas $(m_1 + m_2)$ i podstawiamy dane liczbowe'
        why: 'Zderzenie jest doskonale niesprężyste, więc po zderzeniu oba krążki poruszają się razem ze wspólną prędkością $u$.'
      - eq: '\begin{gathered} u = \frac{m_1 v_1}{m_1 + m_2} = \frac{0{,}20\ \text{kg} \cdot 6{,}0\ \text{m/s}}{0{,}20\ \text{kg} + 0{,}40\ \text{kg}} \\ = \frac{1{,}2\ \text{kg}\cdot\text{m/s}}{0{,}60\ \text{kg}} = 2{,}0\ \text{m/s} \end{gathered}'
        op: 'Obliczamy energię kinetyczną układu przed zderzeniem ($E_{k,\text{przed}}$) oraz tuż po zderzeniu ($E_{k,\text{po}}$)'
        why: 'Porównanie obu energii pozwala wyznaczyć ilość energii zamienionej w ciepło i trwałe odkształcenie plasteliny.'
      - eq: '\begin{gathered} E_{k,\text{przed}} = \frac{1}{2} m_1 v_1^2 = \frac{1}{2} \cdot 0{,}20\ \text{kg} \cdot (6{,}0\ \text{m/s})^2 = 3{,}6\ \text{J} \\ E_{k,\text{po}} = \frac{1}{2} (m_1 + m_2) u^2 = \frac{1}{2} \cdot 0{,}60\ \text{kg} \cdot (2{,}0\ \text{m/s})^2 = 1{,}2\ \text{J} \end{gathered}'
        op: 'Odejmujemy $E_{k,\text{po}}$ od $E_{k,\text{przed}}$, aby obliczyć $\Delta E_{\text{wew}}$'
        why: 'Aż dwie trzecie początkowej energii kinetycznej ($2{,}4\ \text{J}$ z $3{,}6\ \text{J}$) przeszło w energię wewnętrzną – to dobitny dowód, dlaczego w zderzeniu niesprężystym nie wolno przyrównywać energii kinetycznych!'
    final: 'u = 2{,}0\ \text{m/s}, \quad \Delta E_{\text{wew}} = 3{,}6\ \text{J} - 1{,}2\ \text{J} = 2{,}4\ \text{J}'
  - label: 'b) Czas lotu, zasięg poziomy i prędkość końcowa w rzucie poziomym'
    task: 't = \;?, \quad Z = \;?, \quad v_k = \;?'
    steps:
      - text: 'W pionie połączona bryła spada swobodnie z wysokości $H = 0{,}80\ \text{m}$ (niezależnie od składowej poziomej $u$), więc $H = \frac{1}{2}g t^2$:'
        eq: '\begin{gathered} t = \sqrt{\frac{2H}{g}} = \sqrt{\frac{2 \cdot 0{,}80\ \text{m}}{10\ \text{m/s}^2}} \\ = \sqrt{0{,}16\ \text{s}^2} = 0{,}40\ \text{s} \end{gathered}'
        op: 'Obliczamy zasięg poziomy $Z = u t$ oraz wartości obu składowych prędkości tuż przed uderzeniem w podłogę'
        why: 'W poziomie brak sił oporu ($v_x = u = \text{const}$), a w pionie prędkość rośnie jednostajnie z przyspieszeniem $g$ ($v_y = gt$).'
      - eq: '\begin{gathered} Z = u \cdot t = 2{,}0\ \text{m/s} \cdot 0{,}40\ \text{s} = 0{,}80\ \text{m} \\ v_x = 2{,}0\ \text{m/s}, \qquad v_y = g t = 10\ \text{m/s}^2 \cdot 0{,}40\ \text{s} = 4{,}0\ \text{m/s} \end{gathered}'
        op: 'Składamy prostopadłe składowe $v_x$ i $v_y$ z twierdzenia Pitagorasa, aby obliczyć wartość prędkości końcowej $v_k$'
        why: 'Można to natychmiast skontrolować z zasady zachowania energii w locie: $v_k = \sqrt{u^2 + 2gH} = \sqrt{4 + 16} = \sqrt{20}\ \text{m/s}$ – pełna zgodność!'
    final: '\begin{gathered} t = 0{,}40\ \text{s}, \quad Z = 0{,}80\ \text{m} \\ v_k = \sqrt{2{,}0^2 + 4{,}0^2}\ \text{m/s} = \sqrt{20}\ \text{m/s} \approx 4{,}5\ \text{m/s} \end{gathered}'
result: 'Tuż po zderzeniu sklejone krążki mają prędkość $2{,}0\ \text{m/s}$, a $2{,}4\ \text{J}$ energii zamienia się w energię wewnętrzną. W rzucie poziomym spadają przez $0{,}40\ \text{s}$, osiągając zasięg $0{,}80\ \text{m}$ i prędkość końcową $4{,}5\ \text{m/s}$.'
```

```reveal
prediction:
  question: 'Którą część energii kinetycznej toczącego się pełnego walca stanowi obrót?'
  choices:
    - label: '$1/2$'
      spoken: 'Jedna druga'
      correct: false
      feedback: 'Energia obrotu to połowa energii postępowej. W mianowniku potrzebujesz sumy obu energii.'
    - label: '$1/3$'
      spoken: 'Jedna trzecia'
      correct: true
      feedback: 'Wstaw $I=mR^2/2$ i $\omega=v/R$. Dostajesz $E_{\rm obr}=mv^2/4$, a $E_{\rm post}=mv^2/2$. Obrót ma jedną część z trzech.'
title: 'Zadanie 3: Toczenie jednorodnego walca bez poślizgu z równi pochyłej'
prompt: 'Jednorodny pełny walec o masie $m = 6{,}0\ \text{kg}$ i promieniu $R$ (moment bezwładności względem osi symetrii wynosi $I_{\text{SM}} = \frac{1}{2}mR^2$) stacza się bez poślizgu ze spoczynku z równi pochyłej o wysokości $h = 1{,}5\ \text{m}$ i kącie nachylenia $\alpha = 30^\circ$. Przyjmujemy $g = 10\ \text{m/s}^2$, $\sin 30^\circ = 0{,}50$, $\cos 30^\circ \approx 0{,}866$. a) Wyprowadź na literach wzór na prędkość środka masy walca $v$ u podnóża równi i oblicz jej wartość liczbową; porównaj wynik z prędkością klocka zsuwającego się bez tarcia z tej samej wysokości. b) Z równań dynamiki ruchu postępowego i obrotowego wyznacz przyspieszenie środka masy $a$, wartość siły tarcia statycznego $T_s$ oraz minimalny współczynnik tarcia statycznego $\mu_{s,\min}$ gwarantujący brak poślizgu.'
hint: 'W podpunkcie a) tarcie statyczne w punkcie styku nie wykonuje pracy, bo chwilowa prędkość punktu styku wynosi zero! Zastosuj zasadę zachowania energii z warunkiem $v = \omega R$. W podpunkcie b) zapisz układ dwóch równań: $mg\sin\alpha - T_s = ma$ (ruch postępowy) oraz $T_s R = I_{\text{SM}}\varepsilon$ z $\varepsilon = \frac{a}{R}$ (ruch obrotowy).'
idea: 'Zadanie pokazuje dwa komplementarne opisy bryły sztywnej: metoda energetyczna natychmiast daje prędkość końcową (niezależną od masy $m$ i promienia $R$), a metoda dynamiczna ujawnia wartość siły tarcia statycznego, bez której walec nie mógłby się rozkręcać.'
parts:
  - label: 'a) Prędkość środka masy u podnóża równi z bilansu energii'
    task: 'v = \;?'
    steps:
      - text: 'W toczeniu bez poślizgu punkt styku walca z równią chwilowo spoczywa, więc siła tarcia statycznego nie rozprasza energii mechanicznej. Energia potencjalna $mgh$ przechodzi w sumę energii kinetycznej ruchu postępowego i obrotowego:'
        eq: 'm g h = \frac{1}{2} m v^2 + \frac{1}{2} I_{\text{SM}} \omega^2'
        op: 'Podstawiamy moment bezwładności walca $I_{\text{SM}} = \frac{1}{2}mR^2$ oraz warunek braku poślizgu $\omega = \frac{v}{R}$'
        why: 'Związek kinematyczny $v = \omega R$ sprowadza obie formy energii kinetycznej do jednej niewiadomej $v$, a promień $R$ skraca się.'
      - eq: '\begin{gathered} m g h = \frac{1}{2} m v^2 + \frac{1}{2} \left(\frac{1}{2} m R^2\right) \left(\frac{v}{R}\right)^2 \\ m g h = \frac{1}{2} m v^2 + \frac{1}{4} m v^2 = \frac{3}{4} m v^2 \end{gathered}'
        op: 'Dzielimy obie strony przez masę $m$, wyznaczamy $v$ i podstawiamy dane $g = 10\ \text{m/s}^2$, $h = 1{,}5\ \text{m}$'
        why: 'Masa $m$ również skraca się – każdy jednorodny pełny walec stacza się z tej samej wysokości z identyczną prędkością.'
      - eq: '\begin{gathered} v = \sqrt{\frac{4}{3} g h} \\ = \sqrt{\frac{4}{3} \cdot 10\ \text{m/s}^2 \cdot 1{,}5\ \text{m}} = \sqrt{20\ \text{m}^2/\text{s}^2} \approx 4{,}47\ \text{m/s} \end{gathered}'
        op: 'Dla porównania obliczamy prędkość klocka zsuwającego się bez tarcia ($v_{\text{kl}} = \sqrt{2gh} = \sqrt{30} \approx 5{,}48\ \text{m/s}$) i zaokrąglamy obie prędkości do dwóch cyfr znaczących'
        why: 'Walec jest wolniejszy niż klocek bez tarcia, ponieważ dokładnie jedna trzecia energii potencjalnej ($\frac{1/4}{3/4} = \frac{1}{3}$) została zmagazynowana w ruchu obrotowym.'
    final: 'v = \sqrt{\frac{4}{3}gh} \approx 4{,}5\ \text{m/s}\ \ (< v_{\text{kl}} \approx 5{,}5\ \text{m/s})'
  - label: 'b) Przyspieszenie, siła tarcia statycznego i minimalny współczynnik tarcia'
    task: 'a = \;?, \quad T_s = \;?, \quad \mu_{s,\min} = \;?'
    steps:
      - text: 'Zapisujemy II zasadę dynamiki dla ruchu postępowego środka masy wzdłuż równi oraz dla ruchu obrotowego wokół osi przechodzącej przez środek masy (z warunkiem $\varepsilon = \frac{a}{R}$):'
        eq: '\begin{gathered} m g \sin\alpha - T_s = m a \\ T_s R = I_{\text{SM}} \varepsilon = \left(\frac{1}{2} m R^2\right) \frac{a}{R} \implies T_s = \frac{1}{2} m a \end{gathered}'
        op: 'Podstawiamy $T_s = \frac{1}{2}ma$ do pierwszego równania i wyznaczamy przyspieszenie $a$'
        why: 'Eliminacja nieznanej siły tarcia $T_s$ pozwala od razu wyznaczyć przyspieszenie środka masy walca.'
      - eq: '\begin{gathered} m g \sin\alpha - \frac{1}{2} m a = m a \implies m g \sin\alpha = \frac{3}{2} m a \\ a = \frac{2}{3} g \sin\alpha = \frac{2}{3} \cdot 10\ \text{m/s}^2 \cdot 0{,}50 \approx 3{,}33\ \text{m/s}^2 \end{gathered}'
        op: 'Wstawiamy przyspieszenie $a = \frac{2}{3}g\sin\alpha$ do wyrażenia na siłę tarcia $T_s = \frac{1}{2}ma$'
        why: 'Otrzymujemy dokładny wzór $T_s = \frac{1}{3}mg\sin\alpha$ bez zaokrągleń pośrednich.'
      - eq: '\begin{gathered} T_s = \frac{1}{3} m g \sin\alpha \\ = \frac{1}{3} \cdot 6{,}0\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 0{,}50 = 10\ \text{N} \end{gathered}'
        op: 'Nakładamy warunek braku poślizgu $T_s \le \mu_s N$ z naciskiem $N = mg\cos\alpha$, aby wyznaczyć $\mu_{s,\min}$'
        why: 'Jeśli rzeczywisty współczynnik tarcia byłby mniejszy od $\mu_{s,\min}$, podłoże nie zapewniłoby siły $10\ \text{N}$ i walec zacząłby się ślizgać.'
      - eq: '\begin{gathered} \frac{1}{3} m g \sin\alpha \le \mu_s m g \cos\alpha \\ \implies \mu_{s,\min} = \frac{1}{3} \tan\alpha = \frac{1}{3} \cdot \frac{0{,}50}{0{,}866} \end{gathered}'
        op: 'Obliczamy $\mu_{s,\min} \approx 0{,}192$ i zaokrąglamy wyniki końcowe do dwóch cyfr znaczących'
        why: 'Współczynnik tarcia $\mu_{s,\min} \approx 0{,}19$ jest bezwymiarowy i nie zależy od masy ani promienia walca.'
    final: 'a \approx 3{,}3\ \text{m/s}^2, \quad T_s = 10\ \text{N}, \quad \mu_{s,\min} \approx 0{,}19'
result: 'Pełny walec osiąga u podnóża równi prędkość $4{,}5\ \text{m/s}$ (mniejszą niż $5{,}5\ \text{m/s}$ dla klocka bez tarcia), porusza się z przyspieszeniem $3{,}3\ \text{m/s}^2$, a do toczenia bez poślizgu wymaga siły tarcia statycznego $10\ \text{N}$ oraz współczynnika tarcia co najmniej $0{,}19$.'
```

```reveal
title: 'Zadanie 4: Zmiana orbity satelity – III prawo Keplera i praca silników w polu centralnym'
prompt: 'Satelita telekomunikacyjny o masie $m = 400\ \text{kg}$ krąży wokół Ziemi po orbicie kołowej na wysokości $h_1 = R_Z$ nad jej powierzchnią. Następnie silniki korekcyjne przenoszą satelitę na wyższą orbitę kołową o promieniu $r_2 = 4 R_Z$ (czyli na wysokość $h_2 = 3 R_Z$). Przyjmujemy promień Ziemi $R_Z = 6{,}37 \cdot 10^6\ \text{m}$ oraz przyspieszenie grawitacyjne na powierzchni Ziemi $g_0 = 9{,}81\ \text{m/s}^2$, przy czym $G M_Z = g_0 R_Z^2$. a) Oblicz stosunek okresów obiegu $\frac{T_2}{T_1}$ oraz stosunek prędkości orbitalnych $\frac{v_2}{v_1}$ na obu orbitach. b) Oblicz minimalną pracę $W_{\text{siln}}$, jaką muszą wykonać silniki, aby przenieść satelitę z pierwszej orbity kołowej na drugą (pomiń straty paliwa i opory szczątkowej atmosfery).'
hint: 'W podpunkcie a) pamiętaj o pułapce nr 4: wysokość $h_1 = R_Z$ nad powierzchnią oznacza promień orbity $r_1 = R_Z + h_1 = 2 R_Z$! W podpunkcie b) wyprowadź energię całkowitą na orbicie kołowej $E = E_k + E_p = -\frac{GM_Z m}{2r}$ (z minusem!) i oblicz różnicę $W_{\text{siln}} = E_2 - E_1$, zamieniając na końcu $GM_Z = g_0 R_Z^2$.'
idea: 'Przejście na wyższą orbitę zmniejsza prędkość orbitalną satelity, ale zwiększa jego energię potencjalną dwukrotnie bardziej niż spada energia kinetyczna – dlatego całkowita energia satelity rośnie i silniki muszą wykonać dodatnią pracę.'
parts:
  - label: 'a) Stosunek okresów obiegu i prędkości orbitalnych'
    task: '\frac{T_2}{T_1} = \;?, \quad \frac{v_2}{v_1} = \;?'
    steps:
      - text: 'Wyznaczamy promień pierwszej orbity od środka Ziemi: $r_1 = R_Z + h_1 = 2 R_Z$, a promień drugiej wynosi $r_2 = 4 R_Z$, zatem $\frac{r_2}{r_1} = 2$. Zapisujemy III prawo Keplera dla obu orbit wokół Ziemi:'
        eq: '\frac{T_2^2}{T_1^2} = \frac{r_2^3}{r_1^3} = \left(\frac{4 R_Z}{2 R_Z}\right)^3 = 2^3 = 8'
        op: 'Wyciągamy pierwiastek kwadratowy, aby otrzymać stosunek okresów $\frac{T_2}{T_1}$'
        why: 'Okres obiegu rośnie szybciej niż promień orbity, ponieważ satelita ma zarówno dłuższą drogę ($2\pi r$), jak i mniejszą prędkość.'
      - eq: '\frac{T_2}{T_1} = \sqrt{8} = 2\sqrt{2} \approx 2{,}83'
        op: 'Przyrównujemy siłę grawitacji do siły dośrodkowej $\frac{GM_Z m}{r^2} = \frac{mv^2}{r}$, aby wyznaczyć wzór na prędkość orbitalną $v(r)$ i stosunek $\frac{v_2}{v_1}$'
        why: 'Na orbicie kołowej siła powszechnego ciążenia pełni w całości rolę siły dośrodkowej.'
      - eq: '\begin{gathered} v = \sqrt{\frac{G M_Z}{r}} \\ \frac{v_2}{v_1} = \sqrt{\frac{r_1}{r_2}} = \sqrt{\frac{2 R_Z}{4 R_Z}} = \sqrt{\frac{1}{2}} = \frac{\sqrt{2}}{2} \end{gathered}'
        op: 'Zapisujemy przybliżenie dziesiętne stosunku prędkości'
        why: 'Wynik $\frac{v_2}{v_1} < 1$ potwierdza intuicję: na dalszej orbicie przyciąganie grawitacyjne jest słabsze, więc satelita porusza się wolniej.'
    final: '\frac{T_2}{T_1} = 2\sqrt{2} \approx 2{,}83, \quad \frac{v_2}{v_1} = \frac{\sqrt{2}}{2} \approx 0{,}707'
  - label: 'b) Praca silników potrzebna do podniesienia orbity'
    task: 'W_{\text{siln}} = \;?'
    steps:
      - text: 'Wyznaczamy energię całkowitą satelity na orbicie kołowej o promieniu $r$, korzystając z zależności $v^2 = \frac{G M_Z}{r}$:'
        eq: '\begin{gathered} E(r) = E_k + E_p = \frac{1}{2} m v^2 - \frac{G M_Z m}{r} \\ = \frac{G M_Z m}{2 r} - \frac{G M_Z m}{r} = -\frac{G M_Z m}{2 r} \end{gathered}'
        op: 'Obliczamy pracę silników jako przyrost energii mechanicznej układu $W_{\text{siln}} = E(r_2) - E(r_1)$'
        why: 'Uważaj na podwójny minus przy odejmowaniu $E(r_1)$: ponieważ $r_2 > r_1$, ujemna energia $E(r_2)$ jest większa (bliższa zeru) niż $E(r_1)$, więc praca $W_{\text{siln}}$ wychodzi dodatnia.'
      - eq: '\begin{gathered} W_{\text{siln}} = -\frac{G M_Z m}{2 r_2} - \left(-\frac{G M_Z m}{2 r_1}\right) \\ = \frac{G M_Z m}{2} \left(\frac{1}{r_1} - \frac{1}{r_2}\right) \end{gathered}'
        op: 'Podstawiamy $r_1 = 2 R_Z$, $r_2 = 4 R_Z$ oraz związek $G M_Z = g_0 R_Z^2$'
        why: 'Zapis na literach redukuje całe wyrażenie do zaskakująco prostego ułamka iloczynu $m g_0 R_Z$, a jednostka $\text{kg}\cdot(\text{m/s}^2)\cdot\text{m} = \text{J}$ zgadza się idealnie.'
      - eq: '\begin{gathered} W_{\text{siln}} = \frac{g_0 R_Z^2 m}{2} \left(\frac{1}{2 R_Z} - \frac{1}{4 R_Z}\right) \\ = \frac{g_0 R_Z^2 m}{2} \cdot \frac{1}{4 R_Z} = \frac{1}{8} m g_0 R_Z \end{gathered}'
        op: 'Podstawiamy dane liczbowe $m = 400\ \text{kg}$, $g_0 = 9{,}81\ \text{m/s}^2$, $R_Z = 6{,}37 \cdot 10^6\ \text{m}$'
        why: 'Krok liczbowy $\frac{1}{8} \cdot 400 = 50$ daje natychmiast $50 \cdot 9{,}81 \cdot 6{,}37 \cdot 10^6\ \text{J}$.'
      - eq: '\begin{gathered} W_{\text{siln}} = \frac{1}{8} \cdot 400\ \text{kg} \cdot 9{,}81\ \text{m/s}^2 \cdot 6{,}37 \cdot 10^6\ \text{m} \\ = 490{,}5\ \text{N} \cdot 6{,}37 \cdot 10^6\ \text{m} \end{gathered}'
        op: 'Wykonujemy mnożenie ($3{,}124 \cdot 10^9\ \text{J}$), zaokrąglamy wynik do trzech cyfr znaczących i zapisujemy w gigadżulach ($1\ \text{GJ} = 10^9\ \text{J}$)'
        why: 'Rząd kilku gigadżuli dla satelity o masie $400\ \text{kg}$ jest typowy dla dużych manewrów transferowych w przestrzeni okołoziemskiej.'
    final: 'W_{\text{siln}} = \frac{1}{8} m g_0 R_Z \approx 3{,}12 \cdot 10^9\ \text{J} = 3{,}12\ \text{GJ}'
result: 'Na wyższej orbicie o promieniu dwukrotnie większym od początkowego ($r_2 = 4 R_Z = 2 r_1$) okres obiegu jest $2{,}83$ razy dłuższy, a prędkość orbitalna spada do $70{,}7\%$ początkowej. Przeniesienie satelity wymaga od silników wykonania pracy $3{,}12\ \text{GJ}$.'
```

```reveal
title: 'Zadanie 5: Trójkątny cykl termodynamiczny gazu jednoatomowego i sprawność silnika'
prompt: 'Jeden mol ($n = 1{,}00\ \text{mol}$) jednoatomowego gazu doskonałego ($C_V = \frac{3}{2}R$, $C_p = \frac{5}{2}R$, $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$) wykonuje zamknięty cykl silnika cieplnego $1 \to 2 \to 3 \to 1$ w układzie współrzędnych $p(V)$: przemiana $1 \to 2$ to ogrzewanie izochoryczne przy objętości $V_1 = 0{,}010\ \text{m}^3$ od ciśnienia $p_1 = 1{,}0 \cdot 10^5\ \text{Pa}$ do $p_2 = 3{,}0 \cdot 10^5\ \text{Pa}$; przemiana $2 \to 3$ to rozprężanie izobaryczne do objętości $V_3 = 0{,}030\ \text{m}^3$; przemiana $3 \to 1$ to powrót wzdłuż odcinka prostej na wykresie $p(V)$ do stanu początkowego. a) Oblicz temperatury bezwzględne $T_1, T_2, T_3$ oraz pracę użyteczną $W_{\text{uż}}$ wykonaną przez gaz w jednym cyklu. b) Oblicz ciepło wymienione przez gaz w każdej z trzech przemian (stosując szkolną konwencję $\Delta U = Q + W$, gdzie $W > 0$ oznacza pracę sił zewnętrznych nad gazem), wyznacz sprawność $\eta$ tego cyklu i porównaj ją z maksymalną sprawnością silnika Carnota $\eta_C$ pracującego między skrajnymi temperaturami cyklu.'
hint: 'W podpunkcie a) wyznacz $T_1$ z $p_1 V_1 = n R T_1$, a $T_2$ i $T_3$ ze stosunków iloczynów $pV$; praca użyteczna w cyklu biegnącym zgodnie z ruchem wskazówek zegara jest równa polu trójkąta na wykresie $p(V)$. W podpunkcie b) pamiętaj o pułapce nr 8: w mianowniku sprawności stoi **wyłącznie** suma dodatnich ciepeł pobranych ($Q_{12} + Q_{23}$), a w $3 \to 1$ gaz jest sprężany (praca zewnętrzna $W_{31} > 0$ jest równa polu trapezu pod odcinkiem $3 \to 1$) i traci energię wewnętrzną, więc $Q_{31} < 0$ (ciepło oddane).'
idea: 'Wyrażenie zmiany energii wewnętrznej gazu jednoatomowego przez ciśnienie i objętość ($\Delta U = \frac{3}{2}\Delta(pV)$) pozwala przeprowadzić cały bilans energetyczny cyklu z perfekcyjną dokładnością i na końcu sprawdzić równość $W_{\text{uż}} = Q_{\text{pob}} - |Q_{\text{odd}}|$.'
parts:
  - label: 'a) Temperatury stanów i praca użyteczna w cyklu'
    task: 'T_1, T_2, T_3 = \;?, \quad W_{\text{uż}} = \;?'
    steps:
      - text: 'Wyznaczamy iloczyny $pV$ w trzech wierzchołkach cyklu (pamiętając, że $1\ \text{Pa}\cdot\text{m}^3 = 1\ \text{J}$) oraz temperaturę $T_1$ z równania Clapeyrona $pV = nRT$:'
        eq: '\begin{gathered} p_1 V_1 = 1{,}0 \cdot 10^5\ \text{Pa} \cdot 0{,}010\ \text{m}^3 = 1000\ \text{J} \\ p_2 V_2 = 3{,}0 \cdot 10^5\ \text{Pa} \cdot 0{,}010\ \text{m}^3 = 3000\ \text{J} \\ p_3 V_3 = 3{,}0 \cdot 10^5\ \text{Pa} \cdot 0{,}030\ \text{m}^3 = 9000\ \text{J} \end{gathered}'
        op: 'Dzielimy każdy iloczyn $pV$ przez $n R = 1{,}00 \cdot 8{,}31\ \text{J/K}$, aby otrzymać temperatury w kelwinach'
        why: 'Ponieważ $p_2 V_2 = 3 p_1 V_1$ i $p_3 V_3 = 9 p_1 V_1$, temperatury pozostają w dokładnych proporcjach $T_1 : T_2 : T_3 = 1 : 3 : 9$.'
      - eq: '\begin{gathered} T_1 = \frac{1000\ \text{J}}{8{,}31\ \text{J/K}} \approx 120{,}3\ \text{K} \\ T_2 = 3 T_1 \approx 361\ \text{K}, \qquad T_3 = 9 T_1 \approx 1083\ \text{K} \end{gathered}'
        op: 'Obliczamy pracę użyteczną $W_{\text{uż}}$ wykonaną przez gaz w jednym cyklu jako pole trójkąta ograniczonego krzywymi na wykresie $p(V)$'
        why: 'Cykl przebiega zgodnie z ruchem wskazówek zegara ($1 \to 2$ w górę, $2 \to 3$ w prawo, $3 \to 1$ w lewo i w dół), więc praca użyteczna silnika jest dodatnia i równa polu zamkniętej pętli.'
      - eq: '\begin{gathered} W_{\text{uż}} = \frac{1}{2} (p_2 - p_1)(V_3 - V_1) \\ = \frac{1}{2} \cdot (3{,}0 - 1{,}0) \cdot 10^5\ \text{Pa} \cdot (0{,}030 - 0{,}010)\ \text{m}^3 \end{gathered}'
        op: 'Wykonujemy mnożenie i sprawdzamy jednostkę ($\text{Pa}\cdot\text{m}^3 = \text{J}$)'
        why: 'Iloczyn $\frac{1}{2} \cdot 2{,}0 \cdot 10^5 \cdot 0{,}020 = 2000\ \text{J}$ daje dokładną pracę użyteczną cyklu.'
    final: '\begin{gathered} T_1 \approx 120\ \text{K}, \quad T_2 \approx 361\ \text{K}, \quad T_3 \approx 1083\ \text{K} \\ W_{\text{uż}} = 2000\ \text{J} = 2{,}0\ \text{kJ} \end{gathered}'
  - label: 'b) Bilans ciepeł w przemianach oraz sprawność cyklu i silnika Carnota'
    task: 'Q_{12}, Q_{23}, Q_{31} = \;?, \quad \eta = \;?, \quad \eta_C = \;?'
    steps:
      - text: 'Stosujemy pierwszą zasadę termodynamiki w konwencji szkolnej $\Delta U = Q + W \implies Q = \Delta U - W$, gdzie $W > 0$ to praca sił zewnętrznych nad gazem, a dla gazu jednoatomowego $\Delta U = \frac{3}{2}nR\Delta T = \frac{3}{2}\Delta(pV)$. W przemianie izochorycznej $1 \to 2$ ($\Delta V = 0 \implies W_{12} = 0$):'
        eq: '\begin{gathered} Q_{12} = \Delta U_{12} = \frac{3}{2} (p_2 V_2 - p_1 V_1) \\ = \frac{3}{2} \cdot (3000\ \text{J} - 1000\ \text{J}) = +3000\ \text{J} \end{gathered}'
        op: 'Obliczamy ciepło pobrane w izobarycznym rozprężaniu $2 \to 3$, w którym gaz wykonuje pracę $W_{\text{gazu},23} = p_2(V_3 - V_2) = 6000\ \text{J}$ (czyli $W_{23} = -6000\ \text{J}$)'
        why: 'Można równoważnie użyć $\Delta U_{23} = \frac{3}{2}(9000 - 3000) = +9000\ \text{J}$ i $Q_{23} = \Delta U_{23} - W_{23} = 9000 - (-6000) = +15\,000\ \text{J}$ (lub $Q_{23} = \frac{5}{2}p_2\Delta V$).'
      - eq: '\begin{gathered} Q_{23} = \Delta U_{23} - W_{23} = \frac{5}{2} p_2 (V_3 - V_2) \\ = \frac{5}{2} \cdot 3{,}0 \cdot 10^5\ \text{Pa} \cdot 0{,}020\ \text{m}^3 = +15\,000\ \text{J} \end{gathered}'
        op: 'Obliczamy zmianę energii wewnętrznej, pracę zewnętrzną (pole trapezu pod odcinkiem $3 \to 1$) i ciepło w sprężaniu $3 \to 1$'
        why: 'Na całym odcinku $3 \to 1$ jednocześnie maleją objętość ($\Delta V < 0$, czyli siły zewnętrzne wykonują pracę $W_{31} > 0$) i ciśnienie (więc temperatura $T \propto pV$ spada w każdym punkcie odcinka). Oznacza to, że gaz **oddaje ciepło na całej długości** tego boku bez punktu zmiany znaku wymiany ciepła.'
      - eq: '\begin{gathered} \Delta U_{31} = \frac{3}{2} (p_1 V_1 - p_3 V_3) = -12\,000\ \text{J} \\ W_{31} = +\frac{p_3 + p_1}{2}(V_3 - V_1) = +4000\ \text{J} \\ Q_{31} = \Delta U_{31} - W_{31} = -12\,000\ \text{J} - 4000\ \text{J} = -16\,000\ \text{J} \end{gathered}'
        op: 'Sprawdzamy bilans cyklu ($Q_{\text{pob}} - |Q_{\text{odd}}| = 18\,000 - 16\,000 = 2000\ \text{J} = W_{\text{uż}}$!) oraz wyznaczamy jako ułamki sprawność $\eta = \frac{W_{\text{uż}}}{Q_{\text{pob}}}$ i sprawność Carnota $\eta_C = 1 - \frac{T_{\min}}{T_{\max}}$'
        why: 'Gaz pobiera ciepło wyłącznie w przemianach $1 \to 2$ i $2 \to 3$ ($Q_{\text{pob}} = 3000 + 15\,000 = 18\,000\ \text{J}$), a oddaje je w $3 \to 1$. Skrajne temperatury cyklu to $T_{\min} = T_1$ i $T_{\max} = T_3 = 9 T_1$.'
      - eq: '\begin{gathered} \eta = \frac{W_{\text{uż}}}{Q_{12} + Q_{23}} = \frac{2000\ \text{J}}{18\,000\ \text{J}} = \frac{1}{9} \\ \eta_C = 1 - \frac{T_1}{T_3} = 1 - \frac{1}{9} = \frac{8}{9} \end{gathered}'
        op: 'Zapisujemy obie sprawności w procentach i porównujemy je w świetle II zasady termodynamiki'
        why: 'Sprawność naszego cyklu ($\approx 11{,}1\%$) jest zdecydowanie mniejsza od teoretycznej granicy Carnota ($\approx 88{,}9\%$), co jest w pełni zgodne z II zasadą termodynamiki.'
    final: '\begin{gathered} Q_{12} = +3{,}0\ \text{kJ}, \quad Q_{23} = +15{,}0\ \text{kJ}, \quad Q_{31} = -16{,}0\ \text{kJ} \\ \eta \approx 11{,}1\% \ll \eta_C \approx 88{,}9\% \end{gathered}'
result: 'Temperatury wynoszą $120\ \text{K}$, $361\ \text{K}$ i $1083\ \text{K}$, praca użyteczna to $2{,}0\ \text{kJ}$, a ciepło pobrane $18{,}0\ \text{kJ}$. Sprawność cyklu wynosi $11{,}1\%$ wobec granicy Carnota $88{,}9\%$.'
```

## Sprawdzian diagnostyczny cz. 1 (8 pytań)

```quiz
title: 'Powtórka maturalna cz. 1 – mechanika, bryła, grawitacja, drgania i termodynamika'
questions:
  - question: 'Klocek o masie $m = 4{,}0\ \text{kg}$ spoczywa na poziomym stole ($g = 10\ \text{m/s}^2$, współczynnik tarcia statycznego $\mu_s = 0{,}50$, kinetycznego $\mu_k = 0{,}30$). Na klocek zaczęto działać poziomą siłą ciągnącą o wartości $F = 15\ \text{N}$. Ile wynosi wartość siły tarcia $T$ działającej na klocek?'
    options:
      - text: '$20\ \text{N}$'
        feedback: '$20\ \text{N} = \mu_s mg$ to maksymalna możliwa siła tarcia statycznego. Gdyby tarcie wynosiło $20\ \text{N}$ przy sile ciągnącej $15\ \text{N}$, klocek przyspieszałby do tyłu!'
      - text: '$12\ \text{N}$'
        feedback: '$12\ \text{N} = \mu_k mg$ to tarcie kinetyczne, które działa dopiero wtedy, gdy klocek ruszy z miejsca – a tutaj $F = 15\ \text{N}$ nie pokonuje progu $20\ \text{N}$.'
      - text: '$15\ \text{N}$'
        correct: true
      - text: '$0\ \text{N}$'
        feedback: 'Gdyby tarcie wynosiło zero, klocek ruszyłby z przyspieszeniem $15/4{,}0 = 3{,}75\ \text{m/s}^2$. Tarcie statyczne równoważy przyłożoną siłę.'
    explanation: |
      Maksymalna siła tarcia statycznego wynosi $T_{s,\max} = \mu_s mg = 0{,}50 \cdot 4{,}0 \cdot 10 = 20\ \text{N}$. Ponieważ siła ciągnąca $F = 15\ \text{N} < 20\ \text{N}$, klocek pozostaje w spoczynku, a rzeczywista siła tarcia statycznego równoważy siłę ciągnącą: $T_s = 15\ \text{N}$.
  - question: 'Z tej samej wysokości $h$ puszczono równocześnie ze spoczynku trzy jednorodne bryły o jednakowej masie i jednakowym promieniu: pełną kulę ($I = \frac{2}{5}mR^2$), pełny walec ($I = \frac{1}{2}mR^2$) i cienką obręcz ($I = mR^2$). Wszystkie staczają się bez poślizgu. W jakiej kolejności dotrą do podnóża równi?'
    options:
      - text: 'Pierwsza kula, drugi walec, trzecia obręcz.'
        correct: true
      - text: 'Pierwsza obręcz, drugi walec, trzecia kula.'
        feedback: 'Obręcz ma największy moment bezwładności ($c = 1$), więc aż połowę energii potencjalnej traci na obrót i stacza się najwolniej!'
      - text: 'Wszystkie trzy dotrą dokładnie w tej samej chwili, bo mają tę samą masę i promień.'
        feedback: 'W ruchu obrotowym oprócz masy liczy się jej rozkład względem osi (czynnik $c$ w $I = c\,mR^2$), który wchodzi wprost do mianownika prędkości $v = \sqrt{\frac{2gh}{1+c}}$.'
      - text: 'Pierwszy walec, potem jednocześnie kula i obręcz.'
        feedback: 'Czynniki bezwładności to kolejno $\frac{2}{5} = 0{,}40 < \frac{1}{2} = 0{,}50 < 1{,}00$, więc wszystkie trzy prędkości są wyraźnie różne.'
    explanation: |
      Z zasady zachowania energii dla toczenia bez poślizgu $v = \sqrt{\frac{2gh}{1 + c}}$, gdzie $I_{\text{SM}} = c\,mR^2$. Im mniejszy czynnik $c$, tym mniejsza część energii idzie w obrót i tym większe przyspieszenie wzdłuż równi. Ponieważ $c_{\text{kuli}} = 0{,}40 < c_{\text{walca}} = 0{,}50 < c_{\text{obręczy}} = 1{,}00$, pierwsza dociera kula, drugi walec, a ostatnia obręcz.
  - question: 'Łyżwiarka wykonująca piruet na lodzie (pomijamy opory powietrza i tarcie łyżew o lód) przyciąga rozłożone ramiona do tułowia, zmniejszając swój moment bezwładności względem osi obrotu $2$-krotnie ($I_2 = \frac{1}{2}I_1$). Jak zmieniają się jej prędkość kątowa $\omega$ oraz energia kinetyczna ruchu obrotowego $E_k$?'
    options:
      - text: 'Prędkość kątowa rośnie $2$-krotnie, a energia kinetyczna nie ulega zmianie.'
        feedback: 'Sprawdź wzór $E_k = \frac{L^2}{2I}$: przy zachowanym momencie pędu $L = \text{const}$ zmniejszenie $I$ dwukrotnie **zwiększa** energię kinetyczną dwukrotnie – dodatkowe źródło tej energii to praca mięśni przyciągających ramiona!'
      - text: 'Prędkość kątowa maleje $2$-krotnie, a energia kinetyczna maleje $2$-krotnie.'
        feedback: 'Z zasady zachowania momentu pędu $I_1 \omega_1 = I_2 \omega_2$ zmniejszenie $I$ musi zwiększyć prędkość kątową, a nie zmniejszyć.'
      - text: 'Prędkość kątowa rośnie $4$-krotnie, a energia kinetyczna rośnie $2$-krotnie.'
        feedback: 'Moment pędu $L = I\omega$ zależy liniowo od $\omega$, więc dwukrotny spadek $I$ daje dwukrotny (a nie czterokrotny) wzrost $\omega$.'
      - text: 'Prędkość kątowa rośnie $2$-krotnie, a energia kinetyczna rośnie $2$-krotnie.'
        correct: true
    explanation: |
      Brak zewnętrznego momentu sił oznacza zachowanie momentu pędu: $I_1 \omega_1 = I_2 \omega_2 \implies \omega_2 = \frac{I_1}{I_2}\omega_1 = 2\omega_1$. Energia kinetyczna wynosi wówczas:

      $$
      E_{k2} = \frac{1}{2} I_2 \omega_2^2 = \frac{1}{2}\left(\frac{1}{2}I_1\right)(2\omega_1)^2 = 2 \cdot \left(\frac{1}{2}I_1 \omega_1^2\right) = 2 E_{k1}
      $$

      Przyrost energii kinetycznej pochodzi z dodatniej pracy mięśni pokonujących siłę odśrodkową (w układzie obracającym się) podczas przyciągania ramion.
  - question: 'Dwie planety krążą wokół tej samej gwiazdy po orbitach kołowych: promień orbity planety B jest $4$ razy większy niż promień orbity planety A ($r_B = 4 r_A$). Ile wynosi stosunek okresu obiegu planety B do okresu obiegu planety A ($\frac{T_B}{T_A}$)?'
    options:
      - text: '$4$'
        feedback: 'Przyjęto błędnie proporcjonalność $T \propto r$, podczas gdy z III prawa Keplera $T^2 \propto r^3$, czyli $T \propto r^{3/2}$.'
      - text: '$8$'
        correct: true
      - text: '$16$'
        feedback: 'Policzono $4^2 = 16$ zamiast $\sqrt{4^3} = \sqrt{64} = 8$.'
      - text: '$64$'
        feedback: '$64 = 4^3$ to stosunek **kwadratów** okresów $\frac{T_B^2}{T_A^2}$ – zapomniano wyciągnąć pierwiastek kwadratowy!'
    explanation: |
      Z III prawa Keplera $\left(\frac{T_B}{T_A}\right)^2 = \left(\frac{r_B}{r_A}\right)^3 = 4^3 = 64$. Po spierwiastkowaniu otrzymujemy $\frac{T_B}{T_A} = \sqrt{64} = 8$.
  - question: 'Ciężarek o masie $m$ zawieszony na idealnej sprężynie o współczynniku sprężystości $k$ drga na Ziemi z okresem $T_Z = 2{,}0\ \text{s}$. Ten sam zestaw (ten sam ciężarek i ta sama sprężyna) przewieziono na Księżyc, gdzie przyspieszenie grawitacyjne jest $6$ razy mniejsze niż na Ziemi. Ile wyniesie okres drgań ciężarka na sprężynie na Księżycu?'
    options:
      - text: '$2{,}0\ \text{s}$'
        correct: true
      - text: '$2{,}0\sqrt{6}\ \text{s} \approx 4{,}9\ \text{s}$'
        feedback: 'To byłby wynik dla **wahadła matematycznego** ($T = 2\pi\sqrt{l/g}$), a nie dla oscylatora na sprężynie!'
      - text: '$\frac{2{,}0}{\sqrt{6}}\ \text{s} \approx 0{,}82\ \text{s}$'
        feedback: 'Okres drgań ciężarka na sprężynie $T = 2\pi\sqrt{m/k}$ nie zależy w ogóle od przyspieszenia grawitacyjnego $g$.'
      - text: '$12\ \text{s}$'
        feedback: 'Pomnożono okres przez $6$, błędnie uzależniając sprężystość sprężyny od siły ciężkości.'
    explanation: |
      Okres drgań ciężarka na sprężynie wynosi $T = 2\pi\sqrt{\frac{m}{k}}$ i zależy wyłącznie od bezwładnej masy ciężarka $m$ oraz współczynnika sprężystości $k$. Mniejsza grawitacja na Księżycu zmniejsza jedynie statyczne wydłużenie sprężyny w położeniu równowagi, ale okres drgań pozostaje dokładnie taki sam ($2{,}0\ \text{s}$).
  - question: 'Ciężarek na idealnej sprężynie wykonuje drgania harmoniczne o amplitudzie $A$. Dla jakiego wychylenia $x$ z położenia równowagi energia kinetyczna ciężarka jest równa jego energii potencjalnej sprężystości ($E_k = E_p$)?'
    options:
      - text: 'Dla $x = \pm \frac{A}{2}$'
        feedback: 'Dla $x = \frac{A}{2}$ energia potencjalna wynosi $E_p = \frac{1}{2}k\left(\frac{A}{2}\right)^2 = \frac{1}{4}E_c$, czyli tylko jedną czwartą, a nie połowę energii całkowitej!'
      - text: 'Dla $x = 0$'
        feedback: 'W położeniu równowagi $x = 0$ energia potencjalna wynosi zero ($E_p = 0$), a cała energia jest kinetyczna.'
      - text: 'Dla $x = \pm \frac{A}{\sqrt{2}} \approx \pm 0{,}71 A$'
        correct: true
      - text: 'Dla $x = \pm A$'
        feedback: 'W skrajnym wychyleniu prędkość wynosi zero ($E_k = 0$), więc cała energia jest potencjalna.'
    explanation: |
      Energia całkowita wynosi $E_c = \frac{1}{2}kA^2$, a potencjalna $E_p = \frac{1}{2}kx^2$. Warunek $E_k = E_p$ oznacza $E_p = \frac{1}{2}E_c$:

      $$
      \frac{1}{2} k x^2 = \frac{1}{2} \left(\frac{1}{2} k A^2\right) \iff x^2 = \frac{A^2}{2} \iff x = \pm \frac{A}{\sqrt{2}}
      $$
  - question: 'Gaz doskonały w cylindrze z ruchomym tłokiem został sprężony izotermicznie ($T = \text{const}$), przy czym siły zewnętrzne wykonały nad nim pracę $W = +500\ \text{J}$. Zgodnie z pierwszą zasadą termodynamiki ($\Delta U = Q + W$) ile wynoszą zmiana energii wewnętrznej $\Delta U$ oraz ciepło $Q$ wymienione z otoczeniem?'
    options:
      - text: '$\Delta U = +500\ \text{J}$ oraz $Q = 0\ \text{J}$'
        feedback: 'Taki bilans opisuje sprężanie **adiabatyczne** ($Q = 0$), w którym temperatura gazu rośnie – tutaj przemiana jest izotermiczna ($T = \text{const}$).'
      - text: '$\Delta U = 0\ \text{J}$ oraz $Q = +500\ \text{J}$'
        feedback: 'Gdyby jednocześnie $W = +500\ \text{J}$ i $Q = +500\ \text{J}$, to $\Delta U = Q + W = +1000\ \text{J}$, więc gaz nagrzałby się zamiast utrzymać stałą temperaturę!'
      - text: '$\Delta U = -500\ \text{J}$ oraz $Q = -1000\ \text{J}$'
        feedback: 'Energia wewnętrzna gazu doskonałego zależy wyłącznie od temperatury bezwzględnej $T$, więc przy $T = \text{const}$ zawsze $\Delta U = 0$.'
      - text: '$\Delta U = 0\ \text{J}$ oraz $Q = -500\ \text{J}$ (gaz oddał $500\ \text{J}$ ciepła do otoczenia)'
        correct: true
    explanation: |
      Dla gazu doskonałego energia wewnętrzna zależy tylko od temperatury, więc w przemianie izotermicznej $\Delta U = 0$. Z pierwszej zasady termodynamiki $0 = Q + W \implies Q = -W = -500\ \text{J}$: cała praca sprężania wykonana nad gazem musiała zostać oddana w postaci ciepła do otoczenia.
  - question: 'Silnik cieplny pracujący w cyklu zamkniętym pobiera ze źródła ciepła $Q_{\text{pob}} = 4{,}0\ \text{kJ}$ w jednym cyklu i oddaje do chłodnicy $|Q_{\text{odd}}| = 2{,}8\ \text{kJ}$. Temperatura grzejnicy wynosi $T_{\text{grz}} = 600\ \text{K}$, a chłodnicy $T_{\text{chł}} = 300\ \text{K}$. Ile wynosi sprawność $\eta$ tego silnika oraz czy taki silnik nie łamie II zasady termodynamiki?'
    options:
      - text: '$\eta = 70\%$; łamie II zasadę termodynamiki, bo przekracza sprawność Carnota $50\%$.'
        feedback: 'Obliczono $\frac{|Q_{\text{odd}}|}{Q_{\text{pob}}} = \frac{2{,}8}{4{,}0} = 70\%$ zamiast $\frac{W_{\text{uż}}}{Q_{\text{pob}}}$!'
      - text: '$\eta = 30\%$; nie łamie II zasady termodynamiki, bo jest mniejsza od sprawności Carnota $50\%$.'
        correct: true
      - text: '$\eta = 43\%$; nie łamie II zasady termodynamiki.'
        feedback: 'Podzielono pracę $W_{\text{uż}} = 1{,}2\ \text{kJ}$ przez ciepło oddane $2{,}8\ \text{kJ}$ zamiast przez ciepło pobrane $4{,}0\ \text{kJ}$.'
      - text: '$\eta = 30\%$; łamie II zasadę termodynamiki, bo sprawność nie może przekraczać $25\%$.'
        feedback: 'Granica Carnota między $600\ \text{K}$ a $300\ \text{K}$ wynosi $\eta_C = 1 - \frac{300}{600} = 50\%$, więc $30\%$ jest całkowicie dopuszczalne.'
    explanation: |
      Praca użyteczna w jednym cyklu to $W_{\text{uż}} = Q_{\text{pob}} - |Q_{\text{odd}}| = 4{,}0\ \text{kJ} - 2{,}8\ \text{kJ} = 1{,}2\ \text{kJ}$. Sprawność silnika wynosi $\eta = \frac{1{,}2}{4{,}0} = 0{,}30 = 30\%$. Maksymalna sprawność Carnota między tymi temperaturami to $\eta_C = 1 - \frac{300\ \text{K}}{600\ \text{K}} = 50\%$. Ponieważ $\eta = 30\% < \eta_C = 50\%$, silnik jest w pełni zgodny z II zasadą termodynamiki.
```

```callout
kind: podsumowanie
title: Podsumowanie części 1 i jak ocenić swoją gotowość do matury
text: |
  Policz liczbę poprawnych odpowiedzi uzyskanych przy pierwszej próbie (maksymalnie $8$ punktów):
  - **7–8 punktów:** bardzo mocne opanowanie pierwszej połowy kursu maturalnego – dobrze rozróżniasz modele, pilnujesz znaków w energii grawitacyjnej i termodynamice oraz łączysz pęd z energią. Przejdź do [drugiej części powtórki](/lekcja/pp2026-lo-4-fizyka-rozszerzony/powtorka-matura-rozszerzona-cz2-elektromagnetyzm-optyka-kwanty).
  - **5–6 punktów:** solidna baza, lecz pojedyncze pułapki wciąż kosztują cenne punkty. Sprawdź w tabeli ośmiu pułapek konkretne lekcje odpowiadające pytaniom, w których pojawiła się pomyłka, i powtórz odpowiednie zadanie otwarte.
  - **0–4 punkty:** zanim zmierzysz się z próbnym arkuszem, poświęć czas na spokojne odświeżenie fundamentów z pierwszych dwóch lat: [dynamiki i tarcia](/lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial), [pędu i zderzeń](/lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste), [dynamiki bryły sztywnej](/lekcja/pp2026-lo-2-fizyka-rozszerzony/dynamika-ruchu-obrotowego-i-moment-bezwladnosci), [orbit i praw Keplera](/lekcja/pp2026-lo-2-fizyka-rozszerzony/orbity-prawa-keplera-i-predkosci-kosmiczne), [drgań harmonicznych](/lekcja/pp2026-lo-2-fizyka-rozszerzony/wahadlo-sprezyna-i-wyznaczanie-g) oraz [cykli termodynamicznych](/lekcja/pp2026-lo-2-fizyka-rozszerzony/cykle-termodynamiczne-silniki-pompy-i-druga-zasada).
```
