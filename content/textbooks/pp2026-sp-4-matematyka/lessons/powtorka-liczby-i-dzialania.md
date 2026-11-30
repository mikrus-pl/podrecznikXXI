---
title: 'Wielka powtórka: liczby i działania'
requirements: []
minutes: 45
status: szkic
goals:
  - odświeżysz wiedzę o liczbach naturalnych, zaokrąglaniu i zapisie rzymskim,
  - przećwiczysz cztery działania, potęgi, dzielenie z resztą oraz kolejność wykonywania działań,
  - utrwalisz obliczenia kalendarzowe, zegarowe i pieniężne w zadaniach z życia.
keywords: [wielka powtórka, liczby naturalne, cztery działania, kolejność działań, dzielenie z resztą, czas i pieniądze]
---

## Mapa pierwszej połowy roku

Przez pierwszą część czwartej klasy udało się opanować fundamenty całej matematyki – liczby, cztery działania oraz rachunki z czasem i pieniędzmi. Rzuć okiem na mapę, zanim ruszysz do zadań!

```steps
title: Cztery filary liczb i działań
steps:
  - icon: 🧱
    text: '**Liczby naturalne**: system dziesiątkowy (klasy po trzy cyfry), porównywanie od najwyższego rzędu, oś liczbowa, zaokrąglanie ($0$–$4$ w dół, $5$–$9$ w górę) i zapis rzymski (I, V, X, L, C, D, M).'
  - icon: ➕
    text: '**Dodawanie i odejmowanie**: w pamięci, pisemnie (z przenoszeniem i rozmienianiem), sprytne grupowanie w dziesiątki i setki, porównywanie „o ile więcej/mniej” oraz szacowanie.'
  - icon: ✖️
    text: '**Mnożenie i dzielenie**: pisemne, mnożenie przez $10, 100, 1000$, dzielenie z resztą (reszta zawsze mniejsza od dzielnika!), kwadraty ($a^2$) i sześciany ($a^3$) oraz **kolejność działań** (nawiasy → potęgi → mnożenie/dzielenie → dodawanie/odejmowanie).'
  - icon: ⏰
    text: '**Czas i pieniądze**: $1\text{ h} = 60\text{ min}$, $1\text{ min} = 60\text{ s}$, długości miesięcy i lata przestępne, rozkład jazdy oraz $1\text{ zł} = 100\text{ gr}$ i związek $\text{wartość} = \text{cena} \cdot \text{ilość}$.'
done: Wszystko jasne – zaczynamy!
```

Dwie zasady wracają w tej powtórce najczęściej: kolejność działań i reszta z dzielenia. Zobacz je najpierw w obrazie.

```scene
model: matematyka/kolejnosc-dzialan
title: 'Przypomnij sobie w obrazie: kolejność działań'
caption: Każde działanie to pudełko. Policzyć można tylko pudełko z samymi liczbami – kliknij podświetlone albo przesuń suwak.
height: 420
params: { wyrazenie: piekarnia, krok: 0 }
controls:
  - id: wyrazenie
    label: Wyrażenie
    type: choice
    value: piekarnia
    options:
      - { value: piekarnia, label: '6 + 3 · 4' }
      - { value: zestawy, label: '(6 + 4) · 4' }
      - { value: potega, label: '2 · 3²' }
      - { value: portfel, label: '20 − 8 + 3' }
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: Mnożenie przed dodawaniem
    text: 'W $6 + 3 \cdot 4$ mnożenie leży w osobnym pudełku – podświetlone, bo idzie pierwsze: $3 \cdot 4 = 12$. Potem $6 + 12 = 18$, tak jak $3 + 4 \cdot 5 = 23$.'
    state: { wyrazenie: piekarnia, krok: 0 }
  - title: Nawias zmienia wszystko
    text: 'Z nawiasem pierwsze jest dodawanie w nawiasie: $6 + 4 = 10$, zostaje $10 \cdot 4 = 40$. Nawias to pudełko, które otwieramy najpierw – jak w $(3 + 4) \cdot 5 = 35$.'
    state: { wyrazenie: zestawy, krok: 1 }
  - title: Potęga przed mnożeniem
    text: 'W $2 \cdot 3^2$ najpierw potęga: $3^2 = 3 \cdot 3 = 9$ (nie $3 \cdot 2$!). Dopiero potem $2 \cdot 9 = 18$.'
    state: { wyrazenie: potega, krok: 1 }
  - title: 'Pułapka: od lewej do prawej'
    text: 'W $20 - 8 + 3$ dodawanie nie ma pierwszeństwa. Liczymy od lewej: $20 - 8 = 12$, zostaje $12 + 3 = 15$ (a nie $20 - 11 = 9$). Tak samo w quizie: $40 - 6 + 8 = 42$.'
    state: { wyrazenie: portfel, krok: 1 }
parts:
  - id: paczka
    name: Całe wyrażenie
    text: Największe pudełko. Jego wynik poznasz na samym końcu.
  - id: nastepne
    name: Następne działanie
    text: Pudełko z samymi liczbami, które teraz ma pierwszeństwo. Kliknij je, żeby je policzyć.
  - id: nawias
    name: Nawias
    text: 'Strefa pierwszeństwa – to, co w nawiasie, liczymy najpierw.'
  - id: wykladnik
    name: Wykładnik
    text: 'Mówi, ile razy mnożymy podstawę przez siebie: $3^2 = 3 \cdot 3$.'
  - id: wynik
    name: Ostatni krok
    text: Działanie policzone przed chwilą i jego wynik.
```

Reszta z dzielenia przydaje się w kalendarzu – tak rozwiążesz Wyzwanie 1.

```scene
model: matematyka/kolo-tygodnia
title: 'Przypomnij sobie w obrazie: reszta wskazuje dzień tygodnia'
caption: Ustaw suwakiem liczbę dni i patrz, jak kropka okrąża tarczę. Kliknij dzień na tarczy, żeby zacząć od innego dnia.
height: 440
params: { cykl: tydzien, start: 3, dni: 30, etap: 0 }
controls:
  - { id: dni, label: Liczba dni, type: slider, min: 0, max: 60, step: 1, value: 30 }
steps:
  - title: Start w czwartek
    text: 'Dziś **czwartek**. Jaki dzień będzie za **30 dni**? Nie liczymy dzień po dniu – dzielimy przez 7.'
    state: { start: 3, dni: 30, etap: 0 }
    focus: start
  - title: Pełne tygodnie nic nie zmieniają
    text: '$30 : 7 = 4\text{ r. }2$. Cztery pełne okrążenia to $4 \cdot 7 = 28$ dni – kropka wraca na czwartek.'
    state: { start: 3, dni: 30, etap: 1 }
    focus: tygodnie
  - title: Decyduje reszta
    text: 'Zostają **2 dni**: piątek, **sobota**. Sprawdzenie: $4 \cdot 7 + 2 = 30$.'
    state: { start: 3, dni: 30, etap: 2 }
parts:
  - id: tarcza
    name: Tarcza tygodnia
    text: Siedem dni w kółko – po niedzieli znów jest poniedziałek.
  - id: start
    name: Dzień startu
    text: Od niego zaczynamy liczyć. Kliknij inny dzień, żeby go zmienić.
  - id: tygodnie
    name: Pełne tygodnie
    text: Każde pełne okrążenie to 7 dni i powrót do dnia startu.
  - id: reszta
    name: Reszta
    text: 'Reszta z dzielenia przez 7 jest zawsze mniejsza od 7 – to liczba dni „ponad” pełne tygodnie.'
  - id: wynik
    name: Wynik
    text: Dzień tygodnia, na którym kończy się droga.
```

## Fiszki: najczęstsze pułapki i zasady

```flashcards
title: Szybkie przypomnienie przed zadaniami
cards:
  - front: 'kolejność działań'
    back: '1) nawiasy, 2) potęgi, 3) mnożenie i dzielenie od lewej do prawej, 4) dodawanie i odejmowanie od lewej do prawej.'
  - front: 'reszta z dzielenia'
    back: 'Reszta musi być zawsze mniejsza od dzielnika! Sprawdzenie: $\text{wynik} \cdot \text{dzielnik} + \text{reszta} = \text{dzielna}$.'
  - front: '„o ile więcej” vs „ile razy więcej”'
    back: '„O ile więcej” liczymy przez odejmowanie (lub dodawanie), a „ile razy więcej” przez dzielenie (lub mnożenie).'
  - front: '$4^2$ i $2^3$'
    back: '$4^2 = 4 \cdot 4 = 16$ (kwadrat liczby $4$), a $2^3 = 2 \cdot 2 \cdot 2 = 8$ (sześcian liczby $2$). Nigdy nie mnożymy podstawy przez wykładnik!'
  - front: 'rzymskie CD i CM'
    back: 'CD $= 500 - 100 = 400$, CM $= 1000 - 100 = 900$. Mniejszy znak przed większym oznacza odejmowanie.'
  - front: '1 godzina i 1 złoty'
    back: '$1\text{ h} = 60\text{ min}$ (uwaga: NIE $100$!), natomiast $1\text{ zł} = 100\text{ gr}$.'
```

## Rozgrzewka: połącz w pary

```match
title: Połącz wyrażenie z jego wartością
pairs:
  - { left: '$3 + 4 \cdot 5$', right: '$23$' }
  - { left: '$(3 + 4) \cdot 5$', right: '$35$' }
  - { left: '$5^2 + 3^2$', right: '$34$' }
  - { left: 'liczba rzymska XCVIII', right: '$98$' }
  - { left: 'reszta z dzielenia $47 : 6$', right: '$5$' }
  - { left: '2 godz. 15 min w minutach', right: '$135\text{ min}$' }
```

## Zadania mieszane

```quiz
title: Wielka powtórka – osiem pytań
questions:
  - question: 'Jaką liczbę otrzymamy po zaokrągleniu liczby $48\,652$ do tysięcy?'
    options:
      - text: '$49\,000$'
        correct: true
      - text: '$48\,000$'
        feedback: 'Cyfra setek to $6$, więc zaokrąglamy w górę!'
      - text: '$48\,700$'
        feedback: To zaokrąglenie do setek, a pytanie dotyczy tysięcy.
      - text: '$50\,000$'
  - question: 'Oblicz wartość wyrażenia: $40 - 18 : 3 + 2^3$.'
    options:
      - text: '$42$'
        correct: true
      - text: '$15$'
        feedback: 'Pamiętaj o kolejności działań! Najpierw potęga ($2^3 = 8$) i dzielenie ($18 : 3 = 6$), a dopiero potem odejmowanie i dodawanie od lewej.'
      - text: '$40$'
        feedback: 'Sprawdź potęgę: $2^3$ to trzy dwójki pomnożone przez siebie ($2 \cdot 2 \cdot 2 = 8$), a nie $2 \cdot 3 = 6$!'
      - text: '$26$'
    explanation: |
      Najpierw obliczamy potęgę ($2^3 = 2 \cdot 2 \cdot 2$) oraz dzielenie:

      $$
      2^3 = 8 \quad \text{oraz} \quad 18 : 3 = 6
      $$

      Podstawiamy wyniki do wyrażenia i liczymy od lewej do prawej:

      $$
      40 - 6 + 8
      $$

      $$
      40 - 6 = 34
      $$

      $$
      34 + 8 = 42
      $$
  - question: 'Klara ma 58 naklejek i chce wkleić je do albumu po 8 naklejek na każdej stronie. Ile pełnych stron zapełni i ile naklejek jej zostanie?'
    options:
      - text: '7 pełnych stron i 2 naklejki zostaną'
        correct: true
      - text: '6 pełnych stron i 10 naklejek zostanie'
        feedback: Reszta nie może być większa od dzielnika! Z 10 naklejek da się zapełnić jeszcze jedną stronę.
      - text: '8 pełnych stron i 2 naklejki zostaną'
      - text: '7 pełnych stron i 4 naklejki zostaną'
    explanation: |
      Dzielimy liczbę naklejek przez liczbę miejsc na jednej stronie:

      $$
      58 : 8 = 7\text{ r. }2
      $$

      Sprawdzamy wynik mnożeniem i dodaniem reszty:

      $$
      7 \cdot 8 = 56
      $$

      $$
      56 + 2 = 58
      $$

      Klara zapełni $7$ pełnych stron i zostaną jej $2$ naklejki.
  - question: 'Książka kosztuje $36\text{ zł}$, a zeszyt jest $4$ razy tańszy od książki. Ile kosztują razem książka i zeszyt?'
    options:
      - text: '$45\text{ zł}$'
        correct: true
      - text: '$68\text{ zł}$'
        feedback: 'Zeszyt jest 4 razy tańszy ($36 : 4 = 9\text{ zł}$), a nie o 4 zł tańszy!'
      - text: '$9\text{ zł}$'
        feedback: '$9\text{ zł}$ to cena samego zeszytu – pytanie jest o łączny koszt obu rzeczy.'
      - text: '$40\text{ zł}$'
  - question: 'Pociąg wyrusza o godzinie $14{:}45$, a podróż trwa $2$ godziny i $35$ minut. O której godzinie pociąg dotrze na miejsce?'
    options:
      - text: '$17{:}20$'
        correct: true
      - text: '$16{:}80$'
        feedback: 'Godzina ma $60$ minut, więc $80$ minut to $1$ godzina i $20$ minut!'
      - text: '$17{:}10$'
      - text: '$16{:}20$'
    explanation: |
      Najpierw dodajemy pełne $2$ godziny:

      $$
      14{:}45 + 2\text{ h} = 16{:}45
      $$

      Rozbijamy $35\text{ min}$ na $15\text{ min}$ (do pełnej godziny) i pozostałe $20\text{ min}$:

      $$
      16{:}45 + 15\text{ min} = 17{:}00
      $$

      $$
      17{:}00 + 20\text{ min} = 17{:}20
      $$
  - question: 'Rok 2024 był przestępny. Który z poniższych miesięcy miał wtedy $29$ dni?'
    options:
      - text: luty
        correct: true
      - text: styczeń
      - text: kwiecień
      - text: grudzień
  - question: 'Jaki jest zapis arabski liczby rzymskiej MCDXLII?'
    options:
      - text: '$1442$'
        correct: true
      - text: '$1642$'
        feedback: 'CD to $400$ (odejmowanie $500 - 100$), a nie $600$ (DC).'
      - text: '$1462$'
        feedback: 'XL to $40$, a nie $60$ (LX).'
      - text: '$1542$'
    explanation: |
      Rozbijamy liczbę rzymską na tysiące, setki, dziesiątki i jedności:

      $$
      \text{M} = 1000, \quad \text{CD} = 400, \quad \text{XL} = 40, \quad \text{II} = 2
      $$

      Dodajemy wszystkie składniki:

      $$
      1000 + 400 + 40 + 2 = 1442
      $$
  - question: 'Zaznacz wszystkie działania, których wynik jest większy od $1000$.'
    multiple: true
    options:
      - text: '$49 \cdot 25$'
        correct: true
      - text: '$380 + 650$'
        correct: true
      - text: '$19 \cdot 48$'
        feedback: 'Oszacuj: $19 \cdot 48 < 20 \cdot 50 = 1000$!'
      - text: '$2100 - 1150$'
        feedback: '$2100 - 1150 = 950 < 1000$.'
    explanation: |
      Sprawdzamy wyniki wszystkich czterech działań (szacowanie od razu pomaga ocenić, czy przekraczają $1000$):

      $$
      49 \cdot 25 = 1225 > 1000
      $$

      $$
      380 + 650 = 1030 > 1000
      $$

      $$
      19 \cdot 48 = 912 < 1000
      $$

      $$
      2100 - 1150 = 950 < 1000
      $$
```

## Zadania z rozumowaniem

```reveal
title: Wyzwanie 1 – reszty w kalendarzu
prompt: 'Dzisiaj jest czwartek. Jaki dzień tygodnia będzie dokładnie za 30 dni?'
hint: 'Tydzień ma 7 dni – co 7 dni wraca ten sam dzień tygodnia! Podziel 30 przez 7 z resztą.'
steps:
  - label: 'Krok 1 – Dzielenie liczby dni przez długość tygodnia'
    text: 'Sprawdzamy, ile pełnych tygodni mieści się w $30$ dniach i ile dni zostaje.'
    eq: '30 : 7 = 4\text{ r. }2'
    op: 'Sprawdzamy, ile dni to $4$ pełne tygodnie'
    why: 'Każde $7$ dni zamyka pełny tydzień i wraca dokładnie do tego samego dnia – czwartku.'
  - label: 'Krok 2 – Powrót do czwartku po pełnych tygodniach'
    eq: '4 \cdot 7 = 28\text{ dni}'
    note: 'Po $28$ dniach znowu jest czwartek.'
    op: 'Doliczamy pozostałe $2$ dni z reszty'
    why: 'Tylko reszta z dzielenia przez $7$ przesuwa dzień tygodnia do przodu.'
  - label: 'Krok 3 – Przesunięcie o resztę'
    text: 'Od czwartku odliczamy jeszcze $2$ dni: pierwszy dzień to piątek, drugi to sobota.'
    eq: '28 + 2 = 30\text{ dni}'
result: 'Za $30$ dni będzie **sobota**!'
```

```reveal
title: Wyzwanie 2 – budżet na wycieczkę rowerową
prompt: 'Franek zbiera na kask rowerowy, który kosztuje 145 zł. Ma już w skarbonce 68 zł, a w każdą sobotę odkłada 15 zł ze swojego kieszonkowego. Po ilu pełnych tygodniach (sobotach) Franek uzbiera wystarczającą kwotę i ile złotych zostanie mu jeszcze w skarbonce?'
hint: 'Najpierw oblicz, ile pieniędzy brakuje Frankowi. Potem sprawdź, ile razy po 15 zł musi odłożyć, żeby nie zabrakło nawet złotówki!'
steps:
  - label: 'Krok 1 – Brakująca kwota'
    text: 'Odejmujemy oszczędności ze skarbonki od ceny kasku.'
    eq: '145\text{ zł} - 68\text{ zł} = 77\text{ zł}'
    op: 'Dzielimy brakującą kwotę przez tygodniową wpłatę ($15\text{ zł}$)'
    why: 'Chcemy sprawdzić, ile sobót potrzeba, aby uzbierać brakujące $77\text{ zł}$.'
  - label: 'Krok 2 – Liczba potrzebnych sobót'
    eq: '77 : 15 = 5\text{ r. }2'
    note: 'Po $5$ sobotach Franek odłoży $75\text{ zł}$, więc zabraknie mu jeszcze $2\text{ zł}$ – musi poczekać jedną sobotę dłużej.'
    op: 'Liczymy, ile Franek odłoży przez $6$ sobót'
    why: 'Skoro $5$ sobót nie wystarcza, zaokrąglamy liczbę tygodni w górę do $6$ i sprawdzamy, ile pieniędzy wtedy uzbiera.'
  - label: 'Krok 3 – Oszczędności z $6$ sobót'
    eq: '6 \cdot 15\text{ zł} = 90\text{ zł}'
    op: 'Dodajemy pieniądze, które Franek miał już wcześniej ($68\text{ zł}$)'
    why: 'Dzięki temu poznamy całą kwotę w skarbonce po szóstej sobocie.'
  - label: 'Krok 4 – Łączna kwota w skarbonce'
    eq: '68\text{ zł} + 90\text{ zł} = 158\text{ zł}'
    op: 'Odejmujemy cenę kasku ($145\text{ zł}$)'
    why: 'Różnica pokaże, ile złotych zostanie Frankowi po zakupie.'
  - label: 'Krok 5 – Reszta w skarbonce'
    eq: '158\text{ zł} - 145\text{ zł} = 13\text{ zł}'
result: 'Franek uzbiera potrzebną kwotę po **6 pełnych tygodniach (sobotach)**, a po zakupie kasku zostanie mu w skarbonce **$13\text{ zł}$**.'
```

## Podsumowanie

- W dużych liczbach pilnuj rzędów i klas po trzy cyfry, a przy zaokrąglaniu patrz zawsze na jedną cyfrę po prawej stronie.
- W wyrażeniach wielodziałaniowych najpierw licz **nawiasy**, potem **potęgi**, potem **mnożenie i dzielenie** (od lewej do prawej), a na końcu **dodawanie i odejmowanie**.
- Dzielenie z resztą i szacowanie to świetne narzędzia w zadaniach z życia – zawsze zastanów się, czy resztę trzeba zaokrąglić w górę (jak przy pudełkach, autobusach lub tygodniach oszczędzania!).
- Przy obliczeniach zegarowych pamiętaj o $60$ minutach w godzinie, a przy pieniądzach o $100$ groszach w złotówce.
