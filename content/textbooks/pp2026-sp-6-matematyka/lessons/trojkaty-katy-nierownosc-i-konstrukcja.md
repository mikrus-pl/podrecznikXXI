---
title: "Trójkąty: konstrukcja cyrklem, nierówność trójkąta i kąty"
requirements: ["kl4-6.4.7", "kl4-6.4.8", "kl4-6.4.9", "kl4-6.4.10"]
minutes: 45
status: szkic
goals:
  - 'sklasyfikujesz każdy trójkąt jednocześnie ze względu na boki oraz ze względu na kąty,'
  - 'sprawdzisz za pomocą nierówności trójkąta, czy z trzech podanych odcinków można zbudować trójkąt,'
  - 'skonstruujesz trójkąt o danych długościach trzech boków za pomocą cyrkla i linijki,'
  - 'obliczysz brakujące kąty w dowolnym trójkącie, w szczególności w trójkącie równoramiennym i prostokątnym.'
keywords: [trójkąt, nierówność trójkąta, konstrukcja trójkąta, cyrkiel, suma kątów w trójkącie, trójkąt równoramienny, trójkąt równoboczny]
---

## Dlaczego mosty i dźwigi buduje się z trójkątów?

Przyjrzyj się uważnie kratownicy dźwigu budowlanego, wieży Eiffla albo ramie zwykłego roweru. Zobaczysz mnóstwo połączonych ze sobą **trójkątów**. Dlaczego konstruktorzy nie budują ram z samych prostokątów? Bo prostokąt z czterech listewek można łatwo przekrzywić w równoległobok – natomiast **trójkąt jest sztywny**! Gdy ustalisz długości jego trzech boków, nie da się go już ugiąć ani zmienić jego kątów.

Ale uwaga: czy z każdych trzech patyków w ogóle da się złożyć trójkąt? Sprawdźmy to!

## Podwójny podział trójkątów – boki i kąty

Każdy trójkąt możemy opisać na dwa sposoby naraz: patrząc na długości jego **boków** oraz patrząc na miary jego **kątów**.

| Podział ze względu na BOKI | Cechy | Podział ze względu na KĄTY | Cechy |
| :--- | :--- | :--- | :--- |
| **różnoboczny** | wszystkie $3$ boki mają różne długości | **ostrokątny** | wszystkie $3$ kąty są ostre ($< 90^\circ$) |
| **równoramienny** | co najmniej $2$ boki (ramiona) są równe; trzeci bok to podstawa | **prostokątny** | ma dokładnie jeden kąt prosty ($90^\circ$) i dwa ostre |
| **równoboczny** | wszystkie $3$ boki są równe (to szczególny trójkąt równoramienny!) | **rozwartokątny** | ma dokładnie jeden kąt rozwarty ($> 90^\circ$) i dwa ostre |

```callout
kind: wskazowka
title: 'Jeden trójkąt ma zawsze dwie etykiety!'
text: |-
  Te dwa podziały łączą się ze sobą. Na przykład ekierka o kątach $90^\circ, 45^\circ, 45^\circ$ jest jednocześnie trójkątem **prostokątnym** i **równoramiennym**, a ekierka $90^\circ, 60^\circ, 30^\circ$ – trójkątem **prostokątnym** i **różnobocznym**.

  Wyjątek jest tylko jeden: **trójkąt równoboczny** ma zawsze trzy kąty po $60^\circ$, więc może być wyłącznie **ostrokątny**!
```

## Nierówność trójkąta – kiedy trzy patyki się dosięgną?

Wyobraź sobie, że leżą przed Tobą trzy słomki. Najdłuższa ma $10\ \text{cm}$.
- Jeśli dwie krótsze mają **$4\ \text{cm}$ i $5\ \text{cm}$**, to nawet gdy rozłożysz je całkiem na płasko, razem dadzą $4 + 5 = 9\ \text{cm}$ – zabraknie $1\ \text{cm}$, żeby ich końce się spotkały! Trójkąt nie powstanie.
- Jeśli dwie krótsze mają **$4\ \text{cm}$ i $6\ \text{cm}$**, to $4 + 6 = 10\ \text{cm}$ – spotkają się dopiero wtedy, gdy położą się całkiem płasko na najdłuższej słomce. Nie powstanie żaden „daszek”, tylko prosty odcinek! Trójkąt nadal nie powstanie.
- Dopiero gdy dwie krótsze mają np. **$5\ \text{cm}$ i $6\ \text{cm}$** ($5 + 6 = 11 > 10$), ich końce unoszą się w górę i tworzą wierzchołek trójkąta!

```callout
kind: definicja
title: 'Nierówność trójkąta'
text: |-
  W każdym trójkącie o bokach $a, b, c$ suma długości każdych dwóch boków jest **ostro większa** od długości trzeciego boku:
  $$a + b > c, \qquad a + c > b, \qquad b + c > a$$

  **Sprytny skrót:** Aby sprawdzić, czy z trzech podanych odcinków można zbudować trójkąt, wystarczy dodać **dwa najkrótsze** i sprawdzić, czy ich suma jest ostro większa od **najdłuższego**!
```

## Konstrukcja trójkąta o podanych bokach cyrklem i linijką

Jak narysować trójkąt o bokach dokładnie **$6\ \text{cm}$, $5\ \text{cm}$ i $4\ \text{cm}$**? Samą linijką jest to bardzo trudne – trzeba by wielokrotnie próbować trafić końcami dwóch boków w jeden punkt. Z pomocą przychodzi **cyrkiel**, który zamienia zgadywanie w 100% precyzji!

```steps
title: 'Konstrukcja trójkąta o bokach 6 cm, 5 cm i 4 cm'
steps:
  - icon: '✅'
    title: 'Krok 0: Sprawdź nierówność trójkąta'
    text: 'Dwa najkrótsze boki to $4\ \text{cm}$ i $5\ \text{cm}$. Ponieważ $4 + 5 = 9 > 6$, taki trójkąt istnieje i można zaczynać konstrukcję.'
  - icon: '📏'
    title: 'Krok 1: Narysuj podstawę AB'
    text: 'Za pomocą linijki narysuj odcinek $AB$ o długości najdłuższego boku, czyli **$6\ \text{cm}$**.'
  - icon: '🧭'
    title: 'Krok 2: Zakreśl pierwszy łuk ze środka A'
    text: 'Rozstaw nóżki cyrkla dokładnie na **$5\ \text{cm}$** (przykładając do linijki). Wbij igłę cyrkla w punkt $A$ i zakreśl wyraźny łuk nad odcinkiem $AB$. Każdy punkt tego łuku leży dokładnie $5\ \text{cm}$ od $A$!'
  - icon: '🧭'
    title: 'Krok 3: Zakreśl drugi łuk ze środka B'
    text: 'Teraz rozstaw cyrkiel na **$4\ \text{cm}$**. Wbij igłę w punkt $B$ i zakreśl drugi łuk tak, aby przeciął pierwszy łuk. Punkt ich przecięcia podpisz literą **$C$**.'
  - icon: '🔺'
    title: 'Krok 4: Połącz wierzchołki linijką'
    text: 'Połącz linijką punkt $C$ z punktem $A$ oraz punkt $C$ z punktem $B$. Ponieważ punkt $C$ leży na obu łukach jednocześnie, odcinek $AC$ ma dokładnie $5\ \text{cm}$, a odcinek $BC$ dokładnie $4\ \text{cm}$!'
done: 'Trójkąt skonstruowany bez zgadywania!'
```

```callout
kind: ciekawostka
title: 'Co pokaże cyrkiel, gdy nierówność trójkąta nie zachodzi?'
text: |-
  Gdy spróbujesz tą samą metodą zbudować trójkąt z boków $6\ \text{cm}$, $2\ \text{cm}$ i $3\ \text{cm}$, dwa łuki zakreślone z końców odcinka $6\ \text{cm}$ **w ogóle się nie przetną** – zostanie między nimi pusta przerwa o szerokości $1\ \text{cm}$!
```

## Suma kątów w trójkącie i sekrety trójkąta równoramiennego

Wytnij z kartki dowolny trójkąt, zamaluj jego trzy rogi kolorami, oderwij je i przyłóż wierzchołkami do siebie wzdłuż brzegu linijki. Niezależnie od tego, czy trójkąt był wąski i długi, czy prostokątny – jego trzy rogi **zawsze** złożą się idealnie w kąt półpełny **$180^\circ$**!

Dlaczego tak się dzieje? Jeśli przez górny wierzchołek trójkąta poprowadzimy prostą równoległą do podstawy, to dzięki równym **kątom naprzemianległym** (litera Z!) oba kąty przy podstawie „przenoszą się” obok trzeciego kąta i razem tworzą linię prostą – dokładnie $180^\circ$!

```callout
kind: zapamietaj
title: 'Suma kątów w trójkącie i ważne konsekwencje'
text: |-
  W każdym trójkącie suma miar wszystkich trzech kątów wewnętrznych wynosi **$180^\circ$**:
  $$\alpha + \beta + \gamma = 180^\circ$$

  Stąd od razu wynikają trzy cenne fakty:
  1. W **trójkącie równobocznym** wszystkie kąty są równe i każdy ma $180^\circ : 3 = \mathbf{60^\circ}$.
  2. W **trójkącie prostokątnym** dwa kąty ostre dają razem dokładnie **$90^\circ$** (bo $180^\circ - 90^\circ = 90^\circ$).
  3. W **trójkącie równoramiennym** **kąty przy podstawie są równe**!
```

### Dwa przypadki w trójkącie równoramiennym

W zadaniach z trójkątem równoramiennym zawsze sprawdź, **który** kąt podano w treści:
- **Przypadek 1 – znamy kąt między ramionami**, np. $40^\circ$:
  Na oba równe kąty przy podstawie zostaje $180^\circ - 40^\circ = 140^\circ$, więc każdy kąt przy podstawie ma $140^\circ : 2 = \mathbf{70^\circ}$. (Sprawdzenie: $40^\circ + 70^\circ + 70^\circ = 180^\circ$).
- **Przypadek 2 – znamy kąt przy podstawie**, np. $65^\circ$:
  Drugi kąt przy podstawie też ma **$65^\circ$**, więc kąt między ramionami wynosi $180^\circ - 2 \cdot 65^\circ = 180^\circ - 130^\circ = \mathbf{50^\circ}$.

```callout
kind: uwaga
title: 'Pułapka dwóch rozwiązań!'
text: |-
  Co zrobić, gdy w zadaniu napisano jedynie: „Jeden z kątów trójkąta równoramiennego ma **$70^\circ$**. Oblicz pozostałe kąty”?
  Ponieważ nie podano, gdzie leży ten kąt, musimy rozpatrzeć **oba przypadki**:
  - jeśli $70^\circ$ to kąt przy podstawie $\to$ kąty wynoszą **$70^\circ, 70^\circ, 40^\circ$**,
  - jeśli $70^\circ$ to kąt między ramionami $\to$ kąty wynoszą **$70^\circ, 55^\circ, 55^\circ$**.

  Uwaga: gdyby podany kąt był rozwarty albo prosty, np. **$100^\circ$**, rozwiązanie jest już tylko **jedno** ($100^\circ, 40^\circ, 40^\circ$), bo dwa kąty po $100^\circ$ dałyby $200^\circ > 180^\circ$!
```

## Poćwicz w praktyce

```order
task: 'Ułóż w prawidłowej kolejności kroki konstrukcji trójkąta o bokach 7 cm, 5 cm i 4 cm.'
items:
  - 'Sprawdzamy nierówność trójkąta: $4 + 5 = 9 > 7$, więc konstrukcja jest możliwa.'
  - 'Rysujemy linijką odcinek $AB$ o długości $7\ \text{cm}$.'
  - 'Rozstawiamy cyrkiel na $5\ \text{cm}$, wbijamy igłę w $A$ i kreślimy łuk.'
  - 'Rozstawiamy cyrkiel na $4\ \text{cm}$, wbijamy igłę w $B$ i przecinamy pierwszy łuk w punkcie $C$.'
  - 'Łączymy linijką punkt $C$ z punktami $A$ i $B$, otrzymując trójkąt $ABC$.'
```

```match
title: 'Połącz dane z właściwym opisem trójkąta'
pairs:
  - { left: 'kąty $60^\circ,\ 60^\circ,\ 60^\circ$', right: 'trójkąt równoboczny i ostrokątny' }
  - { left: 'kąty $90^\circ,\ 45^\circ,\ 45^\circ$', right: 'trójkąt równoramienny i prostokątny' }
  - { left: 'kąty $110^\circ,\ 35^\circ,\ 35^\circ$', right: 'trójkąt równoramienny i rozwartokątny' }
  - { left: 'kąty $90^\circ,\ 60^\circ,\ 30^\circ$', right: 'trójkąt różnoboczny i prostokątny' }
  - { left: 'odcinki $4\ \text{cm},\ 5\ \text{cm},\ 9\ \text{cm}$', right: 'nie tworzą trójkąta ($4 + 5 = 9$)' }
  - { left: 'odcinki $5\ \text{cm},\ 6\ \text{cm},\ 8\ \text{cm}$', right: 'tworzą trójkąt różnoboczny ($5 + 6 > 8$)' }
```

```reveal
title: 'Zadanie 1 – jakiego trzeciego boku brakuje?'
prompt: 'Dwa boki trójkąta mają długości $5\ \text{cm}$ i $9\ \text{cm}$. a) Czy trzeci bok może mieć długość $4\ \text{cm}$? b) Czy trzeci bok może mieć długość $13\ \text{cm}$? c) Podaj najmniejszą i największą możliwą całkowitą długość trzeciego boku (w centymetrach).'
hint: 'Pamiętaj o nierówności trójkąta z obu stron: trzeci bok musi być krótszy niż suma $5 + 9$, ale dłuższy niż różnica $9 - 5$!'
answer: |-
  - a) **Nie**, bo dla boków $4, 5, 9$ mamy $4 + 5 = 9$, a suma dwóch krótszych musi być **ostro większa** od najdłuższego.
  - b) **Tak**, bo dwa krótsze to $5$ i $9$, a $5 + 9 = 14 > 13$.
  - c) Jeśli trzeci bok $c$ jest najkrótszy, musi być $c + 5 > 9$, czyli $c > 4$ (najmniejsza liczba całkowita to **$5\ \text{cm}$**). Jeśli $c$ jest najdłuższy, musi być $5 + 9 > c$, czyli $c < 14$ (największa liczba całkowita to **$13\ \text{cm}$**).
```

```reveal
title: 'Zadanie 2 – dwa przypadki w trójkącie równoramiennym'
prompt: 'Jeden z kątów trójkąta równoramiennego ma miarę: a) $50^\circ$, b) $114^\circ$. W każdym podpunkcie wyznacz wszystkie możliwe zestawy miar trzech kątów tego trójkąta.'
hint: 'W podpunkcie a sprawdź oba położenia kąta $50^\circ$. W podpunkcie b zastanów się, czy dwa kąty w trójkącie mogą mieć po $114^\circ$.'
answer: |-
  - a) Możliwe są **dwa** trójkąty:
    - gdy $50^\circ$ to kąt przy podstawie: drugi przy podstawie też ma $50^\circ$, a między ramionami jest $180^\circ - 2 \cdot 50^\circ = 80^\circ$ $\to$ **$50^\circ,\ 50^\circ,\ 80^\circ$**;
    - gdy $50^\circ$ to kąt między ramionami: kąty przy podstawie mają po $(180^\circ - 50^\circ) : 2 = 65^\circ$ $\to$ **$50^\circ,\ 65^\circ,\ 65^\circ$**.
  - b) Ponieważ $114^\circ + 114^\circ = 228^\circ > 180^\circ$, kąt $114^\circ$ **musi** leżeć między ramionami! Kąty przy podstawie mają po $(180^\circ - 114^\circ) : 2 = 66^\circ : 2 = 33^\circ$ $\to$ jedyne rozwiązanie to **$114^\circ,\ 33^\circ,\ 33^\circ$**.
```

```reveal
title: 'Zadanie 3 – równanie w trójkącie prostokątnym'
prompt: 'W trójkącie prostokątnym jeden z kątów ostrych jest $2$ razy większy od drugiego kąta ostrego. Oblicz miary wszystkich kątów tego trójkąta.'
hint: 'Dwa kąty ostre w trójkącie prostokątnym dają razem $90^\circ$. Zapisz równanie $x + 2x = 90^\circ$.'
answer: |-
  Niech mniejszy kąt ostry ma miarę $x$, a większy $2x$. Ponieważ trzeci kąt ma $90^\circ$, dwa ostre dają razem $90^\circ$:
  $$x + 2x = 90^\circ$$
  $$3x = 90^\circ \quad \mid :3$$
  $$x = 30^\circ$$
  Drugi kąt ostry wynosi $2 \cdot 30^\circ = 60^\circ$.

  **Sprawdzenie:** $90^\circ + 30^\circ + 60^\circ = 180^\circ$.

  **Odpowiedź:** Kąty tego trójkąta to **$90^\circ$, $60^\circ$ i $30^\circ$**.
```

## Sprawdź się

```quiz
title: 'Trójkąty: własności, nierówność i kąty'
questions:
  - question: 'Z którego zestawu trzech odcinków NIE można zbudować trójkąta?'
    options:
      - text: '$3\ \text{cm},\ 6\ \text{cm},\ 10\ \text{cm}$'
        correct: true
      - text: '$4\ \text{cm},\ 5\ \text{cm},\ 8\ \text{cm}$'
        feedback: 'Tu $4 + 5 = 9 > 8$, więc taki trójkąt istnieje!'
      - text: '$7\ \text{cm},\ 7\ \text{cm},\ 12\ \text{cm}$'
        feedback: 'Tu $7 + 7 = 14 > 12$, więc można zbudować trójkąt równoramienny.'
      - text: '$5\ \text{cm},\ 5\ \text{cm},\ 5\ \text{cm}$'
        feedback: 'Tu $5 + 5 = 10 > 5$, to trójkąt równoboczny.'
    explanation: 'Dla odcinków $3, 6, 10$ suma dwóch krótszych wynosi $3 + 6 = 9 < 10$, więc nierówność trójkąta nie jest spełniona.'
  - question: 'W trójkącie dwa kąty mają miary $48^\circ$ i $67^\circ$. Jaką miarę ma trzeci kąt i jaki to rodzaj trójkąta ze względu na kąty?'
    options:
      - text: '$65^\circ$, trójkąt ostrokątny'
        correct: true
      - text: '$75^\circ$, trójkąt ostrokątny'
        feedback: 'Sprawdź dodawanie: $48^\circ + 67^\circ = 115^\circ$, a $180^\circ - 115^\circ = 65^\circ$, nie $75^\circ$.'
      - text: '$65^\circ$, trójkąt rozwartokątny'
        feedback: 'Wszystkie trzy kąty ($48^\circ$, $67^\circ$, $65^\circ$) są mniejsze od $90^\circ$, więc trójkąt jest ostrokątny!'
      - text: '$115^\circ$, trójkąt rozwartokątny'
        feedback: '$115^\circ$ to suma dwóch podanych kątów – trzeba ją odjąć od $180^\circ$.'
    explanation: 'Trzeci kąt wynosi $180^\circ - (48^\circ + 67^\circ) = 180^\circ - 115^\circ = 65^\circ$. Wszystkie trzy kąty są ostre.'
  - question: 'W trójkącie równoramiennym kąt między ramionami ma miarę $36^\circ$. Jaką miarę ma każdy z kątów przy podstawie?'
    options:
      - text: '$72^\circ$'
        correct: true
      - text: '$108^\circ$'
        feedback: 'Gdyby kąty przy podstawie miały po $108^\circ$, sama ich suma dałaby $216^\circ > 180^\circ$!'
      - text: '$144^\circ$'
        feedback: '$144^\circ$ to suma OBU kątów przy podstawie – trzeba ją podzielić przez $2$!'
      - text: '$36^\circ$'
        feedback: 'Kąty przy podstawie są równe sobie, a nie kątowi między ramionami.'
    explanation: 'Oba kąty przy podstawie mają razem $180^\circ - 36^\circ = 144^\circ$, więc każdy ma $144^\circ : 2 = 72^\circ$.'
  - question: 'Dlaczego w konstrukcji trójkąta o danych bokach $a, b, c$ punkt przecięcia dwóch łuków cyrkla wyznacza szukany trzeci wierzchołek?'
    options:
      - text: 'Bo leży jednocześnie w zadanej odległości od punktu $A$ oraz w zadanej odległości od punktu $B$.'
        correct: true
      - text: 'Bo cyrkiel zawsze odmierza kąty równe $60^\circ$.'
        feedback: 'Kąt $60^\circ$ powstaje tylko wtedy, gdy wszystkie trzy boki są równe (trójkąt równoboczny).'
      - text: 'Bo łuki zawsze przecinają się dokładnie nad środkiem odcinka $AB$.'
        feedback: 'Nad środkiem odcinka $AB$ łuki przecinają się tylko wtedy, gdy oba promienie są równe (trójkąt równoramienny).'
      - text: 'Bo cyrkiel gwarantuje powstanie kąta prostego.'
        feedback: 'Kąt prosty powstaje tylko dla szczególnych trójek długości (np. $3, 4, 5$).'
    explanation: 'Pierwszy łuk to zbiór punktów oddalonych od $A$ o $b$, a drugi to zbiór punktów oddalonych od $B$ o $c$ – ich punkt wspólny spełnia oba warunki naraz.'
  - question: 'Czy istnieje trójkąt, który ma jednocześnie dwa kąty rozwarte?'
    options:
      - text: 'Nie, ponieważ już suma dwóch kątów rozwartych przekracza $180^\circ$.'
        correct: true
      - text: 'Tak, o ile boki są bardzo długie.'
        feedback: 'Długość boków nie zmienia sumy kątów – w każdym trójkącie suma kątów wynosi dokładnie $180^\circ$.'
      - text: 'Tak, jeśli trójkąt jest równoramienny.'
        feedback: 'Każdy kąt rozwarty ma ponad $90^\circ$, więc dwa takie kąty dałyby ponad $180^\circ$, a na trzeci nic by nie zostało!'
      - text: 'Tak, ale tylko wtedy, gdy trzeci kąt jest prosty.'
        feedback: 'Wtedy suma przekroczyłaby aż $270^\circ$!'
    explanation: 'Skoro każdy kąt rozwarty ma więcej niż $90^\circ$, suma dwóch kątów rozwartych jest większa od $180^\circ$, co jest niemożliwe w trójkącie.'
```

## Podsumowanie

- Każdy trójkąt klasyfikujemy podwójnie: ze względu na **boki** (różnoboczny, równoramienny, równoboczny) oraz na **kąty** (ostrokątny, prostokątny, rozwartokątny).
- **Nierówność trójkąta:** trójkąt zbudujesz tylko wtedy, gdy suma dwóch krótszych boków jest **ostro większa** od najdłuższego ($a + b > c$).
- Konstrukcję trójkąta o danych bokach wykonujemy linijką (podstawa) i **cyrklem** (dwa łuki o promieniach równych pozostałym bokom wyznaczają trzeci wierzchołek).
- Suma kątów w każdym trójkącie to **$180^\circ$**; w równobocznym każdy kąt ma $60^\circ$, a w równoramiennym **kąty przy podstawie są równe**.
