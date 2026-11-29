---
title: "Równania reakcji i bilansowanie współczynników"
requirements: ["5.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego liczba atomów każdego pierwiastka musi być taka sama po obu stronach równania reakcji,'
  - 'odróżnisz współczynnik stechiometryczny od indeksu dolnego i zastosujesz złotą zasadę bilansowania,'
  - 'zapiszesz równania reakcji chemicznych w formie cząsteczkowej i dobierzesz współczynniki stechiometryczne,'
  - 'zbilansujesz zarówno proste równania syntezy, jak i trudniejsze równania spalania związków.'
keywords: [równanie reakcji chemicznej, bilansowanie, współczynnik stechiometryczny, indeks dolny, pierwiastki dwuatomowe]
---

## Znikający atom? W chemii nie ma magii!

Zapiszmy reakcję powstawania wody z wodoru i tlenu za pomocą wzorów chemicznych, które znasz z klasy siódmej. Cząsteczka wodoru ma wzór $\text{H}_2$, cząsteczka tlenu $\text{O}_2$, a cząsteczka wody $\text{H}_2\text{O}$. Na pierwszy rzut oka kusi, żeby napisać po prostu:

$$
\text{H}_2 + \text{O}_2 \longrightarrow \text{H}_2\text{O} \quad \text{(ŹLE: brakuje jednego atomu tlenu!)}
$$

```scene
model: chemia/bilans-i-masa-reakcji
title: Gdzie się podział atom tlenu?
caption: 'Na szalkach leżą modele drobin: po lewej substraty, po prawej produkty. Waga porównuje masę atomów (w u). Model umowny.'
height: 460
params: { widok: bilans, reakcja: woda }
controls:
  - id: reakcja
    label: Reakcja
    type: choice
    value: woda
    options: [{ value: woda, label: synteza wody }, { value: magnez, label: spalanie magnezu }]
steps:
  - title: Zapis bez współczynników
    text: 'Na lewej szalce leży jedna cząsteczka $\text{H}_2$ i jedna cząsteczka $\text{O}_2$, na prawej jedna cząsteczka $\text{H}_2\text{O}$. Waga się przechyla – po lewej jest więcej atomów.'
    state: { reakcja: woda, k1: 1, k2: 1, k3: 1 }
  - title: Licznik atomów
    text: 'Wodór: 2 po lewej i 2 po prawej. Tlen: 2 po lewej, ale tylko 1 po prawej. Brakuje jednego atomu tlenu.'
    focus: licznik
    state: { reakcja: woda, k1: 1, k2: 1, k3: 1 }
  - title: Druga cząsteczka wody
    text: 'Stawiamy $2$ przed $\text{H}_2\text{O}$ – na szalce pojawia się **druga cała cząsteczka** wody. Tlen już się zgadza, ale teraz wodoru jest 2 po lewej i 4 po prawej.'
    state: { reakcja: woda, k1: 1, k2: 1, k3: 2 }
  - title: Druga cząsteczka wodoru
    text: 'Stawiamy $2$ przed $\text{H}_2$. Licznik: wodór $4 = 4$, tlen $2 = 2$. Waga staje poziomo, bo po obu stronach leżą **te same atomy**.'
    state: { reakcja: woda, k1: 2, k2: 1, k3: 2 }
  - title: Twoja kolej
    text: 'Zbilansuj spalanie magnezu przyciskami **+** i **−** pod wzorami. Patrz na licznik atomów i na wagę.'
    state: { reakcja: magnez, k1: 1, k2: 1, k3: 1 }
parts:
  - id: rownanie
    name: Równanie reakcji
    text: 'Duża liczba przed wzorem to **współczynnik stechiometryczny** – mówi, ile całych drobin bierze udział w reakcji. Małych cyfr na dole (indeksów) nie ruszamy.'
  - id: wspolczynnik
    name: Przyciski + i −
    text: 'Zmieniają współczynnik: dokładają albo zabierają **całą drobinę** danej substancji. Tylko tak wolno bilansować równanie.'
  - id: substraty
    name: Lewa szalka – substraty
    text: 'Modele drobin substratów. Pod szalką jest ich łączna masa w jednostkach masy atomowej (u).'
  - id: produkty
    name: Prawa szalka – produkty
    text: 'Modele drobin produktów i ich łączna masa. Gdy atomy się zgadzają, masa po obu stronach jest taka sama.'
  - id: waga
    name: Waga
    text: 'Porównuje masę atomów po lewej i po prawej stronie. Staje poziomo dopiero wtedy, gdy po obu stronach jest tyle samo atomów każdego pierwiastka.'
  - id: licznik
    name: Licznik atomów
    text: 'Dla każdego pierwiastka: liczba atomów po lewej i po prawej stronie strzałki. Zielony znak „=” oznacza, że ten pierwiastek już się zgadza.'
```

Policz atomy po obu stronach strzałki! Po lewej stronie mamy $2$ atomy wodoru i $2$ atomy tlenu. Po prawej są $2$ atomy wodoru, ale **tylko $1$ atom tlenu**. Gdzie podział się drugi atom tlenu? Wyparował w kosmos?

Oczywiście, że nie! W reakcji chemicznej **atomy nigdy nie powstają z niczego i nigdy nie znikają** – wyłącznie rozłączają stare wiązania i łączą się z nowymi partnerami, zupełnie jak klocki rozłożone na dywanie i złożone w nową budowlę. Dlatego w równaniu reakcji liczba atomów każdego pierwiastka po lewej stronie strzałki musi być **dokładnie równa** liczbie atomów tego pierwiastka po prawej stronie.

## Złota zasada bilansowania

Skoro po prawej stronie w zapisie $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}$ brakuje jednego atomu tlenu, może wystarczy dopisać małą dwójkę na dole i napisać $\text{H}_2\text{O}_2$?

**Absolutnie nie!** Wzór $\text{H}_2\text{O}_2$ to już nie woda, którą pijemy ze szklanki, tylko **nadtlenek wodoru** – silny środek utleniający (jego 3-procentowy roztwór to woda utleniona do odkażania ran, a stężony jest żrący!). Zmieniając małą cyfrę na dole, zamieniasz jedną substancję w zupełnie inną.

```callout
kind: uwaga
title: Złota zasada bilansowania równań
text: '**NIGDY nie zmieniaj indeksów dolnych we wzorze chemicznym!** Indeks dolny mówi, z ilu atomów składa się pojedyncza drobina substancji. Aby wyrównać liczbę atomów po obu stronach strzałki, wolno dopisywać wyłącznie duże liczby **przed całym wzorem** – czyli **współczynniki stechiometryczne**.'
```

Przypomnij sobie różnicę między tymi dwiema liczbami na przykładzie zapisu $\text{3 H}_2\text{O}$:
- duża liczba **$3$ przed wzorem** to **współczynnik stechiometryczny** – oznacza trzy całe cząsteczki wody;
- mała cyfra **$2$ na dole** przy symbolu $\text{H}$ to **indeks dolny** – oznacza, że w każdej pojedynczej cząsteczce wody są dwa atomy wodoru (a przy $\text{O}$ domyślnie stoi $1$, której się nie pisze);
- łączną liczbę atomów obliczamy przez **mnożenie współczynnika przez indeks dolny**: w $\text{3 H}_2\text{O}$ znajduje się $3 \cdot 2 = 6$ atomów wodoru i $3 \cdot 1 = 3$ atomy tlenu.

```callout
kind: definicja
title: Równanie reakcji chemicznej i bilansowanie
text: '**Równanie reakcji chemicznej** to zapis przemiany za pomocą wzorów chemicznych substratów i produktów ze zrównaną liczbą atomów każdego pierwiastka po obu stronach strzałki. Dobieranie **współczynników stechiometrycznych** (zawsze najmniejszych możliwych liczb całkowitych, przy czym jedynki nie piszemy) nazywamy **bilansowaniem równania**.'
```

Zanim zaczniesz pisać równania, pamiętaj też o zapisie samych pierwiastków:
- **pierwiastki tworzące cząsteczki dwuatomowe** zapisujemy zawsze z indeksem dolnym $2$: gazy $\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{F}_2$, $\text{Cl}_2$ oraz ciekły brom ($\text{Br}_2$) i stały jod ($\text{I}_2$);
- **metale oraz węgiel i siarkę** w równaniach szkolnych zapisujemy pojedynczym symbolem bez indeksu: $\text{Mg}$, $\text{Al}$, $\text{Fe}$, $\text{Cu}$, $\text{Na}$, $\text{C}$, $\text{S}$.

## Bilansowanie krok po kroku – od prostych do mistrzowskich

```scene
model: chemia/bilans-i-masa-reakcji
title: Waga do bilansowania – sześć poziomów
caption: 'Wybierz reakcję i ustaw współczynniki przyciskami + i −. Gdy waga stanie poziomo, a równanie zmieni kolor – gotowe. Potem porównaj z opisem poniżej.'
height: 460
params: { widok: bilans }
controls:
  - id: reakcja
    label: Reakcja
    type: choice
    value: woda
    options:
      - { value: woda, label: '1. woda' }
      - { value: amoniak, label: '2. amoniak' }
      - { value: magnez, label: '3. tlenek magnezu' }
      - { value: glin, label: '4. tlenek glinu' }
      - { value: zelazo, label: '5. chlorek żelaza(III)' }
      - { value: metan, label: '6. spalanie metanu' }
steps:
  - title: Poziom 1 – synteza wody
    text: 'Ustaw współczynniki tak, żeby każdy pierwiastek w liczniku miał znak „=”. Zacznij od tlenu.'
    state: { reakcja: woda, k1: 1, k2: 1, k3: 1, k4: 1 }
  - title: Poziom 2 – synteza amoniaku
    text: 'Zacznij od azotu: po lewej są 2 atomy, po prawej 1. Potem policz, ile atomów wodoru potrzeba.'
    state: { reakcja: amoniak, k1: 1, k2: 1, k3: 1, k4: 1 }
  - title: Poziom 3 – spalanie magnezu
    text: 'Tlen chodzi parami ($\text{O}_2$), a w $\text{MgO}$ jest tylko jeden atom tlenu. Co trzeba podwoić?'
    state: { reakcja: magnez, k1: 1, k2: 1, k3: 1, k4: 1 }
  - title: Poziom 4 – tlenek glinu
    text: 'Po lewej tlen występuje dwójkami, po prawej trójkami. Szukaj najmniejszej liczby, która dzieli się i przez 2, i przez 3.'
    state: { reakcja: glin, k1: 1, k2: 1, k3: 1, k4: 1 }
  - title: Poziom 5 – chlorek żelaza(III)
    text: 'Ta sama sztuczka co przed chwilą, tylko z chlorem: dwójki po lewej, trójki po prawej.'
    state: { reakcja: zelazo, k1: 1, k2: 1, k3: 1, k4: 1 }
  - title: Poziom 6 – spalanie metanu
    text: 'Kolejność: najpierw węgiel, potem wodór, a samotny $\text{O}_2$ na końcu. Tlen po prawej jest w **dwóch** produktach – licznik sumuje go za Ciebie.'
    state: { reakcja: metan, k1: 1, k2: 1, k3: 1, k4: 1 }
parts:
  - id: rownanie
    name: Równanie reakcji
    text: 'Duża liczba przed wzorem to **współczynnik stechiometryczny** – mówi, ile całych drobin bierze udział w reakcji. Małych cyfr na dole (indeksów) nie ruszamy.'
  - id: wspolczynnik
    name: Przyciski + i −
    text: 'Zmieniają współczynnik: dokładają albo zabierają **całą drobinę** danej substancji. Tylko tak wolno bilansować równanie.'
  - id: substraty
    name: Lewa szalka – substraty
    text: 'Modele drobin substratów. Pod szalką jest ich łączna masa w jednostkach masy atomowej (u).'
  - id: produkty
    name: Prawa szalka – produkty
    text: 'Modele drobin produktów i ich łączna masa. Gdy atomy się zgadzają, masa po obu stronach jest taka sama.'
  - id: waga
    name: Waga
    text: 'Porównuje masę atomów po lewej i po prawej stronie. Staje poziomo dopiero wtedy, gdy po obu stronach jest tyle samo atomów każdego pierwiastka.'
  - id: licznik
    name: Licznik atomów
    text: 'Dla każdego pierwiastka: liczba atomów po lewej i po prawej stronie strzałki. Zielony znak „=” oznacza, że ten pierwiastek już się zgadza.'
```

Przejdźmy wspólnie przez sześć klasycznych równań na rosnącej skali trudności. Klikaj kolejne kroki i zwracaj uwagę na sprytne triki, które przyspieszają pracę.

```steps
title: 'Sześć poziomów bilansowania równań'
steps:
  - icon: 1
    title: 'Poziom 1 – Synteza wody: H₂ + O₂ → H₂O'
    text: 'Po lewej są $2$ atomy tlenu ($\text{O}_2$), a po prawej tylko $1$ (w $\text{H}_2\text{O}$). Stawiamy współczynnik **$2$** przed $\text{H}_2\text{O}$: mamy wtedy $2$ atomy tlenu i $2 \cdot 2 = 4$ atomy wodoru po prawej. Teraz dopisujemy **$2$** przed $\text{H}_2$ po lewej. Gotowe równanie: **$\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$** (obie strony: $4\ \text{H}$, $2\ \text{O}$).'
  - icon: 2
    title: 'Poziom 2 – Synteza amoniaku: N₂ + H₂ → NH₃'
    text: 'Zaczynamy od azotu: po lewej są $2$ atomy ($\text{N}_2$), po prawej $1$ (w $\text{NH}_3$). Wpisujemy **$2$** przed $\text{NH}_3$. Teraz liczymy wodór po prawej: $2 \cdot 3 = 6$ atomów $\text{H}$. Skoro w $\text{H}_2$ atomy chodzą parami, przed $\text{H}_2$ stawiamy $6 : 2 = 3$. Gotowe: **$\text{N}_2 + \text{3 H}_2 \to \text{2 NH}_3$** (obie strony: $2\ \text{N}$, $6\ \text{H}$).'
  - icon: 3
    title: 'Poziom 3 – Spalanie magnezu: Mg + O₂ → MgO'
    text: 'Tlen po lewej występuje jako $\text{O}_2$ ($2$ atomy), a w $\text{MgO}$ jest tylko $1$ atom tlenu. Stawiamy **$2$** przed $\text{MgO}$ – tlen się zgadza ($2 = 2$), ale teraz po prawej są $2$ atomy magnezu. Dopisujemy więc **$2$** przed $\text{Mg}$ po lewej. Gotowe: **$\text{2 Mg} + \text{O}_2 \to \text{2 MgO}$** (obie strony: $2\ \text{Mg}$, $2\ \text{O}$).'
  - icon: 4
    title: 'Poziom 4 – Trik z liczbą parzystą i nieparzystą: Al + O₂ → Al₂O₃'
    text: 'Spójrz na tlen: po lewej są **$2$** atomy ($\text{O}_2$), po prawej **$3$** (w $\text{Al}_2\text{O}_3$). Szukamy najmniejszej wspólnej wielokrotności liczb $2$ i $3$ – to **$6$**! Aby mieć $6$ atomów tlenu, przed $\text{O}_2$ piszemy **$3$** ($3 \cdot 2 = 6$), a przed $\text{Al}_2\text{O}_3$ piszemy **$2$** ($2 \cdot 3 = 6$). Na koniec liczymy glin po prawej: $2 \cdot 2 = 4$, więc przed $\text{Al}$ stawiamy **$4$**. Gotowe: **$\text{4 Al} + \text{3 O}_2 \to \text{2 Al}_2\text{O}_3$**.'
  - icon: 5
    title: 'Poziom 5 – Ta sama sztuczka dla chlorku żelaza(III): Fe + Cl₂ → FeCl₃'
    text: 'Chlor pojawia się jako para ($\text{Cl}_2$ – $2$ atomy) po lewej i trójka ($\text{FeCl}_3$ – $3$ atomy) po prawej. Znów celujemy w $6$ atomów chloru: wpisujemy **$3$** przed $\text{Cl}_2$ i **$2$** przed $\text{FeCl}_3$. Po prawej powstały $2$ atomy żelaza, więc dopisujemy **$2$** przed $\text{Fe}$. Gotowe: **$\text{2 Fe} + \text{3 Cl}_2 \to \text{2 FeCl}_3$** (obie strony: $2\ \text{Fe}$, $6\ \text{Cl}$).'
  - icon: 6
    title: 'Poziom 6 – Spalanie metanu (pierwiastek w dwóch produktach!): CH₄ + O₂ → CO₂ + H₂O'
    text: 'Złota kolejność przy spalaniu związków węgla i wodoru: **najpierw $\text{C}$, potem $\text{H}$, a samotny $\text{O}_2$ zawsze na końcu!** Węgiel: po lewej $1$ ($\text{CH}_4$), po prawej $1$ ($\text{CO}_2$) – zgadza się. Wodór: po lewej $4$ ($\text{CH}_4$), więc przed $\text{H}_2\text{O}$ dajemy **$2$** ($2 \cdot 2 = 4$). Teraz sumujemy WSZYSTKIE atomy tlenu po prawej: $2$ w $\text{CO}_2$ + $2 \cdot 1$ w $\text{2 H}_2\text{O}$ = **$4$ atomy tlenu**. Przed $\text{O}_2$ stawiamy więc **$2$**. Gotowe: **$\text{CH}_4 + \text{2 O}_2 \to \text{CO}_2 + \text{2 H}_2\text{O}$**!'
done: Znam algorytm bilansowania!
```

```callout
kind: zapamietaj
title: Cztery kroki niezawodnego bilansowania
text: '1. Zapisz poprawne wzory substratów i produktów (nie ruszaj już indeksów dolnych!). 2. Zacznij od pierwiastka, który występuje tylko w jednym substracie i jednym produkcie – pierwiastki samotne (jak $\text{O}_2$, $\text{Fe}$, $\text{Al}$) zostaw na koniec. 3. Gdy po jednej stronie masz $2$ atomy, a po drugiej $3$, wyrównaj oba do $6$. 4. Na koniec policz atomy każdego pierwiastka i sprawdź, czy współczynników nie da się skrócić przez wspólną liczbę.'
```

```order
title: 'Ułóż kolejność kroków bilansowania'
task: 'Uporządkuj etapy pracy podczas zapisywania i bilansowania równania reakcji chemicznej.'
items:
  - 'Zapisz poprawne wzory sumaryczne wszystkich substratów po lewej i produktów po prawej stronie strzałki.'
  - 'Dobierz współczynniki stechiometryczne przed wzorami związków (zaczynając od pierwiastków, które nie występują w stanie wolnym).'
  - 'Wyrównaj na końcu pierwiastki występujące jako pojedyncze substancje proste (np. tlen, magnez, glin).'
  - 'Policz atomy każdego pierwiastka po obu stronach i sprawdź, czy współczynniki to najmniejsze liczby całkowite.'
```

## Trening bilansowania – spróbuj samodzielnie!

Najlepiej nabierzesz wprawy, kiedy samodzielnie zapiszesz bilans na kartce, zanim klikniesz przycisk rozwiązania.

```reveal
title: 'Zadanie 1 – Rozkład nadtlenku wodoru'
prompt: 'Dobierz współczynniki stechiometryczne w równaniu rozkładu nadtlenku wodoru na wodę i tlen: $\text{H}_2\text{O}_2 \to \text{H}_2\text{O} + \text{O}_2$.'
hint: 'Po prawej stronie tlen pojawia się w wodzie ($1$ atom – liczba nieparzysta) i w tlenie ($2$ atomy – parzysta), a po lewej w $\text{H}_2\text{O}_2$ jest zawsze parzysta liczba atomów tlenu. Zrób z tlenu w wodzie liczbę parzystą, stawiając $2$ przed $\text{H}_2\text{O}$!'
answer: 'Gdy postawimy **$2$** przed $\text{H}_2\text{O}$, po prawej mamy $4$ atomy wodoru i $2 + 2 = 4$ atomy tlenu. Wystarczy wtedy postawić **$2$** przed $\text{H}_2\text{O}_2$: **$\text{2 H}_2\text{O}_2 \to \text{2 H}_2\text{O} + \text{O}_2$**. Sprawdzenie: lewa strona ($4\ \text{H}$, $4\ \text{O}$), prawa strona ($4\ \text{H}$, $2 + 2 = 4\ \text{O}$).'
```

```reveal
title: 'Zadanie 2 – Cztery równania na rozgrzewkę'
prompt: 'Dobierz współczynniki stechiometryczne w czterech równaniach: (a) $\text{Na} + \text{Cl}_2 \to \text{NaCl}$, (b) $\text{CO} + \text{O}_2 \to \text{CO}_2$, (c) $\text{Cu} + \text{O}_2 \to \text{CuO}$, (d) $\text{SO}_2 + \text{O}_2 \to \text{SO}_3$.'
hint: 'W przykładach (b) i (d) zrób najpierw parzystą liczbę atomów tlenu po obu stronach, stawiając $2$ przed produktem.'
answer: '(a) **$\text{2 Na} + \text{Cl}_2 \to \text{2 NaCl}$** ($2\ \text{Na}$, $2\ \text{Cl}$); (b) **$\text{2 CO} + \text{O}_2 \to \text{2 CO}_2$** ($2\ \text{C}$, $2 + 2 = 4\ \text{O}$); (c) **$\text{2 Cu} + \text{O}_2 \to \text{2 CuO}$** ($2\ \text{Cu}$, $2\ \text{O}$); (d) **$\text{2 SO}_2 + \text{O}_2 \to \text{2 SO}_3$** ($2\ \text{S}$, $4 + 2 = 6\ \text{O}$).'
```

```reveal
title: 'Zadanie 3 – Wyzwanie: spalanie propanu z butli turystycznej'
prompt: 'Zbilansuj równanie spalania całkowitego propanu: $\text{C}_3\text{H}_8 + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$.'
hint: 'Trzymaj się kolejności $\text{C} \to \text{H} \to \text{O}$! Najpierw wyrównaj $3$ atomy węgla, potem $8$ atomów wodoru, a na samym końcu policz łączną liczbę atomów tlenu po prawej stronie.'
answer: '1. Węgiel ($3$ po lewej): piszemy **$3$** przed $\text{CO}_2$. 2. Wodór ($8$ po lewej): piszemy **$4$** przed $\text{H}_2\text{O}$ ($4 \cdot 2 = 8$). 3. Tlen po prawej: $3 \cdot 2 = 6$ (w $\text{3 CO}_2$) + $4 \cdot 1 = 4$ (w $\text{4 H}_2\text{O}$) = **$10$ atomów tlenu**. Dzielimy przez $2$ i przed $\text{O}_2$ stawiamy **$5$**. Równanie: **$\text{C}_3\text{H}_8 + \text{5 O}_2 \to \text{3 CO}_2 + \text{4 H}_2\text{O}$**.'
```

```reveal
title: 'Zadanie 4 – Wytop żelaza w wielkim piecu'
prompt: 'W hucie tlenek żelaza(III) reaguje z węglem, dając żelazo i tlenek węgla(IV): $\text{Fe}_2\text{O}_3 + \text{C} \to \text{Fe} + \text{CO}_2$. Dobierz współczynniki stechiometryczne.'
hint: 'Zacznij od tlenu: po lewej są $3$ atomy ($\text{Fe}_2\text{O}_3$), po prawej $2$ ($\text{CO}_2$). Wyrównaj oba do $6$, a potem bez trudu dobierz węgiel i żelazo!'
answer: 'Tlen: **$2$** przed $\text{Fe}_2\text{O}_3$ ($6\ \text{O}$) i **$3$** przed $\text{CO}_2$ ($6\ \text{O}$). Teraz węgiel: $3$ po prawej $\implies$ **$3$** przed $\text{C}$. Na końcu żelazo: $2 \cdot 2 = 4$ po lewej $\implies$ **$4$** przed $\text{Fe}$. Gotowe równanie: **$\text{2 Fe}_2\text{O}_3 + \text{3 C} \to \text{4 Fe} + \text{3 CO}_2$**.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – bilansowanie równań reakcji'
questions:
  - question: 'Dlaczego podczas bilansowania równania $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}$ NIE wolno poprawić wzoru produktu na $\text{H}_2\text{O}_2$?'
    options:
      - text: 'Ponieważ indeks dolny $2$ może stać tylko przy wodorze.'
        feedback: 'Indeks dolny może stać przy dowolnym pierwiastku, jeśli wynika ze wzoru substancji.'
      - text: 'Ponieważ zmiana indeksu dolnego zmienia samą substancję (woda stałaby się nadtlenkiem wodoru).'
        correct: true
      - text: 'Ponieważ w równaniu nie wolno używać parzystych indeksów dolnych.'
        feedback: 'Parzyste indeksy dolne występują bardzo często, np. w $\text{H}_2$, $\text{O}_2$, $\text{CO}_2$.'
      - text: 'Ponieważ po lewej stronie byłoby wtedy za mało atomów wodoru.'
        feedback: 'Liczba atomów wodoru w $\text{H}_2$ i $\text{H}_2\text{O}_2$ byłaby taka sama, ale zmieniłby się produkt reakcji!'
    explanation: 'Indeksy dolne określają skład chemiczny drobiny. Ich zmiana oznacza zapisanie zupełnie innej substancji, niż naprawdę powstała w reakcji.'
  - question: 'Ile łącznie atomów tlenu znajduje się w zapisie $\text{3 Al}_2\text{O}_3$?'
    options:
      - text: '$3$'
        feedback: 'To tylko liczba atomów tlenu w jednej jednostce $\text{Al}_2\text{O}_3$, a mamy ich trzy.'
      - text: '$6$'
        feedback: 'Tyle jest atomów glinu ($3 \cdot 2 = 6$), a pytanie dotyczy atomów tlenu.'
      - text: '$9$'
        correct: true
      - text: '$15$'
        feedback: '$15$ to suma wszystkich atomów glinu i tlenu razem ($6 + 9$).'
    explanation: 'Współczynnik stechiometryczny mnożymy przez indeks dolny przy danym pierwiastku: $3 \cdot 3 = 9$ atomów tlenu.'
  - question: 'Które równanie przedstawia poprawnie zbilansowaną reakcję otrzymywania tlenku glinu?'
    options:
      - text: '$\text{2 Al} + \text{3 O}_2 \to \text{Al}_2\text{O}_3$'
        feedback: 'Policz tlen: po lewej $3 \cdot 2 = 6$ atomów, po prawej tylko $3$.'
      - text: '$\text{4 Al} + \text{3 O}_2 \to \text{2 Al}_2\text{O}_3$'
        correct: true
      - text: '$\text{8 Al} + \text{6 O}_2 \to \text{4 Al}_2\text{O}_3$'
        feedback: 'Liczba atomów się zgadza, ale wszystkie współczynniki dzielą się przez $2$ – w równaniu używamy najmniejszych liczb całkowitych!'
      - text: '$\text{2 Al} + \text{3 O} \to \text{Al}_2\text{O}_3$'
        feedback: 'Tlen występuje w postaci cząsteczek dwuatomowych $\text{O}_2$, a nie pojedynczych atomów $\text{O}$.'
    explanation: 'W równaniu $\text{4 Al} + \text{3 O}_2 \to \text{2 Al}_2\text{O}_3$ po obu stronach są dokładnie $4$ atomy glinu i $6$ atomów tlenu, a współczynników nie da się już uprościć.'
  - question: 'Jakie współczynniki stechiometryczne (po kolei od lewej do prawej) należy wpisać w równaniu spalania metanu $\text{\_\_ CH}_4 + \text{\_\_ O}_2 \to \text{\_\_ CO}_2 + \text{\_\_ H}_2\text{O}$?'
    options:
      - text: '$1, 1, 1, 2$'
        feedback: 'Sprawdź tlen: po lewej byłyby tylko $2$ atomy, a po prawej $2 + 2 = 4$.'
      - text: '$1, 2, 1, 2$'
        correct: true
      - text: '$2, 2, 2, 4$'
        feedback: 'W takim zapisie po lewej są $4$ atomy tlenu, a po prawej aż $8$ ($2 \cdot 2 + 4 \cdot 1$).'
      - text: '$1, 3, 1, 2$'
        feedback: 'Po lewej byłoby $6$ atomów tlenu, a po prawej tylko $4$.'
    explanation: 'W równaniu $\text{CH}_4 + \text{2 O}_2 \to \text{CO}_2 + \text{2 H}_2\text{O}$ zgadzają się węgiel ($1 = 1$), wodór ($4 = 4$) oraz tlen ($4 = 2 + 2$). Jedynki jako współczynnika nie dopisujemy.'
  - question: 'Które z poniższych równań jest zbilansowane POPRAWNIE?'
    options:
      - text: '$\text{N}_2 + \text{H}_2 \to \text{2 NH}_3$'
        feedback: 'Po prawej jest $6$ atomów wodoru, a po lewej tylko $2$.'
      - text: '$\text{Fe} + \text{Cl}_2 \to \text{FeCl}_3$'
        feedback: 'Po lewej są $2$ atomy chloru, a po prawej $3$.'
      - text: '$\text{2 Fe} + \text{3 Cl}_2 \to \text{2 FeCl}_3$'
        correct: true
      - text: '$\text{Mg} + \text{O}_2 \to \text{2 MgO}$'
        feedback: 'Po prawej są $2$ atomy magnezu, a po lewej tylko $1$.'
    explanation: 'W równaniu $\text{2 Fe} + \text{3 Cl}_2 \to \text{2 FeCl}_3$ obie strony mają po $2$ atomy żelaza i po $6$ atomów chloru.'
```

## Podsumowanie

- W reakcji chemicznej atomy nie powstają z niczego i nie znikają, dlatego po obu stronach strzałki musi być **taka sama liczba atomów każdego pierwiastka**.
- Podczas bilansowania **nigdy nie zmieniamy indeksów dolnych** we wzorach – dopisujemy wyłącznie **współczynniki stechiometryczne** przed całymi wzorami.
- Współczynniki dobieramy jako **najmniejsze możliwe liczby całkowite**, a współczynnika równego $1$ nie piszemy.
- W równaniach pamiętamy o pierwiastkach dwuatomowych ($\text{H}_2$, $\text{O}_2$, $\text{N}_2$, $\text{Cl}_2$), a przy zrównywaniu parzystej liczby atomów ($2$) z nieparzystą ($3$) wyrównujemy obie strony do $6$.
- W równaniach spalania (np. $\text{CH}_4 + \text{2 O}_2 \to \text{CO}_2 + \text{2 H}_2\text{O}$) najwygodniej bilansować w kolejności: najpierw węgiel, potem wodór, a samotny tlen $\text{O}_2$ na samym końcu.
