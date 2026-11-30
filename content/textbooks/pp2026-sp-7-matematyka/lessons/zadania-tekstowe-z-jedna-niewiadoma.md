---
title: 'Zadania tekstowe z jedną niewiadomą krok po kroku'
requirements: ["kl7-8.2.12", "kl7-8.5.1", "kl7-8.5.1.a", "kl7-8.5.1.b"]
minutes: 45
status: szkic
goals:
  - 'zapiszesz związki z treści zadania w czytelnej tabeli lub schemacie i wybierzesz wygodną niewiadomą,'
  - 'rozwiążesz zadania tekstowe dotyczące zakupów, wieku, geometrii, procentów (stężeń) i ruchu za pomocą równania pierwszego stopnia,'
  - 'uprościsz swoje rozwiązanie, wybierając sprytniejszą niewiadomą,'
  - 'krytycznie ocenisz sensowność otrzymanego wyniku w kontekście treści zadania.'
keywords: [zadanie tekstowe, niewiadoma, model matematyczny, stężenie procentowe, droga prędkość czas, sprawdzenie sensowności]
---

## Tłumacz z języka polskiego na język algebry

Prawdziwa moc równań nie polega na rozwiązywaniu samych rządków iksów, ale na rozgryzaniu zagadek z codziennego życia: ile kosztował bilet, kiedy spotkają się dwa pociągi, ile wody dolać do syropu?

Kluczowa umiejętność to **przetłumaczenie polskiej opowieści na równanie** – krok po kroku, bez zgadywania. Najlepszy sposób, żeby nie pogubić się w długiej treści, to krótka lista danych, rysunek albo tabelka.

```steps
title: 'Pięć kroków do rozwiązania każdego zadania tekstowego'
steps:
  - icon: '🔍'
    title: 'Analiza treści i skrótowy zapis'
    text: 'Przeczytaj zadanie uważnie dwa razy. Wypisz dane, narysuj pomocniczy szkic (w geometrii lub ruchu) albo tabelkę (w wieku i stężeniach).'
  - icon: '🎯'
    title: 'Sprytny wybór niewiadomej x'
    text: 'Oznacz jedną z szukanych wielkości literą $x$. Wskazówka: najczęściej najwygodniej wybrać **najmniejszą** wielkość lub tę, do której odnoszą się pozostałe – unikniesz ułamków!'
  - icon: '✍️'
    title: 'Zapisanie pozostałych wielkości i ułożenie równania'
    text: 'Wyraź pozostałe wielkości za pomocą $x$, a następnie wykorzystaj niewykorzystaną jeszcze informację z treści (np. sumę, obwód, łączny koszt), aby postawić znak $=$.'
  - icon: '⚙️'
    title: 'Rozwiązanie równania i spojrzenie z boku'
    text: 'Rozwiąż równanie. Zastanów się, czy w zadaniu pytają o samą liczbę $x$, czy może o inną wielkość (np. pole prostokąta albo wiek drugiej osoby).'
  - icon: '✅'
    title: 'Sprawdzenie sensowności wyniku i odpowiedź'
    text: 'Sprawdź wynik z **treścią zadania** (nie tylko z własnym równaniem!). Czy wynik ma sens? Zapisz pełną odpowiedź z właściwą jednostką.'
done: 'Masz niezawodną strategię!'
```

## Pięć klasycznych typów zadań tekstowych

Prześledźmy pięć najpopularniejszych rodzajów zadań. Zwróć uwagę, jak krótki schemat ułatwia ułożenie równania!

### 1. Zakupy i sprytny wybór niewiadomej

> **Zadanie:** Zeszyt, długopis i piórnik kosztowały razem $47\ \text{zł}$. Długopis był o $3\ \text{zł}$ droższy od zeszytu, a piórnik kosztował $3$ razy tyle co długopis. Ile kosztował każdy z tych przedmiotów?

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Zakupy za 47 zł – rysunek do zadania'
caption: 'Długość paska odpowiada cenie. Przełącz niewiadomą i porównaj, które równanie wychodzi prostsze.'
height: 460
params: { tryb: zadanie, zadanie: zakupy }
controls:
  - id: sposob
    label: Niewiadoma
    type: choice
    options:
      - { value: A, label: 'x – cena zeszytu' }
      - { value: B, label: 'd – cena długopisu' }
steps:
  - title: Dane na paskach
    text: 'Długopis to zeszyt i jeszcze $3\ \text{zł}$, piórnik to trzy długopisy. Razem $47\ \text{zł}$.'
    state: { sposob: A, etap: 0 }
  - title: 'Sposób A: x – cena zeszytu'
    text: 'Ten sam kawałek $x$ jest też w długopisie i w piórniku.'
    state: { sposob: A, etap: 1 }
  - title: Wyrażenia z x
    text: 'Zeszyt $x$, długopis $x + 3$, piórnik $3(x + 3)$.'
    state: { sposob: A, etap: 2 }
  - title: Równanie
    text: 'Suma cen to $47$: $x + (x + 3) + 3(x + 3) = 47$. Trzeba będzie wymnożyć nawias.'
    state: { sposob: A, etap: 3 }
  - title: 'Sposób B: d – cena długopisu'
    text: 'Piórnik to po prostu $3d$, a zeszyt to długopis bez $3\ \text{zł}$: $d - 3$.'
    state: { sposob: B, etap: 2 }
  - title: Prostsze równanie
    text: '$(d - 3) + d + 3d = 47$ – bez nawiasu do wymnażania.'
    state: { sposob: B, etap: 3 }
  - title: Rozwiązanie i sprawdzenie
    text: '$5d = 50$, więc $d = 10$. Zeszyt kosztuje $7\ \text{zł}$, piórnik $30\ \text{zł}$, razem $47\ \text{zł}$.'
    state: { sposob: B, etap: 4 }
parts:
  - id: paski
    name: Paski cen
    text: 'Jeden pasek – jeden przedmiot. Niebieskie kawałki to niewiadoma, fioletowe – znane kwoty.'
  - id: rownanie
    name: Równanie
    text: 'Suma wszystkich trzech cen równa się $47$.'
  - id: ruchy
    name: Kolejne kroki
    text: 'Dane → niewiadoma → wyrażenia → równanie → rozwiązanie.'
```

Porównaj dwa sposoby wyboru niewiadomej:

| przedmiot | sposób A (zeszyt $= x$) | sposób B (długopis $= d$) |
|---|---|---|
| zeszyt | $x$ | $d - 3$ |
| długopis | $x + 3$ | $d$ |
| piórnik | $3(x + 3)$ | $3d$ |
| **równanie** | $x + (x + 3) + 3(x + 3) = 47$ | $(d - 3) + d + 3d = 47$ |

Spójrz na **sposób B** – ponieważ zarówno zeszyt, jak i piórnik są opisane w odniesieniu do długopisu, wybór ceny długopisu jako niewiadomej $d$ **upraszcza równanie** i usuwa nawiasy do mnożenia!

```derivation
title: 'Rozwiązanie – zakupy za $47\ \text{zł}$ (sposób B)'
intro: 'Przyjmujemy $d$ jako cenę długopisu (w zł). Zapisujemy sumę cen wszystkich trzech przedmiotów i rozwiązujemy równanie krok po kroku.'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    eq: '(d - 3) + d + 3d = 47'
    op: 'Opuszczamy nawias i łączymy wyrazy z $d$'
    why: 'Przed nawiasem nie stoi ani minus, ani mnożenie, więc po prostu dodajemy $d + d + 3d = 5d$.'
  - eq: '5d - 3 = 47'
    op: 'Dodajemy $3$ do obu stron równania ($\mid +3$)'
    why: 'Chcemy, aby po lewej stronie został wyłącznie wyraz z niewiadomą $d$.'
  - eq: '5d = 50'
    op: 'Dzielimy obie strony przez $5$ ($\mid :5$)'
    why: 'Dzielenie przez współczynnik przy $d$ daje cenę jednego długopisu.'
  - eq: 'd = 10'
    note: 'Długopis kosztuje $10\ \text{zł}$.'
    op: 'Obliczamy ceny pozostałych przedmiotów i sprawdzamy sumę'
    why: 'Zadanie pyta o cenę każdego przedmiotu – obliczamy zeszyt ($10 - 3 = 7\ \text{zł}$) i piórnik ($3 \cdot 10 = 30\ \text{zł}$).'
  - label: 'Krok 2 – Sprawdzenie w treści'
    eq: '7 + 10 + 30 = 47'
result: 'Zeszyt kosztował **$7\ \text{zł}$**, długopis **$10\ \text{zł}$**, a piórnik **$30\ \text{zł}$**. Sposób A również prowadzi do tego samego wyniku (równanie $5x + 12 = 47$ daje $x = 7$), ale sprytny wybór niewiadomej oszczędza sporo pracy!'
```

### 2. Zadanie o wieku – zawsze z tabelką „teraz / za kilka lat”

> **Zadanie:** Tata jest teraz $3$ razy starszy od Olka. Za $12$ lat tata będzie tylko $2$ razy starszy od Olka. Ile lat ma teraz Olek, a ile tata?

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Wiek Olka i taty – klocki'
caption: 'Klocek x to wiek Olka teraz, klocek 12 – dwanaście lat. Długości klocków są w skali.'
height: 460
params: { tryb: zadanie, zadanie: wiek }
controls:
  - { id: przestaw, label: 'Przestaw klocki dolnego paska', type: toggle, value: false }
steps:
  - title: Teraz
    text: 'Olek ma $x$ lat, tata jest $3$ razy starszy: $3x$ – trzy takie klocki.'
    state: { etap: 0, przestaw: false }
  - title: Za 12 lat
    text: 'Każdemu przybywa klocek $12$: Olek $x + 12$, tata $3x + 12$.'
    state: { etap: 1, przestaw: false }
  - title: Dwa razy starszy
    text: 'Pasek taty jest wtedy równy dwóm paskom Olka: $3x + 12 = 2(x + 12)$.'
    state: { etap: 2, przestaw: false }
  - title: Przestawiamy klocki
    text: 'Na dole kładziemy oba klocki $x$ obok siebie. Dwa $x$ i jedno $12$ są w obu paskach, zostaje $x$ u taty i $12$ na dole – więc $x = 12$.'
    state: { etap: 3, przestaw: true }
  - title: Sprawdzenie w treści
    text: 'Olek ma $12$ lat, tata $36$. Za $12$ lat: $24$ i $48$ – tata będzie dokładnie dwa razy starszy.'
    state: { etap: 4, przestaw: true }
parts:
  - id: teraz
    name: Teraz
    text: 'Wiek Olka $x$ i taty $3x$ – tata jest trzy razy starszy.'
  - id: rownanie
    name: Równanie
    text: 'Zapis warunku „za $12$ lat tata będzie $2$ razy starszy”.'
  - id: ruchy
    name: Kolejne kroki
    text: 'Teraz → za 12 lat → porównanie → rozwiązanie.'
```

| osoba | wiek teraz | wiek za $12$ lat |
|---|---:|---:|
| Olek | $x$ | $x + 12$ |
| tata | $3x$ | $3x + 12$ |

```derivation
title: 'Rozwiązanie – wiek Olka i taty'
intro: 'Za $12$ lat wiek taty będzie równy dwukrotności wieku Olka – na tej podstawie układamy równanie.'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    eq: '3x + 12 = 2(x + 12)'
    op: 'Wymnażamy nawias po prawej stronie'
    why: 'Mnożymy każdy składnik w nawiasie przez $2$: $2 \cdot x = 2x$ oraz $2 \cdot 12 = 24$.'
  - eq: '3x + 12 = 2x + 24'
    op: 'Odejmujemy $2x$ od obu stron równania ($\mid -2x$)'
    why: 'Zbieramy wyrazy z niewiadomą $x$ po lewej stronie równania.'
  - eq: 'x + 12 = 24'
    op: 'Odejmujemy $12$ od obu stron równania ($\mid -12$)'
    why: 'Pozbywamy się liczby $12$ z lewej strony, aby wyznaczyć samo $x$.'
  - eq: 'x = 12'
    note: 'Teraz Olek ma $12$ lat, a tata ma $3 \cdot 12 = 36$ lat.'
    op: 'Sprawdzamy wynik w treści zadania'
    why: 'Różnica wieku wynosi $24$ lata (realistyczne!). Za $12$ lat Olek będzie miał $24$ lata, a tata $48$ lat.'
  - label: 'Krok 2 – Sprawdzenie w treści'
    eq: '48 = 2 \cdot 24'
result: 'Teraz Olek ma **$12$ lat**, a tata **$36$ lat**.'
```

### 3. Geometria – uważaj, o co pyta zadanie!

> **Zadanie:** Obwód prostokąta wynosi $54\ \text{cm}$. Jeden jego bok jest o $5\ \text{cm}$ dłuższy od drugiego. Oblicz **pole** tego prostokąta.

```derivation
title: 'Rozwiązanie – najpierw boki, na końcu pole prostokąta'
intro: 'Oznaczamy krótszy bok prostokąta przez $x$ (w cm), a dłuższy przez $x + 5$.'
steps:
  - label: 'Krok 1 – Równanie na obwód prostokąta'
    eq: '2x + 2(x + 5) = 54'
    op: 'Wymnażamy nawias po lewej stronie'
    why: 'Mnożymy każdy wyraz w nawiasie przez $2$: $2 \cdot x = 2x$ oraz $2 \cdot 5 = 10$.'
  - eq: '2x + 2x + 10 = 54'
    op: 'Łączymy wyrazy z $x$'
    why: 'Dodajemy $2x + 2x = 4x$, aby uprościć równanie.'
  - eq: '4x + 10 = 54'
    op: 'Odejmujemy $10$ od obu stron równania ($\mid -10$)'
    why: 'Zostawiamy wyraz z niewiadomą $4x$ sam po lewej stronie.'
  - eq: '4x = 44'
    op: 'Dzielimy obie strony przez $4$ ($\mid :4$)'
    why: 'Wyznaczamy długość krótszego boku $x$.'
  - eq: 'x = 11'
    note: 'Krótszy bok ma długość $11\ \text{cm}$.'
    op: 'Obliczamy długość drugiego boku ($x + 5$)'
    why: 'Aby policzyć pole prostokąta, potrzebujemy długości obu jego boków.'
  - label: 'Krok 2 – Dłuższy bok prostokąta'
    eq: '11 + 5 = 16'
    note: 'Dłuższy bok ma długość $16\ \text{cm}$. Pytanie dotyczy **pola**, więc to jeszcze nie koniec!'
    op: 'Obliczamy pole prostokąta ($P = a \cdot b$)'
    why: 'Mnożymy długości obu sąsiednich boków prostokąta.'
  - label: 'Krok 3 – Pole prostokąta'
    eq: 'P = 11 \cdot 16'
    op: 'Wykonujemy mnożenie'
    why: 'Dziesięć razy $16$ to $160$, więc jedenaście razy $16$ to $160 + 16 = 176$.'
  - eq: 'P = 176\ \text{cm}^2'
result: 'Pole tego prostokąta wynosi **$176\ \text{cm}^2$** (sprawdzenie obwodu: $2 \cdot 11 + 2 \cdot 16 = 54\ \text{cm}$).'
```

### 4. Procenty i roztwory (stężenia)

> **Zadanie:** W misce znajduje się $300\ \text{g}$ roztworu soli o stężeniu $10\%$. Ile gramów czystej wody trzeba dolać, aby otrzymać roztwór o stężeniu $6\%$?

Pomyśl najpierw o tym, **co się nie zmienia**! Dolewasz czystą wodę, więc **masa samej soli pozostaje taka sama**: $10\% \cdot 300\ \text{g} = 30\ \text{g}$.

| składnik | przed dolaniem | po dolaniu $x\ \text{g}$ wody |
|---|---:|---:|
| masa soli | $30\ \text{g}$ | $30\ \text{g}$ |
| masa całego roztworu | $300\ \text{g}$ | $300 + x\ \text{g}$ |
| stężenie soli | $10\%$ | $6\%$ |

```derivation
title: 'Rozwiązanie – ile gramów wody trzeba dolać?'
intro: 'W nowym roztworze masa soli nadal wynosi $30\ \text{g}$ i stanowi $6\%$ całej nowej masy $(300 + x)\ \text{g}$.'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    eq: '0{,}06(300 + x) = 30'
    op: 'Wymnażamy nawias przez $0{,}06$'
    why: 'Liczymy $0{,}06 \cdot 300 = 18$ oraz $0{,}06 \cdot x = 0{,}06x$.'
  - eq: '18 + 0{,}06x = 30'
    op: 'Odejmujemy $18$ od obu stron równania ($\mid -18$)'
    why: 'Zostawiamy wyraz z niewiadomą $x$ sam po lewej stronie.'
  - eq: '0{,}06x = 12'
    op: 'Dzielimy obie strony przez $0{,}06$ ($\mid :0{,}06$)'
    why: 'Przesuwając przecinek o dwa miejsca w prawo w obu liczbach, otrzymujemy proste dzielenie $1200 : 6 = 200$.'
  - eq: 'x = 200'
    op: 'Sprawdzamy stężenie nowego roztworu'
    why: 'Po dolaniu $200\ \text{g}$ wody cały roztwór ma masę $300 + 200 = 500\ \text{g}$, a masa soli to nadal $30\ \text{g}$.'
  - label: 'Krok 2 – Sprawdzenie stężenia'
    eq: '\frac{30}{500} = \frac{6}{100}'
    note: 'Ułamek $\frac{6}{100}$ to dokładnie $6\%$ – wynik zgadza się z treścią!'
result: 'Trzeba dolać **$200\ \text{g}$** czystej wody.'
```

### 5. Zadanie o ruchu – przypomnij sobie wzór s = v · t

> **Zadanie:** Z dwóch miast oddalonych o $180\ \text{km}$ wyjechali jednocześnie naprzeciw siebie rowerzysta ze średnią prędkością $20\ \text{km/h}$ i motocyklista z prędkością $70\ \text{km/h}$. Po jakim czasie się spotkają?

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Naprzeciw siebie: 180 km'
caption: 'Przesuwaj suwak czasu. Rowerzysta i motocyklista ruszają jednocześnie, każdy jedzie swoim pasem.'
height: 460
params: { tryb: zadanie, zadanie: ruch }
controls:
  - { id: t, label: 'Czas jazdy t', type: slider, min: 0, max: 2.5, step: 0.25, value: 0, unit: ' h' }
steps:
  - title: Start
    text: 'Rowerzysta rusza z miasta A ($20\ \text{km/h}$), motocyklista z miasta B ($70\ \text{km/h}$).'
    state: { t: 0, etap: 0 }
  - title: Po godzinie
    text: 'Po $1\ \text{h}$: $20\ \text{km}$ i $70\ \text{km}$. Po $t$ godzinach: $20t$ i $70t$.'
    state: { t: 1, etap: 1 }
  - title: Równanie
    text: 'Spotkają się, gdy razem przejadą całe $180\ \text{km}$: $20t + 70t = 180$. Po $1{,}5\ \text{h}$ brakuje jeszcze $45\ \text{km}$.'
    state: { t: 1.5, etap: 2 }
  - title: Spotkanie
    text: '$90t = 180$, więc $t = 2$. Rowerzysta przejechał $40\ \text{km}$, motocyklista $140\ \text{km}$ – razem $180\ \text{km}$.'
    state: { t: 2, etap: 3 }
parts:
  - id: droga
    name: Droga A – B
    text: '$180\ \text{km}$, kreski co $20\ \text{km}$.'
  - id: rower
    name: Rowerzysta
    text: 'W każdej godzinie $20\ \text{km}$, po $t$ godzinach $20t$.'
  - id: motocykl
    name: Motocyklista
    text: 'W każdej godzinie $70\ \text{km}$, po $t$ godzinach $70t$.'
  - id: rownanie
    name: Równanie
    text: 'Obie drogi razem dają całą odległość między miastami.'
  - id: ruchy
    name: Kolejne kroki
    text: 'Sytuacja → drogi → równanie → rozwiązanie.'
```

```derivation
title: 'Rozwiązanie – po jakim czasie spotkają się rowerzysta i motocyklista?'
intro: 'Niech $t$ oznacza czas jazdy (w godzinach) do momentu spotkania. Rowerzysta przejedzie drogę $20t$, a motocyklista $70t$. Razem pokonają całą odległość między miastami.'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    eq: '20t + 70t = 180'
    op: 'Łączymy wyrazy z niewiadomą $t$'
    why: 'W każdej godzinie rowerzysta i motocyklista zbliżają się do siebie łącznie o $20 + 70 = 90\ \text{km}$.'
  - eq: '90t = 180'
    op: 'Dzielimy obie strony przez $90$ ($\mid :90$)'
    why: 'Dzielenie całej odległości przez sumę prędkości wyznacza czas do spotkania.'
  - eq: 't = 2'
    op: 'Sprawdzamy przebyte drogi w treści zadania'
    why: 'W ciągu $2$ godzin rowerzysta przejedzie $20 \cdot 2 = 40\ \text{km}$, a motocyklista $70 \cdot 2 = 140\ \text{km}$.'
  - label: 'Krok 2 – Sprawdzenie w treści'
    eq: '40 + 140 = 180'
result: 'Rowerzysta i motocyklista spotkają się po **$2$ godzinach**.'
```

## Krytyczne sprawdzanie wyniku – test zdrowego rozsądku

```callout
kind: uwaga
title: 'Wynik matematyczny musi mieć sens w życiu!'
text: |-
  Zawsze na końcu spójrz krytycznie na obliczoną liczbę:
  - Jeśli wyliczona cena, długość boku albo czas wyszły **ujemne** (np. $x = -5\ \text{cm}$), to znak, że w ułożeniu równania lub rachunkach kryje się błąd (albo sytuacja z zadania jest niemożliwa).
  - Jeśli wyliczona liczba osób lub książek wyszła **ułamkiem** (np. $14{,}5$ ucznia), również natychmiast sprawdź obliczenia!
  - W zadaniach z trójkątami sprawdź, czy najdłuższy bok jest krótszy od sumy dwóch pozostałych (warunek trójkąta).
```

## Poćwicz w praktyce

```match
title: 'Przetłumacz zdanie na wyrażenie algebraiczne (x oznacza pierwszą liczbę)'
pairs:
  - { left: 'liczba o 7 większa od x', right: '$x + 7$' }
  - { left: 'liczba 4 razy mniejsza od x', right: '$\frac{x}{4}$' }
  - { left: 'cena x po obniżce o 20%', right: '$0{,}8x$' }
  - { left: 'cena x po podwyżce o 15%', right: '$1{,}15x$' }
  - { left: 'liczba o 3 mniejsza od podwojonej liczby x', right: '$2x - 3$' }
```

```reveal
title: 'Zadanie 1 – buty na wyprzedaży'
prompt: 'Po obniżce ceny o $20\%$ buty sportowe kosztują $192\ \text{zł}$. Ile kosztowały przed obniżką?'
hint: 'Jeśli stara cena to $x$, to po obniżce o $20\%$ zostaje $80\%$ starej ceny, czyli $0{,}8x$.'
intro: 'Niech $x$ oznacza cenę butów przed obniżką (w zł). Po obniżce o $20\%$ cena wynosi $100\% - 20\% = 80\%$ ceny wyjściowej, czyli $0{,}8x$.'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    eq: '0{,}8x = 192'
    op: 'Dzielimy obie strony przez $0{,}8$ ($\mid :0{,}8$)'
    why: 'Dzielenie przez $0{,}8$ daje pełną cenę wyjściową $x$ – wygodnie jest przesunąć przecinek o jedno miejsce w prawo w obu liczbach.'
  - eq: 'x = \frac{1920}{8}'
    op: 'Wykonujemy dzielenie $1920 : 8$'
    why: 'Rozbijamy dzielenie w pamięci: $1600 : 8 = 200$ oraz $320 : 8 = 40$, co daje $240$.'
  - eq: 'x = 240'
    op: 'Sprawdzamy wynik w treści zadania'
    why: 'Obliczamy $20\%$ z $240\ \text{zł}$ (to $48\ \text{zł}$) i odejmujemy obniżkę od starej ceny.'
  - label: 'Krok 2 – Sprawdzenie w treści'
    eq: '240 - 48 = 192'
result: 'Przed obniżką buty kosztowały **$240\ \text{zł}$**.'
```

```reveal
title: 'Zadanie 2 – trójkąt równoramienny'
prompt: 'Obwód trójkąta równoramiennego wynosi $38\ \text{cm}$. Każde z jego ramion jest o $4\ \text{cm}$ dłuższe od podstawy. Oblicz długości boków tego trójkąta.'
hint: 'Oznacz długość podstawy przez $x$. Pamiętaj, że trójkąt równoramienny ma DWA równe ramiona po $x + 4$.'
intro: 'Oznaczamy długość podstawy przez $x$ (w cm), a długość każdego z dwóch równych ramion przez $x + 4$.'
steps:
  - label: 'Krok 1 – Równanie na obwód trójkąta'
    eq: 'x + 2(x + 4) = 38'
    op: 'Wymnażamy nawias przez $2$'
    why: 'Mnożymy każdy wyraz w nawiasie przez $2$: $2 \cdot x = 2x$ oraz $2 \cdot 4 = 8$.'
  - eq: 'x + 2x + 8 = 38'
    op: 'Łączymy wyrazy z $x$'
    why: 'Dodajemy $x + 2x = 3x$, aby uprościć lewą stronę.'
  - eq: '3x + 8 = 38'
    op: 'Odejmujemy $8$ od obu stron równania ($\mid -8$)'
    why: 'Zostawiamy wyraz z niewiadomą $3x$ sam po lewej stronie.'
  - eq: '3x = 30'
    op: 'Dzielimy obie strony przez $3$ ($\mid :3$)'
    why: 'Wyznaczamy długość podstawy $x$.'
  - eq: 'x = 10'
    note: 'Podstawa ma długość $10\ \text{cm}$.'
    op: 'Obliczamy długość ramienia ($x + 4$) i sprawdzamy odpowiedź'
    why: 'Zadanie pyta o długości wszystkich boków trójkąta.'
  - label: 'Krok 2 – Ramię i sprawdzenie'
    text: 'Każde ramię ma długość $10 + 4 = 14\ \text{cm}$. Sprawdzamy obwód:'
    eq: '10 + 14 + 14 = 38'
    note: 'Warunek trójkąta też jest spełniony: $10 + 14 = 24$, a $24 > 14$.'
result: 'Boki trójkąta mają długości **$10\ \text{cm}$, $14\ \text{cm}$ i $14\ \text{cm}$**.'
```

```reveal
title: 'Zadanie 3 – akcja sadzenia drzewek'
prompt: 'Trzy grupy wolontariuszy posadziły razem $135$ drzewek. Grupa B posadziła o $15$ drzewek więcej niż grupa A, a grupa C posadziła $2$ razy więcej drzewek niż grupa A. Ile drzewek posadziła każda grupa?'
hint: 'Oznacz liczbę drzewek grupy A przez $x$ – wtedy obie pozostałe grupy wyrazisz bez ułamków.'
intro: 'Oznaczamy liczbę drzewek grupy A przez $x$. Wtedy grupa B posadziła $x + 15$, a grupa C posadziła $2x$ drzewek.'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    eq: 'x + (x + 15) + 2x = 135'
    op: 'Opuszczamy nawias i łączymy wyrazy z $x$'
    why: 'Dodajemy $x + x + 2x = 4x$, aby uprościć lewą stronę równania.'
  - eq: '4x + 15 = 135'
    op: 'Odejmujemy $15$ od obu stron równania ($\mid -15$)'
    why: 'Zostawiamy wyraz z niewiadomą $4x$ sam po lewej stronie.'
  - eq: '4x = 120'
    op: 'Dzielimy obie strony przez $4$ ($\mid :4$)'
    why: 'Wyznaczamy liczbę drzewek posadzonych przez grupę A.'
  - eq: 'x = 30'
    note: 'Grupa A posadziła $30$ drzewek.'
    op: 'Doliczamy wyniki grup B i C oraz sprawdzamy sumę'
    why: 'Grupa B posadziła $30 + 15 = 45$ drzewek, a grupa C $2 \cdot 30 = 60$ drzewek.'
  - label: 'Krok 2 – Sprawdzenie w treści'
    eq: '30 + 45 + 60 = 135'
result: 'Grupa A posadziła **$30$**, grupa B **$45$**, a grupa C **$60$** drzewek.'
```

## Sprawdź się

```quiz
title: 'Zadania tekstowe z jedną niewiadomą'
questions:
  - question: 'Suma trzech kolejnych liczb całkowitych wynosi $78$. Które równanie poprawnie opisuje tę sytuację (gdy najmniejszą liczbę oznaczymy przez $x$)?'
    options:
      - text: '$x + (x + 1) + (x + 2) = 78$'
        correct: true
      - text: '$3x = 78$'
        feedback: 'To byłaby suma trzech TAKICH SAMYCH liczb, a nie kolejnych!'
      - text: '$x + (x + 2) + (x + 4) = 78$'
        feedback: 'To są trzy kolejne liczby parzyste lub nieparzyste, a nie po prostu kolejne liczby całkowite.'
      - text: '$x \cdot (x + 1) \cdot (x + 2) = 78$'
        feedback: 'Zadanie mówi o sumie (dodawaniu), a nie o iloczynie (mnożeniu).'
    explanation: |
      Kolejne liczby całkowite różnią się o $1$, więc są to $x$, $x + 1$ oraz $x + 2$. Ich suma wynosi $78$:

      $$
      x + (x + 1) + (x + 2) = 78
      $$

      $$
      3x + 3 = 78
      $$

      $$
      3x = 75
      $$

      $$
      x = 25
      $$

      Szukane liczby to $25$, $26$ i $27$.
  - question: 'Kasia jest o $4$ lata starsza od Marka. Razem mają $26$ lat. Ile lat ma Kasia?'
    options:
      - text: '$15$ lat'
        correct: true
      - text: '$11$ lat'
        feedback: '$11$ lat ma Marek! Zwróć uwagę, że pytanie dotyczy wieku Kasi.'
      - text: '$13$ lat'
      - text: '$17$ lat'
    explanation: |
      Marek ma $x$ lat, a Kasia $x + 4$ lata. Układamy równanie na sumę wieku:

      $$
      x + (x + 4) = 26
      $$

      $$
      2x + 4 = 26
      $$

      $$
      2x = 22
      $$

      $$
      x = 11
      $$

      Tyle lat ma Marek. Kasia jest o $4$ lata starsza:

      $$
      11 + 4 = 15\ \text{lat}
      $$
  - question: 'Dwa pociągi wyjechały jednocześnie z tego samego dworca w przeciwnych kierunkach z prędkościami $60\ \text{km/h}$ i $80\ \text{km/h}$. Po ilu godzinach odległość między nimi wyniesie $350\ \text{km}$?'
    options:
      - text: 'po $2{,}5$ godziny'
        correct: true
      - text: 'po $2$ godzinach'
        feedback: 'Po $2$ godzinach oddalą się od siebie o $2 \cdot (60 + 80) = 280\ \text{km}$.'
      - text: 'po $3$ godzinach'
        feedback: 'Po $3$ godzinach odległość wyniesie $3 \cdot 140 = 420\ \text{km}$.'
      - text: 'po $5$ godzinach'
    explanation: |
      Pociągi jadą w przeciwnych kierunkach, więc ich drogi dodajemy:

      $$
      60t + 80t = 350
      $$

      $$
      140t = 350
      $$

      Dzielimy obie strony przez $140$:

      $$
      t = \frac{350}{140}
      $$

      $$
      t = 2{,}5\ \text{h}
      $$
  - question: 'Do $200\ \text{g}$ syropu o stężeniu $20\%$ cukru dolano $x\ \text{g}$ wody i otrzymano napój o stężeniu $8\%$. Ile wody dolano?'
    options:
      - text: '$300\ \text{g}$'
        correct: true
      - text: '$500\ \text{g}$'
        feedback: '$500\ \text{g}$ to łączna masa całego napoju po dolaniu wody! Wody dolano $500 - 200 = 300\ \text{g}$.'
      - text: '$200\ \text{g}$'
      - text: '$100\ \text{g}$'
    explanation: |
      Masa samego cukru nie zmienia się i wynosi:

      $$
      20\% \cdot 200 = 40\ \text{g}
      $$

      W nowym napoju cukier stanowi $8\%$ całej masy $(200 + x)$:

      $$
      0{,}08(200 + x) = 40
      $$

      Dzielimy obie strony przez $0{,}08$:

      $$
      200 + x = 500
      $$

      Odejmujemy $200$ od obu stron:

      $$
      x = 300\ \text{g}
      $$
  - question: 'Uczeń rozwiązywał zadanie o liczbie książek na dwóch półkach i z ułożonego równania wyszło mu $x = 12{,}5$. Jaki wniosek należy z tego wyciągnąć?'
    options:
      - text: 'Trzeba sprawdzić treść i równanie – liczba książek musi być liczbą całkowitą nieujemną.'
        correct: true
      - text: 'Należy zaokrąglić wynik do $13$ i uznać zadanie za rozwiązane.'
        feedback: 'W zadaniu z równaniem nie zaokrąglamy błędnego wyniku na siłę – najpierw sprawdzamy, czy nie ma pomyłki w równaniu albo sprzeczności w treści.'
      - text: 'To znaczy, że na półce leży połowa książki.'
      - text: 'Równanie ma nieskończenie wiele rozwiązań.'
    explanation: 'Wynik niezgodny z naturą opisywanej wielkości (ułamek książki) to wyraźny sygnał, by skontrolować równanie lub stwierdzić, że sytuacja z treści jest niemożliwa.'
```

## Podsumowanie

- Zanim ułożysz równanie, **zapisz dane skrótowo** (lista, szkic geometryczny lub tabelka) – to najszybszy sposób na zrozumienie związków między liczbami.
- Wybieraj niewiadomą $x$ **sprytnie**: tak, by uniknąć ułamków i zbędnych nawiasów (najczęściej to wielkość najmniejsza lub ta, do której odnoszą się pozostałe).
- W zadaniach z roztworami pamiętaj, że przy dolewaniu wody **masa substancji rozpuszczonej się nie zmienia**, a rośnie masa całego roztworu.
- Zawsze sprawdzaj odpowiedź **w treści zadania** (a nie tylko w swoim równaniu), upewnij się, o co dokładnie pyta zadanie, i oceń sensowność wyniku.
