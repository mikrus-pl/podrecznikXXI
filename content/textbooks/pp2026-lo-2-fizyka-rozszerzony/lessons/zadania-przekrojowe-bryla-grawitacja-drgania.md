---
title: 'Warsztat zadań maturalnych: bryła sztywna, grawitacja i drgania harmoniczne'
requirements: ["III.3", "III.4", "III.5", "III.7", "IV.4", "IV.5", "IV.7", "V.4", "V.5", "V.6"]
minutes: 50
status: recenzja
goals:
  - podzielisz wieloetapowe zadanie maturalne na fazy ruchu i dla każdej z nich wybierzesz właściwe prawo zachowania,
  - połączysz energię kinetyczną toczenia bryły sztywnej z warunkiem nieoderwania się w pionowej pętli,
  - wyznaczysz pracę zmiany orbity satelity, stosunek prędkości i okresów z praw Keplera oraz ujemną energię całkowitą układu związanego w polu centralnym,
  - rozwiążesz zadania łączące zderzenie niesprężyste z ruchem harmonicznym oraz z zasadą zachowania momentu pędu.
keywords:
  - zadania maturalne z fizyki
  - toczenie w pętli pionowej
  - zmiana orbity satelity
  - trzecie prawo Keplera
  - zderzenie z oscylatorem
  - zachowanie momentu pędu
  - równanie ruchu harmonicznego
  - bilans energii mechanicznej
---

## Jak rozbrajać wieloetapowe zadania maturalne łączące kilka działów?

W szkolnych zadaniach z jednego tematu podpowiedź kryje się już w tytule rozdziału. Na maturze rozszerzonej jest inaczej: jedno zadanie potrafi połączyć staczanie jednorodnej kuli z przejazdem przez pionową pętlę, zderzenie pocisku z klockiem zamocowanym na sprężynie albo pomiar okresu wahadła z wyznaczeniem pierwszej prędkości kosmicznej nieznanej planety.

Kluczem do bezbłędnego rozwiązania nie jest pamiętanie kilkudziesięciu gotowych wzorów, lecz **podział zjawiska na etapy** i zadanie w każdym etapie jednego pytania: *co pozostaje stałe (energia mechaniczna, pęd czy moment pędu), a co ulega zmianie?*

```callout
kind: wskazowka
title: Czterostopniowy algorytm na każde zadanie przekrojowe
text: |
  1. **Podziel proces na wyraźne etapy** (na przykład: *etap 1* – krótkie zderzenie; *etap 2* – swobodne wznoszenie lub drgania po zderzeniu).
  2. **Dla każdego etapu wskaż właściwe prawo zachowania i sprawdź jego założenia:** podczas zderzenia niesprężystego energia mechaniczna **nie jest** zachowana (część energii kinetycznej zamienia się w energię wewnętrzną zderzających się ciał), natomiast przy zerowej wypadkowej sił zewnętrznych (lub jej składowej na danej osi) zachowany jest pęd, a przy zerowym wypadkowym momencie sił zewnętrznych względem wybranej osi – moment pędu.
  3. **Wyprowadź wzór końcowy na literach** i dopiero potem skontroluj **jednostki SI** oraz podstaw dane liczbowe.
  4. **Wykonaj test sensu fizycznego:** sprawdź znak wyniku (na przykład ujemna energia całkowita na orbicie!), rząd wielkości i zachowanie wyniku w granicy prostego przypadku.
```

```recap
title: Niezbędnik przed warsztatem – cztery filary mechaniki bryły, grawitacji i drgań
prompt: Zanim przystąpisz do zadań wieloetapowych, rozwiń wybraną kartę, jeśli któryś z głównych wzorów wymaga szybkiego odświeżenia.
tabs:
  - label: Toczenie i moment bezwładności
    text: 'W toczeniu bez poślizgu prędkość środka masy i prędkość kątowa są związane warunkiem $v = \omega r$, a całkowita energia kinetyczna bryły wynosi $E_k = \frac{1}{2}mv^2 + \frac{1}{2}I_{\text{SM}}\omega^2$. Dla brył jednorodnych o momencie bezwładności $I_{\text{SM}} = c\,mr^2$ (pełna kula: $c = \frac{2}{5}$, pełny walec: $c = \frac{1}{2}$, cienka obręcz: $c = 1$) dostajemy $E_k = \frac{1+c}{2}mv^2$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/dynamika-ruchu-obrotowego-i-moment-bezwladnosci
    linkLabel: Otwórz lekcję o dynamice ruchu obrotowego i toczeniu
  - label: Zachowanie momentu pędu
    text: 'Wartość momentu pędu punktu materialnego o masie $m$ i prędkości $\vec{v}$ względem osi prostopadłej do płaszczyzny ruchu wynosi $L = mvr\sin\alpha = mvr_\perp$ (gdzie $r$ to odległość punktu od osi, $\alpha$ – kąt między wektorem wodzącym $\vec{r}$ a $\vec{v}$, a $r_\perp = r\sin\alpha$ to ramię pędu), natomiast dla bryły sztywnej obracającej się wokół stałej osi symetrii $L = I\omega$. Gdy wypadkowy moment sił zewnętrznych względem wybranej osi jest równy zeru ($M_{\text{zewn}} = 0$), całkowity moment pędu układu względem tej osi jest zachowany: $L_{\text{przed}} = L_{\text{po}}$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/moment-pedu-i-zasada-zachowania-momentu-pedu
    linkLabel: Otwórz lekcję o momencie pędu
  - label: Orbity, prawa Keplera i energia grawitacji
    text: 'Na orbicie kołowej o promieniu $r$ wokół kulistego ciała o masie $M \gg m$: prędkość orbitalna to $v = \sqrt{\frac{GM}{r}}$, III prawo Keplera daje $\frac{T^2}{r^3} = \frac{4\pi^2}{GM}$, energia potencjalna (przy wyborze $E_p(\infty) = 0$) wynosi $E_p(r) = -\frac{GMm}{r}$, energia kinetyczna $E_k = \frac{GMm}{2r}$, a energia całkowita $E = E_k + E_p = -\frac{GMm}{2r}$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/orbity-prawa-keplera-i-predkosci-kosmiczne
    linkLabel: Otwórz lekcję o orbitach i prawach Keplera
  - label: Ruch harmoniczny i energia
    text: 'Dla oscylatora harmonicznego $x(t) = A\sin(\omega t + \varphi_0)$ lub $A\cos(\omega t)$ zachodzi $\omega = \frac{2\pi}{T}$, $v_{\max} = \omega A$, $a_{\max} = \omega^2 A$. Dla ciężarka na sprężynie $\omega = \sqrt{\frac{k}{m}}$, dla wahadła matematycznego (małe kąty) $\omega = \sqrt{\frac{g}{l}}$, a całkowita energia mechaniczna wynosi $E = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/energia-drgan-tlumienie-i-rezonans
    linkLabel: Otwórz lekcję o energii drgań i rezonansie
```

## Zadania wzorcowe krok po kroku

Zacznijmy od dwóch sztandarowych problemów maturalnych rozwiązanych od założeń modelu po kontrolę jednostek i fizyczny komentarz.

### Wzorzec 1: Kula tocząca się z równi do pętli pionowej

W klasie I wykazaliśmy, że mały klocek ślizgający się bez tarcia z równi do pionowej pętli o promieniu $R$ musi wystartować co najmniej z wysokości $H_{\min} = 2{,}5\,R$, aby nie oderwać się od toru na jej szczycie. Sprawdźmy dokładnie, jak zmienia się ten wynik, gdy zamiast punktu materialnego puścimy **jednorodną kulę toczącą się bez poślizgu**.

```derivation
prediction:
  question: 'Na szczycie pętli kula ledwo zachowuje kontakt z torem. Od którego warunku zaczniesz?'
  choices:
    - label: '$v=0$'
      spoken: 'Prędkość równa zeru'
      correct: false
      feedback: 'Przy zerowej prędkości kula spadłaby pionowo. Musi mieć przyspieszenie dośrodkowe, bo jej tor wciąż zakręca.'
    - label: '$N=0$'
      spoken: 'Reakcja toru równa zeru'
      correct: true
      feedback: 'W stronę środka pętli działają ciężar i nacisk toru. Granicznie sam ciężar zapewnia $mv^2/r_{\rm toru}$. Dopiero tę prędkość wstaw do bilansu energii.'
  figure:
    model: fizyka/na-szczycie-petli
    alt: 'Zmieniaj wysokość startu kuli i obserwuj reakcję toru na szczycie pętli.'
title: 'Zadanie wzorcowe 1: Minimalna wysokość startu kuli w pętli pionowej'
intro: 'Jednorodna pełna kula o masie $m$ i małym promieniu $r$ ($r \ll R$, moment bezwładności $I_{\text{SM}} = \frac{2}{5}mr^2$) stacza się ze spoczynku z początkowej wysokości środka masy $H$ po torze przechodzącym płynnie w pionową pętlę o promieniu $R = 0{,}50\ \text{m}$. Zakładamy toczenie bez poślizgu na całym torze, zaniedbujemy opory powietrza i tarcie toczne oraz przyjmujemy $g = 9{,}81\ \text{m/s}^2$. a) Wyprowadź wzór na minimalną wysokość startu $H_{\min}$ zapewniającą przejazd przez szczyt pętli bez oderwania się od toru i oblicz $H_{\min}$. b) Dla startu z $H_{\min}$ oblicz wartość prędkości środka masy kuli na szczycie pętli $v_{\text{szczyt}}$ oraz u jej podnóża $v_{\text{dół}}$.'
task: 'H_{\min} = \;?, \quad v_{\text{szczyt}} = \;?, \quad v_{\text{dół}} = \;?'
idea: 'W punkcie granicznym na szczycie pętli (wysokość $2R$ dla $r \ll R$) siła normalnej reakcji toru maleje do zera ($N = 0$), więc rolę siły dośrodkowej pełni sama siła ciężkości. Z zasady zachowania energii mechanicznej (obejmującej zarówno energię ruchu postępowego, jak i obrotowego!) wyznaczamy $H_{\min}$ i prędkości.'
parts:
  - label: 'a) Wyprowadzenie minimalnej wysokości dla toczącej się kuli'
    steps:
      - text: 'Ponieważ $r \ll R$, środek masy kuli porusza się w pętli po okręgu o promieniu $R - r \approx R$, a na szczycie pętli znajduje się na wysokości $2(R - r) \approx 2R$. W najwyższym punkcie pionowo w dół działają siła ciężkości o wartości $mg$ oraz siła normalnej reakcji toru o wartości $N$, których suma stanowi siłę dośrodkową:'
        eq: 'N + mg = \frac{m v_{\text{szczyt}}^2}{R}'
        op: 'Nakładamy warunek graniczny nieoderwania się kuli na szczycie pętli: $N = 0$, i dzieląc przez $m$, wyznaczamy $v_{\text{szczyt,min}}^2$'
        why: 'Jednostronny tor w najwyższym punkcie może naciskać na kulę wyłącznie w dół ($N \ge 0$). Najmniejsza dopuszczalna prędkość na szczycie odpowiada zanikowi nacisku ($N = 0$), gdy cała siła ciężkości zapewnia przyspieszenie dośrodkowe.'
      - eq: 'v_{\text{szczyt,min}}^2 = gR'
        op: 'Zapisujemy całkowitą energię kinetyczną kuli toczącej się bez poślizgu ($v = \omega r$)'
        why: 'W toczeniu bez poślizgu punkt styku kuli z torem jest chwilowo nieruchomy, więc tarcie statyczne nie wykonuje pracy (nie rozprasza energii), ale przekazuje część energii do ruchu obrotowego.'
      - eq: '\begin{gathered} E_k = \frac{1}{2}mv^2 + \frac{1}{2}I_{\text{SM}}\omega^2 \\ = \frac{1}{2}mv^2 + \frac{1}{2}\left(\frac{2}{5}mr^2\right)\left(\frac{v}{r}\right)^2 \end{gathered}'
        op: 'Skracamy $r^2$ oraz dwójki w drugim składniku i dodajemy ułamki $\frac{1}{2} + \frac{1}{5}$'
        why: 'Wspólny mianownik dla $\frac{1}{2}$ i $\frac{1}{5}$ to $10$, zatem $\frac{5}{10} + \frac{2}{10} = \frac{7}{10}$.'
      - eq: 'E_k = \frac{7}{10} m v^2'
        op: 'Stosujemy zasadę zachowania energii mechanicznej między punktem startu ($h = H_{\min}$, $v = 0$) a szczytem pętli ($h = 2R$, $v = v_{\text{szczyt,min}}$)'
        why: 'Przy braku poślizgu, tarcia tocznego i oporu powietrza energia mechaniczna układu kula + Ziemia jest zachowana.'
      - eq: 'm g H_{\min} = m g (2R) + \frac{7}{10} m v_{\text{szczyt,min}}^2'
        op: 'Dzielimy obie strony przez $mg$ i podstawiamy $v_{\text{szczyt,min}}^2 = gR$'
        why: 'Masa kuli $m > 0$ i przyspieszenie $g > 0$ skracają się w każdym składniku, więc wynik nie zależy od masy ani rozmiaru kuli (o ile $r \ll R$).'
      - eq: '\begin{gathered} H_{\min} = 2R + \frac{7}{10}\cdot\frac{gR}{g} \\ = 2R + 0{,}7\,R = 2{,}7\,R \end{gathered}'
        op: 'Kontrolujemy jednostkę ($[R] = \text{m}$) i podstawiamy $R = 0{,}50\ \text{m}$'
        why: 'Współczynnik $2{,}7$ jest bezwymiarowy, więc $H_{\min}$ ma wymiar długości w metrach.'
    final: 'H_{\min} = 2{,}7 \cdot 0{,}50\ \text{m} = 1{,}35\ \text{m}'
  - label: 'b) Prędkości środka masy kuli na szczycie i u podnóża pętli'
    steps:
      - text: 'Ze związku granicznego $v_{\text{szczyt,min}}^2 = gR$ zapisujemy wzór na wartość prędkości środka masy kuli na szczycie pętli:'
        eq: 'v_{\text{szczyt}} = \sqrt{gR}'
        op: 'Kontrolujemy jednostkę ($\sqrt{\text{m/s}^2 \cdot \text{m}} = \text{m/s}$), podstawiamy dane liczbowe i obliczamy pierwiastek'
        why: 'Wymiar $\sqrt{gR}$ zgadza się z jednostką prędkości; wynik zaokrąglamy do trzech cyfr znaczących.'
      - eq: '\begin{gathered} v_{\text{szczyt}} = \sqrt{9{,}81\ \text{m/s}^2 \cdot 0{,}50\ \text{m}} \\ = \sqrt{4{,}905\ \text{m}^2/\text{s}^2} \approx 2{,}21\ \text{m/s} \end{gathered}'
        op: 'Zapisujemy zasadę zachowania energii mechanicznej między startem ($h = H_{\min} = 2{,}7\,R$) a podnóżem pętli ($h = 0$), aby wyznaczyć $v_{\text{dół}}$'
        why: 'U podnóża pętli cała początkowa energia potencjalna zamieniła się w całkowitą energię kinetyczną toczenia $\frac{7}{10}mv_{\text{dół}}^2$.'
      - eq: 'm g \left(\frac{27}{10}\,R\right) = \frac{7}{10} m v_{\text{dół}}^2'
        op: 'Skracamy masę $m$ oraz mianownik $10$, dzielimy obie strony przez $7$ i wyciągamy pierwiastek'
        why: 'Wyprowadzamy dokładny wzór literowy na $v_{\text{dół}}$ przed wstawieniem wartości liczbowych.'
      - eq: 'v_{\text{dół}} = \sqrt{\frac{27}{7} g R}'
        op: 'Kontrolujemy jednostkę ($\sqrt{\text{m/s}^2 \cdot \text{m}} = \text{m/s}$), podstawiamy dane liczbowe i obliczamy pierwiastek'
        why: 'Prędkość u podnóża jest blisko dwukrotnie większa niż na szczycie, ponieważ środek masy kuli obniżył się o pełną wysokość $2{,}7\,R$.'
      - eq: '\begin{gathered} v_{\text{dół}} = \sqrt{\frac{27}{7} \cdot 9{,}81\ \text{m/s}^2 \cdot 0{,}50\ \text{m}} \\ \approx \sqrt{18{,}92\ \text{m}^2/\text{s}^2} \approx 4{,}35\ \text{m/s} \end{gathered}'
        op: 'Zestawiamy obie wyznaczone wartości prędkości środka masy kuli'
        why: 'Obie prędkości wyrażone są w $\text{m/s}$ z dokładnością do trzech cyfr znaczących.'
    final: 'v_{\text{szczyt}} \approx 2{,}21\ \text{m/s}, \quad v_{\text{dół}} \approx 4{,}35\ \text{m/s}'
result: 'Dlaczego kula wymaga $H_{\min} = 2{,}7\,R$, a punkt materialny tylko $2{,}5\,R$? Dodatkowe $0{,}2\,R$ wysokości jest dokładnie równe energii potrzebnej na rozkręcenie kuli do prędkości kątowej $\omega = \frac{v_{\text{szczyt}}}{r}$ ($E_{k,\text{obr}} = \frac{1}{5}mv_{\text{szczyt}}^2 = 0{,}2\,mgR$).'
```

```recap
title: Narzędzia z klasy I i matematyki używane w zadaniach z pętli oraz orbit
prompt: Jeśli potrzebujesz odświeżyć warunek nieoderwania się w pętli pionowej dla punktu materialnego albo działania na potęgach o wykładnikach ułamkowych z III prawa Keplera, otwórz odpowiednią kartę.
tabs:
  - label: Pętla pionowa dla punktu materialnego
    text: 'Dla małego klocka ślizgającego się bez tarcia cała energia kinetyczna to ruch postępowy ($\frac{1}{2}mv^2$). Z warunku $v_{\text{szczyt}}^2 = gR$ i bilansu $mgH_{\min} = 2mgR + \frac{1}{2}mgR$ wychodzi $H_{\min} = 2{,}5\,R$. W ruchu bryły sztywnej dochodzi człon obrotowy $\frac{1}{2}I_{\text{SM}}\omega^2$, który zawsze podnosi $H_{\min}$!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Otwórz lekcję o bilansie energii i pętli pionowej
  - label: Potęgi o wykładniku ułamkowym
    text: 'W III prawie Keplera pojawia się zależność $\left(\frac{T_2}{T_1}\right)^2 = \left(\frac{r_2}{r_1}\right)^3$, skąd $\frac{T_2}{T_1} = \left(\frac{r_2}{r_1}\right)^{3/2} = \sqrt{\left(\frac{r_2}{r_1}\right)^3}$. Pamiętaj: $a^{3/2} = a \cdot \sqrt{a}$, więc na przykład $2^{3/2} = 2\sqrt{2}$ oraz $4^{3/2} = (\sqrt{4})^3 = 2^3 = 8$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
```

### Wzorzec 2: Zmiana orbity kołowej satelity i paradoks energetyczny

Gdy satelita przechodzi z niższej orbity kołowej na wyższą, jego prędkość liniowa **maleje**, a mimo to silniki muszą wykonać **dodatnią pracę**! Rozpiszmy bilans energetyczny zmiany orbity krok po kroku i sprawdźmy dokładnie, jak zmieniają się energia kinetyczna, potencjalna oraz całkowita satelity.

```derivation
title: 'Zadanie wzorcowe 2: Przeniesienie satelity na dwukrotnie wyższą orbitę kołową'
intro: 'Satelita o stałej masie $m = 500\ \text{kg}$ krąży wokół Ziemi po orbicie kołowej o promieniu $r_1 = 2R_Z$ (promień Ziemi $R_Z = 6{,}37 \cdot 10^6\ \text{m}$, natężenie pola grawitacyjnego na powierzchni $g_0 = 9{,}81\ \text{m/s}^2$, przy czym $GM_Z = g_0 R_Z^2$). Ziemię traktujemy jako kulę o symetrii sferycznej ($M_Z \gg m$), pomijamy opór atmosfery oraz wpływ innych ciał niebieskich, a poziom zerowy energii potencjalnej przyjmujemy w nieskończoności ($E_p(\infty) = 0$). Silniki manewrowe przenoszą satelitę na wyższą orbitę kołową o promieniu $r_2 = 4R_Z$. a) Wyznacz stosunek prędkości liniowych $\frac{v_2}{v_1}$ oraz stosunek okresów obiegu $\frac{T_2}{T_1}$. b) Wyprowadź wzór na minimalną pracę silników $W_{\text{siln}}$ potrzebną do wykonania tego manewru i oblicz jej wartość w gigadżulach ($\text{GJ}$).'
task: '\frac{v_2}{v_1} = \;?, \quad \frac{T_2}{T_1} = \;?, \quad W_{\text{siln}} = \;?'
idea: 'Prędkość na orbicie kołowej wynika z przyrównania siły grawitacji do siły dośrodkowej, stosunek okresów z III prawa Keplera, a minimalna praca silników równa się przyrostowi całkowitej energii mechanicznej satelity $\Delta E = E_2 - E_1$ (pamiętamy o znaku minus w $E = -\frac{GM_Z m}{2r}$!).'
parts:
  - label: 'a) Stosunek prędkości orbitalnych i okresów obiegu'
    steps:
      - text: 'Na orbicie kołowej o promieniu $r$ siła grawitacji pełni rolę siły dośrodkowej:'
        eq: '\frac{G M_Z m}{r^2} = \frac{m v^2}{r} \implies v = \sqrt{\frac{G M_Z}{r}}'
        op: 'Dzielimy wyrażenie na $v_2$ przez wyrażenie na $v_1$ i skracamy stały iloczyn $G M_Z$'
        why: 'Im większy promień orbity, tym mniejsze natężenie pola grawitacyjnego i mniejsza prędkość potrzebna do utrzymania ruchu po okręgu.'
      - eq: '\frac{v_2}{v_1} = \sqrt{\frac{r_1}{r_2}} = \sqrt{\frac{2 R_Z}{4 R_Z}} = \sqrt{\frac{1}{2}}'
        op: 'Usuwamy niewymierność z mianownika i wyznaczamy wartość przybliżoną'
        why: 'Mnożymy licznik i mianownik przez $\sqrt{2}$, aby zapisać wynik w czytelnej postaci.'
      - eq: '\frac{v_2}{v_1} = \frac{\sqrt{2}}{2} \approx 0{,}707'
        op: 'Stosujemy III prawo Keplera dla obu orbit wokół tej samej planety (Ziemi)'
        why: 'Dla wszystkich satelitów krążących wokół tego samego ciała centralnego iloraz $\frac{T^2}{r^3}$ jest identyczny.'
      - eq: '\frac{T_2^2}{T_1^2} = \left(\frac{r_2}{r_1}\right)^3 = \left(\frac{4 R_Z}{2 R_Z}\right)^3 = 2^3 = 8'
        op: 'Wyciągamy pierwiastek kwadratowy z obu stron równania (ponieważ $T_1, T_2 > 0$)'
        why: 'Otrzymujemy bezpośredni stosunek okresów obiegu na obu orbitach.'
    final: '\frac{v_2}{v_1} = \frac{\sqrt{2}}{2} \approx 0{,}707, \quad \frac{T_2}{T_1} = 2\sqrt{2} \approx 2{,}83'
  - label: 'b) Minimalna praca silników potrzebna do podniesienia orbity'
    steps:
      - text: 'Energia całkowita satelity na orbicie kołowej o promieniu $r$ jest sumą dodatniej energii kinetycznej $E_k = \frac{1}{2}mv^2 = \frac{GM_Z m}{2r}$ oraz ujemnej energii potencjalnej $E_p = -\frac{GM_Z m}{r}$:'
        eq: 'E(r) = \frac{G M_Z m}{2r} - \frac{G M_Z m}{r} = -\frac{G M_Z m}{2r}'
        op: 'Obliczamy minimalną pracę silników jako zmianę całkowitej energii mechanicznej $W_{\text{siln}} = E_2 - E_1$'
        why: 'W przestrzeni kosmicznej brak oporu atmosfery, więc cała praca silników zmienia energię mechaniczną satelity.'
      - eq: '\begin{gathered} W_{\text{siln}} = \left(-\frac{G M_Z m}{2 r_2}\right) - \left(-\frac{G M_Z m}{2 r_1}\right) \\ = \frac{G M_Z m}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right) \end{gathered}'
        op: 'Podstawiamy $r_1 = 2R_Z$, $r_2 = 4R_Z$ oraz zastępujemy iloczyn $GM_Z$ przez $g_0 R_Z^2$'
        why: 'Na powierzchni Ziemi $g_0 = \frac{GM_Z}{R_Z^2}$, więc $GM_Z = g_0 R_Z^2$. Dzięki temu nie musimy wstawiać osobno stałej $G$ ani masy Ziemi $M_Z$.'
      - eq: '\begin{gathered} W_{\text{siln}} = \frac{g_0 R_Z^2 m}{2}\left(\frac{1}{2 R_Z} - \frac{1}{4 R_Z}\right) \\ = \frac{g_0 R_Z^2 m}{2} \cdot \frac{1}{4 R_Z} \end{gathered}'
        op: 'Skracamy $R_Z$ i zapisujemy wzór końcowy na literach'
        why: 'Promień $R_Z$ w mianowniku skraca się z jedną potęgą $R_Z^2$ w liczniku.'
      - eq: 'W_{\text{siln}} = \frac{1}{8} m g_0 R_Z'
        op: 'Kontrolujemy jednostki SI otrzymanego wzoru i podstawiamy dane liczbowe'
        why: 'Rachunek jednostek: $[m g_0 R_Z] = \text{kg} \cdot \frac{\text{m}}{\text{s}^2} \cdot \text{m} = \text{N}\cdot\text{m} = \text{J}$. Wymiar pracy jest w pełni poprawny.'
      - eq: 'W_{\text{siln}} = \frac{1}{8} \cdot 500\ \text{kg} \cdot 9{,}81\ \text{m/s}^2 \cdot 6{,}37 \cdot 10^6\ \text{m}'
        op: 'Mnożymy $500 \cdot 9{,}81 \cdot 6{,}37 = 31\,244{,}85$, dzielimy przez $8$ i przeliczamy wynik na gigadżule ($1\ \text{GJ} = 10^9\ \text{J}$)'
        why: 'Wynik jest dodatni ($W_{\text{siln}} > 0$), co potwierdza, że przeniesienie satelity na wyższą orbitę zawsze wymaga dostarczenia energii z zewnątrz.'
    final: 'W_{\text{siln}} \approx 3{,}91 \cdot 10^9\ \text{J} = 3{,}91\ \text{GJ}'
result: 'Na wyższej orbicie energia kinetyczna satelity **zmalała** o $\frac{1}{8}mg_0 R_Z \approx 3{,}91\ \text{GJ}$ ($\Delta E_k \approx -3{,}91\ \text{GJ}$), natomiast energia potencjalna **wzrosła dwukrotnie silniej**, o $\frac{1}{4}mg_0 R_Z \approx 7{,}81\ \text{GJ}$ ($\Delta E_p \approx +7{,}81\ \text{GJ}$). W rezultacie całkowita energia mechaniczna satelity wzrosła o $\Delta E = +\frac{1}{8}mg_0 R_Z \approx +3{,}91\ \text{GJ}$!'
```

```callout
kind: zapamietaj
title: Paradoks orbitalny – wyżej znaczy wolniej, ale bardziej energetycznie!
text: 'Przy podnoszeniu satelity na wyższą orbitę kołową silniki muszą dostarczyć dodatnią pracę $W_{\text{siln}} = \Delta E > 0$, choć końcowa prędkość orbitalna satelity jest **mniejsza** niż początkowa! Wynika to ze stałej relacji składowych energii na orbicie kołowej ($E_p = -2E_k$): ujemna energia potencjalna satelity rośnie (zbliża się do zera) o $2\Delta E$, podczas gdy energia kinetyczna maleje tylko o $\Delta E$.'
```

```scene
experiment: 'Satelita na wyższej orbicie porusza się wolniej. Sprawdź, czy spadek energii kinetycznej wystarcza na cały przyrost energii potencjalnej.'
model: fizyka/energia-orbity
title: 'Bilans energetyczny zmiany orbity'
caption: 'Energię mierzymy w jednostkach E₀ = GMm/R, gdzie R to promień planety. Suwak porównuje różne orbity kołowe. Nie odtwarza toru podczas manewru.'
height: 434
start: steps
controls:
  - { id: 'promien', label: 'Promień orbity r/R', type: 'slider', min: 1, max: 5, step: 0.1, value: 2 }
steps:
  - title: 'Niższa orbita'
    text: 'Błękitna krzywa to energia kinetyczna, żółta to potencjalna, a zielona to ich suma. Porównaj znaki i wartości.'
    state: { promien: 2 }
  - title: 'Dwa razy większy promień'
    text: 'Energia kinetyczna spada o 0,125 E₀, potencjalna rośnie o 0,25 E₀. Jaką pracę trzeba wykonać nad satelitą?'
    state: { promien: 4 }
  - title: 'Czy energia zbliża się do zera?'
    text: 'Suma jest ujemna. Zwiększając promień orbity, zbliżamy ją do zera od dołu. Wynik poprzedniego manewru to przyrost energii o 0,125 E₀.'
    state: { promien: 5 }
```

## Zadania maturalne do samodzielnej próby

Przed rozwiązaniem trzech poniższych zadań przekrojowych warto odświeżyć zasady rozdziału etapów w zderzeniach niesprężystych i odczyt parametrów równania ruchu harmonicznego.

```recap
title: Przypomnienie przed zadaniami ze zderzeń i drgań harmonicznych
prompt: Rozwiń kartę, aby upewnić się, kiedy wolno stosować zasadę zachowania energii, a jak odczytać parametry z równania drgań.
tabs:
  - label: Zderzenia niesprężyste
    text: 'W zderzeniu doskonale niesprężystym ciała łączą się i poruszają dalej ze wspólną prędkością. Podczas samego krótkiego zderzenia **nie zachowuje się energia kinetyczna** (duża jej część zamienia się w energię wewnętrzną). Stosuj zasadę zachowania pędu (albo momentu pędu przy osi obrotu), a bilans energii mechanicznej włącz dopiero **po zakończeniu zderzenia**.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste
    linkLabel: Otwórz lekcję o zderzeniach sprężystych i niesprężystych
  - label: 'Odczyt równania drgań x(t)'
    text: 'Z równania $x(t) = A\sin(\omega t + \varphi_0)$ lub $x(t) = A\cos(\omega t)$ bezpośrednio odczytujesz amplitudę $A$ (współczynnik przed funkcją) oraz częstość kołową $\omega$ (współczynnik przy czasie $t$). Znak prędkości w chwili $t = 0$ rozstrzyga o doborze funkcji: gdy $x(0) = 0$ i $v_x(0) > 0$, wybierasz $x(t) = A\sin(\omega t)$; gdy $x(0) = +A$ i $v_x(0) = 0$, wybierasz $x(t) = A\cos(\omega t)$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/sila-sprezystosci-i-rownania-ruchu-harmonicznego
    linkLabel: Otwórz lekcję o równaniach ruchu harmonicznego
```

Rozwiąż każde zadanie samodzielnie na kartce, a następnie odsłoń rozwiązanie krok po kroku i sprawdź zgodność swoich etapów, znaków oraz jednostek.

```reveal
title: 'Zadanie 1: Zderzenie pocisku z klockiem na sprężynie i równanie drgań'
prompt: 'Klocek o masie $M = 1{,}96\ \text{kg}$ spoczywa na idealnie gładkim poziomym blacie, połączony z poziomą nieważką sprężyną o współczynniku sprężystości $k = 200\ \text{N/m}$. W klocek uderza poziomo wzdłuż osi sprężyny pocisk o masie $m = 0{,}040\ \text{kg}$ lecący z prędkością $v_0 = 100\ \text{m/s}$ i grzęźnie w nim (czas zderzenia jest pomijalnie krótki, więc sprężyna nie zdąży się odkształcić w trakcie zderzenia). a) Oblicz wartość prędkości $u$ układu klocek + pocisk tuż po zderzeniu. b) Wyznacz częstość kołową $\omega$, okres drgań $T$ oraz maksymalne ściśnięcie (amplitudę) sprężyny $A$. c) Zapisz równanie wychylenia $x(t)$ dla osi $Ox$ skierowanej zgodnie ze zwrotem lotu pocisku, przyjmując $t = 0$ w chwili zderzenia ($x(0) = 0$).'
hint: 'Podziel proces na dwa etapy! W etapie 1 (zderzenie) wolno użyć wyłącznie zasady zachowania pędu dla układu pocisk + klocek (nie przyrównuj $\frac{1}{2}mv_0^2$ do $\frac{1}{2}kA^2$!). Dopiero w etapie 2 (ściskanie sprężyny po zderzeniu) stosujesz zasadę zachowania energii mechanicznej dla łącznej masy $m + M$.'
idea: 'Zasada zachowania pędu wyznacza prędkość początkową oscylatora $u$ tuż po zderzeniu, a zasada zachowania energii w układzie sprężyna + klocek z pociskiem daje amplitudę $A = \frac{u}{\omega}$.'
parts:
  - label: 'a) Prędkość układu klocek + pocisk tuż po zderzeniu'
    task: 'u = \;?'
    steps:
      - text: 'Czas zderzenia jest pomijalnie krótki, więc sprężyna jest jeszcze nieodkształcona ($F_s = 0$), a na gładkim blacie brak tarcia. Wzdłuż osi $Ox$ nie działają siły zewnętrzne, zatem zachowany jest pęd układu:'
        eq: 'm v_0 = (m + M) u'
        op: 'Dzielimy obie strony równania przez łączną masę $(m + M)$'
        why: 'Po zderzeniu doskonale niesprężystym pocisk i klocek poruszają się razem ze wspólną prędkością $u$.'
      - eq: 'u = \frac{m v_0}{m + M}'
        op: 'Kontrolujemy jednostki ($\frac{\text{kg}\cdot\text{m/s}}{\text{kg}} = \text{m/s}$) i podstawiamy dane liczbowe'
        why: 'Wymiar ilorazu zgadza się z jednostką prędkości.'
      - eq: 'u = \frac{0{,}040\ \text{kg} \cdot 100\ \text{m/s}}{0{,}040\ \text{kg} + 1{,}96\ \text{kg}} = \frac{4{,}0\ \text{kg}\cdot\text{m/s}}{2{,}00\ \text{kg}}'
        op: 'Wykonujemy dzielenie i sprawdzamy rząd wielkości wyniku'
        why: 'Prędkość $u$ jest $50$ razy mniejsza od $v_0$, ponieważ łączna masa $(m + M)$ jest $50$ razy większa od masy pocisku $m$.'
    final: 'u = 2{,}0\ \text{m/s}'
  - label: 'b) Częstość kołowa, okres drgań i amplituda'
    task: '\omega = \;?, \quad T = \;?, \quad A = \;?'
    steps:
      - text: 'Po zderzeniu drga układ o całkowitej masie $m_{\text{całk}} = m + M = 2{,}00\ \text{kg}$ na sprężynie o sztywności $k = 200\ \text{N/m}$. Wyznaczamy częstość kołową $\omega$:'
        eq: '\begin{gathered} \omega = \sqrt{\frac{k}{m + M}} \\ = \sqrt{\frac{200\ \text{N/m}}{2{,}00\ \text{kg}}} = \sqrt{100\ \text{s}^{-2}} \end{gathered}'
        op: 'Obliczamy pierwiastek i wyznaczamy okres drgań ze wzoru $T = \frac{2\pi}{\omega}$'
        why: 'Kontrola jednostek: $\frac{\text{N/m}}{\text{kg}} = \frac{\text{kg}\cdot\text{m/s}^2}{\text{m}\cdot\text{kg}} = \text{s}^{-2}$, po spierwiastkowaniu $\text{s}^{-1} = \text{rad/s}$.'
      - eq: '\begin{gathered} \omega = 10\ \text{rad/s} \\ T = \frac{2\pi}{\omega} = \frac{2\pi}{10\ \text{rad/s}} \approx 0{,}63\ \text{s} \end{gathered}'
        op: 'Stosujemy zasadę zachowania energii mechanicznej PO zderzeniu (między położeniem równowagi a maksymalnym ściśnięciem $A$)'
        why: 'Blat jest idealnie gładki, więc po zderzeniu cała energia kinetyczna $\frac{1}{2}(m+M)u^2$ zamienia się w energię potencjalną sprężystości $\frac{1}{2}kA^2$.'
      - eq: '\frac{1}{2}(m + M) u^2 = \frac{1}{2} k A^2'
        op: 'Mnożymy obie strony przez $2$, dzielimy przez $k$ i wyciągamy pierwiastek kwadratowy'
        why: 'Zauważamy, że $\sqrt{\frac{m+M}{k}} = \frac{1}{\omega}$, więc $A = \frac{u}{\omega}$ – dokładnie ten sam wynik daje związek $v_{\max} = \omega A$!'
      - eq: '\begin{gathered} A = u \sqrt{\frac{m + M}{k}} = \frac{u}{\omega} \\ = \frac{2{,}0\ \text{m/s}}{10\ \text{rad/s}} \end{gathered}'
        op: 'Wykonujemy dzielenie i sprawdzamy rząd wielkości wyniku'
        why: 'Warto sprawdzić bilans energii: po zderzeniu $E_{k,\text{po}} = \frac{1}{2} \cdot 2{,}00 \cdot 2{,}0^2 = 4{,}0\ \text{J}$, a przed zderzeniem pocisk miał $E_{k,\text{przed}} = \frac{1}{2}\cdot 0{,}040 \cdot 100^2 = 200\ \text{J}$ – aż $98\%$ energii rozproszyło się podczas wbijania pocisku!'
    final: '\omega = 10\ \text{rad/s}, \quad T \approx 0{,}63\ \text{s}, \quad A = 0{,}20\ \text{m}'
  - label: 'c) Równanie wychylenia x(t)'
    task: 'x(t) = \;?'
    steps:
      - text: 'W chwili początkowej $t = 0$ układ znajduje się w położeniu równowagi ($x(0) = 0$) i porusza się w dodatnią stronę osi $Ox$ ($v_x(0) = +u > 0$). Takie warunki początkowe spełnia czysta funkcja sinus bez przesunięcia fazowego ($\varphi_0 = 0$):'
        eq: 'x(t) = A \sin(\omega t)'
        op: 'Podstawiamy wyznaczone wartości $A = 0{,}20\ \text{m}$ oraz $\omega = 10\ \text{rad/s}$'
        why: 'Sprawdźmy testowo: dla $t = 0$ mamy $x(0) = 0$, a dla bardzo małego $t > 0$ wartość $\sin(10t) > 0$, więc wychylenie rośnie w dodatnią stronę osi $Ox$.'
    final: 'x(t) = 0{,}20 \sin(10\,t) \quad (x\ \text{w m},\; t\ \text{w s})'
result: 'Układ rusza z prędkością $u = 2{,}0\ \text{m/s}$ i wykonuje drgania o amplitudzie $A = 0{,}20\ \text{m}$, częstości $\omega = 10\ \text{rad/s}$ oraz równaniu $x(t) = 0{,}20\sin(10\,t)$.'
```

```reveal
title: 'Zadanie 2: Zderzenie kuli z wiszącym prętem – moment pędu i kąt wychylenia'
prompt: 'Jednorodny cienki pręt o masie $M = 1{,}5\ \text{kg}$ i długości $L = 0{,}72\ \text{m}$ zwisa pionowo i może obracać się bez tarcia wokół poziomej osi przechodzącej przez jego górny koniec ($I_{\text{pręta}} = \frac{1}{3}ML^2$). W dolny koniec nieruchomego pręta uderza poziomo mała kulka plastelinowa o masie $m = 0{,}50\ \text{kg}$ (traktowana jako punkt materialny o rozmiarach pomijalnych wobec $L$) lecąca z prędkością $v_0 = 6{,}0\ \text{m/s}$ i przykleja się do niego. Czas zderzenia jest pomijalnie krótki, opór powietrza pomijamy, a $g = 10\ \text{m/s}^2$. a) Uzasadnij, dlaczego w czasie zderzenia nie jest zachowany pęd całkowity układu, lecz jest zachowany moment pędu względem górnej osi obrotu, a następnie oblicz prędkość kątową $\omega$ układu tuż po zderzeniu. b) Oblicz maksymalny kąt wychylenia $\theta_{\max}$ pręta od pionu po zderzeniu.'
hint: 'Względem górnej osi obrotu ramię siły reakcji osi wynosi $r_\perp = 0$. Po zderzeniu pręt z przyklejoną kulką wznosi się bez tarcia – pamiętaj, że środek masy pręta leży w odległości $\frac{L}{2}$ od osi, a kulka w odległości $L$ od osi!'
idea: 'W etapie 1 (zderzenie) stosujemy zasadę zachowania momentu pędu względem górnej osi zawieszenia; w etapie 2 (wznoszenie po zderzeniu) zamieniamy energię kinetyczną ruchu obrotowego $\frac{1}{2}I\omega^2$ na przyrost energii potencjalnej środka masy pręta oraz przyklejonej kulki.'
parts:
  - label: 'a) Uzasadnienie i prędkość kątowa tuż po zderzeniu'
    task: '\omega = \;?'
    steps:
      - text: 'Podczas krótkiego uderzenia górna oś zawieszenia wywiera na pręt poziomą siłę reakcji $\vec{R} \neq \vec{0}$ (niezrównoważona siła zewnętrzna), dlatego **pęd całkowity układu nie jest zachowany**. Ponieważ jednak linia działania siły $\vec{R}$ przechodzi przez oś obrotu ($r_\perp = 0$), jej moment siły wynosi $M_R = 0$; również siły ciężkości działają pionowo wzdłuż nieodchylonego jeszcze pręta, więc ich moment względem osi w trakcie krótkiego zderzenia jest równy zeru. Zachowany jest zatem **moment pędu względem osi zawieszenia**:'
        eq: 'm v_0 L = I_{\text{całk}} \omega'
        op: 'Podstawiamy całkowity moment bezwładności pręta z małą kulką przyklejoną w odległości $L$ od osi: $I_{\text{całk}} = \frac{1}{3}ML^2 + mL^2$'
        why: 'Moment bezwładności układu względem wspólnej osi obrotu jest sumą momentów bezwładności pręta i punktu materialnego na jego końcu.'
      - eq: 'm v_0 L = \left(\frac{M}{3} + m\right) L^2 \omega'
        op: 'Dzielimy obie strony przez $\left(\frac{M}{3} + m\right)L^2$ i skracamy $L$'
        why: 'Wyznaczamy wzór literowy na prędkość kątową $\omega$ tuż po zderzeniu.'
      - eq: '\omega = \frac{m v_0}{\left(\frac{M}{3} + m\right) L}'
        op: 'Kontrolujemy jednostki ($\frac{\text{kg}\cdot\text{m/s}}{\text{kg}\cdot\text{m}} = \text{s}^{-1} = \text{rad/s}$) i podstawiamy dane liczbowe'
        why: 'Obliczamy $\frac{1{,}5}{3} + 0{,}50 = 1{,}0\ \text{kg}$ i zapisujemy wynik dokładny $\frac{25}{6}\ \text{rad/s}$ (do podpunktu b) oraz przybliżenie dziesiętne.'
      - eq: '\omega = \frac{0{,}50\ \text{kg} \cdot 6{,}0\ \text{m/s}}{\left(\frac{1{,}5}{3} + 0{,}50\right)\ \text{kg} \cdot 0{,}72\ \text{m}} = \frac{3{,}0}{0{,}72}\ \text{rad/s}'
        op: 'Upraszczamy ułamek $\frac{300}{72} = \frac{25}{6}$'
        why: 'Zachowanie ułamka dokładnego $\frac{25}{6}\ \text{rad/s}$ chroni przed błędem zaokrąglenia w kolejnym etapie.'
    final: '\omega = \frac{25}{6}\ \text{rad/s} \approx 4{,}17\ \text{rad/s}'
  - label: 'b) Maksymalny kąt wychylenia od pionu'
    task: '\theta_{\max} = \;?'
    steps:
      - text: 'Po zderzeniu układ obraca się bez tarcia w osi. W chwili zatrzymania przy kącie $\theta_{\max}$ środek masy jednorodnego pręta unosi się o $\Delta h_{\text{pr}} = \frac{L}{2}(1 - \cos\theta_{\max})$, a kulka na dolnym końcu o $\Delta h_k = L(1 - \cos\theta_{\max})$. Z zasady zachowania energii mechanicznej:'
        eq: '\begin{gathered} \frac{1}{2} I_{\text{całk}} \omega^2 = M g \frac{L}{2}(1 - \cos\theta_{\max}) \\ + m g L (1 - \cos\theta_{\max}) \end{gathered}'
        op: 'Wyłączamy wspólny czynnik $g L (1 - \cos\theta_{\max})$ po prawej stronie i podstawiamy $I_{\text{całk}} = \left(\frac{M}{3} + m\right)L^2$ oraz $\omega = \frac{m v_0}{\left(\frac{M}{3}+m\right)L}$ po lewej stronie'
        why: 'Podstawienie wzoru literowego na $\omega$ sprawia, że czynnik $L^2$ po lewej stronie się skraca.'
      - eq: '\frac{m^2 v_0^2}{2\left(\frac{M}{3} + m\right)} = \left(\frac{M}{2} + m\right) g L (1 - \cos\theta_{\max})'
        op: 'Dzielimy obie strony przez $\left(\frac{M}{2} + m\right) g L$ i wyznaczamy $\cos\theta_{\max}$ na literach'
        why: 'Kontrola wymiaru ułamka: $\frac{\text{kg}^2\cdot\text{m}^2/\text{s}^2}{\text{kg}\cdot\text{kg}\cdot(\text{m/s}^2)\cdot\text{m}} = 1$ – wyrażenie jest bezwymiarowe, zgodnie z własnością funkcji cosinus.'
      - eq: '\cos\theta_{\max} = 1 - \frac{m^2 v_0^2}{2\left(\frac{M}{3} + m\right)\left(\frac{M}{2} + m\right) g L}'
        op: 'Podstawiamy dane liczbowe ($E_{k,\text{po}} = \frac{0{,}50^2 \cdot 6{,}0^2}{2 \cdot 1{,}0}\ \text{J} = 4{,}50\ \text{J}$ w liczniku oraz $1{,}25 \cdot 10 \cdot 0{,}72\ \text{J} = 9{,}0\ \text{J}$ w mianowniku)'
        why: 'Oba składniki ułamka wyrażają energię w dżulach, a ich iloraz wynosi $\frac{4{,}50\ \text{J}}{9{,}0\ \text{J}} = 0{,}50$.'
      - eq: '\cos\theta_{\max} = 1 - \frac{4{,}50\ \text{J}}{9{,}0\ \text{J}} = 0{,}50'
        op: 'Odczytujemy kąt wychylenia $\theta_{\max} \in (0^\circ, 180^\circ)$, dla którego cosinus wynosi $0{,}50$'
        why: 'Z wartości funkcji trygonometrycznych kątów ostrych $\cos 60^\circ = \frac{1}{2} = 0{,}50$.'
    final: '\theta_{\max} = 60^\circ'
result: 'Tuż po zderzeniu pręt z przyklejoną kulką obraca się z prędkością kątową $\omega \approx 4{,}17\ \text{rad/s}$ i wychyla się od pionu dokładnie o $\theta_{\max} = 60^\circ$.'
```

```reveal
title: 'Zadanie 3: Wahadło na nieznanej planecie – od równania drgań do pierwszej prędkości kosmicznej'
prompt: 'Lądownik na nieznanej planecie skalistej o promieniu $R = 3{,}4 \cdot 10^6\ \text{m}$ (traktowanej jako jednorodna kula, z pominięciem jej ruchu obrotowego i oporu atmosfery) wprawia w drgania o małej amplitudzie wahadło matematyczne o długości $l = 0{,}95\ \text{m}$ i masie ciężarka $m = 0{,}25\ \text{kg}$. Czujnik rejestruje wychylenie liniowe ciężarka zgodnie z równaniem $x(t) = 0{,}060\cos(2{,}0\,t)$ (gdzie $x$ wyrażono w metrach, a $t$ w sekundach). a) Wyznacz okres drgań $T$, maksymalną prędkość $v_{\max}$, maksymalne przyspieszenie w ruchu drgającym $a_{\max}$ oraz całkowitą energię mechaniczną drgań $E$. b) Wyznacz przyspieszenie grawitacyjne $g_p$ na powierzchni tej planety oraz pierwszą prędkość kosmiczną $v_I$ przy jej powierzchni.'
hint: 'Z równania $x(t) = A\cos(\omega t)$ odczytaj bezpośrednio amplitudę $A$ i częstość kołową $\omega$. W podpunkcie b) wykorzystaj wzór na częstość kołową wahadła matematycznego $\omega = \sqrt{\frac{g_p}{l}}$, a następnie związek pierwszej prędkości kosmicznej z przyspieszeniem na powierzchni: $v_I = \sqrt{g_p R}$.'
idea: 'Równanie ruchu harmonicznego dostarcza bezpośrednio amplitudy i częstości kołowej; z częstości kołowej wahadła odtwarzamy przyspieszenie grawitacyjne planety $g_p$, które z kolei wyznacza prędkość orbitalną tuż nad powierzchnią.'
parts:
  - label: 'a) Parametry kinematyczne i energia drgań wahadła'
    task: 'T = \;?, \quad v_{\max} = \;?, \quad a_{\max} = \;?, \quad E = \;?'
    steps:
      - text: 'Porównując zapis $x(t) = 0{,}060\cos(2{,}0\,t)$ ze wzorem ogólnym $x(t) = A\cos(\omega t)$, odczytujemy amplitudę $A = 0{,}060\ \text{m}$ oraz częstość kołową $\omega = 2{,}0\ \text{rad/s}$. Wyznaczamy okres $T$:'
        eq: 'T = \frac{2\pi}{\omega} = \frac{2\pi}{2{,}0\ \text{rad/s}} = \pi\ \text{s} \approx 3{,}14\ \text{s}'
        op: 'Obliczamy maksymalną prędkość $v_{\max} = \omega A$ oraz maksymalne przyspieszenie $a_{\max} = \omega^2 A$'
        why: 'W ruchu harmonicznym maksymalna prędkość występuje w położeniu równowagi, a maksymalne przyspieszenie w punktach skrajnych.'
      - eq: '\begin{gathered} v_{\max} = 2{,}0\ \text{rad/s} \cdot 0{,}060\ \text{m} = 0{,}12\ \text{m/s} \\ a_{\max} = (2{,}0\ \text{rad/s})^2 \cdot 0{,}060\ \text{m} = 0{,}24\ \text{m/s}^2 \end{gathered}'
        op: 'Obliczamy całkowitą energię drgań jako maksymalną energię kinetyczną w położeniu równowagi $E = \frac{1}{2}m v_{\max}^2$'
        why: 'W położeniu równowagi $E_p = 0$, więc cała energia mechaniczna oscylatora ma postać kinetyczną.'
      - eq: '\begin{gathered} E = \frac{1}{2} m v_{\max}^2 \\ = \frac{1}{2} \cdot 0{,}25\ \text{kg} \cdot (0{,}12\ \text{m/s})^2 = 0{,}125 \cdot 0{,}0144\ \text{J} \end{gathered}'
        op: 'Mnożymy i zapisujemy wynik w milidżulach ($1\ \text{mJ} = 10^{-3}\ \text{J}$)'
        why: 'Jednostki $\text{kg}\cdot\text{m}^2/\text{s}^2 = \text{J}$ zgadzają się z wymiarem energii.'
    final: '\begin{gathered} T \approx 3{,}14\ \text{s}, \quad v_{\max} = 0{,}12\ \text{m/s} \\ a_{\max} = 0{,}24\ \text{m/s}^2, \quad E = 1{,}8\ \text{mJ} \end{gathered}'
  - label: 'b) Przyspieszenie grawitacyjne i pierwsza prędkość kosmiczna planety'
    task: 'g_p = \;?, \quad v_I = \;?'
    steps:
      - text: 'Dla wahadła matematycznego wykonującego drgania o małej amplitudzie zachodzi $\omega = \sqrt{\frac{g_p}{l}}$ (co jest równoważne $T = 2\pi\sqrt{\frac{l}{g_p}}$). Podnosimy obie strony do kwadratu i wyznaczamy $g_p$:'
        eq: '\begin{gathered} g_p = \omega^2 l \\ = (2{,}0\ \text{rad/s})^2 \cdot 0{,}95\ \text{m} = 4{,}0 \cdot 0{,}95\ \text{m/s}^2 \end{gathered}'
        op: 'Obliczamy $g_p$ i sprawdzamy, czy wartość jest realistyczna dla planety skalistej'
        why: 'Wynik $3{,}80\ \text{m/s}^2$ jest bliski przyspieszeniu na Marsie ($3{,}72\ \text{m/s}^2$). Sprawdźmy też warunek małych kątów: $\sin\theta_{\max} = \frac{A}{l} = \frac{0{,}060}{0{,}95} \approx 0{,}063 \implies \theta_{\max} \approx 3{,}6^\circ \ll 10^\circ$, więc model wahadła matematycznego działa znakomicie!'
      - eq: 'g_p = 3{,}80\ \text{m/s}^2'
        op: 'Wyznaczamy pierwszą prędkość kosmiczną ze wzoru $v_I = \sqrt{\frac{GM_p}{R}} = \sqrt{g_p R}$'
        why: 'Na powierzchni planety zachodzi $\frac{GM_p}{R^2} = g_p$, więc $\frac{GM_p}{R} = g_p R$.'
      - eq: '\begin{gathered} v_I = \sqrt{g_p R} \\ = \sqrt{3{,}80\ \text{m/s}^2 \cdot 3{,}4 \cdot 10^6\ \text{m}} = \sqrt{12{,}92 \cdot 10^6\ \text{m}^2/\text{s}^2} \end{gathered}'
        op: 'Wyciągamy pierwiastek kwadratowy i wyrażamy wynik w kilometrach na sekundę'
        why: 'Jednostka $\sqrt{\text{m}^2/\text{s}^2} = \text{m/s}$, a dzieląc przez $1\,000$ otrzymujemy $\text{km/s}$.'
    final: 'g_p = 3{,}80\ \text{m/s}^2, \quad v_I \approx 3{,}59\ \text{km/s}'
result: 'Okres wahadła daje przyspieszenie grawitacyjne $g_p = 3{,}80\ \text{m/s}^2$, co dla promienia $R = 3{,}4 \cdot 10^6\ \text{m}$ oznacza pierwszą prędkość kosmiczną około $3{,}59\ \text{km/s}$ (bardzo zbliżoną do warunków marsjańskich).'
```

## Sprawdź się – szybki test maturalny

```quiz
title: 'Sprawdź się: bryła sztywna, grawitacja i drgania harmoniczne'
questions:
  - question: 'Cienka jednorodna obręcz o momencie bezwładności $I_{\text{SM}} = mr^2$ ($r \ll R$) stacza się bez poślizgu ze spoczynku z równi wprost do pionowej pętli o promieniu $R$ (bez oporów powietrza i tarcia tocznego). Jaka jest minimalna wysokość startu $H_{\min}$, aby obręcz przejechała szczyt pętli bez oderwania się od toru?'
    options:
      - text: '$H_{\min} = 2{,}5\,R$'
        feedback: '$2{,}5\,R$ to wynik dla punktu materialnego bez ruchu obrotowego. Cienka obręcz magazynuje aż połowę swojej energii kinetycznej w obrocie!'
      - text: '$H_{\min} = 3{,}0\,R$'
        correct: true
      - text: '$H_{\min} = 2{,}7\,R$'
        feedback: '$2{,}7\,R$ dotyczy pełnej kuli ($I_{\text{SM}} = \frac{2}{5}mr^2$). Obręcz ma większy moment bezwładności ($I_{\text{SM}} = mr^2$), więc potrzebuje jeszcze wyższego startu.'
      - text: '$H_{\min} = 2{,}0\,R$'
        feedback: 'Wysokość $2{,}0\,R$ równa jest wysokości samego szczytu pętli – przy starcie z $H = 2{,}0\,R$ obręcz nie miałaby zapasu energii kinetycznej wymaganego do utrzymania przyspieszenia dośrodkowego i oderwałaby się od toru jeszcze przed osiągnięciem wierzchołka.'
    explanation: |
      Dla cienkiej obręczy energia kinetyczna toczenia wynosi $E_k = \frac{1}{2}mv^2 + \frac{1}{2}(mr^2)\left(\frac{v}{r}\right)^2 = mv^2$. Z warunku nieoderwania $v_{\text{szczyt}}^2 = gR$ i zasady zachowania energii dostajemy:

      $$
      mgH_{\min} = mg(2R) + m(gR) = 3mgR \implies H_{\min} = 3{,}0\,R
      $$
  - question: 'Sztuczny satelita został przeniesiony z orbity kołowej o promieniu $r$ na orbitę kołową o dziewięciokrotnie większym promieniu $9r$ wokół tej samej planety. Jak zmieniły się jego prędkość orbitalna $v$ oraz okres obiegu $T$?'
    options:
      - text: 'Prędkość zmalała $9$ razy, a okres wzrósł $9$ razy.'
        feedback: 'Prędkość orbitalna jest odwrotnie proporcjonalna do **pierwiastka** z promienia ($v \propto r^{-1/2}$), a okres rośnie jak $r^{3/2}$, nie liniowo.'
      - text: 'Prędkość wzrosła $3$ razy, a okres zmalał $27$ razy.'
        feedback: 'Im wyższa orbita, tym **mniejsza** prędkość orbitalna i **dłuższy** okres obiegu!'
      - text: 'Prędkość zmalała $3$ razy, a okres wzrósł $9$ razy.'
        feedback: 'Prędkość obliczono poprawnie ($\sqrt{9} = 3$), ale w III prawie Keplera $\frac{T_2}{T_1} = \left(\frac{r_2}{r_1}\right)^{3/2} = 9^{3/2} = 27$, a nie $9$.'
      - text: 'Prędkość zmalała $3$ razy, a okres wzrósł $27$ razy.'
        correct: true
    explanation: |
      Z zależności $v = \sqrt{\frac{GM}{r}}$ otrzymujemy $\frac{v_2}{v_1} = \sqrt{\frac{r}{9r}} = \frac{1}{3}$ (prędkość maleje $3$ razy). Z III prawa Keplera:

      $$
      \frac{T_2}{T_1} = \left(\frac{9r}{r}\right)^{3/2} = (\sqrt{9})^3 = 3^3 = 27
      $$
  - question: 'Energia kinetyczna satelity krążącego po orbicie kołowej wokół Ziemi wynosi $E_k = 4{,}0\ \text{GJ}$. Ile wynoszą jego energia potencjalna grawitacji $E_p$ (przy zerze w nieskończoności) oraz całkowita energia mechaniczna $E$ na tej orbicie?'
    options:
      - text: '$E_p = -8{,}0\ \text{GJ}$ oraz $E = -4{,}0\ \text{GJ}$'
        correct: true
      - text: '$E_p = -4{,}0\ \text{GJ}$ oraz $E = 0\ \text{GJ}$'
        feedback: 'Zerowa energia całkowita ($E = 0$) odpowiada trajektorii ucieczki (druga prędkość kosmiczna), a nie związanej orbicie kołowej.'
      - text: '$E_p = +8{,}0\ \text{GJ}$ oraz $E = +12{,}0\ \text{GJ}$'
        feedback: 'Energia potencjalna przyciągania grawitacyjnego przy zerze w nieskończoności jest zawsze **ujemna**: $E_p = -\frac{GMm}{r} < 0$.'
      - text: '$E_p = -2{,}0\ \text{GJ}$ oraz $E = +2{,}0\ \text{GJ}$'
        feedback: 'Na orbicie kołowej $|E_p| = 2E_k$, a nie $\frac{1}{2}E_k$ – energia całkowita układu związanego musi być ujemna.'
    explanation: |
      Na orbicie kołowej $E_k = \frac{GMm}{2r}$ oraz $E_p = -\frac{GMm}{r} = -2E_k$. Podstawiając $E_k = 4{,}0\ \text{GJ}$, otrzymujemy $E_p = -8{,}0\ \text{GJ}$ oraz $E = E_k + E_p = 4{,}0 - 8{,}0 = -4{,}0\ \text{GJ}$.
  - question: 'Pocisk leci poziomo, wbija się w nieruchomy klocek połączony ze sprężyną na idealnie gładkim stole i dalej oba ciała wykonują drgania harmoniczne. Który zestaw zasad zachowania opisuje poprawnie oba etapy tego zjawiska?'
    options:
      - text: 'Podczas zderzenia zachowana jest energia mechaniczna, a podczas ściskania sprężyny – pęd.'
        feedback: 'Dokładnie odwrotnie! W zderzeniu niesprężystym energia mechaniczna nie jest zachowana, a podczas ściskania sprężyny działa zewnętrzna siła od ściany, więc pęd nie jest zachowany.'
      - text: 'Zarówno podczas zderzenia, jak i podczas ściskania sprężyny zachowane są jednocześnie pęd i energia mechaniczna.'
        feedback: 'Podczas wbijania się pocisku duża część energii kinetycznej zamienia się w energię wewnętrzną pocisku i klocka, a następnie zewnętrzna siła reakcji ściany przekazywana przez sprężynę zmienia pęd układu.'
      - text: 'Podczas krótkiego zderzenia zachowany jest pęd układu, a po zderzeniu (podczas drgań) zachowana jest energia mechaniczna.'
        correct: true
      - text: 'W żadnym z etapów nie wolno użyć zasady zachowania pędu ani zasady zachowania energii.'
        feedback: 'Oba etapy mają wyraźne wielkości zachowane: najpierw pęd (brak sił zewnętrznych w krótkim zderzeniu), a następnie energię mechaniczną (brak tarcia po zderzeniu).'
    explanation: |
      Rozdzielenie na dwa etapy jest kluczowe: w czasie zderzenia niesprężystego zachowany jest pęd ($mv_0 = (m+M)u$), a po zderzeniu na gładkim stole siła sprężystości jest zachowawcza, więc zachowana jest całkowita energia mechaniczna $\frac{1}{2}(m+M)u^2 = \frac{1}{2}kA^2$.
  - question: 'Oscylator harmoniczny wykonuje drgania o amplitudzie $A$. Ile wynosi stosunek energii potencjalnej do energii kinetycznej $\frac{E_p}{E_k}$ w chwili, gdy wychylenie wynosi dokładnie połowę amplitudy ($x = \frac{A}{2}$)?'
    options:
      - text: '$1$'
        feedback: 'Równość $E_p = E_k$ zachodzi dla $x = \frac{A}{\sqrt{2}} \approx 0{,}71\,A$, a nie dla $x = \frac{A}{2}$! Energia potencjalna zależy od **kwadratu** wychylenia.'
      - text: '$\frac{1}{3}$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: 'Dla $x = \frac{A}{2}$ mamy $E_p = \frac{1}{4}E$, więc $E_k = E - E_p = \frac{3}{4}E$. Iloraz $\frac{1/4}{3/4}$ wynosi $\frac{1}{3}$, a nie $\frac{1}{2}$.'
      - text: '$3$'
        feedback: 'Odwrócono licznik i mianownik: $\frac{E_k}{E_p} = 3$, ale pytanie dotyczy ilorazu $\frac{E_p}{E_k}$.'
    explanation: |
      Energia potencjalna jest proporcjonalna do $x^2$: dla $x = \frac{A}{2}$ wynosi $E_p = \frac{1}{2}k\left(\frac{A}{2}\right)^2 = \frac{1}{4}E$. Zatem $E_k = E - E_p = \frac{3}{4}E$, skąd $\frac{E_p}{E_k} = \frac{1/4}{3/4} = \frac{1}{3}$.
```

```callout
kind: podsumowanie
title: Podsumowanie warsztatu – mechanika bryły, grawitacja i drgania
text: |
  - **Toczenie bez poślizgu** zawsze dodaje człon obrotowy $\frac{1}{2}I_{\text{SM}}\omega^2$, przez co minimalna wysokość startu w pętli pionowej rośnie z $2{,}5\,R$ (punkt materialny) do $2{,}7\,R$ (kula) i $3{,}0\,R$ (obręcz).
  - **Na wyższej orbicie kołowej** prędkość orbitalna maleje ($v \propto r^{-1/2}$), okres rośnie ($T \propto r^{3/2}$), a energia całkowita $E = -\frac{GMm}{2r}$ rośnie (staje się mniej ujemna), dlatego podniesienie orbity zawsze wymaga dodatniej pracy silników.
  - **Zderzenia z oscylatorem lub prętem na osi** zawsze rozbijaj na dwa osobne etapy: w krótkim zderzeniu stosuj zachowanie pędu (lub momentu pędu względem osi), a dopiero po zderzeniu bilans energii mechanicznej.
  - **Równanie drgań $x(t)$** jest bezpośrednim mostem do własności układu i planety: odczyt $\omega$ z równania wahadła pozwala natychmiast wyznaczyć $g_p = \omega^2 l$ i pierwszą prędkość kosmiczną $v_I = \sqrt{g_p R}$.
```
