---
title: 'Dwie niewiadome i prosty sposób podstawiania'
requirements: ["kl7-8.2.12", "kl7-8.5.1.c", "kl7-8.5.1.d"]
minutes: 45
status: szkic
goals:
  - 'zapiszesz treść zadania z dwiema szukanymi wielkościami za pomocą dwóch prostych równań z niewiadomymi x i y,'
  - 'sprowadzisz dwa równania do jednego równania pierwszego stopnia za pomocą podstawiania,'
  - 'dostrzeżesz wspólną budowę matematyczną pozornie różnych zadań (bilety, monety, zwierzęta w zagrodzie),'
  - 'postawisz dodatkowe pytania wynikające z otrzymanego rozwiązania.'
keywords: [dwie niewiadome, metoda podstawiania, dwa równania, podobieństwo metod, sprawdzanie rozwiązania]
---

## Kiedy dwie litery są prostsze niż jedna?

Spójrz na taką zagadkę:

> Suma dwóch liczb wynosi $30$, a druga liczba jest o $3$ większa od podwojonej pierwszej liczby. Jakie to liczby?

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Dwa równania → jedno'
caption: 'Wyrażenie wyznaczone z jednego równania wjeżdża – w nawiasie – w miejsce litery w drugim. Klikaj „dalej”.'
height: 470
params: { tryb: etapy, rownanie: liczby }
controls:
  - id: rownanie
    label: Przykład
    type: choice
    options:
      - { value: liczby, label: 'dwie liczby (suma 30)' }
      - { value: bilety, label: 'bilety do kina' }
      - { value: kury, label: 'kury i króliki' }
steps:
  - title: Dwa zdania – dwa równania
    text: 'Suma liczb to $30$: $x + y = 30$. Druga liczba to podwojona pierwsza i jeszcze $3$: $y = 2x + 3$.'
    state: { rownanie: liczby, etap: 0 }
  - title: Podstawiamy
    text: 'Drugie równanie mówi, czym jest $y$. Wstawiamy $(2x + 3)$ w miejsce $y$ – w nawiasie.'
    state: { rownanie: liczby, etap: 1 }
  - title: Jedno równanie z jedną niewiadomą
    text: '$x + 2x = 3x$, a $3$ zostaje: $3x + 3 = 30$.'
    state: { rownanie: liczby, etap: 2 }
  - title: Rozwiązujemy
    text: 'Odejmujemy $3$: $3x = 27$.'
    state: { rownanie: liczby, etap: 3 }
  - title: Pierwsza niewiadoma
    text: 'Dzielimy przez $3$: $x = 9$.'
    state: { rownanie: liczby, etap: 4 }
  - title: Druga niewiadoma
    text: 'Wracamy do $y = 2x + 3$: $y = 2 \cdot 9 + 3 = 21$.'
    state: { rownanie: liczby, etap: 5 }
  - title: Oba warunki
    text: 'Sprawdzamy **oba** równania: $9 + 21 = 30$ i $2 \cdot 9 + 3 = 21$.'
    state: { rownanie: liczby, etap: 6 }
  - title: Ten sam schemat w kinie
    text: 'Z $x + y = 24$ mamy $y = 24 - x$ i wstawiamy $(24 - x)$ do równania kwoty. Dalej odsłonisz przyciskiem „dalej”.'
    state: { rownanie: bilety, etap: 2 }
parts:
  - id: etap
    name: Etap
    text: 'Co robimy w tym kroku.'
  - id: zapis
    name: Zapis
    text: 'Klamra łączy dwa równania, które muszą być spełnione jednocześnie.'
  - id: ruchy
    name: Dalej i wstecz
    text: 'Przejdź do następnego wiersza albo wróć do poprzedniego.'
```

Zamiast od razu główkować, jak zapisać obie liczby jedną literą, możesz zrobić coś zupełnie naturalnego: nazwij pierwszą liczbę **$x$**, a drugą **$y$**! Wtedy każde zdanie z treści zamienia się w osobne, krystalicznie czytelne równanie:

$$
x + y = 30 \qquad \text{oraz} \qquad y = 2x + 3
$$

I co teraz? Drugie równanie mówi Ci wprost, czym jest $y$: to dokładnie **$2x + 3$**. Wstawiamy to wyrażenie (w nawiasie!) za $y$ do pierwszego równania i rozwiązujemy krok po kroku:

```derivation
title: 'Rozwiązanie zagadki o dwóch liczbach metodą podstawiania'
task: 'x + y = 30 \qquad \text{oraz} \qquad y = 2x + 3'
idea: 'Drugie równanie mówi wprost, czym jest $y$: to $2x + 3$. Wstawiamy to wyrażenie (w nawiasie!) za $y$ do pierwszego równania – zostaje jedno równanie z jedną niewiadomą, które rozwiązujemy jak na wadze szalkowej.'
steps:
  - eq: 'x + y = 30'
    op: 'Wstawiamy $(2x + 3)$ w miejsce $y$'
    why: 'Skoro $y$ i $2x + 3$ to ta sama liczba, możemy jedno zastąpić drugim – równość się nie zmieni. Nawias pilnuje, żeby wstawić całe wyrażenie.'
  - eq: 'x + (2x + 3) = 30'
    op: 'Opuszczamy nawias i łączymy wyrazy z $x$'
    why: 'Przed nawiasem stoi plus, więc znaki zostają bez zmian. Jeden $x$ i dwa $x$ to razem $3x$.'
  - eq: '3x + 3 = 30'
    op: 'Odejmujemy $3$ od obu stron równania ($\mid -3$)'
    why: 'Jak na wadze szalkowej: zdejmujemy po $3$ z obu szalek – równowaga zostaje, a po lewej zostaje samo $3x$.'
  - eq: '3x = 27'
    op: 'Dzielimy obie strony przez $3$ ($\mid :3$)'
    why: 'Trzy jednakowe $x$ dają razem $27$, więc jedno $x$ to trzy razy mniej.'
  - eq: 'x = 9'
    op: 'Wracamy do wzoru $y = 2x + 3$ i wstawiamy $x = 9$'
    why: 'Wzór na $y$ zależy tylko od $x$, a $x$ już znamy.'
  - eq: 'y = 2 \cdot 9 + 3 = 21'
    note: 'Sprawdzenie obu warunków: suma $9 + 21 = 30$ (zgadza się!), a podwojona pierwsza liczba powiększona o $3$ to $2 \cdot 9 + 3 = 21$ (zgadza się!).'
final: 'x = 9, \quad y = 21'
result: 'Szukane liczby to **$9$** oraz **$21$**.'
```

```callout
kind: definicja
title: 'Sprowadzanie dwóch równań do jednego (metoda podstawiania)'
text: |-
  Gdy zadanie opisuje dwie niewiadome $x$ i $y$ za pomocą dwóch prostych równań:
  1. Z prostszego równania **wyznacz jedną niewiadomą** (np. $y = \dots$), jeśli nie jest jeszcze wyznaczona.
  2. **Podstaw** to wyrażenie (najlepiej w nawiasie!) w miejsce tej litery do drugiego równania.
  3. Rozwiąż otrzymane **jedno równanie** pierwszego stopnia z jedną niewiadomą.
  4. Wróć do wzoru z kroku 1 i oblicz drugą niewiadomą.
```

## Przykład 1: wycieczka klasowa do kina

Klasa VII wybrała się do kina. Kupiono razem **$24$ bilety** – część normalnych po $28\ \text{zł}$ (dla opiekunów) i część ulgowych po $20\ \text{zł}$ (dla uczniów). Łączny rachunek wyniósł **$512\ \text{zł}$**. Ile kupiono biletów normalnych, a ile ulgowych?

Przejdź krok po kroku przez rozwiązanie za pomocą dwóch liter!

```derivation
title: 'Przykład 1 – Wycieczka do kina metodą podstawiania'
intro: 'Niech $x$ oznacza liczbę biletów normalnych (po $28\ \text{zł}$), a $y$ – liczbę biletów ulgowych (po $20\ \text{zł}$). Łącznie kupiono $24$ bilety za sumę $512\ \text{zł}$.'
task: 'x + y = 24 \qquad \text{oraz} \qquad 28x + 20y = 512'
idea: 'Pierwsze równanie liczy bilety, drugie – złotówki. Z prostszego wyznaczamy $y$, wstawiamy je (w nawiasie!) do równania kwoty i rozwiązujemy jedno równanie z niewiadomą $x$.'
steps:
  - eq: 'x + y = 24'
    op: 'Wyznaczamy $y$: odejmujemy $x$ od obu stron'
    why: 'Biletów ulgowych jest tyle, ile wszystkich biletów bez normalnych. Odejmujemy to samo od obu stron, więc równość zostaje. Wyznaczenie $y$ bez współczynnika nie wymaga żadnego dzielenia.'
  - eq: 'y = 24 - x'
    op: 'Podstawiamy $(24 - x)$ w miejsce $y$ do równania kwoty'
    why: 'Zamiast dwóch niewiadomych dostajemy jedno równanie z samą literą $x$. Nawias jest konieczny: po $20\ \text{zł}$ kosztuje każdy z $24 - x$ biletów ulgowych.'
  - eq: '28x + 20(24 - x) = 512'
    op: 'Mnożymy $20$ przez każdy wyraz w nawiasie ($20 \cdot 24 = 480$ i $20 \cdot (-x) = -20x$)'
    why: 'Rozdzielność mnożenia: czynnik przed nawiasem mnoży każdy wyraz w środku. Bez tego nie połączymy wyrazów z $x$.'
  - eq: '28x + 480 - 20x = 512'
    op: 'Redukujemy wyrazy z $x$ ($28x - 20x = 8x$)'
    why: 'Bilet normalny kosztuje o $28 - 20 = 8\ \text{zł}$ więcej niż ulgowy – stąd $8x$.'
  - eq: '8x + 480 = 512'
    op: 'Odejmujemy $480$ od obu stron ($\mid -480$)'
    why: 'Zdejmujemy z obu szalek po $480$ – tyle kosztowałyby same bilety ulgowe. Zostaje dopłata za bilety normalne: $512 - 480 = 32$.'
  - eq: '8x = 32'
    op: 'Dzielimy obie strony przez $8$ ($\mid :8$)'
    why: 'Każdy bilet normalny to $8\ \text{zł}$ dopłaty, więc dopłata $32\ \text{zł}$ odpowiada $32 : 8$ takim biletom.'
  - eq: 'x = 4'
    op: 'Wracamy do wzoru $y = 24 - x$ i obliczamy $y$'
  - eq: 'y = 24 - 4 = 20'
    note: 'Sprawdzenie: $4 + 20 = 24$ bilety; koszt normalnych to $4 \cdot 28 = 112\ \text{zł}$, a ulgowych $20 \cdot 20 = 400\ \text{zł}$, razem $112 + 400 = 512\ \text{zł}$!'
final: 'x = 4, \quad y = 20'
result: 'Kupiono **$4$ bilety normalne** i **$20$ biletów ulgowych**.'
```

```callout
kind: wskazowka
title: 'Zawsze wstawiaj wyrażenie w nawiasie!'
text: |-
  Kiedy podstawiasz $y = 24 - x$ do równania $28x + 20y = 512$, zapisz koniecznie $20(24 - x)$, a nie $20 \cdot 24 - x$. Bez nawiasu pomnożysz przez $20$ tylko pierwszą liczbę, a zapomnisz o $-x$!
```

## Jedna strategia, wiele różnych historii

Zobaczmy jeszcze jedno klasyczne zadanie:

> W zagrodzie są kury i króliki. Łącznie mają **$18$ głów** i **$50$ nóg**. Ile w zagrodzie jest kur, a ile królików?

```derivation
title: 'Przykład 2 – Kury i króliki w zagrodzie'
intro: 'Oznaczmy: $k$ – liczba kur (każda ma $2$ nogi), $r$ – liczba królików (każdy ma $4$ nogi).'
task: 'k + r = 18 \qquad \text{oraz} \qquad 2k + 4r = 50'
idea: 'Pierwsze równanie liczy głowy, drugie – nogi. Z równania głów wyznaczamy $k$, wstawiamy je (w nawiasie) do równania nóg i rozwiązujemy jedno równanie z niewiadomą $r$.'
steps:
  - eq: 'k + r = 18'
    op: 'Wyznaczamy $k$: odejmujemy $r$ od obu stron'
    why: 'Kur jest tyle, ile wszystkich zwierząt bez królików. Odejmujemy to samo od obu stron, więc równość zostaje.'
  - eq: 'k = 18 - r'
    op: 'Podstawiamy $(18 - r)$ w miejsce $k$ do równania nóg'
    why: 'Pozbywamy się litery $k$ i dostajemy jedno równanie z niewiadomą $r$. Nawias jest konieczny: po $2$ nogi ma każda z $18 - r$ kur.'
  - eq: '2(18 - r) + 4r = 50'
    op: 'Wymnażamy nawias przez $2$'
    why: 'Rozdzielność mnożenia – mnożymy oba wyrazy w środku: $2 \cdot 18 = 36$ oraz $2 \cdot (-r) = -2r$.'
  - eq: '36 - 2r + 4r = 50'
    op: 'Łączymy wyrazy z $r$ ($-2r + 4r = 2r$)'
    why: 'Gdyby wszystkie $18$ zwierząt były kurami, miałyby $36$ nóg. Każdy królik ma o $2$ nogi więcej niż kura – stąd $2r$.'
  - eq: '36 + 2r = 50'
    op: 'Odejmujemy $36$ od obu stron ($\mid -36$)'
    why: 'Zdejmujemy po $36$ z obu szalek – zostają same „dodatkowe” nogi królików: $50 - 36 = 14$.'
  - eq: '2r = 14'
    op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
    why: 'Każdy królik dokłada $2$ nogi, więc $14$ dodatkowych nóg to $14 : 2$ królików.'
  - eq: 'r = 7'
    op: 'Wracamy do $k = 18 - r$, aby policzyć liczbę kur'
    why: 'Znamy liczbę królików, więc reszta z $18$ zwierząt to kury.'
  - eq: 'k = 18 - 7 = 11'
    note: 'Sprawdzenie: $11 + 7 = 18$ głów; kury mają $11 \cdot 2 = 22$ nogi, a króliki $7 \cdot 4 = 28$ nóg – razem $22 + 28 = 50$ nóg!'
final: 'k = 11, \quad r = 7'
result: 'W zagrodzie jest **$11$ kur** i **$7$ królików**.'
```

Zatrzymaj się na chwilę i porównaj zadanie o biletach do kina, zadanie o kurach i królikach oraz popularne zadanie o monetach dwuzłotowych i pięciozłotowych!

| kontekst z życia | pierwsze równanie (liczba sztuk) | drugie równanie (łączna wartość) |
|---|---|---|
| bilety normalne i ulgowe | $x + y = 24$ | $28x + 20y = 512$ |
| kury i króliki | $k + r = 18$ | $2k + 4r = 50$ |
| monety $2\ \text{zł}$ i $5\ \text{zł}$ | $x + y = 15$ | $2x + 5y = 54$ |

Widzisz to? Choć opowieści wydają się zupełnie różne, pod spodem kryje się **dokładnie ta sama konstrukcja matematyczna**! Gdy nauczysz się rozwiązywać jeden taki problem, potrafisz od razu rozwiązać dziesiątki podobnych – w finansach, fizyce i codziennych zakupach.

## Stawianie dodatkowych pytań po rozwiązaniu

Dobry matematyk nie zamyka zeszytu w sekundzie, gdy zapisze $x = 4$ i $y = 20$. Warto zadać sobie jeszcze dwa pytania, które pogłębiają rozumienie sytuacji!

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Zamiana biletów: każdy normalny to +8 zł'
caption: 'Przesuwaj suwak: ile biletów normalnych? Reszta z 24 to ulgowe. Trójkąt pokazuje kwotę na osi, kreski stoją co 8 zł.'
height: 460
params: { tryb: zadanie, zadanie: bilety }
controls:
  - { id: normalne, label: 'Bilety normalne x', type: slider, min: 0, max: 24, step: 1, value: 0 }
steps:
  - title: Same ulgowe
    text: '$24 \cdot 20 = 480\ \text{zł}$ – najmniejsza możliwa kwota.'
    state: { normalne: 0 }
  - title: Jedna zamiana
    text: 'Jeden bilet ulgowy zamieniamy na normalny: kwota rośnie o $28 - 20 = 8\ \text{zł}$.'
    state: { normalne: 1 }
  - title: Dwie zamiany
    text: '$480 + 2 \cdot 8 = 496\ \text{zł}$. Każda możliwa kwota to $480$ i jakaś wielokrotność $8$.'
    state: { normalne: 2 }
  - title: Tyle zapłacono
    text: '$480 + 4 \cdot 8 = 512\ \text{zł}$. To samo dzielenie $32 : 8 = 4$ było w równaniu $8x = 32$.'
    state: { normalne: 4 }
  - title: Same normalne
    text: '$24 \cdot 28 = 672\ \text{zł}$ – największa kwota. Kwota $515\ \text{zł}$ nie trafia w żadną kreskę.'
    state: { normalne: 24 }
parts:
  - id: bilety
    name: Bilety
    text: 'Zawsze $24$ sztuki: $x$ normalnych i $y = 24 - x$ ulgowych.'
  - id: kwota
    name: Kwota
    text: 'Rachunek $28x + 20y$ – jedna niewiadoma wystarczy, bo $y$ zależy od $x$.'
  - id: os-kwot
    name: Oś kwot
    text: 'Od $480\ \text{zł}$ do $672\ \text{zł}$ co $8\ \text{zł}$.'
```

1. **„Czy łączny rachunek za $24$ bilety (po $28\ \text{zł}$ i $20\ \text{zł}$) mógłby wynieść $515\ \text{zł}$?”**
   Nie! Każda z cen ($28$ i $20$) jest liczbą parzystą (a nawet podzielną przez $4$), więc suma $28x + 20y$ **zawsze** będzie parzysta. Kwota $515\ \text{zł}$ jest niemożliwa przy takim cenniku!
2. **„Ile najmniej i ile najwięcej mogła zapłacić $24$-osobowa grupa?”**
   Gdyby wszystkie bilety były ulgowe ($x = 0, y = 24$), rachunek wyniósłby $24 \cdot 20 = 480\ \text{zł}$. Gdyby wszystkie były normalne ($x = 24, y = 0$), zapłacono by $24 \cdot 28 = 672\ \text{zł}$. Każda możliwa kwota musi leżeć między $480\ \text{zł}$ a $672\ \text{zł}$ i różnić się od $480\ \text{zł}$ o wielokrotność $8\ \text{zł}$ (bo zamiana jednego biletu ulgowego na normalny podnosi rachunek o $28 - 20 = 8\ \text{zł}$)!

```callout
kind: ciekawostka
title: 'Sprytna metoda „na zamianę” bez algebry!'
text: |-
  Spójrz na ostatnie zdanie jeszcze raz! Gdyby wszystkie $24$ bilety były ulgowe, kosztowałyby $480\ \text{zł}$. Zapłacono $512\ \text{zł}$, czyli o $32\ \text{zł}$ więcej. Ponieważ każdy bilet normalny jest o $8\ \text{zł}$ droższy od ulgowego, trzeba było zamienić dokładnie $32 : 8 = 4$ bilety na normalne! Sprawdź, że dokładnie takie samo dzielenie $8x = 32$ pojawiło się w naszym równaniu!
```

## Poćwicz w praktyce

```order
task: 'Ułóż etapy rozwiązywania zadania z dwiema niewiadomymi metodą podstawiania.'
items:
  - 'Wprowadź dwie czytelne niewiadome, np. x i y.'
  - 'Zapisz dwa proste równania na podstawie treści zadania.'
  - 'Wyznacz jedną z niewiadomych z łatwiejszego równania.'
  - 'Podstaw otrzymane wyrażenie w nawiasie do drugiego równania i oblicz pierwszą niewiadomą.'
  - 'Oblicz drugą niewiadomą i sprawdź oba warunki zadania.'
```

```reveal
title: 'Zadanie 1 – skarbonka z monetami'
prompt: 'W skarbonce jest $15$ monet – wyłącznie dwuzłotówki i pięciozłotówki. Ich łączna wartość wynosi $54\ \text{zł}$. Ile jest monet każdego rodzaju?'
hint: 'Zapisz dwa równania: $x + y = 15$ oraz $2x + 5y = 54$, a następnie wyznacz $x = 15 - y$.'
intro: 'Niech $x$ oznacza liczbę monet $2\ \text{zł}$, a $y$ – liczbę monet $5\ \text{zł}$.'
idea: 'Pierwsze równanie liczy monety, drugie – złotówki. Z prostszego wyznaczamy $x = 15 - y$, wstawiamy (w nawiasie) do równania kwoty i rozwiązujemy jedno równanie z niewiadomą $y$.'
steps:
  - eq: 'x + y = 15 \qquad \text{oraz} \qquad 2x + 5y = 54'
    op: 'Z pierwszego równania wyznaczamy $x$'
    why: 'Odejmujemy $y$ od obu stron: dwuzłotówek jest tyle, ile wszystkich monet bez pięciozłotówek.'
  - eq: 'x = 15 - y'
    op: 'Podstawiamy $(15 - y)$ w miejsce $x$ do równania kwoty'
    why: 'Zostaje nam jedno równanie z samą niewiadomą $y$. Nawias jest konieczny: każda z $15 - y$ dwuzłotówek jest warta $2\ \text{zł}$.'
  - eq: '2(15 - y) + 5y = 54'
    op: 'Wymnażamy nawias przez $2$'
    why: 'Rozdzielność mnożenia – mnożymy każdy wyraz w nawiasie: $2 \cdot 15 = 30$ oraz $2 \cdot (-y) = -2y$.'
  - eq: '30 - 2y + 5y = 54'
    op: 'Łączymy wyrazy podobne ($-2y + 5y = 3y$)'
    why: 'Gdyby wszystkie monety były dwuzłotówkami, dałyby $30\ \text{zł}$. Każda pięciozłotówka jest warta o $3\ \text{zł}$ więcej – stąd $3y$.'
  - eq: '30 + 3y = 54'
    op: 'Odejmujemy $30$ od obu stron ($\mid -30$)'
    why: 'Zdejmujemy po $30$ z obu szalek – równowaga zostaje, a po lewej zostaje samo $3y$ ($54 - 30 = 24$).'
  - eq: '3y = 24'
    op: 'Dzielimy obie strony przez $3$ ($\mid :3$)'
    why: 'Trzy jednakowe $y$ dają $24$, więc jedno $y$ to trzy razy mniej.'
  - eq: 'y = 8'
    op: 'Obliczamy $x$ ze wzoru $x = 15 - y$'
    why: 'Z $15$ monet dokładnie $8$ to pięciozłotówki, a reszta to dwuzłotówki.'
  - eq: 'x = 15 - 8 = 7'
    note: 'Sprawdzenie: $7 + 8 = 15$ monet; wartość dwuzłotówek to $7 \cdot 2 = 14\ \text{zł}$, a pięciozłotówek $8 \cdot 5 = 40\ \text{zł}$ – razem $14 + 40 = 54\ \text{zł}$.'
final: 'x = 7, \quad y = 8'
result: '**Odpowiedź:** W skarbonce jest **$7$ dwuzłotówek** i **$8$ pięciozłotówek**.'
```

```reveal
title: 'Zadanie 2 – kąty przyległe'
prompt: 'Dwa kąty przyległe mają miary $\alpha$ i $\beta$. Kąt $\beta$ jest o $36^\circ$ większy od kąta $\alpha$. Oblicz miary obu kątów.'
hint: 'Przypomnij sobie, ile wynosi suma miar kątów przyległych ($\alpha + \beta = 180^\circ$).'
idea: 'Kąty przyległe tworzą razem kąt półpełny, więc $\alpha + \beta = 180^\circ$. Drugie równanie już wyraża $\beta$ przez $\alpha$ – wstawiamy je do pierwszego i rozwiązujemy jedno równanie.'
steps:
  - eq: '\alpha + \beta = 180^\circ \qquad \text{oraz} \qquad \beta = \alpha + 36^\circ'
    op: 'Podstawiamy $(\alpha + 36^\circ)$ za $\beta$ do pierwszego równania'
    why: '$\beta$ i $\alpha + 36^\circ$ to ten sam kąt, więc jedno możemy zastąpić drugim – równość się nie zmieni.'
  - eq: '\alpha + (\alpha + 36^\circ) = 180^\circ'
    op: 'Opuszczamy nawias i łączymy $\alpha + \alpha = 2\alpha$'
    why: 'Przed nawiasem stoi plus, więc znaki zostają bez zmian.'
  - eq: '2\alpha + 36^\circ = 180^\circ'
    op: 'Odejmujemy $36^\circ$ od obu stron ($\mid -36^\circ$)'
    why: 'Jak na wadze: zdejmujemy po $36^\circ$ z obu szalek – zostaje samo $2\alpha$ ($180^\circ - 36^\circ = 144^\circ$).'
  - eq: '2\alpha = 144^\circ'
    op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
    why: 'Dwa jednakowe kąty $\alpha$ mają razem $144^\circ$, więc jeden ma połowę tej miary.'
  - eq: '\alpha = 72^\circ'
    op: 'Wracamy do wzoru $\beta = \alpha + 36^\circ$'
  - eq: '\beta = 72^\circ + 36^\circ = 108^\circ'
    note: 'Sprawdzenie: $72^\circ + 108^\circ = 180^\circ$ oraz $108^\circ - 72^\circ = 36^\circ$.'
final: '\alpha = 72^\circ, \quad \beta = 108^\circ'
result: '**Odpowiedź:** Kąty mają miary **$72^\circ$** oraz **$108^\circ$**.'
```

```reveal
title: 'Zadanie 3 – zakupy na targu'
prompt: 'Kilogram malin jest $2$ razy droższy od kilograma truskawek. Za $3\ \text{kg}$ truskawek i $2\ \text{kg}$ malin zapłacono razem $84\ \text{zł}$. Ile kosztuje kilogram truskawek, a ile kilogram malin?'
hint: 'Oznacz cenę $1\ \text{kg}$ truskawek przez $t$, a malin przez $m$. Wtedy $m = 2t$ oraz $3t + 2m = 84$.'
intro: 'Niech $t$ oznacza cenę $1\ \text{kg}$ truskawek, a $m$ – cenę $1\ \text{kg}$ malin (w zł).'
idea: 'Drugie równanie ma dwie niewiadome, ale pierwsze mówi wprost, że $m = 2t$. Wstawiamy $2t$ za $m$ i zostaje jedno równanie z niewiadomą $t$.'
steps:
  - eq: 'm = 2t \qquad \text{oraz} \qquad 3t + 2m = 84'
    op: 'Podstawiamy $2t$ za $m$ do drugiego równania'
    why: 'Cena malin to dwukrotność ceny truskawek, więc zamiast $m$ możemy pisać $2t$ – zostanie jedna niewiadoma.'
  - eq: '3t + 2 \cdot (2t) = 84'
    op: 'Mnożymy $2 \cdot (2t) = 4t$'
    why: 'Dwa kilogramy malin kosztują tyle samo, co $4\ \text{kg}$ truskawek.'
  - eq: '3t + 4t = 84'
    op: 'Łączymy wyrazy podobne ($3t + 4t = 7t$)'
    why: 'Cały rachunek odpowiada cenie $7\ \text{kg}$ truskawek.'
  - eq: '7t = 84'
    op: 'Dzielimy obie strony przez $7$ ($\mid :7$)'
    why: 'Siedem kilogramów truskawek kosztuje $84\ \text{zł}$, więc jeden kilogram – siedem razy mniej.'
  - eq: 't = 12'
    op: 'Obliczamy cenę malin ze wzoru $m = 2t$'
  - eq: 'm = 2 \cdot 12 = 24'
    note: 'Sprawdzenie: $3\ \text{kg}$ truskawek to $3 \cdot 12 = 36\ \text{zł}$, a $2\ \text{kg}$ malin to $2 \cdot 24 = 48\ \text{zł}$ – razem $36 + 48 = 84\ \text{zł}$.'
final: 't = 12, \quad m = 24'
result: '**Odpowiedź:** Kilogram truskawek kosztuje **$12\ \text{zł}$**, a kilogram malin **$24\ \text{zł}$**.'
```

## Sprawdź się

```quiz
title: 'Dwa równania sprowadzane do jednego'
questions:
  - question: 'Mamy dwa równania: $x + y = 20$ oraz $y = 3x$. Jakie równanie z jedną niewiadomą otrzymamy po podstawieniu drugiego równania do pierwszego?'
    options:
      - text: '$x + 3x = 20$'
        correct: true
      - text: '$3x + y = 20$'
        feedback: 'Zastępujemy literę $y$ wyrażeniem $3x$, więc $y$ powinno zniknąć z równania!'
      - text: '$x + 3 = 20$'
        feedback: 'Zapis $3x$ oznacza $3 \cdot x$, a nie samą liczbę $3$.'
      - text: '$x \cdot 3x = 20$'
    explanation: |
      Wstawiamy $3x$ w miejsce $y$ w równaniu $x + y = 20$:

      $$
      x + 3x = 20
      $$

      Łączymy wyrazy z $x$ i dzielimy przez $4$:

      $$
      4x = 20
      $$

      $$
      x = 5
      $$

      Wtedy $y = 3 \cdot 5 = 15$.
  - question: 'Z równania $x + y = 14$ wyznaczono $y = 14 - x$ i podstawiono do równania $5x + 2y = 43$. Który zapis jest poprawny?'
    options:
      - text: '$5x + 2(14 - x) = 43$'
        correct: true
      - text: '$5x + 2 \cdot 14 - x = 43$'
        feedback: 'Brakuje nawiasu! Przez $2$ trzeba pomnożyć całe wyrażenie $14 - x$.'
      - text: '$5(14 - x) + 2y = 43$'
        feedback: 'Wyraz $14 - x$ jest równy $y$, a nie $x$!'
      - text: '$5x + 14 - x = 43$'
    explanation: |
      Podstawione wyrażenie $14 - x$ bierzemy w nawias:

      $$
      5x + 2(14 - x) = 43
      $$

      Wymnażamy nawias przez $2$:

      $$
      5x + 28 - 2x = 43
      $$

      Redukujemy wyrazy z $x$ i odejmujemy $28$ od obu stron:

      $$
      3x = 15
      $$

      Dzielimy przez $3$, otrzymując $x = 5$ (wtedy $y = 14 - 5 = 9$).
  - question: 'Suma dwóch liczb wynosi $42$, a ich różnica wynosi $8$ ($x + y = 42$ oraz $x - y = 8$). Jakie to liczby?'
    options:
      - text: '$25$ i $17$'
        correct: true
      - text: '$24$ i $18$'
        feedback: 'Ich suma to $42$, ale różnica $24 - 18 = 6$, a nie $8$.'
      - text: '$26$ i $16$'
        feedback: 'Ich różnica to $10$, a nie $8$.'
      - text: '$34$ i $8$'
    explanation: |
      Z drugiego równania wyznaczamy $x = y + 8$ i podstawiamy do pierwszego:

      $$
      (y + 8) + y = 42
      $$

      Łączymy wyrazy z $y$ i odejmujemy $8$ od obu stron:

      $$
      2y = 34
      $$

      Dzielimy przez $2$:

      $$
      y = 17
      $$

      Stąd druga liczba to $x = 17 + 8 = 25$.
  - question: 'W sklepie sprzedano $10$ opakowań herbaty: małe po $6\ \text{zł}$ i duże po $10\ \text{zł}$. Czy łączny utarg za te $10$ opakowań mógł wynieść $75\ \text{zł}$?'
    options:
      - text: 'Nie, bo obie ceny są parzyste, więc łączna kwota musi być parzysta.'
        correct: true
      - text: 'Tak, bo $75$ leży między $60$ a $100$.'
        feedback: 'Sprawdź równanie $6x + 10(10 - x) = 75$: wychodzi $-4x = -25$, czyli $x = 6{,}25$ opakowania – to niemożliwe!'
      - text: 'Tak, przy $5$ małych i $5$ dużych opakowaniach.'
        feedback: 'Pięć małych to $30\ \text{zł}$, a pięć dużych to $50\ \text{zł}$ – razem $80\ \text{zł}$, nie $75\ \text{zł}$.'
      - text: 'Nie da się tego ocenić bez znajomości $x$.'
    explanation: 'Wyrażenie $6x + 10y$ dla całkowitych $x, y$ jest zawsze parzyste, więc kwota $75\ \text{zł}$ jest nieosiągalna.'
  - question: 'Które z poniższych zadań ma taką samą strukturę równań jak zadanie o kurach i królikach ($k + r = S$ oraz $2k + 4r = W$)?'
    options:
      - text: 'Na parkingu stoi $20$ pojazdów (rowery i samochody), które mają łącznie $64$ koła.'
        correct: true
      - text: 'Prostokąt ma obwód $20\ \text{cm}$, a pole $24\ \text{cm}^2$.'
        feedback: 'Pole to iloczyn $x \cdot y = 24$, a nie liniowa suma dwóch wielkości.'
      - text: 'Cenę roweru obniżono o $20\%$, a potem podniesiono o $10\%$.'
      - text: 'Trzej bracia podzielili $64\ \text{zł}$ w stosunku $1 : 2 : 5$.'
    explanation: 'Rower ma $2$ koła, samochód ma $4$ koła – dostajemy identyczny układ $x + y = 20$ oraz $2x + 4y = 64$ ($x = 8$ rowerów, $y = 12$ samochodów)!'
```

## Podsumowanie

- Kiedy treść naturalnie dotyczy dwóch wielkości, użyj dwóch liter ($x$ i $y$) i zapisz **dwa proste równania**.
- **Metoda podstawiania** sprowadza dwa równania do jednego: wyznacz jedną literę z prostszego równania i wstaw ją (w nawiasie!) do drugiego.
- Zawsze po znalezieniu $x$ pamiętaj o obliczeniu drugiej niewiadomej $y$ i sprawdzeniu **obu** warunków zadania.
- Wiele zadań z różnych dziedzin (bilety, monety, pojazdy, zwierzęta) ma identyczną budowę matematyczną – dostrzeganie takich podobieństw przyspiesza rozwiązywanie nowych problemów.
