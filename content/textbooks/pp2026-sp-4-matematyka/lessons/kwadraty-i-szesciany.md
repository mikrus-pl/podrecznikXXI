---
title: 'Potęgi: kwadraty i sześciany liczb'
requirements: ["kl4-6.1.15"]
minutes: 45
status: szkic
goals:
  - zrozumiesz, skąd wzięły się nazwy „kwadrat liczby” i „sześcian liczby”,
  - obliczysz potęgi liczb naturalnych o wykładniku 1, 2, 3 i większym,
  - rozpoznasz wszystkie dwucyfrowe kwadraty i sześciany liczb naturalnych,
  - odróżnisz potęgowanie (np. $3^2$) od zwykłego mnożenia ($3 \cdot 2$).
keywords: [potęga, podstawa potęgi, wykładnik, kwadrat liczby, sześcian liczby]
---

## Płytki w łazience i kostka Rubika

Kacper pomaga układać kwadratowe płytki na małym podeście: 3 rzędy po 3 płytki. Ile płytek leży na podłodze? Policzymy szybko: $3 \cdot 3 = 9$.

Na biurku Kacpra stoi kostka Rubika. Ma 3 warstwy, a każda warstwa składa się z $3 \cdot 3 = 9$ małych kosteczek. Ile małych kosteczek tworzy całą kostkę Rubika? Policzymy: $3 \cdot 3 \cdot 3 = 27$.

Zauważ, że w obu sytuacjach **mnożymy tę samą liczbę przez siebie**. Matematycy wymyślili na to krótki, wygodny zapis – **potęgę**.

Zobacz to na kostkach: najpierw jeden rząd, potem kwadrat, potem sześcian.

```scene
model: matematyka/kwadrat-i-szescian
title: Od rzędu do kwadratu, od kwadratu do sześcianu
caption: Przejdź przewodnik albo samodzielnie zmieniaj bok suwakiem i przełączaj, co budujesz. Każda kostka to jedna płytka (albo jedna kosteczka Rubika).
height: 460
params: { n: 3, etap: rzad }
controls:
  - { id: n, label: Bok, type: slider, min: 1, max: 5, step: 1, value: 3 }
  - id: etap
    label: Buduj
    type: choice
    value: rzad
    options: [{ value: rzad, label: rząd }, { value: kwadrat, label: kwadrat }, { value: szescian, label: sześcian }]
steps:
  - title: Jeden rząd
    text: 'Kacper kładzie w rzędzie **3 płytki**. Jeden rząd to po prostu 3 kostki.'
    focus: rzad
    state: { n: 3, etap: rzad }
  - title: Trzy rzędy – kwadrat
    text: 'Dokładamy jeszcze dwa takie rzędy. Są **3 rzędy po 3** – powstał **kwadrat**: $3 \cdot 3 = 9$, krótko $3^2$, czyli „trzy do kwadratu”.'
    state: { n: 3, etap: kwadrat }
  - title: Trzy warstwy – sześcian
    text: 'Na kwadrat kładziemy jeszcze dwie takie warstwy. Są **3 warstwy po 9** kostek – jak kostka Rubika: $3 \cdot 3 \cdot 3 = 27$, krótko $3^3$, czyli „trzy do sześcianu”.'
    state: { n: 3, etap: szescian }
  - title: Inny bok
    text: 'Kwadrat o boku 4 płytek: 4 rzędy po 4, czyli $4 \cdot 4 = 16$ płytek (krótko $4^2 = 16$).'
    state: { n: 4, etap: kwadrat }
  - title: Mały sześcian
    text: 'Sześcian z kostek $2 \times 2 \times 2$ to dwie warstwy po 4 kostki: $2 \cdot 2 \cdot 2 = 8$, czyli $2^3 = 8$.'
    state: { n: 2, etap: szescian }
  - title: Wielki sześcian
    text: 'Krawędź ma 5 kostek. Dolna warstwa to $5^2 = 25$ kostek, a cały sześcian – 5 takich warstw, czyli $5^3 = 125$. Suwakiem sprawdź inne boki!'
    state: { n: 5, etap: szescian }
parts:
  - id: rzad
    name: Rząd
    text: 'Pierwszy rząd ma tyle kostek, ile wynosi bok. Od niego zaczyna się budowa.'
  - id: kwadrat
    name: Kwadrat – druga potęga
    text: 'Tyle rzędów, ile kostek w rzędzie, tworzy kwadrat. Liczba kostek to $a \cdot a = a^2$ – stąd nazwa „do kwadratu”.'
  - id: szescian
    name: Sześcian – trzecia potęga
    text: 'Tyle kwadratowych warstw, ile kostek w rzędzie, tworzy sześcian: $a \cdot a \cdot a = a^3$ – stąd nazwa „do sześcianu”.'
```

```steps
title: Skąd nazwy „kwadrat” i „sześcian”?
steps:
  - icon: 🟦
    text: 'Gdy układasz płytki **3 na 3**, powstaje dokładnie **kwadrat**. Liczba płytek to $3 \cdot 3 = 9$, co zapisujemy krótko jako $3^2$ i czytamy **„trzy do kwadratu”** (albo „trzy do potęgi drugiej”).'
  - icon: 🎲
    text: 'Gdy ustawiasz **3 takie kwadratowe warstwy** jedną na drugiej, powstaje bryła – **sześcian** o wymiarach $3 \times 3 \times 3$. Liczba kosteczek to $3 \cdot 3 \cdot 3 = 27$, co zapisujemy jako $3^3$ i czytamy **„trzy do sześcianu”** (albo „trzy do potęgi trzeciej”).'
  - text: 'To działa dla każdej liczby! Kwadrat o boku 4 płytek ma $4^2$ (czyli $4 \cdot 4 = 16$) płytek. Sześcian z kostek $2 \times 2 \times 2$ ma $2^3$ (czyli $2 \cdot 2 \cdot 2 = 8$) kostek.'
  - title: Wniosek
    text: 'Zapis $a^2$ oznacza **kwadrat liczby** ($a \cdot a$), a zapis $a^3$ oznacza **sześcian liczby** ($a \cdot a \cdot a$). Nazwy pochodzą wprost od figur geometrycznych!'
done: Teraz wszystko się układa!
```

## Podstawa i wykładnik – budowa potęgi

Możemy mnożyć tę samą liczbę także 4, 5 albo więcej razy. Zobacz przykład dla czterech dwójek:

```derivation
title: 'Przykład – Czwarta potęga dwójki'
intro: 'Rozpiszmy potęgę $2^4$ na iloczyn i obliczmy jej wartość.'
steps:
  - eq: '2^4'
    op: 'Rozpisujemy potęgę jako iloczyn czterech dwójek'
    why: 'Wykładnik $4$ mówi, ile razy podstawa $2$ występuje w mnożeniu.'
  - eq: '2 \cdot 2 \cdot 2 \cdot 2'
    op: 'Łączymy w dwie pary po $2 \cdot 2$'
    why: 'Każda para daje $4$, więc łatwiej policzyć wynik bez pomyłki.'
  - eq: '4 \cdot 4'
    op: 'Obliczamy końcowy iloczyn'
    why: 'Cztery razy cztery to $16$.'
  - eq: '16'
result: 'Czwarta potęga liczby $2$ wynosi $16$ (czyli $2^4 = 16$).'
```

W zapisie $2^4$:
- duża liczba na dole (**2**) to **podstawa potęgi** – mówi, **jaką liczbę** mnożymy,
- mała liczba u góry (**4**) to **wykładnik potęgi** – mówi, **ile razy** ta liczba występuje jako czynnik w iloczynie.

```callout
kind: definicja
title: Potęga o wykładniku naturalnym
text: 'Potęga $a^n$ (dla $n \ge 2$) to skrócony zapis iloczynu $n$ jednakowych czynników równych $a$. Dodatkowo umawiamy się, że pierwsza potęga każdej liczby to po prostu ta sama liczba: $a^1 = a$ (np. $7^1 = 7$).'
```

### Najczęstszy błąd – nie myl potęgi z mnożeniem!

Uważaj! Mała cyferka u góry **nie oznacza**, że mnożymy podstawę przez wykładnik! Porównaj uważnie:

- $3^2$ oznacza $3 \cdot 3$, czyli **$9$** (a NIE $3 \cdot 2 = 6$),
- $5^2$ oznacza $5 \cdot 5$, czyli **$25$** (a NIE $5 \cdot 2 = 10$),
- $2^3$ oznacza $2 \cdot 2 \cdot 2$, czyli **$8$** (a NIE $2 \cdot 3 = 6$).

```callout
kind: uwaga
title: Sprawdź, czy potęgi są przemienne!
text: 'W zwykłym mnożeniu $2 \cdot 3$ oraz $3 \cdot 2$ dają ten sam wynik $6$. W potęgowaniu **nie wolno zamieniać podstawy z wykładnikiem**! Sprawdź: $2^3$ to $2 \cdot 2 \cdot 2$, czyli **$8$**, natomiast $3^2$ to $3 \cdot 3$, czyli **$9$**. Wyniki są różne!'
```

### Wyjątkowe liczby: 0, 1 i 10

Trzy podstawy liczy się błyskawicznie:
- **Potęgi jedynki**: $1^2$ to $1 \cdot 1$, czyli $1$; podobnie $1^3 = 1$, $1^5 = 1$, $1^{100} = 1$. Jedynka pomnożona przez siebie dowolną liczbę razy daje zawsze **1**.
- **Potęgi zera** (o wykładniku co najmniej 1): $0^2$ to $0 \cdot 0$, czyli $0$; podobnie $0^3 = 0$, $0^5 = 0$. Zawsze **0**.
- **Potęgi dziesiątki**:
  - $10^1 = 10$ (1 zero)
  - $10^2$ ($10 \cdot 10$) wynosi **$100$** (2 zera)
  - $10^3$ ($10 \cdot 10 \cdot 10$) wynosi **$1000$** (3 zera)
  - $10^4$ ($10 \cdot 10 \cdot 10 \cdot 10$) wynosi **$10\,000$** (4 zera)

Wykładnik przy dziesiątce podpowiada dokładnie, **ile zer** stoi po jedynce!

## Dwucyfrowe kwadraty i sześciany – poznaj je na pamięć

Warto rozpoznawać kwadraty i sześciany na pierwszy rzut oka – bardzo przydadzą się w zadaniach z polami figur, objętością i kolejnością działań.

| liczba $n$ | kwadrat $n^2$ | sześcian $n^3$ |
|---|---|---|
| $1$ | $1^2 = 1$ | $1^3 = 1$ |
| $2$ | $2^2 = 4$ | $2^3 = 8$ |
| $3$ | $3^2 = 9$ | $3^3 = 27$ |
| $4$ | $4^2 = 16$ | $4^3 = 64$ |
| $5$ | $5^2 = 25$ | $5^3 = 125$ |
| $6$ | $6^2 = 36$ | $6^3 = 216$ |
| $7$ | $7^2 = 49$ | $7^3 = 343$ |
| $8$ | $8^2 = 64$ | $8^3 = 512$ |
| $9$ | $9^2 = 81$ | $9^3 = 729$ |
| $10$ | $10^2 = 100$ | $10^3 = 1000$ |

Spójrz na **liczby dwucyfrowe** (od 10 do 99) w tej tabeli:
- Dwucyfrowe **kwadraty** to dokładnie sześć liczb: **16, 25, 36, 49, 64, 81**.
- Dwucyfrowe **sześciany** to tylko dwie liczby: **27** ($3^3$) oraz **64** ($4^3$).

```callout
kind: ciekawostka
title: Niezwykła liczba 64
text: 'Liczba **64** (dokładnie tyle, ile pól ma szachownica!) jest wyjątkowa wśród liczb dwucyfrowych: to jednocześnie **kwadrat** ($8^2 = 64$), **sześcian** ($4^3 = 64$) oraz szósta potęga dwójki ($2^6 = 64$)!'
```

## Poćwicz w praktyce

```match
title: Połącz potęgę z jej wartością
pairs:
  - { left: '$6^2$', right: '36' }
  - { left: '$3^3$', right: '27' }
  - { left: '$2^4$', right: '16' }
  - { left: '$7^2$', right: '49' }
  - { left: '$5^3$', right: '125' }
  - { left: '$1^9$', right: '1' }
```

```order
title: Od najmniejszej do największej potęgi
task: 'Oblicz wartości potęg i ułóż je od najmniejszej do największej.'
items:
  - '$1^4$'
  - '$2^3$'
  - '$3^2$'
  - '$4^2$'
  - '$3^3$'
  - '$2^5$'
```

```reveal
title: Zadanie 1 – oblicz wartości potęg
prompt: 'Oblicz: a) $9^2$, b) $4^3$, c) $2^5$, d) $10^3$.'
hint: 'Zapisz każdą potęgę jako iloczyn jednakowych czynników, a potem pomnóż krok po kroku.'
steps:
  - label: 'Podpunkt a) – $9^2$'
    eq: '9^2'
    op: 'Rozpisujemy kwadrat dziewiątki na iloczyn'
    why: 'Wykładnik $2$ oznacza mnożenie dwóch dziewiątek.'
  - eq: '9 \cdot 9'
    op: 'Obliczamy iloczyn'
    why: 'Z tabliczki mnożenia wiemy, że dziewięć razy dziewięć to $81$.'
  - eq: '81'
  - label: 'Podpunkt b) – $4^3$'
    eq: '4^3'
    op: 'Rozpisujemy sześcian czwórki na iloczyn trzech czwórek'
    why: 'Wykładnik $3$ oznacza trzy takie same czynniki.'
  - eq: '4 \cdot 4 \cdot 4'
    op: 'Mnożymy pierwsze dwie czwórki'
    why: 'Cztery razy cztery to $16$, więc zostaje nam $16 \cdot 4$.'
  - eq: '16 \cdot 4'
    op: 'Wykonujemy ostatnie mnożenie'
    why: 'Liczymy $10 \cdot 4 = 40$ oraz $6 \cdot 4 = 24$, razem $64$.'
  - eq: '64'
  - label: 'Podpunkt c) – $2^5$'
    eq: '2^5'
    op: 'Rozpisujemy na iloczyn pięciu dwójek'
    why: 'Mnożymy liczbę $2$ pięć razy przez siebie.'
  - eq: '2 \cdot 2 \cdot 2 \cdot 2 \cdot 2'
    op: 'Mnożymy pierwsze cztery dwójki ($16$)'
    why: 'Wiemy już, że $2^4 = 16$, więc wystarczy jeszcze raz pomnożyć przez $2$.'
  - eq: '16 \cdot 2'
    op: 'Obliczamy iloczyn'
    why: 'Dwa razy szesnaście to $32$.'
  - eq: '32'
  - label: 'Podpunkt d) – $10^3$'
    eq: '10^3'
    op: 'Rozpisujemy sześcian dziesiątki'
    why: 'Wykładnik $3$ przy dziesiątce oznacza jedynkę i trzy zera.'
  - eq: '10 \cdot 10 \cdot 10'
    op: 'Obliczamy iloczyn'
    why: 'Dziesięć razy dziesięć to $100$, a $100 \cdot 10$ to $1000$.'
  - eq: '1000'
result: 'Wyniki: a) **$81$**, b) **$64$**, c) **$32$**, d) **$1000$**.'
```

```reveal
title: Zadanie 2 – detektyw kwadratów i sześcianów
prompt: |
  Spośród liczb: **12, 25, 27, 32, 49, 64, 72, 81** wypisz:  
  a) wszystkie liczby, które są kwadratami liczb naturalnych,  
  b) wszystkie liczby, które są sześcianami liczb naturalnych.
hint: 'Sprawdź, którą liczbę można zapisać jako $n \cdot n$, a którą jako $n \cdot n \cdot n$. Pamiętaj, że jedna liczba pasuje do obu grup!'
answer: |
  a) Kwadraty: **25** ($5^2$), **49** ($7^2$), **64** ($8^2$), **81** ($9^2$).  
  b) Sześciany: **27** ($3^3$), **64** ($4^3$).

  Liczby 12, 32 i 72 nie są ani kwadratami, ani sześcianami liczb naturalnych (32 to $2^5$).
```

```reveal
title: Zadanie 3 – budowla z drewnianych kostek
prompt: 'Antek buduje pełny sześcian z drewnianych kostek: krawędź ma długość 5 kostek. Ile kostek zużyje na samą dolną warstwę (kwadrat $5 \times 5$), a ile na cały sześcian?'
hint: 'Jedna warstwa to kwadrat liczby 5, a cały sześcian składa się z 5 takich warstw.'
steps:
  - label: 'Krok 1 – Liczba kostek w dolnej warstwie'
    text: 'Dolna warstwa to kwadrat $5 \times 5$, czyli kwadrat liczby $5$.'
    eq: '5^2'
    op: 'Rozpisujemy kwadrat piątki jako iloczyn'
    why: 'W kwadracie jest $5$ rzędów po $5$ kostek.'
  - eq: '5 \cdot 5'
    op: 'Obliczamy liczbę kostek w jednej warstwie'
    why: 'Pięć razy pięć daje $25$.'
  - eq: '25'
    op: 'Mnożymy liczbę kostek z jednej warstwy przez $5$ warstw'
    why: 'Cały sześcian ma wysokość $5$ kostek, czyli składa się z $5$ jednakowych warstw po $25$ kostek ($5^3$).'
  - label: 'Krok 2 – Liczba kostek w całym sześcianie'
    eq: '25 \cdot 5'
    op: 'Wykonujemy mnożenie'
    why: 'Liczymy $20 \cdot 5 = 100$ oraz $5 \cdot 5 = 25$, razem $125$.'
  - eq: '125'
result: 'Na dolną warstwę potrzeba **$25$ kostek**, a na cały sześcian **$125$ kostek**.'
```

## Sprawdź się

```quiz
title: Kwadraty, sześciany i potęgi
questions:
  - question: 'Ile wynosi $5^2$?'
    options:
      - text: '25'
        correct: true
      - text: '10'
        feedback: 'To byłoby $5 \cdot 2$, a potęga $5^2$ oznacza $5 \cdot 5$.'
      - text: '125'
        feedback: '125 to sześcian piątki ($5^3$).'
      - text: '7'
  - question: 'Ile wynosi $3^3$?'
    options:
      - text: '27'
        correct: true
      - text: '9'
        feedback: '9 to $3^2$ (albo $3 \cdot 3$). W $3^3$ mnożymy trzy trójki: $3 \cdot 3 \cdot 3$.'
      - text: '6'
      - text: '81'
        feedback: '81 to $3^4$ (albo $9^2$).'
  - question: 'Która liczba dwucyfrowa jest jednocześnie kwadratem i sześcianem liczby naturalnej?'
    options:
      - text: '64'
        correct: true
      - text: '36'
        feedback: '36 to $6^2$, ale nie jest sześcianem żadnej liczby naturalnej ($3^3 = 27$, $4^3 = 64$).'
      - text: '27'
        feedback: '27 to $3^3$, ale nie jest kwadratem ($5^2 = 25$, $6^2 = 36$).'
      - text: '81'
        feedback: '81 to $9^2$ i $3^4$, ale nie jest sześcianem.'
    explanation: '$64 = 8^2$ (kwadrat ósemki) oraz $64 = 4^3$ (sześcian czwórki).'
  - question: 'Jak zapisać iloczyn $2 \cdot 2 \cdot 2 \cdot 2$ w postaci potęgi?'
    options:
      - text: '$2^4$'
        correct: true
      - text: '$4^2$'
        feedback: 'Chociaż $4^2$ też ma wartość 16, to w tym iloczynie czynnikiem (podstawą) jest 2, a czynników jest 4.'
      - text: '$2 \cdot 4$'
        feedback: '$2 \cdot 4 = 8$, a iloczyn czterech dwójek to 16.'
      - text: '$2^3$'
  - question: 'Zaznacz wszystkie równości prawdziwe.'
    multiple: true
    options:
      - text: '$1^5 = 1$'
        correct: true
      - text: '$10^3 = 1000$'
        correct: true
      - text: '$2^3 = 3^2$'
        feedback: '$2^3 = 8$, natomiast $3^2 = 9$ – to różne liczby.'
      - text: '$4^2 = 2^4$'
        correct: true
    explanation: |
      Sprawdźmy ostatnią równość krok po kroku. Dla lewej strony:

      $$
      4^2 = 4 \cdot 4
      $$

      $$
      4^2 = 16
      $$

      Dla prawej strony:

      $$
      2^4 = 2 \cdot 2 \cdot 2 \cdot 2
      $$

      $$
      2^4 = 16
      $$

      Obie strony dają $16$, więc równość $4^2 = 2^4$ jest prawdziwa!
```

## Podsumowanie

- **Potęga** $a^n$ to skrócony zapis mnożenia $n$ jednakowych liczb $a$. Liczba $a$ to **podstawa**, a $n$ to **wykładnik**.
- **Kwadrat liczby** ($a^2 = a \cdot a$) odpowiada liczbie płytek w kwadracie $a \times a$. Dwucyfrowe kwadraty to: **16, 25, 36, 49, 64, 81**.
- **Sześcian liczby** ($a^3 = a \cdot a \cdot a$) odpowiada liczbie kostek w sześcianie $a \times a \times a$. Dwucyfrowe sześciany to: **27** i **64**.
- Potęgowanie to **nie** mnożenie podstawy przez wykładnik: $3^2 = 9$ (nie 6), $2^3 = 8$ (nie 6).
- Łatwe przypadki: $a^1 = a$, $1^n = 1$, $0^n = 0$ (dla $n \ge 1$), a $10^n$ to jedynka i dokładnie $n$ zer.
