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
title: 'Wyprowadzenie: skąd bierze się wzór v = 2πr / T oraz v = 2πrf?'
intro: 'Połączmy obwód okręgu z czasem jednego pełnego obiegu, aby otrzymać oba równoważne wzory na prędkość liniową $v$.'
steps:
  - label: 'Krok 1 – Droga w jednym pełnym okrążeniu'
    text: 'W czasie jednego pełnego okrążenia ciało obiega cały obwód okręgu o promieniu $r$ (*radius*, $\text{m}$):'
    eq: 's = 2 \pi r'
    op: 'Zapisujemy definicję prędkości dla czasu równego jednemu okresowi $T$'
    why: 'W ruchu jednostajnym po okręgu szybkość $v$ (*speed*, $\text{m/s}$) jest stała, więc możemy użyć wzoru $v = \frac{s}{t}$, wstawiając za czas $t$ okres $T$ (*period*, od *time* jednego pełnego obiegu).'
  - label: 'Krok 2 – Definicja prędkości dla jednego obiegu'
    eq: 'v = \frac{s}{T}'
    op: 'Podstawiamy drogę równą obwodowi okręgu $s = 2 \pi r$'
    why: 'Dzielimy długość pełnego okręgu przez czas potrzebny na jego pokonanie.'
  - label: 'Krok 3 – Prędkość liniowa przez okres $T$'
    eq: 'v = \frac{2 \pi r}{T}'
    op: 'Zastępujemy odwrotność okresu $\frac{1}{T}$ przez częstotliwość $f$'
    why: 'Częstotliwość $f$ (*frequency*, w hercach $\text{Hz} = 1/\text{s}$) jest odwrotnością okresu ($f = \frac{1}{T}$), więc dzielenie przez $T$ jest równoważne mnożeniu przez $f$.'
  - label: 'Krok 4 – Prędkość liniowa przez częstotliwość $f$'
    eq: 'v = 2 \pi r f'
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
intro: 'Zamieńmy obroty na minutę na jednostki SI ($\text{Hz}$ i $\text{s}$), a następnie obliczmy prędkość liniową $v$ dla $r = 0{,}25\text{ m}$ (przyjmując $\pi \approx 3{,}14$).'
steps:
  - label: 'Krok 1 – Przeliczenie obrotów na minutę na herce'
    eq: 'f = \frac{1\,200}{60\text{ s}}'
    op: 'Dzielimy liczbę obrotów przez $60\text{ s}$'
    why: 'Częstotliwość $f$ (*frequency*) w hercach ($\text{Hz} = 1/\text{s}$) to liczba pełnych obrotów wykonanych w ciągu jednej sekundy, a minuta ma $60\text{ s}$.'
  - eq: 'f = 20\text{ Hz}'
    op: 'Obliczamy okres jednego obrotu ze wzoru $T = \frac{1}{f}$'
    why: 'Okres $T$ (*period*, w sekundach) jest odwrotnością częstotliwości.'
  - label: 'Krok 2 – Okres jednego obrotu bębna'
    eq: 'T = \frac{1}{20\text{ Hz}}'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy ułamek sekundy trwania pojedynczego obrotu bębna.'
  - eq: 'T = 0{,}05\text{ s}'
    op: 'Obliczamy prędkość liniową ze wzoru $v = 2 \pi r f$'
    why: 'Mamy gotową częstotliwość $f = 20\text{ Hz}$ oraz promień w metrach $r = 0{,}25\text{ m}$ (*radius*), więc najwygodniej użyć postaci z $f$.'
  - label: 'Krok 3 – Prędkość liniowa skarpetki przy ściance'
    eq: 'v = 2 \pi r f'
    op: 'Podstawiamy $\pi \approx 3{,}14$, $r = 0{,}25\text{ m}$ oraz $f = 20\text{ Hz}$'
    why: 'Ponieważ $1\text{ Hz} = 1/\text{s}$, iloczyn $\text{m} \cdot 1/\text{s}$ daje jednostkę prędkości $\text{m/s}$.'
  - eq: 'v \approx 2 \cdot 3{,}14 \cdot 0{,}25\text{ m} \cdot 20\ \frac{1}{\text{s}}'
    op: 'Wykonujemy mnożenie ($2 \cdot 0{,}25 \cdot 20 = 10$, a następnie $10 \cdot 3{,}14$)'
    why: 'Wygodne zgrupowanie czynników pozwala policzyć wynik nawet w pamięci.'
  - eq: 'v \approx 31{,}4\ \frac{\text{m}}{\text{s}}'
    op: 'Przeliczamy wynik z $\text{m/s}$ na $\text{km/h}$, mnożąc przez $3{,}6$'
    why: 'Jednostka $\text{km/h}$ pozwala od razu porównać szybkość wirowania z prędkością samochodu.'
  - eq: 'v \approx 31{,}4 \cdot 3{,}6\ \frac{\text{km}}{\text{h}}'
    op: 'Wykonujemy mnożenie'
    why: 'Otrzymujemy prędkość liniową wyrażoną w kilometrach na godzinę.'
  - eq: 'v \approx 113\ \frac{\text{km}}{\text{h}}'
result: 'Mokra skarpetka pędzi przy ściance bębna z prędkością **$31{,}4\text{ m/s}$** (ok. **$113\text{ km/h}$**) – tyle co samochód na drodze ekspresowej!'
```

### Przykład 2: Wskazówki zegara ściennego

W zwykłym zegarze analogowym każda wskazówka ma inny okres:

- wskazówka **sekundowa**: $T = 60\text{ s}$,
- wskazówka **minutowa**: $T = 60\text{ min}$ ($3\,600\text{ s}$),
- wskazówka **godzinowa**: $T = 12\text{ h}$ ($43\,200\text{ s}$).

```derivation
title: 'Przykład 2 – Prędkość liniowa czubka wskazówki sekundowej'
intro: 'Obliczmy prędkość liniową czubka wskazówki sekundowej o długości $r = 15\text{ cm}$ ($0{,}15\text{ m}$) i okresie $T = 60\text{ s}$ ($\pi \approx 3{,}14$).'
steps:
  - label: 'Krok 1 – Wybór wzoru z okresem $T$'
    eq: 'v = \frac{2 \pi r}{T}'
    op: 'Podstawiamy $\pi \approx 3{,}14$, $r = 0{,}15\text{ m}$ oraz $T = 60\text{ s}$'
    why: 'Długość wskazówki to promień okręgu $r$ (*radius*), który zamieniliśmy na metry, aby wynik wyszedł w $\text{m/s}$.'
  - label: 'Krok 2 – Podstawienie danych'
    eq: 'v \approx \frac{2 \cdot 3{,}14 \cdot 0{,}15\text{ m}}{60\text{ s}}'
    op: 'Obliczamy obwód tarczy w liczniku ($2 \cdot 0{,}15 = 0{,}3$, a $0{,}3 \cdot 3{,}14 = 0{,}942$)'
    why: 'Licznik to droga pokonywana przez koniec wskazówki w ciągu pełnej minuty.'
  - eq: 'v \approx \frac{0{,}942\text{ m}}{60\text{ s}}'
    op: 'Dzielimy $0{,}942\text{ m}$ przez $60\text{ s}$'
    why: 'Otrzymujemy prędkość liniową w metrach na sekundę.'
  - label: 'Krok 3 – Wynik w $\text{m/s}$ i $\text{cm/s}$'
    eq: 'v \approx 0{,}0157\ \frac{\text{m}}{\text{s}}'
    note: 'Po przeliczeniu na centymetry na sekundę daje to $1{,}57\text{ cm/s}$ ($1\text{ m} = 100\text{ cm}$).'
result: 'Czubek wskazówki sekundowej przesuwa się po tarczy ze stałą szybkością około **$0{,}0157\text{ m/s}$**, czyli **$1{,}57\text{ cm/s}$**.'
```

### Przykład 3: Obrót Ziemi na równiku i w Polsce

Ziemia obraca się wokół własnej osi z okresem jednej doby: $T \approx 24\text{ h}$ (ściślej doba gwiazdowa trwa $23\text{ h } 56\text{ min}$, w prostych szacunkach przyjmujemy $24\text{ h}$).

```derivation
title: 'Przykład 3 – Prędkość liniowa powierzchni Ziemi na równiku i w Polsce'
intro: 'Porównajmy prędkość liniową punktów na równiku (promień $R_{\text{Z}} \approx 6\,378\text{ km}$, obwód ok. $40\,074\text{ km}$) i w Polsce (szerokość ok. $52^\circ\text{ N}$, gdzie promień równoleżnika wynosi $r \approx R_{\text{Z}} \cdot \cos 52^\circ$, czyli ok. $3\,930\text{ km}$, a obwód ok. $24\,690\text{ km}$).'
steps:
  - label: 'Krok 1 – Prędkość liniowa na równiku'
    eq: 'v_{\text{równik}} = \frac{2 \pi R_{\text{Z}}}{T}'
    op: 'Podstawiamy długość równika ($40\,074\text{ km}$) i okres obrotu $T = 24\text{ h}$'
    why: 'Podzielenie obwodu w kilometrach przez czas w godzinach od razu daje wynik w $\text{km/h}$.'
  - eq: 'v_{\text{równik}} \approx \frac{40\,074\text{ km}}{24\text{ h}}'
    op: 'Wykonujemy dzielenie'
    why: 'Wyznaczamy szybkość wirowania na równiku w kilometrach na godzinę.'
  - eq: 'v_{\text{równik}} \approx 1\,670\ \frac{\text{km}}{\text{h}}'
    op: 'Przeliczamy na $\text{m/s}$, dzieląc przez $3{,}6$'
    why: 'Jednostka $\text{m/s}$ pozwala porównać ten wynik z prędkością dźwięku w powietrzu ($340\text{ m/s}$).'
  - eq: 'v_{\text{równik}} \approx 464\ \frac{\text{m}}{\text{s}}'
    note: 'To szybciej niż prędkość dźwięku w powietrzu ($340\text{ m/s}$)!'
    op: 'Analogicznie obliczamy prędkość liniową na szerokości geograficznej Polski ($52^\circ\text{ N}$)'
    why: 'Polska leży bliżej osi obrotu Ziemi, więc w tym samym czasie $T = 24\text{ h}$ pokonuje krótszy okrąg o obwodzie $24\,690\text{ km}$.'
  - label: 'Krok 2 – Prędkość liniowa w Polsce'
    eq: 'v_{\text{Polska}} \approx \frac{24\,690\text{ km}}{24\text{ h}}'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy szybkość liniową np. okolic Warszawy czy Poznania w $\text{km/h}$.'
  - eq: 'v_{\text{Polska}} \approx 1\,030\ \frac{\text{km}}{\text{h}}'
    op: 'Przeliczamy na $\text{m/s}$, dzieląc przez $3{,}6$'
    why: 'Wyrażamy wynik w podstawowej jednostce SI.'
  - eq: 'v_{\text{Polska}} \approx 286\ \frac{\text{m}}{\text{s}}'
result: 'Dokładnie tak jak na karuzeli: równik i Polska mają ten sam okres $T = 24\text{ h}$, lecz na równiku prędkość liniowa wynosi ok. **$1\,670\text{ km/h}$** ($464\text{ m/s}$), w Polsce ok. **$1\,030\text{ km/h}$** ($286\text{ m/s}$), a dokładnie na biegunie ($r = 0$) wynosi zero!'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Koło roweru na ścieżce'
prompt: 'Koło roweru ma promień $r = 35\text{ cm}$ i podczas równomiernej jazdy wykonuje $180$ pełnych obrotów w ciągu jednej minuty. Oblicz częstotliwość $f$, okres $T$ oraz prędkość liniową punktu na bieżniku opony (w $\text{m/s}$ i $\text{km/h}$). Przyjmij $\pi \approx 3{,}14$.'
hint: 'Zamień najpierw promień na metry ($0{,}35\text{ m}$) i minutę na sekundy ($60\text{ s}$). Częstotliwość to liczba obrotów podzielona przez czas w sekundach, a prędkość liniowa to $v = 2\pi r f$.'
steps:
  - label: 'Krok 1 – Częstotliwość obrotu koła $f$'
    text: 'Przeliczamy dane na jednostki SI: $r = 0{,}35\text{ m}$ oraz $t = 60\text{ s}$. Częstotliwość obliczamy z definicji:'
    eq: 'f = \frac{N}{t}'
    op: 'Podstawiamy $N = 180$ obrotów oraz czas $t = 60\text{ s}$'
    why: 'Częstotliwość $f$ (*frequency*, w hercach $\text{Hz} = 1/\text{s}$) to liczba pełnych obrotów na jedną sekundę.'
  - eq: 'f = \frac{180}{60\text{ s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy liczbę obrotów koła w ciągu każdej sekundy.'
  - eq: 'f = 3\text{ Hz}'
    op: 'Obliczamy okres $T$ jako odwrotność częstotliwości'
    why: 'Okres $T$ (*period*, w sekundach) to czas trwania jednego pełnego obrotu koła.'
  - label: 'Krok 2 – Okres obrotu $T$'
    eq: 'T = \frac{1}{f}'
    op: 'Podstawiamy $f = 3\text{ Hz}$'
    why: 'Dzielenie $1$ przez liczbę obrotów na sekundę daje czas jednego obrotu.'
  - eq: 'T = \frac{1}{3\text{ Hz}}'
    op: 'Zaokrąglamy wynik do dwóch miejsc po przecinku'
    why: 'Jeden obrót koła trwa dokładnie jedną trzecią sekundy.'
  - eq: 'T \approx 0{,}33\text{ s}'
    op: 'Wyznaczamy prędkość liniową punktu na bieżniku ze wzoru $v = 2 \pi r f$'
    why: 'Punkt na bieżniku opony (bez poślizgu) ma prędkość liniową $v$ równą szybkości jazdy roweru.'
  - label: 'Krok 3 – Prędkość liniowa w $\text{m/s}$ i $\text{km/h}$'
    eq: 'v = 2 \pi r f'
    op: 'Podstawiamy $\pi \approx 3{,}14$, $r = 0{,}35\text{ m}$ oraz $f = 3\text{ Hz}$'
    why: 'Iloczyn jednostek $\text{m} \cdot \text{Hz} = \text{m} \cdot \frac{1}{\text{s}}$ daje $\text{m/s}$.'
  - eq: 'v \approx 2 \cdot 3{,}14 \cdot 0{,}35\text{ m} \cdot 3\text{ Hz}'
    op: 'Wykonujemy mnożenie ($2 \cdot 0{,}35 \cdot 3 = 2{,}1$, a następnie $2{,}1 \cdot 3{,}14$)'
    why: 'Otrzymujemy prędkość jazdy roweru w metrach na sekundę.'
  - eq: 'v \approx 6{,}59\text{ m/s}'
    note: 'W zaokrągleniu jest to około $6{,}6\text{ m/s}$.'
    op: 'Przeliczamy na $\text{km/h}$, mnożąc przez $3{,}6$'
    why: 'Ponieważ $1\text{ m/s} = 3{,}6\text{ km/h}$, wyrażamy wynik w typowej jednostce prędkościomierza rowerowego.'
  - eq: 'v \approx 6{,}59 \cdot 3{,}6\text{ km/h}'
    op: 'Wykonujemy mnożenie'
    why: 'Uzyskujemy końcową szybkość roweru w kilometrach na godzinę.'
  - eq: 'v \approx 23{,}7\text{ km/h}'
result: 'Częstotliwość koła wynosi **$3\text{ Hz}$**, okres około **$0{,}33\text{ s}$**, a prędkość liniowa punktu na oponie (i szybkość roweru) to około **$6{,}59\text{ m/s}$** (**$23{,}7\text{ km/h}$**).'
```

```reveal
title: 'Zadanie 2: Diabelski młyn i lampka w połowie ramienia'
prompt: 'Koło widokowe (diabelski młyn) ma promień $r = 20\text{ m}$ i wykonuje jeden pełny obrót w czasie $T = 80\text{ s}$. Oblicz częstotliwość obrotu oraz prędkość liniową pasażera w wagoniku na brzegu koła ($\pi \approx 3{,}14$). Jaki okres i jaką prędkość liniową ma ozdobna lampka zamontowana na ramieniu konstrukcji dokładnie w połowie promienia ($r_2 = 10\text{ m}$)?'
hint: 'Dla wagonika policz $f = \frac{1}{T}$ oraz $v = \frac{2\pi r}{T}$. Zastanów się, czy lampka przykręcona do tej samej sztywnej konstrukcji potrzebuje tyle samo, czy mniej czasu na jeden obrót.'
steps:
  - label: 'Krok 1 – Częstotliwość obrotu koła $f$'
    eq: 'f = \frac{1}{T}'
    op: 'Podstawiamy okres jednego pełnego obrotu $T = 80\text{ s}$'
    why: 'Częstotliwość $f$ (*frequency*, $\text{Hz}$) mówi, jaką część pełnego obrotu koło wykonuje w ciągu jednej sekundy.'
  - eq: 'f = \frac{1}{80\text{ s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Koło obraca się powoli, więc jego częstotliwość jest znacznie mniejsza od $1\text{ Hz}$.'
  - eq: 'f = 0{,}0125\text{ Hz}'
    op: 'Obliczamy prędkość liniową wagonika na brzegu koła ($r = 20\text{ m}$)'
    why: 'Mamy podany okres $T$, więc korzystamy bezpośrednio ze wzoru $v = \frac{2 \pi r}{T}$.'
  - label: 'Krok 2 – Prędkość liniowa pasażera w wagoniku'
    eq: 'v = \frac{2 \pi r}{T}'
    op: 'Podstawiamy $\pi \approx 3{,}14$, $r = 20\text{ m}$ oraz $T = 80\text{ s}$'
    why: 'Licznik $2 \pi r$ oznacza obwód okręgu zakreślanego przez wagonik.'
  - eq: 'v \approx \frac{2 \cdot 3{,}14 \cdot 20\text{ m}}{80\text{ s}}'
    op: 'Obliczamy licznik ($40 \cdot 3{,}14 = 125{,}6\text{ m}$)'
    why: 'Wyznaczamy długość jednego pełnego okrążenia wagonika.'
  - eq: 'v \approx \frac{125{,}6\text{ m}}{80\text{ s}}'
    op: 'Dzielimy $125{,}6$ przez $80$'
    why: 'Otrzymujemy prędkość liniową wagonika w $\text{m/s}$.'
  - eq: 'v \approx 1{,}57\text{ m/s}'
    op: 'Wyznaczamy okres i prędkość liniową lampki w połowie promienia ($r_2 = 10\text{ m}$)'
    why: 'Lampka jest przymocowana do tej samej sztywnej konstrukcji, więc obraca się razem z całym kołem – ma dokładnie **ten sam okres** $T = 80\text{ s}$ i częstotliwość $f = 0{,}0125\text{ Hz}$, lecz pokonuje dwa razy krótszy obwód.'
  - label: 'Krok 3 – Okres i prędkość liniowa lampki ($r_2 = 10\text{ m}$)'
    eq: 'v_2 = \frac{v}{2}'
    op: 'Podstawiamy $v = 1{,}57\text{ m/s}$'
    why: 'Ponieważ $v = \frac{2 \pi r}{T}$ jest wprost proporcjonalne do promienia $r$, dwukrotnie mniejszy promień daje dwukrotnie mniejszą prędkość liniową.'
  - eq: 'v_2 \approx \frac{1{,}57\text{ m/s}}{2}'
    op: 'Wykonujemy dzielenie'
    why: 'Wyznaczamy prędkość liniową lampki na ramieniu koła.'
  - eq: 'v_2 \approx 0{,}79\text{ m/s}'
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
