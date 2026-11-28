---
title: "Prostopadłe i równoległe na kartce w kratkę"
requirements: ["kl4-6.4.3"]
minutes: 45
status: szkic
goals:
  - narysujesz odcinki równoległe i prostopadłe na kartce w kratkę bez użycia ekierki,
  - zastosujesz metodę „kroków po kratkach” dla linii poziomych, pionowych i ukośnych,
  - sprawdzisz na siatce, czy dwa ukośne odcinki są równoległe albo prostopadłe.
keywords: [kartka w kratkę, odcinki równoległe, odcinki prostopadłe, przekątna kratki, kroki po kratkach]
---

## Zgubiona ekierka Bartka

Bartek sięga do piórnika tuż przed lekcją geometrii i z przerażeniem odkrywa, że ekierka została w domu. Ma przy sobie tylko zwykłą linijkę i ołówek. Klara uśmiecha się i stuka palcem w jego zeszyt: „Spokojnie! Kartka w kratkę to najlepsza ukryta ekierka na świecie”.

I ma rację! Linie w zeszycie w kratkę tworzą idealną siatkę kwadratów. Dzięki nim potrafisz narysować nie tylko proste pionowe i poziome, lecz także dowolne **ukośne** proste równoległe i prostopadłe – z matematyczną precyzją, używając samej linijki i liczenia kratek!

## Poziom, pion i pierwsza ukośna

Najprostsze pary widać od razu:

- wszystkie linie **poziome** są do siebie równoległe,
- wszystkie linie **pionowe** są do siebie równoległe,
- każda linia **pozioma** jest prostopadła do każdej linii **pionowej**.

A co z najprostszym skosem – po **przekątnych kratek**? Jeśli odcinek wspina się o **1 kratkę w prawo i 1 kratkę w górę** (przez kolejne narożniki kratek), to każdy inny odcinek idący „1 w prawo, 1 w górę” jest do niego **równoległy**.

A który odcinek jest do niego **prostopadły**? Ten, który opada po drugich przekątnych kratek: **1 kratka w prawo i 1 kratka w dół**! Dwie przekątne kwadratowej kratki przecinają się dokładnie pod kątem prostym – jak litera X w środku kwadratu.

## Przepis na równoległość: te same kroki po kratkach

Wyobraź sobie małego robota chodzącego tylko po liniach kratek – w prawo, w lewo, w górę albo w dół. Aby przejść z początku odcinka $A$ do jego końca $B$, robot musi wykonać określony zestaw kroków, na przykład: **3 kratki w prawo i 2 kratki w górę**.

Jeśli teraz postawisz drugiego robota w innym punkcie $C$ i wydasz mu **dokładnie takie samo polecenie** – 3 kratki w prawo i 2 kratki w górę – to dotrze do punktu $D$. Odcinki $AB$ i $CD$ mają identyczne nachylenie. Są więc **równoległe** (a przy okazji mają też taką samą długość)!

```scene
model: matematyka/ekierka-i-linijka
title: Schodki po kratkach
caption: Ustaw kroki suwakami. Niebieski krok idzie w bok, fioletowy w górę albo w dół. Włącz „Drugi robot”, żeby powtórzyć te same kroki z punktu C.
height: 460
params: { tryb: kratka, prostokat: false }
controls:
  - { id: dx, label: W prawo, type: slider, min: 0, max: 5, step: 1, value: 1 }
  - { id: dy, label: W górę (minus = w dół), type: slider, min: -3, max: 3, step: 1, value: 1 }
  - { id: rownolegly, label: Drugi robot z punktu C, type: toggle, value: false }
steps:
  - title: Przekątna kratki
    text: 'Odcinek $AB$ idzie **1 w prawo i 1 w górę** – po przekątnej jednej kratki.'
    focus: odcinek-ab
    state: { dx: 1, dy: 1, rownolegly: false }
  - title: Liczymy schodek
    text: 'Teraz $AB$ idzie **3 w prawo** (niebieski krok) i **2 w górę** (fioletowy krok). Tak zapisujemy każdy odcinek po kratkach.'
    focus: schodek
    state: { dx: 3, dy: 2, rownolegly: false }
  - title: Drugi robot
    text: 'Z punktu $C$ wykonujemy **dokładnie te same kroki**: 3 w prawo i 2 w górę. Dochodzimy do $D$.'
    state: { dx: 3, dy: 2, rownolegly: true }
  - title: Te same kroki – równoległe
    text: 'Odcinki $AB$ i $CD$ mają takie samo nachylenie: $AB \parallel CD$. Mają też tę samą długość.'
    focus: rownolegly
    state: { dx: 3, dy: 2, rownolegly: true }
  - title: Schodek w dół
    text: 'Kroki mogą prowadzić w dół: **3 w prawo, 1 w dół**. Drugi robot znów robi to samo – i znów wychodzi odcinek równoległy.'
    state: { dx: 3, dy: -1, rownolegly: true }
parts:
  - id: odcinek-ab
    name: Odcinek AB
    text: 'Łączy narożniki kratek, więc da się go opisać krokami.'
  - id: schodek
    name: Schodek
    text: 'Niebieski krok – ile kratek w bok, fioletowy – ile w górę albo w dół.'
  - id: rownolegly
    name: Odcinek CD
    text: 'Te same kroki z innego punktu – odcinek równoległy do $AB$.'
  - id: kratki
    name: Kratki
    text: 'Bok kratki w zeszycie ma 5 mm. Linie kratek są poziome i pionowe – prostopadłe do siebie.'
```

```steps
title: Jak narysować odcinek równoległy na kartce w kratkę?
steps:
  - icon: 📍
    text: 'Wybierz dwa wyraźne punkty przecięcia linii kratek leżące na danym odcinku (albo na danej prostej), na przykład $A$ i $B$.'
  - icon: 🪜
    text: 'Policz „schodek” od $A$ do $B$: ile kratek w bok i ile kratek w górę lub w dół? Na przykład: **3 w prawo, 2 w górę**.'
  - text: 'Przenieś się do nowego punktu startowego $P$ i wykonaj od niego **dokładnie te same kroki**: 3 w prawo i 2 w górę. Zaznacz punkt $R$.'
  - icon: ✏️
    text: 'Połącz punkty $P$ i $R$ za pomocą linijki.'
  - title: Podpowiedź dla sprytnych!
    text: 'Jeśli zrobisz kroki dwa razy większe (**6 w prawo, 4 w górę**) albo w dokładnie przeciwną stronę (**3 w lewo, 2 w dół**), to nachylenie się nie zmieni – linia nadal będzie idealnie równoległa!'
done: Proste jak schodki!
```

## Przepis na prostopadłość: obróć prostokąt o ćwierć obrotu!

A jak bez ekierki narysować odcinek **prostopadły** do ukośnego odcinka, na przykład idącego **3 kratki w prawo i 1 kratkę w górę**? Zobacz, dlaczego ta sztuczka działa za każdym razem!

Wyobraź sobie leżący płasko prostokąt zbudowany z kratek o szerokości **3** i wysokości **1**. Nasz odcinek $AB$ jest jego przekątną (idzie z lewego dolnego rogu do prawego górnego).

```scene
model: matematyka/ekierka-i-linijka
title: Obracamy prostokąt o ćwierć obrotu
caption: Suwak „Obrót” kręci prostokątem wokół punktu A. Zobacz, w co zamieniają się kroki odcinka.
height: 460
params: { tryb: kratka, prostokat: true }
controls:
  - { id: obrot, label: Obrót, type: slider, min: 0, max: 90, step: 5, value: 0, unit: "°" }
  - { id: dx, label: W prawo, type: slider, min: 0, max: 5, step: 1, value: 3 }
  - { id: dy, label: W górę (minus = w dół), type: slider, min: -3, max: 3, step: 1, value: 1 }
  - { id: pulapka, label: Pułapka – tylko zamiana liczb, type: toggle, value: false }
steps:
  - title: Prostokąt 3 na 1
    text: 'Odcinek $AB$ idzie **3 w prawo i 1 w górę**. Jest przekątną leżącego prostokąta 3 na 1.'
    focus: prostokat
    state: { obrot: 0, dx: 3, dy: 1, pulapka: false }
  - title: Obracamy
    text: 'Obracamy cały prostokąt wokół punktu $A$ – razem z przekątną i schodkiem.'
    state: { obrot: 45, dx: 3, dy: 1, pulapka: false }
  - title: Ćwierć obrotu
    text: 'Po ćwierci obrotu prostokąt stoi na sztorc. Niebieski bok 3 jest teraz **pionowy**, a fioletowy bok 1 – **poziomy**.'
    focus: schodek
    state: { obrot: 90, dx: 3, dy: 1, pulapka: false }
  - title: Nowe kroki
    text: "Obrócony odcinek $AB'$ idzie **1 w lewo i 3 w górę**. Obrócił się o kąt prosty, więc $AB' \\perp AB$."
    focus: obrocony
    state: { obrot: 90, dx: 3, dy: 1, pulapka: false }
  - title: Pułapka
    text: 'Same zamienione liczby – **1 w prawo, 3 w górę** – nie wystarczą. Ten odcinek tworzy z $AB$ kąt ostry. Trzeba też odwrócić jeden kierunek.'
    focus: pulapka
    state: { obrot: 0, dx: 3, dy: 1, pulapka: true }
  - title: Twoja kolej
    text: 'Ustaw inne kroki suwakami (np. **3 w prawo, 2 w górę**) i obróć prostokąt. Zawsze: zamień liczby i odwróć jeden kierunek.'
    state: { obrot: 90, dx: 3, dy: 2, pulapka: false }
parts:
  - id: prostokat
    name: Prostokąt z kratek
    text: 'Odcinek $AB$ jest jego przekątną. Obracamy cały prostokąt o ćwierć obrotu.'
  - id: schodek
    name: Boki schodka
    text: 'Niebieski i fioletowy bok obracają się razem z prostokątem – poziomy staje się pionowy.'
  - id: odcinek-ab
    name: Odcinek AB
    text: 'Odcinek wyjściowy – nie rusza się.'
  - id: obrocony
    name: Odcinek AB′
    text: 'Obrócony o kąt prosty, więc prostopadły do $AB$.'
  - id: pulapka
    name: Pułapka
    text: 'Zamiana liczb bez odwrócenia kierunku daje kąt ostry, nie prosty.'
```

```steps
title: Sztuczka z obróconym prostokątem
steps:
  - icon: ▭
    text: 'Odcinek $AB$ idzie **3 kratki w prawo i 1 kratkę w górę**. Tworzy przekątną leżącego prostokąta o bokach 3 na 1.'
  - icon: 🔄
    text: 'Obróć cały ten prostokąt o **ćwierć obrotu** (o kąt prosty!), tak żeby stanął na sztorc. Razem z prostokątem o kąt prosty obraca się jego przekątna!'
  - text: 'Sprawdź nowe wymiary: bok poziomy długości 3 stał się bokiem **pionowym** długości 3, a bok pionowy długości 1 stał się bokiem **poziomym** długości 1.'
  - text: 'Nowy odcinek idzie więc **1 kratkę w prawo i 3 kratki w dół** (albo przeciwnie: **1 kratkę w lewo i 3 kratki w górę** – oba leżą na tej samej prostej!).'
  - title: Złota reguła prostopadłości na kratce
    text: 'Aby dostać kroki prostopadłe: **zamień obie liczby miejscami** i **odwróć kierunek jednego z ruchów** (np. zamień „w górę” na „w dół”).'
done: Niesamowita sztuczka!
```

```callout
kind: uwaga
title: Nie zapomnij odwrócić jednego kierunku!
text: 'Jeśli odcinek idzie **3 w prawo i 1 w górę**, a Ty tylko zamienisz liczby na **1 w prawo i 3 w górę**, to NIE dostaniesz kąta prostego! Oba odcinki wznoszą się wtedy w tę samą ćwiartkę (w prawo i w górę), więc tworzą kąt ostry. Musisz odwrócić jeden kierunek: **1 w prawo i 3 w dół** (lub **1 w lewo i 3 w górę**).'
```

Zobacz gotową ściągawkę dla kilku popularnych „schodków”:

| kroki pierwszego odcinka | przykładowy odcinek równoległy | przykładowy odcinek prostopadły |
|---|---|---|
| 4 w prawo, 0 w górę (poziomy) | 4 w prawo, 0 w górę (lub 2 w prawo) | 0 w prawo, 4 w górę (pionowy) |
| 1 w prawo, 1 w górę | 1 w prawo, 1 w górę (lub 3 w prawo, 3 w górę) | 1 w prawo, 1 w dół (lub 1 w lewo, 1 w górę) |
| 3 w prawo, 1 w górę | 3 w prawo, 1 w górę (lub 6 w prawo, 2 w górę) | 1 w prawo, 3 w dół (lub 1 w lewo, 3 w górę) |
| 3 w prawo, 2 w górę | 3 w prawo, 2 w górę (lub 6 w prawo, 4 w górę) | 2 w prawo, 3 w dół (lub 2 w lewo, 3 w górę) |

Jeśli chcesz sprawdzić, czy sztuczka naprawdę daje kąt prosty, narysuj w zeszycie z jednego punktu dwa odcinki: jeden o krokach „3 w prawo, 2 w górę”, a drugi „2 w prawo, 3 w dół”. Potem przyłóż do nich róg ekierki albo złożonej kartki – pasuje idealnie co do milimetra!

## Poćwicz na kratkach

```match
title: Połącz odcinek z przepisem na odcinek do niego prostopadły
pairs:
  - { left: '5 w prawo, 0 w górę', right: '0 w prawo, 5 w górę' }
  - { left: '1 w prawo, 1 w górę', right: '1 w prawo, 1 w dół' }
  - { left: '4 w prawo, 1 w górę', right: '1 w prawo, 4 w dół' }
  - { left: '2 w prawo, 5 w górę', right: '5 w prawo, 2 w dół' }
  - { left: '3 w prawo, 2 w dół', right: '2 w prawo, 3 w górę' }
```

```reveal
title: Zadanie 1 – mniejszy i większy schodek
prompt: 'Klara narysowała odcinek $AB$ o krokach: 4 kratki w prawo i 2 kratki w górę. Bartek narysował odcinek $CD$ o krokach: 2 kratki w prawo i 1 kratka w górę. Czy te odcinki są równoległe?'
hint: 'Powtórz schodek Bartka dwa razy z rzędu. Dokąd trafisz?'
answer: '**Tak, są równoległe!** Dwa schodki „2 w prawo i 1 w górę” dają łącznie dokładnie „4 w prawo i 2 w górę”. Oba odcinki mają takie samo nachylenie – odcinek Klary jest po prostu dwa razy dłuższy.'
```

```reveal
title: Zadanie 2 – odcinek w dół
prompt: 'Odcinek $KL$ biegnie 4 kratki w prawo i 1 kratkę w dół. Podaj dwa różne przepisy kroków na odcinek prostopadły do $KL$.'
hint: 'Zamień liczby 4 i 1 miejscami. Ponieważ $KL$ opada w prawo, odcinek prostopadły musi wspinać się w prawo (albo opadać w lewo).'
answer: 'Zamieniamy liczby (dostajemy 1 i 4) oraz odwracamy jeden kierunek: **1 kratka w prawo i 4 kratki w górę** albo w przeciwną stronę: **1 kratka w lewo i 4 kratki w dół**. Oba odcinki leżą na prostej prostopadłej do $KL$.'
```

```reveal
title: Zadanie 3 – pułapka zamiany bez obrotu
prompt: 'Bartek chce narysować odcinek prostopadły do odcinka idącego „2 kratki w prawo i 3 kratki w górę”. Rysuje więc „3 kratki w prawo i 2 kratki w górę”. Czy uzyskał kąt prosty?'
hint: 'Sprawdź, w którą stronę biegną oba odcinki – czy któryś z nich skręcił w dół albo w lewo?'
answer: '**Nie!** Oba odcinki idą w prawo i w górę, więc tworzą między sobą mały kąt ostry. Aby otrzymać kąt prosty, Bartek musi odwrócić jeden z kierunków: narysować **3 kratki w prawo i 2 kratki w dół** (albo **3 w lewo i 2 w górę**).'
```

## Sprawdź się

```quiz
title: Prostopadłe i równoległe na kartce w kratkę
questions:
  - question: 'Odcinek $AB$ idzie 5 kratek w prawo i 2 kratki w górę. Który odcinek jest do niego równoległy?'
    options:
      - text: '5 kratek w prawo i 2 kratki w górę'
        correct: true
      - text: '2 kratki w prawo i 5 kratek w górę'
        feedback: 'Zamiana liczb zmienia nachylenie odcinka – nie będzie równoległy.'
      - text: '2 kratki w prawo i 5 kratek w dół'
        feedback: 'To odcinek prostopadły, a nie równoległy.'
      - text: '5 kratek w prawo i 2 kratki w dół'
        feedback: 'Ten odcinek opada zamiast się wznosić.'
  - question: 'Który odcinek jest prostopadły do odcinka idącego 3 kratki w prawo i 1 kratkę w górę?'
    options:
      - text: '1 kratka w prawo i 3 kratki w dół'
        correct: true
      - text: '1 kratka w prawo i 3 kratki w górę'
        feedback: 'Pamiętaj o odwróceniu jednego kierunku! Oba te odcinki idą w prawo i w górę.'
      - text: '3 kratki w prawo i 1 kratka w dół'
        feedback: 'Tu liczby nie zostały zamienione miejscami.'
      - text: '6 kratek w prawo i 2 kratki w górę'
        feedback: 'To odcinek równoległy do danego.'
    explanation: 'Zamieniamy 3 i 1 miejscami oraz zmieniamy „w górę” na „w dół”: 1 w prawo, 3 w dół.'
  - question: 'Odcinek $MN$ idzie po przekątnych kratek: 4 kratki w prawo i 4 kratki w górę. Który odcinek jest do niego prostopadły?'
    options:
      - text: '2 kratki w prawo i 2 kratki w dół'
        correct: true
      - text: '2 kratki w prawo i 2 kratki w górę'
        feedback: 'To ten sam kierunek – odcinki są równoległe.'
      - text: '4 kratki w lewo i 4 kratki w dół'
        feedback: 'Odwrócenie obu kierunków naraz daje tę samą prostą (równoległą).'
      - text: '4 kratki w prawo i 0 w górę'
    explanation: 'Każdy odcinek o równych krokach „w prawo i w dół” jest prostopadły do odcinka „w prawo i w górę”.'
  - question: 'Odcinek $PQ$ biegnie 2 kratki w prawo i 3 kratki w dół. Czy odcinek biegnący 6 kratek w prawo i 9 kratek w dół jest do niego równoległy?'
    options:
      - text: 'Tak, bo oba kroki pomnożono przez 3.'
        correct: true
      - text: 'Nie, bo ma inne liczby kratek.'
        feedback: 'Jeśli powtórzysz ten sam schodek (2 w prawo, 3 w dół) trzy razy z rzędu, dostaniesz dokładnie 6 w prawo i 9 w dół!'
      - text: 'Nie, jest do niego prostopadły.'
      - text: 'Tak, ale tylko jeśli zaczynają się w tym samym punkcie.'
  - question: 'Zaznacz wszystkie pary odcinków, które są do siebie prostopadłe.'
    multiple: true
    options:
      - text: '„4 w prawo, 1 w górę” oraz „1 w prawo, 4 w dół”'
        correct: true
      - text: '„3 w prawo, 2 w dół” oraz „2 w prawo, 3 w górę”'
        correct: true
      - text: '„2 w prawo, 1 w górę” oraz „1 w prawo, 2 w górę”'
        feedback: 'Oba odcinki idą w prawo i w górę – nie zmieniono kierunku.'
      - text: '„3 w prawo, 0 w górę” oraz „0 w prawo, 5 w dół”'
        correct: true
```

## Podsumowanie

- Na kartce w kratkę każdy odcinek łączący narożniki kratek można opisać **krokami**: ile kratek w bok i ile w górę lub w dół.
- Aby narysować odcinek **równoległy**, wykonaj dokładnie **te same kroki** (albo ich wielokrotność, np. dwa razy większe).
- Aby narysować odcinek **prostopadły**, **zamień obie liczby miejscami** i **odwróć kierunek jednego z ruchów** (jak przy obróceniu prostokąta o ćwierć obrotu).
- Dwie przekątne kwadratowej kratki („1 w prawo, 1 w górę” i „1 w prawo, 1 w dół”) są zawsze do siebie prostopadłe.
