---
title: "Skalary, wektory i przedrostki SI: jak fizyka zapisuje kierunek i skalę?"
requirements: ["VII.1"]
minutes: 45
status: szkic
goals:
  - rozróżnisz wielkości skalarne i wektorowe oraz podasz ich przykłady z fizyki i codziennego życia,
  - wyjaśnisz różnicę między drogą a przemieszczeniem oraz między szybkością a prędkością,
  - powiążesz symbole fizyczne z ich angielskimi i łacińskimi źródłami,
  - przeliczysz jednostki z przedrostkami SI od nano do tera oraz zamienisz km/h na m/s i odwrotnie.
keywords: [skalar, wektor, droga, przemieszczenie, prędkość, symbole fizyczne, przedrostki SI, przeliczanie jednostek]
---

## Dwa samochody po 50 km/h – dlaczego sama liczba nie wystarcza?

Wyobraź sobie dwa identyczne samochody, z których każdy ma na prędkościomierzu dokładnie $50\text{ km/h}$. Czy na podstawie tej jednej informacji da się przewidzieć, co wydarzy się za kilka sekund?

Wcale nie! Zobacz trzy zupełnie różne scenariusze dla dokładnie tych samych liczb:

- Jeśli auta jadą **naprzeciw siebie** tym samym pasem, zbliżają się do siebie ze względną szybkością aż $100\text{ km/h}$ – zderzenie czołowe byłoby bardzo groźne.
- Jeśli jadą **jeden za drugim** w tę samą stronę, odległość między nimi w ogóle się nie zmienia – z perspektywy pierwszego kierowcy drugie auto „stoi w miejscu”.
- Jeśli rozjeżdżają się ze skrzyżowania w **prostopadłych kierunkach**, za minutę w ogóle nie będą się widzieć.

To pokazuje fundament opisu przyrody: dla części wielkości fizycznych wystarczy **sama liczba z jednostką**, ale dla innych brak informacji o **kierunku i zwrocie** sprawia, że opis zdarzenia jest po prostu niepełny.

## Skalar i wektor – na chłopski rozum i w języku fizyki

Kiedy rano sprawdzasz prognozę pogody i widzisz $21^\circ\text{C}$, nie pytasz: „a w którą stronę jest dzisiaj 21 stopni – na północ czy w lewo?”. Temperatura nie ma kierunku. Podobnie masa plecaka ($4\text{ kg}$), czas trwania przerwy ($10\text{ min}$) czy pojemność butelki ($1{,}5\text{ l}$). Takie wielkości fizyka nazywa **skalarami** (ang. *scalar*, od łac. *scala* – drabina, podziałka na skali).

Inaczej jest z ruchem i siłami. Jeśli powiesz komuś na lekcji WF-u: „pchnij skrzynię siłą $200\text{ N}$”, od razu usłyszysz pytanie: „w którą stronę?!”. Takie wielkości – wymagające nie tylko liczby, lecz także ustawienia w przestrzeni – nazywamy **wektorami** (ang. *vector*, od łac. *vehere* – nieść, przesuwać). Wektor rysujemy jako **strzałkę** i oznaczamy małą strzałką nad literą, na przykład $\vec{v}$ albo $\vec{F}$.

```text
  poczatek wektora                            grot pokazuje ZWROT
  (np. punkt przylozenia sily)                (w prawo czy w lewo)
       o========================================>
       |<-------- dlugosc = WARTOSC ----------->|
       . . . . . . . . . . . . . . . . . . . . . . .  prosta = KIERUNEK
```

Zobacz te cechy na prawdziwych strzałkach sił – zanim nazwiemy je po kolei.

```scene
model: fizyka/sily-wokol-nas
title: 'Strzałka wektora: punkt przyłożenia, kierunek, zwrot, wartość'
caption: 'Kliknij strzałkę siły: kropka pokaże punkt przyłożenia, przerywana prosta – kierunek, a karta u góry – zwrot i wartość. Długości strzałek są proporcjonalne do wartości sił, ale w każdej sytuacji skala jest inna (pasek w legendzie). Kolory strzałek są umowne; przyjmujemy $g = 10\ \text{N/kg}$.'
height: 460
params: { sytuacja: stol }
controls:
  - id: sytuacja
    label: Sytuacja
    type: choice
    options:
      - { value: stol, label: Książka }
      - { value: sanki, label: Sanki }
      - { value: spadochron, label: Spadochron }
steps:
  - title: Strzałka gdzieś się zaczyna
    text: 'Książka o masie $1\ \text{kg}$ leży na stole. Ziemia przyciąga ją siłą ciężkości. Strzałka zaczyna się w środku książki – kropka to **punkt przyłożenia** siły.'
    state: { sytuacja: stol }
    focus: ciezkosc
  - title: Kierunek to prosta, zwrot to grot
    text: 'Przerywana linia przechodząca przez strzałkę to **kierunek** – tutaj pionowy. Grot pokazuje **zwrot**: w dół. Długość strzałki odpowiada **wartości** $10\ \text{N}$. Dopiero te informacje razem opisują wektor $\vec{F}$.'
    state: { sytuacja: stol }
    focus: ciezkosc
  - title: Ta sama wartość, przeciwny zwrot
    text: 'Blat wypycha książkę w górę siłą sprężystości podłoża: też $10\ \text{N}$ i też kierunek pionowy. Zmienił się tylko zwrot – i to już **inny wektor**. Sama liczba „$10\ \text{N}$” nie odróżniłaby tych dwóch sił.'
    state: { sytuacja: stol }
    focus: sprezystosc
  - title: Dłuższa strzałka – większa wartość
    text: 'Sanki z bagażem ($15\ \text{kg}$) ciągnie w prawo sznurek siłą $30\ \text{N}$. Kierunek: poziomy, zwrot: w prawo. Pionowe strzałki ($150\ \text{N}$) są pięć razy dłuższe, bo ich wartość jest pięć razy większa.'
    state: { sytuacja: sanki }
    focus: ciag
  - title: Jedna prosta, dwa zwroty
    text: 'Tarcie śniegu ma tę samą wartość co ciąg sznurka ($30\ \text{N}$) i ten sam kierunek poziomy, ale zwrot w lewo. To sytuacja jak z dwoma samochodami z początku lekcji: liczby jednakowe, wektory różne.'
    state: { sytuacja: sanki }
    focus: tarcie
  - title: Twoja kolej
    text: 'Skoczek ze spadochronem ma masę $80\ \text{kg}$ – to skalar, więc nie ma strzałki. Kliknij każdą z sił, które na niego działają, i odczytaj cztery cechy: punkt przyłożenia, kierunek, zwrot i wartość.'
    state: { sytuacja: spadochron }
parts:
  - id: ciezkosc
    name: Siła ciężkości
    text: 'Punkt przyłożenia: środek ciała. Kierunek pionowy, zwrot w dół. Wartość: ok. $10\ \text{N}$ na każdy kilogram masy.'
  - id: sprezystosc
    name: Siła sprężystości podłoża
    text: 'Podłoże wypycha ciało prostopadle do swojej powierzchni – tu pionowo w górę. Strzałka zaczyna się na powierzchni styku.'
  - id: nacisk
    name: Siła nacisku
    text: 'Działa na stół, a nie na książkę – jej punkt przyłożenia leży na blacie. Ten sam kierunek i ta sama wartość co siła sprężystości, ale inne ciało i przeciwny zwrot.'
  - id: ciag
    name: Siła ciągu sznurka
    text: 'Punkt przyłożenia tam, gdzie sznurek jest przywiązany do sanek. Kierunek poziomy, zwrot w prawo, wartość $30\ \text{N}$.'
  - id: tarcie
    name: Siła tarcia
    text: 'Ten sam kierunek co ciąg, zwrot przeciwny do ruchu sanek (w lewo), wartość $30\ \text{N}$.'
  - id: opor
    name: Siła oporu powietrza
    text: 'Działa na czaszę spadochronu pionowo w górę – przeciwnie do ruchu skoczka. Wartość $800\ \text{N}$.'
  - id: legenda
    name: Skala strzałek
    text: 'Pasek „skala” mówi, ilu niutonom odpowiada dana długość strzałki. Bez skali z długości nie odczytasz wartości.'
```

W języku potocznym słowa „kierunek” i „zwrot” często mieszamy, ale w fizyce każde z nich znaczy co innego:

- **Kierunek** to po prostu **prosta**, wzdłuż której leży wektor (na przykład kierunek poziomy albo kierunek wschód–zachód).
- **Zwrot** wskazuje, w którą z **dwóch** stron wzdłuż tej prostej pokazuje grot strzałki (na przykład w prawo albo w lewo; na wschód albo na zachód).
- **Wartość (długość)** wektora to liczba z jednostką, która mówi, „jak dużo” tej wielkości jest – zapisujemy ją bez strzałki ($v$) albo w kreskach wartości bezwzględnej ($\lvert \vec{v} \rvert$).

```callout
kind: definicja
title: Wielkość skalarna i wielkość wektorowa
text: |
  **Wielkość skalarna (skalar)** jest w pełni określona przez jedną liczbę i jednostkę (np. czas $t$, masa $m$, temperatura $T$, droga $s$, praca $W$, energia $E$, moc $P$).

  **Wielkość wektorowa (wektor)** oprócz wartości liczbowej z jednostką ma określony **kierunek** i **zwrot**, a w przypadku siły również **punkt przyłożenia** (np. przemieszczenie $\Delta \vec{r}$, prędkość $\vec{v}$, przyspieszenie $\vec{a}$, siła $\vec{F}$, pęd $\vec{p}$).
```

## Głębokie „dlaczego?”: droga to nie przemieszczenie, a szybkość to nie prędkość

Wyobraź sobie bieżnię lekkoatletyczną o obwodzie $400\text{ m}$. Zawodniczka startuje z linii mety, robi pełne okrążenie i zatrzymuje się dokładnie w tym samym miejscu, z którego wyruszyła.

Ile przebiegła? Zegarek sportowy i zmęczone nogi mówią jasno: **$400\text{ m}$**. To jest **droga** (ang. *distance*, symbol $s$) – całkowita długość toru, jaki pokonało ciało, mierzona „po śladach stóp”. Droga jest **skalarem** i podczas ruchu może tylko rosnąć.

A jak daleko od linii startu znalazła się zawodniczka na koniec biegu? Dokładnie **$0\text{ m}$**! Strzałka łącząca punkt początkowy z punktem końcowym skurczyła się do punktu. Ta właśnie strzałka – od startu prosto do mety „w linii prostej”, niezależnie od zakrętów po drodze – nazywa się **przemieszczeniem** (ang. *displacement*, symbol $\Delta \vec{r}$, gdzie grecka litera $\Delta$ oznacza **zmianę**, a $\vec{r}$ od ang. *radius vector* oznacza wektor położenia).

Zobacz jeszcze mocniejszy przykład z miasta. Idziesz $300\text{ m}$ prosto na wschód, a potem skręcasz pod kątem prostym i idziesz $400\text{ m}$ na północ:

```text
                          META
                           ^
                         / |
       przemieszczenie  /  |  400 m (na polnoc)
         |Delta r|     /   |
         = 500 m      /    |
                     /     |
               START ------>
                 300 m (na wschod)
```

```derivation
title: 'Przykład – Droga i przemieszczenie na prostopadłej trasie'
intro: 'Obliczamy przebytą drogę $s$ oraz wartość przemieszczenia $\lvert \Delta \vec{r} \rvert$ dla odcinków $s_1 = 300\text{ m}$ na wschód i $s_2 = 400\text{ m}$ na północ.'
steps:
  - label: 'Krok 1 – Przebyta droga (wielkość skalarna)'
    text: 'Droga to suma długości wszystkich pokonanych odcinków, niezależnie od zakrętów:'
    eq: 's = s_1 + s_2'
    op: 'Podstawiamy długości obu odcinków'
    why: 'Symbol $s$ pochodzi od łac. *spatium* (przestrzeń, odległość). Ponieważ droga jest skalarem, po prostu dodajemy $s_1 = 300\text{ m}$ oraz $s_2 = 400\text{ m}$.'
  - eq: 's = 300\text{ m} + 400\text{ m}'
    op: 'Obliczamy sumę długości'
    why: 'Oba odcinki są wyrażone w metrach ($\text{m}$), więc sumujemy bezpośrednio ich wartości.'
  - eq: 's = 700\text{ m}'
    op: 'Przechodzimy do wartości przemieszczenia (wielkość wektorowa)'
    why: 'Przemieszczenie $\Delta \vec{r}$ (ang. *displacement*; $\Delta$ oznacza zmianę, a $\vec{r}$ wektor położenia) łączy start bezpośrednio z metą. Odcinki wschód i północ tworzą kąt prosty ($90^\circ$), więc szukamy przeciwprostokątnej z twierdzenia Pitagorasa.'
  - label: 'Krok 2 – Wartość przemieszczenia z twierdzenia Pitagorasa'
    eq: '\lvert \Delta \vec{r} \rvert = \sqrt{s_1^2 + s_2^2}'
    op: 'Podstawiamy długości przyprostokątnych z jednostkami'
    why: 'Wstawiamy $s_1 = 300\text{ m}$ i $s_2 = 400\text{ m}$ wraz z jednostkami pod kwadrat, aby zweryfikować poprawność jednostki wyniku.'
  - eq: '\lvert \Delta \vec{r} \rvert = \sqrt{(300\text{ m})^2 + (400\text{ m})^2}'
    op: 'Podnosimy obie długości do kwadratu'
    why: 'Zgodnie z kolejnością działań najpierw potęgujemy liczby i jednostki: $300^2 = 90\,000$, $400^2 = 160\,000$, a $(\text{m})^2 = \text{m}^2$. Nie wolno dodawać $300 + 400$ przed podniesieniem do kwadratu.'
  - eq: '\lvert \Delta \vec{r} \rvert = \sqrt{90\,000\text{ m}^2 + 160\,000\text{ m}^2}'
    op: 'Dodajemy wartości pod pierwiastkiem'
    why: 'Sumujemy $90\,000 + 160\,000 = 250\,000$, zachowując wspólną jednostkę $\text{m}^2$.'
  - eq: '\lvert \Delta \vec{r} \rvert = \sqrt{250\,000\text{ m}^2}'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Ponieważ $500^2 = 250\,000$ oraz $\sqrt{\text{m}^2} = \text{m}$, otrzymujemy długość wektora przemieszczenia w metrach.'
  - eq: '\lvert \Delta \vec{r} \rvert = 500\text{ m}'
result: 'Przebyta droga wynosi $s = 700\text{ m}$, natomiast wartość przemieszczenia to $\lvert \Delta \vec{r} \rvert = 500\text{ m}$ – jest krótsza od drogi, bo prowadzi w linii prostej ze startu do mety.'
```

Kierunek i zwrot przemieszczenia prowadzą ukośnie ze startu do mety (w stronę północno-wschodnią, nieco bardziej na północ niż na wschód). Dokładnie z tej samej przyczyny fizyka (szczególnie wyraźnie widać to w języku angielskim!) rozróżnia dwie bliskie sobie nazwy:

- **Szybkość** (ang. *speed*, skalar) – mówi tylko, jak szybko przybywa drogi (szybkość chwilową wskazuje prędkościomierz w samochodzie, np. $50\text{ km/h}$).
- **Prędkość** (ang. *velocity*, wektor $\vec{v}$) – mówi, jak szybko **i w którą stronę** zmienia się położenie ciała, na przykład $50\text{ km/h}$ na północ.

Widać to świetnie na przykładzie biegaczki na $400$-metrowej bieżni: jeśli przebiegła okrążenie w $50\text{ s}$, jej **szybkość średnia** (droga podzielona przez czas) wynosiła $8\text{ m/s}$, ale **wektorowa prędkość średnia** (przemieszczenie podzielone przez czas) za pełne okrążenie wynosi $0\text{ m/s}$, bo wróciła do punktu startu! Kiedy ciało jedzie prosto w jedną stronę bez zawracania, długość przemieszczenia jest równa drodze, a wartość prędkości jest równa szybkości. Gdy jednak tor zakręca albo ciało zawraca, różnica między skalarem a wektorem staje się kluczowa.

## Skąd się biorą litery we wzorach? Słownik polsko-angielski

Czasem uczniowie mają wrażenie, że symbole w fizyce ktoś wylosował z kapelusza: dlaczego praca to $W$, moc to $P$, siła to $F$, a droga to $s$? Żadnego przypadku tu nie ma! Prawie wszystkie symbole pochodzą od pierwszych liter **angielskich** lub **łacińskich** nazw wielkości. Gdy poznasz to pochodzenie, wzory przestają być szyfrem do wykucia – zaczynają same podpowiadać, co oznaczają.

| Wielkość (polski) | Nazwa angielska / źródło | Symbol | Rodzaj | Podstawowa jednostka SI |
| --- | --- | --- | --- | --- |
| droga | *distance* (symbol od łac. *spatium* – przestrzeń) | $s$ | skalar | metr ($\text{m}$) |
| przemieszczenie | *displacement* ($\Delta$ – zmiana, $\vec{r}$ od *radius vector*) | $\Delta \vec{r}$ | wektor | metr ($\text{m}$) |
| czas | *time* | $t$ | skalar | sekunda ($\text{s}$) |
| okres | *period* (symbol od *Time* – jeden pełny cykl) | $T$ | skalar | sekunda ($\text{s}$) |
| częstotliwość | *frequency* | $f$ | skalar | herc ($\text{Hz} = \frac{1}{\text{s}}$) |
| prędkość | *velocity* (wartość: *speed*) | $\vec{v}$ | wektor | metr na sekundę ($\text{m/s}$) |
| przyspieszenie | *acceleration* | $\vec{a}$ | wektor | metr na sekundę kwadrat ($\text{m/s}^2$) |
| masa | *mass* | $m$ | skalar | kilogram ($\text{kg}$) |
| siła | *force* | $\vec{F}$ | wektor | niuton ($\text{N}$, od I. Newtona) |
| pęd | *momentum* (symbol od łac. *petere / impetus*) | $\vec{p}$ | wektor | $\text{kg} \cdot \text{m/s}$ |
| praca | *work* | $W$ | skalar | dżul ($\text{J}$, od J. Joule'a) |
| energia | *energy* | $E$ | skalar | dżul ($\text{J}$) |
| moc | *power* | $P$ | skalar | wat ($\text{W}$, od J. Watta) |

Spójrz, jak logicznie to się układa: w języku polskim słowo „praca” zaczyna się na „p”, ale litera $P$ w fizyce była już zajęta przez *Power* (moc), a małe $p$ przez *impetus* (pęd), więc pracę zapisujemy jako $W$ od *Work*. Zwracaj też uwagę na krój pisma: pochylona litera $W$ oznacza wielkość fizyczną (pracę), natomiast prosta litera $\text{W}$ po liczbie oznacza jednostkę mocy (wat), a $T$ w termodynamice oznacza również temperaturę (*Temperature*).

## Skala Wszechświata: przedrostki SI od nano do tera

Fizyka opisuje zarówno wnętrze pojedynczej komórki, jak i odległości między planetami. Gdyby wszystko zapisywać w gołych metrach lub bajtach, szybko utonęlibyśmy w zerach: średnica wirusa grypy to około $0{,}0000001\text{ m}$, a pojemność dużego dysku to $2\,000\,000\,000\,000\text{ B}$. Jedno pominięte zero oznacza dziesięciokrotny błąd!

Dlatego Międzynarodowy Układ Jednostek Miar **SI** (fr. *Système International*) wprowadza **przedrostki** zastępujące kolejne potęgi dziesiątki. Zauważ, że główne przedrostki naukowe przeskakują regularnie **co trzy zera** (o czynnik $10^3 = 1000$).

```scene
model: fizyka/skala-kosmosu
title: 'Giga, tera i dalej: przedrostki na kosmicznej linijce'
caption: 'Odległości są w skali, kropki ciał – powiększone (scena podaje, ile razy). Wszystkie planety stoją umownie na jednej linii. Linijka na dole pokazuje okrągłą długość i tę samą długość w kilometrach. Liczby zaokrąglone: $1\ \text{j.a.} \approx 150\ \text{mln km}$.'
height: 440
params: { widok: ziemia, wspolna: false }
controls:
  - id: widok
    label: Widok
    type: choice
    options:
      - { value: ziemia, label: Ziemia i Słońce }
      - { value: uklad, label: Układ Słoneczny }
      - { value: sasiedzi, label: najbliższa gwiazda }
steps:
  - title: Ziemia–Słońce w metrach
    text: 'Od Ziemi do Słońca jest ok. $150\ \text{mln km}$. Kilometr to $10^3\ \text{m}$, więc w metrach to $150\,000\,000\,000\ \text{m} = 150 \cdot 10^{9}\ \text{m}$. Dziewięć zer zastępuje przedrostek **giga**: $150\ \text{Gm}$.'
    state: { widok: ziemia, wspolna: false }
    focus: odleglosc
  - title: Kamera odjeżdża – potrzeba tery
    text: 'Neptun krąży $30$ razy dalej od Słońca niż Ziemia: $30 \cdot 150\ \text{Gm} = 4500\ \text{Gm}$. Tysiąc gigametrów to jeden terametr, więc to $4{,}5\ \text{Tm}$. Jowisz: $5{,}2 \cdot 150\ \text{Gm} = 780\ \text{Gm}$.'
    state: { widok: uklad, wspolna: false }
  - title: Do najbliższej gwiazdy
    text: 'Proxima Centauri: ok. $40\ \text{bln km} = 40 \cdot 10^{12}\ \text{km} = 40 \cdot 10^{15}\ \text{m}$, czyli $40\,000\ \text{Tm}$. Nawet tera przestaje być wygodna – dlatego astronomowie biorą większą jednostkę: rok świetlny.'
    state: { widok: sasiedzi, wspolna: false }
    focus: proxima
  - title: Twoja kolej
    text: 'Wróć do widoku Układu Słonecznego i odczytaj z linijki długość w kilometrach. Zapisz ją w metrach jako potęgę dziesiątki, a potem z przedrostkiem giga albo tera.'
    state: { widok: uklad, wspolna: false }
    focus: linijka
parts:
  - id: slonce
    name: Słońce
    text: 'Punkt, od którego liczymy odległości planet.'
  - id: odleglosc
    name: Jednostka astronomiczna
    text: 'Średnia odległość Ziemi od Słońca: $1\ \text{j.a.} \approx 150\ \text{mln km} = 150\ \text{Gm}$.'
  - id: linijka
    name: Linijka
    text: 'Okrągła długość w bieżącym widoku: w j.a. albo latach świetlnych i w kilometrach. Zmienia się, gdy kamera odjeżdża.'
  - id: planety-skaliste
    name: Planety skaliste
    text: 'Merkury, Wenus, Ziemia i Mars – wszystkie bliżej niż $230\ \text{Gm}$ od Słońca.'
  - id: olbrzymy
    name: Planety olbrzymy
    text: 'Jowisz, Saturn, Uran i Neptun. Ich odległości od Słońca wygodnie zapisać w terametrach: od ok. $0{,}78\ \text{Tm}$ do $4{,}5\ \text{Tm}$.'
  - id: proxima
    name: Proxima Centauri
    text: 'Najbliższa gwiazda poza Słońcem: $4{,}2$ roku świetlnego, czyli ok. $40\ \text{bln km}$.'
```

| Przedrostek | Symbol | Mnożnik | Potęga $10$ | Realny przykład ze świata i techniki |
| --- | --- | --- | --- | --- |
| **tera** | $\text{T}$ | $1\,000\,000\,000\,000$ | $10^{12}$ | dysk $2\text{ TB}$; odległość Saturna od Słońca ok. $1{,}4\text{ Tm}$ |
| **giga** | $\text{G}$ | $1\,000\,000\,000$ | $10^{9}$ | pamięć RAM $16\text{ GB}$; dystans Ziemia–Słońce ok. $150\text{ Gm}$ |
| **mega** | $\text{M}$ | $1\,000\,000$ | $10^{6}$ | moc turbiny wiatrowej $5\text{ MW}$; radio FM $100\text{ MHz}$ |
| **kilo** | $\text{k}$ | $1000$ | $10^{3}$ | droga $1\text{ km} = 1000\text{ m}$; masa $1\text{ kg} = 1000\text{ g}$ |
| **hekto** | $\text{h}$ | $100$ | $10^{2}$ | ciśnienie atmosferyczne $1013\text{ hPa}$ |
| *(jednostka)* | – | $1$ | $10^{0}$ | $1\text{ m}$, $1\text{ s}$, $1\text{ g}$, $1\text{ Hz}$ |
| **decy** | $\text{d}$ | $0{,}1$ | $10^{-1}$ | $1\text{ dm} = 10\text{ cm}$ (sześcian $1\text{ dm}^3$ to dokładnie $1$ litr) |
| **centy** | $\text{c}$ | $0{,}01$ | $10^{-2}$ | zeszyt ma szerokość ok. $15\text{ cm}$ |
| **mili** | $\text{m}$ | $0{,}001$ | $10^{-3}$ | grubość karty płatniczej ok. $0{,}8\text{ mm}$ |
| **mikro** | $\mu$ | $0{,}000001$ | $10^{-6}$ | grubość ludzkiego włosa ok. $50\text{ }\mu\text{m}$–$80\text{ }\mu\text{m}$ |
| **nano** | $\text{n}$ | $0{,}000000001$ | $10^{-9}$ | wirus grypy ok. $100\text{ nm}$; światło widzialne $400\text{ nm}$–$700\text{ nm}$ |

```callout
kind: uwaga
title: Wielkość liter ma miliardowe znaczenie!
text: |
  Małe **$\text{m}$** to **mili** ($10^{-3}$), a wielkie **$\text{M}$** to **mega** ($10^{6}$). Różnica między $1\text{ mW}$ (miliwatem) a $1\text{ MW}$ (megawatem) to aż **miliard razy** ($10^9$)! Podobnie małe $\text{k}$ oznacza kilo ($10^3$), natomiast wielkie $\text{K}$ to jednostka temperatury – kelwin.

  Uważaj też przy jednostkach pola i objętości: skoro $1\text{ m} = 100\text{ cm}$, to kwadrat o boku $1\text{ m}$ ma pole $100\text{ cm} \cdot 100\text{ cm} = 10\,000\text{ cm}^2$, a nie $100\text{ cm}^2$!
```

## Skąd naprawdę bierze się liczba 3,6 przy zamianie km/h i m/s?

Wiele osób zapamiętuje na pamięć: „mnożyć albo dzielić przez $3{,}6$”, a na sprawdzianie gorączkowo zgaduje, w którą stronę podzielić, a w którą pomnożyć. Zrozumienie, **skąd** bierze się $3{,}6$, likwiduje ten problem raz na zawsze.

```scene
model: fizyka/ruch-wykresy
title: 'Ta sama jazda w m/s i w km/h'
caption: 'Auto jedzie ze stałą prędkością i co sekundę zostawia ślad. Nad drogą ta sama prędkość jest zapisana w $\text{m/s}$ i w $\text{km/h}$. Pojazd jest narysowany umownie. Przycisk w scenie uruchamia i zatrzymuje przejazd.'
height: 460
params: { ruch: jednostajny, v: 10, czas: 5, vmax: 30, odstepy: true, rachunek: brak }
controls:
  - { id: v, label: Prędkość, type: slider, min: 10, max: 30, step: 10, value: 10, unit: m/s }
  - id: rachunek
    label: Rachunek
    type: choice
    value: brak
    options: [{ value: brak, label: ukryty }, { value: kmh, label: 'm/s na km/h' }]
steps:
  - title: Dziesięć metrów w każdej sekundzie
    text: 'Auto jedzie z prędkością $10\ \text{m/s}$: co sekundę nowy ślad pojawia się $10\ \text{m}$ dalej. Po $5\ \text{s}$ ma za sobą $50\ \text{m}$.'
    state: { v: 10, czas: 5, odstepy: true, rachunek: brak, graj: true }
  - title: A po godzinie?
    text: 'Godzina ma $3600\ \text{s}$, więc przy tej prędkości auto przejechałoby $3600 \cdot 10\ \text{m} = 36\,000\ \text{m} = 36\ \text{km}$. Stąd $10\ \text{m/s} = 36\ \text{km/h}$: liczba przy $\text{km/h}$ jest $3{,}6$ razy większa.'
    state: { v: 10, czas: 5, odstepy: true, rachunek: kmh, graj: true }
  - title: Gepard z przykładu
    text: 'Przy $30\ \text{m/s}$ ślady leżą co $30\ \text{m}$, a rachunek daje $30 \cdot 3{,}6 = 108\ \text{km/h}$ – tyle co gepard w sprincie.'
    state: { v: 30, czas: 5, odstepy: true, rachunek: kmh, graj: true }
  - title: W drugą stronę
    text: 'Scena pokazuje $20\ \text{m/s} = 72\ \text{km/h}$. Wracasz dzieleniem: $72 : 3{,}6 = 20$. Liczba przy $\text{m/s}$ musi wyjść mniejsza, bo w sekundę auto pokonuje mniej metrów niż kilometrów w godzinę.'
    state: { v: 20, czas: 5, odstepy: true, rachunek: kmh, graj: true }
  - title: Twoja kolej
    text: 'Ustaw suwakiem inną prędkość i uruchom przejazd. Sprawdź na kalkulatorze, że iloraz liczby przy $\text{km/h}$ i liczby przy $\text{m/s}$ zawsze wynosi $3{,}6$.'
    state: { v: 10, czas: 5, odstepy: true, rachunek: kmh, graj: false }
parts:
  - id: pojazd
    name: Auto
    text: 'Jedzie po prostej ze stałą prędkością. Napis nad drogą podaje ją w $\text{m/s}$ i w $\text{km/h}$.'
  - id: slady
    name: Ślady co sekundę
    text: 'Odstęp między sąsiednimi śladami to droga przebyta w jednej sekundzie – liczba metrów równa liczbie przy $\text{m/s}$.'
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga od czasu – przy stałej prędkości linia prosta.'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Prędkość od czasu – pozioma linia na wysokości odpowiadającej prędkości w $\text{m/s}$.'
  - id: rachunek
    name: Przeliczenie
    text: 'Prędkość w $\text{m/s}$ pomnożona przez $3{,}6$ daje prędkość w $\text{km/h}$.'
```

```derivation
title: 'Wyprowadzenie przelicznika 3,6 bez zgadywania'
intro: 'Wyprowadzamy zależność między $\frac{\text{km}}{\text{h}}$ a $\frac{\text{m}}{\text{s}}$ bezpośrednio z definicji kilometra i godziny.'
steps:
  - label: 'Krok 1 – Zapisujemy $1\text{ km/h}$ w postaci ułamka'
    eq: '1\,\frac{\text{km}}{\text{h}} = \frac{1\text{ km}}{1\text{ h}}'
    op: 'Zamieniamy kilometry na metry oraz godzinę na sekundy'
    why: 'Przedrostek **kilo** oznacza tysiąc, więc w liczniku wpisujemy $1\text{ km} = 1000\text{ m}$. Jedna godzina ma $60$ minut, a każda minuta ma $60$ sekund, czyli $1\text{ h} = 60 \cdot 60\text{ s}$.'
  - label: 'Krok 2 – Przeliczamy licznik i mianownik na jednostki SI'
    eq: '1\,\frac{\text{km}}{\text{h}} = \frac{1000\text{ m}}{60 \cdot 60\text{ s}}'
    op: 'Obliczamy liczbę sekund w jednej godzinie'
    why: 'Mnożymy $60 \cdot 60 = 3600$, otrzymując mianownik bezpośrednio w sekundach ($\text{s}$).'
  - eq: '1\,\frac{\text{km}}{\text{h}} = \frac{1000\text{ m}}{3600\text{ s}}'
    op: 'Skracamy ułamek przez $100$'
    why: 'Podzielenie licznika i mianownika przez $100$ usuwa po dwa zera i ułatwia dalsze skracanie.'
  - label: 'Krok 3 – Sprowadzamy licznik do jedynki'
    eq: '1\,\frac{\text{km}}{\text{h}} = \frac{10}{36}\,\frac{\text{m}}{\text{s}}'
    op: 'Dzielimy licznik i mianownik przez $10$'
    why: 'Chcemy otrzymać w liczniku liczbę $1$. Ponieważ $\frac{36}{10} = 3{,}6$, właśnie stąd – ze skrócenia $\frac{3600}{1000}$ – pochodzi liczba $3{,}6$!'
  - eq: '1\,\frac{\text{km}}{\text{h}} = \frac{1}{3{,}6}\,\frac{\text{m}}{\text{s}}'
    op: 'Mnożymy obie strony równości przez $3{,}6$'
    why: 'Szybki test zdrowego rozsądku: jeśli biegniesz z szybkością $1\text{ m/s}$, to w każdą sekundę pokonujesz $1\text{ m}$, więc przez całą godzinę ($3600\text{ s}$) przebiegniesz $3600\text{ m}$, czyli $3{,}6\text{ km}$.'
  - eq: '1\,\frac{\text{m}}{\text{s}} = 3{,}6\,\frac{\text{km}}{\text{h}}'
result: 'Liczba przy $\text{km/h}$ jest zawsze **$3{,}6$ razy większa** niż przy $\text{m/s}$: z $\text{km/h}$ na $\text{m/s}$ dzielimy przez $3{,}6$, a z $\text{m/s}$ na $\text{km/h}$ mnożymy przez $3{,}6$. Zapamiętaj kotwicę: **$36\text{ km/h} = 10\text{ m/s}$** (tempo sprintera na $100\text{ m}$).'
```

### Przykład rozwiązany krok po kroku

```derivation
title: 'Przykład rozwiązany – Gepard kontra piłka tenisowa'
intro: 'Gepard w sprincie osiąga $v_{\text{geparda}} = 108\text{ km/h}$, a piłka tenisowa po silnym serwisie leci z szybkością $v_{\text{piłki}} = 55\text{ m/s}$. Aby uczciwie porównać obie wielkości, sprowadzamy je do tej samej jednostki.'
steps:
  - label: 'Krok 1 – Przeliczamy szybkość geparda z km/h na m/s'
    text: 'Dzielimy wartość w $\text{km/h}$ przez $3{,}6$, ponieważ w jedną sekundę gepard pokona znacznie mniej metrów niż kilometrów w godzinę:'
    eq: 'v_{\text{geparda}} = \frac{108}{3{,}6}\,\frac{\text{m}}{\text{s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Symbol $v$ pochodzi od ang. *velocity* (prędkość; tu jej wartość, czyli szybkość). Skoro $36\text{ km/h} = 10\text{ m/s}$, a $108 = 3 \cdot 36$, wynik musi być trzy razy większy od $10\text{ m/s}$.'
  - eq: 'v_{\text{geparda}} = 30\,\frac{\text{m}}{\text{s}}'
    op: 'Dla pełnej jasności przeliczamy też szybkość piłki na $\text{km/h}$'
    why: 'Już w $\text{m/s}$ widać, że $55\text{ m/s} > 30\text{ m/s}$. Zamiana na $\text{km/h}$ (mnożenie przez $3{,}6$) pozwala porównać serwis tenisowy z prędkością znaną z licznika samochodowego.'
  - label: 'Krok 2 – Przeliczamy szybkość piłki tenisowej z m/s na km/h'
    eq: 'v_{\text{piłki}} = 55 \cdot 3{,}6\,\frac{\text{km}}{\text{h}}'
    op: 'Wykonujemy mnożenie'
    why: 'Każdy $1\text{ m/s}$ to $3{,}6\text{ km/h}$. Obliczamy w pamięci: $55 \cdot 3 = 165$ oraz $55 \cdot 0{,}6 = 33$, a ich suma wynosi $198$.'
  - eq: 'v_{\text{piłki}} = 198\,\frac{\text{km}}{\text{h}}'
result: 'Piłka tenisowa ($55\text{ m/s}$, czyli $198\text{ km/h}$) leci niemal dwukrotnie szybciej niż biegnący gepard ($30\text{ m/s}$, czyli $108\text{ km/h}$).'
```

## Ćwiczenia do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Lot drona nad parkiem'
prompt: 'Dron wystartował z ławki, poleciał $60\text{ m}$ prosto na północ, a następnie skręcił o $90^\circ$ i poleciał $80\text{ m}$ na wschód. Oblicz przebytą przez drona drogę oraz wartość jego przemieszczenia względem ławki.'
hint: 'Droga to suma obu odcinków. Przemieszczenie to odcinek łączący start bezpośrednio z punktem końcowym – wykorzystaj twierdzenie Pitagorasa.'
steps:
  - label: 'Krok 1 – Obliczamy przebytą drogę $s$'
    text: 'Droga jest wielkością skalarną, więc dodajemy długości obu pokonanych odcinków:'
    eq: 's = s_1 + s_2'
    op: 'Podstawiamy długości odcinków $s_1 = 60\text{ m}$ i $s_2 = 80\text{ m}$'
    why: 'Symbol $s$ pochodzi od łac. *spatium* (droga, odległość). Zakręt o $90^\circ$ nie zmniejsza całkowitej długości toru lotu.'
  - eq: 's = 60\text{ m} + 80\text{ m}'
    op: 'Obliczamy sumę'
    why: 'Oba odcinki są wyrażone w metrach ($\text{m}$).'
  - eq: 's = 140\text{ m}'
    op: 'Przechodzimy do wartości przemieszczenia $\lvert \Delta \vec{r} \rvert$'
    why: 'Kierunki północny i wschodni są prostopadłe ($90^\circ$), więc wektor przemieszczenia $\Delta \vec{r}$ (od ang. *radius vector*) tworzy przeciwprostokątną trójkąta prostokątnego.'
  - label: 'Krok 2 – Wartość przemieszczenia z twierdzenia Pitagorasa'
    eq: '\lvert \Delta \vec{r} \rvert = \sqrt{s_1^2 + s_2^2}'
    op: 'Podstawiamy dane liczbowe z jednostkami'
    why: 'Zapisujemy jednostki w nawiasach pod kwadratem, aby zachować spójność wymiarową całego rachunku.'
  - eq: '\lvert \Delta \vec{r} \rvert = \sqrt{(60\text{ m})^2 + (80\text{ m})^2}'
    op: 'Podnosimy wartości do kwadratu'
    why: 'Obliczamy $60^2 = 3600$ i $80^2 = 6400$, a jednostka metr podniesiona do kwadratu daje $\text{m}^2$.'
  - eq: '\lvert \Delta \vec{r} \rvert = \sqrt{3600\text{ m}^2 + 6400\text{ m}^2}'
    op: 'Dodajemy wyrażenia pod pierwiastkiem'
    why: 'Sumujemy $3600 + 6400 = 10\,000$ w jednostce $\text{m}^2$.'
  - eq: '\lvert \Delta \vec{r} \rvert = \sqrt{10\,000\text{ m}^2}'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Ponieważ $100^2 = 10\,000$ i $\sqrt{\text{m}^2} = \text{m}$, dostajemy długość przemieszczenia w metrach.'
  - eq: '\lvert \Delta \vec{r} \rvert = 100\text{ m}'
result: 'Dron przebył drogę $s = 140\text{ m}$, a wartość jego przemieszczenia wynosi $\lvert \Delta \vec{r} \rvert = 100\text{ m}$ (w stronę północno-wschodnią, nieco bardziej na wschód niż na północ).'
```

```reveal
title: 'Zadanie 2: Laser i szybki pociąg – zabawa ze skalą'
prompt: 'Zielony wskaźnik laserowy emituje światło o długości fali $532\text{ nm}$, a pociąg dużych prędkości jedzie z szybkością $216\text{ km/h}$. Zapisz długość fali w metrach i mikrometrach, a szybkość pociągu przelicz na $\text{m/s}$.'
hint: 'Pamiętaj, że $1\text{ nm} = 10^{-9}\text{ m}$, a $1\text{ }\mu\text{m} = 1000\text{ nm}$. Aby zamienić $\text{km/h}$ na $\text{m/s}$, podziel przez $3{,}6$.'
steps:
  - label: 'Krok 1 – Długość fali lasera w metrach'
    eq: '\lambda = 532\text{ nm}'
    op: 'Zastępujemy przedrostek nano ($\text{n}$) mnożnikiem $10^{-9}$'
    why: 'Długość fali oznaczamy grecką literą $\lambda$ (lambda). Ponieważ $1\text{ nm} = 10^{-9}\text{ m}$, mnożymy $532$ przez $10^{-9}\text{ m}$.'
  - eq: '\lambda = 532 \cdot 10^{-9}\text{ m}'
    op: 'Zapisujemy wynik w notacji wykładniczej'
    why: 'Przesuwamy przecinek o dwa miejsca w lewo ($532 = 5{,}32 \cdot 10^2$), więc wykładnik przy dziesiątce rośnie o $2$: z $-9$ do $-7$.'
  - eq: '\lambda = 5{,}32 \cdot 10^{-7}\text{ m}'
    op: 'Przeliczamy długość fali na mikrometry ($\mu\text{m}$)'
    why: 'Przedrostek mikro ($\mu$) oznacza $10^{-6}$, a nano ($\text{n}$) to $10^{-9}$. Mikrometr jest $1000$ razy większy od nanometra ($1\,\mu\text{m} = 1000\text{ nm}$), więc dzielimy liczbę nanometrów przez $1000$.'
  - label: 'Krok 2 – Długość fali lasera w mikrometrach'
    eq: '\lambda = \frac{532}{1000}\,\mu\text{m}'
    op: 'Wykonujemy dzielenie przez $1000$'
    why: 'Dzielenie przez $1000$ przesuwa przecinek o trzy miejsca w lewo.'
  - eq: '\lambda = 0{,}532\,\mu\text{m}'
    op: 'Przechodzimy do przeliczenia szybkości pociągu z $\text{km/h}$ na $\text{m/s}$'
    why: 'Szybkość (symbol $v$ od ang. *velocity*) wyrażoną w $\text{km/h}$ dzielimy przez $3{,}6$, aby otrzymać wynik w jednostce układu SI ($\text{m/s}$).'
  - label: 'Krok 3 – Szybkość pociągu w m/s'
    eq: 'v = \frac{216}{3{,}6}\,\frac{\text{m}}{\text{s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Rozszerzamy ułamek przez $10$ do postaci $\frac{2160}{36}$, co daje dokładnie $60$. Liczba przy $\text{m/s}$ jest $3{,}6$ razy mniejsza niż przy $\text{km/h}$.'
  - eq: 'v = 60\,\frac{\text{m}}{\text{s}}'
result: 'Długość fali lasera wynosi $5{,}32 \cdot 10^{-7}\text{ m}$, czyli $0{,}532\,\mu\text{m}$, a pociąg jedzie z szybkością $v = 60\text{ m/s}$ (w każdą sekundę mija odległość dłuższą niż połowa boiska piłkarskiego!).'
```

## Słownik symboli i przedrostków – poćwicz w parach

```match
title: Połącz symbol lub przedrostek z jego pochodzeniem i znaczeniem
pairs:
  - { left: 'Symbol pracy $W$', right: 'ang. Work – wielkość skalarna w dżulach' }
  - { left: 'Symbol siły $\vec{F}$', right: 'ang. Force – wielkość wektorowa w niutonach' }
  - { left: 'Symbol przyspieszenia $\vec{a}$', right: 'ang. Acceleration – wielkość wektorowa w $\text{m/s}^2$' }
  - { left: 'Symbol okresu $T$', right: 'od ang. Time – czas jednego pełnego cyklu' }
  - { left: 'Przedrostek mikro ($\mu$)', right: 'mnożnik $10^{-6}$, np. grubość włosa ok. $60\text{ }\mu\text{m}$' }
  - { left: 'Przedrostek giga ($\text{G}$)', right: 'mnożnik $10^{9}$, czyli miliard razy więcej' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dwa samochody jadą z szybkością $50\text{ km/h}$, ale w przeciwnych zwrotach wzdłuż tej samej prostej drogi. Które zdanie jest prawdziwe?'
    options:
      - text: 'Mają różne prędkości (wektory $\vec{v}$), choć takie same szybkości (wartości $v$).'
        correct: true
      - text: 'Mają dokładnie takie same prędkości, bo wskazania ich prędkościomierzy są identyczne.'
        feedback: 'Prędkościomierz pokazuje tylko wartość (szybkość). Prędkość jest wektorem – przeciwny zwrot oznacza inny wektor prędkości.'
      - text: 'Oba samochody mają prędkość równą zero, bo ich zwroty się znoszą.'
        feedback: 'Zwroty dwóch różnych ciał nie znoszą ich indywidualnych prędkości – przeciwnie, auta zbliżają się lub oddalają względem siebie z szybkością $100\text{ km/h}$.'
    explanation: 'Wektor jest określony przez wartość, kierunek i zwrot. Zmiana samego zwrotu oznacza już inny wektor prędkości.'
  - question: 'Biegacz przebiegł prostą alejką $300\text{ m}$ na wschód, po czym natychmiast zawrócił i przebiegł $100\text{ m}$ na zachód. Ile wynoszą jego droga i wartość przemieszczenia?'
    options:
      - text: 'droga $400\text{ m}$, przemieszczenie $200\text{ m}$ na wschód'
        correct: true
      - text: 'droga $200\text{ m}$, przemieszczenie $400\text{ m}$ na wschód'
        feedback: 'Odwrotnie! Droga zawsze rośnie i sumuje wszystkie przebyte odcinki ($300\text{ m} + 100\text{ m}$), a przemieszczenie mierzy tylko końcową odległość od startu.'
      - text: 'droga $400\text{ m}$, przemieszczenie $400\text{ m}$ na wschód'
        feedback: 'Przemieszczenie byłoby równe drodze tylko wtedy, gdyby biegacz cały czas biegł w jedną stronę bez zawracania.'
    explanation: |
      Droga sumuje długość całej przebytej trasy:

      $$
      s = 300\text{ m} + 100\text{ m}
      $$

      $$
      s = 400\text{ m}
      $$

      Przemieszczenie zależy wyłącznie od końcowego położenia względem startu (po zawróceniu o $100\text{ m}$):

      $$
      \lvert \Delta \vec{r} \rvert = 300\text{ m} - 100\text{ m}
      $$

      $$
      \lvert \Delta \vec{r} \rvert = 200\text{ m}
      $$

      Biegacz znajduje się więc $200\text{ m}$ na wschód od startu.
  - question: 'Procesor w laptopie pracuje z częstotliwością $3{,}2\text{ GHz}$. Ile to megaherców ($\text{MHz}$)?'
    options:
      - text: '$3200\text{ MHz}$'
        correct: true
      - text: '$320\text{ MHz}$'
        feedback: 'Między przedrostkami mega ($10^6$) i giga ($10^9$) jest skok o trzy zera ($10^3 = 1000$), a nie o dwa.'
      - text: '$0{,}0032\text{ MHz}$'
        feedback: 'Megaherc jest mniejszą jednostką niż gigaherc, więc w megahercach musi wyjść liczba większa, a nie mniejsza.'
    explanation: |
      Porównujemy przedrostki giga ($10^9$) i mega ($10^6$). Jeden gigaherc to tysiąc megaherców:

      $$
      1\text{ GHz} = 10^9\text{ Hz}
      $$

      $$
      1\text{ GHz} = 1000 \cdot 10^6\text{ Hz}
      $$

      $$
      1\text{ GHz} = 1000\text{ MHz}
      $$

      Dlatego częstotliwość procesora mnożymy przez $1000$:

      $$
      3{,}2\text{ GHz} = 3{,}2 \cdot 1000\text{ MHz}
      $$

      $$
      3{,}2\text{ GHz} = 3200\text{ MHz}
      $$
  - question: 'Rowerzystka na zjeździe osiągnęła szybkość $15\text{ m/s}$. Ile to wynosi w $\text{km/h}$?'
    options:
      - text: '$54\text{ km/h}$'
        correct: true
      - text: '$4{,}17\text{ km/h}$'
        feedback: 'Tu nastąpiło dzielenie przez $3{,}6$ zamiast mnożenia. Pamiętaj kotwicę: $10\text{ m/s} = 36\text{ km/h}$, więc $15\text{ m/s}$ musi dać ponad $36\text{ km/h}$!'
      - text: '$150\text{ km/h}$'
        feedback: 'Przelicznik z $\text{m/s}$ na $\text{km/h}$ wynosi $3{,}6$, a nie $10$.'
    explanation: |
      Aby zamienić $\text{m/s}$ na $\text{km/h}$, mnożymy wartość liczbową przez $3{,}6$:

      $$
      v = 15 \cdot 3{,}6\,\frac{\text{km}}{\text{h}}
      $$

      $$
      v = 54\,\frac{\text{km}}{\text{h}}
      $$

      Można to też sprawdzić wprost z definicji: w ciągu godziny ($3600\text{ s}$) rowerzystka pokonałaby $15\text{ m/s} \cdot 3600\text{ s} = 54\,000\text{ m}$, czyli dokładnie $54\text{ km}$.
```

## Podsumowanie

- **Skalar** (*scalar*) to wielkość opisana samą liczbą i jednostką (np. czas $t$, masa $m$, droga $s$, praca $W$), a **wektor** (*vector*) ma dodatkowo **kierunek** i **zwrot** (np. przemieszczenie $\Delta \vec{r}$, prędkość $\vec{v}$, przyspieszenie $\vec{a}$, siła $\vec{F}$).
- **Droga** (*distance*, $s$) to długość całej przebytej trasy, natomiast **przemieszczenie** (*displacement*, $\Delta \vec{r}$) to wektor prowadzący prosto z punktu startu do punktu końcowego.
- Symbole fizyczne nie są przypadkowe – wynikają z nazw angielskich i łacińskich (*Work* $\to W$, *Force* $\to F$, *Velocity* $\to v$, *Acceleration* $\to a$, *Power* $\to P$, *Time* $\to t, T$).
- **Przedrostki SI** pozwalają zapisywać skale od nanometrów ($10^{-9}$) do terabajtów i terametrów ($10^{12}$) bez gubienia się w zerach; pamiętaj o rozróżnianiu wielkości liter ($\text{m} \neq \text{M}$).
- Przelicznik $3{,}6$ między $\text{km/h}$ i $\text{m/s}$ wynika wprost z ułamka $\frac{1000\text{ m}}{3600\text{ s}} = \frac{1}{3{,}6}\text{ m/s}$ – dlatego liczba przy $\text{km/h}$ jest zawsze $3{,}6$ razy większa niż przy $\text{m/s}$ ($36\text{ km/h} = 10\text{ m/s}$).
