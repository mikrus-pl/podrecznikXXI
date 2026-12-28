---
title: "Funkcja f(x) = a/x (hiperbola): gdy jedno rośnie dwa razy, drugie maleje o połowę"
requirements: ["III.5"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz wielkości odwrotnie proporcjonalne po stałym iloczynie $x \cdot y = a$,'
  - 'wyznaczysz dziedzinę, ćwiartki wykresu, asymptoty i zbiór wartości hiperboli $f(x) = \frac{a}{x}$,'
  - 'wyjaśnisz, dlaczego funkcja $f(x) = \frac{a}{x}$ jest monotoniczna osobno w każdym z przedziałów, lecz nie w całej dziedzinie,'
  - 'zastosujesz funkcję odwrotnej proporcjonalności w zadaniach z ruchem, prawami fizyki i wspólną pracą.'
keywords: [odwrotna proporcjonalność, hiperbola, współczynnik proporcjonalności, asymptota pionowa, asymptota pozioma, dziedzina funkcji, monotoniczność przedziałami]
---

## 240 kilometrów do przejechania i 24 kawałki pizzy

W życiu codziennym, fizyce i organizacji pracy często pojawiają się dwie powiązane wielkości, które zachowują się jak waga szalkowa: gdy jedna rośnie kilka razy, druga dokładnie tyle samo razy maleje. Tak działa czas przejazdu w zależności od prędkości, czas malowania hali w zależności od liczby pracowników, a w fizyce ciśnienie ściskanego gazu w zależności od jego objętości.

Zrozumienie tej zależności odblokowuje dwie praktyczne umiejętności. Nauczysz się błyskawicznie rozwiązywać zadania z ruchem, pracą i fizyką bez wpadania w pułapkę błędnej „proporcji na krzyż” oraz nauczysz się czytać wykres **hiperboli** wraz z jej własnościami.

```recap
title: Zanim zaczniesz – przypomnij sobie dziedzinę funkcji i przedziały
prompt: Wybierz kartę, aby odświeżyć pojęcia potrzebne przy badaniu funkcji z niewiadomą w mianowniku.
tabs:
  - label: Funkcja, dziedzina i monotoniczność
    text: 'Dziedzina to zbiór wszystkich dozwolonych argumentów $x$, a zbiór wartości to wszystkie osiągane wyniki $y$. Monotoniczność określa, czy wykres rośnie, czy maleje w wybranym przedziale.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i jej wykresu
  - label: Zakaz dzielenia przez zero
    text: 'W ułamku z niewiadomą $x$ w mianowniku mianownik nigdy nie może być równy zero – dlatego liczbę zerującą mianownik zawsze wykluczamy z dziedziny.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do równań wymiernych i dziedziny
  - label: Przedziały liczbowe na osi
    text: 'Zapis $(-\infty, 0)$ oznacza wszystkie liczby ujemne, a $(0, +\infty)$ wszystkie liczby dodatnie – zero nie należy do żadnego z nich.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Wróć do przedziałów liczbowych
```

Wyobraź sobie podróż o długości dokładnie $240\text{ km}$. Ile czasu zajmie przejazd? To zależy od średniej prędkości $v$:

| Średnia prędkość $v\text{ [km/h]}$ | Czas podróży $t = \frac{240}{v}\text{ [h]}$ | Iloczyn $v \cdot t$ |
|---|---|---|
| $30$ | $8$ | $30 \cdot 8 = 240$ |
| $60$ | $4$ | $60 \cdot 4 = 240$ |
| $80$ | $3$ | $80 \cdot 3 = 240$ |
| $120$ | $2$ | $120 \cdot 2 = 240$ |

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: 240 km – prędkość i czas
caption: 'Przeciągnij punkt P po krzywej albo przesuń suwak prędkości. Prostokąt pod punktem ma boki v i t – jego pole to zawsze cała droga, 240 km.'
height: 440
params: { tryb: hiperbola, a: 240, dodatnie: true, xmax: 130, ymax: 10, krokX: 10, nazwy: 'v;t', jednostki: 'km/h;h' }
controls:
  - { id: x, label: 'Prędkość v', type: slider, min: 30, max: 130, step: 10, value: 30, unit: 'km/h' }
steps:
  - title: 30 km/h – 8 godzin
    text: 'Jadąc ze średnią prędkością $30\text{ km/h}$, jedziesz $8$ godzin. Prostokąt pod punktem ma boki $30$ i $8$, a jego pole $30 \cdot 8 = 240$ to cała droga.'
    focus: prostokat
    state: { x: 30 }
  - title: Dwa razy szybciej – dwa razy krócej
    text: 'Przy $60\text{ km/h}$ czas spada do $4$ godzin. Prostokąt jest dwa razy szerszy i dwa razy niższy – pole zostaje to samo: $60 \cdot 4 = 240$.'
    focus: prostokat
    state: { x: 60 }
  - title: Cztery razy szybciej
    text: 'Przy $120\text{ km/h}$ jest $t = 240 : 120 = 2$ godziny. Prędkość wzrosła $4$ razy, czas zmalał $4$ razy.'
    state: { x: 120 }
  - title: Krzywa, nie prosta
    text: 'Punkty $(v, t)$ układają się w łuk, który opada coraz łagodniej. Przesuwaj punkt $P$ i patrz na prostokąt: kształt się zmienia, pole – nigdy.'
    state: { x: 80 }
parts:
  - id: prostokat
    name: Prostokąt v · t
    text: 'Boki: prędkość $v$ (błękitny) i czas $t$ (fioletowy). Pole $v \cdot t = 240$ jest stałe – to droga.'
  - id: wykres
    name: 'Wykres t = 240/v'
    text: 'Gałąź hiperboli: im większa prędkość, tym krótszy czas – ale nigdy zero.'
  - id: punkt
    name: Punkt P
    text: 'Przeciągnij go – suwak prędkości przesunie się razem z nim.'
```

Spójrz uważnie na pierwszą i drugą kolumnę. Gdy prędkość **rośnie dwa razy** (z $30$ na $60\text{ km/h}$), czas podróży **maleje dwa razy** (z $8$ do $4\text{ godzin}$). Gdy prędkość rośnie czterokrotnie (z $30$ na $120\text{ km/h}$), czas kurczy się czterokrotnie (z $8$ do $2\text{ godzin}$).

Ta sama reguła działa na imprezie, na której leżą $24$ kawałki pizzy: dla $3$ osób przypada po $8$ kawałków, dla $6$ osób po $4$, a dla $12$ osób już tylko po $2$ kawałki. W obu sytuacjach obowiązuje jedna prosta zasada – **iloczyn obu wielkości jest zawsze stały**:

$$
v \cdot t = 240 \qquad \text{oraz} \qquad n \cdot k = 24
$$

Taka zależność nazywa się **odwrotną proporcjonalnością**, a stałą liczbę $a$ (tutaj $240$ lub $24$) nazywamy **współczynnikiem proporcjonalności**.

```callout
kind: definicja
title: Odwrotna proporcjonalność i hiperbola
text: 'Wielkości $x$ i $y$ są **odwrotnie proporcjonalne**, gdy dla każdej pary ich niezerowych wartości iloczyn $x \cdot y = a$ jest stałą niezerową liczbą ($a \neq 0$), zwaną **współczynnikiem proporcjonalności**. Opisuje je funkcja $f(x) = \frac{a}{x}$ o dziedzinie $D_f = \mathbb{R} \setminus \{0\}$. Jej wykresem jest **hiperbola** – krzywa złożona z dwóch oddzielnych gałęzi (nie jest jedną ciągłą linią prostą ani parabolą).'
```

## Głębokie dlaczego: przepaść w zerze, dwie gałęzie i wybór ćwiartek

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: 'Hiperbola y = a/x'
caption: 'Przeciągnij punkt P albo przesuń suwak x. Prostokąt od (0, 0) do P ma zawsze „pole ze znakiem” x · y = a. Suwak a zmienia współczynnik – także na ujemny.'
height: 460
params: { tryb: hiperbola, krokX: 0.25 }
controls:
  - { id: a, label: 'Współczynnik a', type: slider, min: -6, max: 6, step: 1, value: 1 }
  - { id: x, label: 'Punkt P: x', type: slider, min: -6, max: 6, step: 0.25, value: 1 }
  - { id: pulapka, label: 'Pokaż x = −1 i x = 1', type: toggle, value: false }
steps:
  - title: Blisko zera – przepaść
    text: 'Dla $y = \frac{1}{x}$: $f(1) = 1$, $f(0{,}5) = 2$, $f(0{,}25) = 4$. Im bliżej zera, tym wyżej, a w samym $x = 0$ wykresu nie ma – nie wolno dzielić przez zero. Oś $OY$ to **asymptota pionowa**.'
    state: { a: 1, x: 0.25, pulapka: false }
  - title: Daleko od zera – prawie zero
    text: 'Dla $x = 6$ jest $y = \frac{1}{6}$. Im dalej, tym bliżej osi $OX$, ale nigdy zero, bo licznik $a \neq 0$. Oś $OX$ to **asymptota pozioma**.'
    state: { a: 1, x: 6, pulapka: false }
  - title: Stały iloczyn
    text: 'Dla $y = \frac{4}{x}$ i $x = 2$ jest $y = 2$. Prostokąt od $(0, 0)$ do $P$ ma pole $2 \cdot 2 = 4$. Przesuń $P$ – iloczyn ciągle wynosi $4 = a$.'
    focus: prostokat
    state: { a: 4, x: 2, pulapka: false }
  - title: 'a > 0: ćwiartki I i III'
    text: 'Skoro $x \cdot y = 4 > 0$, współrzędne mają ten sam znak. Dla $x = -2$ jest $y = -2$ – punkt w III ćwiartce. Punkt $(-x, -y)$ też leży na wykresie: hiperbola jest symetryczna względem $(0, 0)$.'
    state: { a: 4, x: -2, pulapka: false }
  - title: 'a < 0: ćwiartki II i IV'
    text: 'Dla $y = \frac{-4}{x}$ iloczyn $x \cdot y = -4$ jest ujemny, więc znaki współrzędnych są przeciwne. Gałęzie przenoszą się do II i IV ćwiartki.'
    focus: cwiartki
    state: { a: -4, x: 2, pulapka: false }
  - title: 'Pułapka: −1 < 1, ale…'
    text: 'Dla $y = \frac{1}{x}$ obie gałęzie opadają. A jednak $f(-1) = -1 < f(1) = 1$: przy przeskoku przez $x = 0$ wartość **wzrosła**. Funkcja jest malejąca osobno w $(-\infty, 0)$ i w $(0, +\infty)$, ale nie w całej dziedzinie.'
    focus: pulapka
    state: { a: 1, x: 2, pulapka: true }
parts:
  - id: wykres
    name: Hiperbola
    text: 'Dwie oddzielne gałęzie – w $x = 0$ wykres się rwie.'
  - id: punkt
    name: Punkt P
    text: 'Przeciągnij go na drugą gałąź – suwak $x$ przesunie się razem z nim.'
  - id: prostokat
    name: Prostokąt x · y
    text: 'Boki to współrzędne punktu $P$. Ich iloczyn jest zawsze równy $a$.'
  - id: asymptoty
    name: Asymptoty x = 0 i y = 0
    text: 'Osie układu. Wykres zbliża się do nich dowolnie blisko, ale ich nie przecina.'
  - id: cwiartki
    name: Ćwiartki
    text: 'Jasne numery to ćwiartki z gałęziami: dla $a > 0$ – I i III, dla $a < 0$ – II i IV.'
  - id: pulapka
    name: 'Punkty x = −1 i x = 1'
    text: 'Pokazują, że przeskok przez asymptotę odwraca nierówność między wartościami.'
```

Zauważ fundamentalną różnicę między proporcjonalnością prostą ($y = ax$, stały **iloraz** $\frac{y}{x} = a$) a odwrotną ($y = \frac{a}{x}$, stały **iloczyn** $x \cdot y = a$). W proporcjonalności prostej wykres to jedna ciągła linia prosta przez $(0, 0)$. Dlaczego wykres $f(x) = \frac{a}{x}$ rozrywa się na dwie zupełnie osobne krzywe?

### 1. Dlaczego x = 0 rozrywa wykres na pół i dlaczego a ≠ 0?

Oczywiście nie wolno dzielić przez zero – stąd dziedzina $D_f = \mathbb{R} \setminus \{0\}$. Ale spójrz, co dzieje się z funkcją $f(x) = \frac{1}{x}$, gdy zbliżamy się do zera coraz mniejszymi krokami:

- Z prawej strony (liczby dodatnie): $f(1) = 1$, $f(0{,}1) = 10$, $f(0{,}01) = 100$, $f(0{,}001) = 1000$. Im mniejszy dodatni mianownik, tym gwałtowniej wynik szybuje w stronę $+\infty$!
- Z lewej strony (liczby ujemne): $f(-1) = -1$, $f(-0{,}1) = -10$, $f(-0{,}01) = -100$, $f(-0{,}001) = -1000$. Z lewej strony zera wykres spada pionowo w przepaść ku $-\infty$!

Zanim nazwiemy osie na rysunku, wyjaśnijmy jedno kluczowe pojęcie: **asymptota** to prosta graniczna, do której wykres zbliża się dowolnie blisko, lecz nigdy jej nie dotyka ani nie przecina (sama asymptota nie jest częścią wykresu).

Właśnie ta przepaść w zerze sprawia, że prosta $x = 0$ (oś $OY$) jest **asymptotą pionową** hiperboli. Z kolei gdy $\lvert x \rvert$ staje się ogromne (np. $x = 10\,000$ albo $x = -10\,000$), ułamek $\frac{a}{x}$ kurczy się niemal do zera, ale nigdy go nie osiąga (bo licznik $a \neq 0$). Dlatego prosta $y = 0$ (oś $OX$) jest **asymptotą poziomą**, a zbiór wartości wynosi $Z_f = \mathbb{R} \setminus \{0\}$.

A dlaczego w definicji wymagamy $a \neq 0$? Gdyby $a = 0$, mielibyśmy $f(x) = \frac{0}{x}$, czyli wartość stale równą $0$ dla każdego $x \neq 0$. Wykres zamieniłby się wtedy w poziomą prostą z dziurą w punkcie $(0, 0)$ – zwykłą funkcję stałą, a nie hiperbolę!

### 2. Dlaczego gałęzie leżą w I i III albo w II i IV ćwiartce?

Nie trzeba uczyć się tej zasady na pamięć – wystarczy równanie $x \cdot y = a$:

- **Gdy $a > 0$:** iloczyn $x \cdot y$ jest dodatni, więc $x$ i $y$ muszą mieć **ten sam znak**. Oba dodatnie to **I ćwiartka** ($+, +$), a oba ujemne to **III ćwiartka** ($-, -$).
- **Gdy $a < 0$:** iloczyn $x \cdot y$ jest ujemny, więc $x$ i $y$ muszą mieć **przeciwne znaki**. Ujemne $x$ i dodatnie $y$ to **II ćwiartka** ($-, +$), a dodatnie $x$ i ujemne $y$ to **IV ćwiartka** ($+, -$).

```text
          a > 0 (np. y = 4/x)                a < 0 (np. y = -4/x)
            I i III ćwiartka                   II i IV ćwiartka

                 y ^                                y ^
                   | *                            * |
                   | *                            * |
             II    |  *     I               II   *  |      I
                   |    * *                    * *  |
         ----------+---------> x          ----------+---------> x
              * *  |                                |  * *
            III  * |       IV               III     | *    IV
                 * |                                | *
                 * |                                | *
```

Zauważ jeszcze jedną elegancką cechę: jeśli punkt $(x, y)$ leży na hiperboli, to punkt $(-x, -y)$ też na niej leży, ponieważ iloczyn $(-x) \cdot (-y)$ daje z powrotem $x \cdot y$, czyli $a$. Oznacza to, że każda hiperbola $f(x) = \frac{a}{x}$ jest **środkowo symetryczna względem początku układu $(0, 0)$** – każdemu jej punktowi odpowiada drugi punkt leżący dokładnie po przeciwnej stronie zera, w tej samej odległości.

## Słynna pułapka: czy hiperbola jest malejąca w całej dziedzinie?

To jedna z najczęstszych pułapek na sprawdzianach i egzaminach. Spójrz na wykres $f(x) = \frac{1}{x}$ (dla $a > 0$):

- Gdy wędrujesz po lewej gałęzi w przedziale $(-\infty, 0)$ od lewej do prawej, wykres opada w dół – funkcja jest **malejąca w przedziale $(-\infty, 0)$**.
- Gdy wędrujesz po prawej gałęzi w przedziale $(0, +\infty)$ od lewej do prawej, wykres też opada w dół – funkcja jest **malejąca w przedziale $(0, +\infty)$**.

Kusi, żeby połączyć te dwa zdania w jedno i powiedzieć: „funkcja $f(x) = \frac{1}{x}$ jest malejąca w całej swojej dziedzinie”. **Stop! Sprawdźmy to na dwóch konkretnych liczbach!**

Weźmy $x_1 = -1$ oraz $x_2 = 1$. Oczywiście $x_1 < x_2$, bo $-1 < 1$. Gdyby funkcja była malejąca w całej dziedzinie, musiałoby zachodzić $f(-1) > f(1)$. Obliczamy wartości:

$$
f(-1) = \frac{1}{-1} = -1 \qquad \text{oraz} \qquad f(1) = \frac{1}{1} = 1
$$

Tymczasem $-1 < 1$, czyli $f(-1) < f(1)$! Przy przeskoku przez asymptotę $x = 0$ z lewej gałęzi na prawą wartość funkcji **wzrosła** z $-1$ do $+1$.

```callout
kind: uwaga
title: Monotoniczność hiperboli – zapisuj zawsze przedziałami!
text: 'Dla $a > 0$ funkcja $f(x) = \frac{a}{x}$ jest **malejąca w przedziale $(-\infty, 0)$ oraz malejąca w przedziale $(0, +\infty)$** (nigdy nie pisz ze znakiem sumy $\cup$ ani „w całej dziedzinie”!). Analogicznie dla $a < 0$ funkcja jest **rosnąca w przedziale $(-\infty, 0)$ oraz rosnąca w przedziale $(0, +\infty)$**.'
```

## Odwrotna proporcjonalność w fizyce, technice i codzienności

Wzór $y = \frac{a}{x}$ pojawia się nieustannie w naukach przyrodniczych, ponieważ wiele praw natury mówi o zachowaniu pewnego stałego iloczynu:

| Dziedzina | Zależność | Stały iloczyn | Interpretacja „na chłopski rozum” |
|---|---|---|---|
| Ruch jednostajny | $t = \frac{s}{v}$ | $v \cdot t = s$ | Dwa razy szybsza jazda skraca czas podróży o połowę. |
| Prawo Boyle'a–Mariotte'a (gazy, stała masa i stała temperatura $T$) | $p = \frac{\text{stała}}{V}$ | $p \cdot V = \text{stała}$ | Gdy zatkasz strzykawkę i ściśniesz powietrze do połowy objętości, ciśnienie wzrośnie dwukrotnie. |
| Prawo Ohma (stałe napięcie $U$) | $I = \frac{U}{R}$ | $I \cdot R = U$ | Dwukrotnie większy opór opornika zmniejsza natężenie prądu o połowę. |
| Wspólna praca (ta sama wydajność) | $t = \frac{W}{n}$ | $n \cdot t = W$ | Dwa razy więcej identycznych pomp opróżni basen dwa razy szybciej. |
| Prostokąt o stałym polu $P$ | $b = \frac{P}{a}$ | $a \cdot b = P$ | Aby zachować pole działki przy dwukrotnym wydłużeniu jednego boku, drugi trzeba skrócić o połowę. |

## Jak rozwiązywać zadania z odwrotnej proporcjonalności?

Wielu uczniów próbuje rozwiązywać zadania o pompach, pracownikach czy prędkości za pomocą „proporcji na krzyż” – i wpada w pułapkę, bo proporcja na krzyż działa dla proporcjonalności **prostej**, nie odwrotnej! Zamiast zgadywać, korzystaj z niezawodnej metody **stałego iloczynu**.

```derivation
title: 'Przykład – Metoda stałego iloczynu'
intro: 'Dane: sześć identycznych pomp opróżnia zbiornik w $10\text{ godzin}$. Szukane: czas, w jakim opróżnią go $4$ takie same pompy.'
task: 'n \cdot t = a'
idea: 'Gdy liczba pomp **maleje** (z $6$ do $4$), czas musi **wzrosnąć** – jedno maleje, drugie rośnie. To odwrotna proporcjonalność: iloczyn liczby pomp $n$ i czasu $t$ jest stały, bo to łączna praca potrzebna do opróżnienia zbiornika. Liczymy ten iloczyn z danych, a potem dzielimy go przez nową liczbę pomp.'
steps:
  - eq: 'n \cdot t = a'
    op: 'Podstawiamy dane początkowe: $n_1 = 6$ pomp oraz $t_1 = 10\text{ h}$'
    why: 'Iloczyn liczby pomp i czasu to łączna praca liczona w „pompo-godzinach”: tyle godzin pracowałaby nad zbiornikiem jedna pompa.'
  - eq: 'a = 6 \cdot 10 = 60\text{ pompo-godzin}'
    note: 'Tyle łącznie pracy wymaga zbiornik – jedna pompa pracowałaby nad nim sama $60\text{ godzin}$.'
    op: 'Zapisujemy ten sam iloczyn dla $n_2 = 4$ pomp'
    why: 'Zbiornik jest ten sam, więc i łączna praca ta sama: iloczyn nowej liczby pomp i nowego czasu $t_2$ też musi być równy $60$.'
  - eq: '4 \cdot t_2 = 60'
    op: 'Dzielimy obie strony równania przez $4$'
    why: 'Pracę $60$ pompo-godzin dzielą między siebie po równo cztery pompy – każda pracuje czwartą część tego czasu.'
final: 't_2 = \frac{60}{4} = 15\text{ h}'
result: 'Cztery identyczne pompy opróżnią zbiornik w **$15\text{ godzin}$**. Weryfikacja sensu: zostały $\frac{2}{3}$ pomp, więc czas wydłużył się $\frac{3}{2}$ raza (z $10\text{ h}$ do $15\text{ h}$). Metoda stałego iloczynu chroni przed pomyłką „proporcji na krzyż”.'
```

```callout
kind: ciekawostka
title: Czy odwrotna proporcjonalność w pracy zespołowej działa bez granic?
text: 'Jeśli $1$ murarz stawia mur w $10\text{ dni}$, to $10$ murarzy może go postawić w $1\text{ dzień}$. Ale czy $10\,000$ murarzy postawi ten sam mur w $86\text{ sekund}$? Nie – przeszkadzaliby sobie na placu budowy! Podobnie w samochodzie nie da się zwiększać prędkości w nieskończoność. Matematyczny wzór $y = \frac{a}{x}$ opisuje zjawisko dobrze tylko w rozsądnym przedziale argumentów.'
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Wyznaczanie wzoru hiperboli i jej własności'
prompt: 'Wykres funkcji $f(x) = \frac{a}{x}$ przechodzi przez punkt $A = (-4, 3)$. Wyznacz współczynnik $a$, podaj ćwiartki układu współrzędnych, w których leży wykres, oraz oblicz $f(6)$.'
hint: 'Dla każdego punktu $(x, y)$ na hiperboli zachodzi $a = x \cdot y$. Znak liczby $a$ od razu zdradza ćwiartki.'
idea: 'Punkt leży na wykresie $y = \frac{a}{x}$, gdy jego współrzędne spełniają ten wzór. Po pomnożeniu obu stron przez $x$ dostajemy $x \cdot y = a$: iloczyn współrzędnych każdego punktu hiperboli to ta sama liczba $a$.'
parts:
  - label: 'Współczynnik $a$'
    steps:
      - eq: 'a = x \cdot y'
        op: 'Podstawiamy współrzędne punktu $A = (-4, 3)$'
        why: 'Punkt $A$ leży na wykresie, więc $x = -4$ i $y = 3$ spełniają równanie hiperboli.'
    final: 'a = (-4) \cdot 3 = -12'
  - label: 'Ćwiartki'
    steps:
      - eq: 'x \cdot y = -12 < 0'
        op: 'Iloczyn ujemny – współrzędne mają przeciwne znaki'
        why: 'Iloczyn dwóch liczb jest ujemny tylko wtedy, gdy jedna jest dodatnia, a druga ujemna. Punkty z $x < 0$ i $y > 0$ leżą w II ćwiartce, a z $x > 0$ i $y < 0$ – w IV.'
    final: '\text{II i IV ćwiartka}'
  - label: 'Wartość $f(6)$'
    steps:
      - eq: 'f(x) = \frac{-12}{x}'
        op: 'Podstawiamy argument $x = 6$'
    final: 'f(6) = \frac{-12}{6} = -2'
```

```reveal
title: 'Zadanie 2: Prawo Boyle''a–Mariotte''a w laboratorium'
prompt: 'Powietrze zamknięte w szczelnym cylindrze z tłokiem zajmuje objętość $V_1 = 6\text{ dm}^3$ pod ciśnieniem $p_1 = 100\text{ kPa}$. Jakie będzie ciśnienie $p_2$, jeśli w stałej temperaturze ściśniemy powietrze do objętości $V_2 = 2{,}5\text{ dm}^3$?'
hint: 'W przemianie izotermicznej (czyli zachodzącej w stałej temperaturze) iloczyn ciśnienia i objętości gazu jest stały: $p_1 \cdot V_1 = p_2 \cdot V_2$.'
idea: 'W stałej temperaturze ciśnienie i objętość gazu są odwrotnie proporcjonalne – ich iloczyn jest stały, jak liczba pomp razy czas. Ile razy zmniejszymy objętość, tyle razy wzrośnie ciśnienie. Liczymy iloczyn z danych początkowych i dzielimy go przez nową objętość.'
steps:
  - eq: 'p_1 \cdot V_1 = p_2 \cdot V_2'
    op: 'Podstawiamy dane z jednostkami: $p_1 = 100\text{ kPa}$, $V_1 = 6\text{ dm}^3$ oraz $V_2 = 2{,}5\text{ dm}^3$'
    why: 'W stałej temperaturze iloczyn ciśnienia $p$ (w $\text{kPa}$) i objętości $V$ (w $\text{dm}^3$) gazu się nie zmienia – przed ściśnięciem i po nim jest taki sam.'
  - eq: '100\text{ kPa} \cdot 6\text{ dm}^3 = p_2 \cdot 2{,}5\text{ dm}^3'
    op: 'Mnożymy po lewej stronie: $100 \cdot 6 = 600$'
  - eq: 'p_2 \cdot 2{,}5\text{ dm}^3 = 600\text{ kPa}\cdot\text{dm}^3'
    op: 'Dzielimy obie strony przez $2{,}5\text{ dm}^3$'
    why: 'Jednostki $\text{dm}^3$ w liczniku i mianowniku skracają się – zostają kilopaskale, jednostka ciśnienia.'
  - eq: 'p_2 = \frac{600}{2{,}5}\text{ kPa}'
    op: 'Rozszerzamy ułamek przez $10$'
    why: 'Pomnożenie licznika i mianownika przez tę samą liczbę nie zmienia ułamka, a usuwa przecinek: $\frac{600}{2{,}5} = \frac{6000}{25}$.'
  - eq: 'p_2 = \frac{6000}{25}\text{ kPa}'
    op: 'Dzielimy: $6000 : 25$'
    why: '$25$ mieści się w $100$ cztery razy, a $6000$ to $60$ setek – więc $60 \cdot 4 = 240$.'
final: 'p_2 = 240\text{ kPa}'
result: 'Po ściśnięciu powietrza do objętości $2{,}5\text{ dm}^3$ ciśnienie wzrośnie do **$240\text{ kPa}$**. Objętość zmalała $6 : 2{,}5 = 2{,}4$ raza – i ciśnienie wzrosło $2{,}4$ raza.'
```

```reveal
title: 'Zadanie 3: Uważne czytanie – dodatkowi pracownicy'
prompt: 'Ekipa $5$ malarzy maluje halę sportową w $12\text{ dni}$. Ilu **dodatkowych** malarzy o takiej samej wydajności trzeba zatrudnić, aby pomalować tę halę w $10\text{ dni}$?'
hint: 'Najpierw oblicz łączną liczbę malarzy potrzebnych na $10\text{ dni}$ ze stałego iloczynu, a dopiero potem odejmij $5$ obecnych pracowników.'
idea: 'Liczba malarzy i czas pracy są odwrotnie proporcjonalne: iloczyn $n \cdot t$ to cała praca potrzebna do pomalowania hali, liczona w osobodniach. Z niego liczymy, ilu malarzy potrzeba na $10$ dni – a pytanie dotyczy tylko **dodatkowych**.'
steps:
  - text: 'Liczba malarzy $n$ i czas pracy $t$ są odwrotnie proporcjonalne ($n \cdot t = a$):'
    eq: 'a = 5 \cdot 12 = 60\text{ osobodni}'
    op: 'Zapisujemy ten sam iloczyn dla nowego czasu $t_2 = 10\text{ dni}$'
    why: 'Ta sama hala wymaga łącznie $60\text{ osobodni}$ pracy niezależnie od wielkości ekipy – jeden malarz pracowałby nad nią $60$ dni.'
  - eq: 'n_2 \cdot 10 = 60'
    op: 'Dzielimy obie strony przez $10$'
    why: '$60$ osobodni rozłożone równo na $10$ dni to $6$ osób pracujących każdego dnia.'
  - eq: 'n_2 = \frac{60}{10} = 6'
    op: 'Odejmujemy $5$ malarzy, którzy już pracują w ekipie'
    why: 'Pytanie dotyczy liczby **dodatkowych** malarzy, a nie całego zespołu – to najczęstsza pułapka w zadaniach tekstowych!'
final: '\Delta n = 6 - 5 = 1'
result: 'Aby pomalować halę w $10\text{ dni}$, należy zatrudnić **$1$ dodatkowego malarza**.'
```

## Dopasuj pojęcie do własności

```match
title: Hiperbola i proporcjonalność – połącz pary
pairs:
  - { left: 'odwrotna proporcjonalność $y = \frac{a}{x}$', right: 'stały iloczyn $x \cdot y = a$ dla każdej pary niezerowych wartości' }
  - { left: 'proporcjonalność prosta $y = ax$', right: 'stały iloraz $\frac{y}{x} = a$; wykres to prosta przez $(0, 0)$' }
  - { left: 'hiperbola $f(x) = \frac{-6}{x}$', right: 'gałęzie w II i IV ćwiartce; rosnąca przedziałami' }
  - { left: 'prosta $x = 0$ (oś $OY$)', right: 'asymptota pionowa każdej funkcji $f(x) = \frac{a}{x}$' }
  - { left: 'punkt $(0, 0)$', right: 'środek symetrii wykresu hiperboli $f(x) = \frac{a}{x}$' }
```

## Sprawdź się

```quiz
title: Sprawdź się – odwrotna proporcjonalność i hiperbola
questions:
  - question: 'Które z poniższych zdań o funkcji $f(x) = \frac{4}{x}$ jest **prawdziwe**?'
    options:
      - text: 'Funkcja jest malejąca w przedziale $(-\infty, 0)$ i malejąca w przedziale $(0, +\infty)$, ale nie jest malejąca w całej swojej dziedzinie.'
        correct: true
      - text: 'Funkcja jest malejąca w całej swojej dziedzinie $\mathbb{R} \setminus \{0\}$.'
        feedback: 'To klasyczna pułapka! Dla $-1 < 1$ mamy $f(-1) = -4$ oraz $f(1) = 4$, więc $f(-1) < f(1)$ – warunek funkcji malejącej nie zachodzi.'
      - text: 'Funkcja ma jedno miejsce zerowe w punkcie $x = 0$.'
        feedback: 'Liczba $0$ nie należy do dziedziny, a ułamek $\frac{4}{x}$ nigdy nie przyjmuje wartości $0$.'
      - text: 'Wykres funkcji leży w II i IV ćwiartce.'
        feedback: 'Współczynnik $a = 4$ jest dodatni, więc $x$ i $y$ mają ten sam znak – wykres leży w I i III ćwiartce.'
    explanation: 'Monotoniczność hiperboli $f(x) = \frac{a}{x}$ określamy zawsze osobno w każdym z dwóch przedziałów dziedziny: $(-\infty, 0)$ oraz $(0, +\infty)$.'
  - question: 'Wykres funkcji $f(x) = \frac{a}{x}$ przechodzi przez punkt $P = (2, -5)$. W których ćwiartkach układu współrzędnych leży ten wykres?'
    options:
      - text: 'w II i IV ćwiartce'
        correct: true
      - text: 'w I i III ćwiartce'
        feedback: 'Sprawdź znak współczynnika: iloczyn $2 \cdot (-5)$ daje $a = -10 < 0$. Dla ujemnego $a$ gałęzie leżą w ćwiartkach o przeciwnych znakach współrzędnych.'
      - text: 'tylko w IV ćwiartce'
        feedback: 'Każda hiperbola $f(x) = \frac{a}{x}$ ($a \neq 0$) określona na $\mathbb{R} \setminus \{0\}$ składa się z dwóch symetrycznych gałęzi w dwóch przeciwległych ćwiartkach.'
      - text: 'w I i IV ćwiartce'
        feedback: 'W I ćwiartce iloczyn $x \cdot y$ jest dodatni, a w IV ujemny – nie mogą jednocześnie spełniać warunku $x \cdot y = -10$.'
    explanation: |
      Obliczamy współczynnik proporcjonalności ze stałego iloczynu:

      $$
      a = 2 \cdot (-5) = -10
      $$

      Ponieważ $a < 0$, gałęzie hiperboli leżą w II i IV ćwiartce układu współrzędnych.
  - question: 'Z jaką średnią prędkością musi jechać pociąg, aby pokonać trasę długości $360\text{ km}$ w czasie $2\text{ godziny i } 15\text{ minut}$?'
    options:
      - text: '$160\text{ km/h}$'
        correct: true
      - text: '$167\text{ km/h}$'
        feedback: 'Uważaj przy zamianie minut na godziny! $15\text{ minut}$ to $\frac{15}{60} = 0{,}25\text{ godziny}$, a nie $0{,}15\text{ godziny}$.'
      - text: '$144\text{ km/h}$'
        feedback: 'Sprawdź dzielenie przez ułamek: czas to $\frac{9}{4}\text{ h}$, więc mnożymy $360 \cdot \frac{4}{9}$, co daje $160\text{ km/h}$.'
      - text: '$180\text{ km/h}$'
        feedback: 'Z prędkością $180\text{ km/h}$ pociąg przejechałby $360\text{ km}$ w równe $2\text{ godziny}$.'
    explanation: |
      Zamieniamy $2\text{ godziny i } 15\text{ minut}$ na ułamek godziny ($15\text{ min} = \frac{1}{4}\text{ h}$):

      $$
      t = 2\frac{1}{4}\text{ h} = \frac{9}{4}\text{ h}
      $$

      Korzystamy ze wzoru na średnią prędkość $v = \frac{s}{t}$:

      $$
      v = \frac{360\text{ km}}{\frac{9}{4}\text{ h}}
      $$

      $$
      v = 360 \cdot \frac{4}{9}\text{ km/h} = 160\text{ km/h}
      $$
  - question: 'Dodatnie wielkości $x$ i $y$ są odwrotnie proporcjonalne. Jeżeli wielkość $x$ wzrośnie czterokrotnie, to wielkość $y$:'
    options:
      - text: 'zmaleje czterokrotnie (stanie się $4$ razy mniejsza).'
        correct: true
      - text: 'wzrośnie czterokrotnie.'
        feedback: 'Tak zachowuje się proporcjonalność prosta ($y = ax$), a nie odwrotna.'
      - text: 'zmaleje o $4$.'
        feedback: 'W odwrotnej proporcjonalności wielkości zmieniają się przez mnożenie i dzielenie (ile razy), a nie przez dodawanie i odejmowanie.'
      - text: 'zmaleje dwukrotnie.'
        feedback: 'Aby iloczyn $x \cdot y$ pozostał bez zmian, pomnożenie $x$ przez $4$ musi zostać zrównoważone podzieleniem $y$ dokładnie przez $4$.'
    explanation: 'Skoro $(4x) \cdot y_{\text{nowe}} = x \cdot y$, to $y_{\text{nowe}} = \frac{y}{4}$.'
```

## Podsumowanie

- **Odwrotna proporcjonalność** $f(x) = \frac{a}{x}$ ($a \neq 0$) oznacza, że dla każdej pary argumentu i wartości iloczyn $x \cdot y = a$ jest stały: gdy $x$ rośnie $k$-krotnie, $y$ maleje $k$-krotnie.
- Dziedziną i zbiorem wartości hiperboli jest zbiór $\mathbb{R} \setminus \{0\}$. Prosta $x = 0$ (oś $OY$) jest asymptotą pionową, a prosta $y = 0$ (oś $OX$) – asymptotą poziomą.
- Dla $a > 0$ gałęzie hiperboli leżą w **I i III ćwiartce**, a funkcja jest malejąca osobno w $(-\infty, 0)$ i osobno w $(0, +\infty)$. Dla $a < 0$ gałęzie leżą w **II i IV ćwiartce**, a funkcja jest rosnąca osobno w obu tych przedziałach.
- Nigdy nie pisz, że hiperbola jest monotoniczna „w całej dziedzinie” – przeskok przez asymptotę $x = 0$ odwraca nierówność między wartościami funkcji!
- W zadaniach praktycznych (czas i prędkość, prawo Boyle'a–Mariotte'a, prawo Ohma, wspólna praca) zamiast zgadywać proporcję, wyznaczaj stały iloczyn $a = x_1 \cdot y_1 = x_2 \cdot y_2$.
