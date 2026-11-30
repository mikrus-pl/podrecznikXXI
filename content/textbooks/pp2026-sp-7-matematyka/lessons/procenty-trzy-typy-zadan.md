---
title: "Trzy filary procentów: jaki procent, procent liczby i szukanie całości"
requirements: ["kl7-8.1.1", "kl7-8.1.1.a", "kl7-8.1.1.b", "kl7-8.1.1.c"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz sens procentu jako jednej setnej całości i sprawnie zamienisz procent na ułamek zwykły lub dziesiętny,'
  - 'rozpoznasz trzy podstawowe typy zadań procentowych i dobierzesz do każdego właściwy rachunek,'
  - 'obliczysz całą liczbę ($100\%$) na podstawie jej procentu metodą przez $1\%$ oraz równaniem,'
  - 'policzysz w pamięci najczęstsze procenty ($50\%$, $25\%$, $10\%$, $5\%$, $1\%$) w codziennych sytuacjach.'
keywords: [procent, ułamek dziesiętny, procent liczby, całość, równanie, jeden procent]
---

## Po co światu procenty?

Spójrz na ekran telefonu: w rogu świeci ikona baterii z napisem **$40\%$**. Na pudełku z sokiem widzisz napis **„$25\%$ owoców”**, a w szkolnym turnieju koszykówki ktoś trafia $18$ rzutów z $24$ prób. Dlaczego w takich sytuacjach prawie nikt nie mówi „dwie piąte baterii” albo „osiemnaście dwudziestych czwartych rzutów”?

Bo ułamki o różnych mianownikach trudno porównywać na pierwszy rzut oka. Co jest lepszym wynikiem: $18$ trafień z $24$ prób czy $21$ trafień z $30$ prób? Gdy sprowadzimy oba wyniki do **tego samego mianownika $100$**, odpowiedź widać natychmiast: $75\%$ kontra $70\%$.

```callout
kind: definicja
title: Co to właściwie jest jeden procent?
text: 'Słowo **procent** pochodzi z łacińskiego *pro centum*, czyli „na sto”. Jeden procent ($1\%$) to po prostu **jedna setna część całości**: $1\% = \frac{1}{100} = 0{,}01$. Cała liczba lub cały obiekt to zawsze $100\% = \frac{100}{100} = 1$.'
```

```scene
model: matematyka/setka-procentow
title: Sto kratek – procent to setna część
caption: 'Całość to kwadrat ze 100 kratek, jedna kratka to 1%. Przesuń suwak albo kliknij kratkę – obok ten sam kawałek jako procent, ułamek zwykły i ułamek dziesiętny.'
height: 440
controls:
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 35, unit: "%" }
  - { id: czesci, label: Równe części ułamka, type: toggle, value: true }
steps:
  - title: Jedna kratka to 1%
    text: 'Kwadrat to cała wielkość, czyli $100\%$. Jedna kratka to jedna setna: $1\% = \frac{1}{100} = 0{,}01$.'
    focus: kratka
    state: { p: 1, czesci: false }
  - title: 35 kratek to 35%
    text: 'Zamalowanych $35$ kratek ze $100$ to $35\% = \frac{35}{100} = 0{,}35$ – ułamek o mianowniku $100$ w przebraniu.'
    focus: zapis
    state: { p: 35, czesci: false }
  - title: Bateria 40%
    text: 'Napis $40\%$ na baterii to $40$ kratek ze $100$: $\frac{40}{100} = \frac{2}{5} = 0{,}4$, czyli dwie z pięciu równych części.'
    focus: czesci
    state: { p: 40, czesci: true }
  - title: 18 trafień z 24 prób
    text: 'Ułamek $\frac{18}{24}$ skracamy do $\frac{3}{4}$. Trzy ćwiartki kwadratu to $75$ kratek, czyli $75\%$.'
    focus: czesci
    state: { p: 75, czesci: true }
  - title: Procenty do zapamiętania
    text: '$50\%$ to połowa kwadratu, $25\%$ – ćwiartka, $10\%$ – jeden wiersz, $5\%$ – pół wiersza. Przesuń suwak i sprawdź każdy z nich.'
    focus: siatka
    state: { p: 10, czesci: true }
parts:
  - id: siatka
    name: Całość = 100%
    text: 'Cały kwadrat to $100\%$, czyli $1$. Jest podzielony na $100$ jednakowych kratek.'
  - id: kratka
    name: Jedna kratka = 1%
    text: '$1\% = \frac{1}{100} = 0{,}01$ – jedna setna całości.'
  - id: zamalowane
    name: Zamalowane kratki
    text: 'Tyle kratek ze $100$, ile procent. Kliknij kratkę, żeby ustawić procent.'
  - id: czesci
    name: Równe części
    text: 'Grube linie dzielą kwadrat na tyle równych części, ile ma mianownik ułamka skróconego (np. $75\% = \frac{3}{4}$ – cztery ćwiartki).'
  - id: zapis
    name: Trzy zapisy
    text: 'Ten sam kawałek jako procent, ułamek zwykły i ułamek dziesiętny.'
```

Wyobraź sobie kwadrat podzielony na $100$ jednakowych kratek. Każda pojedyncza kratka to dokładnie $1\%$. Jeśli zamalujesz $35$ kratek, masz $35\% = \frac{35}{100} = 0{,}35$. To znaczy, że **procent to po prostu ułamek o mianowniku $100$ w przebraniu** – ze znakiem $\%$ zamiast kreski ułamkowej i liczby $100$ pod spodem!

### Szybkie przechodzenie między procentem a ułamkiem

Zanim rozwiążemy zadania, warto mieć w małym palcu zamianę w obie strony:

- **Procent $\to$ ułamek dziesiętny:** dzielimy przez $100$ (przesuwamy przecinek o $2$ miejsca w lewo), np. $45\% = 0{,}45$, $7\% = 0{,}07$, $125\% = 1{,}25$, $2{,}5\% = 0{,}025$.
- **Ułamek dziesiętny $\to$ procent:** mnożymy przez $100$ i dopisujemy znak $\%$, np. $0{,}6 = 60\%$, $0{,}04 = 4\%$, $1{,}8 = 180\%$.

Niektóre procenty pojawiają się tak często, że dobrze znać ich ułamkowe „bliźniaki” z pamięci:

| procent | ułamek zwykły | ułamek dziesiętny | szybki sposób w pamięci |
|---|---|---|---|
| $50\%$ | $\frac{1}{2}$ | $0{,}5$ | podziel przez $2$ |
| $25\%$ | $\frac{1}{4}$ | $0{,}25$ | podziel przez $4$ |
| $20\%$ | $\frac{1}{5}$ | $0{,}2$ | podziel przez $5$ |
| $10\%$ | $\frac{1}{10}$ | $0{,}1$ | podziel przez $10$ (przesuń przecinek o $1$ miejsce w lewo) |
| $5\%$ | $\frac{1}{20}$ | $0{,}05$ | weź połowę z $10\%$ |
| $1\%$ | $\frac{1}{100}$ | $0{,}01$ | podziel przez $100$ (przesuń przecinek o $2$ miejsca w lewo) |

## Trzy filary zadań procentowych

W prawie każdym zadaniu z procentami występują trzy elementy: **całość** ($100\%$), **część** oraz **procent**, jaki ta część stanowi. Dwa z tych elementów znasz, a trzeciego szukasz. Stąd biorą się dokładnie **trzy filary obliczeń procentowych**.

### Filar 1: Jakim procentem jednej liczby jest druga?

*Przykład z boiska:* W meczu koszykówki padło $18$ celnych rzutów na $24$ oddane. Jaki procent rzutów był celny? Zauważmy też, że licznik może być **większy** od mianownika – sprawdźmy od razu, jakim procentem liczby $25$ jest liczba $30$!

```derivation
title: 'Filar 1 – Jakim procentem jednej liczby jest druga?'
intro: 'Zapisujemy iloraz części przez całość (bazę), skracamy ułamek i mnożymy przez $100\%$.'
steps:
  - label: 'Przykład 1 – $18$ celnych rzutów z $24$ prób'
    eq: '\frac{18}{24} \cdot 100\%'
    op: 'Skracamy ułamek $\frac{18}{24}$ przez $6$'
    why: 'Uproszczenie ułamka do $\frac{3}{4}$ od razu pozwala policzyć procent w pamięci.'
  - eq: '\frac{3}{4} \cdot 100\%'
    op: 'Mnożymy $\frac{3}{4}$ przez $100\%$'
    why: 'Ćwiartka ze $100\%$ to $25\%$, więc trzy ćwiartki dają $3 \cdot 25\% = 75\%$.'
  - eq: '75\%'
  - label: 'Przykład 2 – Jakim procentem liczby $25$ jest liczba $30$?'
    eq: '\frac{30}{25} \cdot 100\%'
    op: 'Skracamy ułamek $\frac{30}{25}$ przez $5$'
    why: 'Bazą jest $25$, więc trafia do mianownika; po skróceniu dostajemy $\frac{6}{5}$.'
  - eq: '\frac{6}{5} \cdot 100\%'
    op: 'Mnożymy $\frac{6}{5}$ przez $100\%$'
    why: 'Jedna piąta ze $100\%$ to $20\%$, więc sześć piątych to $6 \cdot 20\% = 120\%$ (ponad całość!).'
  - eq: '120\%'
result: 'Celnych było **$75\%$** rzutów, a liczba $30$ stanowi **$120\%$** liczby $25$.'
```

```callout
kind: uwaga
title: Co trafia do mianownika?
text: 'W pytaniu „jakim procentem liczby $B$ jest liczba $A$?” **bazą ($100\%$) jest zawsze liczba, do której porównujemy** (ta po słowach „liczby…”, „z…”, „spośród…”). To ona wędruje do mianownika: $\frac{A}{B} \cdot 100\%$.'
```

### Filar 2: Obliczanie procentu danej liczby

*Przykład z telefonu:* Powerbank ma pojemność $5000\ \text{mAh}$, a wskaźnik pokazuje $40\%$ naładowania. Ile $\text{mAh}$ energii zostało w środku?

Słówko „z” oznacza w matematyce **mnożenie**. Zamieniamy procent na ułamek i mnożymy przez całość:

```derivation
title: 'Filar 2 – Obliczamy 40% z 5000 mAh'
steps:
  - label: 'Krok 1 – Zamiana procentu na ułamek dziesiętny'
    eq: '40\%\ \text{z}\ 5000\ \text{mAh}'
    op: 'Zamieniamy $40\%$ na $0{,}4$ i słówko „z” na mnożenie'
    why: 'Procent to setna część całości: $40\% = \frac{40}{100} = 0{,}4$.'
  - eq: '0{,}4 \cdot 5000\ \text{mAh}'
    op: 'Wykonujemy mnożenie'
    why: 'Można też pomyśleć: $10\%$ z $5000$ to $500$, więc $40\%$ to $4 \cdot 500 = 2000$.'
  - eq: '2000\ \text{mAh}'
result: 'W powerbanku zostało **$2000\ \text{mAh}$** energii.'
```

```scene
model: matematyka/klocki-rabatu
title: 15% z 240 zł – z klocków
caption: 'Kwota to pasek = 100%, pocięty na 10 klocków po 10%. Ustaw procent: wybrane klocki świecą od prawego końca, a pod paskiem jeden klocek w powiększeniu.'
height: 440
controls:
  - { id: cena, label: Kwota, type: slider, min: 10, max: 400, step: 10, value: 240, unit: zł }
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 15, unit: "%" }
steps:
  - title: 240 zł to 100%
    text: 'Cała kwota to pasek, czyli $100\%$. Tniemy go na $10$ równych klocków – każdy to $10\%$, czyli $240 : 10 = 24\ \text{zł}$.'
    focus: pasek
    state: { cena: 240, p: 0 }
  - title: 10% to jeden klocek
    text: '$10\%$ z $240\ \text{zł}$ to jeden klocek: $24\ \text{zł}$. Wystarczy przesunąć przecinek o jedno miejsce w lewo.'
    focus: klocek-10
    state: { cena: 240, p: 10 }
  - title: 5% to pół klocka
    text: 'Połowa klocka to $5\%$: $24 : 2 = 12\ \text{zł}$.'
    focus: lupa
    state: { cena: 240, p: 15 }
  - title: 15% = 10% + 5%
    text: 'Razem $24 + 12 = 36\ \text{zł}$. Rachunkowo wychodzi to samo: $0{,}15 \cdot 240 = 36\ \text{zł}$.'
    focus: rachunek
    state: { cena: 240, p: 15 }
  - title: Twoja kolej
    text: 'Ile to $35\%$ z $240\ \text{zł}$? Złóż wynik w pamięci z $3$ klocków i połówki, a potem ustaw suwak procentu i sprawdź.'
    state: { cena: 240, p: 0 }
parts:
  - id: pasek
    name: Kwota = 100%
    text: 'Cały pasek to cała kwota, czyli $100\%$. Jest pocięty na $10$ równych klocków po $10\%$.'
  - id: klocek-10
    name: Klocki 10%
    text: 'Jeden klocek to $10\%$, czyli jedna dziesiąta kwoty: dzielimy przez $10$.'
  - id: klocek-5
    name: Klocek 5%
    text: '$5\%$ to połowa klocka $10\%$.'
  - id: klocek-1
    name: Klocki 1%
    text: '$1\%$ to dziesiąta część klocka $10\%$, czyli kwota podzielona przez $100$.'
  - id: lupa
    name: Klocek w powiększeniu
    text: 'Jeden klocek $10\%$ pocięty na pół (dwa razy po $5\%$) i na dziesięć cienkich pasków (po $1\%$).'
  - id: rachunek
    name: Rachunek
    text: 'Procent rozłożony na klocki i ten sam rozkład w złotówkach.'
```

A ile wynosi $15\%$ z $240\ \text{zł}$? Możesz wybrać jedną z dwóch równie dobrych dróg:

- **Rachunkowo:** $0{,}15 \cdot 240 = 36\ \text{zł}$.
- **W pamięci („z klocków”):** $10\%$ z $240$ to $24$, a $5\%$ to połowa z $24$, czyli $12$. Razem: $24 + 12 = 36\ \text{zł}$!

### Filar 3: Szukanie całości (100%) na podstawie jej procentu

To najważniejszy filar, przy którym łatwo o pośpiech.

*Przykład z hulajnogą:* Na promocji wpłacasz zaliczkę $360\ \text{zł}$, która stanowi $40\%$ ceny całej hulajnogi. Ile kosztuje cała hulajnoga?

```scene
model: matematyka/punkty-procentowe
title: Szukamy całości – zejdź do 1%
caption: 'Górny pasek to szukana całość (100%), dolny – część, którą znamy. Fioletowy pasek to 1%. Suwak „Krok rozwiązania” prowadzi od 1% do całości i sprawdzenia.'
height: 440
params: { tryb: cofanie, znany: 40, wartosc: 360, nazwaCalosci: 'cena hulajnogi', nazwaZnana: 'zaliczka', zmianaOpis: '' }
controls:
  - { id: etap, label: Krok rozwiązania, type: slider, min: 0, max: 3, step: 1, value: 3 }
steps:
  - title: 40% to 360 zł
    text: 'Zaliczka $360\ \text{zł}$ to $40\%$ ceny – $4$ klocki po $10\%$. Całej ceny ($100\%$) jeszcze nie znamy.'
    focus: znane
    state: { etap: 0 }
  - title: Najpierw 1%
    text: 'Dzielimy przez $40$: $1\% \to 360 : 40 = 9\ \text{zł}$ – cienki fioletowy pasek.'
    focus: jeden-procent
    state: { etap: 1 }
  - title: Potem 100%
    text: 'Sto takich pasków: $100\% \to 9 \cdot 100 = 900\ \text{zł}$. Krócej: $360 : 0{,}4 = 900\ \text{zł}$.'
    focus: calosc
    state: { etap: 2 }
  - title: Sprawdzenie w przód
    text: '$0{,}4 \cdot 900 = 360\ \text{zł}$ – zgadza się. Całość jest ponad dwa razy większa od zaliczki, jak trzeba.'
    focus: sprawdzenie
    state: { etap: 3 }
  - title: 12% trasy to 42 km
    text: 'Ten sam sposób: $1\% \to 42 : 12 = 3{,}5\ \text{km}$.'
    focus: jeden-procent
    state: { znany: 12, wartosc: 42, jedn: km, nazwaCalosci: 'cała trasa', nazwaZnana: 'znany odcinek', etap: 1 }
  - title: Cała trasa
    text: '$100\% \to 3{,}5 \cdot 100 = 350\ \text{km}$, a sprawdzenie: $0{,}12 \cdot 350 = 42\ \text{km}$.'
    focus: sprawdzenie
    state: { znany: 12, wartosc: 42, jedn: km, nazwaCalosci: 'cała trasa', nazwaZnana: 'znany odcinek', etap: 3 }
parts:
  - id: calosc
    name: Całość = 100%
    text: 'Szukana wielkość. Pasek ma $10$ klocków po $10\%$; wypełnia się, gdy policzymy $100\%$.'
  - id: znane
    name: Znana część
    text: 'Ta część, którą podaje zadanie – w tej samej skali co całość.'
  - id: jeden-procent
    name: Jeden procent
    text: 'Znaną kwotę dzielimy przez liczbę procentów: tak dostajemy $1\%$.'
  - id: sprawdzenie
    name: Rachunek i sprawdzenie
    text: '$1\% \cdot 100 = 100\%$, a na koniec liczymy procent z wyniku i porównujemy z danymi.'
```

Nie znamy całości ($100\%$), ale wiemy, ile wynosi jej $40\%$. Możemy policzyć to na **dwa niezawodne sposoby** – warto opanować oba!

```steps
title: 'Dwa sposoby na szukanie całości: 40% ceny to 360 zł'
steps:
  - icon: 1️⃣
    title: 'Sposób 1: Metoda przez 1% (intuicyjna)'
    text: 'Skoro $40\%$ to $360\ \text{zł}$, to ile wynosi jeden procent? Dzielimy obie strony przez $40$: $1\% \to 360 : 40 = 9\ \text{zł}$. Teraz mnożymy przez $100$, żeby dostać całość: $100\% \to 9 \cdot 100 = 900\ \text{zł}$.'
  - icon: 2️⃣
    title: 'Sposób 2: Równanie z niewiadomą x (uniwersalne)'
    text: 'Oznaczamy całą cenę literą $x$. Zdanie „$40\%$ z $x$ równa się $360$” tłumaczymy na język algebry: $0{,}4 \cdot x = 360$. Dzielimy obie strony przez $0{,}4$ (czyli $3600 : 4$) i dostajemy $x = 900\ \text{zł}$.'
  - icon: ✅
    title: 'Zawsze zrób 2-sekundowe sprawdzenie!'
    text: 'Policzymy teraz $40\%$ z otrzymanego wyniku: $0{,}4 \cdot 900 = 360\ \text{zł}$. Zgadza się co do grosza!'
done: 'Oba sposoby prowadzą do tej samej odpowiedzi: 900 zł.'
```

Zobaczmy jeszcze jeden przykład, w którym procent nie jest „okrągły”: **$12\%$ długości trasy rowerowej wynosi $42\ \text{km}$. Jak długa jest cała trasa?**

```derivation
title: 'Filar 3 – Szukanie całej trasy (12% to 42 km)'
intro: 'Rozwiązujemy zadanie na oba sposoby: metodą przez $1\%$ oraz za pomocą równania.'
steps:
  - label: 'Sposób 1 – Przez $1\%$'
    eq: '1\% \to 42 : 12 = 3{,}5\ \text{km}'
    op: 'Mnożymy wartość $1\%$ przez $100$'
    why: 'Skoro jeden procent trasy ma $3{,}5\ \text{km}$, to cała trasa ($100\%$) jest sto razy dłuższa.'
  - eq: '100\% \to 3{,}5 \cdot 100 = 350\ \text{km}'
  - label: 'Sposób 2 – Równaniem'
    eq: '0{,}12 \cdot x = 42'
    op: 'Dzielimy obie strony przez $0{,}12$'
    why: 'Szukamy nieznanej całości $x$, więc dzielimy znaną część przez ułamek $0{,}12$.'
  - eq: 'x = 42 : 0{,}12'
    op: 'Przesuwamy przecinek o $2$ miejsca w prawo w obu liczbach'
    why: 'Dzięki temu dzielimy przez wygodną liczbę całkowitą $12$.'
  - eq: 'x = 4200 : 12'
    op: 'Wykonujemy dzielenie'
    why: 'Obliczamy pełną długość trasy.'
  - eq: 'x = 350\ \text{km}'
    note: 'Sprawdzenie: $0{,}12 \cdot 350\ \text{km} = 42\ \text{km}$ – zgadza się!'
result: 'Cała trasa rowerowa ma długość **$350\ \text{km}$**.'
```

```callout
kind: wskazowka
title: Jak rozpoznać, czy mnożyć, czy dzielić?
text: 'Zapytaj siebie: **czy szukam kawałka znanej całości, czy całej liczby na podstawie kawałka?** Jeśli znasz $100\%$ i szukasz części – mnożysz przez ułamek (np. $0{,}35 \cdot 80 = 28$). Jeśli znasz część i szukasz $100\%$ – dzielisz przez ułamek (np. $42 : 0{,}12 = 350$) albo schodzisz do $1\%$ i mnożysz przez $100$.'
```

## Poćwicz rozpoznawanie i liczenie

Najpierw sprawdź, czy bezbłędnie łączysz codzienne pytania z odpowiednim typem obliczenia.

```match
title: Połącz pytanie z właściwym rachunkiem
pairs:
  - { left: 'Ile wynosi $35\%$ z $80\ \text{zł}$?', right: '$0{,}35 \cdot 80 = 28\ \text{zł}$' }
  - { left: 'Jakim procentem liczby $40$ jest $14$?', right: '$\frac{14}{40} \cdot 100\% = 35\%$' }
  - { left: 'Liczba, której $25\%$ wynosi $18$', right: '$18 : 0{,}25 = 72$' }
  - { left: 'Jakim procentem liczby $20$ jest $25$?', right: '$\frac{25}{20} \cdot 100\% = 125\%$' }
  - { left: 'Liczba, której $15\%$ wynosi $60$', right: '$60 : 0{,}15 = 400$' }
```

Teraz spróbuj samodzielnie rozwiązać dwa zadania na kartce, a potem odsłoń rozwiązanie.

```reveal
title: 'Zadanie 1: Wynik ze sprawdzianu'
prompt: 'Na sprawdzianie z matematyki można zdobyć maksymalnie $32$ punkty. Zosia zdobyła $28$ punktów. Jaki procent możliwych punktów uzyskała?'
hint: 'Całość ($100\%$) to $32$ punkty. Zapisz ułamek $\frac{28}{32}$, skróć go przez $4$, a potem zamień na ułamek dziesiętny i na procent.'
steps:
  - label: 'Krok 1 – Ułamek (część przez całość)'
    eq: '\frac{28}{32}'
    op: 'Skracamy licznik i mianownik przez $4$'
    why: 'Liczba $4$ jest największym wspólnym dzielnikiem liczb $28$ i $32$, więc otrzymujemy prostszy ułamek.'
  - eq: '\frac{7}{8}'
    op: 'Zamieniamy ułamek zwykły na dziesiętny ($7 : 8$)'
    why: 'Ułamek dziesiętny łatwo zamienić na procent przez pomnożenie przez $100\%$.'
  - label: 'Krok 2 – Zamiana na procent'
    eq: '0{,}875'
    op: 'Mnożymy przez $100\%$'
    why: 'Przesuwamy przecinek o $2$ miejsca w prawo i dopisujemy znak $\%$.'
  - eq: '87{,}5\%'
result: '**Odpowiedź:** Zosia uzyskała **$87{,}5\%$** możliwych punktów.'
```

```reveal
title: 'Zadanie 2: Suszenie jabłek'
prompt: 'Podczas suszenia jabłka tracą większość wody i zostaje tylko $18\%$ ich początkowej masy. Ile kilogramów świeżych jabłek trzeba przygotować, aby otrzymać $4{,}5\ \text{kg}$ suszonych plasterków?'
hint: 'Szukamy całej masy świeżych jabłek ($100\%$), wiedząc, że $18\%$ tej masy to $4{,}5\ \text{kg}$. Użyj równania $0{,}18 \cdot x = 4{,}5$ albo policz najpierw $1\%$.'
intro: 'Oznaczamy szukany ciężar świeżych jabłek ($100\%$) literą $x$. Wiemy, że $18\%$ z $x$ wynosi $4{,}5\ \text{kg}$.'
steps:
  - label: 'Sposób 1 – Równaniem'
    eq: '0{,}18 \cdot x = 4{,}5'
    op: 'Dzielimy obie strony równania przez $0{,}18$'
    why: 'Szukamy całej wielkości $x$, więc dzielimy znaną część przez ułamek odpowiadający $18\%$.'
  - eq: 'x = 4{,}5 : 0{,}18'
    op: 'Przesuwamy przecinek o $2$ miejsca w prawo w obu liczbach'
    why: 'Wygodniej dzielić przez liczbę całkowitą $18$ niż przez ułamek $0{,}18$.'
  - eq: 'x = 450 : 18'
    op: 'Wykonujemy dzielenie'
    why: 'Sprawdzamy, ile razy $18$ mieści się w $450$.'
  - eq: 'x = 25\ \text{kg}'
  - label: 'Sposób 2 – Przez $1\%$ (sprawdzenie)'
    eq: '1\% \to 4{,}5 : 18 = 0{,}25\ \text{kg}'
    op: 'Mnożymy wartość jednego procentu przez $100$'
    why: 'Cała masa świeżych jabłek stanowi $100\%$.'
  - eq: '100\% \to 0{,}25 \cdot 100 = 25\ \text{kg}'
    note: 'Sprawdzenie w przód: $0{,}18 \cdot 25\ \text{kg} = 4{,}5\ \text{kg}$ – zgadza się!'
result: '**Odpowiedź:** Trzeba przygotować **$25\ \text{kg}$** świeżych jabłek.'
```

```callout
kind: ciekawostka
title: Sztuczka z zamianą miejscami!
text: 'Czy wiesz, że **$16\%$ z $25$** to dokładnie tyle samo co **$25\%$ z $16$**? Sprawdź: $\frac{16}{100} \cdot 25 = \frac{25}{100} \cdot 16 = 4$! Bo w mnożeniu kolejność czynników nie ma znaczenia. Zamiast męczyć się z $32\%$ z $50$, policz w głowie $50\%$ z $32$ – od razu widać, że to $16$!'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi $15\%$ z kwoty $600\ \text{zł}$?'
    options:
      - text: '$90\ \text{zł}$'
        correct: true
      - text: '$40\ \text{zł}$'
        feedback: 'To byłoby $600 : 15$. Tutaj szukamy procentu danej liczby, czyli mnożymy: $0{,}15 \cdot 600 = 90\ \text{zł}$ (albo $10\% = 60\ \text{zł}$ i $5\% = 30\ \text{zł}$, razem $90\ \text{zł}$).'
      - text: '$75\ \text{zł}$'
        feedback: 'Sprawdź raz jeszcze: $10\%$ z $600$ to $60$, a $5\%$ to połowa z $60$, czyli $30$. Razem $60 + 30 = 90\ \text{zł}$.'
      - text: '$9\ \text{zł}$'
        feedback: 'To jest $1{,}5\%$, a nie $15\%$ – przecinek przesunięto o jedno miejsce za daleko.'
  - question: 'Jakim procentem liczby $80$ jest liczba $12$?'
    options:
      - text: '$15\%$'
        correct: true
      - text: '$12\%$'
        feedback: '$12$ stanowiłoby $12\%$ liczby $100$, a naszą bazą jest $80$. Oblicz $\frac{12}{80} \cdot 100\%$.'
      - text: '$9{,}6\%$'
        feedback: 'Tutaj obliczono $12\%$ z $80$, a pytanie brzmi: jakim procentem liczby $80$ jest $12$? Dzielimy $\frac{12}{80} = \frac{3}{20} = 15\%$.'
      - text: '$20\%$'
        feedback: '$20\%$ z $80$ to $16$, czyli za dużo. Skróć ułamek $\frac{12}{80}$ przez $4$: otrzymasz $\frac{3}{20} = \frac{15}{100} = 15\%$.'
  - question: 'Wiadomo, że $35\%$ pewnej liczby wynosi $140$. Ile wynosi cała ta liczba?'
    options:
      - text: '$400$'
        correct: true
      - text: '$49$'
        feedback: '$49$ to $35\%$ z $140$, ale my szukamy całej liczby ($100\%$), której kawałkiem jest $140$! Podziel $140$ przez $0{,}35$ lub znajdź $1\%$: $140 : 35 = 4$.'
      - text: '$350$'
        feedback: 'Sprawdź: $35\%$ z $350$ to $122{,}5$, a powinno wyjść $140$. Skoro $1\% = 140 : 35 = 4$, to $100\% = 400$.'
      - text: '$280$'
        feedback: 'Jeśli $140$ byłoby równe $50\%$, całość wynosiłaby $280$. Tutaj $140$ to mniej niż połowa ($35\%$), więc całość musi być większa niż $280$.'
  - question: 'W klasie jest $25$ osób, z czego $11$ przyjeżdża do szkoły rowerem. Jaki procent klasy NIE przyjeżdża rowerem?'
    options:
      - text: '$56\%$'
        correct: true
      - text: '$44\%$'
        feedback: 'Uwaga na słowo NIE w pytaniu! $44\%$ to osoby jadące rowerem ($\frac{11}{25}$). Pozostałe $25 - 11 = 14$ osób to $\frac{14}{25} = 56\%$.'
      - text: '$14\%$'
        feedback: '$14$ to liczba osób, a nie procent. Żeby zamienić ją na procent z $25$, oblicz $\frac{14}{25} \cdot 100\% = 56\%$.'
      - text: '$64\%$'
        feedback: 'Sprawdź odejmowanie: $25 - 11 = 14$, a $\frac{14}{25} = \frac{56}{100} = 56\%$.'
  - question: 'Która z poniższych wartości jest największa?'
    options:
      - text: '$25\%$ liczby $140$'
        correct: true
      - text: '$20\%$ liczby $150$'
        feedback: '$20\%$ z $150$ to $30$, natomiast $25\%$ z $140$ (czyli ćwierć ze $140$) to $35$.'
      - text: '$50\%$ liczby $64$'
        feedback: '$50\%$ z $64$ to $32$. Porównaj to z jedną czwartą liczby $140$.'
      - text: '$10\%$ liczby $310$'
        feedback: '$10\%$ z $310$ to $31$, a $25\%$ z $140$ daje $35$.'
```

## Podsumowanie

- **Jeden procent** to jedna setna całości: $1\% = \frac{1}{100} = 0{,}01$, a cała wielkość to zawsze $100\%$.
- **Filar 1 (jaki procent?):** dzielisz część przez bazę ($100\%$) i mnożysz przez $100\%$: $\frac{A}{B} \cdot 100\%$.
- **Filar 2 (procent z liczby):** zamieniasz procent na ułamek i mnożysz przez całość, np. $15\%$ z $240$ to $0{,}15 \cdot 240 = 36$.
- **Filar 3 (szukanie całości $100\%$):** albo znajdujesz $1\%$ i mnożysz przez $100$, albo układasz proste równanie $p \cdot x = \text{część}$ i dzielisz przez ułamek $p$.
- Zawsze warto na koniec sprawdzić wynik w głowie: jeśli $40\%$ wyszło $360$, to całość musi być wyraźnie większa od $360$ (a nawet ponad dwa razy większa!).
