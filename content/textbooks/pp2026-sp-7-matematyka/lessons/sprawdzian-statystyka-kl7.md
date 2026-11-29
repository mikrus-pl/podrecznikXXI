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
    explanation: 'Po 2023 r.: $100 \cdot 1{,}10 = 110\ \text{zł}$. Po 2024 r.: $110 \cdot 1{,}02 = 112{,}20\ \text{zł}$.'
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
    explanation: 'Uporządkowany ciąg: $32, 34, \mathbf{36}, \mathbf{40}, 48, 110$. Mediana to $\frac{36 + 40}{2} = 38\ \text{zł}$.'
  - question: 'Zadanie 7. Średnia arytmetyczna pięciu liczb wynosi $14$. Cztery z tych liczb to $10,\ 12,\ 15,\ 17$. Ile wynosi piąta liczba?'
    options:
      - text: '$16$'
        correct: true
      - text: '$14$'
        feedback: 'Sprawdź sumę: $5 \cdot 14 = 70$, a suma czterech podanych liczb to $10 + 12 + 15 + 17 = 54$.'
      - text: '$18$'
      - text: '$12$'
    explanation: 'Suma wszystkich pięciu liczb wynosi $5 \cdot 14 = 70$, więc piąta liczba to $70 - 54 = 16$.'
  - question: 'Zadanie 8. W dziesięcioosobowym zespole dziewięć osób zarabia po $5000\ \text{zł}$, a kierownik $25\,000\ \text{zł}$. Jaką wartość podaje średnia, a jaką mediana?'
    options:
      - text: 'Średnia: $7000\ \text{zł}$, mediana: $5000\ \text{zł}$'
        correct: true
      - text: 'Średnia: $15\,000\ \text{zł}$, mediana: $5000\ \text{zł}$'
        feedback: 'Zespół liczy $10$ osób, nie $2$! Suma wypłat to $9 \cdot 5000 + 25\,000 = 70\,000\ \text{zł}$.'
      - text: 'Średnia: $7000\ \text{zł}$, mediana: $7000\ \text{zł}$'
      - text: 'Średnia: $5000\ \text{zł}$, mediana: $7000\ \text{zł}$'
    explanation: 'Średnia to $\frac{45\,000 + 25\,000}{10} = 7000\ \text{zł}$. Środkowe (5. i 6.) miejsca zajmuje $5000\ \text{zł}$, więc mediana to $5000\ \text{zł}$.'
  - question: 'Zadanie 9. Na wykresie słupkowym z osią pionową zaczynającą się od $48$ słupek dla liczby $50$ ma wysokość $2$ jednostek, a dla liczby $56$ wysokość $8$ jednostek. O ile procent w rzeczywistości druga wartość jest większa od pierwszej, a ile razy większy wydaje się jej słupek?'
    options:
      - text: 'Naprawdę jest większa o $12\%$, ale słupek wydaje się $4$ razy wyższy.'
        correct: true
      - text: 'Naprawdę jest większa o $400\%$, a słupek jest $4$ razy wyższy.'
        feedback: 'Realny przyrost to $56 - 50 = 6$ w stosunku do $50$, czyli $\frac{6}{50} = \frac{12}{100} = 12\%$!'
      - text: 'Naprawdę jest większa o $6\%$, a słupek wydaje się $4$ razy wyższy.'
        feedback: '$6$ to $12\%$ z $50$, a nie $6\%$!'
      - text: 'Wykres jest w pełni uczciwy.'
    explanation: 'Realny wzrost: $\frac{56 - 50}{50} = 12\%$. Stosunek wysokości słupków na uciętej osi: $8 : 2 = 4$ razy!'
```

## Część 2 – zadania otwarte

```reveal
title: 'Zadanie 10 (3 pkt) – analiza trasy dwóch rowerzystów'
prompt: 'O godzinie 10:00 z tego samego punktu wyruszyły w tę samą stronę dwie rowerzystki: Maja i Pola. Maja jechała bez przerwy ze stałą prędkością $16\ \text{km/h}$ przez $2$ godziny. Pola w pierwszej godzinie przejechała $20\ \text{km}$, potem zrobiła $30$ minut postoju, a w ostatnim pół godziny dojechała do $32.\ \text{km}$. a) Która z nich była dalej od startu o godzinie 11:00? b) Która była dalej o godzinie 12:00? c) Kto jechał szybciej między 11:30 a 12:00?'
hint: 'Oblicz położenie obu rowerzystek o 11:00, 11:30 oraz 12:00 – możesz zapisać je w małej tabelce!'
answer: |-
  Zestawiamy odległości od startu:
  - **Maja ($16\ \text{km/h}$ bez przerwy):** 10:00 $\to 0\ \text{km}$; 11:00 $\to 16\ \text{km}$; 11:30 $\to 24\ \text{km}$; 12:00 $\to 32\ \text{km}$.
  - **Pola:** 10:00 $\to 0\ \text{km}$; 11:00 $\to 20\ \text{km}$; 11:30 $\to 20\ \text{km}$ (postój); 12:00 $\to 32\ \text{km}$.

  **Odpowiedzi:**
  - a) O 11:00 dalej była **Pola** ($20\ \text{km}$ wobec $16\ \text{km}$ Mai).
  - b) O 12:00 obie były dokładnie w tym samym miejscu (**$32\ \text{km}$** od startu – spotkały się!).
  - c) Między 11:30 a 12:00 ($0{,}5\ \text{h}$) Maja przejechała $8\ \text{km}$ ($16\ \text{km/h}$), natomiast Pola aż $32 - 20 = 12\ \text{km}$ ($24\ \text{km/h}$), więc szybciej jechała **Pola**.
```

```reveal
title: 'Zadanie 11 (3 pkt) – inflacja i zakupy w dwóch latach'
prompt: 'Rodzina wydawała miesięcznie $2000\ \text{zł}$ na żywność. W kolejnym roku ceny żywności wzrosły o $12\%$, a rok później inflacja spadła i ceny żywności wzrosły już tylko o $5\%$. a) Ile miesięcznie kosztował ten sam koszyk żywności po dwóch latach? b) Wyjaśnij w jednym zdaniu, dlaczego mimo spadku inflacji wydatki rodziny były większe niż rok wcześniej.'
hint: 'Pomnóż $2000\ \text{zł}$ najpierw przez $1{,}12$, a otrzymany wynik przez $1{,}05$.'
answer: |-
  - a) Po pierwszym roku ($+12\%$): $2000 \cdot 1{,}12 = 2240\ \text{zł}$.
    Po drugim roku ($+5\%$): $2240 \cdot 1{,}05 = 2352\ \text{zł}$.
  - b) Spadek dodatniej inflacji (z $12\%$ do $5\%$) oznacza jedynie **wolniejszy wzrost cen**, a nie ich spadek – dlatego w drugim roku koszyk podrożał o kolejne $112\ \text{zł}$.

  **Odpowiedź:** Po dwóch latach ten sam koszyk kosztował **$2352\ \text{zł}$** miesięcznie.
```

```reveal
title: 'Zadanie 12 (4 pkt) – płace w agencji: średnia, mediana i efekt podwyżki'
prompt: 'W siedmioosobowej agencji pracownicy zarabiają: $4200\ \text{zł}$, $4500\ \text{zł}$, $4800\ \text{zł}$, $4800\ \text{zł}$, $5100\ \text{zł}$, $5400\ \text{zł}$, a dyrektor $20\,200\ \text{zł}$. a) Oblicz średnią arytmetyczną i medianę wynagrodzeń w tej firmie. b) Jak zmienią się średnia i mediana, jeśli dyrektor podniesie wyłącznie swoją pensję o $7000\ \text{zł}$ (do $27\,200\ \text{zł}$)?'
hint: 'Dane są już uporządkowane rosnąco! Suma początkowa $7$ wypłat wynosi $49\,000\ \text{zł}$.'
answer: |-
  - a) **Przed podwyżką:**
    - Suma: $4200 + 4500 + 4800 + 4800 + 5100 + 5400 + 20\,200 = 49\,000\ \text{zł}$.
    - **Średnia:** $49\,000 : 7 = 7000\ \text{zł}$.
    - **Mediana** ($4.$ wyraz w $7$-elementowym ciągu rosnącym): **$4800\ \text{zł}$**.
  - b) **Po podwyżce dyrektora o $7000\ \text{zł}$:**
    - Nowa suma: $49\,000 + 7000 = 56\,000\ \text{zł}$.
    - **Nowa średnia:** $56\,000 : 7 = 8000\ \text{zł}$ (wzrosła aż o **$1000\ \text{zł}$**!).
    - **Nowa mediana:** nadal dokładnie **$4800\ \text{zł}$** (nie zmieniła się wcale!).

  **Wniosek:** Zmiana jednej wartości skrajnej mocno zawyżyła średnią, podczas gdy mediana pozostała odporna i wciąż pokazuje realne zarobki zespołu.
```

```reveal
title: 'Zadanie 13 (3 pkt) – ocena zmanipulowanego piktogramu'
prompt: 'Liczba stacji ładowania rowerów elektrycznych w mieście wzrosła z $10$ do $20$ (czyli $2$-krotnie). W broszurze reklamowej dla liczby $10$ narysowano koło o promieniu $1\ \text{cm}$, a dla liczby $20$ koło o promieniu $2\ \text{cm}$. Wskaż błąd wizualny tej grafiki (pamiętając, że pole koła rośnie proporcjonalnie do kwadratu jego promienia) i zaproponuj uczciwy sposób pokazania tych danych.'
hint: 'Jeśli promień koła wzrasta $2$ razy (tak jak bok kwadratu), to ile razy wzrasta pole figury?'
answer: |-
  - **Analiza błędu:** Gdy promień (i średnicę) koła zwiększymy $2$-krotnie, jego pole powierzchni wzrasta **$2^2 = 4$ razy**! Odbiorca patrzący na koła odnosi więc wrażenie **czterokrotnego** wzrostu liczby stacji zamiast rzeczywistego **dwukrotnego**.
  - **Uczciwy sposób przedstawienia danych:** Należy narysować **wykres słupkowy z osią pionową zaczynającą się od $0$** (drugi słupek ma dokładnie $2$ razy większą wysokość przy tej samej szerokości) albo **piktogram z powtarzanymi ikonami** (np. $1$ ikona dla $10$ stacji i $2$ identyczne ikony obok siebie dla $20$ stacji).
```

## Podsumowanie i samoocena

Policz swoje punkty: część 1 to maksymalnie $9$ pkt, część 2 to maksymalnie $13$ pkt – łącznie **$22$ punkty**.

- **19–22 pkt:** Brawo! Potrafisz krytycznie czytać wykresy, liczby finansowe i bezbłędnie wykrywać manipulacje!
- **14–18 pkt:** Bardzo dobry wynik – sprawdź dokładnie zadania, w których wkradł się drobny błąd rachunkowy lub brakowało posortowania przy medianie.
- **Poniżej 14 pkt:** Powtórz wybrane lekcje z rozdziału (zwłaszcza medianę i pułapki inflacji lub skali wykresów) i rozwiąż jeszcze raz zadania z podpowiedziami.
