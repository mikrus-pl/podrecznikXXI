---
title: "Tajemnica liczby π i długość okręgu"
requirements: ["kl7-8.3.7", "kl7-8.1.12"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest stała $\pi$ (stosunek długości każdego okręgu do jego średnicy) i odróżnisz okrąg od koła,'
  - 'obliczysz długość okręgu ($L = 2\pi r = \pi d$) i długość łuku – zarówno dokładnie z liczbą $\pi$, jak i w przybliżeniu z kalkulatora,'
  - 'rozwiążesz zadanie odwrotne: na podstawie znanej długości okręgu wyznaczysz jego średnicę oraz promień.'
keywords: [liczba pi, długość okręgu, promień, średnica, łuk okręgu, przybliżenie, kalkulator, zadanie odwrotne]
---

## Domowy eksperyment ze sznurkiem i pokrywką

Zrób prosty eksperyment przy biurku lub w kuchni: weź trzy różne okrągłe przedmioty – na przykład monetę pięciozłotową, nakrętkę od słoika i talerz obiadowy. Owiń dokładnie sznurkiem (albo miarą krawiecką) brzeg każdego przedmiotu, żeby zmierzyć jego **obwód $L$**, a następnie zmierz linijką jego **średnicę $d$** (najszerszy odcinek przechodzący przez sam środek).

Teraz weź kalkulator i dla każdego przedmiotu podziel obwód przez średnicę: $\frac{L}{d}$.

Zdarzy się coś zdumiewającego! Choć moneta jest malutka, a talerz wielki, w każdym z tych trzech pomiarów na wyświetlaczu pojawi się niemal identyczna liczba: **trochę ponad $3{,}14$**! Ten sam wynik wyjdzie dla koła rowerowego, studzienki kanalizacyjnej, a nawet dla równika całej planety Ziemi.

Zamiast sznurka możesz też **przetoczyć** przedmiot po stole – zobacz, jaką drogę odmierza jeden pełny obrót.

```scene
model: matematyka/rozwiniecie-okregu-i-kola
title: Toczymy monetę, nakrętkę i talerz
caption: 'Kliknij „Tocz” (drugie kliknięcie zatrzymuje). Kropka startuje w punkcie styku – po jednym pełnym obrocie znów dotyka ziemi. Każdy przedmiot jest narysowany w innej skali, żeby cały obrót zmieścił się w kadrze; liczby są prawdziwe.'
height: 440
params: { tryb: toczenie }
controls:
  - id: przedmiot
    label: Przedmiot
    type: choice
    options: [{ value: moneta, label: moneta 5 zł }, { value: nakretka, label: nakrętka }, { value: talerz, label: talerz }]
  - { id: srednice, label: Porównaj ze średnicą, type: toggle, value: false }
  - { id: obrot, label: Obrót, type: slider, min: 0, max: 360, step: 15, value: 0, unit: '°' }
steps:
  - title: Kropka kredą
    text: 'Moneta $5$ zł ma średnicę $d = 2{,}4\ \text{cm}$. Stawiamy kropkę w miejscu, w którym moneta dotyka stołu.'
    state: { przedmiot: moneta, obrot: 0, srednice: false }
  - title: Pół obrotu
    text: 'Moneta toczy się bez poślizgu. Kawałek brzegu, który dotknął stołu, „odbija się” na nim jako prosty odcinek – po pół obrocie to połowa obwodu.'
    state: { przedmiot: moneta, obrot: 180, srednice: false }
  - title: Jeden pełny obrót
    text: 'Kropka znów dotyka stołu. Moneta przebyła drogę równą długości swojego brzegu – **obwodowi** $L$. Kliknij „Tocz”, żeby zobaczyć to jeszcze raz.'
    state: { przedmiot: moneta, obrot: 360, srednice: false }
  - title: Ile średnic?
    text: 'Pod odcinkiem $L$ układamy średnice. Mieszczą się **trzy** i zostaje jeszcze mały kawałek – około $0{,}14$ średnicy.'
    state: { przedmiot: moneta, obrot: 360, srednice: true }
  - title: Talerz – ta sama liczba
    text: 'Talerz o średnicy $26\ \text{cm}$ jest dużo większy, a i tak $L : d \approx 3{,}14$. Sprawdź też nakrętkę.'
    state: { przedmiot: talerz, obrot: 360, srednice: true }
parts:
  - id: kolo
    name: Toczony przedmiot
    text: 'Moneta, nakrętka albo talerz – koło, które toczy się po prostej bez poślizgu.'
  - id: srednica
    name: Średnica d
    text: 'Odcinek przez środek, od brzegu do brzegu: $d = 2r$.'
  - id: obwod
    name: Obwód L
    text: 'Brzeg koła, czyli okrąg. Przy toczeniu odbija się na ziemi: po pełnym obrocie powstaje prosty odcinek długości $L$.'
  - id: kreda
    name: Kropka kredą
    text: 'Zaznacza punkt styku. Gdy znów dotyka ziemi, koło wykonało jeden pełny obrót. Przerywana linia to droga samej kropki.'
  - id: srednice
    name: Trzy średnice i kawałek
    text: 'Widać po włączeniu „Porównaj ze średnicą”: obwód to trochę ponad trzy średnice, $L \approx 3{,}14 \cdot d$.'
  - id: wynik
    name: Rachunek
    text: 'Długość okręgu: $L = \pi d$. Iloraz $L : d$ to dla każdego koła ta sama liczba $\pi$.'
```

## Czym właściwie jest liczba π?

Zanim zapiszemy wzory, upewnijmy się, że odróżniamy dwa bliskie pojęcia:
- **Okrąg** to sama **obręcz** (brzeg, linia – jak hula-hop albo pierścionek). Mierzymy jego **długość**.
- **Koło** to okrąg **razem z całym wnętrzem** (jak moneta albo talerz). Mierzymy jego **pole** (o tym w następnej lekcji!).

**Promień ($r$)** łączy środek okręgu z dowolnym jego punktem, a **średnica ($d$)** przechodzi przez środek od brzegu do brzegu, więc jest zawsze dwa razy dłuższa od promienia: **$d = 2r$**.

```callout
kind: definicja
title: Liczba π (pi)
text: 'Dla **każdego** okręgu na świecie stosunek jego długości $L$ do długości jego średnicy $d$ jest dokładnie taką samą, niezmienną liczbą, którą oznaczamy grecką literą **$\pi$**: $\frac{L}{d} = \pi \approx 3{,}14159265\dots$'
```

Liczba $\pi$ jest **niewymierna** – jej rozwinięcie dziesiętne ciągnie się w nieskończoność i nigdy nie zaczyna się okresowo powtarzać. Nie istnieje żaden ułamek zwykły równy dokładnie $\pi$, choć w rachunkach szacunkowych często używamy przybliżenia **$3{,}14$**, a czasem ułamka Archimedesa **$\frac{22}{7} \approx 3{,}14286$**.

```timeline
title: Cztery tysiące lat polowania na cyfry liczby π
events:
  - year: -1650
    label: 'Babilon i starożytny Egipt'
    text: 'Starożytni budowniczowie znali już przybliżenia $3{,}125$ (Babilon) i $3{,}16$ (egipski papirus Rhinda) – wystarczające do budowy spichlerzy i kolumn.'
  - year: -250
    label: 'Archimedes z Syrakuz'
    text: 'Wpisał w okrąg i opisał na nim wielokąty o $96$ bokach, udowadniając jako pierwszy ściśle, że $\frac{223}{71} < \pi < \frac{22}{7}$ (czyli między $3{,}1408$ a $3{,}1429$).'
  - year: 1706
    label: 'William Jones wprowadza symbol π'
    text: 'Walijski matematyk jako pierwszy użył greckiej litery $\pi$ (od greckiego słowa *perimetros*, czyli obwód).'
  - year: 1737
    label: 'Leonhard Euler popularyzuje π'
    text: 'Słynny szwajcarski matematyk zaczął stosować symbol $\pi$ w swoich pracach i od tamtej pory zna go cały świat.'
  - year: 2024
    label: 'Era superkomputerów'
    text: 'Komputery obliczyły już ponad $100$ bilionów cyfr po przecinku! Tymczasem inżynierom NASA do obliczeń lotów międzyplanetarnych z dokładnością do ułamka milimetra wystarcza zaledwie **$15$ cyfr**.'
```

## Długość okręgu i długość łuku

Skoro $\frac{L}{d} = \pi$, po pomnożeniu obu stron przez $d$ dostajemy wzór na **długość okręgu**:

$$
L = \pi d
$$

A ponieważ średnica $d = 2r$, możemy równie wygodnie używać promienia $r$:

$$
L = 2\pi r
$$

```callout
kind: zapamietaj
title: Dwa równoważne wzory na długość okręgu
text: 'Gdy znasz **średnicę $d$**, użyj **$L = \pi d$**. Gdy znasz **promień $r$**, użyj **$L = 2\pi r$**. Uwaga na najczęstszą pomyłkę: zawsze sprawdzaj w treści zadania, czy podano promień, czy średnicę!'
```

### Wynik dokładny z π kontra przybliżenie z kalkulatora

Kiedy zostawiać w odpowiedzi literę $\pi$, a kiedy liczyć przybliżenie?
- **Wynik dokładny z $\pi$** (np. $L = 20\pi\ \text{m}$) pisz w zadaniach matematycznych, gdy nie ma polecenia zaokrąglenia – nie popełniasz wtedy żadnego błędu przybliżenia!
- **Wynik przybliżony** licz w zadaniach z życia (np. ile metrów taśmy LED kupić na okrągłe lustro!).

Sprawdźmy na kalkulatorze okrąg o promieniu $r = 10\ \text{m}$ (dokładna długość $L = 20\pi\ \text{m}$):
- z przybliżeniem $\pi \approx 3{,}14$: $20 \cdot 3{,}14 = 62{,}80\ \text{m}$,
- z klawiszem $\pi$ na kalkulatorze ($3{,}1415926\dots$): $20 \cdot \pi \approx 62{,}83\ \text{m}$.

Różnica wynosi ponad $3\ \text{cm}$! Jeśli zadanie prosi o konkretne przybliżenie (np. „przyjmij $\pi \approx 3{,}14$”), użyj dokładnie tej liczby. Jeśli używasz kalkulatora w realnym projekcie, wciśnij przycisk **$\pi$** i zaokrąglij dopiero na samym końcu!

### Długość łuku okręgu – po prostu kawałek całego okręgu

Przeciągnij uchwyt na okręgu i zobacz, jaką częścią całego okręgu jest łuk.

```scene
model: matematyka/rozwiniecie-okregu-i-kola
title: Łuk – część okręgu
caption: 'Okrąg o promieniu 12 cm, jak w tabeli poniżej. Przeciągnij zielony uchwyt (co 15°) albo przesuń suwak. Przerywane kreski dzielą okrąg na tyle równych części, ile ma mianownik ułamka α : 360°.'
height: 440
params: { tryb: wycinek, pokaz: luk, r: 12, jedn: cm }
controls:
  - { id: alfa, label: Kąt środkowy α, type: slider, min: 15, max: 360, step: 15, value: 180, unit: '°' }
  - { id: obwod, label: Obwód wycinka, type: toggle, value: false }
steps:
  - title: Półokrąg
    text: 'Kąt $180^\circ$ to połowa kąta pełnego, więc łuk to połowa okręgu: $\frac{1}{2} \cdot 24\pi = 12\pi\ \text{cm}$.'
    state: { alfa: 180, obwod: false }
  - title: Ćwiartka
    text: '$90^\circ$ to $\frac{1}{4}$ kąta pełnego – okrąg dzieli się na $4$ równe łuki po $6\pi\ \text{cm}$.'
    state: { alfa: 90, obwod: false }
  - title: Jedna szósta
    text: '$60^\circ : 360^\circ = \frac{1}{6}$, więc łuk ma $\frac{1}{6} \cdot 24\pi = 4\pi\ \text{cm}$.'
    state: { alfa: 60, obwod: false }
  - title: Jedna trzecia
    text: '$120^\circ$ to $\frac{1}{3}$ okręgu: $l = 8\pi\ \text{cm}$. Ogólnie łuk to ułamek $\frac{\alpha}{360^\circ}$ całego okręgu $2\pi r$.'
    state: { alfa: 120, obwod: false }
  - title: Łuk to nie obwód półkola
    text: 'Obwód półkola to łuk **i** średnica (dwa promienie): $(12\pi + 24)\ \text{cm}$. Sam łuk ma tylko $12\pi\ \text{cm}$.'
    state: { alfa: 180, obwod: true }
parts:
  - id: kolo
    name: Okrąg i koło
    text: 'Cały okrąg ma długość $L = 2\pi \cdot 12 = 24\pi\ \text{cm}$. Przerywane kreski dzielą go na równe części.'
  - id: luk
    name: Łuk
    text: 'Wygięty kawałek okręgu między ramionami kąta środkowego.'
  - id: wycinek
    name: Kąt środkowy
    text: 'Kąt o wierzchołku w środku okręgu. Jego część kąta pełnego, $\frac{\alpha}{360^\circ}$, mówi, jaką częścią okręgu jest łuk.'
  - id: promien
    name: Promienie
    text: 'Ramiona kąta środkowego. W obwodzie wycinka (i półkola) dochodzą do łuku dwa promienie.'
  - id: uchwyt
    name: Uchwyt
    text: 'Przeciągnij go po okręgu – kąt zmienia się co $15^\circ$.'
  - id: wynik
    name: Rachunek
    text: 'Długość łuku: $l = \frac{\alpha}{360^\circ} \cdot 2\pi r$.'
```

**Łuk okręgu** to wygięty fragment okręgu między dwoma jego punktami (jak kawałek brzegu pizzy). Skoro cały okrąg odpowiada kątowi pełnemu **$360^\circ$**, to łuk oparty na kącie środkowym $\alpha$ stanowi dokładnie ułamek **$\frac{\alpha}{360^\circ}$** całej długości okręgu:

$$
l = \frac{\alpha}{360^\circ} \cdot 2\pi r
$$

Dla najpopularniejszych kątów nie trzeba nawet patrzyć we wzór – wystarczy ułamek!

| Kąt środkowy $\alpha$ | Jaka to część okręgu? | Wzór na długość łuku | Przykład dla $r = 12\ \text{cm}$ ($L = 24\pi\ \text{cm}$) |
| --- | --- | --- | --- |
| $180^\circ$ (półokrąg) | $\frac{1}{2}$ | $\pi r$ | $12\pi\ \text{cm}$ |
| $90^\circ$ (ćwiartka) | $\frac{1}{4}$ | $\frac{1}{2}\pi r$ | $6\pi\ \text{cm}$ |
| $60^\circ$ (jedna szósta) | $\frac{1}{6}$ | $\frac{1}{3}\pi r$ | $4\pi\ \text{cm}$ |
| $120^\circ$ (jedna trzecia) | $\frac{1}{3}$ | $\frac{2}{3}\pi r$ | $8\pi\ \text{cm}$ |

```callout
kind: uwaga
title: 'Pułapka: długość półokręgu a obwód półkola!'
text: '**Długość półokręgu** to sama zaokrąglona linia: $\pi r$. Ale **obwód półkola** to cały jego brzeg dookoła – czyli półokrąg **PLUS prosty odcinek średnicy** ($2r$): $Ob = \pi r + 2r$! Podobnie obwód ćwiartki koła to łuk plus dwa promienie: $\frac{1}{2}\pi r + 2r$.'
```

## Zadanie odwrotne: znasz długość okręgu, znajdź promień!

Czasem nie da się zmierzyć średnicy bezpośrednio – na przykład nie przetniesz na pół pnia starego dębu, żeby przyłożyć do niego linijkę! Możesz za to łatwo owinąć pień taśmą mierniczą (zmierzyć **obwód $L$**) i wyliczyć średnicę oraz promień ze wzoru w drugą stronę:

$$
d = \frac{L}{\pi} \qquad \text{oraz} \qquad r = \frac{L}{2\pi}
$$

### Przykład 1 – wynik z π (w pamięci!)

```derivation
title: 'Przykład 1 – Wyznaczenie średnicy i promienia z dokładnej długości okręgu'
intro: 'Długość okręgu wynosi $L = 18\pi\ \text{cm}$. Obliczmy jego średnicę $d$ i promień $r$.'
steps:
  - label: 'Krok 1 – Zapisanie równania ze wzoru $L = \pi d$'
    eq: '\pi d = 18\pi'
    op: 'Dzielimy obie strony przez $\pi$'
    why: 'Czynnik $\pi$ stoi po obu stronach, więc skraca się od razu i zostaje sama średnica $d$.'
  - label: 'Krok 2 – Średnica okręgu'
    eq: 'd = 18\ \text{cm}'
    op: 'Dzielimy średnicę przez $2$, aby wyznaczyć promień'
    why: 'Promień jest zawsze dokładnie połową średnicy ($r = \frac{d}{2}$).'
  - label: 'Krok 3 – Promień okręgu'
    eq: 'r = 18 : 2 = 9\ \text{cm}'
result: 'Średnica wynosi **$d = 18\ \text{cm}$**, a promień **$r = 9\ \text{cm}$**.'
```

### Przykład 2 – grubość pnia dębu (z kalkulatorem)

```derivation
title: 'Przykład 2 – Średnica i promień pnia starego dębu'
intro: 'Leśnik zmierzył taśmą obwód pnia starego dębu i otrzymał $L = 4{,}4\ \text{m}$. Obliczmy przybliżoną średnicę i promień pnia.'
steps:
  - label: 'Krok 1 – Zastosowanie wzoru $d = \frac{L}{\pi}$'
    eq: 'd = \frac{4{,}4}{\pi}'
    op: 'Dzielimy na kalkulatorze przez $\pi$ ($\pi \approx 3{,}1416$)'
    why: 'W zadaniu praktycznym szukamy przybliżonej wartości w metrach, używając klawisza $\pi$ na kalkulatorze.'
  - label: 'Krok 2 – Przybliżona średnica pnia'
    eq: 'd \approx 1{,}40\ \text{m}'
    op: 'Dzielimy średnicę przez $2$'
    why: 'Promień pnia to dokładnie połowa jego średnicy.'
  - label: 'Krok 3 – Przybliżony promień pnia'
    eq: 'r \approx 1{,}40 : 2 = 0{,}70\ \text{m}'
    note: 'W centymetrach to $70\ \text{cm}$.'
result: 'Pień dębu ma średnicę około **$1{,}40\ \text{m}$** i promień około **$0{,}70\ \text{m}$** ($70\ \text{cm}$).'
```

## Poćwicz w praktyce

```match
title: Połącz opis okręgu lub łuku z właściwym wynikiem
pairs:
  - { left: 'okrąg o promieniu r = 5 cm', right: 'długość 10π cm' }
  - { left: 'okrąg o średnicy d = 14 cm', right: 'długość 14π cm' }
  - { left: 'okrąg o długości L = 22π cm', right: 'promień r = 11 cm' }
  - { left: 'ćwiartka okręgu (90°) o promieniu 8 cm', right: 'długość łuku 4π cm' }
  - { left: 'obwód półkola o promieniu 4 cm', right: '(4π + 8) cm' }
```

```reveal
title: Zadanie 1 – dokładny wynik i dwa przybliżenia
prompt: 'Okrąg ma średnicę $14\ \text{cm}$. Oblicz jego dokładną długość z liczbą $\pi$, a następnie policz dwa przybliżenia: przyjmując $\pi \approx 3{,}14$ oraz przyjmując ułamek Archimedesa $\pi \approx \frac{22}{7}$.'
hint: 'Dla średnicy $d = 14\ \text{cm}$ bardzo wygodnie skraca się mianownik $7$!'
steps:
  - label: 'Krok 1 – Dokładna długość okręgu ($L = \pi d$)'
    eq: 'L = 14\pi\ \text{cm}'
    op: 'Podstawiamy przybliżenie dziesiętne $\pi \approx 3{,}14$'
    why: 'Sprawdzamy pierwszą wartość przybliżoną, najczęściej używaną w zadaniach szkolnych.'
  - label: 'Krok 2 – Przybliżenie dla $\pi \approx 3{,}14$'
    eq: 'L \approx 14 \cdot 3{,}14 = 43{,}96\ \text{cm}'
    op: 'Podstawiamy ułamek Archimedesa $\pi \approx \frac{22}{7}$'
    why: 'Liczba $14$ dzieli się przez $7$, więc ułamek natychmiast się skróci ($14 : 7 = 2$).'
  - label: 'Krok 3 – Przybliżenie dla $\pi \approx \frac{22}{7}$'
    eq: 'L \approx 14 \cdot \frac{22}{7}'
    op: 'Skracamy $14$ i $7$ przez $7$, a następnie mnożymy'
    why: 'Zostaje proste mnożenie dwóch liczb całkowitych.'
  - eq: 'L \approx 2 \cdot 22 = 44\ \text{cm}'
    note: 'Na kalkulatorze z klawiszem $\pi$ wychodzi $43{,}98\ \text{cm}$ – oba przybliżenia są bardzo blisko!'
result: 'Dokładna długość to **$14\pi\ \text{cm}$**; przy $\pi \approx 3{,}14$ otrzymujemy **$43{,}96\ \text{cm}$**, a przy $\pi \approx \frac{22}{7}$ równo **$44\ \text{cm}$**.'
```

```reveal
title: Zadanie 2 – łuk i obwód wycinka koła
prompt: 'Z koła o promieniu $9\ \text{cm}$ wycięto kawałek (wycinek) o kącie środkowym $120^\circ$. Oblicz długość łuku tego wycinka oraz cały obwód wyciętego kawałka.'
hint: 'Jaką częścią kąta pełnego ($360^\circ$) jest $120^\circ$? Pamiętaj, że obwód kawałka to łuk PLUS dwa promienie!'
steps:
  - label: 'Krok 1 – Jaką częścią całego okręgu jest kąt $120^\circ$?'
    eq: '\frac{120^\circ}{360^\circ} = \frac{1}{3}'
    op: 'Obliczamy długość całego okręgu o promieniu $r = 9\ \text{cm}$'
    why: 'Gdy poznamy cały okrąg, weźmiemy jego jedną trzecią.'
  - label: 'Krok 2 – Długość całego okręgu'
    eq: 'L = 2\pi \cdot 9 = 18\pi\ \text{cm}'
    op: 'Mnożymy przez $\frac{1}{3}$, aby otrzymać długość łuku'
    why: 'Łuk oparty na kącie $120^\circ$ stanowi dokładnie $\frac{1}{3}$ całego okręgu.'
  - label: 'Krok 3 – Długość łuku wycinka'
    eq: 'l = \frac{1}{3} \cdot 18\pi = 6\pi\ \text{cm}'
    op: 'Dodajemy dwa promienie zamykające wycinek ($2 \cdot 9 = 18\ \text{cm}$)'
    why: 'Obwód kawałka koła to nie tylko wygięty łuk, lecz także dwa proste brzegi (ramiona kąta środkowego).'
  - label: 'Krok 4 – Obwód całego wycinka'
    eq: 'Ob = 6\pi + 2 \cdot 9 = (6\pi + 18)\ \text{cm}'
result: 'Długość łuku wynosi **$6\pi\ \text{cm}$**, a cały obwód wycinka to **$(6\pi + 18)\ \text{cm}$**.'
```

```reveal
title: Zadanie 3 – zadania odwrotne
prompt: 'a) Długość okręgu wynosi $25\pi\ \text{cm}$. Oblicz jego średnicę i promień. b) Okrągły klomb otoczono obrzeżem o długości $62{,}8\ \text{m}$. Oblicz przybliżony promień klombu (przyjmij $\pi \approx 3{,}14$).'
hint: 'W podpunkcie a) porównaj $25\pi$ z $\pi d$; w podpunkcie b) podziel $62{,}8$ przez $2 \cdot 3{,}14 = 6{,}28$.'
steps:
  - label: 'Podpunkt a) – Wyznaczenie średnicy $d$'
    eq: '\pi d = 25\pi'
    op: 'Dzielimy obie strony przez $\pi$'
    why: 'Czynnik $\pi$ po obu stronach się skraca i od razu dostajemy średnicę.'
  - eq: 'd = 25\ \text{cm}'
    op: 'Dzielimy średnicę przez $2$, aby wyznaczyć promień'
    why: 'Promień stanowi połowę średnicy okręgu.'
  - eq: 'r = 25 : 2 = 12{,}5\ \text{cm}'
    op: 'W podpunkcie b) podstawiamy $\pi \approx 3{,}14$ i $L = 62{,}8\ \text{m}$ do wzoru $2\pi r = L$'
    why: 'Szukamy promienia $r$, gdy znamy przybliżoną długość całego obrzeża.'
  - label: 'Podpunkt b) – Równanie dla promienia klombu'
    eq: '2 \cdot 3{,}14 \cdot r \approx 62{,}8'
    op: 'Mnożymy $2 \cdot 3{,}14 = 6{,}28$'
    why: 'Upraszczamy współczynnik stojący przy niewiadomej $r$.'
  - eq: '6{,}28 \cdot r \approx 62{,}8'
    op: 'Dzielimy obie strony przez $6{,}28$'
    why: 'Przecinek przesuwa się dokładnie o jedno miejsce w prawo, więc wynik jest liczbą całkowitą.'
  - eq: 'r \approx 10\ \text{m}'
result: 'a) Średnica **$d = 25\ \text{cm}$**, promień **$r = 12{,}5\ \text{cm}$**; b) przybliżony promień klombu wynosi **$r \approx 10\ \text{m}$**.'
```

## Sprawdź się

```quiz
title: Liczba π, długość okręgu i łuku
questions:
  - question: 'Promień okręgu wynosi $7\ \text{cm}$. Jaka jest dokładna długość tego okręgu?'
    options:
      - text: '$14\pi\ \text{cm}$'
        correct: true
      - text: '$7\pi\ \text{cm}$'
        feedback: '$7\pi\ \text{cm}$ to długość okręgu o ŚREDNICY $7\ \text{cm}$ – dla promienia używamy $L = 2\pi r$!'
      - text: '$49\pi\ \text{cm}$'
        feedback: 'Nie podnosimy promienia do kwadratu ($r^2$ służy do pola koła, nie do długości okręgu!).'
      - text: '$14\ \text{cm}$'
        feedback: '$14\ \text{cm}$ to średnica okręgu – zapomniano pomnożyć przez $\pi$!'
    explanation: 'Ze wzoru $L = 2\pi r$ dla $r = 7\ \text{cm}$ otrzymujemy $L = 2 \cdot \pi \cdot 7 = 14\pi\ \text{cm}$.'
  - question: 'Średnica okręgu ma długość $10\ \text{cm}$. Jaka jest długość tego okręgu?'
    options:
      - text: '$10\pi\ \text{cm}$'
        correct: true
      - text: '$20\pi\ \text{cm}$'
        feedback: 'Uważaj! Podano ŚREDNICĘ ($d = 10\ \text{cm}$), więc $L = \pi d = 10\pi\ \text{cm}$ (promień to $5\ \text{cm}$).'
      - text: '$5\pi\ \text{cm}$'
        feedback: '$5\pi\ \text{cm}$ to połowa tego okręgu (półokrąg).'
      - text: '$25\pi\ \text{cm}$'
        feedback: '$25\pi\ \text{cm}^2$ to pole koła, a nie długość okręgu.'
    explanation: 'Gdy znamy średnicę $d = 10\ \text{cm}$, korzystamy wprost ze wzoru $L = \pi d = 10\pi\ \text{cm}$.'
  - question: 'Długość okręgu wynosi $30\pi\ \text{cm}$. Ile wynosi promień tego okręgu?'
    options:
      - text: '$15\ \text{cm}$'
        correct: true
      - text: '$30\ \text{cm}$'
        feedback: '$30\ \text{cm}$ to średnica okręgu – promień jest dwa razy krótszy!'
      - text: '$60\ \text{cm}$'
        feedback: 'Dzielimy przez $2\pi$, a nie mnożymy przez $2$.'
      - text: '$15\pi\ \text{cm}$'
        feedback: 'Po podzieleniu $30\pi$ przez $2\pi$ liczba $\pi$ się skraca!'
    explanation: |
      Zapisujemy równanie ze wzoru na długość okręgu:

      $$
      2\pi r = 30\pi
      $$

      Dzielimy obie strony przez $2\pi$:

      $$
      r = 15\ \text{cm}
      $$
  - question: 'Jaka jest długość łuku opartego na kącie środkowym $90^\circ$ w okręgu o promieniu $8\ \text{cm}$?'
    options:
      - text: '$4\pi\ \text{cm}$'
        correct: true
      - text: '$16\pi\ \text{cm}$'
        feedback: '$16\pi\ \text{cm}$ to długość CAŁEGO okręgu – kąt $90^\circ$ to jego czwarta część!'
      - text: '$8\pi\ \text{cm}$'
        feedback: '$8\pi\ \text{cm}$ to połowa okręgu ($180^\circ$), a $90^\circ$ to ćwiartka.'
      - text: '$2\pi\ \text{cm}$'
        feedback: 'Cały okrąg ma $2\pi \cdot 8 = 16\pi\ \text{cm}$, a ćwiartka to $16\pi : 4 = 4\pi\ \text{cm}$.'
    explanation: |
      Kąt $90^\circ$ to $\frac{1}{4}$ całego okręgu. Najpierw liczymy cały okrąg:

      $$
      L = 2\pi \cdot 8 = 16\pi\ \text{cm}
      $$

      Następnie bierzemy jedną czwartą tej długości:

      $$
      l = \frac{1}{4} \cdot 16\pi = 4\pi\ \text{cm}
      $$
  - question: 'Jaki jest obwód półkola o promieniu $6\ \text{cm}$?'
    options:
      - text: '$(6\pi + 12)\ \text{cm}$'
        correct: true
      - text: '$6\pi\ \text{cm}$'
        feedback: '$6\pi\ \text{cm}$ to długość samego łuku (półokręgu) – pamiętaj dodać średnicę ($12\ \text{cm}$) zamykającą półkole!'
      - text: '$(6\pi + 6)\ \text{cm}$'
        feedback: 'Prosty odcinek zamykający półkole to cała ŚREDNICA ($2 \cdot 6 = 12\ \text{cm}$), a nie jeden promień!'
      - text: '$(12\pi + 12)\ \text{cm}$'
        feedback: '$12\pi\ \text{cm}$ to cały okrąg, a półkole ma tylko połowę okręgu ($6\pi\ \text{cm}$).'
    explanation: |
      Obwód półkola składa się z półokręgu ($\pi r$) oraz średnicy ($2r$):

      $$
      l = \pi \cdot 6 = 6\pi\ \text{cm}
      $$

      $$
      d = 2 \cdot 6 = 12\ \text{cm}
      $$

      Dodajemy oba fragmenty brzegu:

      $$
      Ob = (6\pi + 12)\ \text{cm}
      $$
```

## Podsumowanie

- **Okrąg** to sama linia brzegowa, a **koło** to okrąg razem z wnętrzem. Średnica jest dwa razy dłuższa od promienia ($d = 2r$).
- **Liczba $\pi$** to stały dla wszystkich okręgów stosunek długości okręgu do jego średnicy: $\frac{L}{d} = \pi \approx 3{,}14159\dots$
- **Długość okręgu** obliczamy ze wzoru **$L = \pi d = 2\pi r$**, a **długość łuku** o kącie środkowym $\alpha$ jako ułamek całego okręgu: **$l = \frac{\alpha}{360^\circ} \cdot 2\pi r$**.
- Gdy chcesz mieć wynik całkowicie dokładny, zostaw w odpowiedzi **$\pi$**; w zadaniach praktycznych użyj klawisza $\pi$ na kalkulatorze (albo wskazanego przybliżenia, np. $3{,}14$).
- W **zadaniu odwrotnym**, mając długość okręgu $L$, wyznaczasz średnicę $d = \frac{L}{\pi}$ i promień $r = \frac{L}{2\pi}$.
