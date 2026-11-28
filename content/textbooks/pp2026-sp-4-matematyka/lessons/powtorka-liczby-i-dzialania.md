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
        feedback: Cyfra setek to $6$, więc zaokrąglamy w górę!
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
        feedback: 'Sprawdź potęgę: $2^3 = 2 \cdot 2 \cdot 2 = 8$, a nie $2 \cdot 3 = 6$!'
      - text: '$26$'
    explanation: 'Najpierw potęga i dzielenie: $2^3 = 8$ oraz $18 : 3 = 6$. Potem od lewej do prawej: $40 - 6 + 8 = 34 + 8 = 42$.'
  - question: 'Klara ma 58 naklejek i chce wkleić je do albumu po 8 naklejek na każdej stronie. Ile pełnych stron zapełni i ile naklejek jej zostanie?'
    options:
      - text: '7 pełnych stron i 2 naklejki zostaną'
        correct: true
      - text: '6 pełnych stron i 10 naklejek zostanie'
        feedback: Reszta nie może być większa od dzielnika! Z 10 naklejek da się zapełnić jeszcze jedną stronę.
      - text: '8 pełnych stron i 2 naklejki zostaną'
      - text: '7 pełnych stron i 4 naklejki zostaną'
    explanation: '$58 : 8 = 7\text{ r. }2$, bo $7 \cdot 8 + 2 = 56 + 2 = 58$.'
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
        feedback: Godzina ma $60$ minut, więc $80$ minut to $1$ godzina i $20$ minut!
      - text: '$17{:}10$'
      - text: '$16{:}20$'
    explanation: 'Od $14{:}45$ dodajemy $2$ godziny ($16{:}45$), potem $15$ minut do pełnej godziny ($17{:}00$) i jeszcze $20$ minut: razem $17{:}20$.'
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
    explanation: 'Rozbijamy na tysiące, setki, dziesiątki i jedności: $\text{M}=1000$, $\text{CD}=400$, $\text{XL}=40$, $\text{II}=2$. Razem $1442$.'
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
    explanation: 'Szybkie szacowanie oszczędza czas: $49 \cdot 25 = 1225$, $380 + 650 = 1030$, natomiast $19 \cdot 48 = 912$ i $2100 - 1150 = 950$.'
```

## Zadania z rozumowaniem

```reveal
title: Wyzwanie 1 – reszty w kalendarzu
prompt: 'Dzisiaj jest czwartek. Jaki dzień tygodnia będzie dokładnie za 30 dni?'
hint: Tydzień ma 7 dni – co 7 dni wraca ten sam dzień tygodnia! Podziel 30 przez 7 z resztą.
answer: 'Dzielimy $30 : 7 = 4\text{ r. }2$. Po czterech pełnych tygodniach ($28$ dniach) znów będzie czwartek. Dodajemy jeszcze $2$ dni: piątek, **sobota**. Za $30$ dni będzie **sobota**!'
```

```reveal
title: Wyzwanie 2 – budżet na wycieczkę rowerową
prompt: 'Franek zbiera na kask rowerowy, który kosztuje 145 zł. Ma już w skarbonce 68 zł, a w każdą sobotę odkłada 15 zł ze swojego kieszonkowego. Po ilu pełnych tygodniach (sobotach) Franek uzbiera wystarczającą kwotę i ile złotych zostanie mu jeszcze w skarbonce?'
hint: Najpierw oblicz, ile pieniędzy brakuje Frankowi. Potem sprawdź, ile razy po 15 zł musi odłożyć, żeby nie zabrakło nawet złotówki!
answer: |
  Brakująca kwota: $145 - 68 = 77\text{ zł}$.  
  Dzielimy z resztą: $77 : 15 = 5\text{ r. }2$. Po $5$ sobotach Franek odłoży $75\text{ zł}$ – zabraknie mu jeszcze $2\text{ zł}$!  
  Dlatego potrzebuje **6 sobót**. Wtedy odłoży $6 \cdot 15 = 90\text{ zł}$, czyli razem będzie miał $68 + 90 = 158\text{ zł}$. Po zakupie kasku zostanie mu w skarbonce $158 - 145 = \mathbf{13\text{ zł}}$.
```

## Podsumowanie

- W dużych liczbach pilnuj rzędów i klas po trzy cyfry, a przy zaokrąglaniu patrz zawsze na jedną cyfrę po prawej stronie.
- W wyrażeniach wielodziałaniowych najpierw licz **nawiasy**, potem **potęgi**, potem **mnożenie i dzielenie** (od lewej do prawej), a na końcu **dodawanie i odejmowanie**.
- Dzielenie z resztą i szacowanie to świetne narzędzia w zadaniach z życia – zawsze zastanów się, czy resztę trzeba zaokrąglić w górę (jak przy pudełkach, autobusach lub tygodniach oszczędzania!).
- Przy obliczeniach zegarowych pamiętaj o $60$ minutach w godzinie, a przy pieniądzach o $100$ groszach w złotówce.
