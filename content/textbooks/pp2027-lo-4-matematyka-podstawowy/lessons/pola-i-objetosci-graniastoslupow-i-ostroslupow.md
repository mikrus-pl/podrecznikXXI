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

Obliczanie pojemności zbiorników, dobór wymiarów pudełek, szacowanie ilości blachy czy zadania otwarte na maturze opierają się na dwóch podstawowych miarach brył. **Objętość ($V$)** mierzy, ile przestrzeni mieści się **wewnątrz** bryły (w jednostkach sześciennych, np. $\text{cm}^3$), natomiast **pole powierzchni całkowitej ($P_c$)** to suma pól wszystkich ścian **na zewnątrz** bryły (pole jej rozłożonej **siatki**, w jednostkach kwadratowych, np. $\text{cm}^2$).

W tej lekcji zrozumiesz, skąd biorą się wzory na objętość i pole **wielościanów** (brył ograniczonych płaskimi wielokątami, takich jak graniastosłupy i ostrosłupy), oraz nauczysz się łączyć je z trygonometrią i twierdzeniem Pitagorasa.

```recap
title: Zanim zaczniesz – trzy filary tej lekcji
prompt: Pola i objętości wielościanów z trygonometrią korzystają z wyciągania trójkątów prostokątnych z brył 3D, funkcji trygonometrycznych oraz jedynki trygonometrycznej. Otwórz wybraną kartę, aby odświeżyć podstawy.
tabs:
  - label: Kąty w graniastosłupach i ostrosłupach
    text: 'Kąt krawędzi bocznej z podstawą leży w trójkącie z odcinkiem $R$, a kąt ściany bocznej – w trójkącie z odcinkiem $r$ i wysokością ściany $h_b$.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/katy-w-graniastoslupach-i-ostroslupach
  - label: Sinus, cosinus i tangens kąta ostrego
    text: 'Dla kątów $30^\circ$, $45^\circ$ i $60^\circ$ funkcje trygonometryczne pozwalają z jednego boku i kąta wyznaczyć pozostałe boki trójkąta prostokątnego.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-2
  - label: Jedynka trygonometryczna
    text: 'Zależność $\sin^2\alpha + \cos^2\alpha = 1$ pozwala obliczyć dokładny cosinus z danego sinusa (lub odwrotnie) bez szukania miary kąta w stopniach.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
```

Zacznijmy od doświadczenia z dwoma pustymi naczyniami o **identycznej kwadratowej podstawie** i **tej samej wysokości**: jedno ma kształt pudełka (graniastosłupa), a drugie – ostrosłupa. Na płaskiej kartce trójkąt wpisany w prostokąt o tej samej podstawie i wysokości zajmuje dokładnie **połowę** jego pola ($P = \frac{1}{2} a h$).

Nic dziwnego, że wiele osób oczekuje w 3D połowy! Jeśli jednak napełnisz ostrosłup piaskiem i przesypiesz go do pudełka, zapełni się ono po brzegi dopiero za **trzecim razem**. Skąd w przestrzeni 3D bierze się ułamek $\frac{1}{3}$ zamiast $\frac{1}{2}$? Sprawdź to na modelu:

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

Sześcian rozpadł się idealnie, bez żadnej szczeliny i bez nakładania się, na **sześć przystających (identycznych) ostrosłupów prawidłowych czworokątnych**. Każdy z nich ma dwie ważne cechy:

- opiera się na jednej z $6$ ścian sześcianu (podłodze, suficie lub czterech ścianach bocznych), więc jego pole podstawy wynosi $P_p = a^2$,
- ma wierzchołek w środku $O$, więc jego wysokość to dokładnie **połowa krawędzi sześcianu**: $H = \frac{a}{2}$.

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
title: 'Wyprowadzenie wzoru na objętość ostrosłupa'
task: 'V_{\text{ostrosłupa}} = \frac{1}{3} P_p \cdot H'
idea: 'Sześć jednakowych ostrosłupów o wspólnym wierzchołku w środku sześcianu wypełnia go bez szczelin, więc jeden ma $\frac{1}{6}$ objętości $a^3$. Ten zapis rozkładamy na czynniki tak, żeby wyłoniły się z niego pole podstawy ostrosłupa ($a^2$ – ściana sześcianu) i jego wysokość ($\frac{a}{2}$ – od ściany do środka sześcianu).'
steps:
  - text: 'Sześć przystających ostrosłupów wypełnia cały sześcian o krawędzi $a$:'
    eq: '6 \cdot V_{\text{ostrosłupa}} = a^3'
    op: 'Dzielimy obie strony przez $6$'
    why: 'Sześć jednakowych części daje całość, więc jedna część to szósta część całości. Dzielimy obie strony przez tę samą liczbę – równość zostaje zachowana.'
  - eq: 'V_{\text{ostrosłupa}} = \frac{1}{6} a^3'
    op: 'Rozkładamy $\frac{1}{6} = \frac{1}{3} \cdot \frac{1}{2}$'
    why: 'Wysokość ostrosłupa to połowa krawędzi, więc w zapisie musi się pojawić „połówka”. Dlatego szóstą część rozbijamy na trzecią i połowę: $\frac{1}{3} \cdot \frac{1}{2} = \frac{1}{6}$.'
  - eq: 'V_{\text{ostrosłupa}} = \frac{1}{3} \cdot \frac{1}{2} \cdot a^3'
    op: 'Rozkładamy $a^3 = a^2 \cdot a$'
    why: '$a^3$ to $a \cdot a \cdot a$: dwa czynniki tworzą $a^2$ – pole ściany sześcianu – a trzeci zostaje osobno.'
  - eq: 'V_{\text{ostrosłupa}} = \frac{1}{3} \cdot \frac{1}{2} \cdot a^2 \cdot a'
    op: 'Łączymy połowę z krawędzią: $\frac{1}{2} \cdot a = \frac{a}{2}$'
    why: 'Kolejność czynników w mnożeniu nie ma znaczenia, więc możemy je przestawić i pogrupować tak, jak nam wygodnie.'
  - eq: 'V_{\text{ostrosłupa}} = \frac{1}{3} \cdot a^2 \cdot \frac{a}{2}'
    op: 'Rozpoznajemy $P_p = a^2$ i $H = \frac{a}{2}$'
    why: 'Podstawą ostrosłupa jest ściana sześcianu o polu $a^2$, a jego wierzchołek leży w środku sześcianu – w odległości połowy krawędzi od tej ściany.'
final: 'V_{\text{ostrosłupa}} = \frac{1}{3} P_p \cdot H'
result: 'Objętość ostrosłupa wynosi dokładnie $\frac{1}{3}$ iloczynu pola podstawy i wysokości – czyli jedną trzecią objętości graniastosłupa o tej samej podstawie i tej samej wysokości.'
```

Ten sam wynik daje drugi słynny podział sześcianu o krawędzi $a$. Wybierz **jeden narożnik** sześcianu jako wspólny wierzchołek i połącz go z trzema ścianami, które nie stykają się z tym narożnikiem (podłogą, tylną i prawą ścianą). Sześcian rozpada się wtedy na **trzy przystające ostrosłupy skośne** o podstawie $P_p = a^2$ i wysokości $H = a$:

$$
3 \cdot V_{\text{skośnego}} = a^3
$$

Dzieląc obie strony przez $3$ i zapisując $a^3 = a^2 \cdot a = P_p \cdot H$, otrzymujemy ten sam wzór:

$$
V_{\text{skośnego}} = \frac{1}{3} P_p \cdot H
$$

Dlaczego ten wzór działa dla **każdego** ostrosłupa – prostego i pochylonego, o dowolnej podstawie? Odpowiada za to **zasada Cavalieriego**. Wyobraź sobie stos cienkich kart do gry: gdy przesuniesz karty w bok w pochyloną wieżę, objętość stosu nie zmienia się, bo każdy poziomy przekrój na tej samej wysokości zachowuje to samo pole.

A dlaczego w 2D pojawia się $\frac{1}{2}$, a w 3D już $\frac{1}{3}$? W płaskim trójkącie szerokość maleje w stronę wierzchołka tylko w **jednym** wymiarze. W ostrosłupie przekrój kurczy się jednocześnie w szerokości i w głębokości, więc w połowie wysokości ma już tylko $\frac{1}{4}$ pola podstawy – ostrosłup jest znacznie „szczuplejszy” przy czubku niż trójkąt.

## Przekątna prostopadłościanu: twierdzenie Pitagorasa dwa razy pod rząd

**Przekątna prostopadłościanu** ($D$) to najdłuższy odcinek biegnący przez wnętrze bryły i łączący dwa najbardziej oddalone wierzchołki (jak najdłuższy kij mieszczący się w zamkniętym pudełku o wymiarach $a$, $b$, $c$). Nie leży ona w żadnej ścianie – dlatego wyznaczamy ją w dwóch krokach: najpierw przekątną podłogi $d$, a potem pionowy trójkąt prostokątny z $d$ i wysokością $c$. Zobacz to w przestrzeni:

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
idea: 'Przekątna bryły $D$ nie leży w żadnej ścianie, więc docieramy do niej dwoma trójkątami prostokątnymi: najpierw na podłodze liczymy przekątną podstawy $d$, potem w pionowym trójkącie $d$, $c$, $D$. Twierdzenie Pitagorasa: w trójkącie prostokątnym kwadrat przeciwprostokątnej (boku naprzeciw kąta prostego) równa się sumie kwadratów przyprostokątnych.'
parts:
  - label: 'a) prostopadłościan o krawędziach $a$, $b$, $c$'
    task: 'D = \sqrt{a^2 + b^2 + c^2}'
    steps:
      - text: 'W prostokącie podstawy o bokach $a$ i $b$ przekątna $d$ jest przeciwprostokątną:'
        eq: 'd^2 = a^2 + b^2'
        op: 'Drugi trójkąt: przekątna podstawy $d$, krawędź pionowa $c$ i przekątna bryły $D$'
        why: 'Krawędź $c$ stoi prostopadle do całej podłogi, więc tworzy kąt prosty z każdym odcinkiem na podłodze – także z $d$. Naprzeciw tego kąta prostego leży $D$, więc to ona jest przeciwprostokątną.'
      - eq: 'D^2 = d^2 + c^2'
        op: 'Podstawiamy $d^2 = a^2 + b^2$'
        why: 'Przekątnej podłogi $d$ nie potrzebujemy osobno – wystarczy jej kwadrat z pierwszego trójkąta. Po wstawieniu w miejsce $d^2$ zostają same krawędzie bryły.'
      - eq: 'D^2 = a^2 + b^2 + c^2'
        op: 'Wyciągamy pierwiastek'
        why: 'Równanie $D^2 = k$ spełniają dwie liczby: $\sqrt{k}$ i $-\sqrt{k}$. Długość odcinka jest dodatnia, więc zostaje tylko pierwiastek dodatni.'
    final: 'D = \sqrt{a^2 + b^2 + c^2}'
  - label: 'b) sześcian o krawędzi $a$'
    task: 'D = a\sqrt{3}'
    idea: 'Sześcian to prostopadłościan, w którym wszystkie trzy krawędzie wychodzące z jednego wierzchołka mają długość $a$ – wstawiamy $b = c = a$ do wzoru z a).'
    steps:
      - eq: 'D = \sqrt{a^2 + a^2 + a^2} = \sqrt{3a^2}'
        op: 'Rozbijamy pierwiastek iloczynu'
        why: 'Pierwiastek z iloczynu to iloczyn pierwiastków: $\sqrt{3 \cdot a^2} = \sqrt{3} \cdot \sqrt{a^2}$.'
      - eq: 'D = \sqrt{3} \cdot \sqrt{a^2}'
        op: 'Upraszczamy $\sqrt{a^2} = a$'
        why: 'Pierwiastek pyta: jaka nieujemna liczba pomnożona przez siebie daje $a^2$? Ponieważ $a > 0$ (to długość), odpowiedzią jest samo $a$.'
    final: 'D = a\sqrt{3}'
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

**Zadanie:** Przekątna ściany bocznej graniastosłupa prawidłowego trójkątnego ma długość $d_b = 8$ i tworzy z krawędzią podstawy kąt $\alpha = 60^\circ$. Oblicz objętość $V$ oraz pole powierzchni całkowitej $P_c$ tego graniastosłupa.

Najpierw obejrzyj wyciągnięty trójkąt na ścianie bocznej w modelu 3D, a potem prześledź rachunek krok po kroku:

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

```derivation
title: 'Przykład 1: Graniastosłup prawidłowy trójkątny z kątem 60°'
idea: 'Przekątna $d_b = 8$ dzieli prostokątną ścianę boczną $a \times H$ na dwa trójkąty prostokątne. Przy kącie $60^\circ$ leży krawędź podstawy $a$, a naprzeciw niego – wysokość $H$; z przeciwprostokątną $8$ łączą je cosinus i sinus. Mając $a$ i $H$, liczymy $V = P_p \cdot H$ oraz $P_c = 2P_p + P_b$.'
parts:
  - label: 'a) krawędź podstawy $a$'
    task: '\cos 60^\circ = \frac{a}{8}'
    idea: 'Cosinus kąta ostrego to stosunek przyprostokątnej leżącej **przy** kącie do przeciwprostokątnej. Przy kącie $60^\circ$ leży krawędź $a$, a przeciwprostokątną jest przekątna ściany $d_b = 8$.'
    steps:
      - eq: '\cos 60^\circ = \frac{a}{8}'
        op: 'Podstawiamy $\cos 60^\circ = \frac{1}{2}$'
        why: 'Wartość z tablic. Widać ją w trójkącie równobocznym przeciętym wysokością: powstaje trójkąt o kątach $30^\circ$, $60^\circ$, $90^\circ$, w którym bok przy kącie $60^\circ$ jest połową przeciwprostokątnej.'
      - eq: '\frac{1}{2} = \frac{a}{8}'
        op: 'Mnożymy obie strony przez $8$'
        why: 'Po prawej $a$ jest dzielone przez $8$; mnożenie przez $8$ cofa to dzielenie. Robimy to po obu stronach – jak na wadze szalkowej – więc równość zostaje zachowana.'
    final: 'a = 4'
  - label: 'b) wysokość $H$'
    task: '\sin 60^\circ = \frac{H}{8}'
    idea: 'Sinus to stosunek przyprostokątnej leżącej **naprzeciw** kąta do przeciwprostokątnej. Naprzeciw kąta $60^\circ$ leży druga krawędź ściany – wysokość graniastosłupa $H$.'
    steps:
      - eq: '\sin 60^\circ = \frac{H}{8}'
        op: 'Podstawiamy $\sin 60^\circ = \frac{\sqrt{3}}{2}$'
      - eq: '\frac{\sqrt{3}}{2} = \frac{H}{8}'
        op: 'Mnożymy obie strony przez $8$'
        why: 'Tak jak w a): mnożenie obu stron przez $8$ cofa dzielenie przez $8$ i zostawia po prawej samo $H$.'
      - eq: 'H = \frac{8\sqrt{3}}{2}'
        op: 'Skracamy: $8 : 2 = 4$'
    final: 'H = 4\sqrt{3}'
  - label: 'c) objętość $V$'
    task: 'V = P_p \cdot H'
    idea: 'Objętość graniastosłupa to pole podstawy razy wysokość – tyle warstw podstawy, ile mieści się w wysokości. Podstawą graniastosłupa prawidłowego trójkątnego jest trójkąt równoboczny o boku $a = 4$, a jego pole to $\frac{a^2\sqrt{3}}{4}$.'
    steps:
      - eq: 'P_p = \frac{4^2\sqrt{3}}{4} = \frac{16\sqrt{3}}{4} = 4\sqrt{3}'
        op: 'Mnożymy pole podstawy przez $H = 4\sqrt{3}$'
      - eq: 'V = 4\sqrt{3} \cdot 4\sqrt{3}'
        op: 'Mnożymy osobno liczby i osobno pierwiastki'
        why: 'Kolejność czynników w mnożeniu jest dowolna, więc $4 \cdot 4 = 16$, a $\sqrt{3} \cdot \sqrt{3} = 3$ – pierwiastek z $3$ to liczba, która pomnożona przez siebie daje $3$.'
      - eq: 'V = 16 \cdot 3'
    final: 'V = 48'
  - label: 'd) pole powierzchni całkowitej $P_c$'
    task: 'P_c = 2P_p + P_b'
    idea: 'Siatka graniastosłupa to dwie jednakowe podstawy (dolna i górna) oraz ściany boczne. Graniastosłup trójkątny ma $3$ ściany boczne – przystające prostokąty $a \times H$.'
    steps:
      - eq: 'P_b = 3 \cdot a \cdot H = 3 \cdot 4 \cdot 4\sqrt{3} = 48\sqrt{3}'
        op: 'Dodajemy dwie podstawy: $2P_p = 2 \cdot 4\sqrt{3} = 8\sqrt{3}$'
      - eq: 'P_c = 8\sqrt{3} + 48\sqrt{3}'
        op: 'Dodajemy wyrazy podobne'
        why: '$\sqrt{3}$ jest wspólnym czynnikiem, jak jednostka: $8$ takich samych rzeczy i $48$ takich samych rzeczy to $56$ takich rzeczy, czyli $(8 + 48)\sqrt{3}$.'
    final: 'P_c = 56\sqrt{3}'
result: 'Objętość wynosi $V = 48$, a pole powierzchni całkowitej $P_c = 56\sqrt{3}$. Szybkie sprawdzenie z twierdzenia Pitagorasa: $4^2 + (4\sqrt{3})^2 = 16 + 48 = 64$, czyli dokładnie $8^2$ – krawędź i wysokość pasują do przekątnej ściany.'
```

### Przykład 2: Ostrosłup prawidłowy czworokątny z danym cosinusem kąta

**Zadanie:** W ostrosłupie prawidłowym czworokątnym wysokość ściany bocznej ma długość $h_b = 15$, a cosinus kąta $\beta$ nachylenia ściany bocznej do podstawy wynosi $\cos\beta = \frac{3}{5}$. Oblicz objętość $V$ i pole powierzchni całkowitej $P_c$ ostrosłupa.

Poniższa scena pozwala obejrzeć oba trójkąty ostrosłupa używane w Przykładzie 2 i w kolejnym Przykładzie 3:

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

```derivation
title: 'Przykład 2: Ostrosłup prawidłowy czworokątny z danym cosinusem'
idea: 'Wysokość ostrosłupa $H$, odcinek $r$ (od środka podstawy do środka krawędzi) i wysokość ściany $h_b$ tworzą trójkąt prostokątny z kątem prostym przy środku podstawy; kąt $\beta$ leży przy $r$. Z cosinusa dostajemy $r$, a stąd krawędź $a$; z twierdzenia Pitagorasa – wysokość $H$. Potem $V = \frac{1}{3} P_p \cdot H$ i $P_c = P_p + P_b$.'
parts:
  - label: 'a) krawędź podstawy $a$'
    task: '\cos\beta = \frac{r}{h_b}'
    idea: 'Cosinus to przyprostokątna leżąca przy kącie podzielona przez przeciwprostokątną. Przy kącie $\beta$ leży $r$, a przeciwprostokątną jest $h_b = 15$.'
    steps:
      - eq: '\cos\beta = \frac{r}{h_b}'
        op: 'Podstawiamy $\cos\beta = \frac{3}{5}$ oraz $h_b = 15$'
      - eq: '\frac{3}{5} = \frac{r}{15}'
        op: 'Mnożymy obie strony przez $15$'
        why: '$r$ jest dzielone przez $15$, więc mnożenie obu stron przez $15$ zostawia po prawej samo $r$, a równość się nie psuje.'
      - eq: 'r = 15 \cdot \frac{3}{5} = 9'
        op: 'Podwajamy: $a = 2r$'
        why: 'Środek kwadratu leży w połowie drogi między dwoma przeciwległymi bokami, więc $r$ to połowa boku – cały bok jest dwa razy dłuższy.'
    final: 'a = 2r = 18'
  - label: 'b) wysokość ostrosłupa $H$'
    task: 'H^2 + r^2 = h_b^2'
    idea: 'W trójkącie $(r, H, h_b)$ kąt prosty jest przy środku podstawy, więc przeciwprostokątną jest $h_b$. Szukamy przyprostokątnej $H$: od kwadratu przeciwprostokątnej odejmujemy kwadrat drugiej przyprostokątnej.'
    steps:
      - eq: 'H^2 + 9^2 = 15^2'
        op: 'Odejmujemy $9^2$ od obu stron'
        why: 'Zdejmujemy z obu szalek to samo – równowaga zostaje, a po lewej zostaje samo $H^2$.'
      - eq: 'H^2 = 15^2 - 9^2 = 225 - 81 = 144'
        op: 'Wyciągamy pierwiastek'
        why: 'Szukamy dodatniej liczby, która pomnożona przez siebie daje $144$: $12 \cdot 12 = 144$. Ujemne rozwiązanie odrzucamy – to długość.'
        note: 'Inna droga: z jedynki trygonometrycznej $\sin\beta = \frac{4}{5}$, więc $H = 15 \cdot \frac{4}{5} = 12$.'
    final: 'H = \sqrt{144} = 12'
  - label: 'c) objętość $V$'
    task: 'V = \frac{1}{3} P_p \cdot H'
    idea: 'Objętość ostrosłupa to $\frac{1}{3}$ objętości graniastosłupa o tej samej podstawie i wysokości – trzy takie ostrosłupy wypełniłyby graniastosłup. Podstawa to kwadrat o boku $a = 18$.'
    steps:
      - eq: 'P_p = 18^2 = 324'
        op: 'Wstawiamy $P_p = 324$ i $H = 12$ do wzoru'
      - eq: 'V = \frac{1}{3} \cdot 324 \cdot 12'
        op: 'Najpierw $\frac{1}{3} \cdot 12 = 4$'
        why: 'Mnożenie przez $\frac{1}{3}$ to dzielenie przez $3$, a w iloczynie możemy podzielić ten czynnik, który nam pasuje. $12 : 3 = 4$ – bez ułamków.'
      - eq: 'V = 324 \cdot 4'
    final: 'V = 1\,296'
  - label: 'd) pole powierzchni całkowitej $P_c$'
    task: 'P_c = P_p + P_b'
    idea: 'Ostrosłup ma jedną podstawę i ściany boczne – tu $4$ przystające trójkąty o podstawie $a = 18$ i wysokości $h_b = 15$. Pole trójkąta to połowa iloczynu podstawy i wysokości.'
    steps:
      - eq: 'P_b = 4 \cdot \frac{1}{2} \cdot 18 \cdot 15 = 2 \cdot 18 \cdot 15 = 540'
        op: 'Dodajemy jedną podstawę $P_p = 324$'
      - eq: 'P_c = 324 + 540'
    final: 'P_c = 864'
result: 'Objętość ostrosłupa wynosi $V = 1\,296$, a pole powierzchni całkowitej $P_c = 864$.'
```

### Przykład 3: Most między dwoma trójkątami – gdy dana jest krawędź boczna

**Zadanie:** Krawędź boczna ostrosłupa prawidłowego czworokątnego ma długość $b = 10$ i jest nachylona do płaszczyzny podstawy pod kątem $\alpha = 45^\circ$. Oblicz objętość $V$ i pole powierzchni całkowitej $P_c$ tego ostrosłupa.

```derivation
title: 'Przykład 3: Od krawędzi bocznej do pola i objętości'
intro: 'To jedno z najważniejszych zadań treningowych: **nie wolno** wstawiać długości krawędzi bocznej $b = 10$ jako wysokości ściany bocznej $h_b$. Przejdziemy przez dwa różne trójkąty prostokątne.'
idea: 'Pierwszy trójkąt: krawędź boczna $b = 10$ (przeciwprostokątna), wysokość $H$ i połowa przekątnej podstawy $R$; kąt $45^\circ$ leży przy $R$. Drugi trójkąt: $H$, $r = \frac{a}{2}$ (od środka podstawy do środka krawędzi) i wysokość ściany $h_b$. Z pierwszego liczymy $H$ i krawędź $a$, z drugiego – $h_b$, potrzebne do pola bocznego.'
parts:
  - label: 'a) wysokość $H$'
    task: '\sin 45^\circ = \frac{H}{10}'
    idea: 'Naprzeciw kąta $45^\circ$ leży $H$, a przeciwprostokątną jest krawędź boczna $b = 10$ – łączy je sinus (przyprostokątna naprzeciw kąta przez przeciwprostokątną).'
    steps:
      - eq: '\sin 45^\circ = \frac{H}{10}'
        op: 'Podstawiamy $\sin 45^\circ = \frac{\sqrt{2}}{2}$'
      - eq: '\frac{\sqrt{2}}{2} = \frac{H}{10}'
        op: 'Mnożymy obie strony przez $10$'
        why: '$H$ jest dzielone przez $10$; mnożąc obie strony przez $10$, zostawiamy po prawej samo $H$.'
      - eq: 'H = 10 \cdot \frac{\sqrt{2}}{2}'
        op: 'Skracamy: $10 : 2 = 5$'
    final: 'H = 5\sqrt{2}'
  - label: 'b) krawędź podstawy $a$'
    task: '\frac{a\sqrt{2}}{2} = R'
    idea: 'Przy kącie $45^\circ$ leży $R$ – połowa przekątnej kwadratowej podstawy. Przekątna kwadratu o boku $a$ ma długość $a\sqrt{2}$, więc $R = \frac{a\sqrt{2}}{2}$. Liczymy $R$ z cosinusa i przyrównujemy.'
    steps:
      - eq: 'R = 10 \cdot \cos 45^\circ = 10 \cdot \frac{\sqrt{2}}{2} = 5\sqrt{2}'
        op: 'Przyrównujemy do $R = \frac{a\sqrt{2}}{2}$'
        why: 'Ten sam odcinek zapisany na dwa sposoby – przez kąt i przez krawędź podstawy – musi mieć tę samą długość. Stąd równanie z niewiadomą $a$. (Przy kącie $45^\circ$ drugi kąt ostry też ma $45^\circ$, więc trójkąt jest równoramienny i $R = H$.)'
      - eq: '\frac{a\sqrt{2}}{2} = 5\sqrt{2}'
        op: 'Dzielimy obie strony przez $\sqrt{2}$'
        why: '$\sqrt{2}$ jest czynnikiem po obu stronach i nie jest zerem, więc dzielenie przez niego zachowuje równość.'
      - eq: '\frac{a}{2} = 5'
        op: 'Mnożymy obie strony przez $2$'
    final: 'a = 10'
  - label: 'c) wysokość ściany bocznej $h_b$'
    task: 'h_b^2 = r^2 + H^2'
    idea: 'Drugi trójkąt prostokątny: $H$ stoi pionowo nad środkiem podstawy, $r = \frac{a}{2} = 5$ biegnie od środka do środka krawędzi, a przeciwprostokątną jest $h_b$. Szukamy przeciwprostokątnej, więc kwadraty przyprostokątnych dodajemy.'
    steps:
      - eq: 'h_b^2 = 5^2 + (5\sqrt{2})^2'
        op: 'Podnosimy do kwadratu: $(5\sqrt{2})^2 = 25 \cdot 2 = 50$'
        why: 'Kwadrat iloczynu to iloczyn kwadratów: $5^2 = 25$, a $(\sqrt{2})^2 = 2$ – z definicji pierwiastka.'
      - eq: 'h_b^2 = 25 + 50 = 75'
        op: 'Wyciągamy pierwiastek (długość jest dodatnia)'
      - eq: 'h_b = \sqrt{75} = \sqrt{25 \cdot 3}'
        op: 'Wyłączamy $\sqrt{25} = 5$ przed pierwiastek'
        why: 'Pierwiastek z iloczynu to iloczyn pierwiastków: $\sqrt{25 \cdot 3} = \sqrt{25} \cdot \sqrt{3}$. Z $25$ pierwiastek wychodzi w całości.'
        note: 'Zgadza się ze wzorem na wysokość trójkąta równobocznego o boku $10$: $\frac{10\sqrt{3}}{2} = 5\sqrt{3}$.'
    final: 'h_b = 5\sqrt{3}'
  - label: 'd) objętość $V$'
    task: 'V = \frac{1}{3} P_p \cdot H'
    idea: 'Podstawa to kwadrat o boku $a = 10$, a wysokość $H = 5\sqrt{2}$ znamy z a). Objętość ostrosłupa to trzecia część iloczynu pola podstawy i wysokości.'
    steps:
      - eq: 'P_p = 10^2 = 100'
        op: 'Wstawiamy $P_p = 100$ i $H = 5\sqrt{2}$'
      - eq: 'V = \frac{1}{3} \cdot 100 \cdot 5\sqrt{2}'
        op: 'Mnożymy: $100 \cdot 5 = 500$'
        why: 'Tym razem ani $100$, ani $5$ nie dzieli się przez $3$, więc trzecia część zostaje w wyniku jako ułamek.'
    final: 'V = \frac{500\sqrt{2}}{3}'
  - label: 'e) pole powierzchni całkowitej $P_c$'
    task: 'P_c = P_p + P_b'
    idea: 'Jedna kwadratowa podstawa i $4$ przystające trójkątne ściany boczne o podstawie $a = 10$ i wysokości $h_b = 5\sqrt{3}$ – właśnie dlatego potrzebna była wysokość ściany, a nie krawędź boczna $b$.'
    steps:
      - eq: 'P_b = 4 \cdot \frac{1}{2} \cdot 10 \cdot 5\sqrt{3} = 100\sqrt{3}'
        op: 'Dodajemy podstawę $P_p = 100$'
      - eq: 'P_c = 100 + 100\sqrt{3}'
        op: 'Wyłączamy wspólny czynnik $100$ przed nawias'
        why: 'To rozdzielność mnożenia czytana od końca: $100 \cdot 1 + 100 \cdot \sqrt{3} = 100(1 + \sqrt{3})$.'
    final: 'P_c = 100(1 + \sqrt{3})'
result: 'Objętość ostrosłupa wynosi $V = \frac{500\sqrt{2}}{3}$, a pole powierzchni całkowitej $P_c = 100(1 + \sqrt{3})$. Miła niespodzianka: $a = 10$ i $b = 10$, więc każda ściana boczna jest trójkątem równobocznym o boku $10$.'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Przekątna prostopadłościanu'
prompt: 'Podstawa prostopadłościanu jest prostokątem o bokach $a = 3$ i $b = 4$, a przekątna całej bryły ma długość $D = 13$. Oblicz wysokość $c$, objętość $V$ oraz pole powierzchni całkowitej $P_c$ tego prostopadłościanu.'
hint: 'Skorzystaj ze wzoru $D^2 = a^2 + b^2 + c^2$. Zauważ najpierw, że przekątna podstawy tworzy słynną trójkę pitagorejską $(3, 4, 5)$, a potem $(5, c, 13)$ to kolejna znana trójka!'
idea: 'Wzór na przekątną prostopadłościanu $D^2 = a^2 + b^2 + c^2$ to twierdzenie Pitagorasa użyte dwa razy (na podłodze i w pionie). Wstawiamy dane i wyznaczamy brakującą krawędź $c$, a z trzech krawędzi liczymy $V$ i $P_c$.'
parts:
  - label: 'a) wysokość $c$'
    task: 'D^2 = a^2 + b^2 + c^2'
    steps:
      - eq: '13^2 = 3^2 + 4^2 + c^2'
        op: 'Liczymy kwadraty: $13^2 = 169$ i $3^2 + 4^2 = 9 + 16 = 25$'
      - eq: '169 = 25 + c^2'
        op: 'Odejmujemy $25$ od obu stron'
        why: 'Zdejmujemy z obu szalek to samo – równowaga zostaje, a przy $c^2$ nie ma już dodanej liczby.'
      - eq: 'c^2 = 144'
        op: 'Wyciągamy pierwiastek'
        why: '$12 \cdot 12 = 144$. Ujemne rozwiązanie $-12$ odrzucamy, bo wysokość bryły jest długością.'
    final: 'c = 12'
  - label: 'b) objętość $V$'
    task: 'V = a \cdot b \cdot c'
    idea: 'Objętość prostopadłościanu to iloczyn trzech krawędzi wychodzących z jednego wierzchołka: $3$, $4$ i $12$.'
    steps:
      - eq: 'V = 3 \cdot 4 \cdot 12 = 12 \cdot 12'
    final: 'V = 144'
  - label: 'c) pole powierzchni całkowitej $P_c$'
    task: 'P_c = 2(ab + ac + bc)'
    idea: 'Prostopadłościan ma trzy pary jednakowych ścian (przód i tył, lewa i prawa, góra i dół), więc sumę pól trzech różnych ścian mnożymy przez $2$.'
    steps:
      - eq: 'P_c = 2(3 \cdot 4 + 3 \cdot 12 + 4 \cdot 12)'
        op: 'Pola trzech różnych ścian: $12$, $36$ i $48$'
      - eq: 'P_c = 2(12 + 36 + 48) = 2 \cdot 96'
    final: 'P_c = 192'
result: 'Wysokość wynosi $c = 12$, objętość $V = 144$, a pole powierzchni całkowitej $P_c = 192$.'
```

```reveal
title: 'Zadanie 2: Ostrosłup prawidłowy trójkątny z kątem 60°'
prompt: 'Krawędź podstawy ostrosłupa prawidłowego trójkątnego ma długość $a = 6$, a jego ściana boczna jest nachylona do płaszczyzny podstawy pod kątem $\beta = 60^\circ$. Oblicz objętość $V$ i pole powierzchni całkowitej $P_c$ tego ostrosłupa.'
hint: 'Policz wysokość podstawy $h_p = \frac{a\sqrt{3}}{2}$, weź jej jedną trzecią ($r = \frac{1}{3} h_p$), a następnie w trójkącie prostokątnym $(r, H, h_b)$ wyznacz $H$ z $\operatorname{tg} 60^\circ$ oraz $h_b$ z $\cos 60^\circ$.'
idea: 'Kąt nachylenia ściany leży w trójkącie prostokątnym $(r, H, h_b)$, w którym $r$ to odcinek od środka podstawy do środka krawędzi. Najpierw $r$, potem z tangensa wysokość $H$, z cosinusa wysokość ściany $h_b$, a na końcu $V$ i $P_c$.'
parts:
  - label: 'a) odcinek $r$ w podstawie'
    task: 'r = \frac{1}{3} h_p'
    idea: 'Środek trójkąta równobocznego leży na każdej jego wysokości, w jednej trzeciej od boku (wysokości przecinają się w stosunku $2 : 1$). Wysokość trójkąta równobocznego o boku $a$ to $\frac{a\sqrt{3}}{2}$.'
    steps:
      - eq: 'h_p = \frac{6\sqrt{3}}{2} = 3\sqrt{3}'
        op: 'Bierzemy jedną trzecią wysokości podstawy'
        why: 'Kąt $\beta = 60^\circ$ mierzymy przy środku krawędzi podstawy, więc w podstawie potrzebny jest odcinek od środka trójkąta do środka boku – promień okręgu wpisanego – a nie do wierzchołka.'
      - eq: 'r = \frac{1}{3} \cdot 3\sqrt{3}'
    final: 'r = \sqrt{3}'
  - label: 'b) wysokość ostrosłupa $H$'
    task: '\operatorname{tg} 60^\circ = \frac{H}{r}'
    idea: 'Tangens to przyprostokątna naprzeciw kąta podzielona przez przyprostokątną przy kącie. Naprzeciw kąta $\beta$ leży $H$, a przy nim $r$ – obie są przyprostokątnymi, więc wystarczy tangens.'
    steps:
      - eq: '\operatorname{tg} 60^\circ = \frac{H}{r}'
        op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$ oraz $r = \sqrt{3}$'
      - eq: '\sqrt{3} = \frac{H}{\sqrt{3}}'
        op: 'Mnożymy obie strony przez $\sqrt{3}$'
        why: 'Mnożenie przez $\sqrt{3}$ cofa dzielenie przez $\sqrt{3}$ po prawej. Po lewej $\sqrt{3} \cdot \sqrt{3} = 3$ – pierwiastek z $3$ to liczba, która pomnożona przez siebie daje $3$.'
    final: 'H = 3'
  - label: 'c) wysokość ściany bocznej $h_b$'
    task: '\cos 60^\circ = \frac{r}{h_b}'
    idea: 'W tym samym trójkącie $r$ leży przy kącie $60^\circ$, a $h_b$ jest przeciwprostokątną – łączy je cosinus.'
    steps:
      - eq: '\cos 60^\circ = \frac{r}{h_b}'
        op: 'Podstawiamy $\cos 60^\circ = \frac{1}{2}$ oraz $r = \sqrt{3}$'
      - eq: '\frac{1}{2} = \frac{\sqrt{3}}{h_b}'
        op: 'Mnożymy na krzyż: $1 \cdot h_b = 2 \cdot \sqrt{3}$'
        why: 'Mnożenie na krzyż to pomnożenie obu stron przez oba mianowniki naraz ($2h_b$). Prościej: $\sqrt{3}$ to połowa $h_b$, więc całe $h_b$ jest dwa razy dłuższe.'
    final: 'h_b = 2\sqrt{3}'
  - label: 'd) objętość $V$'
    task: 'V = \frac{1}{3} P_p \cdot H'
    idea: 'Podstawa to trójkąt równoboczny o boku $6$, jego pole to $\frac{a^2\sqrt{3}}{4}$. Objętość ostrosłupa to jedna trzecia iloczynu pola podstawy i wysokości.'
    steps:
      - eq: 'P_p = \frac{6^2\sqrt{3}}{4} = \frac{36\sqrt{3}}{4} = 9\sqrt{3}'
        op: 'Wstawiamy $P_p = 9\sqrt{3}$ i $H = 3$'
      - eq: 'V = \frac{1}{3} \cdot 9\sqrt{3} \cdot 3'
        op: 'Skracamy: $\frac{1}{3} \cdot 3 = 1$'
        why: 'Trzecia część z $3$ to $1$ – ułamek $\frac{1}{3}$ znika razem z wysokością.'
    final: 'V = 9\sqrt{3}'
  - label: 'e) pole powierzchni całkowitej $P_c$'
    task: 'P_c = P_p + P_b'
    idea: 'Podstawa jest trójkątem, więc ścian bocznych są $3$ – przystające trójkąty o podstawie $a = 6$ i wysokości $h_b = 2\sqrt{3}$.'
    steps:
      - eq: 'P_b = 3 \cdot \frac{1}{2} \cdot 6 \cdot 2\sqrt{3} = 18\sqrt{3}'
        op: 'Dodajemy podstawę $P_p = 9\sqrt{3}$'
      - eq: 'P_c = 9\sqrt{3} + 18\sqrt{3}'
        op: 'Dodajemy wyrazy podobne'
        why: '$\sqrt{3}$ jest wspólnym czynnikiem: $9\sqrt{3} + 18\sqrt{3} = (9 + 18)\sqrt{3}$ – jak $9$ i $18$ takich samych przedmiotów.'
    final: 'P_c = 27\sqrt{3}'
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
