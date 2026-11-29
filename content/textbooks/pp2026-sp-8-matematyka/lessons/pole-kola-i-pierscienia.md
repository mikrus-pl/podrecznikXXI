---
title: "Pole koła, wycinka i pierścienia – skąd się bierze πr²?"
requirements: ["kl7-8.3.7", "kl7-8.3.8"]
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

**Wycinek kołowy** o kącie środkowym $\alpha$ stanowi ułamek $\frac{\alpha}{360^\circ}$ całego koła (tak samo jak łuk był częścią całego okręgu!):

$$P_{\text{wyc}} = \frac{\alpha}{360^\circ} \cdot \pi r^2$$

**Przykład 1:** Oblicz pole wycinka o kącie $60^\circ$ w kole o promieniu $r = 6\ \text{cm}$.
- Kąt $60^\circ$ to $\frac{60^\circ}{360^\circ} = \frac{1}{6}$ całego koła.
- Pole całego koła: $\pi \cdot 6^2 = 36\pi\ \text{cm}^2$.
- Pole wycinka: $P_{\text{wyc}} = \frac{1}{6} \cdot 36\pi = \mathbf{6\pi\ \text{cm}^2}$.

### Pierścień kołowy (płyta CD, opona, ścieżka wokół klombu)

**Pierścień kołowy** powstaje, gdy z większego koła o promieniu $R$ wytniesz współśrodkowe mniejsze koło o promieniu $r$. Jego pole to po prostu **pole dużego koła minus pole małego koła**:

$$P_{\text{pierśc}} = \pi R^2 - \pi r^2 = \pi(R^2 - r^2)$$

**Przykład 2:** Okrągły trawnik ma promień $R = 5\ \text{m}$, a w jego środku stoi okrągła fontanna o promieniu $r = 3\ \text{m}$. Jakie pole zajmuje sama trawa?
$$P = \pi \cdot 5^2 - \pi \cdot 3^2 = 25\pi - 9\pi = \mathbf{16\pi\ \text{m}^2} \approx 50{,}24\ \text{m}^2$$

```callout
kind: uwaga
title: Najczęstszy błąd przy pierścieniu!
text: 'Pole pierścienia to **$\pi(R^2 - r^2)$**, a **NIE** $\pi(R - r)^2$! Sprawdź na naszym trawniku: $5^2 - 3^2 = 25 - 9 = 16$, podczas gdy $(5 - 3)^2 = 2^2 = 4$ – aż czterokrotna pomyłka!'
```

## Figury złożone: koło i wielokąt w parze

W wielu zadaniach trzeba połączyć koło (lub jego kawałki) z kwadratem czy prostokątem – dodać albo odjąć ich pola!

### Przykład 3 – koło wpisane w kwadrat (ile odpadu zostaje w narożnikach?)

Z kwadratowego arkusza kartonu o boku $a = 10\ \text{cm}$ wycięto największe możliwe koło. Jakie jest pole czterech pozostałych narożników (odpadu)?

1. Największe koło dotyka wszystkich czterech boków kwadratu, więc jego **średnica** jest równa bokowi kwadratu: $d = 10\ \text{cm} \implies r = 5\ \text{cm}$.
2. Pole kwadratu: $P_{\text{kw}} = 10^2 = 100\ \text{cm}^2$.
3. Pole koła: $P_{\text{koła}} = \pi \cdot 5^2 = 25\pi\ \text{cm}^2 \approx 78{,}5\ \text{cm}^2$.
4. Pole odpadu: $P_{\text{odp}} = \mathbf{(100 - 25\pi)\ \text{cm}^2} \approx 100 - 78{,}5 = \mathbf{21{,}5\ \text{cm}^2}$.

*(Zauważ ciekawy fakt: niezależnie od rozmiaru, koło wpisane w kwadrat zajmuje zawsze około **$78{,}5\%$** jego pola!)*

### Przykład 4 – kwadrat wpisany w koło

W koło o promieniu $r = 6\ \text{cm}$ wpisano kwadrat tak, że wszystkie jego wierzchołki leżą na okręgu. Jakie pole mają cztery „półksiężyce” między kwadratem a okręgiem?

1. **Przekątna kwadratu** jest jednocześnie **średnicą koła**: $d = 2r = 12\ \text{cm}$.
2. Z Rozdziału 1 pamiętasz błyskawiczny wzór na pole kwadratu z przekątnej: $P_{\text{kw}} = \frac{d^2}{2} = \frac{12^2}{2} = 72\ \text{cm}^2$.
3. Pole koła: $P_{\text{koła}} = \pi \cdot 6^2 = 36\pi\ \text{cm}^2 \approx 113{,}04\ \text{cm}^2$.
4. Pole czterech półksiężyców: $\mathbf{(36\pi - 72)\ \text{cm}^2} \approx \mathbf{41{,}04\ \text{cm}^2}$.

## Zadanie odwrotne: znasz pole koła, znajdź promień i obwód!

Gdy w zadaniu podane jest **pole koła**, a szukasz promienia $r$, rozwiązujesz proste równanie w dwóch krokach: najpierw dzielisz przez $\pi$, a potem wyciągasz **pierwiastek kwadratowy**!

- **Przykład A:** Pole koła wynosi $P = 36\pi\ \text{cm}^2$. Oblicz jego promień i długość okręgu.
  $$\pi r^2 = 36\pi \quad \Big| : \pi$$
  $$r^2 = 36 \implies r = \sqrt{36} = \mathbf{6\ \text{cm}} \quad (\text{bo } r > 0)$$
  Długość okręgu: $L = 2\pi \cdot 6 = \mathbf{12\pi\ \text{cm}}$.
- **Przykład B:** Pole koła wynosi $P = 50\pi\ \text{cm}^2$.
  $$r^2 = 50 \implies r = \sqrt{50} = \mathbf{5\sqrt{2}\ \text{cm}}, \qquad L = 2\pi \cdot 5\sqrt{2} = \mathbf{10\sqrt{2}\pi\ \text{cm}}$$
- **Przykład C (z przybliżeniem):** Okrągły dywanik ma pole około $78{,}5\ \text{dm}^2$ (przy $\pi \approx 3{,}14$).
  $$3{,}14 \cdot r^2 \approx 78{,}5 \implies r^2 \approx \frac{78{,}5}{3{,}14} = 25 \implies r \approx \mathbf{5\ \text{dm}} = 50\ \text{cm}$$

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
answer: '$P = \pi(10^2 - 6^2) = \pi(100 - 36) = \mathbf{64\pi\ \text{cm}^2}$. W przybliżeniu: $64 \cdot 3{,}14 = \mathbf{200{,}96\ \text{cm}^2}$.'
```

```reveal
title: Zadanie 2 – z pola do obwodu (zadanie odwrotne)
prompt: 'Pole koła wynosi $81\pi\ \text{cm}^2$. Oblicz średnicę tego koła oraz długość ograniczającego je okręgu.'
hint: 'Z równania $\pi r^2 = 81\pi$ wyznacz najpierw promień $r$, a potem policz $d = 2r$ i $L = 2\pi r$.'
answer: 'Dzielimy obie strony równania $\pi r^2 = 81\pi$ przez $\pi$: $r^2 = 81 \implies r = 9\ \text{cm}$. Średnica wynosi **$d = 18\ \text{cm}$**, a długość okręgu **$L = 18\pi\ \text{cm}$**.'
```

```reveal
title: Zadanie 3 – prostokąt z dwoma wyciętymi półkolami
prompt: 'Z prostokątnej płytki o wymiarach $12\ \text{cm} \times 8\ \text{cm}$ wycięto przy obu krótszych bokach (o długości $8\ \text{cm}$) po jednym półkolu o średnicy $8\ \text{cm}$. Oblicz dokładne (z $\pi$) i przybliżone ($\pi \approx 3{,}14$) pole pozostałej części płytki.'
hint: 'Dwa identyczne półkola o średnicy $8\ \text{cm}$ złożone razem tworzą dokładnie jedno pełne koło o promieniu $4\ \text{cm}$!'
answer: 'Pole całego prostokąta: $12 \cdot 8 = 96\ \text{cm}^2$. Dwa wycięte półkola o średnicy $8\ \text{cm}$ ($r = 4\ \text{cm}$) mają łączne pole równe polu jednego całego koła: $\pi \cdot 4^2 = 16\pi\ \text{cm}^2$. Pole pozostałej części: **$P = (96 - 16\pi)\ \text{cm}^2$**. W przybliżeniu: $96 - 16 \cdot 3{,}14 = 96 - 50{,}24 = \mathbf{45{,}76\ \text{cm}^2}$.'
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
    explanation: 'Promień to połowa średnicy: $r = 12 : 2 = 6\ \text{cm}$. Stąd $P = \pi r^2 = \pi \cdot 6^2 = 36\pi\ \text{cm}^2$.'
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
    explanation: 'Skoro $\pi r^2 = 49\pi$, to $r^2 = 49$, więc $r = 7\ \text{cm}$. Długość okręgu: $L = 2\pi \cdot 7 = 14\pi\ \text{cm}$.'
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
    explanation: 'Kąt $90^\circ$ stanowi $\frac{1}{4}$ koła: $P = \frac{1}{4} \cdot \pi \cdot 8^2 = \frac{64\pi}{4} = 16\pi\ \text{cm}^2$.'
  - question: 'Pierścień kołowy powstał z koła o promieniu $R = 7\ \text{cm}$ przez wycięcie współśrodkowego koła o promieniu $r = 5\ \text{cm}$. Jakie jest pole tego pierścienia?'
    options:
      - text: '$24\pi\ \text{cm}^2$'
        correct: true
      - text: '$4\pi\ \text{cm}^2$'
        feedback: 'Uwaga na pułapkę! Odejmujemy KWADRATY promieni ($7^2 - 5^2 = 49 - 25 = 24$), a nie $(7 - 5)^2 = 4$!'
      - text: '$12\pi\ \text{cm}^2$'
        feedback: 'Policz osobno oba pola: $49\pi - 25\pi = 24\pi\ \text{cm}^2$.'
      - text: '$74\pi\ \text{cm}^2$'
        feedback: 'Mniejsze koło WYCIĘTO, więc jego pole odejmujemy, a nie dodajemy!'
    explanation: 'Mamy $P = \pi(R^2 - r^2) = \pi(7^2 - 5^2) = \pi(49 - 25) = 24\pi\ \text{cm}^2$.'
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
    explanation: 'Pole kwadratu to $8^2 = 64\ \text{cm}^2$. Wpisane koło ma promień $r = 4\ \text{cm}$ i pole $16\pi\ \text{cm}^2$. Różnica wynosi $(64 - 16\pi)\ \text{cm}^2$.'
```

## Podsumowanie

- Wzór na **pole koła $P = \pi r^2$** powstaje z rozcięcia koła na drobne wycinki i złożenia ich w „prawie prostokąt” o bokach $\pi r$ i $r$.
- **Pole wycinka kołowego** o kącie środkowym $\alpha$ to ułamek pola koła: $P_{\text{wyc}} = \frac{\alpha}{360^\circ} \cdot \pi r^2$.
- **Pole pierścienia kołowego** to różnica pól dwóch kół: $P_{\text{pierśc}} = \pi(R^2 - r^2)$ (nigdy $\pi(R - r)^2$!).
- W **figurach złożonych** szukaj prostych zależności: koło wpisane w kwadrat ma średnicę równą bokowi kwadratu ($d = a$), a kwadrat wpisany w koło ma przekątną równą średnicy koła ($d = 2r$).
- W **zadaniu odwrotnym** dzielisz pole przez $\pi$ i wyciągasz pierwiastek kwadratowy ($r = \sqrt{\frac{P}{\pi}}$).
