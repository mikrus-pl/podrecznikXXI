---
title: "Sześć najważniejszych kwasów: wzory, nazwy i modele"
requirements: ["VI.1"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz i zapiszesz wzory oraz nazwy sześciu kluczowych kwasów: HCl(aq), HNO₃, H₂SO₄, H₂CO₃, H₃PO₄ i CH₃COOH,'
  - 'odróżnisz gaz chlorowodór HCl(g) od jego wodnego roztworu, czyli kwasu chlorowodorowego HCl(aq),'
  - 'wskażesz resztę kwasową w każdym z sześciu kwasów i określisz jej wartościowość na podstawie liczby odrywanych atomów wodoru,'
  - 'zbudujesz i odczytasz modele cząsteczek pięciu kwasów tlenowych oraz chlorowodoru.'
keywords: [kwas, kwas beztlenowy, kwas tlenowy, chlorowodór, kwas chlorowodorowy, reszta kwasowa, wartościowość reszty kwasowej, wzór sumaryczny, model cząsteczki]
---

## Cytryna, woda gazowana i żołądek – co je łączy?

Wyciskasz kroplę soku z cytryny na język i od razu czujesz charakterystyczny, kwaśny smak. Otwierasz butelkę wody gazowanej – na języku delikatnie szczypią bąbelki. W kuchennej szafce stoi butelka octu o ostrym zapachu, a w Twoim żołądku przez całą dobę pracuje ciecz, która potrafi strawić białko z obiadu i zniszczyć większość bakterii z jedzenia.

Wszystkie te substancje mają wspólny mianownik: zawierają **kwasy**. Słowo „kwas” brzmi czasem groźnie, ale w chemii nie oznacza wyłącznie żrącej cieczy z filmu przygodowego. Część kwasów – jak kwas węglowy w wodzie gazowanej czy rozcieńczony kwas octowy w marynacie – spotykamy w kuchni niemal codziennie. Inne, jak stężony kwas siarkowy(VI) czy azotowy(V), wymagają w pracowni okularów ochronnych i rękawic.

Dlaczego jednak tak różne substancje trafiły do jednej chemicznej rodziny? Odpowiedź kryje się w budowie ich cząsteczek.

## Z czego składa się cząsteczka kwasu?

Przyjrzyj się wzorom sześciu kwasów, z którymi będziesz pracować w tym rozdziale:

$$
\begin{gathered}\text{HCl(aq)}, \quad \text{HNO}_3, \quad \text{H}_2\text{SO}_4, \\ \text{H}_2\text{CO}_3, \quad \text{H}_3\text{PO}_4, \quad \text{CH}_3\text{COOH}\end{gathered}
$$

Co rzuca się w oczy niemal od razu? W każdym wzorze pojawia się **wodór** ($\text{H}$)! W pięciu pierwszych wzorach atomy wodoru stoją na samym początku, a w kwasie octowym ($\text{CH}_3\text{COOH}$) ten najważniejszy atom wodoru znajduje się na samym końcu, w grupie $-\text{COOH}$.

Zobacz to na modelach: wybierz kwas i sprawdź, co zostaje po odłączeniu atomów wodoru.

```scene
model: chemia/dysocjacja
title: 'Kwas = atomy wodoru + reszta kwasowa'
caption: 'Modele kulkowe sześciu kwasów z lekcji. Wielkości atomów i długości wiązań są umowne. O tym, że odłączone atomy wodoru są w wodzie jonami, dowiesz się w lekcji o dysocjacji.'
height: 440
params: { jony: false, rownanie: false }
controls:
  - id: zwiazek
    label: Kwas
    type: choice
    options: [{ value: hcl, label: 'HCl' }, { value: hno3, label: 'HNO₃' }, { value: h2so4, label: 'H₂SO₄' }, { value: h2co3, label: 'H₂CO₃' }, { value: h3po4, label: 'H₃PO₄' }, { value: ch3cooh, label: 'CH₃COOH' }]
  - { id: rozpad, label: Odłącz atomy wodoru (w wodzie), type: toggle, value: false }
steps:
  - title: Najprostsza cząsteczka
    text: 'Chlorowodór to tylko dwa atomy: biały **wodór** i zielony **chlor**. Kreska między nimi to wiązanie. Przerywana ramka otacza **resztę kwasową** – tu jest nią sam atom chloru.'
    state: { zwiazek: hcl, rozpad: false }
  - title: W wodzie wodór się odłącza
    text: 'Gaz $\text{HCl(g)}$ trafił do wody i stał się **kwasem chlorowodorowym** $\text{HCl(aq)}$ – popatrz, jak zmieniła się nazwa nad zlewką. Odłączył się **1** atom wodoru, więc reszta kwasowa $\text{Cl}$ ma wartościowość **I**.'
    state: { zwiazek: hcl, rozpad: true }
  - title: Reszta kwasowa z kilku atomów
    text: 'W kwasie azotowym(V) w ramce zostają cztery atomy: azot i trzy tleny. Atom wodoru jest jeden, więc reszta $\text{NO}_3$ też ma wartościowość **I**.'
    state: { zwiazek: hno3, rozpad: true }
  - title: 'Dwa wodory – wartościowość II'
    text: 'Od cząsteczki kwasu siarkowego(VI) odłączają się **2** atomy wodoru. Reszta kwasowa $\text{SO}_4$ ma więc wartościowość **II**.'
    state: { zwiazek: h2so4, rozpad: true }
  - title: 'Trzy wodory – wartościowość III'
    text: 'Kwas fosforowy(V) oddaje aż **3** atomy wodoru. Reszta $\text{PO}_4$ ma wartościowość **III**.'
    state: { zwiazek: h3po4, rozpad: true }
  - title: 'Pułapka: kwas octowy'
    text: 'W cząsteczce są **4** atomy wodoru, ale odłącza się tylko **jeden** – ten przy tlenie. Trzy wodory przy węglu zostają w ramce. Reszta $\text{CH}_3\text{COO}$ ma wartościowość **I**.'
    state: { zwiazek: ch3cooh, rozpad: true }
  - title: Twoja kolej
    text: 'Przed Tobą kwas węglowy. Ile atomów wodoru się odłączy i jaką wartościowość ma reszta $\text{CO}_3$? Sprawdź przełącznikiem pod sceną.'
    state: { zwiazek: h2co3, rozpad: false }
parts:
  - id: wodor
    name: Atomy wodoru, które się odłączają
    text: 'Białe kulki z limonkową obwódką. To one nadają związkowi właściwości kwasowe – w wodzie odłączają się od cząsteczki.'
  - id: reszta
    name: Reszta kwasowa
    text: 'Wszystko, co zostaje z cząsteczki kwasu po oderwaniu atomów wodoru (w ramce). Jej wartościowość równa się liczbie oderwanych atomów wodoru.'
  - id: woda
    name: Zlewka z wodą
    text: 'Atomy wodoru odłączają się dopiero w wodzie. Dlatego gaz chlorowodór $\text{HCl(g)}$ staje się kwasem chlorowodorowym $\text{HCl(aq)}$ dopiero po rozpuszczeniu w wodzie.'
  - id: rownanie
    name: Podpis pod zlewką
    text: 'Wzór reszty kwasowej i jej wartościowość. Porównaj je z tabelą sześciu kwasów w lekcji.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Ten znak zobaczysz na butelkach stężonych kwasów. W pracowni pracuje się z nimi w okularach ochronnych i rękawicach.'
```

Wyobraź sobie cząsteczkę kwasu jak mały zestaw z dwóch części:

1. **Atomu lub atomów wodoru**, które w wodzie potrafią się odłączyć.
2. **Reszty kwasowej** – czyli tego wszystkiego, co „zostaje” z cząsteczki po oderwaniu tych atomów wodoru.

```callout
kind: definicja
title: Kwasy i reszta kwasowa
text: '**Kwasy** to związki chemiczne, których cząsteczki składają się z atomu (lub atomów) wodoru oraz **reszty kwasowej**. **Reszta kwasowa** to część cząsteczki kwasu pozostająca po oderwaniu atomów wodoru nadających związkowi właściwości kwasowe.'
```

Jak ustalić **wartościowość reszty kwasowej**? Tu chemia robi nam piękny prezent – nie trzeba niczego zgadywać! Atom wodoru jest zawsze jednowartościowy (ma wartościowość I). Dlatego **wartościowość całej reszty kwasowej równa się dokładnie liczbie odrywanych atomów wodoru** w cząsteczce kwasu:

- w $\text{HCl}$ jest $1$ atom wodoru $\rightarrow$ reszta $\text{Cl}$ ma wartościowość **I**,
- w $\text{HNO}_3$ jest $1$ atom wodoru $\rightarrow$ reszta $\text{NO}_3$ ma wartościowość **I**,
- w $\text{H}_2\text{SO}_4$ są $2$ atomy wodoru $\rightarrow$ reszta $\text{SO}_4$ ma wartościowość **II**,
- w $\text{H}_2\text{CO}_3$ są $2$ atomy wodoru $\rightarrow$ reszta $\text{CO}_3$ ma wartościowość **II**,
- w $\text{H}_3\text{PO}_4$ są $3$ atomy wodoru $\rightarrow$ reszta $\text{PO}_4$ ma wartościowość **III**.

```callout
kind: uwaga
title: 'Pułapka w kwasie octowym: nie wszystkie wodory się odrywają!'
text: 'We wzorze kwasu octowego ($\text{CH}_3\text{COOH}$) widzisz aż cztery atomy wodoru. Trzy z nich są jednak bardzo mocno związane z pierwszym atomem węgla (w grupie $-\text{CH}_3$) i w wodzie **nigdy się nie odrywają**. Odrywa się wyłącznie **jeden** atom wodoru – ten zapisany na samym końcu, przy tlenie w grupie $-\text{COOH}$. Dlatego reszta kwasowa $\text{CH}_3\text{COO}$ ma wartościowość **I**, a nie IV!'
```

## Kwas beztlenowy i kwasy tlenowe – wielki przegląd sześciu kwasów

Kiedy spojrzysz na skład reszty kwasowej, od razu podzielisz kwasy na dwie proste grupy:

- **Kwasy beztlenowe** – ich reszta kwasowa **nie zawiera** atomów tlenu. Z naszej szóstki należy tu jeden kwas: **kwas chlorowodorowy (kwas solny)** $\text{HCl(aq)}$.
- **Kwasy tlenowe** – ich reszta kwasowa **zawiera** atomy tlenu. Należą tu pozostałe pięć kwasów: $\text{HNO}_3$, $\text{H}_2\text{SO}_4$, $\text{H}_2\text{CO}_3$, $\text{H}_3\text{PO}_4$ oraz kwas octowy $\text{CH}_3\text{COOH}$.

Zanim przejdziemy do tabeli, zatrzymajmy się na chwilę przy pierwszym z nich, bo bardzo łatwo tu o pomyłkę w nazwie.

### Chlorowodór HCl(g) a kwas chlorowodorowy HCl(aq)

Czysty $\text{HCl}$ w temperaturze pokojowej **nie jest cieczą** – to bezbarwny gaz o bardzo ostrym, duszącym zapachu. Nazywamy go **chlorowodorem** i dla jasności dopisujemy w nawiasie małą literę `(g)` (jak *gaz*): $\text{HCl(g)}$.

Chlorowodór znakomicie rozpuszcza się w wodzie (w jednym litrze chłodnej wody potrafi rozpuścić się kilkaset litrów tego gazu!). Dopiero **wodny roztwór chlorowodoru** jest kwasem – nazywamy go **kwasem chlorowodorowym** (nazwa zwyczajowa: **kwas solny**) i oznaczamy symbolem $\text{HCl(aq)}$. Skrót `(aq)` pochodzi od łacińskiego słowa *aqua*, czyli woda.

```callout
kind: zapamietaj
title: 'Ten sam wzór $\text{HCl}$, dwie różne substancje'
text: '$\text{HCl(g)}$ to **chlorowodór** – czysty gaz zbudowany z dwuatomowych cząsteczek. Dopiero po rozpuszczeniu go w wodzie powstaje **kwas chlorowodorowy (solny)** oznaczany jako $\text{HCl(aq)}$.'
```

### Zestawienie wszystkich sześciu kwasów

Poniższa tabela porządkuje wzory, nazwy, typy i reszty kwasowe wszystkich sześciu kwasów, które poznajesz w tym rozdziale.

| Nazwa systematyczna (i zwyczajowa) | Wzór sumaryczny | Rodzaj kwasu | Reszta kwasowa | Wartościowość reszty | Skład jednej cząsteczki |
|---|---|---|---|---|---|
| kwas chlorowodorowy (kwas solny) | $\text{HCl(aq)}$ | beztlenowy | $\text{Cl}$ | I | $1\,\text{H}$, $1\,\text{Cl}$ (w cząsteczce $\text{HCl(g)}$) |
| kwas azotowy(V) | $\text{HNO}_3$ | tlenowy | $\text{NO}_3$ | I | $1\,\text{H}$, $1\,\text{N}$, $3\,\text{O}$ |
| kwas siarkowy(VI) | $\text{H}_2\text{SO}_4$ | tlenowy | $\text{SO}_4$ | II | $2\,\text{H}$, $1\,\text{S}$, $4\,\text{O}$ |
| kwas węglowy | $\text{H}_2\text{CO}_3$ | tlenowy | $\text{CO}_3$ | II | $2\,\text{H}$, $1\,\text{C}$, $3\,\text{O}$ |
| kwas fosforowy(V) | $\text{H}_3\text{PO}_4$ | tlenowy | $\text{PO}_4$ | III | $3\,\text{H}$, $1\,\text{P}$, $4\,\text{O}$ |
| kwas etanowy (kwas octowy) | $\text{CH}_3\text{COOH}$ | tlenowy (organiczny) | $\text{CH}_3\text{COO}$ | I | $2\,\text{C}$, $4\,\text{H}$, $2\,\text{O}$ |

```callout
kind: wskazowka
title: 'Skąd biorą się cyfry rzymskie (V) i (VI) w nazwach?'
text: 'Cyfra rzymska w nawiasie oznacza **wartościowość atomu centralnego** w kwasie tlenowym: w kwasie azotowym(V) azot ma wartościowość V, w siarkowym(VI) siarka ma wartościowość VI, a w fosforowym(V) fosfor ma wartościowość V. Azot, siarka i fosfor mogą tworzyć także inne kwasy tlenowe o mniejszej wartościowości (np. kwas siarkowy(IV) $\text{H}_2\text{SO}_3$), więc cyfra w nawiasie pozwala je rozróżnić. W nazwie **kwasu węglowego** cyfry nie podajemy, bo węgiel tworzy tylko jeden taki kwas tlenowy.'
```

## Modele cząsteczek – jak połączone są atomy?

Wzór sumaryczny mówi tylko, **ile** atomów każdego pierwiastka jest w cząsteczce. Dopiero **wzór strukturalny** i **model kulkowo-pręcikowy** pokazują, **kto z kim trzyma się za ręce** (czyli które atomy tworzą wiązania chemiczne).

W chemii szkolnej używamy prostego kodu kolorów dla modeli kulkowych:
- **wodór ($\text{H}$)** – kulka biała (zawsze $1$ wiązanie),
- **tlen ($\text{O}$)** – kulka czerwona (zawsze $2$ wiązania),
- **węgiel ($\text{C}$)** – kulka czarna ($4$ wiązania),
- **azot ($\text{N}$)** – kulka niebieska (w $\text{HNO}_3$ rysujemy $5$ wiązań),
- **siarka ($\text{S}$)** – kulka żółta (w $\text{H}_2\text{SO}_4$ rysujemy $6$ wiązań),
- **fosfor ($\text{P}$)** – kulka pomarańczowa lub fioletowa (w $\text{H}_3\text{PO}_4$ rysujemy $5$ wiązań),
- **chlor ($\text{Cl}$)** – kulka zielona ($1$ wiązanie).

```callout
kind: zapamietaj
title: 'Złota reguła budowy kwasów tlenowych'
text: 'W cząsteczkach kwasów tlenowych nieorganicznych ($\text{HNO}_3$, $\text{H}_2\text{SO}_4$, $\text{H}_2\text{CO}_3$, $\text{H}_3\text{PO}_4$) **atomy wodoru łączą się z atomem centralnym zawsze przez mostek tlenowy** (`H - O - ...`). Nigdy nie przyczepiaj wodoru bezpośrednio do siarki, azotu, fosforu ani węgla w $\text{H}_2\text{CO}_3$!'
```

Zanim przejdziesz do schematów, policz wiązania na modelach – każda kreska to jedno wiązanie.

```scene
model: chemia/dysocjacja
title: 'Policz wiązania w modelach kwasów'
caption: 'Modele kulkowo-pręcikowe narysowane na płasko, jak wzory strukturalne z lekcji. Kolory: wodór biały, tlen czerwony, azot niebieski, siarka żółta, fosfor pomarańczowy, chlor zielony, węgiel grafitowy.'
height: 440
params: { jony: false, rownanie: false }
controls:
  - id: zwiazek
    label: Kwas
    type: choice
    options: [{ value: hcl, label: 'HCl' }, { value: hno3, label: 'HNO₃' }, { value: h2so4, label: 'H₂SO₄' }, { value: h2co3, label: 'H₂CO₃' }, { value: h3po4, label: 'H₃PO₄' }, { value: ch3cooh, label: 'CH₃COOH' }]
  - { id: rozpad, label: Odłącz atomy wodoru (w wodzie), type: toggle, value: false }
steps:
  - title: Jedna kreska
    text: 'W chlorowodorze wodór i chlor łączy **jedno** wiązanie. Wodór ma wartościowość I, chlor też – każdy ma przy sobie jedną kreskę.'
    state: { zwiazek: hcl, rozpad: false }
  - title: Mostek tlenowy
    text: 'W kwasie siarkowym(VI) żaden wodór nie dotyka siarki. Każdy łączy się z nią **przez tlen**: $\text{H} - \text{O} - \text{S}$. Tak jest we wszystkich kwasach tlenowych.'
    state: { zwiazek: h2so4, rozpad: false }
    focus: wodor
  - title: Sześć kresek przy siarce
    text: 'Policz kreski przy żółtej kulce: dwie pojedyncze (do tlenów z wodorem) i dwie podwójne (do pozostałych tlenów). Razem $1 + 1 + 2 + 2 = 6$ – siarka ma wartościowość **VI**.'
    state: { zwiazek: h2so4, rozpad: false }
  - title: Pięć kresek przy azocie
    text: 'W kwasie azotowym(V) jest jeden mostek $\text{H} - \text{O} - \text{N}$ i dwa tleny na wiązaniach podwójnych: $1 + 2 + 2 = 5$. Stąd cyfra **(V)** w nazwie.'
    state: { zwiazek: hno3, rozpad: false }
  - title: Cztery kreski przy węglu
    text: 'Kwas węglowy: dwa mostki i jeden tlen na wiązaniu podwójnym, czyli $1 + 1 + 2 = 4$. Węgiel ma wartościowość **IV**.'
    state: { zwiazek: h2co3, rozpad: false }
  - title: Trzy mostki przy fosforze
    text: 'Kwas fosforowy(V) ma trzy grupy $-\text{O}-\text{H}$ i jeden tlen na wiązaniu podwójnym: $1 + 1 + 1 + 2 = 5$.'
    state: { zwiazek: h3po4, rozpad: false }
  - title: 'Kwas octowy: dwa węgle'
    text: 'Lewy węgiel trzyma trzy wodory (grupa $-\text{CH}_3$). Prawy ma tlen na wiązaniu podwójnym i grupę $-\text{O}-\text{H}$ – razem to **grupa karboksylowa** $-\text{COOH}$. Tylko jej wodór ma limonkową obwódkę: tylko on odłącza się w wodzie.'
    state: { zwiazek: ch3cooh, rozpad: false }
parts:
  - id: wodor
    name: Atomy wodoru, które się odłączają
    text: 'Białe kulki z limonkową obwódką. To one nadają związkowi właściwości kwasowe – w wodzie odłączają się od cząsteczki.'
  - id: reszta
    name: Reszta kwasowa
    text: 'Wszystko, co zostaje z cząsteczki kwasu po oderwaniu atomów wodoru (w ramce). Jej wartościowość równa się liczbie oderwanych atomów wodoru.'
  - id: woda
    name: Zlewka z wodą
    text: 'Atomy wodoru odłączają się dopiero w wodzie. Dlatego gaz chlorowodór $\text{HCl(g)}$ staje się kwasem chlorowodorowym $\text{HCl(aq)}$ dopiero po rozpuszczeniu w wodzie.'
  - id: rownanie
    name: Podpis pod zlewką
    text: 'Wzór reszty kwasowej i jej wartościowość. Porównaj je z tabelą sześciu kwasów w lekcji.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Ten znak zobaczysz na butelkach stężonych kwasów. W pracowni pracuje się z nimi w okularach ochronnych i rękawicach.'
```

Sprawdźmy krok po kroku schematy wszystkich sześciu cząsteczek – policz kreski (wiązania) przy każdym atomie, aby upewnić się, że zgadza się jego wartościowość!

```text
1. Chlorowodór HCl(g)              2. Kwas azotowy(V) HNO3
   (H: I, Cl: I)                      (H: I, O: II, N: V)

   H - Cl                                       O
                                               //
                                      H - O - N
                                               \\
                                                O

3. Kwas siarkowy(VI) H2SO4         4. Kwas węglowy H2CO3
   (H: I, O: II, S: VI)               (H: I, O: II, C: IV)

              O                                 O
             //                                ||
   H - O - S - O - H                  H - O - C - O - H
             \\
              O

5. Kwas fosforowy(V) H3PO4         6. Kwas octowy (etanowy) CH3COOH
   (H: I, O: II, P: V)                (H: I, O: II, C: IV)

              O                           H     O
              ||                          |    //
   H - O - P - O - H                  H - C - C
              |                           |    \
              O - H                       H     O - H
```

Spójrz szczególnie uważnie na schemat numer 6 – **kwas octowy** ($\text{CH}_3\text{COOH}$). Dopiero model cząsteczki pokazuje pełną prawdę! Lewy atom węgla jest otoczony trzema białymi kulkami wodoru (tworzy grupę $-\text{CH}_3$). Prawy atom węgla trzyma jeden czerwony atom tlenu podwójnym wiązaniem (`=O`), a drugi – pojedynczym wraz z przyczepionym wodorem (`-O-H`). Cała prawa końcówka $-\text{COOH}$ to **grupa karboksylowa** – to właśnie z niej w wodzie odrywa się jeden atom wodoru!

```steps
title: Jak zbudować model kwasu tlenowego z plasteliny i wykałaczek?
steps:
  - icon: 1️⃣
    title: Wybierz atom centralny
    text: 'Ulep kulkę oznaczającą pierwiastek ze środka reszty kwasowej (np. żółtą kulkę siarki dla $\text{H}_2\text{SO}_4$ lub niebieską azotu dla $\text{HNO}_3$).'
  - icon: 2️⃣
    title: Zbuduj mostki wodorowo-tlenowe (-O-H)
    text: 'Tyle razy, ile atomów wodoru widzisz na początku wzoru kwasu, połącz jedną białą kulkę wodoru z jedną czerwoną kulką tlenu (po jednej wykałaczce). Następnie przyczep te tleny pojedynczą wykałaczką do atomu centralnego.'
  - icon: 3️⃣
    title: Dołącz pozostałe atomy tlenu
    text: 'Każdy pozostały czerwony atom tlenu połącz z atomem centralnym **dwiema** równoległymi wykałaczkami (wiązanie podwójne `=O`), bo tlen jest zawsze dwuwartościowy.'
  - icon: 4️⃣
    title: Policz wykałaczki przy każdym atomie
    text: 'Sprawdź wartościowość: przy każdym $\text{H}$ musi być $1$ wykałaczka, przy każdym $\text{O}$ dokładnie $2$, a przy atomie centralnym tyle, ile wynosi jego wartościowość (np. $6$ przy siarce, $5$ przy azocie i fosforze, $4$ przy węglu).'
done: Model gotowy i sprawdzony!
```

## Poćwicz wzory, nazwy i reszty kwasowe

Utrwal nazwy i wzory wszystkich sześciu kwasów oraz chlorowodoru za pomocą fiszek i ćwiczenia z dopasowywaniem.

```flashcards
title: Fiszki – nazwa i wzór kwasu
cards:
  - { front: 'Kwas chlorowodorowy (solny)', back: '$\text{HCl(aq)}$ – wodny roztwór gazu chlorowodoru $\text{HCl(g)}$; kwas beztlenowy.' }
  - { front: 'Kwas azotowy(V)', back: '$\text{HNO}_3$ – kwas tlenowy; reszta kwasowa $\text{NO}_3$ jest jednowartościowa (I).' }
  - { front: 'Kwas siarkowy(VI)', back: '$\text{H}_2\text{SO}_4$ – kwas tlenowy; reszta kwasowa $\text{SO}_4$ jest dwuwartościowa (II).' }
  - { front: 'Kwas węglowy', back: '$\text{H}_2\text{CO}_3$ – kwas tlenowy; reszta kwasowa $\text{CO}_3$ jest dwuwartościowa (II).' }
  - { front: 'Kwas fosforowy(V)', back: '$\text{H}_3\text{PO}_4$ – kwas tlenowy; reszta kwasowa $\text{PO}_4$ jest trójwartościowa (III).' }
  - { front: 'Kwas octowy (etanowy)', back: '$\text{CH}_3\text{COOH}$ – kwas tlenowy (organiczny); reszta kwasowa $\text{CH}_3\text{COO}$ jest jednowartościowa (I).' }
  - { front: 'Chlorowodór', back: '$\text{HCl(g)}$ – bezbarwny gaz o ostrym zapachu, z którego po rozpuszczeniu w wodzie powstaje kwas solny.' }
```

```match
title: Połącz wzór kwasu z jego resztą kwasową i wartościowością
pairs:
  - { left: '$\text{HCl(aq)}$', right: 'reszta $\text{Cl}$, wartościowość I' }
  - { left: '$\text{HNO}_3$', right: 'reszta $\text{NO}_3$, wartościowość I' }
  - { left: '$\text{H}_2\text{SO}_4$', right: 'reszta $\text{SO}_4$, wartościowość II' }
  - { left: '$\text{H}_2\text{CO}_3$', right: 'reszta $\text{CO}_3$, wartościowość II' }
  - { left: '$\text{H}_3\text{PO}_4$', right: 'reszta $\text{PO}_4$, wartościowość III' }
  - { left: '$\text{CH}_3\text{COOH}$', right: 'reszta $\text{CH}_3\text{COO}$, wartościowość I' }
```

```reveal
title: 'Zadanie detektywistyczne: rozpoznaj kwas po modelu!'
prompt: 'Na stole w pracowni leży gotowy model kulkowo-pręcikowy nieznanego kwasu. Widać w nim: jedną fioletową kulkę w środku, trzy czerwone kulki połączone z fioletową pojedynczymi pręcikami (do każdej z nich doczepiona jest biała kulka) oraz jedną czerwoną kulkę połączoną z fioletową podwójnym pręcikiem. Podaj **wzór sumaryczny**, **nazwę tego kwasu**, **wartościowość atomu centralnego** oraz **wartościowość reszty kwasowej**.'
hint: 'Policz wszystkie kulki każdego koloru (białe = H, czerwone = O) oraz liczbę pręcików wychodzących ze środkowej kulki. Który pierwiastek ma wartościowość V i trzy atomy wodoru w kwasie?'
answer: 'W cząsteczce są $3$ białe kulki ($\text{H}$), $4$ czerwone kulki ($\text{O}$) oraz $1$ centralny atom połączony $5$ pręcikami ($3$ pojedyncze + $1$ podwójny = wartościowość V). Jest to **kwas fosforowy(V)** o wzorze sumarycznym $\text{H}_3\text{PO}_4$. Atom centralny (fosfor) ma wartościowość **V**, a reszta kwasowa $\text{PO}_4$ ma wartościowość **III** (bo w cząsteczce są trzy odrywane atomy wodoru).'
```

## Sprawdź się

```quiz
title: Sprawdź swoją wiedzę o sześciu kwasach
questions:
  - question: 'Czym różni się zapis $\text{HCl(g)}$ od zapisu $\text{HCl(aq)}$?'
    options:
      - text: '$\text{HCl(g)}$ to gaz chlorowodór, a $\text{HCl(aq)}$ to jego wodny roztwór, czyli kwas chlorowodorowy (solny).'
        correct: true
      - text: '$\text{HCl(g)}$ jest kwasem tlenowym, a $\text{HCl(aq)}$ kwasem beztlenowym.'
        feedback: 'Żaden z nich nie zawiera tlenu w cząsteczce $\text{HCl}$. Skróty (g) i (aq) oznaczają stan gazowy oraz roztwór wodny.'
      - text: 'Oba zapisy oznaczają dokładnie to samo – ciekły kwas solny.'
        feedback: 'Czysty $\text{HCl}$ w warunkach normalnych jest gazem (chlorowodorem). Kwasem staje się dopiero po rozpuszczeniu w wodzie.'
  - question: 'Która para zawiera wyłącznie poprawne przyporządkowanie nazwy kwasu do jego wzoru sumarycznego?'
    options:
      - text: 'kwas siarkowy(VI) – $\text{H}_2\text{SO}_4$, kwas azotowy(V) – $\text{HNO}_3$'
        correct: true
      - text: 'kwas siarkowy(VI) – $\text{H}_2\text{SO}_3$, kwas węglowy – $\text{H}_2\text{CO}_3$'
        feedback: 'Wzór $\text{H}_2\text{SO}_3$ należy do kwasu siarkowego(IV). Kwas siarkowy(VI) ma cztery atomy tlenu: $\text{H}_2\text{SO}_4$.'
      - text: 'kwas fosforowy(V) – $\text{H}_2\text{PO}_4$, kwas octowy – $\text{CH}_3\text{COOH}$'
        feedback: 'Kwas fosforowy(V) ma trzy atomy wodoru w cząsteczce: $\text{H}_3\text{PO}_4$.'
  - question: 'Jaką wartościowość ma reszta kwasowa w kwasie octowym $\text{CH}_3\text{COOH}$?'
    options:
      - text: 'I, ponieważ odrywa się tylko jeden atom wodoru z grupy $-\text{COOH}$.'
        correct: true
      - text: 'IV, ponieważ w całym wzorze występują cztery atomy wodoru.'
        feedback: 'Trzy atomy wodoru w grupie $-\text{CH}_3$ są trwale związane z węglem i nie odrywają się w wodzie.'
      - text: 'II, ponieważ w cząsteczce są dwa atomy tlenu.'
        feedback: 'Wartościowość reszty kwasowej nie zależy od liczby atomów tlenu, lecz od liczby odrywanych atomów wodoru.'
  - question: 'Który z wymienionych kwasów jest kwasem beztlenowym?'
    options:
      - text: 'kwas chlorowodorowy $\text{HCl(aq)}$'
        correct: true
      - text: 'kwas węglowy $\text{H}_2\text{CO}_3$'
        feedback: 'W cząsteczce $\text{H}_2\text{CO}_3$ są trzy atomy tlenu – to kwas tlenowy.'
      - text: 'kwas octowy $\text{CH}_3\text{COOH}$'
        feedback: 'Kwas octowy zawiera dwa atomy tlenu w grupie $-\text{COOH}$, więc jest kwasem tlenowym.'
  - question: 'Ile wiązań podwójnych `=O` znajduje się w modelu cząsteczki kwasu siarkowego(VI) $\text{H}_2\text{SO}_4$?'
    options:
      - text: 'Dwa – dwa atomy tlenu łączą się z siarką podwójnie, a dwa kolejne tworzą mostki `-O-H`.'
        correct: true
      - text: 'Cztery – wszystkie cztery atomy tlenu łączą się z siarką podwójnie.'
        feedback: 'Wtedy siarka musiałaby mieć aż osiem wiązań, a atomy wodoru nie miałyby się z czym połączyć.'
      - text: 'Jedno – podobnie jak w kwasie fosforowym(V).'
        feedback: 'W $\text{H}_3\text{PO}_4$ są trzy mostki `-O-H` i jeden tlen podwójny. W $\text{H}_2\text{SO}_4$ mostki `-O-H` są dwa, więc zostają dwa atomy tlenu połączone podwójnie.'
```

## Podsumowanie

- **Kwasy** to związki chemiczne zbudowane z atomów wodoru i **reszty kwasowej**. Dzielimy je na **beztlenowe** ($\text{HCl(aq)}$) oraz **tlenowe** ($\text{HNO}_3$, $\text{H}_2\text{SO}_4$, $\text{H}_2\text{CO}_3$, $\text{H}_3\text{PO}_4$, $\text{CH}_3\text{COOH}$).
- **Chlorowodór $\text{HCl(g)}$** to gaz zbudowany z dwuatomowych cząsteczek. Dopiero jego roztwór wodny jest **kwasem chlorowodorowym (solnym) $\text{HCl(aq)}$**.
- **Wartościowość reszty kwasowej** równa się liczbie odrywanych atomów wodoru w cząsteczce kwasu: I dla $\text{Cl}$, $\text{NO}_3$ i $\text{CH}_3\text{COO}$; II dla $\text{SO}_4$ i $\text{CO}_3$; III dla $\text{PO}_4$.
- W kwasie octowym ($\text{CH}_3\text{COOH}$) odrywa się wyłącznie jeden atom wodoru – z końcowej grupy $-\text{COOH}$.
- W modelach kwasów tlenowych nieorganicznych atomy wodoru łączą się z atomem centralnym zawsze za pośrednictwem atomu tlenu (przez mostek `-O-H`), a pozostałe atomy tlenu tworzą z atomem centralnym wiązania podwójne (`=O`).
