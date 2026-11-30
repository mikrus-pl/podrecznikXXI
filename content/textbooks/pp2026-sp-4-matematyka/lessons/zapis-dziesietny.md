---
title: 'Dziesiąte i setne części – zapis dziesiętny'
requirements: ["kl4-6.1.22", "kl4-6.1.23"]
minutes: 45
status: szkic
goals:
  - odczytasz i zapiszesz ułamki dziesiętne o jednej lub dwóch cyfrach po przecinku,
  - wyjaśnisz, co oznaczają cyfry w rzędzie części dziesiątych i części setnych,
  - zobaczysz, dlaczego dopisanie zera na końcu po przecinku nie zmienia wartości liczby.
keywords: [ułamek dziesiętny, przecinek dziesiętny, części dziesiąte, części setne, rząd cyfry]
---

## Tajemniczy przecinek na cenie i na linijce

Maja i Kacper poszli po szkole do księgarni po nowy zeszyt i kolorowy długopis. Na metce zeszytu zobaczyli napis **4,50 zł**, a na długopisie **2,35 zł**. W domu Kacper zmierzył swój rysunek linijką i zapisał jego długość jako **12,4 cm**.

Skąd wszędzie biorą się te przecinki? To sprytny wynalazek, dzięki któremu możemy zapisywać ułamki **bez kreski ułamkowej**, dokładnie tak samo, jak zapisujemy liczby naturalne w systemie dziesiątkowym!

```steps
title: Jak przedłużamy system dziesiątkowy za przecinek?
steps:
  - icon: 🧱
    text: 'Pamiętasz klocki dziesiątkowe? Gdy idziesz **w lewo**, każdy kolejny rząd jest **10 razy większy**: 1 jedność, 10 (dziesiątka), 100 (setka), 1000 (tysiąc).'
  - icon: 🔍
    text: 'A co, jeśli pójdziesz w drugą stronę – **w prawo**? Każdy kolejny rząd staje się **10 razy mniejszy**! Ze 100 robi się 10, z 10 robi się 1.'
  - icon: 🍫
    text: 'Zrób jeszcze jeden krok w prawo za jedność. Dzielimy jedną całą tabliczkę czekolady na **10 równych pasków**. Jeden pasek to jedna dziesiąta: $\frac{1}{10}$.'
  - icon: 📍
    text: 'Żeby wszyscy wiedzieli, gdzie kończą się całe jedności, a zaczynają kawałki mniejsze od 1, stawiamy **przecinek**. Jeden pasek zapisujemy krótko: **$0{,}1$**.'
  - icon: 🟩
    text: 'A gdy każdy pasek podzielimy jeszcze na **10 małych kostek**, cała tabliczka ma już **100 równych kostek**. Jedna kostka to jedna setna: $\frac{1}{100}$, czyli **$0{,}01$**.'
  - title: Wniosek
    text: 'Przecinek oddziela **całości** (po lewej) od **części ułamkowych** (po prawej). Pierwsza cyfra po przecinku to **części dziesiąte**, a druga to **części setne**.'
done: Rozumiem!
```

```callout
kind: definicja
title: Ułamek dziesiętny i przecinek
text: '**Ułamek dziesiętny** to zapis liczby z przecinkiem, który jest przedłużeniem systemu dziesiątkowego na części mniejsze od jedności. Pierwsze miejsce po przecinku to rząd **części dziesiątych** ($\frac{1}{10}$), a drugie miejsce to rząd **części setnych** ($\frac{1}{100}$).'
```

## Tabela rzędów – gdzie mieszka każda cyfra?

```scene
model: matematyka/setka-dziesietna
title: Tabliczka ze 100 kostek
caption: Przejdź przewodnik, a potem przeciągnij palcem po tabliczce albo przesuń suwaki. Pod tabliczką razem zmieniają się zapis z przecinkiem i ułamek zwykły.
height: 460
controls:
  - { id: dziesiate, label: Paski (dziesiąte), type: slider, min: 0, max: 10, value: 4 }
  - { id: setne, label: Kostki (setne), type: slider, min: 0, max: 9, value: 7 }
  - { id: zero, label: Licz w setnych (dopisz zero), type: toggle }
  - { id: porownaj, label: Druga tabliczka, type: toggle }
steps:
  - title: Cała tabliczka
    text: 'Kwadrat ma $10 \cdot 10 = 100$ kostek. Cały zamalowany kwadrat to **1 całość**.'
    state: { dziesiate: 10, setne: 0, zero: false, zero2: false, porownaj: false, wskaz: "" }
  - title: Pasek – jedna dziesiąta
    text: 'Jeden pionowy pasek to 10 kostek, czyli $\frac{1}{10}$ całości. Z przecinkiem zapisujemy go krótko: **0,1**.'
    state: { dziesiate: 1, setne: 0, zero: false, porownaj: false, wskaz: pasek }
  - title: Kostka – jedna setna
    text: 'Jedna mała kostka to $\frac{1}{100}$ całości, czyli **0,01**. Pierwsza cyfra po przecinku liczy paski, druga – kostki.'
    state: { dziesiate: 0, setne: 1, zero: false, porownaj: false, wskaz: kostka }
  - title: Paski i kostki razem
    text: '4 paski i 7 kostek to **0,47** – czterdzieści siedem setnych. Tak samo czytamy część po przecinku w liczbie $23{,}47$.'
    state: { dziesiate: 4, setne: 7, zero: false, porownaj: false, wskaz: "" }
  - title: 0,5 czy 0,05?
    text: 'Z lewej 5 pasków (**0,5**), z prawej 5 kostek (**0,05**). Zero w $0{,}05$ pilnuje miejsca: mówi, że pasków nie ma.'
    state: { porownaj: true, dziesiate: 5, setne: 0, dziesiate2: 0, setne2: 5, zero: false, zero2: false, wskaz: "" }
  - title: Maja i Kacper
    text: 'Maja wzięła 4 paski (**0,4**), Kacper – 40 kostek (**0,40**). To ta sama część tabliczki: $0{,}4 = 0{,}40$.'
    state: { porownaj: true, dziesiate: 4, setne: 0, dziesiate2: 4, setne2: 0, zero: false, zero2: true, wskaz: "" }
  - title: Twoja kolej
    text: 'Przeciągnij palcem po tabliczce i zamaluj **0,23**. Ile to pasków, a ile kostek?'
    state: { porownaj: false, dziesiate: 0, setne: 0, zero: false, wskaz: "" }
parts:
  - id: calosc
    name: Całość
    text: 'Cały kwadrat – **100 kostek** – to jedna całość, czyli **1**.'
  - id: pasek
    name: Pasek
    text: 'Pasek ma 10 kostek. To **jedna dziesiąta**: $\frac{1}{10} = 0{,}1$. Liczbę pasków piszemy na **pierwszym** miejscu po przecinku.'
  - id: kostka
    name: Kostka
    text: 'Najmniejszy kawałek. To **jedna setna**: $\frac{1}{100} = 0{,}01$. Pojedyncze kostki piszemy na **drugim** miejscu po przecinku.'
  - id: zapis
    name: Zapis z przecinkiem
    text: 'Przed przecinkiem stoją całości, po przecinku – najpierw paski (dziesiąte), potem kostki (setne).'
  - id: ulamek
    name: Ułamek zwykły
    text: 'Ta sama liczba zapisana z kreską ułamkową: paski liczymy w dziesiątych, kostki w setnych.'
```

Wyobraź sobie dużą czekoladę w kształcie kwadratu podzielonego na $10 \cdot 10 = 100$ małych kostek. Cała kwadratowa tabliczka to **1 całość**. Jeden długi pasek z 10 kostek to **1 część dziesiąta** ($0{,}1$). Jedna pojedyncza kosteczka to **1 część setna** ($0{,}01$).

Popatrz, jak w tabeli rzędów zapisujemy liczbę **$23{,}47$**:

| dziesiątki | jedności | , | części dziesiąte | części setne |
|---|---|---|---|---|
| 2 | 3 | , | 4 | 7 |

Co oznacza każda z cyfr liczby $23{,}47$?

- **2** dziesiątki – to $20$,
- **3** jedności – to $3$,
- **4** części dziesiąte – to $\frac{4}{10}$, czyli $0{,}4$ (cztery paski),
- **7** części setnych – to $\frac{7}{100}$, czyli $0{,}07$ (siedem małych kostek).

Razem mamy $23$ całości i $47$ małych kostek ze stu, czyli czytamy: **dwadzieścia trzy całe i czterdzieści siedem setnych** (albo krótko: dwadzieścia trzy i czterdzieści siedem setnych).

## Jak czytać ułamki dziesiętne?

Zasada czytania jest bardzo prosta: najpierw czytamy to, co stoi **przed przecinkiem** (całości), potem liczbę **po przecinku**, a na końcu dodajemy nazwę **ostatniego rzędu**.

- Jeśli po przecinku jest **1 cyfra**, kończymy słowem **dziesiątych** (lub dziesiąta / dziesiąte).
- Jeśli po przecinku są **2 cyfry**, kończymy słowem **setnych** (lub setna / setne).

| zapis | ile cyfr po przecinku | jak czytamy |
|---|---|---|
| $0{,}3$ | 1 | zero całych i trzy dziesiąte (trzy dziesiąte) |
| $1{,}7$ | 1 | jedna cała i siedem dziesiątych |
| $0{,}05$ | 2 | pięć setnych |
| $0{,}28$ | 2 | dwadzieścia osiem setnych |
| $4{,}09$ | 2 | cztery całe i dziewięć setnych |
| $12{,}60$ | 2 | dwanaście całych i sześćdziesiąt setnych |

```callout
kind: uwaga
title: Zero w środku ma pilnować miejsca!
text: 'Popatrz na liczby **$0{,}5$** i **$0{,}05$**. W $0{,}5$ piątka stoi zaraz po przecinku, więc oznacza 5 pasków (pięć dziesiątych). W $0{,}05$ na miejscu części dziesiątych stoi **0** (zero pasków!), a piątka oznacza 5 malutkich kostek (pięć setnych). Zera między przecinkiem a cyfrą **nie wolno opuścić**!'
```

## Magiczne zera na samym końcu

A co z zerem na **samym końcu** po przecinku? Sprawdź na kwadratowej czekoladzie z 100 kostek!

- Maja wzięła **4 długie paski** po 10 kostek, czyli $0{,}4$ czekolady.
- Kacper wziął **40 pojedynczych kostek** ze stu, czyli $0{,}40$ czekolady.

Kto dostał więcej? Oboje dostali **dokładnie tyle samo**! Bo 4 paski po 10 kostek to właśnie 40 kostek. Zatem:

$$
0{,}4 = 0{,}40
$$

Tak samo działa to z całościami: liczba $3$ ma dokładnie taką samą wartość jak $3{,}0$ oraz $3{,}00$. Gdy na cenie widnieje **4,50 zł**, oznacza to dokładnie tyle samo, co **4,5 zł** – czyli 4 złote i 50 groszy.

```callout
kind: zapamietaj
text: 'Zera na **samym końcu** po przecinku można dopisywać albo skreślać bez zmiany wartości liczby: $0{,}7 = 0{,}70$, $2{,}50 = 2{,}5$, $6 = 6{,}00$. Nigdy jednak nie skreślaj zera, które stoi **przed** inną cyfrą (np. w $0{,}07$) ani w liczbie całkowitej (np. w $70$)!'
```

```callout
kind: ciekawostka
title: Przecinek czy kropka?
text: 'W Polsce i w większości krajów Europy piszemy w ułamkach **przecinek** ($3{,}5$). W krajach anglojęzycznych, na wielu kalkulatorach i w językach programowania używa się **kropki** (`3.5`). Dlatego na ekranie kalkulatora liczba $4{,}25$ pojawi się jako `4.25` – pamiętaj, żeby w zeszycie zapisać ją z przecinkiem!'
```

## Twoja kolej

Poćwicz zamianę między słowami a zapisem z przecinkiem. Zwróć szczególną uwagę na to, czy słyszysz „dziesiątych”, czy „setnych”.

```match
title: Połącz opis słowny z zapisem dziesiętnym
pairs:
  - { left: 'siedem dziesiątych', right: '0,7' }
  - { left: 'siedem setnych', right: '0,07' }
  - { left: 'dwie całe i trzy setne', right: '2,03' }
  - { left: 'dwie całe i trzy dziesiąte', right: '2,3' }
  - { left: 'dwadzieścia trzy setne', right: '0,23' }
```

```reveal
title: Zadanie 1 – wartość cyfry
prompt: 'Wypisz wartość każdej cyfry w liczbie $14{,}08$. Ile w niej jest dziesiątek, jedności, części dziesiątych i części setnych?'
hint: 'Wpisz liczbę w myślach do tabeli: przed przecinkiem stoją dziesiątki i jedności, po przecinku części dziesiąte i setne.'
steps:
  - label: 'Krok 1 – Całości (przed przecinkiem)'
    text: 'Przed przecinkiem stoi liczba $14$: mamy **1** dziesiątkę ($10$) oraz **4** jedności ($4$).'
    eq: '10 + 4 = 14'
    op: 'Odczytujemy cyfry po przecinku (części dziesiąte i setne)'
    why: 'Pierwsza cyfra po przecinku oznacza części dziesiąte, a druga – części setne.'
  - label: 'Krok 2 – Części ułamkowe (po przecinku)'
    text: 'Mamy **0** części dziesiątych ($0$) oraz **8** części setnych ($\frac{8}{100}$, czyli $0{,}08$).'
    eq: '0 + 0{,}08 = 0{,}08'
    op: 'Zapisujemy pełny rozkład liczby $14{,}08$'
    why: 'Łączymy wartości wszystkich rzędów w jedną sumę.'
  - label: 'Krok 3 – Rozkład liczby'
    eq: '14{,}08 = 10 + 4 + 0{,}08'
result: 'Liczba $14{,}08$ ma **$1$ dziesiątkę**, **$4$ jedności**, **$0$ części dziesiątych** oraz **$8$ części setnych**.'
```

```reveal
title: Zadanie 2 – zagadki z zerami
prompt: 'Które zera w liczbach $0{,}50$, $3{,}05$, $20{,}40$, $0{,}08$ można skreślić bez zmiany wartości liczby? Zapisz każdą z tych liczb najkrócej, jak się da.'
hint: 'Wolno skreślić wyłącznie zera stojące na samym końcu po przecinku.'
steps:
  - label: 'Liczba $0{,}50$'
    eq: '0{,}50 = 0{,}5'
    op: 'Sprawdzamy liczbę $3{,}05$'
    why: 'W liczbie $0{,}50$ ostatnie zero stoi na samym końcu po przecinku, więc można je skreślić.'
  - label: 'Liczba $3{,}05$'
    text: 'Zero stoi **przed** piątką i pilnuje pustego miejsca części dziesiątych – nie wolno go skreślić.'
    eq: '3{,}05'
    op: 'Sprawdzamy liczbę $20{,}40$'
    why: 'W liczbie $20{,}40$ występują dwa zera – sprawdzamy uważnie, gdzie stoi każde z nich.'
  - label: 'Liczba $20{,}40$'
    eq: '20{,}40 = 20{,}4'
    note: 'Zera w liczbie całkowitej $20$ nie wolno ruszać! Skreślamy wyłącznie ostatnie zero po przecinku.'
    op: 'Sprawdzamy liczbę $0{,}08$'
    why: 'Patrzymy, czy w $0{,}08$ którekolwiek zero stoi na końcu po przecinku.'
  - label: 'Liczba $0{,}08$'
    text: 'Żadne zero nie stoi na samym końcu po przecinku – oba pilnują swoich rzędów, więc nie wolno ich skreślić.'
    eq: '0{,}08'
result: 'Najkrótsze zapisy tych liczb to kolejno: **$0{,}5$**, **$3{,}05$**, **$20{,}4$** oraz **$0{,}08$**.'
```

## Sprawdź się

```quiz
title: Pięć pytań o zapis dziesiętny
questions:
  - question: 'Jak zapisać cyframi liczbę „trzy całe i cztery setne”?'
    options:
      - text: '$3{,}04$'
        correct: true
      - text: '$3{,}4$'
        feedback: '$3{,}4$ to trzy całe i cztery dziesiąte, a szukamy czterech setnych.'
      - text: '$3{,}40$'
        feedback: '$3{,}40$ to trzy całe i czterdzieści setnych.'
      - text: '$0{,}34$'
        feedback: 'Przed przecinkiem mają być 3 całości.'
  - question: 'Co oznacza cyfra $6$ w liczbie $8{,}26$?'
    options:
      - text: '6 części setnych'
        correct: true
      - text: '6 części dziesiątych'
        feedback: 'Na pierwszym miejscu po przecinku (części dziesiąte) stoi cyfra 2.'
      - text: '6 jedności'
        feedback: 'Cyfra 6 stoi po prawej stronie przecinka, więc oznacza część mniejszą od 1.'
      - text: '60 części setnych'
  - question: 'Która z poniższych liczb jest równa $1{,}8$?'
    options:
      - text: '$1{,}80$'
        correct: true
      - text: '$1{,}08$'
        feedback: '$1{,}08$ to 1 całość i 8 setnych, a $1{,}8$ to 1 całość i 80 setnych.'
      - text: '$18{,}0$'
        feedback: 'Tutaj całości jest 18, a nie 1.'
      - text: '$0{,}18$'
    explanation: 'Dopisanie zera na samym końcu po przecinku nie zmienia wartości liczby: $1{,}8 = 1{,}80$.'
  - question: 'Jak przeczytać liczbę $0{,}09$?'
    options:
      - text: 'dziewięć setnych'
        correct: true
      - text: 'dziewięć dziesiątych'
        feedback: 'Po przecinku są dwie cyfry, więc to części setne.'
      - text: 'dziewięćdziesiąt setnych'
        feedback: 'Dziewięćdziesiąt setnych zapisujemy jako $0{,}90$.'
      - text: 'zero i dziewięć całych'
  - question: 'Zaznacz wszystkie zapisy oznaczające dokładnie tę samą liczbę co $5{,}2$.'
    multiple: true
    options:
      - text: '$5{,}20$'
        correct: true
      - text: '$5$ całych i $2$ dziesiąte'
        correct: true
      - text: '$5$ całych i $20$ setnych'
        correct: true
      - text: '$5{,}02$'
        feedback: '$5{,}02$ to pięć całych i dwie setne – dużo mniej niż dwadzieścia setnych.'
      - text: '$52{,}0$'
        feedback: 'To pięćdziesiąt dwa całe.'
```

## Podsumowanie

- **Przecinek dziesiętny** oddziela całości (po lewej stronie) od części mniejszych od jedności (po prawej).
- Pierwsza cyfra po przecinku oznacza **części dziesiąte** ($\frac{1}{10}$), a druga **części setne** ($\frac{1}{100}$).
- Zera stojącego między przecinkiem a cyfrą (np. w $0{,}05$) **nie wolno** pomijać, bo pilnuje ono pustego rzędu.
- Zera na **samym końcu** po przecinku można dopisywać i skreślać bez zmiany liczby: $0{,}6 = 0{,}60$, $4 = 4{,}00$.
