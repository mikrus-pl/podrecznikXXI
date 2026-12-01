---
title: "Równania reakcji i bilansowanie współczynników"
requirements: ["III.2"]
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

Zapiszmy reakcję powstawania wody z wodoru i tlenu za pomocą wzorów chemicznych, które znasz z poprzednich rozdziałów. Cząsteczka wodoru ma wzór $\text{H}_2$, cząsteczka tlenu $\text{O}_2$, a cząsteczka wody $\text{H}_2\text{O}$. Na pierwszy rzut oka kusi, żeby napisać po prostu:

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
task: '\text{H}_2 + \text{O}_2 \longrightarrow \text{H}_2\text{O}'
idea: 'Atomy w reakcji nie znikają ani nie powstają – tylko łączą się inaczej. Dlatego po obu stronach strzałki musi być tyle samo atomów każdego pierwiastka. Wyrównujemy je **współczynnikami**, które mnożą całą cząsteczkę; indeksów nie zmieniamy, bo $\text{H}_2\text{O}_2$ to już inna substancja.'
steps:
  - eq: '\text{H}_2 + \text{O}_2 \longrightarrow \text{H}_2\text{O}'
    op: 'Wyrównujemy tlen – wpisujemy $2$ przed $\text{H}_2\text{O}$'
    why: 'Po lewej są $2$ atomy tlenu (cząsteczka $\text{O}_2$), a po prawej tylko $1$. Drugi atom tlenu nie zniknął – trafia do drugiej cząsteczki wody, więc bierzemy $2$ całe cząsteczki $\text{H}_2\text{O}$.'
  - eq: '\text{H}_2 + \text{O}_2 \longrightarrow 2\,\text{H}_2\text{O}'
    op: 'Wyrównujemy wodór – wpisujemy $2$ przed $\text{H}_2$'
    why: 'Tlen już się zgadza ($2 = 2$), ale dwie cząsteczki wody mają $2 \cdot 2 = 4$ atomy wodoru. Po lewej potrzeba więc dwóch cząsteczek $\text{H}_2$.'
final: '2\,\text{H}_2 + \text{O}_2 \longrightarrow 2\,\text{H}_2\text{O}'
result: 'Sprawdzenie: obie strony mają po $4$ atomy $\text{H}$ i $2$ atomy $\text{O}$.'
```

```derivation
title: 'Poziom 2 – Synteza amoniaku'
task: '\text{N}_2 + \text{H}_2 \longrightarrow \text{NH}_3'
idea: 'Liczymy atomy każdego pierwiastka po obu stronach i wyrównujemy je współczynnikami – najpierw azot, potem wodór. Azot i wodór tworzą cząsteczki dwuatomowe ($\text{N}_2$, $\text{H}_2$), więc po lewej ich atomy zawsze przychodzą parami.'
steps:
  - eq: '\text{N}_2 + \text{H}_2 \longrightarrow \text{NH}_3'
    op: 'Wyrównujemy azot – wpisujemy $2$ przed $\text{NH}_3$'
    why: 'Cząsteczka $\text{N}_2$ wnosi $2$ atomy azotu, a cząsteczka amoniaku zawiera tylko $1$. Oba atomy azotu muszą się gdzieś znaleźć – w dwóch cząsteczkach $\text{NH}_3$.'
  - eq: '\text{N}_2 + \text{H}_2 \longrightarrow 2\,\text{NH}_3'
    op: 'Wyrównujemy wodór – wpisujemy $3$ przed $\text{H}_2$'
    why: 'Dwie cząsteczki amoniaku mają $2 \cdot 3 = 6$ atomów wodoru. W $\text{H}_2$ atomy wodoru przychodzą parami, więc potrzeba $6 : 2 = 3$ cząsteczek $\text{H}_2$.'
final: '\text{N}_2 + 3\,\text{H}_2 \longrightarrow 2\,\text{NH}_3'
result: 'Sprawdzenie: obie strony mają po $2$ atomy $\text{N}$ i $6$ atomów $\text{H}$.'
```

```derivation
title: 'Poziom 3 – Spalanie magnezu'
task: '\text{Mg} + \text{O}_2 \longrightarrow \text{MgO}'
idea: 'Tlen jest cząsteczką dwuatomową ($\text{O}_2$), a w tlenku magnezu na jeden atom magnezu przypada jeden atom tlenu. Najpierw wyrównujemy tlen, a metal – zapisany pojedynczym symbolem – na końcu, bo współczynnik przed nim nie zmienia liczby innych atomów.'
steps:
  - eq: '\text{Mg} + \text{O}_2 \longrightarrow \text{MgO}'
    op: 'Wyrównujemy tlen – wpisujemy $2$ przed $\text{MgO}$'
    why: 'Cząsteczka $\text{O}_2$ wnosi $2$ atomy tlenu, a jednostka $\text{MgO}$ ma tylko $1$. Każdy z dwóch atomów tlenu połączy się z innym atomem magnezu – powstaną $2$ jednostki $\text{MgO}$.'
  - eq: '\text{Mg} + \text{O}_2 \longrightarrow 2\,\text{MgO}'
    op: 'Wyrównujemy magnez – wpisujemy $2$ przed $\text{Mg}$'
    why: 'Tlen się zgadza ($2 = 2$), ale po prawej są teraz $2$ atomy magnezu. Magnez stoi po lewej sam, więc współczynnik przed nim nie psuje bilansu tlenu.'
final: '2\,\text{Mg} + \text{O}_2 \longrightarrow 2\,\text{MgO}'
result: 'Sprawdzenie: obie strony mają po $2$ atomy $\text{Mg}$ i $2$ atomy $\text{O}$.'
```

```derivation
title: 'Poziom 4 – Trik z liczbą parzystą i nieparzystą (tlenek glinu)'
task: '\text{Al} + \text{O}_2 \longrightarrow \text{Al}_2\text{O}_3'
idea: 'Tlen po lewej przychodzi parami ($\text{O}_2$), a po prawej trójkami ($\text{Al}_2\text{O}_3$). Liczba atomów tlenu musi się więc dać złożyć i z par, i z trójek – najmniejsza taka liczba to $6$. Glin, zapisany pojedynczym symbolem, wyrównujemy na końcu.'
steps:
  - eq: '\text{Al} + \text{O}_2 \longrightarrow \text{Al}_2\text{O}_3'
    op: 'Wyrównujemy tlen do $6$ – wpisujemy $3$ przed $\text{O}_2$ i $2$ przed $\text{Al}_2\text{O}_3$'
    why: '$3$ cząsteczki $\text{O}_2$ to $3 \cdot 2 = 6$ atomów tlenu, a $2$ jednostki $\text{Al}_2\text{O}_3$ to $2 \cdot 3 = 6$. Żadnej mniejszej liczby nie da się podzielić i na pary, i na trójki.'
  - eq: '\text{Al} + 3\,\text{O}_2 \longrightarrow 2\,\text{Al}_2\text{O}_3'
    op: 'Wyrównujemy glin – wpisujemy $4$ przed $\text{Al}$'
    why: 'Współczynnik $2$ mnoży całą jednostkę $\text{Al}_2\text{O}_3$, także glin: $2 \cdot 2 = 4$ atomy. Glin stoi po lewej sam, więc dopisanie $4$ nie zmienia liczby atomów tlenu.'
final: '4\,\text{Al} + 3\,\text{O}_2 \longrightarrow 2\,\text{Al}_2\text{O}_3'
result: 'Sprawdzenie: obie strony mają po $4$ atomy $\text{Al}$ i $6$ atomów $\text{O}$.'
```

```derivation
title: 'Poziom 5 – Ta sama sztuczka dla chlorku żelaza(III)'
task: '\text{Fe} + \text{Cl}_2 \longrightarrow \text{FeCl}_3'
idea: 'Jak przy tlenku glinu: chlor po lewej przychodzi parami ($\text{Cl}_2$), a po prawej trójkami ($\text{FeCl}_3$), więc celujemy w $6$ atomów chloru. Żelazo – pojedynczy symbol – wyrównujemy na końcu.'
steps:
  - eq: '\text{Fe} + \text{Cl}_2 \longrightarrow \text{FeCl}_3'
    op: 'Wyrównujemy chlor do $6$ – wpisujemy $3$ przed $\text{Cl}_2$ i $2$ przed $\text{FeCl}_3$'
    why: '$3$ pary to $3 \cdot 2 = 6$ atomów chloru, a $2$ trójki to $2 \cdot 3 = 6$ – po obu stronach tyle samo.'
  - eq: '\text{Fe} + 3\,\text{Cl}_2 \longrightarrow 2\,\text{FeCl}_3'
    op: 'Wyrównujemy żelazo – wpisujemy $2$ przed $\text{Fe}$'
    why: 'Dwie jednostki $\text{FeCl}_3$ zawierają $2$ atomy żelaza. Żelazo stoi po lewej samo, więc współczynnik przed nim nie psuje bilansu chloru.'
final: '2\,\text{Fe} + 3\,\text{Cl}_2 \longrightarrow 2\,\text{FeCl}_3'
result: 'Sprawdzenie: obie strony mają po $2$ atomy $\text{Fe}$ i $6$ atomów $\text{Cl}$.'
```

```derivation
title: 'Poziom 6 – Spalanie metanu (pierwiastek w dwóch produktach!)'
task: '\text{CH}_4 + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}'
idea: 'Złota kolejność przy spalaniu: **najpierw $\text{C}$, potem $\text{H}$, a $\text{O}_2$ na końcu**. Tlen trafia po prawej do dwóch produktów naraz ($\text{CO}_2$ i $\text{H}_2\text{O}$), a po lewej jest tylko w $\text{O}_2$ – dobieramy go więc dopiero wtedy, gdy wiadomo, ile atomów tlenu potrzebują oba produkty.'
steps:
  - eq: '\text{CH}_4 + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}'
    op: 'Wyrównujemy wodór – wpisujemy $2$ przed $\text{H}_2\text{O}$'
    why: 'Węgiel już się zgadza ($1$ atom po każdej stronie). Metan ma $4$ atomy wodoru, a cząsteczka wody – $2$, więc potrzeba $4 : 2 = 2$ cząsteczek $\text{H}_2\text{O}$.'
  - eq: '\text{CH}_4 + \text{O}_2 \longrightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}'
    op: 'Wyrównujemy tlen – wpisujemy $2$ przed $\text{O}_2$'
    why: 'Po prawej są teraz $2$ atomy tlenu w $\text{CO}_2$ i $2 \cdot 1 = 2$ w dwóch cząsteczkach wody – razem $4$. Każda cząsteczka $\text{O}_2$ wnosi $2$ atomy, więc potrzeba $4 : 2 = 2$ cząsteczek.'
final: '\text{CH}_4 + 2\,\text{O}_2 \longrightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}'
result: 'Sprawdzenie: obie strony mają po $1$ atomie $\text{C}$, $4$ atomy $\text{H}$ i $4$ atomy $\text{O}$.'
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
idea: 'Atomy nie znikają, więc po obu stronach musi być tyle samo atomów wodoru i tlenu. Po lewej tlen występuje zawsze parami (w $\text{H}_2\text{O}_2$), więc po prawej też musi go być parzyście – zaczynamy od wyrównania tej parzystości.'
steps:
  - eq: '\text{H}_2\text{O}_2 \longrightarrow \text{H}_2\text{O} + \text{O}_2'
    op: 'Wpisujemy $2$ przed $\text{H}_2\text{O}$'
    why: 'Po prawej jest $1 + 2 = 3$ atomy tlenu – liczba nieparzysta, a każda cząsteczka $\text{H}_2\text{O}_2$ wnosi parę. Dwie cząsteczki wody dają $2 + 2 = 4$ atomy tlenu po prawej.'
  - eq: '\text{H}_2\text{O}_2 \longrightarrow 2\,\text{H}_2\text{O} + \text{O}_2'
    op: 'Wpisujemy $2$ przed $\text{H}_2\text{O}_2$'
    why: 'Po prawej są teraz $4$ atomy wodoru i $4$ atomy tlenu. Dwie cząsteczki $\text{H}_2\text{O}_2$ dają po lewej dokładnie tyle samo – oba pierwiastki wyrównują się naraz.'
final: '2\,\text{H}_2\text{O}_2 \longrightarrow 2\,\text{H}_2\text{O} + \text{O}_2'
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
idea: 'W każdym równaniu atomy przed i po reakcji są te same, tylko inaczej połączone – liczymy je po obu stronach i wyrównujemy współczynnikami, nigdy indeksami. We wszystkich czterech po lewej stoi cząsteczka dwuatomowa ($\text{Cl}_2$ albo $\text{O}_2$), która wnosi parę atomów.'
parts:
  - label: '(a) synteza chlorku sodu'
    task: '\text{Na} + \text{Cl}_2 \longrightarrow \text{NaCl}'
    idea: 'Chlor przychodzi parą ($\text{Cl}_2$), a w $\text{NaCl}$ jest jeden atom chloru – para wystarcza na dwie jednostki $\text{NaCl}$.'
    steps:
      - eq: '\text{Na} + \text{Cl}_2 \longrightarrow 2\,\text{NaCl}'
        op: 'Wpisujemy $2$ przed $\text{Na}$'
        why: 'Dwie jednostki $\text{NaCl}$ zawierają $2$ atomy sodu.'
    final: '2\,\text{Na} + \text{Cl}_2 \longrightarrow 2\,\text{NaCl}'
  - label: '(b) spalanie tlenku węgla(II)'
    task: '\text{CO} + \text{O}_2 \longrightarrow \text{CO}_2'
    idea: 'Każda cząsteczka $\text{CO}$ potrzebuje do $\text{CO}_2$ tylko jednego atomu tlenu, a $\text{O}_2$ wnosi dwa – jedna cząsteczka tlenu wystarcza na dwie cząsteczki $\text{CO}$.'
    steps:
      - eq: '\text{CO} + \text{O}_2 \longrightarrow 2\,\text{CO}_2'
        op: 'Wpisujemy $2$ przed $\text{CO}$'
        why: 'Dwie cząsteczki $\text{CO}_2$ mają $2$ atomy węgla i $4$ atomy tlenu. Dwie cząsteczki $\text{CO}$ dają $2$ atomy węgla, a razem z $\text{O}_2$ – $2 + 2 = 4$ atomy tlenu.'
    final: '2\,\text{CO} + \text{O}_2 \longrightarrow 2\,\text{CO}_2'
  - label: '(c) utlenianie miedzi'
    task: '\text{Cu} + \text{O}_2 \longrightarrow \text{CuO}'
    idea: 'Para atomów tlenu z $\text{O}_2$ wystarcza na dwie jednostki $\text{CuO}$ – każda ma jeden atom tlenu.'
    steps:
      - eq: '\text{Cu} + \text{O}_2 \longrightarrow 2\,\text{CuO}'
        op: 'Wpisujemy $2$ przed $\text{Cu}$'
        why: 'Dwie jednostki $\text{CuO}$ zawierają $2$ atomy miedzi.'
    final: '2\,\text{Cu} + \text{O}_2 \longrightarrow 2\,\text{CuO}'
  - label: '(d) utlenianie tlenku siarki(IV)'
    task: '\text{SO}_2 + \text{O}_2 \longrightarrow \text{SO}_3'
    idea: 'W $\text{SO}_3$ są $3$ atomy tlenu – liczba nieparzysta. Podwajamy $\text{SO}_3$, żeby tlenu po prawej było parzyście, a potem dobieramy siarkę.'
    steps:
      - eq: '\text{SO}_2 + \text{O}_2 \longrightarrow 2\,\text{SO}_3'
        op: 'Wpisujemy $2$ przed $\text{SO}_2$'
        why: 'Dwie cząsteczki $\text{SO}_3$ mają $2$ atomy siarki i $6$ atomów tlenu. Dwie cząsteczki $\text{SO}_2$ dają $2$ atomy siarki i $4$ atomy tlenu, a brakujące $2$ wnosi $\text{O}_2$.'
    final: '2\,\text{SO}_2 + \text{O}_2 \longrightarrow 2\,\text{SO}_3'
result: 'Sprawdzenie (po obu stronach): (a) $2\ \text{Na}$ i $2\ \text{Cl}$; (b) $2\ \text{C}$ i $2 + 2 = 4$ atomy $\text{O}$; (c) $2\ \text{Cu}$ i $2\ \text{O}$; (d) $2\ \text{S}$ i $4 + 2 = 6$ atomów $\text{O}$.'
```

```reveal
title: 'Zadanie 3 – Wyzwanie: spalanie propanu z butli turystycznej'
prompt: 'Zbilansuj równanie spalania całkowitego propanu: $\text{C}_3\text{H}_8 + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$.'
hint: 'Trzymaj się kolejności $\text{C} \to \text{H} \to \text{O}$! Najpierw wyrównaj $3$ atomy węgla, potem $8$ atomów wodoru, a na samym końcu policz łączną liczbę atomów tlenu po prawej stronie.'
idea: 'Kolejność $\text{C} \to \text{H} \to \text{O}$, jak przy metanie. Każdy atom węgla z propanu trafia do osobnej cząsteczki $\text{CO}_2$, a atomy wodoru łączą się parami w wodę. Tlen jest po prawej w obu produktach, więc dobieramy go na końcu.'
steps:
  - eq: '\text{C}_3\text{H}_8 + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}'
    op: 'Wyrównujemy węgiel – wpisujemy $3$ przed $\text{CO}_2$'
    why: 'Cząsteczka propanu ma $3$ atomy węgla, a każda cząsteczka $\text{CO}_2$ – jeden.'
  - eq: '\text{C}_3\text{H}_8 + \text{O}_2 \longrightarrow 3\,\text{CO}_2 + \text{H}_2\text{O}'
    op: 'Wyrównujemy wodór – wpisujemy $4$ przed $\text{H}_2\text{O}$'
    why: 'Po lewej jest $8$ atomów wodoru, a każda cząsteczka wody ma $2$, więc potrzeba $8 : 2 = 4$ cząsteczek $\text{H}_2\text{O}$.'
  - eq: '\text{C}_3\text{H}_8 + \text{O}_2 \longrightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}'
    op: 'Liczymy atomy tlenu po prawej'
    why: 'Tlen jest w obu produktach: po $2$ atomy w każdej z $3$ cząsteczek $\text{CO}_2$ i po $1$ w każdej z $4$ cząsteczek wody.'
  - eq: '3 \cdot 2 + 4 \cdot 1 = 10'
    op: 'Wpisujemy $5$ przed $\text{O}_2$'
    why: 'Cząsteczka $\text{O}_2$ wnosi $2$ atomy tlenu, więc na $10$ atomów potrzeba $10 : 2 = 5$ cząsteczek.'
final: '\text{C}_3\text{H}_8 + 5\,\text{O}_2 \longrightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}'
result: 'Sprawdzenie: po obu stronach znajdują się $3\ \text{C}$, $8\ \text{H}$ oraz $10\ \text{O}$.'
```

```reveal
title: 'Zadanie 4 – Wytop żelaza w wielkim piecu'
prompt: 'W hucie tlenek żelaza(III) reaguje z węglem, dając żelazo i tlenek węgla(IV): $\text{Fe}_2\text{O}_3 + \text{C} \to \text{Fe} + \text{CO}_2$. Dobierz współczynniki stechiometryczne.'
hint: 'Zacznij od tlenu: po lewej są $3$ atomy ($\text{Fe}_2\text{O}_3$), po prawej $2$ ($\text{CO}_2$). Wyrównaj oba do $6$, a potem bez trudu dobierz węgiel i żelazo!'
idea: 'Atomy tlenu przechodzą od żelaza do węgla, ale ich liczba się nie zmienia. Tlen przychodzi po lewej trójkami ($\text{Fe}_2\text{O}_3$), a po prawej parami ($\text{CO}_2$), więc celujemy w $6$ atomów. Węgiel i żelazo stoją potem samotnie ($\text{C}$, $\text{Fe}$) – dobieramy je bez psucia tlenu.'
steps:
  - eq: '\text{Fe}_2\text{O}_3 + \text{C} \longrightarrow \text{Fe} + \text{CO}_2'
    op: 'Wyrównujemy tlen do $6$ – wpisujemy $2$ przed $\text{Fe}_2\text{O}_3$ i $3$ przed $\text{CO}_2$'
    why: '$6$ to najmniejsza liczba podzielna i przez $3$, i przez $2$: po lewej $2 \cdot 3 = 6$ atomów tlenu, po prawej $3 \cdot 2 = 6$.'
  - eq: '2\,\text{Fe}_2\text{O}_3 + \text{C} \longrightarrow \text{Fe} + 3\,\text{CO}_2'
    op: 'Wyrównujemy węgiel – wpisujemy $3$ przed $\text{C}$'
    why: 'Trzy cząsteczki $\text{CO}_2$ zawierają $3$ atomy węgla – każdy pochodzi z jednego atomu $\text{C}$ po lewej.'
  - eq: '2\,\text{Fe}_2\text{O}_3 + 3\,\text{C} \longrightarrow \text{Fe} + 3\,\text{CO}_2'
    op: 'Wyrównujemy żelazo – wpisujemy $4$ przed $\text{Fe}$'
    why: 'W $2$ jednostkach $\text{Fe}_2\text{O}_3$ są $2 \cdot 2 = 4$ atomy żelaza. Po oddaniu tlenu wszystkie zostają jako metal.'
final: '2\,\text{Fe}_2\text{O}_3 + 3\,\text{C} \longrightarrow 4\,\text{Fe} + 3\,\text{CO}_2'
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
