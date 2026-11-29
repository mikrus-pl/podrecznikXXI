---
title: "Po co litery w matematyce? Budujemy wyrażenia algebraiczne"
requirements: ["kl4-6.3.1", "kl4-6.3.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego w matematyce używamy liter jako „pudełek na liczby”,'
  - 'zapiszesz proste zależności z codziennego życia za pomocą wyrażeń algebraicznych,'
  - 'zrozumiesz zasadę ukrytego znaku mnożenia w zapisach takich jak 3x czy 2(a + b),'
  - 'odczytasz sens prostych wzorów z życia codziennego i geometrii.'
keywords: [wyrażenie algebraiczne, zmienna, litera zamiast liczby, wzór, zapis algebraiczny]
---

## Jeden przepis zamiast stu obliczeń

Wyobraź sobie, że prowadzisz szkolny sklepik. Jedna bułka z serem kosztuje **$3\ \text{zł}$**, a mały kartonik soku jabłkowego zawsze **$5\ \text{zł}$**. Podchodzi pierwsza osoba i kupuje $1$ bułkę i sok – płaci $3 \cdot 1 + 5 = 8\ \text{zł}$. Druga osoba bierze $2$ bułki i sok – płaci $3 \cdot 2 + 5 = 11\ \text{zł}$. Trzecia zamawia aż $4$ bułki i sok – płaci $3 \cdot 4 + 5 = 17\ \text{zł}$.

Zauważ, że za każdym razem robisz dokładnie ten sam rachunek, tylko jedna liczba wciąż się zmienia – liczba kupionych bułek! Gdyby trzeba było wypisać osobną kartkę z cennikiem dla $1, 2, 3, 4, \dots, 50$ bułek, na ladzie zabrakłoby miejsca. Zamiast tego matematycy robią sprytny skrót: stawiają na pustym miejscu **etykietę pudełka**, czyli zwykłą literę – na przykład $x$ – i piszą jeden krótki przepis na wszystkie możliwe zakupy naraz:

$$3x + 5$$

Do pudełka z napisem **$x$** można włożyć dowolną liczbę bułek: $1$, $2$, $4$ albo nawet $10$. A przepis $3x + 5$ od razu mówi, ile trzeba zapłacić w złotówkach!

```callout
kind: definicja
title: 'Czym jest zmienna i wyrażenie algebraiczne?'
text: |-
  **Zmienna** to litera (np. $x$, $n$, $a$, $k$), która działa jak podpisane pudełko na liczbę – możemy wstawiać w jej miejsce różne wartości liczbowe.

  **Wyrażenie algebraiczne** to poprawny zapis zbudowany z liczb, liter (zmiennych), znaków działań ($+$, $-$, $\cdot$, $:$, kreski ułamkowej) oraz ewentualnie nawiasów – na przykład $3x + 5$, $n - 4$, $\frac{a}{2}$ albo $2(a + b)$.
```

```callout
kind: ciekawostka
title: 'Czy to musi być zawsze litera x?'
text: |-
  Wcale nie! Możesz użyć dowolnej litery, która ułatwia skojarzenie z treścią zadania: $c$ jak cena, $n$ jak liczba (od łacińskiego *numerus*), $t$ jak czas (*tempus*), $a$ i $b$ jak boki prostokąta. Litera $x$ jest po prostu najsłynniejszą bohaterką algebry, bo w XVII wieku spopularyzował ją francuski matematyk René Descartes (Kartezjusz).
```

## Ukryty znak mnożenia i najczęstsze pułapki zapisu

W algebrze matematycy są mistrzami zwięzłości. Ponieważ znak mnożenia w postaci krzyżyka ($\times$) łatwo pomylić z literą $x$, a kropkę ($\cdot$) można czasem przeoczyć, przyjęto bardzo wygodną umowę:

- zamiast $3 \cdot x$ piszemy po prostu **$3x$**,
- zamiast $1 \cdot x$ piszemy samo **$x$** (jedynkę przed literą pomijamy),
- zamiast $2 \cdot (a + b)$ piszemy **$2(a + b)$**,
- zamiast $a \cdot b$ można napisać **$ab$**.

```callout
kind: uwaga
title: 'Uwaga: między dwiema liczbami znak mnożenia NIE znika!'
text: |-
  Pomiędzy liczbą a literą możemy opuścić kropkę: $3x$ oznacza zawsze $3 \cdot x$.

  Ale między **dwiema liczbami** kropka musi zostać! Gdy w miejsce $x$ wstawimy liczbę $5$, to z zapisu $3x$ robi się $3 \cdot 5 = 15$, a **nigdy** nie $35$!

  Zwróć też uwagę na kolejność w odejmowaniu i dzieleniu:
  - wyrażenie $n - 4$ oznacza „o $4$ mniej niż $n$”, a $4 - n$ oznacza „o $n$ mniej niż $4$” – to nie jest to samo!
  - wyrażenie $\frac{a}{2}$ (czyli $a : 2$) to połowa liczby $a$, natomiast $\frac{2}{a}$ to liczba $2$ podzielona przez $a$.
```

## Słownik polsko-algebraiczny

Jak tłumaczyć zwykłe polskie zdania na język wyrażeń algebraicznych? Spójrz na poniższą tabelę – to kilka kluczowych zwrotów, które pojawiają się niemal w każdym zadaniu.

| Zdanie po polsku | Co się dzieje z liczbą? | Wyrażenie algebraiczne |
| :--- | :--- | :--- |
| liczba o $5$ większa od $x$ | dodajemy $5$ | $x + 5$ |
| liczba o $4$ mniejsza od $n$ | odejmujemy $4$ od $n$ | $n - 4$ |
| liczba $3$ razy większa od $x$ (trzykrotność $x$) | mnożymy przez $3$ | $3x$ |
| połowa liczby $a$ (liczba $2$ razy mniejsza od $a$) | dzielimy przez $2$ | $\frac{a}{2}$ lub $a : 2$ |
| cena $x$ bułek po $3\ \text{zł}$ i soku za $5\ \text{zł}$ | mnożymy $x$ przez $3$, potem dodajemy $5$ | $3x + 5$ |
| podwojona suma liczb $a$ i $b$ | najpierw dodajemy w nawiasie, potem mnożymy przez $2$ | $2(a + b)$ |
| liczba o $1$ większa od całkowitej liczby $k$ (kolejna) | przesuwamy się o $1$ w prawo | $k + 1$ |
| reszta z banknotu $50\ \text{zł}$ po wydaniu $c\ \text{zł}$ | od $50$ odejmujemy wydatek $c$ | $50 - c$ |

```steps
title: 'Jak zamienić opis z życia na wyrażenie algebraiczne?'
steps:
  - icon: '📦'
    title: 'Znajdź wielkość, która może się zmieniać'
    text: 'Przeczytaj opis i wskaż, jaką literą oznaczono zmienną wielkość – na przykład $n$ oznacza liczbę biletów do kina, a $a$ oznacza wiek Zuzi w latach.'
  - icon: '🔢'
    title: 'Przetestuj w myślach jedną konkretną liczbę'
    text: 'Jeśli wahasz się, jakie działanie zapisać, podstaw na próbę łatwą liczbę, np. $10$. Pytanie: „ile lat ma brat o $4$ lata młodszy od $10$-latki?” od razu podpowiada odejmowanie: $10 - 4$.'
  - icon: '✏️'
    title: 'Zastąp próbną liczbę literą'
    text: 'W miejscu wybranej na próbę liczby $10$ wpisz literę z zadania: z $10 - 4$ powstaje gotowe wyrażenie $n - 4$.'
  - icon: '🔍'
    title: 'Sprawdź, czy potrzebny jest nawias'
    text: 'Gdy najpierw coś dodajesz lub odejmujesz, a dopiero cały wynik mnożysz albo dzielisz, użyj nawiasu lub długiej kreski ułamkowej: np. $3(x + 2)$ albo $\frac{a + b}{2}$.'
done: 'Gotowe – wyrażenie wiernie opisuje sytuację!'
```

## Proste wzory bez żadnego strachu

Kiedy pomiędzy literą oznaczającą wynik a wyrażeniem algebraicznym postawimy znak równości $=$, powstaje **wzór**. Z wieloma wzorami masz już do czynienia od dawna – spójrz, jak prosty jest ich sens:

- **Obwód kwadratu** o boku $a$: $\text{Obw} = 4a$ (cztery jednakowe boki po $a$).
- **Pole prostokąta** o bokach $a$ i $b$: $P = ab$ (długość razy szerokość).
- **Droga w ruchu jednostajnym**: $s = vt$ (prędkość $v$ pomnożona przez czas $t$).
- **Średnica koła** o promieniu $r$: $d = 2r$ (średnica jest dwa razy dłuższa od promienia).
- **Koszt grupowego wejścia do muzeum**: $K = 18n + 40$ (każdy z $n$ biletów kosztuje $18\ \text{zł}$, a przewodnik dla całej grupy zawsze $40\ \text{zł}$).

```callout
kind: zapamietaj
title: 'Wzór to przepis z podpisem'
text: |-
  Wzór taki jak $K = 18n + 40$ nie jest żadną tajemną zaklętą formułą. Wystarczy przeczytać go po polsku od lewej do prawej:
  „Całkowity koszt $K$ to $18\ \text{zł}$ pomnożone przez liczbę osób $n$, plus $40\ \text{zł}$ stałej opłaty”.
```

## Poćwicz w praktyce

```match
title: 'Połącz polski opis z odpowiednim wyrażeniem algebraicznym'
pairs:
  - { left: 'liczba o $6$ mniejsza od $x$', right: '$x - 6$' }
  - { left: 'liczba $6$ razy większa od $x$', right: '$6x$' }
  - { left: 'połowa sumy liczb $a$ i $b$', right: '$\frac{a + b}{2}$' }
  - { left: 'cena $n$ zeszytów po $4\ \text{zł}$ i długopisu za $7\ \text{zł}$', right: '$4n + 7$' }
  - { left: 'liczba o $5$ większa od dwukrotności $k$', right: '$2k + 5$' }
  - { left: 'reszta ze $100\ \text{zł}$ po zakupie książki za $p\ \text{zł}$', right: '$100 - p$' }
```

```reveal
title: 'Zadanie 1 – rodzinny wiek'
prompt: 'Maja ma obecnie $m$ lat. Zapisz za pomocą wyrażeń algebraicznych: a) ile lat będzie miała Maja za $5$ lat, b) ile lat ma jej brat, który jest od niej o $3$ lata młodszy, c) ile lat ma jej mama, która jest $3$ razy starsza od Mai, d) ile lat miał tata Mai $2$ lata temu, jeśli teraz ma $t$ lat.'
hint: 'Wstaw sobie na chwilę w myślach, że Maja ma $12$ lat, zapisz każde działanie, a potem zamień $12$ z powrotem na literę $m$.'
answer: |-
  - a) Za $5$ lat Maja będzie miała **$m + 5$** lat.
  - b) Brat młodszy o $3$ lata ma **$m - 3$** lat.
  - c) Mama $3$ razy starsza ma **$3m$** lat.
  - d) Dwa lata temu tata miał **$t - 2$** lat.
```

```reveal
title: 'Zadanie 2 – wypożyczalnia rowerów'
prompt: 'Wypożyczenie roweru w parku kosztuje $10\ \text{zł}$ opłaty startowej oraz $8\ \text{zł}$ za każdą godzinę jazdy. a) Zapisz wzór na całkowity koszt $K$ wypożyczenia roweru na $h$ godzin. b) Odczytaj, co oznacza podobny wzór w sąsiedniej wypożyczalni: $K = 12h + 5$.'
hint: 'Zastanów się, która kwota zależy od liczby godzin $h$, a którą płaci się tylko raz – na starcie.'
answer: |-
  - a) Za $h$ godzin jazdy płacimy $8h\ \text{zł}$, a na starcie dokładamy $10\ \text{zł}$, więc wzór to: **$K = 8h + 10$** (lub $K = 10 + 8h$).
  - b) Wzór $K = 12h + 5$ oznacza, że w sąsiedniej wypożyczalni opłata startowa wynosi **$5\ \text{zł}$**, a każda godzina jazdy kosztuje **$12\ \text{zł}$**.
```

```reveal
title: 'Zadanie 3 – dwa razy większe czy dwa razy mniejsze?'
prompt: 'Na półce leży $a$ jabłek. W koszyku jest o $4$ jabłka więcej niż na półce, a na talerzu leży połowa tego, co na półce. Zapisz wyrażenia oznaczające: a) liczbę jabłek w koszyku, b) liczbę jabłek na talerzu, c) łączną liczbę jabłek na półce i w koszyku.'
hint: 'Połowę liczby $a$ najwygodniej zapisać ułamkiem $\frac{a}{2}$. W podpunkcie c dodaj $a$ oraz wyrażenie z podpunktu a.'
answer: |-
  - a) W koszyku: **$a + 4$** jabłek.
  - b) Na talerzu: **$\frac{a}{2}$** (lub $a : 2$) jabłek.
  - c) Razem na półce i w koszyku: **$a + (a + 4)$**, co można zapisać krócej jako **$2a + 4$** (bo jedno pudełko $a$ plus drugie pudełko $a$ to dwa pudełka $2a$).
```

## Sprawdź się

```quiz
title: 'Budowanie wyrażeń algebraicznych'
questions:
  - question: 'Które wyrażenie oznacza liczbę o $7$ mniejszą od liczby $n$?'
    options:
      - text: '$n - 7$'
        correct: true
      - text: '$7 - n$'
        feedback: 'Uważaj na kolejność w odejmowaniu! Jeśli $n = 10$, to liczba o $7$ mniejsza od $10$ wynosi $10 - 7 = 3$, a nie $7 - 10$.'
      - text: '$\frac{n}{7}$'
        feedback: 'Dzielenie przez $7$ oznacza liczbę $7$ razy mniejszą, a nie o $7$ mniejszą.'
      - text: '$7n$'
        feedback: 'Zapis $7n$ oznacza $7 \cdot n$, czyli liczbę $7$ razy większą.'
    explanation: 'Zwrot „o $7$ mniej niż $n$” przekłada się na odejmowanie $7$ od liczby $n$, czyli $n - 7$.'
  - question: 'Bilet normalny na basen kosztuje $16\ \text{zł}$, a wypożyczenie czepka $4\ \text{zł}$. Które wyrażenie opisuje koszt wejścia $x$ osób, jeśli tylko jedna osoba wypożyczyła czepek?'
    options:
      - text: '$16x + 4$'
        correct: true
      - text: '$20x$'
        feedback: 'Wyrażenie $20x$ (czyli $(16 + 4)x$) oznaczałoby, że każda z $x$ osób wypożycza czepek.'
      - text: '$4x + 16$'
        feedback: 'Bilet kosztuje $16\ \text{zł}$ od osoby, więc to $16$ mnożymy przez liczbę osób $x$.'
      - text: '$16 + x + 4$'
        feedback: 'Liczbę osób $x$ trzeba pomnożyć przez cenę jednego biletu, a nie dodać.'
    explanation: 'Za $x$ biletów po $16\ \text{zł}$ płacimy $16x\ \text{zł}$, a za jeden czepek dopłacamy $4\ \text{zł}$, razem $16x + 4$.'
  - question: 'Jak najkrócej zapisać w algebrze wyrażenie $1 \cdot a + 4 \cdot b$?'
    options:
      - text: '$a + 4b$'
        correct: true
      - text: '$1a + 4b$'
        feedback: 'To poprawna wartość, ale w zapisie algebraicznym pomijamy jedynkę przed literą: zamiast $1a$ piszemy po prostu $a$.'
      - text: '$5ab$'
        feedback: 'Nie można dodawać liczby $1$ i $4$, gdy stoją przy różnych literach $a$ i $b$!'
      - text: '$a + 4 + b$'
        feedback: 'W $4 \cdot b$ między $4$ a $b$ jest mnożenie, nie dodawanie.'
    explanation: 'Pomijamy kropki mnożenia między liczbą a literą oraz współczynnik $1$ przed literą $a$, otrzymując $a + 4b$.'
  - question: 'Sznurek długości $d$ centymetrów rozcięto na $3$ równe kawałki, a potem od jednego z nich odcięto $2\ \text{cm}$. Jaką długość ma ten skrócony kawałek?'
    options:
      - text: '$\frac{d}{3} - 2$'
        correct: true
      - text: '$\frac{d - 2}{3}$'
        feedback: 'Taki zapis oznaczałby, że najpierw odcięto $2\ \text{cm}$ od całego sznurka, a dopiero potem podzielono resztę na $3$ części.'
      - text: '$3d - 2$'
        feedback: 'Rozcinanie na $3$ równe części to dzielenie przez $3$, a nie mnożenie przez $3$.'
      - text: '$\frac{3}{d} - 2$'
        feedback: 'To długość $d$ dzielimy przez $3$, a nie $3$ przez $d$.'
    explanation: 'Jeden z trzech równych kawałków ma długość $\frac{d}{3}$, a po odcięciu $2\ \text{cm}$ zostaje $\frac{d}{3} - 2$.'
  - question: 'Koszt wysłania paczki w firmie kurierskiej opisuje wzór $K = 14 + 2m$, gdzie $m$ oznacza masę paczki w kilogramach. Jak należy przeczytać ten wzór?'
    options:
      - text: 'Opłata podstawowa wynosi $14\ \text{zł}$, a za każdy kilogram masy dopłaca się $2\ \text{zł}$.'
        correct: true
      - text: 'Opłata podstawowa wynosi $2\ \text{zł}$, a za każdy kilogram dopłaca się $14\ \text{zł}$.'
        feedback: 'Spójrz, która liczba stoi przy literze $m$ – to ona jest mnożona przez masę w kilogramach.'
      - text: 'Każda paczka kosztuje dokładnie $16\ \text{zł}$.'
        feedback: 'Liczba $2$ jest pomnożona przez $m$, więc nie wolno dodać $14 + 2$ przed pomnożeniem przez masę!'
      - text: 'Za paczkę płaci się $14\ \text{zł}$ minus $2\ \text{zł}$ za kilogram.'
        feedback: 'Między $14$ a $2m$ stoi znak plus, nie minus.'
    explanation: 'Składnik $14$ nie zależy od masy (opłata stała), a składnik $2m$ oznacza $2\ \text{zł}$ za każdy kilogram.'
```

## Podsumowanie

- **Zmienna** (np. $x$, $n$, $a$) jest jak etykieta na pudełku, do którego można wkładać różne liczby.
- **Wyrażenie algebraiczne** pozwala jednym krótkim zapisem opisać całą rodzinę sytuacji z życia (np. $3x + 5$, $n - 4$, $\frac{a}{2}$).
- Między liczbą a literą lub przed nawiasem pomijamy znak mnożenia ($3x = 3 \cdot x$, $2(a + b) = 2 \cdot (a + b)$), a zamiast $1x$ piszemy po prostu $x$.
- W odejmowaniu i dzieleniu kolejność ma kluczowe znaczenie: $n - 4 \neq 4 - n$ oraz $\frac{a}{2} \neq \frac{2}{a}$.
- Gdy nie wiesz, jak zapisać wyrażenie, sprawdź zadanie najpierw na jednej prostej liczbie, a potem zamień ją z powrotem na literę!
