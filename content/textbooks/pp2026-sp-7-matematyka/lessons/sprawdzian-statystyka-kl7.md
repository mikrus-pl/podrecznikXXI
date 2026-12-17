---
title: 'Sprawdzian: analiza danych i wykresów'
requirements: ["kl7-8.4.1", "kl7-8.4.3", "kl7-8.4.4", "kl7-8.4.5"]
minutes: 45
status: szkic
goals:
  - 'samodzielnie sprawdzisz umiejętność oceny wiarygodności danych, interpretowania wykresów w czasie oraz rozumienia inflacji,'
  - 'obliczysz i krytycznie porównasz średnią arytmetyczną z medianą w kontekście finansowym,'
  - 'rozpoznasz manipulacje wizualne na wykresach i uzasadnisz swoje wnioski obliczeniami.'
keywords: [sprawdzian ze statystyki, analiza danych, wykresy, inflacja, średnia arytmetyczna, mediana, manipulacje wizualne]
---

## Zanim zaczniesz sprawdzian

```callout
kind: wskazowka
title: 'Zasady pracy ze sprawdzianem'
text: |-
  Przygotuj kartkę i długopis (w zadaniach z finansów i danych rzeczywistych możesz wspierać się prostym kalkulatorem, ale zapisuj kolejne etapy obliczeń!). Zarezerwuj sobie **45 minut**.
  - **Część 1** to 9 zadań zamkniętych z całego działu.
  - **Część 2** to 4 zadania otwarte wymagające obliczeń i krótkiego, rzeczowego uzasadnienia.
```

## Część 1 – zadania zamknięte

```quiz
title: 'Sprawdzian: analiza danych i wykresów (zadania 1–9)'
questions:
  - question: 'Zadanie 1. Chcesz sprawdzić oficjalne historyczne dane o średnich miesięcznych temperaturach i opadach w Polsce. Które źródło będzie najbardziej wiarygodne?'
    options:
      - text: 'IMGW (Instytut Meteorologii i Gospodarki Wodnej)'
        correct: true
      - text: 'NBP (Narodowy Bank Polski)'
        feedback: 'NBP zajmuje się finansami, walutami i polityką pieniężną, a nie pogodą.'
      - text: 'Dyskusja na forum internetowym'
      - text: 'Reklama biura podróży'
    explanation: 'Oficjalne pomiary pogody, opadów i klimatu w Polsce prowadzi i udostępnia IMGW.'
  - question: 'Zadanie 2. Wykres przedstawia odległość pieszego od schroniska w zależności od czasu. Odcinek od godziny 11:00 do 12:00 opada jednostajnie z $6\ \text{km}$ do $2\ \text{km}$. Co oznacza ten odcinek?'
    options:
      - text: 'Pieszy zbliżał się do schroniska ze średnią prędkością $4\ \text{km/h}$.'
        correct: true
      - text: 'Pieszy oddalał się od schroniska ze średnią prędkością $4\ \text{km/h}$.'
        feedback: 'Odległość od schroniska zmalała z $6\ \text{km}$ do $2\ \text{km}$, więc pieszy się do niego zbliżał!'
      - text: 'Pieszy schodził ze stromego zbocza w dół.'
        feedback: 'Wykres pokazuje odległość od schroniska, a nie wysokość nad poziomem morza.'
      - text: 'Pieszy zatrzymał się na godzinę.'
    explanation: 'Zmiana odległości wynosi $6 - 2 = 4\ \text{km}$ w ciągu $1$ godziny w stronę schroniska, więc pieszy wracał z prędkością $4\ \text{km/h}$.'
  - question: 'Zadanie 3. W roku 2023 inflacja wyniosła $10\%$, a w roku 2024 spadła do $2\%$. Cena produktu, który na początku 2023 roku kosztował $100\ \text{zł}$ i drożał dokładnie w tempie inflacji, pod koniec 2024 roku wynosiła:'
    options:
      - text: '$112{,}20\ \text{zł}$'
        correct: true
      - text: '$102\ \text{zł}$'
        feedback: 'Nie zapominaj o wzroście z 2023 roku ($100 \to 110\ \text{zł}$), od którego w 2024 roku naliczamy kolejne $+2\%$!'
      - text: '$92\ \text{zł}$'
        feedback: 'Spadek dodatniej inflacji nie oznacza spadku cen!'
      - text: '$112\ \text{zł}$'
        feedback: '$2\%$ ze $110\ \text{zł}$ to $2{,}20\ \text{zł}$, a nie $2\ \text{zł}$!'
    explanation: |
      Po roku 2023 ($+10\%$) cena wynosi:

      $$
      100\ \text{zł} \cdot 1{,}10 = 110\ \text{zł}
      $$

      Po roku 2024 ($+2\%$ od nowej ceny) wynosi:

      $$
      110\ \text{zł} \cdot 1{,}02 = 112{,}20\ \text{zł}
      $$
  - question: 'Zadanie 4. Pracownik dostał $5\%$ podwyżki, podczas gdy inflacja w tym samym roku wyniosła $8\%$. Jak zmieniła się siła nabywcza jego pensji?'
    options:
      - text: 'Spadła – za swoją pensję kupi mniej towarów niż rok wcześniej.'
        correct: true
      - text: 'Wzrosła o $5\%$.'
        feedback: 'Ceny wzrosły jeszcze szybciej niż pensja ($8\% > 5\%$), więc realnie stać go na mniej!'
      - text: 'Wzrosła o $3\%$.'
      - text: 'Pozostała bez zmian.'
    explanation: 'Gdy wzrost cen ($8\%$) przewyższa wzrost płacy ($5\%$), siła nabywcza pieniądza maleje.'
  - question: 'Zadanie 5. Ile wynosi mediana zestawu danych: $17,\ 8,\ 24,\ 11,\ 15,\ 9,\ 11$?'
    options:
      - text: '$11$'
        correct: true
      - text: '$15$'
        feedback: 'Najpierw uporządkuj wszystkie $7$ liczb rosnąco: $8, 9, 11, \mathbf{11}, 15, 17, 24$!'
      - text: '$13$'
      - text: '$11{,}5$'
    explanation: 'Po uporządkowaniu rosnąco: $8, 9, 11, \mathbf{11}, 15, 17, 24$. Czwarta (środkowa) liczba to $11$.'
  - question: 'Zadanie 6. Sześć książek w księgarni kosztuje: $32\ \text{zł},\ 48\ \text{zł},\ 36\ \text{zł},\ 40\ \text{zł},\ 110\ \text{zł},\ 34\ \text{zł}$. Ile wynosi mediana ich cen?'
    options:
      - text: '$38\ \text{zł}$'
        correct: true
      - text: '$50\ \text{zł}$'
        feedback: '$50\ \text{zł}$ to średnia arytmetyczna ($\frac{300}{6} = 50$), a pytanie dotyczy mediany!'
      - text: '$36\ \text{zł}$'
        feedback: 'Przy parzystej liczbie danych ($6$) bierzemy średnią DWÓCH środkowych liczb: $36$ i $40$!'
      - text: '$44\ \text{zł}$'
    explanation: |
      Porządkujemy ceny rosnąco: $32,\ 34,\ \mathbf{36},\ \mathbf{40},\ 48,\ 110$.

      Przy $6$ liczbach mediana to średnia dwóch środkowych wyrazów:

      $$
      \frac{36 + 40}{2} = 38\ \text{zł}
      $$
  - question: 'Zadanie 7. Średnia arytmetyczna pięciu liczb wynosi $14$. Cztery z tych liczb to $10,\ 12,\ 15,\ 17$. Ile wynosi piąta liczba?'
    options:
      - text: '$16$'
        correct: true
      - text: '$14$'
        feedback: 'Sprawdź sumę: $5 \cdot 14 = 70$, a suma czterech podanych liczb to $10 + 12 + 15 + 17 = 54$.'
      - text: '$18$'
      - text: '$12$'
    explanation: |
      Obliczamy sumę wszystkich pięciu liczb:

      $$
      5 \cdot 14 = 70
      $$

      Odejmujemy sumę czterech znanych liczb ($10 + 12 + 15 + 17 = 54$):

      $$
      70 - 54 = 16
      $$
  - question: 'Zadanie 8. W dziesięcioosobowym zespole dziewięć osób zarabia po $5000\ \text{zł}$, a kierownik $25\,000\ \text{zł}$. Jaką wartość podaje średnia, a jaką mediana?'
    options:
      - text: 'Średnia: $7000\ \text{zł}$, mediana: $5000\ \text{zł}$'
        correct: true
      - text: 'Średnia: $15\,000\ \text{zł}$, mediana: $5000\ \text{zł}$'
        feedback: 'Zespół liczy $10$ osób, nie $2$! Suma wypłat to $9 \cdot 5000 + 25\,000 = 70\,000\ \text{zł}$.'
      - text: 'Średnia: $7000\ \text{zł}$, mediana: $7000\ \text{zł}$'
      - text: 'Średnia: $5000\ \text{zł}$, mediana: $7000\ \text{zł}$'
    explanation: |
      Obliczamy średnią arytmetyczną wszystkich $10$ pensji:

      $$
      \frac{9 \cdot 5000 + 25\,000}{10} = \frac{70\,000}{10}
      $$

      $$
      7000\ \text{zł}
      $$

      W uporządkowanym ciągu na 5. i 6. miejscu stoi $5000\ \text{zł}$, więc mediana wynosi $5000\ \text{zł}$.
  - question: 'Zadanie 9. O ile procent wartość B jest większa od A? Ile razy wyższy jest jej słupek na tym wykresie?'
    figure:
      model: matematyka/skala-slupkow
      alt: 'Oś pionowa od 48 do 56. Słupek A sięga 50, słupek B sięga 56.'
    options:
      - text: 'Naprawdę jest większa o $12\%$, ale słupek wydaje się $4$ razy wyższy.'
        correct: true
      - text: 'Naprawdę jest większa o $400\%$, a słupek jest $4$ razy wyższy.'
        feedback: 'Realny przyrost to $56 - 50 = 6$ w stosunku do $50$, czyli $\frac{6}{50} = \frac{12}{100} = 12\%$!'
      - text: 'Naprawdę jest większa o $6\%$, a słupek wydaje się $4$ razy wyższy.'
        feedback: '$6$ to $12\%$ z $50$, a nie $6\%$!'
      - text: 'Wykres jest w pełni uczciwy.'
    explanation: |
      Realny wzrost procentowy wynosi:

      $$
      \frac{56 - 50}{50} \cdot 100\% = 12\%
      $$

      Stosunek wysokości słupków na uciętej osi to:

      $$
      8 : 2 = 4\ \text{razy}
      $$
```

## Część 2 – zadania otwarte

```reveal
title: 'Zadanie 10 (3 pkt) – analiza trasy dwóch rowerzystek'
prompt: 'O godzinie 10:00 z tego samego punktu wyruszyły w tę samą stronę dwie rowerzystki: Maja i Pola. Maja jechała bez przerwy ze stałą prędkością $16\ \text{km/h}$ przez $2$ godziny. Pola w pierwszej godzinie przejechała $20\ \text{km}$, potem zrobiła $30$ minut postoju, a w ostatnim pół godziny dojechała do $32.\ \text{km}$. a) Która z nich była dalej od startu o godzinie 11:00? b) Która była dalej o godzinie 12:00? c) Kto jechał szybciej między 11:30 a 12:00?'
hint: 'Oblicz położenie obu rowerzystek o 11:00, 11:30 oraz 12:00 – możesz zapisać je w małej tabelce!'
idea: 'Położenie to odległość od startu w danej chwili. Maja jedzie bez przerwy $16\ \text{km/h}$: co godzinę przybywa jej $16\ \text{km}$, co pół godziny $8\ \text{km}$. Pola od 11:00 do 11:30 stoi – a gdy stoi, jej odległość od startu się nie zmienia. Porównujemy obie w tych samych chwilach.'
parts:
  - label: 'a) Kto był dalej o 11:00?'
    steps:
      - eq: '\text{Maja } 1\ \text{h} \cdot 16\ \text{km/h} = 16\ \text{km}'
        op: 'Pola w pierwszej godzinie przejechała $20\ \text{km}$'
    final: '\text{Pola } 20\ \text{km} > \text{Maja } 16\ \text{km}'
  - label: 'b) Kto był dalej o 12:00?'
    steps:
      - eq: '\text{Maja } 2\ \text{h} \cdot 16\ \text{km/h} = 32\ \text{km}'
        op: 'Pola o 12:00 dojechała do $32.$ kilometra'
        why: 'Postój nie zmienia położenia: o 11:30 Pola była nadal na $20.$ kilometrze, a w ostatnie pół godziny dojechała do $32.$'
    final: '\text{Pola } 32\ \text{km} = \text{Maja } 32\ \text{km}'
  - label: 'c) Kto jechał szybciej między 11:30 a 12:00?'
    idea: 'Prędkość to droga podzielona przez czas. O 11:30 Pola stała jeszcze na $20.$ kilometrze, o 12:00 była na $32.$ – pokonała $12\ \text{km}$ w pół godziny.'
    steps:
      - eq: 'v_{\text{Poli}} = \frac{32\ \text{km} - 20\ \text{km}}{0{,}5\ \text{h}} = \frac{12\ \text{km}}{0{,}5\ \text{h}}'
        op: 'Dzielimy przez pół godziny'
        why: 'Prędkość mówi, ile kilometrów przypada na godzinę. Skoro w pół godziny Pola przejechała $12\ \text{km}$, to w tym tempie w całą godzinę przejechałaby dwa razy tyle – dzielenie przez $0{,}5$ to mnożenie przez $2$.'
      - eq: 'v_{\text{Poli}} = 24\ \text{km/h}'
        op: 'Porównujemy z Mają'
        why: 'Maja przez cały czas jedzie $16\ \text{km/h}$, czyli $8\ \text{km}$ w pół godziny.'
    final: '24\ \text{km/h} > 16\ \text{km/h}'
result: 'a) O 11:00 dalej była **Pola**. b) O 12:00 obie były w tym samym miejscu (**$32\ \text{km}$** – spotkały się). c) Między 11:30 a 12:00 szybciej jechała **Pola** ($24\ \text{km/h}$ wobec $16\ \text{km/h}$ Mai).'
```

```reveal
title: 'Zadanie 11 (3 pkt) – inflacja i zakupy w dwóch latach'
prompt: 'Rodzina wydawała miesięcznie $2000\ \text{zł}$ na żywność. W kolejnym roku ceny żywności wzrosły o $12\%$, a rok później inflacja spadła i ceny żywności wzrosły już tylko o $5\%$. a) Ile miesięcznie kosztował ten sam koszyk żywności po dwóch latach? b) Wyjaśnij w jednym zdaniu, dlaczego mimo spadku inflacji wydatki rodziny były większe niż rok wcześniej.'
hint: 'Pomnóż $2000\ \text{zł}$ najpierw przez $1{,}12$, a otrzymany wynik przez $1{,}05$.'
parts:
  - label: 'a) Koszyk po dwóch latach'
    task: '2000\ \text{zł} \cdot 1{,}12 \cdot 1{,}05'
    idea: 'Wzrost o $12\%$ to mnożenie przez $1{,}12$: cała cena ($100\%$) i jeszcze $12\%$. W drugim roku wzrost o $5\%$ liczy się od ceny już podniesionej, więc wynik mnożymy przez $1{,}05$.'
    steps:
      - eq: '2000\ \text{zł} \cdot 1{,}12 = 2240\ \text{zł}'
        op: 'Drugi rok: mnożymy nową kwotę przez $1{,}05$'
        why: 'W drugim roku ceny rosną od poziomu $2240\ \text{zł}$, a nie od $2000\ \text{zł}$ – i od tej kwoty liczymy $5\%$.'
      - eq: '2240\ \text{zł} \cdot 1{,}05 = 2352\ \text{zł}'
    final: '\text{koszyk po dwóch latach} = 2352\ \text{zł}'
  - label: 'b) Dlaczego wydatki dalej rosły?'
    idea: 'Inflacja mówi, o ile procent ceny **wzrosły** w ciągu roku. Spadek inflacji z $12\%$ do $5\%$ oznacza tylko **wolniejszy wzrost cen**, a nie ich spadek – w drugim roku ceny nadal rosły.'
    final: '2352\ \text{zł} - 2240\ \text{zł} = 112\ \text{zł}'
result: 'a) Po dwóch latach ten sam koszyk kosztował **$2352\ \text{zł}$** miesięcznie. b) Dodatnia inflacja nadal podnosi ceny, tylko wolniej – w drugim roku koszyk podrożał o kolejne $112\ \text{zł}$.'
```

```reveal
title: 'Zadanie 12 (4 pkt) – płace w agencji: średnia, mediana i efekt podwyżki'
prompt: 'W siedmioosobowej agencji pracownicy zarabiają: $4200\ \text{zł}$, $4500\ \text{zł}$, $4800\ \text{zł}$, $4800\ \text{zł}$, $5100\ \text{zł}$, $5400\ \text{zł}$, a dyrektor $20\,200\ \text{zł}$. a) Oblicz średnią arytmetyczną i medianę wynagrodzeń w tej firmie. b) Jak zmienią się średnia i mediana, jeśli dyrektor podniesie wyłącznie swoją pensję o $7000\ \text{zł}$ (do $27\,200\ \text{zł}$)?'
hint: 'Dane są już uporządkowane rosnąco! Suma początkowa $7$ wypłat wynosi $49\,000\ \text{zł}$.'
idea: 'Średnia arytmetyczna to suma wszystkich wartości podzielona przez ich liczbę – tyle dostałby każdy, gdyby wszystkie pensje zsypać razem i rozdać po równo. Mediana to wartość środkowa danych ułożonych rosnąco: przy $7$ liczbach jest to czwarta, bo przed nią i po niej stoją po $3$ liczby.'
parts:
  - label: 'a) Przed podwyżką'
    steps:
      - eq: '4200 + 4500 + 4800 + 4800 + 5100 + 5400 + 20\,200 = 49\,000\ \text{zł}'
        op: 'Dzielimy sumę przez liczbę osób, czyli przez $7$'
        why: 'Tyle dostałby każdy z $7$ pracowników, gdyby całą pulę pensji rozdzielić po równo.'
      - eq: '\text{średnia}_1 = \frac{49\,000\ \text{zł}}{7} = 7000\ \text{zł}'
        op: 'Mediana: czwarta liczba w uporządkowanych danych'
        why: 'Dane są już ułożone rosnąco. Przed czwartą wypłatą stoją trzy i po niej trzy – to środek.'
      - eq: '\text{mediana}_1 = 4800\ \text{zł}'
    final: '\text{średnia } 7000\ \text{zł}, \quad \text{mediana } 4800\ \text{zł}'
  - label: 'b) Po podwyżce dyrektora'
    idea: 'Zmienia się tylko jedna, największa pensja. Suma rośnie więc dokładnie o $7000\ \text{zł}$, a kolejność wypłat zostaje ta sama – dyrektor dalej stoi na końcu.'
    steps:
      - eq: '49\,000\ \text{zł} + 7000\ \text{zł} = 56\,000\ \text{zł}'
        op: 'Nowa średnia: znowu dzielimy przez $7$'
        why: 'Liczba pracowników się nie zmieniła – podwyżka zmieniła tylko sumę.'
      - eq: '\text{średnia}_2 = \frac{56\,000\ \text{zł}}{7} = 8000\ \text{zł}'
        op: 'Mediana: czwarta liczba – bez zmian'
        why: 'Podwyżka zmieniła tylko ostatnią liczbę. Czwarta wypłata od początku to nadal $4800\ \text{zł}$ – mediana nie zauważa, jak duża jest wartość skrajna. Średnia „czuje” każdą złotówkę: $7000\ \text{zł}$ rozłożone na $7$ osób podnosi ją o $1000\ \text{zł}$.'
      - eq: '\text{mediana}_2 = 4800\ \text{zł}'
    final: '\text{średnia } 8000\ \text{zł}, \quad \text{mediana } 4800\ \text{zł}'
result: 'a) Przed podwyżką: średnia **$7000\ \text{zł}$**, mediana **$4800\ \text{zł}$**. b) Po podwyżce dyrektora średnia rośnie do **$8000\ \text{zł}$** ($+1000\ \text{zł}$), a mediana pozostaje bez zmian (**$4800\ \text{zł}$**), ponieważ jest odporna na jedną wartość skrajną.'
```

```reveal
title: 'Zadanie 13 (3 pkt) – ocena zmanipulowanego piktogramu'
figure:
  model: matematyka/kola-stacji
  alt: 'Dziesięć stacji przedstawiono jako koło o promieniu 1 cm, dwadzieścia jako koło o promieniu 2 cm.'
prompt: 'Liczba stacji ładowania rowerów elektrycznych w mieście wzrosła z $10$ do $20$ (czyli $2$-krotnie). W broszurze reklamowej dla liczby $10$ narysowano koło o promieniu $1\ \text{cm}$, a dla liczby $20$ koło o promieniu $2\ \text{cm}$. Wskaż błąd wizualny tej grafiki (pamiętając, że pole koła rośnie proporcjonalnie do kwadratu jego promienia) i zaproponuj uczciwy sposób pokazania tych danych.'
hint: 'Jeśli promień koła wzrasta $2$ razy (tak jak bok kwadratu), to ile razy wzrasta pole figury?'
parts:
  - label: 'a) Na czym polega błąd?'
    idea: 'Oko ocenia koło po jego **powierzchni**, a nie po promieniu. Pole rośnie jak kwadrat skali – tak jak kwadrat o dwa razy dłuższym boku mieści w sobie $2 \cdot 2 = 4$ małe kwadraty.'
    steps:
      - eq: '2^2 = 4'
        note: 'Drugie koło ma **$4$ razy większe pole**, więc odbiorca odnosi wrażenie czterokrotnego wzrostu zamiast rzeczywistego dwukrotnego.'
        op: 'Porównujemy z danymi'
        why: 'Stacji przybyło $2$ razy więcej, a rysunek urósł $4$ razy – grafika przesadza dwukrotnie.'
    final: '\text{pole } 4 \text{ razy większe, dane tylko } 2 \text{ razy większe}'
  - label: 'b) Uczciwy wykres'
    idea: 'Uczciwy rysunek zachowuje proporcję $1 : 2$ – w wysokości słupków albo w liczbie ikon. Można narysować **wykres słupkowy z osią pionową zaczynającą się od $0$** (drugi słupek dokładnie $2$ razy wyższy przy tej samej szerokości) albo **piktogram z powtarzanymi ikonami** ($1$ ikona dla $10$ stacji i $2$ identyczne ikony obok siebie dla $20$ stacji).'
    final: '10 : 20 = 1 : 2'
result: 'Błąd polega na **czterokrotnym** powiększeniu pola koła przy **dwukrotnym** wzroście danych. Uczciwe rozwiązanie to wykres słupkowy od zera lub piktogram z powtarzanymi jednakowymi ikonami.'
```

## Podsumowanie i samoocena

Policz swoje punkty: część 1 to maksymalnie $9$ pkt, część 2 to maksymalnie $13$ pkt – łącznie **$22$ punkty**.

- **19–22 pkt:** Brawo! Potrafisz krytycznie czytać wykresy, liczby finansowe i bezbłędnie wykrywać manipulacje!
- **14–18 pkt:** Bardzo dobry wynik – sprawdź dokładnie zadania, w których wkradł się drobny błąd rachunkowy lub brakowało posortowania przy medianie.
- **Poniżej 14 pkt:** Powtórz wybrane lekcje z rozdziału (zwłaszcza medianę i pułapki inflacji lub skali wykresów) i rozwiąż jeszcze raz zadania z podpowiedziami.
