---
title: 'Pierwsze i drugie prawo Kirchhoffa, opór zastępczy i analiza obwodów rozgałęzionych'
requirements: ["VIII.10", "VIII.12", "VIII.13", "VIII.15.a"]
minutes: 50
status: recenzja
goals:
  - zastosujesz I prawo Kirchhoffa (zasada zachowania ładunku w węźle) oraz II prawo Kirchhoffa (zasada zachowania energii w oczku) z konsekwentną konwencją znaków obiegu oczka,
  - obliczysz opór zastępczy obwodów szeregowych, równoległych i mieszanych oraz wyznaczysz prądy i napięcia na każdym elemencie obwodu,
  - rozwiążesz układ równań dla obwodu dwuoczkowego z dwoma źródłami oraz zastosujesz warunek równowagi mostka oporowego,
  - wyjaśnisz wpływ oporu wewnętrznego rzeczywistego amperomierza i woltomierza na wynik pomiaru oraz zweryfikujesz I prawo Kirchhoffa doświadczalnie.
keywords: [pierwsze prawo Kirchhoffa, drugie prawo Kirchhoffa, węzeł, oczko obwodu, konwencja znaków, opór zastępczy, połączenie szeregowe, połączenie równoległe, mostek oporowy, rzeczywiste mierniki]
---

## Co zrobić, gdy w obwodzie pracują dwa źródła albo nie da się zwinąć oporników?

W prostych obwodach z jedną baterią potrafimy już policzyć prąd z prawa Ohma dla całego obwodu. W prawdziwej technice – na płycie głównej komputera, w instalacji samochodu łączącej alternator z akumulatorem albo w precyzyjnym układzie pomiarowym typu mostek oporowy – przewody rozgałęziają się w wielu punktach, a w różnych gałęziach działają jednocześnie różne źródła napięcia. Często nawet na pierwszy rzut oka nie widać, w którą stronę popłynie prąd w środkowej gałęzi: czy akumulator będzie oddawał energię, czy właśnie będzie się ładował!

W takich układach metoda zwykłego „zwijania oporników” przestaje wystarczać. Potrzebujemy dwóch uniwersalnych praw, które działają bez wyjątku w **każdym** obwodzie prądu stałego, niezależnie od stopnia jego skomplikowania – **pierwszego i drugiego prawa Kirchhoffa**. Nie są to przy tym żadne zupełnie nowe prawa przyrody, lecz elegancki zapis dwóch największych zasad zachowania w fizyce: **zasady zachowania ładunku** oraz **zasady zachowania energii**.

```recap
title: Zanim zaczniesz – odśwież połączenia oporników, potencjał i SEM
prompt: Wybierz kartę, jeśli chcesz przypomnieć sobie podstawowe cechy połączenia szeregowego i równoległego, pojęcie potencjału albo model rzeczywistego ogniwa.
tabs:
  - label: I prawo Kirchhoffa z podstawy
    text: 'W miejscu rozgałęzienia przewodów (węźle) suma natężeń prądów wpływających równa się sumie natężeń prądów wypływających – ładunek elektryczny nigdzie się nie gubi.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/ogniwa-szeregowo-i-prawo-kirchhoffa
    linkLabel: Otwórz lekcję podstawową o I prawie Kirchhoffa
  - label: Obwody szeregowe i równoległe
    text: 'W gałęzi szeregowej przez wszystkie elementy płynie ten sam prąd $I$, a napięcia się dodają. W połączeniu równoległym wszystkie gałęzie mają to samo napięcie $U$, a prądy się dodają.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-iv-1
    linkLabel: Otwórz lekcję o obwodach szeregowych i równoległych
  - label: SEM i opór wewnętrzny
    text: 'Rzeczywiste źródło modelujemy jako idealne ogniwo o sile elektromotorycznej $\mathcal{E}$ połączone szeregowo z oporem wewnętrznym $r_w$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sem-opor-wewnetrzny-i-moc-obwodu
    linkLabel: Otwórz lekcję o SEM i oporze wewnętrznym
  - label: Potencjał elektrostatyczny
    text: 'Każdemu punktowi obwodu odpowiada jednoznaczny potencjał elektryczny $V$, a napięcie między punktami $A$ i $B$ to różnica potencjałów $U_{AB} = V_A - V_B$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o potencjale i napięciu
```

## Pierwsze prawo Kirchhoffa – zasada zachowania ładunku w węźle

**Węzłem** obwodu elektrycznego nazywamy punkt, w którym stykają się co najmniej **trzy** przewody (gałęzie). W stanie ustalonym w samym węźle ładunek elektryczny nie może się ani gromadzić w nieskończoność, ani znikać – ile kulombów wpływa do rozgałęzienia w każdej sekundzie, dokładnie tyle samo musi z niego wypłynąć pozostałymi gałęziami (dokładnie jak woda w rozwidleniu rurociągu).

```callout
kind: definicja
title: Pierwsze prawo Kirchhoffa (prawo węzłowe)
text: |
  Suma natężeń prądów wpływających do dowolnego węzła obwodu jest równa sumie natężeń prądów wypływających z tego węzła:

  $$
  \sum I_{\text{wpł}} = \sum I_{\text{wypł}}
  $$

  W zapisie algebraicznym (przyjmując znak $+$ dla prądów wpływających do węzła oraz znak $-$ dla wypływających z węzła):

  $$
  \sum_{k} I_k = 0
  $$

  **Sens fizyczny:** pierwsze prawo Kirchhoffa jest bezpośrednią konsekwencją **zasady zachowania ładunku elektrycznego** w stanie ustalonym.
```

Prześledź pomiary amperomierzem w czterech punktach obwodu rozgałęzionego w poniższej pracowni wirtualnej – przed węzłem, w obu gałęziach równoległych i za węzłem powrotnym.

```scene
experiment: 'Zmień jeden opór. Porównaj sumę prądów gałęzi i prąd dopływający do węzła. Które punkty obwodu mają wspólne napięcie?'
model: fizyka/laboratorium-obwodow
title: Amperomierz w czterech miejscach
caption: 'Dwie żarówki połączone równolegle: 15 Ω i 30 Ω, źródło 4,5 V. Amperomierz wpinamy szeregowo kolejno w różne przewody i odczytujemy natężenie prądu. Model: przewody i źródło bez oporu.'
height: 440
params: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 30 }
controls:
  - { id: opor2, label: Opór żarówki 2, type: slider, min: 5, max: 30, step: 1, value: 30, unit: Ω }
steps:
  - title: Przed węzłem
    text: 'Amperomierz w przewodzie wychodzącym ze źródła, przed rozgałęzieniem. Odczyt: $0{,}45\ \text{A}$ – to prąd, który **wpływa** do węzła.'
    focus: amperomierz
    state: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 30, amperomierz: glowny, woltomierz: brak }
  - title: Gałąź pierwszej żarówki
    text: 'Przenosimy amperomierz do gałęzi żarówki 1 ($15\ \Omega$). Odczyt: $0{,}30\ \text{A}$.'
    focus: amperomierz
    state: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 30, amperomierz: galaz1, woltomierz: brak }
  - title: Gałąź drugiej żarówki
    text: 'W gałęzi żarówki 2 ($30\ \Omega$) płynie $0{,}15\ \text{A}$. Suma prądów w gałęziach: $0{,}30\ \text{A} + 0{,}15\ \text{A} = 0{,}45\ \text{A}$ – dokładnie tyle, ile wpływa do węzła.'
    focus: amperomierz
    state: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 30, amperomierz: galaz2, woltomierz: brak }
  - title: Za drugim węzłem
    text: 'W przewodzie powrotnym gałęzie znów się łączą. Amperomierz pokazuje $0{,}45\ \text{A}$ – tyle samo co przed rozgałęzieniem. Ładunek nigdzie się nie zgubił.'
    focus: amperomierz
    state: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 30, amperomierz: powrot, woltomierz: brak }
  - title: Twoja kolej
    text: 'Zmień opór żarówki 2 i zmierz prąd w trzech miejscach: przed węzłem i w obu gałęziach. Sprawdź, czy suma prądów w gałęziach nadal równa się prądowi przed węzłem.'
    state: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 10, amperomierz: glowny, woltomierz: brak }
parts:
  - id: bateria
    name: Źródło napięcia
    text: 'Utrzymuje napięcie $4{,}5\ \text{V}$. Prąd, który z niego wypływa, jest sumą prądów obu gałęzi.'
  - id: przewody
    name: Przewody i węzły
    text: 'Węzeł to miejsce rozgałęzienia przewodów. Ile ładunku do niego wpływa, tyle z niego wypływa.'
  - id: amperomierz
    name: Amperomierz
    text: 'Mierzy natężenie prądu w przewodzie, w który go wpięto – zawsze szeregowo.'
  - id: zarowka-1
    name: Żarówka 1
    text: 'Opór $15\ \Omega$. Ma pełne napięcie źródła, więc płynie przez nią $\frac{4{,}5\ \text{V}}{15\ \Omega} = 0{,}30\ \text{A}$.'
  - id: zarowka-2
    name: Żarówka 2
    text: 'Jej opór zmieniasz suwakiem. Większy opór – mniejszy prąd w tej gałęzi.'
```

**Sprawdź na modelu.** Zanim przeniesiesz amperomierz do przewodu przed rozgałęzieniem, dodaj wskazania z obu gałęzi. Porównaj przewidywanie z pomiarem.

```callout
kind: doswiadczenie
title: 'Doświadczenie: Doświadczalna weryfikacja pierwszego prawa Kirchhoffa'
text: |
  - **Cel:** sprawdzenie, czy natężenie prądu w gałęzi głównej $I_{\text{gł}}$ równa się sumie natężeń prądów w dwóch gałęziach równoległych $I_1 + I_2$.
  - **Układ pomiarowy:** zasilacz stabilizowany DC $4{,}5\ \text{V}$ (lub bateria $4{,}5\ \text{V}$), dwa różne oporniki omowe (np. $R_1 = 15\ \Omega$, $R_2 = 30\ \Omega$, moc $\ge 2\ \text{W}$) połączone równolegle, amperomierz cyfrowy (rozdzielczość $0{,}01\ \text{A}$, lub trzy jednakowe amperomierze), wyłącznik i przewody połączeniowe.
  - **Zmienne:** niezależna – opór w drugiej gałęzi (lub napięcie zasilania); zależne – natężenia prądów $I_{\text{gł}}$, $I_1$, $I_2$ oraz prąd powrotny $I_{\text{powr}}$.
  - **Przebieg i BHP:** przed każdym przełożeniem amperomierza otwieraj wyłącznik zasilania! Zawsze wpinaj amperomierz **szeregowo** (nigdy równolegle do źródła ani opornika). Zmierz kolejno: $I_{\text{gł}}$ przed pierwszym węzłem, $I_1$ w gałęzi opornika $R_1$, $I_2$ w gałęzi opornika $R_2$ oraz $I_{\text{powr}}$ za drugim węzłem. Powtórz serię dla innej wartości $R_2$.
  - **Opracowanie wyników i wniosek:** porównujemy zmierzoną wartość $I_{\text{gł}}$ z sumą $I_1 + I_2$ w granicach niepewności pomiarowej (uwzględniając mały opór własny amperomierza, jeśli używamy jednego miernika przekładanego kolejno w różne gałęzie!). Otrzymujemy $I_{\text{gł}} = I_1 + I_2 = I_{\text{powr}}$, co potwierdza zachowanie ładunku w węzłach obwodu.
```

## Opór zastępczy połączeń szeregowego, równoległego i mieszanego

Zanim przejdziemy do obwodów z wieloma źródłami, wykorzystajmy zasady zachowania ładunku i napięcia, aby wyprowadzić wzory na **opór zastępczy $R_z$** – czyli opór pojedynczego opornika, który po wstawieniu w miejsce całej grupy oporników pobierałby ze źródła dokładnie taki sam prąd $I$ przy tym samym napięciu $U$.

```callout
kind: definicja
title: Opór zastępczy połączenia szeregowego i równoległego
text: |
  1. **Połączenie szeregowe** (ten sam prąd $I$ płynie przez wszystkie oporniki; napięcia dodają się $U = U_1 + U_2 + \dots + U_n$):

  $$
  I R_z = I R_1 + I R_2 + \dots + I R_n \qquad \Longrightarrow \qquad R_z = R_1 + R_2 + \dots + R_n
  $$

  Dla $n$ jednakowych oporników $R$ połączonych szeregowo: $R_z = n R$. Opór zastępczy jest **zawsze większy** od największego opornika w szeregu.

  2. **Połączenie równoległe** (to samo napięcie $U$ panuje na wszystkich gałęziach; z I prawa Kirchhoffa prądy się dodają $I = I_1 + I_2 + \dots + I_n$):

  $$
  \frac{U}{R_z} = \frac{U}{R_1} + \frac{U}{R_2} + \dots + \frac{U}{R_n} \qquad \Longrightarrow \qquad \frac{1}{R_z} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n}
  $$

  Dla **dokładnie dwóch** oporników $R_1$ i $R_2$ połączonych równolegle warto znać natychmiastowy skrót „iloczyn przez sumę”:

  $$
  R_z = \frac{R_1 \cdot R_2}{R_1 + R_2}
  $$

  Dla $n$ jednakowych oporników $R$ połączonych równolegle: $R_z = \frac{R}{n}$. Opór zastępczy połączenia równoległego jest **zawsze mniejszy** od najmniejszego z oporników w gałęziach!
```

```recap
title: Dodawanie ułamków i pułapka zapomnianego odwracania
prompt: Rozwiń kartę, jeśli chcesz szybko odświeżyć sprowadzanie ułamków do wspólnego mianownika oraz dzielenie przez ułamek.
tabs:
  - label: Ułamki i odwracanie wyniku
    text: 'Najczęstszy błąd w połączeniu równoległym to zatrzymanie się na liczbie $\frac{1}{R_z}$! Jeśli $\frac{1}{R_z} = \frac{1}{6} + \frac{1}{12} = \frac{2}{12} + \frac{1}{12} = \frac{3}{12} = \frac{1}{4}\ \Omega^{-1}$, to musisz jeszcze **odwrócić ułamek**, aby dostać $R_z = 4\ \Omega$!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Otwórz lekcję o działaniach na ułamkach
  - label: Ułamki algebraiczne
    text: 'Sprowadzając $\frac{1}{R_1} + \frac{1}{R_2} = \frac{R_2 + R_1}{R_1 R_2}$ do wspólnego mianownika i biorąc odwrotność, dostajemy wprost wzór $R_z = \frac{R_1 R_2}{R_1 + R_2}$. Uwaga: ten skrót działa TYLKO dla dwóch oporników, nigdy dla trzech naraz!'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/mnozenie-i-dzielenie-wyrazen-wymiernych
    linkLabel: Otwórz lekcję o wyrażeniach wymiernych
```

### Przykład 1: Pełna analiza obwodu mieszanego z rzeczywistym źródłem

Aby rozwiązać obwód mieszany (szeregowo-równoległy), stosujemy niezawodną metodę **„zwiń, wyznacz prąd główny, rozwiń z powrotem”**: najpierw zwijamy grupy oporników od najgłębszych gałęzi, aby wyznaczyć $R_z$ i prąd główny $I$, a potem krok po kroku cofamy się do oryginalnego schematu, wyznaczając napięcia i prądy w każdej gałęzi.

```derivation
title: 'Przykład 1: Obwód mieszany z rzeczywistym źródłem – prądy i napięcia na każdym oporniku'
intro: 'Do źródła o sile elektromotorycznej $\mathcal{E} = 12{,}0\ \text{V}$ i oporze wewnętrznym $r_w = 1{,}0\ \Omega$ podłączono obwód zewnętrzny: opornik $R_1 = 3{,}0\ \Omega$ połączony szeregowo z równoległym blokiem dwóch oporników $R_2 = 6{,}0\ \Omega$ i $R_3 = 12{,}0\ \Omega$. Oblicz zewnętrzny opór zastępczy $R_z$, natężenie prądu głównego $I$, napięcie na zaciskach źródła $U$ oraz natężenia i napięcia na każdym z trzech oporników.'
task: '\begin{gathered}\mathcal{E} = 12{,}0\ \text{V},\; r_w = 1{,}0\ \Omega,\; R_1 = 3{,}0\ \Omega \\ R_2 = 6{,}0\ \Omega \parallel R_3 = 12{,}0\ \Omega \\ \implies R_z,\; I,\; U,\; U_1,\; U_{23},\; I_2,\; I_3 =\;?\end{gathered}'
idea: 'Najpierw zwijamy równoległą parę $(R_2 \parallel R_3)$ w jeden opór $R_{23}$, dodajemy szeregowy $R_1$ (dostając $R_z$), a z prawa Ohma dla pełnego obwodu wyznaczamy prąd główny $I$. Następnie rozwijamy schemat z powrotem: liczymy spadki napięć $U_1 = I R_1$ i $U_{23} = I R_{23}$, a na końcu prądy gałęziowe $I_2 = \frac{U_{23}}{R_2}$ oraz $I_3 = \frac{U_{23}}{R_3}$.'
steps:
  - label: 'Zwijanie obwodu: opór bloku równoległego i całego obwodu zewnętrznego'
    eq: 'R_{23} = \frac{R_2 \cdot R_3}{R_2 + R_3}, \qquad R_z = R_1 + R_{23}'
    op: 'Podstawiamy $R_2 = 6{,}0\ \Omega$, $R_3 = 12{,}0\ \Omega$ oraz $R_1 = 3{,}0\ \Omega$'
    why: 'Kontrola sensu: $R_{23}$ musi być mniejsze od mniejszego z oporników ($6{,}0\ \Omega$).'
  - eq: '\begin{gathered}R_{23} = \frac{6{,}0\ \Omega \cdot 12{,}0\ \Omega}{6{,}0\ \Omega + 12{,}0\ \Omega} = \frac{72{,}0\ \Omega^2}{18{,}0\ \Omega} = 4{,}0\ \Omega \\ R_z = 3{,}0\ \Omega + 4{,}0\ \Omega = 7{,}0\ \Omega\end{gathered}'
    op: 'Obliczamy prąd główny $I = \frac{\mathcal{E}}{R_z + r_w}$ oraz napięcie na zaciskach $U = \mathcal{E} - I r_w$'
    why: 'Nie wolno zapomnieć o oporze wewnętrznym $r_w = 1{,}0\ \Omega$ – jest połączony szeregowo z całym obwodem zewnętrznym!'
  - eq: '\begin{gathered}I = \frac{12{,}0\ \text{V}}{7{,}0\ \Omega + 1{,}0\ \Omega} = \frac{12{,}0\ \text{V}}{8{,}0\ \Omega} = 1{,}50\ \text{A} \\ U = 12{,}0\ \text{V} - 1{,}50\ \text{A} \cdot 1{,}0\ \Omega = 10{,}5\ \text{V}\end{gathered}'
    op: 'Rozwijamy obwód: przez $R_1$ i blok $R_{23}$ płynie prąd główny $I = 1{,}50\ \text{A}$, więc obliczamy spadki napięć $U_1 = I R_1$ i $U_{23} = I R_{23}$'
    why: 'Kontrola sumy napięć: $U_1 + U_{23}$ musi być dokładnie równe napięciu na zaciskach $U = 10{,}5\ \text{V}$.'
  - eq: '\begin{gathered}U_1 = 1{,}50\ \text{A} \cdot 3{,}0\ \Omega = 4{,}5\ \text{V} \\ U_{23} = 1{,}50\ \text{A} \cdot 4{,}0\ \Omega = 6{,}0\ \text{V}\quad (4{,}5 + 6{,}0 = 10{,}5\ \text{V})\end{gathered}'
    op: 'W bloku równoległym oba oporniki mają napięcie $U_2 = U_3 = U_{23} = 6{,}0\ \text{V}$ – zapisujemy ilorazy na prądy gałęziowe $I_2 = \frac{U_{23}}{R_2}$ i $I_3 = \frac{U_{23}}{R_3}$'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\Omega} = \text{A}$. Z I prawa Kirchhoffa suma $I_2 + I_3$ musi równać się prądowi głównemu $I = 1{,}50\ \text{A}$.'
  - eq: 'I_2 = \frac{6{,}0\ \text{V}}{6{,}0\ \Omega}, \qquad I_3 = \frac{6{,}0\ \text{V}}{12{,}0\ \Omega}'
    op: 'Obliczamy oba ilorazy ($1{,}00\ \text{A}$ i $0{,}50\ \text{A}$), sprawdzamy $I_2 + I_3 = 1{,}50\ \text{A} = I$ i zestawiamy kompletny wynik'
    why: 'Każde ogniwo łańcucha rachunków przeszło niezależną kontrolę napięciową i prądową.'
final: '\begin{gathered}R_z = 7{,}0\ \Omega,\; I = I_1 = 1{,}50\ \text{A},\; U = 10{,}5\ \text{V} \\ U_1 = 4{,}5\ \text{V},\; U_2 = U_3 = 6{,}0\ \text{V},\; I_2 = 1{,}00\ \text{A},\; I_3 = 0{,}50\ \text{A}\end{gathered}'
result: 'Opór zewnętrzny wynosi $7{,}0\ \Omega$, prąd główny $1{,}50\ \text{A}$ dzieli się w węźle w stosunku odwrotnym do oporów na $1{,}00\ \text{A}$ (przez $6{,}0\ \Omega$) i $0{,}50\ \text{A}$ (przez $12{,}0\ \Omega$).'
```

## Drugie prawo Kirchhoffa i krystaliczna konwencja znaków

Gdy w obwodzie występują dwa lub więcej źródeł w różnych gałęziach (albo niesymetryczny mostek oporowy), potrzebujemy **drugiego prawa Kirchhoffa**. Jego sens fizyczny jest równie intuicyjny jak wędrówka po górach po zamkniętej pętli: jeśli wyjdziesz ze schroniska na wysokości $1200\ \text{m\ n.p.m.}$, przejdziesz przez kilka przełęczy i dolin, a wieczorem wrócisz do tego samego schroniska, to suma wszystkich podejść (ze znakiem $+$) i zejść (ze znakiem $-$) musi być **dokładnie równa zeru**.

Dokładnie tak samo zachowuje się potencjał elektryczny $V$ wzdłuż każdego zamkniętego **oczka** (zamkniętej ścieżki przewodzącej) obwodu prądu stałego: po pełnym okrążeniu wracamy do punktu startowego o tym samym potencjale, więc suma algebraiczna wszystkich wzrostów i spadków potencjału wynosi zero!

```callout
kind: definicja
title: Drugie prawo Kirchhoffa (prawo oczkowe)
text: |
  W każdym zamkniętym oczku obwodu prądu stałego suma algebraiczna wszystkich zmian potencjału elektrycznego (wzrostów i spadków napięcia) podczas pełnego obiegu oczka jest równa zeru:

  $$
  \sum \Delta V = 0 \qquad \Longleftrightarrow \qquad \sum \mathcal{E}_i = \sum I_j R_j
  $$

  (W drugim zapisie wyrazy $I_j R_j$ przeniesiono na prawą stronę równania, więc przy obiegu zgodnym z kierunkiem prądu $I_j$ wchodzą one po prawej stronie ze znakiem $+$, a przy obiegu przeciwnym – ze znakiem $-$. W praktyce najbezpieczniej stosować pierwszy zapis $\sum \Delta V = 0$ z poniższego przepisu!)

  **Sens fizyczny:** drugie prawo Kirchhoffa wyraża **zasadę zachowania energii** dla jednostkowego ładunku okrążającego zamkniętą pętlę (pole elektrostatyczne jest zachowawcze, więc całkowita energia dostarczona kulombowi przez źródła równa się energii oddanej na oporach w tym oczku).
```

Najwięcej błędów w zadaniach z II prawa Kirchhoffa bierze się z pomyłek w znakach $+$ i $-$. Poniższa czterokrokowa procedura eliminuje ten problem raz na zawsze.

```callout
kind: zapamietaj
title: Czterokrokowy przepis na bezbłędne znaki w II prawie Kirchhoffa
text: |
  1. **Narysuj dowolne zwroty prądów** ($I_1, I_2, I_3, \dots$) w każdej gałęzi między węzłami. Nie zgaduj, w którą stronę prąd płynie naprawdę – matematyka sama Cię poprawi!
  2. **Wybierz kierunek obiegu oczka** (np. zgodnie ze wskazówkami zegara) i przesuwaj się palcem wzdłuż zamkniętej pętli, zapisując zmianę potencjału $\Delta V$ przy przejściu przez każdy element:
     - **Opornik $R$ (lub opór wewnętrzny $r_w$) – idziesz ZGODNIE ze strzałką prądu $I$:** potencjał spada w kierunku prądu $\implies$ zapisz **$-I R$**.
     - **Opornik $R$ – idziesz PRZECIWNIE do strzałki prądu $I$:** idziesz „pod górę” potencjału $\implies$ zapisz **$+I R$**.
     - **Źródło $\mathcal{E}$ – idziesz od bieguna „$-$” do bieguna „$+$”:** wchodzisz na wyższy potencjał $\implies$ zapisz **$+\mathcal{E}$**.
     - **Źródło $\mathcal{E}$ – idziesz od bieguna „$+$” do bieguna „$-$”:** schodzisz na niższy potencjał $\implies$ zapisz **$-\mathcal{E}$**.
  3. **Przyrównaj sumę wszystkich zapisanych wyrazów do zera:** $\sum \Delta V = 0$.
  4. **Zinterpretuj znak wyniku:** jeżeli po rozwiązaniu układu równań któryś prąd wyjdzie **ujemny** (np. $I_2 = -1{,}0\ \text{A}$), Twoje obliczenia są całkowicie poprawne! Znak minus informuje wyłącznie, że rzeczywisty prąd w tej gałęzi ma wartość $1{,}0\ \text{A}$ i płynie w stronę **przeciwną** do założonej na początku strzałki.
```

```recap
title: Układy trzech równań liniowych w zadaniach z praw Kirchhoffa
prompt: Rozwiń kartę, jeśli chcesz przypomnieć sobie strategię szybkiego rozwiązywania układu trzech równań liniowych bez gubienia znaków.
tabs:
  - label: Strategia eliminacji niewiadomych
    text: 'W obwodzie dwuoczkowym z trzema gałęziami dostajesz 3 równania (1 z węzła i 2 z oczek) z 3 niewiadomymi $I_1, I_2, I_3$. Najwygodniej z równania węzłowego wyznaczyć jeden prąd (np. $I_3 = I_1 + I_2$) i wstawić go do równań oczkowych – układ redukuje się od razu do dwóch prostych równań!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o układach równań liniowych
  - label: Opór wewnętrzny źródła w oczku
    text: 'W oczku rzeczywiste źródło $(\mathcal{E}, r_w)$ traktujemy jak dwa osobne elementy stojące obok siebie: idealną SEM $\mathcal{E}$ (dającą $\pm\mathcal{E}$) oraz opornik $r_w$ (dający $\mp I r_w$).'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sem-opor-wewnetrzny-i-moc-obwodu
    linkLabel: Otwórz lekcję o modelu rzeczywistego źródła
```

### Przykład 2: Obwód dwuoczkowy z dwoma źródłami – kiedy akumulator się ładuje?

```derivation
prediction:
  question: 'Zakładasz zwrot $I_2$ w górę i otrzymujesz $-1$ A. Co zmieni się, gdy przerysujesz tylko tę strzałkę w dół?'
  choices:
    - label: 'Kierunek przepływu ładunków'
      correct: false
      feedback: 'Strzałka wyznacza, który kierunek liczysz jako dodatni. Obróć ją i porównaj sumę prądów wpływających oraz wypływających z A.'
    - label: 'Znak $I_2$ w nowym zapisie'
      spoken: 'Znak drugiego prądu w nowym zapisie'
      correct: true
      feedback: 'Ta sama gałąź przewodzi 1 A w dół. Zmieniając umowę, zmień też znak składnika w bilansie węzła. Napięcie między A i B pozostanie takie samo.'
  figure:
    model: fizyka/wezel-i-zwrot
    alt: 'Trzy gałęzie między węzłami A i B. Zmiana umownego zwrotu środkowego prądu.'
title: 'Przykład 2: Rozwiązanie obwodu dwuoczkowego z dwoma źródłami za pomocą praw Kirchhoffa'
intro: 'Trzy równoległe gałęzie łączą wspólny górny węzeł $A$ z dolnym węzłem $B$: w lewej gałęzi znajduje się zasilacz o $\mathcal{E}_1 = 14{,}0\ \text{V}$ (biegunem „$+$” ku górze, do $A$) i całkowitym oporze gałęzi $R_1 = 2{,}0\ \Omega$; w środkowej gałęzi znajduje się akumulator o $\mathcal{E}_2 = 6{,}0\ \text{V}$ (biegunem „$+$” ku górze, do $A$) i oporze $R_2 = 2{,}0\ \Omega$; w prawej gałęzi znajduje się odbiornik o oporze $R_3 = 4{,}0\ \Omega$. Wyznacz natężenia prądów $I_1, I_2, I_3$ we wszystkich trzech gałęziach oraz napięcie $U_{AB}$ między węzłami.'
task: '\begin{gathered}\mathcal{E}_1 = 14{,}0\ \text{V},\; R_1 = 2{,}0\ \Omega;\quad \mathcal{E}_2 = 6{,}0\ \text{V},\; R_2 = 2{,}0\ \Omega; \\ R_3 = 4{,}0\ \Omega \implies I_1,\; I_2,\; I_3,\; U_{AB} =\;?\end{gathered}'
idea: 'Przyjmujemy robocze zwroty prądów: $I_1$ płynie w górę przez lewą gałąź do węzła $A$, $I_2$ płynie w górę przez środkową gałąź do węzła $A$, a $I_3$ płynie w dół przez prawą gałąź z opornikiem $R_3$. Zapisujemy I prawo Kirchhoffa dla węzła $A$ oraz II prawo Kirchhoffa dla lewego i prawego oczka (oba obiegane zgodnie ze wskazówkami zegara), a następnie rozwiązujemy układ trzech równań.'
steps:
  - label: 'Zapis układu 3 równań Kirchhoffa z konwencją znaków'
    eq: '\begin{gathered}\text{(1) Węzeł } A:\quad I_1 + I_2 = I_3 \\ \text{(2) Lewe oczko:}\quad +\mathcal{E}_1 - I_1 R_1 + I_2 R_2 - \mathcal{E}_2 = 0 \\ \text{(3) Prawe oczko:}\quad +\mathcal{E}_2 - I_2 R_2 - I_3 R_3 = 0\end{gathered}'
    op: 'Dla obiegu obu oczek zgodnie ze wskazówkami zegara podstawiamy dane ($\mathcal{E}_1 - \mathcal{E}_2 = 8{,}0\ \text{V}$, $\mathcal{E}_2 = 6{,}0\ \text{V}$, $R_1 = R_2 = 2{,}0\ \Omega$, $R_3 = 4{,}0\ \Omega$) i dzielimy (2) oraz (3) przez $2{,}0\ \Omega$'
    why: 'W lewym oczku idąc w dół środkową gałęzią idziemy PRZECIWNIE do $I_2$ ($+I_2 R_2$) i od „$+$” do „$-$” przez $\mathcal{E}_2$ ($-\mathcal{E}_2$). W prawym oczku idąc w górę środkową gałęzią idziemy od „$-$” do „$+$” ($+\mathcal{E}_2$) i Z prądem $I_2$ ($-I_2 R_2$), a przez $R_3$ w dół Z prądem $I_3$ ($-I_3 R_3$).'
  - eq: '\begin{gathered}\text{(1)}\quad I_1 + I_2 = I_3 \\ \text{(2)}\quad 8{,}0\ \text{V} - (2{,}0\ \Omega)I_1 + (2{,}0\ \Omega)I_2 = 0 \implies I_1 - I_2 = 4{,}0\ \text{A} \\ \text{(3)}\quad 6{,}0\ \text{V} - (2{,}0\ \Omega)I_2 - (4{,}0\ \Omega)I_3 = 0 \\ \implies I_2 + 2\,I_3 = 3{,}0\ \text{A}\end{gathered}'
    op: 'Z uproszczonego równania (2) wyznaczamy $I_1 = I_2 + 4{,}0\ \text{A}$ i wstawiamy do równania (1)'
    why: 'Wyrażamy zarówno $I_1$, jak i $I_3$ wyłącznie przez jedną niewiadomą $I_2$.'
  - eq: '\begin{gathered}I_1 = I_2 + 4{,}0\ \text{A} \\ I_3 = (I_2 + 4{,}0\ \text{A}) + I_2 = 2\,I_2 + 4{,}0\ \text{A}\end{gathered}'
    op: 'Podstawiamy $I_3 = 2 I_2 + 4{,}0\ \text{A}$ do równania (3): $I_2 + 2(2 I_2 + 4{,}0\ \text{A}) = 3{,}0\ \text{A}$'
    why: 'Dostajemy jedno proste równanie liniowe z jedną niewiadomą $I_2$.'
  - eq: 'I_2 + 4\,I_2 + 8{,}0\ \text{A} = 3{,}0\ \text{A} \implies 5\,I_2 = -5{,}0\ \text{A} \implies I_2 = -1{,}0\ \text{A}'
    op: 'Wstawiamy $I_2 = -1{,}0\ \text{A}$ z powrotem do wzorów na $I_1$ oraz $I_3$, a także zapisujemy podstawienie na napięcie $U_{AB} = I_3 R_3$'
    why: 'Ujemny znak $I_2 = -1{,}0\ \text{A}$ oznacza, że prąd płynie W DÓŁ środkowej gałęzi (od węzła $A$ do bieguna „$+$” akumulatora $\mathcal{E}_2$) – czyli akumulator jest ŁADOWANY!'
  - eq: '\begin{gathered}I_1 = -1{,}0\ \text{A} + 4{,}0\ \text{A} = 3{,}0\ \text{A} \\ I_3 = 2(-1{,}0\ \text{A}) + 4{,}0\ \text{A} = 2{,}0\ \text{A} \\ U_{AB} = I_3 R_3 = 2{,}0\ \text{A} \cdot 4{,}0\ \Omega\end{gathered}'
    op: 'Obliczamy $U_{AB} = 8{,}0\ \text{V}$ i weryfikujemy wynik w pozostałych gałęziach: $\mathcal{E}_1 - I_1 R_1 = 14{,}0\ \text{V} - 3{,}0\ \text{A} \cdot 2{,}0\ \Omega = 8{,}0\ \text{V}$ oraz $\mathcal{E}_2 - I_2 R_2 = 6{,}0\ \text{V} - (-1{,}0\ \text{A}) \cdot 2{,}0\ \Omega = 8{,}0\ \text{V}$'
    why: 'Wszystkie trzy gałęzie dają identyczne napięcie $8{,}0\ \text{V}$ między węzłami $A$ i $B$ – mamy 100% pewności co do wyniku!'
final: '\begin{gathered}I_1 = 3{,}0\ \text{A}\ (\text{w górę}),\quad I_2 = -1{,}0\ \text{A}\ (1{,}0\ \text{A w dół, ładowanie}) \\ I_3 = 2{,}0\ \text{A}\ (\text{w dół}),\quad U_{AB} = 8{,}0\ \text{V}\end{gathered}'
result: 'Zasilacz $14{,}0\ \text{V}$ oddaje prąd $3{,}0\ \text{A}$, który w węźle $A$ rozdziela się na $2{,}0\ \text{A}$ zasilające odbiornik $R_3$ oraz $1{,}0\ \text{A}$ płynące w dół do akumulatora $6{,}0\ \text{V}$ (ładując go, ponieważ napięcie $U_{AB} = 8{,}0\ \text{V}$ przewyższa jego SEM $6{,}0\ \text{V}$!).'
```

### Przykład 3: Zrównoważony mostek oporowy (mostek Wheatstone'a)

Wyobraź sobie cztery oporniki $R_1, R_2, R_3, R_4$ połączone w czworokąt (górna gałąź $A\text{–}C\text{–}B$ zawiera $R_1$ i $R_2$, dolna gałąź $A\text{–}D\text{–}B$ zawiera $R_3$ i $R_4$), a między środkowymi węzłami $C$ i $D$ wpięto piąty opornik $R_5$ (przekątną mostka). Na pierwszy rzut oka żadne dwa oporniki nie są tu ani szeregowo, ani równolegle! Jednak w pewnym wyjątkowym przypadku – gdy potencjały punktów $C$ i $D$ są sobie równe ($V_C = V_D$) – przez przekątną $CD$ nie płynie żaden prąd i cały układ natychmiast staje się trywialnie prosty.

```derivation
title: 'Przykład 3: Warunek równowagi mostka oporowego i obliczenie jego oporu zastępczego'
intro: 'Między zaciskami $A$ i $B$ idealnego źródła o napięciu $U = 18{,}0\ \text{V}$ wpięto mostek oporowy: w górnej gałęzi ($A\text{–}C\text{–}B$) stoją oporniki $R_1 = 10\ \Omega$ i $R_2 = 20\ \Omega$, w dolnej gałęzi ($A\text{–}D\text{–}B$) stoją oporniki $R_3 = 15\ \Omega$ i $R_4 = 30\ \Omega$, a między węzłami $C$ i $D$ wpięto opornik $R_5 = 50\ \Omega$. Wyprowadź warunek braku prądu w przekątnej $CD$, sprawdź, czy mostek jest zrównoważony, i oblicz opór zastępczy $R_z$ oraz prąd główny $I$.'
task: '\begin{gathered}R_1 = 10\ \Omega,\; R_2 = 20\ \Omega,\; R_3 = 15\ \Omega,\; R_4 = 30\ \Omega, \\ R_5 = 50\ \Omega,\; U = 18{,}0\ \text{V} \implies I_5,\; R_z,\; I =\;?\end{gathered}'
idea: 'Jeśli przez przekątną $CD$ nie płynie prąd ($I_5 = 0$), to z I prawa Kirchhoffa w węzłach $C$ i $D$ ten sam prąd $I_g$ płynie przez $R_1$ i $R_2$, a prąd $I_d$ przez $R_3$ i $R_4$. Jednocześnie $V_C = V_D$, więc spadki potencjału na lewych opornikach są równe ($I_g R_1 = I_d R_3$) i spadki na prawych są równe ($I_g R_2 = I_d R_4$). Wyznaczamy stąd warunek równowagi $\frac{R_1}{R_2} = \frac{R_3}{R_4}$; gdy jest spełniony, opornik $R_5$ możemy wykreślić ze schematu i zwinąć mostek jak dwie równoległe gałęzie!'
steps:
  - label: 'Wyprowadzenie warunku równowagi mostka (I_5 = 0)'
    eq: 'V_C = V_D \iff \begin{cases} I_g R_1 = I_d R_3 \\ I_g R_2 = I_d R_4 \end{cases}'
    op: 'Dzielimy pierwsze równanie stronami przez drugie (przy niezerowych prądach $I_g, I_d$)'
    why: 'Nieznane prądy $I_g$ i $I_d$ skracają się, pozostawiając czysty warunek geometryczno-oporowy.'
  - eq: '\frac{R_1}{R_2} = \frac{R_3}{R_4} \qquad \Longleftrightarrow \qquad R_1 R_4 = R_2 R_3'
    op: 'Sprawdzamy warunek dla naszych danych: $R_1 = 10\ \Omega$, $R_2 = 20\ \Omega$, $R_3 = 15\ \Omega$, $R_4 = 30\ \Omega$'
    why: 'Jeżeli ilorazy oporów w obu gałęziach są równe, mostek jest zrównoważony i $I_5 = 0$ niezależnie od wartości $R_5$!'
  - eq: '\frac{10\ \Omega}{20\ \Omega} = 0{,}50 \quad \text{oraz} \quad \frac{15\ \Omega}{30\ \Omega} = 0{,}50 \implies I_5 = 0\ \text{A}'
    op: 'Skoro $I_5 = 0$, pomijamy gałąź $CD$ z $R_5 = 50\ \Omega$, obliczamy opory gałęzi górnej $R_g = R_1 + R_2$ i dolnej $R_d = R_3 + R_4$ oraz opór zastępczy $R_z = \frac{R_g R_d}{R_g + R_d}$'
    why: 'Brak prądu w przekątnej sprawia, że $R_1$ jest szeregowo z $R_2$, $R_3$ szeregowo z $R_4$, a obie gałęzie łączą się równolegle.'
  - eq: '\begin{gathered}R_g = 10\ \Omega + 20\ \Omega = 30\ \Omega, \qquad R_d = 15\ \Omega + 30\ \Omega = 45\ \Omega \\ R_z = \frac{R_g \cdot R_d}{R_g + R_d} = \frac{30\ \Omega \cdot 45\ \Omega}{30\ \Omega + 45\ \Omega} = 18\ \Omega\end{gathered}'
    op: 'Zapisujemy wzór na prąd główny z prawa Ohma $I = \frac{U}{R_z}$ i podstawiamy dane liczbowe'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\Omega} = \text{A}$.'
  - eq: 'I = \frac{U}{R_z} = \frac{18{,}0\ \text{V}}{18\ \Omega}'
    op: 'Obliczamy $I = 1{,}00\ \text{A}$ (kontrola prądów gałęziowych: $I_g = \frac{18{,}0\ \text{V}}{30\ \Omega} = 0{,}60\ \text{A}$, $I_d = \frac{18{,}0\ \text{V}}{45\ \Omega} = 0{,}40\ \text{A}$, suma $1{,}00\ \text{A}$) i zestawiamy wyniki'
    why: 'Wartość opornika $R_5 = 50\ \Omega$ w ogóle nie wpłynęła na opór zastępczy ani na prąd główny mostka.'
final: 'I_5 = 0\ \text{A}, \qquad R_z = 18\ \Omega, \qquad I = 1{,}00\ \text{A}'
result: 'Mostek jest zrównoważony ($\frac{10}{20} = \frac{15}{30}$), więc przez opornik $R_5$ nie płynie żaden prąd, opór zastępczy wynosi $18\ \Omega$, a ze źródła płynie prąd $1{,}00\ \text{A}$. Zjawisko to wykorzystuje się w precyzyjnych pomiarach nieznanego oporu $R_x$ (wystarczy dobrać znany opór wzorcowy tak, by czuły galwanometr w przekątnej pokazał zero!).'
```

## Jak rzeczywiste mierniki wpływają na pomiar w obwodzie?

Dotychczas przyjmowaliśmy, że amperomierz i woltomierz są idealne. W prawdziwym laboratorium każdy miernik ma jednak skończony opór własny, co wprowadza systematyczne zaburzenie mierzonego obwodu:

- **Amperomierz (wpinany szeregowo):** miernik idealny ma opór $R_A = 0\ \Omega$. Rzeczywisty amperomierz ma mały, ale niezerowy opór $R_A > 0$. Po jego wpięciu w gałąź o oporze $R$ opór gałęzi wzrasta do $R + R_A$, więc miernik **nieco zaniża** natężenie prądu w porównaniu ze stanem bez miernika. Aby błąd był znikomy, musi zachodzić warunek **$R_A \ll R$**.
- **Woltomierz (wpinany równolegle):** miernik idealny ma nieskończony opór $R_V \to \infty$ (nie pobiera prądu). Rzeczywisty woltomierz ma duży, ale skończony opór $R_V$ (np. $10\ \text{M}\Omega$ w mierniku cyfrowym, ale tylko kilka $\text{k}\Omega$ w prostym mierniku wskazówkowym). Po wpięciu równolegle do opornika $R$ zmniejsza on opór tego odcinka do $R_{RV} = \frac{R R_V}{R + R_V} < R$, więc (w każdym rzeczywistym obwodzie o niezerowym oporze pozostałych elementów lub źródła) zmienia podział napięć i **zaniża** mierzone napięcie! Aby pomiar był dokładny, musi zachodzić warunek **$R_V \gg R$**.

## Zadania do samodzielnej próby

Rozwiąż trzy zadania samodzielnie. W pierwszym przećwiczysz zwijanie i rozwijanie obwodu mieszanego, w drugim przekonasz się liczbowo, jak bardzo nieidealny woltomierz potrafi zaniżyć pomiar, a w trzecim samodzielnie ułożysz i rozwiążesz układ równań Kirchhoffa!

```reveal
title: 'Zadanie 1: Obwód mieszany – opór zastępczy, prądy i napięcia'
prompt: 'Do idealnego źródła o napięciu $U = 18{,}0\ \text{V}$ podłączono opornik $R_1 = 4{,}0\ \Omega$ połączony szeregowo z dwoma opornikami $R_2 = 12\ \Omega$ oraz $R_3 = 24\ \Omega$ połączonymi równolegle. Oblicz opór zastępczy $R_z$ całego obwodu, natężenie prądu głównego $I$, napięcie na każdym oporniku ($U_1, U_2, U_3$) oraz natężenia prądów $I_2$ i $I_3$ w gałęziach równoległych.'
hint: 'Zwiń najpierw parę równoległą $R_{23} = \frac{R_2 R_3}{R_2 + R_3}$, dodaj $R_1$, policz prąd $I = \frac{U}{R_z}$, a potem wyznacz spadki napięć $U_1 = I R_1$ i $U_{23} = U - U_1$.'
idea: 'Stosujemy metodę zwijania i rozwijania obwodu szeregowo-równoległego oraz kontrolujemy wyniki z I prawa Kirchhoffa.'
steps:
  - eq: 'R_{23} = \frac{R_2 R_3}{R_2 + R_3}, \qquad R_z = R_1 + R_{23}'
    op: 'Podstawiamy $R_2 = 12\ \Omega$, $R_3 = 24\ \Omega$ oraz $R_1 = 4{,}0\ \Omega$'
    why: 'Najpierw zastępujemy równoległą część obwodu jednym oporem $R_{23}$.'
  - eq: '\begin{gathered}R_{23} = \frac{12\ \Omega \cdot 24\ \Omega}{12\ \Omega + 24\ \Omega} = \frac{288\ \Omega^2}{36\ \Omega} = 8{,}0\ \Omega \\ R_z = 4{,}0\ \Omega + 8{,}0\ \Omega = 12{,}0\ \Omega\end{gathered}'
    op: 'Obliczamy prąd główny $I = \frac{U}{R_z}$ oraz napięcia $U_1 = I R_1$ i $U_{23} = I R_{23}$'
    why: 'Kontrola sumy napięć: $U_1 + U_{23}$ musi równać się $18{,}0\ \text{V}$.'
  - eq: '\begin{gathered}I = \frac{18{,}0\ \text{V}}{12{,}0\ \Omega} = 1{,}50\ \text{A}, \qquad U_1 = 1{,}50\ \text{A} \cdot 4{,}0\ \Omega = 6{,}0\ \text{V} \\ U_2 = U_3 = U_{23} = 1{,}50\ \text{A} \cdot 8{,}0\ \Omega = 12{,}0\ \text{V}\end{gathered}'
    op: 'Zapisujemy ilorazy na prądy gałęziowe $I_2 = \frac{U_{23}}{R_2}$ i $I_3 = \frac{U_{23}}{R_3}$ dla napięcia $U_{23} = 12{,}0\ \text{V}$'
    why: 'Kontrola I prawa Kirchhoffa: suma $I_2 + I_3$ musi dać $1{,}50\ \text{A}$.'
  - eq: 'I_2 = \frac{12{,}0\ \text{V}}{12\ \Omega}, \qquad I_3 = \frac{12{,}0\ \text{V}}{24\ \Omega}'
    op: 'Obliczamy oba ilorazy ($1{,}00\ \text{A}$ i $0{,}50\ \text{A}$), sprawdzamy $1{,}00\ \text{A} + 0{,}50\ \text{A} = 1{,}50\ \text{A} = I$ i zapisujemy odpowiedź'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\Omega} = \text{A}$. Wszystkie wielkości są w pełni spójne.'
final: '\begin{gathered}R_z = 12{,}0\ \Omega,\; I = 1{,}50\ \text{A},\; U_1 = 6{,}0\ \text{V}, \\ U_2 = U_3 = 12{,}0\ \text{V},\; I_2 = 1{,}00\ \text{A},\; I_3 = 0{,}50\ \text{A}\end{gathered}'
result: 'Opór zastępczy obwodu wynosi $12{,}0\ \Omega$, prąd główny $1{,}50\ \text{A}$, na $R_1$ odkłada się $6{,}0\ \text{V}$, a na równoległej parze $12{,}0\ \text{V}$ (przez $R_2$ płynie $1{,}00\ \text{A}$, a przez $R_3$ połowa tego – $0{,}50\ \text{A}$).'
```

```reveal
title: 'Zadanie 2: Wpływ rzeczywistego woltomierza na pomiar w dzielniku napięcia'
prompt: 'Dwa jednakowe oporniki $R_1 = R_2 = 1000\ \Omega$ połączono szeregowo i podłączono do idealnej baterii o napięciu $U = 12{,}0\ \text{V}$. Oblicz: a) rzeczywiste napięcie $U_2$ na oporniku $R_2$ przed dołączeniem woltomierza, b) wskazanie $U_V$ rzeczywistego woltomierza o oporze wewnętrznym $R_V = 1000\ \Omega$ podłączonego równolegle do opornika $R_2$.'
hint: 'W podpunkcie b) potraktuj woltomierz po prostu jako dodatkowy opornik $R_V = 1000\ \Omega$ wpięty równolegle do $R_2$! Policz nowy opór zastępczy dolnej części $R_{2V}$, nowy prąd w obwodzie $I$ i napięcie $U_V = I R_{2V}$.'
idea: 'Bez miernika dwa równe oporniki dzielą napięcie $12{,}0\ \text{V}$ dokładnie na pół. Po wpięciu woltomierza o $R_V = R_2$ dolny odcinek ma opór zastępczy zmniejszony o połowę, przez co zaburza dzielnik napięcia i zaniża odczyt.'
steps:
  - label: 'Napięcie bez woltomierza (dzielnik idealny)'
    eq: 'U_2 = \frac{R_2}{R_1 + R_2}\,U = \frac{1000\ \Omega}{2000\ \Omega} \cdot 12{,}0\ \text{V} = 6{,}0\ \text{V}'
    op: 'Dołączamy woltomierz $R_V = 1000\ \Omega$ równolegle do $R_2 = 1000\ \Omega$ i obliczamy ich opór zastępczy $R_{2V}$'
    why: 'Dwa jednakowe oporniki $1000\ \Omega$ połączone równolegle dają dokładnie połowę oporu jednego z nich.'
  - eq: '\begin{gathered}R_{2V} = \frac{R_2 R_V}{R_2 + R_V} = \frac{1000\ \Omega}{2} = 500\ \Omega \\ R_z = R_1 + R_{2V} = 1000\ \Omega + 500\ \Omega = 1500\ \Omega\end{gathered}'
    op: 'Obliczamy nowe natężenie prądu w obwodzie $I = \frac{U}{R_z}$ i zapisujemy podstawienie na wskazanie woltomierza $U_V = I R_{2V}$'
    why: 'Woltomierz wskazuje napięcie na własnych zaciskach, czyli napięcie na równoległym bloku $R_{2V}$!'
  - eq: '\begin{gathered}I = \frac{12{,}0\ \text{V}}{1500\ \Omega} = 0{,}0080\ \text{A} = 8{,}0\ \text{mA} \\ U_V = I\,R_{2V} = 0{,}0080\ \text{A} \cdot 500\ \Omega\end{gathered}'
    op: 'Obliczamy $U_V = 4{,}0\ \text{V}$ i porównujemy wskazanie miernika z rzeczywistym napięciem $U_2 = 6{,}0\ \text{V}$'
    why: 'Wskutek niespełnienia warunku $R_V \gg R_2$ woltomierz zaniżył wynik aż o jedną trzecią ($2{,}0\ \text{V}$ błędu)!'
final: '\text{a) } U_2 = 6{,}0\ \text{V}, \qquad \text{b) } U_V = 4{,}0\ \text{V}'
result: 'Przed wpięciem miernika na oporniku $R_2$ panuje napięcie $6{,}0\ \text{V}$, natomiast woltomierz o oporze wewnętrznym $1000\ \Omega$ wskaże zaledwie $4{,}0\ \text{V}$. Dlatego w obwodach o dużych oporach zawsze używamy woltomierzy o bardzo dużym oporze wejściowym ($R_V \gg R$).'
```

```reveal
title: 'Zadanie 3: Samodzielna analiza obwodu dwuoczkowego z praw Kirchhoffa'
prompt: 'Między górnym węzłem $A$ a dolnym węzłem $B$ połączono trzy gałęzie: lewa zawiera ogniwo $\mathcal{E}_1 = 10{,}0\ \text{V}$ (biegunem „$+$” do $A$) i opór $R_1 = 2{,}0\ \Omega$; środkowa zawiera ogniwo $\mathcal{E}_2 = 8{,}0\ \text{V}$ (biegunem „$+$” do $A$) i opór $R_2 = 2{,}0\ \Omega$; prawa zawiera opornik $R_3 = 2{,}0\ \Omega$. Stosując I i II prawo Kirchhoffa, oblicz natężenia prądów $I_1, I_2, I_3$ w trzech gałęziach oraz napięcie $U_{AB}$.'
hint: 'Załóż, że $I_1$ i $I_2$ wpływają do węzła $A$ (płyną w górę), a $I_3$ wypływa z $A$ w dół przez $R_3$. Ułóż 1 równanie węzłowe i 2 równania oczkowe (dla lewego i prawego oczka obieganego zgodnie z zegarem), dokładnie tak jak w Przykładzie 2!'
idea: 'Przyjmujemy robocze zwroty prądów: $I_1$ i $I_2$ wpływają w górę do węzła $A$, a $I_3$ wypływa z $A$ w dół przez $R_3$. Zapisujemy układ trzech równań Kirchhoffa dla węzła $A$ oraz lewego i prawego oczka (obieganego zgodnie ze wskazówkami zegara), eliminujemy $I_1$ oraz $I_3$ i wyznaczamy kolejno $I_2, I_1, I_3$ i $U_{AB} = I_3 R_3$.'
steps:
  - label: 'Układ równań z I i II prawa Kirchhoffa'
    eq: '\begin{gathered}\text{(1) Węzeł } A:\quad I_1 + I_2 = I_3 \\ \text{(2) Lewe oczko:}\quad +\mathcal{E}_1 - I_1 R_1 + I_2 R_2 - \mathcal{E}_2 = 0 \\ \text{(3) Prawe oczko:}\quad +\mathcal{E}_2 - I_2 R_2 - I_3 R_3 = 0\end{gathered}'
    op: 'Podstawiamy $\mathcal{E}_1 - \mathcal{E}_2 = 2{,}0\ \text{V}$, $\mathcal{E}_2 = 8{,}0\ \text{V}$ oraz $R_1 = R_2 = R_3 = 2{,}0\ \Omega$ i dzielimy równania (2) oraz (3) przez $2{,}0\ \Omega$'
    why: 'Wszystkie opory są równe $2{,}0\ \Omega$, co bardzo ładnie upraszcza współczynniki.'
  - eq: '\begin{gathered}\text{(1)}\quad I_1 + I_2 = I_3 \\ \text{(2)}\quad 2{,}0\ \text{V} - (2{,}0\ \Omega)\,I_1 + (2{,}0\ \Omega)\,I_2 = 0 \implies I_1 - I_2 = 1{,}0\ \text{A} \\ \text{(3)}\quad 8{,}0\ \text{V} - (2{,}0\ \Omega)\,I_2 - (2{,}0\ \Omega)\,I_3 = 0 \implies I_2 + I_3 = 4{,}0\ \text{A}\end{gathered}'
    op: 'Z równania (2) wyznaczamy $I_1 = I_2 + 1{,}0\ \text{A}$, wstawiamy do (1), aby uzyskać $I_3 = 2 I_2 + 1{,}0\ \text{A}$, i podstawiamy do (3)'
    why: 'Sprowadzamy cały układ do jednego równania z jedną niewiadomą $I_2$.'
  - eq: 'I_2 + (2\,I_2 + 1{,}0\ \text{A}) = 4{,}0\ \text{A} \implies 3\,I_2 = 3{,}0\ \text{A} \implies I_2 = 1{,}0\ \text{A}'
    op: 'Obliczamy pozostałe prądy $I_1 = I_2 + 1{,}0\ \text{A}$ i $I_3 = I_1 + I_2$ oraz zapisujemy podstawienie na napięcie $U_{AB} = I_3 R_3$'
    why: 'Wszystkie trzy prądy wyszły dodatnie, więc tym razem OBA ogniwa rozładowują się, wspólnie zasilając opornik $R_3$!'
  - eq: '\begin{gathered}I_1 = 1{,}0\ \text{A} + 1{,}0\ \text{A} = 2{,}0\ \text{A}, \qquad I_3 = 2{,}0\ \text{A} + 1{,}0\ \text{A} = 3{,}0\ \text{A} \\ U_{AB} = I_3 R_3 = 3{,}0\ \text{A} \cdot 2{,}0\ \Omega\end{gathered}'
    op: 'Obliczamy $U_{AB} = 6{,}0\ \text{V}$ i weryfikujemy napięcie w lewej oraz środkowej gałęzi: $10{,}0\ \text{V} - 2{,}0\ \text{A} \cdot 2{,}0\ \Omega = 6{,}0\ \text{V}$ oraz $8{,}0\ \text{V} - 1{,}0\ \text{A} \cdot 2{,}0\ \Omega = 6{,}0\ \text{V}$'
    why: 'Pełna zgodność we wszystkich trzech gałęziach potwierdza bezbłędne rozwiązanie.'
final: 'I_1 = 2{,}0\ \text{A},\quad I_2 = 1{,}0\ \text{A},\quad I_3 = 3{,}0\ \text{A},\quad U_{AB} = 6{,}0\ \text{V}'
result: 'Przez lewą gałąź płynie w górę $2{,}0\ \text{A}$, przez środkową w górę $1{,}0\ \text{A}$, a przez opornik $R_3$ w dół suma obu prądów równa $3{,}0\ \text{A}$, przy napięciu między węzłami $U_{AB} = 6{,}0\ \text{V}$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie stosujesz prawa Kirchhoffa i opór zastępczy
questions:
  - question: 'Z jakich dwóch fundamentalnych praw zachowania fizyki wynikają odpowiednio pierwsze i drugie prawo Kirchhoffa?'
    options:
      - text: 'I prawo z zasady zachowania ładunku elektrycznego, a II prawo z zasady zachowania energii'
        correct: true
      - text: 'I prawo z zasady zachowania energii, a II prawo z zasady zachowania ładunku'
        feedback: 'Odwrócono kolejność! Węzeł (I prawo) pilnuje bilansu ładunku ($\Delta q$), a zamknięte oczko (II prawo) pilnuje bilansu energii przypadającej na jednostkowy ładunek ($\Delta V$).'
      - text: 'I prawo z zasady zachowania pędu, a II prawo z III zasady dynamiki Newtona'
        feedback: 'Prawa Kirchhoffa dotyczą bilansu ładunku i energii (potencjału) w obwodach elektrycznych, a nie mechanicznego pędu.'
      - text: 'Oba prawa wynikają wyłącznie z prawa Ohma dla metali'
        feedback: 'Prawa Kirchhoffa obowiązują w KAŻDYM obwodzie, także zawierającym elementy nieomowe takie jak diody czy żarówki!'
    explanation: 'Pierwsze prawo Kirchhoffa (bilans prądów w węźle) wynika z zasady zachowania ładunku elektrycznego, a drugie prawo Kirchhoffa (zerowa suma zmian potencjału wokół oczka) z zasady zachowania energii.'
  - question: 'Trzy oporniki o oporach $R_1 = 6\ \Omega$, $R_2 = 12\ \Omega$ i $R_3 = 4\ \Omega$ połączono RÓWNOLEGLE. Ile wynosi opór zastępczy $R_z$ tego układu?'
    options:
      - text: '$22\ \Omega$'
        feedback: 'Dodano opory wprost ($6 + 12 + 4 = 22\ \Omega$) – tak liczy się dla połączenia SZEREGOWEGO, a w zadaniu oporniki są połączone równolegle!'
      - text: '$0{,}5\ \Omega$'
        feedback: 'To jest odwrotność oporu zastępczego $\frac{1}{R_z} = \frac{1}{6} + \frac{1}{12} + \frac{1}{4} = \frac{6}{12} = 0{,}5\ \Omega^{-1}$! Zapomniano odwrócić wynik końcowy.'
      - text: '$2\ \Omega$'
        correct: true
      - text: '$4\ \Omega$'
        feedback: 'Opór zastępczy połączenia równoległego musi być ZAWSZE ściśle mniejszy od najmniejszego z oporników ($4\ \Omega$).'
    explanation: 'Obliczamy $\frac{1}{R_z} = \frac{1}{6} + \frac{1}{12} + \frac{1}{4} = \frac{2 + 1 + 3}{12} = \frac{6}{12} = \frac{1}{2}\ \Omega^{-1}$, skąd po odwróceniu $R_z = 2\ \Omega$.'
  - question: 'Podczas rozwiązywania obwodu dwuoczkowego z praw Kirchhoffa po przyjęciu dowolnych zwrotów prądów otrzymujemy z układu równań wynik $I_2 = -0{,}8\ \text{A}$. Co oznacza ten wynik?'
    options:
      - text: 'Popełniono błąd w znakach równania oczkowego i całe zadanie trzeba rozwiązać od nowa'
        feedback: 'Ujemna wartość prądu wcale nie oznacza błędu rachunkowego – to całkowicie naturalny efekt przyjęcia roboczego zwrotu strzałki.'
      - text: 'W tej gałęzi w ogóle nie płynie prąd, ponieważ natężenie nie może być ujemne'
        feedback: 'Prąd płynie i ma wartość $0{,}8\ \text{A}$; znak minus dotyczy wyłącznie zwrotu względem założonej strzałki.'
      - text: 'W tej gałęzi zamiast elektronów płyną protony w przeciwną stronę'
        feedback: 'W metalach zawsze płyną elektrony; znak minus mówi jedynie o zwrocie umownego prądu względem Twojej strzałki na schemacie.'
      - text: 'Obliczenie jest poprawne, a rzeczywisty prąd w tej gałęzi ma natężenie $0{,}8\ \text{A}$ i płynie w stronę przeciwną do założonej strzałki'
        correct: true
    explanation: 'Znak minus przy wyliczonym natężeniu prądu oznacza po prostu, że rzeczywisty kierunek przepływu prądu jest przeciwny do arbitralnie narysowanej strzałki – wartość bezwzględna $|I_2| = 0{,}8\ \text{A}$ jest dokładnym wynikiem.'
  - question: 'W mostku oporowym o gałęzi górnej $R_1 = 8\ \Omega$, $R_2 = 16\ \Omega$ i gałęzi dolnej $R_3 = 12\ \Omega$, $R_4 = x$ między środkowymi węzłami wpięto czuły amperomierz. Dla jakiej wartości oporu $x$ amperomierz wskaże dokładnie zero?'
    options:
      - text: '$x = 6\ \Omega$'
        feedback: 'Odwrócono proporcję ($8/16 \neq 12/6$). Sprawdź iloczyn na krzyż: $R_1 R_4 = R_2 R_3$.'
      - text: '$x = 24\ \Omega$'
        correct: true
      - text: '$x = 20\ \Omega$'
        feedback: 'Porównano różnice oporów ($16 - 8 = 8$ i $20 - 12 = 8$) zamiast ich ilorazów! Warunek równowagi mostka dotyczy proporcji $\frac{R_1}{R_2} = \frac{R_3}{R_4}$.'
      - text: '$x = 12\ \Omega$'
        feedback: 'Dla $x = 12\ \Omega$ w dolnej gałęzi spadek napięcia dzieliłby się po połowie ($50\%$), a w górnej w stosunku $1 : 2$ (ok. $33\%$), więc potencjały punktów środkowych byłyby różne.'
    explanation: 'Z warunku równowagi mostka $\frac{R_1}{R_2} = \frac{R_3}{R_4}$ dostajemy $\frac{8}{16} = \frac{12}{x} \implies \frac{1}{2} = \frac{12}{x} \implies x = 24\ \Omega$.'
  - question: 'Jakie opory wewnętrzne powinny mieć możliwie najlepsze (zbliżone do idealnych) laboratoryjne amperomierz ($R_A$) oraz woltomierz ($R_V$), aby jak najmniej zaburzały badany obwód?'
    options:
      - text: 'Amperomierz jak najmniejszy ($R_A \to 0$), a woltomierz jak największy ($R_V \to \infty$)'
        correct: true
      - text: 'Amperomierz jak największy ($R_A \to \infty$), a woltomierz jak najmniejszy ($R_V \to 0$)'
        feedback: 'Taki amperomierz całkowicie zablokowałby prąd w gałęzi, a taki woltomierz spowodowałby zwarcie badanego elementu!'
      - text: 'Oba mierniki powinny mieć opór jak najbliższy zeru'
        feedback: 'Woltomierz o zerowym oporze wpięty równolegle do odbiornika zwarłby go i ściągnął cały prąd przez siebie.'
      - text: 'Oba mierniki powinny mieć opór równy oporowi badanego opornika $R$'
        feedback: 'Jak widzieliśmy w Zadaniu 2, woltomierz o $R_V = R$ zaniża pomiar w dzielniku napięcia aż o jedną trzecią!'
    explanation: 'Amperomierz wpinany szeregowo nie powinien zwiększać oporu gałęzi ($R_A \ll R$), a woltomierz wpinany równolegle nie powinien „podbierać” prądu z obwodu ($R_V \gg R$).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – prawa Kirchhoffa, opór zastępczy i analiza obwodów
text: |
  - **Pierwsze prawo Kirchhoffa (zachowanie ładunku w węźle):** suma prądów wpływających do węzła równa się sumie prądów wypływających ($\sum I_{\text{wpł}} = \sum I_{\text{wypł}}$).
  - **Drugie prawo Kirchhoffa (zachowanie energii w oczku):** podczas pełnego obiegu dowolnego zamkniętego oczka suma zmian potencjału wynosi zero ($\sum \Delta V = 0$). Idąc przez opornik z prądem zapisuj $-IR$ (pod prąd $+IR$), a przez ogniwo od „$-$” do „$+$” zapisuj $+\mathcal{E}$ (od „$+$” do „$-$” zapisuj $-\mathcal{E}$). Ujemny wynik dla $I_k$ oznacza jedynie przeciwny rzeczywisty zwrot prądu.
  - **Opór zastępczy:** szeregowo $R_z = \sum R_i$ (zawsze większy od największego opornika); równolegle $\frac{1}{R_z} = \sum \frac{1}{R_i}$, a dla dwóch oporników $R_z = \frac{R_1 R_2}{R_1 + R_2}$ (zawsze mniejszy od najmniejszego opornika – pamiętaj o odwróceniu ułamka!).
  - **Mostek zrównoważony:** gdy zachodzi proporcja $\frac{R_1}{R_2} = \frac{R_3}{R_4}$, potencjały węzłów przekątnej są równe i przez gałąź środkową nie płynie prąd ($I_5 = 0$).
  - **Rzeczywiste mierniki:** dokładny pomiar wymaga bardzo małego oporu amperomierza ($R_A \ll R$) oraz bardzo dużego oporu woltomierza ($R_V \gg R$); w przeciwnym razie oba mierniki systematycznie zaniżają mierzone wielkości.
```
