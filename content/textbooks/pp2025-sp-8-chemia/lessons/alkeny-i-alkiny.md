---
title: "Alkeny i alkiny: wiązanie podwójne i potrójne"
requirements: ["VIII.1", "VIII.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym węglowodory nienasycone (alkeny i alkiny) różnią się od nasyconych (alkanów),'
  - 'ułożysz wzory ogólne alkenów i alkinów i zapiszesz wzór sumaryczny dla podanej liczby atomów węgla,'
  - 'narysujesz wzory strukturalne i półstrukturalne alkenów i alkinów o łańcuchach do czterech atomów węgla,'
  - 'utworzysz nazwy alkenów i alkinów z nazw alkanów.'
keywords: [węglowodory nienasycone, alkeny, alkiny, wiązanie podwójne, wiązanie potrójne, eten, etyn, propen, propyn, szereg homologiczny, wzór ogólny]
---

## Gaz z dojrzałego jabłka

Zielone banany szybciej żółkną, gdy zamkniesz je w papierowej torbie razem z dojrzałym jabłkiem. Jabłko wydziela gaz, który przyspiesza dojrzewanie owoców. Ten gaz to **eten**, nazywany też etylenem.

Eten jest węglowodorem – jak etan z [lekcji o alkanach](/lekcja/pp2025-sp-8-chemia/alkany-budowa-i-modele). Ma też tyle samo atomów węgla: dwa. Ale wzór etanu to $\text{C}_2\text{H}_6$, a etenu – $\text{C}_2\text{H}_4$. Gdzie podziały się dwa atomy wodoru?

## Mniej wodoru, więcej kresek

```steps
title: Od etanu do etenu i etynu
steps:
  - title: Etan – same wiązania pojedyncze
    text: 'Każdy z dwóch atomów węgla ma cztery kreski: jedną do drugiego węgla i trzy do atomów wodoru. Razem $6$ atomów H: $\text{C}_2\text{H}_6$.'
  - title: Zabieramy dwa atomy wodoru
    text: 'Odrywamy po jednym atomie H od każdego węgla. Każdy węgiel ma teraz jedną wolną kreskę – a węgiel zawsze musi mieć cztery wiązania.'
  - title: Wolne kreski łączą się w drugie wiązanie
    text: 'Dwie wolne kreski tworzą drugie wiązanie między atomami węgla. Powstaje **wiązanie podwójne** $\text{C}=\text{C}$. To eten: $\text{C}_2\text{H}_4$.'
  - title: Jeszcze raz to samo
    text: 'Zabieramy jeszcze po jednym atomie H z każdego węgla. Powstaje trzecie wiązanie – **wiązanie potrójne** $\text{C}\equiv\text{C}$. To etyn (acetylen): $\text{C}_2\text{H}_2$.'
  - title: Wniosek
    text: 'Każda dodatkowa kreska między atomami węgla to **dwa atomy wodoru mniej**.'
done: Zobacz to na rysunku.
```

## Trzy rodziny obok siebie

W scenie możesz zmieniać rodzinę związków i liczbę atomów węgla. Przełącznik „Pokaż brakujące H” zaznacza miejsca, w których alkan ma jeszcze atomy wodoru.

```scene
model: chemia/alkeny-i-alkiny
title: Alkany, alkeny i alkiny – od 2 do 4 atomów węgla
caption: 'Wzory rysujemy płasko, z kątami prostymi. Prawdziwa cząsteczka etenu jest płaska, a kąty między wiązaniami mają ok. 120°; cząsteczka etynu jest prosta jak kreska.'
height: 470
params: { rodzina: alkan, n: 2, zapis: strukturalny, porownaj: false }
controls:
  - id: rodzina
    label: Rodzina
    type: choice
    options: [{ value: alkan, label: alkan }, { value: alken, label: alken }, { value: alkin, label: alkin }]
  - { id: n, label: Liczba atomów węgla (n), type: slider, min: 2, max: 4, step: 1, value: 2 }
  - id: zapis
    label: Zapis
    type: choice
    options: [{ value: strukturalny, label: strukturalny }, { value: polstrukturalny, label: półstrukturalny }]
  - { id: porownaj, label: Pokaż brakujące H, type: toggle, value: false }
steps:
  - title: Etan – punkt wyjścia
    text: 'Dwa atomy węgla połączone jedną kreską. Od każdego węgla odchodzą cztery kreski. Same wiązania pojedyncze – to węglowodór **nasycony**.'
    state: { rodzina: alkan, n: 2, zapis: strukturalny, porownaj: false }
  - title: Eten – wiązanie podwójne
    text: 'Między atomami węgla są **dwie** kreski. Przerywane kółka pokazują dwa miejsca, w których etan miał jeszcze atomy wodoru.'
    state: { rodzina: alken, n: 2, zapis: strukturalny, porownaj: true }
    focus: wiazanie-wielokrotne
  - title: Etyn – wiązanie potrójne
    text: 'Trzy kreski między atomami węgla. Każdy węgiel ma już tylko jeden atom wodoru. Względem etanu brakuje czterech atomów H.'
    state: { rodzina: alkin, n: 2, zapis: strukturalny, porownaj: true }
    focus: puste-miejsca
  - title: Propen
    text: 'Trzy atomy węgla, wiązanie podwójne między pierwszym a drugim. Trzeci węgiel jest jak w alkanie: ma trzy atomy H. Nazwa: propan → prop**en**.'
    state: { rodzina: alken, n: 3, zapis: strukturalny, porownaj: false }
    focus: nazwa
  - title: Zapis półstrukturalny
    text: 'Grupujemy atomy wodoru przy każdym węglu, ale wiązanie wielokrotne zawsze rysujemy: $\text{CH}_2=\text{CH}-\text{CH}_3$.'
    state: { rodzina: alken, n: 3, zapis: polstrukturalny, porownaj: false }
    focus: wzor-polstrukturalny
  - title: Wzór ogólny alkinów
    text: 'Butyn ma $4$ atomy C i $6$ atomów H. Dla każdego alkinu liczba atomów H to $2n - 2$.'
    state: { rodzina: alkin, n: 4, zapis: strukturalny, porownaj: false }
    focus: wzor-ogolny
  - title: Twoja kolej
    text: 'Ustaw butan, a potem buten. Zanim przełączysz, przewidź, ile atomów H będzie miał buten. Sprawdź w panelu.'
    state: { rodzina: alkan, n: 4, zapis: strukturalny, porownaj: false }
parts:
  - id: atom-c
    name: Atomy węgla
    text: 'Węgiel ma zawsze cztery wiązania. Wiązanie podwójne liczy się jak dwie kreski, potrójne – jak trzy.'
  - id: atom-h
    name: Atomy wodoru
    text: 'Wodór ma zawsze jedno wiązanie. Przy węglach połączonych wiązaniem wielokrotnym jest ich mniej.'
  - id: wiazanie-wielokrotne
    name: Wiązanie między 1. i 2. atomem węgla
    text: 'Pojedyncze w alkanie, podwójne w alkenie, potrójne w alkinie. Dodatkowe kreski zajmują miejsca, w których alkan ma atomy wodoru.'
  - id: puste-miejsca
    name: Brakujące atomy wodoru
    text: 'Miejsca, w których alkan o tej samej liczbie atomów węgla ma jeszcze atomy H. Alken ma ich o 2 mniej, alkin – o 4 mniej.'
  - id: nazwa
    name: Nazwa
    text: 'Rdzeń nazwy mówi, ile jest atomów węgla (et- 2, prop- 3, but- 4). Końcówka mówi o rodzinie: -an, -en, -yn.'
  - id: wzor-sumaryczny
    name: Wzór sumaryczny
    text: 'Liczba atomów węgla i wodoru w cząsteczce. Nie mówi, gdzie jest wiązanie wielokrotne.'
  - id: wzor-polstrukturalny
    name: Wzór półstrukturalny
    text: 'Grupy $\text{CH}_3$, $\text{CH}_2$, $\text{CH}$ i $\text{C}$ połączone kreskami. Wiązanie wielokrotne zawsze widać.'
  - id: wzor-ogolny
    name: Wzór ogólny
    text: 'Alkany $\text{C}_n\text{H}_{2n+2}$, alkeny $\text{C}_n\text{H}_{2n}$, alkiny $\text{C}_n\text{H}_{2n-2}$. Podstaw $n$ – dostaniesz liczbę atomów wodoru.'
```

```callout
kind: definicja
title: Węglowodory nasycone i nienasycone
text: '**Węglowodory nasycone (alkany)** mają między atomami węgla tylko wiązania pojedyncze. **Węglowodory nienasycone** mają co najmniej jedno wiązanie wielokrotne między atomami węgla: **alkeny** – jedno wiązanie podwójne $\text{C}=\text{C}$, **alkiny** – jedno wiązanie potrójne $\text{C}\equiv\text{C}$.'
```

Skąd nazwa „nienasycone”? Przy atomach węgla połączonych wiązaniem wielokrotnym jest mniej atomów wodoru, niż mogłoby się zmieścić. Takie cząsteczki mogą jeszcze przyłączyć inne atomy. Na następnej lekcji zobaczysz, jak eten przyłącza brom.

## Nazwy i wzory

Nazwę alkenu albo alkinu tworzymy z nazwy alkanu o tej samej liczbie atomów węgla. Zmieniamy tylko końcówkę: **-an** na **-en** (alkeny) albo na **-yn** (alkiny).

| Rodzina | $n$ | Nazwa | Wzór sumaryczny | Wzór półstrukturalny |
|---|:---:|---|---|---|
| alkany | 2 | etan | $\text{C}_2\text{H}_6$ | $\text{CH}_3-\text{CH}_3$ |
| | 3 | propan | $\text{C}_3\text{H}_8$ | $\text{CH}_3-\text{CH}_2-\text{CH}_3$ |
| | 4 | butan | $\text{C}_4\text{H}_{10}$ | $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_3$ |
| alkeny | 2 | eten | $\text{C}_2\text{H}_4$ | $\text{CH}_2=\text{CH}_2$ |
| | 3 | propen | $\text{C}_3\text{H}_6$ | $\text{CH}_2=\text{CH}-\text{CH}_3$ |
| | 4 | buten | $\text{C}_4\text{H}_8$ | $\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$ |
| alkiny | 2 | etyn | $\text{C}_2\text{H}_2$ | $\text{CH}\equiv\text{CH}$ |
| | 3 | propyn | $\text{C}_3\text{H}_4$ | $\text{CH}\equiv\text{C}-\text{CH}_3$ |
| | 4 | butyn | $\text{C}_4\text{H}_6$ | $\text{CH}\equiv\text{C}-\text{CH}_2-\text{CH}_3$ |

Wzory strukturalne etenu i etynu wyglądają tak:

```text
    H   H
    |   |
H - C = C - H              H - C ≡ C - H

     eten                       etyn
```

A tak wygląda propen – trzeci atom węgla ma wiązania pojedyncze, jak w alkanie:

```text
    H   H   H
    |   |   |
H - C = C - C - H
            |
            H
```

```callout
kind: ciekawostka
title: Gdzie leży wiązanie podwójne w butenie?
text: 'W łańcuchu z czterech atomów węgla wiązanie podwójne może leżeć na początku ($\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$) albo w środku ($\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3$). To dwa różne związki o tym samym wzorze $\text{C}_4\text{H}_8$. Pełne nazwy mówią, przy którym atomie węgla zaczyna się wiązanie: but-1-en i but-2-en. Na tej lekcji rysujemy wiązanie wielokrotne na początku łańcucha.'
```

## Wzory ogólne

Alkeny i alkiny, tak jak alkany, tworzą **szeregi homologiczne**: każdy kolejny związek ma o jedną grupę $\text{CH}_2$ więcej. Wzór ogólny wyprowadzisz ze wzoru alkanów.

```derivation
title: Od wzoru ogólnego alkanów do alkenów i alkinów
idea: 'Wiązanie podwójne zabiera $2$ atomy H, potrójne – jeszcze $2$. Odejmujemy je od wzoru alkanu o tej samej liczbie atomów węgla.'
steps:
  - label: Alkany
    eq: '\text{C}_n\text{H}_{2n+2}'
    op: 'Wiązanie podwójne: $2$ atomy H mniej'
  - label: Alkeny
    eq: '\text{C}_n\text{H}_{2n+2-2} = \text{C}_n\text{H}_{2n}'
    op: 'Wiązanie potrójne: jeszcze $2$ atomy H mniej'
  - label: Alkiny
    eq: '\text{C}_n\text{H}_{2n-2}'
result: 'Wzory ogólne obowiązują od $n = 2$. Najprostszy alken to eten, a najprostszy alkin – etyn. „Metenu” nie ma: wiązanie podwójne łączy dwa atomy węgla, więc potrzeba ich co najmniej dwóch.'
```

```reveal
title: Przykład – wzory dla pięciu atomów węgla
prompt: 'Zapisz wzory sumaryczne pentanu, pentenu i pentynu ($n = 5$).'
parts:
  - label: 'pentan'
    task: '\text{C}_n\text{H}_{2n+2},\ n = 5'
    steps:
      - eq: '2 \cdot 5 + 2 = 12'
    final: '\text{C}_5\text{H}_{12}'
  - label: 'penten'
    task: '\text{C}_n\text{H}_{2n},\ n = 5'
    steps:
      - eq: '2 \cdot 5 = 10'
    final: '\text{C}_5\text{H}_{10}'
  - label: 'pentyn'
    task: '\text{C}_n\text{H}_{2n-2},\ n = 5'
    steps:
      - eq: '2 \cdot 5 - 2 = 8'
    final: '\text{C}_5\text{H}_8'
```

## Jak narysować wzór alkenu albo alkinu

```steps
title: 'Wzór strukturalny propynu w czterech krokach'
steps:
  - title: Narysuj łańcuch atomów węgla
    text: 'Propyn – rdzeń „prop”, więc trzy atomy węgla w rzędzie: C C C.'
  - title: Wstaw wiązanie wielokrotne
    text: 'Końcówka -yn oznacza wiązanie potrójne. Rysujemy je między pierwszym a drugim atomem węgla, a pozostałe wiązania C–C są pojedyncze: C≡C–C.'
  - title: Policz wolne kreski przy każdym węglu
    text: 'Pierwszy węgiel ma już 3 kreski – zostaje 1. Drugi ma 3 + 1 = 4 – nie zostaje nic. Trzeci ma 1 – zostają 3.'
  - title: Dorysuj atomy wodoru
    text: 'Każdą wolną kreskę zajmuje atom H. Razem $1 + 0 + 3 = 4$ atomy wodoru: $\text{C}_3\text{H}_4$. Zgadza się z wzorem $\text{C}_n\text{H}_{2n-2}$.'
done: 'Półstrukturalnie: $\text{CH}\equiv\text{C}-\text{CH}_3$.'
```

## Poćwicz

```reveal
title: Zadanie 1 – wzory sumaryczne
prompt: 'Zapisz wzory sumaryczne: a) alkenu o sześciu atomach węgla (heksenu), b) alkinu o siedmiu atomach węgla (heptynu), c) alkenu o ośmiu atomach węgla (oktenu).'
parts:
  - label: 'a)'
    task: '\text{C}_n\text{H}_{2n},\ n = 6'
    steps:
      - eq: '2 \cdot 6 = 12'
    final: '\text{C}_6\text{H}_{12}'
  - label: 'b)'
    task: '\text{C}_n\text{H}_{2n-2},\ n = 7'
    steps:
      - eq: '2 \cdot 7 - 2 = 12'
    final: '\text{C}_7\text{H}_{12}'
  - label: 'c)'
    task: '\text{C}_n\text{H}_{2n},\ n = 8'
    steps:
      - eq: '2 \cdot 8 = 16'
    final: '\text{C}_8\text{H}_{16}'
```

```reveal
title: Zadanie 2 – do której rodziny należy?
prompt: 'Przyporządkuj węglowodory do rodzin (alkany, alkeny, alkiny): $\text{C}_3\text{H}_6$, $\text{C}_5\text{H}_{12}$, $\text{C}_4\text{H}_6$, $\text{C}_6\text{H}_{14}$, $\text{C}_2\text{H}_2$.'
hint: 'Policz $2n$ dla każdego wzoru i porównaj z liczbą atomów wodoru: $2n + 2$ – alkan, $2n$ – alken, $2n - 2$ – alkin.'
answer: '**Alkany:** $\text{C}_5\text{H}_{12}$ ($2 \cdot 5 + 2 = 12$), $\text{C}_6\text{H}_{14}$ ($2 \cdot 6 + 2 = 14$). **Alken:** $\text{C}_3\text{H}_6$ ($2 \cdot 3 = 6$) – to propen. **Alkiny:** $\text{C}_4\text{H}_6$ ($2 \cdot 4 - 2 = 6$) – butyn, $\text{C}_2\text{H}_2$ ($2 \cdot 2 - 2 = 2$) – etyn.'
```

```reveal
title: Zadanie 3 – narysuj buten
prompt: 'Narysuj wzór strukturalny i półstrukturalny butenu z wiązaniem podwójnym na początku łańcucha. Policz atomy wodoru i sprawdź wynik wzorem ogólnym.'
hint: 'Cztery atomy węgla w rzędzie, wiązanie podwójne między pierwszym a drugim. Policz wolne kreski przy każdym węglu.'
answer: 'Wolne kreski: pierwszy węgiel – $2$, drugi – $1$, trzeci – $2$, czwarty – $3$. Razem $8$ atomów H: $\text{C}_4\text{H}_8$, zgodnie z $\text{C}_n\text{H}_{2n}$ ($2 \cdot 4 = 8$). Wzór półstrukturalny: $\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$. We wzorze strukturalnym przy pierwszym węglu są dwa atomy H, przy drugim jeden, przy trzecim dwa, przy czwartym trzy.'
```

## Sprawdź się

```quiz
title: Alkeny i alkiny
questions:
  - question: 'Który węglowodór jest nienasycony?'
    options:
      - text: '$\text{C}_3\text{H}_6$'
        correct: true
        feedback: 'Tak: $2 \cdot 3 = 6$, więc to alken – propen z wiązaniem podwójnym.'
      - text: '$\text{C}_3\text{H}_8$'
        feedback: '$2 \cdot 3 + 2 = 8$ – to alkan (propan), węglowodór nasycony.'
      - text: '$\text{CH}_4$'
        feedback: 'Metan ma tylko jeden atom węgla – nie może mieć wiązania między atomami węgla. To alkan.'
  - question: 'Jaki jest wzór ogólny alkinów?'
    options:
      - text: '$\text{C}_n\text{H}_{2n-2}$'
        correct: true
        feedback: 'Wiązanie potrójne zabiera $4$ atomy H względem alkanu: $2n + 2 - 4 = 2n - 2$.'
      - text: '$\text{C}_n\text{H}_{2n}$'
        feedback: 'To wzór ogólny alkenów – z jednym wiązaniem podwójnym.'
      - text: '$\text{C}_n\text{H}_{2n+2}$'
        feedback: 'To wzór ogólny alkanów – węglowodorów nasyconych.'
  - question: 'Jak nazywa się alken o trzech atomach węgla?'
    options:
      - text: 'propen'
        correct: true
        feedback: 'Rdzeń „prop” – trzy atomy węgla, końcówka „-en” – wiązanie podwójne.'
      - text: 'propyn'
        feedback: 'Końcówka „-yn” oznacza alkin, z wiązaniem potrójnym.'
      - text: 'eten'
        feedback: 'Eten ma dwa atomy węgla.'
  - question: 'Który wzór półstrukturalny przedstawia propyn?'
    options:
      - text: '$\text{CH}\equiv\text{C}-\text{CH}_3$'
        correct: true
        feedback: 'Pierwszy węgiel ma jeden atom H, drugi – żadnego, trzeci – trzy. Każdy węgiel ma cztery kreski.'
      - text: '$\text{CH}_2\equiv\text{CH}-\text{CH}_3$'
        feedback: 'Policz kreski przy pierwszym węglu: $3 + 2 = 5$. Węgiel może mieć tylko cztery wiązania.'
      - text: '$\text{CH}_2=\text{CH}-\text{CH}_3$'
        feedback: 'To propen – ma wiązanie podwójne, nie potrójne.'
  - question: 'Ile atomów wodoru ma cząsteczka alkenu o pięciu atomach węgla?'
    options:
      - text: '10'
        correct: true
        feedback: '$\text{C}_n\text{H}_{2n}$: $2 \cdot 5 = 10$. To penten $\text{C}_5\text{H}_{10}$.'
      - text: '12'
        feedback: '$12$ atomów H ma pentan – alkan.'
      - text: '8'
        feedback: '$8$ atomów H ma pentyn – alkin.'
```

## Podsumowanie

- **Węglowodory nasycone (alkany)** mają między atomami węgla tylko wiązania pojedyncze. **Nienasycone** mają wiązanie wielokrotne: **alkeny** – podwójne $\text{C}=\text{C}$, **alkiny** – potrójne $\text{C}\equiv\text{C}$.
- Każda dodatkowa kreska między atomami węgla to dwa atomy wodoru mniej. Stąd wzory ogólne: alkeny $\text{C}_n\text{H}_{2n}$, alkiny $\text{C}_n\text{H}_{2n-2}$ (od $n = 2$).
- Nazwy tworzymy z nazw alkanów, zmieniając końcówkę **-an** na **-en** albo **-yn**: eten, propen, buten; etyn, propyn, butyn.
- We wzorze strukturalnym węgiel ma zawsze cztery kreski (wiązanie podwójne to dwie, potrójne – trzy), a wodór jedną. We wzorze półstrukturalnym wiązanie wielokrotne zawsze rysujemy: $\text{CH}_2=\text{CH}-\text{CH}_3$, $\text{CH}\equiv\text{C}-\text{CH}_3$.
