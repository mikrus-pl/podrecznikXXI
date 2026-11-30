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
title: 'Przykład 1 – Obliczamy 16 · 25 przez połowienie i podwajanie'
intro: 'Jedną liczbę dzielimy przez $2$, a drugą mnożymy przez $2$ – liczba płytek w prostokącie w ogóle się nie zmienia!'
steps:
  - label: 'Krok 1 – Prostokąt 16 × 25'
    eq: '16 \cdot 25'
    op: 'Dzielimy $16$ przez $2$, a $25$ mnożymy przez $2$'
    why: 'Przecinamy prostokąt na pół i dostawiamy drugą połowę z boku – powstaje wygodniejsza liczba $50$.'
  - label: 'Krok 2 – Prostokąt 8 × 50'
    eq: '8 \cdot 50'
    op: 'Powtarzamy: dzielimy $8$ przez $2$, a $50$ mnożymy przez $2$'
    why: 'Z liczby $50$ dostajemy równą setkę ($100$), przez którą mnoży się w pamięci najłatwiej.'
  - label: 'Krok 3 – Prostokąt 4 × 100'
    eq: '4 \cdot 100'
    op: 'Mnożymy przez $100$'
    why: 'Dopisujemy dwa zera i mamy wynik!'
  - eq: '400'
result: 'Iloczyn $16 \cdot 25$ wynosi **$400$**.'
```

Zobacz, jak błyskawicznie ta sama zasada działa w kolejnych przykładach:

```derivation
title: 'Przykład 2 – Więcej szybkich mnożeń w pamięci'
steps:
  - label: 'Przykład A – Do pełnej dziesiątki ($14 \cdot 5$)'
    eq: '14 \cdot 5'
    op: 'Dzielimy $14$ przez $2$, a $5$ mnożymy przez $2$'
    why: 'Zamiast mnożyć przez $5$, dostajemy łatwe mnożenie przez $10$.'
  - eq: '7 \cdot 10 = 70'
  - label: 'Przykład B – Dwa kroki do setki ($12 \cdot 25$)'
    eq: '12 \cdot 25'
    op: 'Dzielimy $12$ przez $2$, a $25$ mnożymy przez $2$'
    why: 'Zbliżamy się do pełnej setki, zamieniając $25$ na $50$.'
  - eq: '6 \cdot 50'
    op: 'Ponownie dzielimy przez $2$ i mnożymy przez $2$'
    why: 'Z liczby $50$ powstaje $100$.'
  - eq: '3 \cdot 100 = 300'
  - label: 'Przykład C – Jeden krok do setki ($18 \cdot 50$)'
    eq: '18 \cdot 50'
    op: 'Dzielimy $18$ przez $2$, a $50$ mnożymy przez $2$'
    why: 'Liczba $50$ po podwojeniu od razu staje się setką.'
  - eq: '9 \cdot 100 = 900'
result: '$14 \cdot 5 = 70$, $12 \cdot 25 = 300$ oraz $18 \cdot 50 = 900$.'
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
title: 'Przykład – Rozszerzanie i skracanie w dzieleniu'
intro: 'W dzieleniu obie liczby zmieniamy w tę samą stronę – albo obie mnożymy, albo obie dzielimy przez tę samą liczbę.'
steps:
  - label: 'Przykład A – Rozszerzanie (mnożymy obie liczby przez $2$)'
    eq: '150 : 25'
    op: 'Mnożymy obie liczby przez $2$'
    why: 'Zamiast dzielić przez $25$, zbliżamy się do łatwego dzielenia przez $100$.'
  - eq: '300 : 50'
    op: 'Ponownie mnożymy obie liczby przez $2$'
    why: 'Podwojenie $50$ daje $100$, a dzielenie przez $100$ wykonujemy od razu w głowie.'
  - eq: '600 : 100'
    op: 'Dzielimy przez $100$'
    why: 'W $600$ mieści się dokładnie $6$ setek.'
  - eq: '6'
  - label: 'Przykład B – Skracanie (dzielimy obie liczby przez $2$)'
    eq: '360 : 12'
    op: 'Dzielimy obie liczby przez $2$'
    why: 'Zmniejszamy obie liczby dwukrotnie, żeby dzielnik był prostszy.'
  - eq: '180 : 6'
    op: 'Ponownie dzielimy obie liczby przez $2$'
    why: 'Dzielenie przez $3$ jest jeszcze szybsze niż przez $6$.'
  - eq: '90 : 3'
    op: 'Dzielimy $90$ przez $3$'
    why: 'Ponieważ $9 : 3 = 3$, to $90 : 3 = 30$.'
  - eq: '30'
result: '$150 : 25 = 6$ oraz $360 : 12 = 30$.'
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
steps:
  - label: 'Sposób 1 – Skok proporcjonalny (ile razy więcej koszulek?)'
    eq: '9 : 3 = 3'
    op: 'Mnożymy koszt $3$ koszulek przez $3$'
    why: '$9$ koszulek to dokładnie $3$ razy więcej niż $3$ koszulki, więc zapłacimy $3$ razy więcej.'
  - eq: '45\text{ zł} \cdot 3 = 135\text{ zł}'
  - label: 'Sposób 2 – Przejście przez cenę 1 sztuki'
    eq: '45\text{ zł} : 3 = 15\text{ zł}'
    op: 'Mnożymy cenę $1$ koszulki przez $9$'
    why: 'Skoro jedna koszulka kosztuje $15\text{ zł}$, to $9$ koszulek kosztuje $9$ razy więcej.'
  - eq: '9 \cdot 15\text{ zł} = 135\text{ zł}'
result: 'Za $9$ koszulek zapłacisz **$135\text{ zł}$** – oba sposoby dają dokładnie ten sam wynik.'
```

```reveal
title: Zadanie 2 – przepis na gofry
prompt: 'Z przepisu na **6 gofrów** wynika, że potrzeba **180 g mąki** i **2 jajka**. Ile mąki i ile jajek potrzeba na **15 gofrów**?'
hint: 'Liczba 15 nie jest wielokrotnością 6, ale jest wielokrotnością 3! Policz najpierw składniki na połowę przepisu (3 gofry).'
steps:
  - label: 'Krok 1 – Połowa przepisu (na 3 gofry)'
    text: 'Dzielimy składniki na $6$ gofrów przez $2$, aby dostać przepis na $3$ gofry.'
    eq: '180\text{ g} : 2 = 90\text{ g}'
    note: 'Liczba jajek na $3$ gofry: $2 : 2 = 1$ jajko.'
    op: 'Sprawdzamy, ile razy więcej jest $15$ gofrów niż $3$ gofry'
    why: 'Liczba $15$ jest wielokrotnością $3$, więc łatwo przeskalujemy przepis z $3$ na $15$ gofrów.'
  - label: 'Krok 2 – Wyznaczamy mnożnik'
    eq: '15 : 3 = 5'
    op: 'Mnożymy ilość mąki na $3$ gofry przez $5$'
    why: 'Potrzebujemy $5$ razy większej porcji ciasta niż na $3$ gofry.'
  - label: 'Krok 3 – Mąka na 15 gofrów'
    eq: '5 \cdot 90\text{ g} = 450\text{ g}'
    op: 'Mnożymy liczbę jajek na $3$ gofry przez $5$'
    why: 'Wszystkie składniki przepisu zwiększamy tyle samo razy.'
  - label: 'Krok 4 – Jajka na 15 gofrów'
    eq: '5 \cdot 1 = 5'
result: 'Na $15$ gofrów potrzeba **$450\text{ g}$ mąki** i **$5$ jajek**.'
```

```reveal
title: Zadanie 3 – sprytne rachunki w pamięci
prompt: |
  Oblicz w pamięci, wykorzystując podwajanie i połowienie albo równoczesne skalowanie dzielnej i dzielnika:  
  a) $24 \cdot 25$  
  b) $350 : 50$  
  c) $200 : 25$
hint: 'Dla mnożenia przez 25 spróbuj dojść do mnożenia przez 100. Dla dzielenia przez 25 lub 50 spróbuj dojść do dzielenia przez 100.'
steps:
  - label: 'Podpunkt a) – Połowienie i podwajanie'
    eq: '24 \cdot 25'
    op: 'Dzielimy $24$ przez $2$, a $25$ mnożymy przez $2$'
    why: 'W mnożeniu zmieniamy czynniki przeciwnie, aby dojść do okrągłej liczby $50$.'
  - eq: '12 \cdot 50'
    op: 'Ponownie dzielimy przez $2$ i mnożymy przez $2$'
    why: 'Z liczby $50$ powstaje $100$, przez które mnoży się natychmiast.'
  - eq: '6 \cdot 100 = 600'
  - label: 'Podpunkt b) – Rozszerzanie dzielenia'
    eq: '350 : 50'
    op: 'Mnożymy obie liczby przez $2$'
    why: 'W dzieleniu obie liczby mnożymy przez to samo – dzielnik $50$ staje się setką.'
  - eq: '700 : 100 = 7'
    note: 'Można też skrócić obie liczby przez $10$: $35 : 5 = 7$.'
  - label: 'Podpunkt c) – Rozszerzanie do dzielenia przez 100'
    eq: '200 : 25'
    op: 'Mnożymy obie liczby przez $2$'
    why: 'Zmieniamy dzielnik z $25$ na $50$, nie zmieniając wyniku.'
  - eq: '400 : 50'
    op: 'Ponownie mnożymy obie liczby przez $2$'
    why: 'Teraz dzielimy już przez równą setkę.'
  - eq: '800 : 100 = 8'
result: 'a) **$600$**, b) **$7$**, c) **$8$**.'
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
