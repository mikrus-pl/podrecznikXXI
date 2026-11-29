---
title: "Kąty przyległe, wierzchołkowe, odpowiadające i naprzemianległe"
requirements: ["kl4-6.4.2", "kl4-6.4.3", "kl4-6.4.4", "kl4-6.2.3"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz i uporządkujesz wszystkie rodzaje kątów – od kąta ostrego aż po wklęsły i pełny,'
  - 'obliczysz brakujące kąty bez użycia kątomierza, korzystając z własności kątów przyległych i wierzchołkowych,'
  - 'rozpoznasz kąty odpowiadające i naprzemianległe przy prostych równoległych i zastosujesz ich równość w zadaniach.'
keywords: [kąt ostry, kąt rozwarty, kąt wklęsły, kąt wypukły, kąty przyległe, kąty wierzchołkowe, proste równoległe, kąty odpowiadające, kąty naprzemianległe]
---

## Skrzyżowanie w parku bez kątomierza

Wyobraź sobie prostą alejkę w parku, którą pod skosem przecina druga prosta ścieżka. Na środku skrzyżowania powstają dokładnie cztery kąty. Jeśli wiesz, że jeden z nich ma **$58^\circ$**, to czy musisz wracać do domu po kątomierz, żeby poznać pozostałe trzy?

Wcale nie! Wystarczy odrobina geometrii – dwie proste reguły pozwalają w kilka sekund obliczyć wszystkie brakujące kąty, a przy dwóch równoległych torach kolejowych przeciętych prostą kładką ze znajomości **jednego** kąta wyznaczymy od razu aż **siedem** pozostałych!

## Pełny przegląd rodzajów kątów

Zanim wejdziemy na skrzyżowanie prostych, uporządkujmy cały „alfabet” kątów – od najmniejszych aż po pełny obrót tarczy zegara.

| Rodzaj kąta | Miara kąta $\alpha$ | Codzienne skojarzenie |
| :--- | :--- | :--- |
| **kąt ostry** | $0^\circ < \alpha < 90^\circ$ | lekko uchylone nożyczki, czubek ołówka |
| **kąt prosty** | $\alpha = 90^\circ$ | róg kartki zeszytu, godzina 3:00 na zegarze |
| **kąt rozwarty** | $90^\circ < \alpha < 180^\circ$ | szeroko rozłożony laptop, godzina 4:00 |
| **kąt półpełny** | $\alpha = 180^\circ$ | rozłożona linijka, godzina 6:00 |
| **kąt wklęsły** | $180^\circ < \alpha < 360^\circ$ | pizza po zjedzeniu jednego lub kilku kawałków |
| **kąt pełny** | $\alpha = 360^\circ$ | pełny obrót wskazówki minutowej w godzinę |

```callout
kind: definicja
title: 'Kąt wypukły a kąt wklęsły'
text: |-
  Każdy kąt ostry, prosty, rozwarty i półpełny – czyli taki, którego miara nie przekracza $180^\circ$ ($0^\circ < \alpha \le 180^\circ$) – nazywamy **kątem wypukłym** (do kątów wypukłych zalicza się też kąt zerowy $0^\circ$).

  Natomiast kąt o mierze większej niż $180^\circ$ i mniejszej niż $360^\circ$ to **kąt wklęsły**. Dwie półproste o wspólnym początku tworzą zawsze **dwa kąty** – jeden wypukły i jeden wklęsły – których suma daje kąt pełny **$360^\circ$** (np. $65^\circ$ i $295^\circ$, bo $65^\circ + 295^\circ = 360^\circ$).
```

## Kąty przyległe i wierzchołkowe – zasada otwartych nożyczek

Gdy dwie proste przecinają się w jednym punkcie, powstają cztery kąty – dokładnie tak jak przy otwartych nożyczkach. Zauważ w nich dwie bezcenne pary:

1. **Kąty przyległe** stoją tuż obok siebie, mają jedno wspólne ramię, a ich dwa pozostałe ramiona tworzą jedną linię prostą (kąt półpełny). Dlatego **suma miar kątów przyległych wynosi zawsze $180^\circ$**:
   $$\alpha + \beta = 180^\circ$$
2. **Kąty wierzchołkowe** leżą dokładnie naprzeciwko siebie (ramiona jednego są przedłużeniami ramion drugiego – jak ostrza i uchwyty nożyczek). Gdy szerzej otwierasz uchwyty, ostrza otwierają się dokładnie tak samo szeroko! Dlatego **kąty wierzchołkowe są zawsze równe**:
   $$\alpha = \gamma$$

Dlaczego kąty wierzchołkowe muszą być równe? Dowód mieści się w jednym zdaniu: oba są przyległe do tego samego kąta $\beta$, więc oba wynoszą dokładnie $180^\circ - \beta$!

Wróćmy na nasze skrzyżowanie z kątem **$58^\circ$**:
- kąt naprzeciwko (wierzchołkowy) ma także **$58^\circ$**,
- oba kąty obok (przyległe) mają po $180^\circ - 58^\circ = \mathbf{122^\circ}$.

Sprawdzenie: $58^\circ + 122^\circ + 58^\circ + 122^\circ = 360^\circ$. Pełny obrót wokół skrzyżowania się zgadza!

## Proste równoległe przecięte trzecią prostą

Wyobraź sobie teraz **dwa równoległe tory kolejowe** (proste $a \parallel b$), które pod skosem przecina długa prosta droga (nazywamy ją **sieczną** $c$). Powstają dwa skrzyżowania – górne i dolne – a na nich łącznie aż **osiem kątów**.

Ponieważ tory $a$ i $b$ biegną dokładnie w tym samym kierunku, drugie skrzyżowanie jest wierną kopią pierwszego! Stąd biorą się dwie słynne pary kątów:

```callout
kind: definicja
title: 'Kąty odpowiadające (litera F) i naprzemianległe (litera Z)'
text: |-
  Gdy dwie proste $a$ i $b$ przecina trzecia prosta $c$:
  - **Kąty odpowiadające** zajmują to samo miejsce na obu skrzyżowaniach (np. oba „prawy górny róg” – razem z prostymi tworzą kształt **litery F**).
  - **Kąty naprzemianległe** leżą po przeciwnych stronach siecznej (wewnętrzne leżą między prostymi $a$ i $b$ i tworzą charakterystyczną **literę Z**; zewnętrzne leżą na zewnątrz prostych $a$ i $b$).

  **Własność:** Jeżeli proste są równoległe ($a \parallel b$), to **kąty odpowiadające są równe** oraz **kąty naprzemianległe są równe**!
```

```callout
kind: uwaga
title: 'Wielka pułapka: czy proste na pewno są równoległe?'
text: |-
  Nazwy „kąty odpowiadające” i „kąty naprzemianległe” opisują samo położenie kątów na rysunku. Są one **równe TYLKO WTEDY**, gdy proste $a$ i $b$ są równoległe ($a \parallel b$)! Jeśli tory się zwężają i proste nie są równoległe, te kąty mają różne miary.
```

```steps
title: 'Jak wyznaczyć 7 brakujących kątów przy prostych równoległych (gdy znamy 115°)?'
steps:
  - icon: '1️⃣'
    title: 'Upewnij się, że proste są równoległe'
    text: 'Sprawdź w treści zadania lub na rysunku zapis $a \parallel b$ (albo strzałki równoległości). Skoro proste są równoległe, na całym rysunku będą tylko **dwie** różne miary kątów!'
  - icon: '✂️'
    title: 'Wypełnij pierwsze skrzyżowanie'
    text: 'Znamy kąt rozwarty $115^\circ$. Jego kąt wierzchołkowy też ma **$115^\circ$**, a oba przyległe mają po $180^\circ - 115^\circ = \mathbf{65^\circ}$.'
  - icon: '🚆'
    title: 'Przenieś miary na drugie skrzyżowanie'
    text: 'Dzięki równości kątów odpowiadających (litera F) i naprzemianległych (litera Z) drugie skrzyżowanie jest kopią pierwszego: wszystkie kąty rozwarte mają po **$115^\circ$**, a wszystkie ostre po **$65^\circ$**.'
  - icon: '🔍'
    title: 'Sprawdź na oko zgodność z rysunkiem'
    text: 'Upewnij się, że większą liczbę ($115^\circ$) przypisano kątom rozwartym, a mniejszą ($65^\circ$) kątom ostrym. Gotowe!'
done: 'Jeden kąt wystarczył, by wyznaczyć wszystkie osiem!'
```

## Poćwicz w praktyce

```order
task: 'Ułóż podane kąty w kolejności od najmniejszej do największej miary.'
items:
  - 'kąt ostry $42^\circ$'
  - 'kąt prosty $90^\circ$'
  - 'kąt rozwarty $135^\circ$'
  - 'kąt półpełny $180^\circ$'
  - 'kąt wklęsły $250^\circ$'
  - 'kąt pełny $360^\circ$'
```

```match
title: 'Połącz opis kąta z jego miarą'
pairs:
  - { left: 'kąt przyległy do kąta $62^\circ$', right: '$118^\circ$' }
  - { left: 'kąt wierzchołkowy do kąta $47^\circ$', right: '$47^\circ$' }
  - { left: 'kąt wklęsły dopełniający kąt $75^\circ$ do pełnego', right: '$285^\circ$' }
  - { left: 'kąt odpowiadający do kąta $124^\circ$ przy $a \parallel b$', right: '$124^\circ$' }
  - { left: 'kąt naprzemianległy do kąta $38^\circ$ przy $a \parallel b$', right: '$38^\circ$' }
  - { left: 'połowa kąta półpełnego', right: '$90^\circ$' }
```

```reveal
title: 'Zadanie 1 – kąt wklęsły na tarczy zegara'
prompt: 'Na tarczy zegara wskazówki o godzinie 3:00 tworzą kąt wypukły $90^\circ$, a o godzinie 4:00 kąt wypukły $120^\circ$. Jaką miarę ma kąt **wklęsły** między wskazówkami: a) o godzinie 3:00, b) o godzinie 4:00, c) o godzinie 1:00 (gdy kąt ostry ma $30^\circ$)?'
hint: 'Kąt wypukły i odpowiadający mu kąt wklęsły dają razem cały obrót, czyli $360^\circ$.'
answer: |-
  - a) $360^\circ - 90^\circ = \mathbf{270^\circ}$.
  - b) $360^\circ - 120^\circ = \mathbf{240^\circ}$.
  - c) $360^\circ - 30^\circ = \mathbf{330^\circ}$.
```

```reveal
title: 'Zadanie 2 – algebra spotyka geometrię!'
prompt: 'Dwa kąty są przyległe, a jeden z nich jest $3$ razy większy od drugiego. Oblicz miary obu tych kątów.'
hint: 'Oznacz mniejszy kąt przez $\alpha$ (lub $x$). Większy kąt to $3x$, a ich suma wynosi $180^\circ$!'
answer: |-
  Oznaczmy mniejszy kąt przez $x$, a większy przez $3x$. Ponieważ kąty są przyległe, ich suma to $180^\circ$:
  $$x + 3x = 180^\circ$$
  $$4x = 180^\circ \quad \mid :4$$
  $$x = 45^\circ$$
  Drugi kąt wynosi $3 \cdot 45^\circ = 135^\circ$.

  **Sprawdzenie:** $45^\circ + 135^\circ = 180^\circ$ oraz $135^\circ : 45^\circ = 3$.

  **Odpowiedź:** Te kąty mają miary **$45^\circ$** i **$135^\circ$**.
```

```reveal
title: 'Zadanie 3 – dwa równoległe paski na rysunku'
prompt: 'Dwie proste równoległe $k$ i $l$ przecięto prostą $m$. Jeden z powstałych kątów ostrych ma miarę $53^\circ$. a) Jaką miarę ma kąt naprzemianległy do niego? b) Jaką miarę ma kąt przyległy do jego kąta odpowiadającego? c) Ile łącznie kątów rozwartych powstało na obu skrzyżowaniach i jaka jest suma ich miar?'
hint: 'Na dwóch skrzyżowaniach prostych równoległych wszystkie cztery kąty ostre są równe ($53^\circ$), a wszystkie cztery rozwarte są ich dopełnieniami do $180^\circ$.'
answer: |-
  - a) Ponieważ $k \parallel l$, kąt naprzemianległy jest równy danemu: **$53^\circ$**.
  - b) Kąt odpowiadający ma również $53^\circ$, więc kąt do niego przyległy wynosi $180^\circ - 53^\circ = \mathbf{127^\circ}$.
  - c) Powstały **$4$ kąty rozwarte** (po $2$ na każdym skrzyżowaniu), każdy po $127^\circ$. Ich suma wynosi $4 \cdot 127^\circ = \mathbf{508^\circ}$.
```

## Sprawdź się

```quiz
title: 'Kąty przy prostych przecinających się i równoległych'
questions:
  - question: 'Kąt o mierze $215^\circ$ jest kątem:'
    options:
      - text: 'wklęsłym'
        correct: true
      - text: 'rozwartym'
        feedback: 'Kąt rozwarty mieści się pomiędzy $90^\circ$ a $180^\circ$. Kąt $215^\circ$ jest większy niż $180^\circ$!'
      - text: 'wypukłym'
        feedback: 'Kąty wypukłe mają miary co najwyżej $180^\circ$.'
      - text: 'półpełnym'
        feedback: 'Kąt półpełny ma dokładnie $180^\circ$.'
    explanation: 'Każdy kąt o mierze większej od $180^\circ$ i mniejszej od $360^\circ$ to kąt wklęsły.'
  - question: 'Dwie proste przecinają się, tworząc jeden kąt o mierze $136^\circ$. Jakie miary mają trzy pozostałe kąty przy tym punkcie przecięcia?'
    options:
      - text: '$44^\circ,\ 136^\circ,\ 44^\circ$'
        correct: true
      - text: '$54^\circ,\ 136^\circ,\ 54^\circ$'
        feedback: 'Sprawdź odejmowanie: $180^\circ - 136^\circ = 44^\circ$ (bo $136 + 44 = 180$), a nie $54^\circ$!'
      - text: '$136^\circ,\ 136^\circ,\ 136^\circ$'
        feedback: 'Tylko kąt wierzchołkowy ma $136^\circ$; dwa sąsiednie są przyległe i muszą dawać razem z $136^\circ$ dokładnie $180^\circ$.'
      - text: '$224^\circ,\ 136^\circ,\ 224^\circ$'
        feedback: 'Kąty przyległe dają w sumie $180^\circ$, nie $360^\circ$.'
    explanation: 'Kąt wierzchołkowy ma $136^\circ$, a oba kąty przyległe mają po $180^\circ - 136^\circ = 44^\circ$.'
  - question: 'Dwa kąty wierzchołkowe mają razem $148^\circ$. Jaką miarę ma każdy z nich?'
    options:
      - text: '$74^\circ$'
        correct: true
      - text: '$32^\circ$'
        feedback: 'Kąty wierzchołkowe nie sumują się do $180^\circ$ – one są RÓWNE, więc ich sumę dzielimy na $2$!'
      - text: '$148^\circ$'
        feedback: '$148^\circ$ to suma OBU kątów razem, nie jednego.'
      - text: '$90^\circ$'
        feedback: 'Dwa kąty po $90^\circ$ dałyby razem $180^\circ$, nie $148^\circ$.'
    explanation: 'Kąty wierzchołkowe są równe, więc każdy ma połowę sumy: $148^\circ : 2 = 74^\circ$.'
  - question: 'Proste $a$ i $b$ są równoległe ($a \parallel b$) i przecięte prostą $c$. Kąt $\alpha = 72^\circ$ oraz kąt $\beta$ są kątami naprzemianległymi. Jaka jest miara kąta $\beta$?'
    options:
      - text: '$72^\circ$'
        correct: true
      - text: '$108^\circ$'
        feedback: 'Kąty naprzemianległe przy prostych równoległych są RÓWNE (tworzą literę Z), a nie przyległe!'
      - text: '$18^\circ$'
        feedback: 'Nie odejmujemy od $90^\circ$ – przy $a \parallel b$ kąty naprzemianległe mają identyczne miary.'
      - text: 'Nie da się tego ustalić bez kątomierza.'
        feedback: 'Ponieważ w treści podano $a \parallel b$, równość kątów naprzemianległych działa bez wyjątku!'
    explanation: 'Przy prostych równoległych kąty naprzemianległe mają równe miary, więc $\beta = \alpha = 72^\circ$.'
  - question: 'Dwa kąty są przyległe, a jeden z nich jest o $24^\circ$ większy od drugiego. Jaką miarę ma mniejszy z tych kątów?'
    options:
      - text: '$78^\circ$'
        correct: true
      - text: '$102^\circ$'
        feedback: '$102^\circ$ to miara WIĘKSZEGO z tych dwóch kątów ($78^\circ + 24^\circ = 102^\circ$) – przeczytaj uważnie pytanie!'
      - text: '$66^\circ$'
        feedback: 'Sprawdź: gdyby mniejszy miał $66^\circ$, większy miałby $90^\circ$, a razem $156^\circ \neq 180^\circ$.'
      - text: '$156^\circ$'
        feedback: 'Z równania $x + (x + 24^\circ) = 180^\circ$ dostajemy $2x = 156^\circ$ – pamiętaj podzielić jeszcze przez $2$!'
    explanation: 'Układamy równanie $x + (x + 24^\circ) = 180^\circ \Rightarrow 2x = 156^\circ \Rightarrow x = 78^\circ$. Sprawdzenie: $78^\circ + 102^\circ = 180^\circ$.'
```

## Podsumowanie

- Rodzaje kątów od najmniejszego do największego: **ostry** (od $0^\circ$ do $90^\circ$), **prosty** ($90^\circ$), **rozwarty** (od $90^\circ$ do $180^\circ$), **półpełny** ($180^\circ$), **wklęsły** (od $180^\circ$ do $360^\circ$), **pełny** ($360^\circ$). Kąty do $180^\circ$ to **kąty wypukłe**.
- **Kąty przyległe** leżą obok siebie przy jednej prostej i zawsze dają w sumie **$180^\circ$**.
- **Kąty wierzchołkowe** leżą naprzeciwko siebie przy skrzyżowaniu dwóch prostych i zawsze są **równe**.
- Gdy dwie **proste równoległe** przecina trzecia prosta, powstają równe **kąty odpowiadające** (litera F) oraz równe **kąty naprzemianległe** (litera Z) – dzięki temu ze znajomości jednego kąta wyznaczamy wszystkie pozostałe bez kątomierza!
