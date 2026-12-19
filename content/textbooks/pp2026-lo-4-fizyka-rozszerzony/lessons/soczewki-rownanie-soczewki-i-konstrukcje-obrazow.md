---
title: 'Soczewki cienkie: zdolność skupiająca, konstrukcje obrazów i równanie soczewki'
requirements: ["X.15", "X.16", "X.18.f"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz jakościowo zależność ogniskowej soczewki od krzywizny jej powierzchni i względnego współczynnika załamania względem otoczenia,
  - skonstruujesz obrazy tworzone przez soczewkę skupiającą i rozpraszającą przy użyciu trzech promieni charakterystycznych,
  - zastosujesz równanie soczewki cienkiej z żelazną konwencją znaków oraz wzór na powiększenie liniowe w zadaniach dwurozwiązaniowych,
  - zaplanujesz badanie zależności y(x) na ławie optycznej i wyznaczysz ogniskową soczewki z linearyzacji wykresu 1/y od 1/x.
keywords:
  - soczewka cienka
  - soczewka skupiająca
  - soczewka rozpraszająca
  - ogniskowa
  - zdolność skupiająca
  - dioptria
  - promienie charakterystyczne
  - równanie soczewki
  - powiększenie liniowe
  - obraz rzeczywisty i pozorny
---

## Jak ta sama szklana lupa potrafi rozpalić ogień, wyświetlić film na ścianie i powiększyć drobny druk – i dlaczego słabnie pod wodą?

Weź do ręki zwykłą szklaną lupę. Gdy skierujesz ją w słoneczny dzień na kartkę papieru, skupia równoległe promienie Słońca w jeden palący punkt. Jeśli ustawisz ją przed świecącą żarówką, rzuci na przeciwległą ścianę wielki, **odwrócony** obraz żarnika. A gdy przyłożysz ją blisko kartki książki, zobaczysz litery powiększone, ale **proste** – i żadnym ekranem nie zdołasz tego obrazu „złapać”! Co więcej, gdyby tę samą szklaną lupę zanurzyć w akwarium z wodą, jej ogniskowa nagle wydłużyłaby się niemal czterokrotnie, a w gęstej cieczy optycznej lupa zaczęłaby wręcz **rozpraszać** światło!

W tej lekcji opanujesz model **soczewki cienkiej** od podstaw fizycznych po mistrzowską sprawność rachunkową. Zrozumiesz, od czego naprawdę zależy ogniskowa i zdolność skupiająca, poznasz wszystkie sześć przypadków konstrukcji obrazów, wyprowadzisz z podobieństwa trójkątów równanie soczewki cienkiej i nauczysz się bezbłędnej konwencji znaków – a także dowiesz się, jak zamienić hiperbolę $y(x)$ w prostą na ławie optycznej.

```recap
title: Zanim zaczniesz – przypomnij sobie soczewki, prawo Snelliusa i podobieństwo trójkątów
prompt: Jeśli chcesz odświeżyć kształt soczewek ze szkoły podstawowej, prawo załamania światła lub własności trójkątów podobnych, otwórz odpowiednią kartę.
tabs:
  - label: Soczewki skupiające i rozpraszające
    text: 'W powietrzu soczewka grubsza w środku niż na brzegach (wypukła) skupia wiązkę równoległą w ognisku rzeczywistym $F$, a soczewka cieńsza w środku niż na brzegach (wklęsła) rozprasza ją tak, jakby wychodziła z ogniska pozornego.'
    link: /lekcja/pp2025-sp-8-fizyka/soczewki
    linkLabel: Otwórz lekcję o soczewkach ze szkoły podstawowej
  - label: Wady wzroku i okulary
    text: 'Soczewki skupiające ($Z > 0$) korygują dalekowzroczność, a soczewki rozpraszające ($Z < 0$) korygują krótkowzroczność, przesuwając ostry obraz z powrotem na siatkówkę oka.'
    link: /lekcja/pp2025-sp-8-fizyka/wady-wzroku
    linkLabel: Otwórz lekcję o wadach wzroku
  - label: Prawo załamania Snelliusa
    text: 'Na każdej granicy ośrodków zachodzi $n_1 \sin\alpha = n_2 \sin\beta$. Im większa różnica współczynników załamania $n_1$ i $n_2$, tym silniejsze ugięcie promienia światła.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/odbicie-zalamanie-swiatlowod-i-zjawiska-optyczne
    linkLabel: Otwórz lekcję o prawie Snelliusa
  - label: Trójkąty podobne
    text: 'Trójkąty prostokątne o tych samych kątach ostrych są podobne, więc stosunki długości ich odpowiadających sobie boków są równe. Na podstawie tej własności wyprowadzimy równanie soczewki cienkiej!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: Otwórz lekcję o trójkątach podobnych
```

## Model soczewki cienkiej, czynniki wpływające na ogniskową i zdolność skupiająca

W rzeczywistości każdy promień przechodzący przez szklaną soczewkę załamuje się **dwukrotnie**: najpierw na przedniej powierzchni (wejście do szkła), a potem na tylnej powierzchni (wyjście ze szkła). Aby móc opisywać soczewki prostym i dokładnym równaniem, stosujemy w fizyce szkolnej model idealny oparty na dwóch jawnych założeniach:
1. **Soczewka cienka:** grubość soczewki w jej środku jest pomijalnie mała w porównaniu z promieniami krzywizny jej powierzchni, jej ogniskową $f$ oraz odległościami przedmiotu $x$ i obrazu $y$. Dzięki temu oba załamania zastępujemy na rysunkach jednym załamaniem na pionowej płaszczyźnie środkowej soczewki, a promień biegnący przez jej **środek optyczny $O$** przechodzi bez żadnego przesunięcia bocznego.
2. **Wiązka przyosiowa:** rozważamy promienie biegnące blisko **osi optycznej** (prostej przechodzącej przez środek optyczny prostopadle do płaszczyzny soczewki) i tworzące z nią małe kąty – wtedy wszystkie promienie równoległe do osi zbiegają się dokładnie w jednym punkcie zwanym **ogniskiem $F$**.

### Od czego zależy ogniskowa f soczewki?

Soczewkę możesz wyobrazić sobie jako zbiór mikroskopijnych pryzmatów ułożonych jeden nad drugim – im bardziej stromo pochylone są powierzchnie szkła i im większy skok współczynnika załamania na granicy szkło–otoczenie, tym silniej te „pryzmaty” odchylają promienie ku osi (lub od osi):
1. **Krzywizna powierzchni soczewki:** mniejszy promień krzywizny $R$ oznacza **bardziej wypukłą** (lub głębiej wklęsłą) powierzchnię. Promienie równoległe padają na nią pod większym kątem padania względem lokalnej normalnej, więc uginają się **silniej** – zbiegają się bliżej soczewki, czyli **ogniskowa $f$ jest KRÓTSZA** (a zdolność skupiająca większa).
2. **Względny współczynnik załamania $n_{\text{wzgl}} = \frac{n_{\text{socz}}}{n_{\text{otocz}}}$:** o sile załamania na powierzchni soczewki nie decyduje sam współczynnik $n_{\text{socz}}$ szkła, lecz jego **stosunek** do współczynnika załamania otaczającego ośrodka $n_{\text{otocz}}$!
   - **Szklana soczewka w powietrzu** ($n_{\text{socz}} = 1{,}50$, $n_{\text{otocz}} = 1{,}00$): $n_{\text{wzgl}} = 1{,}50$ – wyraźny skok prędkości światła, silne skupianie.
   - **Ta sama soczewka zanurzona w wodzie** ($n_{\text{otocz}} = 1{,}33$): $n_{\text{wzgl}} = \frac{1{,}50}{1{,}33} \approx 1{,}13$ – stosunek jest znacznie bliższy jedności! Światło załamuje się dużo słabiej, więc **ogniskowa $f$ wyraźnie ROŚNIE** (dla szkła $n = 1{,}50$ aż około $4$-krotnie!), a zdolność skupiająca spada.
   - **Soczewka w cieczy o takim samym współczynniku załamania** ($n_{\text{otocz}} = n_{\text{socz}}$, czyli $n_{\text{wzgl}} = 1$): światło w ogóle się nie załamuje – soczewka staje się optycznie niewidoczna ($f \to \infty$, $Z = 0$).
   - **Soczewka w cieczy gęstszej optycznie od niej samej** ($n_{\text{otocz}} > n_{\text{socz}}$, np. soczewka ze szkła $n = 1{,}50$ zanurzona w dwusiarczku węgla $n = 1{,}63$ albo wypukły pęcherzyk powietrza w wodzie): teraz $n_{\text{wzgl}} < 1$, więc kierunek załamania odwraca się! Soczewka dwuwypukła **zaczyna ROZPRASZAĆ**, a soczewka dwuwklęsła **zaczyna SKUPIAĆ**!

*(W dalszej części lekcji – o ile w treści zadania nie zaznaczono inaczej – rozważamy soczewki ze szkła lub tworzywa umieszczone w powietrzu, czyli przypadek $n_{\text{socz}} > n_{\text{otocz}} \approx 1{,}00$).*

```callout
kind: definicja
title: Zdolność skupiająca soczewki Z i jednostka dioptria (D)
text: |
  **Zdolność skupiająca $Z$** (nazywana także mocą optyczną soczewki) jest odwrotnością jej ogniskowej $f$:

  $$
  Z = \frac{1}{f}
  $$

  Jednostką zdolności skupiającej w układzie SI jest **dioptria** ($\text{D}$), równa odwrotności metra:

  $$
  1\ \text{D} = \frac{1}{1\ \text{m}} = 1\ \text{m}^{-1}
  $$

  **Znak zdolności skupiającej i ogniskowej:**
  - dla **soczewki skupiającej**: $f > 0$ oraz $Z > 0$ (np. okulary „plusy”: $+2{,}5\ \text{D}$ mają ogniskową $f = \frac{1}{2{,}5\ \text{m}^{-1}} = +0{,}40\ \text{m} = +40\ \text{cm}$),
  - dla **soczewki rozpraszającej**: $f < 0$ oraz $Z < 0$ (np. okulary „minusy”: $-4{,}0\ \text{D}$ mają ogniskową $f = -0{,}25\ \text{m} = -25\ \text{cm}$).

  **Uwaga rachunkowa:** obliczając $Z$ w dioptriach, **zawsze zamieniaj ogniskową $f$ na metry**!
```

Zobacz w interaktywnej scenie, jak zmiana kształtu (wypukłości) soczewki wpływa na jej ogniskową oraz jak zachowuje się wiązka równoległa w soczewce skupiającej i rozpraszającej.

```scene
experiment: 'Porównaj, gdzie biegną promienie równoległe po przejściu przez soczewkę skupiającą i rozpraszającą. Kiedy trzeba przedłużyć je wstecz?'
model: fizyka/soczewki
title: Promienie równoległe i soczewka
caption: 'Wybierz soczewkę i zmieniaj ogniskową – kształt soczewki zmieni się razem z nią. Promień załamuje się naprawdę na obu powierzchniach szkła. Na rysunku, jak w zeszycie, zaginamy go tylko raz – na środkowej linii soczewki. Przerywane linie to przedłużenia promieni.'
height: 460
params: { tryb: wiazka }
controls:
  - id: soczewka
    label: Soczewka
    type: choice
    value: skupiajaca
    options:
      - { value: skupiajaca, label: skupiająca }
      - { value: rozpraszajaca, label: rozpraszająca }
  - { id: ogniskowa, label: Ogniskowa, type: slider, min: 6, max: 14, step: 1, value: 10, unit: cm }
steps:
  - title: Soczewka skupiająca
    text: 'Promienie biegną równolegle do **osi optycznej** – prostej przez środek soczewki, prostopadłej do niej. Po przejściu przez soczewkę skupiającą zbiegają się w jednym punkcie.'
    state: { soczewka: skupiajaca, ogniskowa: 10 }
  - title: Ognisko i ogniskowa
    text: 'Ten punkt to **ognisko** F. Jego odległość od środka soczewki to **ogniskowa** f – tu 10 cm. Gdyby światło biegło z prawej strony, zbiegłoby się w drugim ognisku, tak samo daleko po lewej.'
    focus: ognisko
    state: { soczewka: skupiajaca, ogniskowa: 10 }
  - title: Bardziej wypukła – krótsza ogniskowa
    text: 'Bardziej wypukła soczewka mocniej załamuje promienie. Zbiegają się bliżej soczewki – ogniskowa jest krótsza.'
    state: { soczewka: skupiajaca, ogniskowa: 6 }
  - title: Soczewka rozpraszająca
    text: 'Soczewka wklęsła jest cieńsza w środku niż na brzegach. Promienie równoległe po przejściu przez nią **rozchodzą się**.'
    state: { soczewka: rozpraszajaca, ogniskowa: 10 }
  - title: Ognisko pozorne
    text: 'Przedłuż rozchodzące się promienie do tyłu. Przedłużenia spotykają się w punkcie przed soczewką – w **ognisku pozornym**. Samo światło tam nie biegnie. Odległość tego punktu od soczewki to ogniskowa soczewki rozpraszającej.'
    focus: przedluzenia
    state: { soczewka: rozpraszajaca, ogniskowa: 10 }
parts:
  - id: soczewka
    name: Soczewka
    text: 'Skupiająca jest grubsza w środku (wypukła), rozpraszająca – na brzegach (wklęsła).'
  - id: os
    name: Oś optyczna
    text: 'Prosta przechodząca przez środek soczewki, prostopadła do niej.'
  - id: ognisko
    name: Ogniska F
    text: 'Soczewka ma dwa ogniska, po obu stronach, w tej samej odległości od środka.'
  - id: ogniskowa
    name: Ogniskowa f
    text: 'Odległość ogniska od środka soczewki. Im bardziej wypukła soczewka, tym krótsza ogniskowa.'
  - id: srodek
    name: Środek optyczny O
    text: 'Środek soczewki. Promień, który przez niego przechodzi, nie zmienia kierunku.'
  - id: promienie
    name: Promienie
    text: 'Promienie równoległe do osi optycznej.'
  - id: przedluzenia
    name: Przedłużenia
    text: 'Przedłużenia promieni rozproszonych. Spotykają się w ognisku pozornym przed soczewką rozpraszającą.'
```

## Trzy promienie charakterystyczne i kompletna mapa konstrukcji obrazów

Aby wyznaczyć położenie i wielkość obrazu przedmiotu ustawionego prostopadle do osi optycznej (z podstawą na osi), wystarczy wyznaczyć obraz samego czubka przedmiotu. Spośród nieskończenie wielu promieni wybiegających z czubka wybieramy dwa (a trzeci traktujemy jako kontrolę poprawności!) z zestawu **trzech promieni charakterystycznych**:

1. **Promień równoległy do osi optycznej:**
   - w soczewce **skupiającej** załamuje się tak, że przechodzi przez **ognisko $F$ po drugiej stronie soczewki**,
   - w soczewce **rozpraszającej** odchyla się od osi tak, że jego **przedłużenie wstecz** przechodzi przez **ognisko pozorne $F$ po stronie przedmiotu**.
2. **Promień przechodzący przez środek optyczny $O$:**
   - w obu typach cienkich soczewek przechodzi **prosto bez zmiany kierunku**.
3. **Promień ogniskowy:**
   - w soczewce **skupiającej** przechodzi przez ognisko $F$ po stronie przedmiotu (lub jego przedłużenie przez nie przechodzi, gdy $x < f$), a po przejściu przez soczewkę biegnie **równolegle do osi optycznej**,
   - w soczewce **rozpraszającej** jest skierowany w stronę ogniska po drugiej stronie soczewki, a po przejściu przez soczewkę biegnie **równolegle do osi optycznej**.

Jeśli za soczewką przecinają się **same promienie światła**, w punkcie ich przecięcia powstaje **obraz rzeczywisty** (można go wyświetlić na ekranie lub zarejestrować na matrycy aparatu). Jeśli promienie za soczewką się rozchodzą, a przecinają się dopiero ich **przedłużenia wstecz** (po stronie przedmiotu), powstaje **obraz pozorny** – nie pojawi się na żadnym ekranie, ale oko patrzące przez soczewkę widzi go wyraźnie!

Poniższa tabela zbiera wszystkie przypadki powstawania obrazów w soczewkach cienkich:

| Typ soczewki | Położenie przedmiotu $x$ | Położenie obrazu $y$ | Cechy obrazu | Typowe zastosowanie |
| :--- | :--- | :--- | :--- | :--- |
| **Skupiająca** ($f > 0$) | $x > 2f$ | $f < y < 2f$ ($y > 0$) | rzeczywisty, odwrócony, **pomniejszony** ($p < 1$) | obiektyw aparatu fotograficznego, oko ludzkie |
| **Skupiająca** ($f > 0$) | $x = 2f$ | $y = 2f$ ($y > 0$) | rzeczywisty, odwrócony, **tej samej wielkości** ($p = 1$) | odwzorowanie $1:1$ (np. układy kopiujące) |
| **Skupiająca** ($f > 0$) | $f < x < 2f$ | $y > 2f$ ($y > 0$) | rzeczywisty, odwrócony, **powiększony** ($p > 1$) | projektor, rzutnik, obiektyw mikroskopu |
| **Skupiająca** ($f > 0$) | $x = f$ | brak obrazu ($y \to \infty$) | promienie wychodzą **równolegle** | reflektor, kolimator |
| **Skupiająca** ($f > 0$) | $0 < x < f$ | po stronie przedmiotu ($y < 0$, $|y| > x$) | **pozorny**, prosty, **powiększony** ($p > 1$) | lupa, okular mikroskopu i lunety |
| **Rozpraszająca** ($f < 0$) | dowolne $x > 0$ | między $O$ a $F$ ($y < 0$, $|y| < |f|$) | **pozorny**, prosty, **pomniejszony** ($p < 1$) | okulary dla krótkowidza, wizjer drzwiowy |

Sprawdź wszystkie sześć przypadków własnoręcznie w interaktywnej scenie konstrukcji obrazów!

```scene
experiment: 'Przesuń przedmiot przez ognisko. Po której stronie soczewki przecinają się promienie, a po której ich przedłużenia?'
model: fizyka/soczewki
title: Konstrukcja obrazu
caption: 'Przeciągaj strzałkę albo używaj suwaka. Ogniskowa soczewki: 10 cm. Obraz rysowany linią ciągłą jest rzeczywisty, przerywaną – pozorny.'
height: 460
params: { tryb: obraz, ogniskowa: 10 }
controls:
  - id: soczewka
    label: Soczewka
    type: choice
    value: skupiajaca
    options:
      - { value: skupiajaca, label: skupiająca }
      - { value: rozpraszajaca, label: rozpraszająca }
  - { id: odleglosc, label: Odległość przedmiotu, type: slider, min: 3, max: 30, step: 1, value: 25, unit: cm }
steps:
  - title: Promień równoległy do osi
    text: 'Przedmiot – strzałka – stoi 25 cm przed soczewką. Z jej czubka prowadzimy promień równoległy do osi. Za soczewką biegnie przez ognisko.'
    state: { soczewka: skupiajaca, odleglosc: 25, promienie: 1 }
  - title: Promień przez środek
    text: 'Drugi promień z czubka biegnie przez środek soczewki – prosto. Przecina pierwszy promień za soczewką.'
    state: { soczewka: skupiajaca, odleglosc: 25, promienie: 2 }
  - title: Obraz rzeczywisty
    text: 'Trzeci promień, przez ognisko przed soczewką, przecina się z nimi w tym samym miejscu. Tam powstaje obraz czubka. Obraz jest **rzeczywisty** (tworzą go same promienie), **odwrócony** i **pomniejszony**.'
    focus: obraz
    state: { soczewka: skupiajaca, odleglosc: 25, promienie: 3 }
  - title: Bliżej soczewki
    text: 'Przysuwamy przedmiot na 15 cm – między ognisko a podwójną ogniskową. Obraz odsuwa się od soczewki i rośnie: jest rzeczywisty, odwrócony i **powiększony**. Tak działa projektor.'
    state: { soczewka: skupiajaca, odleglosc: 15, promienie: 3 }
  - title: Przedmiot w ognisku
    text: 'Przedmiot stoi w ognisku. Promienie z czubka wychodzą z soczewki równolegle i nigdzie się nie przecinają – obrazu nie ma.'
    state: { soczewka: skupiajaca, odleglosc: 10, promienie: 3 }
  - title: Lupa
    text: 'Przedmiot stoi bliżej niż ognisko. Promienie za soczewką się rozchodzą, a spotykają się tylko ich przedłużenia – przed soczewką. Obraz jest **pozorny**, **prosty** i **powiększony**. Tak działa lupa.'
    state: { soczewka: skupiajaca, odleglosc: 5, promienie: 3 }
  - title: Soczewka rozpraszająca
    text: 'Soczewka rozpraszająca daje zawsze obraz pozorny, prosty i pomniejszony – bez względu na to, gdzie stoi przedmiot.'
    state: { soczewka: rozpraszajaca, odleglosc: 20, promienie: 3 }
  - title: Twoja kolej
    text: 'Ustaw soczewkę skupiającą. Znajdź położenie przedmiotu, przy którym obraz jest odwrócony i **tej samej wielkości** co przedmiot. Ile wynosi wtedy odległość przedmiotu, a ile obrazu?'
    state: { soczewka: skupiajaca, odleglosc: 28, promienie: 3 }
parts:
  - id: przedmiot
    name: Przedmiot
    text: 'Strzałka o wysokości 4 cm. Możesz ją przesuwać.'
  - id: obraz
    name: Obraz
    text: 'Linia ciągła – obraz rzeczywisty (można go zobaczyć na ekranie). Przerywana – obraz pozorny (widać go tylko przez soczewkę).'
  - id: promienie
    name: Promienie konstrukcyjne
    text: 'Równoległy do osi, przez środek soczewki i przez ognisko.'
  - id: ognisko
    name: Ogniska F
    text: 'Po obu stronach soczewki, 10 cm od jej środka.'
  - id: soczewka
    name: Soczewka
    text: 'Na rysunku promienie zaginamy na jej środkowej linii.'
```

**Sprawdź na modelu.** Ustaw przedmiot w odległości dwóch ogniskowych od soczewki skupiającej. Przesuń go w stronę ogniska i sprawdź, kiedy obraz zmieni się z rzeczywistego w pozorny.

## Wyprowadzenie równania soczewki cienkiej i żelazna konwencja znaków

Rysunek konstrukcyjny pozwala zobaczyć, jak powstaje obraz, ale w zadaniach obliczeniowych potrzebujemy ścisłego wzoru łączącego ogniskową $f$, odległość przedmiotu $x$, odległość obrazu $y$ oraz wysokości przedmiotu $h$ i obrazu $H$. Wyprowadźmy go z czystej geometrii w trzech krótkich krokach!

```recap
title: Narzędzie matematyczne – trójkąty podobne i twierdzenie Talesa
prompt: Wyprowadzenie równania soczewki cienkiej opiera się na porównaniu dwóch par trójkątów prostokątnych o równych kątach wierzchołkowych.
tabs:
  - label: Cecha podobieństwa kąt–kąt (KK)
    text: 'Dwa trójkąty prostokątne mające równe kąty wierzchołkowe (przy punkcie przecięcia dwóch prostych) są podobne. Stosunek ich wysokości równa się stosunkowi ich podstaw.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: Otwórz lekcję o trójkątach podobnych
  - label: Twierdzenie Talesa i proporcje
    text: 'Jeśli dwie pary trójkątów dają tę samą wartość stosunku wysokości $\frac{H}{h}$, możemy przyrównać do siebie odpowiednie stosunki odcinków na osi optycznej.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/twierdzenie-talesa
    linkLabel: Otwórz lekcję o twierdzeniu Talesa
```

Rozważmy soczewkę skupiającą ($f > 0$) i przedmiot o wysokości $h$ stojący w odległości $x > f$, tworzący obraz rzeczywisty o wysokości $H$ w odległości $y > 0$:
1. **Para pierwsza (promień przez środek optyczny $O$):** trójkąt utworzony przez przedmiot $h$ i odcinek $x$ oraz trójkąt utworzony przez obraz $H$ i odcinek $y$ są prostokątne i mają równe kąty wierzchołkowe przy $O$. Z ich podobieństwa dostajemy **wzór na powiększenie liniowe**:

$$
p = \frac{H}{h} = \frac{y}{x}
$$

2. **Para druga (promień równoległy do osi, przechodzący za soczewką przez ognisko $F$):** odcinek wysokości $h$ na samej płaszczyźnie soczewki tworzy z ogniskiem $F$ trójkąt prostokątny o podstawie $f$, a obraz o wysokości $H$ tworzy z tym samym ogniskiem $F$ trójkąt prostokątny o podstawie $y - f$. Ponieważ te dwa trójkąty mają równe kąty wierzchołkowe przy ognisku $F$, są podobne:

$$
\frac{H}{h} = \frac{y - f}{f}
$$

3. **Przyrównanie obu wyrażeń na $\frac{H}{h}$:**

$$
\frac{y}{x} = \frac{y - f}{f} \implies y f = x(y - f) = x y - x f
$$

Dzielimy teraz obie strony równania przez niezerowy iloczyn $x y f$ i skracamy wspólne czynniki:

$$
\frac{y f}{x y f} = \frac{x y}{x y f} - \frac{x f}{x y f} \implies \frac{1}{x} = \frac{1}{f} - \frac{1}{y}
$$

Przenosząc $-\frac{1}{y}$ na lewą stronę, otrzymujemy słynne **równanie soczewki cienkiej**:

$$
\frac{1}{f} = \frac{1}{x} + \frac{1}{y}
$$

To samo równanie opisuje **wszystkie** przypadki odwzorowania w przybliżeniu cienkiej soczewki i wiązki przyosiowej! Dla obrazu pozornego w lupie ($0 < x < f$), powstającego po stronie przedmiotu w odległości $|y|$ od soczewki, z podobieństwa trójkątów wynika $\frac{H}{h} = \frac{|y|}{x} = \frac{|y| + f}{f}$, czyli $\frac{1}{f} = \frac{1}{x} - \frac{1}{|y|}$ – przypisanie obrazowi pozornemu współrzędnej ujemnej $y = -|y| < 0$ sprowadza tę zależność dokładnie do postaci $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$. Analogicznie w soczewce rozpraszającej (z ogniskiem pozornym w odległości $|f|$) podobne trójkąty dają $\frac{H}{h} = \frac{|y|}{x} = \frac{|f| - |y|}{|f|}$, czyli $-\frac{1}{|f|} = \frac{1}{x} - \frac{1}{|y|}$, co po podstawieniu $f = -|f| < 0$ oraz $y = -|y| < 0$ ponownie daje dokładnie to samo równanie!

```callout
kind: zapamietaj
title: Żelazna konwencja znaków w równaniu soczewki cienkiej
text: |
  Równanie soczewki cienkiej oraz powiększenie liniowe mają postać:

  $$
  \frac{1}{f} = \frac{1}{x} + \frac{1}{y} = Z, \qquad p = \frac{H}{h} = \frac{|y|}{x}
  $$

  Zawsze przypisuj znak każdej wielkości zgodnie z następującą regułą:
  - **$f > 0$** (i $Z > 0$) – soczewka **skupiająca**; **$f < 0$** (i $Z < 0$) – soczewka **rozpraszająca**,
  - **$x > 0$** – przedmiot rzeczywisty ustawiony przed soczewką,
  - **$y > 0$** – obraz **rzeczywisty** (po drugiej stronie soczewki niż przedmiot, odwrócony, da się rzucić na ekran),
  - **$y < 0$** – obraz **pozorny** (po tej samej stronie soczewki co przedmiot, prosty, widoczny tylko przez soczewkę).

  **Uwaga na odległość $d$ między przedmiotem a obrazem:**
  - gdy obraz jest **rzeczywisty** ($y > 0$, po przeciwnej stronie soczewki): $d = x + y$,
  - gdy obraz jest **pozorny** ($y < 0$, po tej samej stronie soczewki): $d = \big||y| - x\big|$!
```

```recap
title: Narzędzie matematyczne – równania wymierne i linearyzacja na wykresie
prompt: Przy rozwiązywaniu równania soczewki sprowadzamy ułamki do wspólnego mianownika, a w doświadczeniu z ławą optyczną zamieniamy zależność hiperboliczną y(x) na funkcję liniową.
tabs:
  - label: Wspólny mianownik w równaniach wymiernych
    text: 'Aby wyznaczyć $y$ z równania $\frac{1}{y} = \frac{1}{f} - \frac{1}{x}$, NIE odwracamy każdego ułamka osobno (uwaga na częsty błąd: $\frac{1}{f} - \frac{1}{x} \neq \frac{1}{f - x}$!). Najpierw sprowadzamy prawą stronę do wspólnego mianownika: $\frac{1}{y} = \frac{x - f}{f x}$, i dopiero wtedy odwracamy ułamek: $y = \frac{f x}{x - f}$!'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych
  - label: Dopasowanie prostej i wyznaczanie parametrów z wykresu
    text: 'Przekształcając wzór fizyczny do postaci liniowej $Y = a X + b$, możemy dopasować jedną prostą do wielu punktów pomiarowych i odczytać szukany parametr z nachylenia $a$ lub wyrazu wolnego $b$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: Otwórz lekcję o wykresach i dopasowaniu prostej
```

### Badanie soczewki na ławie optycznej i linearyzacja wykresu

Z równania $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$ wynika, że wykres bezpośredniej zależności $y(x) = \frac{f x}{x - f}$ jest krzywą (hiperbolą), z której trudno dokładnie odczytać ogniskową $f$. Jeśli jednak przeniesiemy $\frac{1}{x}$ na drugą stronę:

$$
\frac{1}{y} = -\frac{1}{x} + \frac{1}{f}
$$

i wprowadzimy nowe współrzędne $X = \frac{1}{x}$ (w $\text{m}^{-1}$) oraz $Y = \frac{1}{y}$ (w $\text{m}^{-1}$), otrzymamy równanie **linii prostej**:

$$
Y = (-1)\cdot X + Z
$$

Jej współczynnik kierunkowy wynosi dokładnie $-1$, a **punkt przecięcia zarówno z osią pionową ($X = 0$), jak i z osią poziomą ($Y = 0$)** daje wprost zdolność skupiającą $Z = \frac{1}{f}$!

```callout
kind: doswiadczenie
title: 'Doświadczenie: Badanie zależności y(x) na ławie optycznej i wyznaczanie ogniskowej f metodą linearyzacji'
text: |
  - **Cel doświadczenia:** zbadanie zależności odległości obrazu rzeczywistego $y$ od odległości przedmiotu $x$ dla soczewki skupiającej oraz wyznaczenie jej zdolności skupiającej $Z$ i ogniskowej $f$ z wykresu liniowego $\frac{1}{y}\left(\frac{1}{x}\right)$.
  - **Układ pomiarowy:** ława optyczna z podziałką milimetrową (rozdzielczość $1\ \text{mm}$), jasne źródło światła w kształcie niesymetrycznej figury (np. podświetlana diodą LED przesłona w kształcie litery „F” lub strzałki; przy użyciu świecy zachowaj szczególną ostrożność przeciwpożarową), badana soczewka skupiająca ($f \approx 10\text{–}15\ \text{cm}$) w uchwycie, przesuwny matowy biały ekran.
  - **Zmienne:** zmienną niezależną jest odległość przedmiotu od środka soczewki $x$ (dobierana w zakresie $x > f$, np. $6\text{–}8$ ustawień od ok. $1{,}3 f$ do $4 f$); zmienną zależną jest odległość ekranu $y$, przy której obraz na ekranie ma maksymalną ostrość.
  - **Przebieg i BHP:** ustaw środki przedmiotu, soczewki i ekranu na jednej wysokości (wspólna oś optyczna) w lekko zaciemnionym pomieszczeniu. Dla każdego ustawienia $x$ przesuwaj powoli ekran w przód i w tył, aby dokładnie uchwycić ostry obraz (zwróć uwagę, że obraz litery „F” jest odwrócony góra–dół i lewo–prawo!). Zapisuj $x$ i $y$ w metrach wraz z niepewnością (ok. $2\text{–}5\ \text{mm}$, wynikającą z głębi ostrości). **BHP:** źródło LED jest bezpieczne i nie nagrzewa się; jeśli używasz świecy lub lampy żarowej, nie dotykaj gorącej obudowy i pilnuj stabilności uchwytów.
  - **Opracowanie wyników:** dla każdej pary $(x_i, y_i)$ oblicz $X_i = \frac{1}{x_i}$ oraz $Y_i = \frac{1}{y_i}$ (w $\text{m}^{-1}$), nanieś punkty z prostokątami niepewności na wykres $Y(X)$ i dopasuj prostą najlepiej przechodzącą przez punkty pomiarowe (teoretyczny współczynnik kierunkowy wynosi $-1$). Z punktów przecięcia dopasowanej prostej z osią pionową ($Y_0$) i poziomą ($X_0$) wyznacz średnią zdolność skupiającą $Z = \frac{X_0 + Y_0}{2}$ oraz ogniskową $f = \frac{1}{Z}$ – uśrednienie z całej serii pomiarów daje znacznie mniejszą niepewność niż pojedynczy pomiar!
```

## Przykłady rozwiązane krok po kroku

Przeanalizuj trzy kluczowe przykłady maturalne: obraz rzeczywisty i pozorny w tej samej soczewce skupiającej, rolę dwóch minusów w soczewce rozpraszającej oraz słynne zadanie z **dwoma rozwiązaniami** dla zadanego powiększenia!

```derivation
prediction:
  question: 'Przedmiot przesuwasz z daleka w stronę soczewki skupiającej. Która wielkość przechodzi przez zero, gdy mijasz ognisko?'
  choices:
    - label: 'Odległość obrazu $y$'
      spoken: 'Odległość obrazu, igrek'
      correct: false
      feedback: 'Tuż przed ogniskiem promienie przecinają się bardzo daleko od soczewki. Zostaw w równaniu odwrotność, zanim zaczniesz dzielić.'
    - label: 'Odwrotność odległości obrazu $1/y$'
      spoken: 'Odwrotność odległości obrazu, jeden przez igrek'
      correct: true
      feedback: 'Zapisz $1/y=1/f-1/x$. Dla $x=f$ promienie wychodzą równolegle, a po przekroczeniu ogniska znak $1/y$ wskazuje obraz pozorny.'
  figure:
    model: fizyka/odwrotnosc-obrazu
    alt: 'Obraz i odwrotność jego odległości przy przesuwaniu przedmiotu przez ognisko soczewki.'
title: 'Przykład 1: Obraz rzeczywisty i pozorny w soczewce skupiającej o zdolności Z = +5,0 D'
intro: 'Cienka soczewka skupiająca ma zdolność skupiającą $Z = +5{,}0\ \text{D}$. Przed soczewką ustawiono prostopadle do osi optycznej przedmiot o wysokości $h = 4{,}0\ \text{cm}$ kolejno w dwóch odległościach: a) $x_1 = 30\ \text{cm}$, b) $x_2 = 12\ \text{cm}$. W obu przypadkach oblicz położenie obrazu $y$, powiększenie liniowe $p$, wysokość obrazu $H$ oraz wymień trzy cechy powstałego obrazu.'
idea: 'Najpierw przeliczamy zdolność skupiającą $Z$ na ogniskową $f$ w metrach i centymetrach, a następnie w każdym podpunkcie wyznaczamy $y$ z równania soczewki cienkiej (pilnując znaków!), powiększenie $p = \frac{|y|}{x}$ i wysokość $H = p h$.'
parts:
  - label: 'a) Przedmiot w odległości x₁ = 30 cm'
    task: 'y_1,\ p_1,\ H_1 = \;?'
    steps:
      - text: 'Wyznaczamy ogniskową soczewki z definicji zdolności skupiającej $Z = \frac{1}{f}$:'
        eq: 'f = \frac{1}{Z} = \frac{1}{+5{,}0\ \text{m}^{-1}} = +0{,}20\ \text{m} = +20\ \text{cm}'
        op: 'Przekształcamy równanie soczewki cienkiej $\frac{1}{f} = \frac{1}{x_1} + \frac{1}{y_1}$ na literach i podstawiamy dane'
        why: 'Ponieważ $f < x_1 < 2f$ ($20\ \text{cm} < 30\ \text{cm} < 40\ \text{cm}$), spodziewamy się obrazu rzeczywistego ($y_1 > 0$) i powiększonego.'
      - eq: '\frac{1}{y_1} = \frac{1}{f} - \frac{1}{x_1} = \frac{1}{20\ \text{cm}} - \frac{1}{30\ \text{cm}}'
        op: 'Sprowadzamy ułamki do wspólnego mianownika $60\ \text{cm}$ i odejmujemy liczniki'
        why: 'Nigdy nie odwracamy pojedynczych ułamków przed sprowadzeniem różnicy do wspólnego mianownika.'
      - eq: '\frac{1}{y_1} = \frac{3 - 2}{60\ \text{cm}} = \frac{1}{60\ \text{cm}} \implies y_1 = +60\ \text{cm}'
        op: 'Obliczamy powiększenie $p_1 = \frac{|y_1|}{x_1}$ oraz wysokość obrazu $H_1 = p_1 \cdot h$'
        why: 'Znak dodatni $y_1 = +60\ \text{cm}$ potwierdza, że obraz jest rzeczywisty (po drugiej stronie soczewki) i odwrócony; iloraz centymetrów daje bezwymiarowe $p_1$.'
      - eq: 'p_1 = \frac{60\ \text{cm}}{30\ \text{cm}} = 2{,}0, \qquad H_1 = 2{,}0 \cdot 4{,}0\ \text{cm} = 8{,}0\ \text{cm}'
        op: 'Zestawiamy wyniki liczbowe i trzy cechy obrazu'
        why: 'Dla $x_1 \in (f; 2f)$ obraz leży dalej niż $2f$ ($60\ \text{cm} > 40\ \text{cm}$), więc zgodnie z konstrukcją jest powiększony ($p_1 > 1$).'
    final: '\begin{gathered} y_1 = +60\ \text{cm}, \quad p_1 = 2{,}0, \quad H_1 = 8{,}0\ \text{cm} \\ (\text{obraz rzeczywisty, odwrócony, powiększony}) \end{gathered}'
  - label: 'b) Przedmiot w odległości x₂ = 12 cm'
    task: 'y_2,\ p_2,\ H_2 = \;?'
    steps:
      - text: 'Teraz przedmiot stoi bliżej niż ognisko ($x_2 = 12\ \text{cm} < f = 20\ \text{cm}$) – soczewka działa jak lupa! Podstawiamy dane do przekształconego równania soczewki:'
        eq: '\frac{1}{y_2} = \frac{1}{f} - \frac{1}{x_2} = \frac{1}{20\ \text{cm}} - \frac{1}{12\ \text{cm}}'
        op: 'Sprowadzamy prawą stronę do wspólnego mianownika $60\ \text{cm}$'
        why: 'Ułamek $\frac{1}{12}$ jest większy niż $\frac{1}{20}$, więc różnica będzie ujemna.'
      - eq: '\frac{1}{y_2} = \frac{3 - 5}{60\ \text{cm}} = -\frac{2}{60\ \text{cm}} = -\frac{1}{30\ \text{cm}}'
        op: 'Odwracamy ułamek, a następnie obliczamy $p_2 = \frac{|y_2|}{x_2}$ oraz $H_2 = p_2 \cdot h$'
        why: 'Znak minus przy $y_2 = -30\ \text{cm}$ oznacza obraz **pozorny** (po tej samej stronie co przedmiot, $30\ \text{cm}$ przed soczewką) i prosty; w powiększeniu stoi wartość bezwzględna $|y_2|$.'
      - eq: '\begin{gathered} y_2 = -30\ \text{cm}, \qquad p_2 = \frac{|-30\ \text{cm}|}{12\ \text{cm}} = 2{,}5, \\ H_2 = 2{,}5 \cdot 4{,}0\ \text{cm} = 10\ \text{cm} \end{gathered}'
        op: 'Zestawiamy wyniki końcowe i cechy obrazu w lupie'
        why: 'Obraz pozorny w lupie znajduje się dalej od soczewki niż sam przedmiot ($|y_2| = 30\ \text{cm} > x_2 = 12\ \text{cm}$), dlatego jest powiększony.'
    final: '\begin{gathered} y_2 = -30\ \text{cm}, \quad p_2 = 2{,}5, \quad H_2 = 10\ \text{cm} \\ (\text{obraz pozorny, prosty, powiększony}) \end{gathered}'
result: 'Dla $x_1 = 30\ \text{cm}$ soczewka tworzy obraz rzeczywisty, odwrócony i dwukrotnie powiększony ($H_1 = 8{,}0\ \text{cm}$) w odległości $60\ \text{cm}$ po drugiej stronie. Dla $x_2 = 12\ \text{cm}$ powstaje obraz pozorny, prosty i $2{,}5$-krotnie powiększony ($H_2 = 10\ \text{cm}$) w odległości $30\ \text{cm}$ po tej samej stronie co przedmiot.'
```

```derivation
title: 'Przykład 2: Obraz w soczewce rozpraszającej o ogniskowej f = −25 cm – rola obu minusów'
intro: 'Przed cienką soczewką rozpraszającą o ogniskowej $f = -25\ \text{cm}$ ustawiono przedmiot o wysokości $h = 6{,}0\ \text{cm}$ w odległości $x = 50\ \text{cm}$. Oblicz zdolność skupiającą $Z$ tej soczewki, położenie obrazu $y$, powiększenie liniowe $p$ oraz wysokość obrazu $H$. Wyjaśnij fizyczne znaczenie każdego znaku minus w rozwiązaniu.'
task: 'Z,\ y,\ p,\ H = \;?'
idea: 'Dla soczewki rozpraszającej wstawiamy do równania ujemną ogniskową $f = -25\ \text{cm}$. W rezultacie $\frac{1}{y}$ jest sumą dwóch liczb ujemnych, co gwarantuje $y < 0$ (obraz pozorny) dla dowolnego $x > 0$!'
steps:
  - text: 'Obliczamy zdolność skupiającą $Z = \frac{1}{f}$, zamieniając uprzednio ogniskową na metry ($f = -0{,}25\ \text{m}$):'
    eq: 'Z = \frac{1}{f} = \frac{1}{-0{,}25\ \text{m}} = -4{,}0\ \text{D}'
    op: 'Zapisujemy równanie soczewki $\frac{1}{y} = \frac{1}{f} - \frac{1}{x}$ z pamięcią o znaku minus przy $f$'
    why: 'Pierwszy minus ($f = -25\ \text{cm}$, $Z = -4{,}0\ \text{D}$) informuje o tym, że soczewka jest **rozpraszająca** (ma ognisko pozorne).'
  - eq: '\frac{1}{y} = \frac{1}{f} - \frac{1}{x} = \frac{1}{-25\ \text{cm}} - \frac{1}{50\ \text{cm}}'
    op: 'Sprowadzamy prawą stronę do wspólnego mianownika $50\ \text{cm}$ i sumujemy ujemne liczniki'
    why: 'Oba składniki są ujemne, więc ich suma jest ujemna dla każdego dodatniego $x$.'
  - eq: '\frac{1}{y} = -\frac{2}{50\ \text{cm}} - \frac{1}{50\ \text{cm}} = -\frac{3}{50\ \text{cm}}'
    op: 'Odwracamy ułamek, aby otrzymać $y$'
    why: 'Drugi minus ($y < 0$) oznacza, że obraz jest **pozorny**, prosty i leży po tej samej stronie soczewki co przedmiot (pomiędzy środkiem optycznym a ogniskiem pozornym: $|y| < |f|$).'
  - eq: 'y = -\frac{50}{3}\ \text{cm} \approx -16{,}7\ \text{cm}'
    op: 'Obliczamy powiększenie $p = \frac{|y|}{x}$ i wysokość obrazu $H = p \cdot h$, używając dokładnego ułamka $\frac{50}{3}\ \text{cm}$'
    why: 'Użycie ułamka zwykłego pozwala skrócić liczbę $50$ bez błędu zaokrąglenia.'
  - eq: '\begin{gathered} p = \frac{|-50/3\ \text{cm}|}{50\ \text{cm}} = \frac{1}{3} \approx 0{,}33, \\ H = \frac{1}{3} \cdot 6{,}0\ \text{cm} = 2{,}0\ \text{cm} \end{gathered}'
    op: 'Zapisujemy końcowy zestaw wyników'
    why: 'Powiększenie $p < 1$ potwierdza, że soczewka rozpraszająca zawsze pomniejsza obraz rzeczywistego przedmiotu.'
final: '\begin{gathered} Z = -4{,}0\ \text{D}, \quad y \approx -16{,}7\ \text{cm}, \\ p = \frac{1}{3}, \quad H = 2{,}0\ \text{cm} \end{gathered}'
result: 'Soczewka rozpraszająca o zdolności $-4{,}0\ \text{D}$ tworzy obraz pozorny, prosty i trzykrotnie pomniejszony ($H = 2{,}0\ \text{cm}$) w odległości ok. $16{,}7\ \text{cm}$ przed soczewką. Minus przy $f$ oznacza soczewkę rozpraszającą, a minus przy $y$ oznacza obraz pozorny.'
```

```derivation
title: 'Przykład 3: Klasyk maturalny – dwa położenia przedmiotu dające 3-krotne powiększenie'
intro: 'Cienka soczewka skupiająca ma ogniskową $f = +20\ \text{cm}$. W jakiej odległości $x$ od tej soczewki należy postawić przedmiot, aby uzyskać jego obraz **trzykrotnie powiększony** ($p = 3{,}0$)? Rozważ wszystkie możliwe przypadki!'
idea: 'Soczewka skupiająca potrafi tworzyć powiększony obraz na DWA sposoby: jako obraz rzeczywisty ($y > 0$, więc $y = +3x$) albo jako obraz pozorny w roli lupy ($y < 0$, więc $y = -3x$). Ponieważ we wzorze $p = \frac{|y|}{x}$ stoi wartość bezwzględna, równanie rozbija się na dwa przypadki!'
parts:
  - label: 'Przypadek 1: Obraz rzeczywisty i odwrócony (y > 0, czyli y = +3x)'
    task: 'x_1 = \;?'
    steps:
      - text: 'Dla obrazu rzeczywistego $y_1 > 0$, więc z warunku $p = \frac{|y_1|}{x_1} = 3$ otrzymujemy $y_1 = +3 x_1$. Wstawiamy $y_1 = 3 x_1$ do równania soczewki:'
        eq: '\frac{1}{f} = \frac{1}{x_1} + \frac{1}{3 x_1}'
        op: 'Sprowadzamy prawą stronę do wspólnego mianownika $3 x_1$'
        why: 'Zapisujemy $\frac{1}{x_1} = \frac{3}{3 x_1}$ i dodajemy liczniki.'
      - eq: '\frac{1}{f} = \frac{3 + 1}{3 x_1} = \frac{4}{3 x_1}'
        op: 'Mnożymy równanie przez $3 x_1 f$, wyznaczamy $x_1$ na literach i podstawiamy $f = 20\ \text{cm}$'
        why: 'Jednostką wyniku są centymetry ($\text{cm}$), a wartość $\frac{4}{3}f$ leży w przedziale $(f; 2f)$, czyli $(20\ \text{cm}; 40\ \text{cm})$.'
      - eq: 'x_1 = \frac{4}{3} f = \frac{4}{3} \cdot 20\ \text{cm} = \frac{80}{3}\ \text{cm}'
        op: 'Obliczamy przybliżenie dziesiętne oraz odpowiadające położenie obrazu $y_1 = +3 x_1$'
        why: 'Kontrola równania soczewki: $\frac{3}{80} + \frac{1}{80} = \frac{4}{80} = \frac{1}{20}\ \text{cm}^{-1} = \frac{1}{f}$.'
    final: 'x_1 \approx 26{,}7\ \text{cm} \quad (y_1 = +80\ \text{cm})'
  - label: 'Przypadek 2: Obraz pozorny i prosty – lupa (y < 0, czyli y = −3x)'
    task: 'x_2 = \;?'
    steps:
      - text: 'Dla obrazu pozornego $y_2 < 0$, więc $|y_2| = -y_2$. Z warunku $p = \frac{-y_2}{x_2} = 3$ otrzymujemy $y_2 = -3 x_2$. Wstawiamy $y_2 = -3 x_2$ do równania soczewki:'
        eq: '\frac{1}{f} = \frac{1}{x_2} + \frac{1}{-3 x_2} = \frac{1}{x_2} - \frac{1}{3 x_2}'
        op: 'Sprowadzamy prawą stronę do wspólnego mianownika $3 x_2$'
        why: 'Tym razem w liczniku występuje odejmowanie: $3 - 1 = 2$.'
      - eq: '\frac{1}{f} = \frac{3 - 1}{3 x_2} = \frac{2}{3 x_2}'
        op: 'Wyznaczamy $x_2$ na literach i podstawiamy $f = 20\ \text{cm}$'
        why: 'Otrzymana wartość $\frac{2}{3}f$ spełnia warunek działania lupy: $0 < x_2 < f = 20\ \text{cm}$.'
      - eq: 'x_2 = \frac{2}{3} f = \frac{2}{3} \cdot 20\ \text{cm} = \frac{40}{3}\ \text{cm}'
        op: 'Obliczamy przybliżenie dziesiętne oraz odpowiadające położenie obrazu $y_2 = -3 x_2$'
        why: 'Kontrola równania soczewki: $\frac{3}{40} - \frac{1}{40} = \frac{2}{40} = \frac{1}{20}\ \text{cm}^{-1} = \frac{1}{f}$.'
    final: 'x_2 \approx 13{,}3\ \text{cm} \quad (y_2 = -40\ \text{cm})'
result: 'Istnieją **dwa** prawidłowe położenia przedmiotu: $x_1 \approx 26{,}7\ \text{cm}$ (obraz rzeczywisty, odwrócony, $80\ \text{cm}$ za soczewką) oraz $x_2 \approx 13{,}3\ \text{cm}$ (obraz pozorny, prosty, $40\ \text{cm}$ przed soczewką). Na maturze pominięcie przypadku pozornego (gdy treść nie zastrzega „obraz na ekranie” ani „obraz odwrócony”) kosztuje połowę punktów!'
```

## Zadania do samodzielnej próby

```reveal
title: 'Zadanie 1: Projektor slajdów – wyznaczanie ogniskowej ze znanej odległości ekranu'
prompt: 'Przezrocze (slajd) o wysokości $h = 4{,}00\ \text{cm}$ umieszczono przed cienką soczewką skupiającą projektora, uzyskując na ekranie ostry obraz o wysokości $H = 76{,}0\ \text{cm}$. Odległość między slajdem a ekranem wynosi $d = 4{,}00\ \text{m}$. Oblicz: a) powiększenie liniowe $p$ oraz odległości slajdu $x$ i ekranu $y$ od soczewki, b) ogniskową $f$ oraz zdolność skupiającą $Z$ obiektywu projektora.'
hint: 'Obraz na ekranie jest zawsze **rzeczywisty** ($y > 0$), więc odległość między slajdem a ekranem wynosi $d = x + y$, a z powiększenia mamy $y = p x$. Rozwiąż prosty układ dwóch równań!'
idea: 'Ze stosunku wysokości obliczamy powiększenie $p = \frac{H}{h}$, rozdzielamy sumę $x + y = d$ w stosunku $1 : p$, a następnie z równania soczewki wyznaczamy $f$ i $Z$.'
parts:
  - label: 'a) Powiększenie p oraz odległości x i y'
    task: 'p,\ x,\ y = \;?'
    steps:
      - text: 'Obliczamy powiększenie liniowe obrazu rzutowanego na ekran:'
        eq: 'p = \frac{H}{h} = \frac{76{,}0\ \text{cm}}{4{,}00\ \text{cm}} = 19{,}0'
        op: 'Ponieważ obraz na ekranie jest rzeczywisty ($y > 0$), łączymy $y = p x$ z warunkiem $x + y = d$ na literach i podstawiamy $d = 400\ \text{cm}$'
        why: 'Przedmiot i jego obraz rzeczywisty leżą po przeciwnych stronach soczewki, więc dzieli je suma odległości $x + y$.'
      - eq: 'x + p x = d \implies x = \frac{d}{1 + p} = \frac{400\ \text{cm}}{1 + 19{,}0} = 20{,}0\ \text{cm}'
        op: 'Obliczamy odległość ekranu od soczewki $y = d - x$ (lub $y = p x$)'
        why: 'Sprawdzenie: $19{,}0 \cdot 20{,}0\ \text{cm} = 380\ \text{cm}$, a $20{,}0\ \text{cm} + 380\ \text{cm} = 400\ \text{cm} = 4{,}00\ \text{m}$.'
    final: 'p = 19{,}0, \qquad x = 20{,}0\ \text{cm}, \qquad y = 380\ \text{cm} = 3{,}80\ \text{m}'
  - label: 'b) Ogniskowa f i zdolność skupiająca Z'
    task: 'f,\ Z = \;?'
    steps:
      - text: 'Zapisujemy równanie soczewki cienkiej i podstawiamy $x = 20{,}0\ \text{cm}$ oraz $y = 380\ \text{cm}$:'
        eq: '\frac{1}{f} = \frac{1}{x} + \frac{1}{y} = \frac{1}{20{,}0\ \text{cm}} + \frac{1}{380\ \text{cm}}'
        op: 'Sprowadzamy ułamki do wspólnego mianownika $380\ \text{cm}$ ($\frac{380}{20} = 19$) i dodajemy liczniki'
        why: 'Suma w liczniku $19 + 1 = 20$ dzieli mianownik $380$ bez reszty ($380 : 20 = 19$).'
      - eq: '\frac{1}{f} = \frac{19 + 1}{380\ \text{cm}} = \frac{20}{380\ \text{cm}} = \frac{1}{19{,}0\ \text{cm}}'
        op: 'Odwracamy ułamek, przeliczamy ogniskową na metry ($0{,}190\ \text{m}$) i zapisujemy $Z = \frac{1}{f}$'
        why: 'Obliczenie zdolności skupiającej w dioptriach ($1\ \text{D} = 1\ \text{m}^{-1}$) wymaga wyrażenia ogniskowej w metrach.'
      - eq: 'f = +19{,}0\ \text{cm} = +0{,}190\ \text{m}, \qquad Z = \frac{1}{+0{,}190\ \text{m}}'
        op: 'Wykonujemy dzielenie i zaokrąglamy do trzech cyfr znaczących'
        why: 'Slajd ustawiony w $x = 20{,}0\ \text{cm}$ stoi tuż za ogniskiem ($f = 19{,}0\ \text{cm}$), dzięki czemu projektor daje aż $19$-krotne powiększenie.'
    final: 'f = +19{,}0\ \text{cm}, \qquad Z \approx +5{,}26\ \text{D}'
result: 'Slajd stoi w odległości $20{,}0\ \text{cm}$, a ekran w odległości $3{,}80\ \text{m}$ od soczewki ($p = 19{,}0$). Obiektyw projektora ma ogniskową $19{,}0\ \text{cm}$ i zdolność skupiającą ok. $+5{,}26\ \text{D}$.'
```

```reveal
title: 'Zadanie 2: Rozpoznanie typu soczewki i wyznaczenie jej zdolności skupiającej'
prompt: 'Przedmiot ustawiony w odległości $x = 30\ \text{cm}$ przed pewną cienką soczewką tworzy obraz **prosty** i **czterokrotnie pomniejszony** ($p = \frac{1}{4}$). a) Określ typ soczewki, rodzaj obrazu oraz jego położenie $y$ (z właściwym znakiem!). b) Oblicz ogniskową $f$ i zdolność skupiającą $Z$ tej soczewki.'
hint: 'Obraz prosty w pojedynczej cienkiej soczewce jest zawsze **pozorny** ($y < 0$)! Ponadto obraz pozorny **pomniejszony** ($p < 1$) tworzy wyłącznie soczewka rozpraszająca – lupa (skupiająca) daje zawsze obraz pozorny powiększony.'
idea: 'Z cech obrazu ustalamy znak $y < 0$, obliczamy $y = -p x$, a następnie z równania soczewki wyznaczamy ujemne $f$ oraz $Z$.'
parts:
  - label: 'a) Typ soczewki, rodzaj obrazu i położenie y ze znakiem'
    task: 'y = \;?'
    steps:
      - text: 'W pojedynczej cienkiej soczewce obraz **prosty** jest zawsze **pozorny** ($y < 0$), a jedyną soczewką tworzącą dla rzeczywistego przedmiotu obraz pozorny i pomniejszony jest **soczewka rozpraszająca**. Z wzoru na powiększenie $p = \frac{|y|}{x}$ wyznaczamy $|y|$:'
        eq: '|y| = p \cdot x = \frac{1}{4} \cdot 30\ \text{cm} = 7{,}5\ \text{cm}'
        op: 'Uwzględniamy znak minus wynikający z pozornego charakteru obrazu ($y = -|y|$)'
        why: 'Pominięcie znaku minus przy $y$ prowadziłoby do błędnej, dodatniej ogniskowej w równaniu soczewki.'
    final: 'y = -7{,}5\ \text{cm} \quad (\text{soczewka rozpraszająca, obraz pozorny})'
  - label: 'b) Ogniskowa f i zdolność skupiająca Z'
    task: 'f,\ Z = \;?'
    steps:
      - text: 'Zapisujemy równanie soczewki cienkiej i podstawiamy $x = 30\ \text{cm}$ oraz $y = -7{,}5\ \text{cm}$:'
        eq: '\frac{1}{f} = \frac{1}{x} + \frac{1}{y} = \frac{1}{30\ \text{cm}} + \frac{1}{-7{,}5\ \text{cm}}'
        op: 'Sprowadzamy oba ułamki do wspólnego mianownika $30\ \text{cm}$ ($\frac{30}{7{,}5} = 4$)'
        why: 'Rozszerzenie drugiego ułamka przez $4$ zamienia $\frac{1}{-7{,}5}$ na $-\frac{4}{30}$.'
      - eq: '\frac{1}{f} = \frac{1}{30\ \text{cm}} - \frac{4}{30\ \text{cm}} = -\frac{3}{30\ \text{cm}} = -\frac{1}{10\ \text{cm}}'
        op: 'Odwracamy ułamek, przeliczamy ogniskową na metry ($f = -0{,}10\ \text{m}$) i obliczamy $Z = \frac{1}{f}$'
        why: 'Ujemny znak ogniskowej ($f = -10\ \text{cm} < 0$) potwierdza algebraicznie, że badana soczewka jest rozpraszająca.'
      - eq: 'f = -10\ \text{cm} = -0{,}10\ \text{m}, \qquad Z = \frac{1}{-0{,}10\ \text{m}}'
        op: 'Wykonujemy dzielenie'
        why: 'Obraz leży w odległości $|y| = 7{,}5\ \text{cm} < |f| = 10\ \text{cm}$, czyli pomiędzy środkiem optycznym a ogniskiem pozornym.'
    final: 'f = -10\ \text{cm}, \qquad Z = -10\ \text{D}'
result: 'Jest to soczewka rozpraszająca o ogniskowej $f = -10\ \text{cm}$ i zdolności skupiającej $Z = -10\ \text{D}$, dająca obraz pozorny w odległości $7{,}5\ \text{cm}$ przed soczewką ($y = -7{,}5\ \text{cm}$).'
```

```reveal
title: 'Zadanie 3: Linearyzacja pomiarów z ławy optycznej i przewidywanie położenia ekranu'
prompt: 'Podczas badania cienkiej soczewki skupiającej na ławie optycznej zarejestrowano dwa ostre położenia ekranu dla różnych odległości przedmiotu: pomiar 1: $x_1 = 20\ \text{cm}$, $y_1 = 30\ \text{cm}$; pomiar 2: $x_2 = 15\ \text{cm}$, $y_2 = 60\ \text{cm}$. a) Oblicz współrzędne punktów $(X, Y) = \left(\frac{1}{x}, \frac{1}{y}\right)$ w $\text{m}^{-1}$, zapisz równanie prostej $Y(X)$ przechodzącej przez te punkty oraz wyznacz zdolność skupiającą $Z$ i ogniskową $f$ soczewki. b) Przewidź bez wykonywania pomiaru, gdzie powstanie ostry obraz i jakie będzie jego powiększenie, gdy przedmiot ustawimy w odległości $x_3 = 24\ \text{cm}$.'
hint: 'Zamień wszystkie odległości na metry ($0{,}20\ \text{m}$, $0{,}30\ \text{m}$, $0{,}15\ \text{m}$, $0{,}60\ \text{m}$) i oblicz odwrotności. W równaniu prostej $Y = -X + Z$ wyraz wolny $Z = X + Y$ powinien wyjść identyczny dla obu pomiarów!'
idea: 'Przeliczamy dane na współrzędne liniowe $(X, Y)$, odczytujemy $Z$ i $f$, a następnie rozpoznajemy szczególny przypadek $x_3 = 2f$.'
parts:
  - label: 'a) Współrzędne liniowe (1/x, 1/y), zdolność Z i ogniskowa f'
    task: 'Z,\ f = \;?'
    steps:
      - text: 'Zamieniamy odległości na metry i wyznaczamy odwrotności $X = \frac{1}{x}$ oraz $Y = \frac{1}{y}$ dla obu pomiarów:'
        eq: '\begin{gathered} X_1 = \frac{1}{0{,}20\ \text{m}} = 5{,}00\ \text{m}^{-1}, \quad Y_1 = \frac{1}{0{,}30\ \text{m}} = \frac{10}{3}\ \text{m}^{-1} \approx 3{,}33\ \text{m}^{-1} \\ X_2 = \frac{1}{0{,}15\ \text{m}} = \frac{20}{3}\ \text{m}^{-1} \approx 6{,}67\ \text{m}^{-1}, \quad Y_2 = \frac{1}{0{,}60\ \text{m}} = \frac{5}{3}\ \text{m}^{-1} \approx 1{,}67\ \text{m}^{-1} \end{gathered}'
        op: 'Obliczamy współczynnik kierunkowy prostej $a = \frac{Y_2 - Y_1}{X_2 - X_1}$ oraz wyraz wolny $Z = X + Y$'
        why: 'Z równania $Y = -X + Z$ dla cienkiej soczewki nachylenie wynosi $-1$, a wyraz wolny $Z = \frac{1}{f}$ jest punktem przecięcia prostej z obiema osiami.'
      - eq: '\begin{gathered} a = \frac{\frac{5}{3} - \frac{10}{3}}{\frac{20}{3} - \frac{15}{3}} = \frac{-5/3}{+5/3} = -1 \\ Z = X_1 + Y_1 = X_2 + Y_2 = \frac{25}{3}\ \text{m}^{-1} \approx +8{,}33\ \text{D} \end{gathered}'
        op: 'Wyznaczamy ogniskową $f = \frac{1}{Z}$, korzystając z dokładnego ułamka $\frac{25}{3}\ \text{m}^{-1}$'
        why: 'Odwrotność ułamka $\frac{25}{3}\ \text{m}^{-1}$ daje dokładny ułamek dziesiętny $\frac{3}{25}\ \text{m} = 0{,}12\ \text{m}$.'
    final: '\begin{gathered} Y = -X + 8{,}33\ \text{m}^{-1}, \\ Z \approx +8{,}33\ \text{D}, \quad f = \frac{3}{25}\ \text{m} = +0{,}12\ \text{m} = +12\ \text{cm} \end{gathered}'
  - label: 'b) Przewidywanie dla x₃ = 24 cm'
    task: 'y_3,\ p_3 = \;?'
    steps:
      - text: 'Odległość $x_3 = 24\ \text{cm} = 2 \cdot 12\ \text{cm} = 2 f$ jest równa podwójnej ogniskowej. Potwierdzamy położenie obrazu rachunkowo z równania soczewki:'
        eq: '\frac{1}{y_3} = \frac{1}{f} - \frac{1}{x_3} = \frac{1}{12\ \text{cm}} - \frac{1}{24\ \text{cm}} = \frac{2 - 1}{24\ \text{cm}} = \frac{1}{24\ \text{cm}}'
        op: 'Odwracamy ułamek i obliczamy powiększenie liniowe $p_3 = \frac{|y_3|}{x_3}$'
        why: 'Dla przedmiotu w odległości $2f$ obraz rzeczywisty powstaje symetrycznie w odległości $2f$ po drugiej stronie soczewki.'
      - eq: 'y_3 = +24\ \text{cm}, \qquad p_3 = \frac{24\ \text{cm}}{24\ \text{cm}} = 1{,}0'
        op: 'Formułujemy odpowiedź końcową wraz z cechami obrazu'
        why: 'Znak dodatni $y_3 > 0$ oznacza obraz rzeczywisty i odwrócony, a $p_3 = 1{,}0$ – wielkość równą przedmiotowi.'
    final: '\begin{gathered} y_3 = +24\ \text{cm}, \quad p_3 = 1{,}0 \\ (\text{obraz rzeczywisty, odwrócony, tej samej wielkości}) \end{gathered}'
result: 'Prosta z linearyzacji ma równanie $\frac{1}{y} = -\frac{1}{x} + 8{,}33\ \text{m}^{-1}$, co daje $Z \approx +8{,}33\ \text{D}$ i dokładną ogniskową $f = +12\ \text{cm}$. Dla $x_3 = 24\ \text{cm} = 2f$ ostry obraz powstanie na ekranie w odległości $24\ \text{cm}$ za soczewką i będzie tej samej wielkości co przedmiot.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: soczewki cienkie, konstrukcje i równanie soczewki'
questions:
  - question: 'Dwuwypukłą soczewkę szklaną ($n_{\text{sz}} = 1{,}50$) o ogniskowej $f = +10\ \text{cm}$ w powietrzu ($n_{\text{pow}} = 1{,}00$) zanurzono całkowicie w wodzie ($n_{\text{w}} = 1{,}33$). Jak zmieni się działanie tej soczewki?'
    options:
      - text: 'Ogniskowa pozostanie równa $+10\ \text{cm}$, ponieważ krzywizna szkła się nie zmieniła.'
        feedback: 'Ogniskowa zależy nie tylko od krzywizny, ale także od względnego współczynnika załamania $\frac{n_{\text{socz}}}{n_{\text{otocz}}}$!'
      - text: 'Soczewka zmieni swój charakter na rozpraszający.'
        feedback: 'Aby soczewka wypukła zaczęła rozpraszać, ciecz musiałaby mieć współczynnik załamania WIĘKSZY niż szkło ($n_{\text{otocz}} > 1{,}50$). Woda ma $1{,}33 < 1{,}50$!'
      - text: 'Ogniskowa zmaleje (soczewka będzie skupiać silniej), bo w wodzie światło biegnie wolniej niż w powietrzu.'
        feedback: 'Prędkość światła w wodzie jest bliższa prędkości w szkle niż prędkość w powietrzu – mniejszy skok prędkości oznacza SŁABSZE załamanie, a więc DŁUŻSZĄ ogniskową!'
      - text: 'Soczewka pozostanie skupiająca, ale jej ogniskowa wyraźnie wzrośnie (zdolność skupiająca zmaleje), ponieważ stosunek $\frac{n_{\text{sz}}}{n_{\text{w}}} \approx 1{,}13$ jest bliższy jedności niż $\frac{n_{\text{sz}}}{n_{\text{pow}}} = 1{,}50$.'
        correct: true
    explanation: |
      Ponieważ $n_{\text{sz}} > n_{\text{w}}$, soczewka dwuwypukła nadal skupia światło, ale mniejsza różnica współczynników załamania osłabia załamanie na obu powierzchniach – promienie zbiegają się znacznie dalej (ogniskowa rośnie ok. $4$-krotnie).
  - question: 'Ile wynosi ogniskowa $f$ soczewki okularowej o zdolności skupiającej $Z = -2{,}5\ \text{D}$ i jakiego rodzaju jest to soczewka?'
    options:
      - text: '$f = -40\ \text{cm}$, soczewka rozpraszająca.'
        correct: true
      - text: '$f = -2{,}5\ \text{cm}$, soczewka rozpraszająca.'
        feedback: 'Zdolność skupiająca to ODWROTNOŚĆ ogniskowej w metrach ($f = \frac{1}{Z}$), a nie sama ogniskowa w centymetrach!'
      - text: '$f = +40\ \text{cm}$, soczewka skupiająca.'
        feedback: 'Pominięto znak minus! Znak ujemny zdolności skupiającej ($Z < 0$) oznacza zawsze soczewkę rozpraszającą ($f < 0$).'
      - text: '$f = -0{,}04\ \text{m}$, soczewka rozpraszająca.'
        feedback: 'Błąd rachunkowy o czynnik $10$: $\frac{1}{-2{,}5} = -\frac{10}{25} = -0{,}40\ \text{m} = -40\ \text{cm}$, a nie $-0{,}04\ \text{m}$.'
    explanation: |
      Ze wzoru $Z = \frac{1}{f}$ mamy $f = \frac{1}{Z} = \frac{1}{-2{,}5\ \text{m}^{-1}} = -0{,}40\ \text{m} = -40\ \text{cm}$. Znak ujemny oznacza soczewkę rozpraszającą.
  - question: 'Soczewka skupiająca ma ogniskową $f = +15\ \text{cm}$. Jeśli w rozwiązaniu równania soczewki dla pewnego położenia przedmiotu otrzymamy wynik $y = -30\ \text{cm}$, oznacza to, że:'
    options:
      - text: 'popełniono błąd rachunkowy, ponieważ soczewka skupiająca nigdy nie daje ujemnego $y$.'
        feedback: 'Soczewka skupiająca daje ujemne $y$ zawsze wtedy, gdy przedmiot stoi bliżej niż ognisko ($x < f$) – dokładnie tak działa lupa!'
      - text: 'obraz jest rzeczywisty i leży $30\ \text{cm}$ za soczewką, ale został odwrócony do góry nogami.'
        feedback: 'Obraz rzeczywisty za soczewką ma ZAWSZE znak dodatni ($y > 0$). Znak minus przy $y$ oznacza stronę przedmiotu i charakter pozorny!'
      - text: 'obraz jest pozorny, prosty i znajduje się w odległości $30\ \text{cm}$ po tej samej stronie soczewki co przedmiot (przedmiot stał w odległości $x = 10\ \text{cm} < f$).'
        correct: true
      - text: 'obraz w ogóle nie powstał, bo przedmiot znajdował się w ognisku.'
        feedback: 'Gdy przedmiot stoi w ognisku, równanie daje $\frac{1}{y} = 0$ (brak skończonego rozwiązania), a tutaj dostaliśmy konkretne $y = -30\ \text{cm}$.'
    explanation: |
      Ujemna wartość $y = -30\ \text{cm}$ oznacza obraz pozorny i prosty po stronie przedmiotu. Z równania soczewki: $\frac{1}{x} = \frac{1}{15} - \frac{1}{-30} = \frac{2 + 1}{30} = \frac{1}{10}\ \text{cm}^{-1} \implies x = 10\ \text{cm} < f$.
  - question: 'Przed soczewką skupiającą o ogniskowej $f = 12\ \text{cm}$ ustawiono przedmiot w odległości $x = 36\ \text{cm}$. Jakie cechy ma powstały obraz?'
    options:
      - text: 'rzeczywisty, odwrócony, powiększony ($p = 2$).'
        feedback: 'Przedmiot stoi dalej niż $2f = 24\ \text{cm}$ ($36\ \text{cm} > 24\ \text{cm}$), więc obraz nie może być powiększony – jest pomniejszony!'
      - text: 'rzeczywisty, odwrócony, dwukrotnie pomniejszony ($p = 0{,}5$, $y = +18\ \text{cm}$).'
        correct: true
      - text: 'pozorny, prosty, dwukrotnie pomniejszony ($p = 0{,}5$, $y = -18\ \text{cm}$).'
        feedback: 'Dla soczewki skupiającej przy $x > f$ obraz jest zawsze rzeczywisty i odwrócony; obraz pozorny pomniejszony daje tylko soczewka rozpraszająca.'
      - text: 'rzeczywisty, odwrócony, tej samej wielkości ($p = 1$, $y = +36\ \text{cm}$).'
        feedback: 'Obraz tej samej wielkości powstaje wyłącznie przy $x = 2f = 24\ \text{cm}$, a tutaj $x = 36\ \text{cm} = 3f$.'
    explanation: |
      Z równania soczewki: $\frac{1}{y} = \frac{1}{12} - \frac{1}{36} = \frac{3 - 1}{36} = \frac{2}{36} = \frac{1}{18}\ \text{cm}^{-1} \implies y = +18\ \text{cm} > 0$ (rzeczywisty, odwrócony), a powiększenie wynosi $p = \frac{18}{36} = 0{,}5$ (dwukrotnie pomniejszony).
  - question: 'Na podstawie serii pomiarów na ławie optycznej sporządzono wykres zależności $Y = \frac{1}{y}$ od $X = \frac{1}{x}$ (obie wielkości w $\text{m}^{-1}$). Dopasowana prosta przecina oś pionową w punkcie $Y_0 = 4{,}0\ \text{m}^{-1}$ i oś poziomą w punkcie $X_0 = 4{,}0\ \text{m}^{-1}$. Ile wynosi ogniskowa badanej soczewki?'
    options:
      - text: '$f = +25\ \text{cm}$ ($Z = +4{,}0\ \text{D}$)'
        correct: true
      - text: '$f = +4{,}0\ \text{m}$'
        feedback: 'Punkt przecięcia prostej z osiami daje ODWROTNOŚĆ ogniskowej, czyli $\frac{1}{f} = 4{,}0\ \text{m}^{-1}$, a nie samą ogniskową $f$!'
      - text: '$f = +50\ \text{cm}$'
        feedback: 'Nie dzielimy przez $2$! Z równania $\frac{1}{y} = -\frac{1}{x} + \frac{1}{f}$ wyraz wolny jest równy dokładnie $\frac{1}{f}$, więc $f = \frac{1}{4{,}0\ \text{m}^{-1}} = 0{,}25\ \text{m} = 25\ \text{cm}$.'
      - text: '$f = -25\ \text{cm}$'
        feedback: 'Obraz uzyskany na ekranie na ławie optycznej jest rzeczywisty, a punkt przecięcia z osią jest dodatni ($+4{,}0\ \text{m}^{-1}$), więc to soczewka skupiająca ($f > 0$).'
    explanation: |
      Równanie prostej ma postać $\frac{1}{y} = -\frac{1}{x} + \frac{1}{f}$. Dla $\frac{1}{x} = 0$ odczytujemy $Y_0 = \frac{1}{f} = Z = +4{,}0\ \text{m}^{-1} = +4{,}0\ \text{D}$, skąd $f = \frac{1}{4{,}0\ \text{m}^{-1}} = +0{,}25\ \text{m} = +25\ \text{cm}$.
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z lekcji
text: |
  - **Czynniki wpływające na ogniskową $f$:** bardziej zakrzywiona powierzchnia (mniejszy promień krzywizny) daje krótszą ogniskową $f$; o działaniu soczewki decyduje stosunek $\frac{n_{\text{socz}}}{n_{\text{otocz}}}$ (w wodzie ogniskowa szklanej soczewki rośnie, a w cieczy o $n_{\text{otocz}} > n_{\text{socz}}$ soczewka zmienia charakter ze skupiającej na rozpraszającą i odwrotnie).
  - **Zdolność skupiająca:** $Z = \frac{1}{f}\ [\text{D} = \text{m}^{-1}]$ – zawsze zamieniaj $f$ na metry! ($Z > 0$ skupiająca, $Z < 0$ rozpraszająca).
  - **Konstrukcje z 3 promieni:** (1) równoległy do osi $\to$ przez ognisko, (2) przez środek optyczny $O$ $\to$ prosto, (3) przez ognisko $\to$ równolegle do osi. Soczewka skupiająca daje $5$ różnych przypadków (w tym lupę dla $x < f$), a rozpraszająca zawsze obraz pozorny, prosty i pomniejszony.
  - **Równanie soczewki cienkiej i powiększenie:** $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$ oraz $p = \frac{H}{h} = \frac{|y|}{x}$. Pamiętaj o znakach ($f < 0$ rozpraszająca, $y < 0$ obraz pozorny) i o **dwóch rozwiązaniach** ($y = +px$ oraz $y = -px$) dla powiększonego obrazu w soczewce skupiającej!
  - **Linearyzacja na ławie optycznej:** zapis $\frac{1}{y} = -\frac{1}{x} + \frac{1}{f}$ zamienia hiperbolę $y(x)$ w prostą o nachyleniu $-1$, której przecięcia z obiema osiami dają wprost $Z = \frac{1}{f}$.
```
