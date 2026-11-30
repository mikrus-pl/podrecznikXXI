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

- Przebyta **droga** to suma wszystkich kroków: $s = 300\text{ m} + 400\text{ m} = 700\text{ m}$.
- Wartość **przemieszczenia** to przeciwprostokątna trójkąta prostokątnego (z twierdzenia Pitagorasa):

$$
\lvert \Delta \vec{r} \rvert = \sqrt{(300\text{ m})^2 + (400\text{ m})^2} = \sqrt{90\,000 + 160\,000}\text{ m} = \sqrt{250\,000}\text{ m} = 500\text{ m}
$$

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

  Uważaj też przy jednostkach pola i objętości: skoro $1\text{ m} = 100\text{ cm}$, to kwadrat o boku $1\text{ m}$ mieści $100 \cdot 100 = 10\,000\text{ cm}^2$, a nie $100\text{ cm}^2$!
```

## Skąd naprawdę bierze się liczba 3,6 przy zamianie km/h i m/s?

Wiele osób zapamiętuje na pamięć: „mnożyć albo dzielić przez $3{,}6$”, a na sprawdzianie gorączkowo zgaduje, w którą stronę podzielić, a w którą pomnożyć. Zrozumienie, **skąd** bierze się $3{,}6$, likwiduje ten problem raz na zawsze.

```steps
title: Wyprowadzenie przelicznika 3,6 bez zgadywania
steps:
  - icon: 📏
    title: Zamieniamy kilometry na metry
    text: 'Przedrostek **kilo** oznacza tysiąc, więc w liczniku wpisujemy $1\text{ km} = 1000\text{ m}$.'
  - icon: ⏱️
    title: Zamieniamy godzinę na sekundy
    text: 'Jedna godzina ma $60$ minut, a każda minuta ma $60$ sekund. Razem: $1\text{ h} = 60 \cdot 60\text{ s} = 3600\text{ s}$.'
  - icon: ➗
    title: Skracamy ułamek
    text: 'Wstawiamy obie zamiany do ułamka: $1\text{ }\frac{\text{km}}{\text{h}} = \frac{1000\text{ m}}{3600\text{ s}} = \frac{10}{36}\text{ }\frac{\text{m}}{\text{s}} = \frac{1}{3{,}6}\text{ }\frac{\text{m}}{\text{s}}$. Właśnie stąd – ze skrócenia $\frac{3600}{1000}$ – pochodzi liczba $3{,}6$!'
  - icon: 🏃
    title: Szybki test zdrowego rozsądku
    text: 'Jeśli biegniesz z szybkością $1\text{ m/s}$, to w każdą sekundę pokonujesz $1\text{ m}$, więc przez całą godzinę ($3600\text{ s}$) przebiegniesz $3600\text{ m}$, czyli $3{,}6\text{ km}$. Dlatego liczba przy $\text{km/h}$ jest zawsze **$3{,}6$ razy większa** niż przy $\text{m/s}$! Zapamiętaj kotwicę: **$36\text{ km/h} = 10\text{ m/s}$** (tempo sprintera na $100\text{ m}$).'
done: Już nigdy nie pomylę mnożenia z dzieleniem!
```

### Przykład rozwiązany krok po kroku

**Problem:** Gepard w sprincie osiąga $108\text{ km/h}$, a piłka tenisowa po silnym serwisie leci z szybkością $55\text{ m/s}$. Który obiekt porusza się szybciej?

**Rozwiązanie:** Żeby uczciwie porównać dwie wielkości, sprowadźmy je do tej samej jednostki.

1. Zamieniamy szybkość geparda z $\text{km/h}$ na $\text{m/s}$ (dzielimy przez $3{,}6$, bo w sekundę pokona znacznie mniej metrów niż kilometrów w godzinę):

$$
v_{\text{geparda}} = \frac{108}{3{,}6}\text{ }\frac{\text{m}}{\text{s}} = 30\text{ }\frac{\text{m}}{\text{s}}
$$

2. Dla pełnej jasności zamieńmy też szybkość piłki na $\text{km/h}$ (mnożymy przez $3{,}6$):

$$
v_{\text{piłki}} = 55 \cdot 3{,}6\text{ }\frac{\text{km}}{\text{h}} = 198\text{ }\frac{\text{km}}{\text{h}}
$$

**Wniosek:** Piłka tenisowa ($55\text{ m/s} = 198\text{ km/h}$) leci niemal dwukrotnie szybciej niż biegnący gepard ($30\text{ m/s} = 108\text{ km/h}$).

## Ćwiczenia do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Lot drona nad parkiem'
prompt: 'Dron wystartował z ławki, poleciał $60\text{ m}$ prosto na północ, a następnie skręcił o $90^\circ$ i poleciał $80\text{ m}$ na wschód. Oblicz przebytą przez drona drogę oraz wartość jego przemieszczenia względem ławki.'
hint: 'Droga to suma obu odcinków. Przemieszczenie to odcinek łączący start bezpośrednio z punktem końcowym – wykorzystaj twierdzenie Pitagorasa.'
answer: 'Droga wynosi $s = 60\text{ m} + 80\text{ m} = 140\text{ m}$. Dwa prostopadłe odcinki tworzą przyprostokątne trójkąta, więc wartość przemieszczenia to $\lvert \Delta \vec{r} \rvert = \sqrt{60^2 + 80^2}\text{ m} = \sqrt{3600 + 6400}\text{ m} = \sqrt{10\,000}\text{ m} = 100\text{ m}$ (w stronę północno-wschodnią, nieco bardziej na wschód niż na północ).'
```

```reveal
title: 'Zadanie 2: Laser i szybki pociąg – zabawa ze skalą'
prompt: 'Zielony wskaźnik laserowy emituje światło o długości fali $532\text{ nm}$, a pociąg dużych prędkości jedzie z szybkością $216\text{ km/h}$. Zapisz długość fali w metrach i mikrometrach, a szybkość pociągu przelicz na $\text{m/s}$.'
hint: 'Pamiętaj, że $1\text{ nm} = 10^{-9}\text{ m}$, a $1\text{ }\mu\text{m} = 1000\text{ nm}$. Aby zamienić $\text{km/h}$ na $\text{m/s}$, podziel przez $3{,}6$.'
answer: 'Dla światła lasera: $532\text{ nm} = 532 \cdot 10^{-9}\text{ m} = 5{,}32 \cdot 10^{-7}\text{ m}$. Ponieważ $1\text{ }\mu\text{m} = 1000\text{ nm}$, dzielimy przez $1000$ i otrzymujemy $0{,}532\text{ }\mu\text{m}$. Dla pociągu: $216\text{ km/h} = \frac{216}{3{,}6}\text{ m/s} = 60\text{ m/s}$ (w każdą sekundę pociąg mija odległość dłuższą niż połowa boiska piłkarskiego!).'
```

## Słownik symboli i przedrostków – poćwicz w parach

```match
title: Połącz symbol lub przedrostek z jego pochodzeniem i znaczeniem
pairs:
  - { left: 'Symbol pracy $W$', right: 'ang. Work – wielkość skalarna w dżulach' }
  - { left: 'Symbol siły $\vec{F}$', right: 'ang. Force – wielkość wektorowa w niutonach' }
  - { left: 'Symbol przyspieszenia $\vec{a}$', right: 'ang. Acceleration – wielkość wektorowa w m/s²' }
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
    explanation: 'Droga sumuje długość całej trasy ($300 + 100 = 400\text{ m}$), natomiast końcowe położenie znajduje się $300 - 100 = 200\text{ m}$ na wschód od startu.'
  - question: 'Procesor w laptopie pracuje z częstotliwością $3{,}2\text{ GHz}$. Ile to megaherców ($\text{MHz}$)?'
    options:
      - text: '$3200\text{ MHz}$'
        correct: true
      - text: '$320\text{ MHz}$'
        feedback: 'Między przedrostkami mega ($10^6$) i giga ($10^9$) jest skok o trzy zera ($10^3 = 1000$), a nie o dwa.'
      - text: '$0{,}0032\text{ MHz}$'
        feedback: 'Megaherc jest mniejszą jednostką niż gigaherc, więc w megahercach musi wyjść liczba większa, a nie mniejsza.'
    explanation: 'Ponieważ $1\text{ GHz} = 10^9\text{ Hz} = 1000 \cdot 10^6\text{ Hz} = 1000\text{ MHz}$, mnożymy $3{,}2 \cdot 1000 = 3200\text{ MHz}$.'
  - question: 'Rowerzystka na zjeździe osiągnęła szybkość $15\text{ m/s}$. Ile to wynosi w $\text{km/h}$?'
    options:
      - text: '$54\text{ km/h}$'
        correct: true
      - text: '$4{,}17\text{ km/h}$'
        feedback: 'Tu nastąpiło dzielenie przez $3{,}6$ zamiast mnożenia. Pamiętaj kotwicę: $10\text{ m/s} = 36\text{ km/h}$, więc $15\text{ m/s}$ musi dać ponad $36\text{ km/h}$!'
      - text: '$150\text{ km/h}$'
        feedback: 'Przelicznik z $\text{m/s}$ na $\text{km/h}$ wynosi $3{,}6$, a nie $10$.'
    explanation: 'W ciągu godziny ($3600\text{ s}$) rowerzystka pokonałaby $15 \cdot 3600\text{ m} = 54\,000\text{ m} = 54\text{ km}$, czyli $15 \cdot 3{,}6 = 54\text{ km/h}$.'
```

## Podsumowanie

- **Skalar** (*scalar*) to wielkość opisana samą liczbą i jednostką (np. czas $t$, masa $m$, droga $s$, praca $W$), a **wektor** (*vector*) ma dodatkowo **kierunek** i **zwrot** (np. przemieszczenie $\Delta \vec{r}$, prędkość $\vec{v}$, przyspieszenie $\vec{a}$, siła $\vec{F}$).
- **Droga** (*distance*, $s$) to długość całej przebytej trasy, natomiast **przemieszczenie** (*displacement*, $\Delta \vec{r}$) to wektor prowadzący prosto z punktu startu do punktu końcowego.
- Symbole fizyczne nie są przypadkowe – wynikają z nazw angielskich i łacińskich (*Work* $\to W$, *Force* $\to F$, *Velocity* $\to v$, *Acceleration* $\to a$, *Power* $\to P$, *Time* $\to t, T$).
- **Przedrostki SI** pozwalają zapisywać skale od nanometrów ($10^{-9}$) do terabajtów i terametrów ($10^{12}$) bez gubienia się w zerach; pamiętaj o rozróżnianiu wielkości liter ($\text{m} \neq \text{M}$).
- Przelicznik $3{,}6$ między $\text{km/h}$ i $\text{m/s}$ wynika wprost z ułamka $\frac{1000\text{ m}}{3600\text{ s}} = \frac{1}{3{,}6}\text{ m/s}$ – dlatego liczba przy $\text{km/h}$ jest zawsze $3{,}6$ razy większa niż przy $\text{m/s}$ ($36\text{ km/h} = 10\text{ m/s}$).
