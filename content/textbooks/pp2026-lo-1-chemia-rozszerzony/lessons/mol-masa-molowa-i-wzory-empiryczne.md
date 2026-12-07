---
title: "Mol, masa molowa, skład procentowy i wyznaczanie wzorów empirycznych i rzeczywistych"
requirements: ["I.1", "I.2", "I.5"]
minutes: 45
status: recenzja
goals:
  - zastosujesz pojęcia mola i stałej Avogadra do przeliczania liczby moli na liczbę atomów, cząsteczek i jonów,
  - obliczysz masę molową związków nieorganicznych, organicznych i hydratów oraz ich skład procentowy masowy,
  - ustalisz wzór empiryczny i rzeczywisty związku chemicznego ze składu procentowego oraz z wyników analizy spalania.
keywords: [mol, stała Avogadra, masa molowa, skład procentowy, wzór empiryczny, wzór rzeczywisty, analiza spalania, hydrat]
---

## Jak policzyć drobiny, których nie da się zobaczyć?

W łyżeczce cukru stołowego znajduje się więcej cząsteczek sacharozy niż ziarenek piasku na wszystkich plażach Ziemi. Żaden chemik nie odmierza reagentów „po jednej cząsteczce” – w laboratorium korzystasz z wagi i mierzysz masę w gramach, ale równania reakcji chemicznych mówią o stosunkach **liczby** atomów, jonów i cząsteczek. Potrzebujesz więc mostu między światem mikroskopowych drobin a makroskopową masą na szalce wagi. Tym mostem jest **mol**.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli chcesz szybko odświeżyć masę cząsteczkową, czytanie wzorów chemicznych lub działania na potęgach dziesiątki, otwórz wybraną kartę.
tabs:
  - label: Masa atomowa i cząsteczkowa
    text: 'Masa cząsteczkowa (masa wzoru) to suma mas atomowych wszystkich atomów występujących we wzorze chemicznym, wyrażona w unitach ($\text{u}$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: Wróć do masy atomowej i cząsteczkowej (zakres podstawowy)
  - label: Indeksy we wzorach
    text: 'Indeks dolny dotyczy symbolu stojącego bezpośrednio przed nim, a indeks za nawiasem mnoży każdy atom w środku nawiasu, np. w $\text{Al}_2(\text{SO}_4)_3$ jest $3 \cdot 4 = 12$ atomów tlenu.'
    link: /lekcja/pp2025-sp-7-chemia/czasteczki-wzory-i-stosunki
    linkLabel: Wróć do czytania wzorów (klasa VII)
  - label: Notacja wykładnicza
    text: 'Liczby rzędu $10^{23}$ zapisujesz w notacji wykładniczej i mnożysz zgodnie z prawem $10^a \cdot 10^b = 10^{a+b}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Wróć do potęg (matematyka LO)
```

## Mol i stała Avogadra

W życiu codziennym zbiory identycznych przedmiotów grupujesz w wygodne pakiety: para to $2$ sztuki, tuzin to $12$, a ryza papieru to $500$ arkuszy. W chemii takim pakietem jest **mol** – podstawowa jednostka liczności materii w układzie SI.

```callout
kind: definicja
title: Mol i stała Avogadra
text: |
  **Mol** ($\text{mol}$) to liczność materii układu zawierającego dokładnie $6{,}02214076 \cdot 10^{23}$ obiektów elementarnych (atomów, cząsteczek, jonów, elektronów lub innych określonych drobin).

  W obliczeniach maturalnych przyjmujesz **stałą Avogadra**:
  $N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$.
```

Liczbę moli $n$ oraz liczbę obiektów elementarnych $N$ łączy prosty związek:

$$
n = \frac{N}{N_A} \qquad \Longleftrightarrow \qquad N = n \cdot N_A
$$

Bardzo ważne jest precyzyjne określenie, **jakie drobiny** liczysz. Zapis „$1\ \text{mol}$ wodoru” jest niejednoznaczny, dopóki nie wskażesz, czy chodzi o atomy $\text{H}$, czy o dwuatomowe cząsteczki $\text{H}_2$. Podobnie w $1\ \text{molu}$ cząsteczek kwasu siarkowego(VI) $\text{H}_2\text{SO}_4$ znajduje się:
- $1\ \text{mol}$ cząsteczek $\text{H}_2\text{SO}_4$ ($6{,}02 \cdot 10^{23}$ cząsteczek),
- $2\ \text{mole}$ atomów wodoru $\text{H}$ ($1{,}204 \cdot 10^{24}$ atomów),
- $1\ \text{mol}$ atomów siarki $\text{S}$ ($6{,}02 \cdot 10^{23}$ atomów),
- $4\ \text{mole}$ atomów tlenu $\text{O}$ ($2{,}408 \cdot 10^{24}$ atomów),
- łącznie $2 + 1 + 4 = 7\ \text{moli}$ atomów ($4{,}214 \cdot 10^{24}$ atomów).

W przypadku związków jonowych, takich jak $\text{CaCl}_2$ czy $\text{Al}_2(\text{SO}_4)_3$, nie istnieją wyodrębnione cząsteczki – mówisz o **jednostkach formalnych** (wzorach empirycznych sieci) oraz o liczbie moli kationów i anionów. W $1\ \text{molu}\ \text{CaCl}_2$ masz $1\ \text{mol}$ kationów $\text{Ca}^{2+}$ i $2\ \text{mole}$ anionów $\text{Cl}^-$, czyli łącznie $3\ \text{mole}$ jonów.

## Masa molowa i most między masą a liczbą drobin

Masy poszczególnych atomów są różne, dlatego $1\ \text{mol}$ atomów węgla waży zupełnie inaczej niż $1\ \text{mol}$ atomów miedzi – tak samo jak tuzin jabłek ma inną masę niż tuzin arbuzów.

```callout
kind: definicja
title: Masa molowa
text: |
  **Masa molowa** $M$ to masa jednego mola określonej substancji (wyrażana najczęściej w $\text{g/mol}$):

  $M = \frac{m}{n} \implies n = \frac{m}{M} \quad \text{oraz} \quad m = n \cdot M$

  Wartość liczbowa masy molowej substancji w $\text{g/mol}$ jest równa jej masie atomowej lub cząsteczkowej wyrażonej w unitach ($\text{u}$).
```

To właśnie dlatego wybór stałej Avogadra jest tak genialny: ponieważ $1\ \text{u} \approx 1{,}6605 \cdot 10^{-24}\ \text{g}$, iloczyn $1\ \text{u} \cdot N_A = 1\ \text{g/mol}$. Jeśli w układzie okresowym odczytasz dla sodu $22{,}99\ \text{u}$ (w zadaniach często zaokrąglane do $23\ \text{u}$), to od razu wiesz, że $M_{\text{Na}} = 23\ \text{g/mol}$.

| Substancja | Wzór | Obliczenie masy molowej $M$ | $M\ [\text{g/mol}]$ |
| :--- | :--- | :--- | :---: |
| Kwas azotowy(V) | $\text{HNO}_3$ | $1 + 14 + 3 \cdot 16$ | $63$ |
| Glukoza | $\text{C}_6\text{H}_{12}\text{O}_6$ | $6 \cdot 12 + 12 \cdot 1 + 6 \cdot 16$ | $180$ |
| Fosforan(V) wapnia | $\text{Ca}_3(\text{PO}_4)_2$ | $3 \cdot 40 + 2 \cdot (31 + 4 \cdot 16)$ | $310$ |
| Siarczan(VI) miedzi(II) – woda (1/5) | $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ | $63{,}5 + 32 + 4 \cdot 16 + 5 \cdot 18$ | $249{,}5$ |

```callout
kind: zapamietaj
title: 'Kropka w hydracie to dodawanie, nie mnożenie!'
text: |
  Zapis $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ oznacza, że na jedną jednostkę formalną soli bezwodnej przypada pięć cząsteczek wody krystalizacyjnej. Obliczając masę molową hydratu, **dodajesz** masę molową soli bezwodnej do masy pięciu moli wody:
  $M = 159{,}5\ \text{g/mol} + 5 \cdot 18\ \text{g/mol} = 249{,}5\ \text{g/mol}$.
```

Łącząc oba podstawowe wzory ($n = \frac{m}{M}$ oraz $n = \frac{N}{N_A}$), swobodnie przechodzisz między masą próbki a liczbą konkretnych atomów lub jonów. Przeanalizuj to na przykładzie.

```derivation
title: 'Przykład 1 – liczba atomów tlenu i liczba jonów w próbce soli'
intro: 'Oblicz, ile atomów tlenu oraz ile łącznie jonów znajduje się w $17{,}1\ \text{g}$ bezwodnego siarczanu(VI) glinu $\text{Al}_2(\text{SO}_4)_3$. Przyjmij $M_{\text{Al}} = 27\ \text{g/mol}$, $M_{\text{S}} = 32\ \text{g/mol}$, $M_{\text{O}} = 16\ \text{g/mol}$ oraz $N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$.'
task: 'm = 17{,}1\ \text{g}\ \text{Al}_2(\text{SO}_4)_3 \;\longrightarrow\; N_{\text{O}} = ?,\;\; N_{\text{jonów}} = ?'
idea: 'Najpierw oblicz masę molową soli i przelicz jej masę na liczbę moli, a potem odczytaj ze wzoru, ile moli atomów tlenu i ile moli jonów przypada na $1\ \text{mol}$ soli.'
steps:
  - eq: 'M_{\text{Al}_2(\text{SO}_4)_3} = 2 \cdot 27\ \text{g/mol} + 3 \cdot (32\ \text{g/mol} + 4 \cdot 16\ \text{g/mol}) = 54\ \text{g/mol} + 288\ \text{g/mol} = 342\ \text{g/mol}'
    op: 'Obliczamy liczbę moli soli $n = \frac{m}{M}$'
  - eq: 'n_{\text{Al}_2(\text{SO}_4)_3} = \frac{17{,}1\ \text{g}}{342\ \text{g/mol}} = 0{,}05\ \text{mol}'
    op: 'Wyznaczamy liczbę moli atomów tlenu'
    why: 'W jednej jednostce formalnej $\text{Al}_2(\text{SO}_4)_3$ znajduje się $3 \cdot 4 = 12$ atomów tlenu, więc $n_{\text{O}} = 12 \cdot n_{\text{soli}}$.'
  - eq: 'n_{\text{O}} = 12 \cdot 0{,}05\ \text{mol} = 0{,}60\ \text{mol}'
    op: 'Mnożymy przez stałą Avogadra $N_A$'
  - eq: 'N_{\text{O}} = 0{,}60\ \text{mol} \cdot 6{,}02 \cdot 10^{23}\ \text{mol}^{-1} = 3{,}612 \cdot 10^{23} \approx 3{,}61 \cdot 10^{23}\ \text{atomów O}'
    op: 'Wyznaczamy łączną liczbę moli jonów'
    why: 'Jednostka formalna $\text{Al}_2(\text{SO}_4)_3$ składa się z $2$ kationów $\text{Al}^{3+}$ oraz $3$ anionów $\text{SO}_4^{2-}$, czyli łącznie z $5$ jonów.'
  - eq: 'n_{\text{jonów}} = 5 \cdot 0{,}05\ \text{mol} = 0{,}25\ \text{mol}'
    op: 'Przeliczamy mole jonów na liczbę jonów'
  - eq: 'N_{\text{jonów}} = 0{,}25\ \text{mol} \cdot 6{,}02 \cdot 10^{23}\ \text{mol}^{-1} = 1{,}505 \cdot 10^{23} \approx 1{,}51 \cdot 10^{23}\ \text{jonów}'
final: 'N_{\text{O}} \approx 3{,}61 \cdot 10^{23}\ \text{atomów O}, \quad N_{\text{jonów}} \approx 1{,}51 \cdot 10^{23}\ \text{jonów}'
```

## Skład procentowy masowy związku

Każdy czysty związek chemiczny ma stały skład ilościowy (prawo stałości składu). Zawartość procentową masową pierwiastka $X$ w związku o wzorze $X_a Y_b \dots$ obliczysz ze wzoru:

$$
\%X = \frac{a \cdot M_X}{M_{\text{związku}}} \cdot 100\%
$$

Sprawdźmy to dla azotanu(V) amonu $\text{NH}_4\text{NO}_3$ (popularnego nawozu azotowego). Najpierw zsumuj wszystkie atomy każdego pierwiastka: we wzorze są **2 atomy azotu**, $4$ atomy wodoru i $3$ atomy tlenu. Jego masa molowa to $M = 2 \cdot 14 + 4 \cdot 1 + 3 \cdot 16 = 80\ \text{g/mol}$. Stąd:

$$
\%\text{N} = \frac{28\ \text{g/mol}}{80\ \text{g/mol}} \cdot 100\% = 35{,}0\%, \qquad \%\text{H} = \frac{4\ \text{g/mol}}{80\ \text{g/mol}} \cdot 100\% = 5{,}0\%, \qquad \%\text{O} = \frac{48\ \text{g/mol}}{80\ \text{g/mol}} \cdot 100\% = 60{,}0\%
$$

Zawsze kontroluj wynik: suma udziałów procentowych wszystkich pierwiastków musi wynosić $100\%$ ($35{,}0\% + 5{,}0\% + 60{,}0\% = 100{,}0\%$).

## Wzór empiryczny a wzór rzeczywisty

W praktyce badawczej często rozwiązujesz problem odwrotny: analizator podaje skład procentowy nieznanej substancji, a Twoim zadaniem jest odtworzenie jej wzoru chemicznego. Musisz wtedy wyraźnie odróżniać dwa pojęcia.

```callout
kind: definicja
title: Wzór empiryczny (elementarny) i wzór rzeczywisty (sumaryczny)
text: |
  - **Wzór empiryczny (elementarny)** podaje najprostszy stosunek liczb całkowitych atomów pierwiastków w związku (np. $\text{CH}_2\text{O}$).
  - **Wzór rzeczywisty (sumaryczny)** podaje dokładną liczbę atomów każdego pierwiastka w jednej cząsteczce związku (np. glukoza $\text{C}_6\text{H}_{12}\text{O}_6$, kwas octowy $\text{C}_2\text{H}_4\text{O}_2$, metanal $\text{CH}_2\text{O}$).

  Wzór rzeczywisty jest całkowitą wielokrotnością wzoru empirycznego:
  $k = \frac{M_{\text{rzecz}}}{M_{\text{emp}}} \in \mathbb{N}_+$.
```

Porównaj na linijce mas trzy związki o tym samym wzorze empirycznym:

```scene
model: chemia/stechiometria-waga
title: 'Linijka mas: ten sam skład procentowy, różne masy molowe'
caption: 'Każdy klocek to jeden atom; jego długość jest proporcjonalna do masy atomowej, a cała linijka – do masy molowej. Przerywane kreski to granice między pierwiastkami, a procenty przy wierszach – udziały masowe. Kliknij wiersz, żeby podświetlić atomy jednego pierwiastka.'
height: 480
start: steps
params: { tryb: masa, procenty: true }
controls:
  - id: zwiazek
    label: Związek
    type: choice
    options: [{ value: CH2O, label: 'CH₂O' }, { value: C2H4O2, label: 'C₂H₄O₂' }, { value: C3H6O3, label: 'C₃H₆O₃' }, { value: C6H12O6, label: 'C₆H₁₂O₆' }, { value: C2H3O2, label: 'C₂H₃O₂' }, { value: C4H6O4, label: 'C₄H₆O₄' }]
  - { id: suma, label: Pokaż wyniki, type: toggle, value: true }
steps:
  - title: Metanal
    text: 'Linijka mas metanalu $\text{CH}_2\text{O}$: klocek węgla ($12$), dwa wąskie klocki wodoru ($1 + 1$) i klocek tlenu ($16$) – razem $M = 30\ \text{g/mol}$. Węgiel to $\frac{12}{30} = 40{,}0\%$ masy, wodór $6{,}7\%$, tlen $53{,}3\%$.'
    state: { zwiazek: CH2O, suma: true }
  - title: Kwas etanowy – dwa razy więcej atomów
    text: 'W $\text{C}_2\text{H}_4\text{O}_2$ każdego atomu jest dwa razy więcej, więc masa molowa też jest dwa razy większa ($60\ \text{g/mol}$). Przerywane granice między pierwiastkami stoją jednak w tych samych miejscach linijki – skład procentowy się nie zmienił.'
    state: { zwiazek: C2H4O2, suma: true }
  - title: Glukoza – sześć razy więcej
    text: 'Glukoza $\text{C}_6\text{H}_{12}\text{O}_6$ ma sześć razy więcej atomów każdego pierwiastka niż $\text{CH}_2\text{O}$: $M = 180\ \text{g/mol} = 6 \cdot 30\ \text{g/mol}$, więc $k = 6$. Udziały masowe – wciąż $40{,}0\%$, $6{,}7\%$ i $53{,}3\%$.'
    state: { zwiazek: C6H12O6, suma: true }
  - title: Skład procentowy to za mało
    text: 'Kwas mlekowy $\text{C}_3\text{H}_6\text{O}_3$ ($k = 3$) ma ten sam skład. Z samych procentów odczytasz więc tylko stosunek atomów, czyli wzór empiryczny $\text{CH}_2\text{O}$. Żeby wskazać jeden z tych związków, potrzebujesz masy molowej: $k = \frac{M_{\text{rzecz}}}{M_{\text{emp}}}$.'
    state: { zwiazek: C3H6O3, suma: true }
  - title: Wzór empiryczny to tylko stosunek
    text: 'W przykładzie 2 poniżej stosunek moli wyjdzie $1 : 1{,}5 : 1$, czyli $2 : 3 : 2$ – wzór empiryczny $\text{C}_2\text{H}_3\text{O}_2$ ($59\ \text{g/mol}$). Cząsteczki o takim wzorze nie ma: to najprostszy stosunek liczb atomów.'
    state: { zwiazek: C2H3O2, suma: true }
  - title: Twoja kolej
    text: 'Wybrany jest $\text{C}_4\text{H}_6\text{O}_4$ ($118\ \text{g/mol}$, jak w przykładzie 2). Przewidź jego skład procentowy i krotność $k$ względem $\text{C}_2\text{H}_3\text{O}_2$, a potem włącz wyniki przełącznikiem pod sceną.'
    state: { zwiazek: C4H6O4, suma: false }
parts:
  - id: linijka
    name: Linijka mas
    text: 'Atomy wzoru ułożone jeden za drugim; długość klocka jest proporcjonalna do masy atomowej. Przerywane kreski dzielą linijkę na części przypadające na poszczególne pierwiastki.'
  - id: sklad
    name: Skład wzoru
    text: 'Liczba atomów każdego pierwiastka razy jego masa atomowa i udział masowy w procentach: $\%X = \frac{a \cdot M_X}{M} \cdot 100\%$.'
  - id: suma
    name: Masa molowa
    text: 'Suma mas wszystkich atomów we wzorze – w unitach ($\text{u}$), liczbowo równa masie molowej w $\text{g/mol}$.'
```

Zauważ, że metanal ($\text{CH}_2\text{O}$), kwas etanowy ($\text{C}_2\text{H}_4\text{O}_2$) i glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$) mają **identyczny** skład procentowy ($40{,}0\%\ \text{C}$, $6{,}7\%\ \text{H}$, $53{,}3\%\ \text{O}$). Sam skład procentowy wystarcza wyłącznie do wyznaczenia wzoru empirycznego; aby znaleźć wzór rzeczywisty, potrzebujesz dodatkowo **masy molowej** związku (lub gęstości jego par).

```callout
kind: wskazowka
title: 'Pułapka ułamków przy dzielaniu przez najmniejszą liczbę moli'
text: |
  Po podzieleniu liczb moli pierwiastków przez najmniejszą wartość nie zaokrąglaj pochopnie liczb typu $1{,}5$, $1{,}33$ czy $1{,}25$ do najbliższej liczby całkowitej! Pomnóż wtedy **wszystkie** wartości przez najmniejszą liczbę naturalną dającą liczby całkowite:
  - końcówka $\approx 0{,}50$ $\longrightarrow$ pomnóż wszystkie przez **$2$**,
  - końcówka $\approx 0{,}33$ lub $0{,}67$ $\longrightarrow$ pomnóż wszystkie przez **$3$**,
  - końcówka $\approx 0{,}25$ lub $0{,}75$ $\longrightarrow$ pomnóż wszystkie przez **$4$**,
  - końcówka $\approx 0{,}20$, $0{,}40$, $0{,}60$ lub $0{,}80$ $\longrightarrow$ pomnóż wszystkie przez **$5$**.
```

Zobacz ten algorytm w działaniu na klasycznym zadaniu maturalnym.

```derivation
title: 'Przykład 2 – wzór empiryczny i rzeczywisty ze składu procentowego'
intro: 'Pewien kwas dikarboksylowy o masie molowej $M = 118\ \text{g/mol}$ zawiera $40{,}68\%$ węgla, $5{,}08\%$ wodoru oraz $54{,}24\%$ tlenu (procenty masowe). Wyznacz wzór empiryczny i rzeczywisty tego kwasu.'
task: '40{,}68\%\ \text{C},\; 5{,}08\%\ \text{H},\; 54{,}24\%\ \text{O},\; M = 118\ \text{g/mol} \;\longrightarrow\; \text{C}_x\text{H}_y\text{O}_z = ?'
idea: 'Przyjmij próbkę o masie $100\ \text{g}$ (wtedy procenty stają się gramami), zamień masy na mole, podziel przez najmniejszą liczbę moli, pozbądź się ułamków i porównaj masę molową wzoru empirycznego z podaną masą molową.'
steps:
  - eq: 'm_{\text{C}} = 40{,}68\ \text{g}, \qquad m_{\text{H}} = 5{,}08\ \text{g}, \qquad m_{\text{O}} = 54{,}24\ \text{g}'
    op: 'Dzielimy masę każdego pierwiastka przez jego masę molową'
  - eq: 'n_{\text{C}} = \frac{40{,}68\ \text{g}}{12\ \text{g/mol}} = 3{,}39\ \text{mol}, \quad n_{\text{H}} = \frac{5{,}08\ \text{g}}{1\ \text{g/mol}} = 5{,}08\ \text{mol}, \quad n_{\text{O}} = \frac{54{,}24\ \text{g}}{16\ \text{g/mol}} = 3{,}39\ \text{mol}'
    op: 'Dzielimy wszystkie liczby moli przez najmniejszą wartość ($3{,}39\ \text{mol}$)'
  - eq: 'n_{\text{C}} : n_{\text{H}} : n_{\text{O}} = \frac{3{,}39}{3{,}39} : \frac{5{,}08}{3{,}39} : \frac{3{,}39}{3{,}39} = 1{,}00 : 1{,}50 : 1{,}00'
    op: 'Mnożymy cały stosunek przez $2$, aby usunąć ułamek $1{,}50$'
    why: 'Wartość $1{,}50$ jest dokładnie połówką – zaokrąglenie jej do $1$ lub $2$ całkowicie zafałszowałoby wzór związku.'
  - eq: 'n_{\text{C}} : n_{\text{H}} : n_{\text{O}} = 2 : 3 : 2 \implies \text{wzór empiryczny: } \text{C}_2\text{H}_3\text{O}_2'
    op: 'Obliczamy masę molową wzoru empirycznego i krotność $k$'
  - eq: 'M_{\text{emp}} = 2 \cdot 12\ \text{g/mol} + 3 \cdot 1\ \text{g/mol} + 2 \cdot 16\ \text{g/mol} = 59\ \text{g/mol}'
    op: 'Dzielimy masę molową rzeczywistą przez empiryczną'
  - eq: 'k = \frac{M_{\text{rzecz}}}{M_{\text{emp}}} = \frac{118\ \text{g/mol}}{59\ \text{g/mol}} = 2 \implies (\text{C}_2\text{H}_3\text{O}_2)_2 = \text{C}_4\text{H}_6\text{O}_4'
final: '\text{wzór empiryczny: } \text{C}_2\text{H}_3\text{O}_2, \quad \text{wzór rzeczywisty: } \text{C}_4\text{H}_6\text{O}_4'
result: 'Szukanym związkiem jest kwas butanodiowy (bursztynowy) o wzorze $\text{C}_4\text{H}_6\text{O}_4$.'
```

## Analiza spalania (masy CO₂ i H₂O)

Skąd laboratoria w ogóle znają skład procentowy związku organicznego? Z **analizy elementarnej (spalania)**. Zważoną próbkę związku $\text{C}_x\text{H}_y\text{O}_z$ spala się całkowicie w strumieniu nadmiaru tlenu $\text{O}_2$. Cały węgiel z próbki przechodzi w $\text{CO}_2$ (pochłaniany w płuczce z zasadą), a cały wodór przechodzi w $\text{H}_2\text{O}$ (pochłanianą w rurce ze środkiem suszącym). Z przyrostu mas absorberów wyznaczasz $m_{\text{CO}_2}$ i $m_{\text{H}_2\text{O}}$.

Kluczowe zależności molowe:
- w $1\ \text{molu}\ \text{CO}_2$ znajduje się dokładnie $1\ \text{mol}$ atomów $\text{C}$, więc $n_{\text{C}} = n_{\text{CO}_2} = \frac{m_{\text{CO}_2}}{44\ \text{g/mol}}$;
- w $1\ \text{molu}\ \text{H}_2\text{O}$ znajdują się **2 mole** atomów $\text{H}$, więc $n_{\text{H}} = 2 \cdot n_{\text{H}_2\text{O}} = 2 \cdot \frac{m_{\text{H}_2\text{O}}}{18\ \text{g/mol}}$;
- **uwaga na tlen!** Tlen w powstałych $\text{CO}_2$ i $\text{H}_2\text{O}$ pochodzi zarówno ze spalanego związku, jak i z tlenu użytego do spalania. Dlatego masę tlenu w badanej próbce wyznaczasz **wyłącznie z bilansu masy próbki**:

$$
m_{\text{O}} = m_{\text{próbki}} - (m_{\text{C}} + m_{\text{H}})
$$

Jeżeli $m_{\text{C}} + m_{\text{H}} = m_{\text{próbki}}$, to badany związek nie zawiera tlenu (jest węglowodorem). Jeśli $m_{\text{C}} + m_{\text{H}} < m_{\text{próbki}}$, brakująca masa przypada na tlen (lub inny wskazany w zadaniu pierwiastek, np. azot).

```derivation
title: 'Przykład 3 – ustalanie wzoru z wyników analizy spalania'
intro: 'W wyniku całkowitego spalenia $4{,}40\ \text{g}$ związku organicznego złożonego z węgla, wodoru i ewentualnie tlenu otrzymano $8{,}80\ \text{g}$ tlenku węgla(IV) oraz $3{,}60\ \text{g}$ wody. Masa molowa tego związku wynosi $88\ \text{g/mol}$. Wyznacz jego wzór empiryczny i rzeczywisty.'
task: 'm_{\text{próbki}} = 4{,}40\ \text{g},\; m_{\text{CO}_2} = 8{,}80\ \text{g},\; m_{\text{H}_2\text{O}} = 3{,}60\ \text{g},\; M = 88\ \text{g/mol}'
idea: 'Z masy $\text{CO}_2$ wyznacz mole i masę węgla, z masy $\text{H}_2\text{O}$ wyznacz mole i masę wodoru, sprawdź z różnicy mas obecność tlenu, a następnie wyznacz najprostszy stosunek molowy i skaluj go do $M = 88\ \text{g/mol}$.'
steps:
  - eq: 'n_{\text{C}} = n_{\text{CO}_2} = \frac{8{,}80\ \text{g}}{44\ \text{g/mol}} = 0{,}20\ \text{mol} \implies m_{\text{C}} = 0{,}20\ \text{mol} \cdot 12\ \text{g/mol} = 2{,}40\ \text{g}'
    op: 'Obliczamy liczbę moli i masę atomów wodoru z masy wody'
    why: 'Jedna cząsteczka $\text{H}_2\text{O}$ zawiera $2$ atomy wodoru, więc liczbę moli wody musisz pomnożyć przez $2$.'
  - eq: 'n_{\text{H}_2\text{O}} = \frac{3{,}60\ \text{g}}{18\ \text{g/mol}} = 0{,}20\ \text{mol} \implies n_{\text{H}} = 2 \cdot 0{,}20\ \text{mol} = 0{,}40\ \text{mol} \implies m_{\text{H}} = 0{,}40\ \text{mol} \cdot 1\ \text{g/mol} = 0{,}40\ \text{g}'
    op: 'Sprawdzamy bilans masy próbki, aby wykryć obecność tlenu'
  - eq: 'm_{\text{O}} = m_{\text{próbki}} - (m_{\text{C}} + m_{\text{H}}) = 4{,}40\ \text{g} - (2{,}40\ \text{g} + 0{,}40\ \text{g}) = 1{,}60\ \text{g}'
    op: 'Przeliczamy masę tlenu w próbce na liczbę moli atomów O'
  - eq: 'n_{\text{O}} = \frac{1{,}60\ \text{g}}{16\ \text{g/mol}} = 0{,}10\ \text{mol}'
    op: 'Dzielimy liczby moli pierwiastków przez najmniejszą ($0{,}10\ \text{mol}$)'
  - eq: 'n_{\text{C}} : n_{\text{H}} : n_{\text{O}} = 0{,}20 : 0{,}40 : 0{,}10 = 2 : 4 : 1 \implies \text{wzór empiryczny: } \text{C}_2\text{H}_4\text{O}'
    op: 'Obliczamy masę molową wzoru empirycznego i wyznaczamy krotność $k$'
  - eq: 'M_{\text{emp}} = 2 \cdot 12 + 4 \cdot 1 + 16 = 44\ \text{g/mol} \implies k = \frac{88\ \text{g/mol}}{44\ \text{g/mol}} = 2'
final: '\text{wzór empiryczny: } \text{C}_2\text{H}_4\text{O}, \quad \text{wzór rzeczywisty: } \text{C}_4\text{H}_8\text{O}_2'
result: 'Wzór $\text{C}_4\text{H}_8\text{O}_2$ odpowiada np. octanowi etylu lub kwasowi butanowemu – analiza elementarna sama w sobie nie rozróżnia izomerów.'
```

Utrwal kolejność kroków w analizie spalania oraz związek między wzorami empirycznymi i rzeczywistymi.

```order
title: Kolejność kroków w wyznaczaniu wzoru z analizy spalania
task: 'Ułóż etapy postępowania dla związku o składzie $\text{C}_x\text{H}_y\text{O}_z$ w logicznej kolejności.'
items:
  - 'Obliczenie $n_{\text{C}}$ i $m_{\text{C}}$ z masy powstałego $\text{CO}_2$ oraz $n_{\text{H}} = 2 n_{\text{H}_2\text{O}}$ i $m_{\text{H}}$ z masy $\text{H}_2\text{O}$.'
  - 'Wyznaczenie masy tlenu $m_{\text{O}} = m_{\text{próbki}} - (m_{\text{C}} + m_{\text{H}})$ i przeliczenie jej na $n_{\text{O}}$.'
  - 'Wyznaczenie najprostszego stosunku całkowitoliczbowego $n_{\text{C}} : n_{\text{H}} : n_{\text{O}}$, czyli wzoru empirycznego.'
  - 'Obliczenie krotności $k = M_{\text{rzecz}} / M_{\text{emp}}$ i zapisanie wzoru rzeczywistego.'
```

```match
title: Połącz wzór rzeczywisty z odpowiadającym mu wzorem empirycznym
pairs:
  - left: '$\text{C}_6\text{H}_{12}\text{O}_6$ (glukoza)'
    right: '$\text{CH}_2\text{O}$'
  - left: '$\text{C}_6\text{H}_6$ (benzen)'
    right: '$\text{CH}$'
  - left: '$\text{P}_4\text{O}_{10}$ (tlenek fosforu(V))'
    right: '$\text{P}_2\text{O}_5$'
  - left: '$\text{C}_4\text{H}_{10}$ (butan)'
    right: '$\text{C}_2\text{H}_5$'
  - left: '$\text{H}_2\text{O}_2$ (nadtlenek wodoru)'
    right: '$\text{HO}$'
```

## Ćwiczenia samodzielne

Spróbuj najpierw rozwiązać poniższe trzy zadania w zeszycie, a dopiero potem odsłaniaj kroki rozwiązania.

```reveal
title: 'Zadanie 1 – ustalanie wzoru hydratu z prażenia'
prompt: 'Próbkę hydratu węglanu sodu $\text{Na}_2\text{CO}_3 \cdot x\text{H}_2\text{O}$ o masie $2{,}86\ \text{g}$ wyprażono do stałej masy, otrzymując $1{,}06\ \text{g}$ bezwodnej soli $\text{Na}_2\text{CO}_3$. Wyznacz wartość $x$ i zapisz wzór hydratu. ($M_{\text{Na}} = 23$, $M_{\text{C}} = 12$, $M_{\text{O}} = 16$, $M_{\text{H}} = 1\ \text{g/mol}$).'
hint: 'Ubytek masy podczas prażenia to masa odparowanej wody krystalizacyjnej. Porównaj liczbę moli wody z liczbą moli soli bezwodnej.'
idea: 'Oblicz masę wody jako różnicę masy hydratu i soli bezwodnej, zamień obie masy na mole i oblicz stosunek $x = n_{\text{H}_2\text{O}} / n_{\text{Na}_2\text{CO}_3}$.'
steps:
  - eq: 'M_{\text{Na}_2\text{CO}_3} = 2 \cdot 23 + 12 + 3 \cdot 16 = 106\ \text{g/mol}, \qquad M_{\text{H}_2\text{O}} = 18\ \text{g/mol}'
    op: 'Obliczamy masę odparowanej wody krystalizacyjnej'
  - eq: 'm_{\text{H}_2\text{O}} = 2{,}86\ \text{g} - 1{,}06\ \text{g} = 1{,}80\ \text{g}'
    op: 'Przeliczamy masy soli bezwodnej i wody na mole'
  - eq: 'n_{\text{Na}_2\text{CO}_3} = \frac{1{,}06\ \text{g}}{106\ \text{g/mol}} = 0{,}010\ \text{mol}, \qquad n_{\text{H}_2\text{O}} = \frac{1{,}80\ \text{g}}{18\ \text{g/mol}} = 0{,}100\ \text{mol}'
    op: 'Wyznaczamy stosunek molowy wody do soli bezwodnej'
  - eq: 'x = \frac{n_{\text{H}_2\text{O}}}{n_{\text{Na}_2\text{CO}_3}} = \frac{0{,}100\ \text{mol}}{0{,}010\ \text{mol}} = 10'
final: '\text{Na}_2\text{CO}_3 \cdot 10\text{H}_2\text{O}'
result: 'Badany związek to dekahydrat węglanu sodu (soda krystaliczna).'
```

```reveal
title: 'Zadanie 2 – wzór tlenku żelaza ze składu procentowego'
prompt: 'Pewien tlenek żelaza zawiera $72{,}41\%$ masowych żelaza i $27{,}59\%$ masowych tlenu. Wyznacz wzór empiryczny tego tlenku ($M_{\text{Fe}} = 56\ \text{g/mol}$, $M_{\text{O}} = 16\ \text{g/mol}$).'
hint: 'Uważaj na ułamek po podzieleniu przez mniejszą liczbę moli – nie zaokrąglaj $1{,}33$ do jedynki!'
idea: 'Dla $100\ \text{g}$ tlenku przelicz masy pierwiastków na mole, podziel przez mniejszą wartość i pomnóż przez $3$, aby uzyskać liczby całkowite.'
steps:
  - eq: 'n_{\text{Fe}} = \frac{72{,}41\ \text{g}}{56\ \text{g/mol}} \approx 1{,}293\ \text{mol}, \qquad n_{\text{O}} = \frac{27{,}59\ \text{g}}{16\ \text{g/mol}} \approx 1{,}724\ \text{mol}'
    op: 'Dzielimy obie liczby przez mniejszą ($1{,}293\ \text{mol}$)'
  - eq: 'n_{\text{Fe}} : n_{\text{O}} = \frac{1{,}293}{1{,}293} : \frac{1{,}724}{1{,}293} = 1{,}00 : 1{,}333 \approx 1 : \frac{4}{3}'
    op: 'Mnożymy obie liczby stosunku przez $3$'
    why: 'Ułamek $1{,}333 \approx \frac{4}{3}$ po pomnożeniu przez $3$ daje dokładnie $4$.'
  - eq: 'n_{\text{Fe}} : n_{\text{O}} = 3 : 4'
final: '\text{Fe}_3\text{O}_4'
result: 'Otrzymany wzór odpowiada magnetytowi – mieszanemu tlenkowi żelaza(II) diżelaza(III).'
```

```reveal
title: 'Zadanie 3 – analiza spalania węglowodoru'
prompt: 'Po całkowitym spaleniu $3{,}90\ \text{g}$ ciekłego związku organicznego otrzymano $13{,}20\ \text{g}$ $\text{CO}_2$ i $2{,}70\ \text{g}$ $\text{H}_2\text{O}$. Sprawdź, czy związek zawiera tlen, oraz wyznacz jego wzór rzeczywisty, wiedząc, że jego masa molowa wynosi $78\ \text{g/mol}$.'
hint: 'Policz sumę $m_{\text{C}} + m_{\text{H}}$ i porównaj ją z masą spalonej próbki ($3{,}90\ \text{g}$).'
idea: 'Wyznacz liczbę moli i masy C oraz H z mas produktów spalania; ponieważ ich suma równa się $3{,}90\ \text{g}$, związek nie zawiera tlenu i pozostaje przeskalować wzór empiryczny do $M = 78\ \text{g/mol}$.'
steps:
  - eq: 'n_{\text{C}} = \frac{13{,}20\ \text{g}}{44\ \text{g/mol}} = 0{,}30\ \text{mol} \implies m_{\text{C}} = 0{,}30\ \text{mol} \cdot 12\ \text{g/mol} = 3{,}60\ \text{g}'
    op: 'Wyznaczamy mole i masę atomów wodoru'
  - eq: 'n_{\text{H}_2\text{O}} = \frac{2{,}70\ \text{g}}{18\ \text{g/mol}} = 0{,}15\ \text{mol} \implies n_{\text{H}} = 2 \cdot 0{,}15\ \text{mol} = 0{,}30\ \text{mol} \implies m_{\text{H}} = 0{,}30\ \text{g}'
    op: 'Sprawdzamy obecność tlenu'
  - eq: 'm_{\text{C}} + m_{\text{H}} = 3{,}60\ \text{g} + 0{,}30\ \text{g} = 3{,}90\ \text{g} = m_{\text{próbki}} \implies m_{\text{O}} = 0\ \text{g}'
    op: 'Ustalamy wzór empiryczny i krotność $k$'
  - eq: 'n_{\text{C}} : n_{\text{H}} = 0{,}30 : 0{,}30 = 1 : 1 \implies \text{CH} \quad (M_{\text{emp}} = 13\ \text{g/mol})'
    op: 'Obliczamy krotność $k = M_{\text{rzecz}} / M_{\text{emp}}$'
  - eq: 'k = \frac{78\ \text{g/mol}}{13\ \text{g/mol}} = 6 \implies (\text{CH})_6 = \text{C}_6\text{H}_6'
final: '\text{C}_6\text{H}_6'
result: 'Związek nie zawiera tlenu – jest to benzen ($\text{C}_6\text{H}_6$).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – mol, masa molowa i wzory chemiczne'
questions:
  - question: 'Ile łącznie atomów znajduje się w $0{,}25\ \text{mola}$ cząsteczek kwasu fosforowego(V) $\text{H}_3\text{PO}_4$? ($N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$)'
    options:
      - text: '$1{,}505 \cdot 10^{23}$'
        feedback: 'To liczba cząsteczek $\text{H}_3\text{PO}_4$, a pytanie dotyczy łącznej liczby atomów ($8$ atomów w jednej cząsteczce).'
      - text: '$6{,}02 \cdot 10^{23}$'
        feedback: 'Tyle jest samych atomów tlenu ($4 \cdot 0{,}25 = 1\ \text{mol}$), ale w cząsteczce są jeszcze atomy H i P.'
      - text: '$1{,}204 \cdot 10^{24}$'
        correct: true
      - text: '$4{,}816 \cdot 10^{24}$'
        feedback: 'To liczba atomów w całym $1\ \text{molu}$ kwasu, a w zadaniu mamy $0{,}25\ \text{mola}$.'
    explanation: 'Jedna cząsteczka $\text{H}_3\text{PO}_4$ zawiera $3 + 1 + 4 = 8$ atomów. W $0{,}25\ \text{mola}$ cząsteczek są więc $0{,}25 \cdot 8 = 2{,}0\ \text{mole}$ atomów, czyli $2{,}0 \cdot 6{,}02 \cdot 10^{23} = 1{,}204 \cdot 10^{24}$ atomów.'
  - question: 'Masa molowa hydratu $\text{MgSO}_4 \cdot 7\text{H}_2\text{O}$ wynosi ($M_{\text{Mg}} = 24$, $M_{\text{S}} = 32$, $M_{\text{O}} = 16$, $M_{\text{H}} = 1\ \text{g/mol}$):'
    options:
      - text: '$120\ \text{g/mol}$'
        feedback: 'To masa molowa samej soli bezwodnej $\text{MgSO}_4$, bez $7$ moli wody krystalizacyjnej.'
      - text: '$138\ \text{g/mol}$'
        feedback: 'Dodano masę tylko jednej cząsteczki wody zamiast siedmiu.'
      - text: '$246\ \text{g/mol}$'
        correct: true
      - text: '$15\,120\ \text{g/mol}$'
        feedback: 'Kropka w hydracie oznacza dodawanie mas molowych, a nie ich mnożenie!'
    explanation: '$M_{\text{MgSO}_4} = 24 + 32 + 64 = 120\ \text{g/mol}$, a $7 \cdot M_{\text{H}_2\text{O}} = 7 \cdot 18 = 126\ \text{g/mol}$. Łącznie $120 + 126 = 246\ \text{g/mol}$.'
  - question: 'Która z poniższych par związków ma ten sam wzór empiryczny i identyczny skład procentowy masowy?'
    options:
      - text: '$\text{CO}$ i $\text{CO}_2$'
        feedback: 'Stosunki $\text{C}:\text{O}$ wynoszą $1:1$ oraz $1:2$, więc skład procentowy jest różny.'
      - text: '$\text{C}_2\text{H}_4$ i $\text{C}_3\text{H}_6$'
        correct: true
      - text: '$\text{C}_2\text{H}_6$ i $\text{C}_3\text{H}_8$'
        feedback: 'Wzory empiryczne to odpowiednio $\text{CH}_3$ oraz $\text{C}_3\text{H}_8$ – nie są takie same.'
      - text: '$\text{NO}_2$ i $\text{N}_2\text{O}_5$'
        feedback: 'Stosunki $\text{N}:\text{O}$ wynoszą $1:2$ oraz $2:5$.'
    explanation: 'Zarówno eten ($\text{C}_2\text{H}_4$), jak i propen ($\text{C}_3\text{H}_6$) redukują się do tego samego wzoru empirycznego $\text{CH}_2$, dlatego mają identyczny skład procentowy.'
  - question: 'W analizie spalania $3{,}00\ \text{g}$ pewnego związku organicznego powstało $4{,}40\ \text{g}$ $\text{CO}_2$ i $1{,}80\ \text{g}$ $\text{H}_2\text{O}$. Jaką masę tlenu zawierała spalona próbka?'
    options:
      - text: '$0\ \text{g}$ (związek jest węglowodorem)'
        feedback: 'Policz sumę $m_{\text{C}} + m_{\text{H}}$: wynosi $1{,}20 + 0{,}20 = 1{,}40\ \text{g}$, czyli znacznie mniej niż $3{,}00\ \text{g}$.'
      - text: '$1{,}60\ \text{g}$'
        correct: true
      - text: '$4{,}80\ \text{g}$'
        feedback: 'To łączna masa tlenu w produktach $\text{CO}_2$ i $\text{H}_2\text{O}$, ale większość tego tlenu pochodziła z $\text{O}_2$ użytego do spalania.'
      - text: '$1{,}40\ \text{g}$'
        feedback: '$1{,}40\ \text{g}$ to łączna masa węgla i wodoru w próbce, nie tlenu.'
    explanation: 'Z $4{,}40\ \text{g}\ \text{CO}_2$ ($0{,}10\ \text{mol}$) pochodzi $1{,}20\ \text{g}\ \text{C}$, a z $1{,}80\ \text{g}\ \text{H}_2\text{O}$ ($0{,}10\ \text{mol}$) pochodzi $0{,}20\ \text{mol}\ \text{H}$, czyli $0{,}20\ \text{g}\ \text{H}$. Masa tlenu w próbce to $3{,}00 - (1{,}20 + 0{,}20) = 1{,}60\ \text{g}$.'
  - question: 'Stosunek molowy pierwiastków w tlenku pewnego pierwiastka $E$ wyszedł $n_E : n_{\text{O}} = 1{,}00 : 1{,}25$. Jaki jest wzór empiryczny tego tlenku?'
    options:
      - text: '$E\text{O}$'
        feedback: 'Nie wolno zaokrąglać $1{,}25$ w dół do $1$.'
      - text: '$E_2\text{O}_3$'
        feedback: 'Stosunek $2:3$ to $1 : 1{,}50$, a nie $1 : 1{,}25$.'
      - text: '$E_4\text{O}_5$'
        correct: true
      - text: '$E_5\text{O}_4$'
        feedback: 'Odwrotna kolejność – tlenu jest więcej niż pierwiastka $E$.'
    explanation: 'Ponieważ $1{,}25 = \frac{5}{4}$, mnożysz obie liczby stosunku przez $4$: $(1 \cdot 4) : (1{,}25 \cdot 4) = 4 : 5$, co daje wzór $E_4\text{O}_5$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - **Mol** liczy dokładnie $N_A = 6{,}02 \cdot 10^{23}$ wskazanych obiektów elementarnych; zawsze precyzuj, czy liczysz cząsteczki, atomy, czy jony ($n = \frac{N}{N_A}$).
  - **Masa molowa** $M = \frac{m}{n}$ $[\text{g/mol}]$ jest liczbowo równa masie wzoru w unitach ($\text{u}$); w hydratach dodajesz masę wody krystalizacyjnej do masy soli bezwodnej.
  - **Wzór empiryczny** wyznaczasz ze stosunku molowego pierwiastków (ułamki typu $1{,}5$, $1{,}33$, $1{,}25$ mnożysz przez $2$, $3$ lub $4$), a **wzór rzeczywisty** znajdujesz z ilorazu $k = \frac{M_{\text{rzecz}}}{M_{\text{emp}}}$.
  - W **analizie spalania** pamiętaj o mnożniku $2$ dla wodoru ($n_{\text{H}} = 2 n_{\text{H}_2\text{O}}$) i zawsze obliczaj masę tlenu w próbce z różnicy $m_{\text{O}} = m_{\text{próbki}} - (m_{\text{C}} + m_{\text{H}})$.
```
