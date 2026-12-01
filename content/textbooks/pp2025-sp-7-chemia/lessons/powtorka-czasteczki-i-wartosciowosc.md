---
title: "Powtórka: cząsteczki, kryształy i wartościowość"
requirements: ["I.9", "II.7", "II.9", "II.10", "II.11", "II.12", "II.13", "VIII.2", "IX.1"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz cząsteczkę, kryształ molekularny i kryształ jonowy oraz odczytasz stosunki liczbowe atomów i jonów'
  - 'zapiszesz wzory sumaryczne związków jonowych z podanych jonów i rozpoznasz jony ze wzoru związku dwupierwiastkowego'
  - 'ustalisz wartościowość pierwiastków, nazwiesz związki dwupierwiastkowe i odczytasz wartościowość ze wzoru sumarycznego oraz strukturalnego'
  - 'sprawnie narysujesz i skontrolujesz wzory strukturalne prostych cząsteczek, kwasów tlenowych i związków węgla'
keywords: [cząsteczka, kryształ molekularny, kryształ jonowy, wartościowość, wzór sumaryczny, wzór strukturalny, nazewnictwo związków]
---

Za nami cały rozdział o tym, jak pojedyncze atomy i jony łączą się w uporządkowaną materię – od dwuatomowej cząsteczki wodoru po kryształ soli kuchennej i czternastoatomowy butan. Zanim zmierzysz się ze sprawdzianem, zbierzmy całą wiedzę z tego działu w jedną przejrzystą mapę i poćwiczmy dokładnie te zadania, które najczęściej sprawiają trudność.

## 1. Cząsteczka, kryształ molekularny czy kryształ jonowy?

To jeden z najważniejszych podziałów w całej chemii klasy VII. Spójrz na wszystkie trzy pojęcia obok siebie:

| Cecha | Cząsteczka | Kryształ molekularny | Kryształ jonowy |
| :--- | :--- | :--- | :--- |
| **Z czego jest zbudowana/y?** | Z niewielkiej, określonej liczby atomów połączonych w stałej kolejności | Z całych, wyodrębnionych cząsteczek ułożonych regularnie w przestrzeni | Z naprzemiennie ułożonych **kationów** (ładunek $+$) i **anionów** (ładunek $-$) |
| **Ładunek elektryczny całości** | Elektrycznie obojętna | Elektrycznie obojętny | Elektrycznie obojętny (suma ładunków $+$ równa sumie ładunków $-$) |
| **Czy występują osobne cząsteczki?** | Sama jest cząsteczką | **Tak** – w węzłach sieci siedzą całe cząsteczki | **Nie!** Cały kryształ to jedna wielka sieć jonów |
| **Co oznacza wzór sumaryczny?** | Dokładny skład jednej cząsteczki | Skład jednej cząsteczki budującej kryształ | Najprostszy **stosunek liczbowy** kationów do anionów w sieci |
| **Przykłady** | $\text{H}_2\text{O}$, $\text{CO}_2$, $\text{NH}_3$, $\text{C}_2\text{H}_5\text{OH}$ | lód ($\text{H}_2\text{O}$), cukier (sacharoza), suchy lód ($\text{CO}_2$) | sól kuchenna ($\text{NaCl}$), $\text{MgO}$, $\text{CaCl}_2$, $\text{Al}_2\text{O}_3$ |

### Jak czytać wzór sumaryczny cząsteczki?

We wzorze $\text{C}_3\text{H}_8$ widzimy dwa pierwiastki: węgiel i wodór, w stosunku liczbowym $3 : 8$. We wzorze $\text{H}_2\text{SO}_4$ są trzy pierwiastki: wodór, siarka i tlen, w stosunku liczbowym $2 : 1 : 4$. Pamiętaj o wzorach zapisanych półstrukturalnie: w etanolu $\text{C}_2\text{H}_5\text{OH}$ atomy wodoru występują w dwóch miejscach zapisu ($5 + 1 = 6$), więc stosunek liczbowy to $2\ \text{C} : 6\ \text{H} : 1\ \text{O}$!

## 2. Związki jonowe: układanka ładunków

W związku jonowym łączymy kationy (zazwyczaj metalu) i aniony (zazwyczaj niemetalu) tak, aby **łączny ładunek wynosił zero**:

- $\text{Na}^+$ i $\text{Cl}^-$ → ładunki $+1$ i $-1$ znoszą się w stosunku $1 : 1$ → **$\text{NaCl}$**.
- $\text{Mg}^{2+}$ i $\text{Cl}^-$ → na jeden jon $+2$ potrzeba dwóch jonów $-1$ → **$\text{MgCl}_2$**.
- $\text{Na}^+$ i $\text{O}^{2-}$ → na jeden jon $-2$ potrzeba dwóch jonów $+1$ → **$\text{Na}_2\text{O}$**.
- $\text{Al}^{3+}$ i $\text{O}^{2-}$ → najmniejsza wspólna wielokrotność 3 i 2 to 6 ($2 \cdot (+3) = +6$ oraz $3 \cdot (-2) = -6$) → **$\text{Al}_2\text{O}_3$**.

I w drugą stronę – **odczytywanie jonów ze wzoru sumarycznego**:

- $\text{KBr}$ tworzą kationy potasu $\text{K}^+$ i aniony bromkowe $\text{Br}^-$.
- $\text{CaCl}_2$ tworzą kationy wapnia $\text{Ca}^{2+}$ i aniony chlorkowe $\text{Cl}^-$ (w stosunku $1 : 2$).
- $\text{Na}_2\text{S}$ tworzą kationy sodu $\text{Na}^+$ i aniony siarczkowe $\text{S}^{2-}$ (w stosunku $2 : 1$).

```scene
model: chemia/ukladanka-wartosciowosci
title: 'Przypomnij i sprawdź: bilans ładunków'
caption: 'Żetony + i − łączą się w pary; żeton bez pary ma przerywaną obwódkę. Najpierw przypomnienie, potem pytanie – odpowiedź jest w następnym kroku, ale możesz ją wcześniej ułożyć przyciskami − i +.'
height: 460
params: { tryb: jony, kation: Na+, anion: Cl-, kationy: 1, aniony: 1 }
controls:
  - id: kation
    label: Kation
    type: choice
    value: Na+
    options:
      - { value: Na+, label: Na⁺ }
      - { value: Mg2+, label: Mg²⁺ }
      - { value: Al3+, label: Al³⁺ }
  - id: anion
    label: Anion
    type: choice
    value: Cl-
    options:
      - { value: Cl-, label: Cl⁻ }
      - { value: O2-, label: O²⁻ }
      - { value: S2-, label: S²⁻ }
steps:
  - title: 'Przypomnij: NaCl'
    text: 'Ładunki $+1$ i $-1$ znoszą się w stosunku $1 : 1$.'
    state: { kation: Na+, anion: Cl-, kationy: 1, aniony: 1 }
  - title: 'Przypomnij: MgCl₂'
    text: 'Na jeden jon $+2$ potrzeba dwóch jonów $-1$.'
    state: { kation: Mg2+, anion: Cl-, kationy: 1, aniony: 2 }
  - title: 'Sprawdź: Al³⁺ i S²⁻'
    text: 'Jaki wzór ma związek z kationów $\text{Al}^{3+}$ i anionów $\text{S}^{2-}$? Ułóż go przyciskami, zanim przejdziesz dalej.'
    state: { kation: Al3+, anion: S2-, kationy: 1, aniony: 1 }
  - title: 'Odpowiedź: Al₂S₃'
    text: 'Najmniejsza wspólna wielokrotność $3$ i $2$ to $6$: $2 \cdot (+3) + 3 \cdot (-2) = 0$. Wzór $\text{Al}_2\text{S}_3$ – siarczek glinu.'
    state: { kation: Al3+, anion: S2-, kationy: 2, aniony: 3 }
parts:
  - id: jony
    name: Jony i żetony ładunku
    text: 'Kationy u góry, aniony u dołu. Każdy żeton to jeden ładunek; linia łączy parę „+” i „−”, które się znoszą. Żeton bez pary ma przerywaną obwódkę.'
  - id: bilans
    name: Bilans ładunków
    text: 'Liczba jonów razy ładunek – dla kationów i anionów razem. W związku jonowym suma musi wynosić 0.'
  - id: wzor
    name: Wzór i nazwa
    text: 'Pojawia się, gdy suma ładunków wynosi 0: kation pierwszy, bez znaków ładunku, w najprostszym stosunku jonów.'
  - id: kationy
    name: Liczba kationów
    text: 'Przyciski − i + odejmują albo dodają jeden kation.'
  - id: aniony
    name: Liczba anionów
    text: 'Przyciski − i + odejmują albo dodają jeden anion.'
```

## 3. Wartościowość i nazewnictwo związków dwupierwiastkowych

**Wartościowość** w cząsteczce to liczba połączeń (kresek), jakie tworzy atom z innymi atomami, a w jonie prostym odpowiada wartości liczbowej jego ładunku (np. $\text{Mg}^{2+}$ ma wartościowość II, $\text{Al}^{3+}$ – III, $\text{Cl}^-$ – I, $\text{O}^{2-}$ – II).

### Niezbędna ściągawka wartościowości

| Pierwiastki / grupy w układzie okresowym | Wartościowość | Przykłady pierwiastków |
| :--- | :---: | :--- |
| Grupa 1 (litowce oraz wodór) | **I** | $\text{H}$, $\text{Li}$, $\text{Na}$, $\text{K}$ |
| Grupa 2 (berylowce) | **II** | $\text{Mg}$, $\text{Ca}$, $\text{Ba}$ |
| Grupa 13 | **III** | $\text{Al}$ |
| Grupa 17 (fluorowce w związkach dwupierwiastkowych) | **I** | $\text{F}$, $\text{Cl}$, $\text{Br}$, $\text{I}$ |
| Tlen ($\text{O}$) | **II** | w tlenkach, wodzie, kwasach, alkoholach |
| Węgiel ($\text{C}$) | **II, IV** | $\text{CO}$ (II), $\text{CO}_2$, $\text{CH}_4$, $\text{H}_2\text{CO}_3$ (IV) |
| Azot ($\text{N}$) | **III, V** | $\text{N}_2$, $\text{NH}_3$ (III), $\text{HNO}_3$, $\text{N}_2\text{O}_5$ (V) |
| Fosfor ($\text{P}$) | **V** | $\text{P}_2\text{O}_5$, $\text{H}_3\text{PO}_4$ (V) |
| Siarka ($\text{S}$) | **II, IV, VI** | $\text{H}_2\text{S}$, $\text{Na}_2\text{S}$ (II), $\text{SO}_2$ (IV), $\text{SO}_3$, $\text{H}_2\text{SO}_4$ (VI) |

### Reguła krzyża i podawanie nazw

Aby z wartościowości ustalić wzór związku dwupierwiastkowego, wpisujemy wartościowości „na krzyż” jako indeksy dolne, a jeśli oba indeksy dzielą się przez tę samą liczbę, **skracamy je** (np. dla węgla IV i tlenu II z $\text{C}_2\text{O}_4$ po skróceniu przez 2 dostajemy **$\text{CO}_2$**!).

W nazwach związków dwupierwiastkowych:
- **NIE piszemy** wartościowości w nawiasie, gdy pierwszy pierwiastek (metal z grupy 1, 2 lub glin) ma stałą wartościowość: $\text{Na}_2\text{O}$ – *tlenek sodu*, $\text{MgCl}_2$ – *chlorek magnezu*, $\text{Al}_2\text{O}_3$ – *tlenek glinu*.
- **PISZEMY** wartościowość w nawiasie (bez spacji przed nawiasem!), gdy pierwiastek może przyjmować różne wartościowości: $\text{CO}$ – *tlenek węgla(II)*, $\text{CO}_2$ – *tlenek węgla(IV)*, $\text{SO}_2$ – *tlenek siarki(IV)*, $\text{SO}_3$ – *tlenek siarki(VI)*.

### Ustalanie wartościowości ze wzoru sumarycznego

W tlenkach znamy wartościowość tlenu (**II**). Obliczamy łączny „budżet” wiązań tlenu i dzielimy go równo między atomy drugiego pierwiastka:

```derivation
title: Wartościowość pierwiastka w tlenku
intro: 'Dane: tlenki $\text{Al}_2\text{O}_3$, $\text{SO}_3$ i $\text{P}_2\text{O}_5$; tlen ma w tlenkach zawsze wartościowość **II**. Szukane: wartościowość glinu, siarki i fosforu.'
idea: 'Wartościowość to liczba „rąk” atomu – kresek, którymi łączy się z innymi atomami. W cząsteczce żadna ręka nie zostaje wolna: każdą rękę tlenu trzyma ręka drugiego pierwiastka, więc rąk po obu stronach jest tyle samo. Liczymy ręce wszystkich atomów tlenu i dzielimy je po równo między atomy drugiego pierwiastka.'
parts:
  - label: 'tlenek glinu $\text{Al}_2\text{O}_3$'
    steps:
      - eq: '3 \cdot 2 = 6'
        op: 'Dzielimy $6$ rąk po równo na $2$ atomy glinu'
        why: 'Trzy atomy tlenu mają po $2$ ręce – razem $6$. Każdą z nich trzyma któryś z dwóch atomów glinu, a oba atomy glinu są jednakowe, więc każdy trzyma tyle samo.'
      - eq: '6 : 2 = 3'
    final: '\text{wartościowość glinu} = \text{III}'
  - label: 'tlenek siarki(VI) $\text{SO}_3$'
    steps:
      - eq: '3 \cdot 2 = 6'
        op: 'Wszystkie $6$ rąk trzyma jeden atom siarki'
        why: 'Brak indeksu przy $\text{S}$ oznacza, że w cząsteczce jest tylko jeden atom siarki – to on trzyma wszystkie ręce tlenu.'
      - eq: '6 : 1 = 6'
    final: '\text{wartościowość siarki} = \text{VI}'
  - label: 'tlenek fosforu(V) $\text{P}_2\text{O}_5$'
    steps:
      - eq: '5 \cdot 2 = 10'
        op: 'Dzielimy $10$ rąk po równo na $2$ atomy fosforu'
        why: 'Pięć atomów tlenu po $2$ ręce to $10$ rąk; indeks $2$ przy $\text{P}$ mówi, że dzielą je między siebie dwa atomy fosforu.'
      - eq: '10 : 2 = 5'
    final: '\text{wartościowość fosforu} = \text{V}'
```

```scene
model: chemia/ukladanka-wartosciowosci
title: 'Przypomnij i sprawdź: reguła krzyża'
caption: 'Ręce atomów (kreski) muszą się wszystkie połączyć. Włącz metodę krzyżową, żeby zobaczyć skrót rachunkowy. Odpowiedź na pytanie jest w następnym kroku.'
height: 460
params: { tryb: rece, para: C(IV)-O, na: 1, nb: 2 }
controls:
  - id: para
    label: Pierwiastki
    type: choice
    value: C(IV)-O
    options:
      - { value: C(IV)-O, label: 'węgiel (IV) i tlen' }
      - { value: N(III)-O, label: 'azot (III) i tlen' }
      - { value: Na-O, label: 'sód i tlen' }
  - { id: krzyz, label: Pokaż metodę krzyżową, type: toggle, value: true }
steps:
  - title: 'Przypomnij: C₂O₄ → CO₂'
    text: 'Węgiel IV i tlen II „na krzyż” dają $\text{C}_2\text{O}_4$, a po skróceniu przez $2$ – $\text{CO}_2$, tlenek węgla(IV).'
    state: { para: C(IV)-O, na: 1, nb: 2, krzyz: true }
  - title: 'Przypomnij: bez nawiasu'
    text: 'Sód ma stałą wartościowość I, więc $\text{Na}_2\text{O}$ to po prostu tlenek sodu.'
    state: { para: Na-O, na: 2, nb: 1, krzyz: true }
  - title: 'Sprawdź: azot(III) i tlen'
    text: 'Ile atomów azotu i tlenu potrzeba, gdy azot ma wartościowość III? Jak brzmi nazwa? Ułóż wzór przyciskami.'
    state: { para: N(III)-O, na: 1, nb: 1, krzyz: false }
  - title: 'Odpowiedź: N₂O₃'
    text: 'Na krzyż $\text{N}_2\text{O}_3$ – liczby $2$ i $3$ się nie skracają. Ręce: $2 \cdot 3 = 3 \cdot 2 = 6$. Nazwa: **tlenek azotu(III)** (azot ma zmienną wartościowość).'
    state: { para: N(III)-O, na: 2, nb: 3, krzyz: true }
parts:
  - id: rysunek
    name: Atomy i ich ręce
    text: 'Kulki to atomy, kreski – ich ręce: tyle, ile wynosi wartościowość. Dwie kreski między tymi samymi atomami to wiązanie podwójne. Wolna ręka ma kółeczko na końcu.'
  - id: bilans
    name: Rachunek rąk
    text: 'Liczba atomów razy wartościowość – osobno dla każdego pierwiastka. Wzór jest dobry, gdy obie liczby są równe.'
  - id: wzor
    name: Wzór i nazwa
    text: 'Pojawia się dopiero wtedy, gdy żadna ręka nie jest wolna. Wzór podaje najprostszy stosunek atomów.'
  - id: licznik-a
    name: Atomy pierwszego pierwiastka
    text: 'Przyciski − i + odejmują albo dodają jeden atom pierwiastka zapisanego we wzorze na pierwszym miejscu.'
  - id: licznik-b
    name: Atomy drugiego pierwiastka
    text: 'Tak samo dla pierwiastka zapisanego na drugim miejscu.'
```

## 4. Wzory strukturalne: trzy wzorcowe szablony

Wszystkie 21 wzorów strukturalnych z tego rozdziału opiera się na tych samych trzech szablonach:

```text
1. Prosta cząsteczka:   2. Kwas tlenowy (HNO3):   3. Związek węgla (C2H5OH):

   O=C=O                    H-O                      H H
                              |                      | |
   N≡N                      O=N=O                  H-C-C-O-H
                                                     | |
                                                     H H
```

```scene
model: chemia/ukladanka-wartosciowosci
title: 'Przypomnij i sprawdź: wzory strukturalne'
caption: 'Przyciski ◀ i „dalej” budują wzór etapami: atomy z rękami, kreski pojedyncze, wielokrotne i kontrola. W krokach „Sprawdź” spróbuj odpowiedzieć bez podpowiedzi – rozwiązanie jest w następnym kroku.'
height: 460
params: { tryb: struktura, czasteczka: hno3, etap: 3 }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    value: hno3
    options:
      - { value: hno3, label: HNO₃ }
      - { value: h2so4, label: H₂SO₄ }
      - { value: c2h5oh, label: C₂H₅OH }
      - { value: alkan, label: 'alkan (łańcuch)' }
steps:
  - title: 'Przypomnij: kwas tlenowy'
    text: 'W $\text{HNO}_3$ wodór łączy się z tlenem (mostek $\text{H}-\text{O}-$), a pozostałe tleny – wiązaniem podwójnym.'
    state: { czasteczka: hno3, etap: 3 }
  - title: 'Sprawdź: H₂SO₄'
    text: 'Ile mostków $\text{H}-\text{O}-$, ile grup $=\text{O}$ i ile kresek będzie przy siarce?'
    state: { czasteczka: h2so4, etap: 0 }
  - title: 'Odpowiedź: 6 kresek'
    text: 'Dwa mostki i dwie grupy $=\text{O}$: $1 + 1 + 2 + 2 = 6$ – siarka **VI**.'
    state: { czasteczka: h2so4, etap: 3 }
  - title: 'Przypomnij: związek węgla'
    text: 'W etanolu każdy węgiel ma $4$ kreski, a grupa $-\text{O}-\text{H}$ siedzi na końcu łańcucha.'
    state: { czasteczka: c2h5oh, etap: 3 }
  - title: 'Sprawdź: trzy węgle'
    text: 'Policz atomy wodoru w tym alkanie. Jaki ma wzór sumaryczny?'
    state: { czasteczka: alkan, n: 3, etap: 3, zagadka: true }
  - title: 'Odpowiedź: C₃H₈'
    text: 'Skrajne węgle mają po $3$ wodory, środkowy $2$: $3 + 2 + 3 = 8$. To propan $\text{C}_3\text{H}_8$.'
    state: { czasteczka: alkan, n: 3, etap: 3 }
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
    text: 'Przyciski − i + skracają albo wydłużają łańcuch o jeden atom węgla.'
```

```callout
kind: uwaga
title: Cztery pułapki sprawdzianowe – nie daj się złapać!
text: |
  1. **Brak skrócenia indeksów:** dla siarki IV i tlenu II nie zapisujemy $\text{S}_2\text{O}_4$, lecz po skróceniu przez 2 – $\text{SO}_2$!
  2. **Wodór przy atomie centralnym w kwasie tlenowym:** w $\text{H}_2\text{SO}_4$, $\text{HNO}_3$, $\text{H}_2\text{CO}_3$ i $\text{H}_3\text{PO}_4$ wodory ZAWSZE łączą się z tlenami (`H-O-`).
  3. **Zapomniane wiązanie podwójne przy skrajnym tlenie:** pojedynczy tlen na skraju cząsteczki (`=O`) zawsze wymaga 2 kresek!
  4. **Nazywanie soli kuchennej „cząsteczką”:** $\text{NaCl}$ to związek o budowie jonowej – tworzy kryształ jonowy (sieć $\text{Na}^+$ i $\text{Cl}^-$), a nie cząsteczki.
```

## Interaktywny trening przed sprawdzianem

```flashcards
title: 'Fiszki powtórkowe: pojęcia, wartościowości i wzory'
cards:
  - { front: 'Czym różni się kryształ lodu ($\text{H}_2\text{O}$) od kryształu soli ($\text{NaCl}$)?', back: 'Lód to kryształ molekularny zbudowany z uporządkowanych cząsteczek $\text{H}_2\text{O}$. Sól kuchenna to kryształ jonowy zbudowany z naprzemiennej sieci kationów $\text{Na}^+$ i anionów $\text{Cl}^-$ – bez pojedynczych cząsteczek.' }
  - { front: 'Jakie jony tworzą związek jonowy o wzorze $\text{Al}_2\text{O}_3$?', back: 'Kationy glinu $\text{Al}^{3+}$ i aniony tlenkowe $\text{O}^{2-}$ w stosunku liczbowym $2 : 3$.' }
  - { front: 'Jaką wartościowość ma azot w $\text{NH}_3$, a jaką w $\text{HNO}_3$?', back: 'W amoniaku ($\text{NH}_3$) azot ma wartościowość III (3 kreski), a w kwasie azotowym(V) ($\text{HNO}_3$) ma wartościowość V (5 kresek: jeden mostek `H-O-` i dwa wiązania `=O`).' }
  - { front: 'Jaką nazwę nosi związek o wzorze $\text{SO}_2$, a jaką $\text{MgO}$?', back: '$\text{SO}_2$ to tlenek siarki(IV) (podajemy wartościowość w nawiasie, bo siarka ma zmienne wartościowości), a $\text{MgO}$ to tlenek magnezu (bez nawiasu, bo magnez z 2. grupy ma stałą wartościowość II).' }
  - { front: 'Ile kresek odchodzi od atomu siarki we wzorze strukturalnym $\text{H}_2\text{SO}_4$?', back: '6 kresek (dwa mostki `H-O-` i dwa wiązania `=O`), co oznacza wartościowość VI.' }
  - { front: 'Jaki jest stosunek liczbowy atomów pierwiastków w kwasie octowym $\text{CH}_3\text{COOH}$?', back: 'W cząsteczce są 2 atomy węgla, 4 atomy wodoru i 2 atomy tlenu – stosunek liczbowy $\text{C} : \text{H} : \text{O}$ wynosi $2 : 4 : 2$ (czyli $1 : 2 : 1$).' }
```

```match
title: 'Połącz wzór z poprawnym opisem'
task: 'Dopasuj każdy wzór chemiczny do jego nazwy, jonów lub rodzaju budowy.'
pairs:
  - { left: '$\text{CaCl}_2$', right: 'kryształ jonowy z kationów $\text{Ca}^{2+}$ i anionów $\text{Cl}^-$' }
  - { left: '$\text{P}_2\text{O}_5$', right: 'tlenek fosforu(V)' }
  - { left: '$\text{H}_2\text{CO}_3$', right: 'kwas tlenowy: dwa mostki H-O- i jedno =O przy węglu' }
  - { left: '$\text{C}_3\text{H}_8$', right: 'propan – łańcuch trzech atomów węgla i 8 atomów wodoru' }
  - { left: '$\text{Na}_2\text{S}$', right: 'siarczek sodu z jonów $\text{Na}^+$ i $\text{S}^{2-}$' }
```

```reveal
title: 'Trening 1: Ustal wzory, nazwy i jony'
prompt: 'Wykonaj kolejno w zeszycie: (a) Zapisz wzór związku jonowego utworzonego z jonów $\text{Ca}^{2+}$ i $\text{Br}^-$ oraz podaj jego nazwę. (b) Wymień jony tworzące $\text{MgO}$ i $\text{K}_2\text{S}$. (c) Ustal wartościowość podkreślonego pierwiastka i podaj pełną nazwę związków: $\text{N}_2\text{O}_5$ (azot) oraz $\text{AlCl}_3$ (glin).'
hint: 'W (a) suma ładunków musi dać 0. W (c) tlen ma zawsze II, a chlor w chlorkach ma I.'
idea: 'Związek jako całość nie ma ładunku ani wolnych rąk. W związku jonowym ładunki kationów i anionów muszą się znieść (suma $= 0$). W związku dwupierwiastkowym ręce obu pierwiastków muszą się połączyć – po obu stronach jest ich tyle samo.'
parts:
  - label: '(a) jony $\text{Ca}^{2+}$ i $\text{Br}^-$'
    steps:
      - eq: '(+2) + 2 \cdot (-1) = 0'
        op: 'Jeden kation wapnia na dwa aniony bromkowe'
        why: 'Kation wapnia niesie dwa plusy, a anion bromkowy tylko jeden minus. Żeby ładunki się zniosły, na jeden $\text{Ca}^{2+}$ potrzeba dwóch $\text{Br}^-$ – stąd indeks $2$ przy bromie. Wapń (grupa 2) ma stałą wartościowość II, więc w nazwie nie dopisujemy nawiasu.'
    final: '\text{CaBr}_2 \text{ – bromek wapnia}'
  - label: '(b) jony w $\text{MgO}$ i $\text{K}_2\text{S}$'
    steps:
      - eq: '\text{MgO},\quad \text{K}_2\text{S}'
        op: 'Ładunki metali są stałe – dobieramy do nich aniony'
        why: 'Magnez (grupa 2) tworzy kation $2+$, potas (grupa 1) – kation $1+$. W $\text{MgO}$ jeden tlen musi zrównoważyć $2+$, więc to $\text{O}^{2-}$. W $\text{K}_2\text{S}$ dwa kationy $\text{K}^+$ dają razem $2+$, więc siarka to $\text{S}^{2-}$.'
    final: '\text{Mg}^{2+} \text{ i } \text{O}^{2-}\ (1 : 1);\quad \text{K}^{+} \text{ i } \text{S}^{2-}\ (2 : 1)'
  - label: '(c) azot w $\text{N}_2\text{O}_5$'
    steps:
      - eq: '5 \cdot 2 = 10'
        op: 'Dzielimy $10$ rąk na $2$ atomy azotu'
        why: 'Tlen ma zawsze $2$ ręce, a atomów tlenu jest $5$ – razem $10$ rąk. Trzymają je po równo dwa atomy azotu.'
      - eq: '10 : 2 = 5'
        op: 'Wpisujemy wartościowość do nazwy'
        why: 'Azot w różnych związkach ma różną wartościowość, więc w nazwie trzeba ją podać – rzymską cyfrą w nawiasie.'
    final: '\text{wartościowość V – tlenek azotu(V)}'
  - label: '(c) glin w $\text{AlCl}_3$'
    steps:
      - eq: '3 \cdot 1 = 3'
        op: 'Wszystkie $3$ ręce chloru trzyma jeden atom glinu'
        why: 'Chlor w chlorkach ma $1$ rękę, a atomów chloru jest $3$. Przy $\text{Al}$ nie ma indeksu, więc jeden atom glinu trzyma wszystkie trzy.'
      - eq: '3 : 1 = 3'
        op: 'Glin ma stałą wartościowość – nazwa bez nawiasu'
        why: 'Glin (grupa 13) ma zawsze wartościowość III, więc w nazwie nie trzeba jej podawać.'
    final: '\text{wartościowość III – chlorek glinu}'
```

```reveal
title: 'Trening 2: Rysowanie i kontrola wzorów strukturalnych'
prompt: 'Narysuj na kartce wzory strukturalne: (1) $\text{NH}_3$, (2) $\text{H}_3\text{PO}_4$, (3) $\text{CH}_3\text{OH}$, (4) $\text{CH}_3\text{COOH}$. Następnie sprawdź swoje rysunki według opisu poniżej!'
hint: 'Pamiętaj o wartościowościach: $\text{H}$ (1), $\text{O}$ (2), $\text{N}$ w $\text{NH}_3$ (3), $\text{C}$ (4), $\text{P}$ w $\text{H}_3\text{PO}_4$ (5).'
answer: |
  Sprawdź swoje cztery rysunki:
  1. **$\text{NH}_3$:** atom `N` w środku, od niego 3 pojedyncze kreski do trzech atomów `H`.
  2. **$\text{H}_3\text{PO}_4$:** atom `P` w środku, od niego 3 pojedyncze kreski do trzech mostków `H-O-` oraz 1 wiązanie podwójne `=O` (razem 5 kresek przy `P`).
  3. **$\text{CH}_3\text{OH}$:** atom `C` połączony pojedynczo z trzema atomami `H` oraz z tlenem w grupie `-O-H` (`C` ma 4 kreski, `O` ma 2 kreski, każdy `H` ma 1 kreskę).
  4. **$\text{CH}_3\text{COOH}$:** dwa atomy `C` połączone pojedynczo (`C-C`); pierwszy ma 3 kreski do `H`, drugi ma wiązanie podwójne `=O` i pojedynczą kreskę do grupy `-O-H` (oba `C` mają po 4 kreski!).
```

## Sprawdź się (rozgrzewka przed sprawdzianem)

```quiz
title: 'Mini-test powtórkowy przed sprawdzianem'
questions:
  - question: 'Która z poniższych substancji tworzy w stanie stałym kryształ molekularny, a NIE jonowy?'
    options:
      - { text: 'Chlorek sodu ($\text{NaCl}$)', feedback: 'Sól kuchenna jest klasycznym kryształem jonowym.' }
      - { text: 'Tlenek magnezu ($\text{MgO}$)', feedback: 'Tlenek magnezu budują kationy $\text{Mg}^{2+}$ i aniony $\text{O}^{2-}$ – to kryształ jonowy.' }
      - { text: 'Lód ($\text{H}_2\text{O}$)', correct: true }
      - { text: 'Chlorek wapnia ($\text{CaCl}_2$)', feedback: '$\text{CaCl}_2$ składa się z jonów $\text{Ca}^{2+}$ i $\text{Cl}^-$ – to kryształ jonowy.' }
    explanation: 'W lodzie regularną sieć krystaliczną budują całe, elektrycznie obojętne cząsteczki wody $\text{H}_2\text{O}$ – dlatego jest to kryształ molekularny.'
  - question: 'Jaki jest poprawny wzór sumaryczny związku utworzonego przez kationy $\text{Al}^{3+}$ i aniony $\text{Cl}^-$?'
    options:
      - { text: '$\text{AlCl}$', feedback: 'Ładunki $+3$ i $-1$ nie dają zera!' }
      - { text: '$\text{Al}_3\text{Cl}$', feedback: 'Uwaga na zamienione indeksy: trzy kationy $\text{Al}^{3+}$ miałyby ładunek $+9$ przeciwko $-1$!' }
      - { text: '$\text{AlCl}_3$', correct: true }
      - { text: '$\text{Al}_2\text{Cl}_3$', feedback: 'Dwa kationy $\text{Al}^{3+}$ to $+6$, a trzy $\text{Cl}^-$ to tylko $-3$.' }
    explanation: |
      Aby zrównoważyć jeden ładunek $+3$ kationu glinu, potrzeba dokładnie trzech anionów chlorkowych $\text{Cl}^-$:

      $$
      (+3) + 3 \cdot (-1) = 0
      $$

      Stąd poprawny wzór sumaryczny to $\text{AlCl}_3$.
  - question: 'Jaką wartościowość ma siarka w tlenku o wzorze $\text{SO}_3$?'
    options:
      - { text: 'II', feedback: 'Wartościowość II ma tlen, a w $\text{SO}_3$ są aż trzy atomy tlenu na jeden atom siarki.' }
      - { text: 'III', feedback: 'Indeks 3 przy tlenie mnożymy jeszcze przez wartościowość tlenu (II): $3 \cdot 2 = 6$.' }
      - { text: 'IV', feedback: 'Wartościowość IV ma siarka w $\text{SO}_2$, a nie w $\text{SO}_3$.' }
      - { text: 'VI', correct: true }
    explanation: |
      Trzy atomy tlenu (każdy o wartościowości II) dają łącznie $6$ wiązań:

      $$
      3 \cdot 2 = 6
      $$

      Dzielimy ten wynik przez $1$ atom siarki:

      $$
      6 : 1 = 6
      $$

      Siarka ma więc w $\text{SO}_3$ wartościowość **VI**.
  - question: 'Która nazwa związku dwupierwiastkowego jest zapisana POPRAWNIE?'
    options:
      - { text: 'tlenek sodu(I) dla $\text{Na}_2\text{O}$', feedback: 'Sód (1. grupa) ma stałą wartościowość I, więc nie wpisujemy jej w nawiasie – poprawnie: tlenek sodu.' }
      - { text: 'tlenek węgla dla $\text{CO}_2$', feedback: 'Węgiel tworzy dwa różne tlenki ($\text{CO}$ i $\text{CO}_2$), dlatego trzeba podać jego wartościowość w nawiasie: tlenek węgla(IV).' }
      - { text: 'tlenek glinu dla $\text{Al}_2\text{O}_3$', correct: true }
      - { text: 'tlenek siarki(II) dla $\text{SO}_2$', feedback: 'W $\text{SO}_2$ siarka ma wartościowość IV ($2 \cdot 2 = 4$), więc poprawna nazwa to tlenek siarki(IV).' }
    explanation: 'Glin (13. grupa) ma stałą wartościowość III, dlatego nie podajemy jej w nawiasie – poprawna nazwa $\text{Al}_2\text{O}_3$ to tlenek glinu.'
  - question: 'W którym z poniższych kwasów tlenowych od atomu centralnego odchodzą dokładnie 3 mostki `H-O-` i 1 wiązanie `=O`?'
    options:
      - { text: '$\text{H}_2\text{SO}_4$', feedback: '$\text{H}_2\text{SO}_4$ ma 2 mostki `H-O-` i 2 wiązania `=O`.' }
      - { text: '$\text{HNO}_3$', feedback: '$\text{HNO}_3$ ma 1 mostek `H-O-` i 2 wiązania `=O`.' }
      - { text: '$\text{H}_2\text{CO}_3$', feedback: '$\text{H}_2\text{CO}_3$ ma 2 mostki `H-O-` i 1 wiązanie `=O`.' }
      - { text: '$\text{H}_3\text{PO}_4$', correct: true }
    explanation: 'Kwas fosforowy(V) ($\text{H}_3\text{PO}_4$) ma 3 atomy wodoru (stąd 3 mostki `H-O-`) i 1 pozostały atom tlenu (wiązanie `=O`), co daje wartościowość V fosforu.'
  - question: 'Ile łącznie atomów wodoru zawiera cząsteczka butanu ($\text{C}_4\text{H}_{10}$) oraz ile wiązań ma każdy jej atom węgla?'
    options:
      - { text: '10 atomów wodoru; każdy atom węgla ma 4 wiązania pojedyncze.', correct: true }
      - { text: '10 atomów wodoru; skrajne atomy węgla mają 3 wiązania, a środkowe 2 wiązania.', feedback: 'Wszystkie cztery atomy węgla mają po 4 wiązania! Skrajne mają 3 do wodoru i 1 do węgla, a środkowe 2 do wodoru i 2 do węgli.' }
      - { text: '8 atomów wodoru; każdy atom węgla ma 4 wiązania.', feedback: '8 atomów wodoru ma propan ($\text{C}_3\text{H}_8$), a butan ma wzór $\text{C}_4\text{H}_{10}$.' }
      - { text: '10 atomów wodoru; między atomami węgla są wiązania podwójne.', feedback: 'W alkanach wszystkie wiązania są pojedyncze.' }
    explanation: 'W butanie ($\text{C}_4\text{H}_{10}$) jest 10 atomów wodoru, a każdy z 4 atomów węgla tworzy dokładnie 4 wiązania pojedyncze.'
```

## Podsumowanie – checklista przed sprawdzianem

- Rozróżniasz **cząsteczkę**, **kryształ molekularny** (np. lód, cukier) i **kryształ jonowy** (np. $\text{NaCl}$) oraz potrafisz podać stosunek liczbowy atomów lub jonów ze wzoru.
- Zapisujesz wzór związku jonowego tak, aby **suma ładunków kationów i anionów wynosiła 0**, oraz odczytujesz jony tworzące dany związek dwupierwiastkowy.
- Znasz wartościowości grup **1 (I), 2 (II), 13 (III), 17 (I)** oraz $\text{O}$ (II), $\text{C}$ (II, IV), $\text{N}$ (III, V), $\text{P}$ (V) i $\text{S}$ (II, IV, VI).
- Stosujesz **regułę krzyża ze skracaniem indeksów** oraz poprawnie decydujesz, kiedy w nazwie związku wpisać wartościowość w nawiasie.
- Odczytujesz wartościowość atomu centralnego zarówno ze **wzoru sumarycznego** (np. $\text{Al}_2\text{O}_3$, $\text{SO}_2$), jak i ze **wzoru strukturalnego** (np. $\text{H}_2\text{SO}_4$, $\text{HNO}_3$).
- Rysujesz i sprawdzasz **wszystkie 21 wzorów strukturalnych** – zawsze kończąc policzeniem kresek przy każdym symbolu!
