---
title: "Doświadczenia losowe i prawdopodobieństwo: rzut kostką, monetą i kule"
requirements: ["kl7-8.4.6"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz, czym jest doświadczenie losowe, wynik elementarny, zdarzenie losowe oraz kiedy wyniki są równie prawdopodobne,'
  - 'obliczysz prawdopodobieństwo zdarzenia ze wzoru P(A) = m/n dla rzutu monetą, kostką oraz losowania kuli z urny,'
  - 'rozpoznasz zdarzenie pewne, niemożliwe i dopełniające oraz obalisz słynny błąd hazardzisty.'
keywords: [prawdopodobieństwo, doświadczenie losowe, wynik elementarny, zdarzenie pewne, zdarzenie niemożliwe, zdarzenie dopełniające, błąd hazardzisty]
---

## Szóstka na start i rzut monetą przed meczem

Znasz ten moment w grze planszowej, kiedy musisz wyrzucić szóstkę, żeby wyjść pionkiem z bazy? Albo chwilę przed meczem piłki nożnej, gdy sędzia podrzuca monetę, żeby rozstrzygnąć, kto zaczyna?

Przed rzutem **nie wiemy**, co wypadnie – ale doskonale wiemy, **co w ogóle może wypaść** (na monecie orzeł albo reszka, na kostce liczba od 1 do 6). Co więcej, czujemy intuicyjnie, że wyrzucenie liczby parzystej na kostce jest o wiele łatwiejsze niż trafienie samej szóstki.

Matematyka potrafi tę intuicję zamienić w dokładną liczbę – **prawdopodobieństwo**. Zamiast mówić nieprecyzyjnie „raczej małe szanse” albo „całkiem prawdopodobne”, powiemy dokładnie: $\frac{1}{6}$, $\frac{1}{2}$ albo $75\%$.

## Elementarne pojęcia od zera: co tu właściwie znaczy każde słowo?

Zanim zapiszemy pierwszy wzór, rozłóżmy cztery słowa, które będą pojawiać się w każdym zadaniu z tego działu:

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Rzut kostką – wyniki i zdarzenia
caption: 'Po lewej wszystkie wyniki elementarne; te, które sprzyjają zdarzeniu A, są podświetlone. „losuj” rzuca raz, „+10”, „+100”, „+1000” – całą serię (można ją zatrzymać), „↺” – nowe losowanie. Wykres pokazuje częstość A po każdym rzucie.'
height: 470
params: { widok: symulator, doswiadczenie: kostka, zdarzenie: parzysta, proby: 0 }
controls:
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    options: [{ value: parzysta, label: parzysta }, { value: pierwsza, label: pierwsza }, { value: podzielna-3, label: 'podzielna przez 3' }, { value: wieksza-2, label: 'więcej niż 2' }, { value: szostka, label: szóstka }, { value: siedem, label: '7 oczek' }, { value: 1-6, label: 'od 1 do 6' }]
steps:
  - title: Doświadczenie losowe
    text: 'Rzut kostką to doświadczenie losowe: wiemy, co **może** wypaść, ale nie wiemy, co wypadnie. Kliknij **losuj** kilka razy.'
    state: { zdarzenie: parzysta, proby: 0 }
  - title: Sześć wyników elementarnych
    text: 'Każda ścianka to jeden **wynik elementarny**: 1, 2, 3, 4, 5, 6. Na dobrze wyważonej kostce wszystkie są **równie prawdopodobne**.'
    state: { zdarzenie: parzysta, proby: 0 }
  - title: 'Zdarzenie A: liczba parzysta'
    text: 'Zdarzenie to zbiór wyników, o które pytamy. Liczbie parzystej **sprzyjają** 3 wyniki: 2, 4 i 6. Pasują 3 z 6, więc $P(A) = \frac{3}{6} = \frac{1}{2}$.'
    state: { zdarzenie: parzysta, proby: 0 }
  - title: Liczba pierwsza
    text: 'Sprzyjają 2, 3 i 5 – jedynka nie jest liczbą pierwszą! Znowu 3 wyniki z 6: $P = \frac{3}{6} = \frac{1}{2}$.'
    state: { zdarzenie: pierwsza, proby: 0 }
  - title: Niemożliwe i pewne
    text: 'Siedmiu oczkom nie sprzyja żaden wynik: $P = \frac{0}{6} = 0$. Zmień zdarzenie na „od 1 do 6” – sprzyjają wszystkie i $P = \frac{6}{6} = 1$.'
    state: { zdarzenie: siedem, proby: 0 }
  - title: Tysiąc rzutów
    text: 'Po 1000 rzutach szóstka wypadła mniej więcej co szósty raz – częstość leży blisko $\frac{1}{6} \approx 0{,}167$. Dorzuć kolejne serie.'
    state: { zdarzenie: szostka, proby: 1000 }
parts:
  - id: zdarzenie
    name: Zdarzenie A
    text: 'O jaki wynik pytamy. Pod spodem – doświadczenie i liczba wszystkich wyników.'
  - id: wyniki
    name: Wyniki elementarne
    text: 'Wszystkie ścianki kostki. Podświetlone sprzyjają zdarzeniu A, biała obwódka – ostatni rzut.'
  - id: ostatni
    name: Ostatni rzut
    text: 'Co wypadło w ostatnim rzucie.'
  - id: czestosc
    name: Częstość
    text: 'Ile razy A zaszło, podzielone przez liczbę rzutów. Zmienia się z każdym rzutem.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: '$P(A) = \frac{m}{n}$: wyniki sprzyjające przez wszystkie wyniki. Nie zależy od tego, co wypadło.'
  - id: wykres
    name: Wykres częstości
    text: 'Zielona linia – częstość po kolejnych rzutach (oś prób rośnie dziesięciokrotnie: 1, 10, 100…). Przerywana – $P(A)$.'
  - id: losowanie
    name: Losowanie
    text: '„losuj” – jeden rzut, „+10”, „+100”, „+1000” – seria (w trakcie przycisk zatrzymuje ją i wznawia), „↺” – od nowa.'
```

1. **Doświadczenie losowe** – to czynność (np. rzut monetą, rzut kostką, wylosowanie kuli z zamkniętego pudełka), którą można powtarzać w tych samych warunkach, znamy zbiór wszystkich możliwych rezultatów, ale przed próbą nie umiemy przewidzieć dokładnego wyniku.
2. **Wynik elementarny** – pojedynczy, niepodzielny rezultat doświadczenia. W rzucie kostką jest $6$ wyników elementarnych: $1, 2, 3, 4, 5, 6$.
3. **Zdarzenie losowe** – zbiór wybranych wyników, o których pytamy. Zdarzenia oznaczamy wielkimi literami, np. $A$ – „wypadła liczba parzysta”. Zdarzeniu $A$ **sprzyjają** trzy wyniki elementarne: $2$, $4$ i $6$.
4. **Wyniki równie prawdopodobne** – żaden z pojedynczych wyników nie jest faworyzowany. Symetryczna moneta, dobrze wyważona sześcienna kostka albo identyczne w dotyku, dokładnie wymieszane kule w urnie dają każdemu wynikowi taką samą szansę.

```callout
kind: uwaga
title: Nie zawsze wyniki są równie prawdopodobne!
text: 'Jeśli rzucasz pinezką, to może ona upaść ostrzem do góry albo na bok – są dwa wyniki, ale **nie mają** po $50\%$ szans! Tak samo na kole fortuny, w którym pole „wygrana” zajmuje ćwiartkę tarczy, a pole „przegrana” trzy ćwiartki. Klasyczny wzór na prawdopodobieństwo działa wyłącznie wtedy, gdy wszystkie pojedyncze wyniki elementarne mają **jednakową szansę**.'
```

## Klasyczny wzór na prawdopodobieństwo i skala od 0 do 1

Jeśli w doświadczeniu losowym jest $n$ **równie prawdopodobnych** wyników elementarnych, a spośród nich $m$ wyników sprzyja zdarzeniu $A$, to prawdopodobieństwo zdarzenia $A$ wynosi po prostu:

$$
P(A) = \frac{m}{n}
$$

Czyli: **ile wyników nam pasuje**, podzielone przez **ile jest wszystkich możliwych wyników**.

Ponieważ liczba pasujących wyników $m$ nie może być ujemna ani większa od wszystkich wyników $n$ (zawsze $0 \le m \le n$), prawdopodobieństwo każdego zdarzenia mieści się zawsze między $0$ a $1$:

$$
0 \le P(A) \le 1
$$

Prawdopodobieństwo możemy zapisywać jako ułamek zwykły (najlepiej skrócony!), ułamek dziesiętny albo procent – na przykład $\frac{1}{4}$, czyli $0{,}25$ albo $25\%$.

| Rodzaj zdarzenia | Wartość P(A) | Co to znaczy? | Przykład (rzut kostką sześcienną) |
|---|---|---|---|
| **Zdarzenie niemożliwe** | $P(A) = 0$ ($0\%$) | Nie może się nigdy wydarzyć ($m = 0$) | Wypadnie $7$ oczek |
| **Mało prawdopodobne** | blisko $0$ | Zdarza się rzadko | Wypadnie $6$ oczek ($P = \frac{1}{6} \approx 16{,}7\%$) |
| **Szanse pół na pół** | $P(A) = \frac{1}{2} = 0{,}5$ ($50\%$) | Tyle samo wyników za, co przeciw | Wypadnie liczba parzysta ($P = \frac{3}{6} = \frac{1}{2}$) |
| **Bardzo prawdopodobne** | blisko $1$ | Zdarza się niemal za każdym razem | Wypadnie mniej niż $6$ oczek ($P = \frac{5}{6} \approx 83{,}3\%$) |
| **Zdarzenie pewne** | $P(A) = 1$ ($100\%$) | Wydarzy się zawsze ($m = n$) | Wypadnie liczba naturalna od $1$ do $6$ |

```callout
kind: definicja
title: Zdarzenie dopełniające (przeciwne)
text: 'Zdarzenie dopełniające do zdarzenia $A$ oznaczamy przez $A^\prime$ – oznacza ono, że zdarzenie $A$ **nie zaszło**. Ponieważ albo zajdzie $A$, albo nie zajdzie $A$, ich prawdopodobieństwa sumują się do jedynki: $P(A) + P(A^\prime) = 1$, czyli $P(A^\prime) = 1 - P(A)$.'
```

Dlaczego wzór $P(A^\prime) = 1 - P(A)$ jest tak wygodny? Zobacz na przykładzie szkolnej loterii.

```derivation
title: 'Przykład – Los przegrywający przez zdarzenie dopełniające'
intro: 'W szkolnej loterii przygotowano **20 losów**, z czego tylko **3 są wygrywające**. Obliczmy prawdopodobieństwo wylosowania losu przegrywającego.'
steps:
  - label: 'Krok 1 – Zapisanie wzoru na zdarzenie dopełniające'
    eq: 'P(\text{przegrana}) = 1 - P(\text{wygrana})'
    op: 'Podstawiamy prawdopodobieństwo wygranej $P(\text{wygrana}) = \frac{3}{20}$'
    why: 'Zamiast liczyć wszystkie losy puste, odejmujemy od jedynki szansę na los wygrywający ($3$ spośród $20$).'
  - label: 'Krok 2 – Podstawienie danych'
    eq: 'P(\text{przegrana}) = 1 - \frac{3}{20}'
    op: 'Zapisujemy $1$ jako $\frac{20}{20}$ i odejmujemy liczniki'
    why: 'Wspólny mianownik $20$ pozwala od razu obliczyć różnicę: $20 - 3 = 17$.'
  - label: 'Krok 3 – Wynik w postaci ułamka zwykłego'
    eq: 'P(\text{przegrana}) = \frac{17}{20}'
    op: 'Rozszerzamy ułamek przez $5$, aby uzyskać mianownik $100$'
    why: 'Mianownik $100$ pozwala łatwo zapisać prawdopodobieństwo jako ułamek dziesiętny i procent.'
  - label: 'Krok 4 – Zapis dziesiętny i procentowy'
    eq: 'P(\text{przegrana}) = \frac{85}{100} = 0{,}85'
    note: 'W procentach to dokładnie $85\%$.'
result: 'Prawdopodobieństwo wylosowania losu przegrywającego wynosi $\frac{17}{20}$, czyli $0{,}85$ ($85\%$).'
```

## Moneta, kostka i urna w praktyce

### Przykład 1: Rzut symetryczną sześcienną kostką

```derivation
title: 'Przykład 1 – Trzy zdarzenia w rzucie sześcienną kostką'
intro: 'Wszystkich równie prawdopodobnych wyników jest $n = 6$, czyli $\{1, 2, 3, 4, 5, 6\}$. Obliczmy prawdopodobieństwo zdarzeń $A$, $B$ i $C$.'
steps:
  - label: 'Zdarzenie $A$ – wypadnie liczba pierwsza'
    text: 'Liczby pierwsze na kostce to $2$, $3$ i $5$ (pamiętaj, że $1$ **nie jest** liczbą pierwszą!), więc $m = 3$.'
    eq: 'P(A) = \frac{3}{6}'
    op: 'Skracamy ułamek przez $3$'
    why: 'Dzielimy licznik i mianownik przez ich wspólny dzielnik $3$, aby otrzymać ułamek nieskracalny.'
  - eq: 'P(A) = \frac{1}{2}'
    op: 'Przechodzimy do zdarzenia $B$ – liczba podzielna przez $3$'
    why: 'Spośród wyników od $1$ do $6$ przez $3$ dzielą się tylko $3$ oraz $6$, więc mamy $m = 2$ wyniki sprzyjające.'
  - label: 'Zdarzenie $B$ – wypadnie liczba podzielna przez $3$'
    eq: 'P(B) = \frac{2}{6}'
    op: 'Skracamy ułamek przez $2$'
    why: 'Dzielimy licznik i mianownik przez $2$, aby uprościć wynik.'
  - eq: 'P(B) = \frac{1}{3}'
    op: 'Przechodzimy do zdarzenia $C$ – liczba większa od $2$'
    why: 'Warunek spełniają cztery wyniki: $\{3, 4, 5, 6\}$, czyli $m = 4$.'
  - label: 'Zdarzenie $C$ – wypadnie liczba większa od $2$'
    eq: 'P(C) = \frac{4}{6}'
    op: 'Skracamy ułamek przez $2$'
    why: 'Zawsze zapisujemy wynik końcowy w najprostszej, skróconej postaci.'
  - eq: 'P(C) = \frac{2}{3}'
result: 'Otrzymujemy: $P(A) = \frac{1}{2}$, $P(B) = \frac{1}{3}$ oraz $P(C) = \frac{2}{3}$.'
```

### Przykład 2: Losowanie jednej kuli z urny
W nieprzezroczystym worku leżą jednakowe w dotyku kule: **4 czerwone**, **3 zielone** i **5 niebieskich**. Losujemy jedną kulę bez podglądania.

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Jedna kula z worka
caption: 'W worku 12 kul. Kule sprzyjające zdarzeniu A są podświetlone, a przy dopełnieniu kule „nie A” są fioletowe. Losując serię, za każdym razem wrzucamy kulę z powrotem.'
height: 470
params: { widok: symulator, doswiadczenie: kula, czerwone: 4, zielone: 3, niebieskie: 5, zdarzenie: czerwona, dopelnienie: false }
controls:
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    options: [{ value: czerwona, label: czerwona }, { value: zielona, label: zielona }, { value: niebieska, label: niebieska }, { value: nie-zielona, label: 'nie zielona' }, { value: zolta, label: żółta }]
  - { id: dopelnienie, label: Pokaż dopełnienie, type: toggle, value: false }
steps:
  - title: Dwanaście kul, nie trzy kolory
    text: 'Wynikiem elementarnym jest **konkretna kula**, a nie kolor. W worku jest $4 + 3 + 5 = 12$ kul, więc $n = 12$.'
    state: { zdarzenie: czerwona, dopelnienie: false }
  - title: Kula czerwona
    text: 'Czerwonej kuli sprzyjają 4 kule z 12: $P = \frac{4}{12} = \frac{1}{3}$.'
    state: { zdarzenie: czerwona, dopelnienie: false }
  - title: Kula zielona
    text: 'Zielonych jest 3: $P = \frac{3}{12} = \frac{1}{4}$. Kolory nie mają po $\frac{1}{3}$ – niebieskich jest najwięcej, więc niebieska ma szansę $\frac{5}{12}$.'
    state: { zdarzenie: zielona, dopelnienie: false }
  - title: 'Nie zielona – przez dopełnienie'
    text: 'Fioletowe są kule zielone – zdarzenie dopełniające. $P(\text{nie zielona}) = 1 - \frac{1}{4} = \frac{3}{4}$.'
    state: { zdarzenie: nie-zielona, dopelnienie: true }
  - title: Kula żółta
    text: 'Żółtych kul w worku nie ma: $P = \frac{0}{12} = 0$ – zdarzenie niemożliwe.'
    state: { zdarzenie: zolta, dopelnienie: false }
  - title: Tysiąc losowań
    text: 'Po 1000 losowaniach (kula wraca do worka) częstość czerwonej kuli jest blisko $\frac{1}{3} \approx 0{,}333$.'
    state: { zdarzenie: czerwona, dopelnienie: false, proby: 1000 }
parts:
  - id: zdarzenie
    name: Zdarzenie A
    text: 'O jaką kulę pytamy i co jest w worku.'
  - id: wyniki
    name: Kule w worku
    text: 'Każda kula to osobny wynik elementarny. Podświetlone sprzyjają zdarzeniu A.'
  - id: ostatni
    name: Ostatnio wylosowana
    text: 'Kula z ostatniego losowania i jej nazwa (C – czerwona, Z – zielona, N – niebieska).'
  - id: czestosc
    name: Częstość
    text: 'Ile razy A zaszło, przez liczbę losowań.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Kule sprzyjające przez wszystkie kule – ułamek skrócony.'
  - id: wykres
    name: Wykres częstości
    text: 'Częstość po kolejnych losowaniach i przerywana linia $P(A)$.'
  - id: losowanie
    name: Losowanie
    text: 'Jedno losowanie albo seria; „↺” – od nowa.'
```

```derivation
title: 'Przykład 2 – Losowanie jednej kuli z worka'
intro: 'W worku leżą $4$ kule czerwone, $3$ zielone i $5$ niebieskich. Obliczmy prawdopodobieństwo wylosowania poszczególnych kolorów.'
steps:
  - label: 'Krok 1 – Liczba wszystkich kul'
    eq: 'n = 4 + 3 + 5 = 12'
    op: 'Obliczamy prawdopodobieństwo kuli czerwonej ($4$ kule z $12$)'
    why: 'Każda z $12$ kul w worku jest osobnym, równie prawdopodobnym wynikiem elementarnym.'
  - label: 'Krok 2 – Kula czerwona'
    eq: 'P(\text{czerwona}) = \frac{4}{12}'
    op: 'Skracamy ułamek przez $4$'
    why: 'Dzielimy licznik i mianownik przez $4$, aby zapisać wynik w najprostszej postaci.'
  - eq: 'P(\text{czerwona}) = \frac{1}{3}'
    op: 'Obliczamy prawdopodobieństwo kuli zielonej ($3$ z $12$) i niebieskiej ($5$ z $12$)'
    why: 'Podstawiamy liczby kul kolejnych kolorów do tego samego wzoru $\frac{m}{12}$.'
  - label: 'Krok 3 – Kula zielona i kula niebieska'
    eq: 'P(\text{zielona}) = \frac{3}{12} = \frac{1}{4}'
    note: 'W procentach to $25\%$. Dla kuli niebieskiej mamy $P(\text{niebieska}) = \frac{5}{12}$ (ułamek nieskracalny).'
    op: 'Wykorzystujemy zdarzenie dopełniające dla „nie zielona”'
    why: 'Zamiast osobno dodawać kule czerwone i niebieskie, wystarczy odjąć szansę kuli zielonej od $1$.'
  - label: 'Krok 4 – Kula, która nie jest zielona'
    eq: 'P(\text{nie zielona}) = 1 - P(\text{zielona})'
    op: 'Podstawiamy $P(\text{zielona}) = \frac{1}{4}$'
    why: 'Znamy już to prawdopodobieństwo z poprzedniego kroku.'
  - eq: 'P(\text{nie zielona}) = 1 - \frac{1}{4} = \frac{3}{4}'
    note: 'W procentach to $75\%$. Bezpośrednie zliczenie daje dokładnie tyle samo: $4 + 5 = 9$ kul z $12$, czyli $\frac{9}{12} = \frac{3}{4}$.'
    op: 'Sprawdzamy szansę wylosowania kuli żółtej'
    why: 'W worku nie ma ani jednej kuli żółtej, więc $m = 0$.'
  - label: 'Krok 5 – Kula żółta (zdarzenie niemożliwe)'
    eq: 'P(\text{żółta}) = \frac{0}{12} = 0'
result: 'Prawdopodobieństwa wynoszą: czerwona $\frac{1}{3}$, zielona $\frac{1}{4}$ ($25\%$), niebieska $\frac{5}{12}$, nie zielona $\frac{3}{4}$ ($75\%$) oraz żółta $0$.'
```

Zauważ ważny szczegół: mimo że w worku są tylko 3 kolory, szanse kolorów **nie** wynoszą po $\frac{1}{3}$! Wynikiem elementarnym nie jest „kolor”, lecz **konkretna pojedyncza kula** spośród $12$ kul.

## Błąd hazardzisty: czy moneta pamięta poprzednie rzuty?

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Rzuty monetą – częstość i prawdopodobieństwo
caption: 'Rzucaj monetą pojedynczo albo seriami. Zielona linia to częstość orła po kolejnych rzutach, przerywana – prawdopodobieństwo $\frac{1}{2}$. Oś prób rośnie dziesięciokrotnie: 1, 10, 100, 1000, 10 000.'
height: 470
params: { widok: symulator, doswiadczenie: moneta, zdarzenie: orzel, proby: 0 }
controls:
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    options: [{ value: orzel, label: orzeł }, { value: reszka, label: reszka }]
steps:
  - title: Jeden rzut
    text: 'Moneta ma dwa równie prawdopodobne wyniki, więc $P(\text{orzeł}) = \frac{1}{2}$. Kliknij **losuj** kilka razy i patrz na wykres.'
    state: { zdarzenie: orzel, proby: 0 }
  - title: Dziesięć rzutów
    text: 'Po 10 rzutach częstość orła często jest daleko od $\frac{1}{2}$ – tu wyszło 6 orłów na 10. To zwykłe wahania losowe.'
    state: { zdarzenie: orzel, proby: 10 }
  - title: Tysiąc rzutów
    text: 'Im więcej rzutów, tym bliżej przerywanej linii leży częstość. Po 1000 rzutach jest już blisko $0{,}5$ – dorzuć kolejne serie.'
    state: { zdarzenie: orzel, proby: 1000 }
  - title: Moneta nie pamięta
    text: 'Kliknij **↺** i zacznij od nowa: przy kilku rzutach wykres za każdym razem wygląda inaczej, a przy tysiącach rzutów za każdym razem zbliża się do $\frac{1}{2}$. Żaden rzut nie „wyrównuje rachunku”: każdy ma szansę $\frac{1}{2}$.'
    state: { zdarzenie: orzel, proby: 0 }
parts:
  - id: zdarzenie
    name: Zdarzenie A
    text: 'Pytamy o orła (albo o reszkę).'
  - id: wyniki
    name: Wyniki elementarne
    text: 'Orzeł (O) i reszka (R). Podświetlony – wynik sprzyjający A, obwódka – ostatni rzut.'
  - id: ostatni
    name: Ostatni rzut
    text: 'Co wypadło w ostatnim rzucie.'
  - id: czestosc
    name: Częstość
    text: 'Liczba orłów przez liczbę rzutów.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Zawsze $\frac{1}{2}$ – niezależnie od tego, co wypadło wcześniej.'
  - id: wykres
    name: Wykres częstości
    text: 'Na początku linia skacze, a potem coraz ciaśniej przylega do $\frac{1}{2}$.'
  - id: losowanie
    name: Losowanie
    text: 'Jeden rzut albo seria; w trakcie serii przycisk ją zatrzymuje i wznawia.'
```

Wyobraź sobie taką scenę: rzucamy uczciwą monetą pięć razy pod rząd i za każdym razem wypada **orzeł**: O, O, O, O, O. Zaraz nastąpi szósty rzut.

Ktoś obok mówi z pełnym przekonaniem: *„Teraz na pewno wypadnie reszka! Pięć orłów pod rząd to już za dużo – moneta musi wyrównać rachunek!”*

Czy ta osoba ma rację? **ABSOLUTNIE NIE!**

Moneta to kawałek metalu. Nie ma mózgu, notesu ani poczucia sprawiedliwości. Nie „pamięta”, że przed chwilą pięć razy spadła na orła. W szóstym rzucie szansa na reszkę wynosi nadal **dokładnie $\frac{1}{2}$** (i na orła też dokładnie $\frac{1}{2}$)!

```callout
kind: zapamietaj
title: Błąd hazardzisty – nie daj się nabrać!
text: 'Przekonanie, że po serii takich samych wyników „należy się” wreszcie wynik przeciwny, nazywamy **błędem hazardzisty**. Skąd bierze się ta pułapka? Ludzie mylą dwie zupełnie różne rzeczy: **szansę całej serii sześciu orłów z rzędu** (która z góry jest mała: $\frac{1}{64}$) z **szansą jednego kolejnego rzutu**, gdy pięć orłów już się wydarzyło (ta wynosi zawsze dokładnie $\frac{1}{2}$!).'
```

Ta sama prawda dotyczy kostki w planszówce i numerów na loterii. Jeśli przez pięć kolejek nie wypadła szóstka, to w szóstej kolejce kostka nie jest ani trochę „bardziej skłonna” wyrzucić szóstkę – szansa to wciąż dokładnie $\frac{1}{6}$.

## Ćwiczenia i małe doświadczenie do domu

```flashcards
title: Fiszki z kluczowymi pojęciami
cards:
  - { front: 'Klasyczny wzór na prawdopodobieństwo zdarzenia $A$', back: '$P(A) = \frac{m}{n}$, gdzie $m$ to liczba wyników sprzyjających, a $n$ to liczba wszystkich równie prawdopodobnych wyników.' }
  - { front: 'W jakim przedziale zawsze leży prawdopodobieństwo?', back: 'Zawsze $0 \le P(A) \le 1$ (czyli od $0\%$ do $100\%$). Liczby ujemne i większe od $1$ nigdy nie mogą być prawdopodobieństwem!' }
  - { front: 'Zdarzenie pewne a zdarzenie niemożliwe', back: 'Zdarzenie pewne zachodzi zawsze ($P = 1$). Zdarzenie niemożliwe nie zachodzi nigdy ($P = 0$).' }
  - { front: 'Wzór na prawdopodobieństwo zdarzenia dopełniającego $A^\prime$', back: '$P(A^\prime) = 1 - P(A)$. Przydaje się zwłaszcza przy pytaniach typu „nie wypadnie...” albo „co najmniej jeden...”.' }
  - { front: 'Na czym polega błąd hazardzisty?', back: 'Na fałszywym przekonaniu, że po serii np. samych orłów rośnie szansa na reszkę w kolejnym rzucie. Moneta nie ma pamięci – w każdym rzucie szansa wynosi nadal $\frac{1}{2}$.' }
```

```order
task: 'Ułóż zdarzenia od NAJMNIEJSZEGO do NAJWIĘKSZEGO prawdopodobieństwa:'
items:
  - 'Wyrzucenie 8 oczek na sześciennej kostce'
  - 'Wylosowanie 1 losu wygrywającego spośród 20 losów'
  - 'Wyrzucenie szóstki na sześciennej kostce'
  - 'Wyrzucenie orła w rzucie symetryczną monetą'
  - 'Wyrzucenie liczby oczek mniejszej od 6 na kostce'
  - 'Wyrzucenie liczby od 1 do 6 na sześciennej kostce'
```

```reveal
title: Zadanie 1 – karteczki z numerami od 1 do 20
prompt: 'W kapeluszu znajduje się 20 karteczek z liczbami naturalnymi od $1$ do $20$. Losujemy jedną karteczkę. Oblicz prawdopodobieństwo, że wylosowana liczba: (a) jest podzielna przez $4$, (b) NIE jest podzielna przez $4$, (c) jest liczbą dwucyfrową.'
hint: 'Wypisz wielokrotności czwórki do 20, a w podpunkcie (b) użyj zdarzenia dopełniającego. W (c) pamiętaj, że 10 jest już liczbą dwucyfrową!'
intro: 'Wszystkich równie prawdopodobnych wyników elementarnych jest $n = 20$.'
steps:
  - label: 'Podpunkt (a) – Liczba podzielna przez $4$'
    text: 'Wielokrotności czwórki od $1$ do $20$ to $\{4, 8, 12, 16, 20\}$, czyli $m = 5$ wyników sprzyjających.'
    eq: 'P(A) = \frac{5}{20}'
    op: 'Skracamy ułamek przez $5$'
    why: 'Dzielimy licznik i mianownik przez $5$, aby otrzymać ułamek nieskracalny.'
  - eq: 'P(A) = \frac{1}{4}'
    note: 'W procentach to $25\%$.'
    op: 'W podpunkcie (b) stosujemy zdarzenie dopełniające $A^\prime$'
    why: '„Niepodzielna przez $4$” to przeciwieństwo zdarzenia $A$, więc wystarczy odjąć $P(A)$ od $1$.'
  - label: 'Podpunkt (b) – Liczba niepodzielna przez $4$'
    eq: 'P(A^\prime) = 1 - \frac{1}{4}'
    op: 'Odejmujemy ułamek od jedynki ($\frac{4}{4} - \frac{1}{4}$)'
    why: 'Całość zapisujemy jako cztery ćwiartki i zabieramy jedną z nich.'
  - eq: 'P(A^\prime) = \frac{3}{4}'
    note: 'W procentach to $75\%$.'
    op: 'W podpunkcie (c) liczymy, ile karteczek ma liczby dwucyfrowe'
    why: 'Liczb jednocyfrowych (od $1$ do $9$) jest $9$, więc dwucyfrowych (od $10$ do $20$) zostaje $20 - 9 = 11$.'
  - label: 'Podpunkt (c) – Liczba dwucyfrowa'
    eq: 'P(C) = \frac{11}{20}'
    op: 'Rozszerzamy ułamek przez $5$, aby zapisać go jako ułamek dziesiętny i procent'
    why: 'Po pomnożeniu licznika i mianownika przez $5$ dostajemy mianownik $100$.'
  - eq: 'P(C) = \frac{55}{100} = 0{,}55'
    note: 'W procentach to $55\%$.'
result: '(a) $P(A) = \frac{1}{4}$ ($25\%$), (b) $P(A^\prime) = \frac{3}{4}$ ($75\%$), (c) $P(C) = \frac{11}{20}$, czyli $0{,}55$ ($55\%$).'
```

```reveal
title: Zadanie 2 – zagadkowa zawartość pudełka (zadanie odwrotne)
prompt: 'W pudełku jest **6 kul białych** i pewna liczba kul czarnych. Prawdopodobieństwo wylosowania kuli białej wynosi $\frac{2}{5}$. Ile kul czarnych znajduje się w pudełku?'
hint: 'Oznacz liczbę kul czarnych przez $x$. Wtedy wszystkich kul jest $6 + x$, więc $\frac{6}{6 + x} = \frac{2}{5}$.'
intro: 'Niech $x$ oznacza liczbę kul czarnych. Wszystkich kul w pudełku jest wtedy $6 + x$.'
steps:
  - label: 'Krok 1 – Ułożenie równania z prawdopodobieństwa'
    eq: '\frac{6}{6 + x} = \frac{2}{5}'
    op: 'Rozszerzamy prawy ułamek przez $3$, aby wyrównać liczniki'
    why: 'Po lewej stronie w liczniku jest $6$, a po prawej $2$. Mnożąc licznik i mianownik prawego ułamka przez $3$, dostaniemy ten sam licznik $6$ (można też pomnożyć na krzyż: $30 = 2(6 + x)$).'
  - label: 'Krok 2 – Dwa ułamki o takim samym liczniku'
    eq: '\frac{6}{6 + x} = \frac{6}{15}'
    op: 'Porównujemy mianowniki obu ułamków'
    why: 'Skoro liczniki są równe, mianowniki też muszą być równe – wszystkich kul w pudełku jest więc $15$.'
  - label: 'Krok 3 – Wyznaczenie liczby wszystkich kul'
    eq: '6 + x = 15'
    op: 'Odejmujemy $6$ od obu stron równania'
    why: 'Od wszystkich $15$ kul odejmujemy $6$ kul białych, żeby otrzymać liczbę kul czarnych.'
  - label: 'Krok 4 – Liczba kul czarnych'
    eq: 'x = 9'
    note: 'Sprawdzenie: wszystkich kul jest $6 + 9 = 15$, a ułamek $\frac{6}{15}$ po skróceniu przez $3$ daje dokładnie $\frac{2}{5}$.'
result: 'W pudełku znajduje się **$9$ kul czarnych**.'
```

```reveal
title: Doświadczenie do domu – 30 rzutów monetą
prompt: 'Weź zwykłą monetę i wykonaj **30 rzutów**, zapisując kolejno `O` (orzeł) lub `R` (reszka). Oblicz udział orłów (liczbę orłów podzieloną przez $30$). Czy wyszło dokładnie $15$ orłów? A jaka najdłuższa seria tych samych wyników się pojawiła?'
hint: 'Nie zdziw się, jeśli dostaniesz np. 13 albo 17 orłów – to zupełnie normalne wahania losowe!'
answer: |
  W 30 rzutach wynik nie musi wynosić dokładnie $15$ orłów (bardzo często wypada od $12$ do $18$). Im **więcej** rzutów wykonamy (np. 300 albo 3000), tym bliżej teoretycznego $0{,}5$ znajdzie się udział orłów. Co ciekawe, w serii 30 losowych rzutów niemal zawsze pojawia się ciąg co najmniej 4 takich samych wyników pod rząd – prawdziwa losowość wcale nie układa się równiutko na przemian `O, R, O, R`!
```

## Sprawdź się

```quiz
title: 'Sprawdź się: prawdopodobieństwo klasyczne'
questions:
  - question: 'Która z poniższych liczb NIE może być prawdopodobieństwem żadnego zdarzenia losowego?'
    options:
      - text: '$\frac{5}{4}$'
        correct: true
      - text: '$0$'
        feedback: 'Zero to prawdopodobieństwo zdarzenia niemożliwego – jak najbardziej poprawne!'
      - text: '$1$'
        feedback: 'Jedynka to prawdopodobieństwo zdarzenia pewnego – jak najbardziej poprawne!'
      - text: '$0{,}01$'
        feedback: 'Liczba $0{,}01$ (czyli $1\%$) leży między $0$ a $1$, więc może być prawdopodobieństwem.'
    explanation: 'Prawdopodobieństwo zawsze spełnia warunek $0 \le P(A) \le 1$. Ułamek $\frac{5}{4} = 1{,}25$ jest większy od $1$, więc nie może być prawdopodobieństwem.'
  - question: 'W urnie jest 5 kul czerwonych, 4 niebieskie i 6 zielonych. Losujemy jedną kulę. Jakie jest prawdopodobieństwo, że wylosowana kula NIE jest niebieska?'
    options:
      - text: '$\frac{11}{15}$'
        correct: true
      - text: '$\frac{4}{15}$'
        feedback: 'To prawdopodobieństwo wylosowania kuli niebieskiej, a pytanie dotyczy kuli, która NIE jest niebieska.'
      - text: '$\frac{2}{3}$'
        feedback: 'Policz jeszcze raz wszystkie kule: $5 + 4 + 6 = 15$, a kul innych niż niebieskie jest $5 + 6 = 11$.'
      - text: '$\frac{11}{14}$'
        feedback: 'Wszystkich kul w urnie jest $5 + 4 + 6 = 15$, nie $14$.'
    explanation: |
      Wszystkich kul jest $5 + 4 + 6 = 15$, z czego $4$ są niebieskie. Korzystamy ze wzoru na zdarzenie dopełniające:

      $$
      P(\text{nie niebieska}) = 1 - \frac{4}{15}
      $$

      $$
      P(\text{nie niebieska}) = \frac{11}{15}
      $$
  - question: 'Rzucamy raz symetryczną sześcienną kostką. Jakie jest prawdopodobieństwo wyrzucenia liczby będącej dzielnikiem liczby 6?'
    options:
      - text: '$\frac{2}{3}$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: 'Czy wszystkie dzielniki liczby 6 zostały policzone? Pamiętaj o $1$ i o samej liczbie $6$!'
      - text: '$\frac{1}{3}$'
        feedback: 'Dzielniki liczby 6 to $1, 2, 3$ oraz $6$ – aż cztery wyniki z sześciu.'
      - text: '$\frac{5}{6}$'
        feedback: 'Liczby $4$ i $5$ nie dzielą liczby $6$ bez reszty.'
    explanation: |
      Dzielnikami liczby $6$ na kostce są $1, 2, 3$ i $6$, czyli $4$ wyniki z $6$:

      $$
      P = \frac{4}{6}
      $$

      Po skróceniu przez $2$:

      $$
      P = \frac{2}{3}
      $$
  - question: 'Uczciwą kostką rzucono trzy razy i za każdym razem wypadła szóstka. Jakie jest prawdopodobieństwo wyrzucenia szóstki w czwartym rzucie?'
    options:
      - text: 'Dokładnie $\frac{1}{6}$'
        correct: true
      - text: 'Mniejsze niż $\frac{1}{6}$, bo szóstki się już wyczerpały'
        feedback: 'To właśnie błąd hazardzisty! Kostka nie ma pamięci i nie „wyczerpuje” wyników.'
      - text: 'Większe niż $\frac{1}{6}$, bo mamy szczęśliwą passę'
        feedback: 'Kostka nie wie o żadnej passie – każdy rzut zaczyna się od zera.'
      - text: '$\frac{1}{216}$'
        feedback: 'To byłaby szansa na trzy szóstki pod rząd z góry, a my pytamy wyłącznie o pojedynczy czwarty rzut.'
    explanation: 'Kostka nie pamięta wcześniejszych rzutów. W czwartym rzucie nadal każdy z 6 wyników ma taką samą szansę $\frac{1}{6}$.'
  - question: 'Zdarzenie $A$ ma prawdopodobieństwo $P(A) = 0{,}35$. Ile wynosi prawdopodobieństwo zdarzenia dopełniającego $A^\prime$?'
    options:
      - text: '$0{,}65$'
        correct: true
      - text: '$0{,}35$'
        feedback: 'Suma $P(A) + P(A^\prime)$ musi wynosić $1$, a $0{,}35 + 0{,}35 = 0{,}70$.'
      - text: '$0{,}75$'
        feedback: 'Sprawdź odejmowanie: $1 - 0{,}35 = 0{,}65$.'
      - text: '$1{,}35$'
        feedback: 'Prawdopodobieństwo nigdy nie może przekroczyć $1$!'
    explanation: |
      Korzystamy ze wzoru na zdarzenie dopełniające:

      $$
      P(A^\prime) = 1 - P(A)
      $$

      Podstawiamy $P(A) = 0{,}35$:

      $$
      P(A^\prime) = 1 - 0{,}35 = 0{,}65
      $$
```

## Podsumowanie

- W doświadczeniu losowym o $n$ **równie prawdopodobnych** wynikach prawdopodobieństwo zdarzenia $A$ (któremu sprzyja $m$ wyników) obliczamy ze wzoru $P(A) = \frac{m}{n}$.
- Prawdopodobieństwo zawsze leży w przedziale od $0$ do $1$: dla **zdarzenia niemożliwego** wynosi $0$, a dla **zdarzenia pewnego** wynosi $1$.
- **Zdarzenie dopełniające** $A'$ („$A$ nie zachodzi”) ma prawdopodobieństwo $P(A') = 1 - P(A)$ – często pozwala policzyć trudne zadanie w jednej linijce.
- Losując kulę z urny, liczymy konkretne **kule**, a nie liczbę kolorów!
- **Moneta i kostka nie mają pamięci** – poprzednie rzuty nie zmieniają szans w kolejnym rzucie (unikanie **błędu hazardzisty**).
