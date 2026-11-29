---
title: "Powtórka przed egzaminem: dane, wykresy i prawdopodobieństwo"
requirements: ["kl7-8.4.3", "kl7-8.4.4", "kl7-8.4.6", "kl7-8.1.11", "kl7-8.p1.5"]
minutes: 45
status: szkic
goals:
  - 'poprawnie zinterpretujesz wykresy zależności drogi od czasu oraz wykresy ekonomiczne (w tym inflację),'
  - 'obliczysz średnią arytmetyczną oraz medianę i ocenisz, która miara lepiej opisuje dany zbiór danych,'
  - 'zliczysz pary możliwości za pomocą reguły mnożenia i wyznaczysz prawdopodobieństwo zdarzeń losowych,'
  - 'przeanalizujesz interdyscyplinarne dane klimatyczno-energetyczne i wyciągniesz z nich wnioski liczbowe.'
keywords: [wykres drogi, inflacja, średnia arytmetyczna, mediana, reguła mnożenia, prawdopodobieństwo, dane energetyczne, ślad węglowy]
---

## Nagłówek, na który łapie się pół internetu

Wyobraź sobie nagłówek z portalu informacyjnego: *„Świetna wiadomość! Inflacja spadła z 12% do 6%, czyli zakupy w sklepach staniały o połowę!”*

Brzmi kusząco, ale matematycznie jest to **kompletny błąd**. Inflacja mierzy **tempo wzrostu cen**. Dopóki inflacja jest **dodatnia** ($6\% > 0\%$), ceny w sklepach nadal **rosną** – tylko wolniej niż rok wcześniej! Ceny spadają dopiero przy ujemnej inflacji (deflacji).

Właśnie takie krytyczne czytanie wykresów, tabel, statystyk i szans losowych to jeden z najpraktyczniejszych działów na egzaminie ósmoklasisty i w codziennym życiu.

## Pigułka 1: Wykresy drogi oraz wykresy ekonomiczne

### Wykres zależności drogi od czasu

Kiedy patrzysz na wykres, na którym oś pozioma to **czas $t$**, a oś pionowa to **przebyta droga $s$**, trzy kształty mówią wszystko:
- **Odcinek rosnący łagodnie** – powolny ruch (mniejsza prędkość).
- **Odcinek rosnący stromo** – szybki ruch (większa prędkość, $v = \frac{\Delta s}{\Delta t}$).
- **Odcinek poziomy** – **postój**! Czas ucieka w prawo, ale odległość się nie zmienia.

```callout
kind: uwaga
title: Średnia prędkość całej trasy to NIE średnia prędkości odcinków!
text: |-
  Aby obliczyć prędkość średnią całej wycieczki, zawsze dziel **całą przebytą drogę** przez **cały czas podróży (łącznie z postojami!)**:
  $$v_{\text{śr}} = \frac{s_{\text{całk}}}{t_{\text{całk}}}$$
```

### Wykresy inflacji, cen i wynagrodzeń

- Gdy słupek lub krzywa inflacji rocznej jest **nad zerem** (np. $4\%$), ceny w tym roku wzrosły o $4\%$ w stosunku do roku poprzedniego.
- Gdy inflacja **maleje**, ale pozostaje dodatnia (np. z $11\%$ do $4\%$), oznacza to **wolniejszy wzrost cen**, a nie obniżkę cen!
- Aby porównać siłę nabywczą wynagrodzeń, zestawiamy procentowy wzrost pensji ze stopą inflacji: jeśli pensja wzrosła o $5\%$, a inflacja wyniosła $8\%$, to realnie można za nią kupić mniej niż rok wcześniej.

## Pigułka 2: Średnia arytmetyczna kontra mediana

Wyobraź sobie małą pięcioosobową firmę, w której cztery osoby zarabiają po $5000\text{ zł}$, a właściciel firmy $30\,000\text{ zł}$:
- **Średnia arytmetyczna:** $\frac{4 \cdot 5000 + 30\,000}{5} = \frac{50\,000}{5} = 10\,000\text{ zł}$. Jedna bardzo wysoka liczba mocno „wyciągnęła” średnią w górę – nikt w firmie tyle nie zarabia!
- **Mediana (wartość środkowa):** po uporządkowaniu płac rosnąco ($5000, 5000, \mathbf{5000}, 5000, 30\,000$) pośrodku stoi dokładnie **$5000\text{ zł}$**. Mediana jest odporna na pojedyncze skrajne wyniki!

```callout
kind: zapamietaj
title: Złota zasada liczenia mediany
text: |-
  Zanim wskażesz medianę, **ZAWSZE uporządkuj liczby od najmniejszej do największej!**
  - Dla **nieparzystej** liczby danych mediana to dokładnie środkowa liczba.
  - Dla **parzystej** liczby danych mediana to **średnia arytmetyczna dwóch środkowych liczb**.
```

## Pigułka 3: Reguła mnożenia i prawdopodobieństwo

- **Reguła mnożenia:** jeśli pierwszy element pary wybieramy na $m$ sposobów, a drugi (niezależnie) na $n$ sposobów, to łącznie istnieje **$m \cdot n$** różnych par. Przy tworzeniu liczb dwucyfrowych pamiętaj, że **cyfra dziesiątek nie może być zerem**, a przy zapisie „o różnych cyfrach” liczba wyborów na drugim miejscu zmniejsza się o $1$.
- **Prawdopodobieństwo zdarzenia $A$:**
  $$P(A) = \frac{\text{liczba wyników sprzyjających zdarzeniu } A}{\text{liczba wszystkich możliwych równoprawdopodobnych wyników}}$$
  Zawsze zachodzi $0 \le P(A) \le 1$. Zdarzenie niemożliwe ma prawdopodobieństwo $0$, a zdarzenie pewne – równe $1$. Przy dwukrotnym rzucie kostką wszystkich par wyników jest zawsze $6 \cdot 6 = 36$.

## Zadanie interdyscyplinarne: energia słoneczna i ślad węglowy

Matematyka świetnie łączy się z fizyką, geografią i troską o klimat. Rodzina Kowalskich zamontowała na dachu instalację fotowoltaiczną i spisała produkcję energii elektrycznej (w kilowatogodzinach, $\text{kWh}$) w sześciu wybranych miesiącach roku:

| Miesiąc | Styczeń | Marzec | Maj | Lipiec | Wrzesień | Listopad |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Produkcja energii [kWh]** | $120$ | $360$ | $600$ | $720$ | $420$ | $180$ |

Przyjmijmy typowe dla Polski wskaźniki: każda $1\text{ kWh}$ czystej energii z paneli słonecznych pozwala uniknąć emisji **$0{,}7\text{ kg}$ dwutlenku węgla ($\text{CO}_2$)** z elektrowni konwencjonalnych oraz daje średnio **$1{,}10\text{ zł}$** oszczędności na rachunku za prąd.

```reveal
title: Analiza interdyscyplinarna – fotowoltaika w liczbach
prompt: 'Na podstawie tabeli oblicz: a) średnią arytmetyczną oraz medianę miesięcznej produkcji prądu w podanych sześciu miesiącach; b) ile razy więcej energii wyprodukowano w lipcu niż w styczniu (i dlaczego tak się dzieje?); c) ile ton $\text{CO}_2$ udało się uniknąć łącznie w tych sześciu miesiącach; d) ile złotych zaoszczędziła rodzina w tych sześciu miesiącach.'
hint: 'Najpierw zsumuj wszystkie sześć liczb z tabeli, a do mediany koniecznie uporządkuj je od najmniejszej do największej! Pamiętaj, że $1\text{ tona} = 1000\text{ kg}$.'
answer: |-
  **a)** Suma produkcji w sześciu miesiącach:
  $$120 + 360 + 600 + 720 + 420 + 180 = 2400\text{ kWh}$$
  Średnia arytmetyczna:
  $$\frac{2400}{6} = 400\text{ kWh}$$
  Porządkujemy wyniki rosnąco: $120,\ 180,\ \mathbf{360,\ 420},\ 600,\ 720$. Liczba danych jest parzysta, więc mediana to średnia dwóch środkowych liczb:
  $$\text{mediana} = \frac{360 + 420}{2} = 390\text{ kWh}$$

  **b)** Porównanie lipca ze styczniem:
  $$\frac{720}{120} = 6$$
  W lipcu panele wyprodukowały **6 razy więcej** energii niż w styczniu – w Polsce latem dzień trwa nawet 16–17 godzin, Słońce wznosi się znacznie wyżej nad horyzontem, a zachmurzenie bywa mniejsze niż zimą.

  **c)** Uniknięta emisja $\text{CO}_2$:
  $$2400 \cdot 0{,}7\text{ kg} = 1680\text{ kg} = 1{,}68\text{ t CO}_2$$

  **d)** Oszczędność finansowa:
  $$2400 \cdot 1{,}10\text{ zł} = 2640\text{ zł}$$
```

```callout
kind: ciekawostka
title: Pomysł na szybki projekt domowy
text: |-
  Obejrzyj z dorosłymi ostatni rachunek za prąd w domu i sprawdź, ile $\text{kWh}$ zużywa gospodarstwo domowe w ciągu jednego miesiąca. Pomnóż tę liczbę przez $0{,}7\text{ kg}$, aby oszacować miesięczny ślad węglowy związany z elektrycznością, a potem sprawdź, ile $\text{CO}_2$ oszczędza choćby $10\%$ mniejsze zużycie energii!
```

## Trening w stylu egzaminu ósmoklasisty

```order
task: 'Ułóż poniższe zdarzenia losowe od NAJMNIEJ prawdopodobnego do NAJBARDZIEJ prawdopodobnego.'
items:
  - 'Wyrzucenie sumy oczek równej 13 w rzucie dwiema sześciennymi kostkami'
  - 'Wyrzucenie dwóch szóstek w rzucie dwiema sześciennymi kostkami'
  - 'Wyrzucenie szóstki w jednym rzucie kostką'
  - 'Wyrzucenie reszki w jednym rzucie symetryczną monetą'
  - 'Wyrzucenie liczby oczek mniejszej od 6 w jednym rzucie kostką'
  - 'Wyrzucenie liczby oczek mniejszej od 7 w jednym rzucie kostką'
```

```reveal
title: Zadanie 1 (E8) – Wycieczka rowerowa i prędkość średnia
prompt: 'Rowerzysta wyruszył o godzinie 10:00. Do 11:00 przejechał $20\text{ km}$. Następnie od 11:00 do 11:30 odpoczywał na ławce, a od 11:30 do 12:30 pokonał ostatnie $25\text{ km}$. Oblicz prędkość rowerzysty na pierwszym etapie oraz średnią prędkość całej wycieczki.'
hint: 'W średniej prędkości całej wycieczki uwzględnij pełny czas od 10:00 do 12:30 – razem z postojem!'
answer: |-
  - **Pierwszy etap (10:00–11:00):** czas $t_1 = 1\text{ h}$, droga $s_1 = 20\text{ km}$, więc $v_1 = \frac{20}{1} = 20\text{ km/h}$.
  - **Cała wycieczka (10:00–12:30):** łączna droga to $s = 20 + 25 = 45\text{ km}$, a łączny czas to $t = 2{,}5\text{ h}$.
  $$v_{\text{śr}} = \frac{45\text{ km}}{2{,}5\text{ h}} = \frac{450}{25} = 18\text{ km/h}$$

  **Odpowiedź:** Na pierwszym etapie rowerzysta jechał z prędkością $20\text{ km/h}$, a jego średnia prędkość z całej wycieczki wyniosła $18\text{ km/h}$.
```

```reveal
title: Zadanie 2 (E8) – Reguła mnożenia z zerem
prompt: 'Ile można utworzyć wszystkich liczb dwucyfrowych o RÓŻNYCH cyfrach, korzystając wyłącznie ze zbioru cyfr $\{0, 2, 5, 7, 9\}$?'
hint: 'Pamiętaj, że liczba dwucyfrowa nie może zaczynać się od cyfry $0$, ale zero może stać na miejscu jedności!'
answer: |-
  Wybieramy kolejno dwie cyfry:
  - **Cyfra dziesiątek:** możemy wybrać jedną z **$4$** cyfr ($2, 5, 7$ lub $9$ – zero odpada).
  - **Cyfra jedności:** nie możemy powtórzyć wybranej wcześniej cyfry, ale teraz możemy użyć zera, więc z $5$ cyfr nadal zostają dokładnie **$4$** możliwości.

  Z reguły mnożenia otrzymujemy:
  $$4 \cdot 4 = 16\text{ liczb}$$
```

```reveal
title: Zadanie 3 (E8) – Losowanie i dokładanie kul
prompt: 'W pudełku znajduje się $6$ kul białych oraz $9$ kul czarnych. a) Jakie jest prawdopodobieństwo wylosowania kuli białej? b) Ile kul białych trzeba dołożyć do pudełka, aby prawdopodobieństwo wylosowania kuli białej wzrosło do $\frac{1}{2}$?'
hint: 'Aby szansa wylosowania kuli białej była równa dokładnie połowie, liczba kul białych musi zrównać się z liczbą kul czarnych!'
answer: |-
  **a)** Łącznie w pudełku jest $6 + 9 = 15$ kul, w tym $6$ białych:
  $$P(\text{biała}) = \frac{6}{15} = \frac{2}{5}$$

  **b)** Liczba kul czarnych ($9$) się nie zmienia. Aby kule białe stanowiły dokładnie $\frac{1}{2}$ wszystkich kul, musi ich być tyle samo co czarnych, czyli $9$. Należy więc dołożyć:
  $$9 - 6 = 3\text{ kule białe}$$
  (Można to też rozwiązać równaniem: $\frac{6 + x}{15 + x} = \frac{1}{2} \implies 12 + 2x = 15 + x \implies x = 3$).
```

## Sprawdź się

```quiz
title: Powtórka E8 – wykresy, statystyka i prawdopodobieństwo
questions:
  - question: 'W 2023 roku roczna inflacja wyniosła $11\%$, a w 2024 roku obniżyła się do $4\%$. Który z poniższych wniosków jest PRAWDZIWY?'
    options:
      - text: 'W 2024 roku ceny nadal rosły, ale wolniej niż w 2023 roku.'
        correct: true
      - text: 'W 2024 roku ceny w sklepach spadły o $7\%$.'
        feedback: 'Spadła stopa inflacji (o $7$ punktów procentowych), ale przy dodatniej inflacji $4\%$ same ceny nadal poszły w górę!'
      - text: 'W 2024 roku ceny były takie same jak w 2023 roku.'
        feedback: 'Niezmienione ceny oznaczałyby inflację równą $0\%$.'
      - text: 'W 2024 roku ceny były niższe niż w 2022 roku.'
        feedback: 'Ceny rosły zarówno w 2023 roku ($+11\%$), jak i w 2024 roku ($+4\%$), więc są wyraźnie wyższe.'
    explanation: 'Dodatnia inflacja oznacza wzrost poziomu cen. Mniejsza, ale wciąż dodatnia inflacja oznacza jedynie wolniejsze tempo tego wzrostu.'
  - question: 'Uczeń otrzymał na kartkówkach następujące oceny: $5,\ 2,\ 4,\ 5,\ 3,\ 4$. Ile wynosi mediana tych ocen?'
    options:
      - text: '$4$'
        correct: true
      - text: '$4{,}5$'
        feedback: 'Uwaga! Liczba $4{,}5$ wychodzi wtedy, gdy zapomni się uporządkować oceny rosnąco przed wybraniem dwóch środkowych!'
      - text: '$3{,}5$'
        feedback: 'Uporządkuj najpierw oceny od najmniejszej: $2, 3, 4, 4, 5, 5$, i spójrz na dwie środkowe.'
      - text: '$3{,}83$'
        feedback: 'To jest przybliżona średnia arytmetyczna ($\frac{23}{6}$), a pytanie dotyczy mediany!'
    explanation: 'Po uporządkowaniu mamy $2, 3, \mathbf{4, 4}, 5, 5$. Mediana to $\frac{4 + 4}{2} = 4$.'
  - question: 'Średnia arytmetyczna czterech liczb wynosi $12$. Po dopisaniu piątej liczby średnia wzrosła do $14$. Jaką liczbę dopisano?'
    options:
      - text: '$22$'
        correct: true
      - text: '$16$'
        feedback: 'Sprawdź: gdyby dopisać $16$, suma pięciu liczb wyniosłaby $48 + 16 = 64$, a średnia $64 : 5 = 12{,}8$, za mało!'
      - text: '$14$'
        feedback: 'Dopisanie liczby $14$ dałoby średnią $\frac{48 + 14}{5} = 12{,}4$.'
      - text: '$20$'
        feedback: 'Suma pięciu liczb musi wynosić $5 \cdot 14 = 70$, a suma pierwszych czterech to $4 \cdot 12 = 48$. Odejmij $70 - 48$!'
    explanation: 'Suma czterech liczb to $4 \cdot 12 = 48$, a pięciu liczb to $5 \cdot 14 = 70$. Zatem dopisana liczba wynosi $70 - 48 = 22$.'
  - question: 'W lodziarni do wyboru jest $6$ smaków lodów i $4$ rodzaje posypek. Na ile różnych sposobów można zamówić deser złożony z jednej gałki lodów i jednej posypki?'
    options:
      - text: '$24$'
        correct: true
      - text: '$10$'
        feedback: 'Gdy wybieramy parę (smak ORAZ posypkę), liczby możliwości MNOŻYMY, a nie dodajemy!'
      - text: '$12$'
        feedback: 'Do każdego z $6$ smaków można dobrać każdą z $4$ posypek: $6 \cdot 4 = 24$.'
      - text: '$36$'
        feedback: 'Posypek jest $4$, a nie $6$, więc mamy $6 \cdot 4 = 24$ zestawy.'
    explanation: 'Z reguły mnożenia liczba zestawów wynosi $6 \cdot 4 = 24$.'
  - question: 'Rzucamy dwukrotnie sześcienną kostką do gry. Jakie jest prawdopodobieństwo, że suma wyrzuconych oczek jest równa $9$?'
    options:
      - text: '$\frac{1}{9}$'
        correct: true
      - text: '$\frac{1}{12}$'
        feedback: 'Policz wszystkie pary (pierwszy rzut, drugi rzut) dające $9$: $(3, 6)$, $(4, 5)$, $(5, 4)$ i $(6, 3)$ – są dokładnie $4$ takie pary!'
      - text: '$\frac{1}{6}$'
        feedback: 'Prawdopodobieństwo $\frac{6}{36} = \frac{1}{6}$ dotyczy sumy równej $7$, a dla $9$ sprzyjających par jest mniej.'
      - text: '$\frac{1}{18}$'
        feedback: 'Uwaga: pary $(3, 6)$ i $(6, 3)$ oraz $(4, 5)$ i $(5, 4)$ to cztery różne wyniki dwukrotnego rzutu!'
    explanation: 'Wszystkich równoprawdopodobnych par jest $6 \cdot 6 = 36$. Sumę $9$ dają cztery pary: $(3, 6)$, $(4, 5)$, $(5, 4)$ i $(6, 3)$. Zatem $P = \frac{4}{36} = \frac{1}{9}$.'
```

## Podsumowanie

- Na **wykresie drogi od czasu** poziomy odcinek oznacza postój, a prędkość średnią całej trasy liczymy jako całkowitą drogę przez całkowity czas (z postojami).
- **Spadek dodatniej inflacji** oznacza wolniejszy wzrost cen, a nie ich obniżkę.
- **Mediana** wymaga wcześniejszego uporządkowania danych i – w przeciwieństwie do średniej arytmetycznej – nie ulega zniekształceniu przez pojedynczą wartość odstającą.
- **Reguła mnożenia** ($m \cdot n$) pozwala szybko zliczać pary i tworzyć liczby dwucyfrowe bez żmudnego wypisywania.
- **Prawdopodobieństwo** to zawsze ułamek z przedziału od $0$ do $1$, a przy dwóch rzutach kostką tabelka $6 \times 6$ ma zawsze $36$ pól.
