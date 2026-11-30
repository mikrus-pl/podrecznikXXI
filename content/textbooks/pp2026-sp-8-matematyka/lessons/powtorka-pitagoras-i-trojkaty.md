---
title: "Powtórka: twierdzenie Pitagorasa i trójkąty szczególne"
kind: powtorka
requirements: ["kl7-8.3.4", "kl7-8.3.5", "kl7-8.3.9"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie zastosowania twierdzenia Pitagorasa, twierdzenia odwrotnego oraz trójkątów 45°–45°–90° i 30°–60°–90°,'
  - 'porównasz najczęstsze pułapki rachunkowe i nauczysz się wybierać najszybszą metodę do danego zadania,'
  - 'rozwiążesz przekrojowe zadania powtórkowe przed sprawdzianem z całego rozdziału.'
keywords: [powtórka, twierdzenie Pitagorasa, twierdzenie odwrotne, trójkąt 45-45-90, trójkąt 30-60-90, układ współrzędnych, modelowanie]
---

## Mapa rozdziału: pięć narzędzi z jednego pomysłu

Cały ten rozdział wyrasta z jednej niezwykle prostej idei – **trójkąta prostokątnego**. Zobacz, jak pięć dotychczasowych lekcji składa się w spójny zestaw narzędzi, z których bez trudu wybierzesz właściwe na sprawdzianie i na egzaminie ósmoklasisty.

```steps
title: Pięć filarów rozdziału o Pitagorasie i trójkątach szczególnych
steps:
  - icon: '🧩'
    title: '1. Twierdzenie Pitagorasa i twierdzenie odwrotne'
    text: 'W trójkącie prostokątnym $a^2 + b^2 = c^2$ (gdzie $c$ to zawsze najdłuższy bok naprzeciw $90^\circ$). Szukasz $c$ – dodajesz kwadraty; szukasz przyprostokątnej – odejmujesz. **Twierdzenie odwrotne:** jeśli $a^2 + b^2 = c^2$, to trójkąt na pewno jest prostokątny!'
  - icon: '💎'
    title: '2. Ukryte trójkąty w figurach'
    text: 'W **trójkącie równoramiennym** wysokość tnie podstawę na połowy ($\frac{a}{2}$). W **rombie** przekątne są prostopadłe i dzielą się na połowy ($\frac{d_1}{2}, \frac{d_2}{2}$). W **trapezie** wysokość odcina trójkąt o dolnej przyprostokątnej $a - b$ (prostokątny) lub $\frac{a - b}{2}$ (równoramienny).'
  - icon: '🗺️'
    title: '3. Odcinki skośne w układzie współrzędnych'
    text: 'Zamiast kuć wzory, liczysz przesunięcie w poziomie ($\Delta x$) i w pionie ($\Delta y$) po kratkach: $\lvert AB \rvert = \sqrt{(\Delta x)^2 + (\Delta y)^2}$.'
  - icon: '📐'
    title: '4. Trójkąt 45°–45°–90° i trójkąt 30°–60°–90°'
    text: 'Połowa kwadratu ($45^\circ$–$45^\circ$–$90^\circ$) ma boki **$a, a, a\sqrt{2}$**. Połowa trójkąta równobocznego ($30^\circ$–$60^\circ$–$90^\circ$) ma boki **$a, a\sqrt{3}, 2a$** – stąd dla równobocznego o boku $a$ mamy $h = \frac{a\sqrt{3}}{2}$ i $P = \frac{a^2\sqrt{3}}{4}$.'
  - icon: '🏠'
    title: '5. Modelowanie świata rzeczywistego'
    text: 'Drabina, krokiew dachu, przekątna ekranu, skrót po boisku czy sznur $3$–$4$–$5$ na budowie – zawsze rób szkic, ujednolić jednostki i sprawdź realny sens wyniku!'
done: Wszystkie pięć filarów na swoim miejscu!
```

Zanim przejdziesz dalej, sprawdź pierwszy filar na rysunku: najpierw pytanie, w następnym kroku odpowiedź.

```scene
model: matematyka/pitagoras-ukladanka
title: 'Przypomnij i sprawdź: kwadraty na bokach'
caption: 'W krokach „Pytanie” policz odpowiedź w pamięci albo w zeszycie, zanim klikniesz dalej.'
height: 470
params: { tryb: kwadraty, c: 8 }
controls:
  - { id: a, label: Bok pierwszy, type: slider, min: 1, max: 8, step: 1, value: 3 }
  - { id: b, label: Bok drugi, type: slider, min: 1, max: 8, step: 1, value: 4 }
steps:
  - title: 'Pytanie: co łączy trzy kwadraty?'
    text: 'Trójkąt prostokątny o przyprostokątnych $3$ i $4$ oraz kwadraty na jego bokach. Jaki związek łączy pola tych trzech kwadratów?'
    state: { tryb: kwadraty, a: 3, b: 4, pokaz: 1 }
  - title: Odpowiedź
    text: '$a^2 + b^2 = c^2$: tutaj $9 + 16 = 25$, więc $c = 5$.'
    state: { tryb: kwadraty, a: 3, b: 4, pokaz: 2 }
  - title: 'Pytanie: ile ma przeciwprostokątna?'
    text: 'Przyprostokątne $2$ i $6$. Ile wynosi $c^2$, a ile $c$? Pamiętaj: najpierw kwadraty, potem dodawanie, pierwiastek na końcu.'
    state: { tryb: kwadraty, a: 2, b: 6, pokaz: 1 }
  - title: Odpowiedź
    text: '$c^2 = 4 + 36 = 40$, więc $c = \sqrt{40} = 2\sqrt{10} \approx 6{,}32$. Na pewno nie $2 + 6 = 8$.'
    state: { tryb: kwadraty, a: 2, b: 6, pokaz: 2 }
  - title: 'Pytanie: czy ten trójkąt jest prostokątny?'
    text: 'Boki $4$, $7$ i $8$. Który bok jest kandydatem na przeciwprostokątną i co trzeba porównać?'
    state: { tryb: odwrotne, a: 4, b: 7, c: 8, pokaz: 1 }
  - title: Odpowiedź
    text: 'Najdłuższy bok to $8$. Porównujemy $4^2 + 7^2 = 65$ z $8^2 = 64$. Liczby są różne, więc trójkąt nie jest prostokątny – choć brakuje niewiele.'
    state: { tryb: odwrotne, a: 4, b: 7, c: 8, pokaz: 2 }
parts:
  - id: trojkat
    name: Trójkąt
    text: 'Kąt badamy zawsze naprzeciwko najdłuższego boku.'
  - id: kwadrat-a
    name: Kwadrat na pierwszym krótszym boku
    text: 'Jego pole to kwadrat długości boku.'
  - id: kwadrat-b
    name: Kwadrat na drugim krótszym boku
    text: 'Jego pole dodajemy do pola pierwszego kwadratu.'
  - id: kwadrat-c
    name: Kwadrat na najdłuższym boku
    text: 'Gdy trójkąt jest prostokątny, ma dokładnie takie pole jak dwa pozostałe kwadraty razem.'
  - id: rachunek
    name: Rachunek
    text: 'Suma kwadratów dwóch krótszych boków porównana z kwadratem najdłuższego.'
```

## Dwie ekierki obok siebie – szybkie porównanie

```scene
model: matematyka/trojkaty-szczegolne
title: 'Przypomnij i sprawdź: dwie ekierki'
caption: 'Połowa kwadratu i połowa trójkąta równobocznego. W trójkącie równobocznym suwak ustawia najkrótszy bok $a$, a bok całej figury to $2a$.'
height: 470
params: { dane: bok, zapis: podwojny, max: 7 }
controls:
  - id: tryb
    label: Figura
    type: choice
    options: [{ value: kwadrat, label: kwadrat }, { value: rownoboczny, label: trójkąt równoboczny }]
  - { id: a, label: Bok a, type: slider, min: 3, max: 7, step: 2, value: 7, unit: cm }
steps:
  - title: 'Pytanie: przekątna kwadratu'
    text: 'Kwadrat o boku $7\ \text{cm}$ przecięty przekątną. Jakie kąty ma połówka i ile wynosi przekątna?'
    state: { tryb: kwadrat, a: 7, tnij: 100, pokaz: 1 }
  - title: Odpowiedź
    text: 'Kąty $45^\circ$, $45^\circ$, $90^\circ$, a przekątna to $7\sqrt{2} \approx 9{,}9\ \text{cm}$. Boki połówki: $a$, $a$, $a\sqrt{2}$.'
    state: { tryb: kwadrat, a: 7, tnij: 100, pokaz: 2 }
  - title: 'Pytanie: wysokość trójkąta równobocznego'
    text: 'Trójkąt równoboczny o boku $2a = 10\ \text{cm}$ przecięty wysokością. Naprzeciwko $30^\circ$ leży $a = 5\ \text{cm}$. Ile ma wysokość?'
    state: { tryb: rownoboczny, a: 5, tnij: 100, pokaz: 1 }
  - title: Odpowiedź
    text: 'Wysokość leży naprzeciwko $60^\circ$, więc ma $a\sqrt{3} = 5\sqrt{3} \approx 8{,}66\ \text{cm}$. Boki połówki: $a$, $a\sqrt{3}$, $2a$.'
    state: { tryb: rownoboczny, a: 5, tnij: 100, pokaz: 3 }
  - title: Twoja kolej
    text: 'Przełączaj figurę i zmieniaj bok. Zapamiętaj obraz: $\sqrt{2}$ mieszka w kwadracie, $\sqrt{3}$ w trójkącie równobocznym.'
    state: { tryb: kwadrat, a: 5, tnij: 100, pokaz: 2 }
parts:
  - id: polowa
    name: Trójkąt szczególny
    text: 'Połowa kwadratu albo połowa trójkąta równobocznego.'
  - id: figura
    name: Druga połowa
    text: 'Taki sam trójkąt – razem tworzą całą figurę.'
  - id: ciecie
    name: Linia cięcia
    text: 'W kwadracie przekątna, w trójkącie równobocznym wysokość.'
  - id: katy
    name: Kąty
    text: 'Kąt prosty i dwa kąty ostre, które razem dają $90^\circ$.'
  - id: boki
    name: Długości boków
    text: 'Dokładne, z pierwiastkiem, i przybliżone do dwóch miejsc po przecinku.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tej połówki.'
```

Wielu uczniów myli, w którym trójkącie pojawia się $\sqrt{2}$, a w którym $\sqrt{3}$. Zestawienie obu ekierek w jednej tabeli raz na zawsze usuwa wątpliwości!

| Cecha | Trójkąt 45°–45°–90° | Trójkąt 30°–60°–90° |
| --- | --- | --- |
| Skąd się bierze? | Połowa **kwadratu** | Połowa **trójkąta równobocznego** |
| Proporcja boków | $a$, $a$, $a\sqrt{2}$ | $a$ (naprzeciw $30^\circ$), $a\sqrt{3}$ (naprzeciw $60^\circ$), $2a$ (naprzeciw $90^\circ$) |
| Główny pierwiastek | $\sqrt{2} \approx 1{,}41$ | $\sqrt{3} \approx 1{,}73$ |
| Związek z figurą macierzystą | Przekątna kwadratu $d = a\sqrt{2}$; pole $P = \frac{d^2}{2}$ | Wysokość równobocznego $h = \frac{a\sqrt{3}}{2}$; pole $P = \frac{a^2\sqrt{3}}{4}$ |
| Droga powrotna bez pierwiastka | Z $d$ do boku: podziel przez $2$ i dopisz $\sqrt{2}$ | Z boku naprzeciw $60^\circ$ do $a$: podziel przez $3$ i dopisz $\sqrt{3}$ |

## Fiszki przed sprawdzianem

Klikaj fiszki po kolei i sprawdzaj, ile reguł potrafisz przywołać z pamięci bez zaglądania na odwrót!

```flashcards
title: Najważniejsze zasady i pułapki Rozdziału 1
cards:
  - { front: 'Pięć najpopularniejszych trójek pitagorejskich', back: '(3, 4, 5), (6, 8, 10), (9, 12, 15), (5, 12, 13) oraz (8, 15, 17). Pamiętaj też o wielokrotnościach, np. (10, 24, 26)!' }
  - { front: 'Czy √(a² + b²) jest równe a + b?', back: 'NIE! Zawsze najpierw podnieś do kwadratu i dodaj (lub odejmij), a dopiero na końcu wyciągnij pierwiastek. Przykład: √(3² + 4²) = √25 = 5, a nie 7.' }
  - { front: 'Jak użyć twierdzenia odwrotnego do twierdzenia Pitagorasa?', back: 'Wybierz NAJDŁUŻSZY bok c i sprawdź, czy a² + b² = c². Jeśli tak – trójkąt jest prostokątny (kąt 90° leży naprzeciwko c).' }
  - { front: 'Jakie przyprostokątne ma trójkąt w trapezie równoramiennym?', back: 'Wysokość h oraz połowa różnicy podstaw: (a − b) / 2. Przeciwprostokątną jest ramię trapezu.' }
  - { front: 'Jak z przekątnej kwadratu d = 10 cm obliczyć bok i pole?', back: 'Bok a = 10 / √2 = 5√2 cm (podziel przez 2 i dopisz √2). Pole najszybciej z przekątnej: P = d² / 2 = 100 / 2 = 50 cm².' }
  - { front: 'Który bok w trójkącie 30°–60°–90° jest połową przeciwprostokątnej?', back: 'Bok leżący NAPRZECIWKO kąta 30° (najkrótszy bok a). Naprzeciw 60° leży a√3.' }
  - { front: 'Wzory na wysokość i pole trójkąta równobocznego o boku a', back: 'Wysokość h = (a√3) / 2, pole P = (a²√3) / 4. Pole sześciokąta foremnego to 6 takich trójkątów!' }
  - { front: 'Długość odcinka AB w układzie współrzędnych', back: 'Policz przesunięcie poziome Δx i pionowe Δy po kratkach, a potem: |AB| = √((Δx)² + (Δy)²).' }
```

## Błyskawiczne skojarzenia

```match
title: Połącz zadanie z właściwą odpowiedzią
pairs:
  - { left: 'przekątna kwadratu o boku 8 cm', right: '8√2 cm' }
  - { left: 'bok kwadratu o przekątnej 8 cm', right: '4√2 cm' }
  - { left: 'wysokość trójkąta równobocznego o boku 8 cm', right: '4√3 cm' }
  - { left: 'pole trójkąta równobocznego o boku 8 cm', right: '16√3 cm²' }
  - { left: 'odległość punktów A = (1, −2) i B = (4, 2)', right: '5' }
  - { left: 'bok rombu o przekątnych 12 cm i 16 cm', right: '10 cm' }
```

## Trening zadań otwartych

Rozwiąż poniższe cztery zadania na czystej kartce, zanim otworzysz odpowiedź!

```reveal
title: Zadanie 1 – trapez prostokątny z kątem 60°
prompt: 'Trapez prostokątny ma krótszą podstawę długości $6\ \text{cm}$, skośne ramię długości $8\ \text{cm}$, a kąt ostry trapezu ma miarę $60^\circ$. Oblicz długość dłuższej podstawy oraz pole tego trapezu.'
hint: 'Opuść wysokość na dłuższą podstawę – odetnie ona trójkąt 30°–60°–90° o przeciwprostokątnej $8\ \text{cm}$!'
steps:
  - label: 'Krok 1 – Odcinek odcięty z dłuższej podstawy'
    text: 'W odciętym trójkącie $30^\circ$–$60^\circ$–$90^\circ$ przeciwprostokątna (skośne ramię) wynosi $8\ \text{cm}$. Dolna przyprostokątna $x$ leży naprzeciw kąta $30^\circ$, więc jest jej połową:'
    eq: 'x = 8 : 2 = 4\ \text{cm}'
    op: 'Wyznaczamy wysokość trapezu $h$ (bok naprzeciw kąta $60^\circ$)'
    why: 'W trójkącie $30^\circ$–$60^\circ$–$90^\circ$ bok naprzeciw kąta $60^\circ$ jest $\sqrt{3}$ razy dłuższy od najkrótszej przyprostokątnej.'
  - label: 'Krok 2 – Wysokość trapezu'
    eq: 'h = 4\sqrt{3}\ \text{cm}'
    op: 'Dodajemy krótszą podstawę ($6\ \text{cm}$) i odcięty fragment ($4\ \text{cm}$)'
    why: 'Wysokość podzieliła dłuższą podstawę na prostokątną część równą krótszej podstawie oraz odcinek $x$.'
  - label: 'Krok 3 – Dłuższa podstawa trapezu'
    eq: 'a = 6 + 4 = 10\ \text{cm}'
    op: 'Podstawiamy obie podstawy i wysokość do wzoru na pole trapezu'
    why: 'Znamy już podstawy ($10\ \text{cm}$ i $6\ \text{cm}$) oraz wysokość $h = 4\sqrt{3}\ \text{cm}$.'
  - label: 'Krok 4 – Pole trapezu'
    eq: 'P = \frac{10 + 6}{2} \cdot 4\sqrt{3}'
    op: 'Obliczamy $\frac{16}{2} = 8$ i mnożymy przez $4\sqrt{3}$'
    why: 'Skrócenie ułamka na początku daje proste mnożenie $8 \cdot 4\sqrt{3}$.'
  - eq: 'P = 8 \cdot 4\sqrt{3} = 32\sqrt{3}\ \text{cm}^2'
result: 'Dłuższa podstawa trapezu ma długość **$10\ \text{cm}$**, a jego pole wynosi **$32\sqrt{3}\ \text{cm}^2$**.'
```

```reveal
title: 'Zadanie 2 – kto ma większe pole: kwadrat czy trójkąt równoboczny?'
prompt: 'Z dwóch kawałków drutu, każdy długości $24\ \text{cm}$, wygięto jeden kwadrat i jeden trójkąt równoboczny. Która figura ma większe pole i o ile (w przybliżeniu do $0{,}1\ \text{cm}^2$, przyjmij $\sqrt{3} \approx 1{,}73$)?'
hint: 'Obwód każdej figury to $24\ \text{cm}$ – najpierw wyznacz długość boku kwadratu i boku trójkąta!'
steps:
  - label: 'Krok 1 – Bok i pole kwadratu'
    text: 'Kwadrat ma $4$ równe boki, a ich suma wynosi $24\ \text{cm}$:'
    eq: 'a = 24 : 4 = 6\ \text{cm}'
    op: 'Podnosimy bok do kwadratu, aby obliczyć pole kwadratu'
    why: 'Pole kwadratu obliczamy ze wzoru $P = a^2$.'
  - eq: 'P_{\text{kw}} = 6^2 = 36\ \text{cm}^2'
    op: 'Wyznaczamy bok trójkąta równobocznego (obwód $24\ \text{cm}$ dzielimy przez $3$)'
    why: 'Trójkąt równoboczny ma $3$ jednakowe boki.'
  - label: 'Krok 2 – Bok i pole trójkąta równobocznego'
    eq: 'b = 24 : 3 = 8\ \text{cm}'
    op: 'Podstawiamy $b = 8\ \text{cm}$ do wzoru $P = \frac{b^2\sqrt{3}}{4}$'
    why: 'Ten wzór od razu wyznacza pole trójkąta równobocznego na podstawie jego boku.'
  - eq: 'P_{\text{tr}} = \frac{8^2\sqrt{3}}{4}'
    op: 'Obliczamy $64 : 4 = 16$'
    why: 'Otrzymujemy dokładne pole trójkąta w najprostszej postaci.'
  - eq: 'P_{\text{tr}} = 16\sqrt{3}\ \text{cm}^2'
    op: 'Podstawiamy przybliżenie $\sqrt{3} \approx 1{,}73$ i zaokrąglamy do $0{,}1\ \text{cm}^2$'
    why: 'Aby porównać oba pola i obliczyć różnicę, potrzebujemy wartości dziesiętnej.'
  - eq: 'P_{\text{tr}} \approx 16 \cdot 1{,}73 = 27{,}68\ \text{cm}^2 \approx 27{,}7\ \text{cm}^2'
    op: 'Odejmujemy pole trójkąta od pola kwadratu'
    why: 'Sprawdzamy, o ile centymetrów kwadratowych pole kwadratu jest większe.'
  - label: 'Krok 3 – Różnica pól'
    eq: '36 - 27{,}7 = 8{,}3\ \text{cm}^2'
result: 'Większe pole ma **kwadrat** – o około **$8{,}3\ \text{cm}^2$**.'
```

```reveal
title: Zadanie 3 – czworokąt na kratce w układzie współrzędnych
prompt: 'W układzie współrzędnych zaznaczono wierzchołki czworokąta $A = (-2, 0)$, $B = (4, 0)$, $C = (4, 4)$ i $D = (1, 4)$. Jaki to czworokąt? Oblicz jego obwód i pole.'
hint: 'Zauważ, że boki $AB$ (na $y = 0$) i $CD$ (na $y = 4$) są poziome, a bok $BC$ (na $x = 4$) jest idealnie pionowy!'
steps:
  - label: 'Krok 1 – Rodzaj czworokąta, podstawy i wysokość'
    text: 'Boki $AB$ i $CD$ są poziome (równoległe), a bok $BC$ jest pionowy (prostopadły do podstaw) – to **trapez prostokątny**. Odczytujemy długości poziomych podstaw:'
    eq: '\lvert AB \rvert = 4 - (-2) = 6'
    op: 'Odczytujemy krótszą podstawę $CD$ oraz pionową wysokość $BC$'
    why: 'Wszystkie trzy boki biegną wzdłuż linii kratki, więc ich długości to różnice współrzędnych.'
  - eq: '\lvert CD \rvert = 4 - 1 = 3, \qquad \lvert BC \rvert = 4 - 0 = 4'
    op: 'Wyznaczamy długość skośnego ramienia $AD$ z twierdzenia Pitagorasa'
    why: 'Od punktu $A(-2, 0)$ do $D(1, 4)$ przesuwamy się o $\Delta x = 1 - (-2) = 3$ w prawo i $\Delta y = 4 - 0 = 4$ w górę.'
  - label: 'Krok 2 – Długość skośnego ramienia $AD$'
    eq: '\lvert AD \rvert = \sqrt{3^2 + 4^2}'
    op: 'Dodajemy kwadraty ($9 + 16 = 25$) i wyciągamy pierwiastek'
    why: 'To klasyczna trójka pitagorejska $3$–$4$–$5$.'
  - eq: '\lvert AD \rvert = \sqrt{25} = 5'
    op: 'Dodajemy długości wszystkich czterech boków'
    why: 'Znamy już wszystkie cztery boki trapezu ($6$, $4$, $3$ i $5$).'
  - label: 'Krok 3 – Obwód trapezu'
    eq: '\text{Obw} = 6 + 4 + 3 + 5 = 18'
    op: 'Podstawiamy podstawy ($6$ i $3$) oraz wysokość ($4$) do wzoru na pole trapezu'
    why: 'Ramię $BC$ jest prostopadłe do podstaw, więc pełni rolę wysokości trapezu.'
  - label: 'Krok 4 – Pole trapezu'
    eq: 'P = \frac{6 + 3}{2} \cdot 4'
    op: 'Obliczamy $\frac{9}{2} = 4{,}5$ i mnożymy przez $4$'
    why: 'Wyznaczamy pole w jednostkach kwadratowych układu współrzędnych.'
  - eq: 'P = 4{,}5 \cdot 4 = 18'
result: 'Czworokąt $ABCD$ jest **trapezem prostokątnym** o obwodzie **$18$** i polu **$18$**.'
```

```reveal
title: Zadanie 4 – linka masztu pod kątem 45°
prompt: 'Napięta stalowa linka o długości $12\ \text{m}$ łączy szczyt pionowego masztu z ziemią i tworzy z poziomym podłożem kąt $45^\circ$. Oblicz dokładną i przybliżoną (do $0{,}1\ \text{m}$, $\sqrt{2} \approx 1{,}414$) wysokość masztu.'
hint: 'Maszt, ziemia i linka tworzą trójkąt 45°–45°–90°, w którym linka ($12\ \text{m}$) jest przeciwprostokątną!'
steps:
  - label: 'Krok 1 – Związek boków w trójkącie $45^\circ$–$45^\circ$–$90^\circ$'
    text: 'Wysokość masztu $h$ jest przyprostokątną, a linka o długości $12\ \text{m}$ – przeciwprostokątną ($h\sqrt{2}$):'
    eq: 'h\sqrt{2} = 12'
    op: 'Dzielimy obie strony przez $\sqrt{2}$'
    why: 'Wyznaczamy samą wysokość $h$ z równania.'
  - eq: 'h = \frac{12}{\sqrt{2}}'
    op: 'Usuwamy niewymierność z mianownika (mnożymy licznik i mianownik przez $\sqrt{2}$)'
    why: 'Mnożenie przez $\frac{\sqrt{2}}{\sqrt{2}}$ daje w mianowniku liczbę całkowitą $2$ i pozwala skrócić ułamek.'
  - eq: 'h = \frac{12\sqrt{2}}{2} = 6\sqrt{2}\ \text{m}'
    op: 'Podstawiamy przybliżenie $\sqrt{2} \approx 1{,}414$ i zaokrąglamy do $0{,}1\ \text{m}$'
    why: 'W zadaniu poproszono także o przybliżoną wysokość masztu.'
  - label: 'Krok 2 – Wartość przybliżona'
    eq: 'h \approx 6 \cdot 1{,}414 = 8{,}484\ \text{m} \approx 8{,}5\ \text{m}'
result: 'Dokładna wysokość masztu wynosi **$6\sqrt{2}\ \text{m}$**, czyli w przybliżeniu **$8{,}5\ \text{m}$**.'
```

## Sprawdź się przed sprawdzianem

```quiz
title: Test powtórkowy z Rozdziału 1
questions:
  - question: 'Przeciwprostokątna trójkąta prostokątnego ma długość $17\ \text{cm}$, a jedna z przyprostokątnych $15\ \text{cm}$. Jakie jest pole tego trójkąta?'
    options:
      - text: '$60\ \text{cm}^2$'
        correct: true
      - text: '$8\ \text{cm}^2$'
        feedback: '$8\ \text{cm}$ to długość drugiej przyprostokątnej – teraz policz pole: $\frac{1}{2} \cdot 8 \cdot 15$!'
      - text: '$120\ \text{cm}^2$'
        feedback: 'We wzorze na pole trójkąta dzielimy iloczyn przyprostokątnych przez $2$: $\frac{8 \cdot 15}{2} = 60\ \text{cm}^2$.'
      - text: '$127{,}5\ \text{cm}^2$'
        feedback: 'Do pola trójkąta prostokątnego mnożymy dwie PRZYPROSTOKĄTNE ($8$ i $15$), nie przeciwprostokątną ($17$)!'
    explanation: |
      Najpierw z twierdzenia Pitagorasa obliczamy drugą przyprostokątną $b$:

      $$
      b = \sqrt{17^2 - 15^2}
      $$

      $$
      b = \sqrt{289 - 225} = \sqrt{64}
      $$

      $$
      b = 8\ \text{cm}
      $$

      Obliczamy pole trójkąta prostokątnego:

      $$
      P = \frac{1}{2} \cdot 8 \cdot 15 = 60\ \text{cm}^2
      $$
  - question: 'Który trójkąt NIE jest prostokątny?'
    options:
      - text: 'Trójkąt o bokach $6\ \text{cm}$, $9\ \text{cm}$, $11\ \text{cm}$.'
        correct: true
      - text: 'Trójkąt o bokach $6\ \text{cm}$, $8\ \text{cm}$, $10\ \text{cm}$.'
        feedback: '$6^2 + 8^2 = 100$ oraz $10^2 = 100$ – ten trójkąt jest prostokątny.'
      - text: 'Trójkąt o bokach $5\ \text{cm}$, $12\ \text{cm}$, $13\ \text{cm}$.'
        feedback: '$5^2 + 12^2 = 169$ oraz $13^2 = 169$ – ten trójkąt jest prostokątny.'
      - text: 'Trójkąt o bokach $1\ \text{cm}$, $1\ \text{cm}$, $\sqrt{2}\ \text{cm}$.'
        feedback: '$1^2 + 1^2 = 2$ oraz $(\sqrt{2})^2 = 2$ – to trójkąt $45^\circ$–$45^\circ$–$90^\circ$!'
    explanation: |
      Sprawdzamy twierdzenie odwrotne do twierdzenia Pitagorasa dla boków $6$, $9$ i $11$:

      $$
      6^2 + 9^2 = 36 + 81 = 117
      $$

      $$
      11^2 = 121
      $$

      Ponieważ $117 \neq 121$, ten trójkąt nie jest prostokątny.
  - question: 'Trójkąt równoramienny ma podstawę $10\ \text{cm}$ i wysokość opuszczoną na podstawę równą $12\ \text{cm}$. Jaki jest obwód tego trójkąta?'
    options:
      - text: '$36\ \text{cm}$'
        correct: true
      - text: '$13\ \text{cm}$'
        feedback: '$13\ \text{cm}$ ma jedno ramię – dodaj oba ramiona i podstawę: $13 + 13 + 10$!'
      - text: '$26\ \text{cm}$'
        feedback: '$26\ \text{cm}$ to suma samych ramion – pamiętaj o podstawie $10\ \text{cm}$!'
      - text: '$34\ \text{cm}$'
        feedback: 'Sprawdź długość ramienia: połowa podstawy to $5\ \text{cm}$, więc ramię ma $\sqrt{5^2 + 12^2} = 13\ \text{cm}$.'
    explanation: |
      Wysokość dzieli podstawę na połowy po $5\ \text{cm}$. Obliczamy ramię z twierdzenia Pitagorasa:

      $$
      c = \sqrt{5^2 + 12^2} = \sqrt{169}
      $$

      $$
      c = 13\ \text{cm}
      $$

      Dodajemy podstawę i dwa równe ramiona:

      $$
      \text{Obw} = 10 + 13 + 13 = 36\ \text{cm}
      $$
  - question: 'Kwadrat ma pole $18\ \text{cm}^2$. Jaką długość ma przekątna tego kwadratu?'
    options:
      - text: '$6\ \text{cm}$'
        correct: true
      - text: '$3\sqrt{2}\ \text{cm}$'
        feedback: '$3\sqrt{2}\ \text{cm}$ to długość BOKU kwadratu! Przekątna to $3\sqrt{2} \cdot \sqrt{2} = 6\ \text{cm}$.'
      - text: '$9\ \text{cm}$'
        feedback: 'Ze wzoru $P = \frac{d^2}{2}$ otrzymujemy $d^2 = 36$, więc przekątna ma długość $d = 6\ \text{cm}$.'
      - text: '$6\sqrt{2}\ \text{cm}$'
        feedback: 'Kwadrat o przekątnej $6\sqrt{2}\ \text{cm}$ miałby bok $6\ \text{cm}$ i pole $36\ \text{cm}^2$.'
    explanation: |
      Korzystamy ze wzoru na pole kwadratu z przekątną ($P = \frac{d^2}{2}$):

      $$
      \frac{d^2}{2} = 18
      $$

      Mnożymy obie strony przez $2$:

      $$
      d^2 = 36
      $$

      Wyciągamy pierwiastek ($d > 0$):

      $$
      d = 6\ \text{cm}
      $$
  - question: 'Trójkąt równoboczny ma wysokość równą $6\sqrt{3}\ \text{cm}$. Jakie jest jego pole?'
    options:
      - text: '$36\sqrt{3}\ \text{cm}^2$'
        correct: true
      - text: '$18\sqrt{3}\ \text{cm}^2$'
        feedback: 'Skoro $h = \frac{a\sqrt{3}}{2} = 6\sqrt{3}$, to bok $a = 12\ \text{cm}$ (nie $6\ \text{cm}$!).'
      - text: '$72\sqrt{3}\ \text{cm}^2$'
        feedback: 'W polu trójkąta dzielimy przez $2$: $P = \frac{1}{2} \cdot 12 \cdot 6\sqrt{3} = 36\sqrt{3}\ \text{cm}^2$.'
      - text: '$12\sqrt{3}\ \text{cm}^2$'
        feedback: 'Wyznacz najpierw bok $a = 12\ \text{cm}$, a potem wstaw do $P = \frac{a^2\sqrt{3}}{4}$.'
    explanation: |
      Ze wzoru na wysokość trójkąta równobocznego wyznaczamy bok $a$:

      $$
      \frac{a\sqrt{3}}{2} = 6\sqrt{3}
      $$

      $$
      a = 12\ \text{cm}
      $$

      Obliczamy pole trójkąta:

      $$
      P = \frac{12^2\sqrt{3}}{4} = \frac{144\sqrt{3}}{4}
      $$

      $$
      P = 36\sqrt{3}\ \text{cm}^2
      $$
  - question: 'W układzie współrzędnych dane są punkty $K = (-4, 1)$ i $L = (4, 7)$. Jaka jest długość odcinka $KL$?'
    options:
      - text: '$10$'
        correct: true
      - text: '$14$'
        feedback: '$8 + 6 = 14$ to droga po kratkach, a długość odcinka $KL$ to przeciwprostokątna: $\sqrt{8^2 + 6^2}$.'
      - text: '$\sqrt{36} = 6$'
        feedback: 'Zwróć uwagę na ujemną pierwszą współrzędną $K$: od $-4$ do $4$ jest $8$ jednostek, nie $0$!'
      - text: '$\sqrt{28}$'
        feedback: 'Kwadraty przesunięć $\Delta x = 8$ i $\Delta y = 6$ dodajemy: $\sqrt{64 + 36} = 10$.'
    explanation: |
      Wyznaczamy przesunięcia po kratkach w poziomie i w pionie:

      $$
      \Delta x = 4 - (-4) = 8
      $$

      $$
      \Delta y = 7 - 1 = 6
      $$

      Obliczamy długość odcinka $KL$ z twierdzenia Pitagorasa:

      $$
      \lvert KL \rvert = \sqrt{8^2 + 6^2} = \sqrt{100}
      $$

      $$
      \lvert KL \rvert = 10
      $$
```

## Podsumowanie przed sprawdzianem

- Najpierw zawsze **zrób rysunek** i wskaż wyraźnie, który bok leży naprzeciw kąta prostego (przeciwprostokątna!).
- Jeśli w zadaniu pojawiają się kąty **$45^\circ$**, **$30^\circ$** lub **$60^\circ$**, nie męcz się długimi rachunkami – od razu sięgnij po proporcje $a, a, a\sqrt{2}$ albo $a, a\sqrt{3}, 2a$.
- W figurach (trójkąt równoramienny, romb, trapez) szukaj osi symetrii, wysokości i przekątnych – to one wycinają trójkąty prostokątne.
- W układzie współrzędnych licz $\Delta x$ i $\Delta y$ na kratkach i uważaj na znaki współrzędnych ujemnych!
- W zadaniach praktycznych ujednolić jednostki i zawsze sprawdź, czy końcowa liczba ma zdroworozsądkowy sens.
