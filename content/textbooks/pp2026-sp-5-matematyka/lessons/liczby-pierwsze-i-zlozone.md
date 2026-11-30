---
title: 'Liczby pierwsze i złożone – cegiełki wszystkich liczb'
requirements: ["kl4-6.1.4"]
minutes: 45
status: szkic
goals:
  - odróżnisz liczbę pierwszą od liczby złożonej, sprawdzając liczbę jej dzielników,
  - wyjaśnisz, dlaczego 1 i 0 nie są ani liczbami pierwszymi, ani złożonymi, oraz dlaczego 2 jest wyjątkowa,
  - wyznaczysz wszystkie liczby pierwsze do 50 za pomocą sita Eratostenesa,
  - nie dasz się nabrać na liczby udające pierwsze (takie jak 51, 57, 87 czy 91).
keywords: [liczba pierwsza, liczba złożona, sito Eratostenesa, dzielniki, liczba 1, liczba 2]
---

## Uparta siedemnastka

Igor układa kwadratowe kafelki w prostokąty, ale stawia jeden warunek: prostokąt ma być „prawdziwy”, czyli mieć co najmniej **2 rzędy** i co najmniej **2 kolumny** (cienki pasek o szerokości $1$ się nie liczy!).

```scene
model: matematyka/prostokaty-dzielnikow
title: Prostokąty z kafelków
caption: Zmieniaj liczbę kafelków i liczbę rzędów. Liczba pierwsza daje tylko cienki pasek.
height: 440
params: { widok: prostokaty, n: 12, rzedy: 2 }
controls:
  - { id: n, label: Liczba kafelków, type: slider, min: 1, max: 60, step: 1, value: 12 }
  - { id: rzedy, label: Rzędy, type: slider, min: 1, max: 30, step: 1, value: 2 }
steps:
  - title: Dwanaście kafelków
    text: 'Z $12$ kafelków powstaje prawdziwy prostokąt $2 \times 6$ – ma co najmniej $2$ rzędy i $2$ kolumny.'
    focus: prostokat
    state: { n: 12, rzedy: 2 }
  - title: I jeszcze jeden
    text: 'Drugi kształt to $3 \times 4$. Liczba $12$ daje się „złożyć” z mniejszych czynników.'
    state: { n: 12, rzedy: 3 }
  - title: Piętnaście i dziewięć
    text: '$15$ kafelków układa się w $3 \times 5$, a $9$ – w kwadrat $3 \times 3$. To też liczby złożone.'
    state: { n: 15, rzedy: 3 }
  - title: Uparta siedemnastka
    text: '$17$ w $2$ rzędach: jeden kafelek wystaje. Spróbuj suwakiem $3$ i $4$ rzędów – zawsze coś zostaje luzem.'
    focus: reszta
    state: { n: 17, rzedy: 2 }
  - title: Tylko pasek
    text: 'Jedyny pełny prostokąt to pasek $1 \times 17$. Liczba $17$ ma dokładnie dwa dzielniki: $1$ i $17$ – jest **liczbą pierwszą**.'
    focus: pary
    state: { n: 17, rzedy: 1 }
  - title: Twoja kolej
    text: 'Sprawdź $1$: jeden kafelek i tylko jeden dzielnik. Potem znajdź suwakiem inną liczbę, która daje tylko pasek.'
    state: { n: 1, rzedy: 1 }
parts:
  - id: prostokat
    name: Prostokąt z kafelków
    text: Pełny prostokąt bez dziur. Jego boki to para dzielników.
  - id: reszta
    name: Kafelki luzem
    text: Zostają, gdy liczba kafelków nie dzieli się przez liczbę rzędów.
  - id: pary
    name: Dzielniki w parach
    text: Liczba pierwsza ma tu tylko jedną parę – $1$ i samą siebie.
  - id: nastepny
    name: Następny prostokąt
    text: Szuka następnej liczby rzędów, która domyka prostokąt.
```

- Z **12 kafelków** bez trudu buduje prostokąt $2 \times 6$ albo $3 \times 4$.
- Z **15 kafelków** układa prostokąt $3 \times 5$.
- Z **9 kafelków** robi kwadrat $3 \times 3$.
- A z **17 kafelków**? Próbujemy po $2$ w rzędzie – jeden kafelek wystaje! Po $3$ – dwa wystają! Po $4$ – jeden wystaje! Jedyny prostokąt to długi, cienki pasek $1 \times 17$.

Liczby takie jak $12$, $15$ czy $9$ dają się „złożyć” z mniejszych czynników – dlatego nazywamy je **liczbami złożonymi**. Natomiast $17$ nie da się rozbić na mniejsze równe grupy: ma tylko dwa dzielniki ($1$ i $17$). Takie niepodzielne „cegiełki” matematycy nazywają **liczbami pierwszymi**.

```callout
kind: definicja
title: Liczba pierwsza i liczba złożona
text: |
  - **Liczba pierwsza** to liczba naturalna większa od $1$, która ma **dokładnie dwa** dzielniki naturalne: $1$ oraz samą siebie.
  - **Liczba złożona** to liczba naturalna większa od $1$, która ma **więcej niż dwa** dzielniki naturalne (można ją zapisać jako iloczyn dwóch liczb większych od $1$).
```

## Dlaczego jedynka NIE jest liczbą pierwszą?

To jedno z najważniejszych pytań w całej arytmetyce! Ktoś mógłby pomyśleć: „przecież $1$ dzieli się przez $1$ i przez samą siebie, więc może jest pierwsza?”. Spójrz na dwa twarde powody, dlaczego **$1$ nie jest ani liczbą pierwszą, ani złożoną**:

1. **Liczba dzielników się nie zgadza!** Wypisz wszystkie dzielniki jedynki: $D_1 = \{1\}$. Jedynka ma **tylko jeden** dzielnik, podczas gdy każda liczba pierwsza musi mieć **dokładnie dwa różne** dzielniki (a złożona – co najmniej trzy).
2. **Zniszczyłaby jednoznaczność budowy liczb!** Już na następnej lekcji zobaczysz, że każda liczba złożona ma jeden niepowtarzalny „kod z cegiełek pierwszych”, na przykład:

   $$
   12 = 2 \cdot 2 \cdot 3
   $$

   Gdyby jedynka była liczbą pierwszą, można by ją dopisywać w iloczynie bez końca:

   $$
   \begin{aligned}
   12 &= 2 \cdot 2 \cdot 3 \\
   12 &= 1 \cdot 2 \cdot 2 \cdot 3 \\
   12 &= 1 \cdot 1 \cdot 1 \cdot 2 \cdot 2 \cdot 3
   \end{aligned}
   $$

   Wtedy żadna liczba nie miałaby jednego, konkretnego zestawu cegiełek! Wykluczenie jedynki sprawia, że budowa wszystkich liczb jest uporządkowana i jednoznaczna.

A co z **zerem**? Zero dzieli się przez każdą liczbę naturalną większą od $0$ ($0 : 1 = 0$, $0 : 2 = 0$, $0 : 3 = 0, \dots$), więc ma nieskończenie wiele dzielników. Dlatego **$0$ również nie jest ani liczbą pierwszą, ani złożoną**.

```callout
kind: zapamietaj
title: Wyjątki, o których trzeba pamiętać!
text: |
  - **$0$ i $1$** nie są **ani** liczbami pierwszymi, **ani** złożonymi!
  - **$2$** jest najmniejszą liczbą pierwszą i **jedyną parzystą** liczbą pierwszą! (Każda większa liczba parzysta – $4, 6, 8, 10, \dots$ – dzieli się przez $1$, przez $2$ i przez samą siebie, więc ma co najmniej trzy dzielniki i jest złożona.)
```

## Sito Eratostenesa – jak wyłowić wszystkie liczby pierwsze?

Ponad 2200 lat temu grecki matematyk **Eratostenes** wymyślił błyskotliwy sposób znajdowania liczb pierwszych bez mozolnego sprawdzania każdej z nich z osobna. Działa jak przesiewanie piasku przez sito: liczby złożone „wypadają” (wykreślamy je), a w sicie zostają czyste liczby pierwsze!

```scene
model: matematyka/sito-eratostenesa
title: Sito Eratostenesa
caption: Klikaj podświetloną liczbę – jej wielokrotności wypadają z tablicy. Przełącz zakres na 1–100, żeby przesiać całą setkę.
height: 480
params: { do: 50, etap: 0 }
controls:
  - id: do
    label: Zakres
    type: choice
    options: [{ value: 50, label: 1–50 }, { value: 100, label: 1–100 }]
  - { id: etap, label: Krok sita, type: slider, min: 0, max: 6, step: 1, value: 0 }
steps:
  - title: Jedynka osobno
    text: 'Jedynka ma tylko jeden dzielnik, więc nie jest ani pierwsza, ani złożona. Odkładamy ją na bok.'
    focus: jedynka
    state: { do: 50, etap: 1 }
  - title: Dwójka i jej skoki
    text: '$2$ zostaje – to liczba pierwsza. Skaczemy co $2$ i wykreślamy $4, 6, 8, \dots, 50$. Znika połowa tablicy!'
    focus: skoki
    state: { do: 50, etap: 2 }
  - title: Trójka
    text: 'Następna wolna to $3$. Skaczemy co $3$: $6$ i $12$ już zniknęły, nowe są $9, 15, 21, \dots$'
    state: { do: 50, etap: 3 }
  - title: Piątka
    text: 'Czwórka wypadła, więc następna jest $5$. Dochodzą tylko $25$ i $35$ – reszta jej wielokrotności już zniknęła.'
    state: { do: 50, etap: 4 }
  - title: Siódemka i koniec
    text: 'Po $7$ wypada jeszcze tylko $49 = 7 \cdot 7$. Następna wolna to $11$, a $11 \cdot 11 = 121$ – daleko poza tablicą.'
    state: { do: 50, etap: 5 }
  - title: Zostały liczby pierwsze
    text: 'Wszystko, co zostało, jest pierwsze: $15$ liczb mniejszych od $50$. Licznik pod tablicą to potwierdza.'
    focus: licznik
    state: { do: 50, etap: 6 }
  - title: Cała setka i przebierańcy
    text: 'Do $100$ też wystarczą $2, 3, 5$ i $7$ – zostaje $25$ liczb pierwszych. Obwiedzione $51, 57, 87, 91$ wypadły przy $3$ albo przy $7$.'
    focus: przebierancy
    state: { do: 100, etap: 6, zaznacz: [51, 57, 87, 91] }
parts:
  - id: jedynka
    name: Jedynka
    text: Ani pierwsza, ani złożona – ma tylko jeden dzielnik.
  - id: nastepna
    name: Następna do kliknięcia
    text: 'Najmniejsza liczba, której jeszcze nikt nie skreślił. Na pewno jest pierwsza – kliknij ją.'
  - id: pierwsze
    name: Liczby pierwsze
    text: Zakreślone w kółko. Mają dokładnie dwa dzielniki.
  - id: skreslone
    name: Liczby złożone
    text: Wykreślone, bo są wielokrotnością mniejszej liczby pierwszej.
  - id: skoki
    name: Skoki
    text: Łuki pokazują, jak skaczemy co $p$ po tablicy i wykreślamy każde lądowanie.
  - id: licznik
    name: Licznik
    text: Ile liczb pierwszych, ile skreślonych i ile jeszcze nie sprawdzono.
```

Zastosujmy sito Eratostenesa do liczb od **$1$ do $50$**:

```steps
title: Przesiewamy liczby od 1 do 50 sitem Eratostenesa
steps:
  - icon: ❌
    text: '**Krok 1**: Wykreślamy **$1$**, bo nie jest liczbą pierwszą.'
  - icon: 2️⃣
    text: '**Krok 2**: Pierwsza niewykreślona liczba to **$2$** – zakreślamy ją w kółko jako liczbę pierwszą! Następnie wykreślamy wszystkie jej większe wielokrotności: $4, 6, 8, 10, \dots, 50$. Znika od razu połowa tablicy!'
  - icon: 3️⃣
    text: '**Krok 3**: Kolejna niewykreślona liczba to **$3$** – zakreślamy ją! Wykreślamy wszystkie jej większe wielokrotności: $6$ (już skreślone), $9, 12, 15, 18, 21, \dots, 48$.'
  - icon: 5️⃣
    text: '**Krok 4**: Czwórka jest skreślona, więc kolejna wolna to **$5$** – zakreślamy ją! Wykreślamy wielokrotności $5$ większe od $5$ (wiele już zniknęło, teraz dochodzą jeszcze **$25$** i **$35$**).'
  - icon: 7️⃣
    text: '**Krok 5**: Kolejna wolna liczba to **$7$** – zakreślamy ją! Jej wielokrotności poniżej $49$ ($14, 21, 28, 35, 42$) już zniknęły wcześniej – wykreślamy dopiero **$49$** ($7 \cdot 7$)! I to już **KONIEC**!'
  - icon: 🏆
    text: '**Dlaczego koniec po siódemce?** Następna wolna liczba to $11$. Jej pierwsza wielokrotność, która mogłaby nie być jeszcze wykreślona, to $11 \cdot 11 = 121$ – a to daleko poza $50$! Wszystkie pozostałe niewykreślone liczby w tablicy są **pierwsze**!'
done: Mamy wszystkie 15 liczb pierwszych mniejszych od 50!
```

Zobacz wynik przesiewania – **pogrubione** liczby to wszystkie liczby pierwsze mniejsze od $50$:

| | | | | | | | | | |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| ~~1~~ | **2** | **3** | ~~4~~ | **5** | ~~6~~ | **7** | ~~8~~ | ~~9~~ | ~~10~~ |
| **11** | ~~12~~ | **13** | ~~14~~ | ~~15~~ | ~~16~~ | **17** | ~~18~~ | **19** | ~~20~~ |
| ~~21~~ | ~~22~~ | **23** | ~~24~~ | ~~25~~ | ~~26~~ | ~~27~~ | ~~28~~ | **29** | ~~30~~ |
| **31** | ~~32~~ | ~~33~~ | ~~34~~ | ~~35~~ | ~~36~~ | **37** | ~~38~~ | ~~39~~ | ~~40~~ |
| **41** | ~~42~~ | **43** | ~~44~~ | ~~45~~ | ~~46~~ | **47** | ~~48~~ | ~~49~~ | ~~50~~ |

Warto dobrze oswoić się zwłaszcza z pierwszą dziesiątką liczb pierwszych: **$2, 3, 5, 7, 11, 13, 17, 19, 23, 29$**. Będą wracać w całej piątej klasie i później!

## Uwaga na „przebierańców” – liczby udające pierwsze!

Niektóre liczby nieparzyste wyglądają z pozoru jak liczby pierwsze, bo nie dzielą się ani przez $2$, ani przez $5$. Bardzo łatwo wpaść w ich pułapkę, jeśli nie sprawdzisz cech podzielności przez $3$ oraz dzielenia przez $7$!

Spójrz na cztery najsłynniejsze „przebierańce” poniżej $100$:
- **$51$**: suma cyfr $5 + 1 = 6$ dzieli się przez $3$, więc $51 = 3 \cdot 17$ – **złożona**!
- **$57$**: suma cyfr $5 + 7 = 12$ dzieli się przez $3$, więc $57 = 3 \cdot 19$ – **złożona**!
- **$87$**: suma cyfr $8 + 7 = 15$ dzieli się przez $3$, więc $87 = 3 \cdot 29$ – **złożona**!
- **$91$**: nie dzieli się przez $2$, $3$ ani $5$ – ale zobacz, jak szybko sprawdza się siódemkę!

```derivation
title: Jak zdemaskować przebierańca 91?
intro: 'Liczba $91$ nie dzieli się przez $2$ (jest nieparzysta), przez $3$ (suma cyfr $9 + 1 = 10$) ani przez $5$ (nie kończy się na $0$ ani $5$). Sprawdzamy dzielenie przez $7$!'
steps:
  - label: 'Krok 1 – Rozbijamy $91$ na wygodną wielokrotność $7$ i resztę'
    eq: '91 = 70 + 21'
    op: 'Zapisujemy oba składniki jako wielokrotności liczby $7$'
    why: 'Zarówno $70$, jak i $21$ łatwo rozpoznać w tabliczce mnożenia przez $7$.'
  - label: 'Krok 2 – Wyciągamy wspólny czynnik $7$'
    eq: '70 + 21 = 7 \cdot 10 + 7 \cdot 3'
    op: 'Łączymy liczbę siódemek ($10 + 3$)'
    why: 'Dziesięć siódemek i jeszcze trzy siódemki to razem trzynaście siódemek.'
  - label: 'Krok 3 – Zapisujemy $91$ jako iloczyn'
    eq: '91 = 7 \cdot 13'
result: 'Liczba $91$ dzieli się przez $7$ i przez $13$, więc jest **liczbą złożoną**!'
```

```callout
kind: wskazowka
title: Szybki test pierwszości dla liczb poniżej 100
text: |
  Aby sprawdzić, czy liczba mniejsza od $100$ (i większa od $7$) jest pierwsza, wystarczy sprawdzić, czy dzieli się przez **cztery małe liczby pierwsze: $2, 3, 5$ i $7$**!
  Jeśli żadna z nich jej nie dzieli, liczba na pewno jest **pierwsza** (ponieważ najmniejszy iloczyn większych liczb pierwszych to już $11 \cdot 11 = 121 > 100$).
```

```callout
kind: ciekawostka
title: Liczby pierwsze strzegą Twoich haseł!
text: 'Liczb pierwszych jest nieskończenie wiele – udowodnił to już ponad 2300 lat temu grecki matematyk Euklides. Dziś gigantyczne liczby pierwsze (mające setki cyfr!) są fundamentem nowoczesnej kryptografii: chronią bankowość elektroniczną, płatności kartą i prywatne wiadomości w internecie!'
```

## Poćwicz w praktyce

```match
title: Połącz liczbę z właściwym opisem
pairs:
  - { left: '1', right: 'Ani pierwsza, ani złożona – ma tylko jeden dzielnik' }
  - { left: '2', right: 'Jedyna parzysta liczba pierwsza' }
  - { left: '9', right: 'Najmniejsza nieparzysta liczba złożona' }
  - { left: '29', right: 'Liczba pierwsza mniejsza od 30' }
  - { left: '51', right: 'Udaje pierwszą, ale dzieli się przez 3 (3 · 17)' }
  - { left: '91', right: 'Udaje pierwszą, ale dzieli się przez 7 (7 · 13)' }
```

```order
title: Kolejność kroków w sicie Eratostenesa (do 50)
task: 'Ułóż działania w sicie Eratostenesa we właściwej kolejności.'
items:
  - 'Wykreśl liczbę 1'
  - 'Zakreśl 2 i wykreśl jej większe wielokrotności (4, 6, 8, ...)'
  - 'Zakreśl 3 i wykreśl jej większe wielokrotności (9, 15, 21, ...)'
  - 'Zakreśl 5 i wykreśl jej większe wielokrotności (25, 35)'
  - 'Zakreśl 7 i wykreśl 49 – wszystkie pozostałe liczby w tabeli są pierwsze'
```

```reveal
title: Zadanie 1 – sprawdź cztery podejrzane liczby
prompt: 'Rozstrzygnij, które z liczb: $43$, $57$, $67$, $77$ są pierwsze, a które złożone. Dla każdej złożonej podaj dzielnik większy od $1$ i mniejszy od niej samej.'
hint: 'Skorzystaj z testu dla liczb poniżej 100: sprawdź podzielność przez $2, 3, 5$ i $7$.'
steps:
  - label: 'Liczba $43$ – test przez $2$, $3$, $5$ i $7$'
    text: 'Liczba $43$ jest nieparzysta (nie przez $2$), suma cyfr $4 + 3 = 7$ nie dzieli się przez $3$, nie kończy się na $5$. Sprawdzamy dzielenie przez $7$:'
    eq: '43 : 7 = 6\text{ r. }1'
    note: 'Żadna z liczb $2, 3, 5, 7$ nie dzieli $43$, więc $43$ jest **liczbą pierwszą**.'
  - label: 'Liczba $57$ – sprawdzamy sumę cyfr'
    eq: '5 + 7 = 12'
    op: 'Dzielimy $57$ przez $3$'
    why: 'Suma cyfr wynosi $12$, a $12$ dzieli się przez $3$, więc cała liczba $57$ też dzieli się przez $3$.'
  - eq: '57 = 3 \cdot 19'
    note: 'Liczba $57$ jest **złożona** (dzielniki: $3$ lub $19$).'
  - label: 'Liczba $67$ – test przez $2$, $3$, $5$ i $7$'
    text: 'Liczba $67$ jest nieparzysta (nie przez $2$), suma cyfr $6 + 7 = 13$ nie dzieli się przez $3$, nie kończy się na $5$. Sprawdzamy dzielenie przez $7$:'
    eq: '67 : 7 = 9\text{ r. }4'
    note: 'Żadna z liczb $2, 3, 5, 7$ nie dzieli $67$, więc $67$ jest **liczbą pierwszą**.'
  - label: 'Liczba $77$ – sprawdzamy podzielność przez $7$'
    eq: '77 = 7 \cdot 11'
    note: 'Liczba $77$ jest **złożona** (dzielniki: $7$ lub $11$).'
result: 'Liczby pierwsze to **$43$** i **$67$**. Liczby złożone to **$57$** (dzieli się np. przez $3$) oraz **$77$** (dzieli się np. przez $7$).'
```

```reveal
title: Zadanie 2 – pierwsza para liczb bliźniaczych
prompt: 'Liczby pierwsze różniące się o $2$ (na przykład $3$ i $5$ albo $11$ i $13$) nazywamy **liczbami pierwszymi bliźniaczymi**. Wypisz wszystkie pozostałe pary liczb bliźniaczych mniejszych od $50$.'
hint: 'Zajrzyj do tabeli po przesiewaniu sitem Eratostenesa i szukaj sąsiadek oddalonych dokładnie o $2$.'
answer: |
  Wszystkie pary liczb pierwszych bliźniaczych mniejszych od $50$:
  - $3$ i $5$
  - **$5$ i $7$**
  - $11$ i $13$
  - **$17$ i $19$**
  - **$29$ i $31$**
  - **$41$ i $43$**

  (Pozostałe poza wymienionymi w poleceniu to: $5$ i $7$, $17$ i $19$, $29$ i $31$ oraz $41$ i $43$.)
```

```reveal
title: Zadanie 3 – zagadka z sumą dwóch liczb pierwszych
prompt: 'Czy sumę dwóch liczb pierwszych można zawsze otrzymać jako liczbę parzystą? Sprawdź dla kilku par i znajdź wyjątek!'
hint: 'Pamiętaj o wyjątkowej liczbie pierwszej na samym początku listy!'
answer: |
  **Nie zawsze!** Jeśli obie liczby pierwsze są większe od $2$, to obie są nieparzyste, a suma dwóch liczb nieparzystych jest zawsze parzysta (np. $3 + 5 = 8$, $7 + 11 = 18$).

  Wyjątkiem jest sytuacja, gdy **jedną z liczb jest $2$**, a drugą nieparzysta liczba pierwsza! Wtedy suma jest **nieparzysta**, np. $2 + 3 = 5$, $2 + 5 = 7$, $2 + 11 = 13$.
```

## Sprawdź się

```quiz
title: Liczby pierwsze i złożone
questions:
  - question: 'Która z poniższych liczb jest liczbą pierwszą?'
    options:
      - text: '37'
        correct: true
      - text: '1'
        feedback: 'Liczba 1 ma tylko jeden dzielnik, więc nie jest ani pierwsza, ani złożona!'
      - text: '51'
        feedback: 'Uwaga na przebierańca! Suma cyfr $5 + 1 = 6$, więc $51 = 3 \cdot 17$ jest złożona.'
      - text: '91'
        feedback: 'Uwaga na przebierańca! $91 = 7 \cdot 13$, więc jest złożona.'
    explanation: 'Liczba $37$ nie dzieli się przez $2, 3, 5$ ani $7$, ma dokładnie dwa dzielniki ($1$ i $37$), więc jest pierwsza.'
  - question: 'Które zdanie o liczbach 0, 1 i 2 jest PRAWDZIWE?'
    options:
      - text: 'Liczby 0 i 1 nie są ani pierwsze, ani złożone, a 2 jest jedyną parzystą liczbą pierwszą.'
        correct: true
      - text: 'Liczby 1 i 2 są najmniejszymi liczbami pierwszymi.'
        feedback: 'Jedynka nie jest liczbą pierwszą! Najmniejsze liczby pierwsze to 2 i 3.'
      - text: 'Wszystkie liczby pierwsze są nieparzyste.'
        feedback: 'Jest jeden słynny wyjątek: liczba 2 jest parzysta i pierwsza!'
      - text: 'Liczba 1 jest złożona, bo nie jest pierwsza.'
        feedback: 'Liczba złożona musi mieć więcej niż dwa dzielniki, a jedynka ma tylko jeden.'
    explanation: 'Zarówno $0$, jak i $1$ nie należą do żadnej z tych grup, a $2$ jako jedyna parzysta ma dokładnie dwa dzielniki ($1$ i $2$).'
  - question: 'Ile liczb pierwszych znajduje się między 10 a 20?'
    options:
      - text: '4'
        correct: true
      - text: '3'
        feedback: 'Wypisz nieparzyste między 10 a 20: $11, 13, 15, 17, 19$. Tylko jedna z nich jest złożona!'
      - text: '5'
        feedback: 'Pamiętaj, że $15 = 3 \cdot 5$ jest liczbą złożoną.'
      - text: '2'
    explanation: 'Są to cztery liczby: $11, 13, 17$ i $19$ (liczba $15$ dzieli się przez $3$ i $5$).'
  - question: 'Dlaczego w sicie Eratostenesa do 50 nie trzeba już wykreślać wielokrotności liczby 11?'
    options:
      - text: 'Ponieważ mniejsze wielokrotności 11 (22, 33, 44) zostały już wykreślone przy 2 i 3, a 11 · 11 = 121 wykracza poza 50.'
        correct: true
      - text: 'Ponieważ 11 nie ma żadnych wielokrotności mniejszych od 50.'
        feedback: 'Ma: $22, 33, 44$ – ale wszystkie one mają mniejsze dzielniki ($2$ lub $3$), więc już zostały skreślone!'
      - text: 'Ponieważ 11 jest liczbą złożoną.'
      - text: 'Ponieważ w sicie wykreślamy tylko liczby jednocyfrowe.'
    explanation: 'Każda złożona liczba do $50$ musi mieć dzielnik mniejszy lub równy $7$ (bo $11 \cdot 11 = 121 > 50$).'
  - question: 'Zaznacz WSZYSTKIE liczby złożone.'
    multiple: true
    options:
      - text: '27'
        correct: true
      - text: '49'
        correct: true
      - text: '87'
        correct: true
      - text: '23'
        feedback: '$23$ ma tylko dzielniki $1$ i $23$ – jest liczbą pierwszą.'
      - text: '1'
        feedback: '$1$ nie jest ani pierwsza, ani złożona!'
    explanation: |
      Każdą z trzech liczb złożonych można zapisać jako iloczyn mniejszych liczb większych od $1$:

      $$
      27 = 3 \cdot 9
      $$

      $$
      49 = 7 \cdot 7
      $$

      $$
      87 = 3 \cdot 29
      $$
```

## Podsumowanie

- **Liczba pierwsza** ma dokładnie **dwa** dzielniki ($1$ i samą siebie); **liczba złożona** ma **więcej niż dwa** dzielniki.
- Liczby **$0$ i $1$** nie są ani pierwsze, ani złożone (wykluczenie $1$ chroni jednoznaczność rozkładu liczb na cegiełki pierwsze).
- Liczba **$2$** jest najmniejszą i **jedyną parzystą** liczbą pierwszą.
- **Sito Eratostenesa** pozwala szybko znaleźć wszystkie liczby pierwsze – dla liczb mniejszych od $100$ wystarczy sprawdzić podzielność przez **$2, 3, 5$ i $7$**.
- Uważaj na „przebierańców” udających liczby pierwsze: $51 = 3 \cdot 17$, $57 = 3 \cdot 19$, $87 = 3 \cdot 29$, $91 = 7 \cdot 13$.
