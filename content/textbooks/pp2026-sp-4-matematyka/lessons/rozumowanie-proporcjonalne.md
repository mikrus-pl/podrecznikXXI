---
title: 'Dwa razy więcej sztuk – dwa razy większy koszt'
requirements: ["kl4-6.6.3.d", "kl4-6.1.35"]
minutes: 45
status: szkic
goals:
  - zastosujesz rozumowanie proporcjonalne w zakupach, przepisach i zadaniach z tabelką,
  - obliczysz koszt większej lub mniejszej liczby sztuk bez szukania ceny jednostkowej,
  - wykorzystasz podwajanie, połowienie i jednoczesne skracanie do szybkiego mnożenia i dzielenia w pamięci,
  - odróżnisz sytuacje proporcjonalne od takich, w których proporcjonalność nie działa.
keywords: [rozumowanie proporcjonalne, tabelka proporcjonalności, podwajanie i połowienie, skracanie, skalowanie]
---

## Ile kosztuje 6 bułek, jeśli 2 bułki kosztują 5 zł?

Hania wchodzi do piekarni i widzi tabliczkę: **„2 bułki – 5 zł”**. Chce kupić **6 bułek** dla całej rodziny. Najpierw myśli: „Hm, 5 nie dzieli się równo przez 2 na pełne złote…”. Ale po chwili uśmiecha się – przecież wcale nie musi liczyć ceny jednej bułki!

Skoro **6 bułek** to dokładnie **3 razy więcej** niż 2 bułki (trzy zestawy po 2 bułki), to zapłaci **3 razy więcej pieniędzy**: $3 \cdot 5 = 15\text{ zł}$!

Ten prosty, niezwykle potężny pomysł nazywamy **rozumowaniem proporcjonalnym**.

```scene
model: matematyka/tabela-proporcji
title: Dwie osie spięte kreskami
caption: 'Górna oś liczy sztuki, dolna – złote. Przesuń suwak: skok na górnej osi pociąga taki sam skok na dolnej.'
height: 440
params: { tryb: osie }
controls:
  - id: para
    label: Zakupy
    type: choice
    options: [{ value: bulki, label: '2 bułki – 5 zł' }, { value: bilety, label: '4 bilety – 36 zł' }]
  - { id: n, label: Liczba sztuk, type: slider, min: 1, max: 10, step: 1, value: 2 }
steps:
  - title: Znana para
    text: 'Tabliczka w piekarni: **2 bułki → 5 zł**. Kreska spina 2 na osi bułek z 5 na osi złotych.'
    focus: para
    state: { para: bulki, n: 2, dodaj: false }
  - title: Dwa razy więcej
    text: 'Dwa razy więcej bułek: $2 \cdot 2 = 4$. Na dolnej osi taki sam skok: $5 \cdot 2 = 10\text{ zł}$.'
    focus: skok
    state: { para: bulki, n: 4, dodaj: false }
  - title: Trzy razy więcej
    text: '6 bułek to **3 razy więcej** niż 2. Łuk „· 3” u góry pociąga łuk „· 3” na dole: $5 \cdot 3 = 15\text{ zł}$.'
    state: { para: bulki, n: 6, dodaj: false }
  - title: Dodajemy gotowe kolumny
    text: '8 bułek to 2 bułki i 6 bułek, więc koszt to $5 + 15 = 20\text{ zł}$ (albo $4 \cdot 5 = 20\text{ zł}$).'
    state: { para: bulki, n: 8, dodaj: true }
  - title: Równe odstępy
    text: 'Kreski stoją w **równych odstępach** na obu osiach: co 2 bułki i co 5 zł. Ile razy zwiększysz liczbę bułek, tyle razy zwiększy się koszt.'
    focus: kreski
    state: { para: bulki, n: 10, dodaj: false }
  - title: Przez jedność
    text: '4 bilety kosztują 36 zł. Ile kosztuje 7 biletów? Z 4 na 7 nie ma prostego skoku – idziemy przez **1 bilet**: $36 : 4 = 9\text{ zł}$, potem $7 \cdot 9 = 63\text{ zł}$.'
    state: { para: bilety, n: 7, dodaj: false }
parts:
  - id: os-sztuk
    name: Oś sztuk
    text: 'Liczba kupowanych sztuk. Grubsze kreski – co tyle sztuk, ile w znanej parze.'
  - id: os-zlotych
    name: Oś złotych
    text: 'Koszt. Podziałka dobrana tak, żeby każda liczba sztuk stała dokładnie nad swoją ceną.'
  - id: para
    name: Znana para
    text: 'Od niej zaczynamy: np. 2 bułki – 5 zł.'
  - id: skok
    name: Skok
    text: 'Ile razy więcej sztuk – tyle razy więcej złotych. Ten sam skok na obu osiach.'
  - id: kreski
    name: Kreski w równych odstępach
    text: 'Proporcjonalność widać po tym, że kreski są pionowe i stoją równo co tyle samo.'
```



```steps
title: Skalowanie w parze – jak działa tabelka proporcjonalności?
steps:
  - icon: 🥖
    text: 'Zaczynamy od pary, którą znamy: **2 bułki → 5 zł**.'
  - text: '**Dwa razy więcej** bułek ($2 \cdot 2 = 4$) to **dwa razy większy** koszt ($5 \cdot 2 = 10\text{ zł}$).'
  - text: '**Trzy razy więcej** bułek ($2 \cdot 3 = 6$) to **trzy razy większy** koszt ($5 \cdot 3 = 15\text{ zł}$).'
  - text: 'Można też **dodawać gotowe kolumny**! Koszt **8 bułek** to koszt 2 bułek plus koszt 6 bułek: $5 + 15 = 20\text{ zł}$ (albo po prostu $4 \cdot 5 = 20\text{ zł}$).'
  - title: Wniosek
    text: 'Gdy dwie wielkości rosną równomiernie (każda sztuka kosztuje tyle samo), **ile razy zwiększysz pierwszą, tyle samo razy zwiększy się druga**.'
done: Świetny skrót!
```

Zobacz, jak przejrzyście wygląda to w **tabelce proporcjonalności**:

| liczba bułek | 2 | 4 | 6 | 8 | 10 |
|---|---:|---:|---:|---:|---:|
| koszt (zł) | 5 | 10 | 15 | 20 | 25 |

```callout
kind: zapamietaj
title: Dwie drogi do celu
text: |
  1. **Skok w bok**: gdy szukana liczba jest wielokrotnością podanej (np. z 2 bułek na 6 bułek mnożymy przez 3), pomnóż lub podziel obie wielkości przez tę samą liczbę.
  2. **Przejście przez jedność**: gdy skok nie jest prosty (np. 4 bilety kosztują 36 zł – ile kosztuje 7 biletów?), najpierw znajdź koszt **1 sztuki** ($36 : 4 = 9\text{ zł}$), a potem pomnóż przez 7 ($7 \cdot 9 = 63\text{ zł}$).
```

## Rozumowanie proporcjonalne jako supermoc w rachunkach!

Zasada skalowania pomaga nie tylko na zakupach, ale też zamienia **trudne mnożenie i dzielenie w błyskawiczny rachunek w pamięci**!

### Sztuczka 1: Podwajanie i połowienie w mnożeniu

```scene
model: matematyka/tabela-proporcji
title: Prostokąt z płytek zmienia kształt
caption: 'Przesuń suwak: prostokąt tnie się na pół, a druga połowa staje obok. Liczba płytek się nie zmienia.'
height: 440
params: { tryb: mnozenie }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    options: [{ value: 16x25, label: '16 · 25' }, { value: 14x5, label: '14 · 5' }, { value: 12x25, label: '12 · 25' }, { value: 18x50, label: '18 · 50' }]
  - { id: etap, label: Ile razy przecięto, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: 16 rzędów po 25
    text: '$16 \cdot 25$ to prostokąt z **16 rzędów po 25 płytek**. Przerywana kreska tnie go na pół.'
    state: { przyklad: 16x25, etap: 0 }
  - title: Połowa staje obok
    text: 'Dolna połowa ($8 \cdot 25$) przesuwa się obok górnej. Powstaje prostokąt **8 rzędów po 50** – płytek tyle samo.'
    state: { przyklad: 16x25, etap: 1 }
  - title: Jeszcze raz
    text: '$16 \cdot 25 = 8 \cdot 50 = 4 \cdot 100 = 400$. Kształt zupełnie inny, a pole to samo.'
    focus: lancuch
    state: { przyklad: 16x25, etap: 2 }
  - title: Inne przykłady
    text: '$14 \cdot 5 = 7 \cdot 10 = 70$ – jedno przecięcie wystarczy.'
    state: { przyklad: 14x5, etap: 1 }
  - title: Do setki
    text: '$12 \cdot 25 = 6 \cdot 50 = 3 \cdot 100 = 300$. Mnożenie przez 100 liczy się w pamięci najłatwiej.'
    state: { przyklad: 12x25, etap: 2 }
parts:
  - id: prostokat
    name: Prostokąt z płytek
    text: 'Liczba płytek to wynik mnożenia: rzędy · płytki w rzędzie.'
  - id: polowa
    name: Cięcie na pół
    text: 'Rzędów robi się 2 razy mniej, a płytek w rzędzie – 2 razy więcej.'
  - id: wymiary
    name: Wymiary
    text: 'Liczby przy bokach to dwa czynniki. Pod spodem – ile płytek jest razem.'
  - id: lancuch
    name: Łańcuch równości
    text: 'Jedną liczbę dzielimy przez 2, drugą mnożymy przez 2 – wynik się nie zmienia.'
```

Spróbuj policzyć w pamięci: **$16 \cdot 25$**. Wygląda groźnie? A teraz wyobraź sobie prostokąt ułożony z $16$ rzędów po $25$ płytek.
1. Przetnij prostokąt dokładnie na pół wzdłuż liczby rzędów – dostaniesz dwie części po $8 \times 25$.
2. Dostaw drugą połowę z boku pierwszej – otrzymasz prostokąt o wymiarach **$8 \times 50$**.
3. Liczba płytek w ogóle się nie zmieniła! Zrób to jeszcze raz:

```derivation
title: 'Przykład 1 – połowienie i podwajanie'
task: '16 \cdot 25'
idea: 'Podziel $16$ przez $2$, a $25$ pomnóż przez $2$ – prostokąt przecięty na pół i dostawiony z boku ma tyle samo płytek. Zrób tak dwa razy, aż dojdziesz do mnożenia przez $100$.'
steps:
  - eq: '16 \cdot 25 = 8 \cdot 50'
    op: 'Jeszcze raz: $8$ dzielimy przez $2$, $50$ mnożymy przez $2$'
    why: 'Z $50$ zrobi się równa setka, a przez $100$ mnoży się najłatwiej – wystarczy dopisać dwa zera.'
  - eq: '8 \cdot 50 = 4 \cdot 100 = 400'
final: '16 \cdot 25 = 400'
```

Zobacz, jak błyskawicznie ta sama zasada działa w kolejnych przykładach:

```derivation
title: 'Przykład 2 – więcej szybkich mnożeń'
parts:
  - label: 'a)'
    task: '14 \cdot 5'
    idea: 'Podziel $14$ przez $2$, a $5$ pomnóż przez $2$ – zamiast mnożenia przez $5$ dostaniesz łatwe mnożenie przez $10$.'
    steps:
      - eq: '14 \cdot 5 = 7 \cdot 10 = 70'
    final: '14 \cdot 5 = 70'
  - label: 'b)'
    task: '12 \cdot 25'
    idea: 'Dwa razy podziel pierwszą liczbę przez $2$, a drugą pomnóż przez $2$ – z $25$ zrobi się $50$, a potem $100$.'
    steps:
      - eq: '12 \cdot 25 = 6 \cdot 50'
        op: 'Jeszcze raz: $6$ przez $2$, $50$ razy $2$'
      - eq: '6 \cdot 50 = 3 \cdot 100 = 300'
    final: '12 \cdot 25 = 300'
  - label: 'c)'
    task: '18 \cdot 50'
    idea: 'Podziel $18$ przez $2$, a $50$ pomnóż przez $2$ – od razu wyjdzie mnożenie przez $100$.'
    steps:
      - eq: '18 \cdot 50 = 9 \cdot 100 = 900'
    final: '18 \cdot 50 = 900'
```

### Sztuczka 2: Równoczesne mnożenie lub dzielenie w dzieleniu

A jak policzyć w pamięci **$150 : 25$** albo **$360 : 12$**?

Pomyśl o kupowaniu biletów. Masz **150 zł**, a jeden bilet kosztuje **25 zł**. Ile biletów kupisz? A co się stanie, jeśli dostaniesz **2 razy więcej pieniędzy** (300 zł), ale cena biletu też wzrośnie **2 razy** (50 zł)? Kupisz dokładnie **tyle samo** biletów!

```scene
model: matematyka/tabela-proporcji
title: Ten sam wynik dzielenia
caption: 'Pasek pieniędzy pocięty na bilety. Obie liczby rosną albo maleją tyle samo razy – liczba kawałków zostaje.'
height: 440
params: { tryb: dzielenie }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    options: [{ value: '150:25', label: '150 : 25' }, { value: '360:12', label: '360 : 12' }]
  - { id: etap, label: Krok, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: 150 zł, bilet po 25 zł
    text: 'Pasek 150 zł tniemy na kawałki po 25 zł – wychodzi **6 biletów**.'
    focus: kawalek
    state: { przyklad: '150:25', etap: 0 }
  - title: Dwa razy więcej i dwa razy drożej
    text: '300 zł i bilet po 50 zł: pasek dwa razy dłuższy, kawałki też – nadal **6** biletów. $150 : 25 = 300 : 50$.'
    state: { przyklad: '150:25', etap: 1 }
  - title: Do setki
    text: '$600 : 100 = 6$. Dzielenie przez 100 robimy w pamięci w sekundę.'
    focus: lancuch
    state: { przyklad: '150:25', etap: 2 }
  - title: Skracanie
    text: '$360 : 12$ – tym razem obie liczby **dzielimy** przez 2: $180 : 6$. Pasek się kurczy, kawałków wciąż 30.'
    state: { przyklad: '360:12', etap: 1 }
  - title: I jeszcze raz
    text: '$360 : 12 = 180 : 6 = 90 : 3 = 30$. W dzieleniu obie liczby zmieniamy **w tę samą stronę**.'
    state: { przyklad: '360:12', etap: 2 }
parts:
  - id: paski
    name: Paski
    text: 'Długość paska to dzielna, a kawałek – dzielnik. Liczba kawałków to wynik.'
  - id: kawalek
    name: Jeden kawałek
    text: 'Cena jednego biletu (dzielnik).'
  - id: lancuch
    name: Łańcuch równości
    text: 'Obie liczby mnożymy (albo obie dzielimy) przez to samo – wynik się nie zmienia.'
```

Sprawdźmy to na dwóch rachunkach:

```derivation
title: 'Przykład – rozszerzanie i skracanie w dzieleniu'
intro: 'W dzieleniu obie liczby zmieniamy w tę samą stronę – albo obie mnożymy, albo obie dzielimy przez tę samą liczbę. Wynik się nie zmienia.'
parts:
  - label: 'a) Rozszerzanie'
    task: '150 : 25'
    idea: 'Pomnóż obie liczby przez $2$, i jeszcze raz – dzielnik $25$ zmieni się w $50$, a potem w $100$. Przez $100$ dzieli się najłatwiej.'
    steps:
      - eq: '150 : 25 = 300 : 50'
        op: 'Jeszcze raz obie liczby razy $2$'
      - eq: '300 : 50 = 600 : 100 = 6'
    final: '150 : 25 = 6'
  - label: 'b) Skracanie'
    task: '360 : 12'
    idea: 'Podziel obie liczby przez $2$, i jeszcze raz – dzielnik zmaleje z $12$ do $3$, a przez $3$ dzieli się szybko.'
    steps:
      - eq: '360 : 12 = 180 : 6'
        op: 'Jeszcze raz obie liczby przez $2$'
      - eq: '180 : 6 = 90 : 3'
        op: 'Dzielimy $90$ przez $3$'
        why: '$9 : 3 = 3$, więc $9$ dziesiątek podzielone przez $3$ to $3$ dziesiątki, czyli $30$.'
      - eq: '90 : 3 = 30'
    final: '360 : 12 = 30'
```

```callout
kind: wskazowka
title: Nie pomyl obu sztuczek!
text: |
  - W **mnożeniu** działamy **przeciwnie**: jedną liczbę dzielimy przez 2, a drugą mnożymy przez 2 ($16 \cdot 25 = 8 \cdot 50$).
  - W **dzieleniu** działamy **tak samo** na obu liczbach: obie mnożymy przez 2 albo obie dzielimy przez 2 ($150 : 25 = 300 : 50$).
```

## Uwaga: nie wszystko na świecie jest proporcjonalne!

Zanim pomnożysz wszystko przez 2 albo przez 3, zatrzymaj się na sekundę i sprawdź, czy to ma sens w prawdziwym życiu!

```scene
model: matematyka/tabela-proporcji
title: Kiedy kreski się rozjeżdżają
caption: 'Jajka gotują się razem w jednym garnku. Porównaj zgadywanie „3 razy więcej jajek – 3 razy dłużej” z prawdą.'
height: 440
params: { tryb: nieproporcjonalne }
controls:
  - { id: n, label: Liczba jajek, type: slider, min: 1, max: 4, step: 1, value: 3 }
  - { id: prawda, label: Pokaż prawdę, type: toggle, value: false }
steps:
  - title: Zgadywanie
    text: '1 jajko gotuje się **8 minut**. Gdyby było proporcjonalnie: 2 jajka – 16 minut, 3 jajka – 24 minuty… Przerywane kreski stoją w równych odstępach.'
    state: { n: 3, prawda: false }
  - title: Prawda
    text: 'Jajka w jednym garnku gotują się **równocześnie**. Wszystkie kreski trafiają w **8 minut** – zbiegają się w jednym punkcie.'
    state: { n: 3, prawda: true }
  - title: To nie jest proporcjonalne
    text: 'Kreski nie stoją już w równych odstępach na obu osiach – to znak, że mnożenie „3 razy więcej” tu nie działa. Zawsze sprawdź sens!'
    focus: kreski
    state: { n: 4, prawda: true }
parts:
  - id: os-sztuk
    name: Oś jajek
    text: 'Ile jajek wrzucamy do garnka.'
  - id: os-zlotych
    name: Oś czasu
    text: 'Ile minut trwa gotowanie.'
  - id: para
    name: 1 jajko – 8 minut
    text: 'To wiemy na pewno.'
  - id: kreski
    name: Kreski
    text: 'W sytuacji proporcjonalnej stoją w równych odstępach na obu osiach. Tu wszystkie trafiają w 8 minut.'
```

- **1 jajko** gotuje się na twardo **8 minut**. Czy 3 jajka wrzucone razem do tego samego garnka będą się gotować $3 \cdot 8 = 24$ minuty? Oczywiście nie – wszystkie gotują się równocześnie, więc nadal **8 minut**!
- **10-letni Filip** ma **140 cm** wzrostu. Czy w wieku **20 lat** (2 razy starszy) będzie mieć $2 \cdot 140 = 280\text{ cm}$? Nie! Człowiek nie rośnie proporcjonalnie przez całe życie.

```callout
kind: uwaga
title: Zawsze sprawdź sens!
text: 'Rozumowanie proporcjonalne działa tylko wtedy, gdy każda kolejna porcja dokładana jest **w takim samym tempie lub po takiej samej cenie** (np. jednakowe bilety, stała prędkość, proporcje składników w przepisie).'
```

## Poćwicz w praktyce

```match
title: Połącz trudniejszy rachunek z równym mu prostszym rachunkiem
pairs:
  - { left: '$16 \cdot 25$', right: '$4 \cdot 100 = 400$' }
  - { left: '$18 \cdot 5$', right: '$9 \cdot 10 = 90$' }
  - { left: '$14 \cdot 50$', right: '$7 \cdot 100 = 700$' }
  - { left: '$250 : 25$', right: '$1000 : 100 = 10$' }
  - { left: '$240 : 12$', right: '$120 : 6 = 20$' }
```

```reveal
title: Zadanie 1 – koszulki na dwa sposoby
prompt: 'Trzy jednakowe koszulki sportowe kosztują 45 zł. Ile zapłacisz za 9 takich koszulek? Rozwiąż zadanie na dwa sposoby: skokiem proporcjonalnym oraz przez cenę 1 sztuki.'
hint: 'Ile razy więcej jest 9 koszulek niż 3 koszulki?'
parts:
  - label: 'Sposób 1 – skok proporcjonalny'
    idea: 'Sprawdź, ile razy więcej jest koszulek. Ile razy więcej koszulek, tyle razy więcej trzeba zapłacić.'
    steps:
      - eq: '9 : 3 = 3'
        op: 'Płacimy $3$ razy tyle co za trzy koszulki'
    final: '45\text{ zł} \cdot 3 = 135\text{ zł}'
  - label: 'Sposób 2 – przez cenę 1 koszulki'
    idea: 'Najpierw policz, ile kosztuje jedna koszulka, a potem weź $9$ razy tyle.'
    steps:
      - eq: '45\text{ zł} : 3 = 15\text{ zł}'
        op: 'Jedna koszulka kosztuje $15\text{ zł}$ – mnożymy przez $9$'
    final: '9 \cdot 15\text{ zł} = 135\text{ zł}'
result: 'Za $9$ koszulek zapłacisz **$135\text{ zł}$** – oba sposoby dają ten sam wynik.'
```

```reveal
title: Zadanie 2 – przepis na gofry
prompt: 'Z przepisu na **6 gofrów** wynika, że potrzeba **180 g mąki** i **2 jajka**. Ile mąki i ile jajek potrzeba na **15 gofrów**?'
hint: 'Liczba 15 nie jest wielokrotnością 6, ale jest wielokrotnością 3! Policz najpierw składniki na połowę przepisu (3 gofry).'
parts:
  - label: 'a) Ile mąki?'
    idea: 'Policz mąkę na $3$ gofry – to połowa przepisu. $15$ gofrów to $5$ razy po $3$ gofry, więc mąki trzeba $5$ razy tyle.'
    steps:
      - eq: '180\text{ g} : 2 = 90\text{ g}'
        op: 'Sprawdzamy, ile razy więcej jest gofrów'
        why: '$15$ nie dzieli się przez $6$, ale dzieli się przez $3$. Dlatego przechodzimy przez przepis na $3$ gofry.'
      - eq: '15 : 3 = 5'
        op: 'Bierzemy $5$ razy tyle mąki'
    final: '5 \cdot 90\text{ g} = 450\text{ g}'
  - label: 'b) Ile jajek?'
    idea: 'Tak samo: na $3$ gofry wystarczy połowa jajek, a na $15$ gofrów trzeba $5$ razy tyle.'
    steps:
      - eq: '2 : 2 = 1'
        op: 'Bierzemy $5$ razy tyle jajek'
        why: 'Wszystkie składniki zwiększamy tyle samo razy co liczbę gofrów – inaczej gofry wyjdą inne niż w przepisie.'
    final: '5 \cdot 1 = 5'
```

```reveal
title: Zadanie 3 – sprytne rachunki w pamięci
prompt: |
  Oblicz w pamięci, wykorzystując podwajanie i połowienie albo równoczesne skalowanie dzielnej i dzielnika:
  a) $24 \cdot 25$
  b) $350 : 50$
  c) $200 : 25$
hint: 'Dla mnożenia przez 25 spróbuj dojść do mnożenia przez 100. Dla dzielenia przez 25 lub 50 spróbuj dojść do dzielenia przez 100.'
parts:
  - label: 'a)'
    task: '24 \cdot 25'
    idea: 'W mnożeniu zmieniaj liczby przeciwnie: dwa razy podziel $24$ przez $2$, a $25$ pomnóż przez $2$ – dojdziesz do mnożenia przez $100$.'
    steps:
      - eq: '24 \cdot 25 = 12 \cdot 50'
        op: 'Jeszcze raz: $12$ przez $2$, $50$ razy $2$'
      - eq: '12 \cdot 50 = 6 \cdot 100 = 600'
    final: '24 \cdot 25 = 600'
  - label: 'b)'
    task: '350 : 50'
    idea: 'W dzieleniu zmieniaj obie liczby tak samo: pomnóż obie przez $2$, a dzielnik $50$ zmieni się w $100$.'
    steps:
      - eq: '350 : 50 = 700 : 100 = 7'
        note: 'Można też podzielić obie liczby przez $10$: $35 : 5 = 7$.'
    final: '350 : 50 = 7'
  - label: 'c)'
    task: '200 : 25'
    idea: 'Dwa razy pomnóż obie liczby przez $2$ – dzielnik $25$ zmieni się w $50$, a potem w $100$.'
    steps:
      - eq: '200 : 25 = 400 : 50'
        op: 'Jeszcze raz obie liczby razy $2$'
      - eq: '400 : 50 = 800 : 100 = 8'
    final: '200 : 25 = 8'
```

## Sprawdź się

```quiz
title: Rozumowanie proporcjonalne
questions:
  - question: 'Dwie paczki kredek kosztują 7 zł. Ile kosztuje 8 takich samych paczek?'
    options:
      - text: '28 zł'
        correct: true
      - text: '14 zł'
        feedback: '14 zł to koszt 4 paczek (2 razy więcej), a my pytamy o 8 paczek (4 razy więcej).'
      - text: '56 zł'
        feedback: '7 zł to cena 2 paczek, nie 1 paczki!'
      - text: '21 zł'
    explanation: '8 paczek to 4 razy więcej niż 2 paczki, więc zapłacisz $4 \cdot 7 = 28\text{ zł}$.'
  - question: 'Samochód jedzie ze stałą prędkością i w 3 godziny pokonuje 180 km. Ile kilometrów przejedzie w 5 godzin?'
    options:
      - text: '300 km'
        correct: true
      - text: '360 km'
        feedback: '360 km przejedzie w 6 godzin (2 razy dłużej niż 3 godziny).'
      - text: '240 km'
        feedback: '240 km to droga w 4 godziny.'
      - text: '900 km'
    explanation: |
      Najpierw obliczamy drogę przejechaną w $1$ godzinę:

      $$
      180\text{ km} : 3 = 60\text{ km}
      $$

      Następnie mnożymy przez $5$ godzin:

      $$
      5 \cdot 60\text{ km} = 300\text{ km}
      $$
  - question: 'Który iloczyn ma dokładnie taką samą wartość jak $12 \cdot 25$?'
    options:
      - text: '$3 \cdot 100$'
        correct: true
      - text: '$6 \cdot 100$'
        feedback: 'Jeśli 25 mnożysz przez 4 (do 100), to 12 musisz podzielić przez 4 (do 3), a nie przez 2.'
      - text: '$24 \cdot 50$'
        feedback: 'Podwojenie obu czynników daje wynik aż 4 razy większy!'
      - text: '$6 \cdot 25$'
    explanation: |
      Stosujemy podwajanie i połowienie. Najpierw dzielimy $12$ przez $2$, a $25$ mnożymy przez $2$:

      $$
      12 \cdot 25 = 6 \cdot 50
      $$

      Powtarzamy ten sam krok jeszcze raz:

      $$
      6 \cdot 50 = 3 \cdot 100
      $$

      Oba iloczyny są równe $300$.
  - question: 'Który iloraz ma taki sam wynik jak $180 : 15$?'
    options:
      - text: '$360 : 30$'
        correct: true
      - text: '$360 : 15$'
        feedback: 'Pomnożono tylko dzielną, więc wynik podwoił się (24 zamiast 12).'
      - text: '$90 : 30$'
        feedback: 'W dzieleniu obie liczby zmieniamy w tę samą stronę (obie mnożymy albo obie dzielimy).'
      - text: '$180 : 30$'
    explanation: |
      Mnożymy obie liczby przez $2$, więc wynik dzielenia się nie zmienia:

      $$
      180 : 15 = 360 : 30
      $$

      Możemy też podzielić obie liczby przez $10$, aby sprawdzić wynik:

      $$
      36 : 3 = 12
      $$
  - question: 'W której sytuacji NIE wolno założyć, że „4 razy więcej sztuk oznacza 4 razy więcej czasu lub pieniędzy”?'
    options:
      - text: 'Jedna koszulka schnie na sznurku 2 godziny. Ile schną 4 koszulki powieszone obok siebie?'
        correct: true
      - text: 'Trzy zeszyty kosztują 15 zł. Ile kosztuje 12 takich samych zeszytów?'
        feedback: 'Tutaj każda trójka zeszytów kosztuje tyle samo – to sytuacja proporcjonalna.'
      - text: 'Maszyna pakuje 40 klocków w 2 minuty. Ile klocków zapakuje w 8 minut?'
        feedback: 'Stałe tempo pracy oznacza proporcjonalność.'
      - text: 'Dwa kilogramy jabłek kosztują 9 zł. Ile kosztuje 8 kg takich jabłek?'
        feedback: 'Stała cena za kilogram oznacza proporcjonalność.'
    explanation: 'Cztery koszulki wiszące obok siebie schną równocześnie, a nie jedna po drugiej!'
```

## Podsumowanie

- W sytuacjach proporcjonalnych (jednakowa cena sztuki, stała prędkość, przepis kuchenny) zwiększenie lub zmniejszenie jednej wielkości **tyle samo razy** zmienia drugą wielkość.
- Czasem nie trzeba obliczać wartości 1 sztuki – wystarczy **skok w tabelce proporcjonalności** (np. z 2 bułek na 6 bułek mnożymy przez 3). Gdy skok nie jest prosty, przechodzimy przez **1 sztukę** (lub wygodną porcję, np. 3 gofry).
- W **mnożeniu** wynik nie zmienia się, gdy jedną liczbę podzielisz, a drugą pomnożysz przez tę samą liczbę (np. $16 \cdot 25$ zamieniamy na $8 \cdot 50$, a potem na $4 \cdot 100$).
- W **dzieleniu** wynik nie zmienia się, gdy **obie** liczby pomnożysz lub podzielisz przez tę samą liczbę (np. $150 : 25$ zamieniamy na $300 : 50$, a potem na $600 : 100$).
- Zawsze sprawdzaj zdrowym rozsądkiem, czy sytuacja naprawdę jest proporcjonalna.
