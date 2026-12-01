---
title: "Zadania tekstowe z równaniami – od treści do odpowiedzi"
requirements: ["kl4-6.VI.2", "kl4-6.VI.3", "kl4-6.XIV.1", "kl4-6.XIV.4"]
minutes: 45
status: szkic
goals:
  - 'przełożysz treść zadania tekstowego na proste równanie, wybierając dogodną niewiadomą,'
  - 'podzielisz złożony problem z życia na przejrzyste etapy,'
  - 'zweryfikujesz sensowność otrzymanego wyniku w kontekście zadania i sformułujesz pełną odpowiedź.'
keywords: [zadanie tekstowe, układanie równania, etapy rozwiązania, weryfikacja wyniku, niewiadoma]
---

## Zagadka na rozgrzewkę: czytam w Twoich myślach!

Wyobraź sobie taką zabawę liczbową: „Pomyśl o pewnej liczbie. Pomnóż ją przez $3$, dodaj $8$, a otrzymasz **$29$**. O jakiej liczbie była mowa?”

```scene
model: matematyka/wyrazenie-z-literami
title: Zagadka od końca
caption: 'Maszyna wykonała działania z zagadki. Cofaj je przyciskiem w scenie – od ostatniego do pierwszego.'
height: 460
params: { tryb: rownanie, dzialania: '*3 +8 =29' }
controls:
  - id: dzialania
    label: Zadanie
    type: choice
    options:
      - { value: '*3 +8 =29', label: 'zagadka: 3x + 8 = 29' }
      - { value: '*4 +26 =54', label: 'zakupy Filipa: 4x + 26 = 54' }
steps:
  - title: Zagadka jako łańcuch
    text: 'Pomyślana liczba trafia do pudełka $x$. Maszyna mnoży ją przez $3$, dodaje $8$ i pokazuje $29$. Zapis: $3x + 8 = 29$.'
    focus: dzialania
    state: { dzialania: '*3 +8 =29', etap: 0 }
  - title: Cofamy dodawanie
    text: 'Ostatnie było $+8$, więc odejmujemy $8$ od obu stron: $3x = 21$.'
    focus: cofanie
    state: { dzialania: '*3 +8 =29', etap: 1 }
  - title: Cofamy mnożenie
    text: 'Trzy razy $x$ to $21$, więc dzielimy obie strony przez $3$: $x = 7$.'
    focus: pudelko
    state: { dzialania: '*3 +8 =29', etap: 2 }
  - title: Sprawdzenie w zagadce
    text: '$7 \cdot 3 + 8 = 21 + 8 = 29$ – dokładnie tyle, ile podano w zagadce.'
    focus: sprawdzenie
    state: { dzialania: '*3 +8 =29', etap: 3 }
parts:
  - id: pudelko
    name: Pudełko x
    text: 'Szukana liczba – **niewiadoma**. Otwiera się dopiero wtedy, gdy zdejmiemy wszystkie działania.'
  - id: dzialania
    name: Łańcuch działań
    text: 'Co zrobiono z liczbą z pudełka, po kolei. Ostatnie działanie stoi najbliżej wyniku – i to je zdejmujemy pierwsze.'
  - id: wynik
    name: Prawa strona
    text: 'Znany wynik całego łańcucha – prawa strona równania.'
  - id: zapis
    name: Dziennik ruchów
    text: 'Kolejne równania. Pionowa kreska i działanie, np. $\mid -7$, mówią, co zrobiliśmy z **obiema** stronami.'
  - id: przyciski
    name: Ruch
    text: 'Zdejmuje ostatnie działanie z obu stron naraz. Na końcu – sprawdzenie $L = P$.'
```

Zamiast strzelać na ślepo, możemy zamienić tę zagadkę w jedno krótkie równanie. Oznaczmy tajemniczą liczbę przez **$x$**:
- mnożymy przez $3$: $3x$,
- dodajemy $8$: $3x + 8$,
- otrzymujemy $29$: **$3x + 8 = 29$**.

```derivation
title: 'Rozwiązanie zagadki liczbowej metodą równowagi'
task: '3x + 8 = 29'
idea: 'Rozwiązujemy jak na wadze szalkowej: każdy ruch wykonujemy po obu stronach naraz, więc równowaga zostaje. Działania z zagadki cofamy w odwrotnej kolejności – najpierw dodawanie $8$, potem mnożenie przez $3$.'
steps:
  - eq: '3x + 8 = 29'
    op: 'Odejmujemy $8$ od obu stron równania ($\mid -8$)'
    why: 'Zagadka najpierw mnożyła przez $3$, a na końcu dodała $8$. Cofamy od końca: zdejmujemy po $8$ z obu szalek i po lewej zostaje samo $3x$.'
  - eq: '3x = 21'
    op: 'Dzielimy obie strony przez $3$ ($\mid :3$)'
    why: 'Trzy jednakowe $x$ ważą razem $21$, więc jedno $x$ waży trzy razy mniej – dzielenie cofa mnożenie.'
  - eq: 'x = 7'
  - label: 'Sprawdzenie'
    eq: '7 \cdot 3 + 8 = 29'
    note: 'Mamy $7 \cdot 3 = 21$, a $21 + 8 = 29$ – zgadza się!'
final: 'x = 7'
result: 'Pomyślana liczba z zagadki to **$7$**.'
```

Dokładnie tak samo rozwiązuje się zadania tekstowe z codziennego życia – niezależnie od tego, czy dotyczą zakupów, wieku rodzeństwa, wycieczki szkolnej czy boków figury geometrycznej.

## Plan działania w pięciu krokach

Największy sekret osób, które z łatwością rozwiązują zadania tekstowe, polega na tym, że **nigdy nie próbują rozwiązać wszystkiego naraz**. Dzielą zadanie na pięć spokojnych, krótkich etapów.

```steps
title: 'Od polskiej treści do pewnej odpowiedzi w 5 krokach'
steps:
  - icon: '📖'
    title: '1. Przeczytaj uważnie i rozbij dane'
    text: 'Wypisz najważniejsze liczby i pytania z treści. Jeśli zadanie dotyczy figury lub trasy, zrób mały odręczny szkic.'
  - icon: '🏷️'
    title: '2. Wybierz i podpisz niewiadomą x'
    text: 'Zdecyduj, co oznaczysz literą $x$ (najwygodniej: wielkość szukaną albo najmniejszą w zadaniu). Koniecznie dopisz jednostkę, np. „$x$ – cena jednego zeszytu w zł”.'
  - icon: '⚖️'
    title: '3. Zapisz pozostałe wielkości i ułóż równanie'
    text: 'Wyraź inne liczby z treści za pomocą $x$, a potem znajdź zdanie mówiące o równości („razem”, „tyle samo”, „zapłacono”, „obwód wynosi”) i zapisz znak $=$.'
  - icon: '🧮'
    title: '4. Rozwiąż równanie metodą równowagi'
    text: 'Wyznacz wartość niewiadomej $x$, a jeśli zadanie pyta o inne wielkości – dolicz je na podstawie $x$.'
  - icon: '🧐'
    title: '5. Sprawdź sens wyniku i zapisz odpowiedź'
    text: 'Wstaw wynik z powrotem do **treści zadania** (nie tylko do samego równania!). Oceń, czy liczba ma sens w rzeczywistości, i napisz pełne zdanie z odpowiedzią.'
done: 'Masz gotowy schemat na niemal każde zadanie tekstowe!'
```

## Trzy typy zadań z życia – rozwiązujemy razem!

```scene
model: matematyka/wyrazenie-z-literami
title: Rysunek do zadania – pudełka x
caption: 'Pudełka x są narysowane w skali. Przycisk „Dalej” w scenie prowadzi przez etapy: dane, niewiadoma, wyrażenia, równanie, rozwiązanie i sprawdzenie w treści.'
height: 460
params: { tryb: pudelka, zadanie: zeszyty, etap: 3 }
controls:
  - id: zadanie
    label: Zadanie
    type: choice
    options: [{ value: zeszyty, label: zeszyty Filipa }, { value: kasztany, label: kasztany }, { value: dzialka, label: działka }]
steps:
  - title: 1. Dane
    text: 'Filip kupił $4$ jednakowe zeszyty i piórnik za $26$ zł, a zapłacił $54$ zł. Cena zeszytu jest nieznana – na rysunku cztery pudełka ze znakiem zapytania.'
    focus: stale
    state: { zadanie: zeszyty, etap: 0 }
  - title: 2. Niewiadoma
    text: 'Literą $x$ oznaczamy cenę jednego zeszytu w złotych. Wszystkie cztery pudełka są takie same.'
    focus: pudelka
    state: { zadanie: zeszyty, etap: 2 }
  - title: 3. Równanie
    text: 'Cztery pudełka to $4x$, razem z piórnikiem $4x + 26$. Klamra mówi, że to $54$ zł: $4x + 26 = 54$.'
    focus: klamra
    state: { zadanie: zeszyty, etap: 3 }
  - title: 4. Rozwiązanie
    text: 'Zabieramy piórnik z obu stron ($\mid -26$): $4x = 28$. Dzielimy na $4$ równe pudełka ($\mid :4$): $x = 7$.'
    focus: zapis
    state: { zadanie: zeszyty, etap: 5 }
  - title: 5. Sprawdzenie w treści
    text: 'Cztery zeszyty po $7$ zł to $28$ zł, a z piórnikiem $54$ zł. Cena jest dodatnia i realna. Jeden zeszyt kosztował $7$ zł.'
    focus: sprawdzenie
    state: { zadanie: zeszyty, etap: 6 }
  - title: Kasztany – dwa rzędy pudełek
    text: 'Antek ma $x$ kasztanów. Zuzia ma $2$ razy więcej – dwa takie same pudełka, czyli $2x$. Razem mają $42$.'
    focus: pudelka
    state: { zadanie: kasztany, etap: 2 }
  - title: Łączymy pudełka
    text: 'Jedno pudełko i dwa takie same to trzy pudełka: $x + 2x = 3x = 42$. Jedno pudełko: $42 : 3 = 14$, więc Zuzia ma $28$.'
    focus: zapis
    state: { zadanie: kasztany, etap: 4 }
  - title: Działka – półobwód
    text: 'Krótszy bok to $x$, dłuższy $x + 3$, a razem dają połowę obwodu: $17$ m. Z $2x + 3 = 17$ wychodzi $x = 7$ m, a dłuższy bok ma $10$ m.'
    focus: zapis
    state: { zadanie: dzialka, etap: 5 }
parts:
  - id: pudelka
    name: Pudełka x
    text: 'Każde pudełko to ta sama nieznana liczba $x$. Szerokość pudełka jest w skali – po rozwiązaniu widać w nim liczbę.'
  - id: stale
    name: Znana liczba
    text: 'Kawałek, którego wartość znamy z treści (piórnik, $3$ m więcej). Przy rozwiązywaniu odejmujemy go od obu stron.'
  - id: klamra
    name: Klamra – razem
    text: 'Ile wynosi wszystko razem. To zdanie z treści daje znak $=$ w równaniu.'
  - id: zapis
    name: Równanie i rozwiązanie
    text: 'Równanie odczytane z rysunku i kolejne kroki metody równowagi.'
  - id: przyciski
    name: Dalej
    text: 'Następny etap rozwiązania. „Od nowa” wraca do samych danych.'
```

### Przykład 1: Zakupy z jedną opłatą stałą

**Treść:** Filip kupił w sklepie papierniczym $4$ jednakowe zeszyty w kratkę oraz piórnik za $26\ \text{zł}$. Przy kasie zapłacił dokładnie $54\ \text{zł}$. Ile kosztował jeden zeszyt?

```derivation
title: 'Przykład 1 – Zeszyty Filipa krok po kroku'
intro: 'Niech $x$ oznacza cenę jednego zeszytu (w zł). Wtedy $4$ zeszyty kosztują $4x\ \text{zł}$, a razem z piórnikiem zakupy kosztują $4x + 26\ \text{zł}$.'
idea: 'Cztery zeszyty i piórnik kosztują razem $54\ \text{zł}$ – stąd równanie. Rozwiązujemy je jak na wadze: najpierw zdejmujemy z obu stron cenę piórnika, potem dzielimy resztę na $4$ zeszyty.'
steps:
  - eq: '4x + 26 = 54'
    op: 'Odejmujemy $26$ od obu stron równania ($\mid -26$)'
    why: 'Odliczamy cenę piórnika z obu stron – po lewej zostaje wyłącznie cena $4$ zeszytów, a równowaga się nie zmienia.'
  - eq: '4x = 28'
    op: 'Dzielimy obie strony przez $4$ ($\mid :4$)'
    why: 'Skoro $4$ jednakowe zeszyty kosztują $28\ \text{zł}$, jeden kosztuje cztery razy mniej.'
  - eq: 'x = 7'
  - label: 'Sprawdzenie w treści'
    eq: '4 \cdot 7 + 26 = 54'
    note: 'Cztery zeszyty po $7\ \text{zł}$ to $28\ \text{zł}$, a po dodaniu piórnika za $26\ \text{zł}$ dostajemy $54\ \text{zł}$. Cena $7\ \text{zł}$ jest dodatnia i całkowicie realistyczna.'
final: 'x = 7'
result: 'Jeden zeszyt kosztował **$7\ \text{zł}$**.'
```

### Przykład 2: Dwie części razem – pamiętaj o łączeniu „pudełek”!

**Treść:** Zuzia i jej młodszy brat Antek nazbierali w parku razem $42$ kasztany. Zuzia zebrała $2$ razy więcej kasztanów niż Antek. Ile kasztanów zebrało każde z nich?

```derivation
title: 'Przykład 2 – Kasztany Zuzi i Antka krok po kroku'
intro: 'Wybieramy mniejszą liczbę jako niewiadomą: $x$ – liczba kasztanów Antka. Zuzia zebrała $2$ razy więcej, czyli $2x$ kasztanów.'
idea: 'Kasztany obojga dzieci razem to $42$ – stąd równanie. Zuzia ma tyle, co dwa „pudełka” Antka, więc razem są trzy jednakowe pudełka.'
steps:
  - eq: 'x + 2x = 42'
    op: 'Łączymy wyrazy z niewiadomą $x$'
    why: 'Jedno pudełko ($x$) plus dwa takie same pudełka ($2x$) to razem trzy pudełka ($3x$).'
  - eq: '3x = 42'
    op: 'Dzielimy obie strony przez $3$ ($\mid :3$)'
    why: 'Dzielimy $42$ kasztany na $3$ równe pudełka – w jednym jest tyle, ile zebrał Antek.'
  - eq: 'x = 14'
    note: 'Antek zebrał $14$ kasztanów.'
    op: 'Liczymy kasztany Zuzi: $2x$'
    why: 'Zadanie pyta o oboje dzieci. Zuzia ma dwa pudełka, czyli dwa razy po $14$.'
  - eq: '2x = 2 \cdot 14 = 28'
  - label: 'Sprawdzenie w treści'
    eq: '14 + 28 = 42'
    note: 'Czy $28$ to dwa razy więcej niż $14$? Tak! A razem daje dokładnie $42$ – zgadza się!'
final: '\text{Antek: } 14,\ \text{Zuzia: } 28'
result: 'Antek zebrał **$14$**, a Zuzia **$28$** kasztanów.'
```

### Przykład 3: Obwód prostokąta

**Treść:** Obwód prostokątnej działki wynosi $34\ \text{m}$. Dłuższy bok działki jest o $3\ \text{m}$ dłuższy od krótszego boku. Jakie wymiary ma ta działka?

```derivation
title: 'Przykład 3 – Wymiary prostokątnej działki krok po kroku'
intro: 'Niech $x$ oznacza długość krótszego boku (w metrach), a $x + 3$ – długość dłuższego boku. Jeden krótszy bok i jeden dłuższy dają dokładnie połowę obwodu, czyli $34 : 2 = 17\ \text{m}$.'
idea: 'Obwód prostokąta to dwa krótsze i dwa dłuższe boki, więc jeden krótszy i jeden dłuższy bok to połowa obwodu – stąd równanie. Rozwiązujemy je jak na wadze, a na końcu liczymy drugi bok.'
steps:
  - eq: 'x + (x + 3) = 17'
    op: 'Opuszczamy nawias i łączymy $x + x$'
    why: 'Przed nawiasem stoi plus, więc nawias można po prostu opuścić. Dwa pudełka $x$ dają razem $2x$.'
  - eq: '2x + 3 = 17'
    op: 'Odejmujemy $3$ od obu stron równania ($\mid -3$)'
    why: 'Zdejmujemy po $3$ z obu szalek – po lewej zostają same pudełka $2x$.'
  - eq: '2x = 14'
    op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
    why: 'Dwa jednakowe pudełka ważą $14$, więc jedno waży połowę tego.'
  - eq: 'x = 7'
    note: 'Krótszy bok działki ma $7\ \text{m}$.'
    op: 'Liczymy dłuższy bok: $x + 3$'
    why: 'Zadanie pyta o oba wymiary działki, a dłuższy bok jest o $3\ \text{m}$ dłuższy od krótszego.'
  - eq: 'x + 3 = 7 + 3 = 10'
    note: 'Dłuższy bok ma $10\ \text{m}$.'
  - label: 'Sprawdzenie obwodu'
    eq: '2 \cdot (7 + 10) = 34'
    note: 'Ponieważ $7 + 10 = 17$, a $2 \cdot 17 = 34\ \text{m}$, wymiary zgadzają się idealnie!'
final: '\text{wymiary: } 7\ \text{m} \text{ i } 10\ \text{m}'
result: 'Działka ma wymiary **$7\ \text{m}$ na $10\ \text{m}$**.'
```

## Dlaczego weryfikacja sensu wyniku jest tak ważna?

Czasem rachunki w równaniu są w $100\%$ poprawne, ale odpowiedź nie ma sensu w prawdziwym świecie! Spójrz, na co zawsze warto zwrócić uwagę:

```callout
kind: uwaga
title: 'Detektor podejrzanych wyników'
text: |-
  Zanim napiszesz końcową odpowiedź, zadaj sobie trzy pytania:
  - **Czy znak ma sens?** Długość boku, cena, masa czy liczba osób nie mogą być ujemne (np. $x = -3\ \text{cm}$ od razu sygnalizuje błąd!).
  - **Czy liczba całkowita powinna być całkowita?** Jeśli szukasz liczby dzieci na wycieczce albo liczby rowerów, a wychodzi $x = 14{,}5$, sprawdź dokładnie równanie – pół osoby nie pojedzie autobusem!
  - **Czy odpowiadasz dokładnie na zadane pytanie?** Jeśli $x$ to wiek młodszego brata, a zadanie pyta o wiek **starszej siostry**, nie zatrzymuj się po obliczeniu samego $x$!
```

## Poćwicz w praktyce

```match
title: 'Połącz sytuację z zadania z właściwym równaniem'
pairs:
  - { left: 'Za $5$ jednakowych batonów i wodę za $3\ \text{zł}$ zapłacono $18\ \text{zł}$.', right: '$5x + 3 = 18$' }
  - { left: 'Kupiono $3$ paczki kredek z rabatem $4\ \text{zł}$ na każdej i zapłacono $45\ \text{zł}$.', right: '$3(x - 4) = 45$' }
  - { left: 'Po podzieleniu paczki cukierków na $4$ równe części i zjedzeniu $2$ sztuk zostało $7$ sztuk.', right: '$\frac{x}{4} - 2 = 7$' }
  - { left: 'Maja ma o $6$ naklejek więcej niż Ola, a razem mają $30$ naklejek.', right: '$2x + 6 = 30$' }
  - { left: 'Obwód kwadratu o boku $x$ jest równy $36\ \text{cm}$.', right: '$4x = 36$' }
```

```reveal
title: 'Zadanie 1 – tajemnicza skarbonka'
prompt: 'Kacper miał w skarbonce pewną kwotę. Podwoił swoje oszczędności (dostał dokładnie tyle samo od dziadka), a potem dołożył jeszcze $15\ \text{zł}$ ze sprzedaży starej gry. Teraz ma w skarbonce $95\ \text{zł}$. Ile pieniędzy miał Kacper na początku?'
hint: 'Oznacz początkową kwotę przez $x$. Po podwojeniu miał $2x$, a po dołożeniu $15\ \text{zł}$ ma $2x + 15$.'
intro: 'Oznaczmy przez $x$ kwotę na początku (w zł). Po podwojeniu było $2x$, a po dołożeniu $15\ \text{zł}$ mamy $2x + 15$.'
idea: 'Kacper najpierw podwoił kwotę, a potem dołożył $15\ \text{zł}$. Na wadze cofamy te ruchy w odwrotnej kolejności: najpierw zdejmujemy $15$, potem dzielimy przez $2$.'
steps:
  - eq: '2x + 15 = 95'
    op: 'Odejmujemy $15$ od obu stron równania ($\mid -15$)'
    why: 'Cofamy ostatni ruch – dołożenie $15\ \text{zł}$. Zostaje kwota tuż po podwojeniu oszczędności.'
  - eq: '2x = 80'
    op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
    why: 'Podwojona kwota to $80\ \text{zł}$, więc kwota z początku była dwa razy mniejsza.'
  - eq: 'x = 40'
  - label: 'Sprawdzenie w treści'
    eq: '2 \cdot 40 + 15 = 95'
    note: 'Podwojone $40\ \text{zł}$ to $80\ \text{zł}$, a $80 + 15 = 95\ \text{zł}$ – wszystko się zgadza!'
final: 'x = 40'
result: 'Na początku Kacper miał w skarbonce **$40\ \text{zł}$**.'
```

```reveal
title: 'Zadanie 2 – wycieczka klasowa busem'
prompt: 'Wynajem szkolnego busa kosztuje $200\ \text{zł}$ opłaty stałej plus $15\ \text{zł}$ za każdego uczestnika wycieczki. Cały rachunek wyniósł $470\ \text{zł}$. Ile osób pojechało na wycieczkę?'
hint: 'Jeśli $x$ to liczba uczestników, to opłata zależna od liczby osób wynosi $15x\ \text{zł}$.'
intro: 'Niech $x$ oznacza liczbę uczestników wycieczki. Opłata za uczestników wynosi $15x\ \text{zł}$, a z opłatą stałą cały rachunek to $15x + 200\ \text{zł}$.'
idea: 'Rachunek to opłata stała plus $15\ \text{zł}$ za każdą osobę. Na wadze najpierw zdejmujemy opłatę stałą, a potem dzielimy resztę po $15\ \text{zł}$ na osobę.'
steps:
  - eq: '15x + 200 = 470'
    op: 'Odejmujemy $200$ od obu stron równania ($\mid -200$)'
    why: 'Odliczamy stałą opłatę za bus – zostaje tylko część rachunku zależna od liczby osób.'
  - eq: '15x = 270'
    op: 'Dzielimy obie strony przez $15$ ($\mid :15$)'
    why: 'Każda osoba płaci $15\ \text{zł}$, więc pytamy, ile razy $15$ mieści się w $270$.'
  - eq: 'x = 18'
  - label: 'Sprawdzenie w treści'
    eq: '18 \cdot 15 + 200 = 470'
    note: 'Mamy $18 \cdot 15 = 270\ \text{zł}$, a $270 + 200 = 470\ \text{zł}$. Wynik jest dodatnią liczbą całkowitą – jak najbardziej sensowny dla liczby uczestników.'
final: 'x = 18'
result: 'Na wycieczkę pojechało **$18$ osób**.'
```

```reveal
title: 'Zadanie 3 – promocja na klocki'
prompt: 'Świetlica szkolna kupiła $3$ jednakowe zestawy klocków. W promocji każdy zestaw był tańszy o $6\ \text{zł}$ od ceny regularnej. Za wszystkie trzy zestawy zapłacono łącznie $102\ \text{zł}$. Jaka była regularna cena jednego zestawu przed promocją?'
hint: 'Jeśli cena przed promocją to $x$, to cena jednego zestawu po rabacie wynosi $x - 6$. Za trzy zestawy płacimy $3(x - 6)$.'
intro: 'Niech $x$ oznacza regularną cenę jednego zestawu klocków (w zł). W promocji jeden zestaw kosztował $x - 6$, a trzy zestawy kosztowały $3(x - 6)$.'
idea: 'Trzy zestawy po cenie promocyjnej $x - 6$ kosztowały razem $102\ \text{zł}$. Najpierw dzielimy rachunek na $3$ zestawy – dostajemy cenę promocyjną – a potem cofamy rabat.'
steps:
  - eq: '3(x - 6) = 102'
    op: 'Dzielimy obie strony przez $3$ ($\mid :3$)'
    why: 'Nawias to cena jednego zestawu w promocji – traktujemy go jak jedno pudełko. Trzy takie pudełka kosztują $102\ \text{zł}$, więc jedno kosztuje trzy razy mniej.'
  - eq: 'x - 6 = 34'
    op: 'Dodajemy $6$ do obu stron równania ($\mid +6$)'
    why: 'Po rabacie $6\ \text{zł}$ zestaw kosztował $34\ \text{zł}$, więc przed promocją był o $6\ \text{zł}$ droższy – dodanie $6$ cofa odejmowanie.'
  - eq: 'x = 40'
  - label: 'Sprawdzenie w treści'
    eq: '3 \cdot (40 - 6) = 102'
    note: 'Po rabacie $6\ \text{zł}$ jeden zestaw kosztował $34\ \text{zł}$, a za trzy zestawy zapłacono $3 \cdot 34 = 102\ \text{zł}$.'
final: 'x = 40'
result: 'Cena regularna jednego zestawu klocków wynosiła **$40\ \text{zł}$**.'
```

## Sprawdź się

```quiz
title: 'Zadania tekstowe z równaniami'
questions:
  - question: 'Pomyślano o pewnej liczbie, pomnożono ją przez $4$, a następnie odjęto $9$. Otrzymano $23$. Jaka to liczba?'
    options:
      - text: '$8$'
        correct: true
      - text: '$3{,}5$'
        feedback: 'Ułóż równanie: $4x - 9 = 23$. Aby usunąć $-9$, dodaj $9$ do $23$, zamiast odejmować!'
      - text: '$32$'
        feedback: '$32$ to czterokrotność szukanej liczby – podziel jeszcze przez $4$.'
      - text: '$7$'
        feedback: 'Sprawdź: $4 \cdot 7 - 9 = 28 - 9 = 19 \neq 23$.'
    explanation: |
      Układamy równanie z treści zagadki:

      $$
      4x - 9 = 23
      $$

      Dodajemy $9$ do obu stron:

      $$
      4x = 32
      $$

      Dzielimy obie strony przez $4$:

      $$
      x = 8
      $$

      Sprawdzenie: $4 \cdot 8 - 9 = 23$.
  - question: 'Bartek i Lena mają razem $35$ książek. Bartek ma $4$ razy więcej książek niż Lena. Ile książek ma Bartek?'
    options:
      - text: '$28$'
        correct: true
      - text: '$7$'
        feedback: 'Uważaj na pytanie! $x = 7$ to liczba książek Leny, a pytanie dotyczy Bartka ($4x$).'
      - text: '$21$'
        feedback: 'Sprawdź sumę: gdyby Bartek miał $21$, to Lena musiałaby mieć $14$, ale $21$ nie jest $4$ razy większe niż $14$.'
      - text: '$31$'
        feedback: 'Bartek ma $4$ razy więcej, nie o $4$ więcej!'
    explanation: |
      Lena ma $x$ książek, a Bartek $4x$. Układamy równanie na łączną liczbę książek:

      $$
      x + 4x = 35
      $$

      $$
      5x = 35
      $$

      $$
      x = 7
      $$

      Tyle książek ma Lena. Bartek ma $4$ razy więcej:

      $$
      4 \cdot 7 = 28
      $$
  - question: 'Trójkąt równoramienny ma obwód $32\ \text{cm}$. Jego podstawa ma długość $10\ \text{cm}$. Jakie równanie pozwala obliczyć długość jednego ramienia $x$?'
    options:
      - text: '$2x + 10 = 32$'
        correct: true
      - text: '$x + 10 = 32$'
        feedback: 'Trójkąt równoramienny ma DWA równe ramiona, więc w obwodzie dodajemy $x + x + 10 = 2x + 10$.'
      - text: '$3x = 32$'
        feedback: 'To równanie pasowałoby do trójkąta równobocznego, a nie równoramiennego o podstawie $10\ \text{cm}$.'
      - text: '$2(x + 10) = 32$'
        feedback: 'W trójkącie jest tylko jedna podstawa $10\ \text{cm}$, nie dwie!'
    explanation: |
      Obwód trójkąta równoramiennego to suma dwóch równych ramion po $x$ oraz podstawy $10\ \text{cm}$:

      $$
      x + x + 10 = 32
      $$

      Po połączeniu ramion otrzymujemy równanie:

      $$
      2x + 10 = 32
      $$

      (Stąd $2x = 22$, czyli jedno ramię ma długość $x = 11\ \text{cm}$.)
  - question: 'Rozwiązując zadanie o liczbie uczniów zapisanych na kółko szachowe, otrzymano z równania wynik $x = 12{,}5$. Co należy zrobić?'
    options:
      - text: 'Sprawdzić ponownie treść zadania i równanie, bo liczba uczniów musi być liczbą całkowitą.'
        correct: true
      - text: 'Zaokrąglić wynik do $13$ i wpisać w odpowiedzi.'
        feedback: 'W zadaniu z równaniem na liczbę osób ułamek sygnalizuje błąd w równaniu lub sprzeczną treść – nie wolno go po prostu zaokrąglić!'
      - text: 'Wpisać w odpowiedzi, że zapisało się $12{,}5$ ucznia.'
        feedback: 'Pół ucznia nie istnieje – zawsze weryfikuj sensowność wyniku!'
      - text: 'Podzielić wynik przez $2$.'
        feedback: 'Dzielenie wyniku przez $2$ nie poprawi błędu w równaniu.'
    explanation: 'Weryfikacja sensu wyniku natychmiast alarmuje, gdy dla liczby osób wychodzi liczba niecałkowita.'
  - question: 'Kasia podzieliła pewną liczbę naklejek po równo między $3$ koleżanki, a potem każdej z nich dołożyła jeszcze po $2$ naklejki. W rezultacie każda koleżanka dostała po $9$ naklejek. Ile naklejek dzieliła Kasia na początku?'
    options:
      - text: '$21$'
        correct: true
      - text: '$33$'
        feedback: 'Ułóż równanie: $\frac{x}{3} + 2 = 9$. Najpierw odejmujemy $2$, dostając $\frac{x}{3} = 7$.'
      - text: '$25$'
        feedback: 'Sprawdź dla $25$: $25$ nawet nie dzieli się bez reszty na $3$!'
      - text: '$15$'
        feedback: 'Dla $15$: $15 : 3 + 2 = 5 + 2 = 7 \neq 9$.'
    explanation: |
      Oznaczamy początkową liczbę naklejek przez $x$ i układamy równanie:

      $$
      \frac{x}{3} + 2 = 9
      $$

      Odejmujemy $2$ od obu stron:

      $$
      \frac{x}{3} = 7
      $$

      Mnożymy obie strony przez $3$:

      $$
      x = 21
      $$

      Sprawdzenie: $21 : 3 + 2 = 9$.
```

## Podsumowanie

- Zadanie tekstowe najlepiej rozłożyć na pięć etapów: **dane $\to$ wybór niewiadomej $x$ $\to$ ułożenie równania $\to$ rozwiązanie $\to$ sprawdzenie sensu i odpowiedź**.
- Zawsze wyraźnie zapisz, co oznacza litera $x$ i w jakiej jest jednostce.
- Gdy w zadaniu pojawiają się wielokrotności tej samej wielkości (np. $x$ i $2x$), łączymy je razem ($x + 2x = 3x$).
- Nie kończ pracy na samym „$x = \dots$” – sprawdź wynik bezpośrednio w treści zadania, upewnij się, że ma sens (znak, całkowitość) i czy odpowiada dokładnie na zadane pytanie!
