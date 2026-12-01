---
title: "Gazy szlachetne: hel, neon, argon i reszta rodziny"
requirements: ["IV.6"]
minutes: 45
status: szkic
goals:
  - 'opiszesz właściwości fizyczne gazów szlachetnych: stan skupienia, barwę, zapach, gęstość względem powietrza, temperaturę wrzenia,'
  - 'wyjaśnisz budową atomu, dlaczego gazy szlachetne prawie nie reagują,'
  - 'powiążesz zastosowania helu, neonu, argonu, kryptonu i ksenonu z ich właściwościami,'
  - 'wyszukasz i zaprezentujesz informacje o wybranym gazie szlachetnym.'
keywords: [gazy szlachetne, helowce, hel, neon, argon, krypton, ksenon, radon, grupa 18, zastosowania]
---

## Azot, który ważył za dużo

W 1892 roku angielski fizyk lord Rayleigh mierzył gęstość azotu. Azot otrzymany z powietrza (po usunięciu tlenu i innych znanych gazów) był zawsze trochę cięższy od azotu otrzymanego z amoniaku – o około pół procenta.

Pół procenta to niewiele, ale ta różnica powtarzała się w każdym pomiarze. Rayleigh i chemik William Ramsay doszli do wniosku, że w „azocie z powietrza” ukrywa się nieznany, cięższy gaz. W 1894 roku go wyodrębnili. Nazwali go **argonem**, od greckiego słowa oznaczającego „leniwy”, bo z niczym nie reagował.

Argon okazał się pierwszym znanym członkiem całej rodziny gazów, które dziś nazywamy **szlachetnymi**.

## Rodzina z ostatniej kolumny

Gazy szlachetne leżą w **grupie 18** układu okresowego: hel ($\text{He}$), neon ($\text{Ne}$), argon ($\text{Ar}$), krypton ($\text{Kr}$), ksenon ($\text{Xe}$) i radon ($\text{Rn}$). Od nazwy pierwszego z nich grupę nazywa się też **helowcami**.

```scene
model: chemia/rodziny-pierwiastkow
title: Pełna ostatnia powłoka
caption: 'Modele powłokowe helu, neonu i argonu. Przełącznik wyróżnia elektrony ostatniej powłoki. Rozmiary atomów są umowne.'
height: 470
markers: false
params: { uklad: grupa-18 }
controls:
  - { id: walencyjne, label: Ostatnia powłoka, type: toggle, value: false }
steps:
  - title: Trzy atomy
    text: 'Hel ma jedną powłokę, neon dwie, argon trzy – tyle, ile wynosi numer okresu.'
    state: { uklad: grupa-18, walencyjne: false }
  - title: Wszystkie pełne
    text: 'Ostatnia powłoka helu ma 2 elektrony, a neonu i argonu – po 8. Więcej się na nich nie zmieści.'
    state: { uklad: grupa-18, walencyjne: true }
    focus: walencyjne
  - title: Dlatego nie reagują
    text: 'Atom z pełną ostatnią powłoką nie musi oddawać, przyjmować ani uwspólniać elektronów. Dlatego gazy szlachetne prawie nie tworzą związków chemicznych i występują jako pojedyncze atomy.'
    state: { uklad: grupa-18, walencyjne: true }
    focus: wlasciwosci
parts:
  - id: jadro
    name: Jądro
    text: 'Hel ma 2 protony, neon 10, argon 18.'
  - id: powloki
    name: Powłoki wewnętrzne
    text: 'Pełne powłoki bliżej jądra.'
  - id: walencyjne
    name: Ostatnia powłoka
    text: 'U helu 2 elektrony (dublet), u neonu i argonu 8 (oktet). To najtrwalszy układ elektronów.'
  - id: konfiguracja
    name: Zapis powłok
    text: 'Nazwa, liczba atomowa i rozkład elektronów na powłokach.'
  - id: wlasciwosci
    name: Właściwości
    text: 'Wszystkie trzy to bezbarwne gazy, które prawie nie reagują.'
```

## Właściwości fizyczne

W temperaturze pokojowej wszystkie helowce są **gazami**. Są bezbarwne, bezwonne i bez smaku. Słabo rozpuszczają się w wodzie. Nie palą się i nie podtrzymują palenia.

Różnią się gęstością i temperaturą wrzenia. Im cięższy atom (im niżej w grupie), tym gaz jest gęstszy i tym łatwiej go skroplić.

| Gaz | Gęstość w $0\ ^\circ\text{C}$ $\left[\frac{\text{g}}{\text{dm}^3}\right]$ | W porównaniu z powietrzem ($1{,}29\ \frac{\text{g}}{\text{dm}^3}$) | Temperatura wrzenia |
|---|---|---|---|
| hel | $0{,}18$ | ok. 7 razy lżejszy | $-269\ ^\circ\text{C}$ |
| neon | $0{,}90$ | lżejszy | $-246\ ^\circ\text{C}$ |
| argon | $1{,}78$ | cięższy | $-186\ ^\circ\text{C}$ |
| krypton | $3{,}75$ | prawie 3 razy cięższy | $-153\ ^\circ\text{C}$ |
| ksenon | $5{,}89$ | ok. 4,5 razy cięższy | $-108\ ^\circ\text{C}$ |
| radon | $9{,}73$ | ok. 7,5 razy cięższy | $-62\ ^\circ\text{C}$ |

```callout
kind: definicja
title: Gazy szlachetne
text: '**Gazy szlachetne** (helowce) to pierwiastki grupy 18: hel, neon, argon, krypton, ksenon i radon. Są to bezbarwne, bezwonne gazy zbudowane z pojedynczych atomów. Mają pełną ostatnią powłokę elektronową, dlatego są bardzo mało aktywne chemicznie.'
```

```callout
kind: ciekawostka
title: Szlachetne, ale nie całkiem obojętne
text: 'Przez prawie 70 lat uważano, że gazy szlachetne nie tworzą żadnych związków. W 1962 roku Neil Bartlett otrzymał pierwszy związek ksenonu – z fluorem i platyną. Dziś znamy kilkadziesiąt związków ksenonu i kryptonu. Związków helu i neonu w zwykłych warunkach nie znamy.'
```

## Światło z rurki

Gaz szlachetny w szklanej rurce zaczyna świecić, gdy płynie przez niego prąd elektryczny. Prąd przekazuje atomom energię, a atomy oddają ją jako światło. Każdy gaz świeci własną barwą.

```steps
title: Barwne rurki świetlne
steps:
  - title: Neon
    text: 'Neon świeci intensywnym czerwonopomarańczowym światłem. Od niego wzięła się nazwa „neony” dla świecących napisów.'
  - title: Argon
    text: 'Argon świeci fioletowo. Niebieskie i zielone napisy to zwykle rurki z argonem i odrobiną par rtęci, pokryte od środka substancją, która zmienia barwę światła.'
  - title: Hel, krypton, ksenon
    text: 'Hel świeci na różowo, krypton – białawo, a ksenon – niebieskawo. Ksenon daje bardzo jasne światło, dlatego używa się go w niektórych reflektorach samochodowych i w lampach błyskowych.'
done: Dalej
```

## Do czego służą gazy szlachetne?

Każde zastosowanie gazu szlachetnego wynika z którejś jego właściwości. Przeczytaj tabelę i zwróć uwagę na środkową kolumnę.

| Gaz | Właściwość, z której korzystamy | Zastosowanie |
|---|---|---|
| **hel** | dużo lżejszy od powietrza i niepalny | balony, sterowce, balony meteorologiczne – bezpieczniejsze niż wypełnione palnym wodorem |
| **hel** | najniższa temperatura wrzenia | ciekły hel chłodzi magnesy w aparatach do rezonansu magnetycznego |
| **hel** | słabo rozpuszcza się we krwi | mieszaniny oddechowe nurków głębinowych, zamiast części azotu |
| **neon** | świeci czerwonopomarańczowo | rurki świetlne, napisy reklamowe |
| **argon** | nie reaguje nawet z gorącym metalem | osłona przy spawaniu (odcina dostęp tlenu), wypełnienie tradycyjnych żarówek – żarnik się nie spala |
| **argon, krypton** | słabo przewodzą ciepło | wypełnienie przestrzeni między szybami w oknach – mniej ciepła ucieka z domu |
| **ksenon** | daje bardzo jasne, białe światło | reflektory samochodowe, lampy błyskowe, projektory kinowe |

```callout
kind: uwaga
title: Radon – gaz, na który warto uważać
text: 'Radon jest **promieniotwórczy**. Powstaje w skałach i glebie z rozpadu uranu i może przenikać do piwnic i niższych kondygnacji budynków. Długotrwałe oddychanie powietrzem z dużą ilością radonu zwiększa ryzyko raka płuc. Pomaga regularne wietrzenie; stężenie radonu w domu można też zmierzyć specjalnym czujnikiem.'
```

```timeline
title: Odkrycie gazów szlachetnych
events:
  - { year: 1868, label: 'Hel na Słońcu', text: 'Astronomowie zauważają w widmie światła słonecznego nieznaną linię. Przypisują ją nowemu pierwiastkowi i nazywają go helem – od greckiego *helios*, „słońce”.' }
  - { year: 1894, label: 'Argon', text: 'Lord Rayleigh i William Ramsay wyodrębniają z powietrza argon.' }
  - { year: 1895, label: 'Hel na Ziemi', text: 'Ramsay otrzymuje hel z minerału uranu.' }
  - { year: 1898, label: 'Neon, krypton, ksenon', text: 'Ramsay i Morris Travers znajdują trzy kolejne gazy, rozdzielając skroplone powietrze przez destylację.' }
  - { year: 1900, label: 'Radon', text: 'Friedrich Dorn opisuje promieniotwórczy gaz wydzielany przez rad.' }
  - { year: 1904, label: 'Nagroda Nobla', text: 'Ramsay otrzymuje Nagrodę Nobla z chemii za odkrycie gazów szlachetnych w powietrzu.' }
```

## Ćwiczenia

```match
title: Połącz gaz z zastosowaniem
pairs:
  - { left: 'hel', right: 'wypełnienie balonów i sterowców' }
  - { left: 'neon', right: 'czerwonopomarańczowe napisy świetlne' }
  - { left: 'argon', right: 'osłona spawanego metalu przed tlenem' }
  - { left: 'ksenon', right: 'jasne reflektory samochodowe' }
```

```reveal
title: Zadanie 1 – hel czy wodór?
prompt: 'Wodór jest jeszcze lżejszy od helu. Dlaczego do balonów na festynach i do sterowców używa się dziś helu, a nie wodoru? Podaj dwie właściwości, które o tym decydują.'
hint: 'Porównaj, jak oba gazy zachowują się w pobliżu ognia.'
answer: 'Oba gazy są znacznie lżejsze od powietrza, więc oba unoszą balon. Wodór jest jednak **palny** – z powietrzem tworzy wybuchową mieszaninę. Hel jest **niepalny** i prawie z niczym nie reaguje, bo ma pełną powłokę elektronową. Dlatego balon z helem jest bezpieczny nawet w pobliżu ognia.'
```

```reveal
title: Zadanie 2 – karta gazu szlachetnego
prompt: 'Wybierz jeden gaz szlachetny: krypton, ksenon albo radon. Wyszukaj informacje w co najmniej dwóch wiarygodnych źródłach (podręcznik, encyklopedia, strona instytucji naukowej) i przygotuj kartę – plakat albo slajd. Na karcie umieść: symbol i miejsce w układzie okresowym, budowę atomu (liczbę powłok i elektronów walencyjnych), trzy właściwości fizyczne, dwa zastosowania z wyjaśnieniem, z której właściwości wynikają, oraz źródła informacji.'
hint: 'Przy każdym zastosowaniu dopisz słowo „bo…” – np. „w oknach, bo słabo przewodzi ciepło”.'
answer: |
  Przykładowa karta – **ksenon ($\text{Xe}$)**:

  - grupa 18, okres 5; pięć powłok, na ostatniej 8 elektronów,
  - bezbarwny, bezwonny gaz; ok. 4,5 razy cięższy od powietrza; wrze w $-108\ ^\circ\text{C}$,
  - reflektory samochodowe i lampy błyskowe – bo w lampie wyładowczej daje bardzo jasne, białe światło,
  - otrzymuje się go ze skroplonego powietrza; jest go tam bardzo mało, dlatego jest drogi,
  - źródła: podręcznik, encyklopedia, układ okresowy.
```

## Sprawdź się

```quiz
title: Gazy szlachetne
questions:
  - question: 'W której grupie układu okresowego leżą gazy szlachetne?'
    options:
      - text: 'w grupie 18'
        correct: true
      - text: 'w grupie 1'
        feedback: 'W grupie 1 są litowce – bardzo aktywne metale.'
      - text: 'w grupie 17'
        feedback: 'W grupie 17 są fluorowce – bardzo aktywne niemetale.'
  - question: 'Dlaczego gazy szlachetne prawie nie reagują?'
    options:
      - text: 'Mają pełną ostatnią powłokę elektronową.'
        correct: true
      - text: 'Są lżejsze od powietrza.'
        feedback: 'Argon, krypton i ksenon są cięższe od powietrza, a też nie reagują. O aktywności decydują elektrony.'
      - text: 'Mają bardzo duże jądra atomowe.'
        feedback: 'Hel ma jedno z najmniejszych jąder, a jest najmniej aktywny ze wszystkich.'
      - text: 'Występują w powietrzu w bardzo małych ilościach.'
        feedback: 'Ilość gazu w powietrzu nie decyduje o jego aktywności chemicznej.'
  - question: 'Które gazy szlachetne są lżejsze od powietrza? Zaznacz wszystkie.'
    multiple: true
    options:
      - text: 'hel'
        correct: true
      - text: 'neon'
        correct: true
      - text: 'argon'
        feedback: 'Argon ma gęstość $1{,}78\ \frac{\text{g}}{\text{dm}^3}$ – więcej niż powietrze ($1{,}29$).'
      - text: 'ksenon'
        feedback: 'Ksenon jest jednym z najcięższych gazów – ok. 4,5 razy cięższy od powietrza.'
    explanation: 'Lżejsze od powietrza są tylko hel ($0{,}18$) i neon ($0{,}90\ \frac{\text{g}}{\text{dm}^3}$).'
  - question: 'Dlaczego tradycyjne żarówki wypełnia się argonem, a nie powietrzem?'
    options:
      - text: 'Argon nie reaguje z rozgrzanym żarnikiem, a tlen z powietrza by go spalił.'
        correct: true
      - text: 'Argon świeci jasnym białym światłem.'
        feedback: 'W żarówce świeci rozgrzany żarnik, a nie gaz.'
      - text: 'Argon jest lżejszy od powietrza.'
        feedback: 'Argon jest cięższy od powietrza. Liczy się to, że nie reaguje.'
  - question: 'Który gaz szlachetny jest promieniotwórczy i może gromadzić się w piwnicach?'
    options:
      - text: 'radon'
        correct: true
      - text: 'neon'
        feedback: 'Neon nie jest promieniotwórczy – świeci w rurkach tylko wtedy, gdy płynie przez niego prąd.'
      - text: 'hel'
        feedback: 'Hel nie jest promieniotwórczy i jest lżejszy od powietrza, więc ucieka do góry.'
      - text: 'argon'
        feedback: 'Argon nie jest promieniotwórczy.'
```

## Podsumowanie

- **Gazy szlachetne** (helowce) to pierwiastki grupy 18: hel, neon, argon, krypton, ksenon i radon.
- Mają **pełną ostatnią powłokę** (hel – 2 elektrony, pozostałe – 8), dlatego prawie nie reagują i występują jako pojedyncze atomy.
- To bezbarwne, bezwonne, niepalne gazy. Hel i neon są lżejsze od powietrza, pozostałe – cięższe. Hel ma najniższą temperaturę wrzenia ze wszystkich substancji.
- Zastosowania wynikają z właściwości: hel – balony i chłodzenie, neon – napisy świetlne, argon – spawanie, żarówki i okna, ksenon – jasne lampy.
- **Radon** jest promieniotwórczy; pomieszczenia, w których może się gromadzić, trzeba wietrzyć.
