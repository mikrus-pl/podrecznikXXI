---
title: "Pole koła, wycinka i pierścienia – skąd się bierze πr²?"
requirements: ["kl7-8.XIV.3", "kl7-8.XIV.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz intuicyjnie, skąd pochodzi wzór na pole koła $P = \pi r^2$, składając pocięte wycinki w „prawie prostokąt”,'
  - 'obliczysz pole koła, wycinka kołowego, pierścienia kołowego oraz figur złożonych (np. z kwadratu i koła),'
  - 'rozwiążesz zadanie odwrotne: znając pole koła, wyznaczysz jego promień i długość okręgu.'
keywords: [pole koła, wycinek kołowy, pierścień kołowy, figury złożone, liczba pi, zadanie odwrotne]
---

## Jak zmierzyć pole figury bez ani jednego prostego boku?

Pole prostokąta, równoległoboku czy trójkąta łatwo policzyć – wystarczy ułożyć w środku kwadratowe kratki albo pociąć figurę na części i złożyć w prostokąt. Ale koło ma brzeg wygięty naokoło! Kwadratowe kratki zawsze wystają za krawędź albo zostawiają puste luki.

A jednak istnieje genialny sposób, który znali już starożytni matematycy: **można rozciąć koło jak pizzę i złożyć z kawałków niemal idealny prostokąt!**

## Skąd się bierze wzór P = πr²?

```scene
model: matematyka/rozwiniecie-okregu-i-kola
title: Koło pocięte jak pizza
caption: 'Kliknij „Ułóż w prostokąt” i zmieniaj liczbę kawałków. Szerokość i wysokość ułożonej figury scena liczy z wymiarów kawałków (r – promień koła).'
height: 460
params: { tryb: rozcinanie }
controls:
  - id: n
    label: Liczba kawałków
    type: choice
    options: [{ value: 8, label: '8' }, { value: 16, label: '16' }, { value: 32, label: '32' }, { value: 64, label: '64' }]
  - { id: uloz, label: Ułóż w prostokąt, type: toggle, value: false }
steps:
  - title: Osiem kawałków
    text: 'Tniemy koło o promieniu $r$ na $8$ równych wycinków. Skórki razem to cały obwód $L = 2\pi r$, a każde rozcięcie ma długość $r$.'
    state: { n: 8, uloz: false }
  - title: Na zmianę, ząbki w ząbki
    text: 'Kawałki z górnej połowy kładziemy skórką do góry, z dolnej – skórką w dół, i wsuwamy je między siebie. Brzegi figury jeszcze mocno falują.'
    state: { n: 8, uloz: true }
  - title: Więcej kawałków
    text: 'Przy $16$ kawałkach skórka mniej faluje, a boki są bardziej pionowe.'
    state: { n: 16, uloz: true }
  - title: Prawie prostokąt
    text: 'Przy $64$ kawałkach to już prawie prostokąt: szerokość to połowa obwodu, $\pi r$, a wysokość to promień $r$.'
    state: { n: 64, uloz: true }
  - title: Pole
    text: 'Nic nie dodaliśmy i nic nie ubyło – pole koła to pole tego prostokąta: $P = \pi r \cdot r = \pi r^2$.'
    state: { n: 64, uloz: true }
    focus: wynik
parts:
  - id: kawalki
    name: Kawałki koła
    text: 'Równe wycinki – jak kawałki pizzy. Jaśniejsze pochodzą z górnej połowy koła, ciemniejsze z dolnej.'
  - id: skorka
    name: Skórki
    text: 'Wszystkie skórki razem to obwód $2\pi r$. Po ułożeniu połowa leży na górze, połowa na dole – po $\pi r$.'
  - id: promien
    name: Rozcięcie = promień
    text: 'Każde cięcie biegnie od środka do brzegu, więc ma długość $r$. W ułożonej figurze to jej wysokość.'
  - id: wynik
    name: Wymiary i pole
    text: 'Szerokość dąży do $\pi r$, wysokość do $r$, więc $P = \pi r^2$.'
```

Wyobraź sobie okrągłą pizzę o promieniu $r$ i obwodzie $L = 2\pi r$. Pokrój ją na równe, wąskie kawałki (wycinki), a potem ułóż w jednym rzędzie na zmianę – raz czubkiem do góry, raz czubkiem w dół!

```steps
title: Zamiana koła w prostokąt w 4 krokach
steps:
  - icon: '🍕'
    title: 'Krok 1: potnij koło na bardzo drobne wycinki'
    text: 'Rozetnij koło o promieniu $r$ na $16$, potem na $64$, a w wyobraźni na tysiące cieniutkich jednakowych „kawałków pizzy”.'
  - icon: '⚙️'
    title: 'Krok 2: zazębij dwie połówki jak grzebień'
    text: 'Połóż połowę kawałków skórką w dół, a drugą połowę wsuń pomiędzy nie skórką w górę. Im drobniejsze kawałki, tym bardziej pofalowana skórka spłaszcza się w linię prostą, a boki stają się pionowe!'
  - icon: '📏'
    title: 'Krok 3: zmierz wymiary powstałego prostokąta'
    text: '**Wysokość** prostokąta to długość jednego rozcięcia, czyli **promień $r$**. **Szerokość** to połowa wszystkich skórek (druga połowa leży na górze!), czyli dokładnie połowa długości okręgu: $\frac{1}{2} \cdot 2\pi r = \pi r$.'
  - icon: '✨'
    title: 'Krok 4: policz pole prostokąta'
    text: 'Nie dodano ani nie ubyło ani okruszka! Pole koła jest więc równe polu tego prostokąta: **$P = \pi r \cdot r = \pi r^2$**!'
done: Teraz już wiadomo, skąd w polu koła jest r²!
```

```callout
kind: definicja
title: Pole koła
text: 'Pole koła o promieniu $r$ jest równe **$P = \pi r^2$**. Jeśli znasz średnicę $d$, najpierw podziel ją na pół ($r = \frac{d}{2}$), a dopiero potem podnieś promień do kwadratu!'
```

```callout
kind: uwaga
title: Nie myl długości okręgu (2πr) z polem koła (πr²)!
text: 'Masz łatwy test jednostek: **długość** mierzy się w centymetrach ($\text{cm}$), więc we wzorze $L = 2\pi r$ promień występuje w **pierwszej potędze** ($r$). **Pole** mierzy się w centymetrach kwadratowych ($\text{cm}^2$), więc we wzorze $P = \pi r^2$ promień musi być w **drugiej potędze** ($r^2$)!'
```

## Pole wycinka kołowego i pole pierścienia

### Wycinek kołowy (kawałek tortu)

```scene
model: matematyka/rozwiniecie-okregu-i-kola
title: Wycinek koła
caption: 'Koło o promieniu 6 cm, jak w przykładzie poniżej. Przeciągnij uchwyt (co 15°) albo przesuń suwak.'
height: 440
params: { tryb: wycinek, pokaz: pole, r: 6, jedn: cm }
controls:
  - { id: alfa, label: Kąt środkowy α, type: slider, min: 15, max: 360, step: 15, value: 60, unit: '°' }
  - id: pokaz
    label: Pokaż
    type: choice
    options: [{ value: pole, label: pole }, { value: oba, label: pole i łuk }]
steps:
  - title: Całe koło
    text: 'Koło o promieniu $r = 6\ \text{cm}$ ma pole $\pi \cdot 6^2 = 36\pi\ \text{cm}^2$.'
    state: { alfa: 360, pokaz: pole }
  - title: Połowa
    text: 'Kąt $180^\circ$ to połowa kąta pełnego – wycinek to półkole o polu $18\pi\ \text{cm}^2$.'
    state: { alfa: 180, pokaz: pole }
  - title: Jedna szósta
    text: '$60^\circ : 360^\circ = \frac{1}{6}$. Koło dzieli się na $6$ takich wycinków, więc jeden ma $\frac{1}{6} \cdot 36\pi = 6\pi\ \text{cm}^2$.'
    state: { alfa: 60, pokaz: pole }
  - title: Łuk i pole – ten sam ułamek
    text: 'Ułamek $\frac{\alpha}{360^\circ}$ działa i dla łuku ($\frac{1}{6} \cdot 12\pi = 2\pi\ \text{cm}$), i dla pola wycinka.'
    state: { alfa: 60, pokaz: oba }
parts:
  - id: kolo
    name: Całe koło
    text: 'Pole całego koła: $\pi r^2 = 36\pi\ \text{cm}^2$. Przerywane kreski dzielą je na równe wycinki.'
  - id: wycinek
    name: Wycinek
    text: 'Część koła między dwoma promieniami – jak kawałek tortu.'
  - id: luk
    name: Łuk
    text: 'Brzeg wycinka – ta sama część okręgu, jaką wycinek jest częścią koła.'
  - id: promien
    name: Promienie
    text: 'Ograniczają wycinek po bokach.'
  - id: uchwyt
    name: Uchwyt
    text: 'Przeciągnij go po okręgu, żeby zmienić kąt środkowy.'
  - id: wynik
    name: Rachunek
    text: 'Pole wycinka: $\frac{\alpha}{360^\circ} \cdot \pi r^2$.'
```

**Wycinek kołowy** o kącie środkowym $\alpha$ stanowi ułamek $\frac{\alpha}{360^\circ}$ całego koła (tak samo jak łuk był częścią całego okręgu!):

$$
P_{\text{wyc}} = \frac{\alpha}{360^\circ} \cdot \pi r^2
$$

```derivation
title: 'Przykład 1 – pole wycinka kołowego'
intro: 'Wycinek ma kąt środkowy $\alpha = 60^\circ$, a koło – promień $r = 6\ \text{cm}$.'
task: 'P_{\text{wyc}} = \frac{60^\circ}{360^\circ} \cdot \pi \cdot 6^2'
idea: 'Wycinek to kawałek koła jak kawałek tortu: jaką częścią pełnego kąta $360^\circ$ jest kąt środkowy, taką częścią koła jest wycinek. Liczymy więc pole całego koła $\pi r^2$ i bierzemy z niego tę część.'
steps:
  - eq: 'P_{\text{wyc}} = \frac{60^\circ}{360^\circ} \cdot \pi \cdot 6^2'
    op: 'Skracamy ułamek: $\frac{60}{360} = \frac{1}{6}$'
    why: 'Licznik i mianownik dzielimy przez $60$ – ułamek się nie zmienia. Sześć wycinków po $60^\circ$ składa się na pełne koło, bo $6 \cdot 60^\circ = 360^\circ$.'
  - eq: 'P_{\text{wyc}} = \frac{1}{6} \cdot \pi \cdot 6^2'
    op: 'Liczymy pole całego koła: $\pi \cdot 6^2 = 36\pi\ \text{cm}^2$'
    why: 'We wzorze $\pi r^2$ do kwadratu podnosimy tylko promień: $6^2 = 36$, a $\pi$ zostaje jako czynnik.'
  - eq: 'P_{\text{wyc}} = \frac{1}{6} \cdot 36\pi'
    op: 'Skracamy $36$ przez $6$'
    why: 'Jedna szósta z $36\pi$ to $36\pi : 6 = 6\pi$. Wynik zostawiamy z $\pi$ – to wartość dokładna.'
  - eq: 'P_{\text{wyc}} = 6\pi\ \text{cm}^2'
final: 'P_{\text{wyc}} = 6\pi\ \text{cm}^2'
result: 'Pole wycinka wynosi dokładnie **$6\pi\ \text{cm}^2$**.'
```

### Pierścień kołowy (płyta CD, opona, ścieżka wokół klombu)

```scene
model: matematyka/rozwiniecie-okregu-i-kola
title: Trawnik wokół fontanny
caption: 'Trawnik o promieniu R = 5 m, w środku fontanna o promieniu r = 3 m (przykład 2). Włącz „Wytnij fontannę”, a potem sprawdź pułapkę.'
height: 440
params: { tryb: pierscien, R: 5, r: 3, jedn: m }
controls:
  - { id: wytnij, label: Wytnij fontannę, type: toggle, value: false }
  - { id: pulapka, label: 'Pułapka π(R − r)²', type: toggle, value: false }
steps:
  - title: Duże koło
    text: 'Cały okrągły plac (trawnik razem z fontanną) ma promień $R = 5\ \text{m}$ i pole $\pi \cdot 5^2 = 25\pi\ \text{m}^2$.'
    state: { wytnij: false, pulapka: false }
  - title: Małe koło
    text: 'Fontanna w środku to koło o promieniu $r = 3\ \text{m}$ i polu $\pi \cdot 3^2 = 9\pi\ \text{m}^2$.'
    state: { wytnij: false, pulapka: false }
    focus: male-kolo
  - title: Wycinamy fontannę
    text: 'Zostaje pierścień – sama trawa: $25\pi - 9\pi = 16\pi\ \text{m}^2 \approx 50{,}24\ \text{m}^2$.'
    state: { wytnij: true, pulapka: false }
  - title: Pułapka
    text: 'Koło o promieniu $R - r = 2\ \text{m}$ ma tylko $4\pi\ \text{m}^2$ – to nie jest pole pierścienia. Odejmujemy pola, a nie promienie.'
    state: { wytnij: true, pulapka: true }
parts:
  - id: duze-kolo
    name: Duże koło
    text: 'Koło o promieniu $R$: pole $\pi R^2$.'
  - id: male-kolo
    name: Małe koło
    text: 'Koło o tym samym środku i promieniu $r$: pole $\pi r^2$.'
  - id: pierscien
    name: Pierścień
    text: 'To, co zostaje z dużego koła po wycięciu małego: $\pi R^2 - \pi r^2 = \pi(R^2 - r^2)$.'
  - id: pulapka
    name: Pułapka
    text: 'Koło o promieniu $R - r$ (szerokość pierścienia) ma pole $\pi(R - r)^2$ – dużo mniejsze niż pierścień.'
  - id: wynik
    name: Rachunek
    text: 'Pole pierścienia to różnica pól dwóch kół.'
```

**Pierścień kołowy** powstaje, gdy z większego koła o promieniu $R$ wytniesz współśrodkowe mniejsze koło o promieniu $r$. Jego pole to po prostu **pole dużego koła minus pole małego koła**:

$$
P_{\text{pierśc}} = \pi R^2 - \pi r^2 = \pi(R^2 - r^2)
$$

```derivation
title: 'Przykład 2 – trawnik wokół fontanny (pierścień kołowy)'
intro: 'Okrągły trawnik ma promień $R = 5\ \text{m}$, a w jego środku stoi okrągła fontanna o promieniu $r = 3\ \text{m}$. Obliczamy pole samej trawy.'
task: 'P = \pi R^2 - \pi r^2'
idea: 'Trawa to pierścień: duże koło trawnika bez małego koła fontanny. Jego pole to różnica pól dwóch kół – od pola dużego koła odejmujemy pole fontanny.'
steps:
  - eq: 'P = \pi \cdot 5^2 - \pi \cdot 3^2'
    op: 'Podnosimy promienie do kwadratu'
    why: 'We wzorze $\pi r^2$ do kwadratu idzie tylko promień: $\pi \cdot 5^2 = 25\pi$ (pole dużego koła) i $\pi \cdot 3^2 = 9\pi$ (pole fontanny).'
  - eq: 'P = 25\pi - 9\pi'
    op: 'Odejmujemy jak wyrazy podobne'
    why: '$25$ razy $\pi$ minus $9$ razy $\pi$ to $25 - 9 = 16$ razy $\pi$ – tak jak $25$ jabłek minus $9$ jabłek. Wartości $\pi$ nie trzeba do tego znać.'
  - eq: 'P = 16\pi\ \text{m}^2'
    op: 'Przybliżamy: $\pi \approx 3{,}14$'
    why: 'Wynik z $\pi$ jest dokładny, ale trudno go sobie wyobrazić. Żeby wiedzieć, ile trawy posiać, zamieniamy go na zwykłą liczbę metrów kwadratowych.'
  - eq: 'P \approx 16 \cdot 3{,}14 = 50{,}24\ \text{m}^2'
final: 'P = 16\pi\ \text{m}^2 \approx 50{,}24\ \text{m}^2'
result: 'Sama trawa zajmuje dokładnie **$16\pi\ \text{m}^2$**, czyli około **$50{,}24\ \text{m}^2$**.'
```

```callout
kind: uwaga
title: Najczęstszy błąd przy pierścieniu!
text: |
  Pole pierścienia to **$\pi(R^2 - r^2)$**, a **NIE** $\pi(R - r)^2$! Sprawdź na naszym trawniku:

  $$
  5^2 - 3^2 = 25 - 9 = 16
  $$

  Tymczasem z nawiasem wychodzi zupełnie inny wynik:

  $$
  (5 - 3)^2 = 2^2 = 4
  $$

  To aż czterokrotna pomyłka!
```

## Figury złożone: koło i wielokąt w parze

W wielu zadaniach trzeba połączyć koło (lub jego kawałki) z kwadratem czy prostokątem – dodać albo odjąć ich pola!

```derivation
title: 'Przykład 3 – koło wpisane w kwadrat (ile odpadu zostaje w narożnikach?)'
intro: 'Z kwadratowego arkusza kartonu o boku $a = 10\ \text{cm}$ wycięto największe możliwe koło. Obliczamy pole czterech pozostałych narożników (odpadu).'
task: 'P_{\text{odp}} = P_{\text{kw}} - P_{\text{koła}}'
idea: 'Odpad to kwadrat bez koła, więc od pola kwadratu odejmujemy pole koła. Największe koło dotyka wszystkich czterech boków kwadratu, więc jego średnica równa się bokowi ($d = 10\ \text{cm}$), a promień jest połową średnicy: $r = 10 : 2 = 5\ \text{cm}$.'
steps:
  - eq: 'P_{\text{odp}} = 10^2 - \pi \cdot 5^2'
    op: 'Liczymy: $P_{\text{kw}} = 10^2 = 100\ \text{cm}^2$, $P_{\text{koła}} = \pi \cdot 5^2 = 25\pi\ \text{cm}^2$'
    why: 'Pole kwadratu to bok razy bok, a w polu koła $\pi r^2$ do kwadratu podnosimy tylko promień.'
  - eq: 'P_{\text{odp}} = (100 - 25\pi)\ \text{cm}^2'
    op: 'Przybliżamy: $25\pi \approx 25 \cdot 3{,}14 = 78{,}5$'
    why: '$100$ i $25\pi$ to nie są wyrazy podobne (jeden ma czynnik $\pi$, drugi nie), więc dokładny wynik zostaje w postaci różnicy. Jedną liczbę dostaniemy dopiero po przybliżeniu $\pi$.'
  - eq: 'P_{\text{odp}} \approx 100 - 78{,}5 = 21{,}5\ \text{cm}^2'
final: 'P_{\text{odp}} = (100 - 25\pi)\ \text{cm}^2 \approx 21{,}5\ \text{cm}^2'
result: 'Pole czterech narożników wynosi dokładnie **$(100 - 25\pi)\ \text{cm}^2$**, czyli około **$21{,}5\ \text{cm}^2$**. *(Ciekawostka: koło wpisane w kwadrat zajmuje zawsze około **$78{,}5\%$** jego pola!)*'
```

```derivation
title: 'Przykład 4 – kwadrat wpisany w koło'
intro: 'W koło o promieniu $r = 6\ \text{cm}$ wpisano kwadrat tak, że wszystkie jego wierzchołki leżą na okręgu. Obliczamy pole czterech „półksiężyców” między kwadratem a okręgiem.'
task: 'P = P_{\text{koła}} - P_{\text{kw}}'
idea: 'Półksiężyce to koło bez kwadratu. Przekątna kwadratu wpisanego w koło przechodzi przez środek koła i łączy dwa punkty okręgu – jest średnicą: $d = 2r = 12\ \text{cm}$. Pole kwadratu policzymy z przekątnej: $P_{\text{kw}} = \frac{d^2}{2}$.'
steps:
  - eq: 'P = \pi \cdot 6^2 - \frac{12^2}{2}'
    op: 'Liczymy kwadraty: $6^2 = 36$, $12^2 = 144$'
    why: 'Wzór $\frac{d^2}{2}$ bierze się stąd, że kwadrat to szczególny romb, a pole rombu to połowa iloczynu przekątnych: $\frac{d \cdot d}{2}$. Dzięki temu nie musimy znać boku kwadratu.'
  - eq: 'P = 36\pi - \frac{144}{2} = (36\pi - 72)\ \text{cm}^2'
    op: 'Przybliżamy: $36\pi \approx 36 \cdot 3{,}14 = 113{,}04$'
    why: '$36\pi$ i $72$ to nie są wyrazy podobne, więc dokładny wynik zostaje w postaci różnicy. Jedną liczbę dostaniemy po przybliżeniu $\pi$.'
  - eq: 'P \approx 113{,}04 - 72 = 41{,}04\ \text{cm}^2'
final: 'P = (36\pi - 72)\ \text{cm}^2 \approx 41{,}04\ \text{cm}^2'
result: 'Pole czterech półksiężyców wynosi dokładnie **$(36\pi - 72)\ \text{cm}^2$**, czyli około **$41{,}04\ \text{cm}^2$**.'
```

## Zadanie odwrotne: znasz pole koła, znajdź promień i obwód!

Gdy w zadaniu podane jest **pole koła**, a szukasz promienia $r$, rozwiązujesz proste równanie w dwóch krokach: najpierw dzielisz przez $\pi$, a potem wyciągasz **pierwiastek kwadratowy**!

```derivation
title: 'Przykład A – z pola do promienia i obwodu'
intro: 'Pole koła wynosi $P = 36\pi\ \text{cm}^2$. Obliczamy jego promień $r$ oraz długość okręgu $L$.'
parts:
  - label: 'a) Promień'
    task: '\pi r^2 = 36\pi'
    idea: 'Pole koła to $\pi r^2$, więc zapisujemy równanie i odwracamy działania od ostatniego: najpierw dzielimy przez $\pi$, potem pierwiastkujemy.'
    steps:
      - eq: '\pi r^2 = 36\pi'
        op: 'Dzielimy obie strony przez $\pi$'
        why: 'Po obu stronach stoi „coś razy $\pi$”. Dzielenie obu stron przez tę samą liczbę zachowuje równość – jak zdjęcie tego samego z obu szalek wagi – i po lewej zostaje samo $r^2$.'
      - eq: 'r^2 = 36'
        op: 'Szukamy dodatniej liczby, której kwadrat to $36$'
        why: 'Pierwiastek odwraca podnoszenie do kwadratu: $6 \cdot 6 = 36$. Liczba $-6$ też daje $36$, ale promień jest długością, więc jest dodatni.'
      - eq: 'r = \sqrt{36} = 6\ \text{cm}'
    final: 'r = 6\ \text{cm}'
  - label: 'b) Długość okręgu'
    task: 'L = 2\pi r'
    idea: 'Długość okręgu to $\pi$ razy średnica, czyli $2\pi r$ – podstawiamy promień z punktu a).'
    final: 'L = 2\pi \cdot 6 = 12\pi\ \text{cm}'
result: 'Promień koła wynosi **$6\ \text{cm}$**, a długość okręgu to **$12\pi\ \text{cm}$**.'
```

```derivation
title: 'Przykład B – gdy promień zawiera pierwiastek'
intro: 'Pole koła wynosi $P = 50\pi\ \text{cm}^2$. Wyznaczamy dokładny promień $r$ oraz długość okręgu $L$.'
parts:
  - label: 'a) Promień'
    task: '\pi r^2 = 50\pi'
    idea: 'Jak w przykładzie A: dzielimy przez $\pi$ i pierwiastkujemy. Tym razem $50$ nie jest kwadratem liczby całkowitej, więc promień zostawimy z pierwiastkiem – w najprostszej postaci.'
    steps:
      - eq: '\pi r^2 = 50\pi'
        op: 'Dzielimy obie strony przez $\pi$'
      - eq: 'r^2 = 50'
        op: 'Pierwiastkujemy ($r > 0$)'
        why: 'Szukamy dodatniej liczby, której kwadrat to $50$. Nie jest całkowita ($7^2 = 49$, $8^2 = 64$), więc zapisujemy ją dokładnie jako $\sqrt{50}$.'
      - eq: 'r = \sqrt{50}'
        op: 'Rozkładamy $50 = 25 \cdot 2$'
        why: 'Szukamy w liczbie pod pierwiastkiem czynnika, który jest kwadratem liczby całkowitej – tu $25 = 5^2$.'
      - eq: 'r = \sqrt{25 \cdot 2}'
        op: 'Wyłączamy $\sqrt{25} = 5$ przed pierwiastek'
        why: 'Pierwiastek z iloczynu to iloczyn pierwiastków: $\sqrt{25 \cdot 2} = \sqrt{25} \cdot \sqrt{2} = 5\sqrt{2}$.'
      - eq: 'r = 5\sqrt{2}\ \text{cm}'
    final: 'r = 5\sqrt{2}\ \text{cm}'
  - label: 'b) Długość okręgu'
    task: 'L = 2\pi r'
    idea: 'Podstawiamy promień z punktu a) do wzoru $L = 2\pi r$.'
    steps:
      - eq: 'L = 2\pi \cdot 5\sqrt{2}'
        op: 'Mnożymy liczby: $2 \cdot 5 = 10$'
        why: 'W iloczynie kolejność czynników nie ma znaczenia, więc liczby mnożymy razem, a $\sqrt{2}$ i $\pi$ zostają jako czynniki.'
      - eq: 'L = 10\sqrt{2}\pi\ \text{cm}'
    final: 'L = 10\sqrt{2}\pi\ \text{cm}'
result: 'Promień wynosi **$5\sqrt{2}\ \text{cm}$**, a długość okręgu to **$10\sqrt{2}\pi\ \text{cm}$**.'
```

```derivation
title: 'Przykład C – zadanie odwrotne z przybliżeniem π'
intro: 'Okrągły dywanik ma pole około $78{,}5\ \text{dm}^2$ (przyjmujemy $\pi \approx 3{,}14$). Wyznaczamy jego promień.'
task: '3{,}14 \cdot r^2 \approx 78{,}5'
idea: 'Pole koła to $\pi r^2$; za $\pi$ wstawiamy $3{,}14$. Dalej jak w przykładzie A: dzielimy obie strony przez liczbę stojącą przy $r^2$, a potem pierwiastkujemy.'
steps:
  - eq: '3{,}14 \cdot r^2 \approx 78{,}5'
    op: 'Dzielimy obie strony przez $3{,}14$'
    why: '$3{,}14$ razy $r^2$ daje $78{,}5$, więc $r^2$ jest $3{,}14$ razy mniejsze niż $78{,}5$.'
  - eq: 'r^2 \approx \frac{78{,}5}{3{,}14}'
    op: 'Dzielimy: $78{,}5 : 3{,}14 = 7850 : 314 = 25$'
    why: 'Mnożymy dzielną i dzielnik przez $100$ – iloraz się nie zmienia, a dzielimy już przez liczbę naturalną. Sprawdzenie: $25 \cdot 3{,}14 = 78{,}5$.'
  - eq: 'r^2 \approx 25'
    op: 'Szukamy dodatniej liczby, której kwadrat to $25$'
    why: '$5 \cdot 5 = 25$, a promień jest dodatni. Pole było w $\text{dm}^2$, więc promień wychodzi w $\text{dm}$.'
  - eq: 'r \approx 5\ \text{dm}'
    op: 'Zamieniamy na centymetry'
    why: '$1\ \text{dm} = 10\ \text{cm}$, więc $5\ \text{dm}$ to $5 \cdot 10 = 50\ \text{cm}$.'
final: 'r \approx 5\ \text{dm} = 50\ \text{cm}'
result: 'Promień dywanika wynosi około **$5\ \text{dm}$** (czyli **$50\ \text{cm}$**).'
```

## Poćwicz w praktyce

```match
title: Połącz opis figury z jej polem lub promieniem
pairs:
  - { left: 'koło o promieniu r = 8 cm', right: 'pole 64π cm²' }
  - { left: 'koło o średnicy d = 10 cm', right: 'pole 25π cm²' }
  - { left: 'koło o polu 100π cm²', right: 'promień r = 10 cm (obwód 20π cm)' }
  - { left: 'ćwiartka koła (90°) o promieniu 6 cm', right: 'pole 9π cm²' }
  - { left: 'pierścień kołowy o promieniach R = 6 cm i r = 4 cm', right: 'pole 20π cm²' }
```

```reveal
title: Zadanie 1 – pole pierścienia kołowego
prompt: 'Oblicz dokładne (z $\pi$) oraz przybliżone ($\pi \approx 3{,}14$) pole pierścienia kołowego o promieniu zewnętrznym $R = 10\ \text{cm}$ i wewnętrznym $r = 6\ \text{cm}$.'
hint: 'Skorzystaj ze wzoru $P = \pi(R^2 - r^2)$ – pamiętaj, aby najpierw podnieść oba promienie do kwadratu!'
idea: 'Pierścień to duże koło bez małego, więc jego pole to różnica pól: $\pi R^2 - \pi r^2 = \pi(R^2 - r^2)$ – wspólny czynnik $\pi$ wyłączyliśmy przed nawias. Wynik dokładny zostawiamy z $\pi$, a przybliżony dostaniemy, wstawiając $3{,}14$.'
steps:
  - eq: 'P = \pi(10^2 - 6^2)'
    op: 'Najpierw kwadraty: $10^2 = 100$, $6^2 = 36$'
    why: 'Potęgowanie wykonujemy przed odejmowaniem. Gdyby najpierw odjąć promienie, wyszłoby $\pi \cdot 4^2 = 16\pi$ – pole koła o promieniu $4\ \text{cm}$, dużo mniejsze niż pierścień.'
  - eq: 'P = \pi(100 - 36)'
    op: 'Odejmujemy w nawiasie'
  - eq: 'P = 64\pi\ \text{cm}^2'
    op: 'Przybliżamy: $\pi \approx 3{,}14$'
  - eq: 'P \approx 64 \cdot 3{,}14 = 200{,}96\ \text{cm}^2'
final: 'P = 64\pi\ \text{cm}^2 \approx 200{,}96\ \text{cm}^2'
result: 'Pole pierścienia wynosi dokładnie **$64\pi\ \text{cm}^2$**, a w przybliżeniu **$200{,}96\ \text{cm}^2$**.'
```

```reveal
title: Zadanie 2 – z pola do obwodu (zadanie odwrotne)
prompt: 'Pole koła wynosi $81\pi\ \text{cm}^2$. Oblicz średnicę tego koła oraz długość ograniczającego je okręgu.'
hint: 'Z równania $\pi r^2 = 81\pi$ wyznacz najpierw promień $r$, a potem policz $d = 2r$ i $L = 2\pi r$.'
idea: 'Średnica i długość okręgu zależą od promienia, więc najpierw wyznaczamy promień z pola: $\pi r^2 = 81\pi$. Potem podstawiamy go do wzorów $d = 2r$ i $L = 2\pi r$.'
parts:
  - label: 'a) Promień'
    task: '\pi r^2 = 81\pi'
    steps:
      - eq: '\pi r^2 = 81\pi'
        op: 'Dzielimy obie strony przez $\pi$'
        why: 'Po obu stronach stoi „coś razy $\pi$”. Dzielenie obu stron przez tę samą liczbę zachowuje równość – po lewej zostaje samo $r^2$.'
      - eq: 'r^2 = 81'
        op: 'Szukamy dodatniej liczby, której kwadrat to $81$'
        why: '$9 \cdot 9 = 81$, a promień jest długością, więc jest dodatni.'
      - eq: 'r = 9\ \text{cm}'
    final: 'r = 9\ \text{cm}'
  - label: 'b) Średnica'
    task: 'd = 2r'
    idea: 'Średnica przechodzi przez środek koła i składa się z dwóch promieni.'
    final: 'd = 2 \cdot 9 = 18\ \text{cm}'
  - label: 'c) Długość okręgu'
    task: 'L = 2\pi r'
    idea: 'Długość okręgu to $\pi$ razy średnica: $L = \pi d = 2\pi r$.'
    final: 'L = 2\pi \cdot 9 = 18\pi\ \text{cm}'
result: 'Średnica koła wynosi **$18\ \text{cm}$**, a długość okręgu to **$18\pi\ \text{cm}$**.'
```

```reveal
title: Zadanie 3 – prostokąt z dwoma wyciętymi półkolami
prompt: 'Z prostokątnej płytki o wymiarach $12\ \text{cm} \times 8\ \text{cm}$ wycięto przy obu krótszych bokach (o długości $8\ \text{cm}$) po jednym półkolu o średnicy $8\ \text{cm}$. Oblicz dokładne (z $\pi$) i przybliżone ($\pi \approx 3{,}14$) pole pozostałej części płytki.'
hint: 'Dwa identyczne półkola o średnicy $8\ \text{cm}$ złożone razem tworzą dokładnie jedno pełne koło o promieniu $4\ \text{cm}$!'
idea: 'Pozostała część to prostokąt bez dwóch półkoli. Dwa jednakowe półkola o średnicy $8\ \text{cm}$ złożone razem dają jedno całe koło o promieniu $8 : 2 = 4\ \text{cm}$ – od pola prostokąta odejmujemy więc pole jednego koła.'
steps:
  - eq: 'P = 12 \cdot 8 - \pi \cdot 4^2'
    op: 'Liczymy: $P_{\text{prost}} = 12 \cdot 8 = 96\ \text{cm}^2$, $P_{\text{koła}} = \pi \cdot 4^2 = 16\pi\ \text{cm}^2$'
    why: 'Pole prostokąta to długość razy szerokość, a w polu koła $\pi r^2$ do kwadratu podnosimy tylko promień.'
  - eq: 'P = (96 - 16\pi)\ \text{cm}^2'
    op: 'Przybliżamy: $16\pi \approx 16 \cdot 3{,}14 = 50{,}24$'
    why: '$96$ i $16\pi$ to nie są wyrazy podobne, więc dokładny wynik zostaje w postaci różnicy. Jedną liczbę dostaniemy po przybliżeniu $\pi$.'
  - eq: 'P \approx 96 - 50{,}24 = 45{,}76\ \text{cm}^2'
final: 'P = (96 - 16\pi)\ \text{cm}^2 \approx 45{,}76\ \text{cm}^2'
result: 'Pozostała część płytki ma pole dokładne **$(96 - 16\pi)\ \text{cm}^2$**, czyli około **$45{,}76\ \text{cm}^2$**.'
```

## Sprawdź się

```quiz
title: Pole koła, wycinka, pierścienia i zadania odwrotne
questions:
  - question: 'Koło ma średnicę $12\ \text{cm}$. Jakie jest pole tego koła?'
    options:
      - text: '$36\pi\ \text{cm}^2$'
        correct: true
      - text: '$144\pi\ \text{cm}^2$'
        feedback: 'Uważaj! $12\ \text{cm}$ to ŚREDNICA, więc promień wynosi $r = 6\ \text{cm}$, a nie $12\ \text{cm}$!'
      - text: '$12\pi\ \text{cm}^2$'
        feedback: '$12\pi\ \text{cm}$ to długość okręgu, a tutaj szukamy pola koła ($\pi r^2$).'
      - text: '$24\pi\ \text{cm}^2$'
        feedback: 'Sprawdź potęgowanie promienia: $6^2 = 36$, nie $24$.'
    explanation: |
      Promień jest połową średnicy:

      $$
      r = 12 : 2 = 6\ \text{cm}
      $$

      Podstawiamy $r = 6\ \text{cm}$ do wzoru na pole koła:

      $$
      P = \pi \cdot 6^2 = 36\pi\ \text{cm}^2
      $$
  - question: 'Pole koła wynosi $49\pi\ \text{cm}^2$. Jaka jest długość okręgu ograniczającego to koło?'
    options:
      - text: '$14\pi\ \text{cm}$'
        correct: true
      - text: '$7\pi\ \text{cm}$'
        feedback: 'Promień wynosi $r = 7\ \text{cm}$, więc długość okręgu to $2\pi r = 14\pi\ \text{cm}$, nie $7\pi\ \text{cm}$!'
      - text: '$49\pi\ \text{cm}$'
        feedback: '$49$ to kwadrat promienia ($r^2$), najpierw wyciągnij pierwiastek: $r = 7\ \text{cm}$.'
      - text: '$98\pi\ \text{cm}$'
        feedback: 'Z równania $\pi r^2 = 49\pi$ wyznacz $r = 7$, a potem podstaw do $L = 2\pi r$.'
    explanation: |
      Ze wzoru na pole koła dzielimy obie strony przez $\pi$:

      $$
      \pi r^2 = 49\pi
      $$

      $$
      r^2 = 49
      $$

      Stąd promień wynosi $r = 7\ \text{cm}$, a długość okręgu:

      $$
      L = 2\pi \cdot 7 = 14\pi\ \text{cm}
      $$
  - question: 'Jakie jest pole wycinka kołowego o kącie środkowym $90^\circ$ w kole o promieniu $8\ \text{cm}$?'
    options:
      - text: '$16\pi\ \text{cm}^2$'
        correct: true
      - text: '$64\pi\ \text{cm}^2$'
        feedback: '$64\pi\ \text{cm}^2$ to pole CAŁEGO koła – kąt $90^\circ$ to jego czwarta część!'
      - text: '$4\pi\ \text{cm}^2$'
        feedback: '$4\pi\ \text{cm}$ to długość łuku tego wycinka, a pytanie dotyczy pola!'
      - text: '$32\pi\ \text{cm}^2$'
        feedback: '$32\pi\ \text{cm}^2$ to pole półkola ($180^\circ$), a $90^\circ$ to ćwiartka koła.'
    explanation: |
      Kąt $90^\circ$ stanowi $\frac{90^\circ}{360^\circ} = \frac{1}{4}$ całego koła. Pole całego koła wynosi:

      $$
      P_{\text{koła}} = \pi \cdot 8^2 = 64\pi\ \text{cm}^2
      $$

      Pole wycinka to czwarta część tego pola:

      $$
      P_{\text{wyc}} = \frac{1}{4} \cdot 64\pi = 16\pi\ \text{cm}^2
      $$
  - question: 'Pierścień kołowy powstał z koła o promieniu $R = 7\ \text{cm}$ przez wycięcie współśrodkowego koła o promieniu $r = 5\ \text{cm}$. Jakie jest pole tego pierścienia?'
    options:
      - text: '$24\pi\ \text{cm}^2$'
        correct: true
      - text: '$4\pi\ \text{cm}^2$'
        feedback: 'Uwaga na pułapkę! Odejmujemy KWADRATY promieni ($7^2 - 5^2 = 24$), a nie $(7 - 5)^2 = 4$!'
      - text: '$12\pi\ \text{cm}^2$'
        feedback: 'Policz osobno oba pola: $49\pi - 25\pi = 24\pi\ \text{cm}^2$.'
      - text: '$74\pi\ \text{cm}^2$'
        feedback: 'Mniejsze koło WYCIĘTO, więc jego pole odejmujemy, a nie dodajemy!'
    explanation: |
      Podstawiamy promienie $R = 7\ \text{cm}$ i $r = 5\ \text{cm}$ do wzoru $P = \pi(R^2 - r^2)$:

      $$
      P = \pi(7^2 - 5^2)
      $$

      $$
      P = \pi(49 - 25) = 24\pi\ \text{cm}^2
      $$
  - question: 'W kwadrat o boku $8\ \text{cm}$ wpisano największe możliwe koło. Jakie jest pole czterech narożników leżących poza tym kołem?'
    options:
      - text: '$(64 - 16\pi)\ \text{cm}^2$'
        correct: true
      - text: '$(64 - 64\pi)\ \text{cm}^2$'
        feedback: 'Promień wpisanego koła to POŁOWA boku kwadratu ($r = 4\ \text{cm}$), a nie cały bok ($8\ \text{cm}$)!'
      - text: '$(32 - 16\pi)\ \text{cm}^2$'
        feedback: '$32\ \text{cm}$ to obwód kwadratu, a jego pole wynosi $8^2 = 64\ \text{cm}^2$.'
      - text: '$(64 - 8\pi)\ \text{cm}^2$'
        feedback: '$8\pi\ \text{cm}$ to długość okręgu, a pole koła o promieniu $4\ \text{cm}$ to $16\pi\ \text{cm}^2$.'
    explanation: |
      Pole kwadratu wynosi:

      $$
      P_{\text{kw}} = 8^2 = 64\ \text{cm}^2
      $$

      Wpisane koło ma promień $r = 8 : 2 = 4\ \text{cm}$, więc jego pole to:

      $$
      P_{\text{koła}} = \pi \cdot 4^2 = 16\pi\ \text{cm}^2
      $$

      Różnica obu pól daje pole czterech narożników:

      $$
      P = (64 - 16\pi)\ \text{cm}^2
      $$
```

## Podsumowanie

- Wzór na **pole koła $P = \pi r^2$** powstaje z rozcięcia koła na drobne wycinki i złożenia ich w „prawie prostokąt” o bokach $\pi r$ i $r$.
- **Pole wycinka kołowego** o kącie środkowym $\alpha$ to ułamek pola koła: $P_{\text{wyc}} = \frac{\alpha}{360^\circ} \cdot \pi r^2$.
- **Pole pierścienia kołowego** to różnica pól dwóch kół: $P_{\text{pierśc}} = \pi(R^2 - r^2)$ (nigdy $\pi(R - r)^2$!).
- W **figurach złożonych** szukaj prostych zależności: koło wpisane w kwadrat ma średnicę równą bokowi kwadratu ($d = a$), a kwadrat wpisany w koło ma przekątną równą średnicy koła ($d = 2r$).
- W **zadaniu odwrotnym** dzielisz pole przez $\pi$ i wyciągasz pierwiastek kwadratowy ($r = \sqrt{\frac{P}{\pi}}$).
