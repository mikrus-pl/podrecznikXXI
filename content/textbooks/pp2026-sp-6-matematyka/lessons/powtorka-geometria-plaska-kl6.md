---
title: "Powtórka: kąty, wielokąty, symetria i układ współrzędnych"
kind: powtorka
requirements: ["kl4-6.4.4", "kl4-6.4.6", "kl4-6.4.8", "kl4-6.4.10", "kl4-6.4.11", "kl4-6.4.12", "kl4-6.4.16", "kl4-6.4.17"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie własności kątów, trójkątów, czworokątów, koła, osi symetrii i układu współrzędnych,'
  - 'połączysz kilka działów geometrii w jednym zadaniu i wyłapiesz najczęstsze pułapki przed sprawdzianem,'
  - 'sprawdzisz swoją gotowość w przekrojowym zestawie zadań i quizie.'
keywords: [powtórka, kąty, trójkąty, nierówność trójkąta, czworokąty, osie symetrii, koło i okrąg, układ współrzędnych]
---

## Mapa rozdziału – pięć filarów geometrii płaskiej

W tym rozdziale udało się zbudować cały warsztat geometry – od kątów bez kątomierza aż po mapę z czterema ćwiartkami. Przejrzyj wszystkie pięć filarów w jednym miejscu!

```steps
title: 'Pięć kroków przez rozdział o geometrii płaskiej i współrzędnych'
steps:
  - icon: '✂️'
    title: '1. Kąty przy prostych'
    text: 'Kąty przyległe dają razem **$180^\circ$**, a wierzchołkowe są równe. Przy prostych równoległych ($a \parallel b$) **kąty odpowiadające** (litera F) i **naprzemianległe** (litera Z) są równe. Kąt wypukły i wklęsły dają razem $360^\circ$.'
  - icon: '🔺'
    title: '2. Trójkąty i konstrukcja'
    text: 'Trójkąt istnieje, gdy suma dwóch krótszych boków jest ostro większa od najdłuższego ($a + b > c$). Konstruujemy go linijką i dwoma łukami cyrkla. Suma kątów to **$180^\circ$**, a w równoramiennym kąty przy podstawie są równe.'
  - icon: '🔷'
    title: '3. Czworokąty i osie symetrii'
    text: 'Suma kątów to **$360^\circ$**, a kąty przy ramieniu trapezu dają **$180^\circ$**. Osie symetrii: ogólny równoległobok – **$0$**, trapez równoramienny – **$1$**, prostokąt – **$2$** (przez środki boków!), romb – **$2$** (przekątne), kwadrat – **$4$**.'
  - icon: '⭕'
    title: '4. Koło i okrąg'
    text: 'Okrąg to sam brzeg (odległość $= r$), koło to brzeg z wnętrzem (odległość $\le r$). Średnica jest najdłuższą cięciwą: **$d = 2r$**. Rysując cyrklem, zawsze odmierzamy **promień**!'
  - icon: '🗺️'
    title: '5. Układ współrzędnych'
    text: 'Kolejność **$(x, y)$** (poziomo, potem pionowo). Ćwiartki I–IV mają znaki $(+,+)$, $(-,+)$, $(-,-)$, $(+,-)$, a punkty z zerem leżą na osiach (poza ćwiartkami). Długość odcinka poziomego lub pionowego to **większa minus mniejsza** współrzędna.'
done: 'Wszystkie pięć filarów na miejscu – czas na fiszki i zadania!'
```

```scene
model: matematyka/katy-przy-rownoleglych
title: Kąty przy prostych – przypomnij i sprawdź
caption: Najpierw przypomnij sobie pary kątów, potem rozwiąż zagadkę. Odpowiedź pojawia się dopiero w następnym kroku.
height: 450
controls:
  - { id: kat, label: Kąt siecznej, type: slider, min: 35, max: 145, step: 1, value: 50, unit: "°" }
  - { id: rownolegle, label: Proste równoległe, type: toggle, value: true }
steps:
  - title: 'Przypomnij: przyległe'
    text: 'Kąty obok siebie przy jednym skrzyżowaniu dają razem $180^\circ$.'
    state: { kat: 50, para: przylegle, wybrany: 1, rownolegle: true, zagadka: false }
  - title: 'Przypomnij: litera Z'
    text: 'Przy $a \parallel b$ kąty naprzemianległe (litera Z) i odpowiadające (litera F) są równe.'
    state: { kat: 50, para: naprzemianlegle, wybrany: 3, rownolegle: true, zagadka: false }
  - title: 'Sprawdź: jeden kąt dany'
    text: 'Proste są równoległe, a jeden kąt ma $130^\circ$. Ile mają cztery kąty przy **dolnym** skrzyżowaniu? Policz, zanim przejdziesz dalej.'
    state: { kat: 50, zagadka: true, znany: 2, odkryj: 0, rownolegle: true }
  - title: Odpowiedź
    text: 'Dolne skrzyżowanie to kopia górnego: dwa kąty po $130^\circ$ i dwa po $180^\circ - 130^\circ = 50^\circ$.'
    state: { kat: 50, zagadka: true, znany: 2, odkryj: 3, rownolegle: true }
  - title: 'Sprawdź: proste nierównoległe'
    text: 'Tor $b$ się odchylił. Górne skrzyżowanie już znasz. Czy da się teraz przenieść te miary na dolne skrzyżowanie?'
    state: { kat: 50, zagadka: true, znany: 2, odkryj: 2, rownolegle: false }
  - title: Odpowiedź
    text: 'Nie! Równość kątów odpowiadających i naprzemianległych działa **tylko** przy prostych równoległych.'
    state: { kat: 50, zagadka: true, znany: 2, odkryj: 3, rownolegle: false }
parts:
  - id: katy
    name: Kąty przy skrzyżowaniach
    text: Zielony kąt jest znany, znaki zapytania to kąty do policzenia.
  - id: prosta-b
    name: Prosta b
    text: Gdy jest różowa, proste nie są równoległe.
  - id: odczyt
    name: Rachunek
    text: Odpowiedź pojawia się w kolejnym kroku.
```

```scene
model: matematyka/kolo-cieciwa-srednica
title: Promień, średnica, cięciwa – przypomnij i sprawdź
caption: Przeciągaj końce cięciwy po okręgu. W kroku z pytaniem miarka jest schowana.
height: 460
controls:
  - id: figura
    label: Figura
    type: choice
    value: okrag
    options:
      - { value: okrag, label: okrąg }
      - { value: kolo, label: koło }
  - { id: cieciwa, label: Cięciwa, type: toggle, value: true }
steps:
  - title: 'Przypomnij: okrąg i koło'
    text: 'Okrąg to sam brzeg, koło to brzeg razem z wnętrzem. Środek należy tylko do koła.'
    state: { r: 4, figura: kolo, promien: true, promienie: false, cieciwa: false, miarka: true, pr: 140 }
  - title: 'Przypomnij: średnica'
    text: 'Średnica to cięciwa przez środek – dwa promienie w jednej linii: $d = 2r$. Żadna cięciwa nie jest od niej dłuższa.'
    state: { r: 4, figura: okrag, promien: false, cieciwa: true, a: 200, b: 20, miarka: true }
  - title: 'Sprawdź: cięciwa 6 cm'
    text: 'Okrąg ma promień $2{,}5\ \text{cm}$. Czy można w nim narysować cięciwę o długości $6\ \text{cm}$? Zastanów się, zanim przejdziesz dalej.'
    state: { r: 2.5, figura: okrag, promien: true, promienie: false, cieciwa: false, miarka: false, pr: 140 }
  - title: Odpowiedź
    text: 'Nie. Najdłuższa cięciwa to średnica: $d = 2 \cdot 2{,}5 = 5\ \text{cm}$, a $6\ \text{cm} > 5\ \text{cm}$.'
    state: { r: 2.5, figura: okrag, promien: false, cieciwa: true, a: 160, b: 340, miarka: true }
parts:
  - id: srodek
    name: Środek S
    text: Należy do koła, ale nie do okręgu.
  - id: promien
    name: Promień
    text: Odcinek od środka do okręgu.
  - id: cieciwa
    name: Cięciwa AB
    text: Odcinek łączący dwa punkty okręgu – przeciągaj jego końce.
  - id: srednica
    name: Średnica
    text: Najdłuższa cięciwa, d = 2r.
  - id: miarka
    name: Miarka
    text: Średnica i cięciwa w tej samej skali.
```

## Fiszki na szybką powtórkę pułapek

```flashcards
title: 'Osiem największych pułapek Rozdziału 5'
cards:
  - { front: 'Kiedy kąty odpowiadające i naprzemianległe są równe?', back: 'Wyłącznie wtedy, gdy dwie przecięte proste są równoległe ($a \parallel b$)!' }
  - { front: 'Czy z odcinków $4\ \text{cm},\ 6\ \text{cm},\ 10\ \text{cm}$ da się zbudować trójkąt?', back: 'Nie! Ponieważ $4 + 6 = 10$ (nie jest ostro większe), odcinki położą się całkiem płasko.' }
  - { front: 'Ile rozwiązań ma zadanie: „kąt trójkąta równoramiennego ma $65^\circ$”, a ile dla kąta $100^\circ$?', back: 'Dla $65^\circ$ aż dwa: $(65^\circ, 65^\circ, 50^\circ)$ lub $(65^\circ, 57{,}5^\circ, 57{,}5^\circ)$. Dla $100^\circ$ tylko jedno: $(100^\circ, 40^\circ, 40^\circ)$.' }
  - { front: 'Ile osi symetrii mają: równoległobok ogólny, prostokąt, romb i kwadrat?', back: 'Kolejno: $0$, $2$ (przez środki boków), $2$ (przekątne) i $4$.' }
  - { front: 'Czy środek $S$ należy do okręgu o środku $S$ i promieniu $5\ \text{cm}$?', back: 'Nie – środek należy wyłącznie do KOŁA, bo jego odległość od $S$ wynosi $0 < 5\ \text{cm}$.' }
  - { front: 'Na ile rozstawić cyrkiel, gdy średnica okręgu to $11\ \text{cm}$?', back: 'Na promień $r = 11 : 2 = 5{,}5\ \text{cm}$.' }
  - { front: 'Do której ćwiartki należy punkt $(0, -5)$?', back: 'Do ŻADNEJ! Leży na pionowej osi $Y$.' }
  - { front: 'Ile wynosi odległość między $(-4, 3)$ a $(6, 3)$ oraz między $(-4, 3)$ a $(-9, 3)$?', back: 'Pierwsza: $6 - (-4) = 10$ (przez zero). Druga: $(-4) - (-9) = 5$ (po tej samej stronie zera).' }
```

## Szybkie skojarzenia

```match
title: 'Połącz zadanie z właściwą odpowiedzią'
pairs:
  - { left: 'kąt naprzemianległy do $72^\circ$ przy $a \parallel b$', right: '$72^\circ$' }
  - { left: 'kąty przy podstawie trójkąta równoramiennego o kącie górnym $48^\circ$', right: 'po $66^\circ$ każdy' }
  - { left: 'kąt ostry w trapezie prostokątnym o kącie rozwartym $125^\circ$', right: '$55^\circ$' }
  - { left: 'liczba osi symetrii ogólnego równoległoboku', right: '$0$ osi symetrii' }
  - { left: 'rozstaw cyrkla do okręgu o średnicy $9\ \text{cm}$', right: '$4{,}5\ \text{cm}$' }
  - { left: 'długość odcinka od $(-6, 2)$ do $(4, 2)$', right: '$10$ jednostek' }
```

## Zadania przekrojowe przed sprawdzianem

```reveal
title: 'Zadanie 1 – kąty przy prostych równoległych i w trójkącie'
prompt: 'Dwie proste równoległe $a$ i $b$ przecięto dwoma odcinkami tak, że powstał trójkąt o jednym boku na prostej $a$ i przeciwległym wierzchołku na prostej $b$. Dwa kąty tego trójkąta przy podstawie na prostej $a$ są kątami naprzemianległymi do kątów $54^\circ$ i $68^\circ$ leżących przy prostej $b$. Oblicz wszystkie trzy kąty tego trójkąta i określ jego rodzaj ze względu na kąty.'
hint: 'Skoro $a \parallel b$, kąty naprzemianległe są równe! Trzeci kąt policz z sumy kątów w trójkącie ($180^\circ$).'
steps:
  - label: 'Krok 1 – Dwa kąty przy podstawie (kąty naprzemianległe)'
    text: 'Ponieważ proste $a$ i $b$ są równoległe ($a \parallel b$), kąty naprzemianległe mają równe miary.'
    eq: '\alpha = 54^\circ, \qquad \beta = 68^\circ'
    op: 'Dodajemy oba znane kąty trójkąta'
    why: 'Aby wyznaczyć trzeci kąt, musimy wiedzieć, ile stopni zajmują już dwa pierwsze.'
  - label: 'Krok 2 – Suma dwóch znanych kątów'
    eq: '54^\circ + 68^\circ = 122^\circ'
    op: 'Odejmujemy tę sumę od $180^\circ$'
    why: 'Suma miar wszystkich trzech kątów w każdym trójkącie wynosi dokładnie $180^\circ$.'
  - label: 'Krok 3 – Miara trzeciego kąta'
    eq: '\gamma = 180^\circ - 122^\circ = 58^\circ'
    note: 'Wszystkie trzy kąty ($54^\circ$, $68^\circ$, $58^\circ$) są mniejsze od $90^\circ$.'
result: 'Kąty trójkąta mają miary **$54^\circ$, $68^\circ$ i $58^\circ$**, więc jest to trójkąt **ostrokątny** (i różnoboczny).'
```

```reveal
title: 'Zadanie 2 – trapez równoramienny i osie symetrii'
prompt: 'W trapezie równoramiennym $ABCD$ kąt przy dłuższej podstawie jest równy $62^\circ$. a) Oblicz miary pozostałych kątów tego trapezu. b) Ile osi symetrii ma ten trapez i którędy ona przechodzi? c) Czy ten trapez jest równoległobokiem?'
hint: 'W trapezie równoramiennym kąty przy tej samej podstawie są równe, a przy jednym ramieniu dają $180^\circ$.'
steps:
  - label: 'Podpunkt a) – Kąty przy dłuższej podstawie'
    text: 'W trapezie równoramiennym oba kąty przy tej samej podstawie są równe.'
    eq: '\alpha = 62^\circ, \qquad \beta = 62^\circ'
    op: 'Odejmujemy $62^\circ$ od $180^\circ$, aby wyznaczyć kąt przy krótszej podstawie'
    why: 'W każdym trapezie dwa kąty leżące przy jednym ramieniu dają razem $180^\circ$.'
  - label: 'Podpunkt a) – Kąty przy krótszej podstawie'
    eq: '\gamma = \delta = 180^\circ - 62^\circ = 118^\circ'
    note: 'Sprawdzenie sumy kątów czworokąta: $62^\circ + 62^\circ + 118^\circ + 118^\circ = 360^\circ$.'
  - label: 'Podpunkt b) – Oś symetrii'
    text: 'Trapez równoramienny ma dokładnie **$1$ oś symetrii** – jest nią prosta przechodząca przez środki obu równoległych podstaw.'
  - label: 'Podpunkt c) – Czy jest równoległobokiem?'
    text: '**Nie**, ponieważ ma jedną podstawę dłuższą, a drugą krótszą, więc jego ramiona nie są równoległe. Gdyby był równoległobokiem o równych kątach przy podstawie, musiałby być prostokątem z kątami $90^\circ$.'
result: 'Pozostałe kąty trapezu to **$62^\circ$, $118^\circ$ i $118^\circ$**, trapez ma **$1$ oś symetrii** i **nie** jest równoległobokiem.'
```

```reveal
title: 'Zadanie 3 – dwa okręgi i trójkąt'
prompt: 'Narysowano dwa okręgi: pierwszy o środku $A$ i promieniu $r_1 = 3\ \text{cm}$ oraz drugi o środku $B$ i średnicy $d_2 = 10\ \text{cm}$. Odległość między środkami $A$ i $B$ wynosi $6\ \text{cm}$. Okręgi przecięły się w punkcie $C$. a) Podaj długości wszystkich trzech boków trójkąta $ABC$. b) Sprawdź nierówność trójkąta i oblicz obwód trójkąta $ABC$.'
hint: 'Uwaga: dla drugiego okręgu podano ŚREDNICĘ $d_2 = 10\ \text{cm}$! Punkt $C$ leży na obu okręgach, więc jego odległości od $A$ i $B$ to promienie $r_1$ i $r_2$.'
steps:
  - label: 'Podpunkt a) – Wyznaczenie promienia drugiego okręgu'
    eq: 'r_2 = 10 : 2 = 5\ \text{cm}'
    op: 'Odczytujemy długości wszystkich trzech boków trójkąta $ABC$'
    why: 'Punkt $C$ leży na obu okręgach, więc $|AC| = r_1$ oraz $|BC| = r_2$, a odcinek $AB$ łączy środki.'
  - label: 'Podpunkt a) – Długości boków trójkąta $ABC$'
    eq: 'AC = 3\ \text{cm}, \qquad BC = 5\ \text{cm}, \qquad AB = 6\ \text{cm}'
  - label: 'Podpunkt b) – Sprawdzenie nierówności trójkąta'
    eq: '3 + 5 = 8 > 6'
    op: 'Dodajemy długości wszystkich trzech boków'
    why: 'Suma dwóch krótszych boków jest ostro większa od najdłuższego, więc trójkąt istnieje.'
  - label: 'Podpunkt b) – Obwód trójkąta $ABC$'
    eq: 'Obw = 3 + 5 + 6 = 14\ \text{cm}'
result: 'Boki trójkąta mają długości **$3\ \text{cm}$, $5\ \text{cm}$ i $6\ \text{cm}$**, nierówność trójkąta jest spełniona, a obwód wynosi **$14\ \text{cm}$**.'
```

```reveal
title: 'Zadanie 4 – prostokąt przez cztery ćwiartki'
prompt: 'Dane są trzy wierzchołki prostokąta $ABCD$: $A = (-5, 3)$, $B = (2, 3)$, $C = (2, -4)$. a) Wyznacz współrzędne punktu $D$ i wskaż ćwiartkę dla każdego wierzchołka. b) Oblicz długości boków $AB$ i $BC$ oraz obwód prostokąta.'
hint: 'Wierzchołek $D$ leży pionowo pod $A$ (ma $x = -5$) i poziomo na lewo od $C$ (ma $y = -4$).'
steps:
  - label: 'Podpunkt a) – Współrzędne punktu $D$ i ćwiartki'
    text: 'Punkt $D$ ma pierwszą współrzędną jak $A$ ($x = -5$) oraz drugą jak $C$ ($y = -4$). Ćwiartki: $A$ – II $(-, +)$, $B$ – I $(+, +)$, $C$ – IV $(+, -)$, $D$ – III $(-, -)$.'
    eq: 'D = (-5, -4)'
  - label: 'Podpunkt b) – Długość poziomego boku $AB$'
    eq: 'AB = 2 - (-5)'
    op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie'
    why: 'Odcinek $AB$ jest poziomy ($y = 3$) i przechodzi przez oś $Y$ od $-5$ do $2$, a dwa minusy obok siebie dają plus.'
  - eq: 'AB = 2 + 5 = 7'
    op: 'Obliczamy długość pionowego boku $BC$ (większa współrzędna $y$ minus mniejsza)'
    why: 'Odcinek $BC$ jest pionowy ($x = 2$) i przechodzi przez oś $X$ od $-4$ do $3$.'
  - label: 'Podpunkt b) – Długość pionowego boku $BC$'
    eq: 'BC = 3 - (-4)'
    op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie'
    why: 'Odjęcie $-4$ to dodanie $4$.'
  - eq: 'BC = 3 + 4 = 7'
    note: 'Oba boki są równe, więc ten prostokąt jest nawet kwadratem!'
    op: 'Obliczamy obwód ($4 \cdot 7$)'
    why: 'Wszystkie cztery boki mają długość $7$ jednostek.'
  - label: 'Podpunkt b) – Obwód prostokąta'
    eq: 'Obw = 4 \cdot 7 = 28'
result: 'Punkt **$D = (-5, -4)$**, oba boki mają długość **$7$ jednostek** (to kwadrat), a obwód wynosi **$28$ jednostek**.'
```

## Sprawdź się

```quiz
title: 'Quiz powtórkowy z geometrii płaskiej i współrzędnych'
questions:
  - question: 'Dwa kąty przy przecięciu prostych równoległych $a \parallel b$ przez prostą $c$ są przyległe. Jeśli jeden z nich ma $143^\circ$, to jaką miarę ma kąt naprzemianległy do drugiego z nich?'
    options:
      - text: '$37^\circ$'
        correct: true
      - text: '$143^\circ$'
        feedback: 'Drugi kąt (przyległy do $143^\circ$) ma $180^\circ - 143^\circ = 37^\circ$, a jego kąt naprzemianległy jest mu równy!'
      - text: '$47^\circ$'
        feedback: 'Sprawdź odejmowanie: $180^\circ - 143^\circ = 37^\circ$, nie $47^\circ$.'
      - text: '$53^\circ$'
        feedback: 'Kąty przyległe dają $180^\circ$, więc $180^\circ - 143^\circ = 37^\circ$.'
    explanation: |
      Kąt przyległy do $143^\circ$ obliczamy z sumy $180^\circ$:

      $$
      180^\circ - 143^\circ = 37^\circ
      $$

      Przy prostych równoległych $a \parallel b$ kąt naprzemianległy do niego ma dokładnie tę samą miarę: $37^\circ$.
  - question: 'Z których trzech odcinków MOŻNA zbudować trójkąt?'
    options:
      - text: '$6\ \text{cm},\ 7\ \text{cm},\ 12\ \text{cm}$'
        correct: true
      - text: '$5\ \text{cm},\ 6\ \text{cm},\ 11\ \text{cm}$'
        feedback: 'Tu $5 + 6 = 11$ – suma dwóch krótszych nie jest ostro większa od najdłuższego!'
      - text: '$2\ \text{cm},\ 4\ \text{cm},\ 7\ \text{cm}$'
        feedback: 'Tu $2 + 4 = 6 < 7$ – patyki się nie dosięgną.'
      - text: '$3\ \text{cm},\ 3\ \text{cm},\ 6\ \text{cm}$'
        feedback: 'Tu $3 + 3 = 6$ – odcinki położą się na jednej prostej.'
    explanation: 'Dla $6, 7, 12$ mamy $6 + 7 = 13 > 12$, więc nierówność trójkąta jest spełniona.'
  - question: 'W rombie jeden kąt ma $112^\circ$. Ile ma kąt sąsiedni i ile osi symetrii ma ten romb?'
    options:
      - text: 'Kąt sąsiedni: $68^\circ$; liczba osi symetrii: $2$'
        correct: true
      - text: 'Kąt sąsiedni: $68^\circ$; liczba osi symetrii: $4$'
        feedback: 'Cztery osie symetrii ma tylko kwadrat (z kątami $90^\circ$)! Romb z kątem $112^\circ$ ma dokładnie $2$ osie (przekątne).'
      - text: 'Kąt sąsiedni: $112^\circ$; liczba osi symetrii: $2$'
        feedback: 'Równe są kąty PRZECIWLEGŁE; kąty sąsiednie w rombie dają razem $180^\circ$.'
      - text: 'Kąt sąsiedni: $78^\circ$; liczba osi symetrii: $0$'
        feedback: 'Sprawdź odejmowanie ($180^\circ - 112^\circ = 68^\circ$) oraz pamiętaj, że przekątne rombu są jego dwiema osiami symetrii!'
    explanation: 'Sąsiedni kąt w rombie to $180^\circ - 112^\circ = 68^\circ$. Niekwadratowy romb ma $2$ osie symetrii (przekątne).'
  - question: 'Okrąg ma środek $S$ i średnicę $10\ \text{cm}$. Który z poniższych punktów leży NA OKRĘGU?'
    options:
      - text: 'Punkt $B$ oddalony od $S$ o $5\ \text{cm}$'
        correct: true
      - text: 'Punkt $A$ oddalony od $S$ o $10\ \text{cm}$'
        feedback: '$10\ \text{cm}$ to ŚREDNICA, więc promień ma $5\ \text{cm}$ – punkt w odległości $10\ \text{cm}$ leży daleko poza okręgiem!'
      - text: 'Punkt $C$ oddalony od $S$ o $3\ \text{cm}$'
        feedback: 'Punkt w odległości $3\ \text{cm}$ leży wewnątrz koła, nie na okręgu.'
      - text: 'Sam środek $S$'
        feedback: 'Środek leży wewnątrz koła (odległość $0$), a nie na okręgu.'
    explanation: 'Promień wynosi $r = 10 : 2 = 5\ \text{cm}$, więc na okręgu leżą dokładnie punkty oddalone od $S$ o $5\ \text{cm}$.'
  - question: 'Który punkt leży w IV ćwiartce układu współrzędnych?'
    options:
      - text: '$(6, -2)$'
        correct: true
      - text: '$(-6, 2)$'
        feedback: 'Znaki $(-, +)$ oznaczają II ćwiartkę (lewa górna).'
      - text: '$(-6, -2)$'
        feedback: 'Znaki $(-, -)$ oznaczają III ćwiartkę (lewa dolna).'
      - text: '$(6, 0)$'
        feedback: 'Punkt z $y = 0$ leży na osi $X$ i nie należy do żadnej ćwiartki!'
    explanation: 'IV ćwiartka to prawa dolna część płaszczyzny, gdzie $x > 0$ i $y < 0$, czyli $(+, -)$.'
  - question: 'Ile wynosi długość odcinka o końcach $P = (-3, 7)$ i $Q = (-3, -5)$?'
    options:
      - text: '$12$'
        correct: true
      - text: '$2$'
        feedback: 'Odcinek przechodzi przez zero (od $-5$ do $+7$), więc liczymy $7 - (-5) = 12$, a nie $7 - 5$!'
      - text: '$6$'
        feedback: 'Pierwsza współrzędna $x = -3$ nie zmienia się – liczymy zmianę drugiej współrzędnej $y$ od $-5$ do $7$.'
      - text: '$10$'
        feedback: 'Sprawdź dodawanie: $7 + 5 = 12$.'
    explanation: |
      Odcinek jest pionowy ($x = -3$) i przecina oś $X$. Odejmujemy mniejszą współrzędną $y$ od większej:

      $$
      7 - (-5) = 7 + 5
      $$

      $$
      7 + 5 = 12
      $$

      Długość odcinka wynosi $12$ jednostek.
```

## Podsumowanie

- Wszystkie elementy geometrii płaskiej z klasy VI wzajemnie się wspierają: własności prostych równoległych pomagają w trójkątach i trapezach, nierówność trójkąta wiąże się z przecinaniem okręgów, a układ współrzędnych pozwala błyskawicznie mierzyć figury na kracie!
- Przed sprawdzianem rzuć jeszcze raz okiem na liczbę osi symetrii czworokątów i pamiętaj o różnicy między promieniem a średnicą.
- Jeśli czujesz się pewnie, przejdź do próbnego sprawdzianu z Rozdziału 5!
