---
title: "Sprawdzian: kąty, figury i współrzędne"
kind: sprawdzian
requirements: ["kl4-6.4.4", "kl4-6.4.6", "kl4-6.4.8", "kl4-6.4.11", "kl4-6.4.12", "kl4-6.4.16", "kl4-6.4.17"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz samodzielnie wszystkie umiejętności z rozdziału „Kąty, trójkąty, czworokąty, koło i współrzędne”,'
  - 'rozwiążesz 8 zadań testowych oraz 3 zadania otwarte z pełnym zapisem obliczeń i uzasadnień,'
  - 'zdiagnozujesz swoje mocne strony i ewentualne zagadnienia do szybkiej powtórki.'
keywords: [sprawdzian, geometria płaska, kąty, trójkąty, czworokąty, osie symetrii, koło i okrąg, układ współrzędnych, samoocena]
---

## Jak pracować ze sprawdzianem?

Ten próbny sprawdzian obejmuje cały Rozdział 5: **Kąty, trójkąty, czworokąty, koło i współrzędne**.

- Przygotuj czystą kartkę w kratkę, ołówek, linijkę i cyrkiel – odręczny szkic często w kilka sekund ujawnia rozwiązanie zadania geometrycznego!
- Zaplanuj około **35–40 minut** spokojnej, samodzielnej pracy bez podglądania notatek.
- Najpierw rozwiąż **8 pytań testowych w Części I** (po 1 punkcie, łącznie 8 punktów), a następnie **3 zadania otwarte w Części II** (łącznie 10 punktów). Dopiero na końcu odsłoń rozwiązania i podlicz punkty!

## Część I – test (8 zadań)

Wybierz poprawną odpowiedź. Zwróć uwagę, że w **zadaniu 8** należy zaznaczyć więcej niż jedną odpowiedź!

```quiz
title: 'Sprawdzian z geometrii płaskiej i współrzędnych – część testowa (8 zadań)'
questions:
  - question: 'Zadanie 1. Dwie proste równoległe $a$ i $b$ przecięto trzecią prostą $c$. Jeden z powstałych kątów ma miarę $64^\circ$. Jaką miarę ma kąt przyległy do jego kąta odpowiadającego?'
    options:
      - text: '$116^\circ$'
        correct: true
      - text: '$64^\circ$'
        feedback: 'Kąt odpowiadający ma $64^\circ$, ale pytanie dotyczy kąta PRZYLEGŁEGO do niego ($180^\circ - 64^\circ$)!'
      - text: '$126^\circ$'
        feedback: 'Sprawdź odejmowanie: $180^\circ - 64^\circ = 116^\circ$, bo $116 + 64 = 180$.'
      - text: '$26^\circ$'
        feedback: 'Kąty przyległe dają razem $180^\circ$, nie $90^\circ$.'
    explanation: 'Przy $a \parallel b$ kąt odpowiadający ma $64^\circ$, a kąt do niego przyległy wynosi $180^\circ - 64^\circ = 116^\circ$.'
  - question: 'Zadanie 2. Z których trzech odcinków NIE da się zbudować trójkąta?'
    options:
      - text: '$4\ \text{cm},\ 5\ \text{cm},\ 9\ \text{cm}$'
        correct: true
      - text: '$3\ \text{cm},\ 4\ \text{cm},\ 5\ \text{cm}$'
        feedback: 'Tu $3 + 4 = 7 > 5$ – powstaje słynny trójkąt prostokątny!'
      - text: '$5\ \text{cm},\ 5\ \text{cm},\ 8\ \text{cm}$'
        feedback: 'Tu $5 + 5 = 10 > 8$ – powstaje trójkąt równoramienny.'
      - text: '$6\ \text{cm},\ 7\ \text{cm},\ 12\ \text{cm}$'
        feedback: 'Tu $6 + 7 = 13 > 12$ – nierówność trójkąta jest spełniona.'
    explanation: 'Dla boków $4, 5, 9$ zachodzi $4 + 5 = 9$ (suma dwóch krótszych nie jest ostro większa od najdłuższego), więc trójkąt nie powstanie.'
  - question: 'Zadanie 3. W trójkącie równoramiennym kąt między ramionami ma miarę $52^\circ$. Jaką miarę ma każdy z kątów przy podstawie?'
    options:
      - text: '$64^\circ$'
        correct: true
      - text: '$76^\circ$'
        feedback: 'Gdyby kąty przy podstawie miały po $76^\circ$, to kąt między ramionami miałby $180^\circ - 152^\circ = 28^\circ$, a nie $52^\circ$.'
      - text: '$128^\circ$'
        feedback: '$128^\circ$ to suma OBU kątów przy podstawie – podziel jeszcze przez $2$!'
      - text: '$52^\circ$'
        feedback: 'Kąty przy podstawie są równe sobie, a nie kątowi między ramionami.'
    explanation: |
      Najpierw obliczamy sumę obu kątów przy podstawie:

      $$
      180^\circ - 52^\circ = 128^\circ
      $$

      Ponieważ kąty przy podstawie są równe, dzielimy przez $2$:

      $$
      128^\circ : 2 = 64^\circ
      $$
  - question: 'Zadanie 4. W trapezie równoramiennym kąt rozwarty przy krótszej podstawie ma $118^\circ$. Jaką miarę ma kąt ostry przy dłuższej podstawie?'
    options:
      - text: '$62^\circ$'
        correct: true
      - text: '$72^\circ$'
        feedback: 'Sprawdź odejmowanie: $180^\circ - 118^\circ = 62^\circ$ (bo $118 + 62 = 180$).'
      - text: '$118^\circ$'
        feedback: 'Przy krótszej podstawie leżą oba kąty rozwarte po $118^\circ$, ale przy dłuższej podstawie leżą kąty ostre!'
      - text: '$59^\circ$'
        feedback: 'Kąty przy jednym ramieniu trapezu sumują się do $180^\circ$, więc odejmujemy od $180^\circ$, a nie dzielimy przez $2$.'
    explanation: 'Kąt przy górnej i kąt przy dolnej podstawie przy tym samym ramieniu dają $180^\circ$: $180^\circ - 118^\circ = 62^\circ$.'
  - question: 'Zadanie 5. Która z poniższych figur ma dokładnie ZERO osi symetrii?'
    options:
      - text: 'Równoległobok o bokach $6\ \text{cm}$ i $4\ \text{cm}$ oraz kącie $50^\circ$'
        correct: true
      - text: 'Prostokąt o bokach $6\ \text{cm}$ i $4\ \text{cm}$'
        feedback: 'Prostokąt ma $2$ osie symetrii przechodzące przez środki przeciwległych boków.'
      - text: 'Romb o boku $5\ \text{cm}$ i kącie $50^\circ$'
        feedback: 'Romb ma $2$ osie symetrii wzdłuż swoich przekątnych.'
      - text: 'Trapez równoramienny o podstawach $4\ \text{cm}$ i $8\ \text{cm}$'
        feedback: 'Trapez równoramienny ma $1$ oś symetrii przechodzącą przez środki obu podstaw.'
    explanation: 'Ogólny równoległobok (niebędący prostokątem ani rombem) nie ma żadnej osi symetrii.'
  - question: 'Zadanie 6. Okrąg i koło mają wspólny środek $S$ oraz średnicę $14\ \text{cm}$. Punkt $A$ leży w odległości $6\ \text{cm}$ od $S$, a punkt $B$ w odległości $7\ \text{cm}$ od $S$. Które zdanie jest prawdziwe?'
    options:
      - text: 'Punkt $A$ należy tylko do koła, a punkt $B$ należy zarówno do okręgu, jak i do koła.'
        correct: true
      - text: 'Oba punkty należą tylko do koła i żaden nie należy do okręgu.'
        feedback: 'Pamiętaj, że $14\ \text{cm}$ to ŚREDNICA! Promień wynosi $7\ \text{cm}$, więc punkt $B$ leży dokładnie na okręgu!'
      - text: 'Oba punkty należą do okręgu.'
        feedback: 'Punkt $A$ leży w odległości $6\ \text{cm} < 7\ \text{cm}$, czyli wewnątrz koła, a nie na brzegu.'
      - text: 'Punkt $B$ należy tylko do okręgu, a nie należy do koła.'
        feedback: 'Brzeg należy również do koła – każdy punkt okręgu należy także do koła.'
    explanation: |
      Najpierw wyznaczamy promień koła i okręgu (połowę średnicy):

      $$
      r = 14 : 2 = 7\ \text{cm}
      $$

      Ponieważ $6 < 7$, punkt $A$ należy tylko do koła; ponieważ $7 = 7$, punkt $B$ leży na brzegu, więc należy i do okręgu, i do koła.
  - question: 'Zadanie 7. Gdzie w układzie współrzędnych leżą punkty $P = (-5, 3)$ oraz $Q = (0, -4)$?'
    options:
      - text: 'Punkt $P$ leży w II ćwiartce, a punkt $Q$ na osi $Y$ (nie należy do żadnej ćwiartki).'
        correct: true
      - text: 'Punkt $P$ leży w IV ćwiartce, a punkt $Q$ na osi $X$.'
        feedback: 'Pamiętaj kolejność $(x, y)$: dla $P$ mamy $x = -5 < 0$ i $y = 3 > 0$, czyli II ćwiartka, a dla $Q$ mamy $x = 0$, więc leży na osi $Y$!'
      - text: 'Punkt $P$ leży w II ćwiartce, a punkt $Q$ w III ćwiartce.'
        feedback: 'Punkty leżące na osiach ($x = 0$ lub $y = 0$) nie należą do żadnej ćwiartki!'
      - text: 'Punkt $P$ leży w III ćwiartce, a punkt $Q$ na osi $Y$.'
        feedback: 'W punkcie $P$ druga współrzędna ($3$) jest dodatnia – to lewa górna, czyli II ćwiartka.'
    explanation: 'Punkt $P = (-5, 3)$ ma znaki $(-, +)$ – II ćwiartka. Punkt $Q = (0, -4)$ ma $x = 0$ – leży na pionowej osi $Y$.'
  - question: 'Zadanie 8. Dane są trzy punkty: $A = (-3, 2)$, $B = (5, 2)$, $C = (5, -4)$. Zaznacz WSZYSTKIE zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Odcinek $AB$ jest poziomy i ma długość $8$ jednostek.'
        correct: true
      - text: 'Odcinek $BC$ jest pionowy i ma długość $6$ jednostek.'
        correct: true
      - text: 'Punkt $C$ leży w III ćwiartce układu współrzędnych.'
        feedback: 'Dla punktu $C = (5, -4)$ mamy $x > 0$ i $y < 0$, czyli znaki $(+, -)$ – to IV ćwiartka, a nie III!'
      - text: 'Aby $ABCD$ był prostokątem, wierzchołek $D$ musi mieć współrzędne $(-3, -4)$.'
        correct: true
    explanation: |
      Obliczamy długości boków $AB$ i $BC$ (odejmowanie liczby ujemnej zamieniamy na dodawanie):

      $$
      AB = 5 - (-3) = 8
      $$

      $$
      BC = 2 - (-4) = 6
      $$

      Punkt $C = (5, -4)$ ma znaki $(+, -)$, więc leży w IV ćwiartce. Czwarty wierzchołek prostokąta ma $x = -3$ (jak $A$) i $y = -4$ (jak $C$), czyli $D = (-3, -4)$.
```

## Część II – zadania otwarte (10 punktów)

Rozwiąż zadania starannie na kartce, wykonując pomocnicze szkice i pełne obliczenia. Następnie odsłoń wzorcowe rozwiązania i policz swoje punkty.

```reveal
title: 'Zadanie otwarte 1 – kąty w równoległoboku (3 punkty)'
prompt: 'W równoległoboku $ABCD$ kąt rozwarty jest o $40^\circ$ większy od kąta ostrego. Oblicz miary wszystkich czterech kątów tego równoległoboku i wykonaj sprawdzenie.'
hint: 'W równoległoboku dwa sąsiednie kąty dają razem $180^\circ$. Zapisz równanie $\alpha + (\alpha + 40^\circ) = 180^\circ$.'
idea: 'W równoległoboku kąty przy jednym boku dają razem $180^\circ$, a kąty przeciwległe są równe – wystarczy więc znaleźć dwa kąty. Oznaczamy kąt ostry przez $\alpha$; rozwarty to $\alpha + 40^\circ$. Z tego układamy równanie i rozwiązujemy je metodą równowagi.'
steps:
  - text: 'Kąty przy jednym boku dają razem $180^\circ$:'
    eq: '\alpha + (\alpha + 40^\circ) = 180^\circ'
    op: 'Łączymy $\alpha + \alpha = 2\alpha$'
    why: 'Przed nawiasem stoi plus, więc nawias można opuścić. Dwa jednakowe kąty $\alpha$ to razem $2\alpha$.'
  - eq: '2\alpha + 40^\circ = 180^\circ'
    op: 'Odejmujemy $40^\circ$ od obu stron ($\mid -40^\circ$)'
    why: 'Jak na wadze: zdejmujemy po $40^\circ$ z obu stron – zostaje samo $2\alpha$.'
  - eq: '2\alpha = 140^\circ'
    op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
    why: 'Dwa jednakowe kąty mają razem $140^\circ$, więc jeden ma połowę.'
  - eq: '\alpha = 70^\circ'
    op: 'Kąt rozwarty jest o $40^\circ$ większy'
  - eq: '70^\circ + 40^\circ = 110^\circ'
    note: 'Sprawdzenie: $70^\circ + 110^\circ + 70^\circ + 110^\circ = 360^\circ$ oraz $110^\circ - 70^\circ = 40^\circ$.'
final: '70^\circ,\ 110^\circ,\ 70^\circ,\ 110^\circ'
result: 'Przeciwległe kąty równoległoboku są równe, dlatego jego cztery kąty wynoszą **$70^\circ$, $110^\circ$, $70^\circ$, $110^\circ$**.'
answer: '**Punktacja (3 pkt):** 1 pkt za ułożenie równania, 1 pkt za kąt ostry, 1 pkt za kąt rozwarty i sprawdzenie.'
```

```reveal
title: 'Zadanie otwarte 2 – przecinające się okręgi i nierówność trójkąta (3 punkty)'
prompt: 'Narysowano dwa okręgi o środkach $A$ i $B$ oraz promieniach $r_1 = 4\ \text{cm}$ i $r_2 = 6\ \text{cm}$. Środki $A$ i $B$ są oddalone od siebie o $8\ \text{cm}$, a okręgi przecinają się w punkcie $C$. a) Oblicz obwód trójkąta $ABC$ i określ jego rodzaj ze względu na boki. b) Czy te dwa okręgi mogłyby się przeciąć, gdyby odległość między ich środkami wynosiła $12\ \text{cm}$? Uzasadnij odpowiedź.'
hint: 'Punkt $C$ leży na pierwszym okręgu (więc $AC = r_1$) oraz na drugim okręgu (więc $BC = r_2$). W podpunkcie b sprawdź sumę promieni!'
idea: 'Każdy punkt okręgu leży w odległości promienia od środka. Trójkąt istnieje tylko wtedy, gdy suma dwóch krótszych boków jest większa od najdłuższego (nierówność trójkąta).'
parts:
  - label: 'a) Obwód i rodzaj trójkąta (2 pkt)'
    idea: '$C$ leży na obu okręgach, więc $AC = r_1 = 4\ \text{cm}$ i $BC = r_2 = 6\ \text{cm}$, a z treści $AB = 8\ \text{cm}$.'
    steps:
      - text: 'Nierówność trójkąta – czy taki trójkąt istnieje?'
        eq: '4 + 6 = 10 > 8'
        note: 'Suma dwóch krótszych boków jest większa od najdłuższego, więc trójkąt istnieje.'
        op: 'Dodajemy długości wszystkich trzech boków'
        why: 'Obwód to długość całego brzegu figury, czyli suma długości wszystkich boków.'
      - eq: '4\ \text{cm} + 6\ \text{cm} + 8\ \text{cm} = 18\ \text{cm}'
        note: 'Wszystkie trzy boki mają różne długości, więc trójkąt $ABC$ jest **różnoboczny**.'
    final: '\text{obwód } 18\ \text{cm, trójkąt różnoboczny}'
  - label: 'b) Odległość środków $12\ \text{cm}$ (1 pkt)'
    idea: 'Gdyby okręgi się przecięły, punkt wspólny tworzyłby ze środkami trójkąt o bokach $4\ \text{cm}$, $6\ \text{cm}$ i $12\ \text{cm}$. Sprawdzamy nierówność trójkąta: suma promieni musi być większa od odległości środków.'
    steps:
      - eq: '4\ \text{cm} + 6\ \text{cm} = 10\ \text{cm} < 12\ \text{cm}'
        note: 'Nierówność trójkąta nie byłaby spełniona – między okręgami zostałaby przerwa o szerokości $2\ \text{cm}$.'
    final: '\text{nie – okręgi nie mogłyby się przeciąć}'
```

```reveal
title: 'Zadanie otwarte 3 – prostokąt w układzie współrzędnych (4 punkty)'
prompt: 'Dane są trzy wierzchołki prostokąta $KLMN$: $K = (-4, -3)$, $L = (2, -3)$, $M = (2, 5)$. a) Podaj współrzędne czwartego wierzchołka $N$ oraz wskaż, w której ćwiartce leży każdy z czterech wierzchołków. b) Oblicz długości boków $KL$ i $LM$ oraz obwód prostokąta $KLMN$.'
hint: 'Punkt $N$ ma taką samą współrzędną $x$ jak punkt $K$ oraz taką samą współrzędną $y$ jak punkt $M$. Pamiętaj, że oba boki przechodzą przez zero!'
parts:
  - label: 'a) Wierzchołek $N$ i ćwiartki (2 pkt)'
    idea: 'Boki prostokąta $KLMN$ są poziome albo pionowe. $N$ leży nad $K$ (ta sama współrzędna $x = -4$) i na wysokości $M$ (ta sama współrzędna $y = 5$). Ćwiartkę rozpoznajemy po znakach współrzędnych: I – obie dodatnie, II – $x$ ujemne, III – obie ujemne, IV – $y$ ujemne.'
    steps:
      - eq: 'N = (-4, 5)'
        note: 'Ćwiartki: $K = (-4, -3)$ – **III ćwiartka**, $L = (2, -3)$ – **IV ćwiartka**, $M = (2, 5)$ – **I ćwiartka**, $N = (-4, 5)$ – **II ćwiartka**.'
    final: 'N = (-4, 5)'
  - label: 'b) Boki i obwód (2 pkt)'
    idea: 'Długość odcinka poziomego to różnica współrzędnych $x$ (większa minus mniejsza), a pionowego – różnica współrzędnych $y$. Obwód prostokąta to $2 \cdot (a + b)$.'
    steps:
      - text: '$KL$ jest poziomy (wspólne $y = -3$):'
        eq: 'KL = 2 - (-4)'
        op: 'Odejmowanie liczby ujemnej zamieniamy na dodawanie'
        why: 'Odcinek przechodzi przez oś $Y$: od $-4$ do zera są $4$ jednostki, a od zera do $2$ jeszcze $2$. Te odległości się dodają.'
      - eq: 'KL = 2 + 4 = 6'
        op: 'Teraz bok pionowy $LM$ (wspólne $x = 2$)'
      - eq: 'LM = 5 - (-3)'
        op: 'Znów odejmowanie liczby ujemnej zamieniamy na dodawanie'
        why: 'Odcinek $LM$ przecina oś $X$: od $-3$ do zera są $3$ jednostki, a od zera do $5$ jeszcze $5$.'
      - eq: 'LM = 5 + 3 = 8'
        op: 'Obwód: $2 \cdot (a + b)$'
        why: 'Prostokąt ma dwie pary równych boków – dwa po $6$ i dwa po $8$ – więc sumę sąsiednich boków bierzemy dwa razy. Najpierw nawias, potem mnożenie.'
      - eq: '2 \cdot (6 + 8) = 2 \cdot 14 = 28'
    final: 'KL = 6,\ LM = 8,\ \text{obwód} = 28'
answer: '**Punktacja (4 pkt):** a) 1 pkt za współrzędne $N$, 1 pkt za ćwiartki; b) 1 pkt za długości obu boków, 1 pkt za obwód.'
```

## Samoocena – jak poszło?

Zsumuj punkty z Części I (maksymalnie $8\ \text{pkt}$) oraz z Części II (maksymalnie $10\ \text{pkt}$). Razem do zdobycia jest **$18\ \text{punktów}$**.

| Twój wynik | Ocena gotowości | Co zrobić dalej? |
| :--- | :--- | :--- |
| 16–18 pkt | Znakomicie! | Geometria płaska i układ współrzędnych są świetnie opanowane – możesz spokojnie podejść do sprawdzianu w szkole. |
| 12–15 pkt | Bardzo dobrze! | Większość umiejętności działa bez zarzutu; przejrzyj tylko zadania z drobnymi potknięciami. |
| 8–11 pkt | Solidna baza | Wróć do wybranych tematów z tabeli poniżej i przerób po dwa zadania z każdego z nich. |
| poniżej 8 pkt | Warto jeszcze poćwiczyć | Przejdź spokojnie przez mapę i fiszki w lekcji powtórkowej, rysując każdą sytuację na kartce w kratkę. |

### Co warto powtórzyć?

| Jeśli trudność sprawiło… | Wróć do lekcji | Na co zwrócić uwagę? |
| :--- | :--- | :--- |
| zadanie 1 | Kąty przyległe, wierzchołkowe, odpowiadające i naprzemianległe | Kąty przyległe ($180^\circ$), wierzchołkowe oraz litery F i Z przy $a \parallel b$ |
| zadanie 2, 3 lub otwarte 2 | Trójkąty: konstrukcja cyrklem, nierówność trójkąta i kąty | Warunek $a + b > c$, konstrukcja łukami cyrkla i kąty w trójkącie równoramiennym |
| zadanie 4, 5 lub otwarte 1 | Czworokąty, suma ich kątów i osie symetrii | Kąty przy ramieniu trapezu ($180^\circ$), suma $360^\circ$ i liczba osi symetrii ($0$ dla ogólnego równoległoboku!) |
| zadanie 6 lub otwarte 2 | Koło i okrąg: promień, średnica i cięciwa | Różnica między kołem a okręgiem oraz pamiętanie o dzieleniu średnicy przez $2$ ($r = \frac{d}{2}$) |
| zadanie 7, 8 lub otwarte 3 | Układ współrzędnych: cztery ćwiartki i odległości | Kolejność $(x, y)$, punkty na osiach poza ćwiartkami oraz odcinki przechodzące przez zero |

Świetna robota! Wytrwały trening z rysunkami pomocniczymi to najlepszy sposób na piątkę z geometrii.
