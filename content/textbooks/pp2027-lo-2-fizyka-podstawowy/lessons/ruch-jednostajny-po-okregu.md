---
title: "Ruch po okręgu: okres T, częstotliwość f i prędkość liniowa"
requirements: ["VII.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego ciało jadące po okręgu ze stałą szybkością jest w ruchu przyspieszonym,
  - uzasadnisz doświadczalnie, dlaczego wektor prędkości liniowej jest zawsze styczny do okręgu,
  - powiążesz okres T, częstotliwość f, promień r i prędkość liniową v z ich angielskimi odpowiednikami,
  - obliczysz okres, częstotliwość i prędkość liniową w realnych przykładach technicznych i astronomicznych.
keywords: [ruch jednostajny po okręgu, okres, częstotliwość, prędkość liniowa, wektor styczny, promień okręgu, przyspieszenie dośrodkowe, obr./min]
---

## Paradoks ronda: jak można przyspieszać, trzymając równo 50 km/h?

Wjeżdżasz samochodem na duże, okrągłe rondo. Przez cały czas utrzymujesz wskazówkę prędkościomierza idealnie na $50\text{ km/h}$ – nie wciskasz gazu mocniej i nie dotykasz hamulca. Ktoś siedzący obok pyta: „Czy ten samochód właśnie przyspiesza?”.

Codzienna intuicja krzyczy: „Oczywiście, że nie! Przecież cały czas jedziemy $50\text{ km/h}$!”. Tymczasem fizyka odpowiada stanowczo: **tak – samochód na rondzie bez przerwy jest w ruchu przyspieszonym!**

Jak to możliwe? Wyjaśnienie kryje się w najważniejszej lekcji pierwszego rozdziału: **prędkość jest wektorem**.

Popatrz na to rondo z góry:

```scene
model: fizyka/zakret-i-sila-dosrodkowa
title: 'Rondo z lotu ptaka: licznik stoi, strzałka się obraca'
caption: 'Widok z góry. Niebieska strzałka to wektor prędkości samochodu. Film jest przyspieszony 6 razy; liczby są prawdziwe. Samochód jest narysowany większy, niż wynika ze skali ronda.'
height: 460
markers: false
params: { obiekt: auto, m: 1200, pokaz: okres, nawierzchnia: sucha, rmax: 60 }
controls:
  - { id: v, label: Szybkość, type: slider, min: 5, max: 14, step: 1, value: 14, unit: 'm/s' }
  - { id: r, label: Promień ronda, type: slider, min: 30, max: 60, step: 5, value: 50, unit: m }
  - { id: sila, label: 'Pokaż siłę, która zakrzywia tor', type: toggle, value: false }
steps:
  - title: Licznik ani drgnie
    text: 'Samochód jedzie po rondzie o promieniu 50 m z szybkością $14\ \text{m/s}$, czyli ok. $50\ \text{km/h}$. Długość niebieskiej strzałki jest przez cały czas taka sama – to właśnie pokazuje prędkościomierz.'
    state: { v: 14, r: 50, sila: false }
  - title: Ale strzałka się obraca
    text: 'Zatrzymaj film w kilku miejscach. Na dole ronda strzałka celuje w prawo, ćwierć okrążenia dalej – w górę, potem w lewo. **Kierunek** wektora $\vec{v}$ zmienia się bez przerwy, więc $\Delta\vec{v} \neq \vec{0}$: samochód ma przyspieszenie, choć szybkość jest stała.'
    focus: predkosc
    state: { v: 14, r: 50, sila: false }
  - title: Zawsze po stycznej
    text: 'W każdym punkcie strzałka dotyka okręgu tylko „bokiem”: jest **styczna** do toru i prostopadła do promienia $r$ (linia przerywana od środka).'
    state: { v: 14, r: 50, sila: false }
  - title: Co zagina tor?
    text: 'Włączona różowa strzałka to siła tarcia opon o asfalt. Celuje w środek ronda – prostopadle do prędkości, więc nie zmienia jej wartości, tylko **kierunek**. Tam, dokąd celuje siła, celuje też przyspieszenie: do środka okręgu. Więcej o tej sile – w następnej lekcji.'
    focus: sila-dosrodkowa
    state: { v: 14, r: 50, sila: true }
  - title: Jedno okrążenie
    text: 'Obwód ronda to $2\pi r = 2\pi \cdot 50\ \text{m} \approx 314\ \text{m}$. Przy $14\ \text{m/s}$ okrążenie trwa $T \approx 22{,}4\ \text{s}$ – ten czas za chwilę nazwiemy **okresem**.'
    state: { v: 14, r: 50, sila: false }
  - title: Twoja kolej
    text: 'Zmniejsz szybkość do $7\ \text{m/s}$. Przewidź, ile potrwa okrążenie, i sprawdź w scenie. A co się stanie z czasem okrążenia, gdy przy tej samej szybkości zmniejszysz promień ronda?'
    state: { v: 7, r: 50, sila: false }
parts:
  - id: cialo
    name: Samochód
    text: 'Jedzie ze stałą szybkością – prędkościomierz pokazuje cały czas to samo.'
  - id: predkosc
    name: Wektor prędkości
    text: 'Styczny do okręgu, prostopadły do promienia. Jego długość jest stała, kierunek ciągle się zmienia.'
  - id: tor
    name: Jezdnia ronda
    text: 'Okrąg o promieniu $r$. Jedno okrążenie to droga $2\pi r$.'
  - id: promien
    name: Promień
    text: 'Odcinek od środka ronda do samochodu, zawsze prostopadły do prędkości.'
  - id: srodek
    name: Środek ronda
    text: 'W tę stronę celuje przyspieszenie samochodu.'
  - id: sila-dosrodkowa
    name: Siła zakrzywiająca tor
    text: 'Tarcie opon o asfalt, skierowane do środka ronda. Bez niej samochód pojechałby prosto.'
  - id: bilans
    name: Liczby
    text: 'Czas jednego okrążenia $T = \frac{2\pi r}{v}$ i liczba okrążeń na sekundę $f = \frac{1}{T}$ dla ustawionych wartości.'
```

## Głębokie „dlaczego?” 1: stała szybkość to nie stała prędkość

Prędkościomierz na desce rozdzielczej pokazuje wyłącznie **szybkość** (ang. *speed* – samą wartość liczbową $v = 50\text{ km/h}$). Natomiast fizyczna **prędkość** (ang. *velocity*, $\vec{v}$) to strzałka mająca wartość, kierunek i zwrot.

Obserwuj tę strzałkę podczas jazdy po rondzie:

- Gdy jesteś na wschodniej krawędzi ronda, wektor $\vec{v}$ celuje na **północ**.
- Ćwierć obrotu dalej (na północy ronda) ta sama strzałka celuje już na **zachód**.
- Po kolejnej ćwiartce obrotu wskazuje **południe**.

Długość strzałki nie zmieniła się ani o milimetr, ale **zmienił się jej kierunek**! A skoro wektor prędkości w dowolnej chwili późniejszej jest inny niż wcześniej ($\Delta \vec{v} \neq \vec{0}$ w każdym przedziale $\Delta t$), to z definicji przyspieszenia $\vec{a} = \frac{\Delta \vec{v}}{\Delta t}$ wynika, że ciało **ma niezerowe przyspieszenie**.

Dlaczego to przyspieszenie celuje akurat **do środka okręgu**, a nie do przodu czy na zewnątrz? Zobacz to na dwóch sąsiednich chwilach bardzo blisko siebie: gdy przystawisz wektor prędkości przed skrętem ($\vec{v}_1$) i po minimalnym skręcie ($\vec{v}_2$) do jednego wspólnego początku, oba mają równą długość, ale $\vec{v}_2$ jest lekko odchylony do wnętrza okręgu. Krótka strzałka zmiany prędkości $\Delta \vec{v} = \vec{v}_2 - \vec{v}_1$ łącząca grot $\vec{v}_1$ z grotem $\vec{v}_2$ jest więc ustawiona prostopadle do toru – dokładnie **ku środkowi okręgu**!

W **ruchu jednostajnym po okręgu** (ang. *uniform circular motion*) przyspieszenie nie zmienia szybkości ciała, lecz nieustannie „zakręca” kierunek wektora prędkości w stronę środka okręgu (dlatego nazywamy je **przyspieszeniem dośrodkowym**, ang. *centripetal acceleration* – jego przyczynę, czyli siłę dośrodkową, poznasz dokładnie w kolejnym rozdziale).

## Głębokie „dlaczego?” 2: czemu wektor prędkości jest zawsze styczny do okręgu?

Zanim przeczytasz odpowiedź, sprawdź ją na modelu ciężarka kręconego na lince:

```scene
model: fizyka/zakret-i-sila-dosrodkowa
title: 'Ciężarek na lince: dokąd poleci po przecięciu?'
caption: 'Widok z góry na gładki stół. Film jest zwolniony 3 razy; liczby są prawdziwe. Linkę przetniesz przyciskiem w scenie albo przełącznikiem pod nią.'
height: 460
markers: false
params: { obiekt: ciezarek, m: 0.5, pokaz: okres, sila: false }
controls:
  - { id: v, label: Szybkość ciężarka, type: slider, min: 1, max: 6, step: 0.5, value: 4, unit: 'm/s' }
  - { id: r, label: Długość linki, type: slider, min: 0.4, max: 1.2, step: 0.1, value: 0.8, unit: m }
  - { id: przecieta, label: Przetnij linkę po 1¼ okrążenia, type: toggle, value: false }
  - { id: drugi, label: Drugi ciężarek w połowie linki, type: toggle, value: false }
steps:
  - title: Kręcimy
    text: 'Ciężarek krąży po okręgu o promieniu $0{,}8\ \text{m}$ z szybkością $4\ \text{m/s}$. Niebieska strzałka prędkości jest w każdej chwili styczna do okręgu.'
    state: { v: 4, r: 0.8, przecieta: false, drugi: false }
  - title: Pytanie
    text: 'Za chwilę, gdy ciężarek będzie po prawej stronie okręgu i będzie poruszał się w górę rysunku, nożyczki przetną linkę. Dokąd poleci: w prawo (od środka), dalej po łuku czy prosto w górę? Zdecyduj, zanim przejdziesz dalej.'
    state: { v: 4, r: 0.8, przecieta: false, drugi: false }
  - title: Sprawdź
    text: 'Po przecięciu nic już nie zagina toru, więc ciężarek leci tam, dokąd w tej chwili celowała strzałka prędkości: **po prostej stycznej** do okręgu, ze stałą szybkością $4\ \text{m/s}$. Nie na zewnątrz wzdłuż promienia i nie po łuku.'
    state: { v: 4, r: 0.8, przecieta: true, drugi: false }
  - title: Okres i częstotliwość
    text: 'Jedno okrążenie to droga $2\pi r$. Dzielimy ją przez szybkość: $T = \frac{2\pi \cdot 0{,}8}{4} \approx 1{,}26\ \text{s}$. W ciągu sekundy ciężarek robi więc $f = \frac{1}{T} \approx 0{,}80$ okrążenia.'
    state: { v: 4, r: 0.8, przecieta: false, drugi: false }
  - title: Dwa ciężarki na jednej lince
    text: 'Fioletowy ciężarek jest przywiązany w połowie linki. Oba kończą okrążenie w tej samej chwili (ten sam okres $T$), ale fioletowy ma dwa razy krótszy okrąg do przebycia – jego prędkość liniowa to $2\ \text{m/s}$, połowa prędkości zewnętrznego.'
    focus: drugie-cialo
    state: { v: 4, r: 0.8, przecieta: false, drugi: true }
  - title: Twoja kolej
    text: 'Wydłuż linkę do $1{,}2\ \text{m}$, nie zmieniając szybkości. Przewidź, czy okres wzrośnie, czy zmaleje – i ile razy. Sprawdź w scenie.'
    state: { v: 4, r: 1.2, przecieta: false, drugi: false }
parts:
  - id: cialo
    name: Ciężarek
    text: 'Ślizga się po gładkim stole; w poziomie działa na niego tylko linka.'
  - id: predkosc
    name: Wektor prędkości
    text: 'Styczny do okręgu. Po przecięciu linki ciężarek leci dokładnie wzdłuż niego.'
  - id: promien
    name: Linka
    text: 'Ma długość $r$ – to promień okręgu. Jest zawsze prostopadła do prędkości.'
  - id: srodek
    name: Kołek
    text: 'Środek okręgu: tu przywiązana jest linka.'
  - id: styczna
    name: Styczna
    text: 'Prosta dotykająca okręgu w jednym punkcie, prostopadła do promienia. To tor ciężarka po przecięciu linki.'
  - id: drugie-cialo
    name: Ciężarek w połowie linki
    text: 'Ten sam okres i częstotliwość, dwa razy mniejszy promień – więc dwa razy mniejsza prędkość liniowa.'
  - id: bilans
    name: Liczby
    text: 'Okres $T = \frac{2\pi r}{v}$ i częstotliwość $f = \frac{1}{T}$ dla ustawionych wartości.'
```

Wyobraź sobie dwa bardzo konkretne obrazy:

1. **Ciężarek na sznurku:** kręcisz małym ciężarkiem na lince w płaszczyźnie poziomej i w pewnym ułamku sekundy nagle puszczasz linkę. W którą stronę poleci ciężarek? Wiele osób intuicyjnie obstawia „na zewnątrz wzdłuż promienia” albo „jeszcze trochę po łuku”. Tymczasem w chwili puszczenia linki nic już nie zakręca ciężarka – leci on dalej dokładnie w tym kierunku, w którym poruszał się tuż przed puszczeniem, czyli **po prostej stycznej do okręgu** (prostopadłej do promienia w punkcie puszczenia)!
2. **Iskry ze szlifierki kątowej i krople z mokrego koła roweru:** rozgrzane drobinki metalu odrywające się od wirującej tarczy szlifierki (albo krople wody z opony roweru) nigdy nie kreślą spirali – tworzą idealnie **proste smugi styczne** do brzegu tarczy.

```text
                       v (styczna na polnocy)
                    <==========*
                          .  90|  .
                       .       | r    .
                     .         |        .
               v    *----------+---------*    ^ v
           (w dol)  | .        O       . |    | (w gore)
                    v   .             .       |
                          .         .
                             *==========>
                                 v (styczna na poludniu)

  W kazdym punkcie wektor predkosci liniowej v jest STYCZNY do okregu
  i PROSTOPADLY do promienia r (kat 90 stopni).
```

## Język ruchu po okręgu: T, f, r oraz v

Aby dokładnie obliczać parametry ruchu po okręgu, potrzebujemy zaledwie czterech wielkości. Zobacz ich polskie i angielskie nazwy – jak zwykle litery we wzorach biorą się wprost z języka angielskiego:

| Wielkość (polski) | Nazwa angielska / źródło | Symbol | Jednostka SI | Sens fizyczny |
| --- | --- | --- | --- | --- |
| okres | *period* (od *Time*) | $T$ | sekunda ($\text{s}$) | czas **jednego pełnego** okrążenia ($T = \frac{t}{N}$) |
| częstotliwość | *frequency* | $f$ | herc ($\text{Hz} = \frac{1}{\text{s}}$, od H. Hertza) | liczba pełnych okrążeń w **jednej sekundzie** ($f = \frac{N}{t}$ oraz $f = \frac{1}{T}$) |
| promień okręgu | *radius* | $r$ | metr ($\text{m}$) | odległość ciała od środka (osi) obrotu |
| prędkość liniowa | *linear velocity* (wartość: *linear / tangential speed*) | $\vec{v}$ (wartość $v$) | metr na sekundę ($\text{m/s}$) | długość łuku pokonywana w jednostce czasu |

Wyprowadźmy wzór na prędkość liniową bez żadnego kucia na pamięć:

```derivation
title: 'Wyprowadzenie: dwa wzory na prędkość liniową'
task: 'v = \frac{2 \pi r}{T} \quad \text{oraz} \quad v = 2 \pi r f'
idea: 'Z podstawówki znasz prędkość jako drogę podzieloną przez czas: $v = \frac{s}{t}$. Na okręgu bierzemy najwygodniejszy kawałek ruchu – jedno pełne okrążenie: jego droga to obwód okręgu, a czas to okres $T$.'
steps:
  - eq: 'v = \frac{s}{t}'
    op: 'Bierzemy jedno pełne okrążenie: czas $t = T$'
    why: 'Szybkość jest stała, więc każdy kawałek ruchu daje ten sam wynik. Jedno okrążenie jest najwygodniejsze, bo znamy i jego długość, i czas trwania.'
  - eq: 'v = \frac{s}{T}'
    op: 'Droga jednego okrążenia to obwód okręgu: $s = 2 \pi r$'
    why: 'W czasie $T$ ciało obiega cały okrąg o promieniu $r$, a długość okręgu to $2 \pi r$ – wzór z matematyki.'
  - eq: 'v = \frac{2 \pi r}{T}'
    op: 'Dzielenie przez $T$ zapisujemy jako mnożenie przez $\frac{1}{T}$'
    why: 'Podzielić przez liczbę to to samo, co pomnożyć przez jej odwrotność – jak $\frac{6}{2} = 6 \cdot \frac{1}{2}$.'
  - eq: 'v = 2 \pi r \cdot \frac{1}{T}'
    op: 'Zastępujemy $\frac{1}{T}$ częstotliwością $f$'
    why: 'Okres mówi, ile sekund trwa jedno okrążenie, a częstotliwość – ile okrążeń mieści się w jednej sekundzie. To odwrotności: $f = \frac{1}{T}$ (np. obrót w $\frac{1}{4}\text{ s}$ to $4$ obroty na sekundę).'
final: 'v = \frac{2 \pi r}{T} = 2 \pi r f'
result: 'Oba wzory opisują tę samą prędkość liniową na okręgu – wybieramy postać z okresem $T$ albo z częstotliwością $f$, zależnie od danych w zadaniu.'
```

```callout
kind: definicja
title: Związki w ruchu jednostajnym po okręgu
text: |
  Okres $T$ i częstotliwość $f$ są swoimi odwrotnościami: $f = \frac{1}{T}$ oraz $T = \frac{1}{f}$.

  Wartość prędkości liniowej (stycznej do okręgu) wyrażamy przez okres:

  $$
  v = \frac{2\pi r}{T}
  $$

  albo równoważnie przez częstotliwość:

  $$
  v = 2\pi r f
  $$
```

```callout
kind: zapamietaj
title: Zagadka karuzeli – ten sam okres, różne prędkości!
text: |
  Wyobraź sobie dwie osoby na obracającej się karuzeli: jedna siedzi blisko środka (mały promień $r_1$), a druga na samej krawędzi (duży promień $r_2 = 2r_1$). Obie robią pełne kółko w **dokładnie tym samym czasie**, więc mają **identyczny okres $T$** i **identyczną częstotliwość $f$**. Jednak osoba przy krawędzi musi w tym samym czasie pokonać dwa razy dłuższy obwód – dlatego jej **prędkość liniowa $v$ jest dwa razy większa**!
```

## Trzy przykłady ze świata rzeczywistego (z obliczeniami)

### Przykład 1: Bęben pralki na wirowaniu 1200 obr./min

Nowoczesna pralka wiruje z prędkością obrotową $1\,200\text{ obr./min}$ (w instrukcjach technicznych zobaczysz też angielski skrót *rpm* – *revolutions per minute*). Promień bębna wynosi $r = 25\text{ cm}$ (czyli $0{,}25\text{ m}$). Jak szybko pędzi mokra skarpetka przyciśnięta do ścianki bębna?

```derivation
title: 'Przykład 1 – Prędkość liniowa w wirującym bębnie pralki'
intro: 'Dane: $1\,200$ obrotów na minutę, promień bębna $r = 0{,}25\text{ m}$, $\pi \approx 3{,}14$. Szukane: częstotliwość $f$, okres $T$ i prędkość liniowa $v$ skarpetki przy ściance bębna.'
idea: 'Najpierw zamieniamy obroty na minutę na jednostki SI: ile obrotów przypada na jedną sekundę ($f$) i ile trwa jeden obrót ($T$). Prędkość liniowa to droga w ciągu sekundy: w każdej sekundzie skarpetka $f$ razy obiega obwód $2 \pi r$, stąd $v = 2 \pi r f$.'
parts:
  - label: 'a) częstotliwość $f$'
    task: 'f = \frac{N}{t}'
    steps:
      - eq: 'f = \frac{1\,200}{60\text{ s}}'
        op: 'Dzielimy: $1\,200 : 60 = 20$'
        why: 'Częstotliwość to liczba obrotów w jednej sekundzie. Minuta ma $60\text{ s}$, a bęben kręci się równo, więc $1\,200$ obrotów rozkłada się po równo na $60$ sekund.'
      - eq: 'f = 20\ \frac{1}{\text{s}}'
        op: 'Jednostkę $\frac{1}{\text{s}}$ nazywamy hercem'
        why: '$1\text{ Hz}$ to jeden obrót na sekundę – „na sekundę” zapisujemy jako $\frac{1}{\text{s}}$.'
    final: 'f = 20\text{ Hz}'
  - label: 'b) okres $T$'
    task: 'T = \frac{1}{f}'
    steps:
      - eq: 'T = \frac{1}{20\text{ Hz}} = \frac{1}{20}\text{ s}'
        op: 'Zamieniamy ułamek na dziesiętny: $\frac{1}{20} = \frac{5}{100}$'
        why: 'Okres to czas jednego obrotu. Skoro w sekundzie mieści się $20$ obrotów, jeden trwa dwudziestą część sekundy. Z jednostek: $\frac{1}{\text{Hz}} = \frac{1}{1/\text{s}} = \text{s}$.'
    final: 'T = 0{,}05\text{ s}'
  - label: 'c) prędkość liniowa $v$'
    task: 'v = 2 \pi r f'
    steps:
      - eq: 'v \approx 2 \cdot 3{,}14 \cdot 0{,}25\text{ m} \cdot 20\ \frac{1}{\text{s}}'
        op: 'Grupujemy wygodnie: $2 \cdot 0{,}25 \cdot 20 = 10$'
        why: 'Kolejność mnożenia nie ma znaczenia, więc najpierw mnożymy liczby, które dają okrągły wynik. Jednostki: $\text{m} \cdot \frac{1}{\text{s}} = \text{m/s}$ – wychodzi prędkość.'
      - eq: 'v \approx 10 \cdot 3{,}14\ \frac{\text{m}}{\text{s}} = 31{,}4\ \frac{\text{m}}{\text{s}}'
        op: 'Zamieniamy na $\text{km/h}$: mnożymy przez $3{,}6$'
        why: 'W godzinie jest $3\,600\text{ s}$, więc $1\text{ m/s}$ to $3\,600\text{ m}$ na godzinę, czyli $3{,}6\text{ km/h}$. W $\text{km/h}$ łatwiej porównać wynik z prędkością samochodu.'
      - eq: 'v \approx 31{,}4 \cdot 3{,}6\ \frac{\text{km}}{\text{h}}'
    final: 'v \approx 31{,}4\ \frac{\text{m}}{\text{s}} \approx 113\ \frac{\text{km}}{\text{h}}'
result: 'Mokra skarpetka pędzi przy ściance bębna z prędkością **$31{,}4\text{ m/s}$** (ok. **$113\text{ km/h}$**) – tyle co samochód na drodze ekspresowej!'
```

### Przykład 2: Wskazówki zegara ściennego

W zwykłym zegarze analogowym każda wskazówka ma inny okres:

- wskazówka **sekundowa**: $T = 60\text{ s}$,
- wskazówka **minutowa**: $T = 60\text{ min}$ ($3\,600\text{ s}$),
- wskazówka **godzinowa**: $T = 12\text{ h}$ ($43\,200\text{ s}$).

```derivation
title: 'Przykład 2 – Prędkość liniowa czubka wskazówki sekundowej'
intro: 'Dane: długość wskazówki $r = 15\text{ cm} = 0{,}15\text{ m}$, okres $T = 60\text{ s}$, $\pi \approx 3{,}14$. Szukane: prędkość liniowa czubka wskazówki.'
task: 'v = \frac{2 \pi r}{T}'
idea: 'Czubek wskazówki zatacza okrąg o promieniu równym długości wskazówki i obiega go raz na minutę. Znamy okres, więc bierzemy wzór z $T$: obwód tarczy (droga jednego obiegu) dzielimy przez czas jednego obiegu.'
steps:
  - eq: 'v \approx \frac{2 \cdot 3{,}14 \cdot 0{,}15\text{ m}}{60\text{ s}}'
    op: 'Liczymy obwód w liczniku: $2 \cdot 0{,}15 = 0{,}3$, a $0{,}3 \cdot 3{,}14 = 0{,}942$'
    why: 'Licznik to droga, którą czubek przebywa w ciągu minuty. Promień zamieniliśmy na metry, żeby wynik wyszedł w $\text{m/s}$.'
  - eq: 'v \approx \frac{0{,}942\text{ m}}{60\text{ s}} = 0{,}0157\ \frac{\text{m}}{\text{s}}'
    op: 'Zamieniamy na centymetry: $1\text{ m} = 100\text{ cm}$'
    why: 'Tak małą liczbę trudno sobie wyobrazić. W centymetrach od razu widać, że czubek przesuwa się o półtora centymetra na sekundę.'
  - eq: 'v \approx 0{,}0157 \cdot 100\ \frac{\text{cm}}{\text{s}}'
final: 'v \approx 0{,}0157\ \frac{\text{m}}{\text{s}} = 1{,}57\ \frac{\text{cm}}{\text{s}}'
result: 'Czubek wskazówki sekundowej przesuwa się po tarczy ze stałą szybkością około **$0{,}0157\text{ m/s}$**, czyli **$1{,}57\text{ cm/s}$**.'
```

### Przykład 3: Obrót Ziemi na równiku i w Polsce

Ziemia obraca się wokół własnej osi z okresem jednej doby: $T \approx 24\text{ h}$ (ściślej doba gwiazdowa trwa $23\text{ h } 56\text{ min}$, w prostych szacunkach przyjmujemy $24\text{ h}$).

```derivation
title: 'Przykład 3 – Prędkość liniowa powierzchni Ziemi na równiku i w Polsce'
intro: 'Dane: okres obrotu Ziemi $T = 24\text{ h}$; równik – promień $R_{\text{Z}} \approx 6\,378\text{ km}$, obwód ok. $40\,074\text{ km}$; Polska (szerokość ok. $52^\circ\text{ N}$) – promień równoleżnika $r \approx R_{\text{Z}} \cdot \cos 52^\circ$, czyli ok. $3\,930\text{ km}$, a obwód ok. $24\,690\text{ km}$. Szukane: prędkość liniowa punktu na równiku i w Polsce.'
idea: 'Każdy punkt Ziemi w ciągu doby zatacza jeden okrąg wokół osi obrotu – ale nie wszystkie te okręgi są równe. Prędkość to droga przez czas: obwód okręgu dzielimy przez $T = 24\text{ h}$, a potem zamieniamy $\text{km/h}$ na $\text{m/s}$.'
parts:
  - label: 'a) równik'
    task: 'v_{\text{równik}} = \frac{2 \pi R_{\text{Z}}}{T}'
    steps:
      - eq: 'v_{\text{równik}} \approx \frac{40\,074\text{ km}}{24\text{ h}}'
        op: 'Dzielimy: $40\,074 : 24 \approx 1\,670$'
        why: 'Punkt na równiku jest najdalej od osi obrotu, więc zatacza największy okrąg – cały równik. Kilometry dzielone przez godziny od razu dają $\text{km/h}$.'
      - eq: 'v_{\text{równik}} \approx 1\,670\ \frac{\text{km}}{\text{h}}'
        op: 'Zamieniamy na $\text{m/s}$: dzielimy przez $3{,}6$'
        why: '$1\text{ km/h}$ to $1\,000\text{ m}$ w ciągu $3\,600\text{ s}$, czyli $3{,}6$ razy mniej niż $1\text{ m/s}$.'
      - eq: 'v_{\text{równik}} \approx \frac{1\,670}{3{,}6}\ \frac{\text{m}}{\text{s}}'
    final: 'v_{\text{równik}} \approx 1\,670\ \frac{\text{km}}{\text{h}} \approx 464\ \frac{\text{m}}{\text{s}}'
  - label: 'b) Polska ($52^\circ\text{ N}$)'
    task: 'v_{\text{Polska}} = \frac{2 \pi r}{T}'
    steps:
      - eq: 'v_{\text{Polska}} \approx \frac{24\,690\text{ km}}{24\text{ h}}'
        op: 'Dzielimy: $24\,690 : 24 \approx 1\,030$'
        why: 'Polska leży bliżej osi obrotu niż równik, więc w tym samym czasie $24\text{ h}$ zatacza mniejszy okrąg – równoleżnik o obwodzie ok. $24\,690\text{ km}$. Ten sam czas, krótsza droga – mniejsza prędkość.'
      - eq: 'v_{\text{Polska}} \approx 1\,030\ \frac{\text{km}}{\text{h}}'
        op: 'Zamieniamy na $\text{m/s}$: dzielimy przez $3{,}6$'
      - eq: 'v_{\text{Polska}} \approx \frac{1\,030}{3{,}6}\ \frac{\text{m}}{\text{s}}'
    final: 'v_{\text{Polska}} \approx 1\,030\ \frac{\text{km}}{\text{h}} \approx 286\ \frac{\text{m}}{\text{s}}'
result: 'Dokładnie tak jak na karuzeli: równik i Polska mają ten sam okres $T = 24\text{ h}$, lecz na równiku prędkość liniowa wynosi ok. **$1\,670\text{ km/h}$** ($464\text{ m/s}$ – szybciej niż dźwięk w powietrzu, $340\text{ m/s}$), w Polsce ok. **$1\,030\text{ km/h}$** ($286\text{ m/s}$), a dokładnie na biegunie ($r = 0$) wynosi zero!'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Koło roweru na ścieżce'
prompt: 'Koło roweru ma promień $r = 35\text{ cm}$ i podczas równomiernej jazdy wykonuje $180$ pełnych obrotów w ciągu jednej minuty. Oblicz częstotliwość $f$, okres $T$ oraz prędkość liniową punktu na bieżniku opony (w $\text{m/s}$ i $\text{km/h}$). Przyjmij $\pi \approx 3{,}14$.'
hint: 'Zamień najpierw promień na metry ($0{,}35\text{ m}$) i minutę na sekundy ($60\text{ s}$). Częstotliwość to liczba obrotów podzielona przez czas w sekundach, a prędkość liniowa to $v = 2\pi r f$.'
intro: 'Dane w jednostkach SI: $r = 35\text{ cm} = 0{,}35\text{ m}$, $N = 180$ obrotów w czasie $t = 1\text{ min} = 60\text{ s}$, $\pi \approx 3{,}14$.'
idea: 'Częstotliwość to liczba obrotów na sekundę, okres – czas jednego obrotu (odwrotność częstotliwości). Prędkość liniowa to droga w ciągu sekundy: $f$ razy obwód koła, czyli $v = 2 \pi r f$.'
parts:
  - label: 'a) częstotliwość $f$'
    task: 'f = \frac{N}{t}'
    steps:
      - eq: 'f = \frac{180}{60\text{ s}}'
        op: 'Dzielimy: $180 : 60 = 3$; $\frac{1}{\text{s}} = \text{Hz}$'
        why: 'Koło obraca się równomiernie, więc $180$ obrotów rozkłada się po równo na $60$ sekund – w każdej sekundzie wypadają $3$ obroty.'
    final: 'f = 3\text{ Hz}'
  - label: 'b) okres $T$'
    task: 'T = \frac{1}{f}'
    steps:
      - eq: 'T = \frac{1}{3\text{ Hz}} = \frac{1}{3}\text{ s}'
        op: 'Zaokrąglamy do dwóch miejsc po przecinku'
        why: 'Skoro w każdej sekundzie mieszczą się $3$ obroty, jeden obrót trwa trzecią część sekundy. Z jednostek: $\frac{1}{\text{Hz}} = \text{s}$.'
    final: 'T \approx 0{,}33\text{ s}'
  - label: 'c) prędkość liniowa $v$'
    task: 'v = 2 \pi r f'
    steps:
      - eq: 'v \approx 2 \cdot 3{,}14 \cdot 0{,}35\text{ m} \cdot 3\text{ Hz}'
        op: 'Grupujemy: $2 \cdot 0{,}35 \cdot 3 = 2{,}1$, potem $2{,}1 \cdot 3{,}14$'
        why: 'W każdej sekundzie punkt na oponie $3$ razy obiega obwód koła $2 \pi r$. Gdy koło toczy się bez poślizgu, przy każdym obrocie rower przesuwa się dokładnie o ten obwód – dlatego prędkość liniowa bieżnika to szybkość jazdy roweru. Jednostki: $\text{m} \cdot \text{Hz} = \text{m} \cdot \frac{1}{\text{s}} = \text{m/s}$.'
      - eq: 'v \approx 6{,}59\ \frac{\text{m}}{\text{s}}'
        op: 'Zamieniamy na $\text{km/h}$: mnożymy przez $3{,}6$'
        why: 'W godzinie jest $3\,600\text{ s}$, więc $1\text{ m/s}$ to $3\,600\text{ m}$ na godzinę, czyli $3{,}6\text{ km/h}$ – jednostka z licznika rowerowego.'
      - eq: 'v \approx 6{,}59 \cdot 3{,}6\ \frac{\text{km}}{\text{h}}'
    final: 'v \approx 6{,}59\ \frac{\text{m}}{\text{s}} \approx 23{,}7\ \frac{\text{km}}{\text{h}}'
result: 'Częstotliwość koła wynosi **$3\text{ Hz}$**, okres około **$0{,}33\text{ s}$**, a prędkość liniowa punktu na oponie (i szybkość roweru) to około **$6{,}59\text{ m/s}$** (**$23{,}7\text{ km/h}$**).'
```

```reveal
title: 'Zadanie 2: Diabelski młyn i lampka w połowie ramienia'
prompt: 'Koło widokowe (diabelski młyn) ma promień $r = 20\text{ m}$ i wykonuje jeden pełny obrót w czasie $T = 80\text{ s}$. Oblicz częstotliwość obrotu oraz prędkość liniową pasażera w wagoniku na brzegu koła ($\pi \approx 3{,}14$). Jaki okres i jaką prędkość liniową ma ozdobna lampka zamontowana na ramieniu konstrukcji dokładnie w połowie promienia ($r_2 = 10\text{ m}$)?'
hint: 'Dla wagonika policz $f = \frac{1}{T}$ oraz $v = \frac{2\pi r}{T}$. Zastanów się, czy lampka przykręcona do tej samej sztywnej konstrukcji potrzebuje tyle samo, czy mniej czasu na jeden obrót.'
idea: 'Częstotliwość $f = \frac{1}{T}$ mówi, jaka część obrotu przypada na jedną sekundę. Prędkość liniowa to obwód okręgu podzielony przez czas jednego obiegu: $v = \frac{2 \pi r}{T}$.'
parts:
  - label: 'a) częstotliwość koła'
    task: 'f = \frac{1}{T}'
    steps:
      - eq: 'f = \frac{1}{80\text{ s}}'
        op: 'Dzielimy: $1 : 80 = 0{,}0125$'
        why: 'W ciągu jednej sekundy koło wykonuje tylko osiemdziesiątą część obrotu – dlatego częstotliwość jest dużo mniejsza od $1\text{ Hz}$.'
    final: 'f = 0{,}0125\text{ Hz}'
  - label: 'b) wagonik na brzegu ($r = 20\text{ m}$)'
    task: 'v = \frac{2 \pi r}{T}'
    steps:
      - eq: 'v \approx \frac{2 \cdot 3{,}14 \cdot 20\text{ m}}{80\text{ s}}'
        op: 'Liczymy licznik: $40 \cdot 3{,}14 = 125{,}6$'
        why: 'Licznik to obwód okręgu, który wagonik zatacza w czasie jednego obrotu koła – jego droga w ciągu $80\text{ s}$.'
      - eq: 'v \approx \frac{125{,}6\text{ m}}{80\text{ s}}'
        op: 'Dzielimy $125{,}6$ przez $80$'
    final: 'v \approx 1{,}57\text{ m/s}'
  - label: 'c) lampka w połowie promienia ($r_2 = 10\text{ m}$)'
    task: 'v_2 = \frac{2 \pi r_2}{T}'
    idea: 'Lampka jest przykręcona do tej samej sztywnej konstrukcji, więc obraca się razem z całym kołem: ma **ten sam okres** $T = 80\text{ s}$ (i tę samą częstotliwość $0{,}0125\text{ Hz}$). Zmienia się tylko promień okręgu, który zatacza.'
    steps:
      - eq: 'r_2 = \frac{r}{2}'
        op: 'Dwa razy mniejszy promień – dwa razy mniejsza prędkość: $v_2 = \frac{v}{2}$'
        why: 'Obwód $2 \pi r$ rośnie i maleje razem z promieniem: połowa promienia to połowa obwodu. W tym samym czasie $T$ lampka przebywa dwa razy krótszą drogę niż wagonik, więc porusza się dwa razy wolniej.'
      - eq: 'v_2 = \frac{v}{2} \approx \frac{1{,}57\text{ m/s}}{2}'
        op: 'Dzielimy: $1{,}57 : 2 \approx 0{,}79$'
    final: 'T = 80\text{ s}, \quad v_2 \approx 0{,}79\text{ m/s}'
result: 'Częstotliwość koła wynosi **$0{,}0125\text{ Hz}$**, a prędkość liniowa wagonika to **$1{,}57\text{ m/s}$**. Lampka ma **ten sam okres** $T = 80\text{ s}$, ale $2$ razy mniejszą prędkość liniową – około **$0{,}79\text{ m/s}$**.'
```

## Fiszki: pojęcia i wzory ruchu po okręgu

```flashcards
title: Powtórz język ruchu po okręgu
cards:
  - { front: 'Ruch jednostajny po okręgu', back: 'ang. uniform circular motion – ruch po okręgu ze stałą szybkością, ale ciągle zmieniającym się kierunkiem wektora prędkości' }
  - { front: 'Okres ($T$)', back: 'ang. period (symbol od Time) – czas jednego pełnego okrążenia w sekundach: $T = \frac{t}{N}$ oraz $T = \frac{1}{f}$' }
  - { front: 'Częstotliwość ($f$)', back: 'ang. frequency – liczba pełnych okrążeń w ciągu jednej sekundy w hercach ($\text{Hz}$): $f = \frac{N}{t}$ oraz $f = \frac{1}{T}$' }
  - { front: 'Prędkość liniowa ($v$)', back: 'ang. linear speed – zawsze styczna do okręgu; jej wartość wynosi $v = \frac{2\pi r}{T}$ (lub $v = 2\pi r f$)' }
  - { front: 'Przeliczenie obr./min na Hz', back: 'Dzielimy liczbę obrotów na minutę przez $60\text{ s}$ – np. $1\,200\text{ obr./min}$ odpowiada $20\text{ Hz}$' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Samochód jedzie po okrągłym rondzie ze stałym wskazaniem prędkościomierza $40\text{ km/h}$. Dlaczego fizyka uznaje ten ruch za przyspieszony?'
    options:
      - text: 'Ponieważ prędkość jest wektorem, a na rondzie nieustannie zmienia się jej kierunek, więc $\Delta \vec{v} \neq \vec{0}$.'
        correct: true
      - text: 'Ponieważ wskazówka prędkościomierza w rzeczywistości zawsze minimalnie drga.'
        feedback: 'Nawet przy idealnie stałej szybkości $40{,}000\text{ km/h}$ ruch po okręgu nadal jest przyspieszony z powodu ciągłej zmiany kierunku wektora prędkości.'
      - text: 'To nieprawda – skoro szybkość jest stała, przyspieszenie musi wynosić zero.'
        feedback: 'Przyspieszenie wynosi zero tylko wtedy, gdy stały jest cały **wektor** prędkości (zarówno wartość, jak i kierunek oraz zwrot), czyli w ruchu prostoliniowym jednostajnym.'
    explanation: 'Zmiana kierunku wektora prędkości jest zmianą wektora prędkości, co z definicji $\vec{a} = \frac{\Delta \vec{v}}{\Delta t}$ oznacza niezerowe przyspieszenie (dośrodkowe).'
  - question: 'Kręcisz w poziomie piłeczką na sznurku przeciwnie do ruchu wskazówek zegara (patrząc z góry). Gdy piłeczka mija najbardziej południowy punkt okręgu (poruszając się w tej chwili w prawo), nagle puszczasz sznurek. Po jakim torze (patrząc z góry) poleci piłeczka tuż po puszczeniu?'
    options:
      - text: 'Prosto w prawo – wzdłuż prostej stycznej do okręgu w punkcie puszczenia.'
        correct: true
      - text: 'Prosto w dół (na południe) – po przedłużeniu promienia od środka okręgu.'
        feedback: 'To bardzo częsty mit! Piłeczka nie poruszała się „od środka” – w chwili puszczenia jej wektor prędkości był skierowany stycznie w prawo, więc dokładnie tam poleci.'
      - text: 'Nadal po łuku okręgu, ale o coraz większym promieniu.'
        feedback: 'Po puszczeniu sznurka nic już nie zakręca piłeczki w poziomie, więc jej tor z lotu ptaka jest linią prostą styczną do okręgu.'
    explanation: 'Wektor prędkości liniowej jest w każdej chwili styczny do okręgu – po ustaniu działania linki ciało kontynuuje ruch prosto wzdłuż tej stycznej (jak iskry ze szlifierki).'
  - question: 'Łopatka wentylatora wykonuje $600\text{ obr./min}$. Ile wynoszą jej częstotliwość $f$ i okres $T$?'
    options:
      - text: '$f = 10\text{ Hz}$, $T = 0{,}1\text{ s}$'
        correct: true
      - text: '$f = 600\text{ Hz}$, $T = 60\text{ s}$'
        feedback: 'Herc oznacza liczbę obrotów na **sekundę**, a nie na minutę! Podziel $600$ obrotów przez $60$ sekund.'
      - text: '$f = 0{,}1\text{ Hz}$, $T = 10\text{ s}$'
        feedback: 'Tu okres i częstotliwość zostały zamienione miejscami: $10$ obrotów na sekundę to $f = 10\text{ Hz}$, a jeden obrót trwa dziesiątą część sekundy ($T = 0{,}1\text{ s}$).'
    explanation: |
      Częstotliwość obliczamy, dzieląc liczbę obrotów przez $60\text{ s}$:

      $$
      f = \frac{600}{60\text{ s}} = 10\text{ Hz}
      $$

      Okres jest odwrotnością częstotliwości:

      $$
      T = \frac{1}{10\text{ Hz}} = 0{,}1\text{ s}
      $$
  - question: 'Maja i Kuba jadą na tej samej obracającej się karuzeli. Maja siedzi w odległości $r_1 = 2\text{ m}$ od osi obrotu, a Kuba w odległości $r_2 = 4\text{ m}$. Które zdanie jest prawdziwe?'
    options:
      - text: 'Maja i Kuba mają ten sam okres $T$ i częstotliwość $f$, ale prędkość liniowa Kuby jest dwa razy większa niż prędkość liniowa Mai.'
        correct: true
      - text: 'Kuba ma dwa razy krótszy okres obrotu niż Maja, bo porusza się szybciej.'
        feedback: 'Karuzela obraca się jako jedna sztywna całość – oboje wykonują pełne okrążenie w dokładnie tym samym czasie $T$.'
      - text: 'Oboje mają taką samą prędkość liniową, bo siedzą na tej samej karuzeli.'
        feedback: 'Ze wzoru $v = \frac{2\pi r}{T}$ przy tym samym okresie $T$ dwa razy większy promień oznacza dwa razy dłuższy okrąg, a więc dwa razy większą prędkość liniową.'
    explanation: 'Wszystkie punkty sztywnej karuzeli mają ten sam okres $T$ i częstotliwość $f$, natomiast prędkość liniowa $v = 2\pi r f$ rośnie wprost proporcjonalnie do promienia $r$.'
```

## Podsumowanie

- **Ruch jednostajny po okręgu** (*uniform circular motion*) ma stałą wartość prędkości (szybkość), ale jest ruchem **przyspieszonym**, ponieważ bez przerwy zmienia się **kierunek wektora prędkości $\vec{v}$**.
- Wektor prędkości liniowej jest w każdym punkcie **styczny do okręgu** (prostopadły do promienia) – dlatego iskry ze szlifierki i puszczony ciężarek na lince lecą po prostej stycznej.
- **Okres $T$** (*period*, w sekundach) to czas jednego pełnego okrążenia, a **częstotliwość $f$** (*frequency*, w hercach) to liczba okrążeń w jednej sekundzie; łączy je związek $f = \frac{1}{T}$.
- Wartość **prędkości liniowej** opisuje wzór $v = \frac{2\pi r}{T}$ (równoważnie $v = 2\pi r f$), który wynika bezpośrednio z podzielenia obwodu okręgu ($2\pi r$) przez czas jednego obiegu ($T$).
- Punkty leżące na jednym obracającym się ciele (karuzela, koło widokowe, powierzchnia Ziemi) mają ten sam okres $T$, ale im dalej leżą od osi obrotu (większe $r$), tym większa jest ich prędkość liniowa $v$.
