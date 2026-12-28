---
title: 'Zadania optymalizacyjne z pochodną: od modelu do weryfikacji ekstremum'
requirements: ["XIII.6"]
minutes: 45
status: szkic
goals:
  - przełożysz złożony problem praktyczny lub geometryczny na funkcję celu jednej zmiennej z realistyczną dziedziną wynikającą z warunków zadania,
  - wyznaczysz maksimum lub minimum globalne funkcji wielomianowych i wymiernych za pomocą pochodnej oraz uzasadnisz, że punkt stacjonarny daje ekstremum globalne,
  - rozwiążesz zadania optymalizacyjne na przedziale domkniętym, porównując punkty stacjonarne z wartościami na krańcach przedziału,
  - ocenisz adekwatność modelu matematycznego i wskażesz jego praktyczne ograniczenia.
keywords: [optymalizacja, funkcja celu, zmienna decyzyjna, dziedzina modelu, ekstremum globalne, przedział domknięty, weryfikacja ekstremum, model matematyczny, maksymalna objętość, minimalne pole]
---

## Dlaczego wierzchołek paraboli przestaje wystarczać?

Inżynierowie, architekci i ekonomiści codziennie rozwiązują zadania **optymalizacyjne** – czyli szukają najlepszej możliwej wartości (największej pojemności, najmniejszego zużycia surowca albo najniższego kosztu) w granicach realnych ograniczeń. Na maturze rozszerzonej zadanie optymalizacyjne z pochodną należy do najwyżej punktowanych zadań otwartych.

Zobacz ten mechanizm na konkretnym projekcie opakowania. Masz kwadratowy arkusz sztywnej tektury o wymiarach $12\text{ dm} \times 12\text{ dm}$. Z każdego z czterech narożników wycinasz identyczny kwadrat o boku $x$, a pozostałe paski zaginasz w górę, tworząc otwarte pudełko.

Z obu końców każdego boku arkusza ubywa po $x\text{ dm}$, więc dno pudełka jest kwadratem o boku $12 - 2x$, a wysokość wynosi $x$. Objętość pudełka opisuje więc **funkcja celu** – czyli wzór wielkości, którą chcemy zmaksymalizować – zapisana jako $V(x) = x(12 - 2x)^2$. Ponieważ oba wymiary muszą być dodatnie ($x > 0$ i $12 - 2x > 0$), **dziedziną praktyczną (dziedziną modelu)** jest przedział otwarty $(0, 6)$, a nie całe $\mathbb{R}$.

| Długość cięcia $x$ | Bok dna $12 - 2x$ | Objętość pudełka $V(x)$ |
|---|---|---|
| $1\text{ dm}$ | $10\text{ dm}$ | $1 \cdot 10^2 = 100\text{ dm}^3$ |
| $2\text{ dm}$ | $8\text{ dm}$ | $2 \cdot 8^2 = 128\text{ dm}^3$ |
| $3\text{ dm}$ | $6\text{ dm}$ | $3 \cdot 6^2 = 108\text{ dm}^3$ |
| $4\text{ dm}$ | $4\text{ dm}$ | $4 \cdot 4^2 = 64\text{ dm}^3$ |
| $6\text{ dm}$ | $0\text{ dm}$ | $6 \cdot 0^2 = 0\text{ dm}^3$ |

Widać wyraźny kompromis: zbyt małe cięcie $x$ daje płytką tackę, a zbyt duże niszczy dno. Na poziomie podstawowym funkcję celu dało się zapisać jako funkcję kwadratową i wystarczał wierzchołek paraboli $p = -\frac{b}{2a}$.

Po wymnożeniu nawiasu nasza objętość ma jednak postać $V(x) = 4x^3 - 48x^2 + 144x$ – to **wielomian trzeciego stopnia**, a przy minimalizowaniu blachy na zbiornik pojawią się **funkcje wymierne** typu $\frac{128}{a}$. Wzór na wierzchołek paraboli tu nie działa. Dopiero **pochodna** pokazuje, gdzie funkcja rośnie ($V'(x) > 0$), gdzie maleje ($V'(x) < 0$) i gdzie osiąga szczyt. Przetestuj ten kompromis na scenie poniżej.

```scene
model: matematyka/optymalizacja-puszka-i-pole
title: Pudełko z arkusza – płytka tacka czy wąski kubek?
caption: 'Suwak x zmienia bok wyciętych narożników. Arkusz i złożone pudełko rysują się w skali, a punkt (x, V(x)) wędruje po wykresie objętości. Punkt na wykresie też można przeciągać.'
height: 460
params: { model: pudelko, bok: 12 }
controls:
  - { id: x, label: 'x – bok wyciętego kwadratu', type: slider, min: 0.1, max: 5.9, step: 0.1, value: 1, unit: dm }
  - { id: pochodna, label: Pokaż wartość pochodnej, type: toggle, value: false }
  - { id: optimum, label: Zaznacz największą objętość, type: toggle, value: false }
steps:
  - title: Płytka tacka
    text: 'Wycinamy narożniki $1 \times 1$. Dno ma $10 \times 10$ dm, ale ścianki tylko $1$ dm: objętość $100\text{ dm}^3$.'
    focus: bryla
    state: { x: 1, pochodna: false, optimum: false }
  - title: Wysokie ścianki, małe dno
    text: 'Narożniki $4 \times 4$: ścianki wysokie, ale dno skurczyło się do $4 \times 4$. Objętość spadła do $64\text{ dm}^3$.'
    focus: bryla
    state: { x: 4, pochodna: false, optimum: false }
  - title: Gdzieś pomiędzy
    text: 'Dla $x = 2$: $2 \cdot 8^2 = 128\text{ dm}^3$. Punkt na wykresie jest wyżej niż dla $1$ i $4$. Ale czy to dokładnie szczyt, a nie na przykład $x = 1{,}9$?'
    state: { x: 2, pochodna: false, optimum: false }
  - title: Pochodna mówi, w którą stronę iść
    text: 'Kawałek stycznej jest limonkowy, gdy objętość rośnie. Dla $x = 1{,}5$: $V''(1{,}5) = 27 > 0$ – opłaca się ciąć głębiej.'
    state: { x: 1.5, pochodna: true, optimum: false }
  - title: Za głęboko
    text: 'Dla $x = 2{,}5$: $V''(2{,}5) = -21 < 0$. Objętość już maleje.'
    state: { x: 2.5, pochodna: true, optimum: false }
  - title: Zmiana znaku w jednym miejscu
    text: 'Pochodna zmienia znak z plusa na minus dokładnie w $x = 2$, gdzie $V''(2) = 0$. W całej dziedzinie $(0, 6)$ funkcja najpierw rośnie, potem maleje – więc $128\text{ dm}^3$ to największa możliwa objętość.'
    state: { x: 2, pochodna: true, optimum: true }
parts:
  - id: arkusz
    name: Arkusz tektury
    text: 'Kwadrat $12 \times 12$ dm. Niebieski środek to przyszłe dno, fioletowe paski – ścianki, puste narożniki są wycięte.'
  - id: bryla
    name: Złożone pudełko
    text: 'Dno $(12 - 2x) \times (12 - 2x)$ i wysokość $x$, narysowane w skali.'
  - id: wykres-celu
    name: 'Wykres $V(x)$'
    text: 'Funkcja celu: objętość w zależności od boku wyciętego kwadratu.'
  - id: punkt-celu
    name: 'Punkt $(x, V(x))$'
    text: 'Bieżący projekt. Kolor kawałka stycznej to znak pochodnej.'
  - id: dziedzina
    name: 'Dziedzina modelu $(0, 6)$'
    text: 'Oba wymiary muszą być dodatnie: $x > 0$ i $12 - 2x > 0$. Krańce nie należą do dziedziny.'
  - id: optimum
    name: Największa objętość
    text: 'Punkt, w którym pochodna zmienia znak z plusa na minus.'
  - id: rachunek
    name: Rachunek
    text: 'Wymiary pudełka, objętość i – po włączeniu – wartość pochodnej.'
```

Samo obliczenie $f'(x) = 0$ nie wystarcza jednak do pełnego rozwiązania. Trzeba też zbudować poprawny model, wyznaczyć realistyczną dziedzinę, udowodnić wartość największą lub najmniejszą w całej dziedzinie oraz ocenić uproszczenia modelu.

```recap
title: Zanim zaczniesz – przypomnij sobie optymalizację kwadratową, bryły i podobieństwo
prompt: Otwórz zakładki, aby odświeżyć narzędzia z poziomu podstawowego, z których będziemy dziś budować funkcje celu i równania wiążące zmienne.
tabs:
  - label: Optymalizacja z funkcją kwadratową
    text: 'Każde zadanie optymalizacyjne zaczyna się tak samo: wybieramy zmienną $x$, wyrażamy pozostałe wielkości przez $x$ za pomocą danych z treści, wyznaczamy dziedzinę (długości i wymiary muszą być dodatnie!) i zapisujemy funkcję celu jednej zmiennej.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/optymalizacja-z-funkcja-kwadratowa
    linkLabel: Wróć do optymalizacji z funkcją kwadratową
  - label: Pola i objętości brył
    text: 'Dla graniastosłupa prostego objętość wynosi $V = P_p \cdot H$, a pole całkowite $P_c = 2P_p + P_b$ (dla zbiornika otwartego bez wieczka bierzemy tylko jedną podstawę: $P = P_p + P_b$). Dla prostopadłościanu o krawędziach $a, b, c$ mamy $V = abc$.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/pola-i-objetosci-graniastoslupow-i-ostroslupow
    linkLabel: Wróć do pól i objętości brył
  - label: Trójkąty podobne
    text: 'Gdy wpisujemy prostokąt w trójkąt lub walec w stożek, proporcje odpowiednich boków i wysokości w trójkątach podobnych dostarczają brakującego równania wiążącego wysokość z szerokością.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: Wróć do trójkątów podobnych
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Schemat budowania modelu z poziomu podstawowego pozostaje bez zmian – jedynie etap szukania wierzchołka paraboli zastępujemy badaniem znaku pochodnej $f''(x)$ w całej dziedzinie modelu.'
```

## Sześć kroków od problemu praktycznego do zweryfikowanego optimum

Zanim ułożysz schemat, rozróżnij cztery pojęcia używane w każdym zadaniu optymalizacyjnym:
- **Zmienna decyzyjna** to wielkość, którą możemy swobodnie dobrać w projekcie (np. bok wycinanego kwadratu $x$). **Więzy** to równania z treści zadania, które wiążą pozostałe niewiadome z tą zmienną.
- **Punkt stacjonarny** to argument $x_0$, w którym pochodna wynosi zero ($f'(x_0) = 0$), czyli styczna do wykresu jest pozioma.
- **Ekstremum lokalne** to największa lub najmniejsza wartość jedynie w bliskim sąsiedztwie danego punktu. **Ekstremum globalne** to absolutnie największa lub najmniejsza wartość w całej dziedzinie modelu – punkt stacjonarny wskazuje dopiero kandydata na ekstremum lokalne, a nie gotowe rozwiązanie.

Dobrze rozwiązane zadanie przypomina raport inżynierski: pokazuje dokładnie zmienną, ograniczenia, dowód najlepszej wartości w całej dziedzinie oraz granice modelu.

```steps
title: Kompletny schemat rozwiązywania zadań optymalizacyjnych
done: Schemat opanowany
steps:
  - title: Nazwij zmienną decyzyjną i zapisz więzy
    text: 'Oznacz jedną wielkość literą (np. $x$ lub $a$), a pozostałe niewiadome uzależnij od niej za pomocą równości z treści zadania (np. ustalonej objętości, sumy krawędzi albo równania krzywej).'
  - title: Wyznacz dziedzinę modelu
    text: 'Zapisz wszystkie ograniczenia geometryczne i praktyczne (np. $x > 0$ oraz $12 - 2x > 0$). Zwróć baczną uwagę, czy dziedzina jest przedziałem otwartym $(a, b)$, czy domkniętym $\langle a, b \rangle$.'
  - title: Zbuduj funkcję celu jednej zmiennej
    text: 'Podstaw wyznaczone zależności do wzoru na wielkość, którą maksymalizujesz lub minimalizujesz (objętość, pole, koszt, odległość). Uprość wzór przed różniczkowaniem.'
  - title: Wyznacz pochodną i kandydatów z dziedziny
    text: 'Oblicz $f''(x)$, rozwiąż równanie $f''(x) = 0$ i odrzuć wszystkie rozwiązania leżące poza dziedziną $D$.'
  - title: Zweryfikuj ekstremum globalne
    text: 'Zbadaj znak pochodnej $f''(x)$ w całej dziedzinie $D$, aby udowodnić, że w punkcie $x_0$ funkcja naprawdę osiąga wartość największą (lub najmniejszą), a nie przeciwne ekstremum albo punkt bez ekstremum. Na przedziale domkniętym $\langle a, b \rangle$ porównaj dodatkowo wartości na obu krańcach!'
  - title: Sformułuj odpowiedź i oceń model
    text: 'Podaj dokładnie to, o co pyta treść (wymiary, największą objętość lub minimalny koszt – zawsze z jednostkami!) i oceń, jakie uproszczenia zawiera model w odniesieniu do rzeczywistości.'
```

```callout
kind: uwaga
title: Samo przyrównanie pochodnej do zera nie daje pełnego uzasadnienia
text: |
  Na egzaminie maturalnym i w rzetelnej analizie **nie wolno** zakończyć rozwiązania po wyliczeniu pierwiastka z równania $f'(x) = 0$. Punkt stacjonarny może okazać się:
  - **minimum zamiast oczekiwanego maksimum** (lub odwrotnie),
  - punktem, w którym pochodna w ogóle **nie zmienia znaku**,
  - tylko ekstremum **lokalnym**, podczas gdy na krańcu przedziału domkniętego funkcja przyjmuje jeszcze lepszą wartość.

  Zawsze pokaż jawnie znak pochodnej $f'(x)$ na lewo i na prawo od punktu $x_0$ w całej dziedzinie $D$ (a dla przedziału domkniętego oblicz wartości na krańcach)!
```

## Model wielomianowy: maksymalna objętość pudełka i rola dziedziny

Wróćmy do naszego pudełka z arkusza tektury $12\text{ dm} \times 12\text{ dm}$. Tabelka ze wstępu podpowiedziała hipotezę, że maksimum wypada w okolicach $x = 2\text{ dm}$. Udowodnijmy teraz ściśle, czy $x = 2\text{ dm}$ jest dokładnym optimum, czy też maksimum kryje się np. w $x = 1{,}95\text{ dm}$.

```derivation
title: 'Przykład 1: Pudełko o największej objętości'
intro: 'Z kwadratowego arkusza tektury o boku $12\text{ dm}$ wycinamy w czterech narożnikach jednakowe kwadraty o boku $x$ i zaginamy brzegi, budując otwarte pudełko. Wyznaczymy długość $x$, dla której objętość pudełka jest największa, oraz obliczymy tę objętość.'
idea: 'Idziemy według schematu: zmienna $x$, dziedzina, funkcja celu $V(x)$, pochodna. Na poziomie podstawowym największą wartość dawał wierzchołek paraboli, ale $V$ jest wielomianem stopnia $3$. Pomaga pochodna: gdzie funkcja rośnie, pochodna jest dodatnia, a gdzie maleje – ujemna. Największa wartość leży więc tam, gdzie pochodna zmienia znak z plusa na minus.'
steps:
  - label: 'Dziedzina'
    text: 'Wysokość pudełka to $x$, a bok kwadratowego dna to $12 - 2x$ – z każdego boku arkusza odcinamy dwa razy po $x$. Oba wymiary muszą być dodatnie:'
    eq: 'x > 0 \quad \text{oraz} \quad 12 - 2x > 0 \iff 0 < x < 6'
    op: 'Układamy funkcję celu: pole dna razy wysokość'
    why: 'Dla $x \le 0$ nie ma ścianek, a dla $x \ge 6$ nie zostaje materiał na dno – oba skrajne „pudełka” mają objętość $0$. Dlatego dziedziną modelu jest przedział otwarty $(0, 6)$.'
  - label: 'Funkcja celu'
    eq: 'V(x) = x \cdot (12 - 2x)^2'
    op: 'Rozwijamy kwadrat różnicy'
    why: 'Ze wzoru $(a - b)^2 = a^2 - 2ab + b^2$: $(12 - 2x)^2 = 144 - 48x + 4x^2$. Sumę potęg łatwiej różniczkować niż iloczyn.'
  - eq: 'V(x) = x(144 - 48x + 4x^2)'
    op: 'Mnożymy przez $x$'
    why: 'Rozdzielność mnożenia: każdy składnik nawiasu mnożymy przez $x$.'
  - eq: 'V(x) = 4x^3 - 48x^2 + 144x'
    op: 'Liczymy pochodną'
    why: 'Pochodna potęgi: $(x^n)'' = n x^{n - 1}$, a liczbę przed potęgą przepisujemy. Pochodna mówi, jak szybko zmienia się objętość, gdy odrobinę zwiększamy cięcie $x$.'
  - label: 'Pochodna'
    eq: 'V''(x) = 12x^2 - 96x + 144 = 12(x^2 - 8x + 12)'
    op: 'Rozkładamy trójmian na czynniki'
    why: 'Liczby $2$ i $6$ mają sumę $8$ i iloczyn $12$, więc $x^2 - 8x + 12 = (x - 2)(x - 6)$. Postać iloczynowa od razu pokazuje miejsca zerowe i znak pochodnej.'
  - eq: 'V''(x) = 12(x - 2)(x - 6)'
    op: 'Przyrównujemy pochodną do zera'
    why: 'Iloczyn jest zerem, gdy któryś czynnik jest zerem: $x = 2$ albo $x = 6$. Ale $x = 6$ leży poza dziedziną $(0, 6)$ – to pudełko bez dna – więc zostaje jeden kandydat.'
  - eq: 'V''(x) = 0 \iff x = 2 \in (0, 6)'
    op: 'Badamy znak pochodnej po obu stronach $x = 2$'
    why: 'Samo $V''(x) = 0$ nie wystarcza – w takim punkcie może być maksimum, minimum albo żadne z nich. Rozstrzyga znak: gdzie $V'' > 0$, objętość rośnie, a gdzie $V'' < 0$ – maleje.'
  - label: 'Znak pochodnej'
    text: 'Dla $x \in (0, 2)$ oba czynniki $(x - 2)$ i $(x - 6)$ są ujemne, więc ich iloczyn jest dodatni. Dla $x \in (2, 6)$ czynnik $(x - 2)$ jest dodatni, a $(x - 6)$ ujemny.'
    eq: 'V''(x) > 0 \text{ dla } x \in (0, 2), \qquad V''(x) < 0 \text{ dla } x \in (2, 6)'
    op: 'Liczymy $V(2)$'
    why: 'Objętość rośnie aż do $x = 2$, a potem już tylko maleje – więc w $x = 2$ jest największa w **całej** dziedzinie (maksimum globalne), a nie tylko w pobliżu.'
  - eq: 'V(2) = 2 \cdot (12 - 2 \cdot 2)^2 = 2 \cdot 8^2'
final: 'V(2) = 128\text{ dm}^3'
result: 'Pudełko ma największą objętość dla cięcia o boku $x = 2\text{ dm}$ (dno $8\text{ dm} \times 8\text{ dm}$, wysokość $2\text{ dm}$): $128\text{ dm}^3$, czyli $128$ litrów. Ocena modelu: prawdziwa tektura ma grubość, a ścianki wymagają zakładek na klej; cztery wycięte narożniki to odpad $4 \cdot 2^2 = 16\text{ dm}^2$, czyli $\frac{1}{9} \approx 11{,}1\%$ arkusza. Mimo to $x = 2\text{ dm}$ to dobry punkt wyjścia dla konstruktora.'
```

## Model wymierny: minimalny koszt materiału przy ustalonej objętości

W wielu problemach technicznych objętość jest z góry narzucona, a naszym celem jest **minimalizacja zużycia materiału** (czyli pola powierzchni). Rozważ otwarty zbiornik na deszczówkę (bez pokrywy) o kwadratowym dnie boku $a$ i wysokości $h$, który musi pomieścić dokładnie $V = 32\text{ m}^3$ wody.

Sprawdź najpierw dwa skrajne projekty liczbowo:
- Szerokie dno ($a = 8\text{ m}$) daje wysokość $h = \frac{32}{64} = 0{,}5\text{ m}$. Samo dno zajmuje $64\text{ m}^2$ blachy, a cztery ściany $16\text{ m}^2$ – łącznie $80\text{ m}^2$.
- Wąski komin ($a = 1\text{ m}$) wymaga wysokości aż $h = 32\text{ m}$. Cztery ściany pochłaniają wtedy $128\text{ m}^2$ blachy, czyli z dnem aż $129\text{ m}^2$.

Najtańszy projekt leży gdzieś pomiędzy skrajnościami. W ostatnich krokach poniższej sceny zobaczysz też, co się dzieje, gdy taras ogranicza bok dna do **przedziału domkniętego** (zawierającego oba końce) – wtedy idealny punkt stacjonarny może wypaść poza dozwolony zakres.

```scene
model: matematyka/optymalizacja-puszka-i-pole
title: Zbiornik 32 m³ – szerokie dno czy wysokie ściany?
caption: 'Suwak a zmienia bok kwadratowego dna; wysokość dopasowuje się tak, żeby objętość została równa 32 m³. Punkt na wykresie pokazuje pole blachy P(a).'
height: 460
params: { model: zbiornik, objetosc: 32 }
controls:
  - { id: x, label: 'a – bok dna', type: slider, min: 1.5, max: 8, step: 0.1, value: 8, unit: m }
  - { id: pochodna, label: Pokaż wartość pochodnej, type: toggle, value: false }
  - { id: optimum, label: Zaznacz najmniejsze pole, type: toggle, value: false }
steps:
  - title: Szerokie dno
    text: 'Dno $8 \times 8$ m, wysokość tylko $0{,}5$ m. Samo dno to $64\text{ m}^2$ blachy, ściany $16\text{ m}^2$ – razem $80\text{ m}^2$.'
    focus: bryla
    state: { x: 8, pochodna: false, optimum: false }
  - title: Wąski i wysoki
    text: 'Zbiornik $2 \times 2$ m musi mieć $8$ m wysokości. Dno to tylko $4\text{ m}^2$, za to ściany aż $64\text{ m}^2$ – razem $68\text{ m}^2$.'
    focus: bryla
    state: { x: 2, pochodna: false, optimum: false }
  - title: Zwężać czy poszerzać?
    text: 'Dla $a = 5$ pochodna jest dodatnia ($P''(5) = 4{,}88$): większe dno to więcej blachy, więc opłaca się zwężać.'
    state: { x: 5, pochodna: true, optimum: false }
  - title: Z drugiej strony
    text: 'Dla $a = 3$ pochodna jest ujemna: tutaj opłaca się poszerzać.'
    state: { x: 3, pochodna: true, optimum: false }
  - title: Minimum
    text: 'Dla $a = 4$ styczna jest pozioma: $P''(4) = 8 - 8 = 0$. Na lewo funkcja maleje, na prawo rośnie – najmniejsze pole to $48\text{ m}^2$ przy wymiarach $4 \times 4 \times 2$ m.'
    state: { x: 4, pochodna: true, optimum: true }
  - title: Taras ogranicza dziedzinę
    text: 'Niech bok dna musi spełniać $a \in \langle 2, 3 \rangle$. Punkt $a = 4$ wypadł z dziedziny. Gdzie teraz szukać najmniejszego pola?'
    state: { x: 4, pochodna: true, optimum: false, amin: 2, amax: 3 }
  - title: Najlepiej na krańcu
    text: 'W całym przedziale pochodna jest ujemna, więc pole maleje od $P(2) = 68$ do $P(3) \approx 51{,}67$. Najlepszy dopuszczalny projekt leży na krańcu $a = 3$, chociaż pochodna nie jest tam zerem.'
    state: { x: 3, pochodna: true, optimum: false, amin: 2, amax: 3, kandydaci: true }
parts:
  - id: bryla
    name: Zbiornik
    text: 'Niebieskie dno $a \times a$ i cztery fioletowe ściany $a \times h$, gdzie $h = \frac{32}{a^2}$. Bez pokrywy.'
  - id: wykres-celu
    name: 'Wykres $P(a)$'
    text: 'Pole blachy: $a^2$ na dno i $\frac{128}{a}$ na ściany.'
  - id: punkt-celu
    name: 'Punkt $(a, P(a))$'
    text: 'Bieżący projekt z kawałkiem stycznej.'
  - id: dziedzina
    name: Dziedzina modelu
    text: 'Bez dodatkowych ograniczeń $a > 0$. Ograniczenie z tarasu zawęża ją do przedziału domkniętego.'
  - id: optimum
    name: Najmniejsze pole
    text: 'Punkt stacjonarny, w którym pochodna zmienia znak z minusa na plus.'
  - id: rachunek
    name: Rachunek
    text: 'Wymiary, pole dna, pole ścian i ich suma.'
```

Zbudujmy teraz funkcję celu jednej zmiennej i znajdźmy dokładne minimum.

```derivation
title: 'Przykład 2: Zbiornik z najmniejszej ilości blachy'
intro: 'Otwarty zbiornik (bez pokrywy) w kształcie prostopadłościanu o kwadratowym dnie boku $a$ i wysokości $h$ ma mieć objętość $V = 32\text{ m}^3$. Wyznaczymy wymiary $a$ oraz $h$, przy których pole powierzchni blachy $P$ jest najmniejsze, i obliczymy to pole.'
idea: 'Dwie niewiadome ($a$ i $h$) wiąże warunek objętości $a^2 h = 32$ – wyrażamy z niego $h$ przez $a$ i dostajemy funkcję celu jednej zmiennej. Dalej według schematu: pochodna, jej miejsca zerowe w dziedzinie i znak. Najmniejsza wartość leży tam, gdzie pochodna zmienia znak z minusa na plus – funkcja najpierw maleje, potem rośnie.'
steps:
  - label: 'Więzy i dziedzina'
    text: 'Oba wymiary są dodatnie, a objętość prostopadłościanu to pole dna razy wysokość:'
    eq: 'a^2 h = 32 \implies h = \frac{32}{a^2}, \qquad a \in (0, +\infty)'
    op: 'Zapisujemy pole blachy i podstawiamy $h$'
    why: 'Zbiornik jest otwarty: jedno dno $a^2$ i cztery ściany boczne po $a \cdot h$. Przez $a^2$ wolno dzielić, bo $a > 0$; dla każdego $a > 0$ wychodzi dodatnie $h$, więc dziedziną jest $(0, +\infty)$. Podstawienie usuwa drugą zmienną.'
  - label: 'Funkcja celu'
    eq: 'P(a) = a^2 + 4ah = a^2 + 4a \cdot \frac{32}{a^2}'
    op: 'Skracamy $a$'
    why: '$\frac{4a \cdot 32}{a^2} = \frac{128}{a}$ – jedno $a$ z licznika skraca się z jednym $a$ z mianownika.'
  - eq: 'P(a) = a^2 + \frac{128}{a}'
    op: 'Zapisujemy ułamek jako potęgę o wykładniku ujemnym'
    why: '$\frac{1}{a} = a^{-1}$, więc $\frac{128}{a} = 128a^{-1}$ – wtedy działa zwykły wzór na pochodną potęgi.'
  - eq: 'P(a) = a^2 + 128a^{-1}'
    op: 'Różniczkujemy'
    why: 'Ze wzoru $(a^n)'' = n a^{n - 1}$: pochodna $a^2$ to $2a$, a pochodna $128a^{-1}$ to $128 \cdot (-1) \cdot a^{-2}$, czyli $-\frac{128}{a^2}$.'
  - label: 'Pochodna'
    eq: 'P''(a) = 2a - \frac{128}{a^2}'
    op: 'Sprowadzamy do wspólnego mianownika i wyłączamy $2$'
    why: '$2a = \frac{2a^3}{a^2}$. W jednym ułamku łatwo odczytać znak: mianownik $a^2$ jest dodatni, więc o znaku decyduje licznik.'
  - eq: 'P''(a) = \frac{2a^3 - 128}{a^2} = \frac{2(a^3 - 64)}{a^2}'
    op: 'Rozkładamy różnicę sześcianów'
    why: '$a^3 - 64 = a^3 - 4^3$, a $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$. Czynnik $(a - 4)$ pokaże miejsce zerowe.'
  - eq: 'P''(a) = \frac{2(a - 4)(a^2 + 4a + 16)}{a^2}'
    op: 'Przyrównujemy pochodną do zera'
    why: 'Ułamek jest zerem, gdy jego licznik jest zerem. Dla $a > 0$ czynnik $a^2 + 4a + 16$ jest dodatni (suma liczb dodatnich), więc zeruje się tylko $a - 4$.'
  - eq: 'P''(a) = 0 \iff a = 4 \in (0, +\infty)'
    op: 'Badamy znak pochodnej'
    why: 'Czynniki $2$, $a^2$ oraz $a^2 + 4a + 16$ są dodatnie, więc znak $P''(a)$ jest taki sam jak znak czynnika $(a - 4)$.'
  - label: 'Znak pochodnej'
    eq: 'P''(a) < 0 \text{ dla } a \in (0, 4), \qquad P''(a) > 0 \text{ dla } a \in (4, +\infty)'
    op: 'Liczymy wysokość dla $a = 4$'
    why: 'Pole maleje aż do $a = 4$, a potem już tylko rośnie – więc w $a = 4$ jest najmniejsze w całej dziedzinie (minimum globalne).'
  - label: 'Wymiary i pole'
    eq: 'h = \frac{32}{4^2} = 2'
    op: 'Podstawiamy $a = 4$ do funkcji celu'
  - eq: 'P(4) = 4^2 + \frac{128}{4} = 16 + 32'
final: 'P(4) = 48\text{ m}^2'
result: 'Najmniej blachy zużyje zbiornik o dnie $4\text{ m} \times 4\text{ m}$ i wysokości $2\text{ m}$: $48\text{ m}^2$. To dokładnie **połowa sześcianu**. Gdyby zbiornik miał również pokrywę ($P(a) = 2a^2 + \frac{128}{a}$), optymalnym kształtem byłby pełny sześcian.'
```

## Przedział domknięty i krańce dziedziny – kiedy punkt stacjonarny nie wystarcza?

W realnych projektach zmienna decyzyjna rzadko może rosnąć bez ograniczeń. Wyobraź sobie, że nasz zbiornik musi zmieścić się na wąskim tarasie. Ze względu na stabilność bok podstawy $a$ musi wynosić co najmniej $2\text{ m}$, a ściana budynku ogranicza go do co najwyżej $3\text{ m}$. Dziedziną modelu staje się wtedy **przedział domknięty** $a \in \langle 2, 3 \rangle$ (czyli przedział zawierający oba swoje końce, w przeciwieństwie do przedziału otwartego).

Wyliczony wcześniej punkt stacjonarny $a = 4\text{ m}$ leży **poza tym przedziałem**. W całym przedziale $\langle 2, 3 \rangle$ pochodna $P'(a) = \frac{2(a^3 - 64)}{a^2}$ jest ujemna, więc funkcja $P(a)$ stale maleje od $P(2) = 68\text{ m}^2$ do $P(3) = 51\frac{2}{3}\text{ m}^2$. Najlepsze dopuszczalne rozwiązanie leży więc na **prawym krańcu przedziału** $a = 3\text{ m}$, mimo że pochodna nie wynosi tam zera.

Nawet gdy punkt stacjonarny leży wewnątrz przedziału domkniętego $\langle a, b \rangle$, wartość na jednym z krańców bywa jeszcze lepsza. Porządkuje to **twierdzenie Weierstrassa** (nazwane od XIX-wiecznego niemieckiego matematyka Karla Weierstrassa), które gwarantuje istnienie wartości największej i najmniejszej dla każdej funkcji ciągłej na przedziale domkniętym.

```callout
kind: zapamietaj
title: Ekstrema globalne na przedziale domkniętym
text: |
  Każda funkcja ciągła $f$ określona na przedziale domkniętym $\langle a, b \rangle$ osiąga na tym przedziale zarówno wartość **największą**, jak i wartość **najmniejszą**.

  Aby wyznaczyć obie te wartości:
  1. znajdź wszystkie punkty stacjonarne $x_0$ (gdzie $f'(x_0) = 0$) leżące **wewnątrz** przedziału $(a, b)$,
  2. oblicz wartości funkcji $f$ we wszystkich tych punktach stacjonarnych ORAZ na **obu krańcach przedziału**: $f(a)$ i $f(b)$,
  3. porównaj otrzymane liczby – największa z nich jest wartością największą (maksimum globalnym), a najmniejsza jest wartością najmniejszą (minimum globalnym) funkcji $f$ w przedziale $\langle a, b \rangle$.
```

```recap
title: Przypomnienie – przedziały domknięte i symetria paraboli
prompt: Otwórz zakładki przed kolejnym przykładem, w którym wpiszemy prostokąt pod parabolę przy dodatkowym ograniczeniu projektowym.
tabs:
  - label: Przedziały otwarte i domknięte
    text: 'Przedział otwarty $(a, b)$ nie zawiera swoich końców $a$ i $b$. Przedział domknięty $\langle a, b \rangle$ zawiera oba końce, dlatego punkty $x = a$ oraz $x = b$ są pełnoprawnymi kandydatami do osiągnięcia wartości skrajnych.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Wróć do przedziałów liczbowych
  - label: Symetria wykresu paraboli
    text: 'Parabola o równaniu $y = 12 - x^2$ ma wierzchołek $(0, 12)$ i jest symetryczna względem osi $Oy$. Jeśli prawy górny wierzchołek prostokąta ma współrzędne $(x, 12 - x^2)$ dla $x > 0$, to lewy górny wierzchołek ma współrzędne $(-x, 12 - x^2)$, a długość podstawy prostokąta wynosi dokładnie $2x$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
    linkLabel: Wróć do własności funkcji kwadratowej
  - label: Jak to się łączy z oceną modelu?
    text: 'W praktyce często spotykasz ograniczenia technologiczne (np. maksymalna lub minimalna szerokość elementu). Taki warunek zamienia dziedzinę otwartą na domkniętą i zmusza do weryfikacji obu krańców.'
```

```scene
model: matematyka/optymalizacja-puszka-i-pole
title: Prostokąt pod parabolą – kandydaci na przedziale domkniętym
caption: 'Połowa szerokości prostokąta to x z przedziału od 1 do 3. Po lewej prostokąt pod parabolą, po prawej (albo niżej) wykres jego pola P(x).'
height: 460
params: { model: prostokat, amin: 1, amax: 3, pochodna: true }
controls:
  - { id: x, label: 'x – połowa szerokości prostokąta', type: slider, min: 1, max: 3, step: 0.05, value: 1 }
  - { id: kandydaci, label: Pokaż kandydatów, type: toggle, value: false }
steps:
  - title: Lewy kraniec
    text: 'Dla $x = 1$ prostokąt ma wymiary $2 \times 11$ i pole $22$. Wąski i wysoki.'
    focus: bryla
    state: { x: 1, kandydaci: false }
  - title: Prawy kraniec
    text: 'Dla $x = 3$ prostokąt ma wymiary $6 \times 3$ i pole $18$. Szeroki, ale niski.'
    focus: bryla
    state: { x: 3, kandydaci: false }
  - title: Punkt stacjonarny
    text: 'Pochodna $P''(x) = 24 - 6x^2$ zeruje się dla $x = 2$: prostokąt $4 \times 8$, pole $32$.'
    state: { x: 2, kandydaci: false }
  - title: Trzech kandydatów
    text: 'Na przedziale domkniętym porównujemy wartości na obu krańcach i w punkcie stacjonarnym. Największe pole to $32$ (w środku), najmniejsze $18$ – na krańcu $x = 3$, gdzie pochodna wcale nie jest zerem.'
    state: { x: 2, kandydaci: true }
parts:
  - id: bryla
    name: Prostokąt pod parabolą
    text: 'Podstawa na osi $Ox$, górne wierzchołki na paraboli $y = 12 - x^2$. Szerokość $2x$, wysokość $12 - x^2$.'
  - id: wykres-celu
    name: 'Wykres pola $P(x)$'
    text: 'Funkcja celu $P(x) = 24x - 2x^3$.'
  - id: punkt-celu
    name: 'Punkt $(x, P(x))$'
    text: 'Bieżący prostokąt na wykresie pola.'
  - id: dziedzina
    name: 'Przedział $\langle 1, 3 \rangle$'
    text: 'Dziedzina modelu – domknięta, więc krańce też są kandydatami.'
  - id: optimum
    name: Kandydaci
    text: 'Wartości pola na krańcach i w punkcie stacjonarnym.'
  - id: rachunek
    name: Rachunek
    text: 'Wymiary prostokąta, pole i wartość pochodnej.'
```

Zobaczmy, jak w jednym zadaniu maksimum wypada w punkcie stacjonarnym wewnątrz przedziału, natomiast minimum pojawia się na jego krańcu!

```derivation
title: 'Przykład 3: Prostokąt pod parabolą na przedziale domkniętym'
intro: 'Rozważamy wszystkie prostokąty o jednym boku na osi $Ox$ i dwóch górnych wierzchołkach leżących na paraboli $y = 12 - x^2$ nad osią $Ox$. Ze względów konstrukcyjnych połowa szerokości prostokąta musi spełniać warunek $x \in \langle 1, 3 \rangle$. Wyznaczymy największe oraz najmniejsze pole takiego prostokąta.'
idea: 'Na przedziale **domkniętym** funkcja ciągła ma wartość największą i najmniejszą, ale mogą one leżeć nie tylko tam, gdzie pochodna jest zerem, lecz także na krańcach przedziału. Dlatego liczymy pole w punkcie stacjonarnym i na obu krańcach, a potem porównujemy.'
steps:
  - label: 'Funkcja celu'
    text: 'Szerokość prostokąta to $2x$, a wysokość $12 - x^2$ (górny wierzchołek leży na paraboli). Wierzchołki są nad osią, gdy $12 - x^2 > 0$, czyli dla $0 < x < 2\sqrt{3} \approx 3{,}46$ – przedział $\langle 1, 3 \rangle$ mieści się w tym w całości.'
    eq: 'P(x) = 2x(12 - x^2) = 24x - 2x^3, \qquad x \in \langle 1, 3 \rangle'
    op: 'Liczymy pochodną'
    why: 'Ze wzoru na pochodną potęgi: pochodna $24x$ to $24$, a pochodna $2x^3$ to $6x^2$. $P$ jest wielomianem, więc jest ciągła na całym $\langle 1, 3 \rangle$ – wartość największa i najmniejsza na pewno istnieją.'
  - label: 'Pochodna'
    eq: 'P''(x) = 24 - 6x^2 = 6(4 - x^2) = 6(2 - x)(2 + x)'
    op: 'Przyrównujemy pochodną do zera'
    why: 'Po wyłączeniu $6$ zostaje różnica kwadratów $4 - x^2 = (2 - x)(2 + x)$. Zeruje się dla $x = 2$ i $x = -2$, ale $-2$ leży poza przedziałem.'
  - eq: 'P''(x) = 0 \iff x = 2 \in (1, 3)'
    op: 'Liczymy pole w punkcie stacjonarnym i na obu krańcach'
    why: 'Na przedziale domkniętym największa i najmniejsza wartość leży w punkcie stacjonarnym albo na krańcu – innych kandydatów nie ma.'
  - label: 'Porównanie'
    eq: '\begin{aligned} P(1) &= 24 \cdot 1 - 2 \cdot 1^3 = 22 \\ P(2) &= 24 \cdot 2 - 2 \cdot 2^3 = 48 - 16 = 32 \\ P(3) &= 24 \cdot 3 - 2 \cdot 3^3 = 72 - 54 = 18 \end{aligned}'
    op: 'Wybieramy największą i najmniejszą wartość'
    why: 'Na $\langle 1, 2)$ pochodna jest dodatnia (pole rośnie od $22$ do $32$), a na $(2, 3\rangle$ ujemna (pole maleje od $32$ do $18$). Maksimum leży wewnątrz przedziału, a minimum – na prawym krańcu, choć pochodna się tam nie zeruje.'
final: 'P_{\max} = P(2) = 32, \qquad P_{\min} = P(3) = 18'
result: 'Największe pole prostokąta wynosi $32$ (dla $x = 2$, wymiary $4 \times 8$), a najmniejsze $18$ (na krańcu $x = 3$, wymiary $6 \times 3$).'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Graniastosłup prawidłowy czworokątny o największej objętości'
prompt: 'Suma długości wszystkich krawędzi graniastosłupa prawidłowego czworokątnego wynosi $72\text{ cm}$. Wyznacz długości krawędzi tego graniastosłupa, dla których jego objętość jest największa, oraz oblicz tę największą objętość.'
hint: 'Policz uważnie liczbę krawędzi: graniastosłup czworokątny ma $8$ krawędzi podstawy (po $4$ w dolnej i górnej podstawie) oraz $4$ krawędzie boczne. Zapisz równanie $8a + 4H = 72$, wyznacz $H$ i sprawdź dziedzinę $a$.'
idea: 'Dwie niewiadome – krawędź podstawy $a > 0$ i wysokość $H > 0$ – wiąże suma krawędzi. Wyrażamy $H$ przez $a$, zapisujemy objętość jako funkcję jednej zmiennej i szukamy miejsca, w którym pochodna zmienia znak z plusa na minus.'
steps:
  - label: 'Więzy'
    text: 'Graniastosłup ma $8$ krawędzi podstaw (po $4$ w dolnej i górnej) i $4$ krawędzie boczne:'
    eq: '8a + 4H = 72'
    op: 'Dzielimy obie strony przez $4$'
    why: 'Dzielenie obu stron przez tę samą liczbę zachowuje równość, a liczby robią się mniejsze.'
  - eq: '2a + H = 18'
    op: 'Odejmujemy $2a$ od obu stron'
  - eq: 'H = 18 - 2a'
    op: 'Wyznaczamy dziedzinę'
    why: 'Obie krawędzie muszą mieć dodatnią długość: $a > 0$ oraz $H = 18 - 2a > 0$.'
  - label: 'Dziedzina'
    eq: '18 - 2a > 0 \iff a < 9, \qquad D = (0, 9)'
    op: 'Objętość: pole podstawy razy wysokość'
    why: 'Podstawą graniastosłupa prawidłowego czworokątnego jest kwadrat o polu $a^2$.'
  - label: 'Funkcja celu'
    eq: 'V(a) = a^2(18 - 2a) = 18a^2 - 2a^3'
    op: 'Liczymy pochodną i rozkładamy ją na czynniki'
    why: 'Ze wzoru na pochodną potęgi: pochodna $18a^2$ to $36a$, a pochodna $2a^3$ to $6a^2$. Wspólny czynnik $6a$ wyłączamy przed nawias.'
  - eq: 'V''(a) = 36a - 6a^2 = 6a(6 - a)'
    op: 'Przyrównujemy pochodną do zera'
    why: 'Iloczyn jest zerem, gdy $a = 0$ albo $a = 6$. Ale $a = 0$ nie należy do dziedziny $(0, 9)$.'
  - eq: 'V''(a) = 0 \iff a = 6 \in (0, 9)'
    op: 'Badamy znak pochodnej'
    why: 'Dla $a \in (0, 6)$ oba czynniki $6a$ i $6 - a$ są dodatnie. Dla $a \in (6, 9)$ czynnik $6a$ jest dodatni, a $6 - a$ ujemny.'
  - label: 'Znak pochodnej'
    eq: 'V''(a) > 0 \text{ dla } a \in (0, 6), \qquad V''(a) < 0 \text{ dla } a \in (6, 9)'
    op: 'Liczymy wysokość dla $a = 6$'
    why: 'Objętość rośnie aż do $a = 6$, a potem maleje – więc w $a = 6$ jest największa w całej dziedzinie.'
  - label: 'Wymiary'
    eq: 'H = 18 - 2 \cdot 6 = 6'
    op: 'Podstawiamy $a = 6\text{ cm}$ i $H = 6\text{ cm}$ do $V = a^2 H$'
  - eq: 'V(6) = 6^2 \cdot 6'
final: 'V(6) = 216\text{ cm}^3'
result: 'Największą objętość ma graniastosłup o krawędziach $a = 6\text{ cm}$ i $H = 6\text{ cm}$ – czyli sześcian.'
```

```reveal
title: 'Zadanie 2: Projekt ulotki – najmniej papieru przy stałych marginesach'
prompt: 'Drukarnia projektuje prostokątną ulotkę, której zadrukowane pole tekstu musi mieć dokładnie $200\text{ cm}^2$. Marginesy górny i dolny muszą mieć po $2\text{ cm}$, a marginesy lewy i prawy po $1\text{ cm}$. Wyznacz wymiary całego arkusza papieru, przy których jego pole powierzchni jest najmniejsze, i oblicz to minimalne pole.'
hint: 'Oznacz szerokość i wysokość zadrukowanego prostokąta przez $x$ i $y$ ($xy = 200$). Wtedy cały arkusz ma wymiary $(x + 2)$ na $(y + 4)$!'
idea: 'Niewiadome to szerokość $x$ i wysokość $y$ pola tekstu, związane warunkiem $xy = 200$. Wyrażamy $y$ przez $x$, zapisujemy pole całego arkusza jako funkcję jednej zmiennej i szukamy miejsca, w którym pochodna zmienia znak z minusa na plus. Na końcu pamiętamy, że pytanie dotyczy **arkusza**, a nie pola tekstu.'
steps:
  - label: 'Funkcja celu'
    text: 'Z $xy = 200$ mamy $y = \frac{200}{x}$, $x > 0$. Arkusz jest szerszy o dwa marginesy po $1\text{ cm}$ i wyższy o dwa marginesy po $2\text{ cm}$, więc ma wymiary $(x + 2)$ na $(y + 4)$:'
    eq: 'S(x) = (x + 2)\left(\frac{200}{x} + 4\right), \qquad x \in (0, +\infty)'
    op: 'Wymnażamy nawiasy'
    why: 'Każdy składnik pierwszego nawiasu mnożymy przez każdy składnik drugiego: $x \cdot \frac{200}{x} = 200$, $x \cdot 4 = 4x$, $2 \cdot \frac{200}{x} = \frac{400}{x}$, $2 \cdot 4 = 8$. Sumę łatwiej różniczkować niż iloczyn.'
  - eq: 'S(x) = 200 + 4x + \frac{400}{x} + 8 = 4x + \frac{400}{x} + 208'
    op: 'Liczymy pochodną'
    why: 'Stała $208$ się nie zmienia, więc ma pochodną $0$; pochodna $4x$ to $4$, a pochodna $\frac{400}{x} = 400x^{-1}$ to $-400x^{-2}$, czyli $-\frac{400}{x^2}$.'
  - label: 'Pochodna'
    eq: 'S''(x) = 4 - \frac{400}{x^2}'
    op: 'Sprowadzamy do wspólnego mianownika i wyłączamy $4$'
    why: '$4 = \frac{4x^2}{x^2}$. Mianownik $x^2$ jest dodatni, więc o znaku pochodnej decyduje licznik.'
  - eq: 'S''(x) = \frac{4x^2 - 400}{x^2} = \frac{4(x^2 - 100)}{x^2}'
    op: 'Rozkładamy różnicę kwadratów'
    why: '$x^2 - 100 = x^2 - 10^2 = (x - 10)(x + 10)$ ze wzoru $a^2 - b^2 = (a - b)(a + b)$.'
  - eq: 'S''(x) = \frac{4(x - 10)(x + 10)}{x^2}'
    op: 'Przyrównujemy pochodną do zera'
    why: 'Ułamek jest zerem, gdy jego licznik jest zerem: $x = 10$ albo $x = -10$. Szerokość musi być dodatnia, więc $-10$ odrzucamy.'
  - eq: 'S''(x) = 0 \iff x = 10 \in (0, +\infty)'
    op: 'Badamy znak pochodnej'
    why: 'Czynniki $4$, $x^2$ i $x + 10$ są dodatnie, więc znak pochodnej jest taki sam jak znak $(x - 10)$.'
  - label: 'Znak pochodnej'
    eq: 'S''(x) < 0 \text{ dla } x \in (0, 10), \qquad S''(x) > 0 \text{ dla } x \in (10, +\infty)'
    op: 'Liczymy wysokość pola tekstu'
    why: 'Pole arkusza maleje aż do $x = 10$, a potem rośnie – więc $x = 10\text{ cm}$ daje najmniejsze pole w całej dziedzinie.'
  - label: 'Wymiary arkusza'
    eq: 'y = \frac{200}{10} = 20'
    op: 'Dodajemy marginesy'
    why: 'Pytanie dotyczy wymiarów całego arkusza papieru, a nie samego prostokąta tekstu!'
  - eq: 'x + 2 = 12, \qquad y + 4 = 24'
    op: 'Mnożymy wymiary arkusza'
    why: 'Kontrola ze wzoru funkcji celu: $S(10) = 4 \cdot 10 + \frac{400}{10} + 208 = 288$ – ten sam wynik.'
  - eq: 'S(10) = 12 \cdot 24'
final: 'S(10) = 288\text{ cm}^2'
result: 'Najmniej papieru zużywa arkusz o wymiarach $12\text{ cm} \times 24\text{ cm}$ – jego pole to $288\text{ cm}^2$. Ocena modelu: drukarnia kupuje papier w standardowych arkuszach (np. A5 o wymiarach $14{,}8\text{ cm} \times 21\text{ cm}$), dlatego po wyznaczeniu teoretycznego optimum sprawdza jeszcze, jak najlepiej rozłożyć ulotki na dużym arkuszu bez ścinków.'
```

```reveal
title: 'Zadanie 3: Wartość największa i najmniejsza na przedziale domkniętym'
prompt: 'Wyznacz wartość największą oraz wartość najmniejszą funkcji $f(x) = x^3 - 3x^2 - 9x + 10$ w przedziale domkniętym $\langle -2, 6 \rangle$.'
hint: 'Wyznacz oba pierwiastki pochodnej $f''(x) = 0$, sprawdź czy należą do przedziału $(-2, 6)$, a następnie oblicz i porównaj cztery wartości funkcji $f$: w obu punktach stacjonarnych oraz na obu krańcach $-2$ i $6$!'
idea: 'Funkcja ciągła na przedziale **domkniętym** osiąga wartość największą i najmniejszą – w punkcie stacjonarnym albo na krańcu. Szukamy więc punktów, w których $f''(x) = 0$, i porównujemy wartości funkcji w nich oraz na obu krańcach.'
steps:
  - label: 'Pochodna'
    text: '$f$ jest wielomianem, więc jest ciągła na $\langle -2, 6 \rangle$. Ze wzoru $(x^n)'' = n x^{n - 1}$:'
    eq: 'f''(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x + 1)(x - 3)'
    op: 'Przyrównujemy pochodną do zera'
    why: 'Trójmian $x^2 - 2x - 3$ ma pierwiastki $-1$ i $3$ (ich suma to $2$, a iloczyn $-3$). Oba leżą wewnątrz przedziału $(-2, 6)$, więc oba są kandydatami.'
  - eq: 'f''(x) = 0 \iff x = -1 \in (-2, 6) \quad \text{lub} \quad x = 3 \in (-2, 6)'
    op: 'Liczymy wartości w czterech kandydatach'
    why: 'Największa i najmniejsza wartość funkcji ciągłej na przedziale domkniętym leży w punkcie stacjonarnym albo na krańcu, więc dokładamy oba krańce: $-2$ i $6$.'
  - label: 'Porównanie'
    eq: '\begin{aligned} f(-2) &= (-2)^3 - 3 \cdot (-2)^2 - 9 \cdot (-2) + 10 = -8 - 12 + 18 + 10 = 8 \\ f(-1) &= (-1)^3 - 3 \cdot (-1)^2 - 9 \cdot (-1) + 10 = -1 - 3 + 9 + 10 = 15 \\ f(3) &= 3^3 - 3 \cdot 3^2 - 9 \cdot 3 + 10 = 27 - 27 - 27 + 10 = -17 \\ f(6) &= 6^3 - 3 \cdot 6^2 - 9 \cdot 6 + 10 = 216 - 108 - 54 + 10 = 64 \end{aligned}'
    op: 'Wybieramy największą i najmniejszą wartość'
    why: 'Pułapka: maksimum lokalne $f(-1) = 15$ nie jest wartością największą. Za punktem $x = 3$ funkcja znów rośnie i na prawym krańcu dochodzi aż do $64$ – dlatego zawsze porównujemy z krańcami.'
final: 'f_{\max} = f(6) = 64, \qquad f_{\min} = f(3) = -17'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Z kwadratowego arkusza blachy o boku $18\text{ cm}$ wycinamy w czterech narożnikach kwadraty o boku $x$ i zaginamy boki, tworząc otwarte pudełko. Jaka jest realistyczna dziedzina zmiennej $x$ w tym modelu?'
    options:
      - text: '$x \in (0, 18)$'
        feedback: 'Z każdego boku arkusza wycinasz **dwa** kwadraty (po jednym na każdym końcu), więc bok dna wynosi $18 - 2x$, a nie $18 - x$. Już dla $x = 9\text{ cm}$ nie zostaje nic na dno!'
      - text: '$x \in \langle 0, 9 \rangle$'
        feedback: 'Dla krańców $x = 0$ oraz $x = 9$ pudełko ma zerową wysokość albo zerowe dno (objętość $0$), więc nie powstaje rzeczywiste pudełko.'
      - text: '$x \in (0, 9)$'
        correct: true
      - text: '$x \in (0, +\infty)$'
        feedback: 'Długość wycinanego kwadratu jest ograniczona rozmiarem arkusza – nie można wyciąć więcej niż połowę boku $18\text{ cm}$.'
    explanation: |
      Wysokość pudełka wynosi $x$, a bok jego kwadratowego dna wynosi $18 - 2x$. Oba wymiary muszą być dodatnie:

      $$
      x > 0 \quad \text{oraz} \quad 18 - 2x > 0
      $$

      Z drugiej nierówności otrzymujemy $2x < 18$, czyli $x < 9$. Dziedziną modelu jest więc przedział otwarty:

      $$
      x \in (0, 9)
      $$
  - question: 'Które uzasadnienie poprawnie dowodzi, że funkcja $f(x) = x + \frac{16}{x}$ osiąga w dziedzinie $x \in (0, +\infty)$ wartość **najmniejszą** w punkcie $x = 4$?'
    options:
      - text: 'Zachodzi $f''(4) = 0$, przy czym dla $x \in (0, 4)$ mamy $f''(x) < 0$, a dla $x \in (4, +\infty)$ mamy $f''(x) > 0$.'
        correct: true
      - text: 'Wystarczy pokazać, że $f''(4) = 0$ oraz że wartość $f(4) = 8$ jest dodatnia.'
        feedback: 'Samo równanie $f''(4) = 0$ nie rozstrzyga nawet, czy w punkcie $x = 4$ mamy minimum, maksimum czy brak ekstremum.'
      - text: 'Zachodzi $f''(4) = 0$, przy czym dla $x \in (0, 4)$ mamy $f''(x) > 0$, a dla $x \in (4, +\infty)$ mamy $f''(x) < 0$.'
        feedback: 'Gdy pochodna zmienia znak z dodatniej na ujemną, funkcja najpierw rośnie, a potem maleje – to jest dowód na **maksimum**, a nie na minimum!'
      - text: 'Wartość $f(4) = 8$ jest mniejsza zarówno od $f(1) = 17$, jak i od $f(8) = 10$.'
        feedback: 'Sprawdzenie dwóch wybranych punktów nie wyklucza, że np. dla $x = 3{,}9$ wartość funkcji byłaby mniejsza niż $8$. Potrzebna jest analiza znaku pochodnej w całej dziedzinie.'
    explanation: |
      Pochodna funkcji $f(x) = x + \frac{16}{x}$ w dziedzinie $(0, +\infty)$ ma postać:

      $$
      f'(x) = 1 - \frac{16}{x^2} = \frac{(x - 4)(x + 4)}{x^2}
      $$

      Dla każdego $x \in (0, 4)$ zachodzi $f'(x) < 0$ (funkcja maleje), a dla każdego $x \in (4, +\infty)$ zachodzi $f'(x) > 0$ (funkcja rośnie). Stąd w punkcie $x = 4$ funkcja $f$ osiąga jedyne minimum globalne na $(0, +\infty)$.
  - question: 'Ile wynosi wartość największa funkcji $f(x) = 2x^3 - 6x$ w przedziale domkniętym $\langle 0, 3 \rangle$?'
    options:
      - text: '$-4$'
        feedback: 'Liczba $-4 = f(1)$ to wartość **najmniejsza** (minimum lokalne w punkcie stacjonarnym $x = 1$), a pytanie dotyczy wartości **największej**!'
      - text: '$0$'
        feedback: 'Wartość $f(0) = 0$ to wartość na lewym krańcu. Sprawdź również prawy kraniec przedziału $x = 3$!'
      - text: '$12$'
        feedback: 'Sprawdź obliczenie na prawym krańcu: $2 \cdot 3^3 - 6 \cdot 3 = 2 \cdot 27 - 18 = 54 - 18$.'
      - text: '$36$'
        correct: true
    explanation: |
      Wyznaczamy punkty stacjonarne z pochodnej $f'(x) = 6x^2 - 6 = 6(x - 1)(x + 1)$: wewnątrz przedziału $(0, 3)$ leży tylko $x = 1$ (rozwiązanie $x = -1$ leży poza przedziałem $(0, 3)$). Obliczamy wartości funkcji we wszystkich kandydatach:

      $$
      f(0) = 0, \qquad f(1) = 2 \cdot 1^3 - 6 \cdot 1 = -4
      $$

      $$
      f(3) = 2 \cdot 3^3 - 6 \cdot 3 = 54 - 18 = 36
      $$

      Wartością największą w przedziale $\langle 0, 3 \rangle$ jest $36$ (osiągane na prawym krańcu $x = 3$).
  - question: 'Rolnik wygradza prostokątny wybieg o polu $100\text{ m}^2$, przylegający jednym bokiem do długiego muru. Siatka staje więc tylko na trzech bokach: dwóch o długości $x$ prostopadłych do muru i jednym długości $y$ równoległym do muru. Który wzór opisuje długość siatki $L(x)$?'
    options:
      - text: '$L(x) = 2x + \frac{200}{x}$'
        feedback: 'Ten wzór zlicza siatkę aż na cztery boki ($2x + 2y$), zapominając, że jeden bok o długości $y$ zastępuje istniejący mur.'
      - text: '$L(x) = 2x + \frac{100}{x}$'
        correct: true
      - text: '$L(x) = x + \frac{100}{x}$'
        feedback: 'Brakuje drugiego boku prostopadłego do muru – wybieg ma dwa boki o długości $x$ oraz jeden bok o długości $y$.'
      - text: '$L(x) = 2x + 100 - x$'
        feedback: 'Pole prostokąta to iloczyn $x \cdot y = 100$, a nie suma $x + y = 100$, więc $y = \frac{100}{x}$, a nie $100 - x$.'
    explanation: |
      Z warunku ustalonego pola wybiegu $x \cdot y = 100$ (dla $x > 0$) wyznaczamy bok równoległy do muru:

      $$
      y = \frac{100}{x}
      $$

      Ponieważ siatka biegnie wzdłuż dwóch boków prostopadłych do muru i jednego boku równoległego do muru, jej długość wynosi:

      $$
      L(x) = 2x + y = 2x + \frac{100}{x}
      $$
```

## Podsumowanie

- **Budowa modelu przed rachunkiem różniczkowym:** zanim policzysz pochodną, nazwij zmienną decyzyjną i zapisz funkcję celu jednej zmiennej za pomocą więzów z treści. Zawsze wyznacz też realistyczną dziedzinę $D$ (dodatnie wymiary i ewentualne ograniczenia górne).
- **Uniwersalność pochodnej:** pochodna pozwala optymalizować nie tylko funkcje kwadratowe, lecz także wielomiany wyższych stopni (np. objętości brył) oraz funkcje wymierne (np. minimalne pole powierzchni lub koszt przy ustalonej objętości).
- **Obowiązkowa weryfikacja ekstremum globalnego:** równanie $f'(x_0) = 0$ wskazuje jedynie kandydatów. Pełne rozwiązanie wymaga zbadania znaku pochodnej $f'(x)$ w całej dziedzinie $D$, aby udowodnić, że w $x_0$ funkcja naprawdę osiąga wartość największą albo najmniejszą.
- **Pułapka przedziału domkniętego:** jeżeli dziedzina modelu jest przedziałem domkniętym $\langle a, b \rangle$, porównuj zawsze wartości funkcji we wszystkich punktach stacjonarnych z $(a, b)$ ORAZ w obu krańcach $a$ i $b$ – optimum może wypaść na krańcu!
- **Krytyczna ocena modelu:** wynik matematyczny to rozwiązanie wyidealizowanego modelu – w praktyce zawsze warto sprawdzić, czy dodatkowe czynniki (grubość materiału, zakładki technologiczne, standardowe wymiary arkuszy) wymagają korekty teoretycznego optimum.
