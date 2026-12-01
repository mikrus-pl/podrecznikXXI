---
title: Rozpad promieniotwórczy i czas połowicznego rozpadu
requirements: ["XI.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego nie da się przewidzieć chwili rozpadu jednego jądra, a da się opisać rozpad bardzo wielu jąder,
  - zdefiniujesz czas połowicznego rozpadu i odczytasz go z wykresu,
  - obliczysz, ile jąder (albo jaka masa izotopu) zostanie po kilku czasach połowicznego rozpadu,
  - opiszesz zasadę datowania radiowęglowego.
keywords: [rozpad promieniotwórczy, izotop promieniotwórczy, czas połowicznego rozpadu, aktywność, bekerel, datowanie radiowęglowe, węgiel-14]
---

## Ile lat ma człowiek z lodowca?

We wrześniu 1991 roku turyści znaleźli w Alpach, na granicy Austrii i Włoch, ciało człowieka uwięzione w lodzie. Nazwano go Ötzi. Badacze ustalili, że żył około 5300 lat temu – w epoce miedzi.

Skąd to wiadomo, skoro przy nim nie było żadnej daty? Pomógł zegar ukryty w samym ciele: promieniotwórczy węgiel, którego ubywa w stałym, znanym tempie. Żeby odczytać taki zegar, trzeba zrozumieć, jak przebiega rozpad wielu jąder naraz.

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Rozpady jąder znasz z lekcji o jądrze atomowym.
tabs:
  - label: Rozpad promieniotwórczy
    text: 'Jądro nietrwałe samorzutnie przemienia się w inne jądro, wysyłając cząstkę $\alpha$ albo $\beta$ (często także foton $\gamma$).'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-vi-3
    linkLabel: Jądro atomowe i promieniowanie jądrowe
  - label: Izotop
    text: 'Atomy tego samego pierwiastka (ta sama liczba protonów) o różnej liczbie neutronów. Niektóre izotopy są trwałe, inne – promieniotwórcze.'
```

## Które jądro rozpadnie się pierwsze?

Weź jedno jądro jodu-131. Nie da się przewidzieć, kiedy się rozpadnie: może za sekundę, a może za miesiąc. Jądro się nie „starzeje” – jądro, które istnieje od tygodnia, ma takie same szanse na rozpad w najbliższej minucie jak jądro dopiero co powstałe.

Dobrze to oddaje rzut monetą. Nie wiesz, czy jedna moneta wypadnie orłem. Gdy jednak rzucisz czterystoma monetami, orłów będzie około dwustu. Pojedynczy wynik jest przypadkowy, a wynik dla bardzo wielu prób – przewidywalny.

```steps
title: Rozpad w rzutach monetą
steps:
  - icon: 🪙
    text: 'Masz 400 monet. Każda moneta to jedno nierozpadnięte jądro.'
  - text: 'Rzucasz wszystkimi naraz. Monety, które wypadły orłem, „rozpadły się” – odkładasz je na bok. Zostaje około 200.'
  - text: 'Rzucasz pozostałymi. Odpada znów mniej więcej połowa – zostaje około 100.'
  - text: 'Po trzecim rzucie zostaje około 50, po czwartym – około 25. W każdej rundzie odpada połowa **tego, co zostało**, a nie połowa tego, co było na początku.'
  - title: Wniosek
    text: 'Jedna runda to odpowiednik czasu, w którym rozpada się połowa jąder. Ten czas jest stały: nie zależy od tego, ile jąder zostało.'
done: Rozumiem
```

Teraz zobacz prawdziwy izotop. Jod-131 rozpada się przez emisję cząstki $\beta^-$ i zamienia się w ksenon-131. Próbka ma 400 jąder.

```scene
model: fizyka/polowiczny-rozpad
title: Rozpad próbki jodu-131
caption: 'Każda kropka to jedno jądro: jasne – jeszcze się nie rozpadło, przygaszone – już się rozpadło. Wykres pokazuje, ile jąder zostało. Przerywana krzywa to przewidywanie dla bardzo wielu jąder.'
height: 470
markers: false
params: { izotop: jod-131, liczba: 400, proba: 1 }
controls:
  - id: liczba
    label: Liczba jąder
    type: choice
    value: 400
    options:
      - { value: 16, label: "16" }
      - { value: 100, label: "100" }
      - { value: 400, label: "400" }
  - id: izotop
    label: Izotop
    type: choice
    value: jod-131
    options:
      - { value: jod-131, label: jod-131 }
      - { value: radon-222, label: radon-222 }
      - { value: wegiel-14, label: węgiel-14 }
      - { value: uran-238, label: uran-238 }
steps:
  - title: 400 jąder jodu-131
    text: 'Na początku żadne jądro się nie rozpadło. Kliknij „start”: czas popłynie, a kropki zaczną gasnąć w przypadkowej kolejności.'
    focus: jadra
    state: { izotop: jod-131, liczba: 400, proba: 1, czas: 0 }
  - title: Po 8 dniach
    text: 'Minęło 8 dni. Zostało 198 jąder – prawie dokładnie połowa. Ten czas to **czas połowicznego rozpadu** jodu-131.'
    focus: licznik
    state: { izotop: jod-131, liczba: 400, proba: 1, czas: 1 }
  - title: Po 16 dniach
    text: 'Po kolejnych 8 dniach zostało 99 jąder. Rozpadła się połowa z tych, które zostały – zostaje ćwierć początkowej liczby, a nie zero.'
    focus: polowa
    state: { izotop: jod-131, liczba: 400, proba: 1, czas: 2 }
  - title: Po 24 dniach
    text: 'Po trzech czasach połowicznego rozpadu zostało 47 jąder – około jednej ósmej. Punkty układają się wzdłuż krzywej, która w każdym kolejnym odcinku 8 dni spada o połowę.'
    focus: krzywa
    state: { izotop: jod-131, liczba: 400, proba: 1, czas: 3 }
  - title: Tylko 16 jąder
    text: 'Bierzemy próbkę 16 jąder. Po 8 dniach zostało ich 11, a nie 8. Przy małej liczbie jąder przypadek ma duże znaczenie. Czas połowicznego rozpadu dobrze opisuje dopiero zachowanie bardzo wielu jąder – a w każdej próbce, którą da się zważyć, są ich miliardy miliardów.'
    focus: licznik
    state: { izotop: jod-131, liczba: 16, proba: 1, czas: 1 }
  - title: Inny izotop, ta sama krzywa
    text: 'Węgiel-14 ma czas połowicznego rozpadu $5730$ lat. Kliknij „start”. Krzywa ma ten sam kształt – zmienia się tylko podziałka osi czasu.'
    focus: zegar
    state: { izotop: wegiel-14, liczba: 400, proba: 1, czas: 0 }
  - title: Twoja kolej
    text: 'Wybierz izotop i liczbę jąder. Klikaj „+1 T½” i sprawdzaj, ile jąder zostaje po każdym kroku. Losuj nowe próbki i porównuj wyniki dla 16 i dla 400 jąder.'
    state: { izotop: radon-222, liczba: 400, proba: 1, czas: 0 }
parts:
  - id: jadra
    name: Jądra nierozpadnięte
    text: 'Jądra izotopu promieniotwórczego, które jeszcze się nie rozpadły. Każde może rozpaść się w dowolnej chwili.'
  - id: rozpadniete
    name: Jądra po rozpadzie
    text: 'Produkty rozpadu – jądra innego pierwiastka. Dla jodu-131 to ksenon-131.'
  - id: wykres
    name: Wykres N(t)
    text: 'Liczba nierozpadniętych jąder w zależności od czasu. Schodek to jeden rozpad.'
  - id: krzywa
    name: Krzywa rozpadu
    text: 'Przewidywanie dla bardzo wielu jąder: w każdym czasie połowicznego rozpadu liczba jąder maleje o połowę.'
  - id: polowa
    name: Połowa, ćwierć, ósma
    text: 'Poziomy $\frac{1}{2}$, $\frac{1}{4}$ i $\frac{1}{8}$ początkowej liczby jąder po jednym, dwóch i trzech czasach połowicznego rozpadu.'
  - id: licznik
    name: Licznik
    text: 'Ile jąder zostało w symulacji i ile przewiduje krzywa.'
  - id: zegar
    name: Zegar
    text: 'Czas od początku obserwacji – w dniach albo latach (zależnie od izotopu) i w czasach połowicznego rozpadu.'
```

```callout
kind: definicja
title: Czas połowicznego rozpadu
text: |
  **Czas połowicznego rozpadu** $T_{1/2}$ to czas, po którym rozpada się połowa jąder danego izotopu promieniotwórczego w próbce.

  Po każdym kolejnym czasie $T_{1/2}$ zostaje połowa jąder, które były na początku tego odcinka czasu. Po $n$ czasach połowicznego rozpadu zostaje:

  $$
  N = N_0 \cdot \left(\frac{1}{2}\right)^{n}, \qquad n = \frac{t}{T_{1/2}}
  $$

  Czas połowicznego rozpadu jest cechą izotopu. Nie zależy od wielkości próbki, temperatury, ciśnienia ani od tego, w jakim związku chemicznym jest dany atom.
```

Dlaczego co równy odcinek czasu ubywa zawsze połowy? Każde jądro ma takie samo prawdopodobieństwo rozpadu w każdej sekundzie. Liczba rozpadów w ciągu sekundy jest więc proporcjonalna do liczby jąder, które jeszcze zostały. Gdy jąder jest dwa razy mniej, rozpada się ich dwa razy mniej – i na zniknięcie kolejnej połowy potrzeba tyle samo czasu.

Liczbę rozpadów w ciągu sekundy nazywamy **aktywnością** próbki. Jej jednostką jest **bekerel**: $1\ \text{Bq}$ to jeden rozpad na sekundę. Aktywność jest proporcjonalna do liczby jąder, więc także maleje o połowę w każdym czasie połowicznego rozpadu. W ciele dorosłego człowieka zachodzi w każdej sekundzie kilka tysięcy rozpadów – głównie potasu-40 i węgla-14, które przyjmujemy z pożywieniem.

| izotop | czas połowicznego rozpadu |
| --- | --- |
| polon-214 | $164\ \mu\text{s}$ |
| fluor-18 | $110\ \text{min}$ |
| technet-99m | $6{,}0\ \text{h}$ |
| radon-222 | $3{,}8$ dnia |
| jod-131 | $8{,}0$ dnia |
| kobalt-60 | $5{,}3$ roku |
| cez-137 | $30$ lat |
| węgiel-14 | $5730$ lat |
| potas-40 | $1{,}25$ mld lat |
| uran-238 | $4{,}47$ mld lat |

Czasy połowicznego rozpadu różnych izotopów różnią się ogromnie – od ułamków sekundy po miliardy lat. Izotopy o krótkim $T_{1/2}$ szybko znikają, ale dopóki są, są bardzo aktywne. Izotopy o długim $T_{1/2}$ rozpadają się powoli i pozostają w przyrodzie przez miliony lat.

## Obliczenia z czasem połowicznego rozpadu

```derivation
title: Przykład 1 – ile jodu zostanie?
task: 'm_0 = 80\ \text{mg}, \quad T_{1/2} = 8\ \text{dni}, \quad t = 24\ \text{dni}, \quad m = \ ?'
idea: 'Najpierw policz, ile czasów połowicznego rozpadu mieści się w 24 dniach. Po każdym z nich masa jodu-131 spada o połowę.'
steps:
  - eq: 'n = \frac{24\ \text{dni}}{8\ \text{dni}} = 3'
    op: 'Trzy razy dzielimy przez 2'
    why: 'Masa izotopu jest proporcjonalna do liczby jego jąder, więc maleje w tym samym tempie co liczba jąder.'
  - eq: '80\ \text{mg} \to 40\ \text{mg} \to 20\ \text{mg} \to 10\ \text{mg}'
final: 'm = 80\ \text{mg} \cdot \left(\tfrac{1}{2}\right)^3 = 10\ \text{mg}'
result: 'Po 24 dniach zostanie $10\ \text{mg}$ jodu-131. Pozostałe $70\ \text{mg}$ jodu zamieniło się w ksenon-131.'
```

```derivation
title: Przykład 2 – kiedy zostanie jedna szesnasta?
task: 'T_{1/2} = 3{,}8\ \text{dnia}, \quad N = \tfrac{1}{16} N_0, \quad t = \ ?'
idea: 'Sprawdź, ile razy trzeba podzielić przez 2, żeby dostać jedną szesnastą. Każde dzielenie to jeden czas połowicznego rozpadu radonu-222.'
steps:
  - eq: '\tfrac{1}{16} = \left(\tfrac{1}{2}\right)^4 \;\Rightarrow\; n = 4'
    op: 'Mnożymy przez czas połowicznego rozpadu'
  - eq: 't = 4 \cdot 3{,}8\ \text{dnia}'
final: 't = 15{,}2\ \text{dnia}'
result: 'Po około 15 dniach z próbki radonu-222 zostanie $\frac{1}{16}$ początkowej liczby jąder.'
```

## Zegar radiowęglowy

W górnych warstwach atmosfery promieniowanie kosmiczne nieustannie wytwarza z azotu niewielkie ilości węgla-14. Rośliny pobierają go razem z dwutlenkiem węgla, a zwierzęta i ludzie – z pożywieniem. Dopóki organizm żyje, udział węgla-14 w jego węglu jest taki sam jak w atmosferze.

Po śmierci organizm przestaje pobierać węgiel. Węgiel-14 rozpada się dalej, a nowy już nie dochodzi. Co $5730$ lat jego ilość spada o połowę. Wystarczy zmierzyć, ile węgla-14 zostało w próbce kości, drewna czy tkaniny, i porównać z żywym organizmem.

```derivation
title: Przykład 3 – wiek drewnianej łodzi
task: 'N = 25\%\ N_0, \quad T_{1/2} = 5730\ \text{lat}, \quad t = \ ?'
idea: 'W drewnie łodzi zostało 25% węgla-14 w porównaniu z żywym drzewem. Ćwierć to połowa z połowy, czyli dwa czasy połowicznego rozpadu.'
steps:
  - eq: '25\% = \tfrac{1}{4} = \left(\tfrac{1}{2}\right)^2 \;\Rightarrow\; n = 2'
    op: 'Mnożymy przez czas połowicznego rozpadu'
  - eq: 't = 2 \cdot 5730\ \text{lat}'
final: 't = 11\ 460\ \text{lat}'
result: 'Drzewo, z którego zrobiono łódź, ścięto około $11\ 500$ lat temu.'
```

Metodą radiowęglową datuje się szczątki organizmów do około $50\ 000$ lat wstecz. W starszych próbkach węgla-14 zostaje za mało, żeby go wiarygodnie zmierzyć. Wiek skał i Ziemi wyznacza się z izotopów o dłuższych czasach połowicznego rozpadu, na przykład uranu-238 – tak ustalono, że Ziemia ma około $4{,}5$ mld lat.

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Jod-131 ma czas połowicznego rozpadu $8$ dni. Ile z $1\ \text{g}$ jodu-131 zostanie po $16$ dniach?'
    options:
      - text: '$0{,}25\ \text{g}$'
        correct: true
        feedback: 'Tak. $16$ dni to dwa czasy połowicznego rozpadu: $1\ \text{g} \to 0{,}5\ \text{g} \to 0{,}25\ \text{g}$.'
      - text: '$0\ \text{g}$'
        feedback: 'Po dwóch czasach połowicznego rozpadu zostaje ćwierć, nie zero. W każdym okresie rozpada się połowa tego, co zostało.'
      - text: '$0{,}5\ \text{g}$'
        feedback: 'Tyle zostaje po $8$ dniach. Po kolejnych $8$ dniach połowa z tego się rozpada.'
  - question: 'Po ilu czasach połowicznego rozpadu zostaje $\frac{1}{8}$ początkowej liczby jąder?'
    options:
      - text: 'po trzech'
        correct: true
        feedback: 'Tak: $\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{8}$.'
      - text: 'po ośmiu'
        feedback: 'Po ośmiu zostałoby $\frac{1}{256}$. Liczy się, ile razy dzielimy przez 2.'
      - text: 'po czterech'
        feedback: 'Po czterech zostaje $\frac{1}{16}$.'
  - question: 'Czy można przewidzieć, kiedy rozpadnie się jedno, wybrane jądro?'
    options:
      - text: 'nie – można tylko podać, jaka część wielu jąder rozpadnie się w danym czasie'
        correct: true
        feedback: 'Tak. Rozpad jednego jądra jest przypadkowy, a prawo rozpadu opisuje bardzo wiele jąder naraz.'
      - text: 'tak – rozpadnie się dokładnie po czasie połowicznego rozpadu'
        feedback: 'Po tym czasie rozpada się połowa jąder z dużej próbki, ale nie wiadomo, które.'
      - text: 'tak – najpierw rozpadają się jądra najstarsze'
        feedback: 'Jądra się nie starzeją. Każde ma w każdej chwili takie samo prawdopodobieństwo rozpadu.'
  - question: 'Aktywność próbki wynosi $800\ \text{Bq}$, a czas połowicznego rozpadu izotopu to $2$ godziny. Jaka będzie aktywność po $6$ godzinach?'
    options:
      - text: '$100\ \text{Bq}$'
        correct: true
        feedback: 'Tak. $6$ godzin to trzy czasy połowicznego rozpadu: $800 \to 400 \to 200 \to 100\ \text{Bq}$.'
      - text: '$200\ \text{Bq}$'
        feedback: 'Tyle będzie po $4$ godzinach. Policz jeszcze jeden czas połowicznego rozpadu.'
      - text: '$0\ \text{Bq}$'
        feedback: 'Aktywność maleje o połowę co $2$ godziny, ale nie spada do zera po $6$ godzinach.'
  - question: 'Próbkę jodu-131 podgrzano do $100\ ^\circ\text{C}$. Co się stanie z czasem połowicznego rozpadu?'
    options:
      - text: 'nic – czas połowicznego rozpadu nie zależy od temperatury'
        correct: true
        feedback: 'Tak. Rozpad zachodzi w jądrze, a temperatura zmienia ruch całych atomów i cząsteczek, nie budowę jądra.'
      - text: 'skróci się, bo w wyższej temperaturze wszystko przebiega szybciej'
        feedback: 'Tak jest z reakcjami chemicznymi, ale nie z rozpadem jąder.'
      - text: 'wydłuży się'
        feedback: 'Temperatura nie wpływa na rozpad jąder.'
```

## Podsumowanie

- Rozpad pojedynczego jądra jest **przypadkowy** – nie da się przewidzieć, kiedy nastąpi. Dla bardzo wielu jąder rozpad przebiega według ściśle określonego prawa.
- **Czas połowicznego rozpadu** $T_{1/2}$ to czas, po którym rozpada się połowa jąder izotopu. Po $n$ takich czasach zostaje $N_0 \cdot \left(\frac{1}{2}\right)^n$ jąder.
- Czas połowicznego rozpadu jest cechą izotopu: od mikrosekund (polon-214) do miliardów lat (uran-238). Nie zależy od temperatury ani od wielkości próbki.
- **Aktywność** (liczba rozpadów na sekundę, w bekerelach) też maleje o połowę w każdym czasie połowicznego rozpadu.
- Datowanie radiowęglowe wykorzystuje rozpad węgla-14 ($T_{1/2} = 5730$ lat) do wyznaczania wieku szczątków organizmów sprzed nawet $50\ 000$ lat.
