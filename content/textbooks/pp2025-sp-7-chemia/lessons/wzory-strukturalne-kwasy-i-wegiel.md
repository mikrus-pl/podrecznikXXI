---
title: "Wzory strukturalne kwasów i łańcuchów węglowych"
requirements: ["II.9", "II.12", "VIII.2", "IX.1", "IX.4"]
minutes: 45
status: szkic
goals:
  - 'narysujesz wzory strukturalne czterech kwasów tlenowych: H₂SO₄, HNO₃, H₂CO₃ i H₃PO₄'
  - 'odczytasz wartościowość atomu centralnego w kwasie tlenowym bezpośrednio z jego wzoru strukturalnego'
  - 'narysujesz wzory strukturalne alkanów (CH₄, C₂H₆, C₃H₈, C₄H₁₀), alkoholi (CH₃OH, C₂H₅OH) oraz kwasu octowego (CH₃COOH)'
  - 'sprawdzisz poprawność każdego wzoru strukturalnego za pomocą listy kontrolnej kresek'
keywords: [kwas tlenowy, grupa hydroksylowa, alkany, alkohole, kwas octowy, czterowartościowość węgla]
---

W poprzedniej lekcji rozpracowaliśmy małe cząsteczki złożone z dwóch, trzech albo czterech atomów. Ale co zrobić, gdy na tablicy pojawia się wzór kwasu siarkowego(VI) $\text{H}_2\text{SO}_4$ (7 atomów), butanu z zapalniczki $\text{C}_4\text{H}_{10}$ (14 atomów) albo kuchennego kwasu octowego $\text{CH}_3\text{COOH}$?

Wcale nie trzeba uczyć się tych rysunków na pamięć! Całą dzisiejszą jedenastkę cząsteczek da się zbudować bezbłędnie, znając tylko **dwie proste, żelazne reguły**: jedną dla kwasów tlenowych i jedną dla związków węgla.

## Kwasy tlenowe: zasada mostków tlenowych

Kwasy tlenowe, takie jak $\text{H}_2\text{SO}_4$, $\text{HNO}_3$, $\text{H}_2\text{CO}_3$ czy $\text{H}_3\text{PO}_4$, zawierają trzy pierwiastki: wodór ($\text{H}$), tlen ($\text{O}$) oraz niemetal stanowiący **atom centralny** (siarkę, azot, węgiel lub fosfor).

Najczęstsza pułapka przy ich rysowaniu to przyczepienie atomów wodoru wprost do atomu centralnego. Tymczasem w tych kwasach obowiązuje bardzo przejrzysta reguła!

```callout
kind: zapamietaj
title: Żelazna zasada rysowania kwasów tlenowych
text: 'W kwasach tlenowych ($\text{H}_2\text{SO}_4$, $\text{HNO}_3$, $\text{H}_2\text{CO}_3$, $\text{H}_3\text{PO}_4$) **atomy wodoru łączą się z atomami tlenu**, tworząc ugrupowania `H-O-`, i dopiero przez te atomy tlenu łączą się z atomem centralnym. Wszystkie pozostałe atomy tlenu dołączamy do atomu centralnego wiązaniami podwójnymi (`=O`).'
```

```scene
model: chemia/ukladanka-wartosciowosci
title: Kwasy tlenowe – mostki H–O– i grupy =O
caption: 'Atom centralny w środku, wodory przyczepione do tlenów (mostki H–O–), pozostałe tleny – wiązaniem podwójnym. Etapy przełączasz przyciskami pod rysunkiem; ostatni etap liczy kreski przy atomie centralnym. HNO₃ rysujemy w szkolnym modelu wartościowości (azot V).'
height: 460
params: { tryb: struktura, czasteczka: h2so4, etap: 0 }
controls:
  - id: czasteczka
    label: Kwas
    type: choice
    value: h2so4
    options:
      - { value: h2so4, label: H₂SO₄ }
      - { value: hno3, label: HNO₃ }
      - { value: h2co3, label: H₂CO₃ }
      - { value: h3po4, label: H₃PO₄ }
steps:
  - title: Atomy i ich ręce
    text: 'Kwas siarkowy(VI): siarka ma $6$ rąk, każdy tlen $2$, każdy wodór $1$. Siarka stoi w środku.'
    state: { czasteczka: h2so4, etap: 0 }
  - title: Mostki i pojedyncze kreski
    text: 'Wodory łączą się z tlenami, a tleny – z siarką. Dwa tleny z boku i siarka mają jeszcze wolne ręce.'
    state: { czasteczka: h2so4, etap: 1 }
  - title: 'Grupy =O'
    text: 'Wolne ręce łączą się w drugą kreskę: oba tleny z boku są przyłączone wiązaniem podwójnym.'
    state: { czasteczka: h2so4, etap: 2 }
  - title: Kontrola przy siarce
    text: '$1$ w górę $+ 1$ w dół $+ 2$ w lewo $+ 2$ w prawo $= 6$ kresek: siarka ma wartościowość **VI**.'
    state: { czasteczka: h2so4, etap: 3 }
  - title: 'HNO₃'
    text: 'Jeden mostek $\text{H}-\text{O}-$ i dwa tleny $=\text{O}$: przy azocie $1 + 2 + 2 = 5$ kresek.'
    state: { czasteczka: hno3, etap: 3 }
  - title: 'H₂CO₃'
    text: 'Dwa mostki i jeden tlen $=\text{O}$: przy węglu $1 + 1 + 2 = 4$ kreski.'
    state: { czasteczka: h2co3, etap: 3 }
  - title: 'H₃PO₄'
    text: 'Trzy mostki i jeden tlen $=\text{O}$: przy fosforze $1 + 1 + 1 + 2 = 5$ kresek.'
    state: { czasteczka: h3po4, etap: 3 }
parts:
  - id: rysunek
    name: Wzór strukturalny
    text: 'Kulki to atomy, kreski – wiązania. Półkreski z kółeczkiem to ręce, które czekają jeszcze na partnera. W ostatnim etapie przy każdym atomie (bez wodorów) stoi liczba jego kresek.'
  - id: wzor
    name: Wzór sumaryczny i nazwa
    text: 'Jaki to związek – zapis z indeksami i nazwa z lekcji.'
  - id: opis
    name: Co dzieje się w tym etapie
    text: 'Opis bieżącego etapu: ile rąk ma każdy atom, które ręce są jeszcze wolne, ile kresek jest przy atomie centralnym.'
  - id: etapy
    name: Etapy budowy
    text: 'Przycisk ◀ cofa o jeden etap, „dalej” przechodzi do następnego, a po kontroli – „od nowa”.'
```

```steps
title: Przepis na wzór każdego z czterech kwasów tlenowych
steps:
  - icon: '1'
    title: 'Postaw atom centralny w środku'
    text: 'To pierwiastek zapisany w środku wzoru sumarycznego: $\text{S}$ w $\text{H}_2\text{SO}_4$, $\text{N}$ w $\text{HNO}_3$, $\text{C}$ w $\text{H}_2\text{CO}_3$, $\text{P}$ w $\text{H}_3\text{PO}_4$.'
  - icon: '2'
    title: 'Zrób tyle „mostków” H-O-, ile jest atomów wodoru'
    text: 'Każdy wodór (I) wiąże się z jednym tlenem (II), który ma jeszcze jedną wolną kreskę – tą kreską podłączasz go do atomu centralnego.'
  - icon: '3'
    title: 'Resztę atomów tlenu dołącz podwójną kreską (=O)'
    text: 'Policz, ile atomów tlenu zostało niewykorzystanych. Każdy taki tlen stoi na skraju, więc musi dostać dwie kreski bezpośrednio od atomu centralnego (`=O`).'
  - icon: '4'
    title: 'Odczytaj wartościowość atomu centralnego'
    text: 'Policz wszystkie kreski wychodzące z atomu centralnego! Ta suma jest dokładnie równa jego wartościowości (to jednocześnie świetny sposób na ustalanie wartościowości ze wzoru strukturalnego!).'
done: 'Sprawdźmy ten przepis na wszystkich czterech kwasach!'
```

### 1. Kwas siarkowy(VI) – H₂SO₄

Mamy 2 atomy wodoru i 4 atomy tlenu. Tworzymy **dwa mostki `H-O-`** (zużywają 2 atomy $\text{H}$ i 2 atomy $\text{O}$). Zostają jeszcze **2 atomy tlenu**, więc dołączamy je do siarki wiązaniami podwójnymi `=O`:

```text
  H-O
    |
  O=S=O
    |
  H-O
```

Policz kreski przy siarce: 1 w górę + 1 w dół + 2 w lewo + 2 w prawo = **6 kresek**. Właśnie ze wzoru strukturalnego widać od razu, że siarka w $\text{H}_2\text{SO}_4$ jest **sześciowartościowa (VI)**!

### 2. Kwas azotowy(V) – HNO₃

Mamy 1 atom wodoru i 3 atomy tlenu. Tworzymy **jeden mostek `H-O-`** (zużywa 1 $\text{H}$ i 1 $\text{O}$). Zostają **2 atomy tlenu**, które łączymy z azotem wiązaniami podwójnymi `=O`:

```text
  H-O
    |
  O=N=O
```

Policz kreski przy azocie: 1 w górę + 2 w lewo + 2 w prawo = **5 kresek**. Azot w $\text{HNO}_3$ ma wartościowość **V**!

### 3. Kwas węglowy – H₂CO₃

To ten sam słaby kwas, który nadaje lekko kwaskowy smak wodzie gazowanej. Mamy 2 atomy wodoru i 3 atomy tlenu: tworzymy **dwa mostki `H-O-`**, a ostatni **1 atom tlenu** dołączamy wiązaniem podwójnym `=O`:

```text
H-O
  |
  C=O
  |
H-O
```

Policz kreski przy węglu: 1 w górę + 1 w dół + 2 w prawo = **4 kreski** (węgiel **IV**).

### 4. Kwas fosforowy(V) – H₃PO₄

Występuje m.in. w napojach typu cola oraz w nawozach. Mamy 3 atomy wodoru i 4 atomy tlenu: budujemy **trzy mostki `H-O-`** i zostaje nam dokładnie **1 atom tlenu** na wiązanie podwójne `=O`:

```text
  H-O
    |
H-O-P=O
    |
  H-O
```

Policz kreski przy fosforze: $1 + 1 + 1 + 2 = 5$ kresek. Fosfor w $\text{H}_3\text{PO}_4$ ma wartościowość **V**!

| Wzór sumaryczny | Nazwa kwasu | Liczba mostków `H-O-` | Liczba grup `=O` | Wartościowość atomu centralnego |
| :---: | :--- | :---: | :---: | :---: |
| $\text{H}_2\text{SO}_4$ | kwas siarkowy(VI) | 2 | 2 | $\text{S}$: **VI** (6 kresek) |
| $\text{HNO}_3$ | kwas azotowy(V) | 1 | 2 | $\text{N}$: **V** (5 kresek) |
| $\text{H}_2\text{CO}_3$ | kwas węglowy | 2 | 1 | $\text{C}$: **IV** (4 kreski) |
| $\text{H}_3\text{PO}_4$ | kwas fosforowy(V) | 3 | 1 | $\text{P}$: **V** (5 kresek) |

## Związki węgla: atom węgla ma zawsze 4 kreski!

Węgiel to absolutny mistrz budowania długich konstrukcji – jego atomy potrafią łączyć się ze sobą w całe **łańcuchy węglowe** (`C-C-C-C`), jak wagony pociągu. W każdym z dzisiejszych związków węgla obowiązuje jedna niezawodna zasada:

```callout
kind: definicja
title: Czterowartościowość węgla w związkach organicznych
text: 'W alkanach, alkoholach i kwasie octowym **każdy atom węgla jest czterowartościowy (IV)** – od każdego symbolu `C` muszą odchodzić dokładnie **4 kreski**. Atom wodoru ma zawsze **1 kreskę** (I), a atom tlenu **2 kreski** (II).'
```

```scene
model: chemia/ukladanka-wartosciowosci
title: Łańcuch węglowy rośnie
caption: 'Przycisk + w liczniku „atomy C” dokłada atom węgla do łańcucha, a wodory zajmują wszystkie wolne ręce. Etapy budowy przełączasz przyciskami po prawej. Wzór strukturalny to płaski schemat – prawdziwy łańcuch jest zygzakowaty.'
height: 460
params: { tryb: struktura, czasteczka: alkan, n: 1, etap: 3 }
controls:
  - id: czasteczka
    label: Związek
    type: choice
    value: alkan
    options:
      - { value: alkan, label: 'alkan (sam węgiel i wodór)' }
      - { value: alkohol, label: 'alkohol (grupa –O–H)' }
      - { value: ch3cooh, label: 'kwas octowy' }
steps:
  - title: Węgiel ma 4 ręce
    text: 'Jeden atom węgla ma $4$ ręce, każdy wodór – $1$.'
    state: { czasteczka: alkan, n: 1, etap: 0 }
  - title: Metan
    text: 'Cztery wodory zajmują wszystkie ręce węgla: metan $\text{CH}_4$.'
    state: { czasteczka: alkan, n: 1, etap: 3 }
  - title: Etan – dwa węgle
    text: 'Kreska $\text{C}-\text{C}$ zajmuje po jednej ręce każdego węgla. Każdemu zostają $3$ ręce na wodory: $\text{C}_2\text{H}_6$.'
    state: { czasteczka: alkan, n: 2, etap: 3 }
  - title: Propan
    text: 'Środkowy węgiel łączy się z dwoma węglami, więc ma miejsce już tylko na $2$ wodory. Każdy nowy węgiel dokłada grupę $-\text{CH}_2-$.'
    state: { czasteczka: alkan, n: 3, etap: 3 }
  - title: 'Alkohol: grupa –O–H'
    text: 'Zamiast skrajnego wodoru – grupa $-\text{O}-\text{H}$. Tlen ma $2$ kreski: jedną do węgla, drugą do wodoru. To metanol $\text{CH}_3\text{OH}$.'
    state: { czasteczka: alkohol, n: 1, etap: 3 }
  - title: Kwas octowy
    text: 'Drugi węgiel ma $=\text{O}$ i grupę $-\text{O}-\text{H}$, jak w kwasach tlenowych. Oba węgle mają po $4$ kreski.'
    state: { czasteczka: ch3cooh, etap: 3 }
  - title: Twoja kolej
    text: 'Przewidź na kartce wzór sumaryczny alkanu z $5$ atomami węgla. Potem dodaj atomy przyciskiem + i sprawdź.'
    state: { czasteczka: alkan, n: 4, etap: 3 }
parts:
  - id: rysunek
    name: Wzór strukturalny
    text: 'Kulki to atomy, kreski – wiązania. Półkreski z kółeczkiem to ręce, które czekają jeszcze na partnera. W ostatnim etapie przy każdym atomie (bez wodorów) stoi liczba jego kresek.'
  - id: wzor
    name: Wzór sumaryczny i nazwa
    text: 'Jaki to związek – zapis z indeksami i nazwa z lekcji.'
  - id: opis
    name: Co dzieje się w tym etapie
    text: 'Opis bieżącego etapu: ile rąk ma każdy atom, które ręce są jeszcze wolne, ile kresek jest przy atomie centralnym.'
  - id: etapy
    name: Etapy budowy
    text: 'Przycisk ◀ cofa o jeden etap, „dalej” przechodzi do następnego, a po kontroli – „od nowa”.'
  - id: lancuch
    name: Atomy węgla w łańcuchu
    text: 'Przyciski − i + skracają albo wydłużają łańcuch o jeden atom węgla (alkany do 5 atomów, alkohole z lekcji – do 2).'
```

### Alkany: metan, etan, propan i butan

**Alkany** to proste związki węgla i wodoru (węglowodory), w których wszystkie wiązania są **pojedyncze**. Wystarczy połączyć ze sobą odpowiednią liczbę atomów węgla w łańcuch (`C-C-...`), a potem każdą wolną „rękę” węgla (do pełnych 4 kresek) zająć atomem wodoru!

- **Metan** ($\text{CH}_4$) – główny składnik gazu ziemnego (1 atom węgla, 4 atomy wodoru):

```text
  H
  |
H-C-H
  |
  H
```

- **Etan** ($\text{C}_2\text{H}_6$) – dwa atomy węgla połączone ze sobą; każdemu zostają 3 wolne miejsca na wodory:

```text
  H H
  | |
H-C-C-H
  | |
  H H
```

- **Propan** ($\text{C}_3\text{H}_8$) – składnik gazu w butlach turystycznych; środkowy węgiel łączy się już z dwoma sąsiednimi węglami, więc przyjmuje tylko 2 atomy wodoru:

```text
  H H H
  | | |
H-C-C-C-H
  | | |
  H H H
```

- **Butan** ($\text{C}_4\text{H}_{10}$) – gaz z zapalniczek; cztery atomy węgla w rzędzie:

```text
  H H H H
  | | | |
H-C-C-C-C-H
  | | | |
  H H H H
```

Zauważ piękny wzór: dodanie każdego kolejnego atomu węgla do łańcucha dokłada dokładnie jedną grupę `-CH2-` (czyli 1 atom węgla i 2 atomy wodoru)!

### Alkohole: metanol (CH₃OH) i etanol (C₂H₅OH)

Jak ze wzoru metanu albo etanu zrobić wzór alkoholu? Wystarczy **jeden skrajny atom wodoru zastąpić grupą `-O-H`** (grupą hydroksylową)! Tlen ma dwie kreski: jedną trzyma węgiel, drugą trzyma wodór.

- **Metanol** ($\text{CH}_3\text{OH}$) – silnie toksyczny rozpuszczalnik i surowiec przemysłowy (1 atom węgla):

```text
  H
  |
H-C-O-H
  |
  H
```

- **Etanol** ($\text{C}_2\text{H}_5\text{OH}$) – alkohol obecny np. w płynach do dezynfekcji i biopaliwach (2 atomy węgla):

```text
  H H
  | |
H-C-C-O-H
  | |
  H H
```

```callout
kind: wskazowka
title: Dlaczego piszemy C₂H₅OH, a nie C₂H₆O?
text: 'W zapisie $\text{C}_2\text{H}_5\text{OH}$ od razu widzisz budowę cząsteczki: 5 atomów wodoru jest połączonych z atomami węgla, a ten szósty atom wodoru siedzi na tlenie w grupie `-O-H`. Taki zapis od razu podpowiada, jak narysować wzór strukturalny!'
```

### Kwas octowy (CH₃COOH)

To kwas, który nadaje charakterystyczny zapach i smak kuchennemu octowi. Jego wzór $\text{CH}_3\text{COOH}$ podpowiada dokładnie układ dwóch atomów węgla:

1. **Pierwszy atom węgla** (`CH3-`) łączy się z trzema atomami wodoru oraz jedną kreską z drugim atomem węgla (razem $3 + 1 = 4$ kreski).
2. **Drugi atom węgla** (`-COOH`) łączy się jedną kreską z pierwszym węglem, a z pozostałymi dwoma atomami tlenu dokładnie tak jak w kwasach tlenowych: z jednym tlenem przez **mostek `-O-H`** (1 kreska), a z drugim tlenem **wiązaniem podwójnym `=O`** (2 kreski). Razem: $1 + 1 + 2 = 4$ kreski!

```text
  H
  |
H-C-C=O
  | |
  H O-H
```

Sprawdź każdy atom w kwasie octowym: lewy węgiel ma 4 kreski, prawy węgiel ma 4 kreski, oba atomy tlenu mają po 2 kreski, a każdy z czterech atomów wodoru ma 1 kreskę. Zero wyjątków!

## Lista kontrolna: policz kreski przy każdym atomie!

Po narysowaniu dowolnego wzoru strukturalnego przeprowadź szybki, 15-sekundowy audyt. Nie pomijaj żadnego atomu!

```callout
kind: uwaga
title: Lista kontrolna – czy kreski zgadzają się z wartościowością?
text: |
  Przejdź palcem po każdym symbolu na swoim rysunku i sprawdź:
  1. **Czy każdy atom wodoru ($\text{H}$) ma dokładnie 1 kreskę?** (Nigdy 0 i nigdy 2!)
  2. **Czy każdy atom tlenu ($\text{O}$) ma dokładnie 2 kreski?** (Albo dwie pojedyncze `H-O-`, albo jedną podwójną `=O`.)
  3. **Czy każdy atom węgla ($\text{C}$) ma dokładnie 4 kreski?** (W alkanach, alkoholach, kwasie octowym i $\text{H}_2\text{CO}_3$.)
  4. **Czy liczba kresek przy atomie centralnym kwasu odpowiada jego wartościowości?** ($\text{S}$ – 6 w $\text{H}_2\text{SO}_4$, $\text{N}$ – 5 w $\text{HNO}_3$, $\text{C}$ – 4 w $\text{H}_2\text{CO}_3$, $\text{P}$ – 5 w $\text{H}_3\text{PO}_4$.)
  5. **Czy zgadza się ogólna liczba atomów każdego pierwiastka ze wzorem sumarycznym?** (Np. czy w $\text{C}_4\text{H}_{10}$ narysowano dokładnie 4 $\text{C}$ i 10 $\text{H}$.)
```

## Ćwiczenia praktyczne

```reveal
title: 'Zadanie 1: Odczytywanie wartościowości i sprawdzanie wzoru'
prompt: 'Uczeń narysował wzór strukturalny kwasu $\text{H}_2\text{SO}_4$, przyłączając oba atomy wodoru bezpośrednio do siarki, a cztery atomy tlenu pojedynczymi kreskami do siarki. Wymień dwa błędy w tym rysunku i wyjaśnij, jak powinno wyglądać poprawne połączenie.'
hint: 'Zastosuj listę kontrolną: ile kresek potrzebuje każdy tlen (II), a jak łączą się wodory w kwasach tlenowych?'
answer: |
  1. **Błąd przy atomach tlenu:** tlen ma wartościowość II, więc nie może być połączony z siarką pojedynczą kreską na skraju cząsteczki (miałby tylko 1 kreskę zamiast 2).
  2. **Błąd przy atomach wodoru:** w kwasie siarkowym(VI) atomy wodoru nie łączą się bezpośrednio z siarką, lecz przez mostki tlenowe `H-O-`.
  **Poprawny układ:** centralna siarka (VI) łączy się pojedynczymi kreskami z dwiema grupami `H-O-` oraz podwójnymi kreskami z dwoma atomami tlenu (`=O`), co daje $1 + 1 + 2 + 2 = 6$ kresek przy siarce.
```

```reveal
title: 'Zadanie 2: Zbuduj łańcuch i policz atomy wodoru'
prompt: 'Narysuj na kartce wzór strukturalny propanu ($\text{C}_3\text{H}_8$) oraz etanolu ($\text{C}_2\text{H}_5\text{OH}$). Następnie policz: (a) ile wiązań węgiel–węgiel (`C-C`) jest w propanie, (b) ile atomów wodoru łączy się z atomami węgla w etanolu, a ile z tlenem.'
hint: 'W propanie trzy atomy węgla stoją w jednym szeregu. W etanolu ostatnie ugrupowanie to `-O-H`.'
answer: |
  - **(a)** W propanie ($\text{C}_3\text{H}_8$) między trzema atomami węgla występują **2 wiązania `C-C`** (łańcuch `C-C-C`). Skrajne atomy węgla trzymają po 3 wodory, a środkowy 2 wodory ($3 + 2 + 3 = 8$).
  - **(b)** W etanolu ($\text{C}_2\text{H}_5\text{OH}$) **5 atomów wodoru** łączy się bezpośrednio z atomami węgla (3 przy pierwszym węglu i 2 przy drugim), a **1 atom wodoru** łączy się z atomem tlenu w grupie `-O-H`.
```

```match
title: 'Dopasuj cząsteczkę do jej cechy charakterystycznej'
task: 'Połącz wzór sumaryczny z opisem budowy jego wzoru strukturalnego.'
pairs:
  - { left: '$\text{H}_3\text{PO}_4$', right: 'trzy mostki H-O- i jedno wiązanie =O przy atomie centralnym' }
  - { left: '$\text{HNO}_3$', right: 'jeden mostek H-O- i dwa wiązania =O przy atomie centralnym' }
  - { left: '$\text{C}_4\text{H}_{10}$', right: 'łańcuch czterech atomów węgla połączonych pojedynczo i 10 atomów H' }
  - { left: '$\text{CH}_3\text{OH}$', right: 'jeden atom węgla połączony z trzema atomami H i jedną grupą -O-H' }
  - { left: '$\text{CH}_3\text{COOH}$', right: 'dwa atomy węgla, w tym jeden z wiązaniem =O oraz grupą -O-H' }
```

## Sprawdź się

```quiz
title: 'Quiz: Wzory strukturalne kwasów i związków węgla'
questions:
  - question: 'Ile grup `H-O-` i ile wiązań podwójnych `=O` odchodzi od atomu centralnego w cząsteczce kwasu siarkowego(VI) ($\text{H}_2\text{SO}_4$)?'
    options:
      - { text: '1 grupa `H-O-` i 3 wiązania `=O`', feedback: 'We wzorze $\text{H}_2\text{SO}_4$ są aż 2 atomy wodoru, a przy 3 wiązaniach `=O` siarka miałaby 7 kresek!' }
      - { text: '2 grupy `H-O-` i 2 wiązania `=O`', correct: true }
      - { text: '4 grupy `H-O-` i 0 wiązań `=O`', feedback: 'Tyle grup wymagałoby aż 4 atomów wodoru.' }
      - { text: '2 grupy `H-O-` i 1 wiązanie `=O`', feedback: 'To jest opis kwasu węglowego $\text{H}_2\text{CO}_3$, a nie $\text{H}_2\text{SO}_4$.' }
    explanation: 'W $\text{H}_2\text{SO}_4$ są 2 atomy wodoru (tworzą 2 mostki `H-O-`) i 2 pozostałe atomy tlenu (tworzą 2 wiązania `=O`). Łącznie przy siarce jest $2 \cdot 1 + 2 \cdot 2 = 6$ kresek (wartościowość VI).'
  - question: 'W cząsteczce kwasu azotowego(V) ($\text{HNO}_3$) atom centralny to azot. Ile łącznie kresek odchodzi od symbolu `N` w jego wzorze strukturalnym?'
    options:
      - { text: '3 kreski', feedback: 'Azot ma wartościowość III w amoniaku ($\text{NH}_3$), ale w kwasie azotowym(V) jego wartościowość wynosi V.' }
      - { text: '4 kreski', feedback: 'Policz: 1 kreska do mostka `H-O-` oraz po 2 kreski do każdego z dwóch pozostałych atomów tlenu.' }
      - { text: '5 kresek', correct: true }
      - { text: '6 kresek', feedback: '6 kresek odchodzi od siarki w $\text{H}_2\text{SO}_4$, a nie od azotu w $\text{HNO}_3$.' }
    explanation: 'Jeden mostek `H-O-` (1 kreska) + dwa tleny `=O` ($2 \cdot 2 = 4$ kreski) dają razem 5 kresek, czyli wartościowość V azotu.'
  - question: 'W środkowej części łańcucha butanu ($\text{C}_4\text{H}_{10}$) znajdują się dwa atomy węgla połączone z dwoma innymi atomami węgla. Ile atomów wodoru łączy się z każdym takim środkowym atomem węgla?'
    options:
      - { text: '1 atom wodoru', feedback: 'Wtedy środkowy atom węgla miałby tylko 3 kreski (2 do węgli + 1 do wodoru), a węgiel musi mieć 4 kreski!' }
      - { text: '2 atomy wodoru', correct: true }
      - { text: '3 atomy wodoru', feedback: '3 atomy wodoru mają tylko skrajne (zewnętrzne) atomy węgla, które łączą się tylko z jednym innym węglem.' }
      - { text: '4 atomy wodoru', feedback: '4 atomy wodoru przy jednym węglu to cały metan ($\text{CH}_4$) – wtedy węgiel nie mógłby się połączyć z żadnym innym węglem.' }
    explanation: 'Każdy atom węgla ma wartościowość IV (4 kreski). Jeśli 2 kreski łączą go z sąsiednimi węglami, zostają dokładnie 2 kreski na atomy wodoru.'
  - question: 'Które zdanie poprawnie opisuje budowę wzoru strukturalnego kwasu octowego ($\text{CH}_3\text{COOH}$)?'
    options:
      - { text: 'Oba atomy węgla łączą się ze sobą wiązaniem podwójnym `C=C`.', feedback: 'Między atomami węgla w kwasie octowym jest wiązanie pojedyncze `C-C`, a wiązanie podwójne łączy drugi węgiel z tlenem (`C=O`).' }
      - { text: 'Jeden atom węgla wiąże się z trzema atomami $\text{H}$ i drugim węglem, a drugi atom węgla wiąże się z pierwszym węglem, grupą `-O-H` oraz tlenem `=O`.', correct: true }
      - { text: 'Wszystkie cztery atomy wodoru są połączone z atomami tlenu.', feedback: 'Trzy atomy wodoru łączą się z pierwszym węglem (`CH3-`), a tylko jeden wodór łączy się z tlenem (`-O-H`).' }
      - { text: 'Pierwszy atom węgla ma wartościowość IV, a drugi ma wartościowość II.', feedback: 'Oba atomy węgla w kwasie octowym mają dokładnie po 4 kreski, czyli wartościowość IV.' }
    explanation: 'W $\text{CH}_3\text{COOH}$ oba atomy węgla są czterowartościowe: pierwszy tworzy wiązania z 3 wodorami i węglem, a drugi z węglem, tlenem podwójnym `=O` i grupą `-O-H`.'
  - question: 'Który z poniższych wzorów przedstawia alkohol, którego cząsteczka zawiera dwa atomy węgla i jedną grupę `-O-H`?'
    options:
      - { text: '$\text{CH}_3\text{OH}$', feedback: 'Metanol $\text{CH}_3\text{OH}$ ma tylko jeden atom węgla.' }
      - { text: '$\text{C}_2\text{H}_6$', feedback: 'Etan $\text{C}_2\text{H}_6$ nie ma w ogóle atomu tlenu ani grupy `-O-H`.' }
      - { text: '$\text{C}_2\text{H}_5\text{OH}$', correct: true }
      - { text: '$\text{CH}_3\text{COOH}$', feedback: 'To kwas octowy – ma dwa atomy tlenu (zarówno `=O`, jak i `-O-H`).' }
    explanation: 'Etanol ($\text{C}_2\text{H}_5\text{OH}$) zbudowany jest z dwuwęglowego łańcucha `C-C`, pięciu atomów wodoru przy węglach oraz jednej grupy `-O-H`.'
```

## Podsumowanie

- W kwasach tlenowych ($\text{H}_2\text{SO}_4$, $\text{HNO}_3$, $\text{H}_2\text{CO}_3$, $\text{H}_3\text{PO}_4$) atomy wodoru łączą się z atomem centralnym przez **mostki tlenowe `H-O-`**, a pozostałe atomy tlenu dołączają się wiązaniami podwójnymi **`=O`**.
- Liczba kresek przy atomie centralnym kwasu pozwala natychmiast odczytać jego wartościowość: $\text{S}$ (VI), $\text{N}$ (V), $\text{C}$ (IV), $\text{P}$ (V).
- W alkanach ($\text{CH}_4$, $\text{C}_2\text{H}_6$, $\text{C}_3\text{H}_8$, $\text{C}_4\text{H}_{10}$), alkoholach ($\text{CH}_3\text{OH}$, $\text{C}_2\text{H}_5\text{OH}$) i kwasie octowym ($\text{CH}_3\text{COOH}$) **każdy atom węgla ma zawsze 4 kreski** (wartościowość IV).
- Alkohole rozpoznasz po grupie **`-O-H`** przyłączonej do łańcucha węglowego, a kwas octowy po końcowym ugrupowaniu z tlenem podwójnym `=O` i grupą `-O-H`.
- Przed oddaniem zadania zawsze przejdź przez **listę kontrolną kresek**: $\text{H}$ = 1, $\text{O}$ = 2, $\text{C}$ = 4, atom centralny = jego wartościowość, a suma symboli musi zgadzać się ze wzorem sumarycznym.
