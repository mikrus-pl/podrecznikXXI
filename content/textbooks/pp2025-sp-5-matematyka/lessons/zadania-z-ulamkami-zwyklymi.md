---
title: Zadania tekstowe z ułamkami zwykłymi
requirements: ["kl4-6.V.1", "kl4-6.V.4", "kl4-6.XIV.2", "kl4-6.XIV.4"]
minutes: 45
status: szkic
goals:
  - rozwiążesz wieloetapowe zadania tekstowe z ułamkami, wspierając się rysunkiem paskowym,
  - odróżnisz „ułamek całej wielkości” od „ułamka pozostałej części”,
  - zastosujesz kolejność działań w wyrażeniach z ułamkami zwykłymi, nawiasami i potęgami.
keywords: [zadania tekstowe, rysunek paskowy, ułamek reszty, kolejność działań, ułamki zwykłe]
---

## Wycieczka rowerowa i słynna pułapka „z reszty”

Hania i Filip wybrali się na rodzinną wycieczkę rowerową o długości **$36\text{ km}$**. Przed przerwą na lody przejechali **$\frac{1}{3}$ całej trasy**, a po przerwie **$\frac{3}{4}$ pozostałej drogi**. Ile kilometrów zostało im jeszcze do mety?

Uwaga na pierwszą myśl! Gdyby ktoś po prostu dodał ułamki $\frac{1}{3} + \frac{3}{4}$, wyszłoby $\frac{13}{12} = 1\frac{1}{12}$ – czyli więcej niż cała trasa! Dlaczego? Bo $\frac{3}{4}$ dotyczy **pozostałej drogi**, a NIE całej trasy!

Najlepszym narzędziem do takich zadań jest prosty **rysunek paskowy** – na jednym pasku od razu widać całą historię!

```scene
model: matematyka/rysunek-do-zadania
title: Trasa Hani i Filipa – ułamek całości i ułamek reszty
caption: Przejdź etapy rysunku. Potem włącz pułapkę i zobacz, co się dzieje, gdy trzy czwarte policzymy od całej trasy.
height: 480
params: { zadanie: trasa, etap: 1 }
controls:
  - { id: etap, label: Etap rysunku, type: slider, min: 1, max: 5, step: 1, value: 1 }
  - { id: naiwnie, label: 'Pułapka – drugi ułamek liczony od całej trasy', type: toggle, value: false }
steps:
  - title: Cała trasa
    text: 'Jeden pasek to cała wycieczka: $36\text{ km}$.'
    state: { etap: 1, naiwnie: false }
  - title: Jedna trzecia całej trasy
    text: 'Dzielimy pasek na $3$ równe części po $12\text{ km}$. Przed przerwą rowerzyści przejechali jedną z nich. Pozostała droga to $24\text{ km}$.'
    state: { etap: 2, naiwnie: false }
  - title: Reszta dzieli się na nowo
    text: 'Teraz całością jest **pozostała droga**. Rysujemy ją niżej jako osobny pasek i dzielimy na $4$ równe kawałki po $6\text{ km}$.'
    state: { etap: 3, naiwnie: false }
  - title: Trzy czwarte reszty
    text: 'Po przerwie przejechali $3$ z $4$ kawałków, czyli $18\text{ km}$. Do mety został jeden kawałek: $6\text{ km}$.'
    state: { etap: 4, naiwnie: false }
  - title: Jaka to część całej trasy?
    text: 'Wracamy na górny pasek. Każdą z $3$ części dzielimy na $4$ – cała trasa ma $12$ równych odcinków. Limonkowy kawałek to $2$ z nich: $\frac{2}{12} = \frac{1}{6}$ całej trasy.'
    state: { etap: 5, naiwnie: false }
  - title: Pułapka – ułamek od złej całości
    text: 'Gdyby $\frac{3}{4}$ policzyć od **całej** trasy, wyszłoby $27\text{ km}$. Razem z pierwszymi $12\text{ km}$ to $39\text{ km}$ – więcej niż cała trasa.'
    state: { etap: 2, naiwnie: true }
parts:
  - id: calosc
    name: Cała trasa
    text: 'Górny pasek: $36\text{ km}$. Od niego liczymy pierwszy ułamek.'
  - id: pierwsza
    name: Przed przerwą
    text: '$\frac{1}{3}$ całej trasy, czyli $12\text{ km}$.'
  - id: reszta
    name: Pozostała droga
    text: 'Dolny pasek w tej samej skali: $24\text{ km}$. To on jest całością dla drugiego ułamka.'
  - id: druga
    name: Po przerwie
    text: '$\frac{3}{4}$ pozostałej drogi, czyli $18\text{ km}$.'
  - id: zostalo
    name: Do mety
    text: 'Ostatni kawałek pozostałej drogi: $6\text{ km}$, czyli $\frac{1}{6}$ całej trasy.'
  - id: zapis
    name: Zapis obliczeń
    text: 'Działania, które odpowiadają bieżącemu etapowi rysunku.'
```

```steps
title: Rysunek paskowy w akcji – trasa Hani i Filipa
steps:
  - icon: 📏
    text: 'Narysuj pasek przedstawiający całą trasę ($36\text{ km}$) i podziel go na **$3$ równe części**. Jedna część to $36 : 3 = 12\text{ km}$.'
  - icon: 🚲
    text: 'Przed przerwą przejechali $1$ część ($\frac{1}{3}$ trasy), czyli **$12\text{ km}$**. Pozostała droga to pozostałe $2$ części paska, czyli **$24\text{ km}$** ($\frac{2}{3}$ całej trasy).'
  - icon: ✂️
    text: 'Teraz ten pozostały odcinek ($24\text{ km}$) dzielimy na **$4$ równe kawałki**. Każdy kawałek ma długość $24 : 4 = 6\text{ km}$!'
  - icon: 🏁
    text: 'Po przerwie przejechali **$3$** z tych $4$ kawałków ($3 \cdot 6 = 18\text{ km}$). Do mety został dokładnie **$1$ kawałek**, czyli **$6\text{ km}$**!'
  - icon: ✨
    title: To samo na samych ułamkach
    text: |
      Do mety została $\frac{1}{4}$ z pozostałych $\frac{2}{3}$ całej trasy:

      $$
      \frac{1}{4} \cdot \frac{2}{3} = \frac{2}{12} = \frac{1}{6}
      $$

      Sprawdzamy, ile to kilometrów:

      $$
      \frac{1}{6} \cdot 36\text{ km} = 6\text{ km}
      $$
done: Rysunek paskowy wszystko rozjaśnia!
```

Zobacz ten podział na pasku w laboratorium! Jeśli całą trasę podzielisz najpierw na $3$ części, a potem każdą z nich na $4$ mniejsze kawałki, dostaniesz dokładnie $12$ równych odcinków. Zamaluj tę część **całej** trasy, która została do mety!

```fraction
title: Laboratorium – jaka część całej trasy została do mety?
task: 'Pasek ma 12 równych części. Zamaluj część całej trasy odpowiadającą ostatniemu etapowi: $\frac{1}{4} \cdot \frac{2}{3}$.'
denominator: 12
shape: bar
lockDenominator: true
target:
  numerator: 1
  denominator: 6
```

## Kolejność działań w ułamkach zwykłych

W wyrażeniach z ułamkami zwykłymi obowiązuje **dokładnie taka sama kolejność działań** jak dla liczb naturalnych! Nie ma tu żadnych nowych reguł – trzeba tylko pilnować porządku w obliczeniach:

1. Działania w **nawiasach**.
2. **Potęgowanie**.
3. **Mnożenie i dzielenie** (w kolejności od lewej do prawej).
4. **Dodawanie i odejmowanie** (w kolejności od lewej do prawej).

Prześledź krok po kroku obliczenie wyrażenia $\left(1\frac{1}{2} - \frac{3}{4}\right) : \left(\frac{1}{2}\right)^2 + \frac{2}{3}$!

```derivation
title: Przykład – kolejność działań z ułamkami zwykłymi
task: '\left(1\frac{1}{2} - \frac{3}{4}\right) : \left(\frac{1}{2}\right)^2 + \frac{2}{3}'
idea: 'Liczymy według drabiny pierwszeństwa – nawias, potęga, dzielenie, dodawanie – po jednym działaniu w każdej linijce, a resztę przepisujemy. W nawiasie najpierw sprowadzamy ułamki do mianownika $4$: $1\frac{1}{2} = 1\frac{2}{4}$.'
steps:
  - eq: '\left(1\frac{2}{4} - \frac{3}{4}\right) : \left(\frac{1}{2}\right)^2 + \frac{2}{3}'
    op: 'Odejmujemy w nawiasie: $\frac{6}{4} - \frac{3}{4} = \frac{3}{4}$'
    why: 'Od $\frac{2}{4}$ nie odejmiemy $\frac{3}{4}$, więc zamieniamy całą liczbę $1\frac{2}{4}$ na ułamek $\frac{6}{4}$.'
  - eq: '\frac{3}{4} : \left(\frac{1}{2}\right)^2 + \frac{2}{3}'
    op: 'Potęga: $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$'
  - eq: '\frac{3}{4} : \frac{1}{4} + \frac{2}{3}'
    op: 'Dzielenie zamieniamy na mnożenie przez odwrotność $\frac{4}{1}$'
    why: 'Dzielenie wykonujemy przed dodawaniem, a podzielić przez ułamek to pomnożyć przez jego odwrotność.'
  - eq: '\frac{3}{4} \cdot \frac{4}{1} + \frac{2}{3}'
    op: 'Skracamy czwórki – z iloczynu zostaje $3$'
  - eq: '3 + \frac{2}{3}'
final: '\left(1\frac{1}{2} - \frac{3}{4}\right) : \left(\frac{1}{2}\right)^2 + \frac{2}{3} = 3\frac{2}{3}'
```

Sprawdź, czy potrafisz ułożyć w odpowiedniej kolejności kroki dla podobnego wyrażenia!

```order
title: Zaplanuj kolejność obliczeń
task: 'Ułóż etapy obliczania wyrażenia $\frac{5}{6} + \left(\frac{3}{4} - \frac{1}{2}\right)^2 : \frac{1}{8}$ od pierwszego do ostatniego.'
items:
  - 'Odejmowanie w nawiasie: $\frac{3}{4} - \frac{1}{2} = \frac{1}{4}$.'
  - 'Podniesienie do potęgi: $\left(\frac{1}{4}\right)^2 = \frac{1}{16}$.'
  - 'Dzielenie przez ułamek: $\frac{1}{16} : \frac{1}{8} = \frac{1}{16} \cdot 8 = \frac{1}{2}$.'
  - 'Dodawanie na końcu: $\frac{5}{6} + \frac{1}{2} = \frac{5}{6} + \frac{3}{6} = \frac{8}{6} = 1\frac{1}{3}$.'
```

```callout
kind: wskazowka
title: Cztery nawyki mistrza zadań tekstowych
text: |-
  1. **Sprawdź, od czego liczony jest ułamek** – od całości czy od pozostałej części?  
  2. **Narysuj pasek** i podpisz na nim znane liczby.  
  3. **Podziel problem na małe kroki** z krótkimi opisami (np. „1. Droga przed przerwą”).  
  4. **Oszacuj na końcu, czy wynik ma sens** – na przykład czy liczba pełnych porcji nie powinna być liczbą całkowitą (zaokrągloną w dół!).
```

## Sprawdź się

```quiz
title: Zadania tekstowe i kolejność działań
questions:
  - question: 'Ile wynosi $\frac{1}{2} + \frac{1}{2} \cdot \frac{2}{3}$?'
    options:
      - text: '$\frac{5}{6}$'
        correct: true
      - text: '$\frac{2}{3}$'
        feedback: 'Pamiętaj o kolejności działań – najpierw wykonujemy mnożenie $\frac{1}{2} \cdot \frac{2}{3}$, a dopiero potem dodawanie!'
      - text: '$1$'
      - text: '$\frac{4}{5}$'
    explanation: |
      Najpierw wykonujemy mnożenie:

      $$
      \frac{1}{2} \cdot \frac{2}{3} = \frac{1}{3}
      $$

      Potem sprowadzamy ułamki do wspólnego mianownika $6$ i dodajemy:

      $$
      \frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6}
      $$

      $$
      \frac{3}{6} + \frac{2}{6} = \frac{5}{6}
      $$
  - question: 'Oblicz wartość wyrażenia $\left(1 - \frac{1}{3}\right)^2$.'
    options:
      - text: '$\frac{4}{9}$'
        correct: true
      - text: '$\frac{8}{9}$'
        feedback: 'Najpierw odejmij w nawiasie ($1 - \frac{1}{3} = \frac{2}{3}$), a dopiero potem podnieś wynik do kwadratu!'
      - text: '$\frac{2}{9}$'
      - text: '$\frac{4}{3}$'
    explanation: |
      Najpierw obliczamy różnicę w nawiasie:

      $$
      1 - \frac{1}{3} = \frac{2}{3}
      $$

      Następnie podnosimy wynik do kwadratu:

      $$
      \left(\frac{2}{3}\right)^2 = \frac{4}{9}
      $$
  - question: 'Lena miała $45$ naklejek. Oddała siostrze $\frac{2}{5}$ wszystkich naklejek, a $\frac{1}{3}$ **pozostałych** wkleiła do zeszytu. Ile naklejek jej jeszcze zostało?'
    options:
      - text: '$18$'
        correct: true
      - text: '$12$'
        feedback: 'Uważaj: $\frac{1}{3}$ liczymy z pozostałych $27$ naklejek, a nie z $45$!'
      - text: '$27$'
        feedback: '$27$ naklejek zostało po oddaniu siostrze – trzeba jeszcze odjąć te wklejone do zeszytu!'
      - text: '$9$'
        feedback: '$9$ naklejek Lena wkleiła do zeszytu – pytanie dotyczy tego, ile zostało.'
    explanation: |
      Najpierw liczymy naklejki oddane siostrze i pozostałą liczbę:

      $$
      \frac{2}{5} \cdot 45 = 18
      $$

      $$
      45 - 18 = 27
      $$

      Teraz liczymy $\frac{1}{3}$ z pozostałych $27$ naklejek i odejmujemy je:

      $$
      \frac{1}{3} \cdot 27 = 9
      $$

      $$
      27 - 9 = 18
      $$
  - question: 'Zbiornik na deszczówkę ma pojemność $80\text{ l}$ i jest wypełniony w $\frac{3}{4}$. Kacper zużył $25\text{ l}$ wody do podlania pomidorów. Ile litrów wody zostało w zbiorniku?'
    options:
      - text: '$35\text{ l}$'
        correct: true
      - text: '$55\text{ l}$'
        feedback: 'Zbiornik nie był pełny! Najpierw oblicz, ile było w nim wody ($\frac{3}{4} \cdot 80\text{ l}$).'
      - text: '$60\text{ l}$'
        feedback: '$60\text{ l}$ było w zbiorniku przed podlewaniem – odejmij zużyte $25\text{ l}$.'
      - text: '$45\text{ l}$'
    explanation: |
      Na początku w zbiorniku było:

      $$
      \frac{3}{4} \cdot 80\text{ l} = 60\text{ l}
      $$

      Po zużyciu $25\text{ l}$ zostało:

      $$
      60\text{ l} - 25\text{ l} = 35\text{ l}
      $$
  - question: 'Na jedną blachę piernika potrzeba $\frac{3}{4}\text{ kg}$ mąki. Ile **pełnych** blach piernika można upiec z $3\frac{1}{2}\text{ kg}$ mąki?'
    options:
      - text: '$4$ pełne blachy'
        correct: true
      - text: '$5$ pełnych blach'
        feedback: 'Z wyniku $4\frac{2}{3}$ nie upieczesz piątej pełnej blachy – zabraknie mąki!'
      - text: '$3$ pełne blachy'
      - text: '$4\frac{2}{3}$ blachy'
        feedback: 'Pytanie brzmi: ile **pełnych** blach można upiec?'
    explanation: |
      Zamieniamy liczbę mieszaną na ułamek niewłaściwy i mnożymy przez odwrotność:

      $$
      3\frac{1}{2} : \frac{3}{4} = \frac{7}{2} \cdot \frac{4}{3}
      $$

      Skracamy $4$ i $2$ przez $2$, a potem wyłączamy całości:

      $$
      \frac{14}{3} = 4\frac{2}{3}
      $$

      Z tej mąki wyjdą więc **$4$ pełne blachy** (i trochę mąki zostanie).
```

```reveal
title: Zadanie 1 – trzy dni z książką Filipa
prompt: 'Książka przygodowa Filipa ma $180$ stron. Pierwszego dnia Filip przeczytał $\frac{1}{4}$ całej książki, drugiego dnia $\frac{2}{5}$ **reszty**, a trzeciego dnia dokończył książkę. Ile stron przeczytał trzeciego dnia?'
hint: 'Policz krok po kroku: najpierw strony z pierwszego dnia, potem ile stron zostało, potem strony z drugiego dnia.'
idea: 'Drugiego dnia Filip czytał ułamek **reszty**, więc najpierw liczymy, ile stron zostało po pierwszym dniu. Trzeciego dnia przeczytał wszystko, co zostało na końcu.'
steps:
  - eq: '\frac{1}{4} \cdot 180 = 45'
    op: 'Odejmujemy od $180$ stron'
  - eq: '180 - 45 = 135'
    op: 'Drugi dzień: $\frac{2}{5}$ z reszty'
    why: 'W zadaniu jest „$\frac{2}{5}$ reszty”, więc liczymy z $135$ stron, a nie ze $180$.'
  - eq: '\frac{2}{5} \cdot 135 = 2 \cdot 27 = 54'
    op: 'Trzeci dzień: to, co zostało z $135$ stron'
final: '135 - 54 = 81'
result: 'Trzeciego dnia Filip przeczytał **$81$ stron**. Sprawdzenie: $45 + 54 + 81 = 180$ stron – wszystko się zgadza!'
```

```reveal
title: Zadanie 2 – dwa wyrażenia z kolejnością działań
prompt: |-
  Oblicz wartość każdego wyrażenia, rozpisując działania krok po kroku:
  a) $3\frac{1}{3} - 1\frac{1}{2} \cdot 1\frac{1}{9}$
  b) $\left(\frac{2}{3} + \frac{1}{6}\right) : \left(\frac{5}{6}\right)^2$
hint: 'W podpunkcie a) najpierw wykonaj mnożenie (zamień na ułamki niewłaściwe i skróć!). W podpunkcie b) policz nawias i potęgę, a potem podziel.'
parts:
  - label: 'a)'
    task: '3\frac{1}{3} - 1\frac{1}{2} \cdot 1\frac{1}{9}'
    idea: 'Mnożenie ma pierwszeństwo przed odejmowaniem. Liczby mieszane w iloczynie zamieniamy na ułamki niewłaściwe, żeby móc je skrócić na krzyż.'
    steps:
      - eq: '3\frac{1}{3} - \frac{3}{2} \cdot \frac{10}{9}'
        op: 'Skracamy na krzyż: $3$ z $9$ przez $3$, a $10$ z $2$ przez $2$'
      - eq: '3\frac{1}{3} - \frac{5}{3} = 3\frac{1}{3} - 1\frac{2}{3}'
        op: 'Zamieniamy jedną całość na $\frac{3}{3}$'
        why: 'Od $\frac{1}{3}$ nie odejmiemy $\frac{2}{3}$, więc „pożyczamy” jedną całość: $3\frac{1}{3} = 2\frac{4}{3}$.'
      - eq: '2\frac{4}{3} - 1\frac{2}{3}'
        op: 'Całości od całości, ułamki od ułamków'
    final: '3\frac{1}{3} - 1\frac{1}{2} \cdot 1\frac{1}{9} = 1\frac{2}{3}'
  - label: 'b)'
    task: '\left(\frac{2}{3} + \frac{1}{6}\right) : \left(\frac{5}{6}\right)^2'
    idea: 'Najpierw nawias – sprowadzamy $\frac{2}{3}$ do szóstych – potem potęga, a na końcu dzielenie.'
    steps:
      - eq: '\left(\frac{4}{6} + \frac{1}{6}\right) : \left(\frac{5}{6}\right)^2 = \frac{5}{6} : \left(\frac{5}{6}\right)^2'
        op: 'Potęga: $5^2 = 25$, $6^2 = 36$'
      - eq: '\frac{5}{6} : \frac{25}{36}'
        op: 'Mnożymy przez odwrotność $\frac{36}{25}$'
        why: 'Podzielić przez ułamek to pomnożyć przez jego odwrotność.'
      - eq: '\frac{5}{6} \cdot \frac{36}{25} = \frac{6}{5}'
        op: 'Wyłączamy całości: w $6$ mieści się jedna piątka i zostaje $1$'
    final: '\left(\frac{2}{3} + \frac{1}{6}\right) : \left(\frac{5}{6}\right)^2 = 1\frac{1}{5}'
```

Zadanie 3 warto zacząć od rysunku – zbuduj go i spróbuj policzyć, zanim zobaczysz dwa ostatnie etapy.

```scene
model: matematyka/rysunek-do-zadania
title: Zbiornik z sokiem – rysunek „od końca”
caption: Nie znamy całości, ale wiemy, ile litrów mają części, które zostały.
height: 380
params: { zadanie: zbiornik, etap: 1 }
controls:
  - { id: etap, label: Etap rysunku, type: slider, min: 1, max: 5, step: 1, value: 1 }
steps:
  - title: Pasek o nieznanej długości
    text: 'Cały zbiornik to jeden pasek. Nie wiemy, ile ma litrów, ale możemy podzielić go na $7$ równych części – tyle, ile wskazuje mianownik.'
    state: { etap: 1 }
  - title: Odlano trzy siódme
    text: 'Skreślamy $3$ z $7$ części.'
    state: { etap: 2 }
  - title: Co zostało?
    text: 'Zostały $4$ części i wiemy, że to $28\text{ l}$. Twoja kolej: ile litrów ma jedna część? A cały zbiornik?'
    state: { etap: 3 }
  - title: Jedna część
    text: 'Cztery równe części to $28\text{ l}$, więc jedna ma $28 : 4 = 7\text{ l}$. Skreślone części są takie same.'
    state: { etap: 4 }
  - title: Cały zbiornik
    text: 'Siedem części po $7\text{ l}$: $7 \cdot 7 = 49\text{ l}$.'
    state: { etap: 5 }
parts:
  - id: calosc
    name: Cały zbiornik
    text: 'Szukana wielkość. Pasek dzielimy na tyle równych części, ile wynosi mianownik ułamka.'
  - id: pierwsza
    name: Odlane części
    text: '$\frac{3}{7}$ zbiornika – trzy z siedmiu części.'
  - id: reszta
    name: Części, które zostały
    text: 'Cztery części, czyli $\frac{4}{7}$ zbiornika. Znamy ich łączną wielkość: $28\text{ l}$.'
  - id: zapis
    name: Zapis obliczeń
    text: 'Najpierw jedna część, potem cały zbiornik.'
```

```reveal
title: Zadanie 3 – zagadka ze zbiornikiem (od końca!)
prompt: 'Ze zbiornika pełnego soku odlano $\frac{3}{7}$ jego zawartości. W zbiorniku zostało jeszcze $28\text{ l}$ soku. Ile litrów soku było w zbiorniku na początku?'
hint: 'Narysuj pasek podzielony na $7$ równych części! Skreśl $3$ części – ile równych części zostało i ile litrów one tworzą?'
idea: 'Liczymy od końca. Zbiornik dzielimy na $7$ równych części: odlano $3$, więc zostały $4$ części – i to one mają razem $28\text{ l}$.'
steps:
  - eq: '1 - \frac{3}{7} = \frac{4}{7}'
    op: 'Jedna część: $28\text{ l}$ dzielimy na $4$'
  - eq: '28\text{ l} : 4 = 7\text{ l}'
    op: 'Cały zbiornik to $7$ takich części'
final: '7 \cdot 7\text{ l} = 49\text{ l}'
result: 'Na początku w zbiorniku było **$49\text{ l}$** soku. Ten sam wynik daje jedno dzielenie: $28 : \frac{4}{7} = 28 \cdot \frac{7}{4} = 49\text{ l}$.'
```

## Podsumowanie

- W zadaniach tekstowych zawsze sprawdzaj, czy ułamek dotyczy **całej wielkości**, czy **pozostałej części**.
- **Rysunek paskowy** pomaga od razu zobaczyć części, reszty i zadania „od końca”.
- W wyrażeniach z ułamkami kolejność działań jest taka sama jak w liczbach naturalnych: **nawiasy → potęgi → mnożenie i dzielenie → dodawanie i odejmowanie**.
- Zawsze sprawdzaj sensowność wyniku (np. czy przy pytaniu o pełne opakowania lub blachy ciasta trzeba podać liczbę całkowitą).
