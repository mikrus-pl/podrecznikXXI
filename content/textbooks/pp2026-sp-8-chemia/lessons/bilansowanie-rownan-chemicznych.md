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

Przejdźmy wspólnie przez sześć klasycznych równań na rosnącej skali trudności. Prześledź kolejne wiersze i najeżdżaj na strzałki, aby zobaczyć sprytne triki, które przyspieszają bilansowanie.

```derivation
title: 'Poziom 1 – Synteza wody'
steps:
  - label: 'Równanie wyjściowe'
    eq: '\text{H}_2 + \text{O}_2 \longrightarrow \text{H}_2\text{O}'
    op: 'Wyrównujemy tlen – wpisujemy $2$ przed $\text{H}_2\text{O}$'
    why: 'Po lewej mamy $2$ atomy tlenu ($\text{O}_2$), a po prawej tylko $1$ (w $\text{H}_2\text{O}$). Nie wolno zmieniać indeksu dolnego, więc bierzemy $2$ całe cząsteczki wody.'
  - eq: '\text{H}_2 + \text{O}_2 \longrightarrow 2\,\text{H}_2\text{O}'
    note: 'Tlen już się zgadza ($2 = 2$), ale po prawej mamy teraz $2 \cdot 2 = 4$ atomy wodoru.'
    op: 'Wyrównujemy wodór – wpisujemy $2$ przed $\text{H}_2$'
    why: 'Dwie cząsteczki $\text{H}_2$ dają dokładnie $4$ atomy wodoru po lewej stronie.'
  - label: 'Gotowe równanie'
    eq: '2\,\text{H}_2 + \text{O}_2 \longrightarrow 2\,\text{H}_2\text{O}'
result: 'Obie strony mają po $4$ atomy $\text{H}$ i $2$ atomy $\text{O}$.'
```

```derivation
title: 'Poziom 2 – Synteza amoniaku'
steps:
  - label: 'Równanie wyjściowe'
    eq: '\text{N}_2 + \text{H}_2 \longrightarrow \text{NH}_3'
    op: 'Zaczynamy od azotu – wpisujemy $2$ przed $\text{NH}_3$'
    why: 'Po lewej są $2$ atomy azotu ($\text{N}_2$), a po prawej tylko $1$, więc potrzebujemy $2$ cząsteczek amoniaku.'
  - eq: '\text{N}_2 + \text{H}_2 \longrightarrow 2\,\text{NH}_3'
    note: 'Po prawej stronie mamy teraz $2 \cdot 3 = 6$ atomów wodoru.'
    op: 'Wyrównujemy wodór – wpisujemy $3$ przed $\text{H}_2$'
    why: 'W $\text{H}_2$ atomy wodoru występują parami, więc na $6$ atomów potrzeba $6 : 2 = 3$ cząsteczki $\text{H}_2$.'
  - label: 'Gotowe równanie'
    eq: '\text{N}_2 + 3\,\text{H}_2 \longrightarrow 2\,\text{NH}_3'
result: 'Obie strony mają po $2$ atomy $\text{N}$ i $6$ atomów $\text{H}$.'
```

```derivation
title: 'Poziom 3 – Spalanie magnezu'
steps:
  - label: 'Równanie wyjściowe'
    eq: '\text{Mg} + \text{O}_2 \longrightarrow \text{MgO}'
    op: 'Wyrównujemy tlen – wpisujemy $2$ przed $\text{MgO}$'
    why: 'Tlen po lewej występuje jako para $\text{O}_2$ ($2$ atomy), a w $\text{MgO}$ jest tylko $1$ atom tlenu.'
  - eq: '\text{Mg} + \text{O}_2 \longrightarrow 2\,\text{MgO}'
    note: 'Tlen się zgadza ($2 = 2$), ale po prawej powstały $2$ atomy magnezu.'
    op: 'Wyrównujemy magnez – dopisujemy $2$ przed $\text{Mg}$'
    why: 'Samotny metal $\text{Mg}$ najłatwiej dopasować na samym końcu, bez psucia tlenu.'
  - label: 'Gotowe równanie'
    eq: '2\,\text{Mg} + \text{O}_2 \longrightarrow 2\,\text{MgO}'
result: 'Obie strony mają po $2$ atomy $\text{Mg}$ i $2$ atomy $\text{O}$.'
```

```derivation
title: 'Poziom 4 – Trik z liczbą parzystą i nieparzystą (tlenek glinu)'
steps:
  - label: 'Równanie wyjściowe'
    eq: '\text{Al} + \text{O}_2 \longrightarrow \text{Al}_2\text{O}_3'
    op: 'Wyrównujemy tlen do $6$ – wpisujemy $3$ przed $\text{O}_2$ i $2$ przed $\text{Al}_2\text{O}_3$'
    why: 'Po lewej tlen występuje dwójkami ($\text{O}_2$), a po prawej trójkami ($\text{Al}_2\text{O}_3$). Najmniejsza wspólna wielokrotność liczb $2$ i $3$ to $6$ ($3 \cdot 2 = 6$ oraz $2 \cdot 3 = 6$).'
  - eq: '\text{Al} + 3\,\text{O}_2 \longrightarrow 2\,\text{Al}_2\text{O}_3'
    note: 'Tlen się zgadza ($6 = 6$), a po prawej mamy $2 \cdot 2 = 4$ atomy glinu.'
    op: 'Na końcu wyrównujemy glin – wpisujemy $4$ przed $\text{Al}$'
    why: 'Glin występuje po lewej stronie jako pojedynczy pierwiastek, więc dopisanie $4$ nie zmienia liczby atomów tlenu.'
  - label: 'Gotowe równanie'
    eq: '4\,\text{Al} + 3\,\text{O}_2 \longrightarrow 2\,\text{Al}_2\text{O}_3'
result: 'Obie strony mają po $4$ atomy $\text{Al}$ i $6$ atomów $\text{O}$.'
```

```derivation
title: 'Poziom 5 – Ta sama sztuczka dla chlorku żelaza(III)'
steps:
  - label: 'Równanie wyjściowe'
    eq: '\text{Fe} + \text{Cl}_2 \longrightarrow \text{FeCl}_3'
    op: 'Wyrównujemy chlor do $6$ – wpisujemy $3$ przed $\text{Cl}_2$ i $2$ przed $\text{FeCl}_3$'
    why: 'Chlor pojawia się jako para po lewej ($\text{Cl}_2$) i trójka po prawej ($\text{FeCl}_3$), więc znów celujemy w $6$ atomów.'
  - eq: '\text{Fe} + 3\,\text{Cl}_2 \longrightarrow 2\,\text{FeCl}_3'
    note: 'Po prawej stronie mamy $2$ atomy żelaza i $6$ atomów chloru.'
    op: 'Dopisujemy $2$ przed $\text{Fe}$ po lewej stronie'
    why: 'Wyrównujemy samotne żelazo na samym końcu.'
  - label: 'Gotowe równanie'
    eq: '2\,\text{Fe} + 3\,\text{Cl}_2 \longrightarrow 2\,\text{FeCl}_3'
result: 'Obie strony mają po $2$ atomy $\text{Fe}$ i $6$ atomów $\text{Cl}$.'
```

```derivation
title: 'Poziom 6 – Spalanie metanu (pierwiastek w dwóch produktach!)'
intro: 'Przy spalaniu związków węgla i wodoru trzymamy się złotej kolejności: **najpierw $\text{C}$, potem $\text{H}$, a samotny $\text{O}_2$ zawsze na końcu!**'
steps:
  - label: 'Równanie wyjściowe'
    eq: '\text{CH}_4 + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}'
    note: 'Węgiel już się zgadza: $1$ atom po lewej ($\text{CH}_4$) i $1$ atom po prawej ($\text{CO}_2$).'
    op: 'Wyrównujemy wodór – wpisujemy $2$ przed $\text{H}_2\text{O}$'
    why: 'Po lewej mamy $4$ atomy wodoru, a w jednej cząsteczce wody są $2$, więc potrzeba $4 : 2 = 2$ cząsteczki $\text{H}_2\text{O}$.'
  - eq: '\text{CH}_4 + \text{O}_2 \longrightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}'
    note: 'Sumujemy wszystkie atomy tlenu po prawej stronie: $2$ w $\text{CO}_2$ oraz $2 \cdot 1 = 2$ w $2\,\text{H}_2\text{O}$, czyli razem $4$ atomy tlenu.'
    op: 'Wyrównujemy tlen – wpisujemy $2$ przed $\text{O}_2$'
    why: 'Dwie cząsteczki $\text{O}_2$ dostarczają dokładnie $4$ atomy tlenu ($4 : 2 = 2$).'
  - label: 'Gotowe równanie'
    eq: '\text{CH}_4 + 2\,\text{O}_2 \longrightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}'
result: 'Obie strony mają po $1$ atomie $\text{C}$, $4$ atomy $\text{H}$ i $4$ atomy $\text{O}$.'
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
steps:
  - label: 'Krok 1 – Szkielet równania'
    eq: '\text{H}_2\text{O}_2 \longrightarrow \text{H}_2\text{O} + \text{O}_2'
    op: 'Stawiamy $2$ przed $\text{H}_2\text{O}$, aby uzyskać parzystą liczbę atomów tlenu po prawej'
    why: 'W $\text{H}_2\text{O}_2$ po lewej stronie tlen zawsze występuje parami, tymczasem po prawej $1 + 2 = 3$ było liczbą nieparzystą.'
  - label: 'Krok 2 – Wyrównanie parzystości tlenu'
    eq: '\text{H}_2\text{O}_2 \longrightarrow 2\,\text{H}_2\text{O} + \text{O}_2'
    note: 'Po prawej mamy teraz $4$ atomy wodoru oraz $2 + 2 = 4$ atomy tlenu.'
    op: 'Wpisujemy $2$ przed $\text{H}_2\text{O}_2$ po lewej stronie'
    why: 'Dwie cząsteczki $\text{H}_2\text{O}_2$ dają jednocześnie $4$ atomy wodoru i $4$ atomy tlenu – oba pierwiastki wyrównują się naraz.'
  - label: 'Krok 3 – Zbilansowane równanie'
    eq: '2\,\text{H}_2\text{O}_2 \longrightarrow 2\,\text{H}_2\text{O} + \text{O}_2'
result: 'Sprawdzenie: po obu stronach są $4$ atomy $\text{H}$ oraz $4$ atomy $\text{O}$ ($2 + 2 = 4$).'
```

```reveal
title: 'Zadanie 2 – Cztery równania na rozgrzewkę'
prompt: |
  Dobierz współczynniki stechiometryczne w czterech równaniach:
  - (a) $\text{Na} + \text{Cl}_2 \to \text{NaCl}$
  - (b) $\text{CO} + \text{O}_2 \to \text{CO}_2$
  - (c) $\text{Cu} + \text{O}_2 \to \text{CuO}$
  - (d) $\text{SO}_2 + \text{O}_2 \to \text{SO}_3$
hint: 'W przykładach (b) i (d) zrób najpierw parzystą liczbę atomów tlenu po obu stronach, stawiając $2$ przed produktem.'
steps:
  - label: 'Podpunkt (a) – synteza chlorku sodu'
    text: 'Chlor występuje po lewej jako $\text{Cl}_2$, więc wpisujemy $2$ przed $\text{NaCl}$, a następnie $2$ przed $\text{Na}$:'
    eq: '2\,\text{Na} + \text{Cl}_2 \longrightarrow 2\,\text{NaCl}'
    note: 'Sprawdzenie: $2\ \text{Na}$ i $2\ \text{Cl}$ po obu stronach.'
  - label: 'Podpunkt (b) – spalanie tlenku węgla(II)'
    text: 'Stawiamy $2$ przed $\text{CO}_2$ i $2$ przed $\text{CO}$, aby wyrównać węgiel oraz uzyskać po $4$ atomy tlenu:'
    eq: '2\,\text{CO} + \text{O}_2 \longrightarrow 2\,\text{CO}_2'
    note: 'Sprawdzenie: $2\ \text{C}$ oraz $2 + 2 = 4$ atomy $\text{O}$ po obu stronach.'
  - label: 'Podpunkt (c) – utlenianie miedzi'
    text: 'Para atomów tlenu w $\text{O}_2$ wymaga $2$ jednostek $\text{CuO}$, więc dopisujemy $2$ przed $\text{Cu}$:'
    eq: '2\,\text{Cu} + \text{O}_2 \longrightarrow 2\,\text{CuO}'
    note: 'Sprawdzenie: $2\ \text{Cu}$ i $2\ \text{O}$ po obu stronach.'
  - label: 'Podpunkt (d) – utlenianie tlenku siarki(IV)'
    text: 'W $\text{SO}_3$ są $3$ atomy tlenu (liczba nieparzysta), więc stawiamy $2$ przed $\text{SO}_3$ i $2$ przed $\text{SO}_2$:'
    eq: '2\,\text{SO}_2 + \text{O}_2 \longrightarrow 2\,\text{SO}_3'
    note: 'Sprawdzenie: $2\ \text{S}$ oraz $4 + 2 = 6$ atomów $\text{O}$ po obu stronach.'
result: 'Wszystkie cztery równania mają najmniejsze możliwe współczynniki całkowite i równe liczby atomów po obu stronach.'
```

```reveal
title: 'Zadanie 3 – Wyzwanie: spalanie propanu z butli turystycznej'
prompt: 'Zbilansuj równanie spalania całkowitego propanu: $\text{C}_3\text{H}_8 + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$.'
hint: 'Trzymaj się kolejności $\text{C} \to \text{H} \to \text{O}$! Najpierw wyrównaj $3$ atomy węgla, potem $8$ atomów wodoru, a na samym końcu policz łączną liczbę atomów tlenu po prawej stronie.'
steps:
  - label: 'Krok 1 – Szkielet równania'
    eq: '\text{C}_3\text{H}_8 + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}'
    op: 'Wyrównujemy węgiel – wpisujemy $3$ przed $\text{CO}_2$'
    why: 'W jednej cząsteczce propanu ($\text{C}_3\text{H}_8$) znajdują się $3$ atomy węgla.'
  - label: 'Krok 2 – Uzgodnienie węgla'
    eq: '\text{C}_3\text{H}_8 + \text{O}_2 \longrightarrow 3\,\text{CO}_2 + \text{H}_2\text{O}'
    op: 'Wyrównujemy wodór – wpisujemy $4$ przed $\text{H}_2\text{O}$'
    why: 'Po lewej jest $8$ atomów wodoru, a każda cząsteczka wody ma $2$ atomy $\text{H}$, więc potrzeba $8 : 2 = 4$ cząsteczki $\text{H}_2\text{O}$.'
  - label: 'Krok 3 – Uzgodnienie wodoru i podliczenie tlenu'
    eq: '\text{C}_3\text{H}_8 + \text{O}_2 \longrightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}'
    note: 'Po prawej stronie mamy łącznie $3 \cdot 2 = 6$ (w $3\,\text{CO}_2$) oraz $4 \cdot 1 = 4$ (w $4\,\text{H}_2\text{O}$), razem **$10$ atomów tlenu**.'
    op: 'Wyrównujemy tlen – dzielimy $10$ przez $2$ i wpisujemy $5$ przed $\text{O}_2$'
    why: 'Jedna cząsteczka $\text{O}_2$ ma $2$ atomy tlenu, więc $5$ cząsteczek $\text{O}_2$ daje dokładnie $10$ atomów tlenu.'
  - label: 'Krok 4 – Zbilansowane równanie'
    eq: '\text{C}_3\text{H}_8 + 5\,\text{O}_2 \longrightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}'
result: 'Sprawdzenie: po obu stronach znajdują się $3\ \text{C}$, $8\ \text{H}$ oraz $10\ \text{O}$.'
```

```reveal
title: 'Zadanie 4 – Wytop żelaza w wielkim piecu'
prompt: 'W hucie tlenek żelaza(III) reaguje z węglem, dając żelazo i tlenek węgla(IV): $\text{Fe}_2\text{O}_3 + \text{C} \to \text{Fe} + \text{CO}_2$. Dobierz współczynniki stechiometryczne.'
hint: 'Zacznij od tlenu: po lewej są $3$ atomy ($\text{Fe}_2\text{O}_3$), po prawej $2$ ($\text{CO}_2$). Wyrównaj oba do $6$, a potem bez trudu dobierz węgiel i żelazo!'
steps:
  - label: 'Krok 1 – Szkielet równania'
    eq: '\text{Fe}_2\text{O}_3 + \text{C} \longrightarrow \text{Fe} + \text{CO}_2'
    op: 'Wyrównujemy tlen do $6$ – wpisujemy $2$ przed $\text{Fe}_2\text{O}_3$ i $3$ przed $\text{CO}_2$'
    why: 'Najmniejsza wspólna wielokrotność $3$ i $2$ to $6$: po lewej otrzymujemy $2 \cdot 3 = 6$ atomów tlenu, a po prawej $3 \cdot 2 = 6$.'
  - label: 'Krok 2 – Uzgodnienie tlenu'
    eq: '2\,\text{Fe}_2\text{O}_3 + \text{C} \longrightarrow \text{Fe} + 3\,\text{CO}_2'
    op: 'Wyrównujemy węgiel – wpisujemy $3$ przed $\text{C}$'
    why: 'Po prawej stronie mamy teraz $3$ atomy węgla (w $3\,\text{CO}_2$), więc po lewej potrzebujemy $3$ atomów węgla.'
  - label: 'Krok 3 – Uzgodnienie węgla'
    eq: '2\,\text{Fe}_2\text{O}_3 + 3\,\text{C} \longrightarrow \text{Fe} + 3\,\text{CO}_2'
    op: 'Na końcu wyrównujemy żelazo – wpisujemy $4$ przed $\text{Fe}$'
    why: 'Po lewej są $2 \cdot 2 = 4$ atomy żelaza (w $2\,\text{Fe}_2\text{O}_3$), więc po prawej powstają $4$ atomy $\text{Fe}$.'
  - label: 'Krok 4 – Zbilansowane równanie'
    eq: '2\,\text{Fe}_2\text{O}_3 + 3\,\text{C} \longrightarrow 4\,\text{Fe} + 3\,\text{CO}_2'
result: 'Sprawdzenie: po obu stronach znajdują się $4\ \text{Fe}$, $6\ \text{O}$ oraz $3\ \text{C}$.'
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
