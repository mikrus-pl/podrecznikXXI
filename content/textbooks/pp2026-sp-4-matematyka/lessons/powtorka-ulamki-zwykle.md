---
title: 'Powtórka: ułamki zwykłe'
kind: powtorka
requirements: []
minutes: 45
status: szkic
goals:
  - przypomnisz sobie wszystkie najważniejsze pojęcia i zasady z rozdziału o ułamkach zwykłych,
  - poćwiczysz zamianę, porównywanie, skracanie oraz dodawanie i odejmowanie ułamków i liczb mieszanych,
  - zmierzysz się z zadaniami łączącymi kilka umiejętności naraz.
keywords: [powtórka, ułamki zwykłe, liczby mieszane, skracanie, porównywanie, działania na ułamkach]
---

## Mapa rozdziału

Sprawdź, ile już potrafisz zrobić z ułamkami zwykłymi! Odsłoń kolejne kroki mapy całego rozdziału.

```steps
title: Co już wiesz o ułamkach zwykłych?
steps:
  - icon: 🍕
    text: '**Część całości:** mianownik nazywa równe części, na które podzielono całość, a licznik liczy, ile tych części bierzemy ($\frac{3}{4}$).'
  - icon: 📏
    text: '**Oś liczbowa:** dzielimy odcinek od $0$ do $1$ na tyle części, ile wynosi mianownik, i odliczamy skoki równe licznikowi.'
  - icon: ➗
    text: '**Kreska ułamkowa to dzielenie:** $a : b = \frac{a}{b}$, np. $3 : 4 = \frac{3}{4}$. Mianownik nigdy nie jest zerem!'
  - icon: 🧩
    text: '**Ułamki niewłaściwe i liczby mieszane:** $\frac{11}{4} = 2\frac{3}{4}$ (wyłączanie całości przez dzielenie z resztą), a w drugą stronę $2\frac{3}{4}$ zamieniamy na $\frac{11}{4}$ (bo $2 \cdot 4 + 3 = 11$).'
  - icon: ⚖️
    text: '**Porównywanie:** przy jednakowych mianownikach większy licznik = większy ułamek ($\frac{5}{8} > \frac{3}{8}$); przy jednakowych licznikach mniejszy mianownik = większy ułamek ($\frac{2}{3} > \frac{2}{5}$).'
  - icon: 🔁
    text: '**Ułamki równe:** mnożąc lub dzieląc licznik i mianownik przez tę samą liczbę ($\neq 0$), rozszerzamy lub skracamy ułamek bez zmiany jego wartości ($\frac{6}{8} = \frac{3}{4}$).'
  - icon: ➕
    text: '**Działania i ułamek wielkości:** dodajemy i odejmujemy liczniki przy wspólnym mianowniku, pożyczamy 1 całość przy odejmowaniu ($3\frac{1}{4} = 2\frac{5}{4}$), a ułamek liczby liczymy w 2 krokach: podziel przez mianownik, pomnóż przez licznik!'
done: Ruszamy z powtórką!
```

Najtrudniejszy ruch z całego rozdziału to rozmienianie całości przy odejmowaniu – przypomnij go sobie na pizzach.

```scene
model: matematyka/rozmienianie-calosci
title: 'Przypomnij sobie w obrazie: rozmieniamy jedną całą'
caption: Przełączaj etapy. Gdy kawałków jest za mało, kroimy jedną całą pizzę – pizzy nie ubywa, zmienia się tylko zapis.
height: 440
params: { tryb: odejmowanie, d: 5, c1: 4, n1: 1, c2: 1, n2: 3 }
controls:
  - id: etap
    label: Etap
    type: choice
    options: [{ value: 0, label: start }, { value: 1, label: rozmień }, { value: 2, label: zabierz }, { value: 3, label: zostało }]
steps:
  - title: Kawałków wystarczy
    text: '$3\frac{3}{4} - 1\frac{1}{4}$: całe zabieramy od całych, ćwiartki od ćwiartek. Nic nie trzeba kroić – zostaje $2\frac{2}{4} = 2\frac{1}{2}$.'
    state: { d: 4, c1: 3, n1: 3, c2: 1, n2: 1, etap: 3 }
  - title: Za mało kawałków
    text: '$4\frac{1}{5} - 1\frac{3}{5}$: z **1** piątej nie zabierzemy **3** piątych. Coś trzeba zrobić z całymi.'
    state: { d: 5, c1: 4, n1: 1, c2: 1, n2: 3, etap: 0 }
  - title: Kroimy jedną całą
    text: 'Jedna cała to $\frac{5}{5}$. Całych jest teraz 3, a piątych $1 + 5 = 6$: $4\frac{1}{5} = 3\frac{6}{5}$.'
    state: { d: 5, c1: 4, n1: 1, c2: 1, n2: 3, etap: 1 }
    focus: rozmieniona
  - title: Zabieramy i liczymy
    text: 'Teraz bez kłopotu: $3\frac{6}{5} - 1\frac{3}{5} = 2\frac{3}{5}$.'
    state: { d: 5, c1: 4, n1: 1, c2: 1, n2: 3, etap: 3 }
  - title: Twoja kolej – pułapka z quizu
    text: '$5\frac{2}{9} - 2\frac{7}{9}$. Nie licz $7 - 2$! Przełączaj etapy i sprawdź, czy wyjdzie $2\frac{4}{9}$.'
    state: { d: 9, c1: 5, n1: 2, c2: 2, n2: 7, etap: 0 }
parts:
  - id: calosci
    name: Całe pizze
    text: 'Całości, których nie trzeba kroić. Odejmujemy je od całych.'
  - id: rozmieniona
    name: Rozmieniona pizza
    text: 'Jedna cała pokrojona na tyle kawałków, ile wynosi mianownik. Całych o $1$ mniej, do licznika dodajemy mianownik.'
  - id: czesci
    name: Kawałki z początku
    text: 'Te kawałki były od początku. Razem z kawałkami z rozmienionej pizzy wystarczy ich do zabrania.'
  - id: zapis
    name: Zapis
    text: 'Rachunek pod rysunkiem pokazuje każdy etap: rozmienienie, odejmowanie, wynik.'
```

## Rozgrzewka z laboratorium i osią

Najpierw dwa szybkie ćwiczenia na rozgrzewkę – sprawdź, czy oko i ręka dobrze pamiętają ułamki równe oraz liczby mieszane.

```fraction
title: Rozgrzewka 1 – ułamki równe na pasku
task: 'Pasek ma 12 równych części. Zamaluj ułamek równy $\frac{2}{3}$.'
denominator: 12
shape: bar
lockDenominator: true
target:
  numerator: 2
  denominator: 3
```

```numberline
title: Rozgrzewka 2 – ułamek niewłaściwy na osi
task: 'Wyłącz całości z ułamka $\frac{9}{4}$ i zaznacz tę liczbę na osi liczbowej.'
min: 0
max: 3
subdivisions: 4
target: 2.25
tolerance: 0.01
```

## Słowniczek i pary

Przejrzyj fiszki – spróbuj najpierw odpowiedzieć w myślach, a potem kliknij kartę, żeby sprawdzić!

```flashcards
title: Najważniejsze pojęcia i przeliczenia
cards:
  - front: 'ułamek właściwy'
    back: 'Ułamek, w którym licznik jest mniejszy od mianownika (jest mniejszy od 1), np. $\frac{3}{7}$.'
  - front: 'ułamek niewłaściwy'
    back: 'Ułamek, w którym licznik jest większy od mianownika lub równy mianownikowi ($\ge 1$), np. $\frac{5}{5}$, $\frac{9}{4}$.'
  - front: 'ułamek nieskracalny'
    back: 'Ułamek, którego licznik i mianownik nie mają wspólnego dzielnika większego od 1, np. $\frac{3}{4}$, $\frac{5}{9}$.'
  - front: '$\frac{3}{4}$ godziny'
    back: '45 minut (bo $60 : 4 = 15$, a $3 \cdot 15 = 45$).'
  - front: '$\frac{1}{4}$ kilograma'
    back: '250 gramów (bo $1000 : 4 = 250$).'
  - front: 'rozmienienie $4\frac{1}{5}$ do odejmowania'
    back: '$3\frac{6}{5}$ (zmniejszamy całości o 1, do licznika dodajemy mianownik: $1 + 5 = 6$).'
  - front: 'kreska ułamkowa'
    back: 'Zastępuje znak dzielenia: $a : b = \frac{a}{b}$.'
```

Połącz teraz wyrażenia z lewej strony z równymi im zapisami po prawej stronie!

```match
title: Połącz równe wartości
pairs:
  - { left: '$5 : 3$', right: '$1\frac{2}{3}$' }
  - { left: '$\frac{12}{16}$', right: '$\frac{3}{4}$' }
  - { left: '$2\frac{3}{5}$', right: '$\frac{13}{5}$' }
  - { left: '$1 - \frac{3}{8}$', right: '$\frac{5}{8}$' }
  - { left: '$\frac{2}{5}$ z $25$', right: '$10$' }
```

## Zadania mieszane

```quiz
title: Powtórka – osiem zadań ze wszystkich tematów
questions:
  - question: 'W sadzie rośnie 15 drzew, z czego 7 to jabłonie. Jaką część wszystkich drzew stanowią jabłonie?'
    options:
      - text: '$\frac{7}{15}$'
        correct: true
      - text: '$\frac{7}{8}$'
        feedback: 8 to pozostałe drzewa – mianownikiem jest liczba WSZYSTKICH drzew.
      - text: '$\frac{15}{7}$'
      - text: '$\frac{8}{15}$'
  - question: 'Trzy metry sznurka pocięto na 5 równych kawałków. Jaką długość ma jeden kawałek?'
    options:
      - text: '$\frac{3}{5}$ metra'
        correct: true
      - text: '$\frac{5}{3}$ metra'
        feedback: 'Dzielimy 3 metry na 5 kawałków ($3 : 5$), więc 3 idzie do licznika.'
      - text: '$\frac{1}{5}$ metra'
      - text: '$\frac{1}{3}$ metra'
  - question: 'Zamień liczbę mieszaną $3\frac{4}{7}$ na ułamek niewłaściwy.'
    options:
      - text: '$\frac{25}{7}$'
        correct: true
      - text: '$\frac{14}{7}$'
        feedback: 'Mnożymy 3 przez 7 ($21$) i dodajemy 4: $21 + 4 = 25$.'
      - text: '$\frac{34}{7}$'
      - text: '$\frac{21}{7}$'
    explanation: |
      Mnożymy całości przez mianownik i dodajemy licznik:

      $$
      3 \cdot 7 + 4 = 25
      $$

      Zapisujemy nowy licznik nad tym samym mianownikiem:

      $$
      3\frac{4}{7} = \frac{25}{7}
      $$
  - question: 'Która nierówność jest PRAWDZIWA?'
    options:
      - text: '$\frac{5}{6} > \frac{5}{9}$'
        correct: true
      - text: '$\frac{4}{7} < \frac{4}{11}$'
        feedback: Przy jednakowych licznikach (4) większy jest ułamek o mniejszym mianowniku!
      - text: '$\frac{3}{8} > \frac{5}{8}$'
        feedback: 'Przy jednakowych mianownikach $3 < 5$.'
      - text: '$\frac{7}{8} > \frac{8}{7}$'
        feedback: '$\frac{7}{8} < 1$, a $\frac{8}{7} > 1$.'
  - question: 'Skróć ułamek $\frac{18}{24}$ do postaci nieskracalnej.'
    options:
      - text: '$\frac{3}{4}$'
        correct: true
      - text: '$\frac{9}{12}$'
        feedback: To ułamek równy, ale można go jeszcze skrócić przez 3!
      - text: '$\frac{6}{8}$'
        feedback: Można jeszcze skrócić przez 2!
      - text: '$\frac{2}{3}$'
    explanation: |
      Dzielimy licznik i mianownik przez ich największy wspólny dzielnik, czyli $6$:

      $$
      \frac{18 : 6}{24 : 6} = \frac{3}{4}
      $$
  - question: 'Oblicz $2\frac{5}{6} + 1\frac{5}{6}$ i zapisz wynik najprościej.'
    options:
      - text: '$4\frac{2}{3}$'
        correct: true
      - text: '$3\frac{10}{6}$'
        feedback: 'Z $\frac{10}{6}$ trzeba wyłączyć całości i skrócić część ułamkową!'
      - text: '$4\frac{4}{12}$'
        feedback: Nie dodajemy mianowników!
      - text: '$3\frac{2}{3}$'
    explanation: |
      Dodajemy osobno całości i osobno ułamki:

      $$
      2 + 1 = 3
      $$

      $$
      \frac{5}{6} + \frac{5}{6} = \frac{10}{6}
      $$

      Wyłączamy całość z ułamka niewłaściwego:

      $$
      \frac{10}{6} = 1\frac{4}{6}
      $$

      Skracamy część ułamkową przez $2$:

      $$
      1\frac{4}{6} = 1\frac{2}{3}
      $$

      Dodajemy całości razem:

      $$
      3 + 1\frac{2}{3} = 4\frac{2}{3}
      $$
  - question: 'Oblicz $5\frac{2}{9} - 2\frac{7}{9}$.'
    options:
      - text: '$2\frac{4}{9}$'
        correct: true
      - text: '$3\frac{5}{9}$'
        feedback: 'Nie odwracamy odejmowania ułamków! Rozmień 1 całość z piątki: $5\frac{2}{9} = 4\frac{11}{9}$.'
      - text: '$3\frac{4}{9}$'
        feedback: 'Po rozmienieniu 1 z 5 zostają 4 całości, a $4 - 2 = 2$.'
      - text: '$2\frac{5}{9}$'
    explanation: |
      Rozmieniamy jedną całość na $\frac{9}{9}$ i dodajemy ją do $\frac{2}{9}$:

      $$
      5\frac{2}{9} = 4\frac{11}{9}
      $$

      Teraz odejmujemy całości od całości i liczniki od liczników:

      $$
      4\frac{11}{9} - 2\frac{7}{9} = 2\frac{4}{9}
      $$
  - question: 'Zaznacz wszystkie wyrażenia, których wynik jest równy dokładnie $1$.'
    multiple: true
    options:
      - text: '$\frac{9}{9}$'
        correct: true
      - text: '$\frac{3}{7} + \frac{4}{7}$'
        correct: true
      - text: '$2\frac{1}{5} - 1\frac{1}{5}$'
        correct: true
      - text: '$\frac{1}{4} + \frac{1}{4}$'
        feedback: 'Dodanie dwóch ćwiartek daje $\frac{2}{4}$, czyli tylko połowę ($\frac{1}{2}$).'
      - text: '$5 : 5$'
        correct: true
```

## Wyzwania z rozumowaniem

```reveal
title: Wyzwanie 1 – kto ma rację?
prompt: |
  Pola i Staś dostali dwa zadania.  
  1) Pola mówi: „Ułamek $\frac{6}{10}$ jest większy niż $\frac{3}{5}$, bo ma większy licznik i większy mianownik”.  
  2) Staś mówi: „Gdy dodam $\frac{4}{7} + \frac{5}{7}$, dostanę mniej niż $1$, bo wyszło $\frac{9}{14}$”.  
  Wytłumacz obojgu, gdzie kryje się błąd, i podaj poprawne odpowiedzi.
hint: 'W pierwszej wypowiedzi skróć $\frac{6}{10}$. W drugiej przypomnij, co dzieje się z mianownikiem przy dodawaniu.'
steps:
  - label: 'Zadanie 1 – Sprawdzenie wypowiedzi Poli'
    text: 'Aby porównać $\frac{6}{10}$ i $\frac{3}{5}$, skracamy pierwszy ułamek przez $2$.'
    eq: '\frac{6}{10} = \frac{6 : 2}{10 : 2}'
    op: 'Wykonujemy dzielenie w liczniku i mianowniku'
    why: 'Dzieląc górę i dół przez tę samą liczbę, nie zmieniamy wartości ułamka – widzimy tę samą część w prostszym zapisie.'
  - eq: '\frac{6}{10} = \frac{3}{5}'
    note: 'Oba ułamki są równe – większe liczby w $\frac{6}{10}$ oznaczają tylko drobniejsze pocięcie tej samej części.'
    op: 'Sprawdzamy drugie zadanie – dodawanie Stasia'
    why: 'Staś popełnił częsty błąd i dodał mianowniki ($7 + 7 = 14$), choć wielkość kawałków się nie zmienia.'
  - label: 'Zadanie 2 – Poprawne dodawanie ułamków'
    text: 'Dodajemy wyłącznie liczniki, a mianownik $7$ przepisujemy bez zmian.'
    eq: '\frac{4}{7} + \frac{5}{7} = \frac{9}{7}'
    op: 'Wyłączamy całość z ułamka niewłaściwego $\frac{9}{7}$'
    why: 'Skoro w liczniku jest $9$, a na jedną całość wystarczy $7$ siódmych, wynik jest większy od $1$.'
  - eq: '\frac{9}{7} = 1\frac{2}{7}'
result: '**Ani Pola, ani Staś nie mają racji.** 1) Ułamki $\frac{6}{10}$ i $\frac{3}{5}$ są **równe**. 2) Suma $\frac{4}{7} + \frac{5}{7}$ wynosi **$1\frac{2}{7}$**, co jest **większe od $1$**.'
```

```reveal
title: Wyzwanie 2 – wielki remont pokoju
prompt: |
  Tata Igora kupił $6$ metrów listwy przypodłogowej. Na pierwszą ścianę zużył $2\frac{3}{5}$ metra, a na drugą ścianę $1\frac{4}{5}$ metra.  
  a) Ile metrów listwy zostało mu jeszcze na trzecią ścianę?  
  b) Ile to centymetrów?
hint: 'W punkcie a najpierw dodaj zużyte kawałki, a potem odejmij od $6\text{ m}$. W punkcie b wykorzystaj to, że $1\text{ m} = 100\text{ cm}$!'
steps:
  - label: 'Krok 1 – Łączna długość zużytej listwy'
    text: 'Dodajemy długości zużyte na pierwszą i drugą ścianę (osobno całości i osobno liczniki).'
    eq: '2\frac{3}{5} + 1\frac{4}{5} = 3\frac{7}{5}'
    op: 'Wyłączamy całość z ułamka niewłaściwego $\frac{7}{5}$'
    why: 'W siedmiu piątych mieści się jedna całość ($\frac{5}{5}$) i zostają $\frac{2}{5}$.'
  - eq: '3\frac{7}{5} = 4\frac{2}{5}\text{ m}'
    op: 'Rozmieniamy jedną całość z $6\text{ m}$ na pięć piątych'
    why: 'Aby odjąć liczbę mieszaną od liczby całkowitej $6$, zamieniamy jedną całość na ułamek o mianowniku $5$.'
  - label: 'Krok 2 – Rozmienienie jednej całości'
    eq: '6 = 5\frac{5}{5}'
    op: 'Odejmujemy całości od całości i liczniki od liczników'
    why: 'Teraz z $\frac{5}{5}$ bez problemu zabierzemy $\frac{2}{5}$.'
  - label: 'Krok 3 – Pozostała listwa w metrach (punkt a)'
    eq: '5\frac{5}{5} - 4\frac{2}{5} = 1\frac{3}{5}\text{ m}'
    op: 'Obliczamy, ile centymetrów ma $\frac{1}{5}$ metra'
    why: 'Wiemy, że $1\text{ m} = 100\text{ cm}$, więc najpierw dzielimy $100\text{ cm}$ przez mianownik $5$.'
  - label: 'Krok 4 – Zamiana $\frac{3}{5}\text{ m}$ na centymetry'
    eq: '100\text{ cm} : 5 = 20\text{ cm}'
    op: 'Mnożymy jedną piątą metra przez licznik ($3$)'
    why: 'Szukamy długości trzech piątych metra.'
  - eq: '3 \cdot 20\text{ cm} = 60\text{ cm}'
    op: 'Dodajemy $1$ cały metr ($100\text{ cm}$) oraz $60\text{ cm}$'
    why: 'W ten sposób otrzymujemy całą pozostałą długość listwy w centymetrach.'
  - label: 'Krok 5 – Pozostała listwa w centymetrach (punkt b)'
    eq: '100\text{ cm} + 60\text{ cm} = 160\text{ cm}'
result: 'a) Zostało **$1\frac{3}{5}$ metra** listwy. b) To dokładnie **$160\text{ cm}$**.'
```

## Podsumowanie

- Ułamek zwykły opisuje część całości, wynik dzielenia i konkretny punkt na osi liczbowej.
- Umiesz już swobodnie zamieniać ułamki niewłaściwe na liczby mieszane i odwrotnie, porównywać ułamki, skracać je i rozszerzać.
- Przy dodawaniu i odejmowaniu pilnuj wspólnego mianownika, pamiętaj o wyłączaniu całości oraz o pożyczaniu $1$ całości, gdy pierwszy ułamek jest za mały.
- Po takiej powtórce możesz spokojnie przejść do sprawdzianu z rozdziału!
