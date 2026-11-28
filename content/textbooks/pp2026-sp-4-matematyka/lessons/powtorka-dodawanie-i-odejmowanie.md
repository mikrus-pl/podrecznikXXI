---
title: 'Powtórka: dodawanie i odejmowanie'
requirements: []
minutes: 45
status: szkic
goals:
  - przypomnisz sobie wszystkie strategie dodawania i odejmowania z tego rozdziału,
  - 'utrwalisz pojęcia: składnik, suma, odjemna, odjemnik, różnica, przemienność i łączność,'
  - połączysz szacowanie, działania odwrotne i rysunek paskowy w zadaniach mieszanych.
keywords: [powtórka, dodawanie, odejmowanie, pisemne, sprytne liczenie, szacowanie, zadania tekstowe]
---

## Mapa rozdziału

Spójrz na całą drogę, którą udało się przejść w tym rozdziale – od błyskawicznych rachunków w pamięci aż po wieloetapowe zadania tekstowe.

```steps
title: Co już umiesz z dodawania i odejmowania?
steps:
  - icon: 🧠
    text: '**Rachunki w pamięci**: dopełnianie do pełnej dziesiątki lub setki, metoda kasjerki oraz poprawka przy liczbach kończących się na 8 lub 9 ($72 - 29 = 72 - 30 + 1$).'
  - icon: 📝
    text: '**Obliczenia pośrednie**: rozbijamy działanie na proste kroki i zawsze szanujemy znak równości (osobne linijki lub ciąg prawdziwych równości).'
  - icon: 🧱
    text: '**Dodawanie pisemne**: wyrównujemy do prawej (rząd pod rzędem) i liczymy od jedności. Przeniesienie to wymiana 10 mniejszych klocków na 1 większy.'
  - icon: 💵
    text: '**Odejmowanie pisemne**: nigdy nie odwracamy odejmowania w kolumnie – gdy brakuje, rozmieniamy z rzędu po lewej (przeskakując przez zera, zamieniamy je na 9).'
  - icon: 🤝
    text: '**Przemienność i łączność dodawania**: dobieramy przyjazne pary do 10, 100, 1000. Odejmowanie NIE jest ani przemienne, ani łączne!'
  - icon: 📏
    text: '**O ile więcej? O ile mniej?**: zawsze rysujemy dwa paski i ustalamy, kto ma więcej, zanim wybierzemy dodawanie lub odejmowanie.'
  - icon: 📦
    text: '**Ukryta liczba i szacowanie**: całość znajdujemy dodawaniem, część odejmowaniem, a na koniec zawsze sprawdzamy sens wyniku przez szacowanie!'
done: Czas na rozgrzewkę!
```

Zanim sięgniesz po fiszki, zobacz jeszcze raz, co dzieje się w słupku pisemnym – na liczbach z zadań tej powtórki.

```scene
model: matematyka/slupek-z-klockami
title: 'Przypomnij sobie w obrazie: wymiana i rozmienianie w słupku'
caption: Kliknij podświetloną kolumnę albo przycisk pod słupkiem. W dodawaniu 10 klocków zamienia się na 1 większy, w odejmowaniu 1 większy rozmienia się na 10 mniejszych.
height: 480
controls:
  - id: zadanie
    label: Przykład
    type: choice
    value: "3786+1497"
    options:
      - { value: "3786+1497", label: "3786 + 1497" }
      - { value: "5003-2468", label: "5003 − 2468" }
  - { id: krok, label: Wykonane kroki, type: slider, min: 0, max: 7, step: 1, value: 0 }
steps:
  - title: Rząd pod rzędem
    text: 'Dodajemy **3786 + 1497**. Klocki obu liczb stoją w tych samych kolumnach co cyfry: jedności pod jednościami, tysiące pod tysiącami. Liczymy od prawej.'
    state: { zadanie: "3786+1497", krok: 0 }
  - title: Dziesięć kostek to jeden słupek
    text: 'Jedności: $6 + 7 = 13$. Dziesięć kostek łączy się w słupek i wędruje do dziesiątek – pod kreską zostaje **3**, nad słupkiem mała jedynka.'
    state: { zadanie: "3786+1497", krok: 1 }
  - title: Wymiana za wymianą
    text: 'Tak samo dalej: dziesiątki $8 + 9 + 1 = 18$, setki $7 + 4 + 1 = 12$, tysiące $3 + 1 + 1 = 5$. Wynik: **5283**.'
    state: { zadanie: "3786+1497", krok: 4 }
  - title: 'Pułapka: zera w odjemnej'
    text: 'Teraz **5003 − 2468**. Od 3 kostek nie zabierzemy 8, a setki i dziesiątki są puste. Kolumn nie odwracamy ($8 - 3$ to błąd!) – rozmieniamy sztafetą od tysięcy.'
    state: { zadanie: "5003-2468", krok: 0 }
  - title: Po sztafecie
    text: 'Tysiąc rozmienia się na setki, setka na dziesiątki, dziesiątka na jedności: **4 T, 9 S, 9 D, 13 J**. Teraz w każdej kolumnie wystarczy klocków – wynik **2535**.'
    state: { zadanie: "5003-2468", krok: 7 }
parts:
  - id: klocki
    name: Mata z klockami
    text: 'Kostka = 1, słupek = 10, płytka = 100, sześcian = 1000. Kolumna klocków to rząd w zapisie liczby.'
  - id: slupek
    name: Słupek pisemny
    text: Cyfry stoją dokładnie pod swoimi kolumnami klocków – dlatego liczby wyrównujemy do prawej.
  - id: kolumna
    name: Bieżąca kolumna
    text: Zawsze zaczynamy od jedności i idziemy w lewo. Kliknij podświetloną kolumnę, żeby wykonać następny krok.
  - id: wymiana
    name: Małe cyfry nad słupkiem
    text: 'W dodawaniu – klocek przeniesiony z kolumny po prawej. W odejmowaniu – ile klocków leży w kolumnie po rozmienieniu.'
  - id: wynik
    name: Wynik
    text: 'Wynik sprawdzamy działaniem odwrotnym: $2535 + 2468 = 5003$.'
```

## Słowniczek i szybkie dopasowania

```flashcards
title: Najważniejsze pojęcia i zasady
cards:
  - { front: 'składnik i suma', back: 'W dodawaniu 28 + 15 = 43 liczby 28 i 15 to składniki, a wynik 43 to suma.' }
  - { front: 'odjemna, odjemnik, różnica', back: 'W odejmowaniu 50 − 18 = 32 liczba 50 to odjemna, 18 to odjemnik, a wynik 32 to różnica.' }
  - { front: 'przemienność dodawania', back: 'Kolejność składników nie zmienia sumy: a + b = b + a (nie działa dla odejmowania!).' }
  - { front: 'łączność dodawania', back: 'Sposób grupowania składników w nawiasy nie zmienia sumy: (a + b) + c = a + (b + c).' }
  - { front: 'rozmienianie w odejmowaniu', back: 'Zamiana 1 dziesiątki na 10 jedności (lub 1 setki na 10 dziesiątek). Wartość górnej liczby nie zmienia się.' }
  - { front: 'porównywanie różnicowe', back: 'Odpowiadanie na pytanie „o ile więcej?” lub „o ile mniej?” przez odjęcie liczby mniejszej od większej.' }
  - { front: 'działania odwrotne', back: 'Dodawanie i odejmowanie odwracają się nawzajem – pozwalają znaleźć ukrytą liczbę i sprawdzić wynik.' }
  - { front: 'szacowanie wyniku', back: 'Przybliżone obliczenie w pamięci po zaokrągleniu liczb (znak ≈) – wykrywacz grubych błędów.' }
```

```match
title: Wybierz najlepszą strategię do każdego działania
pairs:
  - { left: '38 + 67 + 62 + 33', right: 'Przyjazne pary do 100: (38 + 62) + (67 + 33)' }
  - { left: '645 − 199', right: 'Zaokrąglenie z poprawką: 645 − 200 + 1' }
  - { left: '4000 − 1358', right: 'Skrót minus 1 od obu liczb: 3999 − 1357' }
  - { left: '☐ − 48 = 95', right: 'Szukamy całości (odjemnej): 95 + 48' }
  - { left: '84 − ☐ = 29', right: 'Szukamy części (odjemnika): 84 − 29' }
```

## Zadania mieszane

```quiz
title: Powtórka – osiem pytań z całego rozdziału
questions:
  - question: 'Ile wynosi wynik działania 84 − 39?'
    options:
      - text: '45'
        correct: true
      - text: '43'
        feedback: '84 − 40 = 44, a teraz oddajemy 1: 44 + 1 = 45.'
      - text: '55'
        feedback: 'Sprawdź dodawaniem: 55 + 39 = 94 ≠ 84.'
      - text: '46'
    explanation: '84 − 39 = 84 − 40 + 1 = 44 + 1 = 45.'
  - question: 'Który zapis obliczeń pośrednich dla 265 + 148 jest poprawny?'
    options:
      - text: '265 + 148 = 365 + 48 = 405 + 8 = 413'
        correct: true
      - text: '265 + 100 = 365 + 40 = 405 + 8 = 413'
        feedback: 'Znak równości nie może łączyć 265 + 100 (= 365) z 365 + 40 (= 405)!'
      - text: '265 + 148 = 365 + 40 = 413'
        feedback: '365 + 40 to 405, brakuje 8.'
      - text: '265 + 148 = 265 + 150 + 2 = 417'
        feedback: '148 to o 2 mniej niż 150, więc trzeba odjąć 2, a nie dodać.'
    explanation: 'Każde wyrażenie między znakami = ma dokładnie tę samą wartość 413.'
  - question: 'Oblicz pisemnie: 3786 + 1497.'
    options:
      - text: '5283'
        correct: true
      - text: '4283'
        feedback: 'Nie zapomnij o przeniesieniu 1 z setek do tysięcy!'
      - text: '5183'
        feedback: 'W setkach: 7 + 4 + 1 (z przeniesienia) = 12.'
      - text: '5273'
        feedback: 'W dziesiątkach: 8 + 9 + 1 (z przeniesienia) = 18.'
    explanation: 'Jedności: 13 (3, +1), dziesiątki: 18 (8, +1), setki: 12 (2, +1), tysiące: 5. Razem 5283.'
  - question: 'Oblicz pisemnie: 5003 − 2468.'
    options:
      - text: '2535'
        correct: true
      - text: '3465'
        feedback: 'Uwaga! Nie odwracaj cyfr w kolumnach (8 − 3, 6 − 0).'
      - text: '2635'
        feedback: 'Sprawdź dodawaniem: 2635 + 2468 = 5103 – o 100 za dużo.'
      - text: '2545'
        feedback: 'Sprawdź dodawaniem: 2545 + 2468 = 5013.'
    explanation: 'Po rozmienieniu z 5 tysięcy mamy 4T, 9S, 9D, 13J. Odejmujemy: 13 − 8 = 5, 9 − 6 = 3, 9 − 4 = 5, 4 − 2 = 2 → 2535.'
  - question: 'Oblicz sprytnie: 164 + 285 + 36 + 115.'
    options:
      - text: '600'
        correct: true
      - text: '590'
        feedback: 'Sprawdź pary: 164 + 36 = 200 oraz 285 + 115 = 400.'
      - text: '500'
      - text: '610'
    explanation: '(164 + 36) + (285 + 115) = 200 + 400 = 600.'
  - question: 'Jurek ma 48 kart – to o 13 kart więcej, niż ma Staś. Ile kart ma Staś?'
    options:
      - text: '35'
        correct: true
      - text: '61'
        feedback: 'Uwaga na pułapkę słowa „więcej”! To Jurek ma więcej kart (48), więc Staś ma mniej.'
      - text: '36'
      - text: '33'
    explanation: 'Staś ma o 13 kart mniej niż Jurek: 48 − 13 = 35 kart.'
  - question: 'Jaka liczba kryje się w okienku: 720 − ☐ = 285?'
    options:
      - text: '435'
        correct: true
      - text: '1005'
        feedback: 'Wstaw 1005 do okienka: 720 − 1005 nie może dać 285! Szukamy części, więc odejmujemy.'
      - text: '445'
        feedback: 'Sprawdź: 445 + 285 = 730.'
      - text: '535'
    explanation: '720 − 285 = 435. Sprawdzenie: 720 − 435 = 285.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Dodawanie jest przemienne i łączne.'
        correct: true
      - text: 'Wynik działania 498 + 507 jest większy niż 1000.'
        correct: true
      - text: 'Odejmowanie jest łączne: (20 − 10) − 4 = 20 − (10 − 4).'
        feedback: 'Lewa strona to 6, a prawa to 14 – odejmowanie nie jest łączne!'
      - text: '300 − 64 − 36 = 300 − 100 = 200.'
        correct: true
    explanation: '498 + 507 = 1005 > 1000, a odjęcie 64 i potem 36 to dokładnie tyle samo, co odjęcie ich sumy 100.'
```

## Wyzwania z rozumowaniem

```reveal
title: Wyzwanie 1 – szyfr w słupku
prompt: |
  W dodawaniu pisemnym ukryto dwie cyfry pod symbolami ★ i ◆:
  **3 ★ 8 + 2 6 ◆ = 6 2 5**.
  Jakie cyfry kryją się pod ★ i ◆? Wyjaśnij krok po kroku!
hint: 'Zacznij jak zawsze od kolumny jedności: 8 + ◆ kończy się piątką, więc ile musi wynosić 8 + ◆?'
answer: |
  1. **Kolumna jedności**: $8 + \blacklozenge$ daje cyfrę 5 pod kreską. Ponieważ $8 > 5$, suma musi wynosić **15**! Zatem $\blacklozenge = 15 - 8 = 7$, a nad kolumnę dziesiątek przenosimy **1**.
  2. **Kolumna dziesiątek**: $\bigstar + 6 + 1$ (z przeniesienia) daje 2 pod kreską. Ponieważ $6 + 1 = 7 > 2$, suma musi wynosić **12**! Zatem $\bigstar + 7 = 12$, czyli $\bigstar = 5$, i przenosimy **1** do setek.
  3. **Sprawdzenie kolumny setek**: $3 + 2 + 1 = 6$. Zgadza się!

  Szukane cyfry to: **★ = 5** i **◆ = 7** ($358 + 267 = 625$).
```

```reveal
title: Wyzwanie 2 – o ile zmieni się wynik?
prompt: 'Antek dodał dwie liczby i otrzymał sumę 420. Jak zmieni się ta suma, jeśli pierwszy składnik zwiększy o 35, a drugi składnik zmniejszy o 15? A co stałoby się z różnicą 420, gdyby zarówno odjemną, jak i odjemnik zwiększyć o 35?'
hint: 'Dla sumy zsumuj zmiany (+35 i −15). Dla różnicy przypomnij sobie zagadkę o wieku taty i Filipa!'
answer: |
  - **Dla sumy**: dodajemy 35 i zabieramy 15, czyli łączna zmiana to $35 - 15 = 20$ na plus. Nowa suma wyniesie $420 + 20 = 440$.
  - **Dla różnicy**: jeśli obie liczby w odejmowaniu (odjemną i odjemnik) zwiększymy o dokładnie tyle samo (+35), ich odległość na osi liczbowej **w ogóle się nie zmieni**! Różnica nadal będzie wynosić **420**.
```

## Podsumowanie

- Zanim zaczniesz liczyć, spójrz na liczby i wybierz **najwygodniejszą metodę**: w pamięci, z zapisem pośrednim, przyjazne pary czy słupek pisemny.
- W słupkach wyrównuj zawsze **do prawej** i pamiętaj o mechanizmie wymiany (dodawanie) oraz rozmieniania (odejmowanie).
- W zadaniach z „o ile więcej/mniej” i z okienkiem myśl obrazem: **paski** oraz **całość i dwie części**.
- Każde obliczenie sprawdzaj **działaniem odwrotnym** i **szacowaniem**, czy wynik ma sens!
