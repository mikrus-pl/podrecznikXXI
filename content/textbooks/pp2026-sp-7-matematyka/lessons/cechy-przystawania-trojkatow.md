---
title: 'Cechy przystawania trójkątów i pierwsze matematyczne dowody'
requirements: ["kl7-8.3.6", "kl7-8.5.2", "kl7-8.5.2.a", "kl7-8.5.2.b", "kl7-8.5.2.c", "kl7-8.5.3", "kl7-8.5.3.a", "kl7-8.5.3.b"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz trójkąty przystające za pomocą cech BBB, BKB i KBK oraz podasz kontrprzykład pokazujący, dlaczego cecha KKK nie gwarantuje przystawania,'
  - 'zapiszesz krótki, klarowny dowód geometryczny, powołując się tylko na niezbędne argumenty i formułując wniosek,'
  - 'odróżnisz twierdzenie od twierdzenia odwrotnego i ocenisz, czy twierdzenie odwrotne jest prawdziwe,'
  - 'zastosujesz proste, jednokrokowe rozumowanie nie wprost.'
keywords: [figury przystające, cechy przystawania trójkątów, BBB, BKB, KBK, kontrprzykład, dowód matematyczny, twierdzenie odwrotne, dowód nie wprost]
---

## Jak opisać trójkąt przez telefon?

Wyobraź sobie, że masz przed sobą kartonowy trójkąt i dzwonisz do znajomej osoby z innego pokoju. Chcesz, żeby wycięła z papieru **dokładnie identyczny** trójkąt – taki, który po przyłożeniu (być może po obróceniu albo odwróceniu na drugą stronę) całkowicie przykryje Twój trójkąt. Takie identyczne figury nazywamy w geometrii **figurami przystającymi** (zapisujemy $\triangle ABC \cong \triangle DEF$).

Trójkąt ma aż sześć podstawowych wymiarów: $3$ boki i $3$ kąty. Czy przez telefon musisz dyktować wszystkie sześć liczb? Na szczęście nie! Okazuje się, że wystarczą **zaledwie trzy dobrze dobrane informacje** – i o nich mówią **cechy przystawania trójkątów**.

## Trzy cechy przystawania: BBB, BKB i KBK

```scene
model: matematyka/przystawanie-trojkatow
title: Trójkąt dyktowany przez telefon
caption: 'Niebieski trójkąt ABC to wzorzec, zielony DEF budujemy z trzech podanych danych. Obróć go, odbij i nałóż na wzorzec.'
height: 470
params: { cecha: bbb, etap: 0 }
controls:
  - id: cecha
    label: Dane
    type: choice
    options: [{ value: bbb, label: BBB }, { value: bkb, label: BKB }, { value: kbk, label: KBK }]
  - { id: etap, label: Etap budowy, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: obrot, label: Obrót, type: slider, min: 0, max: 180, step: 15, value: 0, unit: "°" }
  - { id: odbij, label: Odwróć na drugą stronę, type: toggle, value: false }
  - { id: naloz, label: Nałóż na wzorzec, type: toggle, value: false }
steps:
  - title: BBB – trzy boki
    text: 'Dyktujemy tylko trzy boki wzorca: $6\text{ cm}$, $5\text{ cm}$ i $4\text{ cm}$. O kątach ani słowa.'
    state: { cecha: bbb, etap: 0, obrot: 0, odbij: false, naloz: false }
  - title: Bok i dwa łuki
    text: 'Odkładamy bok $6\text{ cm}$. Z jego końców kreślimy cyrklem łuki o promieniach $5\text{ cm}$ i $4\text{ cm}$.'
    state: { cecha: bbb, etap: 2, obrot: 0, odbij: false, naloz: false }
  - title: Jedno miejsce na wierzchołek
    text: 'Łuki przecinają się w punkcie $F$. Trzeci wierzchołek nie ma innego miejsca.'
    state: { cecha: bbb, etap: 3, obrot: 0, odbij: false, naloz: false }
  - title: Nakładamy
    text: 'Zbudowany trójkąt można obrócić i odwrócić na drugą stronę – po nałożeniu dokładnie przykrywa wzorzec. Trójkąty są **przystające**.'
    state: { cecha: bbb, etap: 3, obrot: 120, odbij: true, naloz: true }
  - title: BKB – dwa boki i kąt między nimi
    text: 'Bok $6\text{ cm}$, przy jego końcu kąt $70^\circ$ – rysujemy ramię kąta.'
    state: { cecha: bkb, etap: 2, obrot: 0, odbij: false, naloz: false }
  - title: Drugi bok na ramieniu
    text: 'Na ramieniu odmierzamy $5\text{ cm}$. Trzeci bok zamyka się sam – nie mamy już żadnego wyboru.'
    state: { cecha: bkb, etap: 3, obrot: 0, odbij: false, naloz: false }
  - title: KBK – bok i dwa kąty przy nim
    text: 'Bok $6\text{ cm}$, przy jednym końcu kąt $45^\circ$, przy drugim $60^\circ$. Ramiona kątów przecinają się w jednym punkcie.'
    state: { cecha: kbk, etap: 3, obrot: 0, odbij: false, naloz: false }
  - title: Twoja kolej
    text: 'Wybierz dane, obróć lub odbij zbudowany trójkąt i włącz nakładanie. Czy kiedykolwiek nie pasuje?'
    state: { cecha: kbk, etap: 3, obrot: 90, odbij: false, naloz: false }
parts:
  - id: wzorzec
    name: Wzorzec ABC
    text: 'Trójkąt, który opisujemy. Podpisane są tylko te boki i kąty, które dyktujemy.'
  - id: zbudowany
    name: Trójkąt DEF
    text: 'Zbudowany wyłącznie z trzech podanych danych.'
  - id: konstrukcja
    name: Linie pomocnicze
    text: 'Łuki cyrkla (BBB) albo ramiona kątów (BKB, KBK). Wyznaczają trzeci wierzchołek.'
  - id: rachunek
    name: Opis etapu
    text: 'Co właśnie rysujemy i jaki z tego wniosek.'
```

```callout
kind: definicja
title: 'Cechy przystawania trójkątów'
text: |-
  Dwa trójkąty są **przystające** (mają takie same odpowiednie boki, odpowiednie kąty i równe pola), jeśli spełniają choć jedną z trzech cech:
  - **BBB (bok–bok–bok):** wszystkie trzy boki jednego trójkąta są równe odpowiednim trzem bokom drugiego trójkąta.
  - **BKB (bok–kąt–bok):** dwa boki i **kąt zawarty między nimi** w jednym trójkącie są równe dwóm bokom i kątowi między nimi w drugim trójkącie.
  - **KBK (kąt–bok–kąt):** jeden bok i **dwa kąty do niego przyległe** w jednym trójkącie są równe odpowiedniemu bokowi i dwóm przyległym kątom w drugim trójkącie.
```

| cecha | jakie 3 dane wystarczą? | na co uważać? |
|---|---|---|
| **BBB** | $3$ pary równych boków | boki muszą oczywiście spełniać warunek trójkąta |
| **BKB** | $2$ pary równych boków + kąt **między** nimi | jeśli kąt nie leży między tymi bokami (np. układ BBK), cecha nie gwarantuje przystawania! |
| **KBK** | $1$ para równych boków + $2$ kąty przy tym boku | jeśli znasz dwa dowolne kąty trójkąta, trzeci od razu liczysz z $180^\circ$ – więc łatwo dostaniesz kąty przy wybranym boku! |

## Dlaczego KKK nie daje przystawania? Siła kontrprzykładu

Czy trzy równe kąty (**KKK**) wystarczą, żeby dwa trójkąty były przystające?

```scene
model: matematyka/przystawanie-trojkatow
title: Pułapka KKK – same kąty
caption: 'Wzorzec (niebieski) ma bok 3 cm. Budujemy trójkąt o tych samych kątach – długość boku wybierasz suwakiem.'
height: 460
params: { cecha: kkk, alfa: 60, beta: 60, bokmax: 10, etap: 0 }
controls:
  - { id: bok, label: Wybrany bok, type: slider, min: 3, max: 10, step: 1, value: 10, unit: " cm" }
  - { id: etap, label: Etap budowy, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Znamy tylko kąty
    text: 'Dyktujemy: $60^\circ$, $60^\circ$, $60^\circ$. Żadnej długości.'
    state: { etap: 0, bok: 10 }
  - title: Jaki bok odłożyć?
    text: 'Żeby zacząć rysunek, trzeba odłożyć jakiś bok. Kąty nie mówią jaki – wybieramy $10\text{ cm}$.'
    state: { etap: 1, bok: 10 }
  - title: Kąty się zgadzają
    text: 'Wszystkie kąty mają po $60^\circ$, jak we wzorcu. A trójkąt jest dużo większy – wzorzec o boku $3\text{ cm}$ zmieściłby się w nim z zapasem.'
    state: { etap: 3, bok: 10 }
  - title: Kontrprzykład
    text: 'Te same kąty, a trójkąty **nie są przystające**. Jeden taki przykład wystarcza: KKK nie jest cechą przystawania.'
    state: { etap: 3, bok: 6 }
  - title: Twoja kolej
    text: 'Zmieniaj długość boku. Kształt zawsze ten sam, wielkość – jaka chcesz. Tylko przy $3\text{ cm}$ trójkąt pasuje do wzorca.'
    state: { etap: 3, bok: 3 }
parts:
  - id: wzorzec
    name: Wzorzec
    text: 'Trójkąt równoboczny o boku $3\text{ cm}$. Dyktujemy tylko jego kąty.'
  - id: zbudowany
    name: Trójkąt z samych kątów
    text: 'Ma te same kąty, ale bok trzeba było wybrać samemu.'
  - id: rachunek
    name: Porównanie
    text: 'Kąty równe, boki różne – ten sam kształt, inna wielkość.'
```

Aby obalić nieprawdziwe przypuszczenie, nie trzeba długiego wywodu – wystarczy **jeden kontrprzykład**! Spójrz na dwa trójkąty równoboczne:
- pierwszy ma boki długości $3\ \text{cm}$ i kąty $60^\circ, 60^\circ, 60^\circ$,
- drugi ma boki długości $10\ \text{cm}$ i również kąty $60^\circ, 60^\circ, 60^\circ$.

Wszystkie odpowiednie kąty są równe, a mimo to pierwszy trójkąt zmieści się w drugim z ogromnym zapasem – **nie są przystające**! Zatem **KKK nie jest cechą przystawania** (taki układ gwarantuje ten sam kształt, ale nie tę samą wielkość).

## Jak napisać pierwszy, czysty dowód matematyczny?

W klasie VII uczysz się czegoś, co odróżnia matematykę od zgadywania: **dowodzenia**. Dobry dowód jest jak krótka, niepodważalna argumentacja – nie zawiera zbędnych słów, każdy krok wynika z danych lub znanego faktu, a na końcu stoi wyraźny wniosek.

```steps
title: 'Jak zbudować krótki dowód z przystawania trójkątów?'
steps:
  - icon: '1️⃣'
    title: 'Wskaż dwa trójkąty do porównania'
    text: 'Napisz jasno, które dwa trójkąty porównujesz (np. $\triangle ACD$ i $\triangle BCD$).'
  - icon: '2️⃣'
    title: 'Wypisz dokładnie trzy równości i uzasadnij każdą'
    text: 'Do każdej równości dopisz w nawiasie, skąd ona wynika: z treści zadania, ze wspólnego boku, z kątów wierzchołkowych, z definicji dwusiecznej lub własności równoległoboku.'
  - icon: '3️⃣'
    title: 'Powołaj się na konkretną cechę przystawania'
    text: 'Napisz: „Na mocy cechy **BKB** (lub **BBB**, **KBK**) trójkąty są przystające”.'
  - icon: '4️⃣'
    title: 'Sformułuj wniosek wynikający z przystawania'
    text: 'Skoro trójkąty są przystające, to ich odpowiednie boki i odpowiednie kąty są równe – zapisz dokładnie to, co należało wykazać!'
done: 'Czysty i przekonujący dowód gotowy!'
```

### Przykład dowodu: dwusieczna w trójkącie równoramiennym

> **Twierdzenie:** W trójkącie równoramiennym $ABC$ (gdzie $|AC| = |BC|$) dwusieczna kąta przy wierzchołku $C$ przecina podstawę $AB$ w jej środku $D$.

```scene
model: matematyka/przystawanie-trojkatow
title: Dowód krok po kroku
caption: 'Trójkąt równoramienny ABC z dwusieczną CD. Każdy krok dowodu podświetla jedną równość. Suwak zmienia kąt przy wierzchołku C – dowód działa dla każdego takiego trójkąta.'
height: 460
params: { cecha: dowod, krok: 0 }
controls:
  - { id: kat, label: Kąt przy wierzchołku C, type: slider, min: 40, max: 120, step: 10, value: 50, unit: "°" }
steps:
  - title: Co mamy wykazać?
    text: 'Ramiona $AC$ i $BC$ są równe (kreseczki). $CD$ to dwusieczna kąta przy $C$. Czy $D$ jest środkiem podstawy?'
    state: { krok: 0 }
  - title: Dwa trójkąty
    text: 'Porównujemy $\triangle ACD$ (niebieski) i $\triangle BCD$ (fioletowy).'
    state: { krok: 1 }
  - title: Pierwsza równość – bok
    text: '$|AC| = |BC|$, bo to ramiona trójkąta równoramiennego.'
    state: { krok: 2 }
  - title: Druga równość – kąt
    text: '$|\sphericalangle ACD| = |\sphericalangle BCD|$, bo $CD$ jest dwusieczną.'
    state: { krok: 3 }
  - title: Trzecia równość – bok
    text: '$|CD| = |CD|$ – to wspólny bok obu trójkątów. Kąt leży **między** tymi bokami.'
    state: { krok: 4 }
  - title: Cecha BKB
    text: 'Bok, kąt między bokami, bok: $\triangle ACD \cong \triangle BCD$. Po złożeniu wzdłuż $CD$ jeden trójkąt przykrywa drugi.'
    state: { krok: 5 }
  - title: Wniosek
    text: 'W trójkątach przystających odpowiednie boki są równe, więc $|AD| = |BD|$. Punkt $D$ jest środkiem podstawy.'
    state: { krok: 6 }
parts:
  - id: trojkat-lewy
    name: Trójkąt ACD
    text: 'Pierwszy z porównywanych trójkątów.'
  - id: trojkat-prawy
    name: Trójkąt BCD
    text: 'Drugi z porównywanych trójkątów.'
  - id: ramiona
    name: Ramiona AC i BC
    text: 'Równe z założenia – trójkąt jest równoramienny.'
  - id: katy
    name: Kąty przy wierzchołku C
    text: 'Równe, bo dwusieczna dzieli kąt na dwie równe części.'
  - id: wspolny-bok
    name: Odcinek CD
    text: 'Dwusieczna – wspólny bok obu trójkątów.'
  - id: podstawa
    name: Podstawa AB
    text: 'Dowód pokazuje, że punkt $D$ dzieli ją na pół.'
```

**Dowód:**
Porównujemy trójkąty $\triangle ACD$ i $\triangle BCD$:
1. $|AC| = |BC|$ (ramiona trójkąta równoramiennego są równe),
2. $|\sphericalangle ACD| = |\sphericalangle BCD|$ (półprosta $CD$ jest dwusieczną kąta $ACB$),
3. $|CD| = |CD|$ (wspólny bok obu trójkątów).

Na mocy cechy **BKB** (dwa boki i kąt między nimi) zachodzi $\triangle ACD \cong \triangle BCD$.
**Wniosek:** Odpowiednie boki tych przystających trójkątów są równe, więc $|AD| = |BD|$, czyli punkt $D$ jest środkiem podstawy $AB$. Co należało wykazać!

## Twierdzenie a twierdzenie odwrotne

Wiele twierdzeń matematycznych ma postać zdania warunkowego: **„Jeśli A, to B”**. Gdy zamienisz miejscami założenie $A$ i tezę $B$, otrzymujesz **twierdzenie odwrotne**: **„Jeśli B, to A”**.

```callout
kind: uwaga
title: 'Prawdziwość twierdzenia NIE gwarantuje prawdziwości twierdzenia odwrotnego!'
text: |-
  Zawsze sprawdzaj twierdzenie odwrotne osobno! Zobacz dwa przykłady:

  - **Przykład 1 (oba prawdziwe):**
    - Twierdzenie: *Jeśli trójkąt jest równoboczny, to wszystkie jego kąty mają po $60^\circ$.* (PRAWDA)
    - Twierdzenie odwrotne: *Jeśli wszystkie kąty trójkąta mają po $60^\circ$, to trójkąt jest równoboczny.* (PRAWDA)

  - **Przykład 2 (odwrotne jest FAŁSZYWE!):**
    - Twierdzenie: *Jeśli czworokąt jest kwadratem, to jego przekątne są prostopadłe.* (PRAWDA)
    - Twierdzenie odwrotne: *Jeśli przekątne czworokąta są prostopadłe, to ten czworokąt jest kwadratem.* (**FAŁSZ!** Kontrprzykład: romb o kącie $60^\circ$ albo deltoid – ich przekątne też są prostopadłe, a nie są kwadratami!)
```

## Pierwsze rozumowanie nie wprost

Czasem najłatwiej udowodnić, że coś jest **niemożliwe**, stosując detektywistyczną metodę **dowodu nie wprost**. Polega ona na tym, że na chwilę **zakładasz przeciwieństwo** tego, co chcesz wykazać – i po jednym albo dwóch logicznych krokach wpadasz w oczywistą **sprzeczność** ze znanym faktem!

### Przykład: dlaczego trójkąt nie może mieć dwóch kątów rozwartych?

1. **Założenie nie wprost:** Załóżmy, że istnieje trójkąt, który ma dwa kąty rozwarte: $\alpha > 90^\circ$ oraz $\beta > 90^\circ$.
2. **Konsekwencja:** Wtedy suma samych tych dwóch kątów przekracza $180^\circ$:
   $$\alpha + \beta > 90^\circ + 90^\circ = 180^\circ$$
   Gdy dodamy jeszcze dodatnią miarę trzeciego kąta $\gamma > 0^\circ$, otrzymamy $\alpha + \beta + \gamma > 180^\circ$.
3. **Sprzeczność:** To jest sprzeczne z twierdzeniem, że suma miar wszystkich kątów w każdym trójkącie wynosi dokładnie $180^\circ$!
4. **Wniosek:** Nasze założenie było fałszywe – żaden trójkąt nie może mieć dwóch kątów rozwartych.

Tą samą jednokrokową metodą łatwo pokazać, że dwie różne proste prostopadłe do trzeciej prostej nie mogą się przeciąć: gdyby się przecięły w punkcie $P$, powstałby trójkąt o dwóch kątach prostych ($90^\circ + 90^\circ = 180^\circ$), więc trzeci kąt musiałby mieć miarę $0^\circ$ – sprzeczność!

## Poćwicz w praktyce

```match
title: 'Określ, z której cechy wynika przystawanie dwóch trójkątów'
pairs:
  - { left: 'boki $5\ \text{cm}, 7\ \text{cm}, 9\ \text{cm}$ w obu trójkątach', right: 'cecha BBB' }
  - { left: 'boki $6\ \text{cm}$ i $8\ \text{cm}$ oraz kąt $50^\circ$ między nimi', right: 'cecha BKB' }
  - { left: 'bok $10\ \text{cm}$ oraz przyległe do niego kąty $40^\circ$ i $65^\circ$', right: 'cecha KBK' }
  - { left: 'kąty $50^\circ, 60^\circ, 70^\circ$ bez podanych długości boków', right: 'brak gwarancji przystawania (KKK nie wystarcza)' }
```

```reveal
title: 'Zadanie 1 – krótki dowód z cechą KBK'
prompt: 'Dwa odcinki $AB$ i $CD$ przecinają się w punkcie $S$, który jest środkiem odcinka $AB$ ($|AS| = |BS|$). Ponadto kąty przy punktach $A$ i $B$ są równe: $|\sphericalangle CAS| = |\sphericalangle DBS|$. Uzasadnij, że $|CS| = |DS|$.'
hint: 'Zwróć uwagę na kąty przy punkcie przecięcia $S$: kąty $\sphericalangle ASC$ i $\sphericalangle BSD$ to kąty wierzchołkowe!'
answer: |-
  Porównujemy trójkąty $\triangle ASC$ i $\triangle BSD$:
  1. $|AS| = |BS|$ (z treści zadania – $S$ jest środkiem odcinka $AB$),
  2. $|\sphericalangle CAS| = |\sphericalangle DBS|$ (z treści zadania),
  3. $|\sphericalangle ASC| = |\sphericalangle BSD|$ (kąty wierzchołkowe są równe).

  W obu trójkątach mamy równy bok i oba przyległe do niego kąty. Na mocy cechy **KBK** zachodzi $\triangle ASC \cong \triangle BSD$.
  **Wniosek:** Odpowiednie boki przystających trójkątów są równe, zatem $|CS| = |DS|$.
```

```reveal
title: 'Zadanie 2 – twierdzenie odwrotne w praktyce'
prompt: 'Dane jest prawdziwe twierdzenie: „Jeśli liczba całkowita dzieli się przez $4$, to jest liczbą parzystą”. Sformułuj twierdzenie odwrotne i rozstrzygnij, czy jest prawdziwe (jeśli nie – podaj kontrprzykład).'
hint: 'Zamień miejscami zdanie po słowie „Jeśli” i zdanie po słowie „to”.'
answer: |-
  - **Twierdzenie odwrotne:** „Jeśli liczba całkowita jest liczbą parzystą, to dzieli się przez $4$.”
  - **Ocena prawdziwości:** Jest **FAŁSZYWE**.
  - **Kontrprzykład:** Liczba **$6$** (albo $2$, $10$, $14$) jest parzysta, ale nie dzieli się bez reszty przez $4$.
```

```reveal
title: 'Zadanie 3 – krótkie rozumowanie nie wprost'
prompt: 'Uzasadnij metodą nie wprost, że żaden trójkąt nie może mieć jednocześnie jednego kąta prostego ($90^\circ$) i jednego kąta rozwartego.'
hint: 'Załóż nie wprost, że trójkąt ma kąt $\alpha = 90^\circ$ oraz kąt $\beta > 90^\circ$, i sprawdź sumę wszystkich trzech kątów.'
answer: |-
  1. Załóżmy nie wprost, że w pewnym trójkącie jeden kąt ma miarę $\alpha = 90^\circ$, a drugi jest rozwarty, czyli $\beta > 90^\circ$.
  2. Wówczas już suma tych dwóch kątów jest większa od $180^\circ$: $\alpha + \beta > 90^\circ + 90^\circ = 180^\circ$, a po dodaniu trzeciego kąta $\gamma > 0^\circ$ suma kątów trójkąta przekroczyłaby $180^\circ$.
  3. Otrzymujemy **sprzeczność** z faktem, że suma miar kątów w każdym trójkącie wynosi dokładnie $180^\circ$.
  4. **Wniosek:** Trójkąt nie może mieć jednocześnie kąta prostego i kąta rozwartego.
```

## Sprawdź się

```quiz
title: 'Przystawanie trójkątów i rozumowanie matematyczne'
questions:
  - question: 'Trójkąt $ABC$ ma boki $4\ \text{cm}$ i $7\ \text{cm}$ oraz kąt $80^\circ$ między nimi. Trójkąt $DEF$ ma boki $7\ \text{cm}$ i $4\ \text{cm}$ oraz kąt $80^\circ$ między nimi. Z jakiej cechy wynika ich przystawanie?'
    options:
      - text: 'Z cechy **BKB**'
        correct: true
      - text: 'Z cechy **BBB**'
        feedback: 'Nie mamy podanej długości trzeciego boku!'
      - text: 'Z cechy **KBK**'
        feedback: 'Mamy podane dwa boki i jeden kąt, a nie dwa kąty i jeden bok.'
      - text: 'Te trójkąty nie muszą być przystające.'
    explanation: 'Oba trójkąty mają po dwa odpowiednie boki równe ($4\ \text{cm}$ i $7\ \text{cm}$) oraz równy kąt między nimi ($80^\circ$), co spełnia cechę BKB.'
  - question: 'W trójkącie $ABC$ bok $AB = 9\ \text{cm}$, kąt przy wierzchołku $A$ ma $50^\circ$, a kąt przy wierzchołku $C$ ma $70^\circ$. W trójkącie $KLM$ bok $KL = 9\ \text{cm}$, kąt przy $K$ ma $50^\circ$, a kąt przy $L$ ma $60^\circ$. Czy te trójkąty są przystające?'
    options:
      - text: 'Tak, na mocy cechy **KBK** (bo brakujący kąt przy $B$ wynosi $60^\circ$).'
        correct: true
      - text: 'Nie, bo podane kąty leżą przy innych wierzchołkach.'
        feedback: 'Policz trzeci kąt w $\triangle ABC$: $180^\circ - 50^\circ - 70^\circ = 60^\circ$! Zatem kąty przyległe do boku $9\ \text{cm}$ to $50^\circ$ i $60^\circ$ w obu trójkątach!'
      - text: 'Nie, bo nie znamy pozostałych boków.'
      - text: 'Tak, na mocy cechy **BBB**.'
    explanation: 'W $\triangle ABC$ kąt przy $B$ wynosi $180^\circ - 50^\circ - 70^\circ = 60^\circ$. W obu trójkątach bok $9\ \text{cm}$ ma przyległe kąty $50^\circ$ i $60^\circ$, więc $\triangle ABC \cong \triangle KLM$ z cechy KBK.'
  - question: 'Dlaczego dwa trójkąty o kątach $40^\circ, 60^\circ, 80^\circ$ nie muszą być przystające?'
    options:
      - text: 'Ponieważ jeden trójkąt może być powiększoną kopią drugiego – cecha KKK nie gwarantuje równych boków.'
        correct: true
      - text: 'Ponieważ suma $40^\circ + 60^\circ + 80^\circ$ nie wynosi $180^\circ$.'
        feedback: '$40^\circ + 60^\circ + 80^\circ = 180^\circ$, więc taki trójkąt jak najbardziej istnieje.'
      - text: 'Ponieważ nie ma wśród nich kąta prostego.'
      - text: 'Zawsze są przystające.'
    explanation: 'Same kąty wyznaczają jedynie kształt trójkąta, ale nie jego rozmiar – potrzebna jest przynajmniej jedna równość boków.'
  - question: 'Dane jest twierdzenie: „Jeśli czworokąt jest prostokątem, to jego przekątne są równej długości”. Czy twierdzenie odwrotne („Jeśli przekątne czworokąta są równej długości, to jest on prostokątem”) jest prawdziwe?'
    options:
      - text: 'Nie – kontrprzykładem jest trapez równoramienny niebędący prostokątem.'
        correct: true
      - text: 'Tak, tylko prostokąt ma równe przekątne.'
        feedback: 'Pomyśl o trapezie równoramiennym (np. o podstawach $4\ \text{cm}$ i $8\ \text{cm}$) – jego przekątne też są równe!'
      - text: 'Nie – kontrprzykładem jest romb o kącie $60^\circ$.'
        feedback: 'W rombie o kącie $60^\circ$ jedna przekątna jest krótsza, a druga dłuższa, więc to nie spełnia założenia o równych przekątnych.'
      - text: 'Tak, bo twierdzenie wyjściowe jest prawdziwe.'
    explanation: 'Trapez równoramienny ma przekątne równej długości, ale nie jest prostokątem – obala to twierdzenie odwrotne.'
  - question: 'Na czym polega pierwszy krok rozumowania nie wprost?'
    options:
      - text: 'Na tymczasowym założeniu zaprzeczenia tezy, aby doprowadzić je do logicznej sprzeczności.'
        correct: true
      - text: 'Na zmierzeniu figur linijką i kątomierzem.'
      - text: 'Na sprawdzeniu tezy dla trzech wybranych liczb.'
      - text: 'Na zamianie twierdzenia na twierdzenie odwrotne.'
    explanation: 'W dowodzie nie wprost zakładamy, że teza jest fałszywa, wykazujemy sprzeczność ze znanym faktem i tym samym dowodzimy prawdziwości tezy.'
```

## Podsumowanie

- Dwa trójkąty są **przystające** ($\cong$), gdy spełniają cechę **BBB**, **BKB** (kąt dokładnie między bokami!) albo **KBK** (kąty przyległe do boku).
- Sama równość trzech kątów (**KKK**) nie wystarcza – obala ją prosty **kontrprzykład** dwóch różnej wielkości trójkątów równobocznych.
- Czysty dowód geometryczny podaje tylko **niezbędne argumenty**, uzasadnia każdą równość i kończy się jasnym wnioskiem.
- **Twierdzenie odwrotne** powstaje przez zamianę założenia z tezą i **zawsze wymaga osobnego sprawdzenia**.
- **Rozumowanie nie wprost** polega na założeniu przeciwieństwa tezy i doprowadzeniu do sprzeczności (np. suma kątów trójkąta $> 180^\circ$).
