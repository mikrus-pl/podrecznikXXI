---
title: "Powtórka: procenty i finanse"
requirements: ["kl4-6.1.33", "kl4-6.1.34", "kl4-6.1.35", "kl4-6.2.13"]
minutes: 45
status: szkic
goals:
  - 'utrwalisz obliczanie procentów w pamięci metodą klocków oraz przez mnożenie przez ułamek,'
  - 'przećwiczysz wyznaczanie cen po obniżkach i podwyżkach, w tym przy dwóch zmianach z rzędu,'
  - 'porównasz opłacalność opakowań i promocji za pomocą ceny jednostkowej,'
  - 'sprawdzisz biegłość w planowaniu budżetu, przeliczaniu walut w kantorze i weryfikowaniu paragonów.'
keywords: [powtórka, procenty, rabaty, cena jednostkowa, promocje, budżet, kantor, paragon]
---

## Mapa rozdziału – pięć umiejętności, które dają przewagę

Przed Tobą szybkie i konkretne podsumowanie całego działu o procentach i finansach. Przejrzyj pięć filarów rozdziału i sprawdź, czy każdy z nich masz w małym palcu!

```steps
title: Pięć filarów rozdziału 2
steps:
  - icon: '🧱'
    title: '1. Procenty z klocków i przez ułamek'
    text: 'Podstawa to $100\% = 1$, $50\% = \frac{1}{2}$, $25\% = \frac{1}{4}$, $10\% = \frac{1}{10}$, $5\% = \frac{1}{20}$, $1\% = \frac{1}{100}$. Dowolny procent złożysz z klocków (np. $35\% = 25\% + 10\%$, $90\% = 100\% - 10\%$) albo policzysz, mnożąc przez ułamek (np. $12\%$ z $45 = 0{,}12 \cdot 45 = 5{,}4$).'
  - icon: '🏷️'
    title: '2. Obniżki i podwyżki (również krok po kroku)'
    text: 'Rabat odejmujesz od ceny, podwyżkę dodajesz. Przy dwóch zmianach z rzędu każdą kolejną zmianę liczysz od **nowej, aktualnej ceny** – dlatego $-20\%$ i $+20\%$ nie wracają do kwoty początkowej!'
  - icon: '⚖️'
    title: '3. Ceny jednostkowe i realne promocje'
    text: 'Aby porównać opakowania różnych rozmiarów, przelicz je na $1\ \text{kg}$, $1\ \text{l}$ albo $100\ \text{g}$. „Drugi $50\%$ taniej” to $25\%$ rabatu, a „$3$ w cenie $2$” to ok. $33{,}3\%$ rabatu – pod warunkiem, że zużyjesz wszystkie sztuki!'
  - icon: '💰'
    title: '4. Budżet i oszczędzanie na cel'
    text: 'Oszczędności = przychody minus wydatki. Czas uzbierania na cel obliczysz, dzieląc brakującą kwotę przez miesięczne oszczędności (zawsze zaokrąglając liczbę pełnych miesięcy w górę, jeśli zostaje reszta!).'
  - icon: '💱'
    title: '5. Kantor walutowy i paragony'
    text: 'Kantor **SPRZEDAJE** Ci walutę przed wyjazdem (wyższy kurs), a **KUPUJE** ją po powrocie (niższy kurs). Na paragonie zawsze weryfikuj iloczyn masy i ceny jednostkowej, rabaty oraz resztę.'
done: Mapa sprawdzona – pora na trening!
```

```scene
model: matematyka/klocki-rabatu
title: 'Przypomnij i sprawdź: klocki procentów'
caption: Najpierw przypomnienie na klockach, potem pytanie – policz w głowie i dopiero w następnym kroku sprawdź.
height: 440
params: { cena: 260, p: 0 }
controls:
  - { id: cena, label: Cena, type: slider, min: 10, max: 400, step: 10, value: 260, unit: zł }
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: rabat, label: Odetnij rabat, type: toggle, value: false }
steps:
  - title: Przypomnij – klocek to 10%
    text: 'Bluza kosztuje $260\text{ zł}$. Dziesięć klocków po $26\text{ zł}$ – każdy to $10\%$ ceny.'
    focus: pasek
    state: { cena: 260, p: 0, rabat: false }
  - title: Przypomnij – pół klocka to 5%
    text: '$15\% = 10\% + 5\%$: klocek i jego połowa, $26 + 13 = 39\text{ zł}$.'
    focus: rachunek
    state: { cena: 260, p: 15, rabat: false }
  - title: Sprawdź – rabat 35%
    text: 'Bluza za $260\text{ zł}$ tanieje o $35\%$. Ile wynosi rabat i ile kosztuje bluza po obniżce? Policz w zeszycie, potem przejdź dalej.'
    focus: pasek
    state: { cena: 260, p: 0, rabat: false }
  - title: Odpowiedź
    text: '$35\% = 3 \cdot 26 + 13 = 91\text{ zł}$ rabatu. Zostaje $260 - 91 = 169\text{ zł}$, czyli $65\%$ ceny.'
    focus: zostaje
    state: { cena: 260, p: 35, rabat: true }
  - title: Sprawdź – dwie zmiany z rzędu
    text: 'Gra kosztuje $300\text{ zł}$: najpierw $-20\%$, potem $+20\%$. Po obniżce zostaje $240\text{ zł}$. Ile gra kosztuje po podwyżce?'
    focus: zostaje
    state: { cena: 300, p: 20, rabat: true }
  - title: Odpowiedź
    text: 'Podwyżkę liczymy od $240\text{ zł}$: $20\% = 2 \cdot 24 = 48\text{ zł}$. Na końcu $240 + 48 = 288\text{ zł}$ – mniej niż na początku.'
    focus: klocek-10
    state: { cena: 240, p: 20, rabat: false }
parts:
  - id: pasek
    name: Cena = 100%
    text: 'Cały pasek to cała cena, czyli $100\%$. Jest pocięty na $10$ równych klocków po $10\%$.'
  - id: klocek-10
    name: Klocki 10%
    text: 'Jeden klocek to $10\%$, czyli jedna dziesiąta ceny: dzielimy cenę przez $10$.'
  - id: klocek-5
    name: Klocek 5%
    text: '$5\%$ to połowa klocka $10\%$: wartość klocka dzielimy przez $2$.'
  - id: klocek-1
    name: Klocki 1%
    text: '$1\%$ to dziesiąta część klocka $10\%$, czyli cena podzielona przez $100$.'
  - id: lupa
    name: Klocek w powiększeniu
    text: 'Jeden klocek $10\%$ pocięty na pół (dwa razy po $5\%$) i na dziesięć cienkich pasków (po $1\%$).'
  - id: rachunek
    name: Rachunek
    text: 'Procent rozłożony na klocki i ten sam rozkład w złotówkach. Kolory klocków i liczb się zgadzają.'
  - id: rabat
    name: Rabat
    text: 'Odcięte klocki to **rabat** – kwota, o którą spada cena.'
  - id: zostaje
    name: Cena po obniżce
    text: 'To, co zostało na pasku, płacisz przy kasie: cena minus rabat.'
```

```scene
model: matematyka/budzet-i-waluty
title: 'Przypomnij i sprawdź: kantor'
caption: Kursy jak w lekcji o walutach. W krokach „Sprawdź” wynik jest zakryty – policz, potem przejdź dalej.
height: 440
params: { tryb: kantor }
controls:
  - id: waluta
    label: Waluta
    type: choice
    value: EUR
    options: [{ value: EUR, label: euro }, { value: USD, label: dolar }, { value: CZK, label: korona }]
  - id: kierunek
    label: Sytuacja
    type: choice
    value: wyjazd
    options: [{ value: wyjazd, label: kupuję walutę }, { value: powrot, label: oddaję walutę }]
steps:
  - title: Przypomnij – kantor sprzedaje
    text: 'Przed wyjazdem kantor **sprzedaje** Ci walutę po wyższym kursie: $20\text{ EUR} \cdot 4{,}30\text{ zł} = 86\text{ zł}$.'
    focus: sprzedaz
    state: { waluta: EUR, kierunek: wyjazd, znam: waluta, ilosc: 20, ukryj: false }
  - title: Sprawdź – dolary na wyjazd
    text: 'Ile złotych zapłacisz za $80\text{ USD}$ przed wyjazdem? Który kurs obowiązuje?'
    focus: tablica
    state: { waluta: USD, kierunek: wyjazd, znam: waluta, ilosc: 80, ukryj: true }
  - title: Odpowiedź
    text: 'Kantor sprzedaje dolary po $4{,}00\text{ zł}$: $80 \cdot 4{,}00 = 320\text{ zł}$.'
    focus: rachunek
    state: { waluta: USD, kierunek: wyjazd, znam: waluta, ilosc: 80, ukryj: false }
  - title: Sprawdź – ile koron za 54 zł?
    text: 'Masz $54\text{ zł}$ i kupujesz korony czeskie. Mnożysz czy dzielisz – i przez który kurs?'
    focus: tablica
    state: { waluta: CZK, kierunek: wyjazd, znam: zlote, ilosc: 54, ukryj: true }
  - title: Odpowiedź
    text: 'Znasz złote, szukasz waluty – dzielisz przez kurs sprzedaży: $54 : 0{,}18 = 5400 : 18 = 300\text{ CZK}$.'
    focus: rachunek
    state: { waluta: CZK, kierunek: wyjazd, znam: zlote, ilosc: 54, ukryj: false }
parts:
  - id: tablica
    name: Tablica kursów
    text: 'Dwie ceny każdej waluty. Nazwy kolumn mówią, co robi **kantor**, a nie klient.'
  - id: kupno
    name: Kurs kupna
    text: 'Po tyle kantor **kupuje** walutę od Ciebie – gdy oddajesz ją po powrocie. To niższa liczba.'
  - id: sprzedaz
    name: Kurs sprzedaży
    text: 'Po tyle kantor **sprzedaje** Ci walutę – gdy kupujesz ją przed wyjazdem. To wyższa liczba.'
  - id: os-waluty
    name: Oś waluty
    text: 'Ile obcej waluty: euro, dolarów albo koron.'
  - id: os-zlotych
    name: Oś złotych
    text: 'Ile to złotych. Ta sama kreska na obu osiach to ta sama kwota pieniędzy.'
  - id: porcja
    name: Porcja
    text: 'Wygodna porcja waluty i jej cena w złotych. Cała kwota to kilka takich porcji.'
  - id: rachunek
    name: Rachunek
    text: 'Znasz walutę – **mnożysz** przez kurs. Znasz złote – **dzielisz** przez kurs.'
```

## Najczęstsze pułapki przed sprawdzianem

```callout
kind: uwaga
title: Cztery błędy, na których najłatwiej stracić punkty!
text: |-
  1. **Mylenie $5\%$ z $50\%$:** $5\% = 0{,}05$, natomiast $0{,}5 = 50\%$!
  2. **Podawanie kwoty rabatu zamiast nowej ceny:** jeśli pytanie brzmi *„Ile kosztuje kurtka po obniżce?”*, nie zatrzymuj się na policzeniu zniżki – odejmij ją od ceny początkowej!
  3. **Dodawanie kolejnych rabatów:** $-20\%$ i potem $-10\%$ to razem **$-28\%$**, a nie $-30\%$.
  4. **Odwrócone kolumny w kantorze:** pamiętaj, że nazwy **KUPNO** i **SPRZEDAŻ** dotyczą **kantoru**, a nie Ciebie!
```

## Rozgrzewka pamięciowa

```match
title: Połącz sytuację z poprawnym rachunkiem
pairs:
  - { left: 'Cena po obniżce $180\ \text{zł}$ o $15\%$', right: '$180 - (18 + 9) = 153\ \text{zł}$' }
  - { left: 'Cena $1\ \text{kg}$ sera, gdy $250\ \text{g}$ kosztuje $9{,}50\ \text{zł}$', right: '$4 \cdot 9{,}50 = 38{,}00\ \text{zł/kg}$' }
  - { left: 'Zakup $40\ \text{EUR}$ (kupno $4{,}15$, sprzedaż $4{,}30$)', right: '$40 \cdot 4{,}30 = 172{,}00\ \text{zł}$' }
  - { left: 'Zwrot $40\ \text{EUR}$ po powrocie (kupno $4{,}15$, sprzedaż $4{,}30$)', right: '$40 \cdot 4{,}15 = 166{,}00\ \text{zł}$' }
  - { left: 'Cena za $1$ szt. w promocji „$3$ w cenie $2$” (baza $9\ \text{zł}$)', right: '$(2 \cdot 9) : 3 = 6{,}00\ \text{zł}$' }
```

```flashcards
title: Fiszki błyskawiczne – sprawdź czas reakcji!
cards:
  - { front: '$45\%$ z $200\ \text{zł}$', back: '$90\ \text{zł}$ ($50\% - 5\% = 100 - 10 = 90\ \text{zł}$).' }
  - { front: '$12\%$ z $25\ \text{kg}$', back: '$3\ \text{kg}$ (tyle samo co $25\%$ z $12\ \text{kg}$!).' }
  - { front: 'Butelka $0{,}5\ \text{l}$ kosztuje $3{,}40\ \text{zł}$. Ile za $1\ \text{l}$?', back: '$6{,}80\ \text{zł/l}$ ($2 \cdot 3{,}40$).' }
  - { front: 'Paczka $200\ \text{g}$ kosztuje $5{,}20\ \text{zł}$. Ile za $1\ \text{kg}$?', back: '$26{,}00\ \text{zł/kg}$ ($5 \cdot 5{,}20$).' }
  - { front: 'Cena $100\ \text{zł}$: najpierw $-10\%$, potem $+10\%$. Ile wynosi na końcu?', back: '$99\ \text{zł}$ ($100 \to 90 \to 90 + 9 = 99\ \text{zł}$).' }
  - { front: 'Koszt $0{,}2\ \text{kg}$ szynki po $45\ \text{zł/kg}$?', back: '$9{,}00\ \text{zł}$ ($45 : 5 = 9\ \text{zł}$).' }
```

## Zestaw zadań powtórkowych

Rozwiąż każde zadanie samodzielnie w zeszycie, a dopiero potem porównaj wynik z rozwiązaniem.

```reveal
title: Zadanie 1 – procenty na różne sposoby
prompt: 'Oblicz wygodnym dla siebie sposobem: a) $35\%$ z $320\ \text{zł}$, b) $85\%$ z $60\ \text{min}$, c) $14\%$ z $50\ \text{m}$, d) $8\%$ z $150\ \text{g}$.'
hint: 'Wykorzystaj klocki ($25\% + 10\%$, $100\% - 15\%$, $10\% - 2\%$) albo zamień liczby miejscami w podpunkcie c!'
answer: |-
  - a) $35\% = 25\% + 10\%$: $80 + 32 = \mathbf{112\ \text{zł}}$.
  - b) $85\% = 100\% - 15\%$: $10\%$ z $60$ to $6\ \text{min}$, $5\%$ to $3\ \text{min}$, razem $15\% = 9\ \text{min}$. Wynik: $60 - 9 = \mathbf{51\ \text{min}}$.
  - c) $14\%$ z $50\ \text{m}$ = $50\%$ z $14\ \text{m} = \mathbf{7\ \text{m}}$.
  - d) $8\% = 10\% - 2\%$: $10\%$ ze $150$ to $15\ \text{g}$, $1\%$ to $1{,}5\ \text{g}$, więc $2\%$ to $3\ \text{g}$. Wynik: $15 - 3 = \mathbf{12\ \text{g}}$ (sprawdzenie: $0{,}08 \cdot 150 = 12\ \text{g}$).
```

```reveal
title: Zadanie 2 – dwa sklepy z plecakami
prompt: 'Ten sam plecak w Sklepie X kosztuje $220\ \text{zł}$, ale ma rabat $-15\%$. W Sklepie Y kosztuje $200\ \text{zł}$ i ma rabat $-10\%$. Gdzie plecak jest tańszy i o ile złotych?'
hint: 'Oblicz osobno ceny po rabacie w obu sklepach.'
answer: |-
  - **Sklep X:** $15\%$ z $220 = 22 + 11 = 33\ \text{zł}$. Cena po rabacie: $220 - 33 = \mathbf{187\ \text{zł}}$.
  - **Sklep Y:** $10\%$ z $200 = 20\ \text{zł}$. Cena po rabacie: $200 - 20 = \mathbf{180\ \text{zł}}$.

  **Odpowiedź:** Plecak jest tańszy w **Sklepie Y** o **$7\ \text{zł}$**! (Większy procent rabatu na wyższej cenie nie zawsze daje niższą cenę końcową!).
```

```reveal
title: Zadanie 3 – porównanie promocji na soki
prompt: 'Karton soku $1\ \text{l}$ kosztuje $6{,}00\ \text{zł}$. Sklep proponuje dwie promocje: Opcja 1 – „drugi karton $50\%$ taniej” (kupujesz $2$ kartony), Opcja 2 – „$4$ w cenie $3$” (kupujesz $4$ kartony). Porównaj cenę jednego litra w obu opcjach. Która opcja jest korzystniejsza, jeśli potrzebujesz na przyjęcie dokładnie $4$ litry soku?'
hint: 'Policz łączny koszt $4$ kartonów w Opcji 1 (dwie pary) oraz w Opcji 2 (jedna czwórka).'
answer: |-
  - **Opcja 1:** za parę płacisz $6 + 3 = 9\ \text{zł}$, czyli **$4{,}50\ \text{zł/l}$**. Za $4$ kartony (dwie pary): $2 \cdot 9 = \mathbf{18{,}00\ \text{zł}}$.
  - **Opcja 2:** za $4$ kartony płacisz jak za $3$: $3 \cdot 6 = \mathbf{18{,}00\ \text{zł}}$, czyli również **$4{,}50\ \text{zł/l}$**!

  **Wniosek:** Obie promocje dają **dokładnie taką samą cenę za litr ($4{,}50\ \text{zł}$, czyli rabat $25\%$)**! Jeśli jednak potrzebujesz tylko $2$ kartonów, Opcja 1 wygrywa, bo nie zmusza do kupowania zapasu.
```

```reveal
title: Zadanie 4 – kantor i wycieczka rodzinna
prompt: 'Kurs euro w kantorze wynosi: kupno $4{,}25\ \text{zł}$, sprzedaż $4{,}40\ \text{zł}$. Rodzina kupiła przed wyjazdem $150\ \text{EUR}$. Na miejscu wydała $120\ \text{EUR}$, a resztę po powrocie sprzedała z powrotem w tym samym kantorze. Ile złotych zapłaciła przed wyjazdem, a ile otrzymała z powrotem po powrocie?'
hint: 'Przed wyjazdem mnożysz $150\ \text{EUR}$ przez kurs sprzedaży ($4{,}40\ \text{zł}$). Zostało $150 - 120 = 30\ \text{EUR}$ – po powrocie mnożysz je przez kurs kupna ($4{,}25\ \text{zł}$).'
answer: |-
  - Przed wyjazdem ($150\ \text{EUR}$, kurs sprzedaży $4{,}40\ \text{zł}$):
    $$150 \cdot 4{,}40 = 15 \cdot 44 = 440 + 220 = \mathbf{660{,}00\ \text{zł}}$$
  - Pozostała waluta: $150 - 120 = 30\ \text{EUR}$.
  - Po powrocie ($30\ \text{EUR}$, kurs kupna $4{,}25\ \text{zł}$):
    $$30 \cdot 4{,}25 = 120 + 7{,}50 = \mathbf{127{,}50\ \text{zł}}$$
```

```reveal
title: Zadanie 5 – paragon i miesięczny budżet
prompt: 'Janek ma miesięczny budżet $120\ \text{zł}$. W pierwszym tygodniu zrobił zakupy w warzywniaku: $1{,}25\ \text{kg}$ gruszek po $8{,}00\ \text{zł/kg}$ oraz $0{,}6\ \text{kg}$ śliwek po $7{,}50\ \text{zł/kg}$, a także kupił $2$ zeszyty po $4{,}25\ \text{zł/szt.}$ Ile łącznie wydał i jaki procent swojego miesięcznego budżetu jeszcze mu pozostał? (Oblicz najpierw kwotę pozostałą, a potem sprawdź, jaka to część ze $120\ \text{zł}$).'
hint: 'Policz trzy kwoty z paragonu, zsumuj je, odejmij od $120\ \text{zł}$ i zapisz pozostałą część jako prosty ułamek ze $120\ \text{zł}$!'
answer: |-
  - Gruszki: $1{,}25 \cdot 8 = 8 + 2 = 10{,}00\ \text{zł}$.
  - Śliwki: $0{,}6 \cdot 7{,}50 = 4{,}50\ \text{zł}$ (bo $6 \cdot 7{,}5 = 45$).
  - Zeszyty: $2 \cdot 4{,}25 = 8{,}50\ \text{zł}$.
  - Łączne wydatki: $10{,}00 + 4{,}50 + 8{,}50 = \mathbf{23{,}00\ \text{zł}}$.
  - Pozostało w budżecie: $120{,}00 - 23{,}00 = \mathbf{97{,}00\ \text{zł}}$.
  - Szacowanie: $23\ \text{zł}$ to niemal dokładnie $24\ \text{zł}$ (czyli $20\%$ ze $120\ \text{zł}$), więc Janek wydał **nieco mniej niż $20\%$** budżetu i zachował ponad **$80\%$** pieniędzy!
```

## Sprawdź się przed sprawdzianem

```quiz
title: Quiz powtórkowy – procenty i finanse
questions:
  - question: 'Ile wynosi $15\%$ z $240\ \text{zł}$?'
    options:
      - text: '$36\ \text{zł}$'
        correct: true
      - text: '$24\ \text{zł}$'
        feedback: '$24\ \text{zł}$ to $10\%$, trzeba jeszcze dodać $5\%$, czyli $12\ \text{zł}$.'
      - text: '$32\ \text{zł}$'
        feedback: 'Policz uważnie: $24 + 12 = 36\ \text{zł}$.'
      - text: '$48\ \text{zł}$'
        feedback: '$48\ \text{zł}$ to $20\%$ z $240\ \text{zł}$.'
    explanation: '$10\%$ z $240$ to $24\ \text{zł}$, $5\%$ to $12\ \text{zł}$, razem $24 + 12 = 36\ \text{zł}$.'
  - question: 'Rower kosztował $1200\ \text{zł}$, a na wyprzedaży jego cenę obniżono o $25\%$. Ile kosztuje po obniżce?'
    options:
      - text: '$900\ \text{zł}$'
        correct: true
      - text: '$300\ \text{zł}$'
        feedback: '$300\ \text{zł}$ to wysokość rabatu – odejmij go od $1200\ \text{zł}$!'
      - text: '$1175\ \text{zł}$'
        feedback: 'Rabat wynosi $25\%$ (ćwierć ceny), a nie $25\ \text{zł}$!'
      - text: '$960\ \text{zł}$'
        feedback: '$960\ \text{zł}$ to cena po rabacie $20\%$. Ćwierć z $1200$ to $300$.'
    explanation: 'Ćwierć z $1200\ \text{zł}$ to $300\ \text{zł}$, więc nowa cena to $1200 - 300 = 900\ \text{zł}$.'
  - question: 'Które opakowanie makaronu jest najtańsze w przeliczeniu na $1\ \text{kg}$?'
    options:
      - text: '$500\ \text{g}$ za $4{,}20\ \text{zł}$'
        correct: true
      - text: '$400\ \text{g}$ za $3{,}60\ \text{zł}$'
        feedback: 'Za $100\ \text{g}$ płacisz tu $0{,}90\ \text{zł}$, czyli $9{,}00\ \text{zł/kg}$. Sprawdź paczkę $500\ \text{g}$!'
      - text: '$250\ \text{g}$ za $2{,}30\ \text{zł}$'
        feedback: '$4 \cdot 2{,}30 = 9{,}20\ \text{zł/kg}$ – drożej!'
      - text: '$1\ \text{kg}$ za $8{,}80\ \text{zł}$'
        feedback: 'Opakowanie $500\ \text{g}$ kosztuje $2 \cdot 4{,}20 = 8{,}40\ \text{zł/kg}$ – taniej niż $8{,}80\ \text{zł/kg}$!'
    explanation: 'Dla $500\ \text{g}$ cena wynosi $2 \cdot 4{,}20 = 8{,}40\ \text{zł/kg}$, co wygrywa ze wszystkimi pozostałymi ofertami.'
  - question: 'Cena gry wynosiła $150\ \text{zł}$. Najpierw obniżono ją o $20\%$, a potem podniesiono o $25\%$. Ile teraz kosztuje gra?'
    options:
      - text: '$150\ \text{zł}$'
        correct: true
      - text: '$157{,}50\ \text{zł}$'
        feedback: 'Sprawdź krok po kroku! Najpierw $150 - 30 = 120\ \text{zł}$, a potem $+25\%$ ze $120\ \text{zł}$ (ćwierć ze $120$ to $30\ \text{zł}$!).'
      - text: '$142{,}50\ \text{zł}$'
        feedback: 'Drugą zmianą jest podwyżka o $25\%$ ze $120\ \text{zł}$, czyli $+30\ \text{zł}$.'
      - text: '$145\ \text{zł}$'
        feedback: 'Oblicz $25\%$ ze $120\ \text{zł}$: $120 : 4 = 30\ \text{zł}$.'
    explanation: 'Po obniżce o $20\%$: $150 - 30 = 120\ \text{zł}$. Po podwyżce o $25\%$ (ze $120\ \text{zł}$): $120 + 30 = 150\ \text{zł}$! (Ciekawy fakt: żeby odrobić obniżkę $-20\%$, trzeba podwyżki aż o $+25\%$!).'
  - question: 'Kantor podaje kurs korony czeskiej: kupno $0{,}16\ \text{zł}$, sprzedaż $0{,}18\ \text{zł}$. Ile koron kupisz za $72\ \text{zł}$?'
    options:
      - text: '$400\ \text{CZK}$'
        correct: true
      - text: '$450\ \text{CZK}$'
        feedback: 'Podzielono przez kurs kupna ($0{,}16\ \text{zł}$), a kantor sprzedaje walutę po kursie sprzedaży ($0{,}18\ \text{zł}$)!'
      - text: '$40\ \text{CZK}$'
        feedback: 'Uwaga na przecinek: $72 : 0{,}18 = 7200 : 18 = 400\ \text{CZK}$.'
      - text: '$12{,}96\ \text{CZK}$'
        feedback: 'Zamiast dzielić przez kurs, pomnożono!'
    explanation: 'Kupujesz walutę po kursie sprzedaży: $72 : 0{,}18 = 7200 : 18 = 400\ \text{CZK}$.'
  - question: 'Które z poniższych zdań o planowaniu budżetu jest PRAWDZIWE?'
    options:
      - text: 'Koszt stały (np. wynajem autokaru) rozłożony na mniejszą liczbę osób zwiększa koszt na jednego uczestnika.'
        correct: true
      - text: 'Rabat $-10\%$ i drugi rabat $-10\%$ od nowej ceny dają łącznie rabat $-20\%$.'
        feedback: 'Dają rabat $-19\%$ (ze $100\ \text{zł}$ zostaje $90\ \text{zł}$, a potem $90 - 9 = 81\ \text{zł}$).'
      - text: 'Większe opakowanie w sklepie zawsze ma niższą cenę za $1\ \text{kg}$.'
        feedback: 'Nie zawsze! Czasem średnie opakowanie jest w promocji i ma niższą cenę jednostkową niż XXL.'
      - text: 'Rezerwę $10\%$ w budżecie wycieczki odejmujemy od sumy kosztów.'
        feedback: 'Rezerwę zawsze DODAJEMY na nieprzewidziane wydatki.'
    explanation: 'Ten sam koszt stały podzielony przez mniejszą liczbę uczestników daje wyższą składkę na osobę.'
```

## Podsumowanie

- Przed sprawdzianem pamiętaj o **czterech złotych nawykach**: rozkładaj procenty na proste klocki, każdą kolejną zmianę procentową licz od **aktualnej** ceny, porównuj produkty przez **cenę jednostkową** i czytaj tablicę kantoru **z punktu widzenia kantoru**.
- Jeśli w zadaniach powtórkowych wszystko poszło gładko, możesz śmiało przejść do **Sprawdzianu z rozdziału 2**!
