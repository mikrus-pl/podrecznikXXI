---
title: "Sprawdzian: koło i okrąg"
kind: sprawdzian
requirements: ["kl7-8.3.7", "kl7-8.3.9"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz samodzielnie umiejętność obliczania długości okręgu, łuku, pola koła, wycinka i pierścienia oraz rozwiązywania zadań odwrotnych,'
  - 'zastosujesz wiedzę o kole i okręgu w zadaniach otwartych oraz problemach modelujących rzeczywiste obiekty,'
  - 'ocenisz swój poziom opanowania materiału i ustalisz, które zagadnienia warto jeszcze powtórzyć.'
keywords: [sprawdzian, liczba pi, długość okręgu, pole koła, pierścień kołowy, zadania odwrotne, modelowanie, samoocena]
---

## Zasady sprawdzianu

Przygotuj czystą kartkę, długopis i ołówek. Zaplanuj **45 minut** samodzielnej pracy bez zaglądania do podręcznika ani notatek!

- **Część I (zadania zamknięte 1–8):** po **1 punkcie** za każdą poprawną odpowiedź (razem **8 punktów**).
- **Część II (zadania otwarte 9–11):** po **3 punkty** za pełne rozwiązanie z obliczeniami i odpowiedzią (razem **9 punktów**).
- **Łącznie do zdobycia: 17 punktów.** Zwracaj uwagę, gdzie w poleceniu proszono o wynik dokładny z $\pi$, a gdzie o przybliżenie z $\pi \approx 3{,}14$!

```callout
kind: wskazowka
title: Dwie sekundy kontroli przed zaznaczeniem odpowiedzi
text: 'Zanim wybierzesz odpowiedź, sprawdź dwa najczęstsze punkty zapalne: 1) czy podana liczba to **promień $r$**, czy **średnica $d$**? 2) czy w zadaniu pytają o **długość / obwód**, czy o **pole**?'
```

## Część I – zadania zamknięte (8 punktów)

```quiz
title: 'Sprawdzian – część testowa (zadania 1–8)'
questions:
  - question: 'Zadanie 1. Okrąg ma średnicę równą $18\ \text{cm}$. Jaka jest dokładna długość tego okręgu?'
    options:
      - text: '$18\pi\ \text{cm}$'
        correct: true
      - text: '$36\pi\ \text{cm}$'
        feedback: 'Uważaj! $18\ \text{cm}$ to ŚREDNICA, więc $L = \pi d = 18\pi\ \text{cm}$ (promień to $9\ \text{cm}$).'
      - text: '$81\pi\ \text{cm}$'
        feedback: '$81\pi\ \text{cm}^2$ to pole koła, a pytanie dotyczy długości okręgu!'
      - text: '$9\pi\ \text{cm}$'
        feedback: '$9\pi\ \text{cm}$ to długość półokręgu (połowy tego okręgu).'
    explanation: 'Dla średnicy $d = 18\ \text{cm}$ korzystamy ze wzoru $L = \pi d = 18\pi\ \text{cm}$.'
  - question: 'Zadanie 2. Koło ma średnicę równą $14\ \text{cm}$. Jakie jest dokładne pole tego koła?'
    options:
      - text: '$49\pi\ \text{cm}^2$'
        correct: true
      - text: '$196\pi\ \text{cm}^2$'
        feedback: 'Najpierw podziel średnicę przez $2$: promień wynosi $r = 7\ \text{cm}$, a nie $14\ \text{cm}$!'
      - text: '$14\pi\ \text{cm}^2$'
        feedback: '$14\pi\ \text{cm}$ to długość okręgu, a nie pole koła.'
      - text: '$28\pi\ \text{cm}^2$'
        feedback: 'We wzorze $P = \pi r^2$ podnosimy promień do kwadratu: $7^2 = 49$.'
    explanation: 'Promień wynosi $r = 14 : 2 = 7\ \text{cm}$, stąd $P = \pi \cdot 7^2 = 49\pi\ \text{cm}^2$.'
  - question: 'Zadanie 3. Długość okręgu wynosi $24\pi\ \text{cm}$. Jakie jest pole koła ograniczonego tym okręgiem?'
    options:
      - text: '$144\pi\ \text{cm}^2$'
        correct: true
      - text: '$576\pi\ \text{cm}^2$'
        feedback: '$24\ \text{cm}$ to ŚREDNICA tego okręgu – promień wynosi $r = 12\ \text{cm}$!'
      - text: '$48\pi\ \text{cm}^2$'
        feedback: 'Promień to $12\ \text{cm}$, więc $r^2 = 12^2 = 144$, nie $48$.'
      - text: '$12\pi\ \text{cm}^2$'
        feedback: '$12\ \text{cm}$ to promień – trzeba go jeszcze podnieść do kwadratu we wzorze $\pi r^2$.'
    explanation: 'Z równania $2\pi r = 24\pi$ mamy $r = 12\ \text{cm}$, więc $P = \pi \cdot 12^2 = 144\pi\ \text{cm}^2$.'
  - question: 'Zadanie 4. Pole koła wynosi $25\pi\ \text{cm}^2$. Jaka jest długość okręgu ograniczającego to koło?'
    options:
      - text: '$10\pi\ \text{cm}$'
        correct: true
      - text: '$5\pi\ \text{cm}$'
        feedback: 'Promień wynosi $5\ \text{cm}$, więc długość okręgu to $2\pi r = 10\pi\ \text{cm}$, nie $5\pi\ \text{cm}$!'
      - text: '$50\pi\ \text{cm}$'
        feedback: 'Z równania $\pi r^2 = 25\pi$ najpierw wyciągnij pierwiastek ($r = 5$), a dopiero potem podstaw do $2\pi r$.'
      - text: '$10\ \text{cm}$'
        feedback: '$10\ \text{cm}$ to średnica – w długości okręgu nie wolno pominąć liczby $\pi$!'
    explanation: 'Skoro $\pi r^2 = 25\pi$, to $r = 5\ \text{cm}$, a stąd $L = 2\pi \cdot 5 = 10\pi\ \text{cm}$.'
  - question: 'Zadanie 5. Jaka jest długość łuku okręgu o promieniu $12\ \text{cm}$, opartego na kącie środkowym $60^\circ$?'
    options:
      - text: '$4\pi\ \text{cm}$'
        correct: true
      - text: '$24\pi\ \text{cm}$'
        feedback: '$24\pi\ \text{cm}$ to długość CAŁEGO okręgu – kąt $60^\circ$ to jego szósta część!'
      - text: '$6\pi\ \text{cm}$'
        feedback: '$6\pi\ \text{cm}$ to ćwiartka tego okręgu ($90^\circ$), a $60^\circ$ to $\frac{1}{6}$ okręgu.'
      - text: '$2\pi\ \text{cm}$'
        feedback: 'Cały okrąg ma $2\pi \cdot 12 = 24\pi\ \text{cm}$, a $\frac{1}{6} \cdot 24\pi = 4\pi\ \text{cm}$.'
    explanation: 'Kąt $60^\circ$ to $\frac{60^\circ}{360^\circ} = \frac{1}{6}$ okręgu: $l = \frac{1}{6} \cdot 2\pi \cdot 12 = 4\pi\ \text{cm}$.'
  - question: 'Zadanie 6. Jakie jest pole pierścienia kołowego o promieniu zewnętrznym $R = 9\ \text{cm}$ i wewnętrznym $r = 6\ \text{cm}$?'
    options:
      - text: '$45\pi\ \text{cm}^2$'
        correct: true
      - text: '$9\pi\ \text{cm}^2$'
        feedback: 'Uwaga na pułapkę! Odejmujemy kwadraty promieni ($9^2 - 6^2 = 81 - 36 = 45$), a nie $(9 - 6)^2 = 9$!'
      - text: '$117\pi\ \text{cm}^2$'
        feedback: 'Wewnętrzne koło wycinamy, więc jego pole ODEJMUJEMY ($81\pi - 36\pi$), a nie dodajemy.'
      - text: '$15\pi\ \text{cm}^2$'
        feedback: 'Sprawdź kwadraty: $9^2 = 81$ i $6^2 = 36$, a $81 - 36 = 45$.'
    explanation: 'Ze wzoru $P = \pi(R^2 - r^2) = \pi(9^2 - 6^2) = \pi(81 - 36) = 45\pi\ \text{cm}^2$.'
  - question: 'Zadanie 7. Koło roweru ma średnicę $60\ \text{cm}$. Jaką drogę przejechał rower, jeśli koło wykonało dokładnie $50$ pełnych obrotów (przyjmij $\pi \approx 3{,}14$)?'
    options:
      - text: '$94{,}2\ \text{m}$'
        correct: true
      - text: '$188{,}4\ \text{m}$'
        feedback: '$60\ \text{cm}$ to ŚREDNICA ($0{,}6\ \text{m}$), więc jeden obrót to $0{,}6 \cdot 3{,}14 = 1{,}884\ \text{m}$, a $50$ obrotów daje $94{,}2\ \text{m}$!'
      - text: '$30\ \text{m}$'
        feedback: 'Zapomniano pomnożyć średnicę przez $\pi$ przy liczeniu obwodu koła.'
      - text: '$942\ \text{m}$'
        feedback: 'Sprawdź przecinek! $60\ \text{cm} = 0{,}6\ \text{m}$, więc $50 \cdot 0{,}6 = 30\ \text{m}$, a $30 \cdot 3{,}14 = 94{,}2\ \text{m}$.'
    explanation: 'Jeden obrót to $0{,}6 \cdot 3{,}14 = 1{,}884\ \text{m}$. Po $50$ obrotach: $50 \cdot 1{,}884 = 94{,}2\ \text{m}$.'
  - question: 'Zadanie 8. Która opcja daje większą powierzchnię ciasta: jedna pizza o średnicy $36\ \text{cm}$ czy dwie pizze o średnicy $24\ \text{cm}$?'
    options:
      - text: 'Jedna pizza $36\ \text{cm}$ (więcej o $36\pi\ \text{cm}^2$).'
        correct: true
      - text: 'Dwie pizze $24\ \text{cm}$ (bo $24 + 24 = 48 > 36$).'
        feedback: 'Porównujemy pola, a nie sumy średnic: $18^2\pi = 324\pi$, a $2 \cdot 12^2\pi = 288\pi$!'
      - text: 'Obie opcje mają dokładnie taką samą powierzchnię.'
        feedback: 'Sprawdź dokładnie: $324\pi \neq 288\pi$.'
      - text: 'Dwie pizze $24\ \text{cm}$ (więcej o $12\pi\ \text{cm}^2$).'
        feedback: 'Policz jeszcze raz: dla $r = 18$ mamy $18^2 = 324$, a dla dwóch po $r = 12$ mamy $2 \cdot 144 = 288$.'
    explanation: 'Jedna pizza $36\ \text{cm}$ ($r = 18$): $324\pi\ \text{cm}^2$. Dwie pizze $24\ \text{cm}$ ($r = 12$): $2 \cdot 144\pi = 288\pi\ \text{cm}^2$. Różnica wynosi $324\pi - 288\pi = 36\pi\ \text{cm}^2$.'
```

## Część II – zadania otwarte (9 punktów)

Rozwiąż zadania 9–11 na swojej kartce z pełnymi obliczeniami, a dopiero potem otwórz klucz i przyznaj punkty!

```reveal
title: 'Zadanie 9 (3 pkt) – ogród w kształcie bieżni'
prompt: 'Ogród ma kształt prostokąta o wymiarach $20\ \text{m} \times 10\ \text{m}$, do którego obu krótszych boków (po $10\ \text{m}$) doklejono na zewnątrz po jednym półkolu o średnicy $10\ \text{m}$. Oblicz dokładny (z $\pi$) oraz przybliżony ($\pi \approx 3{,}14$) obwód i pole tego ogrodu.'
hint: 'Dwa półkola o średnicy $10\ \text{m}$ tworzą razem jedno pełne koło o promieniu $r = 5\ \text{m}$. Do obwodu nie wliczaj wewnętrznych krótszych boków prostokąta!'
answer: '**Rozwiązanie i punktacja:** 1. Promień półkoli: $r = 10 : 2 = 5\ \text{m}$; dwa półkola tworzą jedno pełne koło o promieniu $5\ \text{m}$ (**1 pkt** – za poprawny model i promień). 2. **Obwód ogrodu:** dwa proste boki po $20\ \text{m}$ plus pełny okrąg ($2\pi \cdot 5 = 10\pi\ \text{m}$): $Ob = \mathbf{(40 + 10\pi)\ \text{m}} \approx 40 + 31{,}4 = \mathbf{71{,}4\ \text{m}}$ (**1 pkt**). 3. **Pole ogrodu:** prostokąt ($20 \cdot 10 = 200\ \text{m}^2$) plus pełne koło ($\pi \cdot 5^2 = 25\pi\ \text{m}^2$): $P = \mathbf{(200 + 25\pi)\ \text{m}^2} \approx 200 + 78{,}5 = \mathbf{278{,}5\ \text{m}^2}$ (**1 pkt**).'
```

```reveal
title: 'Zadanie 10 (3 pkt) – kwadrat wpisany w koło'
prompt: 'Kwadrat o przekątnej długości $12\ \text{cm}$ wpisano w koło tak, że wszystkie cztery jego wierzchołki leżą na okręgu. Oblicz pole części koła leżącej poza kwadratem. Podaj wynik dokładny z $\pi$ oraz w przybliżeniu przy $\pi \approx 3{,}14$.'
hint: 'Przekątna wpisanego kwadratu jest średnicą koła, a pole kwadratu z przekątnej to $P_{\text{kw}} = \frac{d^2}{2}$!'
answer: '**Rozwiązanie i punktacja:** 1. Średnica koła to przekątna kwadratu: $d = 12\ \text{cm} \implies r = 6\ \text{cm}$. Pole koła: $P_{\text{koła}} = \pi \cdot 6^2 = 36\pi\ \text{cm}^2$ (**1 pkt**). 2. Pole kwadratu: $P_{\text{kw}} = \frac{d^2}{2} = \frac{12^2}{2} = 72\ \text{cm}^2$ (**1 pkt**). 3. Pole szukanej części poza kwadratem: $P = \mathbf{(36\pi - 72)\ \text{cm}^2} \approx 36 \cdot 3{,}14 - 72 = 113{,}04 - 72 = \mathbf{41{,}04\ \text{cm}^2}$ (**1 pkt**).'
```

```reveal
title: 'Zadanie 11 (3 pkt) – czy obrus przykryje okrągły stół?'
prompt: 'Okrągły blat stołu ma obwód równy $376{,}8\ \text{cm}$. Czy okrągły obrus o polu $14400\ \text{cm}^2$ przykryje cały ten blat? Zapisz obliczenia i uzasadnij odpowiedź (przyjmij $\pi \approx 3{,}14$).'
hint: 'Wyznacz najpierw promień blatu z jego obwodu ($2 \cdot 3{,}14 \cdot r = 376{,}8$), a potem policz pole blatu i porównaj je z polem obrusu!'
answer: '**Rozwiązanie i punktacja:** 1. Wyznaczenie promienia blatu stołu: $2 \cdot 3{,}14 \cdot r = 376{,}8 \implies 6{,}28 \cdot r = 376{,}8 \implies r = \frac{376{,}8}{6{,}28} = \mathbf{60\ \text{cm}}$ (**1 pkt**). 2. Pole blatu stołu: $P_{\text{blatu}} \approx 3{,}14 \cdot 60^2 = 3{,}14 \cdot 3600 = \mathbf{11304\ \text{cm}^2}$ (**1 pkt**). 3. Porównanie i wniosek: pole obrusu ($14400\ \text{cm}^2$) jest większe niż pole blatu ($11304\ \text{cm}^2$), więc promień obrusu jest większy od promienia blatu ($r_{\text{obr}} \approx \sqrt{14400 : 3{,}14} \approx 67{,}7\ \text{cm} > 60\ \text{cm}$). **Tak, obrus przykryje cały blat stołu** i będzie jeszcze zwisał na około $7{,}7\ \text{cm}$ z każdej strony (**1 pkt**).'
```

## Samoocena i plan dalszych kroków

Zsumuj punkty z części I i II (maksymalnie **17 punktów**):

| Zdobyte punkty | Ocena poziomu opanowania | Co warto zrobić dalej? |
| --- | --- | --- |
| **15–17 pkt** | Znakomicie! | Liczba $\pi$, koło i okrąg są w pełni opanowane – możesz przejść do Rozdziału 3 o graniastosłupach! |
| **11–14 pkt** | Bardzo dobrze | Świetny wynik! Przeanalizuj tylko 1–2 zadania, w których zabrakło punktów (sprawdź zwłaszcza promień kontra średnicę). |
| **8–10 pkt** | Dobry fundament, warto utrwalić | Wróć do wskazanej poniżej lekcji i rozwiąż na nowo zadania z sekcji „Poćwicz w praktyce”. |
| **0–7 pkt** | Czas na spokojną powtórkę | Przerób jeszcze raz tabelę porównawczą i fiszki z lekcji powtórkowej, a potem podejdź do sprawdzianu ponownie. |

### Gdzie wrócić po konkretny temat?

- Pomyłki w zadaniach **1, 3, 5** $\longrightarrow$ lekcja *Tajemnica liczby π i długość okręgu*
- Pomyłki w zadaniach **2, 4, 6, 10** $\longrightarrow$ lekcja *Pole koła, wycinka i pierścienia – skąd się bierze πr²?*
- Pomyłki w zadaniach **7, 8, 9, 11** $\longrightarrow$ lekcja *Rower, pizza i bieżnia: koło i okrąg w praktyce*
