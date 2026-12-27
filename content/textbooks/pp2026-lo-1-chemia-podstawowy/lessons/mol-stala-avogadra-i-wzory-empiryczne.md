---
title: "Mol, stała Avogadra i ustalanie wzorów empirycznych"
requirements: ["I.1", "I.4"]
minutes: 45
status: recenzja
goals:
  - 'wyjaśnisz, czym jest mol oraz stała Avogadra, i przeliczysz liczbę moli na liczbę drobin oraz masę substancji,'
  - 'wyznaczysz masę molową związków chemicznych na podstawie mas atomowych z układu okresowego,'
  - 'ustalisz wzór empiryczny związku chemicznego ze składu procentowego lub masowego,'
  - 'wyznaczysz wzór rzeczywisty związku na podstawie wzoru empirycznego i masy molowej.'
keywords: [mol, stała Avogadra, masa molowa, wzór empiryczny, wzór rzeczywisty, skład procentowy]
---

## Dlaczego chemicy liczą atomy w wielkich paczkach?

Kiedy w kuchni odmierzasz łyżkę stołową wody, trzymasz w niej kilkaset tryliardów cząsteczek. W aptece farmaceuta odważa miligramy substancji czynnej do tabletki, a w fabryce inżynier miesza tony surowców nawozowych. W każdej z tych sytuacji liczenie pojedynczych atomów jest niewykonalne, choć reakcje chemiczne zawsze łączą je w ścisłych proporcjach liczbowych.

Aby powiązać wskazanie zwykłej wagi z niewidzialnym światem atomów, chemicy wprowadzili specjalną jednostkę liczności. Dzięki niej zrozumiesz, jak z masy próbki wyznaczyć dokładną liczbę cząsteczek i jak laboratoria identyfikują skład nieznanych substancji. Tę umiejętność wykorzystasz we wszystkich kolejnych obliczeniach: od stężeń roztworów i energetyki reakcji po wydajność syntez chemicznych.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja rozwija obliczenia z użyciem mas atomowych i mas wzorów. Otwórz wybraną kartę, jeśli chcesz odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Unit i masa cząsteczkowa'
    text: 'Masa atomowa w układzie okresowym jest podana w unitach ($\text{u}$). Masę wzoru związku obliczamy jako sumę mas wszystkich atomów zapisanych we wzorze.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: 'Wróć do lekcji o masach atomowych'
  - label: 'Skład procentowy związku'
    text: 'Udział masowy pierwiastka w związku to iloraz masy tego pierwiastka we wzorze i masy całego wzoru, wyrażony w procentach.'
    link: /lekcja/pp2026-sp-8-chemia/obliczenia-masowe-i-sklad-procentowy
    linkLabel: 'Wróć do lekcji o składzie procentowym'
```

## Mol i stała Avogadra

W codziennym życiu duże liczby przedmiotów grupujemy w paczki, takie jak tuzin jajek albo ryza pięciuset arkuszy papieru. W chemii taką jednostką liczności materii jest **mol** – zbiór zawierający zawsze ściśle określoną liczbę atomów, cząsteczek lub jonów. Mol **nie jest** jednak jednostką masy ani objętości: mol atomów wodoru i mol atomów żelaza zawierają tyle samo atomów, lecz mają zupełnie różne masy.

Atom węgla ma masę około $12\ \text{u}$, a atom tlenu około $16\ \text{u}$. Gdy odważysz $12\ \text{g}$ węgla oraz $16\ \text{g}$ tlenu, obie próbki zawierają dokładnie taką samą liczbę atomów. Tę niezmienną liczbę drobin przypadającą na jeden mol nazywamy **stałą Avogadra**. Stała Avogadra **nie jest** masą atomu i **nie zależy** od rodzaju substancji – dla każdego pierwiastka i związku ma zawsze tę samą wartość.

```callout
kind: definicja
title: 'Mol i stała Avogadra'
text: '**Mol** (symbol $\text{mol}$) to jednostka liczności materii. Jeden mol dowolnej substancji zawiera zawsze dokładnie tyle samo obiektów elementarnych (atomów, cząsteczek lub jonów), ile wynosi **stała Avogadra**: $N_A \approx 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$.'
```

Stała Avogadra łączy świat pojedynczych drobin ze skalą laboratorium. Jeden mol atomów węgla zawiera $6{,}02 \cdot 10^{23}$ atomów $\text{C}$. Jeden mol cząsteczek wody zawiera $6{,}02 \cdot 10^{23}$ cząsteczek $\text{H}_2\text{O}$.

Liczbę drobin $N$ obliczamy przez pomnożenie liczby moli $n$ przez stałą Avogadra:

$$
N = n \cdot N_A
$$

Zależność tę możemy też przekształcić, gdy znamy liczbę drobin i szukamy liczby moli:

$$
n = \frac{N}{N_A}
$$

## Masa molowa – most między wagą a molem

Masa jednego mola danej substancji to jej **masa molowa** (symbol $M$). Wyrażamy ją w gramach na mol ($\text{g/mol}$). Wartość liczbowa masy molowej jest dokładnie taka sama jak masa atomowa lub cząsteczkowa wyrażona w unitach.

Na przykład masa atomowa sodu wynosi $23\ \text{u}$, więc masa molowa sodu wynosi $23\ \text{g/mol}$. Masa cząsteczkowa wody wynosi $18\ \text{u}$, zatem jeden mol wody waży dokładnie $18\ \text{g}$.

Związek między masą próbki $m$, jej masą molową $M$ oraz liczbą moli $n$ opisuje prosty wzór:

$$
n = \frac{m}{M}
$$

```callout
kind: uwaga
title: 'Zawsze wskazuj, jakich drobin dotyczy mol'
text: 'Zapis „$1\ \text{mol}$ tlenu” bywa dwuznaczny, ponieważ tlen tworzy cząsteczki dwuatomowe. Jeden mol atomów tlenu ($\text{O}$) ma masę $16\ \text{g}$, natomiast jeden mol cząsteczek tlenu ($\text{O}_2$) ma masę $32\ \text{g}$.'
```

```derivation
title: 'Przykład 1: Ile moli i ile cząsteczek mieści się w próbce wody?'
intro: 'Dane: masa próbki wody $m = 9{,}0\ \text{g}$, masy atomowe $\text{H} = 1\ \text{u}$, $\text{O} = 16\ \text{u}$, stała Avogadra $N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$. Szukane: liczba moli $n$ oraz liczba cząsteczek $N$ wody.'
idea: 'Najpierw wyznaczamy masę molową wody, potem przeliczamy gramy na mole, a na końcu mnożymy liczbę moli przez stałą Avogadra.'
steps:
  - eq: 'M_{\text{H}_2\text{O}} = 2 \cdot 1\ \text{g/mol} + 16\ \text{g/mol} = 18\ \text{g/mol}'
    op: 'Obliczamy masę molową wody'
    why: 'W jednej cząsteczce wody są dwa atomy wodoru i jeden atom tlenu, więc sumujemy masy molowe wszystkich atomów ze wzoru.'
  - eq: 'n = \frac{m}{M_{\text{H}_2\text{O}}} = \frac{9{,}0\ \text{g}}{18\ \text{g/mol}} = 0{,}50\ \text{mol}'
    op: 'Dzielimy masę próbki przez masę molową'
    why: 'Gramy skracają się w liczniku i mianowniku, a wynik informuje, jaką część jednego mola stanowi odważona próbka.'
  - eq: 'N = n \cdot N_A = 0{,}50\ \text{mol} \cdot 6{,}02 \cdot 10^{23}\ \text{mol}^{-1} = 3{,}01 \cdot 10^{23}'
    op: 'Mnożymy liczbę moli przez stałą Avogadra'
    why: 'Każdy mol zawiera $6{,}02 \cdot 10^{23}$ cząsteczek, zatem połowa mola zawiera dokładnie połowę tej liczby.'
final: 'n = 0{,}50\ \text{mol},\quad N = 3{,}01 \cdot 10^{23}\ \text{cząsteczek H}_2\text{O}'
result: 'W $9{,}0\ \text{g}$ wody znajduje się $0{,}50\ \text{mol}$, czyli $3{,}01 \cdot 10^{23}$ cząsteczek $\text{H}_2\text{O}$.'
```

## Wzór empiryczny a wzór rzeczywisty

Wyobraź sobie analizę nieznanej białej substancji w laboratorium kryminalistycznym lub farmaceutycznym. Aparat pomiarowy podaje jedynie procentowy skład masowy pierwiastków: $40{,}0\%$ węgla, $6{,}7\%$ wodoru i $53{,}3\%$ tlenu. Z takiego pomiaru wyznaczysz wyłącznie najprostszy całkowity stosunek liczb atomów w związku.

Ten najprostszy stosunek liczb atomów nazywamy **wzorem empirycznym** (elementarnym). Wzór empiryczny **nie musi** jednak przedstawiać prawdziwej, samodzielnej cząsteczki, ponieważ różne związki mogą mieć takie same proporcje pierwiastków. Na przykład stosunek $\text{CH}_2\text{O}$ mają jednocześnie metanal ($\text{CH}_2\text{O}$), kwas octowy ($\text{C}_2\text{H}_4\text{O}_2$), kwas mlekowy ($\text{C}_3\text{H}_6\text{O}_3$) oraz glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$).

Prawdziwą liczbę atomów w pojedynczej cząsteczce podaje dopiero **wzór rzeczywisty** (sumaryczny). Wzór rzeczywisty różni się więc od wzoru empirycznego tym, że uwzględnia całkowitą wielkość cząsteczki, a nie tylko proporcje jej składników.

```scene
model: chemia/stechiometria-waga
title: 'Ten sam skład procentowy, różne wzory rzeczywiste'
caption: 'Porównaj linijki mas związków o wzorze empirycznym CH₂O. Zwróć uwagę na granice kolorów oraz udziały procentowe pierwiastków.'
height: 480
start: steps
params: { tryb: masa, zwiazek: CH2O, suma: true, procenty: true }
controls:
  - id: zwiazek
    label: Związek
    type: choice
    options:
      - { value: CH2O, label: 'CH₂O (metanal)' }
      - { value: C2H4O2, label: 'C₂H₄O₂ (kwas octowy)' }
      - { value: C3H6O3, label: 'C₃H₆O₃ (kwas mlekowy)' }
      - { value: C6H12O6, label: 'C₆H₁₂O₆ (glukoza)' }
      - { value: C2H3O2, label: 'C₂H₃O₂ (wzór empiryczny)' }
      - { value: C4H6O4, label: 'C₄H₆O₄ (kwas bursztynowy)' }
steps:
  - title: 'Najprostszy wzór CH₂O'
    text: 'Dla metanalu stosunek atomów wynosi $\text{C} : \text{H} : \text{O} = 1 : 2 : 1$. Węgiel stanowi $40{,}0\%$, wodór $6{,}7\%$, a tlen $53{,}3\%$ masy.'
    focus: linijka
    state: { zwiazek: CH2O, suma: true, procenty: true }
  - title: 'Kwas octowy: krotność równa 2'
    text: 'W cząsteczce $\text{C}_2\text{H}_4\text{O}_2$ jest dwa razy więcej atomów każdego pierwiastka, więc masa rośnie z $30\ \text{u}$ do $60\ \text{u}$. Udziały procentowe pozostają identyczne.'
    focus: sklad
    state: { zwiazek: C2H4O2, suma: true, procenty: true }
  - title: 'Glukoza: krotność równa 6'
    text: 'Glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$) ma masę $180\ \text{u}$, czyli dokładnie sześć razy większą od masy wzoru empirycznego $\text{CH}_2\text{O}$. Granice udziałów na linijce ani drgnęły.'
    focus: suma
    state: { zwiazek: C6H12O6, suma: true, procenty: true }
  - title: 'Inny przykład: kwas bursztynowy'
    text: 'Porównaj wzór empiryczny $\text{C}_2\text{H}_3\text{O}_2$ ($59\ \text{u}$) z rzeczywistym wzorem kwasu bursztynowego $\text{C}_4\text{H}_6\text{O}_4$ ($118\ \text{u}$). Aby odróżnić oba wzory, potrzebna jest masa molowa.'
    state: { zwiazek: C4H6O4, suma: true, procenty: true }
parts:
  - id: linijka
    name: 'Linijka udziałów masowych'
    text: 'Pionowe kreski pokazują podział masy cząsteczki między poszczególne pierwiastki.'
  - id: sklad
    name: 'Skład procentowy'
    text: 'Udział masowy każdego pierwiastka nie zależy od krotności $k$, dlatego sam skład procentowy daje tylko wzór empiryczny.'
  - id: suma
    name: 'Masa molowa i krotność'
    text: 'Iloraz masy molowej związku i masy wzoru empirycznego daje krotność $k$, przez którą mnożymy indeksy.'
```

Aby ustalić **wzór rzeczywisty** (sumaryczny), który podaje dokładną liczbę atomów w jednej cząsteczce, potrzebujemy dwóch informacji. Pierwszą jest skład procentowy (lub masowy), a drugą jest masa molowa związku $M$.

```steps
title: 'Algorytm ustalania wzoru empirycznego i rzeczywistego'
steps:
  - icon: '1️⃣'
    title: 'Przyjmij $100\ \text{g}$ substancji'
    text: 'Jeśli w zadaniu podano skład procentowy, przyjmij masę próbki równą $100\ \text{g}$. Wtedy każdy procent zamienia się bezpośrednio na liczbę gramów danego pierwiastka.'
  - icon: '2️⃣'
    title: 'Przelicz masy pierwiastków na mole'
    text: 'Dla każdego pierwiastka oblicz liczbę moli jego atomów ze wzoru $n = \frac{m}{M}$. Stosunek liczb moli jest równy stosunkowi liczb atomów.'
  - icon: '3️⃣'
    title: 'Wyznacz najmniejszy stosunek całkowity'
    text: 'Podziel wszystkie obliczone liczby moli przez najmniejszą z nich. Jeśli otrzymasz ułamek (np. $1{,}5$), pomnóż wszystkie wyniki przez odpowiednią małą liczbę całkowitą (np. $2$), aby uzyskać wzór empiryczny.'
  - icon: '4️⃣'
    title: 'Oblicz krotność $k$ z masy molowej'
    text: 'Policz masę wzoru empirycznego $M_{\text{emp}}$, a następnie podziel rzeczywistą masę molową związku przez $M_{\text{emp}}$: $k = \frac{M}{M_{\text{emp}}}$. Pomnóż indeksy wzoru empirycznego przez $k$.'
done: 'Znam algorytm wyznaczania obu wzorów'
```

```scene
model: chemia/wzor-minimalny
title: Czy z proporcji atomów odczytasz wielkość cząsteczki?
experiment: Poszukaj trzech różnych wzorów o proporcji C do H do O równej 1 do 2 do 1.
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Mnożnik
    min: 1
    max: 6
    step: 1
    value: 1
steps:
  - title: Najprostszy stosunek
    text: Jeden węgiel, dwa wodory i jeden tlen. Każdy rząd jest porcją do liczenia atomów, bez informacji o wiązaniach.
    state:
      wartosc: 1
  - title: Podwojenie
    text: Wszystkich atomów jest dwa razy więcej. Podziel każdy wynik przez dwa. Proporcja pozostaje ta sama.
    state:
      wartosc: 2
  - title: Dodatkowa informacja
    text: Jeśli masa molowa wynosi 180 g/mol, dzielimy ją przez 30 g/mol dla CH₂O. Sześć porcji daje wzór cząsteczkowy glukozy.
    state:
      wartosc: 6
```

## Obliczenia krok po kroku

Sprawdźmy działanie algorytmu na dwóch typowych przykładach: najpierw dla związku nieorganicznego, a następnie dla związku organicznego.

```derivation
title: 'Przykład 2: Ustalanie wzoru empirycznego tlenku żelaza'
intro: 'Dane: tlenek żelaza zawiera $70{,}0\%$ żelaza i $30{,}0\%$ tlenu. Masy molowe: $M_{\text{Fe}} = 56\ \text{g/mol}$, $M_{\text{O}} = 16\ \text{g/mol}$. Szukane: wzór empiryczny tlenku.'
idea: 'Przyjmujemy $100\ \text{g}$ tlenku, wyznaczamy liczby moli atomów żelaza i tlenu, a następnie skracamy ich stosunek do najmniejszych liczb całkowitych.'
steps:
  - eq: 'm_{\text{Fe}} = 70{,}0\ \text{g},\quad m_{\text{O}} = 30{,}0\ \text{g}'
    op: 'Odczytujemy masy pierwiastków w $100\ \text{g}$ związku'
    why: 'W próbce o masie $100\ \text{g}$ wartość procentowa jest liczbowo równa masie w gramach.'
  - eq: 'n_{\text{Fe}} = \frac{70{,}0\ \text{g}}{56\ \text{g/mol}} = 1{,}25\ \text{mol}'
    op: 'Obliczamy liczbę moli atomów żelaza'
    why: 'Dzielimy masę żelaza przez jego masę molową odczytaną z układu okresowego.'
  - eq: 'n_{\text{O}} = \frac{30{,}0\ \text{g}}{16\ \text{g/mol}} = 1{,}875\ \text{mol}'
    op: 'Obliczamy liczbę moli atomów tlenu'
    why: 'Szukamy liczby moli pojedynczych atomów tlenu w sieci krystalicznej, więc dzielimy przez $16\ \text{g/mol}$, a nie przez $32\ \text{g/mol}$.'
  - eq: 'n_{\text{Fe}} : n_{\text{O}} = \frac{1{,}25}{1{,}25} : \frac{1{,}875}{1{,}25} = 1 : 1{,}5'
    op: 'Dzielimy obie wartości przez mniejszą liczbę ($1{,}25$)'
    why: 'Dzielenie przez najmniejszą wartość natychmiast sprowadza pierwszy wyraz stosunku do jedynki.'
  - eq: '1 : 1{,}5 = 2 : 3'
    op: 'Mnożymy oba wyrazy przez $2$'
    why: 'Indeksy stechiometryczne muszą być liczbami całkowitymi; ułamek $1{,}5$ znika po pomnożeniu przez $2$.'
final: '\text{Fe}_2\text{O}_3'
result: 'Szukany związek to tlenek żelaza(III) o wzorze empirycznym **$\text{Fe}_2\text{O}_3$**.'
```

```reveal
title: 'Zadanie do przećwiczenia: Wzór empiryczny i rzeczywisty związku organicznego'
prompt: 'Związek organiczny zawiera $40{,}0\%$ węgla, $6{,}7\%$ wodoru i $53{,}3\%$ tlenu, a jego masa molowa wynosi $M = 180\ \text{g/mol}$. Wyznacz wzór empiryczny oraz wzór rzeczywisty tego związku ($M_{\text{C}} = 12\ \text{g/mol}$, $M_{\text{H}} = 1\ \text{g/mol}$, $M_{\text{O}} = 16\ \text{g/mol}$).'
hint: 'Najpierw oblicz liczby moli atomów $\text{C}$, $\text{H}$ i $\text{O}$ w $100\ \text{g}$ związku. Potem oblicz masę wzoru empirycznego i podziel $180\ \text{g/mol}$ przez ten wynik.'
idea: 'Ze składu procentowego otrzymujemy najprostszy stosunek atomów, a z ilorazu mas molowych wyznaczamy krotność $k$.'
steps:
  - eq: 'n_{\text{C}} = \frac{40{,}0\ \text{g}}{12\ \text{g/mol}} \approx 3{,}33\ \text{mol},\quad n_{\text{H}} = \frac{6{,}7\ \text{g}}{1\ \text{g/mol}} = 6{,}7\ \text{mol},\quad n_{\text{O}} = \frac{53{,}3\ \text{g}}{16\ \text{g/mol}} \approx 3{,}33\ \text{mol}'
    op: 'Przeliczamy masy w $100\ \text{g}$ związku na mole atomów'
    why: 'Stosunek molowy pierwiastków jest dokładnie równy stosunkowi liczb ich atomów w cząsteczce.'
  - eq: 'n_{\text{C}} : n_{\text{H}} : n_{\text{O}} = \frac{3{,}33}{3{,}33} : \frac{6{,}7}{3{,}33} : \frac{3{,}33}{3{,}33} \approx 1 : 2 : 1'
    op: 'Dzielimy przez najmniejszą wartość ($3{,}33$) i odczytujemy wzór empiryczny $\text{CH}_2\text{O}$'
    why: 'Drobna różnica ($6{,}7 / 3{,}33 \approx 2{,}01$) wynika wyłącznie z zaokrąglenia danych procentowych do jednego miejsca po przecinku.'
  - eq: 'M_{\text{emp}} = (12 + 2 \cdot 1 + 16)\ \text{g/mol} = 30\ \text{g/mol}'
    op: 'Obliczamy masę molową wzoru empirycznego $\text{CH}_2\text{O}$'
    why: 'Porównanie tej masy z rzeczywistą masą molową pokaże, ile razy cząsteczka jest większa od wzoru empirycznego.'
  - eq: 'k = \frac{180\ \text{g/mol}}{30\ \text{g/mol}} = 6'
    op: 'Wyznaczamy krotność $k$ i mnożymy indeksy wzoru $\text{CH}_2\text{O}$ przez $6$'
    why: 'Każdy indeks w $\text{CH}_2\text{O}$ mnożymy przez $6$, otrzymując wzór $\text{C}_6\text{H}_{12}\text{O}_6$.'
final: '\text{wzór empiryczny: CH}_2\text{O},\quad \text{wzór rzeczywisty: C}_6\text{H}_{12}\text{O}_6'
result: 'Wzór empiryczny tego związku to **$\text{CH}_2\text{O}$**, a wzór rzeczywisty to **$\text{C}_6\text{H}_{12}\text{O}_6$** (np. glukoza).'
```

## Sprawdź się

```quiz
title: 'Mol, stała Avogadra i wzory empiryczne'
questions:
  - question: 'Ile atomów węgla znajduje się w $2{,}0\ \text{mol}$ atomów węgla? Przyjmij $N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$.'
    options:
      - text: '$3{,}01 \cdot 10^{23}$'
        feedback: 'Podzielono stałą Avogadra przez $2$ zamiast pomnożyć ją przez liczbę moli.'
      - text: '$6{,}02 \cdot 10^{23}$'
        feedback: 'To jest liczba atomów w jednym molu, a pytanie dotyczy dwóch moli.'
      - text: '$1{,}204 \cdot 10^{24}$'
        correct: true
      - text: '$24\ \text{atomy}$'
        feedback: 'Liczba $24\ \text{g}$ to masa dwóch moli węgla, a nie liczba atomów.'
    explanation: 'Liczbę atomów obliczamy ze wzoru $N = n \cdot N_A = 2{,}0 \cdot 6{,}02 \cdot 10^{23} = 12{,}04 \cdot 10^{23} = 1{,}204 \cdot 10^{24}$.'

  - question: 'Która z podanych próbek zawiera dokładnie $0{,}25\ \text{mol}$ cząsteczek? ($M_{\text{H}} = 1\ \text{g/mol}$, $M_{\text{C}} = 12\ \text{g/mol}$, $M_{\text{O}} = 16\ \text{g/mol}$.)'
    options:
      - text: '$11\ \text{g}$ $\text{CO}_2$'
        correct: true
      - text: '$11\ \text{g}$ $\text{H}_2\text{O}$'
        feedback: 'Masa molowa wody to $18\ \text{g/mol}$, więc $0{,}25\ \text{mol}$ wody waży $4{,}5\ \text{g}$.'
      - text: '$16\ \text{g}$ $\text{O}_2$'
        feedback: 'Masa molowa cząsteczek $\text{O}_2$ to $32\ \text{g/mol}$, więc $16\ \text{g}$ stanowi $0{,}50\ \text{mol}$ cząsteczek $\text{O}_2$.'
      - text: '$12\ \text{g}$ $\text{CH}_4$'
        feedback: 'Masa molowa metanu to $16\ \text{g/mol}$, więc $12\ \text{g}$ stanowi $0{,}75\ \text{mol}$.'
    explanation: 'Masa molowa $\text{CO}_2$ wynosi $12 + 2 \cdot 16 = 44\ \text{g/mol}$. Po podzieleniu $11\ \text{g}$ przez $44\ \text{g/mol}$ otrzymujemy dokładnie $0{,}25\ \text{mol}$.'

  - question: 'Związek azotu i tlenu ma wzór empiryczny $\text{NO}_2$, a jego masa molowa wynosi $92\ \text{g/mol}$. Jaki jest jego wzór rzeczywisty? ($M_{\text{N}} = 14\ \text{g/mol}$, $M_{\text{O}} = 16\ \text{g/mol}$.)'
    options:
      - text: '$\text{NO}_2$'
        feedback: 'Masa molowa $\text{NO}_2$ wynosi $46\ \text{g/mol}$, czyli dwa razy mniej niż podano w zadaniu.'
      - text: '$\text{N}_2\text{O}_4$'
        correct: true
      - text: '$\text{N}_2\text{O}_2$'
        feedback: 'Wzór $\text{N}_2\text{O}_2$ ma stosunek atomów $1 : 1$, a nie $1 : 2$.'
      - text: '$\text{N}_3\text{O}_6$'
        feedback: 'Masa molowa $\text{N}_3\text{O}_6$ wynosiłaby $3 \cdot 46 = 138\ \text{g/mol}$.'
    explanation: 'Masa wzoru empirycznego $\text{NO}_2$ wynosi $14 + 2 \cdot 16 = 46\ \text{g/mol}$. Krotność wynosi $k = \frac{92}{46} = 2$, więc wzór rzeczywisty to $\text{N}_2\text{O}_4$.'

  - question: 'Dlaczego sam skład procentowy nie wystarcza do odróżnienia kwasu octowego ($\text{C}_2\text{H}_4\text{O}_2$) od glukozy ($\text{C}_6\text{H}_{12}\text{O}_6$)?'
    options:
      - text: 'Ponieważ oba związki mają taką samą masę molową.'
        feedback: 'Masa molowa kwasu octowego to $60\ \text{g/mol}$, a glukozy aż $180\ \text{g/mol}$.'
      - text: 'Ponieważ oba związki mają identyczny wzór empiryczny $\text{CH}_2\text{O}$ i taki sam skład procentowy.'
        correct: true
      - text: 'Ponieważ oba związki nie zawierają tlenu.'
        feedback: 'Oba związki zawierają węgiel, wodór i tlen.'
      - text: 'Ponieważ skład procentowy służy wyłącznie do badania związków nieorganicznych.'
        feedback: 'Skład procentowy stosujemy zarówno do związków nieorganicznych, jak i organicznych.'
    explanation: 'Zarówno $\text{C}_2\text{H}_4\text{O}_2$, jak i $\text{C}_6\text{H}_{12}\text{O}_6$ mają stosunek atomów $\text{C} : \text{H} : \text{O} = 1 : 2 : 1$. Do wyznaczenia wzoru rzeczywistego niezbędna jest masa molowa.'
```

## Podsumowanie

- **Mol ($\text{mol}$)** to jednostka liczności materii odpowiadająca liczbie drobin równej **stałej Avogadra** ($N_A \approx 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$).
- **Masa molowa ($M$)** wyrażona w $\text{g/mol}$ ma tę samą wartość liczbową co masa atomowa lub cząsteczkowa w unitach; łączy masę próbki z liczbą moli wzorem $n = \frac{m}{M}$.
- **Wzór empiryczny** podaje najprostszy całkowity stosunek liczb atomów pierwiastków i wyznaczamy go ze składu procentowego lub masowego.
- **Wzór rzeczywisty** określa dokładną liczbę atomów w cząsteczce; otrzymujemy go, mnożąc indeksy wzoru empirycznego przez krotność $k = \frac{M}{M_{\text{emp}}}$.
