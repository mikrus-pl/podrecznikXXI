---
title: 'Zadania optymalizacyjne z pochodną: od modelu do weryfikacji ekstremum'
requirements: ["III.10", "VI.2"]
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

Wyobraź sobie, że pracujesz w dziale projektowym firmy produkującej opakowania. Masz do dyspozycji kwadratowy arkusz sztywnej tektury o wymiarach $12\text{ dm} \times 12\text{ dm}$. Chcesz wyciąć z każdego z czterech narożników identyczny kwadrat o boku $x$, a następnie zagiąć cztery pozostałe paski w górę, tworząc otwarte pudełko (bez wieczka). Jaką długość boku $x$ należy wyciąć, aby pudełko miało **największą możliwą objętość**?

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

Zanim użyjemy pochodnej, sprawdźmy kilka konkretnych cięć liczbowo! Jeśli wycinamy po $x\text{ dm}$ z obu końców każdego boku arkusza, to dno pudełka jest kwadratem o boku $(12 - 2x)\text{ dm}$, a wysokość ścianek wynosi $x\text{ dm}$. Objętość pudełka wyraża się więc wzorem $V(x) = x(12 - 2x)^2$.

| Długość cięcia $x$ | Bok dna $12 - 2x$ | Objętość pudełka $V(x)$ |
|---|---|---|
| $1\text{ dm}$ | $10\text{ dm}$ | $1 \cdot 10^2 = 100\text{ dm}^3$ |
| $2\text{ dm}$ | $8\text{ dm}$ | $2 \cdot 8^2 = 128\text{ dm}^3$ |
| $3\text{ dm}$ | $6\text{ dm}$ | $3 \cdot 6^2 = 108\text{ dm}^3$ |
| $4\text{ dm}$ | $4\text{ dm}$ | $4 \cdot 4^2 = 64\text{ dm}^3$ |
| $6\text{ dm}$ | $0\text{ dm}$ | $6 \cdot 0^2 = 0\text{ dm}^3$ |

Widać wyraźny kompromis: zbyt małe cięcie $x$ daje bardzo płytką tackę, a zbyt duże cięcie $x$ niemal całkowicie niszczy dno pudełka. Na poziomie podstawowym w każdym zadaniu optymalizacyjnym dostawaliśmy funkcję kwadratową, więc wystarczyło podstawić współczynniki do wzoru na wierzchołek paraboli $p = -\frac{b}{2a}$. Tymczasem po wymnożeniu nawiasu nasza funkcja objętości ma postać $V(x) = 4x^3 - 48x^2 + 144x$ – to **wielomian trzeciego stopnia**, a przy minimalizowaniu ilości blachy na zbiornik o zadanej pojemności pojawiają się **funkcje wymierne** ze składnikiem typu $\frac{128}{a}$. Wzór na wierzchołek paraboli tu w ogóle nie działa!

Dopiero **pochodna** daje uniwersalne narzędzie do rozwiązywania zadań optymalizacyjnych – ale samo obliczenie $f'(x) = 0$ to za mało. Równie ważne jest poprawne **zbudowanie modelu**, dokładne określenie **dziedziny** wynikającej z rzeczywistości, ścisła **weryfikacja ekstremum globalnego** (również na krańcach przedziału domkniętego!) oraz krytyczna ocena, jak bardzo idealizacja matematyczna pasuje do realnego problemu.

```recap
title: Zanim zaczniesz – przypomnij sobie optymalizację kwadratową, bryły i podobieństwo
prompt: Otwórz zakładki, aby odświeżyć narzędzia z poziomu podstawowego, z których będziemy dziś budować funkcje celu i równania wiążące zmienne.
tabs:
  - label: Optymalizacja z funkcją kwadratową
    text: 'Każde zadanie optymalizacyjne zaczyna się tak samo: wybieramy zmienną $x$, wyrażamy pozostałe wielkości przez $x$ za pomocą danych z treści, wyznaczamy dziedzinę (długości i wymiary muszą być dodatnie!) i zapisujemy funkcję celu jednej zmiennej.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/optymalizacja-z-funkcja-kwadratowa
    linkLabel: Wróć do optymalizacji z funkcją kwadratową
  - label: Pola i objętości brył
    text: 'Dla graniastosłupa prostego objętość wynosi $V = P_p \cdot H$, a pole całkowite $P_c = 2P_p + P_b$ (dla zbiornika otwartego bez wieczka bierzemy tylko jedną podstawę: $P = P_p + P_b$). Dla prostopadłościanu o krawędziach $a, b, c$ mamy $V = abc$.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/pola-i-objetosci-graniastoslupow-i-ostroslupow
    linkLabel: Wróć do pól i objętości brył
  - label: Trójkąty podobne
    text: 'Gdy wpisujemy prostokąt w trójkąt lub walec w stożek, proporcje odpowiednich boków i wysokości w trójkątach podobnych dostarczają brakującego równania wiążącego wysokość z szerokością.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: Wróć do trójkątów podobnych
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Schemat budowania modelu z poziomu podstawowego pozostaje bez zmian – jedynie etap szukania wierzchołka paraboli zastępujemy badaniem znaku pochodnej $f''(x)$ w całej dziedzinie modelu.'
```

## Sześć kroków od problemu praktycznego do zweryfikowanego optimum

Dobrze rozwiązane zadanie optymalizacyjne przypomina raport inżynierski: czytelnik musi dokładnie widzieć, co oznacza zmienna, skąd wynikają ograniczenia, dlaczego znaleziony punkt jest najlepszy w całej dziedzinie i jakie są granice stosowalności modelu.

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
title: 'Przykład 1: Pudełko o maksymalnej objętości z kwadratowego arkusza tektury'
intro: 'Z kwadratowego arkusza tektury o boku $12\text{ dm}$ wycinamy w czterech narożnikach jednakowe kwadraty o boku $x$ i zaginamy brzegi, budując otwarte pudełko. Wyznaczymy długość $x$, dla której objętość pudełka jest największa, oraz obliczymy tę objętość.'
steps:
  - label: Krok 1 – Ustalenie wymiarów pudełka i dziedziny modelu
    text: 'Wysokość pudełka wynosi $x$, a bok kwadratowego dna wynosi $12 - 2x$ (ponieważ z każdego boku arkusza odcinamy po dwa odcinki długości $x$). Oba wymiary muszą być ściśle dodatnie.'
    eq: 'x > 0 \quad \text{oraz} \quad 12 - 2x > 0 \iff 0 < x < 6'
    op: 'Zapisujemy dziedzinę modelu $D = (0, 6)$ i układamy funkcję celu $V(x)$'
    why: 'Dla $x \le 0$ nie mamy ścianek bocznych, a dla $x \ge 6$ nie pozostaje żaden materiał na dno, więc sensowny geometrycznie przedział to przedział otwarty $(0, 6)$.'
  - label: Krok 2 – Budowa i uporządkowanie funkcji objętości
    eq: 'V(x) = x \cdot (12 - 2x)^2'
    op: 'Rozwijamy kwadrat różnicy $(12 - 2x)^2 = 144 - 48x + 4x^2$ i mnożymy przez $x$'
    why: 'Postać wielomianowa pozwala błyskawicznie obliczyć pochodną bez użycia reguły iloczynu i funkcji złożonej.'
  - eq: 'V(x) = 4x^3 - 48x^2 + 144x'
    op: 'Obliczamy pochodną $V''(x)$ i wyłączamy wspólny czynnik $12$ przed nawias'
    why: 'Szukamy punktów stacjonarnych, w których chwilowa szybkość zmiany objętości jest równa zeru.'
  - label: Krok 3 – Pochodna i wyznaczenie kandydatów w dziedzinie
    eq: 'V''(x) = 12x^2 - 96x + 144 = 12(x^2 - 8x + 12)'
    op: 'Rozkładamy trójmian $x^2 - 8x + 12$ na postać iloczynową (liczby $2$ i $6$ mają sumę $8$ i iloczyn $12$)'
    why: 'Postać iloczynowa natychmiast daje miejsca zerowe i ułatwia badanie znaku pochodnej.'
  - eq: 'V''(x) = 12(x - 2)(x - 6)'
    op: 'Rozwiązujemy równanie $V''(x) = 0$ i wybieramy rozwiązania należące do dziedziny $D = (0, 6)$'
    why: 'Punkt $x = 6$ leży poza dziedziną otwartą $(0, 6)$ (odpowiada zerowemu dnu), więc jedynym kandydatem w dziedzinie jest $x = 2$.'
  - eq: 'V''(x) = 0 \iff x = 2 \in (0, 6) \quad (\text{rozwiązanie } x = 6 \notin (0, 6) \text{ odrzucamy})'
    op: 'Badamy znak pochodnej $V''(x) = 12(x - 2)(x - 6)$ na całej dziedzinie $D = (0, 6)$'
    why: 'Musimy udowodnić, że $x = 2$ daje największą wartość w całym przedziale $(0, 6)$, a nie minimum.'
  - label: Krok 4 – Weryfikacja maksimum globalnego i obliczenie największej objętości
    text: 'Dla $x \in (0, 2)$ oba czynniki $(x - 2)$ oraz $(x - 6)$ są ujemne, więc ich iloczyn jest dodatni ($V''(x) > 0$, funkcja $V$ rośnie). Dla $x \in (2, 6)$ czynnik $(x - 2)$ jest dodatni, a $(x - 6)$ ujemny, więc $V''(x) < 0$ (funkcja $V$ maleje).'
    eq: 'V''(x) > 0 \text{ dla } x \in (0, 2), \qquad V''(x) < 0 \text{ dla } x \in (2, 6)'
    op: 'Skoro w całej dziedzinie funkcja $V$ najpierw rośnie do $x = 2$, a potem stale maleje, obliczamy $V(2)$'
    why: 'Taki rozkład monotoniczności gwarantuje, że w punkcie $x = 2$ funkcja osiąga jedyne **maksimum globalne** w całej dziedzinie $(0, 6)$.'
  - eq: 'V(2) = 2 \cdot (12 - 2 \cdot 2)^2 = 2 \cdot 8^2 = 128'
    note: 'Ocena adekwatności modelu: w prawdziwej fabryce tektura ma niezerową grubość, a ścianki wymagają wąskich zakładek na klej. Dodatkowo cztery wycięte narożniki stanowią odpad o powierzchni $4 \cdot 2^2 = 16\text{ dm}^2$ (czyli $\frac{1}{9} \approx 11{,}1\%$ arkusza). Mimo to wynik $x = 2\text{ dm}$ wyznacza optymalny punkt wyjścia dla konstruktora.'
result: 'Pudełko ma największą objętość dla cięcia o boku $x = 2\text{ dm}$ (dno $8\text{ dm} \times 8\text{ dm}$, wysokość $2\text{ dm}$). Największa możliwa objętość wynosi $128\text{ dm}^3$ (czyli $128\text{ litrów}$).'
```

## Model wymierny: minimalny koszt materiału przy ustalonej objętości

W wielu problemach technicznych objętość jest z góry narzucona, a naszym celem jest **minimalizacja zużycia materiału** (czyli pola powierzchni). Rozważ otwarty zbiornik na deszczówkę (bez pokrywy) w kształcie graniastosłupa prawidłowego czworokątnego o boku podstawy $a$ i wysokości $h$. Zbiornik musi pomieścić dokładnie $V = 32\text{ m}^3$ wody.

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

Zauważmy najpierw fizyczny sens kompromisu na dwóch skrajnych projektach:
- Gdy zrobimy bardzo szerokie dno ($a = 8\text{ m}$), wysokość wyniesie zaledwie $h = \frac{32}{64} = 0{,}5\text{ m}$, ale samo dno pochłonie $64\text{ m}^2$ blachy, a cztery ściany boczne kolejne $16\text{ m}^2$ – łącznie $80\text{ m}^2$.
- Gdy zrobimy wąski komin ($a = 1\text{ m}$), wysokość wzrośnie aż do $h = 32\text{ m}$, więc cztery ściany boczne pochłoną aż $128\text{ m}^2$ blachy – łącznie z dnem aż $129\text{ m}^2$!

Gdzie leży najtańszy projekt pośredni? Zbudujmy funkcję celu jednej zmiennej i znajdźmy dokładne minimum.

```derivation
title: 'Przykład 2: Minimalna powierzchnia blachy na otwarty zbiornik o objętości 32 metrów sześciennych'
intro: 'Otwarty zbiornik (bez pokrywy) w kształcie prostopadłościanu o kwadratowym dnie boku $a$ i wysokości $h$ ma mieć objętość $V = 32\text{ m}^3$. Wyznaczymy wymiary $a$ oraz $h$, przy których pole powierzchni blachy $P$ jest najmniejsze, i obliczymy to pole.'
steps:
  - label: Krok 1 – Zapisanie więzu objętościowego i dziedziny
    text: 'Oba wymiary zbiornika muszą być dodatnie ($a > 0$, $h > 0$). Z warunku stałej objętości $a^2 h = 32$ wyznaczamy wysokość $h$ jako funkcję boku dna $a$.'
    eq: 'a^2 h = 32 \implies h = \frac{32}{a^2}, \qquad a \in (0, +\infty)'
    op: 'Zapisujemy pole powierzchni blachy (jedno dno i cztery ściany boczne) i podstawiamy $h = \frac{32}{a^2}$'
    why: 'Dla każdego $a > 0$ otrzymujemy dodatnią wysokość $h > 0$, więc dziedziną modelu jest przedział $(0, +\infty)$. Podstawienie usuwa drugą zmienną $h$.'
  - label: Krok 2 – Funkcja celu i przygotowanie do różniczkowania
    eq: 'P(a) = a^2 + 4ah = a^2 + 4a \cdot \frac{32}{a^2}'
    op: 'Skracamy $a$ w drugim składniku i zapisujemy ułamek jako potęgę o wykładniku ujemnym'
    why: 'Zapis $\frac{128}{a} = 128a^{-1}$ pozwala obliczyć pochodną bezpośrednio ze wzoru na pochodną funkcji potęgowej.'
  - eq: 'P(a) = a^2 + \frac{128}{a} = a^2 + 128a^{-1}'
    op: 'Różniczkujemy funkcję $P(a)$ względem zmiennej $a$'
    why: 'Pochodna wyrazu $a^2$ wynosi $2a$, a pochodna wyrazu $128a^{-1}$ wynosi $128 \cdot (-1)a^{-2} = -\frac{128}{a^2}$.'
  - label: Krok 3 – Obliczenie pochodnej i sprowadzenie do wspólnego mianownika
    eq: 'P''(a) = 2a - \frac{128}{a^2}'
    op: 'Sprowadzamy różnicę do wspólnego mianownika $a^2$ i wyłączamy czynnik $2$ w liczniku'
    why: 'Wspólny mianownik $a^2 > 0$ pozwala w jednym ułamku zobaczyć znak i miejsca zerowe pochodnej.'
  - eq: 'P''(a) = \frac{2a^3 - 128}{a^2} = \frac{2(a^3 - 64)}{a^2}'
    op: 'Rozkładamy różnicę sześcianów $a^3 - 64 = a^3 - 4^3$ ze wzoru $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$'
    why: 'Postać iloczynowa licznika od razu ujawni pierwiastek $a = 4$ oraz pokaże, że drugi czynnik nie ma pierwiastków rzeczywistych.'
  - eq: 'P''(a) = \frac{2(a - 4)(a^2 + 4a + 16)}{a^2}'
    op: 'Rozwiązujemy równanie $P''(a) = 0$ w dziedzinie $D = (0, +\infty)$'
    why: 'Dla każdego $a > 0$ czynnik $a^2 + 4a + 16$ jest ściśle dodatni, więc jedynym pierwiastkiem pochodnej jest $a = 4$.'
  - label: Krok 4 – Weryfikacja minimum globalnego
    eq: 'P''(a) = 0 \iff a = 4 \in (0, +\infty)'
    op: 'Sprawdzamy znak pochodnej $P''(a)$ na całej dziedzinie $(0, +\infty)$'
    why: 'Ponieważ dla każdego $a > 0$ wyrażenia $2$, $a^2$ oraz $a^2 + 4a + 16$ są dodatnie, znak $P''(a)$ jest identyczny ze znakiem czynnika $(a - 4)$.'
  - eq: 'P''(a) < 0 \text{ dla } a \in (0, 4), \qquad P''(a) > 0 \text{ dla } a \in (4, +\infty)'
    op: 'Obliczamy odpowiadającą optymalną wysokość $h$ oraz minimalne pole powierzchni $P(4)$'
    why: 'Funkcja $P$ maleje w całym przedziale $(0, 4\rangle$ i rośnie w całym przedziale $\langle 4, +\infty)$, więc w punkcie $a = 4$ przyjmuje jedyne **minimum globalne**.'
  - label: Krok 5 – Obliczenie optymalnych wymiarów i minimalnego pola
    eq: 'h = \frac{32}{4^2} = 2'
    op: 'Podstawiamy $a = 4$ do wzoru funkcji celu $P(a) = a^2 + \frac{128}{a}$'
    why: 'Wyznaczamy najmniejsze możliwe pole powierzchni blachy potrzebnej na zbiornik.'
  - eq: 'P(4) = 4^2 + \frac{128}{4} = 48'
    note: 'Zauważ piękną geometryczną prawidłowość: dla zbiornika bez pokrywy optymalne wymiary to $4\text{ m} \times 4\text{ m} \times 2\text{ m}$, czyli dokładnie **połowa sześcianu**! Gdyby zbiornik miał również pokrywę ($P(a) = 2a^2 + \frac{128}{a}$), optymalnym kształtem byłby pełny sześcian.'
result: 'Najmniejsze zużycie blachy uzyskuje się dla zbiornika o podstawie kwadratowej $4\text{ m} \times 4\text{ m}$ i wysokości $2\text{ m}$. Minimalne pole powierzchni wynosi $48\text{ m}^2$.'
```

## Przedział domknięty i krańce dziedziny – kiedy punkt stacjonarny nie wystarcza?

W realnych projektach zmienna decyzyjna rzadko może przyjmować dowolnie duże wartości. Wyobraź sobie, że nasz zbiornik na deszczówkę z Przykładu 2 musi zmieścić się na wąskim tarasie, gdzie bok podstawy $a$ może wynosić co najmniej $2\text{ m}$ (ze względu na stabilność), ale **nie więcej niż $3\text{ m}$** (bo dalej stoi ściana budynku). Dziedziną modelu staje się wtedy **przedział domknięty** $a \in \langle 2, 3 \rangle$.

Spójrz, co dzieje się w tej sytuacji! Wyliczony wcześniej punkt stacjonarny $a = 4\text{ m}$ leży **poza przedziałem** $\langle 2, 3 \rangle$. W całym przedziale $\langle 2, 3 \rangle$ pochodna $P'(a) = \frac{2(a^3 - 64)}{a^2}$ jest ujemna, więc funkcja $P(a)$ cały czas maleje od $P(2) = 68\text{ m}^2$ do $P(3) = 9 + \frac{128}{3} = 51\frac{2}{3}\text{ m}^2$. Najlepsze dopuszczalne rozwiązanie znajduje się więc na **prawym krańcu przedziału** $a = 3\text{ m}$, mimo że pochodna w punkcie $a = 3$ wcale nie jest równa zeru!

Jeszcze ciekawsza sytuacja zachodzi wtedy, gdy punkt stacjonarny **leży wewnątrz** przedziału domkniętego $\langle a, b \rangle$, ale mimo to wartość na jednym z krańców okazuje się jeszcze większa (lub mniejsza). Porządkuje to niezwykle praktyczna reguła wynikająca z twierdzenia Weierstrassa.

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
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Wróć do przedziałów liczbowych
  - label: Symetria wykresu paraboli
    text: 'Parabola o równaniu $y = 12 - x^2$ ma wierzchołek $(0, 12)$ i jest symetryczna względem osi $Oy$. Jeśli prawy górny wierzchołek prostokąta ma współrzędne $(x, 12 - x^2)$ dla $x > 0$, to lewy górny wierzchołek ma współrzędne $(-x, 12 - x^2)$, a długość podstawy prostokąta wynosi dokładnie $2x$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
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
steps:
  - label: Krok 1 – Sprawdzenie poprawności dziedziny i budowa funkcji pola
    text: 'Aby górne wierzchołki leżały nad osią $Ox$, musi zachodzić $12 - x^2 > 0$, co przy dodatniej połowie szerokości $x > 0$ oznacza $0 < x < 2\sqrt{3} \approx 3{,}46$. Zadany przedział $\langle 1, 3 \rangle$ mieści się więc w całości pod łukiem paraboli. Szerokość prostokąta wynosi $2x$, a jego wysokość wynosi $12 - x^2$.'
    eq: 'P(x) = 2x(12 - x^2) = 24x - 2x^3, \qquad x \in \langle 1, 3 \rangle'
    op: 'Obliczamy pochodną $P''(x)$ i szukamy punktów stacjonarnych wewnątrz przedziału $(1, 3)$'
    why: 'Funkcja $P$ jest wielomianem, więc jest ciągła na przedziale domkniętym $\langle 1, 3 \rangle$ i różniczkowalna w $(1, 3)$.'
  - label: Krok 2 – Pochodna i punkty stacjonarne
    eq: 'P''(x) = 24 - 6x^2 = 6(4 - x^2) = 6(2 - x)(2 + x)'
    op: 'Rozwiązujemy równanie $P''(x) = 0$ i sprawdzamy, które pierwiastki leżą w przedziale $(1, 3)$'
    why: 'Pierwiastek $x = -2$ nie należy do przedziału $(1, 3)$, więc jedynym kandydatem wewnętrznym jest $x = 2$.'
  - eq: 'P''(x) = 0 \iff x = 2 \in (1, 3) \quad (\text{odrzucamy } x = -2 \notin (1, 3))'
    op: 'Obliczamy wartości funkcji pola $P(x)$ w punkcie stacjonarnym $x = 2$ oraz na obu krańcach: $x = 1$ i $x = 3$'
    why: 'Na przedziale domkniętym kandydatami do ekstremum globalnego są zarówno punkty stacjonarne z wnętrza przedziału, jak i oba krańce.'
  - label: Krok 3 – Porównanie wartości w punkcie stacjonarnym i na krańcach
    eq: 'P(1) = 24 \cdot 1 - 2 \cdot 1^3 = 22'
    op: 'Obliczamy pole dla $x = 2$'
    why: 'Sprawdzamy wartość pola w punkcie stacjonarnym $x = 2$.'
  - eq: 'P(2) = 24 \cdot 2 - 2 \cdot 2^3 = 48 - 16 = 32'
    op: 'Obliczamy pole na prawym krańcu $x = 3$'
    why: 'Porównujemy oba krańce, aby wybrać prawdziwe minimum globalne na przedziale $\langle 1, 3 \rangle$.'
  - eq: 'P(3) = 24 \cdot 3 - 2 \cdot 3^3 = 72 - 54 = 18'
    note: 'Zauważ: w przedziale $\langle 1, 2)$ mamy $P''(x) > 0$ (pole rośnie od $22$ do $32$), a w przedziale $(2, 3\rangle$ mamy $P''(x) < 0$ (pole maleje od $32$ aż do $18$). Maksimum leży w punkcie wewnętrznym $x = 2$, natomiast minimum wypada na prawym krańcu $x = 3$.'
result: 'Największe pole prostokąta wynosi $32$ (osiągane dla $x = 2$, wymiary $4 \times 8$), a najmniejsze pole wynosi $18$ (osiągane na krańcu $x = 3$, wymiary $6 \times 3$).'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Graniastosłup prawidłowy czworokątny o największej objętości'
prompt: 'Suma długości wszystkich krawędzi graniastosłupa prawidłowego czworokątnego wynosi $72\text{ cm}$. Wyznacz długości krawędzi tego graniastosłupa, dla których jego objętość jest największa, oraz oblicz tę największą objętość.'
hint: 'Policz uważnie liczbę krawędzi: graniastosłup czworokątny ma $8$ krawędzi podstawy (po $4$ w dolnej i górnej podstawie) oraz $4$ krawędzie boczne. Zapisz równanie $8a + 4H = 72$, wyznacz $H$ i sprawdź dziedzinę $a$.'
steps:
  - label: Krok 1 – Równanie więzów i dziedzina
    text: 'Oznaczmy długość krawędzi podstawy przez $a > 0$, a wysokość graniastosłupa przez $H > 0$. Graniastosłup ma $8$ krawędzi podstawy i $4$ krawędzie boczne.'
    eq: '8a + 4H = 72'
    op: 'Dzielimy obie strony przez $4$ i wyznaczamy wysokość $H$'
    why: 'Uzależniamy wysokość $H$ od zmiennej $a$, aby otrzymać funkcję jednej zmiennej.'
  - eq: '2a + H = 18 \implies H = 18 - 2a'
    op: 'Wyznaczamy dziedzinę z warunków $a > 0$ oraz $H > 0$'
    why: 'Obie krawędzie bryły muszą mieć dodatnie długości.'
  - eq: '18 - 2a > 0 \iff a < 9, \qquad D = (0, 9)'
    op: 'Zapisujemy funkcję objętości $V(a) = a^2 \cdot H$ i wymnażamy nawias'
    why: 'Podstawą graniastosłupa prawidłowego czworokątnego jest kwadrat o polu $a^2$.'
  - label: Krok 2 – Funkcja objętości i pochodna
    eq: 'V(a) = a^2(18 - 2a) = 18a^2 - 2a^3'
    op: 'Obliczamy pochodną $V''(a)$ i rozkładamy ją na postać iloczynową'
    why: 'Szukamy punktów stacjonarnych w przedziale $(0, 9)$.'
  - eq: 'V''(a) = 36a - 6a^2 = 6a(6 - a)'
    op: 'Rozwiązujemy równanie $V''(a) = 0$ z uwzględnieniem dziedziny $D = (0, 9)$'
    why: 'Rozwiązanie $a = 0$ nie należy do dziedziny otwartej $(0, 9)$, więc zostaje tylko $a = 6$.'
  - label: Krok 3 – Weryfikacja maksimum globalnego i obliczenie wymiarów
    eq: 'V''(a) = 0 \iff a = 6 \in (0, 9)'
    op: 'Badamy znak pochodnej $V''(a) = 6a(6 - a)$ na całym przedziale $(0, 9)$'
    why: 'Dla $a \in (0, 6)$ mamy $6a > 0$ i $6 - a > 0$, więc $V''(a) > 0$ ($V$ rośnie). Dla $a \in (6, 9)$ mamy $6a > 0$ i $6 - a < 0$, więc $V''(a) < 0$ ($V$ maleje).'
  - eq: 'H = 18 - 2 \cdot 6 = 6'
    op: 'Podstawiamy optymalne wymiary $a = 6\text{ cm}$ i $H = 6\text{ cm}$ do wzoru na objętość $V = a^2 H$'
    why: 'Wyznaczamy największą możliwą objętość graniastosłupa.'
  - eq: 'V(6) = 6^2 \cdot 6 = 216'
result: 'Graniastosłup osiąga największą objętość wtedy, gdy jest sześcianem o krawędziach $a = 6\text{ cm}$ i $H = 6\text{ cm}$. Największa objętość wynosi $216\text{ cm}^3$.'
```

```reveal
title: 'Zadanie 2: Projekt ulotki – minimalne zużycie papieru przy stałych marginesach'
prompt: 'Drukarnia projektuje prostokątną ulotkę, której zadrukowane pole tekstu musi mieć dokładnie $200\text{ cm}^2$. Marginesy górny i dolny muszą mieć po $2\text{ cm}$, a marginesy lewy i prawy po $1\text{ cm}$. Wyznacz wymiary całego arkusza papieru, przy których jego pole powierzchni jest najmniejsze, i oblicz to minimalne pole.'
hint: 'Oznacz szerokość i wysokość zadrukowanego prostokąta przez $x$ i $y$ ($xy = 200$). Wtedy cały arkusz ma wymiary $(x + 2)$ na $(y + 4)$!'
steps:
  - label: Krok 1 – Zapisanie więzów i wymiarów całego arkusza
    text: 'Niech $x > 0$ oznacza szerokość, a $y > 0$ wysokość pola tekstu. Ponieważ pole tekstu wynosi $200\text{ cm}^2$, mamy zależność $y = \frac{200}{x}$ dla $x \in (0, +\infty)$. Po dodaniu marginesów (po $1\text{ cm}$ z boków oraz po $2\text{ cm}$ u góry i u dołu) cały arkusz ma szerokość $x + 2$ oraz wysokość $y + 4$.'
    eq: 'S(x) = (x + 2)\left(\frac{200}{x} + 4\right), \qquad x \in (0, +\infty)'
    op: 'Wymnażamy nawiasy, aby uzyskać prostą sumę składników przed różniczkowaniem'
    why: 'Rozbicie iloczynu na sumę pozwala obliczyć pochodną bezpośrednio z reguły potęgowej.'
  - label: Krok 2 – Uproszczenie funkcji pola i obliczenie pochodnej
    eq: 'S(x) = 200 + 4x + \frac{400}{x} + 8 = 4x + \frac{400}{x} + 208'
    op: 'Obliczamy pochodną $S''(x)$, korzystając z $\left(\frac{400}{x}\right)'' = -\frac{400}{x^2}$'
    why: 'Pochodna stałej $208$ wynosi $0$, a pochodna składnika $4x$ wynosi $4$.'
  - eq: 'S''(x) = 4 - \frac{400}{x^2}'
    op: 'Sprowadzamy wyrażenie do wspólnego mianownika $x^2$ i wyłączamy liczbę $4$ przed nawias w liczniku'
    why: 'Wspólny mianownik $x^2 > 0$ pozwala czytelnie zapisać licznik przed rozkładem na czynniki.'
  - eq: 'S''(x) = \frac{4x^2 - 400}{x^2} = \frac{4(x^2 - 100)}{x^2}'
    op: 'Rozkładamy różnicę kwadratów $x^2 - 100 = (x - 10)(x + 10)$'
    why: 'Postać iloczynowa licznika natychmiast pokazuje miejsca zerowe oraz zmianę znaku pochodnej.'
  - eq: 'S''(x) = \frac{4(x - 10)(x + 10)}{x^2}'
    op: 'Rozwiązujemy równanie $S''(x) = 0$ dla $x \in (0, +\infty)$'
    why: 'Rozwiązanie $x = -10$ odrzucamy, ponieważ nie należy do dziedziny modelu $D = (0, +\infty)$ (szerokość musi być dodatnia); jedynym kandydatem w dziedzinie jest $x = 10$.'
  - label: Krok 3 – Weryfikacja minimum globalnego i wymiary arkusza
    text: 'Dla każdego $x > 0$ wyrażenia $4$, $x^2$ oraz $x + 10$ są dodatnie, więc o znaku $S''(x)$ decyduje czynnik $(x - 10)$. Dla $x \in (0, 10)$ zachodzi $S''(x) < 0$ (pole maleje), a dla $x \in (10, +\infty)$ zachodzi $S''(x) > 0$ (pole rośnie). Zatem $x = 10\text{ cm}$ daje jedyne minimum globalne.'
    eq: 'y = \frac{200}{10} = 20'
    op: 'Dodajemy marginesy do wymiarów pola tekstu ($x + 2$ oraz $y + 4$) i obliczamy pole arkusza'
    why: 'Pytanie w zadaniu dotyczy wymiarów całego arkusza papieru, a nie samego prostokąta tekstu!'
  - eq: 'x + 2 = 12, \qquad y + 4 = 24'
    op: 'Mnożymy wyznaczone wymiary całego arkusza papieru, aby obliczyć jego minimalne pole'
    why: 'Sprawdzenie ze wzorem $S(10) = 4 \cdot 10 + \frac{400}{10} + 208 = 288$ daje dokładnie ten sam wynik.'
  - eq: 'S(10) = 12 \cdot 24 = 288'
    note: 'Ocena modelu: w rzeczywistej drukarni papier kupuje się w standardowych arkuszach (np. formatu A5 o wymiarach $14{,}8\text{ cm} \times 21\text{ cm}$), dlatego po wyznaczeniu teoretycznego optimum $12\text{ cm} \times 24\text{ cm}$ drukarz sprawdza jeszcze, jak najlepiej rozłożyć ulotki na dużym arkuszu produkcyjnym bez ścinków.'
result: 'Najmniejsze pole powierzchni ma arkusz o wymiarach $12\text{ cm} \times 24\text{ cm}$. Jego minimalne pole wynosi $288\text{ cm}^2$.'
```

```reveal
title: 'Zadanie 3: Wartość największa i najmniejsza na przedziale domkniętym – pułapka krańca'
prompt: 'Wyznacz wartość największą oraz wartość najmniejszą funkcji $f(x) = x^3 - 3x^2 - 9x + 10$ w przedziale domkniętym $\langle -2, 6 \rangle$.'
hint: 'Wyznacz oba pierwiastki pochodnej $f''(x) = 0$, sprawdź czy należą do przedziału $(-2, 6)$, a następnie oblicz i porównaj cztery wartości funkcji $f$: w obu punktach stacjonarnych oraz na obu krańcach $-2$ i $6$!'
steps:
  - label: Krok 1 – Obliczenie pochodnej i wyznaczenie punktów stacjonarnych
    text: 'Funkcja $f$ jest wielomianem, więc jest ciągła na przedziale $\langle -2, 6 \rangle$ i różniczkowalna wewnątrz tego przedziału.'
    eq: 'f''(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x + 1)(x - 3)'
    op: 'Rozwiązujemy równanie $f''(x) = 0$ i sprawdzamy przynależność pierwiastków do wnętrza przedziału $(-2, 6)$'
    why: 'Oba rozwiązania leżą w przedziale $(-2, 6)$, więc oba stają się kandydatami do wartości skrajnych.'
  - eq: 'f''(x) = 0 \iff x = -1 \in (-2, 6) \quad \text{lub} \quad x = 3 \in (-2, 6)'
    op: 'Obliczamy wartości funkcji $f$ we wszystkich czterech punktach kandydujących: $-2$, $-1$, $3$ oraz $6$'
    why: 'Każde ekstremum globalne funkcji ciągłej na przedziale domkniętym wypada w punkcie stacjonarnym albo na jednym z krańców.'
  - label: Krok 2 – Obliczenie wartości na lewym krańcu i w punktach stacjonarnych
    eq: 'f(-2) = (-2)^3 - 3 \cdot (-2)^2 - 9 \cdot (-2) + 10 = -8 - 12 + 18 + 10 = 8'
    op: 'Obliczamy wartość w pierwszym punkcie stacjonarnym $x = -1$'
    why: 'W punkcie $x = -1$ znajduje się maksimum lokalne – sprawdzimy później, czy jest ono największe w całym przedziale.'
  - eq: 'f(-1) = (-1)^3 - 3 \cdot (-1)^2 - 9 \cdot (-1) + 10 = -1 - 3 + 9 + 10 = 15'
    op: 'Obliczamy wartość w drugim punkcie stacjonarnym $x = 3$'
    why: 'W punkcie $x = 3$ funkcja ma minimum lokalne.'
  - eq: 'f(3) = 3^3 - 3 \cdot 3^2 - 9 \cdot 3 + 10 = 27 - 27 - 27 + 10 = -17'
    op: 'Obliczamy wartość na prawym krańcu przedziału $x = 6$'
    why: 'Dla $x > 3$ funkcja $f$ rośnie, więc na prawym krańcu może przekroczyć wartość maksimum lokalnego $f(-1) = 15$!'
  - label: Krok 3 – Obliczenie wartości na prawym krańcu i porównanie
    eq: 'f(6) = 6^3 - 3 \cdot 6^2 - 9 \cdot 6 + 10 = 216 - 108 - 54 + 10 = 64'
    note: 'Spójrz na pułapkę, którą udało się ominąć: maksimum lokalne w punkcie $x = -1$ wynosiło tylko $15$, podczas gdy na prawym krańcu $x = 6$ funkcja wzrosła aż do $64$!'
result: 'W przedziale domkniętym $\langle -2, 6 \rangle$ funkcja $f$ osiąga wartość największą równą $64$ (dla $x = 6$) oraz wartość najmniejszą równą $-17$ (dla $x = 3$).'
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
  - question: 'Rolnik wygradza prostokątny wybieg o powierzchni $100\text{ m}^2$ przylegający jednym bokiem do długiego, istniejącego muru (siatka potrzebna jest więc tylko na trzy boki: dwa boki o długości $x$ prostopadłe do muru i jeden bok o długości $y$ równoległy do muru). Który wzór poprawnie opisuje długość potrzebnej siatki $L(x)$?'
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

- **Budowa modelu przed rachunkiem różniczkowym:** zanim policzysz pierwszą pochodną, jasno określ zmienną decyzyjną, wykorzystaj więzy z treści do zapisania funkcji celu jednej zmiennej oraz wyznacz realistyczną dziedzinę $D$ (wszystkie wymiary dodatnie, uwzględnienie ewentualnych ograniczeń górnych).
- **Uniwersalność pochodnej:** pochodna pozwala optymalizować nie tylko funkcje kwadratowe, lecz także wielomiany wyższych stopni (np. objętości brył) oraz funkcje wymierne (np. minimalne pole powierzchni lub koszt przy ustalonej objętości).
- **Obowiązkowa weryfikacja ekstremum globalnego:** równanie $f'(x_0) = 0$ wskazuje jedynie kandydatów. Pełne rozwiązanie wymaga zbadania znaku pochodnej $f'(x)$ w całej dziedzinie $D$, aby udowodnić, że w $x_0$ funkcja naprawdę osiąga wartość największą albo najmniejszą.
- **Pułapka przedziału domkniętego:** jeżeli dziedzina modelu jest przedziałem domkniętym $\langle a, b \rangle$, porównuj zawsze wartości funkcji we wszystkich punktach stacjonarnych z $(a, b)$ ORAZ w obu krańcach $a$ i $b$ – optimum może wypaść na krańcu!
- **Krytyczna ocena modelu:** wynik matematyczny to rozwiązanie wyidealizowanego modelu – w praktyce zawsze warto sprawdzić, czy dodatkowe czynniki (grubość materiału, zakładki technologiczne, standardowe wymiary arkuszy) wymagają korekty teoretycznego optimum.
