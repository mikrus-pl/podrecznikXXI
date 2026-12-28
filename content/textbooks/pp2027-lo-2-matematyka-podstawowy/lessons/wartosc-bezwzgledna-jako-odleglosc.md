---
title: "Wartość bezwzględna bez strachu: dlaczego |x − a| to po prostu odległość na osi?"
requirements: ["I.7"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz geometryczny sens wartości bezwzględnej jako odległości na osi liczbowej,
  - zrozumiesz przedziałową definicję wartości bezwzględnej i wyjaśnisz, dlaczego wyrażenie −x dla ujemnego x jest dodatnie,
  - odczytasz wyrażenia typu |x − a| oraz |x + c| jako odległość liczby x od właściwego punktu na osi,
  - uprościsz wyrażenia z wartością bezwzględną (w tym z pierwiastkami i liczbą π), badając najpierw znak wyrażenia w środku.
keywords: [wartość bezwzględna, moduł liczby, odległość na osi liczbowej, definicja przedziałowa, liczby przeciwne, znak wyrażenia, pierwiastki]
---

## Ile pięter przejeżdża winda?

Wyobraź sobie wieżowiec z trzypoziomowym garażem podziemnym. Parter ma numer $0$, poziomy parkingu to $-1$, $-2$ i $-3$, a piętra biurowe to $+1$, $+2$, $+3$ i tak dalej.

Gdy zjeżdżasz windą z parteru ($0$) na poziom $-3$, winda pokonuje dokładnie **trzy kondygnacje** – tyle samo, ile przy wjeździe z parteru na $+3$. Nikt nie mówi, że winda przejechała „minus trzy piętra”. Odległość w fizyce i życiu codziennym nigdy nie jest ujemna: może być równa zero (jeśli stoisz w miejscu) albo dodatnia.

Jeszcze ciekawszy przykład to zimowy termometr. W nocy było $-4^\circ\text{C}$, a w południe $+7^\circ\text{C}$. O ile stopni zmieniła się temperatura? Na osi temperatur między $-4$ a $+7$ mieści się $4$ stopnie do zera i jeszcze $7$ stopni powyżej zera, czyli razem **$11$ stopni** – niezależnie od kolejności odejmowania:

$$
\lvert 7 - (-4) \rvert = 11
$$

$$
\lvert -4 - 7 \rvert = 11
$$

(W pierwszym zapisie dostajemy $\lvert 11 \rvert = 11$, a w drugim $\lvert -11 \rvert = 11$.)

Właśnie po to w matematyce istnieje **wartość bezwzględna** (zwana też **modułem liczby**) – mierzy ona **odległość na osi liczbowej** niezależnie od kierunku. W fizyce, chemii i inżynierii służy do zapisu **błędu pomiaru** (różnicy między wynikiem zmierzonym a prawdziwym) oraz **tolerancji wymiarów**. Zrozumienie jej geometrycznego sensu pozwala w kolejnych lekcjach rozwiązywać równania i nierówności z jednego rysunku oraz bezbłędnie upraszczać wyrażenia z pierwiastkami.

```recap
title: Zanim zaczniesz – trzy rzeczy, na których opiera się ta lekcja
tabs:
  - label: Liczby przeciwne i znaki w wyrażeniach
    text: |
      **Liczba przeciwna** do $x$ (zapisywana jako $-x$) leży po drugiej stronie zera, w tej samej odległości od niego. Minus przed wyrażeniem nie oznacza „liczby ujemnej”, lecz polecenie zmiany znaku na przeciwny.
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
  - label: Przedziały na osi liczbowej
    text: |
      Zapis $x \in (-5; 2)$ oznacza liczby leżące ściśle między $-5$ a $2$, czyli spełniające jednocześnie dwie nierówności: $x > -5$ oraz $x < 2$.
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-i-5
  - label: Porównywanie liczb z pierwiastkami
    text: |
      Dla liczb nieujemnych większy jest pierwiastek z większej liczby: $a < b \iff \sqrt{a} < \sqrt{b}$. Żeby porównać liczbę całkowitą z pierwiastkiem, zapisujemy ją pod pierwiastkiem, np. $3 = \sqrt{9}$.
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
```

## Dlaczego wartość bezwzględna to nie samo „kasowanie minusa”?

Ze szkoły podstawowej wiele osób pamięta szybki skrót: „kreski po prostu kasują znak minus”. Dla konkretnych liczb ten skrót wydaje się działać: $\lvert -5 \rvert = 5$, $\lvert 5 \rvert = 5$, $\lvert 0 \rvert = 0$.

Kłopot zaczyna się w liceum, kiedy między kreskami zamiast gołej liczby pojawia się litera $x$ albo wyrażenie z pierwiastkiem, na przykład $\lvert \sqrt{5} - 3 \rvert$. W zapisie $\lvert x \rvert$ **nie widać żadnego minusa do skasowania**, a przecież pod literą $x$ może kryć się liczba $-5$!

Dlatego matematycy zapisują **definicję przedziałową** wartości bezwzględnej – czyli wzór z klamrą dzielący wszystkie liczby na osobne przypadki (nieujemne i ujemne):

$$
\lvert x \rvert = \begin{cases} x & \text{dla } x \ge 0 \\ -x & \text{dla } x < 0 \end{cases}
$$

**Co tu się tak naprawdę dzieje w dolnej linijce?** Jak wartość bezwzględna – która ma być zawsze nieujemna – może być równa $-x$?!

Cała tajemnica znika w jednej sekundzie, gdy przestaniesz czytać znak minus przed literą jako etykietę „liczba ujemna”. **Znak minus przed wyrażeniem to polecenie: „zmień znak na przeciwny”!**

```derivation
title: 'Sprawdzenie definicji na liczbie ujemnej'
task: '\lvert -5 \rvert'
idea: 'Definicja ma dwie gałęzie: dla liczby nieujemnej $\lvert x \rvert = x$, dla ujemnej $\lvert x \rvert = -x$. Najpierw ustalamy znak liczby w środku, potem wybieramy gałąź. Minus przed $x$ czytamy jako polecenie „weź liczbę przeciwną”.'
steps:
  - eq: '\lvert -5 \rvert'
    op: 'Wybieramy dolną gałąź $\lvert x \rvert = -x$'
    why: '$-5 < 0$, a dla liczby ujemnej definicja każe wziąć $-x$, czyli liczbę przeciwną do $x$. Tutaj $x = -5$.'
  - eq: '\lvert -5 \rvert = -(-5)'
    op: 'Bierzemy liczbę przeciwną do $-5$'
    why: 'Liczba przeciwna leży po drugiej stronie zera, w tej samej odległości od niego. Przeciwną do $-5$ jest $5$, więc dwa minusy dają plus.'
final: '\lvert -5 \rvert = 5'
result: 'Minus w definicji wcale nie robi z liczby czegoś ujemnego – on **odwraca znak liczby, która już była ujemna**, zamieniając ją z powrotem na dodatnią! Jeśli w pudełku $x$ siedzi $-5$, to pudełko $-x$ zawiera $+5$.'
```

```callout
kind: definicja
title: Definicja wartości bezwzględnej (algebraiczna i geometryczna)
text: 'Wartością bezwzględną liczby rzeczywistej $x$ (zapisywaną jako $\lvert x \rvert$) nazywamy samą liczbę $x$, gdy $x \ge 0$, oraz liczbę przeciwną $-x$, gdy $x < 0$. Geometrycznie $\lvert x \rvert$ jest **odległością punktu $x$ od zera** na osi liczbowej.'
```

```callout
kind: uwaga
title: Najważniejsze odkrycie tej lekcji
text: 'Wyrażenie $-x$ NIE musi być ujemne! Jeśli $x = -10$, to $-x = 10 > 0$. Zapamiętaj to raz na zawsze: znak minus przed literą oznacza **liczbę przeciwną**, a nie ujemną.'
```

## Najważniejsza intuicja: |x − a| to po prostu odległość na osi

Skoro $\lvert x \rvert$ to odległość liczby $x$ od zera, to co opisuje wyrażenie $\lvert x - a \rvert$?

Wybierz dowolne dwa punkty na osi liczbowej, na przykład $2$ i $7$. Jaka jest odległość między nimi? Pięć jednostek. Możesz ją policzyć na dwa sposoby – odejmując mniejszą od większej albo większą od mniejszej, a potem biorąc wartość bezwzględną:

```text
                |<-------------- odleglosc: 5 -------------->|
  -----+--------+--------+--------+--------+--------+--------+----->
       1        2        3        4        5        6        7

  |7 - 2| = |5| = 5          oraz          |2 - 7| = |-5| = 5
```

Nie ma znaczenia, czy punkt $x$ leży na prawo od $a$ (wtedy $x - a > 0$), czy na lewo od $a$ (wtedy $x - a < 0$). **Wartość bezwzględna różnicy $\lvert x - a \rvert$ jest zawsze równa odległości między liczbą $x$ a liczbą $a$ na osi liczbowej.**

Zauważ, że nasz pierwszy wzór $\lvert x \rvert$ jest tylko szczególnym przypadkiem tej zasady dla $a = 0$:

$$
\lvert x \rvert = \lvert x - 0 \rvert
$$

### Pułapka ze znakiem plus w środku: co oznacza |x + 3|?

We wzorze na odległość $\lvert x - a \rvert$ między literą $x$ a liczbą $a$ zawsze stoi **minus** (bo odległość liczymy jako różnicę współrzędnych). Co więc zrobić, gdy w zadaniu zobaczysz plus, na przykład $\lvert x + 3 \rvert$?

Wystarczy zamienić plus na **odejmowanie liczby przeciwnej** (dwa minusy dają plus):

$$
\lvert x + 3 \rvert = \lvert x - (-3) \rvert
$$

Teraz wszystko widać jasno: **$\lvert x + 3 \rvert$ oznacza odległość liczby $x$ od liczby $-3$**, a nie od $+3$! Przetestuj oba przypadki (minus i plus w środku) na interaktywnej osi liczbowej poniżej.

```scene
model: matematyka/wartosc-bezwzgledna-odleglosc
title: Wartość bezwzględna to odległość
caption: 'Przeciągnij punkt x (biały) albo środek a (niebieski romb). Łuk to odległość $\lvert x - a \rvert$ – zawsze nieujemna, w którąkolwiek stronę liczysz.'
height: 440
params: { tryb: odleglosc, od: -8, do: 8 }
controls:
  - { id: a, label: 'Środek a', type: slider, min: -8, max: 8, step: 1, value: 0 }
steps:
  - title: Odległość od zera
    text: 'Punkt $-5$ leży $5$ kratek od zera: $\lvert -5 \rvert = 5$. Przeciągnij $x$ na $5$ – łuk ma tę samą długość, bo $\lvert 5 \rvert = 5$.'
    focus: odleglosc
    state: { tryb: odleglosc, a: 0, x: -5 }
  - title: Dwa punkty – 2 i 7
    text: 'Odległość między $2$ a $7$ to $\lvert 7 - 2 \rvert = 5$. Na dole ta sama odległość w drugą stronę: $\lvert 2 - 7 \rvert = \lvert -5 \rvert = 5$. Kreski gubią tylko kierunek.'
    focus: zapis
    state: { tryb: odleglosc, a: 2, x: 7 }
  - title: Termometr – od −4 do 7
    text: 'Z $-4^\circ\text{C}$ do $7^\circ\text{C}$: $4$ stopnie do zera i $7$ powyżej. Razem $\lvert 7 - (-4) \rvert = 11$.'
    focus: odleglosc
    state: { tryb: odleglosc, a: -4, x: 7 }
  - title: Plus w środku – |x + 3|
    text: 'Zapis $\lvert x + 3 \rvert = \lvert x - (-3) \rvert$ mówi: środkiem jest $-3$, a nie $3$. Dla $x = 2$ odległość wynosi $5$.'
    focus: srodek
    state: { tryb: odleglosc, a: -3, x: 2 }
  - title: Test zera
    text: 'Gdzie $\lvert x + 3 \rvert = 0$? Tylko w samym środku: $x = -3$. Punkt od siebie samego jest oddalony o $0$.'
    focus: punkt
    state: { tryb: odleglosc, a: -3, x: -3 }
  - title: 'Twoja kolej'
    text: 'Ustaw środek suwakiem i przeciągaj $x$ na lewo od niego: różnica $x - a$ robi się ujemna, a odległość nadal jest dodatnia.'
    state: { tryb: odleglosc, a: 4, x: 1 }
parts:
  - id: zapis
    name: Rachunek
    text: 'Różnica $x - a$ z podstawionymi liczbami i jej wartość bezwzględna. Pod spodem – odczytany środek: $\lvert x + c \rvert = \lvert x - (-c) \rvert$.'
  - id: os
    name: Oś liczbowa
    text: 'Kliknij albo przeciągnij po osi – punkt $x$ przeskoczy w to miejsce.'
  - id: srodek
    name: Środek a
    text: 'Punkt, od którego mierzymy. We wzorze $\lvert x - a \rvert$ stoi zawsze minus.'
  - id: punkt
    name: Liczba x
    text: 'Przeciągnij ją – łuk i rachunek zmieniają się na bieżąco.'
  - id: odleglosc
    name: Odległość
    text: 'Długość łuku to $\lvert x - a \rvert$. Odległość bywa równa zero albo dodatnia, nigdy ujemna.'
  - id: sprawdzenie
    name: W drugą stronę
    text: '$\lvert a - x \rvert = \lvert x - a \rvert$ – droga z $a$ do $x$ jest tak samo długa jak z $x$ do $a$.'
```

Możesz to błyskawicznie przetestować: odległość punktu od samego siebie musi wynosić $0$. Dla jakiego $x$ wyrażenie $\lvert x + 3 \rvert$ zeruje się? Właśnie dla $x = -3$, ponieważ $-3 + 3 = 0$, a $\lvert 0 \rvert = 0$.

| wyrażenie | zapis w postaci różnicy | interpretacja na osi liczbowej |
|---|---|---|
| $\lvert x \rvert$ | $\lvert x - 0 \rvert$ | odległość liczby $x$ od punktu $0$ |
| $\lvert x - 4 \rvert$ | $\lvert x - 4 \rvert$ | odległość liczby $x$ od punktu $4$ |
| $\lvert x + 3 \rvert$ | $\lvert x - (-3) \rvert$ | odległość liczby $x$ od punktu $-3$ |
| $\lvert x + 1{,}5 \rvert$ | $\lvert x - (-1{,}5) \rvert$ | odległość liczby $x$ od punktu $-1{,}5$ |
| $\lvert 5 - x \rvert$ | $\lvert x - 5 \rvert$ | odległość liczby $x$ od punktu $5$ (odległość jest symetryczna!) |

*(Skąd algebraicznie wiemy, że $\lvert 5 - x \rvert = \lvert x - 5 \rvert$? Wyrażenia $5 - x$ oraz $x - 5$ to liczby przeciwne, bo $5 - x = -(x - 5)$, a każda liczba i liczba do niej przeciwna mają dokładnie tę samą wartość bezwzględną: $\lvert -u \rvert = \lvert u \rvert$.)*

## Jak opuszczać kreski w wyrażeniach typu |√5 − 3|?

W zadaniach z pierwiastkami i liczbą $\pi$ pojawiają się **liczby niewymierne** – takie, których nie da się zapisać jako zwykłego ułamka (mają nieskończone rozwinięcie dziesiętne). Nie policzysz więc środka dokładnie w pamięci jednym ruchem, ale możesz użyć niezawodnego **testu znaku środka**.

```steps
title: Trzy kroki do bezbłędnego opuszczania wartości bezwzględnej
steps:
  - icon: 🔎
    title: 'Krok 1: Zbadaj znak wyrażenia w środku'
    text: 'Sprawdź, czy liczba wewnątrz kresek jest nieujemna ($\ge 0$), czy ujemna ($< 0$). Gdy porównujesz liczbę całkowitą z pierwiastkiem, włącz liczbę pod pierwiastek (np. $3 = \sqrt{9}$, $2\sqrt{3} = \sqrt{12}$).'
  - icon: ✅
    title: 'Krok 2a: Środek jest nieujemny ($\ge 0$)'
    text: 'Opuszczasz kreski **bez zmieniania znaków**. Jeśli przed kreskami stoi znak minus albo mnożenie, zamień kreski na zwykłe nawiasy okrągłe.'
  - icon: 🔄
    title: 'Krok 2b: Środek jest ujemny ($< 0$)'
    text: 'Opuszczasz kreski i **zmieniasz znak całego wyrażenia w środku** (stawiasz minus przed nawiasem). Dla różnicy $u - v$ daje to po prostu odwrócenie kolejności: $-(u - v) = v - u$.'
  - icon: 🎯
    title: 'Krok 3: Szybka kontrola zdrowego rozsądku'
    text: 'Oszacuj swój końcowy wynik w przybliżeniu dziesiętnym. Pojedyncza wartość bezwzględna musi dać liczbę nieujemną!'
done: Zero zgadywania – czysty rachunek znaku!
```

Prześledźmy to na trzech konkretnych przykładach.

### Przykład 1: |√5 − 3|

```derivation
title: 'Przykład 1 – Środek ujemny'
task: '\lvert \sqrt{5} - 3 \rvert'
idea: 'Kreski opuszczamy dopiero wtedy, gdy znamy znak środka: środek nieujemny zostaje bez zmian, ujemny zmienia znak w całości. Żeby porównać $\sqrt{5}$ z $3$ bez kalkulatora, zapisujemy $3$ też jako pierwiastek.'
steps:
  - text: 'Zapisujemy $3$ jako pierwiastek: $3 = \sqrt{9}$, bo $3^2 = 9$. Porównujemy:'
    eq: '\sqrt{5} < \sqrt{9} = 3'
    op: 'Odejmujemy $3$ od obu stron nierówności'
    why: 'Większy jest pierwiastek z większej liczby, a $5 < 9$. Odjęcie tej samej liczby od obu stron nie zmienia kierunku nierówności.'
  - eq: '\sqrt{5} - 3 < 0'
    note: 'Od mniejszej liczby odejmujemy większą ($\sqrt{5} \approx 2{,}24$), więc środek jest ujemny.'
    op: 'Opuszczamy kreski ze zmianą znaku całego środka'
    why: 'Dla środka ujemnego definicja daje $\lvert u \rvert = -u$: bierzemy liczbę przeciwną do całego środka, czyli stawiamy minus przed nawiasem.'
  - eq: '\lvert \sqrt{5} - 3 \rvert = -(\sqrt{5} - 3)'
    op: 'Opuszczamy nawias'
    why: 'Minus przed nawiasem zmienia znak każdego składnika: $+\sqrt{5}$ na $-\sqrt{5}$, a $-3$ na $+3$.'
  - eq: '\lvert \sqrt{5} - 3 \rvert = -\sqrt{5} + 3'
    op: 'Zapisujemy najpierw składnik dodatni'
final: '\lvert \sqrt{5} - 3 \rvert = 3 - \sqrt{5}'
result: 'Kontrola: $3 - 2{,}24 = 0{,}76 > 0$ – wynik jest dodatni, dokładnie tak, jak powinien.'
```

### Przykład 2: |2√3 − 3|

```derivation
title: 'Przykład 2 – Środek dodatni'
task: '\lvert 2\sqrt{3} - 3 \rvert'
idea: 'Najpierw znak środka. Liczby $2\sqrt{3}$ i $3$ zapisujemy jako pojedyncze pierwiastki – wtedy wystarczy porównać liczby pod pierwiastkami.'
steps:
  - eq: '2\sqrt{3} = \sqrt{4} \cdot \sqrt{3}'
    op: 'Mnożymy pierwiastki'
    why: '$2 = \sqrt{4}$, bo $2^2 = 4$. Iloczyn pierwiastków to pierwiastek iloczynu: $\sqrt{a} \cdot \sqrt{b} = \sqrt{a \cdot b}$ – tak „włączamy” czynnik pod pierwiastek.'
  - eq: '2\sqrt{3} = \sqrt{4 \cdot 3} = \sqrt{12}'
    op: 'Porównujemy z $3 = \sqrt{9}$'
    why: 'Większy jest pierwiastek z większej liczby, a $12 > 9$.'
  - eq: '\sqrt{12} > \sqrt{9}'
    note: 'Zatem $2\sqrt{3} > 3$ i środek $2\sqrt{3} - 3$ jest **dodatni** ($\approx 3{,}46 - 3 = 0{,}46 > 0$).'
    op: 'Opuszczamy kreski bez zmiany znaków'
    why: 'Dla środka nieujemnego definicja daje $\lvert u \rvert = u$ – liczba dodatnia sama jest swoją odległością od zera.'
final: '\lvert 2\sqrt{3} - 3 \rvert = 2\sqrt{3} - 3'
result: 'Ponieważ środek jest dodatni, wartość bezwzględną opuszczamy bez zmian: $\lvert 2\sqrt{3} - 3 \rvert = 2\sqrt{3} - 3$.'
```

### Przykład 3: Dwie wartości bezwzględne i minus między nimi

```derivation
title: 'Przykład 3 – Różnica dwóch modułów'
intro: 'Upraszczamy wyrażenie $\lvert \pi - 4 \rvert - \lvert 2 - \pi \rvert$. Wiemy, że $\pi \approx 3{,}14$.'
idea: 'Każdą wartość bezwzględną opuszczamy osobno, po zbadaniu znaku jej środka. Dopiero potem wstawiamy wyniki do różnicy – w nawiasach, bo minus między modułami odejmuje cały drugi wynik.'
parts:
  - label: 'Pierwszy moduł'
    task: '\lvert \pi - 4 \rvert'
    steps:
      - eq: '\pi - 4 < 0'
        note: 'Bo $3{,}14 - 4 = -0{,}86 < 0$.'
        op: 'Środek ujemny – zmieniamy znak całego środka'
        why: 'Dla środka ujemnego $\lvert u \rvert = -u$. Zmiana znaku różnicy odwraca jej kolejność: $-(\pi - 4) = -\pi + 4 = 4 - \pi$.'
    final: '\lvert \pi - 4 \rvert = 4 - \pi'
  - label: 'Drugi moduł'
    task: '\lvert 2 - \pi \rvert'
    steps:
      - eq: '2 - \pi < 0'
        note: 'Bo $2 - 3{,}14 = -1{,}14 < 0$.'
        op: 'Środek ujemny – zmieniamy znak całego środka'
        why: 'Tak samo jak wyżej: $-(2 - \pi) = \pi - 2$.'
    final: '\lvert 2 - \pi \rvert = \pi - 2'
  - label: 'Różnica'
    task: '\lvert \pi - 4 \rvert - \lvert 2 - \pi \rvert'
    steps:
      - eq: '\lvert \pi - 4 \rvert - \lvert 2 - \pi \rvert = (4 - \pi) - (\pi - 2)'
        op: 'Opuszczamy nawiasy'
        why: 'Odejmujemy cały drugi nawias, więc minus zmienia znak każdego jego składnika: $+\pi$ na $-\pi$, a $-2$ na $+2$. Bez nawiasu zmiana znaku przy $2$ by zginęła.'
      - eq: '(4 - \pi) - (\pi - 2) = 4 - \pi - \pi + 2'
        op: 'Redukujemy wyrazy podobne: $4 + 2 = 6$, $-\pi - \pi = -2\pi$'
    final: '\lvert \pi - 4 \rvert - \lvert 2 - \pi \rvert = 6 - 2\pi'
result: 'Wartość wyrażenia wynosi $6 - 2\pi$ (kontrola numeryczna: ok. $0{,}86 - 1{,}14 = -0{,}28$ oraz $6 - 2 \cdot 3{,}14 = -0{,}28$). **Pojedyncza wartość bezwzględna nigdy nie jest ujemna, ale różnica dwóch wartości bezwzględnych jak najbardziej może być ujemna!**'
```

```callout
kind: ciekawostka
title: 'Tajna więź z pierwiastkiem: √(a²) = |a|'
text: |
  Ile wynosi $\sqrt{(-5)^2}$? Wielu uczniów automatycznie „skraca” pierwiastek z kwadratem i pisze $-5$. To błąd! Najpierw podnosisz do kwadratu: $(-5)^2 = 25$, a potem bierzesz **pierwiastek arytmetyczny** (czyli zawsze nieujemny wynik pierwiastkowania): $\sqrt{25} = 5$. Dla **każdej** liczby rzeczywistej $a$ zachodzi fundamentalna równość:

  $$
  \sqrt{a^2} = \lvert a \rvert
  $$

  Dzięki temu bez trudu uprościsz na przykład wyrażenie $\sqrt{(2 - \sqrt{7})^2}$: najpierw zamieniasz je na $\lvert 2 - \sqrt{7} \rvert$, a ponieważ $2 < \sqrt{7}$, zmieniasz znak wnętrza i otrzymujesz $\sqrt{7} - 2$.
```

## Pięć własności, które warto mieć pod ręką

Każda własność wartości bezwzględnej ma natychmiastowe uzasadnienie geometryczne:

- **Nieujemność:** $\lvert x \rvert \ge 0$, przy czym $\lvert x \rvert = 0 \iff x = 0$ (odległość jest zerowa wyłącznie wtedy, gdy punkt stoi w samym zerze).
- **Symetria względem zera:** $\lvert -x \rvert = \lvert x \rvert$ oraz $\lvert a - b \rvert = \lvert b - a \rvert$ (droga z $a$ do $b$ ma taką samą długość jak droga z $b$ do $a$).
- **Mnożenie:** $\lvert a \cdot b \rvert = \lvert a \rvert \cdot \lvert b \rvert$ (np. $\lvert -3 \cdot 5 \rvert = 15$, czyli dokładnie tyle samo co $3 \cdot 5$).
- **Dzielenie:** $\left\lvert \frac{a}{b} \right\rvert = \frac{\lvert a \rvert}{\lvert b \rvert}$ dla $b \neq 0$.
- **Uwaga na dodawanie!** Wartość bezwzględna sumy **nie zawsze** jest równa sumie wartości bezwzględnych. Sprawdź dla $a = 3$ i $b = -5$: wartość bezwzględna sumy to $\lvert -2 \rvert = 2$, a suma wartości bezwzględnych to $3 + 5 = 8$. Zawsze zachodzi **nierówność trójkąta** $\lvert a + b \rvert \le \lvert a \rvert + \lvert b \rvert$ (droga wprost nie jest dłuższa niż suma dwóch odcinków – w liczbach różne znaki mogą się częściowo znosić).

## Poćwicz samodzielnie

```reveal
title: 'Zadanie 1 – Pierwiastek kontra liczba całkowita'
prompt: |
  Zapisz wyrażenie bez znaku wartości bezwzględnej i doprowadź do najprostszej postaci:

  $$
  \lvert 4 - \sqrt{20} \rvert
  $$
hint: 'Zamień $4$ na pierwiastek: $4 = \sqrt{16}$. Porównaj $\sqrt{16}$ z $\sqrt{20}$, aby ustalić znak środka.'
idea: 'Najpierw znak środka: zapisujemy $4$ jako pierwiastek i porównujemy liczby pod pierwiastkami. Środek ujemny – kreski opuszczamy ze zmianą znaku całego środka, a na koniec upraszczamy pierwiastek.'
steps:
  - eq: '4 = \sqrt{16} < \sqrt{20}'
    op: 'Odejmujemy $\sqrt{20}$ od obu stron nierówności'
    why: '$4 = \sqrt{16}$, bo $4^2 = 16$. Większy jest pierwiastek z większej liczby, więc $4 < \sqrt{20}$. Odjęcie tej samej liczby od obu stron nie zmienia kierunku nierówności.'
  - eq: '4 - \sqrt{20} < 0'
    op: 'Opuszczamy kreski ze zmianą znaku całego środka'
    why: 'Dla środka ujemnego definicja daje $\lvert u \rvert = -u$ – stawiamy minus przed całym nawiasem.'
  - eq: '\lvert 4 - \sqrt{20} \rvert = -(4 - \sqrt{20})'
    op: 'Opuszczamy nawias'
    why: 'Minus zmienia znak każdego składnika: $-4 + \sqrt{20}$, czyli $\sqrt{20} - 4$ – kolejność w różnicy się odwraca.'
  - eq: '\lvert 4 - \sqrt{20} \rvert = \sqrt{20} - 4'
    op: 'Wyłączamy czynnik przed znak pierwiastka'
    why: '$20 = 4 \cdot 5$, a pierwiastek z iloczynu to iloczyn pierwiastków: $\sqrt{20} = \sqrt{4} \cdot \sqrt{5} = 2\sqrt{5}$. Wybieramy $4$, bo to kwadrat liczby naturalnej.'
final: '\lvert 4 - \sqrt{20} \rvert = 2\sqrt{5} - 4'
result: 'Najprostsza postać wyrażenia to $2\sqrt{5} - 4$. (Kontrola: $\sqrt{20} \approx 4{,}47$, więc wynik to ok. $0{,}47 > 0$.)'
```

```reveal
title: 'Zadanie 2 – Suma dwóch odległości – algebra i geometria w jednym!'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  \lvert \sqrt{10} - 3 \rvert + \lvert \sqrt{10} - 4 \rvert
  $$
hint: 'Porównaj $\sqrt{10}$ z liczbami $3 = \sqrt{9}$ oraz $4 = \sqrt{16}$. Zastanów się też, co ta suma oznacza na osi liczbowej!'
idea: 'Znak obu środków zależy od tego, gdzie na osi leży $\sqrt{10}$ względem $3$ i $4$. Najpierw to położenie, potem każdy moduł osobno, na końcu suma.'
parts:
  - label: 'Gdzie leży $\sqrt{10}$?'
    task: '\sqrt{9} < \sqrt{10} < \sqrt{16}'
    steps:
      - eq: '\sqrt{9} < \sqrt{10} < \sqrt{16}'
        op: 'Liczymy pierwiastki z $9$ i $16$'
        why: 'Większy jest pierwiastek z większej liczby, a $9 < 10 < 16$. Liczby $9$ i $16$ wybieramy, bo to kwadraty liczb całkowitych najbliższe $10$.'
    final: '3 < \sqrt{10} < 4'
  - label: 'Pierwszy moduł'
    task: '\lvert \sqrt{10} - 3 \rvert'
    steps:
      - eq: '\sqrt{10} - 3 > 0'
        note: 'Bo $\sqrt{10} > 3$.'
        op: 'Opuszczamy kreski bez zmiany znaku'
        why: 'Dla środka nieujemnego $\lvert u \rvert = u$.'
    final: '\lvert \sqrt{10} - 3 \rvert = \sqrt{10} - 3'
  - label: 'Drugi moduł'
    task: '\lvert \sqrt{10} - 4 \rvert'
    steps:
      - eq: '\sqrt{10} - 4 < 0'
        note: 'Bo $\sqrt{10} < 4$.'
        op: 'Opuszczamy kreski ze zmianą znaku'
        why: 'Dla środka ujemnego $\lvert u \rvert = -u$, a zmiana znaku różnicy odwraca kolejność: $-(\sqrt{10} - 4) = 4 - \sqrt{10}$.'
    final: '\lvert \sqrt{10} - 4 \rvert = 4 - \sqrt{10}'
  - label: 'Suma'
    task: '\lvert \sqrt{10} - 3 \rvert + \lvert \sqrt{10} - 4 \rvert'
    steps:
      - eq: '\lvert \sqrt{10} - 3 \rvert + \lvert \sqrt{10} - 4 \rvert = (\sqrt{10} - 3) + (4 - \sqrt{10})'
        op: 'Redukujemy $+\sqrt{10}$ i $-\sqrt{10}$'
        why: 'Przed nawiasami stoi plus, więc znaki zostają. $\sqrt{10}$ i $-\sqrt{10}$ to liczby przeciwne – razem dają $0$. Zostaje $-3 + 4 = 1$.'
    final: '\lvert \sqrt{10} - 3 \rvert + \lvert \sqrt{10} - 4 \rvert = 1'
result: 'Wartość wyrażenia wynosi **$1$**. **Bonus geometryczny:** to suma odległości punktu $\sqrt{10}$ od $3$ oraz od $4$. Skoro $\sqrt{10}$ leży pomiędzy $3$ a $4$, oba odcinki tworzą dokładnie cały odcinek $[3; 4]$ o długości $4 - 3 = 1$!'
```

```reveal
title: 'Zadanie 3 – Opuszczanie modułów dla x z danego przedziału'
prompt: |
  Zapisz wyrażenie bez znaku wartości bezwzględnej, wiedząc, że $x \in (-5; 2)$:

  $$
  \lvert x - 2 \rvert + \lvert x + 5 \rvert
  $$
hint: 'Wybierz próbną liczbę z przedziału $(-5; 2)$, na przykład $x = 0$, żeby błyskawicznie sprawdzić znak każdego ze środków (albo sprawdź nierówności $-5 < x < 2$).'
idea: 'Przedział $(-5; 2)$ to dwie nierówności: $x > -5$ i $x < 2$. Przekształcamy każdą tak, żeby po jednej stronie stał środek modułu, a po drugiej $0$ – wtedy znamy jego znak. Potem każdy moduł opuszczamy osobno i dodajemy.'
parts:
  - label: 'Pierwszy moduł'
    task: '\lvert x - 2 \rvert'
    steps:
      - eq: 'x < 2'
        op: 'Odejmujemy $2$ od obu stron'
        why: 'Odjęcie tej samej liczby od obu stron nie zmienia kierunku nierówności.'
      - eq: 'x - 2 < 0'
        op: 'Środek ujemny – zmieniamy znak całego środka'
        why: 'Dla każdego $x$ z przedziału środek jest ujemny, więc $\lvert x - 2 \rvert = -(x - 2)$. Zmiana znaku odwraca kolejność różnicy.'
    final: '\lvert x - 2 \rvert = 2 - x'
  - label: 'Drugi moduł'
    task: '\lvert x + 5 \rvert'
    steps:
      - eq: 'x > -5'
        op: 'Dodajemy $5$ do obu stron'
        why: 'Dodanie tej samej liczby do obu stron nie zmienia kierunku nierówności.'
      - eq: 'x + 5 > 0'
        op: 'Środek dodatni – opuszczamy kreski bez zmiany'
        why: 'Dla środka nieujemnego $\lvert u \rvert = u$.'
    final: '\lvert x + 5 \rvert = x + 5'
  - label: 'Suma'
    task: '\lvert x - 2 \rvert + \lvert x + 5 \rvert'
    steps:
      - eq: '\lvert x - 2 \rvert + \lvert x + 5 \rvert = (2 - x) + (x + 5)'
        op: 'Redukujemy: $-x + x = 0$ oraz $2 + 5 = 7$'
        why: '$-x$ i $x$ to liczby przeciwne – znoszą się, więc wynik w ogóle nie zależy od $x$.'
    final: '\lvert x - 2 \rvert + \lvert x + 5 \rvert = 7'
result: 'Dla każdego $x \in (-5; 2)$ wartość wyrażenia jest stała i wynosi **$7$**. Geometrycznie to suma odległości punktu $x$ od końców odcinka $[-5; 2]$, zawsze równa jego długości: $2 - (-5) = 7$.'
```

```match
title: 'Dopasuj wyrażenie do jego sensu geometrycznego lub uproszczonej postaci'
pairs:
  - { left: '$\lvert x + 7 \rvert$', right: 'odległość liczby $x$ od liczby $-7$' }
  - { left: '$\lvert x - 7 \rvert$', right: 'odległość liczby $x$ od liczby $7$' }
  - { left: '$\lvert \sqrt{7} - 3 \rvert$', right: '$3 - \sqrt{7}$' }
  - { left: '$\lvert \sqrt{11} - 3 \rvert$', right: '$\sqrt{11} - 3$' }
  - { left: '$\lvert x \rvert$ dla $x < 0$', right: '$-x$ (liczba dodatnia)' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'W definicji wartości bezwzględnej dla $x < 0$ piszemy $\lvert x \rvert = -x$. Dlaczego wynik tej gałęzi nie jest liczbą ujemną?'
    options:
      - text: 'Bo dla $x < 0$ wartość bezwzględna rzeczywiście bywa ujemna.'
        feedback: 'Wartość bezwzględna to odległość na osi – nigdy nie jest ujemna!'
      - text: 'Bo minus przed literą zawsze można pominąć.'
        feedback: 'Nie wolno pomijać minusa! Dla $x = -5$ samo $x$ to $-5$, dopiero liczba przeciwna $-(-5)$ daje poprawny wynik $5$.'
      - text: 'Bo znak minus przed $x$ zmienia znak liczby ujemnej na przeciwny, więc dla $x < 0$ wyrażenie $-x$ jest dodatnie.'
        correct: true
      - text: 'Bo $x$ w definicji musi być większe od zera.'
        feedback: 'W dolnej gałęzi definicji wyraźnie zakładamy $x < 0$, czyli liczby ujemne.'
    explanation: 'Jeśli $x$ jest ujemne (np. $x = -5$), to liczba przeciwna $-x$ wynosi $-(-5)$, czyli $5$, i jest liczbą dodatnią.'
  - question: 'Wyrażenie $\lvert x + 4 \rvert$ oznacza na osi liczbowej:'
    options:
      - text: 'odległość liczby $x$ od liczby $-4$'
        correct: true
      - text: 'odległość liczby $x$ od liczby $4$'
        feedback: 'Odległość od liczby $4$ zapisujemy jako $\lvert x - 4 \rvert$. Zauważ, że $\lvert x + 4 \rvert = \lvert x - (-4) \rvert$.'
      - text: 'sumę odległości liczby $x$ od $0$ i od $4$'
        feedback: 'Tę sumę zapisalibyśmy jako $\lvert x \rvert + \lvert x - 4 \rvert$. Tutaj mamy jedną wartość bezwzględną.'
      - text: 'odległość liczby $x$ od zera powiększoną o $4$'
        feedback: 'To byłoby $\lvert x \rvert + 4$, z czwórką poza kreskami wartości bezwzględnej.'
    explanation: 'Zapisując plus jako podwójny minus, otrzymujemy $\lvert x + 4 \rvert = \lvert x - (-4) \rvert$, czyli odległość punktu $x$ od $-4$.'
  - question: 'Która z poniższych liczb jest równa $\lvert 2 - \sqrt{6} \rvert$?'
    options:
      - text: '$2 - \sqrt{6}$'
        feedback: 'Sprawdź znak! Skoro $2 = \sqrt{4} < \sqrt{6}$, to $2 - \sqrt{6} < 0$, więc trzeba zmienić znak całego wyrażenia.'
      - text: '$\sqrt{6} - 2$'
        correct: true
      - text: '$2 + \sqrt{6}$'
        feedback: 'Wartość bezwzględna nie zamienia minusa między składnikami na plus – zmienia znak **całego** wyrażenia: $-(2 - \sqrt{6}) = \sqrt{6} - 2$.'
      - text: '$-2 - \sqrt{6}$'
        feedback: 'To liczba ujemna, a wartość bezwzględna jest zawsze nieujemna.'
    explanation: |
      Ponieważ $2 = \sqrt{4}$ oraz $\sqrt{4} < \sqrt{6}$, wyrażenie $2 - \sqrt{6}$ jest ujemne.

      Opuszczamy kreski wartości bezwzględnej ze zmianą znaku całego środka:

      $$
      \lvert 2 - \sqrt{6} \rvert = -(2 - \sqrt{6})
      $$

      Po opuszczeniu nawiasu otrzymujemy:

      $$
      \lvert 2 - \sqrt{6} \rvert = \sqrt{6} - 2
      $$
  - question: 'Ile wynosi wartość wyrażenia $\lvert \sqrt{3} - 2 \rvert + \lvert \sqrt{3} - 1 \rvert$?'
    options:
      - text: '$2\sqrt{3} - 3$'
        feedback: 'Zwróć uwagę na pierwszy moduł: $\sqrt{3} \approx 1{,}73 < 2$, więc $\sqrt{3} - 2$ jest ujemne i musi zmienić znak na $2 - \sqrt{3}$.'
      - text: '$3 - 2\sqrt{3}$'
        feedback: 'W drugim module $\sqrt{3} > 1$, więc $\lvert \sqrt{3} - 1 \rvert = \sqrt{3} - 1$ bez zmiany znaku.'
      - text: '$3$'
        feedback: 'Po zredukowaniu $-\sqrt{3}$ oraz $+\sqrt{3}$ zostaje różnica $2 - 1 = 1$.'
      - text: '$1$'
        correct: true
    explanation: |
      Ponieważ $1 < \sqrt{3} < 2$, pierwsze wnętrze jest ujemne, a drugie dodatnie:

      $$
      \lvert \sqrt{3} - 2 \rvert = 2 - \sqrt{3}
      $$

      $$
      \lvert \sqrt{3} - 1 \rvert = \sqrt{3} - 1
      $$

      Dodajemy oba wyrażenia:

      $$
      (2 - \sqrt{3}) + (\sqrt{3} - 1) = 1
      $$

      Geometrycznie to długość całego odcinka $[1; 2]$.
```

## Podsumowanie

- **Geometrycznie** wartość bezwzględna $\lvert x - a \rvert$ to dokładnie **odległość między liczbą $x$ a liczbą $a$** na osi liczbowej (dla $a = 0$ dostajemy $\lvert x \rvert$ – odległość od zera).
- **W definicji przedziałowej** zapis $\lvert x \rvert = -x$ dla $x < 0$ nie oznacza liczby ujemnej, lecz **zmianę znaku liczby już ujemnej** na przeciwny (np. dla $x = -5$ mamy $-(-5) = 5$).
- Widząc plus wewnątrz kresek, zawsze zamień go na podwójny minus: $\lvert x + c \rvert = \lvert x - (-c) \rvert$, czyli odległość od liczby ujemnej $-c$.
- Aby bezbłędnie opuścić wartość bezwzględną z wyrażenia (np. $\lvert \sqrt{5} - 3 \rvert$), **najpierw zbadaj znak środka**: jeśli środek jest nieujemny, zostawiasz go bez zmian; jeśli jest ujemny, zmieniasz znak każdego składnika.
- Dla każdej liczby rzeczywistej zachodzi $\sqrt{a^2} = \lvert a \rvert$, a pojedyncza wartość bezwzględna nigdy nie daje wyniku ujemnego.
