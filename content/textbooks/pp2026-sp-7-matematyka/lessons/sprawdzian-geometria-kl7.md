---
title: 'Sprawdzian: geometria płaska w klasie VII'
requirements: ["kl7-8.3.1", "kl7-8.3.2", "kl7-8.3.3", "kl7-8.3.6", "kl7-8.3.10", "kl7-8.3.11"]
minutes: 45
status: szkic
goals:
  - 'samodzielnie sprawdzisz opanowanie własności symetralnej i dwusiecznej, symetrii osiowej i środkowej, cech przystawania, wielokątów foremnych oraz pól w układzie współrzędnych,'
  - 'zapiszesz pełne uzasadnienie geometryczne w zadaniach otwartych,'
  - 'ocenisz swoją gotowość i wskażesz tematy wymagające ewentualnego powtórzenia.'
keywords: [sprawdzian z geometrii, symetralna, dwusieczna, symetria osiowa, symetria środkowa, przystawanie trójkątów, wielokąty foremne, układ współrzędnych]
---

## Zanim zaczniesz sprawdzian

```callout
kind: wskazowka
title: 'Zasady pracy ze sprawdzianem'
text: |-
  Przygotuj kartkę w kratkę, ołówek, linijkę i cyrkiel. Zarezerwuj sobie **45 minut** samodzielnej pracy.
  - **Część 1** zawiera 9 pytań zamkniętych z całego rozdziału.
  - **Część 2** to 4 zadania otwarte (w tym krótki dowód i zadanie w układzie współrzędnych) – najpierw rozwiąż je na kartce, a potem porównaj z rozwiązaniem wzorcowym.
```

## Część 1 – zadania zamknięte

```quiz
title: 'Sprawdzian: geometria płaska w klasie VII (zadania 1–9)'
questions:
  - question: 'Zadanie 1. Punkt $P$ leży na symetralnej odcinka $AB$. Wiadomo, że $|PA| = 7\ \text{cm}$ oraz $|AB| = 6\ \text{cm}$. Ile wynosi obwód trójkąta $ABP$?'
    options:
      - text: '$20\ \text{cm}$'
        correct: true
      - text: '$19\ \text{cm}$'
        feedback: 'Skoro $P$ leży na symetralnej odcinka $AB$, to $|PB| = |PA| = 7\ \text{cm}$, więc obwód to $7 + 7 + 6 = 20\ \text{cm}$.'
      - text: '$13\ \text{cm}$'
      - text: '$21\ \text{cm}$'
    explanation: 'Z własności symetralnej $|PB| = |PA| = 7\ \text{cm}$, więc obwód trójkąta $ABP$ wynosi $7 + 7 + 6 = 20\ \text{cm}$.'
  - question: 'Zadanie 2. Dwa kąty przyległe mają miary $52^\circ$ i $128^\circ$. Jaki kąt tworzą ich dwusieczne?'
    options:
      - text: '$90^\circ$'
        correct: true
      - text: '$76^\circ$'
        feedback: 'Połówki kątów to $26^\circ$ oraz $64^\circ$, więc ich suma wynosi $26^\circ + 64^\circ = 90^\circ$.'
      - text: '$64^\circ$'
      - text: '$104^\circ$'
    explanation: 'Dwusieczne dwóch kątów przyległych zawsze tworzą kąt prosty: $26^\circ + 64^\circ = 90^\circ$.'
  - question: 'Zadanie 3. Która z poniższych figur ma środek symetrii, ale NIE MA żadnej osi symetrii?'
    options:
      - text: 'Równoległobok o bokach $5\ \text{cm}$ i $8\ \text{cm}$ oraz kącie ostrym $60^\circ$'
        correct: true
      - text: 'Trapez równoramienny o podstawach $4\ \text{cm}$ i $10\ \text{cm}$'
        feedback: 'Trapez równoramienny ma $1$ oś symetrii, ale nie ma środka symetrii!'
      - text: 'Romb o boku $5\ \text{cm}$ i kącie $60^\circ$'
        feedback: 'Romb ma środek symetrii, ale ma też $2$ osie symetrii (przekątne).'
      - text: 'Pięciokąt foremny'
    explanation: 'Ogólny równoległobok (niebędący prostokątem ani rombem) nie ma żadnej osi symetrii, ale ma środek symetrii w przecięciu przekątnych.'
  - question: 'Zadanie 4. Punkt $A^\prime$ jest symetryczny do punktu $A(-6, 2)$ względem początku układu współrzędnych $(0, 0)$. Współrzędne punktu $A^\prime$ to:'
    options:
      - text: '$(6, -2)$'
        correct: true
      - text: '$(6, 2)$'
        feedback: 'To odbicie względem osi $OY$, a nie symetria środkowa względem $(0, 0)$.'
      - text: '$(-6, -2)$'
        feedback: 'To odbicie względem osi $OX$.'
      - text: '$(2, -6)$'
    explanation: 'Symetria środkowa względem $(0, 0)$ zmienia znaki obu współrzędnych: $(-6, 2) \mapsto (6, -2)$.'
  - question: 'Zadanie 5. Trójkąt $ABC$ ma boki $6\ \text{cm}$ i $9\ \text{cm}$ oraz kąt $110^\circ$ między nimi. Który z poniższych trójkątów jest na pewno przystający do $\triangle ABC$?'
    options:
      - text: 'Trójkąt o bokach $9\ \text{cm}$ i $6\ \text{cm}$ oraz kącie $110^\circ$ między nimi'
        correct: true
      - text: 'Trójkąt o bokach $6\ \text{cm}$ i $9\ \text{cm}$ oraz kącie $110^\circ$ naprzeciw boku $6\ \text{cm}$'
        feedback: 'W trójkącie naprzeciw najdłuższego boku leży największy kąt – kąt $110^\circ$ w ogóle nie może leżeć naprzeciw krótszego boku $6\ \text{cm}$!'
      - text: 'Trójkąt o kątach $110^\circ, 40^\circ, 30^\circ$'
        feedback: 'Same kąty (KKK) nie gwarantują przystawania.'
      - text: 'Trójkąt o boku $9\ \text{cm}$ i kącie $110^\circ$'
    explanation: 'Z cechy BKB dwa boki ($6\ \text{cm}$ i $9\ \text{cm}$) oraz kąt między nimi ($110^\circ$) jednoznacznie wyznaczają trójkąt przystający.'
  - question: 'Zadanie 6. Jaką miarę ma kąt wewnętrzny ośmiokąta foremnego?'
    options:
      - text: '$135^\circ$'
        correct: true
      - text: '$120^\circ$'
        feedback: '$120^\circ$ to kąt sześciokąta foremnego.'
      - text: '$140^\circ$'
        feedback: '$140^\circ$ to kąt dziewięciokąta foremnego.'
      - text: '$45^\circ$'
        feedback: '$45^\circ$ to kąt zewnętrzny ośmiokąta foremnego ($360^\circ : 8$). Kąt wewnętrzny to $180^\circ - 45^\circ = 135^\circ$!'
    explanation: |
      Dla ośmiokąta foremnego ($n = 8$) najwygodniej najpierw policzyć kąt zewnętrzny:

      $$
      360^\circ : 8 = 45^\circ
      $$

      Następnie odejmujemy go od kąta półpełnego $180^\circ$:

      $$
      180^\circ - 45^\circ = 135^\circ
      $$
  - question: 'Zadanie 7. Pewien wielokąt foremny ma kąt wewnętrzny o mierze $120^\circ$. Ile osi symetrii ma ten wielokąt?'
    options:
      - text: '$6$'
        correct: true
      - text: '$3$'
        feedback: 'Kąt $120^\circ$ ma sześciokąt foremny ($n = 6$), a nie trójkąt!'
      - text: '$12$'
      - text: '$4$'
    explanation: |
      Obliczamy miarę kąta zewnętrznego tego wielokąta:

      $$
      180^\circ - 120^\circ = 60^\circ
      $$

      Dzielimy $360^\circ$ przez kąt zewnętrzny, aby poznać liczbę boków $n$:

      $$
      n = 360^\circ : 60^\circ = 6
      $$

      Jest to sześciokąt foremny, który ma dokładnie $6$ osi symetrii.
  - question: 'Zadanie 8. W układzie współrzędnych dany jest trapez $A(-3, 0)$, $B(5, 0)$, $C(2, 4)$, $D(-2, 4)$. Ile wynosi jego pole?'
    options:
      - text: '$24$'
        correct: true
      - text: '$48$'
        feedback: 'Pamiętaj o podzieleniu przez $2$ we wzorze na pole trapezu: $P = \frac{(a + b) \cdot h}{2}$!'
      - text: '$20$'
      - text: '$16$'
    explanation: |
      Odczytujemy ze współrzędnych długości podstaw i wysokość:

      $$
      a = 5 - (-3) = 8, \quad b = 2 - (-2) = 4, \quad h = 4 - 0 = 4
      $$

      Podstawiamy do wzoru na pole trapezu:

      $$
      P = \frac{(8 + 4) \cdot 4}{2} = \frac{48}{2}
      $$

      $$
      P = 24
      $$
  - question: 'Zadanie 9. Ile wynosi pole skośnego trójkąta o wierzchołkach $A(0, 0)$, $B(6, 1)$, $C(2, 4)$?'
    options:
      - text: '$11$'
        correct: true
      - text: '$13$'
        feedback: '$13$ to suma pól trzech narożnych trójkątów prostokątnych ($3 + 6 + 4 = 13$). Odejmij ją od pola prostokąta $6 \cdot 4 = 24$!'
      - text: '$12$'
      - text: '$10$'
    explanation: |
      Prostokąt otaczający ma wymiary $6 \times 4$, czyli jego pole wynosi:

      $$
      P_{\text{prost}} = 6 \cdot 4 = 24
      $$

      Obliczamy pola trzech narożnych trójkątów prostokątnych:

      $$
      P_1 = \frac{6 \cdot 1}{2} = 3, \quad P_2 = \frac{4 \cdot 3}{2} = 6, \quad P_3 = \frac{2 \cdot 4}{2} = 4
      $$

      Odejmujemy sumę narożników od pola prostokąta:

      $$
      P_{\triangle ABC} = 24 - (3 + 6 + 4) = 11
      $$
```

## Część 2 – zadania otwarte

```reveal
title: 'Zadanie 10 (3 pkt) – własność symetralnej w praktyce'
prompt: 'W trójkącie $ABC$ symetralna boku $AB$ przecina bok $BC$ w punkcie $D$. Wiadomo, że $|BC| = 14\ \text{cm}$ oraz $|AC| = 9\ \text{cm}$. Oblicz obwód trójkąta $ACD$.'
hint: 'Ponieważ punkt $D$ leży na symetralnej odcinka $AB$, zachodzi $|DA| = |DB|$. Zastąp $|DA|$ odcinkiem $|DB|$ w obwodzie trójkąta $ACD$!'
steps:
  - label: 'Krok 1 – Własność symetralnej odcinka AB'
    text: 'Punkt $D$ leży na symetralnej odcinka $AB$, więc jest jednakowo oddalony od jego końców:'
    eq: '|DA| = |DB|'
    op: 'Zapisujemy wzór na obwód trójkąta $ACD$'
    why: 'Chcemy powiązać szukany obwód ze znanymi długościami boków $|AC|$ i $|BC|$.'
  - label: 'Krok 2 – Obwód trójkąta ACD'
    eq: '\text{Obw}_{\triangle ACD} = |AC| + |CD| + |DA|'
    op: 'Zastępujemy $|DA|$ równym mu odcinkiem $|DB|$'
    why: 'Skoro $|DA| = |DB|$, możemy podmienić długość odcinka $|DA|$ bez zmiany sumy.'
  - eq: '\text{Obw}_{\triangle ACD} = |AC| + (|CD| + |DB|)'
    op: 'Zauważamy, że $|CD| + |DB| = |BC|$'
    why: 'Punkt $D$ leży na boku $BC$, więc dwa kawałki $CD$ i $DB$ składają się razem na cały bok $BC$.'
  - eq: '\text{Obw}_{\triangle ACD} = |AC| + |BC|'
    op: 'Podstawiamy dane $|AC| = 9\ \text{cm}$ oraz $|BC| = 14\ \text{cm}$'
    why: 'Znamy obie długości z treści zadania, więc możemy od razu dodać.'
  - label: 'Krok 3 – Obliczenie wyniku'
    eq: '\text{Obw}_{\triangle ACD} = 9\ \text{cm} + 14\ \text{cm} = 23\ \text{cm}'
result: 'Obwód trójkąta $ACD$ wynosi **$23\ \text{cm}$** (niezależnie od tego, gdzie dokładnie na boku $BC$ leży punkt $D$!).'
```

```reveal
title: 'Zadanie 11 (4 pkt) – dowód z przystawania i twierdzenie odwrotne'
prompt: 'a) Dwa odcinki $AC$ i $BD$ przecinają się w punkcie $O$, który jest środkiem każdego z nich ($|AO| = |CO|$ oraz $|BO| = |DO|$). Udowodnij, że $|AB| = |CD|$. b) Sformułuj twierdzenie odwrotne do zdania „Jeśli czworokąt jest kwadratem, to ma cztery równe boki” i oceń jego prawdziwość.'
hint: 'W punkcie a) porównaj $\triangle AOB$ i $\triangle COD$, korzystając z kątów wierzchołkowych przy punkcie $O$ (cecha BKB).'
steps:
  - label: 'a) Krok 1 – Porównanie boków i kątów trójkątów AOB oraz COD'
    text: 'W trójkątach $\triangle AOB$ i $\triangle COD$ mamy dwie pary równych boków z treści zadania oraz równe kąty wierzchołkowe między nimi:'
    eq: '|AO| = |CO|, \quad |BO| = |DO|, \quad |\sphericalangle AOB| = |\sphericalangle COD|'
    op: 'Stosujemy cechę przystawania BKB'
    why: 'Dwa boki i kąt zawarty między nimi jednoznacznie wyznaczają trójkąt, więc oba trójkąty są przystające.'
  - label: 'a) Krok 2 – Przystawanie trójkątów'
    eq: '\triangle AOB \cong \triangle COD'
    op: 'Odczytujemy równość trzecich boków'
    why: 'W przystających trójkątach odpowiednie boki leżące naprzeciw równych kątów mają tę samą długość.'
  - label: 'a) Krok 3 – Wniosek dowodu'
    eq: '|AB| = |CD|'
    op: 'Przechodzimy do podpunktu b) – zamieniamy założenie z tezą'
    why: 'Twierdzenie odwrotne tworzymy, zamieniając miejscami część po „jeśli” z częścią po „to”.'
  - label: 'b) Twierdzenie odwrotne i jego ocena'
    text: '„Jeśli czworokąt ma cztery równe boki, to jest kwadratem.” Zdanie jest **FAŁSZYWE** – kontrprzykładem jest dowolny **romb niebędący kwadratem** (np. romb o kącie ostrym $60^\circ$ ma cztery równe boki, ale nie ma kątów prostych).'
result: 'a) Na mocy cechy **BKB** zachodzi $|AB| = |CD|$. b) Twierdzenie odwrotne jest **fałszywe** (kontrprzykład: romb bez kątów prostych).'
```

```reveal
title: 'Zadanie 12 (3 pkt) – kąty w wielokącie foremnym i podział figury'
prompt: 'a) Oblicz miarę kąta wewnętrznego piętnastokąta foremnego ($n = 15$). b) Z prostokąta o bokach $10\ \text{cm}$ i $6\ \text{cm}$ odcięto w dwóch przeciwległych rogach jednakowe trójkąty prostokątne o przyprostokątnych $4\ \text{cm}$ i $3\ \text{cm}$. Oblicz pole pozostałej figury.'
hint: 'W punkcie a) najprościej obliczyć kąt zewnętrzny $360^\circ : 15$ i odjąć go od $180^\circ$.'
steps:
  - label: 'a) Krok 1 – Kąt zewnętrzny piętnastokąta foremnego'
    eq: '360^\circ : 15 = 24^\circ'
    op: 'Odejmujemy kąt zewnętrzny od $180^\circ$'
    why: 'Kąt wewnętrzny i zewnętrzny przy każdym wierzchołku są przyległe, więc dają razem $180^\circ$.'
  - label: 'a) Krok 2 – Kąt wewnętrzny'
    eq: '180^\circ - 24^\circ = 156^\circ'
    note: 'Sprawdzenie wzorem: $\frac{13 \cdot 180^\circ}{15} = 13 \cdot 12^\circ$, czyli $156^\circ$.'
    op: 'Przechodzimy do podpunktu b) – obliczamy pole całego prostokąta'
    why: 'Najwygodniej policzyć pole prostokąta i odjąć od niego pola dwóch odciętych trójkątów.'
  - label: 'b) Krok 1 – Pole prostokąta'
    eq: 'P_{\text{prost}} = 10 \cdot 6 = 60\ \text{cm}^2'
    op: 'Obliczamy pole jednego odciętego trójkąta prostokątnego'
    why: 'Pole trójkąta prostokątnego to połowa iloczynu jego przyprostokątnych.'
  - label: 'b) Krok 2 – Pole jednego i dwóch trójkątów'
    eq: 'P_{\triangle} = \frac{4 \cdot 3}{2} = 6\ \text{cm}^2'
    op: 'Mnożymy pole trójkąta przez $2$ i odejmujemy od pola prostokąta'
    why: 'Odcięto dwa jednakowe trójkąty o łącznym polu $2 \cdot 6 = 12\ \text{cm}^2$.'
  - label: 'b) Krok 3 – Pole pozostałej figury'
    eq: 'P = 60 - 12 = 48\ \text{cm}^2'
result: 'a) Kąt wewnętrzny wynosi **$156^\circ$**, b) pole pozostałej figury wynosi **$48\ \text{cm}^2$**.'
```

```reveal
title: 'Zadanie 13 (4 pkt) – czworokąt w układzie współrzędnych'
prompt: 'W układzie współrzędnych zaznaczono wierzchołki czworokąta $A(-2, 0)$, $B(2, -3)$, $C(4, 2)$ i $D(0, 4)$. Oblicz pole tego czworokąta metodą prostokąta otaczającego.'
hint: 'Prostokąt otaczający rozciąga się od $x = -2$ do $x = 4$ (szerokość $6$) oraz od $y = -3$ do $y = 4$ (wysokość $7$). W czterech narożnikach prostokąta powstają dokładnie cztery trójkąty prostokątne!'
steps:
  - label: 'Krok 1 – Wymiary i pole prostokąta otaczającego'
    text: 'Szerokość wynosi $4 - (-2) = 6$, a wysokość $4 - (-3) = 7$:'
    eq: 'P_{\text{prost}} = 6 \cdot 7 = 42'
    op: 'Obliczamy pola czterech narożnych trójkątów prostokątnych'
    why: 'Czworokąt $ABCD$ powstaje przez odcięcie od prostokąta czterech trójkątów prostokątnych w jego rogach.'
  - label: 'Krok 2 – Dolne dwa trójkąty narożne'
    text: 'Dolny lewy ma przyprostokątne $3$ i $4$, a dolny prawy $2$ i $5$:'
    eq: 'P_1 = \frac{3 \cdot 4}{2} = 6, \quad P_2 = \frac{2 \cdot 5}{2} = 5'
    op: 'Obliczamy pola dwóch górnych trójkątów narożnych'
    why: 'Oba górne trójkąty (przy $C$ i $D$ oraz przy $D$ i $A$) mają przyprostokątne długości $2$ i $4$.'
  - label: 'Krok 3 – Górne dwa trójkąty narożne'
    eq: 'P_3 = \frac{2 \cdot 4}{2} = 4, \quad P_4 = \frac{2 \cdot 4}{2} = 4'
    op: 'Sumujemy pola czterech narożników i odejmujemy od pola prostokąta'
    why: 'Suma czterech trójkątów to $6 + 5 + 4 + 4 = 19$.'
  - label: 'Krok 4 – Pole czworokąta ABCD'
    eq: 'P_{ABCD} = 42 - (6 + 5 + 4 + 4)'
    op: 'Wykonujemy odejmowanie $42 - 19$'
    why: 'Otrzymujemy dokładne pole czworokąta w jednostkach kwadratowych.'
  - eq: 'P_{ABCD} = 42 - 19 = 23'
result: 'Pole czworokąta $ABCD$ wynosi **$23$** jednostki kwadratowe.'
```

## Podsumowanie i samoocena

Policz swoje punkty: część 1 to maksymalnie $9$ pkt, część 2 to maksymalnie $14$ pkt – razem **$23$ punkty**.

- **20–23 pkt:** Znakomicie! Geometria płaska klasy VII nie ma przed Tobą tajemnic.
- **15–19 pkt:** Solidny poziom – przejrzyj dokładnie tylko zadania, w których zabrakło uzasadnienia lub wkradł się błąd rachunkowy.
- **Poniżej 15 pkt:** Wróć do wybranych lekcji z rozdziału (zwłaszcza cech przystawania, wielokątów foremnych lub prostokąta otaczającego) i powtórz zadania z podpowiedziami.
