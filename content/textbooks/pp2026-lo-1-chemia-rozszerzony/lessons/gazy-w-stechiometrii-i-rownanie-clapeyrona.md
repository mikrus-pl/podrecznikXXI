---
title: "Gazy w stechiometrii: objętość molowa, gęstość gazu i równanie Clapeyrona pV = nRT"
requirements: ["I.6", "I.7", "I.8"]
minutes: 50
status: recenzja
goals:
  - zastosujesz prawo Avogadra i objętość molową gazów $V_m = 22{,}4\ \text{dm}^3/\text{mol}$ w obliczeniach w warunkach normalnych,
  - wyznaczysz gęstość bezwzględną i względną gazów oraz skład procentowy objętościowy mieszanin gazowych,
  - zastosujesz równanie Clapeyrona $pV = nRT$ (w tym postać $M = \frac{\rho R T}{p}$) w obliczeniach w dowolnych warunkach ciśnienia i temperatury.
keywords: [prawo Avogadra, objętość molowa, warunki normalne, gęstość względna gazu, równanie Clapeyrona, stała gazowa, mieszanina gazowa]
---

## Dlaczego 1 mol lekkiego wodoru i 1 mol ciężkiego chloru zajmują tę samą objętość?

Cząsteczka chloru ($\text{Cl}_2$) jest ponad $35$ razy cięższa od cząsteczki wodoru ($\text{H}_2$), ale w balonie w tych samych warunkach ciśnienia i temperatury $1\ \text{mol}$ chloru zajmuje dokładnie tyle samo miejsca co $1\ \text{mol}$ wodoru. Dzieje się tak dlatego, że w gazie odległości między cząsteczkami są gigantyczne w porównaniu z rozmiarami samych cząsteczek – o objętości decyduje niemal wyłącznie **liczba cząsteczek**, ich energia kinetyczna (temperatura) oraz ciśnienie zewnętrzne. Ta niezwykła własność gazów sprawia, że objętość staje się w chemii bezpośrednią miarą liczby moli.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli chcesz odświeżyć bilansowanie równań, pojęcie gęstości lub stechiometrię molową, zajrzyj do wybranych kart.
tabs:
  - label: Gęstość substancji
    text: 'Gęstość to stosunek masy do objętości: $\rho = \frac{m}{V}$. Dla gazów wyraża się ją zwykle w $\text{g/dm}^3$ (rzadziej w $\text{kg/m}^3$, przy czym $1\ \text{g/dm}^3 = 1\ \text{kg/m}^3$).'
    link: /lekcja/pp2025-sp-7-chemia/masa-objetosc-gestosc
    linkLabel: Wróć do gęstości (klasa VII)
  - label: Bilansowanie równań
    text: 'Współczynniki stechiometryczne przed wzorami określają stosunek liczby drobin – a dla gazów w stałych $(p, T)$ także stosunek ich objętości.'
    link: /lekcja/pp2025-sp-7-chemia/bilansowanie-rownan-chemicznych
    linkLabel: Wróć do bilansowania równań (klasa VII)
  - label: Mol i stechiometria
    text: 'Liczbę moli $n$ obliczysz zarówno z masy ($n = m/M$), jak i z objętości gazu.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: Wróć do obliczeń stechiometrycznych (zakres podstawowy)
```

## Prawo Avogadra i objętość molowa gazów (Vₘ)

```callout
kind: definicja
title: Prawo Avogadra i warunki normalne
text: |
  **Prawo Avogadra**: w jednakowych warunkach ciśnienia i temperatury równe objętości różnych gazów (traktowanych jako gazy doskonałe) zawierają taką samą liczbę cząsteczek (czyli taką samą liczbę moli).

  W **warunkach normalnych** ($T = 273{,}15\ \text{K}$, czyli $0\,^\circ\text{C}$, oraz $p = 1013{,}25\ \text{hPa} \approx 1013\ \text{hPa}$) $1\ \text{mol}$ dowolnego gazu zajmuje **objętość molową**:
  $V_m = 22{,}4\ \text{dm}^3/\text{mol}$.
```

W warunkach normalnych liczbę moli gazu i jego objętość łączy zależność:

$$
n = \frac{V}{V_m} = \frac{V}{22{,}4\ \text{dm}^3/\text{mol}} \qquad \Longleftrightarrow \qquad V = n \cdot 22{,}4\ \text{dm}^3/\text{mol}
$$

```callout
kind: uwaga
title: 'Pułapka maturalna: 22,4 dm³/mol dotyczy WYŁĄCZNIE gazów w warunkach normalnych!'
text: |
  Nigdy nie podstawiaj $V_m = 22{,}4\ \text{dm}^3/\text{mol}$ dla **cieczy** (np. ciekłej wody w $0\,^\circ\text{C}$, która ma objętość molową $0{,}018\ \text{dm}^3/\text{mol}$, ponad tysiąc razy mniejszą!) ani dla **ciał stałych**. Jeśli gaz znajduje się w temperaturze pokojowej (np. $20\,^\circ\text{C}$) lub pod innym ciśnieniem niż $1013\ \text{hPa}$, zamiast $22{,}4\ \text{dm}^3/\text{mol}$ używasz **równania Clapeyrona**.
```

Z prawa Avogadra wynika potężne uproszczenie w stechiometrii reakcji gazowych: jeśli objętości wszystkich reagentów gazowych mierzone są w **tych samych warunkach** $p$ i $T$, to stosunek objętości gazów jest równy stosunkowi ich współczynników stechiometrycznych! Na przykład dla syntezy pary wodnej:

$$
2\,\text{H}_2\text{(g)} + \text{O}_2\text{(g)} \longrightarrow 2\,\text{H}_2\text{O(g)}
$$

$2\ \text{dm}^3$ wodoru reagują dokładnie z $1\ \text{dm}^3$ tlenu, dając $2\ \text{dm}^3$ pary wodnej (w tej samej temperaturze powyżej $100\,^\circ\text{C}$ i pod tym samym ciśnieniem). Zauważ, że łączna objętość gazów zmalała z $3\ \text{dm}^3$ do $2\ \text{dm}^3$, mimo że masa została ściśle zachowana! Zobacz na scenie poniżej, jak bilans liczby drobin w tej reakcji bezpośrednio przekłada się na stosunek objętości gazów.

```scene
model: chemia/gaz-clapeyron-lab
title: 'Prawo Avogadra: objętości gazów w syntezie pary wodnej'
caption: 'Trzy naczynia z ruchomymi tłokami w tych samych p i T. W każdym dm³ gazu jest tyle samo cząsteczek – na rysunku umownie dwie (w rzeczywistości w 1 dm³ gazu w warunkach normalnych jest ok. 2,7 · 10²² cząsteczek). Zmień objętości substratów albo przełącz stan przed i po reakcji.'
height: 480
params: { widok: reakcja }
controls:
  - id: etap
    label: Stan
    type: choice
    options: [{ value: 0, label: przed reakcją }, { value: 1, label: po reakcji }]
  - { id: vH2, label: 'Objętość wodoru', type: slider, min: 1, max: 6, step: 1, value: 2, unit: 'dm³' }
  - { id: vO2, label: 'Objętość tlenu', type: slider, min: 1, max: 4, step: 1, value: 1, unit: 'dm³' }
steps:
  - title: W każdym dm³ tyle samo cząsteczek
    text: 'W tych samych $p$ i $T$ w każdym decymetrze sześciennym wodoru i tlenu jest tyle samo cząsteczek (na rysunku po dwie), choć cząsteczka $\text{O}_2$ jest $16$ razy cięższa od cząsteczki $\text{H}_2$. To prawo Avogadra: objętość gazu mierzy liczbę jego cząsteczek.'
    state: { etap: 0, vH2: 2, vO2: 1 }
  - title: Współczynniki to stosunek objętości
    text: 'Równanie mówi: $2$ cząsteczki $\text{H}_2$ na $1$ cząsteczkę $\text{O}_2$. Skoro liczba cząsteczek rośnie razem z objętością, to $2\ \text{dm}^3$ wodoru reagują dokładnie z $1\ \text{dm}^3$ tlenu.'
    state: { etap: 0, vH2: 2, vO2: 1 }
  - title: 'Po reakcji: z 3 objętości robią się 2'
    text: 'Z $6$ cząsteczek substratów powstają $4$ cząsteczki pary wodnej, a każda z nich ma trzy atomy. Objętość gazów maleje z $3\ \text{dm}^3$ do $2\ \text{dm}^3$, choć liczba atomów – a więc i masa – się nie zmienia.'
    state: { etap: 1, vH2: 2, vO2: 1 }
  - title: Niedomiar policzony na objętościach
    text: 'Teraz $2\ \text{dm}^3$ wodoru i $2\ \text{dm}^3$ tlenu. Dla gazów w tych samych $p$ i $T$ test niedomiaru robisz wprost na objętościach: $\frac{V_{\text{H}_2}}{2} = 1$, a $\frac{V_{\text{O}_2}}{1} = 2$. Wodór jest w niedomiarze, więc po reakcji zostaje $1\ \text{dm}^3$ tlenu.'
    state: { etap: 1, vH2: 2, vO2: 2 }
  - title: Twoja kolej
    text: 'Zmieszano $3\ \text{dm}^3$ wodoru i $2\ \text{dm}^3$ tlenu. Policz $\frac{V}{\nu}$ dla obu gazów i przewidź objętość mieszaniny po reakcji. Sprawdź, przełączając stan na „po reakcji”.'
    state: { etap: 0, vH2: 3, vO2: 2 }
parts:
  - id: wodor
    name: Wodór
    text: 'Naczynie z wodorem; podziałka co $1\ \text{dm}^3$. Na każdy decymetr sześcienny przypada tyle samo cząsteczek co w tlenie.'
  - id: tlen
    name: Tlen
    text: 'Naczynie z tlenem w tych samych $p$ i $T$. Cząsteczki $\text{O}_2$ są cięższe, ale zajmują tyle samo miejsca na jedną cząsteczkę.'
  - id: produkty
    name: Mieszanina po reakcji
    text: 'Para wodna i ewentualny nadmiar substratu. Objętość gazów po reakcji wynika z liczby powstałych cząsteczek, nie z masy.'
  - id: bilans
    name: Bilans
    text: 'Objętości przed i po reakcji, liczba cząsteczek i liczba atomów każdego pierwiastka – atomy się zgadzają, objętość gazów może się zmienić.'
```

## Gęstość gazu, gęstość względna i skład mieszanin gazowych

Ponieważ $1\ \text{mol}$ gazu w warunkach normalnych ma masę równą masie molowej $M$ oraz objętość $V_m = 22{,}4\ \text{dm}^3$, jego **gęstość w warunkach normalnych** wynosi:

$$
\rho_{\text{w.n.}} = \frac{M}{V_m} = \frac{M}{22{,}4\ \text{dm}^3/\text{mol}}
$$

Z tej samej proporcjonalności wynika definicja **gęstości względnej** gazu $1$ względem gazu $2$ (mierzonych w **dowolnych, lecz identycznych** warunkach $p$ i $T$):

$$
d_{1/2} = \frac{\rho_1}{\rho_2} = \frac{M_1}{M_2}
$$

To bardzo szybkie narzędzie do wyznaczania masy molowej nieznanego gazu:
- jeśli gęstość gazu względem wodoru ($M_{\text{H}_2} = 2\ \text{g/mol}$) wynosi $d_{\text{H}_2}$, to $M = 2 \cdot d_{\text{H}_2}$;
- jeśli gaz jest porównywany z powietrzem (dla którego przyjmuje się średnią masę molową $\overline{M}_{\text{pow}} \approx 29\ \text{g/mol}$), to gazy o $M < 29\ \text{g/mol}$ ($\text{H}_2$, $\text{He}$, $\text{CH}_4$, $\text{NH}_3$, $\text{N}_2$, $\text{CO}$) są lżejsze od powietrza, a gazy o $M > 29\ \text{g/mol}$ ($\text{O}_2$, $\text{CO}_2$, $\text{SO}_2$, $\text{Cl}_2$) – cięższe od powietrza.

### Średnia masa molowa mieszaniny gazów

Dla mieszaniny dwóch gazów o masach molowych $M_1, M_2$ i udziałach molowych $x_1, x_2$ ($x_1 + x_2 = 1$) **średnia masa molowa** wynosi:

$$
\overline{M} = x_1 M_1 + x_2 M_2 = \frac{\%V_1}{100\%} M_1 + \frac{\%V_2}{100\%} M_2
$$

Zgodnie z prawem Avogadra w mieszaninie gazów **udział objętościowy jest zawsze równy udziałowi molowemu** ($\%V_i = \%n_i$), ale z reguły różni się od udziału masowego ($\%m_i$).

```derivation
title: 'Przykład 1 – wyznaczanie składu procentowego objętościowego mieszaniny gazów'
intro: 'Mieszanina metanu ($\text{CH}_4$, $M_1 = 16\ \text{g/mol}$) i etanu ($\text{C}_2\text{H}_6$, $M_2 = 30\ \text{g/mol}$) ma gęstość względną względem wodoru ($M_{\text{H}_2} = 2\ \text{g/mol}$) równą $d = 10{,}1$. Oblicz skład procentowy objętościowy tej mieszaniny.'
task: 'd_{\text{miesz}/\text{H}_2} = 10{,}1 \;\longrightarrow\; \%V_{\text{CH}_4} = ?,\; \%V_{\text{C}_2\text{H}_6} = ?'
idea: 'Wyznacz średnią masę molową mieszaniny z gęstości względnej względem wodoru, a potem ułóż równanie z jedną niewiadomą $x$ oznaczającą ułamek objętościowy (molowy) metanu.'
steps:
  - eq: '\overline{M} = d_{\text{miesz}/\text{H}_2} \cdot M_{\text{H}_2} = 10{,}1 \cdot 2\ \text{g/mol} = 20{,}2\ \text{g/mol}'
    op: 'Oznaczamy ułamek objętościowy (molowy) $\text{CH}_4$ jako $x$, a $\text{C}_2\text{H}_6$ jako $1 - x$'
    why: 'Dla gazów doskonałych udział objętościowy jest równy udziałowi molowemu, a suma ułamków wszystkich składników wynosi $1$.'
  - eq: '16x + 30(1 - x) = 20{,}2'
    op: 'Rozwiązujemy równanie liniowe względem $x$'
  - eq: '16x + 30 - 30x = 20{,}2 \implies -14x = -9{,}8'
    op: 'Dzielimy obie strony przez $-14$'
  - eq: 'x = \frac{9{,}8}{14} = 0{,}70 = 70\%\ \text{obj.}\ \text{CH}_4'
    op: 'Obliczamy udział drugiego składnika'
  - eq: '1 - x = 1 - 0{,}70 = 0{,}30 = 30\%\ \text{obj.}\ \text{C}_2\text{H}_6'
final: '\%V_{\text{CH}_4} = 70\%, \quad \%V_{\text{C}_2\text{H}_6} = 30\%'
result: 'Dla porównania: udział masowy metanu w tej samej mieszaninie wynosi $\frac{0{,}70 \cdot 16}{20{,}2} \cdot 100\% \approx 55{,}4\%$ – pamiętaj, aby nigdy nie mylić procentów objętościowych z masowymi!'
```

## Równanie Clapeyrona (pV = nRT) – dowolne warunki p i T

W laboratorium i w przemyśle gazy rzadko znajdują się w $0\,^\circ\text{C}$ i $1013\ \text{hPa}$. Aby obliczyć liczbę moli, objętość, ciśnienie lub temperaturę gazu w **dowolnych** warunkach, stosujesz **równanie stanu gazu doskonałego (równanie Clapeyrona)**:

$$
pV = nRT
$$

gdzie:
- $p$ – ciśnienie gazu,
- $V$ – objętość gazu,
- $n$ – liczba moli gazu ($n = \frac{m}{M}$),
- $T$ – temperatura bezwzględna w **kelwinach** ($T[\text{K}] = t[^\circ\text{C}] + 273{,}15$; w wielu zadaniach maturalnych dopuszcza się $+273$),
- $R$ – uniwersalna stała gazowa.

| Układ jednostek | Ciśnienie $p$ | Objętość $V$ | Wartość stałej gazowej $R$ |
| :--- | :---: | :---: | :---: |
| **Laboratoryjny (CKE)** | $\text{hPa}$ | $\text{dm}^3$ | $83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$ |
| **Kilopaskalowy** | $\text{kPa}$ | $\text{dm}^3$ | $8{,}31\ \frac{\text{kPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$ |
| **Podstawowy SI** | $\text{Pa}$ | $\text{m}^3$ | $8{,}31\ \frac{\text{J}}{\text{mol}\cdot\text{K}}$ |

Zanim zaczniesz liczyć, zobacz, jak każda z wielkości w równaniu przesuwa tłok w cylindrze z gazem:

```scene
model: chemia/gaz-clapeyron-lab
title: 'Gaz w cylindrze z tłokiem: równanie Clapeyrona na żywo'
caption: 'Ciśnienie gazu równoważy nacisk obciążonego tłoka (więcej odważników – większe p). Położenie tłoka to objętość V = nRT/p, liczona z R = 83,1 hPa·dm³/(mol·K). Cząsteczek na rysunku jest umownie 15 na 1 mol, a strzałki pokazują ich średnią prędkość.'
height: 500
params: { widok: cylinder }
controls:
  - id: gaz
    label: Gaz
    type: choice
    options: [{ value: H2, label: 'H₂' }, { value: O2, label: 'O₂' }, { value: Cl2, label: 'Cl₂' }, { value: CO2, label: 'CO₂' }, { value: C4H10, label: 'C₄H₁₀' }]
  - { id: n, label: Liczba moli n, type: slider, min: 0.05, max: 1, step: 0.01, value: 1, unit: mol }
  - { id: T, label: Temperatura T, type: slider, min: 200, max: 600, step: 1, value: 273, unit: K }
  - { id: p, label: Ciśnienie p, type: slider, min: 500, max: 2000, step: 1, value: 1013, unit: hPa }
steps:
  - title: 'Warunki normalne: 22,4 dm³'
    text: '$1\ \text{mol}$ wodoru w $273\ \text{K}$ ($0\,^\circ\text{C}$) pod ciśnieniem $1013\ \text{hPa}$ zajmuje $22{,}4\ \text{dm}^3$. Na dole scena liczy $V = \frac{nRT}{p}$ na tych samych liczbach.'
    state: { gaz: H2, n: 1, T: 273, p: 1013 }
  - title: Chlor zajmuje tyle samo miejsca
    text: 'Zamień wodór na chlor. Tłok stoi w tym samym miejscu, choć gaz waży $71\ \text{g}$ zamiast $2\ \text{g}$. Ciężkie cząsteczki $\text{Cl}_2$ poruszają się wolniej (krótsze strzałki): uderzają w tłok rzadziej, ale każde uderzenie jest silniejsze. W tej samej temperaturze wychodzi na to samo – o objętości decyduje liczba cząsteczek.'
    state: { gaz: Cl2, n: 1, T: 273, p: 1013 }
  - title: Ta sama objętość, inna gęstość
    text: 'Masa wzrosła, objętość nie – więc gęstość chloru ($3{,}17\ \text{g/dm}^3$) jest $35{,}5$ razy większa niż wodoru ($0{,}089\ \text{g/dm}^3$). To ten sam stosunek co mas molowych: $d = \frac{M_1}{M_2} = \frac{71}{2}$.'
    focus: odczyty
    state: { gaz: Cl2, n: 1, T: 273, p: 1013 }
  - title: 'Cieplej – tłok idzie w górę'
    text: 'W $27\,^\circ\text{C}$ ($300\ \text{K}$) pod ciśnieniem $1000\ \text{hPa}$ ten sam mol zajmuje $24{,}9\ \text{dm}^3$. Szybsze cząsteczki mocniej naciskają na tłok, więc tłok się podnosi, aż rzadszy gaz znów zrównoważy obciążenie. Objętość molowa nie jest już równa $22{,}4\ \text{dm}^3/\text{mol}$.'
    state: { gaz: H2, n: 1, T: 300, p: 1000 }
  - title: Mniej moli – mniejsza objętość
    text: 'Dla $0{,}18\ \text{mol}$ wodoru (jak w przykładzie 3 poniżej) tłok opada do $4{,}49\ \text{dm}^3$ – objętość jest wprost proporcjonalna do liczby moli. W warunkach normalnych ta sama porcja gazu zajęłaby tylko $4{,}03\ \text{dm}^3$.'
    state: { gaz: H2, n: 0.18, T: 300, p: 1000 }
  - title: Masa molowa z gęstości
    text: 'Butan w $300\ \text{K}$ i pod ciśnieniem $1000\ \text{hPa}$ ma gęstość $2{,}33\ \text{g/dm}^3$. Rachunek da się odwrócić: z gęstości gazu wyznaczysz jego masę molową, $M = \frac{\rho R T}{p}$ – tak działa przykład 2.'
    focus: odczyty
    state: { gaz: C4H10, n: 1, T: 300, p: 1000 }
  - title: Twoja kolej
    text: 'Zmieniaj tylko liczbę moli $n$ przy stałych $T$ i $p$. Co dzieje się z objętością $V$, a co z objętością molową $V_m = \frac{V}{n}$? Potem sprawdź, czy $V_m$ zależy od rodzaju gazu.'
    state: { gaz: O2, n: 0.5, T: 273, p: 1013 }
parts:
  - id: cylinder
    name: Cylinder z podziałką
    text: 'Podziałka w $\text{dm}^3$; objętość gazu to przestrzeń pod tłokiem.'
  - id: tlok
    name: Tłok z odważnikami
    text: 'Tłok przesuwa się, aż ciśnienie gazu zrówna się z ciśnieniem, które wywiera obciążony tłok. Więcej odważników – większe $p$.'
  - id: czasteczki
    name: Cząsteczki gazu
    text: 'Liczba cząsteczek rośnie z liczbą moli. Strzałki: średnia prędkość $\sqrt{3RT/M}$ – rośnie z temperaturą i maleje z masą molową.'
  - id: termometr
    name: Termometr
    text: 'Temperatura bezwzględna $T$ w kelwinach: $T = t + 273$.'
  - id: manometr
    name: Manometr
    text: 'Ciśnienie gazu w cylindrze (skala do $2000\ \text{hPa}$).'
  - id: odczyty
    name: Odczyty
    text: 'Liczba moli, temperatura, ciśnienie, objętość, masa $m = nM$, gęstość $\rho = \frac{pM}{RT}$ i objętość molowa $V_m = \frac{V}{n}$.'
  - id: rownanie
    name: Równanie Clapeyrona
    text: '$V = \frac{nRT}{p}$ z bieżącymi liczbami; $p$ w $\text{hPa}$, $V$ w $\text{dm}^3$, $T$ w $\text{K}$.'
```

Przejdź krok po kroku przez algorytm bezbłędnego stosowania równania Clapeyrona:

```steps
title: 'Jak bezbłędnie używać równania Clapeyrona pV = nRT?'
steps:
  - title: 'Krok 1 – przelicz temperaturę na kelwiny'
    text: 'Nigdy nie wstawiaj stopni Celsjusza! Dodaj $273$ (lub $273{,}15$ zgodnie z dokładnością danych w zadaniu), np. $27\,^\circ\text{C} \to 300\ \text{K}$.'
  - title: 'Krok 2 – ujednolić ciśnienie i objętość do wybranej wartości $R$'
    text: 'Najbezpieczniej wybierz układ CKE: $p$ w $\text{hPa}$ ($1\ \text{kPa} = 10\ \text{hPa}$, $1\ \text{MPa} = 10\,000\ \text{hPa}$), $V$ w $\text{dm}^3$ ($1\ \text{dm}^3 = 1000\ \text{cm}^3$, $1\ \text{m}^3 = 1000\ \text{dm}^3$) oraz $R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$.'
  - title: 'Krok 3 – przekształć wzór przed podstawieniem liczb'
    text: 'Wyznacz szukaną wielkość na literach (np. $V = \frac{nRT}{p}$, $M = \frac{mRT}{pV}$ lub $M = \frac{\rho RT}{p}$), aby łatwo skontrolować skracanie się jednostek.'
  - title: 'Krok 4 – sprawdź sens fizyczny wyniku'
    text: 'W temperaturze wyższej niż $0\,^\circ\text{C}$ (przy ciśnieniu ok. $1000\ \text{hPa}$) $1\ \text{mol}$ gazu musi zająć nieco **więcej** niż $22{,}4\ \text{dm}^3$ (np. w $27\,^\circ\text{C}$ i $1000\ \text{hPa}$ ok. $24{,}9\ \text{dm}^3$).'
done: Algorytm opanowany!
```

### Przekształcenie równania Clapeyrona z użyciem gęstości ρ

Podstawiając $n = \frac{m}{M}$ do $pV = nRT$, otrzymujesz niezwykle użyteczną na maturze zależność między masą molową a gęstością gazu w dowolnych warunkach $p$ i $T$:

```derivation
title: 'Przykład 2 – wyprowadzenie wzoru $M = \frac{\rho R T}{p}$ i identyfikacja alkanu'
intro: 'Gęstość pewnego gazowego alkanu w temperaturze $27\,^\circ\text{C}$ ($300\ \text{K}$) i pod ciśnieniem $1000\ \text{hPa}$ wynosi $\rho = 2{,}327\ \text{g/dm}^3$. Wyprowadź zależność $M(\rho, p, T)$ z równania Clapeyrona i ustal wzór sumaryczny tego alkanu.'
task: '\rho = 2{,}327\ \text{g/dm}^3,\; T = 300\ \text{K},\; p = 1000\ \text{hPa} \;\longrightarrow\; M = ?,\; \text{C}_n\text{H}_{2n+2} = ?'
idea: 'Zastąp w równaniu Clapeyrona liczbę moli ilorazem $m/M$, wydziel gęstość $\rho = m/V$, oblicz masę molową i przyrównaj ją do masy molowej alkanu $14n + 2$.'
steps:
  - eq: 'pV = nRT'
    op: 'Podstawiamy $n = \frac{m}{M}$'
  - eq: 'pV = \frac{m}{M}RT'
    op: 'Mnożymy obie strony przez $M$ i dzielimy przez $pV$'
  - eq: 'M = \frac{m}{V} \cdot \frac{RT}{p}'
    op: 'Rozpoznajemy gęstość gazu $\rho = \frac{m}{V}$'
    why: 'Jednostka gęstości $\text{g/dm}^3$ idealnie pasuje do $\text{dm}^3$ w stałej $R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$.'
  - eq: 'M = \frac{\rho R T}{p}'
    op: 'Podstawiamy dane liczbowe z pełnymi jednostkami'
  - eq: 'M = \frac{2{,}327\ \text{g/dm}^3 \cdot 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}} \cdot 300\ \text{K}}{1000\ \text{hPa}} = 58{,}01\ \text{g/mol} \approx 58\ \text{g/mol}'
    op: 'Wyznaczamy liczbę atomów węgla ze wzoru ogólnego alkanów $\text{C}_n\text{H}_{2n+2}$'
  - eq: '12n + (2n + 2) = 58 \implies 14n = 56 \implies n = 4'
final: 'M = 58\ \text{g/mol}, \quad \text{C}_4\text{H}_{10}'
result: 'Szukanym gazem jest butan (lub jego izomer 2-metylopropan) o wzorze $\text{C}_4\text{H}_{10}$.'
```

```derivation
title: 'Przykład 3 – stechiometria reakcji z równaniem Clapeyrona i wydajnością'
intro: 'Próbkę $4{,}8\ \text{g}$ magnezu ($M_{\text{Mg}} = 24\ \text{g/mol}$) wprowadzono do nadmiaru kwasu solnego ($\text{Mg} + 2\,\text{HCl} \longrightarrow \text{MgCl}_2 + \text{H}_2\uparrow$). Wydajność zbierania wodoru wyniosła $90\%$. Oblicz objętość zebranego gazu w temperaturze $27\,^\circ\text{C}$ ($300\ \text{K}$) i pod ciśnieniem $1000\ \text{hPa}$.'
task: 'm_{\text{Mg}} = 4{,}8\ \text{g},\; W = 90\%,\; T = 300\ \text{K},\; p = 1000\ \text{hPa} \;\longrightarrow\; V_{\text{H}_2} = ?'
idea: 'Ze stechiometrii i wydajności wyznacz rzeczywistą liczbę moli wydzielonego wodoru, a następnie oblicz jego objętość z równania Clapeyrona $V = \frac{nRT}{p}$.'
steps:
  - eq: 'n_{\text{Mg}} = \frac{4{,}8\ \text{g}}{24\ \text{g/mol}} = 0{,}20\ \text{mol}'
    op: 'Z równania ($1:1$) wyznaczamy teoretyczną i rzeczywistą liczbę moli wodoru'
  - eq: 'n_{\text{H}_2, \text{teor}} = 0{,}20\ \text{mol} \implies n_{\text{H}_2, \text{rzecz}} = 0{,}20\ \text{mol} \cdot 0{,}90 = 0{,}18\ \text{mol}'
    op: 'Obliczamy objętość gazu z równania Clapeyrona'
    why: 'Temperatura $300\ \text{K}$ i ciśnienie $1000\ \text{hPa}$ to nie są warunki normalne – nie wolno tu użyć $22{,}4\ \text{dm}^3/\text{mol}$.'
  - eq: 'V_{\text{H}_2} = \frac{nRT}{p} = \frac{0{,}18\ \text{mol} \cdot 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}} \cdot 300\ \text{K}}{1000\ \text{hPa}}'
    op: 'Wykonujemy mnożenie i dzielenie'
  - eq: 'V_{\text{H}_2} = \frac{4487{,}4}{1000}\ \text{dm}^3 \approx 4{,}49\ \text{dm}^3'
final: 'V_{\text{H}_2} \approx 4{,}49\ \text{dm}^3'
result: 'W warunkach normalnych $0{,}18\ \text{mola}$ gazu zajęłoby $4{,}03\ \text{dm}^3$; wyższa temperatura i niższe ciśnienie sprawiły, że gaz rozszerzył się do $4{,}49\ \text{dm}^3$.'
```

```match
title: Połącz wielkość w obliczeniach gazowych z właściwym wzorem
pairs:
  - left: 'Objętość $n$ moli gazu w warunkach normalnych'
    right: '$V = n \cdot 22{,}4\ \text{dm}^3/\text{mol}$'
  - left: 'Gęstość względna gazu 1 względem gazu 2'
    right: '$d_{1/2} = \frac{M_1}{M_2}$'
  - left: 'Masa molowa gazu z jego gęstości w dowolnych $(p, T)$'
    right: '$M = \frac{\rho R T}{p}$'
  - left: 'Gęstość gazu w dowolnych warunkach $(p, T)$'
    right: '$\rho = \frac{pM}{RT}$'
  - left: 'Średnia masa molowa dwuskładnikowej mieszaniny gazów'
    right: '$\overline{M} = x_1 M_1 + x_2 M_2$'
```

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – stechiometria objętościowa i kontrakcja objętości'
prompt: 'Zmieszano $6{,}0\ \text{dm}^3$ tlenku azotu(II) $\text{NO}$ z $4{,}0\ \text{dm}^3$ tlenu $\text{O}_2$ (w tych samych warunkach $p$ i $T$). Zaszła całkowita reakcja $2\,\text{NO(g)} + \text{O}_2\text{(g)} \longrightarrow 2\,\text{NO}_2\text{(g)}$. Oblicz skład objętościowy i łączną objętość mieszaniny poreakcyjnej (w tych samych warunkach $p$ i $T$).'
hint: 'Dla gazów w stałych $p, T$ test niedomiaru wykonujesz bezpośrednio na objętościach: porównaj $V_{\text{NO}}/2$ z $V_{\text{O}_2}/1$.'
idea: 'Wskaż substrat w niedomiarze na podstawie ilorazów $V / \nu$, policz objętość powstałego $\text{NO}_2$ i pozostałego nadmiaru, a potem zsumuj objętości gazów obecnych po reakcji.'
steps:
  - eq: '\frac{V_{\text{NO}}}{2} = \frac{6{,}0\ \text{dm}^3}{2} = 3{,}0\ \text{dm}^3, \qquad \frac{V_{\text{O}_2}}{1} = \frac{4{,}0\ \text{dm}^3}{1} = 4{,}0\ \text{dm}^3'
    op: 'W niedomiarze jest $\text{NO}$ – przereaguje całkowicie'
  - eq: 'V_{\text{NO}_2} = V_{\text{NO}} = 6{,}0\ \text{dm}^3, \qquad V_{\text{O}_2, \text{zużyty}} = \frac{1}{2} \cdot 6{,}0\ \text{dm}^3 = 3{,}0\ \text{dm}^3'
    op: 'Wyznaczamy nieprzereagowany nadmiar tlenu i całkowitą objętość po reakcji'
  - eq: 'V_{\text{O}_2, \text{nadm}} = 4{,}0\ \text{dm}^3 - 3{,}0\ \text{dm}^3 = 1{,}0\ \text{dm}^3'
    op: 'Sumujemy objętości gazów po reakcji'
  - eq: 'V_{\text{całk}} = 6{,}0\ \text{dm}^3 + 1{,}0\ \text{dm}^3 = 7{,}0\ \text{dm}^3'
final: 'V_{\text{NO}_2} = 6{,}0\ \text{dm}^3,\quad V_{\text{O}_2} = 1{,}0\ \text{dm}^3,\quad V_{\text{całk}} = 7{,}0\ \text{dm}^3'
result: 'Łączna objętość gazów zmalała z $10{,}0\ \text{dm}^3$ do $7{,}0\ \text{dm}^3$, ponieważ z $3$ objętości substratów powstają $2$ objętości produktu.'
```

```reveal
title: 'Zadanie 2 – ciśnienie tlenu w stalowej butli'
prompt: 'W stalowej butli o pojemności $40\ \text{dm}^3$ zgromadzono $1{,}60\ \text{kg}$ tlenu ($\text{O}_2$, $M = 32\ \text{g/mol}$) w temperaturze $20\,^\circ\text{C}$ ($293\ \text{K}$). Oblicz ciśnienie panujące w butli w $\text{hPa}$ oraz w $\text{MPa}$ ($R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$).'
hint: 'Zamień kilogramy na gramy, oblicz liczbę moli tlenu, a potem użyj $p = \frac{nRT}{V}$. Pamiętaj, że $1\ \text{MPa} = 10\,000\ \text{hPa}$.'
idea: 'Przelicz masę tlenu na mole i podstaw $n$, $R$, $T$, $V$ do przekształconego równania Clapeyrona.'
steps:
  - eq: 'm_{\text{O}_2} = 1{,}60\ \text{kg} = 1600\ \text{g} \implies n_{\text{O}_2} = \frac{1600\ \text{g}}{32\ \text{g/mol}} = 50{,}0\ \text{mol}'
    op: 'Podstawiamy dane do wzoru $p = \frac{nRT}{V}$'
  - eq: 'p = \frac{50{,}0\ \text{mol} \cdot 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}} \cdot 293\ \text{K}}{40\ \text{dm}^3} = 30\,435{,}4\ \text{hPa} \approx 30\,435\ \text{hPa}'
    op: 'Przeliczamy hektopaskale na megapaskale ($1\ \text{MPa} = 10^4\ \text{hPa}$)'
  - eq: 'p = \frac{30\,435{,}4\ \text{hPa}}{10\,000\ \text{hPa/MPa}} \approx 3{,}04\ \text{MPa}'
final: 'p \approx 30\,435\ \text{hPa} \approx 3{,}04\ \text{MPa}'
result: 'To ciśnienie ponad $30$ razy większe od atmosferycznego – dlatego gazy techniczne przechowuje się w grubościennych stalowych butlach.'
```

```reveal
title: 'Zadanie 3 – identyfikacja gazu za pomocą równania Clapeyrona'
prompt: 'Próbka pewnego tlenku węgla o masie $2{,}20\ \text{g}$ zajmuje w temperaturze $27\,^\circ\text{C}$ ($300\ \text{K}$) i pod ciśnieniem $1000\ \text{hPa}$ objętość $1{,}247\ \text{dm}^3$. Wyznacz masę molową tego tlenku i wskaż, czy jest to $\text{CO}$, czy $\text{CO}_2$.'
hint: 'Wyznacz z równania Clapeyrona wzór $M = \frac{mRT}{pV}$.'
idea: 'Przekształć $pV = \frac{m}{M}RT$ do postaci $M = \frac{mRT}{pV}$ i porównaj wynik z masami molowymi $\text{CO}$ ($28\ \text{g/mol}$) i $\text{CO}_2$ ($44\ \text{g/mol}$).'
steps:
  - eq: 'M = \frac{mRT}{pV}'
    op: 'Podstawiamy dane z jednostkami ($R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$)'
  - eq: 'M = \frac{2{,}20\ \text{g} \cdot 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}} \cdot 300\ \text{K}}{1000\ \text{hPa} \cdot 1{,}247\ \text{dm}^3} = \frac{54\,846}{1247}\ \text{g/mol} \approx 44{,}0\ \text{g/mol}'
final: 'M = 44{,}0\ \text{g/mol} \implies \text{CO}_2'
result: 'Badanym gazem jest tlenek węgla(IV) $\text{CO}_2$ ($M = 12 + 32 = 44\ \text{g/mol}$).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – prawo Avogadra, gęstość i równanie Clapeyrona'
questions:
  - question: 'Ile wynosi objętość $11\ \text{g}$ tlenku węgla(IV) $\text{CO}_2$ ($M = 44\ \text{g/mol}$) w warunkach normalnych?'
    options:
      - text: '$5{,}6\ \text{dm}^3$'
        correct: true
      - text: '$11{,}2\ \text{dm}^3$'
        feedback: '$11{,}2\ \text{dm}^3$ to objętość $0{,}5\ \text{mola}$, a $11\ \text{g}$ $\text{CO}_2$ to $0{,}25\ \text{mola}$.'
      - text: '$22{,}4\ \text{dm}^3$'
        feedback: 'Tyle zajmuje cały $1\ \text{mol}$ ($44\ \text{g}$) $\text{CO}_2$.'
      - text: '$44{,}8\ \text{dm}^3$'
        feedback: 'To objętość $2\ \text{moli}$ gazu w warunkach normalnych.'
    explanation: 'Liczba moli wynosi $n = \frac{11}{44} = 0{,}25\ \text{mol}$, zatem $V = 0{,}25 \cdot 22{,}4\ \text{dm}^3 = 5{,}6\ \text{dm}^3$.'
  - question: 'Pewien gazowy tlenek azotu ma gęstość względną względem metanu ($\text{CH}_4$, $M = 16\ \text{g/mol}$) równą $2{,}75$. Który to tlenek?'
    options:
      - text: '$\text{NO}$ ($M = 30\ \text{g/mol}$)'
        feedback: 'Dla $\text{NO}$ gęstość względna względem $\text{CH}_4$ wynosiłaby $30/16 = 1{,}875$.'
      - text: '$\text{N}_2\text{O}$ ($M = 44\ \text{g/mol}$)'
        correct: true
      - text: '$\text{NO}_2$ ($M = 46\ \text{g/mol}$)'
        feedback: 'Sprawdź iloczyn $2{,}75 \cdot 16$: wynosi $44$, nie $46$.'
      - text: '$\text{N}_2\text{O}_3$ ($M = 76\ \text{g/mol}$)'
        feedback: 'To o wiele za duża masa molowa ($76/16 = 4{,}75$).'
    explanation: 'Z definicji gęstości względnej $M = d \cdot M_{\text{CH}_4} = 2{,}75 \cdot 16\ \text{g/mol} = 44\ \text{g/mol}$, co odpowiada tlenkowi diazotu $\text{N}_2\text{O}$ ($2 \cdot 14 + 16 = 44$).'
  - question: 'Który z poniższych zestawów jednostek pasuje do stałej gazowej $R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$?'
    options:
      - text: '$p$ w $\text{Pa}$, $V$ w $\text{dm}^3$, $T$ w $^\circ\text{C}$'
        feedback: 'Temperatura w równaniu Clapeyrona musi być w kelwinach, a ciśnienie w $\text{hPa}$ ($1\ \text{hPa} = 100\ \text{Pa}$).'
      - text: '$p$ w $\text{kPa}$, $V$ w $\text{cm}^3$, $T$ w $\text{K}$'
        feedback: 'Dla $\text{kPa}$ i $\text{dm}^3$ stała wynosi $8{,}31$, a w dodatku $\text{cm}^3$ trzeba zamienić na $\text{dm}^3$.'
      - text: '$p$ w $\text{hPa}$, $V$ w $\text{dm}^3$, $T$ w $\text{K}$'
        correct: true
      - text: '$p$ w $\text{hPa}$, $V$ w $\text{m}^3$, $T$ w $\text{K}$'
        feedback: 'Objętość musi być w $\text{dm}^3$, ponieważ $1\ \text{m}^3 = 1000\ \text{dm}^3$.'
    explanation: 'Jednostki wszystkich wielkości muszą się skracać z jednostką $R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$, czyli $p$ w $\text{hPa}$, $V$ w $\text{dm}^3$, $n$ w $\text{mol}$ i $T$ w $\text{K}$.'
  - question: 'Jak zmieni się objętość stałej liczby moli gazu doskonałego, jeśli jego temperaturę bezwzględną $T$ zwiększymy dwukrotnie, a ciśnienie $p$ zmniejszymy dwukrotnie?'
    options:
      - text: 'Nie zmieni się.'
        feedback: 'Zarówno wzrost temperatury, jak i spadek ciśnienia powodują rozszerzanie się gazu.'
      - text: 'Wzrośnie dwukrotnie.'
        feedback: 'Każda z tych dwóch zmian z osobna podwaja objętość – razem dają efekt czterokrotny.'
      - text: 'Wzrośnie czterokrotnie.'
        correct: true
      - text: 'Zmaleje czterokrotnie.'
        feedback: 'Z $V = \frac{nRT}{p}$ wynika, że $V$ jest wprost proporcjonalne do $T$ i odwrotnie proporcjonalne do $p$.'
    explanation: 'Z zależności $V = \frac{nRT}{p}$ po podstawieniu $T_2 = 2T_1$ i $p_2 = \frac{1}{2}p_1$ otrzymujesz $V_2 = \frac{nR(2T_1)}{0{,}5p_1} = 4 V_1$.'
  - question: 'Dlaczego nie wolno obliczyć objętości $18\ \text{g}$ ciekłej wody w temperaturze $0\,^\circ\text{C}$ ze wzoru $V = n \cdot 22{,}4\ \text{dm}^3/\text{mol}$?'
    options:
      - text: 'Bo woda jest związkiem nieorganicznym, a wzór dotyczy tylko związków organicznych.'
        feedback: 'Prawo Avogadra dotyczy wszystkich gazów (zarówno nieorganicznych, jak i organicznych).'
      - text: 'Bo $22{,}4\ \text{dm}^3/\text{mol}$ to objętość molowa wyłącznie dla stanu gazowego, a nie dla cieczy i ciał stałych.'
        correct: true
      - text: 'Bo w $0\,^\circ\text{C}$ ciśnienie nie wynosi $1013\ \text{hPa}$.'
        feedback: 'Ciśnienie może wynosić $1013\ \text{hPa}$, problemem jest stan skupienia wody.'
      - text: 'Bo masa molowa wody wynosi $18\ \text{g/mol}$, a nie $22{,}4\ \text{g/mol}$.'
        feedback: 'Wartość $22{,}4\ \text{dm}^3/\text{mol}$ to objętość, nie masa molowa.'
    explanation: 'W cieczach i ciałach stałych cząsteczki przylegają ściśle do siebie, więc ich objętość molowa zależy od rozmiaru samych drobin i wynosi ułamek decymetra sześciennego (dla ciekłej wody ok. $0{,}018\ \text{dm}^3/\text{mol}$).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - W **warunkach normalnych** ($273{,}15\ \text{K}$, $1013{,}25\ \text{hPa}$) $1\ \text{mol}$ każdego gazu doskonałego zajmuje $V_m = 22{,}4\ \text{dm}^3/\text{mol}$ – wzoru tego **nigdy** nie stosuj do cieczy i ciał stałych.
  - W stałych warunkach $(p, T)$ stosunek objętości gazów w reakcji równa się stosunkowi ich współczynników stechiometrycznych, a w mieszaninach gazów udział objętościowy jest równy udziałowi molowemu.
  - **Gęstość względna** gazów $d_{1/2} = \frac{M_1}{M_2}$ pozwala błyskawicznie wyznaczyć masę molową nieznanego gazu lub średnią masę molową mieszaniny ($\overline{M} = x_1 M_1 + x_2 M_2$).
  - W dowolnych warunkach $(p, T)$ stosujesz **równanie Clapeyrona** $pV = nRT$ (pamiętając o $T$ w kelwinach i zgodnych jednostkach, np. $R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$) oraz jego postać gęstościową $M = \frac{\rho R T}{p}$.
```
