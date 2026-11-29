---
title: "Sprawdzian: twierdzenie Pitagorasa i trójkąty szczególne"
kind: sprawdzian
requirements: ["kl7-8.3.4", "kl7-8.3.5"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz samodzielnie opanowanie twierdzenia Pitagorasa, twierdzenia odwrotnego oraz trójkątów 45°–45°–90° i 30°–60°–90°,'
  - 'rozwiążesz zadania zamknięte i otwarte w formule zbliżonej do sprawdzianu klasowego oraz egzaminu ósmoklasisty,'
  - 'ocenisz swój wynik według skali punktowej i zaplanujesz, które zagadnienia wymagają jeszcze krótkiej powtórki.'
keywords: [sprawdzian, twierdzenie Pitagorasa, twierdzenie odwrotne, trójkąt 45-45-90, trójkąt 30-60-90, układ współrzędnych, samoocena]
---

## Zasady sprawdzianu

Przygotuj czystą kartkę, długopis i ołówek do rysunków pomocniczych. Na cały sprawdzian przeznacz **45 minut** – bez zaglądania do notatek!

- **Część I (zadania zamknięte 1–9):** po **1 punkcie** za każdą poprawną odpowiedź (razem **9 punktów**).
- **Część II (zadania otwarte 10–12):** po **3 punkty** za pełne rozwiązanie z obliczeniami i odpowiedzią (razem **9 punktów**).
- **Łącznie do zdobycia: 18 punktów.** Dopiero po zapisaniu własnych rozwiązań odsłoń klucz w zadaniach otwartych i zlicz punkty w tabeli samooceny!

```callout
kind: wskazowka
title: Jak nie stracić łatwych punktów?
text: 'Przy każdym zadaniu narysuj choćby mały szkic i oznacz dane długości. Sprawdzaj dokładnie, czy pytanie dotyczy **boku**, **wysokości**, **obwodu**, czy **pola**, oraz czy podana jest **przekątna**, czy **bok**!'
```

## Część I – zadania zamknięte (9 punktów)

```quiz
title: 'Sprawdzian – część testowa (zadania 1–9)'
questions:
  - question: 'Zadanie 1. Przyprostokątne trójkąta prostokątnego mają długości $9\ \text{cm}$ i $12\ \text{cm}$. Jaką długość ma przeciwprostokątna tego trójkąta?'
    options:
      - text: '$15\ \text{cm}$'
        correct: true
      - text: '$21\ \text{cm}$'
        feedback: 'W twierdzeniu Pitagorasa dodajemy kwadraty boków ($9^2 + 12^2 = 225$), a nie same boki.'
      - text: '$\sqrt{63}\ \text{cm}$'
        feedback: 'Tutaj szukasz najdłuższego boku (przeciwprostokątnej), więc kwadraty dodajemy, nie odejmujemy.'
      - text: '$14\ \text{cm}$'
        feedback: 'Sprawdź: $14^2 = 196$, a $81 + 144 = 225 = 15^2$.'
    explanation: 'Mamy $c^2 = 9^2 + 12^2 = 81 + 144 = 225$, więc $c = 15\ \text{cm}$ (trzykrotność trójki $3, 4, 5$).'
  - question: 'Zadanie 2. Przeciwprostokątna trójkąta prostokątnego ma długość $13\ \text{cm}$, a jedna z przyprostokątnych ma długość $5\ \text{cm}$. Jakie jest pole tego trójkąta?'
    options:
      - text: '$30\ \text{cm}^2$'
        correct: true
      - text: '$12\ \text{cm}^2$'
        feedback: '$12\ \text{cm}$ to długość drugiej przyprostokątnej – trzeba jeszcze policzyć pole: $\frac{1}{2} \cdot 5 \cdot 12$.'
      - text: '$60\ \text{cm}^2$'
        feedback: 'We wzorze na pole trójkąta prostokątnego pamiętaj o podzieleniu przez $2$: $\frac{5 \cdot 12}{2} = 30\ \text{cm}^2$.'
      - text: '$32{,}5\ \text{cm}^2$'
        feedback: 'Do wzoru na pole trójkąta prostokątnego wstawiamy przyprostokątne ($5$ i $12$), a nie przeciwprostokątną ($13$)!'
    explanation: 'Druga przyprostokątna: $b = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = 12\ \text{cm}$. Pole: $P = \frac{1}{2} \cdot 5 \cdot 12 = 30\ \text{cm}^2$.'
  - question: 'Zadanie 3. Która z poniższych trójek długości boków tworzy trójkąt prostokątny?'
    options:
      - text: '$10\ \text{cm}$, $24\ \text{cm}$, $26\ \text{cm}$'
        correct: true
      - text: '$5\ \text{cm}$, $7\ \text{cm}$, $9\ \text{cm}$'
        feedback: 'Sprawdź: $5^2 + 7^2 = 25 + 49 = 74 \neq 81 = 9^2$.'
      - text: '$6\ \text{cm}$, $9\ \text{cm}$, $12\ \text{cm}$'
        feedback: 'Sprawdź: $6^2 + 9^2 = 36 + 81 = 117 \neq 144 = 12^2$.'
      - text: '$8\ \text{cm}$, $12\ \text{cm}$, $15\ \text{cm}$'
        feedback: 'Sprawdź: $8^2 + 12^2 = 64 + 144 = 208 \neq 225 = 15^2$.'
    explanation: 'Dla $10, 24, 26$: $10^2 + 24^2 = 100 + 576 = 676 = 26^2$ (dwukrotność trójki $5, 12, 13$). Z twierdzenia odwrotnego trójkąt jest prostokątny.'
  - question: 'Zadanie 4. Przekątne rombu mają długości $12\ \text{cm}$ i $16\ \text{cm}$. Ile wynosi obwód tego rombu?'
    options:
      - text: '$40\ \text{cm}$'
        correct: true
      - text: '$10\ \text{cm}$'
        feedback: '$10\ \text{cm}$ to długość jednego boku rombu – obwód to cztery takie boki.'
      - text: '$80\ \text{cm}$'
        feedback: 'Przekątne rombu dzielą się na POŁOWY ($6\ \text{cm}$ i $8\ \text{cm}$), więc bok ma $10\ \text{cm}$, nie $20\ \text{cm}$!'
      - text: '$56\ \text{cm}$'
        feedback: 'Obwodu rombu nie liczy się z sumy przekątnych – najpierw wyznacz bok z twierdzenia Pitagorasa.'
    explanation: 'Połowy przekątnych to $6\ \text{cm}$ i $8\ \text{cm}$, więc bok rombu wynosi $\sqrt{6^2 + 8^2} = 10\ \text{cm}$, a obwód $4 \cdot 10 = 40\ \text{cm}$.'
  - question: 'Zadanie 5. W układzie współrzędnych dane są punkty $A = (-3, 4)$ i $B = (5, -2)$. Jaka jest długość odcinka $AB$?'
    options:
      - text: '$10$'
        correct: true
      - text: '$14$'
        feedback: '$8 + 6 = 14$ to suma przesunięć w poziomie i pionie, a długość odcinka liczymy z $\sqrt{8^2 + 6^2}$.'
      - text: '$\sqrt{8}$'
        feedback: 'Uważaj na znaki! Od $-3$ do $5$ jest $\Delta x = 8$, a od $4$ do $-2$ jest $\Delta y = -6$.'
      - text: '$\sqrt{28}$'
        feedback: 'Kwadrat liczby ujemnej jest dodatni: $(-6)^2 = 36$, więc pod pierwiastkiem mamy $64 + 36 = 100$.'
    explanation: 'Mamy $\Delta x = 5 - (-3) = 8$ oraz $\Delta y = -2 - 4 = -6$, stąd $\lvert AB \rvert = \sqrt{8^2 + (-6)^2} = \sqrt{64 + 36} = 10$.'
  - question: 'Zadanie 6. Przekątna kwadratu ma długość $8\ \text{cm}$. Jakie jest pole tego kwadratu?'
    options:
      - text: '$32\ \text{cm}^2$'
        correct: true
      - text: '$64\ \text{cm}^2$'
        feedback: '$64\ \text{cm}^2$ to pole kwadratu o BOKU $8\ \text{cm}$, a tutaj $8\ \text{cm}$ ma przekątna!'
      - text: '$16\ \text{cm}^2$'
        feedback: 'Sprawdź wzór: $P = \frac{d^2}{2} = \frac{8^2}{2} = \frac{64}{2} = 32\ \text{cm}^2$.'
      - text: '$16\sqrt{2}\ \text{cm}^2$'
        feedback: 'Bok to $4\sqrt{2}\ \text{cm}$, więc jego kwadrat to $(4\sqrt{2})^2 = 16 \cdot 2 = 32\ \text{cm}^2$ (bez pierwiastka).'
    explanation: 'Ze wzoru na pole kwadratu z przekątnej: $P = \frac{d^2}{2} = \frac{64}{2} = 32\ \text{cm}^2$.'
  - question: 'Zadanie 7. W trójkącie prostokątnym o kątach ostrych $30^\circ$ i $60^\circ$ najkrótszy bok ma długość $7\ \text{cm}$. Jaki jest obwód tego trójkąta?'
    options:
      - text: '$(21 + 7\sqrt{3})\ \text{cm}$'
        correct: true
      - text: '$(21 + 7\sqrt{2})\ \text{cm}$'
        feedback: 'W trójkącie $30^\circ$–$60^\circ$–$90^\circ$ pojawia się $\sqrt{3}$, a nie $\sqrt{2}$!'
      - text: '$28\sqrt{3}\ \text{cm}$'
        feedback: 'Nie można dodawać liczb bez pierwiastka i z pierwiastkiem w jedną liczbę: $21 + 7\sqrt{3} \neq 28\sqrt{3}$!'
      - text: '$(14 + 7\sqrt{3})\ \text{cm}$'
        feedback: 'Pamiętaj o dodaniu wszystkich TRZECH boków: $7 + 14 + 7\sqrt{3} = 21 + 7\sqrt{3}\ \text{cm}$.'
    explanation: 'Boki tego trójkąta to $7\ \text{cm}$, $14\ \text{cm}$ i $7\sqrt{3}\ \text{cm}$, więc obwód wynosi $7 + 14 + 7\sqrt{3} = (21 + 7\sqrt{3})\ \text{cm}$.'
  - question: 'Zadanie 8. Jakie jest pole trójkąta równobocznego o boku długości $12\ \text{cm}$?'
    options:
      - text: '$36\sqrt{3}\ \text{cm}^2$'
        correct: true
      - text: '$6\sqrt{3}\ \text{cm}^2$'
        feedback: '$6\sqrt{3}\ \text{cm}$ to wysokość tego trójkąta, a pytanie dotyczy jego pola!'
      - text: '$72\sqrt{3}\ \text{cm}^2$'
        feedback: 'We wzorze $P = \frac{a^2\sqrt{3}}{4}$ dzielimy przez $4$, nie przez $2$: $\frac{144\sqrt{3}}{4} = 36\sqrt{3}\ \text{cm}^2$.'
      - text: '$144\sqrt{3}\ \text{cm}^2$'
        feedback: 'Zapomniano podzielić przez $4$ we wzorze na pole trójkąta równobocznego.'
    explanation: 'Ze wzoru $P = \frac{a^2\sqrt{3}}{4}$ otrzymujemy $\frac{12^2\sqrt{3}}{4} = \frac{144\sqrt{3}}{4} = 36\sqrt{3}\ \text{cm}^2$.'
  - question: 'Zadanie 9. Drabina o długości $6{,}5\ \text{m}$ opiera się o pionową ścianę, a jej podstawa stoi na płaskim podłożu w odległości $2{,}5\ \text{m}$ od ściany. Na jaką wysokość sięga czubek drabiny?'
    options:
      - text: '$6\ \text{m}$'
        correct: true
      - text: '$4\ \text{m}$'
        feedback: 'Nie odejmujemy samych długości ($6{,}5 - 2{,}5$), lecz ich kwadraty: $\sqrt{6{,}5^2 - 2{,}5^2}$.'
      - text: '$5\ \text{m}$'
        feedback: 'Sprawdź: $5^2 + 2{,}5^2 = 25 + 6{,}25 = 31{,}25 \neq 42{,}25 = 6{,}5^2$.'
      - text: '$7\ \text{m}$'
        feedback: 'Czubek drabiny nie może sięgać wyżej niż wynosi długość samej drabiny ($6{,}5\ \text{m}$)!'
    explanation: 'Mamy $h^2 = 6{,}5^2 - 2{,}5^2 = 42{,}25 - 6{,}25 = 36$, więc $h = 6\ \text{m}$.'
```

## Część II – zadania otwarte (9 punktów)

Zapisz pełne obliczenia na swojej kartce. Po zakończeniu pracy odsłoń klucz i przyznaj sobie punkty według podanych kryteriów.

```reveal
title: 'Zadanie 10 (3 pkt) – pole trapezu równoramiennego'
prompt: 'Trapez równoramienny ma podstawy długości $22\ \text{cm}$ i $10\ \text{cm}$ oraz ramię długości $10\ \text{cm}$. Oblicz pole tego trapezu.'
hint: 'Opuść dwie wysokości z końców krótszej podstawy i wyznacz długość odciętych odcinków przy dłuższej podstawie.'
answer: '**Rozwiązanie i punktacja:** 1. Odcinek odcięty przez wysokość z każdej strony dłuższej podstawy: $\frac{22 - 10}{2} = 6\ \text{cm}$ (**1 pkt**). 2. Wysokość trapezu z twierdzenia Pitagorasa: $h^2 + 6^2 = 10^2 \implies h^2 = 100 - 36 = 64 \implies h = 8\ \text{cm}$ (**1 pkt**). 3. Pole trapezu: $P = \frac{22 + 10}{2} \cdot 8 = 16 \cdot 8 = \mathbf{128\ \text{cm}^2}$ (**1 pkt**).'
```

```reveal
title: 'Zadanie 11 (3 pkt) – trójkąt 30°–60°–90° z usuwaniem niewymierności'
prompt: 'W trójkącie prostokątnym o jednym z kątów ostrych równym $30^\circ$ dłuższa przyprostokątna ma długość $9\ \text{cm}$. Oblicz obwód i pole tego trójkąta.'
hint: 'Dłuższa przyprostokątna leży naprzeciw kąta $60^\circ$, więc odpowiada zapisowi $a\sqrt{3} = 9$.'
answer: '**Rozwiązanie i punktacja:** 1. Wyznaczenie krótszej przyprostokątnej (naprzeciw $30^\circ$): $a\sqrt{3} = 9 \implies a = \frac{9}{\sqrt{3}} = \frac{9\sqrt{3}}{3} = 3\sqrt{3}\ \text{cm}$ (**1 pkt**). 2. Wyznaczenie przeciwprostokątnej i obwodu: $c = 2a = 6\sqrt{3}\ \text{cm}$, stąd $Ob = 9 + 3\sqrt{3} + 6\sqrt{3} = \mathbf{(9 + 9\sqrt{3})\ \text{cm}}$ (**1 pkt**). 3. Pole trójkąta prostokątnego: $P = \frac{1}{2} \cdot 9 \cdot 3\sqrt{3} = \frac{27\sqrt{3}}{2} = \mathbf{13{,}5\sqrt{3}\ \text{cm}^2}$ (**1 pkt**).'
```

```reveal
title: 'Zadanie 12 (3 pkt) – trójkąt w układzie współrzędnych i test na kąt prosty'
prompt: 'W układzie współrzędnych dane są punkty $A = (-1, -2)$, $B = (5, -2)$ oraz $C = (2, 2)$. Oblicz obwód i pole trójkąta $ABC$, a następnie sprawdź za pomocą twierdzenia odwrotnego do twierdzenia Pitagorasa, czy ten trójkąt jest prostokątny.'
hint: 'Odcinek $AB$ jest poziomy (oba końce mają $y = -2$). Długości $AC$ i $BC$ policz z kratek!'
answer: '**Rozwiązanie i punktacja:** 1. Długości boków i obwód: $\lvert AB \rvert = 5 - (-1) = 6$; $\lvert AC \rvert = \sqrt{(2 - (-1))^2 + (2 - (-2))^2} = \sqrt{3^2 + 4^2} = 5$; $\lvert BC \rvert = \sqrt{(5 - 2)^2 + (-2 - 2)^2} = \sqrt{3^2 + (-4)^2} = 5$. Stąd **$Ob = 6 + 5 + 5 = 16$** (**1 pkt**). 2. Pole: podstawa $AB = 6$, wysokość opuszczona z $C(2, 2)$ na prostą $y = -2$ wynosi $h = 2 - (-2) = 4$, więc **$P = \frac{1}{2} \cdot 6 \cdot 4 = 12$** (**1 pkt**). 3. Test na kąt prosty: najdłuższy bok to $6$. Sprawdzamy: $5^2 + 5^2 = 25 + 25 = 50$, a $6^2 = 36$. Ponieważ $50 \neq 36$, trójkąt $ABC$ **nie jest prostokątny** (**1 pkt**).'
```

## Samoocena i plan dalszych kroków

Podlicz swoje punkty z obu części (maksymalnie **18 punktów**) i sprawdź, co mówi Twój wynik:

| Zdobyte punkty | Ocena poziomu opanowania | Co warto zrobić dalej? |
| --- | --- | --- |
| **16–18 pkt** | Znakomicie! | Masz pełną swobodę w całym dziale – możesz śmiało ruszać do Rozdziału 2 o liczbie $\pi$ i kole! |
| **12–15 pkt** | Bardzo dobrze | Solidna podstawa! Zerknij tylko na te 1–2 zadania, w których zabrakło punktów, i zanotuj, czy była to pomyłka rachunkowa, czy wybór wzoru. |
| **8–11 pkt** | Dobry start, wymaga utrwalenia | Wróć do konkretnej lekcji odpowiadającej zadaniom z błędami i rozwiąż po 2 zadania z sekcji „Poćwicz w praktyce”. |
| **0–7 pkt** | Czas na spokojną powtórkę | Przerób jeszcze raz mapę rozdziału i fiszki z lekcji powtórkowej, a potem podejdź do sprawdzianu ponownie za 2 dni. |

### Gdzie wrócić po konkretny temat?

- Pomyłki w zadaniach **1, 2, 3** $\longrightarrow$ lekcja *Twierdzenie Pitagorasa: skąd się bierze a² + b² = c²?*
- Pomyłki w zadaniach **4, 5, 10, 12** $\longrightarrow$ lekcja *Pitagoras w czworokątach, trójkątach i układzie współrzędnych*
- Pomyłka w zadaniu **6** $\longrightarrow$ lekcja *Trójkąt 45°–45°–90° i przekątna kwadratu*
- Pomyłki w zadaniach **7, 8, 11** $\longrightarrow$ lekcja *Trójkąt 30°–60°–90° i wysokość trójkąta równobocznego*
- Pomyłka w zadaniu **9** $\longrightarrow$ lekcja *Pitagoras w świecie realnym: drabina, dach, ekran i najkrótsza droga*
