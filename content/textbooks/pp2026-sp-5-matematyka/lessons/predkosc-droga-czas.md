---
title: 'Prędkość, droga i czas w codziennych podróżach'
requirements: ["kl4-6.2.12"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, co w praktyce oznaczają jednostki prędkości km/h oraz m/s,
  - obliczysz drogę, prędkość lub czas podróży na podstawie dwóch pozostałych wielkości,
  - zadbasz o zgodność jednostek, zamieniając minuty na ułamki godziny (np. 15 min, 30 min, 45 min),
  - przeliczysz proste prędkości między m/s a km/h.
keywords: [prędkość, droga, czas, km/h, m/s, zamiana jednostek, ruch jednostajny]
---

## Co naprawdę znaczy 15 km/h i 10 m/s?

W sobotnie przedpołudnie Pola wybrała się z rodziną na wycieczkę rowerową. Jej licznik na kierownicy pokazuje równiutkie **15 km/h**. Kilka minut później obok ścieżki śmignął pociąg pospieszny jadący **120 km/h**, a na szkolnym boisku Bartek podczas biegu sprinterskiego pędził prawie **6 m/s**.

Zanim pojawi się jakikolwiek wzór, przeczytaj te skróty głośno po polsku:
- **$15\text{ km/h}$** (piętnastu kilometrów na godzinę) znaczy dosłownie: **w każdą 1 godzinę rower pokonuje 15 kilometrów**.
- **$6\text{ m/s}$** (sześciu metrów na sekundę) znaczy dosłownie: **w każdą 1 sekundę biegacz pokonuje 6 metrów**.

Jeśli to jedno zdanie masz w głowie, cała reszta robi się banalnie prosta! Skoro rower Poli w 1 godzinę pokonuje $15\text{ km}$, to:
- w $2$ godziny przejedzie $2 \cdot 15 = 30\text{ km}$,
- w $3$ godziny przejedzie $3 \cdot 15 = 45\text{ km}$,
- w pół godziny ($0,5\text{ h}$) przejedzie połowę z $15\text{ km}$, czyli $7,5\text{ km}$!

```callout
kind: definicja
title: Prędkość, droga i czas – trzy oznaczenia
text: |-
  W matematyce i fizyce używamy trzech krótkich symboli z języka łacińskiego i angielskiego:
  - **$v$** – **prędkość** (ile drogi przypada na jedną jednostkę czasu, np. w $\text{km/h}$ lub $\text{m/s}$),
  - **$s$** – **droga** (długość przebytej trasy, np. w $\text{km}$ lub $\text{m}$),
  - **$t$** – **czas** podróży (np. w $\text{h}$ lub $\text{s}$).
```

### Ile to właściwie jest? Prędkości wokół nas

| kto lub co się porusza | typowa prędkość | jak daleko w 1 jednostkę czasu |
|---|---|---|
| szybki spacer pieszego | $5\text{ km/h}$ | $5\text{ km}$ w godzinę |
| wycieczka rowerowa | $15\text{ km/h}$ | $15\text{ km}$ w godzinę |
| samochód w mieście (limit) | $50\text{ km/h}$ | $50\text{ km}$ w godzinę |
| pociąg pospieszny | $120\text{ km/h}$ | $120\text{ km}$ w godzinę |
| świetny sprinter szkolny | $7\text{ m/s}$ | $7\text{ m}$ w sekundę |
| gepard w pełnym biegu | $30\text{ m/s}$ | $30\text{ m}$ w sekundę ($108\text{ km/h}$!) |

## Trzy pytania każdego podróżnika

Znasz już z poprzedniej lekcji korzystanie ze wzorów z literami. W podróżach pojawiają się dokładnie trzy pytania – każde z nich wynika ze zwykłego rozsądku:

1. **Jak daleko zajadę? (Droga $s$)**
   Jedziesz pociągiem ze stałą prędkością $90\text{ km/h}$ przez $3\text{ godziny}$. W każdą godzinę przybywa $90\text{ km}$, więc łącznie pokonasz $90 \cdot 3 = 270\text{ km}$.
   $$s = v \cdot t$$

2. **Jak szybko jedzie pociąg? (Prędkość $v$)**
   Pociąg przejechał $240\text{ km}$ w $2\text{ godziny}$. Ile kilometrów przypadło na **jedną** godzinę? Dzielimy całą drogę przez czas: $240 : 2 = 120\text{ km/h}$.
   $$v = s : t \quad \left(\text{czyli } v = \frac{s}{t}\right)$$

3. **Jak długo potrwa podróż? (Czas $t$)**
   Do dziadków jest $180\text{ km}$, a samochód jedzie równym tempem $60\text{ km/h}$. Ile „godzinnych porcji po $60\text{ km}$” mieści się w $180\text{ km}$? Dzielimy drogę przez prędkość: $180 : 60 = 3\text{ h}$.
   $$t = s : v \quad \left(\text{czyli } t = \frac{s}{v}\right)$$

```numberline
title: Kiedy rowerzysta dotrze do celu?
task: 'Rowerzysta jedzie ze stałą prędkością 12 km/h. Po ilu godzinach pokona trasę o długości 30 km? Zaznacz ten czas (w godzinach) na osi.'
min: 0
max: 5
subdivisions: 2
target: 2.5
tolerance: 0.05
```

## Najważniejsza zasada w trasie: pilnuj zgodności jednostek!

Co się stanie, gdy prędkość podana jest w **km/h**, a czas w **minutach**? Na przykład: Pola jedzie rowerem **$16\text{ km/h}$** przez **$15\text{ minut}$**. Czy przejedzie $16 \cdot 15 = 240\text{ km}$?! Oczywiście, że nie – w kwadrans na rowerze nikt nie przejedzie pół Polski!

Zanim pomnożysz albo podzielisz, **jednostki muszą do siebie pasować**:
- przy **km/h** droga musi być w **kilometrach ($\text{km}$)**, a czas w **godzinach ($\text{h}$)**,
- przy **m/s** droga musi być w **metrach ($\text{m}$)**, a czas w **sekundach ($\text{s}$)**.

```callout
kind: uwaga
title: 30 minut to 0,5 godziny – NIE 0,3 godziny!
text: |-
  Godzina ma **$60$ minut**, a nie $100$! Dlatego najpopularniejsze odcinki czasu zamieniamy na ułamki godziny tak:
  - $30\text{ min} = \frac{30}{60}\text{ h} = \frac{1}{2}\text{ h} = 0,5\text{ h}$ (pół godziny),
  - $15\text{ min} = \frac{15}{60}\text{ h} = \frac{1}{4}\text{ h} = 0,25\text{ h}$ (ćwierć godziny),
  - $45\text{ min} = \frac{45}{60}\text{ h} = \frac{3}{4}\text{ h} = 0,75\text{ h}$ (trzy kwadranse),
  - $20\text{ min} = \frac{20}{60}\text{ h} = \frac{1}{3}\text{ h}$,
  - $1\text{ h } 30\text{ min} = 1\frac{1}{2}\text{ h} = 1,5\text{ h}$.
```

Sprawdźmy teraz trasę Poli z początku akapitu: $15\text{ min}$ to dokładnie $\frac{1}{4}\text{ h}$. W godzinę rower przejeżdża $16\text{ km}$, więc w ćwierć godziny przejedzie ćwierć z $16\text{ km}$:

$$s = 16 \cdot \frac{1}{4} = 4\text{ km}$$

Ten wynik ma pełny sens!

## Jak porównać m/s z km/h?

Igor biegnie na zawodach z prędkością **$5\text{ m/s}$**, a Pola jedzie obok na rowerze z prędkością **$18\text{ km/h}$**. Kto porusza się szybciej? Przeliczmy prędkość Igora na kilometry na godzinę krok po kroku – bez zgadywania!

```steps
title: Zamiana 5 m/s na km/h krok po kroku
steps:
  - icon: '⏱️'
    title: 'Ile metrów w 1 sekundę?'
    text: 'Prędkość $5\text{ m/s}$ znaczy, że w **1 sekundę** Igor przebiega **$5\text{ m}$**.'
  - icon: '🕐'
    title: 'Ile metrów w 1 minutę (60 sekund)?'
    text: 'Skoro minuta ma $60$ sekund, to w $1$ minutę Igor pokonałby $5 \cdot 60 = 300\text{ m}$.'
  - icon: '🕰️'
    title: 'Ile metrów w 1 godzinę (60 minut)?'
    text: 'Godzina ma $60$ minut (czyli $3600$ sekund). W godzinę daje to $300 \cdot 60 = 18\,000\text{ m}$.'
  - icon: '🗺️'
    title: 'Zamień metry na kilometry'
    text: 'Ponieważ $1\text{ km} = 1000\text{ m}$, dzielimy przez $1000$: $18\,000\text{ m} = 18\text{ km}$. Zatem **$5\text{ m/s} = 18\text{ km/h}$** – Igor i Pola poruszają się dokładnie z tą samą prędkością!'
done: Rozumiem związek m/s i km/h!
```

```callout
kind: ciekawostka
title: Skąd się bierze słynny przelicznik 3,6?
text: |-
  Wiesz już, że godzina ma $3600$ sekund, a kilometr ma $1000$ metrów. Jeśli poruszasz się z prędkością **$1\text{ m/s}$**, to w godzinę pokonasz $3600\text{ m} = 3,6\text{ km}$.

  Dlatego zawsze:
  - **$1\text{ m/s} = 3,6\text{ km/h}$** (np. $10\text{ m/s} = 36\text{ km/h}$, $20\text{ m/s} = 72\text{ km/h}$, $30\text{ m/s} = 108\text{ km/h}$).
```

## Poćwicz w praktyce

```match
title: Połącz sytuację podróżną z poprawnym wynikiem
pairs:
  - { left: 'Droga przy $60\text{ km/h}$ przez $2,5\text{ h}$', right: '$150\text{ km}$' }
  - { left: 'Prędkość: $100\text{ m}$ w $20\text{ s}$', right: '$5\text{ m/s}$' }
  - { left: 'Czas na $210\text{ km}$ z prędkością $70\text{ km/h}$', right: '$3\text{ h}$' }
  - { left: 'Droga przy $16\text{ km/h}$ przez $15\text{ min}$', right: '$4\text{ km}$' }
  - { left: 'Prędkość $10\text{ m/s}$ wyrażona w $\text{km/h}$', right: '$36\text{ km/h}$' }
  - { left: 'Czas na $45\text{ km}$ z prędkością $90\text{ km/h}$', right: '$30\text{ min}$ ($0,5\text{ h}$)' }
```

```reveal
title: Zadanie 1 – podróż pociągiem
prompt: 'Pociąg pokonał trasę o długości 270 km w czasie 3 godzin ze stałą prędkością. a) Z jaką prędkością (w km/h) jechał ten pociąg? b) Ile kilometrów przejedzie z tą samą prędkością w ciągu 45 minut?'
hint: 'W punkcie a) podziel drogę przez czas. W punkcie b) zamień 45 minut na $\frac{3}{4}$ godziny.'
answer: |-
  - a) Prędkość pociągu: $v = 270 : 3 = 90\text{ km/h}$.
  - b) $45\text{ min} = \frac{3}{4}\text{ h}$. Ponieważ w godzinę pociąg przejeżdża $90\text{ km}$, to w ćwierć godziny przejedzie $90 : 4 = 22,5\text{ km}$, a w trzy kwadranse: $3 \cdot 22,5 = 67,5\text{ km}$ (można też policzyć: $90 \cdot 0,75 = 67,5\text{ km}$).
```

```reveal
title: 'Zadanie 2 – kto szybciej: biegacz czy hulajnoga?'
prompt: 'Podczas testu na boisku Bartek przebiegł 100 m w 20 sekund. Obok po ścieżce jechała hulajnoga elektryczna z prędkością 20 km/h. Kto poruszał się szybciej – Bartek czy hulajnoga?'
hint: 'Oblicz prędkość Bartka w m/s, a potem przelicz ją na km/h (pamiętając, ile metrów pokonałby w 3600 sekund!).'
answer: |-
  Prędkość Bartka: $v = 100\text{ m} : 20\text{ s} = 5\text{ m/s}$.

  Zamieniamy na $\text{km/h}$: w $1$ minutę to $5 \cdot 60 = 300\text{ m}$, a w $1$ godzinę to $300 \cdot 60 = 18\,000\text{ m} = 18\text{ km}$, czyli **$18\text{ km/h}$**.

  Hulajnoga jedzie **$20\text{ km/h}$**, więc poruszała się szybciej (o $2\text{ km/h}$).
```

```reveal
title: Zadanie 3 – planowanie wycieczki rowerowej Poli
prompt: 'Pola wyrusza na 45-kilometrową wycieczkę rowerową dokładnie o godzinie 9:15. Jedzie stałą prędkością 15 km/h, a po drodze robi jedną 30-minutową przerwę na lody i odpoczynek. O której godzinie dotrze do celu?'
hint: 'Najpierw policz czas samej jazdy ($t = s : v$), dodaj 30 minut przerwy, a potem dodaj łączny czas do godziny 9:15.'
answer: |-
  Czas samej jazdy: $t = 45 : 15 = 3\text{ godziny}$.

  Doliczamy przerwę $30\text{ min}$: cała wyprawa trwa $3\text{ h } 30\text{ min}$.

  Start o $9{:}15 + 3\text{ h } 30\text{ min} = \mathbf{12{:}45}$.

  Odpowiedź: Pola dotrze do celu o godzinie **12:45**.
```

## Sprawdź się

```quiz
title: Prędkość, droga i czas
questions:
  - question: 'Autobus jedzie ze stałą prędkością $80\text{ km/h}$ przez $1\text{ h } 30\text{ min}$. Jaką drogę pokona?'
    options:
      - text: '$120\text{ km}$'
        correct: true
      - text: '$104\text{ km}$'
        feedback: 'Uważaj! $1\text{ h } 30\text{ min}$ to $1,5\text{ h}$, a nie $1,3\text{ h}$! Policz $80 \cdot 1,5$.'
      - text: '$80\text{ km}$'
      - text: '$160\text{ km}$'
    explanation: 'W pierwszą godzinę autobus pokona $80\text{ km}$, a w kolejne pół godziny połowę z tego ($40\text{ km}$). Razem $80 + 40 = 120\text{ km}$.'
  - question: 'Rowerzysta pokonał trasę $36\text{ km}$ w czasie $2\text{ godzin}$. Jaka była jego prędkość?'
    options:
      - text: '$18\text{ km/h}$'
        correct: true
      - text: '$72\text{ km/h}$'
        feedback: 'Prędkość obliczamy przez dzielenie drogi przez czas ($36 : 2$), nie mnożenie!'
      - text: '$34\text{ km/h}$'
      - text: '$12\text{ km/h}$'
    explanation: '$v = s : t = 36 : 2 = 18\text{ km/h}$.'
  - question: 'Dźwięk w powietrzu biegnie z prędkością około $340\text{ m/s}$. Jak daleko dotrze grzmot burzy w ciągu $5\text{ sekund}$?'
    options:
      - text: '$1700\text{ m}$ ($1,7\text{ km}$)'
        correct: true
      - text: '$68\text{ m}$'
        feedback: 'Skoro w jedną sekundę dźwięk pokonuje $340\text{ m}$, to w $5$ sekund pokona pięć razy większą drogę!'
      - text: '$345\text{ m}$'
      - text: '$1500\text{ m}$'
    explanation: 'Jednostki się zgadzają ($\text{m/s}$ i $\text{s}$), więc mnożymy: $s = 340 \cdot 5 = 1700\text{ m} = 1,7\text{ km}$.'
  - question: 'Samochód jedzie z prędkością $60\text{ km/h}$. Ile minut zajmie mu przejechanie $20\text{ km}$?'
    options:
      - text: '$20\text{ minut}$'
        correct: true
      - text: '$3\text{ minuty}$'
        feedback: 'Czas to $20 : 60 = \frac{1}{3}$ godziny, a jedna trzecia z $60$ minut to $20$ minut!'
      - text: '$30\text{ minut}$'
      - text: '$15\text{ minut}$'
    explanation: 'Przy prędkości $60\text{ km/h}$ samochód pokonuje dokładnie $1\text{ km}$ w każdą minutę! Zatem $20\text{ km}$ zajmie mu $20\text{ minut}$ ($\frac{1}{3}\text{ h}$).'
  - question: 'Wiatr podczas wichury wieje z prędkością $20\text{ m/s}$. Ile to kilometrów na godzinę?'
    options:
      - text: '$72\text{ km/h}$'
        correct: true
      - text: '$20\text{ km/h}$'
        feedback: 'Metry na sekundę i kilometry na godzinę to różne jednostki – w godzinie jest aż $3600$ sekund!'
      - text: '$36\text{ km/h}$'
        feedback: '$36\text{ km/h}$ odpowiada prędkości $10\text{ m/s}$, a tutaj mamy dwa razy szybciej.'
      - text: '$120\text{ km/h}$'
    explanation: 'Skoro $1\text{ m/s} = 3,6\text{ km/h}$, to $20\text{ m/s} = 20 \cdot 3,6 = 72\text{ km/h}$ (w godzinę $20 \cdot 3600 = 72\,000\text{ m} = 72\text{ km}$).'
```

## Podsumowanie

- **Prędkość** informuje, jaką drogę pokonujesz w jednej jednostce czasu: `km/h` to kilometry w 1 godzinę, a `m/s` to metry w 1 sekundę.
- Trzy powiązane wzory ruchu ze stałą prędkością: **$s = v \cdot t$** (droga), **$v = s : t$** (prędkość) oraz **$t = s : v$** (czas).
- Zawsze dbaj o **zgodność jednostek**: dla `km/h` zamieniaj minuty na ułamki godziny ($15\text{ min} = \frac{1}{4}\text{ h}$, $30\text{ min} = 0,5\text{ h}$, $45\text{ min} = 0,75\text{ h}$).
- Przeliczanie między `m/s` a `km/h` wynika z $1\text{ h} = 3600\text{ s}$ i $1\text{ km} = 1000\text{ m}$, skąd **$1\text{ m/s} = 3,6\text{ km/h}$** (np. $5\text{ m/s} = 18\text{ km/h}$, $10\text{ m/s} = 36\text{ km/h}$).
