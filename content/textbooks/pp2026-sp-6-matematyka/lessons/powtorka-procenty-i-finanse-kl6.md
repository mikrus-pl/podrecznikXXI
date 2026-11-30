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
  - { front: '$45\%$ z $200\ \text{zł}$', back: '$90\ \text{zł}$ ($50\%$ to $100\ \text{zł}$, $5\%$ to $10\ \text{zł}$, więc $100 - 10 = 90\ \text{zł}$).' }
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
idea: 'Procent to setna część: $1\% = \frac{1}{100}$. Trudny procent składamy z łatwych „klocków”: $50\%$ to połowa, $25\%$ to ćwierć, $10\%$ to jedna dziesiąta (dzielenie przez $10$).'
parts:
  - label: 'a)'
    task: '35\% \text{ z } 320\ \text{zł}'
    idea: '$35\% = 25\% + 10\%$: ćwierć ceny i jeszcze jedna dziesiąta ceny.'
    steps:
      - eq: '25\% \text{ z } 320 = 80\ \text{zł}, \qquad 10\% \text{ z } 320 = 32\ \text{zł}'
        op: 'Dodajemy oba klocki'
        why: 'Procenty tej samej liczby można dodawać: ćwierć ceny ($25\%$) i jedna dziesiąta ceny ($10\%$) to razem $35\%$ ceny.'
      - eq: '80 + 32 = 112\ \text{zł}'
    final: '35\% \text{ z } 320\ \text{zł} = 112\ \text{zł}'
  - label: 'b)'
    task: '85\% \text{ z } 60\ \text{min}'
    idea: '$85\%$ to całość bez $15\%$. Łatwiej policzyć brakujące $15\% = 10\% + 5\%$ i odjąć je od $60\ \text{min}$, niż składać aż $85\%$.'
    steps:
      - eq: '10\% \text{ z } 60 = 6\ \text{min}, \qquad 5\% \text{ z } 60 = 3\ \text{min}'
        op: 'Składamy $15\%$ z obu klocków'
        why: '$5\%$ to połowa z $10\%$, więc połowa z $6\ \text{min}$.'
      - eq: '6 + 3 = 9\ \text{min}'
        note: 'Tyle wynosi $15\%$ z $60\ \text{min}$.'
        op: 'Odejmujemy od całości'
        why: 'Całe $60\ \text{min}$ to $100\%$. Gdy zabierzemy $15\%$, zostaje $100\% - 15\% = 85\%$.'
      - eq: '60 - 9 = 51\ \text{min}'
    final: '85\% \text{ z } 60\ \text{min} = 51\ \text{min}'
  - label: 'c)'
    task: '14\% \text{ z } 50\ \text{m}'
    idea: 'Liczby można zamienić miejscami: $14\%$ z $50$ to tyle samo co $50\%$ z $14$ – a $50\%$ to połowa.'
    steps:
      - eq: '14\% \text{ z } 50\ \text{m} = 50\% \text{ z } 14\ \text{m}'
        op: 'Bierzemy połowę z $14\ \text{m}$'
        why: 'W obu przypadkach mnożymy $14 \cdot 50$ i dzielimy przez $100$ – a kolejność czynników nie zmienia iloczynu.'
      - eq: '50\% \text{ z } 14\ \text{m} = 14 : 2 = 7\ \text{m}'
    final: '14\% \text{ z } 50\ \text{m} = 7\ \text{m}'
  - label: 'd)'
    task: '8\% \text{ ze } 150\ \text{g}'
    idea: '$8\% = 10\% - 2\%$: jedna dziesiąta masy bez dwóch setnych.'
    steps:
      - eq: '10\% \text{ ze } 150 = 15\ \text{g}, \qquad 2\% \text{ ze } 150 = 3\ \text{g}'
        op: 'Odejmujemy $2\%$ od $10\%$'
        why: '$1\%$ to setna część: $150 : 100 = 1{,}5\ \text{g}$, więc $2\%$ to $3\ \text{g}$. Gdy z $10\%$ zabierzemy $2\%$, zostaje dokładnie $8\%$.'
      - eq: '15 - 3 = 12\ \text{g}'
        note: 'Sprawdzenie ułamkiem: $0{,}08 \cdot 150 = 12\ \text{g}$.'
    final: '8\% \text{ ze } 150\ \text{g} = 12\ \text{g}'
```

```reveal
title: Zadanie 2 – dwa sklepy z plecakami
prompt: 'Ten sam plecak w Sklepie X kosztuje $220\ \text{zł}$, ale ma rabat $-15\%$. W Sklepie Y kosztuje $200\ \text{zł}$ i ma rabat $-10\%$. Gdzie plecak jest tańszy i o ile złotych?'
hint: 'Oblicz osobno ceny po rabacie w obu sklepach.'
idea: 'Rabat to procent **ceny w danym sklepie**, a ceny są różne – procentów nie da się więc porównać wprost. Liczymy osobno cenę po rabacie w każdym sklepie i dopiero te ceny porównujemy.'
parts:
  - label: 'Sklep X: $220\ \text{zł}$, rabat $15\%$'
    idea: 'Rabat $15\%$ składamy z klocków $10\% + 5\%$ i odejmujemy od ceny.'
    steps:
      - eq: '10\% \text{ z } 220 = 22\ \text{zł}, \qquad 5\% \text{ z } 220 = 11\ \text{zł}'
        op: 'Dodajemy klocki'
        why: '$5\%$ to połowa z $10\%$, więc połowa z $22\ \text{zł}$.'
      - eq: '15\% \text{ z } 220 = 22 + 11 = 33\ \text{zł}'
        op: 'Odejmujemy rabat od ceny'
    final: '220 - 33 = 187\ \text{zł}'
  - label: 'Sklep Y: $200\ \text{zł}$, rabat $10\%$'
    idea: '$10\%$ to jedna dziesiąta ceny – dzielimy przez $10$.'
    steps:
      - eq: '10\% \text{ z } 200 = 20\ \text{zł}'
        op: 'Odejmujemy rabat od ceny'
    final: '200 - 20 = 180\ \text{zł}'
result: 'Różnica cen: $187 - 180 = 7\ \text{zł}$. Plecak jest tańszy w **Sklepie Y** o **$7\ \text{zł}$** – większy procent rabatu od wyższej ceny nie zawsze daje niższą cenę końcową!'
```

```reveal
title: Zadanie 3 – porównanie promocji na soki
prompt: 'Karton soku $1\ \text{l}$ kosztuje $6{,}00\ \text{zł}$. Sklep proponuje dwie promocje: Opcja 1 – „drugi karton $50\%$ taniej” (kupujesz $2$ kartony), Opcja 2 – „$4$ w cenie $3$” (kupujesz $4$ kartony). Porównaj cenę jednego litra w obu opcjach. Która opcja jest korzystniejsza, jeśli potrzebujesz na przyjęcie dokładnie $4$ litry soku?'
hint: 'Policz łączny koszt $4$ kartonów w Opcji 1 (dwie pary) oraz w Opcji 2 (jedna czwórka).'
idea: 'W obu opcjach liczymy to samo: cenę za $1$ litr (koszt dzielony przez liczbę litrów) i koszt $4$ kartonów. Cena za litr pozwala porównać promocje niezależnie od tego, ile kartonów trzeba kupić.'
parts:
  - label: 'Opcja 1: drugi karton $50\%$ taniej'
    idea: '$50\%$ to połowa ceny. Za parę płacimy pełną cenę i połowę, a $4$ kartony to dwie takie pary.'
    steps:
      - eq: '50\% \text{ z } 6 = 3\ \text{zł}'
        op: 'Cena pary: pełna cena i połowa'
      - eq: '6 + 3 = 9\ \text{zł}'
        op: 'Cena za litr: $9\ \text{zł}$ za $2$ litry'
      - eq: '9 : 2 = 4{,}50\ \text{zł/l}'
        op: 'Cztery kartony to dwie pary'
      - eq: '2 \cdot 9 = 18{,}00\ \text{zł}'
    final: '1\ \text{l} \to 4{,}50\ \text{zł}, \quad 4\ \text{l} \to 18{,}00\ \text{zł}'
  - label: 'Opcja 2: $4$ w cenie $3$'
    idea: 'Bierzemy $4$ kartony, a płacimy jak za $3$.'
    steps:
      - eq: '3 \cdot 6 = 18{,}00\ \text{zł}'
        op: 'Cena za litr: $18\ \text{zł}$ za $4$ litry'
      - eq: '18 : 4 = 4{,}50\ \text{zł/l}'
    final: '1\ \text{l} \to 4{,}50\ \text{zł}, \quad 4\ \text{l} \to 18{,}00\ \text{zł}'
result: 'Obie promocje dają **dokładnie taką samą cenę za litr ($4{,}50\ \text{zł}$, czyli rabat $25\%$)** i ten sam koszt $4$ kartonów (**$18{,}00\ \text{zł}$**). Gdy jednak potrzebujesz tylko $2$ kartonów, wygrywa Opcja 1.'
```

```reveal
title: Zadanie 4 – kantor i wycieczka rodzinna
prompt: 'Kurs euro w kantorze wynosi: kupno $4{,}25\ \text{zł}$, sprzedaż $4{,}40\ \text{zł}$. Rodzina kupiła przed wyjazdem $150\ \text{EUR}$. Na miejscu wydała $120\ \text{EUR}$, a resztę po powrocie sprzedała z powrotem w tym samym kantorze. Ile złotych zapłaciła przed wyjazdem, a ile otrzymała z powrotem po powrocie?'
hint: 'Przed wyjazdem mnożysz $150\ \text{EUR}$ przez kurs sprzedaży ($4{,}40\ \text{zł}$). Zostało $150 - 120 = 30\ \text{EUR}$ – po powrocie mnożysz je przez kurs kupna ($4{,}25\ \text{zł}$).'
idea: 'Kurs nazywamy od strony kantoru: kantor **sprzedaje** euro drożej ($4{,}40\ \text{zł}$), a **kupuje** taniej ($4{,}25\ \text{zł}$). Gdy rodzina kupuje euro – płaci po kursie sprzedaży; gdy sprzedaje – dostaje po kursie kupna.'
parts:
  - label: 'a) Ile zapłaciła przed wyjazdem?'
    task: '150 \cdot 4{,}40\ \text{zł}'
    idea: 'Za każde euro płaci $4{,}40\ \text{zł}$, więc za $150$ euro – $150$ razy tyle.'
    steps:
      - eq: '150 \cdot 4{,}40'
        op: 'Przenosimy dziesiątkę: $150 = 15 \cdot 10$, a $10 \cdot 4{,}40 = 44$'
        why: 'Iloczyn się nie zmienia, gdy jeden czynnik podzielimy przez $10$, a drugi pomnożymy przez $10$. Dzięki temu znika przecinek.'
      - eq: '15 \cdot 44'
        op: 'Rozbijamy mnożenie: $10 \cdot 44 + 5 \cdot 44$'
        why: 'Dziesięć razy $44$ to $440$, a pięć razy $44$ to połowa z $440$, czyli $220$.'
      - eq: '440 + 220 = 660{,}00\ \text{zł}'
    final: '150 \cdot 4{,}40\ \text{zł} = 660{,}00\ \text{zł}'
  - label: 'b) Ile otrzymała po powrocie?'
    idea: 'Najpierw liczymy, ile euro zostało. Tylko tę część rodzina sprzedaje kantorowi – po kursie kupna $4{,}25\ \text{zł}$.'
    steps:
      - eq: '150 - 120 = 30\ \text{EUR}'
        op: 'Mnożymy przez kurs kupna $4{,}25\ \text{zł}$'
        why: 'Teraz to kantor kupuje euro od rodziny, więc płaci według niższego kursu – $4{,}25\ \text{zł}$ za każde euro.'
      - eq: '30 \cdot 4{,}25'
        op: 'Rozbijamy na złote i grosze: $30 \cdot 4 + 30 \cdot 0{,}25$'
        why: '$30 \cdot 4 = 120$, a $0{,}25\ \text{zł}$ to ćwierć złotego – $30$ ćwierci to $7{,}50\ \text{zł}$.'
      - eq: '120 + 7{,}50 = 127{,}50\ \text{zł}'
    final: '30 \cdot 4{,}25\ \text{zł} = 127{,}50\ \text{zł}'
```

```reveal
title: Zadanie 5 – paragon i miesięczny budżet
prompt: 'Janek ma miesięczny budżet $120\ \text{zł}$. W pierwszym tygodniu zrobił zakupy w warzywniaku: $1{,}25\ \text{kg}$ gruszek po $8{,}00\ \text{zł/kg}$ oraz $0{,}6\ \text{kg}$ śliwek po $7{,}50\ \text{zł/kg}$, a także kupił $2$ zeszyty po $4{,}25\ \text{zł/szt.}$ Ile łącznie wydał i jaki procent swojego miesięcznego budżetu jeszcze mu pozostał? (Oblicz najpierw kwotę pozostałą, a potem sprawdź, jaka to część ze $120\ \text{zł}$).'
hint: 'Policz trzy kwoty z paragonu, zsumuj je, odejmij od $120\ \text{zł}$ i zapisz pozostałą część jako prosty ułamek ze $120\ \text{zł}$!'
parts:
  - label: 'a) Ile łącznie wydał?'
    idea: 'Za towar na wagę płacimy cenę za kilogram razy liczbę kilogramów, za zeszyty – cenę za sztukę razy liczbę sztuk. Potem dodajemy wszystkie pozycje paragonu.'
    steps:
      - text: 'Gruszki:'
        eq: '1{,}25 \cdot 8 = 10{,}00\ \text{zł}'
        op: 'Teraz śliwki'
        why: '$1{,}25\ \text{kg}$ to $1\ \text{kg}$ i ćwierć kilograma: $8\ \text{zł}$ i jeszcze ćwierć z $8\ \text{zł}$, czyli $8 + 2 = 10\ \text{zł}$.'
      - text: 'Śliwki:'
        eq: '0{,}6 \cdot 7{,}50 = 4{,}50\ \text{zł}'
        op: 'Teraz zeszyty'
        why: '$0{,}6\ \text{kg}$ to $6$ dziesiątych kilograma. Jedna dziesiąta z $7{,}50\ \text{zł}$ to $0{,}75\ \text{zł}$, a $6 \cdot 0{,}75 = 4{,}50$.'
      - text: 'Zeszyty:'
        eq: '2 \cdot 4{,}25 = 8{,}50\ \text{zł}'
        op: 'Dodajemy trzy pozycje'
      - eq: '10{,}00 + 4{,}50 + 8{,}50 = 23{,}00\ \text{zł}'
    final: '\text{wydatki: } 23{,}00\ \text{zł}'
  - label: 'b) Jaki procent budżetu został?'
    idea: 'Odejmujemy wydatki od budżetu. Procent szacujemy łatwym klockiem: $10\%$ ze $120\ \text{zł}$ to $12\ \text{zł}$, więc $20\%$ to $24\ \text{zł}$.'
    steps:
      - eq: '120{,}00 - 23{,}00 = 97{,}00\ \text{zł}'
        op: 'Porównujemy wydatki z $20\%$ budżetu'
      - eq: '20\% \text{ ze } 120 = 24\ \text{zł}'
        op: 'Wydał mniej niż $20\%$, więc zostało ponad $80\%$'
        why: 'Cały budżet to $100\%$. Wydane $23\ \text{zł}$ to trochę mniej niż $24\ \text{zł}$, czyli mniej niż $20\%$ – więc to, co zostało, to więcej niż $100\% - 20\% = 80\%$.'
    final: '\text{zostało } 97{,}00\ \text{zł, czyli ponad } 80\%\ \text{budżetu}'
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
    explanation: |
      Składamy $15\%$ z klocków $10\%$ i $5\%$:

      $$
      10\% \text{ z } 240\ \text{zł} = 24\ \text{zł}, \qquad 5\% \text{ z } 240\ \text{zł} = 12\ \text{zł}
      $$

      Dodajemy oba klocki:

      $$
      24 + 12 = 36\ \text{zł}
      $$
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
    explanation: |
      Obliczamy rabat ($25\%$ to jedna czwarta ceny):

      $$
      1200 : 4 = 300\ \text{zł}
      $$

      Odejmujemy rabat od ceny początkowej:

      $$
      1200 - 300 = 900\ \text{zł}
      $$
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
    explanation: |
      Najpierw obniżamy cenę o $20\%$ (czyli o $30\ \text{zł}$):

      $$
      150 - 30 = 120\ \text{zł}
      $$

      Następnie podnosimy aktualną cenę o $25\%$ (ćwierć ze $120\ \text{zł}$ to znów $30\ \text{zł}$):

      $$
      120 + 30 = 150\ \text{zł}
      $$

      Ciekawy fakt: żeby odrobić obniżkę $-20\%$, trzeba podwyżki aż o $+25\%$!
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
    explanation: |
      Kupujesz walutę po kursie sprzedaży ($0{,}18\ \text{zł}$). Przesuwamy przecinek o $2$ miejsca w prawo:

      $$
      72 : 0{,}18 = 7200 : 18
      $$

      $$
      7200 : 18 = 400\ \text{CZK}
      $$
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
