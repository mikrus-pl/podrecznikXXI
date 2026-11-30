---
title: 'Projekt: ułamki w kuchni – przepis na 4 i na 6 osób'
kind: projekt
requirements: ["kl4-6.1.17", "kl4-6.1.31", "kl4-6.p1.4"]
minutes: 90
status: szkic
goals:
  - przeliczysz przepis kulinarny z 4 osób na 2 osoby, a potem na 6 osób,
  - połączysz ułamki równe, dodawanie liczb mieszanych i obliczanie ułamka danej wielkości w realnym zadaniu,
  - przygotujesz czytelną kartę przepisu i listę zakupów z gramami oraz mililitrami.
keywords: [projekt matematyczny, ułamki w kuchni, proporcja, miary kuchenne, ułamek wielkości]
---

## Cel projektu: sobotnie naleśniki dla paczki przyjaciół

Maja, Kacper, Lena, Filip, Hania i Antek umówili się na wspólne smażenie naleśników z jagodami. W książce kucharskiej znaleźli świetny przepis, ale… jest on policzony tylko na **4 osoby** (8 naleśników, po 2 na osobę), a przyjaciół jest **sześcioro**!

Jak przeliczyć składniki na **6 osób** bez zgadywania „na oko”? Tu na ratunek przychodzi sprytna matematyka:

$$
6\text{ osób} = 4\text{ osoby} + 2\text{ osoby}
$$

Porcja na 2 osoby to dokładnie **połowa** porcji na 4 osoby! Wystarczy więc wziąć przepis na 4 osoby, policzyć jego połowę (na 2 osoby) i **dodać oba wyniki do siebie**.

## Plan działania krok po kroku

```steps
title: Pięć etapów projektu kuchennego
steps:
  - icon: 📋
    text: '**Etap 1 – poznaj przepis bazowy.** Sprawdź wszystkie składniki w przepisie na 4 osoby i zobacz, w jakich jednostkach są podane (szklanki, kostki masła, kilogramy).'
  - icon: ✂️
    text: '**Etap 2 – oblicz porcję na 2 osoby.** Podziel każdy składnik na pół! Zauważysz, że połowa z $\frac{1}{2}$ to $\frac{1}{4}$, a połowa z $\frac{1}{4}$ to $\frac{1}{8}$.'
  - icon: ➕
    text: '**Etap 3 – złóż przepis na 6 osób.** Dodaj ilości na 4 osoby i na 2 osoby. Przydadzą się ułamki równe (np. $\frac{1}{2} = \frac{2}{4}$) oraz dodawanie liczb mieszanych.'
  - icon: ⚖️
    text: '**Etap 4 – przelicz na gramy i mililitry.** Policz ułamki wielkości, aby na wadze kuchennej i w miarce wszystko zgadzało się co do grama.'
  - icon: 🥞
    text: '**Etap 5 – przygotuj kartę przepisu i listę zakupów.** Sprawdź, ile pełnych opakowań (np. kartonów mleka lub kostek masła) trzeba kupić w sklepie.'
done: Zaczynamy gotować z matematyką!
```

## Przepis bazowy i tabela przeliczeń

W naszym przepisie jedna standardowa szklanka mieści **$240\text{ ml}$** płynu lub **$160\text{ g}$** mąki pszennej, a jedna kostka masła waży **$200\text{ g}$**.

Przyjrzyj się tabeli. Pierwsze wiersze są już wypełnione jako wzór, a ostatnie dwa policzysz samodzielnie w zadaniach pod tabelą!

| składnik | na 4 osoby (przepis) | na 2 osoby (połowa) | na 6 osób ($4 + 2$) | w gramach / mililitrach (na 6 osób) |
|---|---|---|---|---|
| mąka pszenna | $1$ szklanka ($160\text{ g}$) | $\frac{1}{2}$ szklanki ($80\text{ g}$) | $1 + \frac{1}{2} = 1\frac{1}{2}$ szklanki | $160 + 80 = 240\text{ g}$ |
| mleko | $1\frac{1}{2}$ szklanki ($360\text{ ml}$) | $\frac{3}{4}$ szklanki ($180\text{ ml}$) | $1\frac{2}{4} + \frac{3}{4} = 2\frac{1}{4}$ szklanki | $360 + 180 = 540\text{ ml}$ |
| woda gazowana | $\frac{1}{2}$ szklanki ($120\text{ ml}$) | $\frac{1}{4}$ szklanki ($60\text{ ml}$) | $\frac{2}{4} + \frac{1}{4} = \frac{3}{4}$ szklanki | $120 + 60 = 180\text{ ml}$ |
| jajka | $2$ sztuki | $1$ sztuka | $3$ sztuki | $3$ sztuki |
| masło (kostka $200\text{ g}$) | $\frac{1}{4}$ kostki ($50\text{ g}$) | $\frac{1}{8}$ kostki | ? | ? |
| jagody | $\frac{2}{5}\text{ kg}$ ($400\text{ g}$) | $\frac{1}{5}\text{ kg}$ | ? | ? |

Zobacz najpierw w obrazie, jak z mleka na 4 osoby i jego połowy powstaje mleko na 6 osób.

```scene
model: matematyka/rozmienianie-calosci
title: 'Przypomnij sobie w obrazie: mleko na 6 osób'
caption: 'Jedna cała pizza to tu pełna szklanka, a jeden kawałek – ćwierć szklanki. Przełączaj etapy: najpierw całe, potem kawałki.'
height: 480
params: { tryb: dodawanie, d: 4, c1: 1, n1: 2, c2: 0, n2: 3 }
controls:
  - id: etap
    label: Etap
    type: choice
    options: [{ value: 0, label: składniki }, { value: 1, label: osobno }, { value: 2, label: nowa całość }]
steps:
  - title: Przepis i jego połowa
    text: 'U góry mleko na 4 osoby: $1\frac{1}{2} = 1\frac{2}{4}$ szklanki, czyli 6 ćwiartek. Na dole połowa: 3 ćwiartki, $\frac{3}{4}$ szklanki.'
    state: { d: 4, c1: 1, n1: 2, c2: 0, n2: 3, etap: 0 }
  - title: Całe do całych, ćwiartki do ćwiartek
    text: 'Pełna szklanka jest jedna. Ćwiartek jest $\frac{2}{4} + \frac{3}{4} = \frac{5}{4}$. Razem $1\frac{5}{4}$.'
    state: { d: 4, c1: 1, n1: 2, c2: 0, n2: 3, etap: 1 }
    focus: czesci
  - title: Cztery ćwiartki to szklanka
    text: 'Cztery ćwiartki składają się w drugą pełną szklankę: $1\frac{5}{4} = 2\frac{1}{4}$ szklanki mleka.'
    state: { d: 4, c1: 1, n1: 2, c2: 0, n2: 3, etap: 2 }
    focus: nowa-calosc
  - title: Woda gazowana
    text: '$\frac{2}{4} + \frac{1}{4} = \frac{3}{4}$ szklanki. Ćwiartek jest za mało na nową całość – i to też jest dobry wynik.'
    state: { d: 4, c1: 0, n1: 2, c2: 0, n2: 1, etap: 2 }
  - title: Twoja kolej – cukier
    text: 'Z quizu: $\frac{2}{3} + \frac{1}{3}$ szklanki cukru. Przełączaj etapy i sprawdź, czy trzecie złożą się w pełną szklankę.'
    state: { d: 3, c1: 0, n1: 2, c2: 0, n2: 1, etap: 0 }
parts:
  - id: calosci
    name: Pełne szklanki
    text: 'Całe dodajemy do całych.'
  - id: czesci
    name: Ćwiartki szklanki
    text: 'Kawałki dodajemy do kawałków – jak ułamki o tym samym mianowniku.'
  - id: nowa-calosc
    name: Nowa pełna szklanka
    text: 'Gdy kawałków jest tyle, ile wynosi mianownik, składają się w jedną całą.'
  - id: zapis
    name: Zapis
    text: 'Gdy część ułamkowa wyjdzie niewłaściwa, wyłączamy z niej całości.'
```

```derivation
title: 'Przykład – ile mleka na 6 osób?'
idea: 'Porcja na $6$ osób to porcja na $4$ osoby ($1\frac{1}{2}$ szklanki) i jeszcze połowa tej porcji – dla $2$ osób. Zapisz mleko w ćwiartkach szklanki: wtedy łatwo wziąć połowę i dodać porcje, bo wszystkie ułamki mają mianownik $4$.'
steps:
  - eq: '1\frac{1}{2} = \frac{4}{4} + \frac{2}{4} = \frac{6}{4}'
    op: 'Połowa z $6$ ćwiartek to $3$ ćwiartki – dodajemy obie porcje'
  - eq: '1\frac{1}{2} + \frac{3}{4} = 1\frac{2}{4} + \frac{3}{4} = 1\frac{5}{4}'
    op: 'Wyłączamy całość z $\frac{5}{4}$'
    why: 'Cztery ćwiartki składają się w pełną szklankę ($\frac{4}{4} = 1$) i zostaje $\frac{1}{4}$ szklanki.'
  - eq: '1\frac{5}{4} = 2\frac{1}{4}'
final: '1\frac{1}{2} + \frac{3}{4} = 2\frac{1}{4}'
result: 'Na $6$ osób potrzeba **$2\frac{1}{4}$ szklanki mleka**.'
```

## Kuchnia w laboratorium ułamków

Na kostce masła papier często ma podziałkę na 8 równych pasków (każdy po $25\text{ g}$). Pokaż w laboratorium, ile kostki masła potrzebujesz dla **6 osób** ($\frac{1}{4} + \frac{1}{8}$, pamiętając że $\frac{1}{4} = \frac{2}{8}$)!

```fraction
title: Miarka na kostce masła
task: 'Cały pasek to jedna kostka masła (8 części po 25 g). Zamaluj ilość masła potrzebną na 6 osób: $\frac{2}{8} + \frac{1}{8}$.'
denominator: 8
shape: bar
lockDenominator: true
target:
  numerator: 3
  denominator: 8
```

Teraz sprawdź na osi liczbowej, jak wypada ilość mleka na 6 osób! Wyobraź sobie dzbanek z podziałką co ćwierć szklanki.

```numberline
title: Dzbanek z podziałką – mleko na 6 osób
task: 'Zaznacz na osi ilość mleka potrzebną na 6 osób: $1\frac{2}{4} + \frac{3}{4}$ szklanki.'
min: 0
max: 3
subdivisions: 4
target: 2.25
tolerance: 0.01
```

## Twoje obliczenia krok po kroku

Sprawdź swoje rachunki dla ostatnich dwóch wierszy tabeli oraz rozwiąż dwa praktyczne problemy kuchenne!

```reveal
title: Zadanie 1 – dokończ tabelę (masło i jagody)
prompt: 'Oblicz ilość masła (w ułamku kostki i w gramach) oraz ilość jagód (w ułamku kilograma i w gramach) potrzebną na 6 osób.'
hint: 'Dla masła zamień $\frac{1}{4}$ na $\frac{2}{8}$ i dodaj $\frac{1}{8}$. Dla jagód dodaj $\frac{2}{5}\text{ kg} + \frac{1}{5}\text{ kg}$ i pamiętaj, że $1\text{ kg} = 1000\text{ g}$.'
parts:
  - label: 'Masło'
    task: '\frac{1}{4} + \frac{1}{8}\text{ kostki}'
    idea: 'Zamień $\frac{1}{4}$ na $\frac{2}{8}$, żeby oba ułamki miały mianownik $8$, i dodaj. Potem przelicz na gramy – kostka ma $200\text{ g}$.'
    steps:
      - eq: '\frac{2}{8} + \frac{1}{8} = \frac{3}{8}\text{ kostki}'
        op: 'Liczymy, ile waży $\frac{1}{8}$ kostki'
        why: 'Żeby policzyć ułamek jakiejś wielkości, najpierw dzielimy całość przez mianownik, a potem mnożymy przez licznik.'
      - eq: '200\text{ g} : 8 = 25\text{ g}'
        op: 'Trzy ósme to trzy takie kawałki'
      - eq: '3 \cdot 25\text{ g} = 75\text{ g}'
        note: 'Można też dodać wprost gramy: $50\text{ g} + 25\text{ g} = 75\text{ g}$.'
    final: '\frac{3}{8}\text{ kostki} = 75\text{ g}'
  - label: 'Jagody'
    task: '\frac{2}{5}\text{ kg} + \frac{1}{5}\text{ kg}'
    idea: 'Ułamki mają już ten sam mianownik $5$, więc od razu dodajemy liczniki. Potem przelicz na gramy: $1\text{ kg} = 1000\text{ g}$.'
    steps:
      - eq: '\frac{2}{5}\text{ kg} + \frac{1}{5}\text{ kg} = \frac{3}{5}\text{ kg}'
        op: 'Liczymy, ile waży $\frac{1}{5}\text{ kg}$'
      - eq: '1000\text{ g} : 5 = 200\text{ g}'
        op: 'Trzy piąte to trzy takie części'
      - eq: '3 \cdot 200\text{ g} = 600\text{ g}'
    final: '\frac{3}{5}\text{ kg} = 600\text{ g}'
```

```reveal
title: Zadanie 2 – lista zakupów na 6 osób
prompt: 'Przyjaciele sprawdzili lodówkę: w domu jest już pół litra ($500\text{ ml}$) mleka i $1$ jajko. Na zakupy trzeba dokupić brakujące mleko, jajka, masło i jagody. Ile brakuje mleka (w mililitrach)? Czy wystarczy kupić jedno opakowanie jagód o wadze $\frac{1}{2}\text{ kg}$?'
hint: 'Porównaj potrzebne $540\text{ ml}$ mleka z $500\text{ ml}$, a potrzebne $\frac{3}{5}\text{ kg}$ jagód z $\frac{1}{2}\text{ kg}$ (w gramach!).'
parts:
  - label: 'Ile brakuje mleka?'
    idea: 'Na $6$ osób potrzeba $540\text{ ml}$ mleka, a w lodówce jest $500\text{ ml}$.'
    final: '540\text{ ml} - 500\text{ ml} = 40\text{ ml}'
  - label: 'Ile brakuje jajek?'
    idea: 'Przepis na $6$ osób potrzebuje $3$ jajek, a w lodówce jest $1$.'
    final: '3 - 1 = 2\text{ jajka}'
  - label: 'Czy wystarczy jedno opakowanie jagód?'
    idea: 'Porównaj w gramach: opakowanie to $\frac{1}{2}\text{ kg} = 500\text{ g}$, a potrzeba $\frac{3}{5}\text{ kg} = 600\text{ g}$.'
    steps:
      - eq: '500\text{ g} < 600\text{ g}'
        op: 'Liczymy, ile zabraknie'
    final: '600\text{ g} - 500\text{ g} = 100\text{ g}'
result: 'Jedno opakowanie jagód **nie wystarczy** – zabraknie $100\text{ g}$, czyli $\frac{1}{10}\text{ kg}$. Trzeba też dokupić mały kartonik mleka i $2$ jajka.'
```

```reveal
title: Zadanie 3 – niespodziewani goście!
prompt: 'Naleśniki już pachną na patelni (jest ich 12 sztuk dla 6 osób), ale nagle przyszły jeszcze 2 osoby! Teraz przy stole siedzi 8 osób. Jak sprawiedliwie podzielić 12 gotowych naleśników między 8 osób? Zapisz wynik jako ułamek i jako liczbę mieszaną w najprostszej postaci.'
hint: 'Pamiętaj, że kreska ułamkowa to dzielenie: $12 : 8$!'
idea: 'Kreska ułamkowa zastępuje znak dzielenia, więc $12$ naleśników dla $8$ osób to $\frac{12}{8}$. Potem wyłącz całości i skróć część ułamkową.'
steps:
  - eq: '12 : 8 = \frac{12}{8}'
    op: 'Wyłączamy całości'
    why: 'W $12$ mieści się jedna ósemka i zostaje reszta $4$ ($12 : 8 = 1\text{ r. }4$).'
  - eq: '\frac{12}{8} = 1\frac{4}{8}'
    op: 'Skracamy $\frac{4}{8}$ przez $4$'
  - eq: '1\frac{4}{8} = 1\frac{1}{2}'
final: '12 : 8 = \frac{12}{8} = 1\frac{1}{2}'
result: 'Każda osoba dostanie $1\frac{1}{2}$ naleśnika – jednego całego i jeszcze połówkę!'
```

## Sprawdź, czy przepis wyjdzie idealnie

```quiz
title: Kuchenny quiz z ułamkami
questions:
  - question: 'W przepisie na 4 osoby potrzeba $\frac{2}{3}$ szklanki płatków owsianych. Ile szklanek potrzeba na 2 osoby (połowę porcji)?'
    options:
      - text: '$\frac{1}{3}$ szklanki'
        correct: true
      - text: '$\frac{2}{6}$ szklanki – i to jest inny wynik niż $\frac{1}{3}$'
        feedback: '$\frac{2}{6}$ i $\frac{1}{3}$ to ten sam ułamek!'
      - text: '$\frac{4}{3}$ szklanki'
        feedback: '$\frac{4}{3}$ to dwa razy więcej, czyli na 8 osób.'
      - text: '$\frac{1}{6}$ szklanki'
    explanation: 'Połowa z 2 trzecich to 1 trzecia: $\frac{1}{3}$ szklanki.'
  - question: 'Ile gramów waży $\frac{3}{8}$ kostki masła, jeśli cała kostka ma $200\text{ g}$?'
    options:
      - text: '75 g'
        correct: true
      - text: '25 g'
        feedback: '25 g to $\frac{1}{8}$ kostki. Potrzebujemy 3 takich części.'
      - text: '60 g'
      - text: '125 g'
    explanation: |
      Najpierw obliczamy masę jednej ósmej kostki:

      $$
      200\text{ g} : 8 = 25\text{ g}
      $$

      Następnie mnożymy wynik przez $3$:

      $$
      3 \cdot 25\text{ g} = 75\text{ g}
      $$
  - question: 'Na 4 osoby potrzeba $\frac{2}{3}$ szklanki cukru, a na 2 osoby $\frac{1}{3}$ szklanki. Ile cukru potrzeba na 6 osób?'
    options:
      - text: '1 pełna szklanka'
        correct: true
      - text: '$\frac{3}{6}$ szklanki'
        feedback: 'Nie dodajemy mianowników! Suma wynosi $\frac{3}{3}$, czyli dokładnie $1$ pełną szklankę.'
      - text: '$1\frac{1}{3}$ szklanki'
      - text: '$\frac{2}{3}$ szklanki'
  - question: 'Pieczenie ciasta trwa $\frac{3}{4}$ godziny, a jego studzenie jeszcze $\frac{1}{2}$ godziny. Ile minut minie razem od włożenia ciasta do piekarnika do końca studzenia?'
    options:
      - text: '75 minut'
        correct: true
      - text: '60 minut'
        feedback: '$\frac{3}{4}$ godz. to 45 min, a $\frac{1}{2}$ godz. to 30 min.'
      - text: '55 minut'
      - text: '90 minut'
    explanation: |
      Zamieniamy oba czasy na minuty ($1\text{ h} = 60\text{ min}$):

      $$
      \frac{3}{4}\text{ h} = 45\text{ min} \quad \text{oraz} \quad \frac{1}{2}\text{ h} = 30\text{ min}
      $$

      Dodajemy oba czasy:

      $$
      45\text{ min} + 30\text{ min} = 75\text{ min}
      $$

      To dokładnie $1$ godzina i $15$ minut.
```

## Twoja karta projektu

```callout
kind: wskazowka
title: Jak przygotować własną kartę projektu?
text: |
  Wybierz ulubiony rodzinny przepis na 4 osoby (np. koktajl owocowy, gofry, zupę krem albo babeczki). Na kartce A4 przygotuj:
  1. **Tabelę składników** z trzema kolumnami: na 4 osoby, na 2 osoby i na 6 osób.
  2. **Przeliczenia na gramy i mililitry** (wykorzystaj ułamek wielkości!).
  3. **Krótki rachunek w ułamkach** przy co najmniej dwóch składnikach – pokaż krok po kroku, skąd wzięły się wyniki.
  4. **Listę zakupów** w pełnych opakowaniach ze sklepu.
```

## Podsumowanie

- Aby przeliczyć przepis z **4 osób na 6 osób**, najprościej obliczyć połowę przepisu (na 2 osoby) i dodać ją do przepisu na 4 osoby.
- W kuchni codziennie łączymy kilka umiejętności naraz: **ułamki równe** ($\frac{1}{2} = \frac{2}{4}$, $\frac{1}{4} = \frac{2}{8}$), **dodawanie liczb mieszanych**, **ułamek jako iloraz** ($12 : 8 = 1\frac{1}{2}$) oraz **ułamek danej wielkości** (gramy, mililitry, minuty).
- Zapisanie danych w czytelnej tabeli ułatwia sprawdzanie obliczeń i planowanie zakupów.
