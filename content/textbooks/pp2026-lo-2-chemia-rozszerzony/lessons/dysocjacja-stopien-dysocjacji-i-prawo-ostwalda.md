---
title: "Dysocjacja elektrolityczna, stopień i stała dysocjacji oraz prawo rozcieńczeń Ostwalda"
requirements: ["VI.1", "VI.2", "VI.4", "VI.5"]
minutes: 50
status: recenzja
goals:
  - zapiszesz równania dysocjacji elektrolitycznej elektrolitów mocnych i słabych, w tym dysocjacji stopniowej kwasów wieloprotonowych i kwasów organicznych,
  - porównasz moc elektrolitów na podstawie stałych dysocjacji Ka i Kb oraz obliczysz stopień dysocjacji α,
  - zastosujesz pełną i uproszczoną postać prawa rozcieńczeń Ostwalda, weryfikując warunek c0/K ≥ 400 (α ≤ 5%),
  - przewidzisz wpływ rozcieńczania, temperatury oraz obecności wspólnego jonu na stopień i stałą dysocjacji.
keywords: [dysocjacja elektrolityczna, dysocjacja stopniowa, stopień dysocjacji, stała dysocjacji, prawo rozcieńczeń Ostwalda, efekt wspólnego jonu, elektrolity mocne i słabe]
---

## Dwa kwasy o tym samym stężeniu – zupełnie inne zachowanie

Wlewasz do dwóch zlewek po $50\ \text{cm}^3$ roztworów o identycznym stężeniu $0{,}10\ \text{mol/dm}^3$: do pierwszej kwas solny ($\text{HCl}$), do drugiej kwas octowy ($\text{CH}_3\text{COOH}$). Po zanurzeniu elektrod w pierwszej zlewce żarówka świeci pełnym blaskiem, a wrzucona wstążka magnezu natychmiast znika w gęstej pianie wodoru. W drugiej zlewce żarówka zaledwie się żarzy, a pęcherzyki na magnezie pojawiają się leniwie.

Dlaczego dwa roztwory o takim samym stężeniu molowym zachowują się aż tak różnie? Odpowiedź leży w tym, **jaka część cząsteczek uległa rozpadowi na jony** – czyli w stopniu i stałej dysocjacji.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli potrzebujesz przypomnienia roli wody jako dipola lub rozwiązywania równań kwadratowych, otwórz odpowiednią kartę.
tabs:
  - label: Rola wody w dysocjacji
    text: 'Polarne cząsteczki wody (dipole) oddziałują elektrostatycznie z jonami kryształu lub spolaryzowanymi wiązaniami kowalencyjnymi i otaczają uwolnione jony otoczką hydratacyjną.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-jonowe-i-dysocjacja-dipolowa
    linkLabel: Wróć do dysocjacji dipolowej
  - label: Podstawy dysocjacji kwasów i zasad
    text: 'W roztworze wodnym kwasy odszczepiają kationy wodorowe $\text{H}^+$ (łączące się z wodą w jony oksoniowe $\text{H}_3\text{O}^+$), a zasady – aniony wodorotlenkowe $\text{OH}^-$.'
    link: /lekcja/pp2025-sp-8-chemia/dysocjacja-kwasow-i-zasad
    linkLabel: Przypomnij sobie dysocjację kwasów i zasad
  - label: Równania kwadratowe
    text: 'Gdy warunek uproszczenia w prawie Ostwalda nie jest spełniony, wyznaczenie stopnia dysocjacji wymaga rozwiązania równania kwadratowego $ax^2 + bx + c = 0$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Odśwież równania kwadratowe
```

## Elektrolity mocne, słabe i dysocjacja stopniowa

**Elektrolity** to substancje, których roztwory wodne (lub stopy) przewodzą prąd elektryczny wskutek obecności swobodnych jonów. **Nieelektrolity** (np. glukoza, sacharoza, etanol, mocznik) rozpuszczają się w wodzie w postaci elektrycznie obojętnych cząsteczek i nie przewodzą prądu.

### Klasyfikacja najważniejszych elektrolitów (must-know na maturę!)

| Rodzaj | Elektrolity mocne (dysocjacja całkowita, $\rightarrow$) | Elektrolity słabe (dysocjacja odwracalna, $\rightleftharpoons$) |
| --- | --- | --- |
| **Kwasy** | $\text{HCl}$, $\text{HBr}$, $\text{HI}$, $\text{HNO}_3$, $\text{HClO}_4$, $\text{H}_2\text{SO}_4$ (w I stopniu całkowicie; w II stopniu $\text{HSO}_4^-$ jest średniej mocy, $K_{a2} = 1{,}0 \cdot 10^{-2}$) | $\text{HF}$, $\text{H}_2\text{S}$, $\text{H}_2\text{SO}_3$, $\text{H}_2\text{CO}_3$, $\text{HNO}_2$, $\text{H}_3\text{PO}_4$, $\text{HCN}$, $\text{HClO}$, kwasy karboksylowe ($\text{HCOOH}$, $\text{CH}_3\text{COOH}$) |
| **Zasady** | Wodorotlenki 1. grupy ($\text{LiOH}$, $\text{NaOH}$, $\text{KOH}$, $\text{RbOH}$, $\text{CsOH}$) oraz 2. grupy od $\text{Ca}$ ($\text{Ca(OH)}_2$, $\text{Sr(OH)}_2$, $\text{Ba(OH)}_2$) | Wodny roztwór amoniaku ($\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$), aminy (np. $\text{CH}_3\text{NH}_2$) |
| **Sole** | Praktycznie wszystkie dobrze rozpuszczalne sole (np. $\text{NaCl}$, $\text{KNO}_3$, $\text{CH}_3\text{COONa}$, $\text{NH}_4\text{Cl}$, $\text{CuSO}_4$) | Nieliczne wyjątki, np. $\text{HgCl}_2$, $(\text{CH}_3\text{COO})_2\text{Pb}$ |

### Dysocjacja stopniowa kwasów wieloprotonowych i dysocjacja kwasów organicznych

Kwasy wieloprotonowe (np. $\text{H}_2\text{SO}_3$, $\text{H}_2\text{CO}_3$, $\text{H}_2\text{S}$, $\text{H}_3\text{PO}_4$) dysocjują **stopniowo**, odszczepiając w każdym kolejnym etapie **po jednym protonie $\text{H}^+$**.

Dla kwasu fosforowego(V) $\text{H}_3\text{PO}_4$ w $25\ ^\circ\text{C}$:

$$
\begin{aligned}
\text{I stopień:} &\quad \text{H}_3\text{PO}_4 \stackrel{\text{H}_2\text{O}}{\rightleftharpoons} \text{H}^+ + \text{H}_2\text{PO}_4^- & K_{a1} &= 7{,}1 \cdot 10^{-3} \\
\text{II stopień:} &\quad \text{H}_2\text{PO}_4^- \stackrel{\text{H}_2\text{O}}{\rightleftharpoons} \text{H}^+ + \text{HPO}_4^{2-} & K_{a2} &= 6{,}3 \cdot 10^{-8} \\
\text{III stopień:} &\quad \text{HPO}_4^{2-} \stackrel{\text{H}_2\text{O}}{\rightleftharpoons} \text{H}^+ + \text{PO}_4^{3-} & K_{a3} &= 4{,}2 \cdot 10^{-13}
\end{aligned}
$$

Dla kwasu siarkowego(IV) $\text{H}_2\text{SO}_3$ i węglowego $\text{H}_2\text{CO}_3$:

$$
\text{H}_2\text{SO}_3 \stackrel{\text{H}_2\text{O}}{\rightleftharpoons} \text{H}^+ + \text{HSO}_3^- \qquad\text{oraz}\qquad \text{HSO}_3^- \stackrel{\text{H}_2\text{O}}{\rightleftharpoons} \text{H}^+ + \text{SO}_3^{2-}
$$

$$
\text{H}_2\text{CO}_3 \stackrel{\text{H}_2\text{O}}{\rightleftharpoons} \text{H}^+ + \text{HCO}_3^- \qquad\text{oraz}\qquad \text{HCO}_3^- \stackrel{\text{H}_2\text{O}}{\rightleftharpoons} \text{H}^+ + \text{CO}_3^{2-}
$$

Zwróć uwagę na żelazną prawidłowość: zawsze zachodzi **$K_{a1} \gg K_{a2} \gg K_{a3}$**. Dlaczego? Ponieważ coraz trudniej oderwać dodatnio naładowany proton $\text{H}^+$ od drobiny, która ma już ujemny ładunek ($1-$, a potem $2-$), i coraz silniej go przyciąga. Ponadto jony $\text{H}^+$ powstałe w I etapie cofają równowagę II i III etapu (efekt wspólnego jonu). Dlatego w wodnym roztworze $\text{H}_3\text{PO}_4$ dominują cząsteczki $\text{H}_3\text{PO}_4$, następnie jony $\text{H}^+$ i $\text{H}_2\text{PO}_4^-$, natomiast stężenie jonów $\text{PO}_4^{3-}$ jest śladowe!

W kwasach karboksylowych odszczepieniu ulega **wyłącznie atom wodoru z grupy karboksylowej $-\text{COOH}$** (nigdy wodory z łańcucha węglowodorowego):

$$
\text{CH}_3\text{COOH} \stackrel{\text{H}_2\text{O}}{\rightleftharpoons} \text{CH}_3\text{COO}^- + \text{H}^+
$$

## Stopień dysocjacji α oraz stałe dysocjacji Ka i Kb

Zanim nazwiemy to pojęcie, porównaj trzy kwasy o tym samym stężeniu $0{,}10\ \text{mol/dm}^3$ – ten sam eksperyment co z żarówką na początku lekcji.

```scene
model: chemia/ostwald-rozcienczanie
title: Mocny i słabe kwasy o tym samym stężeniu
caption: 'Siatka to próbka $100$ wprowadzonych cząsteczek kwasu: szara cząsteczka nie rozpadła się, rozdzielona para to jon $\text{H}_3\text{O}^+$ (różowy) i anion reszty kwasowej (niebieski). Liczby z modelu ($25\ ^\circ\text{C}$, stałe $K_a$ z tabeli w tej lekcji).'
height: 400
params: { c0: 0.1, wykresy: false }
controls:
  - id: kwas
    label: Kwas
    type: choice
    value: hcl
    options: [{ value: hcl, label: HCl }, { value: hcooh, label: HCOOH }, { value: ch3cooh, label: CH₃COOH }]
steps:
  - title: Kwas solny – rozpadają się wszystkie
    text: 'W $0{,}10\ \text{mol/dm}^3$ roztworze $\text{HCl}$ każda ze $100$ cząsteczek oddała proton wodzie: powstało $100$ par jonów. Stąd $[\text{H}_3\text{O}^+] = 0{,}10\ \text{mol/dm}^3$ – i jasno świecąca żarówka.'
    state: { kwas: hcl }
  - title: Kwas octowy – rozpada się ok. 1 na 100
    text: 'Na $100$ cząsteczek $\text{CH}_3\text{COOH}$ tylko ok. $1$ rozpada się na jony; reszta pozostaje cząsteczkami. Jonów $\text{H}_3\text{O}^+$ jest ok. $75$ razy mniej niż w kwasie solnym – stąd ledwo żarząca się żarówka i leniwe pęcherzyki na magnezie.'
    state: { kwas: ch3cooh }
    focus: probka
  - title: Kwas mrówkowy – ok. 4 na 100
    text: 'Kwas mrówkowy ma $10$ razy większą stałą $K_a$ niż octowy. Przy tym samym stężeniu rozpada się ok. $4$ na $100$ cząsteczek: jest mocniejszy od octowego, ale nadal słaby.'
    state: { kwas: hcooh }
  - title: Twoja kolej
    text: 'Przełączaj kwasy. Jaki ułamek cząsteczek rozpadł się w każdym roztworze? Ten ułamek ma swoją nazwę – poznasz ją w ramce poniżej.'
    state: { kwas: hcl }
parts:
  - id: probka
    name: Próbka 100 cząsteczek
    text: 'Każde pole to jedna wprowadzona cząsteczka kwasu: cała (szara) albo rozpadnięta na dwa jony.'
  - id: odczyt
    name: Kwas, stężenie i stała
    text: 'Stężenie początkowe $c_0$ i stała dysocjacji $K_a$ (dla mocnego kwasu – dysocjacja całkowita).'
  - id: alfa
    name: Jaki ułamek się rozpadł
    text: 'Procent cząsteczek, które rozpadły się na jony.'
  - id: stezenie
    name: Stężenie jonów H₃O⁺
    text: 'Iloczyn stężenia początkowego i ułamka cząsteczek, które się rozpadły.'
```

```callout
kind: definicja
title: Stopień dysocjacji (α)
text: |
  **Stopień dysocjacji $\alpha$** to stosunek liczby moli (lub stężenia) cząsteczek elektrolitu, które uległy rozpadowi na jony, do całkowitej wprowadzonej liczby moli (lub stężenia początkowego $c_0$):

  $$
  \alpha = \frac{n_{\text{zdys}}}{n_0} = \frac{c_{\text{zdys}}}{c_0}
  $$

  albo w procentach:

  $$
  \alpha = \frac{c_{\text{zdys}}}{c_0} \cdot 100\%
  $$

  Wartość $\alpha$ mieści się w przedziale od $0$ do $1$ (od $0\%$ do $100\%$).
```

Stopień dysocjacji $\alpha$ zależy od:
- rodzaju elektrolitu i rozpuszczalnika,
- **stężenia początkowego $c_0$** (im bardziej rozcieńczony roztwór słabego elektrolitu, tym **większy** jest $\alpha$!),
- **temperatury** (dla większości słabych elektrolitów wzrost $T$ zwiększa $\alpha$),
- obecności **wspólnego jonu** w roztworze (dodatek wspólnego jonu **zmniejsza** $\alpha$).

Z powodu zależności $\alpha$ od stężenia, obiektywną miarą mocy słabego elektrolitu w danej temperaturze jest **stała dysocjacji** ($K_a$ dla kwasu, $K_b$ dla zasady), będąca szczególnym przypadkiem stałej równowagi:

$$
\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^- \implies K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}
$$

$$
\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^- \implies K_b = \frac{[\text{NH}_4^+][\text{OH}^-]}{[\text{NH}_3]}
$$

Stałe $K_a$ i $K_b$ zależą **wyłącznie od rodzaju elektrolitu, rozpuszczalnika i temperatury** – **NIE zależą od stężenia roztworu** ani od obecności innych jonów!

### Porównywanie mocy elektrolitów

Im **większa wartość $K_a$** (czyli mniejsze $\text{p}K_a = -\log K_a$), tym **mocniejszy kwas** (analogicznie: im większe $K_b$, tym mocniejsza zasada). Zestawienie typowych wartości tablicowych CKE w $25\ ^\circ\text{C}$:

| Elektrolit | Stała dysocjacji ($25\ ^\circ\text{C}$) | Rząd mocy |
| --- | --- | --- |
| $\text{H}_3\text{PO}_4$ (I stopień) | $K_{a1} = 7{,}1 \cdot 10^{-3}$ | średniej mocy |
| $\text{HF}$ | $K_a = 6{,}3 \cdot 10^{-4}$ | słaby (najsilniejszy z poniższych słabych) |
| $\text{HNO}_2$ | $K_a = 5{,}6 \cdot 10^{-4}$ | słaby |
| $\text{HCOOH}$ (kwas mrówkowy) | $K_a = 1{,}8 \cdot 10^{-4}$ | słaby |
| $\text{CH}_3\text{COOH}$ (kwas octowy) | $K_a = 1{,}8 \cdot 10^{-5}$ | słaby |
| $\text{H}_2\text{CO}_3$ (I stopień) | $K_{a1} = 4{,}5 \cdot 10^{-7}$ | bardzo słaby |
| $\text{H}_2\text{S}$ (I stopień) | $K_{a1} = 1{,}0 \cdot 10^{-7}$ | bardzo słaby |
| $\text{HCN}$ | $K_a = 6{,}2 \cdot 10^{-10}$ | skrajnie słaby |
| $\text{NH}_3\text{(aq)}$ | $K_b = 1{,}8 \cdot 10^{-5}$ | słaba zasada |

```callout
kind: uwaga
title: Pułapka – czy większe α zawsze oznacza mocniejszy kwas?
text: |
  **NIE!** Moc dwóch elektrolitów wolno porównywać za pomocą stopnia dysocjacji $\alpha$ **tylko wtedy, gdy oba roztwory mają to samo stężenie początkowe $c_0$ i tę samą temperaturę**. Bardzo rozcieńczony roztwór kwasu octowego może mieć większy stopień dysocjacji $\alpha$ niż stężony roztwór mocniejszego kwasu mrówkowego! Zawsze najbezpieczniej porównywać stałe $K_a$ (lub $K_b$).
```

## Prawo rozcieńczeń Ostwalda – pełne i uproszczone

Związek między stałą dysocjacji $K$, stopniem dysocjacji $\alpha$ a stężeniem początkowym $c_0$ słabego elektrolitu jednoprotonowego nosi nazwę **prawa rozcieńczeń Ostwalda**. Wyprowadźmy je krok po kroku!

```derivation
title: 'Wyprowadzenie prawa rozcieńczeń Ostwalda'
intro: 'Rozważmy słaby kwas jednoprotonowy $\text{HA}$ o stężeniu początkowym $c_0$ i stopniu dysocjacji $\alpha$: $\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$.'
steps:
  - label: 'Krok 1 – Stężenia równowagowe przez c₀ i α'
    eq: '[\text{H}^+] = [\text{A}^-] = c_0 \alpha, \qquad [\text{HA}] = c_0 - c_0 \alpha = c_0 (1 - \alpha)'
    op: 'Podstawiamy te stężenia do wyrażenia na stałą dysocjacji $K_a$'
    why: 'Z definicji $\alpha = \frac{c_{\text{zdys}}}{c_0}$ wynika, że zdysocjowało dokładnie $c_0 \alpha$ moli/dm³, a pozostało niezdysocjowane $c_0(1 - \alpha)$.'
  - label: 'Krok 2 – Pełna postać prawa rozcieńczeń Ostwalda'
    eq: 'K_a = \frac{(c_0 \alpha) \cdot (c_0 \alpha)}{c_0 (1 - \alpha)} = \frac{c_0 \alpha^2}{1 - \alpha}'
    op: 'Sprawdzamy przypadek bardzo małego stopnia dysocjacji ($\alpha \le 0{,}05$, czyli $\frac{c_0}{K_a} \ge 400$)'
    why: 'Gdy $\alpha \le 0{,}05$, różnica $1 - \alpha \ge 0{,}95$ jest bliska jedności i z niewielkim błędem przyjmujemy $1 - \alpha \approx 1$.'
  - label: 'Krok 3 – Uproszczona postać prawa Ostwalda'
    eq: 'K_a \approx c_0 \alpha^2 \implies \alpha \approx \sqrt{\frac{K_a}{c_0}} \qquad \text{oraz} \qquad [\text{H}^+] = c_0 \alpha \approx \sqrt{K_a \cdot c_0}'
final: 'K = \frac{c_0 \alpha^2}{1 - \alpha} \qquad \left(\text{dla } \frac{c_0}{K} \ge 400:\; \alpha \approx \sqrt{\frac{K}{c_0}}\right)'
result: 'Identyczne wzory obowiązują dla słabych zasad jednoprotonowych (np. $\text{NH}_3\text{(aq)}$) po zamianie $K_a$ na $K_b$ oraz $[\text{H}^+]$ na $[\text{OH}^-]$.'
```

### Rozcieńczanie i efekt wspólnego jonu – dwie ulubione pułapki CKE

```scene
model: chemia/ostwald-rozcienczanie
title: 'Rozcieńczanie słabego kwasu: stopień dysocjacji a stężenie jonów'
caption: 'Wybierz kwas i stężenie początkowe pod rysunkiem. Na wykresach w prawo = bardziej rozcieńczony roztwór (skala logarytmiczna); linia przerywana – $\text{HCl}$ dla porównania. $\alpha$ liczony z pełnego wzoru Ostwalda (równanie kwadratowe), $25\ ^\circ\text{C}$.'
height: 500
params: { wykresy: true }
controls:
  - id: kwas
    label: Kwas
    type: choice
    value: ch3cooh
    options: [{ value: ch3cooh, label: CH₃COOH }, { value: hcooh, label: HCOOH }, { value: hcl, label: HCl }]
  - id: c0
    label: 'Stężenie c₀, mol/dm³'
    type: choice
    value: 0.1
    options: [{ value: 0.1, label: '0,1' }, { value: 0.01, label: '0,01' }, { value: 0.001, label: '0,001' }, { value: 0.0001, label: '0,0001' }]
steps:
  - title: Kwas octowy, c₀ = 0,10
    text: 'Punkt wyjścia z Przykładu 1: $\alpha = 1{,}33\%$ (wzór uproszczony daje $1{,}34\%$) i $[\text{H}_3\text{O}^+] = 1{,}3 \cdot 10^{-3}\ \text{mol/dm}^3$.'
    state: { kwas: ch3cooh, c0: 0.1 }
  - title: Rozcieńczamy 10 razy
    text: 'Przy $c_0 = 0{,}010\ \text{mol/dm}^3$ rozpada się już ok. $4$ na $100$ cząsteczek – $\alpha$ wzrósł ok. $3$ razy (w przybliżeniu $\sqrt{10}$). Ale $[\text{H}_3\text{O}^+]$ spadło do $4{,}2 \cdot 10^{-4}$: jonów przybyło mniej, niż wzrosła objętość.'
    state: { kwas: ch3cooh, c0: 0.01 }
  - title: Dlaczego α rośnie?
    text: 'Po dolaniu wody jony $\text{H}_3\text{O}^+$ i $\text{CH}_3\text{COO}^-$ są dalej od siebie i rzadziej się spotykają. Łączenie jonów w cząsteczki zwalnia więc bardziej niż rozpad cząsteczek – równowaga przesuwa się w stronę jonów. Przy $c_0 = 0{,}0010$ rozpada się już $12{,}5$ na $100$ cząsteczek.'
    state: { kwas: ch3cooh, c0: 0.001 }
  - title: Dwa wykresy, dwa kierunki
    text: 'Idąc w prawo (rozcieńczanie), krzywa $\alpha$ rośnie, a $[\text{H}_3\text{O}^+]$ maleje. Dla kwasu octowego maleje wolniej niż dla $\text{HCl}$ (linia przerywana), bo część strat nadrabia rosnący $\alpha$.'
    state: { kwas: ch3cooh, c0: 0.001 }
  - title: Kiedy nie wolno upraszczać
    text: 'Dla $\text{HCOOH}$ o $c_0 = 0{,}010\ \text{mol/dm}^3$ iloraz $c_0/K_a \approx 56 < 400$. Rozpada się $12{,}5$ na $100$ cząsteczek – to wynik pełnego wzoru z Przykładu 2; uproszczony dałby $13{,}4\%$.'
    state: { kwas: hcooh, c0: 0.01 }
  - title: 'Pułapka: większe α to nie mocniejszy kwas'
    text: 'Kwas octowy o $c_0 = 0{,}0010\ \text{mol/dm}^3$ ma $\alpha = 12{,}5\%$, a mocniejszy kwas mrówkowy o $c_0 = 0{,}10$ – tylko ok. $4\%$. Moc kwasów porównuj przez $K_a$, a przez $\alpha$ – tylko przy tym samym stężeniu.'
    state: { kwas: ch3cooh, c0: 0.001 }
  - title: Twoja kolej
    text: 'Wybierz $\text{HCl}$ i rozcieńczaj. Co dzieje się z $\alpha$, a co z $[\text{H}_3\text{O}^+]$? Porównaj ze słabym kwasem.'
    state: { kwas: hcl, c0: 0.1 }
parts:
  - id: probka
    name: Próbka 100 cząsteczek
    text: 'Liczba rozdzielonych par to $\alpha \cdot 100$ (zaokrąglone).'
  - id: odczyt
    name: Kwas, stężenie i stała
    text: '$K_a$ nie zmienia się przy rozcieńczaniu – zależy tylko od rodzaju kwasu i temperatury.'
  - id: alfa
    name: Stopień dysocjacji
    text: 'Z pełnego prawa Ostwalda: $K_a = \frac{c_0 \alpha^2}{1 - \alpha}$.'
  - id: stezenie
    name: Stężenie jonów H₃O⁺
    text: '$[\text{H}_3\text{O}^+] = c_0 \cdot \alpha$.'
  - id: wykres-alfa
    name: α a rozcieńczanie
    text: 'Im bardziej rozcieńczony roztwór słabego kwasu, tym większy $\alpha$.'
  - id: wykres-h
    name: Stężenie H₃O⁺ a rozcieńczanie
    text: 'Mimo rosnącego $\alpha$ stężenie jonów maleje – w przybliżeniu jak $\sqrt{c_0}$.'
```

1. **Co dzieje się przy rozcieńczaniu roztworu słabego elektrolitu?**
   - $K_a$ (lub $K_b$) **nie zmienia się** (stała temperatura).
   - Ze wzoru $\alpha \approx \sqrt{\frac{K_a}{c_0}}$: gdy rozcieńczymy roztwór $n$-krotnie ($c_0$ maleje $n$ razy), **stopień dysocjacji $\alpha$ rośnie** (w przybliżeniu $\sqrt{n}$-krotnie).
   - ALE uwaga na stężenie jonów! Ze wzoru $[\text{H}^+] = c_0 \alpha \approx \sqrt{K_a \cdot c_0}$: po $n$-krotnym rozcieńczeniu **stężenie $[\text{H}^+]$ MALEJE** ($\sqrt{n}$-krotnie), mimo że wzrosła całkowita liczba jonów w zlewce (objętość wzrosła szybciej niż liczba zdysocjowanych cząsteczek)!
2. **Efekt wspólnego jonu:**
   Gdy do roztworu $\text{CH}_3\text{COOH}$ dodamy dobrze rozpuszczalnej soli o wspólnym anionie (np. $\text{CH}_3\text{COONa}$) albo mocnego kwasu (np. $\text{HCl}$, źródła wspólnego $\text{H}^+$), stężenie jednego z produktów dysocjacji gwałtownie rośnie. Zgodnie z regułą przekory równowaga $\text{CH}_3\text{COOH} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{H}^+$ przesuwa się **w lewo**: **stopień dysocjacji $\alpha$ kwasu octowego maleje**, podczas gdy **$K_a$ pozostaje stałe**!

## Przykłady obliczeniowe krok po kroku

```derivation
title: 'Przykład 1 – stosowanie uproszczonego prawa Ostwalda'
intro: 'Oblicz stopień dysocjacji $\alpha$ (w procentach) oraz stężenie molowe jonów $\text{H}^+$ w $0{,}10\ \text{mol/dm}^3$ wodnym roztworze kwasu octowego $\text{CH}_3\text{COOH}$ w temperaturze $25\ ^\circ\text{C}$ ($K_a = 1{,}8 \cdot 10^{-5}$).'
steps:
  - label: 'Krok 1 – Sprawdzenie warunku uproszczenia'
    eq: '\frac{c_0}{K_a} = \frac{0{,}10}{1{,}8 \cdot 10^{-5}} \approx 5556 \ge 400'
    op: 'Warunek jest spełniony – korzystamy ze wzoru uproszczonego'
    why: 'Zawsze najpierw sprawdzaj iloraz $\frac{c_0}{K_a}$ (albo po wyliczeniu sprawdź, czy $\alpha \le 5\%$).'
  - label: 'Krok 2 – Obliczenie stopnia dysocjacji α'
    eq: '\alpha = \sqrt{\frac{K_a}{c_0}} = \sqrt{\frac{1{,}8 \cdot 10^{-5}}{0{,}10}} = \sqrt{1{,}8 \cdot 10^{-4}} \approx 1{,}34 \cdot 10^{-2} = 1{,}34\%'
    op: 'Obliczamy stężenie jonów wodorowych'
  - label: 'Krok 3 – Stężenie jonów H⁺'
    eq: '[\text{H}^+] = c_0 \cdot \alpha = 0{,}10\ \frac{\text{mol}}{\text{dm}^3} \cdot 0{,}0134 = 1{,}34 \cdot 10^{-3}\ \frac{\text{mol}}{\text{dm}^3}'
final: '\alpha \approx 1{,}34\%, \qquad [\text{H}^+] \approx 1{,}34 \cdot 10^{-3}\ \frac{\text{mol}}{\text{dm}^3}'
result: 'Tylko nieco ponad $1\%$ cząsteczek kwasu octowego uległo dysocjacji – stąd słabe przewodnictwo prądu w porównaniu z $0{,}10\ \text{mol/dm}^3$ $\text{HCl}$.'
```

```derivation
title: 'Przykład 2 – kiedy NIE wolno pominąć (1 − α)! Pełne równanie kwadratowe'
intro: 'Oblicz stopień dysocjacji $\alpha$ kwasu mrówkowego $\text{HCOOH}$ ($K_a = 1{,}8 \cdot 10^{-4}$) w roztworze o stężeniu $c_0 = 0{,}010\ \text{mol/dm}^3$ w $25\ ^\circ\text{C}$.'
steps:
  - label: 'Krok 1 – Sprawdzenie warunku uproszczenia'
    eq: '\frac{c_0}{K_a} = \frac{0{,}010}{1{,}8 \cdot 10^{-4}} \approx 55{,}6 < 400'
    op: 'Nie wolno pominąć $-\alpha$ w mianowniku – używamy pełnego prawa Ostwalda!'
    why: 'Zastosowanie wzoru uproszczonego dałoby $\alpha \approx 13{,}4\%$, czyli błąd o niemal $1$ punkt procentowy.'
  - label: 'Krok 2 – Zapis równania kwadratowego'
    eq: 'K_a = \frac{c_0 \alpha^2}{1 - \alpha} \implies c_0 \alpha^2 + K_a \alpha - K_a = 0'
    op: 'Podstawiamy $c_0 = 0{,}010$ i $K_a = 1{,}8 \cdot 10^{-4}$, a potem mnożymy obustronnie przez $10^4$'
  - eq: '100\,\alpha^2 + 1{,}8\,\alpha - 1{,}8 = 0'
    op: 'Obliczamy wyróżnik $\Delta$ i dodatni pierwiastek'
  - label: 'Krok 3 – Rozwiązanie równania kwadratowego'
    eq: '\Delta = (1{,}8)^2 - 4 \cdot 100 \cdot (-1{,}8) = 3{,}24 + 720 = 723{,}24 \implies \sqrt{\Delta} \approx 26{,}89'
    op: 'Wyznaczamy $\alpha > 0$ (pierwiastek ujemny odrzucamy)'
  - eq: '\alpha = \frac{-1{,}8 + 26{,}89}{2 \cdot 100} = \frac{25{,}09}{200} \approx 0{,}1255 = 12{,}5\%'
final: '\alpha \approx 12{,}5\%'
result: 'Stężenie jonów wodorowych wynosi $[\text{H}^+] = 0{,}010 \cdot 0{,}1255 \approx 1{,}26 \cdot 10^{-3}\ \text{mol/dm}^3$.'
```

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – dysocjacja stopniowa kwasu fosforowego(V)'
prompt: 'Zapisz równania trzech stopni dysocjacji kwasu fosforowego(V) $\text{H}_3\text{PO}_4$ w wodzie (z użyciem jonów $\text{H}_3\text{O}^+$) oraz uszereguj drobiny $\text{H}_3\text{PO}_4$, $\text{H}_2\text{PO}_4^-$, $\text{HPO}_4^{2-}$ i $\text{PO}_4^{3-}$ według malejącego stężenia w roztworze wodnym tego kwasu.'
hint: 'W każdym kolejnym etapie cząsteczka lub anion przekazuje jeden proton $\text{H}^+$ cząsteczce wody $\text{H}_2\text{O}$, tworząc $\text{H}_3\text{O}^+$. Pamiętaj o nierówności $K_{a1} \gg K_{a2} \gg K_{a3}$.'
answer: |
  1. **I stopień:** $\text{H}_3\text{PO}_4 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{PO}_4^- + \text{H}_3\text{O}^+$
  2. **II stopień:** $\text{H}_2\text{PO}_4^- + \text{H}_2\text{O} \rightleftharpoons \text{HPO}_4^{2-} + \text{H}_3\text{O}^+$
  3. **III stopień:** $\text{HPO}_4^{2-} + \text{H}_2\text{O} \rightleftharpoons \text{PO}_4^{3-} + \text{H}_3\text{O}^+$

  Ponieważ $K_{a1} \gg K_{a2} \gg K_{a3}$ (każdy kolejny proton znacznie trudniej oderwać od jonu o coraz bardziej ujemnym ładunku), kolejność malejących stężeń to:
  $$
  [\text{H}_3\text{PO}_4] > [\text{H}_2\text{PO}_4^-] > [\text{HPO}_4^{2-}] > [\text{PO}_4^{3-}]
  $$
```

```reveal
title: 'Zadanie 2 – wyznaczanie stałej Ka ze stopnia dysocjacji'
prompt: 'W $0{,}050\ \text{mol/dm}^3$ roztworze słabego kwasu jednoprotonowego $\text{HX}$ stopień dysocjacji wynosi $\alpha = 2{,}0\%$. Oblicz stałą dysocjacji $K_a$ tego kwasu za pomocą pełnego wzoru Ostwalda i porównaj wynik z postacią uproszczoną.'
hint: 'Zamień najpierw procenty na ułamek dziesiętny: $\alpha = 2{,}0\% = 0{,}020$.'
idea: 'Podstaw $c_0 = 0{,}050$ i $\alpha = 0{,}020$ do wzoru $K_a = \frac{c_0 \alpha^2}{1 - \alpha}$.'
steps:
  - eq: 'K_a = \frac{c_0 \alpha^2}{1 - \alpha} = \frac{0{,}050 \cdot (0{,}020)^2}{1 - 0{,}020} = \frac{0{,}050 \cdot 4{,}0 \cdot 10^{-4}}{0{,}98} = \frac{2{,}0 \cdot 10^{-5}}{0{,}98} \approx 2{,}04 \cdot 10^{-5}'
    op: 'Porównujemy z wynikiem uproszczonym ($K_a \approx c_0 \alpha^2$)'
  - eq: 'K_{a,\text{upr}} = 0{,}050 \cdot (0{,}020)^2 = 2{,}0 \cdot 10^{-5}'
final: 'K_a \approx 2{,}04 \cdot 10^{-5} \quad (\text{uproszczone: } 2{,}0 \cdot 10^{-5})'
result: 'Ponieważ $\alpha = 2{,}0\% \le 5\%$, różnica między wynikiem dokładnym a uproszczonym wynosi jedynie ok. $2\%$.'
```

```reveal
title: 'Zadanie 3 – ile razy rozcieńczyć roztwór, by podwoić α?'
prompt: 'Ile razy należy rozcieńczyć wodą $0{,}20\ \text{mol/dm}^3$ roztwór amoniaku ($K_b = 1{,}8 \cdot 10^{-5}$) w stałej temperaturze, aby jego stopień dysocjacji $\alpha$ wzrósł dwukrotnie?'
hint: 'Sprawdź warunek $\frac{c_0}{K_b} \ge 400$ i zapisz stosunek $\frac{\alpha_2}{\alpha_1}$ z uproszczonego prawa Ostwalda.'
idea: 'Z zależności $\alpha \approx \sqrt{\frac{K_b}{c_0}}$ wyznacz stosunek stężeń $\frac{c_1}{c_2}$ dla $\frac{\alpha_2}{\alpha_1} = 2$.'
steps:
  - eq: '\frac{c_1}{K_b} = \frac{0{,}20}{1{,}8 \cdot 10^{-5}} \approx 11\,111 \ge 400 \implies \alpha_1 \approx 0{,}95\%'
    op: 'Po podwojeniu $\alpha_2 \approx 1{,}9\% \le 5\%$, więc dla obu stanów działa wzór uproszczony'
  - eq: '\frac{\alpha_2}{\alpha_1} = \frac{\sqrt{K_b / c_2}}{\sqrt{K_b / c_1}} = \sqrt{\frac{c_1}{c_2}} = 2'
    op: 'Podnosimy obie strony do kwadratu'
  - eq: '\frac{c_1}{c_2} = 4 \implies c_2 = \frac{0{,}20}{4} = 0{,}050\ \frac{\text{mol}}{\text{dm}^3}'
final: '\frac{V_2}{V_1} = \frac{c_1}{c_2} = 4'
result: 'Roztwór należy rozcieńczyć $4$-krotnie (dolać $3$ objętości wody na każdą $1$ objętość roztworu wyjściowego).'
```

```order
title: 'Ułóż kwasy w kolejności rosnącej mocy (od najsłabszego do najmocniejszego)'
task: 'Wykorzystaj wartości tablicowe $K_a$ w $25\ ^\circ\text{C}$ z tabeli w tej lekcji.'
items:
  - '$\text{HCN}$ ($K_a = 6{,}2 \cdot 10^{-10}$)'
  - '$\text{H}_2\text{CO}_3$ ($K_{a1} = 4{,}5 \cdot 10^{-7}$)'
  - '$\text{CH}_3\text{COOH}$ ($K_a = 1{,}8 \cdot 10^{-5}$)'
  - '$\text{HCOOH}$ ($K_a = 1{,}8 \cdot 10^{-4}$)'
  - '$\text{HF}$ ($K_a = 6{,}3 \cdot 10^{-4}$)'
  - '$\text{H}_3\text{PO}_4$ ($K_{a1} = 7{,}1 \cdot 10^{-3}$)'
```

## Sprawdź się

```quiz
title: Sprawdź się – dysocjacja i prawo Ostwalda
questions:
  - question: 'Do wodnego roztworu kwasu octowego $\text{CH}_3\text{COOH}$ w stałej temperaturze dolano wody destylowanej (rozcieńczono roztwór). Jak zmieniły się: stała dysocjacji $K_a$, stopień dysocjacji $\alpha$ oraz stężenie jonów $[\text{H}^+]$?'
    options:
      - text: '$K_a$ bez zmian, $\alpha$ wzrósł, $[\text{H}^+]$ zmalało'
        correct: true
      - text: '$K_a$ bez zmian, $\alpha$ wzrósł, $[\text{H}^+]$ wzrosło'
        feedback: 'Choć przybywa jonów $\text{H}^+$ z rozpadu cząsteczek, objętość rośnie szybciej – ze wzoru $[\text{H}^+] \approx \sqrt{K_a c_0}$ stężenie jonów maleje.'
      - text: '$K_a$ wzrosło, $\alpha$ wzrósł, $[\text{H}^+]$ zmalało'
        feedback: 'Stała dysocjacji $K_a$ nie zależy od stężenia – w stałej temperaturze pozostaje stała.'
      - text: '$K_a$ bez zmian, $\alpha$ zmalał, $[\text{H}^+]$ zmalało'
        feedback: 'Z prawa Ostwalda $\alpha \approx \sqrt{K_a / c_0}$ wynika, że przy spadku $c_0$ stopień dysocjacji rośnie.'
    explanation: 'Rozcieńczanie nie zmienia $K_a$, zwiększa stopień dysocjacji $\alpha \approx \sqrt{K_a / c_0}$, ale zmniejsza stężenie jonów $[\text{H}^+] \approx \sqrt{K_a c_0}$.'

  - question: 'Do $0{,}10\ \text{mol/dm}^3$ roztworu $\text{CH}_3\text{COOH}$ wsypano niewielką ilość stałego $\text{CH}_3\text{COONa}$ (bez zmiany objętości i temperatury). Co się stało ze stopniem dysocjacji kwasu octowego oraz jego stałą $K_a$?'
    options:
      - text: 'Stopień dysocjacji $\alpha$ zmalał, a $K_a$ pozostało bez zmian'
        correct: true
      - text: 'Zarówno $\alpha$, jak i $K_a$ zmalały'
        feedback: 'Stała $K_a$ zależy wyłącznie od temperatury i rodzaju substancji, nie zmienia się pod wpływem innych jonów.'
      - text: 'Stopień dysocjacji $\alpha$ wzrósł, a $K_a$ pozostało bez zmian'
        feedback: 'Dodanie wspólnego anionu $\text{CH}_3\text{COO}^-$ przesuwa równowagę dysocjacji w lewo, cofając dysocjację kwasu.'
      - text: 'Ani $\alpha$, ani $K_a$ się nie zmieniły'
        feedback: '$\text{CH}_3\text{COONa}$ jest mocnym elektrolitem dostarczającym jonów $\text{CH}_3\text{COO}^-$, co wywołuje efekt wspólnego jonu.'
    explanation: 'Dodatkowe jony $\text{CH}_3\text{COO}^-$ przesuwają równowagę $\text{CH}_3\text{COOH} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{H}^+$ w lewo (zmniejszając $\alpha$), przy stałej wartości $K_a$.'

  - question: 'Który warunek uprawnia do zastosowania uproszczonej postaci prawa Ostwalda $K \approx c_0 \alpha^2$?'
    options:
      - text: '$\frac{c_0}{K} \ge 400$ (równoważnie $\alpha \le 5\%$)'
        correct: true
      - text: '$\frac{c_0}{K} \le 400$ (równoważnie $\alpha \ge 5\%$)'
        feedback: 'Gdy $\frac{c_0}{K} < 400$, stopień dysocjacji przekracza $5\%$ i pominięcie $-\alpha$ w $(1-\alpha)$ wprowadza zbyt duży błąd.'
      - text: '$c_0 \ge 1{,}0\ \text{mol/dm}^3$ niezależnie od wartości $K$'
        feedback: 'Decyduje stosunek $c_0$ do $K$, a nie sama wartość $c_0$.'
      - text: 'Dotyczy wyłącznie elektrolitów mocnych'
        feedback: 'Prawo rozcieńczeń Ostwalda stosuje się wyłącznie do słabych elektrolitów.'
    explanation: 'Dla $\alpha \le 0{,}05$ wyrażenie $\frac{c_0}{K} = \frac{1 - \alpha}{\alpha^2} \ge \frac{0{,}95}{0{,}0025} = 380 \approx 400$, więc w mianowniku można przyjąć $1 - \alpha \approx 1$.'

  - question: 'Dlaczego w dysocjacji stopniowej kwasu $\text{H}_2\text{SO}_3$ stała $K_{a2}$ jest znacznie mniejsza od $K_{a1}$?'
    options:
      - text: 'Ponieważ w II etapie proton $\text{H}^+$ trzeba oderwać od ujemnie naładowanego anionu $\text{HSO}_3^-$, który przyciąga go elektrostatycznie znacznie silniej niż obojętna cząsteczka'
        correct: true
      - text: 'Ponieważ w II etapie kwas siarkowy(IV) staje się mocnym elektrolitem'
        feedback: 'Mniejsza stała oznacza słabszą, a nie mocniejszą dysocjację.'
      - text: 'Ponieważ anion $\text{SO}_3^{2-}$ natychmiast utlenia się do $\text{SO}_4^{2-}$'
        feedback: 'Relacja $K_{a1} \gg K_{a2}$ jest ogólna dla każdego kwasu wieloprotonowego i wynika z oddziaływań elektrostatycznych.'
      - text: 'Ponieważ w II etapie powstaje dwukrotnie mniej cząsteczek wody'
        feedback: 'W każdym etapie protolizy uczestniczy jedna cząsteczka wody.'
    explanation: 'Oderwanie kationu $\text{H}^+$ od ujemnego jonu $\text{HSO}_3^-$ wymaga pokonania silniejszego przyciągania elektrostatycznego niż oderwanie go od elektrycznie obojętnej cząsteczki $\text{H}_2\text{SO}_3$.'

  - question: 'Dwa słabe kwasy jednoprotonowe $\text{HA}$ ($K_a = 1{,}0 \cdot 10^{-5}$) i $\text{HB}$ ($K_a = 1{,}0 \cdot 10^{-7}$) mają w $25\ ^\circ\text{C}$ jednakowe stężenie $0{,}10\ \text{mol/dm}^3$. Ile razy większy jest stopień dysocjacji kwasu $\text{HA}$ niż kwasu $\text{HB}$?'
    options:
      - text: '$10$ razy'
        correct: true
      - text: '$100$ razy'
        feedback: 'Pamiętaj o pierwiastku we wzorze $\alpha \approx \sqrt{K_a / c_0}$: $\sqrt{100} = 10$.'
      - text: '$2$ razy'
        feedback: 'Różnica w wykładnikach to $2$ rzędy wielkości ($100\times$ większe $K_a$), a pierwiastek ze $100$ wynosi $10$.'
      - text: 'Oba mają taki sam stopień dysocjacji, bo mają takie samo stężenie'
        feedback: 'Przy tym samym $c_0$ wyższą wartość $\alpha$ ma kwas o większej stałej $K_a$.'
    explanation: 'Dla obu kwasów $c_0 / K_a \ge 400$, więc $\frac{\alpha_{\text{HA}}}{\alpha_{\text{HB}}} = \sqrt{\frac{1{,}0 \cdot 10^{-5}}{1{,}0 \cdot 10^{-7}}} = \sqrt{100} = 10$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - **Elektrolity mocne** dysocjują praktycznie całkowicie ($\rightarrow$), a **elektrolity słabe** ustalają stan równowagi ($\rightleftharpoons$); kwasy wieloprotonowe dysocjują **stopniowo** ($K_{a1} \gg K_{a2} \gg K_{a3}$).
  - **Stopień dysocjacji $\alpha = \frac{c_{\text{zdys}}}{c_0}$** zależy od stężenia, temperatury i obecności wspólnego jonu, natomiast **stała dysocjacji $K_a$ / $K_b$** zależy wyłącznie od rodzaju substancji, rozpuszczalnika i temperatury – i to ona obiektywnie wyznacza moc elektrolitu.
  - **Prawo rozcieńczeń Ostwalda:** $K = \frac{c_0 \alpha^2}{1 - \alpha}$; uproszczenie $\alpha \approx \sqrt{\frac{K}{c_0}}$ wolno stosować wyłącznie wtedy, gdy $\frac{c_0}{K} \ge 400$ ($\alpha \le 5\%$).
  - Przy rozcieńczaniu słabego elektrolitu $K$ jest stałe, $\alpha$ **rośnie**, ale stężenie jonów ($[\text{H}^+]$ lub $[\text{OH}^-]$) **maleje**; dodatek wspólnego jonu cofa dysocjację ($\alpha$ maleje).
```
