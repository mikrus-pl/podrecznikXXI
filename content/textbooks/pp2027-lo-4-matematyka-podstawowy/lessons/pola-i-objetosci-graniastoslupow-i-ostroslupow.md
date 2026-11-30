---
title: "Graniastosłupy i ostrosłupy z trygonometrią: przekątne, pola powierzchni i objętości"
requirements: ["IV.10", "IV.12"]
minutes: 45
status: szkic
goals:
  - uzasadnisz intuicyjnie, skąd bierze się ułamek 1/3 we wzorze na objętość ostrosłupa,
  - wyprowadzisz i zastosujesz wzór na przekątną prostopadłościanu D = √(a² + b² + c²),
  - obliczysz pole powierzchni całkowitej i objętość graniastosłupa prostego oraz ostrosłupa prawidłowego z użyciem funkcji trygonometrycznych,
  - wykorzystasz zarówno kąty szczególne (30°, 45°, 60°), jak i dowolny kąt zadany przez wartość sinusa, cosinusa, tangensa lub tablice.
keywords: [graniastosłup prosty, ostrosłup prawidłowy, objętość ostrosłupa, pole powierzchni całkowitej, przekątna prostopadłościanu, trygonometria w stereometrii, zasada Cavalieriego]
---

## Zagadka z piaskiem: dlaczego ostrosłup mieści jedną trzecią, a nie połowę?

Wyobraź sobie dwa puste naczynia o **identycznej kwadratowej podstawie** i **dokładnie tej samej wysokości**: jedno w kształcie pudełka (graniastosłupa), a drugie w kształcie ostrosłupa. Kiedy na płaskiej kartce wpisujesz trójkąt w prostokąt o tej samej podstawie i wysokości, trójkąt zajmuje dokładnie **połowę** pola prostokąta ($P = \frac{1}{2} a h$).

Nic dziwnego, że wiele osób oczekuje w 3D tego samego wyniku – połowy! Jeśli jednak napełnisz ostrosłup piaskiem i przesypiesz go do pudełka, po dwóch przesypaniach pudełko wciąż będzie dalekie od pełnego. Zapełni się po brzegi dopiero za **trzecim razem**! Skąd w przestrzeni 3D bierze się tajemniczy czynnik $\frac{1}{3}$ zamiast $\frac{1}{2}$?

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Skąd jedna trzecia?
caption: 'Najpierw przesypuj piasek przyciskiem w scenie. Potem rozetnij sześcian na ostrosłupy – suwak „Rozsuń” odsuwa kawałki od siebie.'
height: 480
params: { n: 4, a: 6, H: 6, jedn: '' }
controls:
  - id: widok
    label: Doświadczenie
    type: choice
    value: piasek
    options:
      - { value: piasek, label: piasek }
      - { value: szesc, label: 6 ostrosłupów }
      - { value: trzy, label: 3 ostrosłupy }
  - { id: porcje, label: Przesypane ostrosłupy, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: rozsun, label: Rozsuń, type: slider, min: 0, max: 100, step: 10, value: 0 }
steps:
  - title: Ta sama podstawa i wysokość
    text: 'Ostrosłup i graniastosłup mają tę samą kwadratową podstawę i tę samą wysokość $H$. Ile razy trzeba przesypać piasek, żeby napełnić pudełko?'
    state: { widok: piasek, porcje: 0 }
  - title: Dwie porcje to za mało
    text: 'Po dwóch porcjach pudełko jest pełne dopiero w dwóch trzecich – „połowa” z płaskiego trójkąta tu nie działa.'
    state: { widok: piasek, porcje: 2 }
  - title: Trzecia porcja
    text: 'Dopiero trzy ostrosłupy piasku wypełniają graniastosłup: $V = \frac{1}{3} P_p \cdot H$.'
    state: { widok: piasek, porcje: 3 }
  - title: Sześcian z sześciu ostrosłupów
    text: 'Łączymy środek sześcianu z jego wierzchołkami. Powstaje $6$ przystających ostrosłupów – każdy stoi na jednej ścianie sześcianu.'
    state: { widok: szesc, rozsun: 70, jeden: false, etap: 0 }
  - title: Jeden z sześciu
    text: 'Podstawa $a^2$, wysokość $\frac{a}{2}$ – od środka do ściany. Sześć takich daje $a^3$, więc jeden ma $\frac{1}{6}a^3 = \frac{1}{3} \cdot a^2 \cdot \frac{a}{2}$.'
    state: { widok: szesc, rozsun: 0, jeden: true, etap: 2 }
  - title: Trzy ostrosłupy z jednego narożnika
    text: 'Drugi podział: wspólny wierzchołek w narożniku, podstawy na trzech ścianach, które go nie dotykają. Każdy ma wysokość $a$: $V = \frac{1}{3}a^2 \cdot a$.'
    state: { widok: trzy, rozsun: 70, etap: 2 }
parts:
  - id: ostroslupy
    name: Ostrosłupy
    text: 'Przystające kawałki sześcianu (albo miarka z piaskiem) – wszystkie mają tę samą objętość.'
  - id: graniastoslup
    name: Graniastosłup (sześcian)
    text: 'Bryła o tej samej podstawie i wysokości co ostrosłup – mieści dokładnie trzy jego objętości.'
  - id: piasek
    name: Piasek
    text: 'Każda porcja to objętość jednego ostrosłupa; kreski pokazują trzecie części wysokości.'
  - id: wysokosc
    name: Wysokość
    text: 'Wspólna wysokość $H$ (przy piasku) albo wysokość jednego ostrosłupa ($a$ lub $\frac{a}{2}$).'
  - id: obliczenia
    name: Rachunek
    text: 'Objętość jednego ostrosłupa z podziału sześcianu.'
```

## Głębokie „dlaczego?”: Sześcian rozcięty na 6 identycznych ostrosłupów

Nie musisz wierzyć na słowo ani używać rachunku całkowego – wystarczy jeden genialny pomysł z **sześcianem o krawędzi $a$**!

Weź sześcian o krawędzi $a$ i zaznacz jego dokładny geometryczny środek $O$ (punkt przecięcia przekątnych bryły). Teraz połącz ten środek $O$ odcinkami ze wszystkimi $8$ wierzchołkami sześcianu. Co się stało z wnętrzem sześcianu?

Sześcian rozpadł się idealnie, bez żadnej szczeliny i bez nakładania się, na **sześć przystających (identycznych) ostrosłupów prawidłowych czworokątnych**! Każdy z nich:
- opiera się na jednej z $6$ ścian sześcianu (podłoga, sufit, przód, tył, lewa i prawa ściana), więc jego pole podstawy wynosi $P_p = a^2$,
- ma wspólny wierzchołek w środku $O$, więc jego wysokość to dokładnie **połowa krawędzi sześcianu**: $H = \frac{a}{2}$!

```text
          +-------------+
         /|            /|
        / | \        /  |      Punkt O leży dokładnie w środku sześcianu:
       +-------------+  |      - odległość od O do każdej ze ścian to H = a/2,
       |\ |   \    / |  |      - na każdą z 6 ścian (o polu a^2) spada jeden
       | \|    O  /  |  |        identyczny ostrosłup!
       |  +------|---+--+
       | /    / \ |  | /       Suma objętości 6 ostrosłupów = objętość sześcianu:
       |/   /     \  |/          6 * V = a^3
       +-------------+           V = (1/6) * a^3 = (1/3) * a^2 * (a/2)
                                                 = (1/3) * Pp * H !
```

Spójrz na to wyprowadzenie krok po kroku – to jedno z najpiękniejszych objawień w szkolnej matematyce:

```derivation
title: 'Wyprowadzenie wzoru na objętość ostrosłupa z podziału sześcianu'
steps:
  - label: 'Krok 1 – Suma objętości 6 przystających ostrosłupów'
    text: 'Sześć identycznych ostrosłupów wypełnia cały sześcian o krawędzi $a$:'
    eq: '6 \cdot V_{\text{ostrosłupa}} = a^3'
    op: 'Dzielimy obie strony równania przez $6$'
    why: 'Skoro sześć przystających ostrosłupów daje objętość sześcianu $a^3$, jeden ostrosłup stanowi $\frac{1}{6}$ tej objętości.'
  - eq: 'V_{\text{ostrosłupa}} = \frac{1}{6} a^3'
    op: 'Rozpisujemy $\frac{1}{6} a^3$ przez pole podstawy $a^2$ i wysokość $\frac{a}{2}$'
    why: 'Rozbijamy czynnik $\frac{1}{6} = \frac{1}{3} \cdot \frac{1}{2}$ oraz $a^3 = a^2 \cdot a$, aby wyodrębnić pole ściany sześcianu $P_p = a^2$ i wysokość $H = \frac{a}{2}$.'
  - label: 'Krok 2 – Wyodrębnienie pola podstawy i wysokości'
    eq: 'V_{\text{ostrosłupa}} = \frac{1}{3} \cdot a^2 \cdot \frac{a}{2}'
    op: 'Podstawiamy $P_p = a^2$ oraz $H = \frac{a}{2}$'
    why: 'Zapisujemy wzór w postaci uniwersalnej, niezależnej od krawędzi $a$.'
  - eq: 'V_{\text{ostrosłupa}} = \frac{1}{3} P_p \cdot H'
result: 'Objętość ostrosłupa wynosi dokładnie $\frac{1}{3}$ iloczynu pola podstawy i wysokości.'
```

Ten sam wynik daje drugi słynny podział sześcianu o krawędzi $a$: jeśli wybierzesz **jeden narożnik** sześcianu jako wspólny wierzchołek i połączysz go z trzema ścianami, które nie stykają się z tym narożnikiem (podłogą, tylną ścianą i prawą ścianą), sześcian rozpadnie się dokładnie na **trzy przystające ostrosłupy skośne** o podstawie $P_p = a^2$ i wysokości $H = a$:

$$
3 \cdot V_{\text{skośnego}} = a^3
$$

Dzieląc obie strony przez $3$ i zapisując $a^3 = a^2 \cdot a = P_p \cdot H$, otrzymujemy dokładnie ten sam wzór:

$$
V_{\text{skośnego}} = \frac{1}{3} P_p \cdot H
$$

A dlaczego ten wzór działa dla **każdego** ostrosłupa – niezależnie od kształtu podstawy i tego, czy jest prosty, czy pochylony? Z powodu **zasady Cavalieriego**: wyobraź sobie wysoki stos cienkich kart do gry. Jeśli przesuniesz karty w bok, tworząc pochyloną wieżę, objętość stosu nie zmieni się ani o milimetr, ponieważ każdy poziomy przekrój na tej samej wysokości zachowuje to samo pole!

A dlaczego w 2D mamy $\frac{1}{2}$, a w 3D już $\frac{1}{3}$? W płaskim trójkącie szerokość maleje w stronę wierzchołka tylko w **jednym** wymiarze. W ostrosłupie przekrój kurczy się jednocześnie w **dwóch** wymiarach (w szerokości i w głębokości), więc w połowie wysokości pole przekroju wynosi już nie $\frac{1}{2}$, lecz tylko $\frac{1}{4}$ pola podstawy – ostrosłup jest więc znacznie „szczuplejszy” przy czubku niż trójkąt!

## Przekątna prostopadłościanu: twierdzenie Pitagorasa dwa razy pod rząd

Skąd bierze się słynny wzór na najdłuższą przekątną prostopadłościanu (na przykład na najdłuższy kij, który zmieści się w zamkniętym pudełku o wymiarach $a$, $b$, $c$)?

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Pitagoras dwa razy pod rząd
caption: 'Pudełko $12 \times 9 \times 8$. Najpierw trójkąt leżący na podłodze, potem trójkąt stojący pionowo – jego poziomą przyprostokątną jest przekątna podłogi.'
height: 460
params: { bryla: graniastoslup, n: 4, a: 12, b: 9, c: 8, wierzcholki: A1, jedn: '' }
controls:
  - id: trojkat
    label: Trójkąt
    type: choice
    value: '4'
    options:
      - { value: '0', label: samo pudełko }
      - { value: '4', label: 'na podłodze (ABC)' }
      - { value: '2', label: 'pionowy (ACC₁)' }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
  - { id: pochyl, label: Patrz z góry, type: slider, min: 0, max: 90, step: 5, value: 20, unit: '°' }
steps:
  - title: Pudełko a × b × c
    text: 'Krawędzie: $a = 12$, $b = 9$, wysokość $c = 8$. Szukamy najdłuższego kija, który zmieści się w środku – przekątnej $AC_1$.'
    state: { trojkat: '0', obrot: 30, pochyl: 20, a: 12, b: 9, c: 8 }
  - title: Krok 1 – po podłodze
    text: 'Trójkąt $ABC$ leży na dnie, kąt prosty przy $B$: $d^2 = a^2 + b^2 = 144 + 81 = 225$, więc przekątna podłogi $d = 15$.'
    state: { trojkat: '4', obrot: 30, pochyl: 65, a: 12, b: 9, c: 8 }
  - title: Krok 2 – pionowo w górę
    text: 'Z $C$ idziemy pionowo do $C_1$. Odcinki $d$ i $c$ są prostopadłe: $D^2 = d^2 + c^2 = 225 + 64 = 289$, więc $D = 17$.'
    state: { trojkat: '2', obrot: 30, pochyl: 20, a: 12, b: 9, c: 8 }
  - title: Jeden wzór
    text: 'Podstawiając $d^2 = a^2 + b^2$, dostajemy $D^2 = a^2 + b^2 + c^2$: $144 + 81 + 64 = 289$.'
    state: { trojkat: '2', obrot: -20, pochyl: 25, a: 12, b: 9, c: 8 }
  - title: Sześcian
    text: 'Dla sześcianu o krawędzi $6$: $D = \sqrt{3 \cdot 36} = 6\sqrt{3}$ – ogólnie $D = a\sqrt{3}$.'
    state: { trojkat: '2', obrot: 30, pochyl: 20, a: 6, b: 6, c: 6 }
parts:
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Podświetlony w bryle i narysowany obok „na płasko”.'
  - id: przekatna-podstawy
    name: Przekątna podłogi d
    text: 'Przeciwprostokątna pierwszego trójkąta i przyprostokątna drugiego – „most” między dwoma twierdzeniami Pitagorasa.'
  - id: przekatna-bryly
    name: Przekątna bryły D
    text: '$D = \sqrt{a^2 + b^2 + c^2}$ – najdłuższy odcinek w prostopadłościanie.'
  - id: wysokosc
    name: Wysokość c
    text: 'Krawędź pionowa – druga przyprostokątna trójkąta $ACC_1$.'
  - id: krawedz-podstawy
    name: Krawędź a
    text: 'Dłuższy bok podłogi.'
  - id: krawedz-b
    name: Krawędź b
    text: 'Krótszy bok podłogi.'
  - id: obliczenia
    name: Rachunek
    text: 'Twierdzenie Pitagorasa dla podświetlonego trójkąta.'
```

Wystarczy dwukrotnie użyć twierdzenia Pitagorasa:

```derivation
title: 'Wyprowadzenie wzoru na przekątną prostopadłościanu i sześcianu'
steps:
  - label: 'Krok 1 – Przekątna podłogi (prostokąt a × b)'
    text: 'W prostokącie podstawy o bokach $a$ i $b$ przekątna $d$ spełnia twierdzenie Pitagorasa:'
    eq: 'd^2 = a^2 + b^2'
    op: 'Przechodzimy do pionowego trójkąta prostokątnego z bokami $d$, $c$ i przekątną bryły $D$'
    why: 'Krawędź pionowa $c$ jest prostopadła do całej płaszczyzny podłogi, więc tworzy kąt prosty z przekątną $d$.'
  - label: 'Krok 2 – Przekątna prostopadłościanu D'
    eq: 'D^2 = d^2 + c^2'
    op: 'Podstawiamy $d^2 = a^2 + b^2$ z kroku 1'
    why: 'Eliminujemy pomocniczą przekątną podłogi $d$, aby wyrazić $D^2$ wyłącznie przez krawędzie prostopadłościanu.'
  - eq: 'D^2 = a^2 + b^2 + c^2'
    op: 'Wyciągamy pierwiastek kwadratowy (ponieważ $D > 0$)'
    why: 'Długość odcinka jest dodatnia, więc wybieramy wyłącznie pierwiastek dodatni.'
  - eq: 'D = \sqrt{a^2 + b^2 + c^2}'
    op: 'Podstawiamy $a = b = c$ dla przypadku szczególnego – sześcianu'
    why: 'W sześcianie wszystkie trzy krawędzie wychodzące z jednego wierzchołka mają tę samą długość $a$.'
  - label: 'Krok 3 – Przekątna sześcianu'
    eq: 'D = \sqrt{a^2 + a^2 + a^2} = \sqrt{3a^2}'
    op: 'Wyłączamy $a$ przed znak pierwiastka (bo $a > 0$)'
    why: 'Dla dodatniej długości $a$ zachodzi $\sqrt{a^2} = a$.'
  - eq: 'D = a\sqrt{3}'
result: 'Przekątna prostopadłościanu wynosi $D = \sqrt{a^2 + b^2 + c^2}$, a w sześcianie upraszcza się do $D = a\sqrt{3}$.'
```

```callout
kind: definicja
title: Niezbędnik wzorów – graniastosłupy proste i ostrosłupy prawidłowe
text: '**Graniastosłup prosty** (dwie przystające podstawy i ściany boczne będące prostokątami): objętość $V = P_p \cdot H$, pole powierzchni całkowitej $P_c = 2 P_p + P_b$. Dla prostopadłościanu o krawędziach $a, b, c$: $V = abc$, $P_c = 2(ab + ac + bc)$ oraz przekątna $D = \sqrt{a^2 + b^2 + c^2}$. **Ostrosłup prawidłowy** (jedna podstawa foremna i $n$ przystających trójkątów równoramiennych na bokach): objętość $V = \frac{1}{3} P_p \cdot H$, pole powierzchni całkowitej $P_c = P_p + P_b$, gdzie $P_b = n \cdot \frac{1}{2} a \cdot h_b$.'
```

## Szybka rozgrzewka: pola podstaw i wartości funkcji trygonometrycznych

W zadaniach ze stereometrii aż dziewięć razy na dziesięć korzystasz z trzech podstaw oraz trzech kątów szczególnych. Miej te dwie małe ściągi przed oczami podczas ćwiczeń:

| Podstawa foremna (bok $a$) | Pole podstawy $P_p$ |
|---|---|
| Kwadrat | $a^2$ |
| Trójkąt równoboczny | $\frac{a^2\sqrt{3}}{4}$ |
| Sześciokąt foremny ($6$ trójkątów równobocznych) | $6 \cdot \frac{a^2\sqrt{3}}{4} = \frac{3a^2\sqrt{3}}{2}$ |

| Kąt $\alpha$ | $\sin\alpha$ | $\cos\alpha$ | $\operatorname{tg}\alpha$ |
|---|---|---|---|
| $30^\circ$ | $\frac{1}{2}$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{3}}{3}$ |
| $45^\circ$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ | $1$ |
| $60^\circ$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{2}$ | $\sqrt{3}$ |

```callout
kind: wskazowka
title: A co, gdy w zadaniu pojawi się dowolny kąt (np. 38° albo samo cos α = 3/5)?
text: 'Trygonometria w stereometrii działa dokładnie tak samo dla każdego kąta ostrego! Jeśli w zadaniu podano np. $\sin\alpha = \frac{5}{13}$, nie szukaj przybliżonej miary kąta w stopniach – użyj **jedynki trygonometrycznej** $\sin^2\alpha + \cos^2\alpha = 1$, aby od razu wyznaczyć dokładne $\cos\alpha = \frac{12}{13}$ oraz $\operatorname{tg}\alpha = \frac{5}{12}$. Jeśli natomiast podano miarę nietypowego kąta w stopniach (np. $38^\circ$), odczytujesz odpowiednią wartość z tablic trygonometrycznych (np. $\operatorname{tg} 38^\circ \approx 0{,}7813$) i zaokrąglasz dopiero końcowy wynik.'
```

## Strategia obliczania pól i objętości krok po kroku

```steps
title: Jak połączyć stereometrię z trygonometrią bez gubienia się w rachunkach?
steps:
  - icon: 📐
    title: Wyciągnij właściwy płaski trójkąt prostokątny
    text: 'Zaznacz dany w treści kąt i jedną znaną długość. Narysuj ten trójkąt płasko obok bryły (pamiętaj o różnicy między $R$ dla krawędzi bocznej a $r$ dla ściany bocznej!).'
  - icon: 🎯
    title: Wybierz odpowiednią funkcję trygonometryczną
    text: 'Zapisz iloraz szukany/dany jako $\sin$, $\cos$ albo $\operatorname{tg}$ danego kąta. Wyznacz brakujące przyprostokątne (najczęściej wysokość bryły $H$ oraz odcinek w podstawie).'
  - icon: 🧩
    title: Przejdź od odcinka w podstawie do krawędzi podstawy a
    text: 'Jeśli z trójkąta wyszło np. $r = 9$ (w kwadracie), to $a = 2r = 18$. Jeśli wyszło $R = 5\sqrt{2}$ (w kwadracie), to z równania $\frac{a\sqrt{2}}{2} = 5\sqrt{2}$ wyznaczasz $a = 10$.'
  - icon: ⚠️
    title: Do pola bocznego ostrosłupa potrzebujesz wysokości ściany hb – NIE krawędzi bocznej b!
    text: 'Zanim policzysz $P_b$, upewnij się, że masz długość wysokości ściany bocznej $h_b$. Jeśli na razie znasz tylko $H$ i $r$ (albo $b$ i $\frac{a}{2}$), oblicz $h_b$ z twierdzenia Pitagorasa.'
  - icon: ✅
    title: Oblicz kolejno Pp, V, Pb oraz Pc
    text: 'Zapisuj każdy składnik osobno i sprawdź, czy nie dodajesz $2P_p$ w ostrosłupie (ma tylko **jedną** podstawę!) ani nie gubisz czynnika $\frac{1}{3}$ w objętości ostrosłupa.'
done: Ten pięciokrokowy schemat rozwiązuje niemal każde zadanie maturalne z wielościanów!
```

## Przykłady rozwiązane krok po kroku

### Przykład 1: Graniastosłup prawidłowy trójkątny z kątem 60°

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Przekątna ściany bocznej i kąt 60°
caption: 'Graniastosłup prawidłowy trójkątny z Przykładu 1. Ściana boczna jest prostokątem $a \times H$ – jej przekątna $d_b$ tworzy z krawędzią podstawy kąt $\alpha$.'
height: 460
params: { bryla: graniastoslup, n: 3, a: 4, dane: kat-przekatnej, trojkat: 1, wierzcholki: A1, jedn: '' }
controls:
  - { id: alfa, label: Kąt α, type: slider, min: 30, max: 75, step: 15, value: 60, unit: '°' }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 25, unit: '°' }
steps:
  - title: Trójkąt na ścianie bocznej
    text: 'Przekątna $AB_1$ dzieli prostokątną ścianę na dwa trójkąty prostokątne. Kąt $60^\circ$ leży przy $A$, między przekątną a krawędzią podstawy.'
    state: { alfa: 60, obrot: 25 }
  - title: Dwa boki z jednej przekątnej
    text: '$a = 8\cos 60^\circ = 4$ i $H = 8\sin 60^\circ = 4\sqrt{3}$. Rachunek obok sprawdza: $4^2 + (4\sqrt{3})^2 = 64 = 8^2$.'
    state: { alfa: 60, obrot: 25 }
  - title: Objętość i pole
    text: 'Podstawa – trójkąt równoboczny o boku $4$: $P_p = 4\sqrt{3}$. Stąd $V = 4\sqrt{3} \cdot 4\sqrt{3} = 48$ i $P_c = 2 \cdot 4\sqrt{3} + 3 \cdot 4 \cdot 4\sqrt{3} = 56\sqrt{3}$.'
    state: { alfa: 60, obrot: -30 }
  - title: Twoja kolej
    text: 'Zmień kąt na $45^\circ$ przy tej samej krawędzi $a = 4$. Jaką figurą jest teraz ściana boczna?'
    state: { alfa: 45, obrot: 25 }
parts:
  - id: trojkat
    name: Trójkąt na ścianie bocznej
    text: 'Połowa prostokątnej ściany: przyprostokątne $a$ i $H$, przeciwprostokątna $d_b$.'
  - id: przekatna-sciany
    name: Przekątna ściany d_b
    text: 'W Przykładzie 1 ma długość $8$.'
  - id: krawedz-podstawy
    name: Krawędź podstawy a
    text: 'Przyprostokątna przy kącie $\alpha$: $a = d_b \cos\alpha$.'
  - id: wysokosc
    name: Wysokość H
    text: 'Przyprostokątna naprzeciw kąta $\alpha$: $H = d_b \sin\alpha$.'
  - id: kat
    name: Kąt α
    text: 'Kąt między przekątną ściany a krawędzią podstawy.'
  - id: obliczenia
    name: Rachunek
    text: 'Twierdzenie Pitagorasa i miara kąta dla trójkąta na ścianie.'
```

**Zadanie:** Przekątna ściany bocznej graniastosłupa prawidłowego trójkątnego ma długość $d_b = 8$ i tworzy z krawędzią podstawy kąt $\alpha = 60^\circ$. Oblicz objętość $V$ oraz pole powierzchni całkowitej $P_c$ tego graniastosłupa.

```derivation
title: 'Przykład 1: Graniastosłup prawidłowy trójkątny z kątem 60°'
steps:
  - label: 'Krok 1 – Krawędź podstawy a ze ściany bocznej'
    text: 'Ściana boczna to prostokąt $a \times H$ o przekątnej $d_b = 8$. Kąt $60^\circ$ leży między przekątną a krawędzią podstawy $a$:'
    eq: '\cos 60^\circ = \frac{a}{8}'
    op: 'Podstawiamy $\cos 60^\circ = \frac{1}{2}$'
    why: 'Krawędź $a$ jest przyprostokątną przyległą do kąta $60^\circ$, a przekątna $8$ to przeciwprostokątna – łączy je cosinus.'
  - eq: '\frac{1}{2} = \frac{a}{8}'
    op: 'Mnożymy obie strony przez $8$'
    why: 'Wyznaczamy długość krawędzi podstawy $a$.'
  - eq: 'a = 4'
    op: 'Wyznaczamy wysokość $H$ z funkcji sinus w tym samym trójkącie'
    why: 'Wysokość $H$ leży naprzeciwko kąta $60^\circ$, więc stosujemy sinus.'
  - label: 'Krok 2 – Wysokość graniastosłupa H'
    eq: '\sin 60^\circ = \frac{H}{8}'
    op: 'Podstawiamy $\sin 60^\circ = \frac{\sqrt{3}}{2}$'
    why: 'Wstawiamy dokładną wartość sinusa kąta $60^\circ$.'
  - eq: '\frac{\sqrt{3}}{2} = \frac{H}{8}'
    op: 'Mnożymy obie strony przez $8$'
    why: 'Skracamy $8$ z mianownikiem $2$ i dostajemy wysokość $H$.'
  - eq: 'H = 4\sqrt{3}'
    note: 'Szybkie sprawdzenie z Pitagorasa: $4^2 + (4\sqrt{3})^2 = 16 + 48 = 64$, czyli dokładnie $8^2$.'
    op: 'Obliczamy pole trójkąta równobocznego w podstawie'
    why: 'Podstawą graniastosłupa prawidłowego trójkątnego jest trójkąt równoboczny o boku $a = 4$.'
  - label: 'Krok 3 – Pole podstawy i objętość'
    eq: 'P_p = \frac{a^2\sqrt{3}}{4} = \frac{16\sqrt{3}}{4} = 4\sqrt{3}'
    op: 'Mnożymy pole podstawy przez wysokość $H$ ($V = P_p \cdot H$)'
    why: 'Pamiętamy, że $\sqrt{3} \cdot \sqrt{3} = 3$, więc wynik będzie liczbą całkowitą.'
  - eq: 'V = 4\sqrt{3} \cdot 4\sqrt{3} = 16 \cdot 3 = 48'
    op: 'Obliczamy pole boczne ($3$ przystające prostokąty $a \times H$)'
    why: 'Graniastosłup trójkątny ma $3$ jednakowe ściany boczne.'
  - label: 'Krok 4 – Pole boczne i pole powierzchni całkowitej'
    eq: 'P_b = 3 \cdot a \cdot H = 3 \cdot 4 \cdot 4\sqrt{3} = 48\sqrt{3}'
    op: 'Dodajemy dwie podstawy i pole boczne ($P_c = 2P_p + P_b$)'
    why: 'Graniastosłup ma zawsze dwie przystające podstawy – dolną i górną.'
  - eq: 'P_c = 2 \cdot 4\sqrt{3} + 48\sqrt{3} = 8\sqrt{3} + 48\sqrt{3} = 56\sqrt{3}'
result: 'Objętość wynosi $V = 48$, a pole powierzchni całkowitej $P_c = 56\sqrt{3}$.'
```

### Przykład 2: Ostrosłup prawidłowy czworokątny z danym cosinusem kąta

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Od kąta do pola i objętości ostrosłupa
caption: 'Przykłady 2 i 3. Trójkąt ściany bocznej (SOM) i trójkąt krawędzi bocznej (SOA) – przełączaj je i patrz, którą długość daje każdy z nich.'
height: 480
params: { n: 4, jedn: '', krawedz: b, kat: trojkat }
controls:
  - id: trojkat
    label: Trójkąt
    type: choice
    value: '1'
    options:
      - { value: '0', label: rachunek pól i objętości }
      - { value: '1', label: 'ściany bocznej (SOM)' }
      - { value: '2', label: 'krawędzi bocznej (SOA)' }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 50, unit: '°' }
steps:
  - title: 'Przykład 2: h_b = 15, cos β = 3/5'
    text: 'W trójkącie $SOM$ przeciwprostokątną jest $h_b = 15$, a $r = 15 \cdot \frac{3}{5} = 9$. Stąd $a = 18$ i $H = \sqrt{225 - 81} = 12$; kąt $\beta \approx 53{,}1^\circ$.'
    state: { trojkat: '1', a: 18, dane: hb, hb: 15, licz: brak, obrot: 50 }
  - title: Objętość
    text: '$P_p = 18^2 = 324$, więc $V = \frac{1}{3} \cdot 324 \cdot 12 = 1296$.'
    state: { trojkat: '0', a: 18, dane: hb, hb: 15, licz: objetosc, etap: 3, obrot: 30 }
  - title: Pole całkowite
    text: 'Do pola ściany bocznej bierzemy $h_b$, nie $H$: $P_b = 4 \cdot \frac{1}{2} \cdot 18 \cdot 15 = 540$ i $P_c = 324 + 540 = 864$ – tylko **jedna** podstawa.'
    state: { trojkat: '0', a: 18, dane: hb, hb: 15, licz: pole, etap: 3, obrot: 30 }
  - title: 'Przykład 3: b = 10, kąt 45°'
    text: 'Kąt krawędzi bocznej leży w trójkącie $SOA$: $H = R = 10 \cdot \frac{\sqrt{2}}{2} = 5\sqrt{2}$, a z $R = \frac{a\sqrt{2}}{2}$ wychodzi $a = 10$.'
    state: { trojkat: '2', a: 10, dane: kat-krawedzi, alfa: 45, licz: brak, obrot: -40 }
  - title: Most do drugiego trójkąta
    text: 'Do pola potrzebujemy $h_b$, więc przechodzimy do trójkąta $SOM$: $h_b = \sqrt{5^2 + (5\sqrt{2})^2} = 5\sqrt{3}$. Krawędź boczna $b = 10$ to nie $h_b$!'
    state: { trojkat: '1', a: 10, dane: kat-krawedzi, alfa: 45, licz: brak, obrot: 50 }
parts:
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Podświetlony w bryle i narysowany obok „na płasko”.'
  - id: wysokosc
    name: Wysokość H
    text: 'Do objętości: $V = \frac{1}{3} P_p \cdot H$.'
  - id: wysokosc-sciany
    name: Wysokość ściany h_b
    text: 'Do pola bocznego: $P_b = n \cdot \frac{1}{2} a h_b$.'
  - id: krawedz-boczna
    name: Krawędź boczna b
    text: 'Ramię trójkąta ściany bocznej – nie jest jego wysokością.'
  - id: kat
    name: Kąt nachylenia
    text: 'Kąt ściany przy $M$, kąt krawędzi przy $A$.'
  - id: obliczenia
    name: Rachunek
    text: 'Twierdzenie Pitagorasa albo kolejne wiersze rachunku pól i objętości.'
```

**Zadanie:** W ostrosłupie prawidłowym czworokątnym wysokość ściany bocznej ma długość $h_b = 15$, a cosinus kąta $\beta$ nachylenia ściany bocznej do podstawy wynosi $\cos\beta = \frac{3}{5}$. Oblicz objętość $V$ i pole powierzchni całkowitej $P_c$ ostrosłupa.

```derivation
title: 'Przykład 2: Ostrosłup prawidłowy czworokątny z danym cosinusem'
steps:
  - label: 'Krok 1 – Promień wpisany r i krawędź podstawy a'
    text: 'W trójkącie prostokątnym ściany bocznej $(r, H, h_b)$ przeciwprostokątną jest $h_b = 15$, a kąt $\beta$ leży przy odcinku $r = \frac{a}{2}$:'
    eq: '\cos\beta = \frac{r}{h_b}'
    op: 'Podstawiamy $\cos\beta = \frac{3}{5}$ oraz $h_b = 15$'
    why: 'Cosinus łączy znaną przeciwprostokątną $h_b$ z szukanym odcinkiem $r$ leżącym przy kącie $\beta$.'
  - eq: '\frac{3}{5} = \frac{r}{15}'
    op: 'Mnożymy obie strony przez $15$'
    why: 'Wyznaczamy połowę boku kwadratowej podstawy.'
  - eq: 'r = 15 \cdot \frac{3}{5} = 9'
    op: 'Podwajamy $r$, aby wyznaczyć krawędź podstawy $a$'
    why: 'W kwadracie $r = \frac{a}{2}$, więc cały bok wynosi $a = 2r$.'
  - eq: 'a = 2r = 18'
    op: 'Obliczamy wysokość ostrosłupa $H$ z twierdzenia Pitagorasa'
    why: 'W trójkącie $(r, H, h_b)$ znamy już $r = 9$ i $h_b = 15$. (Alternatywnie z jedynki trygonometrycznej $\sin\beta = \frac{4}{5}$, więc $H = 15 \cdot \frac{4}{5} = 12$.)'
  - label: 'Krok 2 – Wysokość ostrosłupa H'
    eq: 'H = \sqrt{h_b^2 - r^2} = \sqrt{15^2 - 9^2}'
    op: 'Obliczamy różnicę kwadratów i wyciągamy pierwiastek'
    why: 'Różnica $225 - 81 = 144$ daje dokładny wynik całkowity.'
  - eq: 'H = \sqrt{225 - 81} = \sqrt{144} = 12'
    op: 'Obliczamy pole kwadratowej podstawy $P_p = a^2$'
    why: 'Pole podstawy jest potrzebne zarówno do objętości, jak i do pola całkowitego.'
  - label: 'Krok 3 – Pole podstawy i objętość'
    eq: 'P_p = 18^2 = 324'
    op: 'Stosujemy wzór na objętość ostrosłupa $V = \frac{1}{3} P_p \cdot H$'
    why: 'Skracamy ułamek $\frac{1}{3}$ z wysokością $H = 12$ (zostaje $4$).'
  - eq: 'V = \frac{1}{3} \cdot 324 \cdot 12 = 324 \cdot 4 = 1\,296'
    op: 'Obliczamy pole boczne ($4$ przystające trójkąty o podstawie $a$ i wysokości $h_b$)'
    why: 'Cztery połówki dają po prostu $2 \cdot a \cdot h_b$.'
  - label: 'Krok 4 – Pole boczne i pole powierzchni całkowitej'
    eq: 'P_b = 4 \cdot \frac{1}{2} \cdot 18 \cdot 15 = 540'
    op: 'Dodajemy jedną podstawę i pole boczne ($P_c = P_p + P_b$)'
    why: 'Ostrosłup ma dokładnie jedną podstawę.'
  - eq: 'P_c = 324 + 540 = 864'
result: 'Objętość ostrosłupa wynosi $V = 1\,296$, a pole powierzchni całkowitej $P_c = 864$.'
```

### Przykład 3: Most między dwoma trójkątami – gdy dana jest krawędź boczna

**Zadanie:** Krawędź boczna ostrosłupa prawidłowego czworokątnego ma długość $b = 10$ i jest nachylona do płaszczyzny podstawy pod kątem $\alpha = 45^\circ$. Oblicz objętość $V$ i pole powierzchni całkowitej $P_c$ tego ostrosłupa.

```derivation
title: 'Przykład 3: Przejście mostem od krawędzi bocznej do pola i objętości'
intro: 'To jedno z najważniejszych zadań treningowych: **nie wolno** wstawiać długości krawędzi bocznej $b = 10$ jako wysokości ściany bocznej $h_b$. Przejdziemy przez dwa różne trójkąty prostokątne.'
steps:
  - label: 'Krok 1 – Trójkąt krawędzi bocznej (H, R, b)'
    text: 'Kąt $\alpha = 45^\circ$ leży między krawędzią boczną $b = 10$ a połową przekątnej podstawy $R$:'
    eq: '\sin 45^\circ = \frac{H}{10}'
    op: 'Podstawiamy $\sin 45^\circ = \frac{\sqrt{2}}{2}$ i mnożymy przez $10$'
    why: 'Wysokość bryły $H$ leży naprzeciwko kąta $45^\circ$, a przeciwprostokątną jest krawędź boczna $b = 10$.'
  - eq: 'H = 10 \cdot \frac{\sqrt{2}}{2} = 5\sqrt{2}'
    op: 'Wyznaczamy odcinek $R$ w podstawie z $\cos 45^\circ$'
    why: 'Ponieważ $\cos 45^\circ = \sin 45^\circ = \frac{\sqrt{2}}{2}$, obie przyprostokątne są równe.'
  - eq: 'R = 10 \cdot \frac{\sqrt{2}}{2} = 5\sqrt{2}'
    op: 'Wyznaczamy krawędź podstawy $a$ ze wzoru $R = \frac{a\sqrt{2}}{2}$'
    why: 'W kwadratowej podstawie odcinek $R$ jest połową przekątnej kwadratu.'
  - label: 'Krok 2 – Krawędź podstawy a'
    eq: '\frac{a\sqrt{2}}{2} = 5\sqrt{2}'
    op: 'Dzielimy obie strony przez $\sqrt{2}$ i mnożymy przez $2$'
    why: 'Czynnik $\sqrt{2}$ skraca się po obu stronach równania.'
  - eq: 'a = 10'
    note: 'Miła niespodzianka: $a = 10$ i $b = 10$, więc każda ściana boczna jest trójkątem równobocznym o boku $10$!'
    op: 'Przechodzimy do trójkąta ściany bocznej $(r, H, h_b)$, gdzie $r = \frac{a}{2} = 5$'
    why: 'Do obliczenia pola bocznego potrzebujemy wysokości ściany bocznej $h_b$, a nie krawędzi bocznej $b$.'
  - label: 'Krok 3 – Wysokość ściany bocznej hb'
    eq: 'h_b = \sqrt{r^2 + H^2} = \sqrt{5^2 + (5\sqrt{2})^2}'
    op: 'Podnosimy do kwadratu i wyłączamy czynnik przed pierwiastek'
    why: 'Otrzymujemy $\sqrt{75} = \sqrt{25 \cdot 3} = 5\sqrt{3}$. (Zgadza się ze wzorem na wysokość trójkąta równobocznego o boku $10$.)'
  - eq: 'h_b = \sqrt{25 + 50} = \sqrt{75} = 5\sqrt{3}'
    op: 'Obliczamy pole podstawy $P_p = a^2$'
    why: 'Mamy już wszystkie potrzebne długości: $a = 10$, $H = 5\sqrt{2}$ i $h_b = 5\sqrt{3}$.'
  - label: 'Krok 4 – Objętość i pole powierzchni całkowitej'
    eq: 'P_p = 10^2 = 100'
    op: 'Obliczamy objętość ostrosłupa $V = \frac{1}{3} P_p \cdot H$'
    why: 'Podstawiamy pole podstawy $100$ i wysokość $5\sqrt{2}$.'
  - eq: 'V = \frac{1}{3} \cdot 100 \cdot 5\sqrt{2} = \frac{500\sqrt{2}}{3}'
    op: 'Obliczamy pole boczne ($4$ przystające ściany boczne)'
    why: 'Pole jednej ściany bocznej to $\frac{1}{2} a h_b$, a ścian bocznych jest $4$.'
  - eq: 'P_b = 4 \cdot \frac{1}{2} \cdot 10 \cdot 5\sqrt{3} = 100\sqrt{3}'
    op: 'Dodajemy pole podstawy i pole boczne oraz wyłączamy $100$ przed nawias'
    why: 'Wyłączenie wspólnego czynnika $100$ daje przejrzysty, uporządkowany wynik.'
  - eq: 'P_c = 100 + 100\sqrt{3} = 100(1 + \sqrt{3})'
result: 'Objętość ostrosłupa wynosi $V = \frac{500\sqrt{2}}{3}$, a pole powierzchni całkowitej $P_c = 100(1 + \sqrt{3})$.'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Przekątna prostopadłościanu'
prompt: 'Podstawa prostopadłościanu jest prostokątem o bokach $a = 3$ i $b = 4$, a przekątna całej bryły ma długość $D = 13$. Oblicz wysokość $c$, objętość $V$ oraz pole powierzchni całkowitej $P_c$ tego prostopadłościanu.'
hint: 'Skorzystaj ze wzoru $D^2 = a^2 + b^2 + c^2$. Zauważ najpierw, że przekątna podstawy tworzy słynną trójkę pitagorejską $(3, 4, 5)$, a potem $(5, c, 13)$ to kolejna znana trójka!'
steps:
  - label: 'Krok 1 – Wyznaczenie wysokości c'
    eq: 'D^2 = a^2 + b^2 + c^2'
    op: 'Podstawiamy $D = 13$, $a = 3$ oraz $b = 4$'
    why: 'Wzór na przekątną prostopadłościanu bezpośrednio wiąże wszystkie trzy krawędzie z długością $D$.'
  - eq: '13^2 = 3^2 + 4^2 + c^2'
    op: 'Obliczamy kwadraty znanych liczb'
    why: 'Mamy $13^2 = 169$ oraz $3^2 + 4^2 = 9 + 16 = 25$.'
  - eq: '169 = 25 + c^2'
    op: 'Odejmujemy $25$ od obu stron'
    why: 'Izolujemy $c^2$ po prawej stronie.'
  - eq: 'c^2 = 144'
    op: 'Wyciągamy pierwiastek kwadratowy (ponieważ $c > 0$)'
    why: 'Wysokość prostopadłościanu jest liczbą dodatnią.'
  - eq: 'c = 12'
    op: 'Obliczamy objętość prostopadłościanu $V = a \cdot b \cdot c$'
    why: 'Znamy już wszystkie trzy wymiary: $3$, $4$ i $12$.'
  - label: 'Krok 2 – Objętość i pole powierzchni całkowitej'
    eq: 'V = 3 \cdot 4 \cdot 12 = 144'
    op: 'Obliczamy pole całkowite $P_c = 2(ab + ac + bc)$'
    why: 'Prostopadłościan ma trzy pary przystających ścian o polach $ab = 12$, $ac = 36$ oraz $bc = 48$.'
  - eq: 'P_c = 2(12 + 36 + 48) = 2 \cdot 96 = 192'
result: 'Wysokość wynosi $c = 12$, objętość $V = 144$, a pole powierzchni całkowitej $P_c = 192$.'
```

```reveal
title: 'Zadanie 2: Ostrosłup prawidłowy trójkątny z kątem 60°'
prompt: 'Krawędź podstawy ostrosłupa prawidłowego trójkątnego ma długość $a = 6$, a jego ściana boczna jest nachylona do płaszczyzny podstawy pod kątem $\beta = 60^\circ$. Oblicz objętość $V$ i pole powierzchni całkowitej $P_c$ tego ostrosłupa.'
hint: 'Policz wysokość podstawy $h_p = \frac{a\sqrt{3}}{2}$, weź jej jedną trzecią ($r = \frac{1}{3} h_p$), a następnie w trójkącie prostokątnym $(r, H, h_b)$ wyznacz $H$ z $\operatorname{tg} 60^\circ$ oraz $h_b$ z $\cos 60^\circ$.'
steps:
  - label: 'Krok 1 – Wysokość podstawy i promień wpisany r'
    eq: 'h_p = \frac{6\sqrt{3}}{2} = 3\sqrt{3}'
    op: 'Bierzemy jedną trzecią wysokości podstawy ($r = \frac{1}{3} h_p$)'
    why: 'Kąt $\beta = 60^\circ$ dotyczy ściany bocznej, więc przyprostokątną w podstawie jest promień okręgu wpisanego w trójkąt równoboczny.'
  - eq: 'r = \frac{1}{3} \cdot 3\sqrt{3} = \sqrt{3}'
    op: 'Wyznaczamy wysokość bryły $H$ z $\operatorname{tg} 60^\circ$ w trójkącie $(r, H, h_b)$'
    why: 'Tangens łączy znaną przyprostokątną $r = \sqrt{3}$ z szukaną wysokością $H$.'
  - label: 'Krok 2 – Wysokość ostrosłupa H oraz wysokość ściany bocznej hb'
    eq: '\operatorname{tg} 60^\circ = \frac{H}{r}'
    op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$ oraz $r = \sqrt{3}$'
    why: 'Otrzymujemy proste równanie na $H$.'
  - eq: '\sqrt{3} = \frac{H}{\sqrt{3}}'
    op: 'Mnożymy obie strony przez $\sqrt{3}$'
    why: 'Ponieważ $\sqrt{3} \cdot \sqrt{3} = 3$, dostajemy wynik całkowity.'
  - eq: 'H = 3'
    op: 'Wyznaczamy wysokość ściany bocznej $h_b$ z $\cos 60^\circ$'
    why: 'W tym samym trójkącie prostokątnym $r$ leży przy kącie $60^\circ$, a $h_b$ jest przeciwprostokątną.'
  - eq: '\cos 60^\circ = \frac{r}{h_b}'
    op: 'Podstawiamy $\cos 60^\circ = \frac{1}{2}$ oraz $r = \sqrt{3}$'
    why: 'Skoro połowa wysokości $h_b$ wynosi $\sqrt{3}$, cała wysokość $h_b$ jest dwa razy większa.'
  - eq: '\frac{1}{2} = \frac{\sqrt{3}}{h_b}'
    op: 'Mnożymy na krzyż'
    why: 'Wyznaczamy długość wysokości ściany bocznej $h_b$.'
  - eq: 'h_b = 2\sqrt{3}'
    op: 'Obliczamy pole trójkąta równobocznego w podstawie ($P_p = \frac{a^2\sqrt{3}}{4}$)'
    why: 'Dla $a = 6$ mamy $a^2 = 36$, co dzieli się bez reszty przez $4$.'
  - label: 'Krok 3 – Pole podstawy, objętość i pole całkowite'
    eq: 'P_p = \frac{6^2\sqrt{3}}{4} = 9\sqrt{3}'
    op: 'Obliczamy objętość ostrosłupa $V = \frac{1}{3} P_p \cdot H$'
    why: 'Czynnik $\frac{1}{3}$ skraca się z wysokością $H = 3$.'
  - eq: 'V = \frac{1}{3} \cdot 9\sqrt{3} \cdot 3 = 9\sqrt{3}'
    op: 'Obliczamy pole boczne ($3$ ściany o podstawie $a = 6$ i wysokości $h_b = 2\sqrt{3}$)'
    why: 'Podstawą jest trójkąt, więc ostrosłup ma dokładnie $3$ ściany boczne.'
  - eq: 'P_b = 3 \cdot \frac{1}{2} \cdot 6 \cdot 2\sqrt{3} = 18\sqrt{3}'
    op: 'Dodajemy pole podstawy i pole boczne ($P_c = P_p + P_b$)'
    why: 'Sumujemy wyrazy podobne z czynnikiem $\sqrt{3}$.'
  - eq: 'P_c = 9\sqrt{3} + 18\sqrt{3} = 27\sqrt{3}'
result: 'Objętość ostrosłupa wynosi $V = 9\sqrt{3}$, a pole powierzchni całkowitej $P_c = 27\sqrt{3}$.'
```

## Ćwiczenie aktywne: Zaplanuj kolejność obliczeń

```order
title: Kolejność kroków – od krawędzi bocznej do pola całkowitego
task: 'Ułóż w logicznej kolejności kroki prowadzące do obliczenia pola powierzchni całkowitej ostrosłupa prawidłowego czworokątnego, gdy dane są krawędź boczna $b$ i kąt jej nachylenia $\alpha$ do podstawy.'
items:
  - 'Z trójkąta prostokątnego $(H, R, b)$ wyznacz $H = b\sin\alpha$ oraz $R = b\cos\alpha$.'
  - 'Z zależności $R = \frac{a\sqrt{2}}{2}$ wyznacz krawędź podstawy $a$.'
  - 'Oblicz promień okręgu wpisanego w podstawę $r = \frac{a}{2}$ oraz pole podstawy $P_p = a^2$.'
  - 'Z twierdzenia Pitagorasa dla trójkąta $(r, H, h_b)$ oblicz wysokość ściany bocznej $h_b = \sqrt{r^2 + H^2}$.'
  - 'Oblicz pole boczne $P_b = 4 \cdot \frac{1}{2} a h_b = 2 a h_b$ i dodaj pole podstawy: $P_c = P_p + P_b$.'
```

## Sprawdź się

```quiz
title: Quiz – pola, objętości i przekątne wielościanów
questions:
  - question: 'Jeśli połączysz środek sześcianu o krawędzi $a$ z wszystkimi jego wierzchołkami, otrzymasz $6$ przystających ostrosłupów. Dlaczego ten podział dowodzi wzoru $V = \frac{1}{3} P_p \cdot H$?'
    options:
      - text: 'Bo każdy ostrosłup ma podstawę $P_p = a^2$, wysokość $H = \frac{a}{2}$ oraz objętość $\frac{1}{6} a^3 = \frac{1}{3} \cdot a^2 \cdot \frac{a}{2}$.'
        correct: true
      - text: 'Bo każdy z tych ostrosłupów ma wysokość równą całej krawędzi $a$, więc $\frac{1}{6} a^3 = \frac{1}{6} P_p \cdot H$.'
        feedback: 'Środek sześcianu leży w połowie drogi między przeciwległymi ścianami, więc wysokość każdego z $6$ ostrosłupów wynosi $H = \frac{a}{2}$, a nie $a$!'
      - text: 'Bo sześcian ma $3$ pary ścian równoległych, a w każdej parze mieści się dokładnie jeden ostrosłup.'
        feedback: 'W sześcianie jest $6$ ścian, więc w tym podziale powstaje $6$ przystających ostrosłupów, a nie $3$.'
    explanation: |
      Skoro $6$ identycznych ostrosłupów o polu podstawy $P_p = a^2$ i wysokości $H = \frac{a}{2}$ wypełnia cały sześcian ($a^3$), to objętość jednego z nich wynosi:

      $$
      V = \frac{1}{6} a^3
      $$

      Rozpisując $\frac{1}{6} a^3$ przez pole podstawy i wysokość, otrzymujemy:

      $$
      V = \frac{1}{3} \cdot a^2 \cdot \frac{a}{2} = \frac{1}{3} P_p \cdot H
      $$
  - question: 'Jaką długość ma przekątna prostopadłościanu o wymiarach $2\text{ cm} \times 3\text{ cm} \times 6\text{ cm}$?'
    options:
      - text: '$7\text{ cm}$'
        correct: true
      - text: '$11\text{ cm}$'
        feedback: 'Nie dodajemy samych krawędzi ($2 + 3 + 6$), lecz sumujemy ich **kwadraty** pod pierwiastkiem!'
      - text: '$\sqrt{11}\text{ cm}$'
        feedback: 'Pamiętaj o podniesieniu każdej krawędzi do kwadratu przed dodaniem: $4 + 9 + 36 = 49$, a $\sqrt{49} = 7$.'
    explanation: |
      Ze wzoru na przekątną prostopadłościanu $D = \sqrt{a^2 + b^2 + c^2}$ podstawiamy długości krawędzi:

      $$
      D = \sqrt{2^2 + 3^2 + 6^2}
      $$

      Obliczamy sumę kwadratów i wyciągamy pierwiastek:

      $$
      D = \sqrt{4 + 9 + 36} = \sqrt{49} = 7\text{ cm}
      $$
  - question: 'W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość $a = 12$, a sinus kąta nachylenia ściany bocznej do podstawy wynosi $\sin\beta = \frac{4}{5}$. Ile wynosi objętość tego ostrosłupa?'
    options:
      - text: '$384$'
        correct: true
      - text: '$1152$'
        feedback: 'Pamiętaj o czynniku $\frac{1}{3}$ we wzorze na objętość ostrosłupa! Wynik $1152 = 144 \cdot 8$ byłby objętością graniastosłupa.'
      - text: '$480$'
        feedback: 'Liczba $10$ to długość wysokości ściany bocznej $h_b$, a do wzoru na objętość podstawiamy wysokość całego ostrosłupa $H = 8$!'
    explanation: |
      Z jedynki trygonometrycznej otrzymujemy $\cos\beta = \frac{3}{5}$, więc $\operatorname{tg}\beta = \frac{4}{3}$. Ponieważ $r = \frac{a}{2} = 6$, wyznaczamy wysokość bryły $H$:

      $$
      \frac{H}{6} = \frac{4}{3}
      $$

      Po pomnożeniu przez $6$ dostajemy $H = 8$. Obliczamy objętość ostrosłupa:

      $$
      V = \frac{1}{3} \cdot 12^2 \cdot 8 = 48 \cdot 8 = 384
      $$
  - question: 'Który iloczyn daje pole jednej ściany bocznej ostrosłupa prawidłowego o krawędzi podstawy $a$, krawędzi bocznej $b$, wysokości bryły $H$ i wysokości ściany bocznej $h_b$?'
    options:
      - text: '$\frac{1}{2} \cdot a \cdot h_b$'
        correct: true
      - text: '$\frac{1}{2} \cdot a \cdot b$'
        feedback: 'Krawędź boczna $b$ jest ramieniem trójkąta równoramiennego, a nie jego wysokością (kąt między $a$ i $b$ nie jest prosty!).'
      - text: '$\frac{1}{2} \cdot a \cdot H$'
        feedback: 'Wysokość ostrosłupa $H$ stoi wewnątrz bryły i jest krótsza od wysokości pochylonej ściany bocznej $h_b$.'
    explanation: 'Ściana boczna ostrosłupa prawidłowego jest trójkątem równoramiennym o podstawie $a$ i wysokości $h_b$ opuszczonej prostopadle na tę podstawę, więc jej pole wynosi $\frac{1}{2} a h_b$.'
```

## Podsumowanie

- **Skąd $\frac{1}{3}$ w ostrosłupie?** Sześcian o krawędzi $a$ dzieli się na $6$ przystających ostrosłupów o podstawie $P_p = a^2$ i wysokości $H = \frac{a}{2}$, więc objętość jednego ostrosłupa wynosi $\frac{1}{6} a^3$, czyli dokładnie $\frac{1}{3} P_p \cdot H$.
- **Przekątna prostopadłościanu** to dwukrotne zastosowanie twierdzenia Pitagorasa: najpierw po podłodze ($d^2 = a^2 + b^2$), potem pionowo w górę ($D = \sqrt{a^2 + b^2 + c^2}$).
- **W ostrosłupie uważaj na dwie częste pułapki:** w $P_c$ dodajesz tylko **jedną** podstawę ($P_c = P_p + P_b$), a do pola ściany bocznej zawsze wstawiasz wysokość ściany $h_b$, nigdy krawędź boczną $b$ ani wysokość bryły $H$.
- **Gdy dany jest tylko $\sin\alpha$ albo $\cos\alpha$**, korzystaj z jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$ – otrzymasz dokładne wyniki bez zaokrąglania w trakcie obliczeń.
- **Zawsze kontroluj sensowność wymiarów:** w ostrosłupie prawidłowym zawsze zachodzi $H < h_b < b$ (wysokość bryły jest najkrótsza, potem wysokość ściany, a najdłuższa jest krawędź boczna!).
