---
title: "Powtórka: długość okręgu i pole koła"
kind: powtorka
requirements: ["kl7-8.XIV.1", "kl7-8.XIV.2", "kl7-8.XIV.3", "kl7-8.XIV.4"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie wzory i pojęcia związane z liczbą $\pi$, długością okręgu, łukiem, polem koła, wycinkiem i pierścieniem,'
  - 'odróżnisz bezbłędnie wzór na długość ($2\pi r$) od wzoru na pole ($\pi r^2$) oraz przećwiczysz zadania odwrotne w obie strony,'
  - 'rozwiążesz zadania powtórkowe z figurami złożonymi i obiektami rzeczywistymi przed sprawdzianem.'
keywords: [powtórka, liczba pi, długość okręgu, pole koła, wycinek, pierścień kołowy, zadania odwrotne, figury złożone]
---

## Mapa rozdziału: wszystko o liczbie π w jednym miejscu

W Rozdziale 2 poznaliśmy jedną niezwykłą stałą **$\pi$**, która rządzi każdym okrągłym obiektem – od monety po stadion olimpijski. Sprawdź na mapie, czy wszystkie pięć elementów tego rozdziału są dla Ciebie całkowicie jasne.

```steps
title: Pięć kroków przez Rozdział 2
steps:
  - icon: '🪙'
    title: '1. Okrąg, koło i stała π'
    text: '**Okrąg** to sam brzeg, **koło** to okrąg wraz z wnętrzem. Średnica to podwójny promień ($d = 2r$). Dla każdego okręgu stosunek długości do średnicy jest stały: $\frac{L}{d} = \pi \approx 3{,}14159\dots$'
  - icon: '📏'
    title: '2. Długość okręgu i łuku'
    text: 'Cały okrąg: **$L = 2\pi r = \pi d$**. Łuk o kącie środkowym $\alpha$: **$l = \frac{\alpha}{360^\circ} \cdot 2\pi r$**. Pamiętaj: obwód półkola to $\pi r + 2r$, a wycinka to $l + 2r$!'
  - icon: '🍕'
    title: '3. Pole koła, wycinka i pierścienia'
    text: 'Pole koła: **$P = \pi r^2$**. Wycinek o kącie $\alpha$: **$P_{\text{wyc}} = \frac{\alpha}{360^\circ} \cdot \pi r^2$**. Pierścień kołowy: **$P_{\text{pierśc}} = \pi(R^2 - r^2)$**.'
  - icon: '🔄'
    title: '4. Zadania odwrotne'
    text: 'Z długości okręgu: $r = \frac{L}{2\pi}$ oraz $d = \frac{L}{\pi}$. Z pola koła: najpierw podziel przez $\pi$, potem wyciągnij pierwiastek ($r = \sqrt{\frac{P}{\pi}}$)!'
  - icon: '🚲'
    title: '5. Figury złożone i obiekty z życia'
    text: 'Skalowanie: $k$ razy większy promień daje $k$ razy dłuższy obwód i aż **$k^2$ razy** większe pole! Droga koła to $n \cdot \pi d$, a bieżnia to dwie proste plus jeden pełny okrąg.'
done: Mapa Rozdziału 2 gotowa!
```

Zanim zajrzysz do tabeli, sprawdź się na scenach z rozdziału: najpierw odpowiedz w myślach, potem przejdź do następnego kroku.

```scene
model: matematyka/rozwiniecie-okregu-i-kola
title: 'Przypomnij i sprawdź: skąd te wzory?'
caption: 'W co drugim kroku wynik jest zakryty – odpowiedz w myślach, a potem przejdź dalej albo włącz „Pokaż wynik”.'
height: 460
params: { tryb: toczenie, przedmiot: talerz, obrot: 360, srednice: true }
controls:
  - { id: wynik, label: Pokaż wynik, type: toggle, value: false }
steps:
  - title: 'Pytanie: jeden obrót'
    text: 'Talerz o średnicy $26\ \text{cm}$ wykonał jeden pełny obrót. Jaką drogę przebył? Ile to średnic?'
    state: { tryb: toczenie, przedmiot: talerz, obrot: 360, srednice: true, wynik: false }
  - title: 'Odpowiedź: L = πd'
    text: 'Droga to obwód: $L = \pi d = 26\pi\ \text{cm} \approx 81{,}64\ \text{cm}$ – trochę ponad $3$ średnice.'
    state: { tryb: toczenie, przedmiot: talerz, obrot: 360, srednice: true, wynik: true }
  - title: 'Pytanie: prawie prostokąt'
    text: 'Koło pocięte na $32$ kawałki ułożono na zmianę. Jaką szerokość i wysokość ma ta figura? Jakie wychodzi z tego pole?'
    state: { tryb: rozcinanie, n: 32, uloz: true, wynik: false }
  - title: 'Odpowiedź: P = πr²'
    text: 'Szerokość to połowa obwodu, $\pi r$, a wysokość to promień $r$: $P = \pi r \cdot r = \pi r^2$.'
    state: { tryb: rozcinanie, n: 32, uloz: true, wynik: true }
  - title: 'Pytanie: trawnik'
    text: 'Okrągły trawnik o promieniu $5\ \text{m}$ ma w środku fontannę o promieniu $3\ \text{m}$. Jakie pole ma sama trawa?'
    state: { tryb: pierscien, R: 5, r: 3, jedn: m, wytnij: true, pulapka: false, wynik: false }
  - title: 'Odpowiedź: różnica pól'
    text: '$\pi \cdot 5^2 - \pi \cdot 3^2 = 25\pi - 9\pi = 16\pi\ \text{m}^2$. Odejmujemy pola, nie promienie.'
    state: { tryb: pierscien, R: 5, r: 3, jedn: m, wytnij: true, pulapka: false, wynik: true }
  - title: 'Pytanie: bieżnia'
    text: 'Łuki toru $3$ mają promień o $2 \cdot 1{,}2 = 2{,}4\ \text{m}$ większy niż łuki toru $1$. O ile dłuższe jest okrążenie toru $3$?'
    state: { tryb: bieznia, tor: 3, wynik: false }
  - title: 'Odpowiedź: 2π · 2,4'
    text: 'Proste są te same, a pełny okrąg wydłuża się o $2\pi \cdot 2{,}4 = 4{,}8\pi \approx 15{,}08\ \text{m}$ – niezależnie od wielkości stadionu.'
    state: { tryb: bieznia, tor: 3, wynik: true }
parts:
  - id: obwod
    name: Obwód
    text: 'Brzeg koła rozwinięty na prostej po jednym obrocie: $L = \pi d = 2\pi r$.'
  - id: srednice
    name: Trzy średnice i kawałek
    text: 'Obwód to trochę ponad trzy średnice – stąd $\pi \approx 3{,}14$.'
  - id: kreda
    name: Kropka kredą
    text: 'Gdy znów dotyka ziemi, koło wykonało pełny obrót.'
  - id: wynik
    name: Rachunek
    text: 'Włącz „Pokaż wynik”, żeby sprawdzić swoją odpowiedź.'
```

## Długość okręgu kontra pole koła – tabela, która chroni przed pomyłką

| Cecha | Długość okręgu (obwód) | Pole koła |
| --- | --- | --- |
| Co mierzy? | Brzeg (linię dookoła) | Wnętrze (powierzchnię) |
| Wzór z promieniem $r$ | $L = 2\pi r$ | $P = \pi r^2$ |
| Wzór ze średnicą $d$ | $L = \pi d$ | $P = \pi \left(\frac{d}{2}\right)^2$ |
| Kawałek o kącie $\alpha$ | Łuk: $\frac{\alpha}{360^\circ} \cdot 2\pi r$ | Wycinek: $\frac{\alpha}{360^\circ} \cdot \pi r^2$ |
| Typowa jednostka | $\text{cm}$, $\text{m}$, $\text{km}$ | $\text{cm}^2$, $\text{m}^2$, $\text{dm}^2$ |
| Gdy promień rośnie $k$ razy | Rośnie **$k$ razy** | Rośnie **$k^2$ razy** |
| Najczęstsza pułapka | Zapomnienie o średnicy w obwodzie półkola ($\pi r + 2r$) | Podstawienie średnicy zamiast promienia albo $\pi(R - r)^2$ zamiast $\pi(R^2 - r^2)$ |

## Fiszki przed sprawdzianem

```flashcards
title: Najważniejsze zasady i pułapki Rozdziału 2
cards:
  - { front: 'Czym różni się okrąg od koła?', back: 'Okrąg to sama linia brzegowa (obręcz) – liczymy jego długość. Koło to okrąg razem z całym wnętrzem – liczymy jego pole.' }
  - { front: 'Skąd w ogóle bierze się wzór P = πr²?', back: 'Z pocięcia koła na bardzo drobne wycinki i złożenia ich na przemian w „prawie prostokąt” o szerokości połowy obwodu (πr) i wysokości r: πr · r = πr².' }
  - { front: 'Kiedy zostawiać π w wyniku, a kiedy podstawiać przybliżenie?', back: 'W zadaniach czysto matematycznych (bez polecenia zaokrąglenia) zostaw π – to wynik dokładny. W zadaniach praktycznych użyj klawisza π na kalkulatorze lub wskazanego przybliżenia (np. 3,14).' }
  - { front: 'Obwód półkola o promieniu r', back: 'Półokrąg PLUS średnica: πr + 2r! Nigdy nie zostawiaj samego πr, gdy pytają o obwód półkola.' }
  - { front: 'Wzór na pole pierścienia o promieniach R i r', back: 'P = πR² − πr² = π(R² − r²). Uwaga: to NIE jest π(R − r)²!' }
  - { front: 'Jak z pola koła P = 64π cm² przejść do długości okręgu?', back: 'Dzielisz przez π: r² = 64, wyciągasz pierwiastek: r = 8 cm, a potem liczysz L = 2π · 8 = 16π cm.' }
  - { front: 'Dlaczego pizza 40 cm ma więcej ciasta niż dwie pizze po 26 cm?', back: 'Bo pole rośnie z KWADRATEM promienia! 20²π = 400π cm², a 2 · 13²π = 338π cm².' }
  - { front: 'Koło wpisane w kwadrat a kwadrat wpisany w koło', back: 'Koło wpisane w kwadrat o boku a ma średnicę d = a (promień a/2). Kwadrat wpisany w koło o promieniu r ma przekątną równą średnicy (2r) i pole (2r)² / 2 = 2r².' }
```

## Błyskawiczne skojarzenia

```match
title: Dopasuj wielkość do jej wartości
pairs:
  - { left: 'długość okręgu o promieniu 9 cm', right: '18π cm' }
  - { left: 'pole koła o średnicy 18 cm', right: '81π cm²' }
  - { left: 'promień koła o polu 121π cm²', right: '11 cm' }
  - { left: 'promień okręgu o długości 11π cm', right: '5,5 cm' }
  - { left: 'długość łuku 60° w okręgu o promieniu 18 cm', right: '6π cm' }
  - { left: 'pole pierścienia o promieniach R = 8 cm i r = 6 cm', right: '28π cm²' }
```

## Trening zadań otwartych

Rozwiąż poniższe cztery zadania samodzielnie na kartce, a potem sprawdź rozwiązania!

```reveal
title: Zadanie 1 – od długości okręgu do pola koła
prompt: 'Długość okręgu wynosi $16\pi\ \text{cm}$. Oblicz pole koła ograniczonego tym okręgiem.'
hint: 'Najpierw ze wzoru $2\pi r = 16\pi$ wyznacz promień $r$, a dopiero potem podstaw go do $P = \pi r^2$.'
idea: 'Długość okręgu i pole koła łączy promień: $L = 2\pi r$ oraz $P = \pi r^2$. Z długości okręgu wyznaczamy promień, a potem podstawiamy go do wzoru na pole.'
steps:
  - eq: '2\pi r = 16\pi'
    op: 'Dzielimy obie strony przez $2\pi$'
    why: 'Po lewej stoi $2\pi$ razy $r$. Dzielenie obu stron przez tę samą liczbę zachowuje równość, a po lewej zostaje samo $r$. Po prawej $\pi$ skraca się z $\pi$: $\frac{16\pi}{2\pi} = \frac{16}{2} = 8$.'
  - eq: 'r = 8\ \text{cm}'
    op: 'Podstawiamy promień do wzoru na pole $P = \pi r^2$'
  - eq: 'P = \pi \cdot 8^2'
    op: 'Podnosimy do kwadratu tylko promień: $8^2 = 64$'
    why: 'Potęgowanie wykonujemy przed mnożeniem, więc w $\pi r^2$ do kwadratu idzie tylko $r$. Liczba $\pi$ zostaje jako czynnik – wynik jest dokładny.'
  - eq: 'P = 64\pi\ \text{cm}^2'
final: 'P = 64\pi\ \text{cm}^2'
result: 'Pole koła wynosi **$64\pi\ \text{cm}^2$**.'
```

```reveal
title: Zadanie 2 – gwiazdka wycięta z kwadratu
prompt: 'Z kwadratu o boku $12\ \text{cm}$ wycięto w czterech narożnikach cztery ćwiartki koła, każda o promieniu $6\ \text{cm}$ (tak, że łuki stykają się w środkach boków kwadratu). Oblicz pole oraz obwód pozostałej figury w środku (z $\pi$ oraz w przybliżeniu dla $\pi \approx 3{,}14$).'
hint: 'Cztery ćwiartki koła o promieniu $6\ \text{cm}$ składają się razem dokładnie w JEDNO pełne koło o promieniu $6\ \text{cm}$!'
idea: 'Cztery ćwiartki koła o tym samym promieniu złożone razem dają jedno pełne koło. Dlatego wycięte pole to pole jednego koła o promieniu $6\ \text{cm}$, a brzeg figury ma długość jednego okręgu.'
parts:
  - label: 'a) Pole figury'
    task: 'P = P_{\text{kw}} - P_{\text{koła}}'
    idea: 'Figura w środku to kwadrat bez czterech ćwiartek, czyli bez jednego całego koła o promieniu $6\ \text{cm}$.'
    steps:
      - eq: 'P = 12^2 - \pi \cdot 6^2'
        op: 'Liczymy: $P_{\text{kw}} = 12^2 = 144\ \text{cm}^2$, $P_{\text{koła}} = \pi \cdot 6^2 = 36\pi\ \text{cm}^2$'
      - eq: 'P = (144 - 36\pi)\ \text{cm}^2'
        op: 'Przybliżamy: $\pi \approx 3{,}14$'
        why: '$144$ i $36\pi$ to nie są wyrazy podobne, więc wynik dokładny zostaje różnicą. Jedną liczbę dostaniemy po wstawieniu przybliżenia $\pi$.'
      - eq: 'P \approx 144 - 36 \cdot 3{,}14'
        op: 'Najpierw mnożenie: $36 \cdot 3{,}14 = 113{,}04$'
        why: 'Kolejność działań: mnożenie przed odejmowaniem. Gdyby najpierw odjąć $144 - 36$, policzylibyśmy zupełnie inne wyrażenie.'
      - eq: 'P \approx 144 - 113{,}04 = 30{,}96\ \text{cm}^2'
    final: 'P = (144 - 36\pi)\ \text{cm}^2 \approx 30{,}96\ \text{cm}^2'
  - label: 'b) Obwód figury'
    task: 'L = 2\pi r'
    idea: 'Łuki stykają się w środkach boków kwadratu, więc z boków nie zostaje żaden prosty odcinek. Cały brzeg to cztery ćwiartki okręgu o promieniu $6\ \text{cm}$, czyli jeden pełny okrąg.'
    steps:
      - eq: 'L = 2\pi \cdot 6 = 12\pi\ \text{cm}'
        op: 'Przybliżamy: $\pi \approx 3{,}14$'
      - eq: 'L \approx 12 \cdot 3{,}14 = 37{,}68\ \text{cm}'
    final: 'L = 12\pi\ \text{cm} \approx 37{,}68\ \text{cm}'
result: 'Pole pozostałej figury wynosi **$(144 - 36\pi)\ \text{cm}^2 \approx 30{,}96\ \text{cm}^2$**, a jej obwód to **$12\pi\ \text{cm} \approx 37{,}68\ \text{cm}$**.'
```

```reveal
title: Zadanie 3 – chodnik wokół okrągłego basenu
prompt: 'Wokół okrągłego basenu o średnicy $10\ \text{m}$ ułożono dookoła chodnik z płytek o stałej szerokości $2\ \text{m}$. Oblicz powierzchnię tego chodnika (z $\pi$ oraz w przybliżeniu przy $\pi \approx 3{,}14$).'
hint: 'Uważaj na promień zewnętrzny! Basen ma promień $r = 5\ \text{m}$, a chodnik szerokości $2\ \text{m}$ dokłada $2\ \text{m}$ do promienia (nie do średnicy!).'
idea: 'Chodnik to pierścień: duże koło (basen razem z chodnikiem) bez koła basenu. Jego pole to $\pi R^2 - \pi r^2 = \pi(R^2 - r^2)$, więc najpierw potrzebujemy obu promieni.'
steps:
  - eq: 'r = 10 : 2 = 5\ \text{m}'
    op: 'Dodajemy szerokość chodnika do promienia'
    why: 'Promień to połowa średnicy. Chodnik otacza basen pasem szerokości $2\ \text{m}$, więc od środka do zewnętrznego brzegu jest o $2\ \text{m}$ dalej. (Średnica urosłaby o $2 \cdot 2\ \text{m}$, bo pas jest po obu stronach.)'
  - eq: 'R = 5 + 2 = 7\ \text{m}'
    op: 'Podstawiamy oba promienie do wzoru na pole pierścienia'
  - eq: 'P = \pi(7^2 - 5^2)'
    op: 'Najpierw kwadraty: $7^2 = 49$, $5^2 = 25$'
    why: 'Potęgowanie wykonujemy przed odejmowaniem. $(7 - 5)^2 = 4$ dałoby pole koła o promieniu $2\ \text{m}$ – zupełnie co innego niż pierścień.'
  - eq: 'P = \pi(49 - 25) = 24\pi\ \text{m}^2'
    op: 'Przybliżamy: $\pi \approx 3{,}14$'
  - eq: 'P \approx 24 \cdot 3{,}14 = 75{,}36\ \text{m}^2'
final: 'P = 24\pi\ \text{m}^2 \approx 75{,}36\ \text{m}^2'
result: 'Powierzchnia chodnika wynosi dokładnie **$24\pi\ \text{m}^2$**, czyli około **$75{,}36\ \text{m}^2$**.'
```

```reveal
title: Zadanie 4 – obroty koła roweru na ścieżce
prompt: 'Koło roweru ma średnicę $60\ \text{cm}$. Ile pełnych obrotów wykona ono na drodze o długości $188{,}4\ \text{m}$? Przyjmij $\pi \approx 3{,}14$.'
hint: 'Zamień $60\ \text{cm}$ na metry ($0{,}6\ \text{m}$), policz obwód koła i podziel całą drogę przez obwód.'
idea: 'Przy jednym pełnym obrocie koło przetacza po ziemi cały swój obwód $L = \pi d$. Liczba obrotów to więc droga podzielona przez obwód – obie długości muszą być w tej samej jednostce.'
steps:
  - eq: 'd = 60\ \text{cm}'
    op: 'Zamieniamy na metry'
    why: 'Droga jest podana w metrach, a dzielić przez siebie możemy tylko długości w tej samej jednostce. $1\ \text{m} = 100\ \text{cm}$, więc $60\ \text{cm}$ to $60 : 100 = 0{,}6$ metra.'
  - eq: 'd = 60\ \text{cm} = 0{,}6\ \text{m}'
    op: 'Liczymy obwód koła: $L = \pi d$'
    why: 'Przy jednym pełnym obrocie każdy punkt opony raz dotyka ziemi – koło przetacza dokładnie długość swojego okręgu.'
  - eq: 'L \approx 3{,}14 \cdot 0{,}6\ \text{m} = 1{,}884\ \text{m}'
    op: 'Dzielimy drogę przez obwód'
    why: 'Pytamy, ile razy odcinek $1{,}884\ \text{m}$ mieści się w $188{,}4\ \text{m}$ – to jest dzielenie.'
  - eq: 'n = \frac{188{,}4}{1{,}884}'
    op: 'Mnożymy licznik i mianownik przez $1000$'
    why: 'Ułamek się nie zmienia, a znikają przecinki. Widać wtedy, że licznik to mianownik razy $100$: $1\,884 \cdot 100 = 188\,400$.'
  - eq: 'n = \frac{188\,400}{1\,884} = 100'
final: 'n = 100'
result: 'Koło roweru wykona dokładnie **$100$ pełnych obrotów**.'
```

## Test powtórkowy przed sprawdzianem

```quiz
title: Test powtórkowy z Rozdziału 2
questions:
  - question: 'Promień okręgu wynosi $6{,}5\ \text{cm}$. Jaka jest dokładna długość tego okręgu?'
    options:
      - text: '$13\pi\ \text{cm}$'
        correct: true
      - text: '$6{,}5\pi\ \text{cm}$'
        feedback: 'We wzorze $L = 2\pi r$ mnożymy promień przez $2$: $2 \cdot 6{,}5 = 13$.'
      - text: '$42{,}25\pi\ \text{cm}$'
        feedback: '$42{,}25\pi\ \text{cm}^2$ to pole koła ($\pi r^2$), a pytanie dotyczy długości okręgu!'
      - text: '$26\pi\ \text{cm}$'
        feedback: 'Średnica wynosi $2 \cdot 6{,}5 = 13\ \text{cm}$, więc $L = 13\pi\ \text{cm}$.'
    explanation: 'Ze wzoru $L = 2\pi r$: $2 \cdot \pi \cdot 6{,}5 = 13\pi\ \text{cm}$.'
  - question: 'Pole koła wynosi $16\pi\ \text{cm}^2$. Jaką średnicę ma to koło?'
    options:
      - text: '$8\ \text{cm}$'
        correct: true
      - text: '$4\ \text{cm}$'
        feedback: '$4\ \text{cm}$ to PROMIEŃ tego koła – pytanie dotyczy ŚREDNICY ($2r = 8\ \text{cm}$)!'
      - text: '$16\ \text{cm}$'
        feedback: 'Z równania $\pi r^2 = 16\pi$ najpierw wyciągnij pierwiastek: $r = 4\ \text{cm}$, a potem pomnóż przez $2$.'
      - text: '$8\pi\ \text{cm}$'
        feedback: '$8\pi\ \text{cm}$ to długość okręgu, a średnica nie zawiera liczby $\pi$.'
    explanation: |
      Z równania $\pi r^2 = 16\pi$ po podzieleniu przez $\pi$ dostajemy:

      $$
      r^2 = 16
      $$

      Wyciągamy pierwiastek ($r > 0$):

      $$
      r = 4\ \text{cm}
      $$

      Średnica jest dwa razy dłuższa od promienia:

      $$
      d = 2 \cdot 4\ \text{cm} = 8\ \text{cm}
      $$
  - question: 'Jakie jest pole wycinka o kącie środkowym $120^\circ$ w kole o promieniu $6\ \text{cm}$?'
    options:
      - text: '$12\pi\ \text{cm}^2$'
        correct: true
      - text: '$36\pi\ \text{cm}^2$'
        feedback: '$36\pi\ \text{cm}^2$ to pole całego koła – kąt $120^\circ$ stanowi $\frac{1}{3}$ koła!'
      - text: '$4\pi\ \text{cm}^2$'
        feedback: '$4\pi\ \text{cm}$ to długość łuku tego wycinka, a szukamy jego pola.'
      - text: '$18\pi\ \text{cm}^2$'
        feedback: '$18\pi\ \text{cm}^2$ to pole półkola ($180^\circ$).'
    explanation: |
      Kąt $120^\circ$ stanowi $\frac{120^\circ}{360^\circ} = \frac{1}{3}$ pełnego koła. Obliczamy pole wycinka:

      $$
      P = \frac{1}{3} \cdot \pi \cdot 6^2
      $$

      $$
      P = \frac{36\pi}{3} = 12\pi\ \text{cm}^2
      $$
  - question: 'Jaki jest obwód ćwiartki koła (wycinka $90^\circ$) o promieniu $8\ \text{cm}$?'
    options:
      - text: '$(4\pi + 16)\ \text{cm}$'
        correct: true
      - text: '$4\pi\ \text{cm}$'
        feedback: '$4\pi\ \text{cm}$ to sam łuk – pamiętaj dodać dwa proste promienie ($8 + 8 = 16\ \text{cm}$) zamykające ćwiartkę!'
      - text: '$(4\pi + 8)\ \text{cm}$'
        feedback: 'Ćwiartkę ograniczają DWA promienie ($2 \cdot 8 = 16\ \text{cm}$), a nie jeden!'
      - text: '$(16\pi + 16)\ \text{cm}$'
        feedback: '$16\pi\ \text{cm}$ to długość całego okręgu – ćwiartka ma łuk $4\pi\ \text{cm}$.'
    explanation: |
      Najpierw obliczamy długość samego łuku ($\frac{1}{4}$ okręgu):

      $$
      l = \frac{1}{4} \cdot 2\pi \cdot 8 = 4\pi\ \text{cm}
      $$

      Dodajemy dwa proste promienie zamykające ćwiartkę ($8 + 8 = 16\ \text{cm}$):

      $$
      \text{Obw} = (4\pi + 16)\ \text{cm}
      $$
  - question: 'Jeśli promień koła zmniejszymy dwukrotnie (z $r$ na $\frac{r}{2}$), to jego pole:'
    options:
      - text: 'zmniejszy się $4$ razy.'
        correct: true
      - text: 'zmniejszy się $2$ razy.'
        feedback: '$2$ razy zmniejszy się obwód, a pole zależy od kwadratu promienia: $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$!'
      - text: 'zmniejszy się $8$ razy.'
        feedback: 'Sprawdź: $\pi\left(\frac{r}{2}\right)^2 = \frac{1}{4}\pi r^2$.'
      - text: 'nie zmieni się.'
        feedback: 'Mniejszy promień daje oczywiście mniejsze pole.'
    explanation: 'Podstawiając $\frac{r}{2}$ do wzoru: $\pi\left(\frac{r}{2}\right)^2 = \frac{1}{4}\pi r^2$, więc pole maleje $4$ razy.'
  - question: 'Które zdania są prawdziwe?'
    multiple: true
    options:
      - text: 'Dla każdego okręgu iloraz długości okręgu przez jego średnicę jest równy $\pi$.'
        correct: true
      - text: 'Pole pierścienia o promieniach $R = 5\ \text{cm}$ i $r = 4\ \text{cm}$ wynosi $9\pi\ \text{cm}^2$.'
        correct: true
      - text: 'Dwa półokręgi o takim samym promieniu mają razem taką samą długość jak jeden pełny okrąg o tym promieniu.'
        correct: true
      - text: 'Jeśli dwa okręgi mają ten sam środek, to pole pierścienia między nimi jest równe $\pi(R - r)^2$.'
        feedback: 'To częsta pułapka! Poprawny wzór na pole pierścienia to $\pi(R^2 - r^2)$, nie $\pi(R - r)^2$.'
```

## Podsumowanie przed sprawdzianem

- Zanim podstawisz liczbę do wzoru, sprawdź dwa razy, czy w zadaniu podano **promień $r$**, czy **średnicę $d$**.
- Nie myl **$2\pi r$** (długość okręgu, w $\text{cm}$) z **$\pi r^2$** (pole koła, w $\text{cm}^2$).
- Przy **obwodach półkoli i wycinków** zawsze dodaj proste odcinki (średnicę lub dwa promienie) zamykające figurę.
- Przy **pierścieniu** odejmuj pola całych kół: $\pi(R^2 - r^2)$.
- W **zadaniach z życia** (pizza, rower, bieżnia) pilnuj jednostek i sprawdzaj, czy pytanie dotyczy wyniku dokładnego z $\pi$, czy przybliżonego.
