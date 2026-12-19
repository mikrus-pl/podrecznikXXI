---
title: 'Warsztat zadań maturalnych: przemiany gazowe, cykle termodynamiczne i bilans cieplny'
requirements: ["VI.3", "VI.5", "VI.8", "VI.11", "VI.12", "VI.13", "VI.15"]
minutes: 50
status: recenzja
goals:
  - przeanalizujesz cykl trójkątny i prostokątny gazu doskonałego, sprawdzając dokładnie znak ciepła na każdym odcinku (w tym na boku skośnym) i wyznaczając sprawność silnika,
  - przekształcisz wykres przemian gazowych z układu V(T) do układu p(V) i określisz kierunek obiegu oraz pracę użyteczną cyklu,
  - połączysz równowagę mechaniczną ruchomego tłoka z pierwszą zasadą termodynamiki i równaniem Clapeyrona,
  - rozstrzygniesz bilans cieplny z niecałkowitym topnieniem lodu, wyznaczając końcową temperaturę i masy współistniejących faz.
keywords:
  - zadania maturalne termodynamika
  - cykl trójkątny p(V)
  - zamiana wykresu V(T) na p(V)
  - sprawność silnika cieplnego
  - gaz pod ruchomym tłokiem
  - pierwsza zasada termodynamiki
  - niecałkowite topnienie lodu
  - granica Carnota
---

## Dlaczego termodynamika na maturze jest najlepszym sprawdzianem dyscypliny?

W zadaniach z termodynamiki rozszerzonej wzory są krótkie i eleganckie, lecz najmniejsze niedopatrzenie natychmiast odwraca wynik. Wystarczy raz wstawić temperaturę w stopniach Celsjusza zamiast w kelwinach, pomylić pracę sił zewnętrznych $W$ z pracą wykonaną przez gaz $W_{\text{gazu}}$, dodać w mianowniku sprawności ujemne ciepło oddane albo założyć bez sprawdzenia, że cały wrzucony lód zdążył się stopić.

W tym warsztacie przećwiczysz cztery klasyczne typy zadań maturalnych: analizę cyklu trójkątnego (ze sprawdzeniem zmiany znaku ciepła na boku skośnym!), zamianę wykresu $V(T)$ na $p(V)$, połączenie mechaniki ruchomego tłoka z termodynamiką oraz kalorymetryczną pułapkę częściowego topnienia lodu.

```callout
kind: zapamietaj
title: Żelazna konwencja znaków w pierwszej zasadzie termodynamiki
text: |
  W całym podręczniku stosujemy jednolitą konwencję szkolną CKE:

  $$
  \Delta U = Q + W
  $$

  - $Q > 0$ – gaz **pobiera** ciepło z otoczenia; $Q < 0$ – gaz **oddaje** ciepło do otoczenia.
  - W przemianach równowagowych (kwazistatycznych): $W > 0$ – praca sił **zewnętrznych** wykonana **nad gazem** (sprężanie, $\Delta V < 0$); $W < 0$ – gaz rozpręża się, pokonując siły zewnętrzne ($\Delta V > 0$).
  - Praca wykonana **przez gaz** spełnia $W_{\text{gazu}} = -W$: przy rozprężaniu $W_{\text{gazu}} > 0$ (równa polu pod wykresem $p(V)$), a przy sprężaniu $W_{\text{gazu}} < 0$. Stąd równoważny zapis $Q = \Delta U - W = \Delta U + W_{\text{gazu}}$.
```

```recap
title: Niezbędnik termodynamiczny przed warsztatem
prompt: Jeśli chcesz odświeżyć wzory na bilans cieplny, równanie Clapeyrona, cztery przemiany gazowe lub sprawność cyklu, otwórz odpowiednią kartę.
tabs:
  - label: Bilans cieplny i przemiany fazowe
    text: 'Ogrzewanie lub chłodzenie bez zmiany stanu skupienia wymaga ciepła $Q = m c \Delta T$, a topnienie w stałej temperaturze $0^\circ\text{C}$ – ciepła $Q = m L_t$. Zanim ułożysz równanie bilansu, zawsze sprawdź rachunkiem, czy ciepła oddanego przez cieplejsze ciało wystarczy do ogrzania i stopienia całej masy lodu!'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/rozszerzalnosc-cieplna-energia-wewnetrzna-i-bilans-cieplny
    linkLabel: Otwórz lekcję o bilansie cieplnym i przemianach fazowych
  - label: Gaz doskonały i równanie Clapeyrona
    text: 'Równanie stanu gazu doskonałego to $pV = nRT$ (zawsze w kelwinach: $T[\text{K}] = t[^\circ\text{C}] + 273{,}15$, w obliczeniach szkolnych często $273$, stała $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$). Energia wewnętrzna jednoatomowego gazu doskonałego zależy wyłącznie od $T$: $U = \frac{3}{2}nRT = \frac{3}{2}pV$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/gaz-doskonaly-teoria-kinetyczna-i-rownanie-clapeyrona
    linkLabel: Otwórz lekcję o gazie doskonałym i równaniu Clapeyrona
  - label: I zasada i cztery przemiany
    text: 'Dla gazu jednoatomowego: $C_V = \frac{3}{2}R$ oraz $C_p = C_V + R = \frac{5}{2}R$. W izochorze ($V = \text{const}$): $W = 0$, $Q = \Delta U = n C_V \Delta T$. W izobarze ($p = \text{const}$): $W_{\text{gazu}} = p\Delta V = nR\Delta T$, $Q = n C_p \Delta T$. W izotermie ($T = \text{const}$): $\Delta U = 0$, $Q = W_{\text{gazu}}$. W adiabacie: $Q = 0$, $\Delta U = W$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/pierwsza-zasada-termodynamiki-i-przemiany-gazowe
    linkLabel: Otwórz lekcję o I zasadzie i przemianach gazowych
  - label: Cykle, silniki i sprawność
    text: 'W cyklu zamkniętym $\Delta U_{\text{cykl}} = 0$, więc $W_{\text{uż}} = Q_{\text{pobr}} - |Q_{\text{odd}}|$ równa się polu obszaru wewnątrz pętli na wykresie $p(V)$ (przy osi poziomej $V$ i pionowej $p$ obieg zgodny z ruchem wskazówek zegara opisuje silnik cieplny). Sprawność wynosi $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}}$, przy czym do $Q_{\text{pobr}}$ sumujemy WYŁĄCZNIE odcinki z $Q > 0$!'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/cykle-termodynamiczne-silniki-pompy-i-druga-zasada
    linkLabel: Otwórz lekcję o cyklach termodynamicznych i sprawności
```

## Zadania wzorcowe krok po kroku

### Wzorzec 1: Cykl trójkątny na wykresie p(V) i subtelna pułapka boku skośnego

Na wykresie $p(V)$ boki pionowe (izochory) i poziome (izobary) mają stały znak przepływu ciepła na całej długości. Inaczej może być na **boku skośnym**, wzdłuż którego objętość rośnie, a ciśnienie maleje! Sprawdźmy to zjawisko na pełnym zadaniu maturalnym – bez rachunku różniczkowego, korzystając wyłącznie z własności funkcji kwadratowej (wierzchołka paraboli).

```derivation
prediction:
  question: 'Gaz nadal ma dodatni bilans ciepła od początku ukośnego odcinka. Po czym poznasz, że właśnie zaczął ciepło oddawać przy dalszym wzroście objętości?'
  choices:
    - label: 'Wykres skumulowanego $Q(V)$ opada'
      spoken: 'Wykres skumulowanego ciepła od objętości opada'
      correct: true
      feedback: 'Porównaj dwie sąsiednie wartości. Ujemny przyrost oznacza oddawanie ciepła. W maksimum zmienia się znak nachylenia, choć suma pozostaje dodatnia.'
    - label: 'Wykres $Q(V)$ przecina zero'
      spoken: 'Wykres ciepła od objętości przecina zero'
      correct: false
      feedback: 'Przejście przez zero oznaczałoby zwrot całego wcześniej pobranego ciepła. Szukasz chwili, od której suma zaczyna maleć.'
  figure:
    model: fizyka/cieplo-na-odcinku
    alt: 'Bilans ciepła na odcinku od stanu 2 do 3 i zmiana nachylenia wykresu.'
title: 'Zadanie wzorcowe 1: Cykl trójkątny gazu jednoatomowego i zmiana znaku ciepła na boku skośnym'
intro: 'Jednoatomowy gaz doskonały ($U = \frac{3}{2}pV$) wykonuje równowagowy cykl zamknięty $1 \to 2 \to 3 \to 1$ tworzący na wykresie $p(V)$ (oś pozioma $V$, oś pionowa $p$) trójkąt prostokątny o wierzchołkach: stan $1(V_0;\; p_0)$, stan $2(V_0;\; 3p_0)$ oraz stan $3(3V_0;\; p_0)$. Odcinek $2 \to 3$ jest odcinkiem prostej. a) Oblicz pracę użyteczną silnika $W_{\text{uż}}$ oraz ciepło wymienione na odcinkach $1 \to 2$ i $3 \to 1$. b) Wyznacz funkcję skumulowanego ciepła $Q_{2\to V}(V)$ dla odcinka skośnego $2 \to 3$, znajdź objętość $V^*$, przy której gaz przestaje pobierać ciepło i zaczyna je oddawać, oraz oblicz dokładną sprawność silnika $\eta$.'
task: 'W_{\text{uż}} = \;?, \quad V^* = \;?, \quad \eta = \;?'
idea: 'Praca użyteczna to pole trójkąta na wykresie $p(V)$. Na boku skośnym $2 \to 3$ ciśnienie zależy liniowo od objętości, więc zarówno zmiana energii wewnętrznej $\Delta U_{2\to V}$, jak i praca $W_{\text{gazu}, 2\to V}$ (pole trapezu) są funkcjami kwadratowymi $V$. Maksimum skumulowanego ciepła $Q_{2\to V}(V)$ przypada w wierzchołku paraboli!'
parts:
  - label: 'a) Praca użyteczna cyklu oraz bilans na bokach 1 → 2 i 3 → 1'
    steps:
      - text: 'Obieg $1 \to 2 \to 3 \to 1$ przebiega na wykresie $p(V)$ zgodnie z ruchem wskazówek zegara (w górę do $3p_0$, w prawo w dół do $3V_0$ i z powrotem w lewo przy $p_0$), więc układ pracuje jako silnik cieplny. Praca użyteczna równa się polu trójkąta prostokątnego:'
        eq: '\begin{gathered} W_{\text{uż}} = \frac{1}{2}(V_3 - V_1)(p_2 - p_1) \\ = \frac{1}{2}(3V_0 - V_0)(3p_0 - p_0) = \frac{1}{2} \cdot 2V_0 \cdot 2p_0 \end{gathered}'
        op: 'Upraszczamy iloczyn dla $W_{\text{uż}}$ oraz z I zasady termodynamiki ($\Delta U = Q + W$) obliczamy ciepło $Q_{12}$ na izochorze $1 \to 2$ ($W_{12} = 0$)'
        why: 'Kontrola jednostek: $[p_0 V_0] = \text{Pa}\cdot\text{m}^3 = \frac{\text{N}}{\text{m}^2}\cdot\text{m}^3 = \text{N}\cdot\text{m} = \text{J}$. Na izochorze $1 \to 2$ ciśnienie rośnie monotonicznie, więc gaz pobiera ciepło w każdym punkcie przemiany.'
      - eq: '\begin{gathered} W_{\text{uż}} = 2 p_0 V_0 \\ Q_{12} = \Delta U_{12} - W_{12} = \frac{3}{2}(3p_0 V_0 - p_0 V_0) - 0 = +3 p_0 V_0 \end{gathered}'
        op: 'Dla izobarycznego sprężania $3 \to 1$ obliczamy $\Delta U_{31}$, pracę sił zewnętrznych $W_{31} = -p_0(V_1 - V_3) > 0$ oraz ciepło $Q_{31} = \Delta U_{31} - W_{31}$'
        why: 'Na odcinku $3 \to 1$ objętość maleje od $3V_0$ do $V_0$, więc siły zewnętrzne wykonują nad gazem dodatnią pracę $W_{31} = +2p_0 V_0$ ($W_{\text{gazu},31} = -2p_0 V_0$), a energia wewnętrzna maleje ($\Delta U_{31} < 0$).'
      - eq: '\begin{gathered} \Delta U_{31} = \frac{3}{2}(p_0 V_0 - 3p_0 V_0) = -3 p_0 V_0 \\ W_{31} = -p_0(V_0 - 3V_0) = +2 p_0 V_0 \quad (W_{\text{gazu},31} = -2 p_0 V_0) \\ Q_{31} = \Delta U_{31} - W_{31} = -3 p_0 V_0 - 2 p_0 V_0 = -5 p_0 V_0 \end{gathered}'
        op: 'Zestawiamy wyniki podpunktu a): na odcinku $1 \to 2$ gaz pobiera $+3p_0 V_0$, a na $3 \to 1$ oddaje $5p_0 V_0$'
        why: 'Znak dodatni $Q_{12} > 0$ oznacza pobór ciepła ze źródła, a ujemny $Q_{31} < 0$ – oddawanie ciepła do chłodnicy na całej długości izobary.'
    final: 'W_{\text{uż}} = 2 p_0 V_0, \quad Q_{12} = +3 p_0 V_0, \quad Q_{31} = -5 p_0 V_0'
  - label: 'b) Badanie znaku ciepła na boku skośnym 2 → 3 i sprawność cyklu'
    steps:
      - text: 'Prosta łącząca punkty $2(V_0;\; 3p_0)$ i $3(3V_0;\; p_0)$ ma współczynnik kierunkowy $\frac{p_0 - 3p_0}{3V_0 - V_0} = -\frac{p_0}{V_0}$, więc równanie boku skośnego ma postać $p(V) = 4p_0 - \frac{p_0}{V_0}V$. Wyznaczamy zmianę energii wewnętrznej $\Delta U_{2\to V}$ od stanu $2$ do stanu pośredniego o objętości $V \in [V_0,\; 3V_0]$:'
        eq: '\begin{gathered} \Delta U_{2\to V} = \frac{3}{2}p(V)V - \frac{3}{2}(3p_0 V_0) \\ = \frac{3}{2}\left(4p_0 - \frac{p_0}{V_0}V\right)V - \frac{9}{2}p_0 V_0 \end{gathered}'
        op: 'Obliczamy pracę wykonaną przez gaz $W_{\text{gazu}, 2\to V} = \frac{p(V_0) + p(V)}{2}(V - V_0)$ (pole trapezu pod odcinkiem $2 \to V$), przy czym $W_{2\to V} = -W_{\text{gazu}, 2\to V}$'
        why: 'Z I zasady termodynamiki $\Delta U_{2\to V} = Q_{2\to V}(V) + W_{2\to V}$ wynika, że skumulowane ciepło wymienione od stanu $2$ do objętości $V$ wynosi $Q_{2\to V}(V) = \Delta U_{2\to V} - W_{2\to V} = \Delta U_{2\to V} + W_{\text{gazu}, 2\to V}$.'
      - eq: '\begin{gathered} W_{\text{gazu}, 2\to V} = \frac{3p_0 + \left(4p_0 - \frac{p_0}{V_0}V\right)}{2}(V - V_0) \\ = -\frac{1}{2}\frac{p_0}{V_0}V^2 + 4p_0 V - \frac{7}{2}p_0 V_0 \end{gathered}'
        op: 'Sumujemy wielomiany $\Delta U_{2\to V} = -\frac{3}{2}\frac{p_0}{V_0}V^2 + 6p_0 V - \frac{9}{2}p_0 V_0$ oraz $W_{\text{gazu}, 2\to V}$, otrzymując funkcję $Q_{2\to V}(V)$'
        why: 'Łączymy wyrazy podobne przy $V^2$, przy $V$ oraz wyrazy stałe: $-\frac{3}{2} - \frac{1}{2} = -2$, $6 + 4 = 10$ oraz $-\frac{9}{2} - \frac{7}{2} = -8$.'
      - eq: 'Q_{2\to V}(V) = -2\frac{p_0}{V_0}V^2 + 10 p_0 V - 8 p_0 V_0'
        op: 'Wyznaczamy odciętą wierzchołka paraboli ze wzoru $V^* = -\frac{b}{2a}$'
        why: 'Porcja ciepła wymieniona na dowolnym małym pododcinku od $V_a$ do $V_b$ ($V_a < V_b$) to różnica $\Delta Q = Q_{2\to V}(V_b) - Q_{2\to V}(V_a)$. Dopóki funkcja $Q_{2\to V}(V)$ rośnie ($V < V^*$), zachodzi $\Delta Q > 0$ (gaz pobiera ciepło); gdy $Q_{2\to V}(V)$ maleje ($V > V^*$), zachodzi $\Delta Q < 0$ (gaz oddaje ciepło)!'
      - eq: 'V^* = -\frac{10 p_0}{2\left(-2\frac{p_0}{V_0}\right)} = \frac{10}{4} V_0 = 2{,}5\,V_0'
        op: 'Obliczamy wartość maksimum $Q_{2\to *} = Q_{2\to V}(2{,}5\,V_0)$ – jest to całe ciepło pobrane przez gaz na pierwszym fragmencie boku skośnego ($V_0 \to 2{,}5\,V_0$)'
        why: 'Punkt $V^* = 2{,}5\,V_0$ leży wewnątrz przedziału $[V_0,\; 3V_0]$. Od $V_0$ do $2{,}5\,V_0$ gaz pobiera $+4{,}5\,p_0 V_0$, natomiast na końcowym fragmencie $2{,}5\,V_0 \to 3V_0$ wartość $Q_{2\to V}$ maleje z $+4{,}5\,p_0 V_0$ do $Q_{2\to V}(3V_0) = +4{,}0\,p_0 V_0$, czyli gaz oddaje tam $0{,}5\,p_0 V_0$ ciepła!'
      - eq: '\begin{gathered} Q_{2\to *} = Q_{2\to V}(2{,}5\,V_0) \\ = \left(-2 \cdot 6{,}25 + 10 \cdot 2{,}5 - 8\right) p_0 V_0 = +4{,}5\,p_0 V_0 \end{gathered}'
        op: 'Sumujemy wyłącznie dodatnie porcje ciepła pobranego ($Q_{\text{pobr}} = Q_{12} + Q_{2\to *}$) i obliczamy sprawność $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}}$'
        why: 'Kontrola bilansu energetycznego cyklu: $Q_{\text{pobr}} = 3\,p_0 V_0 + 4{,}5\,p_0 V_0 = 7{,}5\,p_0 V_0$, $|Q_{\text{odd}}| = 0{,}5\,p_0 V_0 + 5\,p_0 V_0 = 5{,}5\,p_0 V_0$, a różnica $Q_{\text{pobr}} - |Q_{\text{odd}}| = 2\,p_0 V_0$ jest równa pracy użytecznej $W_{\text{uż}}$.'
      - eq: '\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}} = \frac{2 p_0 V_0}{7{,}5 p_0 V_0} = \frac{4}{15}'
        op: 'Zapisujemy wynik w procentach'
        why: 'Iloczyn $p_0 V_0$ skraca się w liczniku i mianowniku, więc sprawność jest wielkością bezwymiarową.'
    final: 'V^* = 2{,}5\,V_0, \quad \eta = \frac{4}{15} \approx 26{,}7\%'
result: 'Na boku skośnym $2 \to 3$ temperatura osiąga maksimum już w połowie drogi ($V = 2V_0$), ale między $2V_0$ a $2{,}5\,V_0$ gaz nadal pobiera ciepło, ponieważ wykonuje dużą pracę rozprężania. Dopiero za punktem $V^* = 2{,}5\,V_0$ zaczyna oddawać ciepło ($-0{,}5\,p_0 V_0$), co daje rzeczywistą sprawność $\eta \approx 26{,}7\%$ (zamiast zawyżonego $\frac{2}{7} \approx 28{,}6\%$ otrzymanego przy pominięciu tego faktu).'
```

```recap
title: Matematyczne wsparcie w analizie wykresów termodynamicznych
prompt: Jeśli potrzebujesz przypomnieć sobie wyznaczanie wierzchołka paraboli albo interpretację pola trapezu pod wykresem, otwórz właściwą kartę.
tabs:
  - label: Wierzchołek paraboli
    text: 'Dla funkcji kwadratowej $f(x) = ax^2 + bx + c$ o ujemnym współczynniku $a < 0$ wykres jest parabolą skierowaną ramionami w dół. Funkcja rośnie dla $x < x_w$, osiąga maksimum w wierzchołku $x_w = -\frac{b}{2a}$ i maleje dla $x > x_w$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
    linkLabel: Otwórz lekcję o własnościach funkcji kwadratowej
  - label: Pole pod wykresem a praca
    text: 'Praca siły zmiennej $F(x)$ to pole pod wykresem $F(x)$, a w termodynamice praca wykonana przez gaz to pole pod wykresem $p(V)$. Pod odcinkiem skośnym między $V_a$ i $V_b$ figura ta jest trapezem o polu $W_{\text{gazu}} = \frac{p_a + p_b}{2}(V_b - V_a)$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Otwórz lekcję o pracy i polu pod wykresem
```

### Wzorzec 2: Zamiana wykresu V(T) na p(V) i pełny rachunek cyklu

Na maturze cykl bardzo często podany jest na wykresie $V(T)$ lub $p(T)$, na którym **nie wolno** odczytywać pracy bezpośrednio z pola figury! Trzeba najpierw rozpoznać każdą przemianę z równania Clapeyrona $pV = nRT$ i przerysować lub przeliczyć stan po stanie na układ $p(V)$.

```derivation
title: 'Zadanie wzorcowe 2: Przeliczenie cyklu z wykresu V(T) na p(V) oraz praca i sprawność'
intro: 'Dwa mole ($n = 2{,}0\ \text{mol}$) jednoatomowego gazu doskonałego ($C_V = \frac{3}{2}R$, $C_p = \frac{5}{2}R$, $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$) wykonują równowagowy cykl zamknięty $1 \to 2 \to 3 \to 4 \to 1$ zadany współrzędnymi na wykresie $V(T)$: $1(300\ \text{K};\; 20\ \text{dm}^3)$, $2(600\ \text{K};\; 40\ \text{dm}^3)$, $3(400\ \text{K};\; 40\ \text{dm}^3)$, $4(200\ \text{K};\; 20\ \text{dm}^3)$, przy czym odcinki $1 \to 2$ oraz $3 \to 4$ leżą na prostych przechodzących przez początek układu $(0;\; 0)$, a odcinki $2 \to 3$ oraz $4 \to 1$ są odcinkami prostymi równoległymi do osi temperatury ($V = \text{const}$). a) Wyznacz ciśnienia w czterech stanach i określ kształt oraz kierunek cyklu na wykresie $p(V)$ (oś pozioma $V$, oś pionowa $p$). b) Oblicz pracę użyteczną $W_{\text{uż}}$, ciepło pobrane $Q_{\text{pobr}}$ i sprawność $\eta$.'
task: 'p_1, p_2, p_3, p_4 = \;?, \quad W_{\text{uż}} = \;?, \quad \eta = \;?'
idea: 'Na wykresie $V(T)$ prosta przechodząca przez początek układu $(0;\; 0)$ oznacza stały iloraz $\frac{V}{T} = \frac{nR}{p} = \text{const}$, czyli izobarę! Poziome odcinki ($V = \text{const}$) to izochory. Dzięki temu cykl na wykresie $p(V)$ staje się prostokątem, którego pole wyznacza bezpośrednio pracę użyteczną.'
parts:
  - label: 'a) Ciśnienia w stanach 1–4 i identyfikacja cyklu na wykresie p(V)'
    steps:
      - text: 'Przeliczamy objętości na metry sześcienne ($1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$): $V_1 = V_4 = 0{,}020\ \text{m}^3$ oraz $V_2 = V_3 = 0{,}040\ \text{m}^3$. Z równania Clapeyrona $p = \frac{nRT}{V}$ obliczamy ciśnienie w stanie $1$:'
        eq: '\begin{gathered} p_1 = \frac{n R T_1}{V_1} = \frac{2{,}0\ \text{mol} \cdot 8{,}31\ \frac{\text{J}}{\text{mol}\cdot\text{K}} \cdot 300\ \text{K}}{0{,}020\ \text{m}^3} \\ = \frac{4\,986\ \text{J}}{0{,}020\ \text{m}^3} \end{gathered}'
        op: 'Obliczamy $p_1$ oraz sprawdzamy ciśnienia w stanach $2$, $3$ i $4$ za pomocą proporcji z równania stanu'
        why: 'Kontrola jednostek: $\frac{\text{J}}{\text{m}^3} = \frac{\text{N}\cdot\text{m}}{\text{m}^3} = \frac{\text{N}}{\text{m}^2} = \text{Pa}$.'
      - eq: '\begin{gathered} p_1 = 249\,300\ \text{Pa} \approx 249\ \text{kPa} \\ \text{Przemiana } 1\to 2:\ \frac{V_2}{T_2} = \frac{40}{600} = \frac{V_1}{T_1} \implies p_2 = p_1 = 249\,300\ \text{Pa} \end{gathered}'
        op: 'Wyznaczamy $p_3$ dla izochory $2 \to 3$ (gdzie $V = 40\ \text{dm}^3 = \text{const}$) i sprawdzamy $p_4$'
        why: 'W przemianie izochorycznej ciśnienie jest wprost proporcjonalne do temperatury bezwzględnej: $\frac{p_3}{p_2} = \frac{T_3}{T_2}$.'
      - eq: '\begin{gathered} p_3 = p_2 \cdot \frac{T_3}{T_2} = 249\,300\ \text{Pa} \cdot \frac{400\ \text{K}}{600\ \text{K}} = 166\,200\ \text{Pa} \\ \text{Przemiana } 3\to 4:\ \frac{V_4}{T_4} = \frac{20}{200} = \frac{40}{400} = \frac{V_3}{T_3} \implies p_4 = p_3 = 166\,200\ \text{Pa} \end{gathered}'
        op: 'Odczytujemy kształt i kierunek pętli na wykresie $p(V)$'
        why: 'Kolejne przejścia to: $1 \to 2$ w prawo przy $p_1$, $2 \to 3$ w dół przy $V_2$, $3 \to 4$ w lewo przy $p_3$, $4 \to 1$ w górę przy $V_1$ – otrzymujemy **prostokąt** obiegany **zgodnie z ruchem wskazówek zegara** (silnik cieplny!).'
    final: '\begin{gathered} p_1 = p_2 = 249{,}3\ \text{kPa}, \quad p_3 = p_4 = 166{,}2\ \text{kPa} \\ \text{Na wykresie } p(V)\text{: prostokąt, obieg zgodny ze wskazówkami zegara} \end{gathered}'
  - label: 'b) Praca użyteczna, ciepło pobrane i sprawność cyklu'
    steps:
      - text: 'Praca użyteczna cyklu prostokątnego na wykresie $p(V)$ równa się polu prostokąta:'
        eq: '\begin{gathered} W_{\text{uż}} = (p_1 - p_3)(V_2 - V_1) \\ = (249\,300 - 166\,200)\ \text{Pa} \cdot (0{,}040 - 0{,}020)\ \text{m}^3 \end{gathered}'
        op: 'Obliczamy iloczyn (i weryfikujemy go na literach wzorem $nR[(T_2 - T_1) - (T_3 - T_4)] = nR \cdot 100\ \text{K}$)'
        why: 'Różnica ciśnień wynosi $83\,100\ \text{Pa}$, a różnica objętości $0{,}020\ \text{m}^3$. Kontrola wymiaru: $nR \cdot 100\ \text{K}$ ma wymiar $\text{mol}\cdot\frac{\text{J}}{\text{mol}\cdot\text{K}}\cdot\text{K} = \text{J}$.'
      - eq: 'W_{\text{uż}} = 83\,100\ \text{Pa} \cdot 0{,}020\ \text{m}^3 = 1\,662\ \text{J} = n R \cdot 100\ \text{K}'
        op: 'Sprawdzamy znak ciepła na wszystkich czterech odcinkach, aby do $Q_{\text{pobr}}$ włączyć WYŁĄCZNIE odcinki z $Q > 0$'
        why: 'Na całej długości izochory i izobary znak ciepła zgadza się ze znakiem zmiany temperatury $\Delta T$: gaz pobiera ciepło na odcinkach $4 \to 1$ ($200 \to 300\ \text{K}$) i $1 \to 2$ ($300 \to 600\ \text{K}$), a oddaje na $2 \to 3$ ($600 \to 400\ \text{K}$) i $3 \to 4$ ($400 \to 200\ \text{K}$).'
      - eq: '\begin{gathered} Q_{41} = n \cdot \frac{3}{2} R (T_1 - T_4) = n R \cdot 150\ \text{K} = +2\,493\ \text{J} \\ Q_{12} = n \cdot \frac{5}{2} R (T_2 - T_1) = n R \cdot 750\ \text{K} = +12\,465\ \text{J} \end{gathered}'
        op: 'Sumujemy oba dodatnie ciepła pobrane, aby otrzymać $Q_{\text{pobr}}$, i obliczamy sprawność $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}}$'
        why: 'Kontrola ciepła oddanego: $Q_{23} = -nR \cdot 300\ \text{K} = -4\,986\ \text{J}$ oraz $Q_{34} = -nR \cdot 500\ \text{K} = -8\,310\ \text{J}$, skąd $|Q_{\text{odd}}| = nR \cdot 800\ \text{K} = 13\,296\ \text{J}$ i $Q_{\text{pobr}} - |Q_{\text{odd}}| = nR \cdot 100\ \text{K} = 1\,662\ \text{J} = W_{\text{uż}}$.'
      - eq: '\begin{gathered} Q_{\text{pobr}} = Q_{41} + Q_{12} = n R \cdot 900\ \text{K} = 14\,958\ \text{J} \\ \eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}} = \frac{n R \cdot 100\ \text{K}}{n R \cdot 900\ \text{K}} = \frac{1}{9} \end{gathered}'
        op: 'Wyrażamy sprawność jako wartość procentową'
        why: 'Iloczyn $nR$ oraz jednostka $\text{K}$ skracają się w liczniku i mianowniku, co daje dokładny ułamek bezwymiarowy $\frac{1}{9}$.'
    final: 'W_{\text{uż}} = 1\,662\ \text{J}, \quad Q_{\text{pobr}} = 14\,958\ \text{J}, \quad \eta = \frac{1}{9} \approx 11{,}1\%'
result: 'Cykl z wykresu $V(T)$ tworzy na wykresie $p(V)$ prostokąt silnika o pracy użytecznej $1\,662\ \text{J}$ i sprawności dokładnie $\frac{1}{9} \approx 11{,}1\%$.'
```

```scene
experiment: 'Przejdź powoli przez $V=2{,}5V_0$. Porównaj znak przyrostu ciepła z wartością ciepła wymienionego od stanu 2.'
model: fizyka/cykl-trojkatny
title: 'Gdzie gaz przestaje pobierać ciepło?'
caption: 'Przesuwaj punkt po skośnym boku z pierwszego zadania. U góry widzisz ciepło zsumowane od stanu 2. Kolor odcinka pokazuje kierunek bieżącej wymiany ciepła.'
height: 434
start: steps
controls:
  - { id: 'objetosc', label: 'V / V₀', type: 'slider', min: 1, max: 3, step: 0.1, value: 1.5 }
steps:
  - title: 'Spadek ciśnienia'
    text: 'Objętość rośnie. Mimo spadku ciśnienia gaz nadal pobiera ciepło. Sprawdź, gdzie odczyt u góry przestaje rosnąć.'
    state: { objetosc: 1.5 }
  - title: 'Maksimum'
    text: 'Przy V = 2,5 V₀ gaz pobrał od stanu 2 łącznie 4,5 p₀V₀. Dalej zaczyna oddawać ciepło.'
    state: { objetosc: 2.5 }
  - title: 'Bilans a ciepło pobrane'
    text: 'Na końcu odczyt wynosi 4 p₀V₀. Różnica 0,5 p₀V₀ to ciepło oddane na ostatnim fragmencie boku.'
    state: { objetosc: 3 }
```

## Zadania maturalne do samodzielnej próby

Przed rozwiązaniem trzech kolejnych zadań warto przypomnieć sobie zasadę sumowania ciśnień (ciśnienie atmosferyczne + nacisk tłoka) oraz zachowanie temperatury podczas przemiany fazowej.

```recap
title: Mechanika tłoka i kalorymetria z przemianą fazową
prompt: Rozwiń odpowiednią kartę, jeśli chcesz szybko sprawdzić równowagę sił na tłoku lub progi energetyczne topnienia lodu.
tabs:
  - label: Ciśnienie pod ruchomym tłokiem
    text: 'Na swobodnie ruchomy poziomy tłok o masie $m$ i polu przekroju $S$ w pionowym cylindrze działają w dół ciężar $mg$ oraz siła parcia atmosfery $p_0 S$, a w górę siła parcia zamkniętego gazu $pS$. W równowadze (i podczas powolnego ogrzewania bez tarcia) $pS = p_0 S + mg$, czyli $p = p_0 + \frac{mg}{S} = \text{const}$!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/cisnienie-hydrostatyczne-naczynia-polaczone-i-archimedes
    linkLabel: Otwórz lekcję o ciśnieniu i równowadze w hydrostatyce
  - label: Przemiany fazowe i krzywa grzania
    text: 'Podczas topnienia lodu pod normalnym ciśnieniem cała dostarczana energia idzie na zrywanie wiązań międzycząsteczkowych, więc temperatura mieszaniny wody i lodu pozostaje stała i wynosi dokładnie $0^\circ\text{C}$ aż do stopienia ostatniego kryształka lodu.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-iii-3
    linkLabel: Otwórz lekcję o cieple właściwym i przemianach stanów skupienia
```

```reveal
title: 'Zadanie 1: Gaz pod ciężkim ruchomym tłokiem – mechanika spotyka I zasadę termodynamiki'
prompt: 'W pionowym cylindrze o polu przekroju poprzecznego $S = 40\ \text{cm}^2 = 4{,}0 \cdot 10^{-3}\ \text{m}^2$ pod szczelnym, poruszającym się bez tarcia tłokiem o masie $m = 8{,}0\ \text{kg}$ zamknięto $n = 0{,}20\ \text{mol}$ jednoatomowego gazu doskonałego w temperaturze $T_1 = 300\ \text{K}$. Ciśnienie atmosferyczne wynosi $p_0 = 100\ \text{kPa}$; przyjmujemy $g = 10\ \text{m/s}^2$ oraz $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$. a) Oblicz ciśnienie gazu $p$ w cylindrze oraz początkową wysokość $h_1$ tłoka nad dnem. b) Gaz powoli ogrzewano grzałką, aż tłok podniósł się o $\Delta h = 0{,}25\ \text{m}$. Uzasadnij rodzaj przemiany, a następnie oblicz pracę wykonaną przez gaz $W_{\text{gazu}}$, pracę sił zewnętrznych $W$, zmianę energii wewnętrznej $\Delta U$ oraz dostarczone ciepło $Q$.'
hint: 'Z warunku równowagi sił na tłoku wyznacz najpierw ciśnienie $p = p_0 + \frac{mg}{S}$ (pamiętaj o przeliczeniu $S$ na $\text{m}^2$!). Ponieważ tłok porusza się swobodnie i powoli, ciśnienie $p$ pozostaje stałe podczas całego ogrzewania – to przemiana izobaryczna!'
idea: 'Równowaga sił na tłoku wiąże mechanikę z ciśnieniem gazu, a w przemianie izobarycznej gazu jednoatomowego zachodzą proste proporcje: $W_{\text{gazu}} = p\Delta V$, $\Delta U = \frac{3}{2}p\Delta V$ oraz $Q = \frac{5}{2}p\Delta V$.'
parts:
  - label: 'a) Ciśnienie gazu i początkowa wysokość tłoka'
    task: 'p = \;?, \quad h_1 = \;?'
    steps:
      - text: 'W stanie równowagi skierowana w górę siła parcia gazu $pS$ równoważy skierowane w dół siłę parcia atmosfery $p_0 S$ oraz ciężar tłoka $mg$:'
        eq: 'p S = p_0 S + mg \implies p = p_0 + \frac{mg}{S}'
        op: 'Podstawiamy dane w jednostkach SI ($p_0 = 1{,}00 \cdot 10^5\ \text{Pa}$, $S = 4{,}0 \cdot 10^{-3}\ \text{m}^2$)'
        why: 'Kontrola jednostek: $\left[\frac{mg}{S}\right] = \frac{\text{N}}{\text{m}^2} = \text{Pa}$.'
      - eq: '\begin{gathered} p = 100\ \text{kPa} + \frac{8{,}0\ \text{kg} \cdot 10\ \text{m/s}^2}{4{,}0 \cdot 10^{-3}\ \text{m}^2} \\ = 100\ \text{kPa} + 20\,000\ \text{Pa} = 120\ \text{kPa} \end{gathered}'
        op: 'Z równania Clapeyrona $p V_1 = n R T_1$ i związku $V_1 = S h_1$ wyznaczamy wysokość początkową $h_1$'
        why: 'Cylinder ma stałe pole przekroju $S$, więc objętość słupa gazu pod tłokiem to $V_1 = S h_1$.'
      - eq: '\begin{gathered} h_1 = \frac{n R T_1}{p S} \\ = \frac{0{,}20\ \text{mol} \cdot 8{,}31\ \frac{\text{J}}{\text{mol}\cdot\text{K}} \cdot 300\ \text{K}}{1{,}20 \cdot 10^5\ \text{Pa} \cdot 4{,}0 \cdot 10^{-3}\ \text{m}^2} = \frac{498{,}6\ \text{J}}{480\ \text{N}} \end{gathered}'
        op: 'Wykonujemy dzielenie i sprawdzamy jednostkę $\frac{\text{J}}{\text{N}} = \text{m}$'
        why: 'Wynik lekko przekracza $1\ \text{m}$, co jest fizycznie w pełni realistyczne dla laboratoryjnego cylindra.'
    final: 'p = 120\ \text{kPa}, \quad h_1 \approx 1{,}04\ \text{m}'
  - label: 'b) Praca, zmiana energii wewnętrznej i dostarczone ciepło'
    task: 'W_{\text{gazu}} = \;?, \quad W = \;?, \quad \Delta U = \;?, \quad Q = \;?'
    steps:
      - text: 'Podczas powolnego ogrzewania tłok pozostaje w każdym momencie w równowadze mechanicznej, a jego ciężar $mg$ i ciśnienie atmosferyczne $p_0$ nie zmieniają się. Zatem ciśnienie gazu jest stałe ($p = 120\ \text{kPa} = \text{const}$) – jest to **przemiana izobaryczna**. Obliczamy przyrost objętości $\Delta V = S \Delta h$ oraz pracę wykonaną przez gaz $W_{\text{gazu}} = p \Delta V$:'
        eq: '\begin{gathered} \Delta V = S \Delta h = 4{,}0 \cdot 10^{-3}\ \text{m}^2 \cdot 0{,}25\ \text{m} = 1{,}0 \cdot 10^{-3}\ \text{m}^3 \\ W_{\text{gazu}} = p \Delta V = 1{,}20 \cdot 10^5\ \text{Pa} \cdot 1{,}0 \cdot 10^{-3}\ \text{m}^3 = 120\ \text{J} \end{gathered}'
        op: 'Zapisujemy pracę sił zewnętrznych $W = -W_{\text{gazu}}$ w konwencji $\Delta U = Q + W$'
        why: 'Gaz się rozpręża ($\Delta V > 0$), więc siły zewnętrzne (atmosfera i ciężar tłoka) działają przeciwnie do przemieszczenia i wykonują pracę ujemną: $W = -120\ \text{J}$. Zauważ sens fizyczny obu składników: $100\ \text{J}$ odpowiada pracy przeciw ciśnieniu atmosferycznemu ($p_0\Delta V$), a $20\ \text{J}$ przyrostowi energii potencjalnej podniesionego tłoka ($mg\Delta h$)!'
      - eq: 'W = -W_{\text{gazu}} = -120\ \text{J}'
        op: 'Wyznaczamy zmianę energii wewnętrznej jednoatomowego gazu doskonałego w przemianie izobarycznej: $\Delta U = \frac{3}{2}nR\Delta T = \frac{3}{2}p\Delta V$'
        why: 'Przy stałym ciśnieniu $p\Delta V = nR\Delta T$, więc nie trzeba osobno wyznaczać temperatury końcowej $T_2$.'
      - eq: '\Delta U = \frac{3}{2} p \Delta V = \frac{3}{2} \cdot 120\ \text{J} = +180\ \text{J}'
        op: 'Z pierwszej zasady termodynamiki $\Delta U = Q + W$ wyznaczamy dostarczone ciepło $Q = \Delta U - W$'
        why: 'Uwaga na odejmowanie liczby ujemnej: $Q = \Delta U - W = \Delta U + W_{\text{gazu}}$ (co zgadza się ze wzorem $Q = \frac{5}{2}p\Delta V$).'
      - eq: 'Q = \Delta U - W = 180\ \text{J} - (-120\ \text{J}) = +300\ \text{J}'
        op: 'Zestawiamy komplet wyników z zachowaniem znaków w konwencji $\Delta U = Q + W$'
        why: 'Sprawdzenie I zasady termodynamiki: $Q + W = +300\ \text{J} + (-120\ \text{J}) = +180\ \text{J} = \Delta U$.'
    final: '\begin{gathered} W_{\text{gazu}} = +120\ \text{J}, \quad W = -120\ \text{J} \\ \Delta U = +180\ \text{J}, \quad Q = +300\ \text{J} \end{gathered}'
result: 'Dostarczone $300\ \text{J}$ ciepła podzieliło się dokładnie w stosunku $3:2$: $180\ \text{J}$ ($60\%$) zwiększyło energię wewnętrzną gazu, a $120\ \text{J}$ ($40\%$) stanowiło pracę wykonaną przez gaz przy podnoszeniu tłoka i odpychaniu atmosfery.'
```

```reveal
title: 'Zadanie 2: Pułapka kalorymetryczna – mieszanie lodu o −15 °C z ciepłą wodą'
prompt: 'Do idealnie izolowanego termicznie kalorymetru o pomijalnej pojemności cieplnej pod ciśnieniem normalnym (temperatura topnienia lodu $t_0 = 0^\circ\text{C}$) wlano $m_w = 0{,}40\ \text{kg}$ wody o temperaturze $t_w = 40^\circ\text{C}$, a następnie wrzucono $m_l = 0{,}30\ \text{kg}$ lodu o temperaturze $t_l = -15^\circ\text{C}$. Przyjmij: ciepło właściwe wody $c_w = 4\,200\ \text{J/(kg}\cdot\text{K)}$, ciepło właściwe lodu $c_l = 2\,100\ \text{J/(kg}\cdot\text{K)}$, ciepło topnienia lodu $L_t = 3{,}34 \cdot 10^5\ \text{J/kg}$. a) Rozstrzygnij rachunkiem, czy cały lód się stopi, czy powstanie mieszanina wody i lodu. b) Wyznacz końcową temperaturę układu $t_k$ oraz końcowe masy lodu $m_{l,k}$ i wody ciekłej $m_{w,k}$ po ustaleniu równowagi termicznej.'
hint: 'NIGDY nie zakładaj z góry końcowej temperatury $t_k > 0^\circ\text{C}$! Policz najpierw trzy progi energetyczne: (1) maksymalne ciepło $Q_{w,\max}$, które woda odda przy ochłodzeniu do $0^\circ\text{C}$, (2) ciepło $Q_1$ potrzebne na ogrzanie całego lodu od $-15^\circ\text{C}$ do $0^\circ\text{C}$ oraz (3) ciepło $Q_2$ potrzebne na stopienie całego lodu w $0^\circ\text{C}$.'
idea: 'Porównanie trzech progów energetycznych ($Q_1$, $Q_{w,\max}$ i $Q_1 + Q_2$) jednoznacznie wskazuje stan końcowy bez zgadywania i uwalnia od niefizycznych wyników typu $t_k < 0^\circ\text{C}$ dla ciekłej wody.'
parts:
  - label: 'a) Sprawdzenie progów energetycznych i stanu końcowego'
    task: 'Q_{w,\max}, \; Q_1, \; Q_2 = \;?'
    steps:
      - text: 'Obliczamy maksymalne ciepło $Q_{w,\max}$, jakie ciepła woda może oddać, stygnąc od $40^\circ\text{C}$ do $0^\circ\text{C}$ ($\Delta T_w = 40\ \text{K}$):'
        eq: '\begin{gathered} Q_{w,\max} = m_w c_w \Delta T_w \\ = 0{,}40\ \text{kg} \cdot 4\,200\ \frac{\text{J}}{\text{kg}\cdot\text{K}} \cdot 40\ \text{K} = 67\,200\ \text{J} \end{gathered}'
        op: 'Obliczamy ciepło $Q_1$ potrzebne na ogrzanie całego lodu od $-15^\circ\text{C}$ do $0^\circ\text{C}$ ($\Delta T_l = 15\ \text{K}$)'
        why: 'Różnica temperatur w stopniach Celsjusza jest liczbowo równa różnicy temperatur w kelwinach.'
      - eq: '\begin{gathered} Q_1 = m_l c_l \Delta T_l \\ = 0{,}30\ \text{kg} \cdot 2\,100\ \frac{\text{J}}{\text{kg}\cdot\text{K}} \cdot 15\ \text{K} = 9\,450\ \text{J} \end{gathered}'
        op: 'Obliczamy ciepło $Q_2$ potrzebne na stopienie całego lodu w stałej temperaturze $0^\circ\text{C}$'
        why: 'Podczas samego topnienia temperatura nie zmienia się, a potrzebne ciepło wyraża iloczyn masy i ciepła topnienia $L_t$.'
      - eq: '\begin{gathered} Q_2 = m_l L_t \\ = 0{,}30\ \text{kg} \cdot 3{,}34 \cdot 10^5\ \frac{\text{J}}{\text{kg}} = 100\,200\ \text{J} \end{gathered}'
        op: 'Porównujemy $Q_{w,\max}$ z progami $Q_1$ oraz $Q_1 + Q_2$'
        why: 'Suma $Q_1 + Q_2 = 9\,450\ \text{J} + 100\,200\ \text{J} = 109\,650\ \text{J}$ to ciepło potrzebne do całkowitego stopienia lodu.'
      - eq: '9\,450\ \text{J} < 67\,200\ \text{J} < 109\,650\ \text{J} \iff Q_1 < Q_{w,\max} < Q_1 + Q_2'
        op: 'Wyciągamy wniosek fizyczny o stanie końcowym układu'
        why: 'Woda ma wystarczająco dużo ciepła, aby ogrzać cały lód do $0^\circ\text{C}$, ale za mało, aby go w całości stopić. W równowadze współistnieją woda i niestopiony lód w $0^\circ\text{C}$!'
    final: 'Q_1 < Q_{w,\max} < Q_1 + Q_2 \implies \text{lód topi się częściowo, } t_k = 0^\circ\text{C}'
  - label: 'b) Masa stopionego lodu oraz końcowe masy lodu i wody'
    task: 't_k = \;?, \quad m_{l,k} = \;?, \quad m_{w,k} = \;?'
    steps:
      - text: 'W stanie końcowym temperatura układu wynosi $t_k = 0^\circ\text{C}$. Z bilansu cieplnego ciepło oddane przez wodę ($Q_{w,\max}$) idzie na ogrzanie lodu do $0^\circ\text{C}$ ($Q_1$) oraz stopienie tylko części lodu o masie $m_{\text{stop}}$:'
        eq: 'Q_{w,\max} = Q_1 + m_{\text{stop}} L_t'
        op: 'Wyznaczamy masę stopionego lodu $m_{\text{stop}}$'
        why: 'Nadwyżka ciepła ponad $Q_1$ wynosi $Q_{\text{top}} = 67\,200\ \text{J} - 9\,450\ \text{J} = 57\,750\ \text{J}$.'
      - eq: '\begin{gathered} m_{\text{stop}} = \frac{Q_{w,\max} - Q_1}{L_t} \\ = \frac{67\,200\ \text{J} - 9\,450\ \text{J}}{3{,}34 \cdot 10^5\ \text{J/kg}} = \frac{57\,750}{334\,000}\ \text{kg} \end{gathered}'
        op: 'Wykonujemy dzielenie i obliczamy końcowe masy lodu i wody ciekłej'
        why: 'Kontrola jednostek: $\frac{\text{J}}{\text{J/kg}} = \text{kg}$.'
      - eq: '\begin{gathered} m_{\text{stop}} \approx 0{,}173\ \text{kg} \\ m_{l,k} = m_l - m_{\text{stop}} = 0{,}300\ \text{kg} - 0{,}173\ \text{kg} = 0{,}127\ \text{kg} \\ m_{w,k} = m_w + m_{\text{stop}} = 0{,}400\ \text{kg} + 0{,}173\ \text{kg} = 0{,}573\ \text{kg} \end{gathered}'
        op: 'Wykonujemy kontrolę zachowania całkowitej masy w kalorymetrze'
        why: '$0{,}127\ \text{kg} + 0{,}573\ \text{kg} = 0{,}700\ \text{kg} = m_w + m_l$. Bilans masy i energii jest w pełni spójny.'
    final: 't_k = 0^\circ\text{C}, \quad m_{l,k} \approx 0{,}127\ \text{kg}, \quad m_{w,k} \approx 0{,}573\ \text{kg}'
result: 'Gdyby w tym zadaniu bez sprawdzania progów wstawić zwykły bilans dla $t_k > 0^\circ\text{C}$, otrzymalibyśmy absurdalnie ujemną temperaturę dla stopionej wody! Kontrola trzech progów natychmiast wyłapuje częściowe topnienie.'
```

```reveal
title: 'Zadanie 3: Rzeczywisty silnik cieplny a granica Carnota i moc użyteczna'
prompt: 'Silnik cieplny pracujący między źródłem ciepła o temperaturze $t_{\text{grz}} = 327^\circ\text{C}$ a chłodnicą o temperaturze $t_{\text{chł}} = 27^\circ\text{C}$ osiąga sprawność równą $60\%$ maksymalnej teoretycznej sprawności silnika Carnota działającego między tymi samymi temperaturami. W każdej sekundzie silnik oddaje do chłodnicy ciepło $|Q_{\text{odd}}| = 21\ \text{kJ}$. Przyjmij przelicznik $T[\text{K}] = t[^\circ\text{C}] + 273$. a) Oblicz sprawność Carnota $\eta_C$ oraz rzeczywistą sprawność silnika $\eta$. b) Oblicz ciepło pobierane z grzejnicy w ciągu jednej sekundy $Q_{\text{pobr}}$ oraz moc użyteczną silnika $P_{\text{uż}}$.'
hint: 'Zanim wstawisz temperatury do wzoru $\eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}}$, bezwzględnie przelicz stopnie Celsjusza na kelwiny! Następnie skorzystaj z relacji $\eta = 1 - \frac{|Q_{\text{odd}}|}{Q_{\text{pobr}}}$, aby z oddanego ciepła wyznaczyć $Q_{\text{pobr}}$ i $W_{\text{uż}}$.'
idea: 'Wzór Carnota wymaga skali bezwzględnej Kelvina; z definicji sprawności $\eta = 1 - \frac{|Q_{\text{odd}}|}{Q_{\text{pobr}}}$ wyznaczamy pobór ciepła i pracę użyteczną w każdej sekundzie, czyli moc użyteczną.'
parts:
  - label: 'a) Sprawność idealna Carnota i sprawność rzeczywista'
    task: '\eta_C = \;?, \quad \eta = \;?'
    steps:
      - text: 'Przeliczamy obie temperatury na skalę bezwzględną Kelvina:'
        eq: '\begin{gathered} T_{\text{grz}} = 327 + 273 = 600\ \text{K} \\ T_{\text{chł}} = 27 + 273 = 300\ \text{K} \end{gathered}'
        op: 'Podstawiamy temperatury w kelwinach do wzoru na maksymalną sprawność silnika Carnota'
        why: 'Użycie stopni Celsjusza dałoby błędny wynik $1 - \frac{27}{327} \approx 91{,}7\%$ zamiast prawdziwej granicy termodynamicznej!'
      - eq: '\eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}} = 1 - \frac{300\ \text{K}}{600\ \text{K}} = 0{,}50 = 50\%'
        op: 'Obliczamy rzeczywistą sprawność silnika równą $60\%$ sprawności Carnota'
        why: 'Zgodnie z II zasadą termodynamiki sprawność rzeczywistego silnika nieodwracalnego jest zawsze mniejsza od $\eta_C$.'
    final: '\eta_C = 50\%, \quad \eta = 0{,}60 \cdot 50\% = 30\%'
  - label: 'b) Ciepło pobierane w sekundzie i moc użyteczna'
    task: 'Q_{\text{pobr}} = \;?, \quad P_{\text{uż}} = \;?'
    steps:
      - text: 'Dla dowolnego silnika pracującego cyklicznie $\eta = \frac{W_{\text{uż}}}{Q_{\text{pobr}}} = 1 - \frac{|Q_{\text{odd}}|}{Q_{\text{pobr}}}$, co oznacza, że ułamek $1 - \eta$ pobranego ciepła trafia do chłodnicy:'
        eq: '\frac{|Q_{\text{odd}}|}{Q_{\text{pobr}}} = 1 - \eta \implies Q_{\text{pobr}} = \frac{|Q_{\text{odd}}|}{1 - \eta}'
        op: 'Podstawiamy $|Q_{\text{odd}}| = 21\ \text{kJ}$ (w czasie $\Delta t = 1\ \text{s}$) oraz $1 - \eta = 1 - 0{,}30 = 0{,}70$'
        why: 'Skoro $30\%$ pobranego ciepła zamienia się w pracę, to pozostałe $70\%$ oddawane jest do chłodnicy.'
      - eq: 'Q_{\text{pobr}} = \frac{21\ \text{kJ}}{0{,}70} = 30\ \text{kJ}'
        op: 'Wyznaczamy pracę użyteczną w ciągu $1\ \text{s}$ ze wzoru $W_{\text{uż}} = Q_{\text{pobr}} - |Q_{\text{odd}}|$ i dzielimy przez $\Delta t = 1\ \text{s}$, aby otrzymać moc $P_{\text{uż}}$'
        why: 'Kontrola: $\frac{9{,}0\ \text{kJ}}{30\ \text{kJ}} = 0{,}30 = 30\%$, a jednostka $\frac{\text{kJ}}{\text{s}} = \text{kW}$.'
      - eq: '\begin{gathered} W_{\text{uż}} = 30\ \text{kJ} - 21\ \text{kJ} = 9{,}0\ \text{kJ} \\ P_{\text{uż}} = \frac{W_{\text{uż}}}{\Delta t} = \frac{9{,}0\ \text{kJ}}{1\ \text{s}} \end{gathered}'
        op: 'Zapisujemy wynik końcowy w kilowatach'
        why: 'Moc użyteczna silnika wynosi $9{,}0\ \text{kW}$.'
    final: 'Q_{\text{pobr}} = 30\ \text{kJ}, \quad P_{\text{uż}} = 9{,}0\ \text{kW}'
result: 'Silnik pobiera $30\ \text{kJ}$ ciepła na sekundę, zamienia $9{,}0\ \text{kJ/s}$ w pracę użyteczną (moc $9{,}0\ \text{kW}$), a $21\ \text{kJ/s}$ oddaje do chłodnicy.'
```

## Sprawdź się – szybki test z termodynamiki

```quiz
title: 'Sprawdź się: przemiany gazowe, cykle i bilans cieplny'
questions:
  - question: 'Gaz doskonały rozpręża się izotermicznie, wykonując pracę $W_{\text{gazu}} = 400\ \text{J}$. Ile wynoszą w tej przemianie zmiana energii wewnętrznej $\Delta U$, praca sił zewnętrznych $W$ oraz ciepło $Q$ w konwencji $\Delta U = Q + W$?'
    options:
      - text: '$\Delta U = +400\ \text{J}$, $W = +400\ \text{J}$, $Q = 0\ \text{J}$'
        feedback: 'W przemianie izotermicznej gazu doskonałego temperatura jest stała, więc $\Delta U = 0$, a nie $+400\ \text{J}$!'
      - text: '$\Delta U = 0\ \text{J}$, $W = +400\ \text{J}$, $Q = -400\ \text{J}$'
        feedback: 'Odwrócono znak pracy: gdy gaz się **rozpręża** ($\Delta V > 0$), praca sił zewnętrznych jest **ujemna** ($W = -W_{\text{gazu}} = -400\ \text{J}$), a gaz musi pobrać ciepło, aby utrzymać stałą temperaturę.'
      - text: '$\Delta U = 0\ \text{J}$, $W = -400\ \text{J}$, $Q = +400\ \text{J}$'
        correct: true
      - text: '$\Delta U = -400\ \text{J}$, $W = -400\ \text{J}$, $Q = 0\ \text{J}$'
        feedback: 'Taki opis dotyczy przemiany **adiabatycznej** ($Q = 0$), w której gaz rozpręża się kosztem własnej energii wewnętrznej i stygnie.'
    explanation: |
      Dla przemiany izotermicznej gazu doskonałego $\Delta T = 0 \implies \Delta U = 0$. Przy rozprężaniu $W = -W_{\text{gazu}} = -400\ \text{J}$. Z pierwszej zasady termodynamiki $\Delta U = Q + W$:

      $$
      0 = Q + (-400\ \text{J}) \implies Q = +400\ \text{J}
      $$
  - question: 'Jednoatomowy gaz doskonały ogrzewany jest izobarycznie. Jaka część dostarczonego ciepła $Q$ zostaje zamieniona na pracę wykonaną przez gaz $W_{\text{gazu}}$?'
    options:
      - text: '$40\%$ (czyli $\frac{2}{5}$)'
        correct: true
      - text: '$60\%$ (czyli $\frac{3}{5}$)'
        feedback: '$60\%$ ($\frac{3}{5}$) dostarczonego ciepła zamienia się na przyrost energii wewnętrznej $\Delta U = \frac{3}{2}nR\Delta T$, a nie na pracę $W_{\text{gazu}}$!'
      - text: '$50\%$ (czyli $\frac{1}{2}$)'
        feedback: 'Dla gazu jednoatomowego $\Delta U = \frac{3}{2}nR\Delta T$ i $W_{\text{gazu}} = nR\Delta T$, więc nie są one sobie równe.'
      - text: '$28{,}6\%$ (czyli $\frac{2}{7}$)'
        feedback: 'Ułamek $\frac{2}{7}$ dotyczy gazu **dwuatomowego** ($C_p = \frac{7}{2}R$), natomiast pytanie mówi o gazie **jednoatomowym** ($C_p = \frac{5}{2}R$).'
    explanation: |
      W przemianie izobarycznej gazu jednoatomowego $W_{\text{gazu}} = nR\Delta T$ oraz $Q = n C_p \Delta T = \frac{5}{2}nR\Delta T$, zatem:

      $$
      \frac{W_{\text{gazu}}}{Q} = \frac{nR\Delta T}{\frac{5}{2}nR\Delta T} = \frac{2}{5} = 40\%
      $$
  - question: 'Ile wynosi maksymalna teoretyczna sprawność silnika cieplnego (Carnota) pracującego między źródłem ciepła o temperaturze $t_{\text{grz}} = 127^\circ\text{C}$ a chłodnicą o temperaturze $t_{\text{chł}} = 27^\circ\text{C}$ (przyjmujemy $T[\text{K}] = t[^\circ\text{C}] + 273$)?'
    options:
      - text: '$78{,}7\%$'
        feedback: 'Taki wynik wychodzi po wstawieniu stopni Celsjusza ($1 - \frac{27}{127} \approx 78{,}7\%$) – to najczęstsza pułapka termodynamiki! Wzór Carnota wymaga skali Kelvina.'
      - text: '$75\%$'
        feedback: 'Obliczono sam iloraz $\frac{T_{\text{chł}}}{T_{\text{grz}}} = \frac{300}{400} = 75\%$, zapominając odjąć go od jedynki!'
      - text: '$50\%$'
        feedback: 'Sprawność $50\%$ wystąpiłaby dopiero przy $T_{\text{grz}} = 600\ \text{K}$ ($327^\circ\text{C}$), a nie przy $400\ \text{K}$.'
      - text: '$25\%$'
        correct: true
    explanation: |
      Przeliczamy na kelwiny: $T_{\text{grz}} = 127 + 273 = 400\ \text{K}$, $T_{\text{chł}} = 27 + 273 = 300\ \text{K}$. Zatem:

      $$
      \eta_C = 1 - \frac{T_{\text{chł}}}{T_{\text{grz}}} = 1 - \frac{300\ \text{K}}{400\ \text{K}} = 0{,}25 = 25\%
      $$
  - question: 'Zamknięty cykl gazu doskonałego na wykresie $p(V)$ (oś pozioma $V$, oś pionowa $p$) przebiega **przeciwnie** do ruchu wskazówek zegara. Jakie urządzenie opisuje ten cykl?'
    options:
      - text: 'Silnik cieplny wykonujący dodatnią pracę użyteczną $W_{\text{uż}} > 0$.'
        feedback: 'W obiegu przeciwnym do wskazówek zegara sprężanie zachodzi przy wyższym ciśnieniu niż rozprężanie, więc praca netto wykonana przez gaz jest ujemna!'
      - text: 'Chłodziarkę (lodówkę) lub pompę ciepła, nad którą w cyklu wykonywana jest dodatnia praca zewnętrzna.'
        correct: true
      - text: 'Silnik Carnota o sprawności $100\%$.'
        feedback: 'Sprawność $100\%$ łamie II zasadę termodynamiki, a obieg przeciwny do wskazówek zegara odpowiada urządzeniu napędzanemu pracą z zewnątrz.'
      - text: 'Przemianę, w której całkowita zmiana energii wewnętrznej w cyklu spełnia $\Delta U_{\text{cykl}} < 0$.'
        feedback: 'W każdym cyklu zamkniętym gaz wraca do stanu początkowego, więc zawsze $\Delta U_{\text{cykl}} = 0$.'
    explanation: |
      Przy obiegu przeciwnym do ruchu wskazówek zegara praca sprężania (górna gałąź) ma większą wartość bezwzględną niż praca rozprężania (dolna gałąź). Całkowita praca sił zewnętrznych w cyklu jest dodatnia ($W_{\text{cykl}} > 0$), co odpowiada pracy chłodziarki lub pompy ciepła.
  - question: 'W izolowanym kalorymetrze pod ciśnieniem normalnym zmieszano ciepłą wodę z lodem o temperaturze poniżej $0^\circ\text{C}$. Obliczono, że $Q_1$ (ogrzanie całego lodu do $0^\circ\text{C}$) wynosi $10\ \text{kJ}$, $Q_2$ (stopienie całego lodu w $0^\circ\text{C}$) wynosi $90\ \text{kJ}$, a maksymalne ciepło oddane przez wodę przy ochłodzeniu do $0^\circ\text{C}$ wynosi $Q_{w,\max} = 55\ \text{kJ}$. Jaka będzie końcowa temperatura układu i jaka część lodu się stopi?'
    options:
      - text: 'Temperatura końcowa będzie dodatnia ($t_k > 0^\circ\text{C}$), a cały lód się stopi.'
        feedback: 'Do stopienia całego lodu potrzeba $Q_1 + Q_2 = 100\ \text{kJ}$, a woda odda maksymalnie $55\ \text{kJ}$.'
      - text: 'Temperatura końcowa będzie ujemna ($t_k < 0^\circ\text{C}$), a część wody zamarznie.'
        feedback: 'Woda odda $55\ \text{kJ}$, co z dużym zapasem przekracza $Q_1 = 10\ \text{kJ}$ potrzebne do ogrzania całego lodu do $0^\circ\text{C}$ – nic nie zamarznie.'
      - text: 'Temperatura końcowa wyniesie dokładnie $0^\circ\text{C}$, a stopi się dokładnie połowa początkowej masy lodu.'
        correct: true
      - text: 'Temperatura końcowa wyniesie dokładnie $0^\circ\text{C}$, a nie stopi się żadna część lodu.'
        feedback: 'Po zużyciu $10\ \text{kJ}$ na ogrzanie lodu zostaje jeszcze $45\ \text{kJ}$ ciepła – to dokładnie połowa z $Q_2 = 90\ \text{kJ}$!'
    explanation: |
      Ponieważ $Q_1 = 10\ \text{kJ} < Q_{w,\max} = 55\ \text{kJ} < Q_1 + Q_2 = 100\ \text{kJ}$, temperatura ustali się w $0^\circ\text{C}$. Na topnienie pozostaje $55 - 10 = 45\ \text{kJ}$, czyli dokładnie $\frac{45}{90} = \frac{1}{2}$ ciepła potrzebnego na stopienie całego lodu.
```

```callout
kind: podsumowanie
title: Podsumowanie warsztatu – przemiany gazowe, cykle i bilans cieplny
text: |
  - **Konwencja $\Delta U = Q + W$** (gdzie $W = -W_{\text{gazu}}$) musi być stosowana jednolicie od pierwszej do ostatniej linijki rozwiązania.
  - **Na boku skośnym wykresu $p(V)$** o ujemnym nachyleniu ciepło może zmienić znak w trakcie przemiany: funkcja $Q(V)$ jest parabolą, a jej wierzchołek $V^*$ rozdziela odcinek poboru ciepła od odcinka oddawania ciepła.
  - **Wykresy $V(T)$ i $p(T)$** przed liczeniem pracy zawsze przeliczamy na układ $p(V)$ za pomocą równania Clapeyrona $pV = nRT$ (z temperaturą wyłącznie w kelwinach!).
  - **Ruchomy tłok bez tarcia** utrzymuje stałe ciśnienie $p = p_0 + \frac{mg}{S}$, zamieniając powolne ogrzewanie w przemianę izobaryczną.
  - **W bilansie cieplnym z lodem** najpierw wyznaczaj progi energetyczne $Q_1$, $Q_2$ i $Q_{w,\max}$, aby bezbłędnie rozpoznać niecałkowite topnienie w $0^\circ\text{C}$.
```
