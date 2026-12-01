---
title: 'Sprawdzian: geometria płaska w klasie VII'
requirements: ["kl7-8.XV.1", "kl7-8.XV.3", "kl7-8.XV.4", "kl7-8.VIII.4", "kl7-8.IX.1", "kl7-8.X.3"]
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
idea: 'Każdy punkt symetralnej odcinka leży tak samo daleko od obu jego końców. Dzięki temu w obwodzie trójkąta $ACD$ podmienimy nieznany odcinek $DA$ na równy mu $DB$ – a $CD$ i $DB$ złożą się w cały bok $BC$.'
steps:
  - eq: '\text{Obw}_{\triangle ACD} = |AC| + |CD| + |DA|'
    op: 'Zastępujemy $|DA|$ równym mu odcinkiem $|DB|$'
    why: 'Punkt $D$ leży na symetralnej odcinka $AB$ – osi symetrii tego odcinka – więc jest tak samo daleko od $A$ jak od $B$: $|DA| = |DB|$. Podmiana na równą długość nie zmienia sumy.'
  - eq: '\text{Obw}_{\triangle ACD} = |AC| + (|CD| + |DB|)'
    op: 'Łączymy: $|CD| + |DB| = |BC|$'
    why: 'Punkt $D$ leży na boku $BC$, więc odcinki $CD$ i $DB$ składają się razem na cały bok $BC$.'
  - eq: '\text{Obw}_{\triangle ACD} = |AC| + |BC|'
    op: 'Podstawiamy $|AC| = 9\ \text{cm}$ oraz $|BC| = 14\ \text{cm}$'
  - eq: '\text{Obw}_{\triangle ACD} = 9\ \text{cm} + 14\ \text{cm} = 23\ \text{cm}'
final: '\text{Obw}_{\triangle ACD} = 23\ \text{cm}'
result: 'Obwód trójkąta $ACD$ wynosi **$23\ \text{cm}$** (niezależnie od tego, gdzie dokładnie na boku $BC$ leży punkt $D$!).'
```

```reveal
title: 'Zadanie 11 (4 pkt) – dowód z przystawania i twierdzenie odwrotne'
prompt: 'a) Dwa odcinki $AC$ i $BD$ przecinają się w punkcie $O$, który jest środkiem każdego z nich ($|AO| = |CO|$ oraz $|BO| = |DO|$). Udowodnij, że $|AB| = |CD|$. b) Sformułuj twierdzenie odwrotne do zdania „Jeśli czworokąt jest kwadratem, to ma cztery równe boki” i oceń jego prawdziwość.'
hint: 'W punkcie a) porównaj $\triangle AOB$ i $\triangle COD$, korzystając z kątów wierzchołkowych przy punkcie $O$ (cecha BKB).'
parts:
  - label: 'a) dowód'
    task: '|AB| = |CD|'
    idea: 'Porównujemy trójkąty $AOB$ i $COD$. Jeśli są przystające – czyli jeden można dokładnie nałożyć na drugi – to ich trzecie boki $AB$ i $CD$ też są równe.'
    steps:
      - text: 'Dwie pary równych boków daje treść zadania, a kąty przy $O$ są wierzchołkowe:'
        eq: '|AO| = |CO|, \quad |BO| = |DO|, \quad |\sphericalangle AOB| = |\sphericalangle COD|'
        op: 'Stosujemy cechę przystawania bok–kąt–bok (BKB)'
        why: 'Kąty wierzchołkowe są równe, bo każdy z nich dopełnia ten sam kąt do $180^\circ$. Dwa boki i kąt między nimi wyznaczają trójkąt jednoznacznie – trzeci bok może je połączyć tylko w jeden sposób.'
      - eq: '\triangle AOB \cong \triangle COD'
        op: 'Odczytujemy równość trzecich boków'
        why: 'W trójkątach przystających odpowiednie boki są równe: $AB$ leży naprzeciw kąta $AOB$, a $CD$ naprzeciw równego mu kąta $COD$.'
      - eq: '|AB| = |CD|'
    final: '|AB| = |CD|'
  - label: 'b) twierdzenie odwrotne'
    idea: 'Twierdzenie odwrotne powstaje przez zamianę miejscami założenia (części po „jeśli”) i tezy (części po „to”). Żeby wykazać, że zdanie jest fałszywe, wystarczy jeden kontrprzykład.'
    steps:
      - text: '„Jeśli czworokąt ma cztery równe boki, to jest kwadratem.” Zdanie jest **FAŁSZYWE** – kontrprzykładem jest dowolny **romb niebędący kwadratem** (np. romb o kącie ostrym $60^\circ$ ma cztery równe boki, ale nie ma kątów prostych).'
    final: '\text{twierdzenie odwrotne jest fałszywe}'
```

```reveal
title: 'Zadanie 12 (3 pkt) – kąty w wielokącie foremnym i podział figury'
prompt: 'a) Oblicz miarę kąta wewnętrznego piętnastokąta foremnego ($n = 15$). b) Z prostokąta o bokach $10\ \text{cm}$ i $6\ \text{cm}$ odcięto w dwóch przeciwległych rogach jednakowe trójkąty prostokątne o przyprostokątnych $4\ \text{cm}$ i $3\ \text{cm}$. Oblicz pole pozostałej figury.'
hint: 'W punkcie a) najprościej obliczyć kąt zewnętrzny $360^\circ : 15$ i odjąć go od $180^\circ$.'
parts:
  - label: 'a) kąt wewnętrzny piętnastokąta foremnego'
    idea: 'Idąc wzdłuż boków wielokąta, w każdym wierzchołku skręcamy o kąt zewnętrzny, a po obejściu całości obracamy się o pełny kąt $360^\circ$. W wielokącie foremnym wszystkie te skręty są równe.'
    steps:
      - eq: '360^\circ : 15 = 24^\circ'
        op: 'Odejmujemy kąt zewnętrzny od $180^\circ$'
        why: 'Kąt wewnętrzny i zewnętrzny przy jednym wierzchołku są przyległe – razem tworzą kąt półpełny $180^\circ$.'
      - eq: '180^\circ - 24^\circ = 156^\circ'
        note: 'Sprawdzenie wzorem: $\frac{13 \cdot 180^\circ}{15} = 13 \cdot 12^\circ$, czyli $156^\circ$.'
    final: '\text{kąt wewnętrzny} = 156^\circ'
  - label: 'b) pole figury po odcięciu rogów'
    idea: 'Pole pozostałej figury to pole prostokąta minus pola dwóch odciętych trójkątów. Trójkąt prostokątny to połowa prostokąta zbudowanego na jego przyprostokątnych – stąd jego pole $\frac{a \cdot b}{2}$.'
    steps:
      - eq: 'P_{\text{prost}} = 10 \cdot 6 = 60\ \text{cm}^2'
      - eq: 'P_{\triangle} = \frac{4 \cdot 3}{2} = 6\ \text{cm}^2'
        op: 'Odejmujemy od prostokąta dwa takie trójkąty'
        why: 'Odcięto dwa jednakowe trójkąty – razem $2 \cdot 6 = 12\ \text{cm}^2$.'
      - eq: 'P = 60 - 12 = 48\ \text{cm}^2'
    final: 'P = 48\ \text{cm}^2'
```

```reveal
title: 'Zadanie 13 (4 pkt) – czworokąt w układzie współrzędnych'
prompt: 'W układzie współrzędnych zaznaczono wierzchołki czworokąta $A(-2, 0)$, $B(2, -3)$, $C(4, 2)$ i $D(0, 4)$. Oblicz pole tego czworokąta metodą prostokąta otaczającego.'
hint: 'Prostokąt otaczający rozciąga się od $x = -2$ do $x = 4$ (szerokość $6$) oraz od $y = -3$ do $y = 4$ (wysokość $7$). W czterech narożnikach prostokąta powstają dokładnie cztery trójkąty prostokątne!'
idea: 'Boki czworokąta są skośne, więc otaczamy go prostokątem o bokach wzdłuż osi. Prostokąt składa się z czworokąta $ABCD$ i czterech narożnych trójkątów prostokątnych, których pola łatwo policzyć ze wzoru $\frac{a \cdot b}{2}$. Pole $ABCD$ to pole prostokąta minus narożniki.'
steps:
  - text: 'Szerokość wynosi $4 - (-2) = 6$, a wysokość $4 - (-3) = 7$:'
    eq: 'P_{\text{prost}} = 6 \cdot 7 = 42'
  - text: 'Dolne narożniki: lewy ma przyprostokątne $3$ i $4$, prawy – $2$ i $5$:'
    eq: 'P_1 = \frac{3 \cdot 4}{2} = 6, \quad P_2 = \frac{2 \cdot 5}{2} = 5'
  - text: 'Górne narożniki (przy $C$ i $D$ oraz przy $D$ i $A$) mają przyprostokątne $2$ i $4$:'
    eq: 'P_3 = \frac{2 \cdot 4}{2} = 4, \quad P_4 = \frac{2 \cdot 4}{2} = 4'
    op: 'Odejmujemy pola czterech narożników od pola prostokąta'
    why: 'Po wycięciu czterech narożników z prostokąta zostaje dokładnie czworokąt $ABCD$.'
  - eq: 'P_{ABCD} = 42 - (6 + 5 + 4 + 4) = 42 - 19 = 23'
final: 'P_{ABCD} = 23'
result: 'Pole czworokąta $ABCD$ wynosi **$23$** jednostki kwadratowe.'
```

## Podsumowanie i samoocena

Policz swoje punkty: część 1 to maksymalnie $9$ pkt, część 2 to maksymalnie $14$ pkt – razem **$23$ punkty**.

- **20–23 pkt:** Znakomicie! Geometria płaska klasy VII nie ma przed Tobą tajemnic.
- **15–19 pkt:** Solidny poziom – przejrzyj dokładnie tylko zadania, w których zabrakło uzasadnienia lub wkradł się błąd rachunkowy.
- **Poniżej 15 pkt:** Wróć do wybranych lekcji z rozdziału (zwłaszcza cech przystawania, wielokątów foremnych lub prostokąta otaczającego) i powtórz zadania z podpowiedziami.
