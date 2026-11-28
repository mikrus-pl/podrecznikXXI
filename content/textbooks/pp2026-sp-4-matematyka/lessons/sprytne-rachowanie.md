---
title: 'Sprytne dodawanie: przemienność i łączność'
requirements: ["kl4-6.1.12"]
minutes: 45
status: szkic
goals:
  - zastosujesz przemienność i łączność dodawania, by dobierać przyjazne pary liczb,
  - policzysz długie sumy w pamięci znacznie szybciej niż po kolei,
  - wyjaśnisz, dlaczego odejmowanie nie jest ani przemienne, ani łączne.
keywords: [przemienność dodawania, łączność dodawania, przyjazne pary, sprytne liczenie, odejmowanie]
---

## Wspólna skarbonka na prezent

Nina, Bartek i Igor wrzucają swoje oszczędności do wspólnej skarbonki na prezent urodzinowy dla mamy: Nina wrzuca **17 zł**, Bartek **29 zł**, a Igor **23 zł**. Ile pieniędzy jest w skarbonce?

Jeśli policzysz ściśle po kolei: $17 + 29 = 46$, a potem $46 + 23 = 69$, trzeba się chwilę zastanowić. A co się stanie, jeśli najpierw połączysz oszczędności Niny i Igora?
$$17 + 23 = 40 \qquad \text{i teraz} \qquad 40 + 29 = 69$$

Wynik jest identyczny, a obliczenie zajmuje dwie sekundy! Dlaczego wolno tak przestawiać i grupować składniki?

## Dwie supermoce dodawania

Wyobraź sobie dwa pudełka klocków: w jednym jest 17 klocków, w drugim 23. Nie ma znaczenia, czy dosypiesz pierwszy zestaw do drugiego, czy odwrotnie – łączna liczba klocków jest taka sama. To **przemienność dodawania**.

A gdy masz trzy pudełka (17, 29 i 23), możesz najpierw zsypać dwa pierwsze i dodać trzecie, albo najpierw zsypać dwa ostatnie i dodać pierwsze – razem znów będzie dokładnie tyle samo klocków. To **łączność dodawania**.

```callout
kind: definicja
title: Przemienność i łączność dodawania
text: |
  **Przemienność dodawania**: zmiana kolejności składników nie zmienia sumy ($a + b = b + a$, np. $17 + 23 = 23 + 17$).

  **Łączność dodawania**: sposób grupowania składników w nawiasy nie zmienia sumy ($(a + b) + c = a + (b + c)$).
```

Kiedy połączymy obie te własności, możemy w długiej sumie dowolnie przestawiać składniki i łączyć je w **przyjazne pary** – takie, które dają pełne dziesiątki, setki albo tysiące!

```steps
title: 'Polowanie na przyjazne pary: 37 + 48 + 63 + 52'
steps:
  - icon: 👀
    text: 'Zamiast dodawać po kolei, spójrz na **cyfry jedności**: 7, 8, 3, 2.'
  - icon: 🤝
    text: 'Szukamy par dających 10: **7 i 3** (czyli 37 i 63) oraz **8 i 2** (czyli 48 i 52).'
  - icon: 🔄
    text: 'Przestawiamy i grupujemy składniki: $(37 + 63) + (48 + 52)$.'
  - icon: ⚡
    text: 'Obliczamy każdą parę: $37 + 63 = 100$ oraz $48 + 52 = 100$.'
  - title: Wynik
    text: '$100 + 100 = 200$. Cztery liczby dodane w trzy sekundy!'
done: Spryt wygrywa z mozolnym liczeniem!
```

Zapamiętaj pięć przyjaznych par cyfr jedności, które razem dają 10:
**1 i 9 · 2 i 8 · 3 i 7 · 4 i 6 · 5 i 5**

```callout
kind: ciekawostka
title: Sztuczka małego Gaussa
text: 'Ponad 200 lat temu nauczyciel zadał uczniom w szkole podstawowej długie zadanie: dodać liczby od 1 do 100. Dziewięcioletni Carl Friedrich Gauss – później jeden z najsłynniejszych matematyków świata – podał wynik po chwili! Połączył liczby w przyjazne pary z obu końców: $(1 + 100) + (2 + 99) + (3 + 98) + \dots$ Każda z pięćdziesięciu par dawała **101**!'
```

## Uwaga na odejmowanie!

Skoro przy dodawaniu można dowolnie przestawiać liczby i stawiać nawiasy, kusi, żeby robić tak samo przy odejmowaniu. Sprawdźmy, czy wolno!

1. **Czy odejmowanie jest przemienne?**
   Porównaj $10 - 3$ oraz $3 - 10$.
   - $10 - 3 = 7$.
   - Czy od 3 jabłek możesz zabrać 10 jabłek? W liczbach naturalnych w ogóle nie da się wykonać $3 - 10$ (a wynik na pewno nie wynosi 7).
   **Odejmowanie NIE jest przemienne!**

2. **Czy odejmowanie jest łączne?**
   Porównaj $(10 - 6) - 2$ oraz $10 - (6 - 2)$:
   - $(10 - 6) - 2 = 4 - 2 = 2$,
   - $10 - (6 - 2) = 10 - 4 = 6$.
   Dwa zupełnie różne wyniki! **Odejmowanie NIE jest łączne!**

```callout
kind: uwaga
title: Jak sprytnie odejmować kilka wydatków?
text: 'Nie wolno przestawiać liczb w odejmowaniu, ale jest jeden świetny sposób na dwa odejmowania z rzędu! Jeśli ze **100 zł** wydasz najpierw **24 zł**, a potem **36 zł**, to ile razem ubyło z portfela? $24 + 36 = 60$ zł! Zostaje więc $100 - 60 = 40$ zł. Zamiast odejmować dwie liczby po kolei, możesz **odjąć ich sumę**: $100 - 24 - 36 = 100 - (24 + 36) = 100 - 60 = 40$.'
```

## Twoja kolej

```match
title: Połącz liczby w przyjazne pary dające 100
pairs:
  - { left: '34', right: '66' }
  - { left: '18', right: '82' }
  - { left: '47', right: '53' }
  - { left: '75', right: '25' }
  - { left: '91', right: '9' }
```

```reveal
title: Zadanie 1 – jak młody Gauss
prompt: 'Oblicz w pamięci sumę wszystkich liczb od 1 do 9: $1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9$.'
hint: 'Połącz liczby z brzegów w pary dające 10: (1 + 9), (2 + 8)... Która liczba zostanie bez pary w środku?'
answer: |
  Grupujemy w przyjazne pary do 10:
  $(1 + 9) + (2 + 8) + (3 + 7) + (4 + 6) + 5 = 10 + 10 + 10 + 10 + 5 = 45$.
  Suma wynosi **45**.
```

```reveal
title: Zadanie 2 – duże okrągłe sumy
prompt: |
  Oblicz sprytnie w pamięci:
  (a) $125 + 340 + 75 + 160$,
  (b) $299 + 458 + 1 + 42$.
hint: 'W obu przykładach szukaj par, które dają pełne setki.'
answer: |
  **(a)** $(125 + 75) + (340 + 160) = 200 + 500 = 700$.

  **(b)** $(299 + 1) + (458 + 42) = 300 + 500 = 800$.
```

```reveal
title: Zadanie 3 – wydatki z budżetu
prompt: 'Pola dostała 200 zł na zakupy szkolne. Wydała 47 zł na plecak, 68 zł na buty na WF i 53 zł na przybory. Ile pieniędzy jej zostało? Policz sprytnie.'
hint: 'Zsumuj wszystkie wydatki, najpierw łącząc 47 i 53 w przyjazną parę, a dopiero potem odejmij całość od 200.'
answer: |
  Najpierw obliczamy sumę wydatków, szukając przyjaznej pary:
  $(47 + 53) + 68 = 100 + 68 = 168$ zł.
  Teraz odejmujemy od 200 zł:
  $200 - 168 = 32$ zł.
  Poli zostało **32 zł**.
```

## Sprawdź się

```quiz
title: Przemienność i łączność
questions:
  - question: 'Ile wynosi suma 46 + 89 + 54 + 11?'
    options:
      - text: '200'
        correct: true
      - text: '190'
        feedback: 'Sprawdź pary: 46 + 54 = 100 oraz 89 + 11 = 100.'
      - text: '210'
      - text: '180'
    explanation: '(46 + 54) + (89 + 11) = 100 + 100 = 200.'
  - question: 'Która równość ilustruje łączność dodawania?'
    options:
      - text: '(18 + 25) + 75 = 18 + (25 + 75)'
        correct: true
      - text: '18 + 25 = 25 + 18'
        feedback: 'To przemienność dodawania (zamiana kolejności dwóch składników).'
      - text: '(30 − 10) − 5 = 30 − (10 − 5)'
        feedback: 'Ta równość jest fałszywa: lewa strona to 15, a prawa to 25.'
      - text: '18 + 0 = 18'
    explanation: 'Łączność pozwala zmienić sposób grupowania (położenie nawiasów) bez zmiany sumy.'
  - question: 'Ile to jest 500 − 137 − 63?'
    options:
      - text: '300'
        correct: true
      - text: '426'
        feedback: 'Uwaga! Nie odejmuj 63 od 137! Obie liczby są odejmowane od 500, więc razem odejmujemy 137 + 63 = 200.'
      - text: '310'
        feedback: '137 + 63 = 200, a 500 − 200 = 300.'
      - text: '200'
    explanation: 'Odejmujemy łączną sumę: 500 − (137 + 63) = 500 − 200 = 300.'
  - question: 'Które wyrażenie NIE jest równe 120 − 40 − 15?'
    options:
      - text: '120 − (40 − 15)'
        correct: true
      - text: '(120 − 40) − 15'
        feedback: 'To dokładnie ta sama kolejność od lewej: 80 − 15 = 65.'
      - text: '120 − (40 + 15)'
        feedback: 'Odjęcie 40 i potem 15 to tyle samo co odjęcie ich sumy 55: 120 − 55 = 65.'
      - text: '120 − 15 − 40'
        feedback: 'Jeśli najpierw wydasz 15 zł, a potem 40 zł, ubędzie tyle samo co w odwrotnej kolejności (65 zł).'
    explanation: '120 − 40 − 15 = 65, podczas gdy 120 − (40 − 15) = 120 − 25 = 95.'
  - question: 'Oblicz sprytnie sumę 10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 + 90.'
    options:
      - text: '450'
        correct: true
      - text: '400'
        feedback: 'Nie zapomnij o 50 w samym środku!'
      - text: '500'
        feedback: 'Mamy cztery pary po 100 i jedną pięćdziesiątkę.'
      - text: '440'
    explanation: '(10 + 90) + (20 + 80) + (30 + 70) + (40 + 60) + 50 = 400 + 50 = 450.'
```

## Podsumowanie

- **Przemienność dodawania** ($a + b = b + a$) pozwala zamieniać kolejność składników.
- **Łączność dodawania** ($(a + b) + c = a + (b + c)$) pozwala dowolnie grupować składniki w nawiasy.
- Szukaj **przyjaznych par** dopełniających się do 10, 100 lub 1000 – rachunki stają się błyskawiczne!
- **Odejmowanie nie jest ani przemienne, ani łączne.** Jeśli jednak odejmujesz kilka liczb po kolei, możesz dodać je do siebie i odjąć ich sumę: $a - b - c = a - (b + c)$.
