---
title: 'Obliczenia kalendarzowe'
requirements: ["kl4-6.2.8"]
minutes: 45
status: szkic
goals:
  - wyznaczysz datę i dzień tygodnia za kilka lub kilkadziesiąt dni,
  - policzysz dni na przełomie dwóch miesięcy bez pomyłki,
  - odróżnisz pytanie „ile dni trwa wydarzenie?” od pytania „za ile dni nastąpi?”,
  - odczytasz daty z cyframi rzymskimi i określisz, do którego wieku należy dany rok.
keywords: [obliczenia kalendarzowe, dzień tygodnia, przełom miesiąca, data, wiek, stulecie]
---

## Kiedy trzeba oddać książkę?

Bartek wypożyczył w bibliotece przygodową książkę **25 kwietnia** i ma na jej przeczytanie dokładnie **14 dni**. Z kolei Lena czeka na urodziny – wie, że 3 maja to niedziela, i chce sprawdzić, w jaki dzień tygodnia wypadnie **13 maja**.

Żeby rozwiązać takie zagadki, nie musisz mieć pod ręką kalendarza na cały rok. Wystarczy kilka prostych zasad, dzięki którym policzysz daty w pamięci!

## Skoki po siedem – jak wyznaczyć dzień tygodnia?

Tydzień ma **7 dni**. To oznacza, że za **7 dni**, za **14 dni**, za **21 dni** albo za **28 dni** zawsze wypadnie **ten sam dzień tygodnia**!

Co zrobić, jeśli liczba dni nie jest wielokrotnością siódemki? Rozbij ją na pełne tygodnie i małą resztę.

```steps
title: Jeśli 3 maja to niedziela, jaki dzień tygodnia wypada 13 maja?
steps:
  - icon: 📅
    text: 'Sprawdzamy, ile dni mija od 3 maja do 13 maja: $13 - 3 = 10$ dni.'
  - icon: 🦘
    text: 'Rozbijamy 10 dni na pełny tydzień i resztę: $10 = 7 + 3$.'
  - text: 'Skok o 7 dni przenosi nas z niedzieli 3 maja dokładnie na **niedzielę 10 maja**.'
  - title: Dokładamy 3 dni
    text: 'Od niedzieli odliczamy 3 dni naprzód: poniedziałek (11), wtorek (12), **środa (13 maja)**.'
```

Ta sama sztuczka działa przy dużych odstępach. Jeśli dzisiaj jest czwartek, to za **30 dni** mamy $30 = 28 + 2$ (cztery pełne tygodnie i 2 dni) – czyli czwartek + 2 dni = **sobota**!

## Przeskakiwanie przez koniec miesiąca

W obrębie jednego miesiąca dodawanie dni jest proste. Schody zaczynają się wtedy, gdy data „przechodzi” do kolejnego miesiąca. Wtedy najlepiej użyć **skoku do końca miesiąca**!

```steps
title: Kiedy Bartek odda książkę pożyczoną 25 kwietnia na 14 dni?
steps:
  - icon: ✊
    text: 'Najpierw sprawdzamy na kostkach, ile dni ma kwiecień. Kwiecień leży w dołku, więc ma **30 dni**.'
  - icon: 🏁
    text: 'Liczymy, ile dni zostaje od 25 kwietnia do końca kwietnia: $30 - 25 = 5$ dni.'
  - icon: ➡️
    text: 'Z 14 dni wykorzystaliśmy już 5 dni w kwietniu. Ile dni zostaje na maj? $14 - 5 = 9$ dni.'
  - title: Wynik
    text: 'Książkę trzeba oddać **9 maja** (i będzie to dokładnie ten sam dzień tygodnia co 25 kwietnia, bo 14 dni to równe 2 tygodnie!).'
```

Zwróć uwagę na **luty**: jeśli 28 lutego zamawiasz paczkę z dostawą za 5 dni, to w zwykłym roku (np. 2026) luty kończy się właśnie 28 dnia, więc paczka dotrze **5 marca**. Ale w roku przestępnym (np. 2028) luty ma 29 dni – 1 dzień mija jeszcze w lutym, a 4 w marcu, więc paczka dotrze **4 marca**!

## Pułapka: „za ile dni” a „ile dni trwa”

Wyobraź sobie, że wyjazd na zieloną szkołę trwa **od 1 czerwca do 3 czerwca**. Ile to dni? Policz na palcach: 1 czerwca, 2 czerwca, 3 czerwca – to **3 dni**, chociaż $3 - 1 = 2$!

Dlaczego wynik odejmowania był o 1 mniejszy? Bo samo odejmowanie $3 - 1 = 2$ mówi o liczbie **skoków** (dób), jakie dzielą początek od końca, a nie liczy obu skrajnych dni jednocześnie.

```callout
kind: uwaga
title: Zawsze sprawdź, czy liczymy dzień początkowy i końcowy!
text: |
  **1.** Pytanie „**za ile dni** po 5 lipca będzie 12 lipca?” → liczymy skoki: $12 - 5 = 7$ dni.

  **2.** Pytanie „**ile dni trwa** obóz od 5 lipca do 12 lipca włącznie?” → dodajemy 1, bo liczymy i dzień przyjazdu, i dzień wyjazdu: $12 - 5 + 1 = 8$ dni.
```

Sprawdźmy to na przełomie dwóch miesięcy: wycieczka trwa od **29 maja do 3 czerwca włącznie**.
- W maju (31 dni): 29, 30, 31 maja → $31 - 29 + 1 = 3$ dni.
- W czerwcu: 1, 2, 3 czerwca → $3$ dni.
- Razem: $3 + 3 = 6$ dni wycieczki!

## Daty i wieki – dlaczego rok 2026 to XXI wiek?

W książkach, na pomnikach i w zeszycie do historii często spotkasz daty z rzymskim numerem miesiąca, np. **14 V 2026** (to 14 maja 2026 roku) albo **11 XI 1918** (11 listopada 1918 roku). Rzymskimi cyframi zapisujemy też **wieki** (stulecia).

Wielu osobom wydaje się dziwne, że rok **19**99 to **XX** wiek, a rok **20**26 to **XXI** wiek – numer wieku jest o 1 większy niż pierwsze dwie cyfry roku! Dlaczego tak jest?

Pomyśl o wieku człowieka: kiedy dziecko ma kilka miesięcy (np. 0 lat i 5 miesięcy), to trwa już jego **pierwszy** rok życia, a nie zerowy! Z wiekami w historii jest dokładnie tak samo:

```steps
title: Jak rozpoznać wiek z roku?
steps:
  - icon: 🏛️
    text: 'Lata **1–100** to pierwsza setka lat, czyli **I wiek**. Lata **101–200** to druga setka, czyli **II wiek**.'
  - icon: 📜
    text: 'Rok **966** (chrzest Polski): minęło już 9 pełnych setek i trwa dziesiąta setka → **X wiek**.'
  - icon: ⚔️
    text: 'Rok **1410** (bitwa pod Grunwaldem): 14 pełnych setek i 10 lat nowej setki → $14 + 1 = 15$, czyli **XV wiek**.'
  - title: Uwaga na okrągłe setki!
    text: 'Rok **2000** to ostatni rok dwudziestej setki, więc należy jeszcze do **XX wieku**. Dopiero rok **2001** rozpoczął **XXI wiek**!'
```

```callout
kind: wskazowka
title: Szybka reguła na wiek
text: 'Jeśli rok **nie kończy się na 00**, weź liczbę setek i dodaj 1 (np. **19**89 → $19 + 1 = 20$ → **XX wiek**; **20**26 → $20 + 1 = 21$ → **XXI wiek**). Jeśli rok **kończy się na 00**, numerem wieku jest sama liczba setek (np. **18**00 → **XVIII wiek**).'
```

## Twoja kolej

```match
title: Połącz rok z właściwym wiekiem
pairs:
  - { left: 'rok 966', right: 'X wiek' }
  - { left: 'rok 1410', right: 'XV wiek' }
  - { left: 'rok 1791', right: 'XVIII wiek' }
  - { left: 'rok 2000', right: 'XX wiek' }
  - { left: 'rok 2026', right: 'XXI wiek' }
```

```order
title: Od najwcześniejszej do najpóźniejszej daty
task: 'Ułóż poniższe daty z jednego roku w kolejności kalendarzowej.'
items:
  - '28 II'
  - '15 III'
  - '1 IV'
  - '9 V'
  - '30 VI'
```

```reveal
title: Zadanie 1 – wakacje przez przełom miesięcy
prompt: 'Obóz żeglarski Leny zaczyna się 26 lipca i trwa 10 dni (wliczając dzień przyjazdu i dzień powrotu). Jakiego dnia Lena wróci do domu?'
hint: 'Lipiec ma 31 dni. Policz najpierw, ile dni obóz trwa w lipcu (razem z 26 lipca!).'
answer: 'W lipcu obóz obejmuje dni 26, 27, 28, 29, 30, 31 – to $31 - 26 + 1 = 6$ dni. Z 10 dni zostają jeszcze $10 - 6 = 4$ dni w sierpniu (1, 2, 3, 4 sierpnia). Lena wróci **4 sierpnia**.'
```

```reveal
title: Zadanie 2 – urodziny dziadka
prompt: 'Dziadek Marek urodził się 18 X 1958 roku. Ile pełnych lat ma w maju 2026 roku, a ile będzie miał w listopadzie 2026 roku?'
hint: 'Zapis X oznacza październik. Sprawdź, czy w maju dziadek obchodził już swoje urodziny w 2026 roku.'
answer: 'Obliczamy różnicę lat: $2026 - 1958 = 68$. Dziadek obchodzi 68. urodziny dopiero 18 października 2026 roku. Zatem w maju 2026 roku ma jeszcze **67 lat**, a w listopadzie 2026 roku ma już **68 lat**.'
```

```reveal
title: Zadanie 3 – dzień tygodnia za miesiąc
prompt: '1 września wypadł we wtorek. W jaki dzień tygodnia wypadł 1 października tego samego roku?'
hint: 'Wrzesień ma 30 dni, więc od 1 września do 1 października mija dokładnie 30 dni. Podziel 30 na tygodnie i resztę!'
answer: 'Od 1 września do 1 października mija 30 dni. Ponieważ $30 = 4 \cdot 7 + 2$, przeskakujemy 4 pełne tygodnie (znów wtorek) i dodajemy 2 dni: środa, **czwartek**. 1 października wypadł w czwartek.'
```

## Sprawdź się

```quiz
title: Obliczenia kalendarzowe
questions:
  - question: 'Jeśli 6 marca to piątek, to jaki dzień tygodnia wypada 20 marca?'
    options:
      - text: 'piątek'
        correct: true
      - text: 'sobota'
        feedback: 'Policz różnicę: $20 - 6 = 14$ dni, a 14 to dokładnie 2 pełne tygodnie.'
      - text: 'czwartek'
      - text: 'niedziela'
    explanation: 'Między 6 a 20 marca mija dokładnie 14 dni, czyli 2 tygodnie – dzień tygodnia nie zmienia się.'
  - question: 'Bartek wyjechał na obóz 28 czerwca na 7 pełnych dni (wraca 7 dni później). Jakiego dnia wrócił?'
    options:
      - text: '5 lipca'
        correct: true
      - text: '4 lipca'
        feedback: 'Czerwiec ma 30 dni, więc od 28 do 30 czerwca mijają 2 dni, a w lipcu jeszcze 5 dni.'
      - text: '6 lipca'
        feedback: 'Sprawdź liczbę dni czerwca – czerwiec ma 30, a nie 31 dni.'
      - text: '35 czerwca'
        feedback: 'Czerwiec ma tylko 30 dni!'
    explanation: 'Czerwiec ma 30 dni: $30 - 28 = 2$ dni w czerwcu, zostaje $7 - 2 = 5$ dni lipca → 5 lipca.'
  - question: 'Ferie zimowe trwały od 12 stycznia do 25 stycznia włącznie. Ile dni trwały ferie?'
    options:
      - text: '14 dni'
        correct: true
      - text: '13 dni'
        feedback: 'Pamiętaj, że liczymy i 12 stycznia, i 25 stycznia: $25 - 12 + 1 = 14$.'
      - text: '15 dni'
      - text: '12 dni'
    explanation: 'Od 12 do 25 stycznia włącznie jest $25 - 12 + 1 = 14$ dni, czyli dokładnie dwa tygodnie.'
  - question: 'Data 15 VIII 1920 oznacza:'
    options:
      - text: '15 sierpnia 1920 roku, czyli XX wiek'
        correct: true
      - text: '15 lipca 1920 roku, czyli XX wiek'
        feedback: 'VIII to ósmy miesiąc – sierpień.'
      - text: '15 sierpnia 1920 roku, czyli XIX wiek'
        feedback: 'Rok 1920 ma już 19 pełnych setek i 20 lat kolejnej setki – to XX wiek.'
      - text: '15 września 1920 roku, czyli XIX wiek'
  - question: 'Który z tych lat należy jeszcze do XIX wieku?'
    options:
      - text: '1900'
        correct: true
      - text: '1901'
        feedback: 'Rok 1901 rozpoczął już XX wiek.'
      - text: '1800'
        feedback: 'Rok 1800 to ostatni rok XVIII wieku.'
      - text: '1918'
        feedback: 'Rok 1918 należy do XX wieku.'
    explanation: 'XIX wiek obejmował lata od 1801 do 1900 włącznie.'
```

## Podsumowanie

- Co **7 dni** (7, 14, 21, 28…) wraca ten sam dzień tygodnia. Przy innych odstępach dzielimy liczbę dni na pełne tygodnie i resztę.
- Licząc datę na **przełomie miesięcy**, najpierw dopełniamy dni do końca bieżącego miesiąca, a resztę dopisujemy w następnym.
- Odróżniamy pytanie „za ile dni?” ($b - a$) od pytania „ile dni trwa od… do… włącznie?” ($b - a + 1$).
- Numer **wieku** dla roku niekończącego się na `00` to liczba setek powiększona o 1 (np. 1410 → XV wiek, 2026 → XXI wiek), a pełne stulecie (np. 2000) kończy dotychczasowy wiek (XX wiek).
