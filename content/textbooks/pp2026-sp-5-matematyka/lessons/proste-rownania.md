---
title: 'Układanie i rozwiązywanie prostych równań'
requirements: ["kl4-6.3.4", "kl4-6.3.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest równanie i jego rozwiązanie na przykładzie wagi szalkowej,
  - rozwiążesz proste równania jedno- i dwuetapowe z niewiadomą po jednej stronie,
  - sprawdzisz poprawność rozwiązania przez podstawienie do lewej i prawej strony (L = P),
  - ułożysz proste równanie do zadania tekstowego i zapiszesz pełną odpowiedź.
keywords: [równanie, niewiadoma, waga szalkowa, rozwiązanie równania, sprawdzenie, zadanie tekstowe]
---

## Zagadka na wadze szalkowej

Wyobraź sobie starą wagę szalkową z dwiema miskami zawieszonymi na końcach belki. Gdy po obu stronach leży dokładnie taka sama masa, belka ustawia się idealnie poziomo – panuje **równowaga**.

```scene
model: matematyka/waga-rownan
title: Waga szalkowa
caption: Klikaj ruchy pod wagą. Spróbuj też zdjąć odważniki tylko z jednej strony i zobacz, co się stanie.
height: 460
params: { tryb: rownanie }
controls:
  - id: rownanie
    label: Równanie
    type: choice
    options: [{ value: 'x+7=15', label: 'x + 7 = 15' }, { value: '3x=24', label: '3x = 24' }]
  - { id: zajrzyj, label: Zajrzyj do pudełek, type: toggle, value: false }
steps:
  - title: Równowaga
    text: 'Pudełko $x$ i $7$ odważników po lewej, $15$ po prawej. Belka jest pozioma: $x + 7 = 15$.'
    focus: belka
    state: { rownanie: 'x+7=15', krok: 0, blad: false, zajrzyj: false }
  - title: Tylko z jednej strony?
    text: 'Zdejmujemy $7$ odważników tylko z lewej szalki. Prawa jest teraz cięższa – waga się przechyla.'
    state: { rownanie: 'x+7=15', krok: 0, blad: true, zajrzyj: false }
  - title: Z obu szalek naraz
    text: 'Zdejmujemy po $7$ z **obu** stron. Równowaga zostaje, a po lewej stoi samo pudełko: $x = 8$.'
    state: { rownanie: 'x+7=15', krok: 1, blad: false, zajrzyj: false }
  - title: Zajrzyj do pudełka
    text: 'W pudełku jest $8$ kostek. Sprawdzenie: $8 + 7 = 15$ – lewa strona równa prawej.'
    state: { rownanie: 'x+7=15', krok: 0, blad: false, zajrzyj: true }
  - title: Trzy pudełka
    text: '$3x = 24$: trzy jednakowe pudełka ważą $24\text{ dag}$. Kreski dzielą obie szalki na $3$ równe części.'
    state: { rownanie: '3x=24', krok: 0, blad: false, zajrzyj: false }
  - title: Dzielimy na 3
    text: 'Zostawiamy po jednej części z każdej strony: $x = 24 : 3 = 8$.'
    state: { rownanie: '3x=24', krok: 1, blad: false, zajrzyj: false }
parts:
  - id: belka
    name: Belka i wskazówka
    text: 'Gdy obie szalki ważą tyle samo, belka jest pozioma, a wskazówka stoi pionowo – **równowaga**.'
  - id: lewa
    name: Lewa szalka
    text: 'Lewa strona równania.'
  - id: prawa
    name: Prawa szalka
    text: 'Prawa strona równania.'
  - id: pudelko
    name: Pudełko x
    text: 'Pudełko o nieznanej masie – to **niewiadoma** $x$. Wszystkie pudełka ważą tyle samo.'
  - id: odwaznik
    name: Odważnik
    text: 'Każda kostka to $1\text{ dag}$. Kostki stoją w wieżyczkach po $5$, żeby łatwo je policzyć.'
  - id: zapis
    name: Zapis równania
    text: 'Zmienia się razem z szalkami. Nad nim – poprzednie równanie i wykonany ruch.'
  - id: ruchy
    name: Ruchy
    text: 'Ten sam ruch na **obu** szalkach zachowuje równowagę. Ruch tylko z jednej strony przechyla wagę.'
```

Na lewej szalce stoi zamknięte pudełko o nieznanej masie $x$ (w dekagramach) oraz odważnik $7\text{ dag}$. Na prawej szalce leży odważnik $15\text{ dag}$. Waga stoi równo! Matematycy zapisują tę sytuację jednym równaniem:

$$
x + 7 = 15
$$

Jak odkryć masę pudełka $x$, nie psując równowagi? Wystarczy **zdjąć po $7\text{ dag}$ z obu szalek naraz**! Na lewej szalce zostanie samo pudełko $x$, a na prawej $15 - 7 = 8\text{ dag}$. Pudełko waży dokładnie **$8\text{ dag}$**!

```callout
kind: definicja
title: Równanie i jego rozwiązanie
text: |-
  **Równanie** to dwa wyrażenia połączone znakiem równości $=$, w których występuje przynajmniej jedna litera – zwana **niewiadomą** (najczęściej $x$).

  **Rozwiązaniem równania** jest liczba, która po podstawieniu za niewiadomą sprawia, że lewa strona ($L$) jest równa prawej stronie ($P$).
```

## Złota zasada wagi szalkowej

Każde proste równanie możesz traktować jak wagę w równowadze. Obowiązuje na niej jedna, niezawodna zasada:

```callout
kind: zapamietaj
title: Złota zasada wagi szalkowej
text: |-
  **Cokolwiek zrobisz z jedną stroną równania, zrób dokładnie to samo z drugą stroną**, a równowaga zostanie zachowana!

  Możesz do obu stron dodać tę samą liczbę, od obu odjąć tę samą liczbę, obie strony pomnożyć albo obie podzielić przez tę samą liczbę (byle różną od zera). Naszym celem jest zostawienie **samego $x$** po jednej stronie!
```

### Cztery podstawowe ruchy na wadze (równania jednoetapowe)

Aby „uwolnić” $x$, zawsze wykonujemy **działanie odwrotne** do tego, które stoi przy $x$:

```derivation
title: 'Cztery podstawowe ruchy na wadze szalkowej'
intro: 'Każde działanie przy niewiadomej $x$ rozbrajamy działaniem odwrotnym – wykonanym po obu stronach równania.'
steps:
  - label: '1. Dodawanie rozbrajamy odejmowaniem'
    eq: 'x + 7 = 15'
    op: 'Odejmujemy $7$ od obu stron równania'
    why: 'Zdejmujemy po $7$ z obu szalek, żeby po lewej stronie zostało samo $x$.'
  - eq: 'x = 15 - 7'
    op: 'Obliczamy różnicę'
    why: 'Odejmujemy $7$ od $15$.'
  - eq: 'x = 8'
  - label: '2. Odejmowanie rozbrajamy dodawaniem'
    eq: 'x - 9 = 14'
    op: 'Dodajemy $9$ do obu stron równania'
    why: 'Dodanie $9$ znosi odejmowanie $-9$ po lewej stronie i zachowuje równowagę.'
  - eq: 'x = 14 + 9'
    op: 'Obliczamy sumę'
    why: 'Dodajemy $14$ i $9$.'
  - eq: 'x = 23'
  - label: '3. Mnożenie rozbrajamy dzieleniem'
    text: 'Trzy jednakowe pudełka ważą $24\text{ dag}$ – dzielimy obie szalki na $3$ równe części!'
    eq: '3x = 24'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Skoro $3$ pudełka ważą $24\text{ dag}$, to jedno pudełko waży trzy razy mniej.'
  - eq: 'x = 24 : 3'
    op: 'Wykonujemy dzielenie'
    why: 'Dzielimy $24$ przez $3$.'
  - eq: 'x = 8'
  - label: '4. Dzielenie rozbrajamy mnożeniem'
    text: 'Ćwierć pudełka waży $6\text{ dag}$ – bierzemy po $4$ takie porcje na każdą szalkę!'
    eq: 'x : 4 = 6'
    op: 'Mnożymy obie strony przez $4$'
    why: 'Cztery ćwiartki składają się na całe pudełko $x$.'
  - eq: 'x = 6 \cdot 4'
    op: 'Wykonujemy mnożenie'
    why: 'Mnożymy $6$ przez $4$.'
  - eq: 'x = 24'
result: 'Pamiętaj parę przeciwieństw: **dodawanie ↔ odejmowanie** oraz **mnożenie ↔ dzielenie**.'
```

A co z równaniem takim jak $30 - x = 12$? Pomyśl zwyczajnie po ludzku: ile trzeba zabrać z $30$, żeby zostało $12$? Oczywiście różnicę tych liczb: $30 - 12 = 18$, czyli $x = 18$! Sprawdzenie: $30 - 18 = 12$. Zgadza się!

## Równanie w dwóch krokach: jak rozbroić 2x + 5 = 17?

Tym razem na lewej szalce stoją **dwa jednakowe pudełka** ($2x$) i jeszcze luzem odważnik **$5\text{ dag}$**. Na prawej szalce leży **$17\text{ dag}$**.

Od czego zacząć? Czy najpierw dzielić wszystko na pół, czy najpierw zdjąć luzem leżący odważnik $5\text{ dag}$? Zdecydowanie łatwiej najpierw sprzątnąć luźny odważnik! Zobacz krok po kroku.

```scene
model: matematyka/waga-rownan
title: 'Waga: 2x + 5 = 17'
caption: Najpierw zdejmij luźne odważniki, potem podziel szalki na pół. Każdy ruch rób na obu szalkach naraz.
height: 460
params: { tryb: rownanie, rownanie: '2x+5=17' }
controls:
  - { id: zajrzyj, label: Zajrzyj do pudełek, type: toggle, value: false }
steps:
  - title: Równanie startowe
    text: 'Dwa pudełka i $5$ odważników po lewej, $17$ po prawej: $2x + 5 = 17$.'
    state: { krok: 0, blad: false, zajrzyj: false }
  - title: Najpierw luźne odważniki
    text: 'Zdejmujemy po $5$ z obu szalek: $2x = 12$. Kreska dzieli już obie szalki na dwie równe części.'
    state: { krok: 1, blad: false, zajrzyj: false }
  - title: Połowa tylko z lewej?
    text: 'Gdyby podzielić na pół tylko lewą szalkę, zostałoby jedno pudełko przeciw $12$ – waga by się przechyliła.'
    state: { krok: 1, blad: true, zajrzyj: false }
  - title: Połowa z obu stron
    text: 'Dzielimy **obie** szalki na pół: zostaje jedno pudełko i $6$ odważników. $x = 6$.'
    state: { krok: 2, blad: false, zajrzyj: false }
  - title: Sprawdzenie L = P
    text: 'Wracamy do początku i zaglądamy do pudełek: po $6$ kostek. $L = 2 \cdot 6 + 5 = 17 = P$.'
    state: { krok: 0, blad: false, zajrzyj: true }
parts:
  - id: belka
    name: Belka i wskazówka
    text: 'Gdy obie szalki ważą tyle samo, belka jest pozioma, a wskazówka stoi pionowo – **równowaga**.'
  - id: lewa
    name: Lewa szalka
    text: 'Lewa strona równania.'
  - id: prawa
    name: Prawa szalka
    text: 'Prawa strona równania.'
  - id: pudelko
    name: Pudełko x
    text: 'Pudełko o nieznanej masie – to **niewiadoma** $x$. Wszystkie pudełka ważą tyle samo.'
  - id: odwaznik
    name: Odważnik
    text: 'Każda kostka to $1\text{ dag}$. Kostki stoją w wieżyczkach po $5$, żeby łatwo je policzyć.'
  - id: zapis
    name: Zapis równania
    text: 'Zmienia się razem z szalkami. Nad nim – poprzednie równanie i wykonany ruch.'
  - id: ruchy
    name: Ruchy
    text: 'Ten sam ruch na **obu** szalkach zachowuje równowagę. Ruch tylko z jednej strony przechyla wagę.'
```

```derivation
title: 'Rozwiązujemy 2x + 5 = 17 na wadze szalkowej'
intro: 'Najpierw zdejmujemy luźny odważnik, a dopiero potem dzielimy obie szalki na równe części.'
steps:
  - label: 'Równanie startowe'
    eq: '2x + 5 = 17'
    op: 'Odejmujemy $5$ od obu stron równania'
    why: 'Zdejmujemy luźny odważnik $5\text{ dag}$ z lewej i z prawej szalki, aby zostały same pudełka $2x$.'
  - label: 'Krok 1 – Zostają same pudełka'
    eq: '2x = 12'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Skoro dwa jednakowe pudełka ważą $12\text{ dag}$, jedno pudełko waży dokładnie połowę tej masy.'
  - label: 'Krok 2 – Wyznaczenie niewiadomej'
    eq: 'x = 6'
    op: 'Sprawdzamy wynik w początkowym równaniu ($L = P$)'
    why: 'Podstawiamy $x = 6$ do lewej strony, żeby mieć $100\%$ pewności, że rachunek jest bezbłędny.'
  - label: 'Krok 3 – Obowiązkowe sprawdzenie'
    eq: 'L = 2 \cdot 6 + 5 = 17'
    note: 'Bo $2 \cdot 6 = 12$, a $12 + 5 = 17$. Prawa strona wynosi $P = 17$, czyli **$L = P$**!'
result: 'Rozwiązaniem równania jest **$x = 6$** – waga została rozbrojona!'
```

Ta sama strategia działa też przy odejmowaniu! Zobaczmy, jak rozwiązać równanie $4x - 3 = 21$:

```derivation
title: 'Przykład – Równanie dwuetapowe z odejmowaniem'
steps:
  - label: 'Równanie startowe'
    eq: '4x - 3 = 21'
    op: 'Dodajemy $3$ do obu stron równania'
    why: 'Dodanie $3$ kasuje odejmowanie $-3$ po lewej stronie i zostawia samo $4x$.'
  - eq: '4x = 24'
    op: 'Dzielimy obie strony przez $4$'
    why: 'Mnożenie przez $4$ rozbrajamy dzieleniem przez $4$, żeby otrzymać samo $x$.'
  - eq: 'x = 6'
    op: 'Wykonujemy sprawdzenie ($L = P$)'
    why: 'Wstawiamy $x = 6$ do pierwszego równania i porównujemy obie strony.'
  - label: 'Sprawdzenie'
    eq: 'L = 4 \cdot 6 - 3 = 21'
    note: 'Ponieważ $4 \cdot 6 = 24$, a $24 - 3 = 21$, otrzymujemy $L = 21 = P$.'
result: 'Rozwiązaniem równania $4x - 3 = 21$ jest **$x = 6$**.'
```

```callout
kind: wskazowka
title: Sprawdzenie to Twoja supermoc!
text: 'W równaniach nie musisz się zastanawiać, czy wynik na pewno jest dobry. Zawsze możesz wstawić obliczoną liczbę w miejsce $x$ w **pierwszym** równaniu i sprawdzić, czy lewa strona równa się prawej ($L = P$). Jeśli nie – od razu wiesz, że trzeba poszukać pomyłki!'
```

## Jak ułożyć równanie do zadania tekstowego?

Równania najbardziej błyszczą wtedy, gdy pomagają rozwiązać praktyczną zagadkę. Zobacz przykład Antka:

> Antek zamówił w sklepie internetowym **3 jednakowe paczki kart kolekcjonerskich** i dopłacił **6 zł** za wysyłkę. Cały rachunek wyniósł **42 zł**. Ile kosztowała jedna paczka kart?

Postępujemy według prostego planu w 4 krokach:

```callout
kind: wskazowka
title: Cztery kroki do rozwiązania zadania równaniem
text: |-
  1. **Nazwij niewiadomą** (np. niech $x$ oznacza szukaną cenę, długość albo liczbę).
  2. **Zapisz równanie**, tłumacząc zdanie z treści na język matematyki.
  3. **Rozwiąż równanie** krok po kroku za pomocą zasady wagi szalkowej.
  4. **Sprawdź wynik ($L = P$)** i napisz pełną odpowiedź z jednostką.
```

Zobacz ten plan w działaniu na zadaniu Antka:

```derivation
title: 'Zadanie Antka – ile kosztowała jedna paczka kart?'
intro: 'Oznaczamy przez $x$ cenę jednej paczki kart (w złotych). Trzy paczki to $3x$, a razem z wysyłką $6\text{ zł}$ rachunek wynosi $42\text{ zł}$.'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    eq: '3x + 6 = 42'
    op: 'Odejmujemy $6$ od obu stron równania'
    why: 'Zdejmujemy koszt wysyłki ($6\text{ zł}$), żeby poznać cenę samych trzech paczek kart.'
  - label: 'Krok 2 – Cena trzech paczek'
    eq: '3x = 36'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Trzy jednakowe paczki kosztują $36\text{ zł}$, więc dzielimy przez $3$, aby poznać cenę jednej.'
  - label: 'Krok 3 – Cena jednej paczki'
    eq: 'x = 12'
    op: 'Sprawdzamy wynik w treści zadania'
    why: 'Liczymy koszt trzech paczek po $12\text{ zł}$ powiększony o $6\text{ zł}$ wysyłki.'
  - label: 'Krok 4 – Sprawdzenie'
    eq: '3 \cdot 12 + 6 = 42'
    note: 'Bo $3 \cdot 12 = 36$, a $36 + 6 = 42\text{ zł}$ – rachunek się zgadza!'
result: '**Odpowiedź:** Jedna paczka kart kosztowała **$12\text{ zł}$**.'
```

## Poćwicz w praktyce

```order
task: 'Ułóż w poprawnej kolejności etapy rozwiązywania równania 4x + 6 = 34.'
items: ['Zapisz równanie: 4x + 6 = 34', 'Odejmij 6 od obu stron równania', 'Otrzymujesz prostsze równanie: 4x = 28', 'Podziel obie strony równania przez 4', 'Otrzymujesz wynik: x = 7', 'Sprawdź: L = 4 · 7 + 6 = 34 = P']
```

```match
title: Połącz równanie z jego rozwiązaniem
pairs:
  - { left: '$x + 7 = 15$', right: '$x = 8$' }
  - { left: '$3x = 27$', right: '$x = 9$' }
  - { left: '$x - 9 = 14$', right: '$x = 23$' }
  - { left: '$2x + 5 = 17$', right: '$x = 6$' }
  - { left: '$x : 5 = 4$', right: '$x = 20$' }
  - { left: '$4x - 3 = 17$', right: '$x = 5$' }
```

```reveal
title: Zadanie 1 – trzy równania ze sprawdzeniem
prompt: 'Rozwiąż równania i przy każdym zapisz sprawdzenie ($L = P$): a) $x + 18 = 45$, b) $6x = 54$, c) $3x - 7 = 20$.'
hint: 'W równaniu c) najpierw dodaj $7$ do obu stron, a potem podziel przez $3$.'
steps:
  - label: 'Podpunkt a)'
    eq: 'x + 18 = 45'
    op: 'Odejmujemy $18$ od obu stron'
    why: 'Rozbrajamy dodawanie $+18$ działaniem odwrotnym, żeby po lewej stronie zostało samo $x$.'
  - eq: 'x = 27'
    note: 'Sprawdzenie: $L = 27 + 18 = 45$ oraz $P = 45$, więc $L = P$.'
  - label: 'Podpunkt b)'
    eq: '6x = 54'
    op: 'Dzielimy obie strony przez $6$'
    why: 'Skoro sześć jednakowych $x$-ów daje $54$, to jeden $x$ wynosi $54 : 6$.'
  - eq: 'x = 9'
    note: 'Sprawdzenie: $L = 6 \cdot 9 = 54$ oraz $P = 54$, więc $L = P$.'
  - label: 'Podpunkt c)'
    eq: '3x - 7 = 20'
    op: 'Dodajemy $7$ do obu stron'
    why: 'Najpierw usuwamy odejmowanie $-7$, żeby po lewej zostało samo $3x$.'
  - eq: '3x = 27'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Dzielenie przez $3$ uwalnia samo $x$.'
  - eq: 'x = 9'
    note: 'Sprawdzenie: $3 \cdot 9 = 27$, a $27 - 7 = 20$, więc $L = 20$ oraz $P = 20$ ($L = P$).'
result: '**Odpowiedź:** a) $x = 27$, b) $x = 9$, c) $x = 9$.'
```

```reveal
title: Zadanie 2 – zakupy szkolne Niny
prompt: 'Nina kupiła w sklepie papierniczym 4 jednakowe zeszyty oraz zestaw zakreślaczy za 7 zł. Zapłaciła łącznie 31 zł. Ułóż równanie i oblicz, ile kosztował jeden zeszyt.'
hint: 'Oznacz cenę jednego zeszytu literą $x$. Wtedy $4$ zeszyty kosztują $4x$.'
intro: 'Niech $x$ oznacza cenę jednego zeszytu (w złotych). Cztery zeszyty kosztują $4x$, a razem z zakreślaczami za $7\text{ zł}$ dają $31\text{ zł}$.'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    eq: '4x + 7 = 31'
    op: 'Odejmujemy $7$ od obu stron równania'
    why: 'Odejmujemy cenę zakreślaczy, żeby poznać koszt samych czterech zeszytów.'
  - label: 'Krok 2 – Koszt czterech zeszytów'
    eq: '4x = 24'
    op: 'Dzielimy obie strony przez $4$'
    why: 'Cztery jednakowe zeszyty kosztują $24\text{ zł}$, więc jeden kosztuje cztery razy mniej.'
  - label: 'Krok 3 – Cena jednego zeszytu'
    eq: 'x = 6'
    op: 'Sprawdzamy wynik w treści zadania'
    why: 'Podstawiamy $x = 6$ i sprawdzamy, czy cały rachunek wyniesie $31\text{ zł}$.'
  - label: 'Krok 4 – Sprawdzenie'
    eq: '4 \cdot 6 + 7 = 31'
    note: 'Bo $4 \cdot 6 = 24$, a $24 + 7 = 31\text{ zł}$ – wszystko się zgadza!'
result: '**Odpowiedź:** Jeden zeszyt kosztował **$6\text{ zł}$**.'
```

```reveal
title: Zadanie 3 – zagadka liczbowa Stasia
prompt: 'Staś rzucił klasie zagadkę: „Moja tajna liczba pomnożona przez 5 i pomniejszona o 8 daje 37. Jaka to liczba?”. Zapisz równanie i rozwiąż zagadkę.'
hint: 'Oznacz tajną liczbę jako $x$. „Pomnożona przez 5” to $5x$, a „pomniejszona o 8” to $5x - 8$.'
intro: 'Niech $x$ oznacza tajną liczbę Stasia.'
steps:
  - label: 'Krok 1 – Zapisanie równania'
    eq: '5x - 8 = 37'
    op: 'Dodajemy $8$ do obu stron równania'
    why: 'Najpierw znosimy odejmowanie $-8$, dodając $8$ na obu szalkach.'
  - label: 'Krok 2 – Samo $5x$ po lewej stronie'
    eq: '5x = 45'
    op: 'Dzielimy obie strony przez $5$'
    why: 'Mnożenie przez $5$ rozbrajamy dzieleniem przez $5$, aby otrzymać samo $x$.'
  - label: 'Krok 3 – Wyznaczenie liczby'
    eq: 'x = 9'
    op: 'Sprawdzamy odpowiedź'
    why: 'Wstawiamy $x = 9$ do warunków zagadki Stasia.'
  - label: 'Krok 4 – Sprawdzenie'
    eq: '5 \cdot 9 - 8 = 37'
    note: 'Bo $5 \cdot 9 = 45$, a $45 - 8 = 37$ – zagadka rozwiązana!'
result: '**Odpowiedź:** Tajna liczba Stasia to **$9$**.'
```

## Sprawdź się

```quiz
title: Proste równania
questions:
  - question: 'Która liczba jest rozwiązaniem równania $x - 12 = 19$?'
    options:
      - text: '$x = 31$'
        correct: true
      - text: '$x = 7$'
        feedback: 'Sprawdź podstawieniem: $7 - 12$ nie daje $19$! Żeby rozbroić odejmowanie $-12$, dodajemy $12$ do obu stron.'
      - text: '$x = 29$'
      - text: '$x = 21$'
    explanation: |
      Dodajemy $12$ do obu stron równania:

      $$
      x = 19 + 12 = 31
      $$

      Sprawdzenie:

      $$
      31 - 12 = 19
      $$
  - question: 'Co najlepiej zrobić w pierwszym kroku przy rozwiązywaniu równania $3x + 8 = 29$?'
    options:
      - text: 'Odjąć $8$ od obu stron równania'
        correct: true
      - text: 'Dodać $8$ do obu stron równania'
        feedback: 'Dodanie $8$ powiększyłoby lewą stronę do $3x + 16$ zamiast usunąć ósemkę.'
      - text: 'Podzielić samo $29$ przez $3$'
        feedback: 'Na wadze nie można dzielić tylko jednej strony, a do tego najpierw trzeba zdjąć luźną ósemkę.'
      - text: 'Pomnożyć obie strony przez $3$'
    explanation: |
      Najpierw usuwamy $+8$, odejmując $8$ od obu stron:

      $$
      3x = 21
      $$

      Następnie dzielimy obie strony przez $3$:

      $$
      x = 7
      $$
  - question: 'Jakie jest rozwiązanie równania $2x - 6 = 14$?'
    options:
      - text: '$x = 10$'
        correct: true
      - text: '$x = 4$'
        feedback: 'Uważaj na znak przy szóstce! W równaniu mamy $-6$, więc dodajemy $6$ do $14$ ($2x = 20$), a nie odejmujemy.'
      - text: '$x = 20$'
        feedback: '$20$ to wartość $2x$. Jeszcze podziel obie strony przez $2$!'
      - text: '$x = 8$'
    explanation: |
      Najpierw dodajemy $6$ do obu stron:

      $$
      2x = 20
      $$

      Dzielimy obie strony przez $2$:

      $$
      x = 10
      $$

      Sprawdzenie:

      $$
      2 \cdot 10 - 6 = 14
      $$
  - question: 'Obwód trójkąta równobocznego (wszystkie boki równej długości $x$) wynosi $36\text{ cm}$. Które równanie opisuje tę sytuację?'
    options:
      - text: '$3x = 36$'
        correct: true
      - text: '$x + 3 = 36$'
        feedback: 'Trójkąt ma $3$ boki po $x\text{ cm}$, czyli $x + x + x = 3x$, a nie $x + 3$.'
      - text: '$4x = 36$'
        feedback: 'Trzy boki to $3x$ (cztery boki ma kwadrat).'
      - text: '$x : 3 = 36$'
    explanation: |
      Trzy jednakowe boki dają obwód:

      $$
      3x = 36
      $$

      Po podzieleniu obu stron przez $3$ otrzymujemy długość jednego boku:

      $$
      x = 12\text{ cm}
      $$
  - question: 'Która z liczb spełnia równanie $40 - x = 13$?'
    options:
      - text: '$x = 27$'
        correct: true
      - text: '$x = 53$'
        feedback: 'Sprawdź podstawieniem: $40 - 53$ na pewno nie równa się $13$!'
      - text: '$x = 37$'
      - text: '$x = 17$'
    explanation: |
      Szukamy liczby, którą trzeba odjąć od $40$, żeby zostało $13$:

      $$
      x = 40 - 13 = 27
      $$

      Sprawdzenie:

      $$
      40 - 27 = 13
      $$
```

## Podsumowanie

- **Równanie** działa jak waga szalkowa w równowadze: co zrobisz po jednej stronie znaku $=$, zrób dokładnie to samo po drugiej.
- W równaniu dwuetapowym typu $2x + 5 = 17$ lub $4x - 3 = 21$ najpierw usuń liczbę dodaną lub odjętą, a dopiero potem podziel (lub pomnóż) obie strony, by uzyskać samo $x$.
- **Zawsze wykonuj sprawdzenie ($L = P$)** przez podstawienie wyniku do początkowego równania.
- Rozwiązując zadanie tekstowe równaniem: nazwij niewiadomą ($x$), zapisz równanie, rozwiąż je, sprawdź i podaj pełną odpowiedź z jednostką.
