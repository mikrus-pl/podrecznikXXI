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

Spójrz na tę linijkę jeszcze raz – to jedno z najpiękniejszych objawień w szkolnej matematyce:

$$
6 \cdot V_{\text{ostrosłupa}} = a^3 \implies V_{\text{ostrosłupa}} = \frac{1}{6} a^3 = \frac{1}{3} \cdot a^2 \cdot \frac{a}{2} = \frac{1}{3} P_p \cdot H
$$

Ten sam wynik daje drugi słynny podział sześcianu o krawędzi $a$: jeśli wybierzesz **jeden narożnik** sześcianu jako wspólny wierzchołek i połączysz go z trzema ścianami, które nie stykają się z tym narożnikiem (podłogą, tylną ścianą i prawą ścianą), sześcian rozpadnie się dokładnie na **trzy przystające ostrosłupy skośne** o podstawie $a^2$ i wysokości $a$:

$$
3 \cdot V_{\text{skośnego}} = a^3 \implies V_{\text{skośnego}} = \frac{1}{3} a^2 \cdot a = \frac{1}{3} P_p \cdot H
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
1. Najpierw leżymy płasko na podłodze (prostokąt $a \times b$). Przekątna podłogi $d$ spełnia warunek:
   $$
   d^2 = a^2 + b^2
   $$
2. Teraz „podnosimy się” pionowo wzdłuż wysokości $c$ do przeciwległego narożnika na suficie. Odcinki $d$ (po podłodze) i $c$ (pionowo w górę) są do siebie prostopadłe, więc przekątna prostopadłościanu $D$ jest przeciwprostokątną w nowym trójkącie prostokątnym:
   $$
   D^2 = d^2 + c^2 = a^2 + b^2 + c^2 \implies D = \sqrt{a^2 + b^2 + c^2}
   $$

Dla sześcianu ($a = b = c$) natychmiast dostajemy:

$$
D = \sqrt{a^2 + a^2 + a^2} = \sqrt{3a^2} = a\sqrt{3}
$$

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

**Rozwiązanie:**

1. Ściana boczna graniastosłupa prostego jest **prostokątem** o wymiarach $a \times H$. Przekątna tego prostokąta ($d_b = 8$) dzieli go na dwa trójkąty prostokątne. Kąt $60^\circ$ leży między przekątną a krawędzią podstawy $a$:

$$
\cos 60^\circ = \frac{a}{8} \implies \frac{1}{2} = \frac{a}{8} \implies a = 4
$$

$$
\sin 60^\circ = \frac{H}{8} \implies \frac{\sqrt{3}}{2} = \frac{H}{8} \implies H = 4\sqrt{3}
$$

   Szybkie sprawdzenie z Pitagorasa: $a^2 + H^2 = 4^2 + (4\sqrt{3})^2 = 16 + 48 = 64 = 8^2$. Zgadza się!

2. Podstawą jest trójkąt równoboczny o boku $a = 4$, więc jego pole wynosi:

$$
P_p = \frac{a^2\sqrt{3}}{4} = \frac{16\sqrt{3}}{4} = 4\sqrt{3}
$$

3. Obliczamy objętość (uwaga na mnożenie pierwiastków: $\sqrt{3} \cdot \sqrt{3} = 3$!):

$$
V = P_p \cdot H = 4\sqrt{3} \cdot 4\sqrt{3} = 16 \cdot 3 = 48
$$

4. Pole boczne tworzą $3$ przystające prostokąty o wymiarach $a \times H$:

$$
P_b = 3 \cdot a \cdot H = 3 \cdot 4 \cdot 4\sqrt{3} = 48\sqrt{3}
$$

5. Pole powierzchni całkowitej (dwie podstawy plus ściany boczne):

$$
P_c = 2 P_p + P_b = 2 \cdot 4\sqrt{3} + 48\sqrt{3} = 8\sqrt{3} + 48\sqrt{3} = 56\sqrt{3}
$$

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

**Rozwiązanie:**

1. Wyciągamy trójkąt prostokątny ściany bocznej: przyprostokątne to $r = \frac{a}{2}$ i $H$, a przeciwprostokątną jest wysokość ściany bocznej $h_b = 15$. Kąt $\beta$ leży przy odcinku $r$:

$$
\cos\beta = \frac{r}{h_b} \implies \frac{3}{5} = \frac{r}{15} \implies r = 15 \cdot \frac{3}{5} = 9
$$

2. Skoro połowa boku kwadratu wynosi $r = 9$, to cała krawędź podstawy ma długość:

$$
a = 2r = 18
$$

3. Wysokość ostrosłupa $H$ wyznaczamy z twierdzenia Pitagorasa (albo z jedynki trygonometrycznej: $\sin\beta = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \frac{4}{5}$):

$$
H = \sqrt{h_b^2 - r^2} = \sqrt{15^2 - 9^2} = \sqrt{225 - 81} = \sqrt{144} = 12
$$

4. Obliczamy pole podstawy, objętość, pole boczne i pole całkowite:

$$
P_p = a^2 = 18^2 = 324
$$

$$
V = \frac{1}{3} P_p \cdot H = \frac{1}{3} \cdot 324 \cdot 12 = 324 \cdot 4 = 1296
$$

$$
P_b = 4 \cdot \frac{1}{2} \cdot a \cdot h_b = 2 \cdot 18 \cdot 15 = 540
$$

$$
P_c = P_p + P_b = 324 + 540 = 864
$$

### Przykład 3: Most między dwoma trójkątami – gdy dana jest krawędź boczna

**Zadanie:** Krawędź boczna ostrosłupa prawidłowego czworokątnego ma długość $b = 10$ i jest nachylona do płaszczyzny podstawy pod kątem $\alpha = 45^\circ$. Oblicz objętość $V$ i pole powierzchni całkowitej $P_c$ tego ostrosłupa.

**Rozwiązanie:**

To jedno z najważniejszych zadań treningowych: **nie wolno** wstawiać długości krawędzi bocznej $b = 10$ jako wysokości ściany bocznej $h_b$! Zobacz, jak przejść mostem z jednego trójkąta do drugiego:

1. **Trójkąt 1 (krawędź boczna: $H$, $R$, $b = 10$, kąt $\alpha = 45^\circ$):**

$$
\sin 45^\circ = \frac{H}{10} \implies H = 10 \cdot \frac{\sqrt{2}}{2} = 5\sqrt{2}
$$

$$
\cos 45^\circ = \frac{R}{10} \implies R = 10 \cdot \frac{\sqrt{2}}{2} = 5\sqrt{2}
$$

2. W kwadracie $R = \frac{a\sqrt{2}}{2}$, więc:

$$
\frac{a\sqrt{2}}{2} = 5\sqrt{2} \implies \frac{a}{2} = 5 \implies a = 10
$$

   Zwróć uwagę na miłą niespodziankę: $a = 10$ i $b = 10$, więc każda ściana boczna jest **trójkątem równobocznym** o boku $10$!

3. **Trójkąt 2 (wyznaczenie wysokości ściany bocznej $h_b$):**
   Z twierdzenia Pitagorasa dla trójkąta $(r, H, h_b)$, gdzie $r = \frac{a}{2} = 5$:

$$
h_b = \sqrt{r^2 + H^2} = \sqrt{5^2 + (5\sqrt{2})^2} = \sqrt{25 + 50} = \sqrt{75} = 5\sqrt{3}
$$

   (Zgadza się też ze wzorem na wysokość trójkąta równobocznego o boku $10$: $\frac{10\sqrt{3}}{2} = 5\sqrt{3}$!)

4. **Objętość i pole całkowite:**

$$
P_p = 10^2 = 100, \qquad V = \frac{1}{3} \cdot 100 \cdot 5\sqrt{2} = \frac{500\sqrt{2}}{3}
$$

$$
P_b = 4 \cdot \frac{1}{2} \cdot 10 \cdot 5\sqrt{3} = 100\sqrt{3}, \qquad P_c = 100 + 100\sqrt{3} = 100(1 + \sqrt{3})
$$

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Przekątna prostopadłościanu'
prompt: 'Podstawa prostopadłościanu jest prostokątem o bokach $a = 3$ i $b = 4$, a przekątna całej bryły ma długość $D = 13$. Oblicz wysokość $c$, objętość $V$ oraz pole powierzchni całkowitej $P_c$ tego prostopadłościanu.'
hint: 'Skorzystaj ze wzoru $D^2 = a^2 + b^2 + c^2$. Zauważ najpierw, że przekątna podstawy tworzy słynną trójkę pitagorejską $(3, 4, 5)$, a potem $(5, c, 13)$ to kolejna znana trójka!'
answer: |
  Ze wzoru na przekątną prostopadłościanu:
  $13^2 = 3^2 + 4^2 + c^2 \implies 169 = 9 + 16 + c^2 \implies c^2 = 144 \implies c = 12$.

  Stąd:
  - objętość: $V = a \cdot b \cdot c = 3 \cdot 4 \cdot 12 = 144$,
  - pole powierzchni całkowitej: $P_c = 2(ab + ac + bc) = 2(12 + 36 + 48) = 2 \cdot 96 = 192$.
```

```reveal
title: 'Zadanie 2: Ostrosłup prawidłowy trójkątny z kątem 60°'
prompt: 'Krawędź podstawy ostrosłupa prawidłowego trójkątnego ma długość $a = 6$, a jego ściana boczna jest nachylona do płaszczyzny podstawy pod kątem $\beta = 60^\circ$. Oblicz objętość $V$ i pole powierzchni całkowitej $P_c$ tego ostrosłupa.'
hint: 'Policz wysokość podstawy $h_p = \frac{a\sqrt{3}}{2}$, weź jej jedną trzecią ($r = \frac{1}{3} h_p$), a następnie w trójkącie prostokątnym $(r, H, h_b)$ wyznacz $H$ z $\operatorname{tg} 60^\circ$ oraz $h_b$ z $\cos 60^\circ$.'
answer: |
  Wysokość trójkąta równobocznego w podstawie:
  $h_p = \frac{6\sqrt{3}}{2} = 3\sqrt{3}$, więc $r = \frac{1}{3} h_p = \sqrt{3}$.

  W trójkącie prostokątnym $(r, H, h_b)$ z kątem $\beta = 60^\circ$:
  - $\operatorname{tg} 60^\circ = \frac{H}{r} \implies \sqrt{3} = \frac{H}{\sqrt{3}} \implies H = 3$,
  - $\cos 60^\circ = \frac{r}{h_b} \implies \frac{1}{2} = \frac{\sqrt{3}}{h_b} \implies h_b = 2\sqrt{3}$.

  Teraz liczymy pola i objętość:
  - $P_p = \frac{6^2\sqrt{3}}{4} = 9\sqrt{3}$,
  - $V = \frac{1}{3} P_p \cdot H = \frac{1}{3} \cdot 9\sqrt{3} \cdot 3 = 9\sqrt{3}$,
  - $P_b = 3 \cdot \frac{1}{2} \cdot 6 \cdot 2\sqrt{3} = 18\sqrt{3}$,
  - $P_c = 9\sqrt{3} + 18\sqrt{3} = 27\sqrt{3}$.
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
    explanation: 'Skoro $6$ identycznych ostrosłupów o polu podstawy $a^2$ i wysokości $\frac{a}{2}$ wypełnia cały sześcian ($a^3$), to jeden ostrosłup ma objętość $\frac{1}{6} a^3 = \frac{1}{3} a^2 \cdot \frac{a}{2} = \frac{1}{3} P_p \cdot H$.'
  - question: 'Jaką długość ma przekątna prostopadłościanu o wymiarach $2\text{ cm} \times 3\text{ cm} \times 6\text{ cm}$?'
    options:
      - text: '$7\text{ cm}$'
        correct: true
      - text: '$11\text{ cm}$'
        feedback: 'Nie dodajemy samych krawędzi ($2 + 3 + 6$), lecz sumujemy ich **kwadraty** pod pierwiastkiem!'
      - text: '$\sqrt{11}\text{ cm}$'
        feedback: 'Pamiętaj o podniesieniu każdej krawędzi do kwadratu przed dodaniem: $2^2 + 3^2 + 6^2 = 4 + 9 + 36 = 49$.'
    explanation: 'Ze wzoru $D = \sqrt{a^2 + b^2 + c^2}$ dostajemy $D = \sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7\text{ cm}$.'
  - question: 'W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość $a = 12$, a sinus kąta nachylenia ściany bocznej do podstawy wynosi $\sin\beta = \frac{4}{5}$. Ile wynosi objętość tego ostrosłupa?'
    options:
      - text: '$384$'
        correct: true
      - text: '$1152$'
        feedback: 'Pamiętaj o czynniku $\frac{1}{3}$ we wzorze na objętość ostrosłupa! Wynik $1152 = 144 \cdot 8$ byłby objętością graniastosłupa.'
      - text: '$480$'
        feedback: 'Liczba $10$ to długość wysokości ściany bocznej $h_b$, a do wzoru na objętość podstawiamy wysokość całego ostrosłupa $H = 8$!'
    explanation: 'Z jedynki trygonometrycznej $\cos\beta = \frac{3}{5}$, więc $\operatorname{tg}\beta = \frac{4}{3}$. Ponieważ $r = \frac{a}{2} = 6$, mamy $\frac{H}{6} = \frac{4}{3} \implies H = 8$. Stąd $V = \frac{1}{3} \cdot 12^2 \cdot 8 = 48 \cdot 8 = 384$.'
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

- **Skąd $\frac{1}{3}$ w ostrosłupie?** Sześcian o krawędzi $a$ dzieli się na $6$ przystających ostrosłupów o podstawie $a^2$ i wysokości $\frac{a}{2}$, więc $V = \frac{1}{6} a^3 = \frac{1}{3} a^2 \cdot \frac{a}{2} = \frac{1}{3} P_p \cdot H$.
- **Przekątna prostopadłościanu** to dwukrotne zastosowanie twierdzenia Pitagorasa: najpierw po podłodze ($d^2 = a^2 + b^2$), potem pionowo w górę ($D = \sqrt{a^2 + b^2 + c^2}$).
- **W ostrosłupie uważaj na dwie częste pułapki:** w $P_c$ dodajesz tylko **jedną** podstawę ($P_c = P_p + P_b$), a do pola ściany bocznej zawsze wstawiasz wysokość ściany $h_b$, nigdy krawędź boczną $b$ ani wysokość bryły $H$.
- **Gdy dany jest tylko $\sin\alpha$ albo $\cos\alpha$**, korzystaj z jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$ – otrzymasz dokładne wyniki bez zaokrąglania w trakcie obliczeń.
- **Zawsze kontroluj sensowność wymiarów:** w ostrosłupie prawidłowym zawsze zachodzi $H < h_b < b$ (wysokość bryły jest najkrótsza, potem wysokość ściany, a najdłuższa jest krawędź boczna!).
