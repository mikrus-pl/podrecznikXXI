---
title: "Cyfrowe czujniki w ruchu oraz dane pogodowe i klimatyczne"
requirements: ["S1.G1.1", "S1.G1.5", "S1.2", "S1.4"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, jak mikroskopijny akcelerometr MEMS w smartfonie mierzy przyspieszenie,
  - zaplanujesz i przeprowadzisz serię pomiarów cyfrowym czujnikiem, obliczysz średnią i oszacujesz niepewność pomiarową,
  - odróżnisz krótkoterminowe wahania pogody od wieloletniego trendu klimatycznego na podstawie danych pomiarowych,
  - obliczysz średnią kroczącą z danych pogodowych i sformułujesz praktyczne wnioski dla swojej miejscowości.
keywords: [akcelerometr MEMS, czujniki cyfrowe, niepewność pomiarowa, średnia arytmetyczna, pogoda i klimat, średnia krocząca, miejska wyspa ciepła, retencja wody]
---

## Laboratorium za miliony w Twojej kieszeni

Pięćdziesiąt lat temu laboratorium zdolne mierzyć przyspieszenie sto razy na sekundę, rejestrować mikroskopijne zmiany ciśnienia powietrza i zapisywać widmo dźwięku zajmowało cały pokój i kosztowało fortunę. Dziś nosisz taki zestaw w kieszeni – we własnym smartfonie. Jednocześnie kilkoma kliknięciami masz dostęp do wieloletnich archiwów stacji meteorologicznych z całej Polski.

Co łączy pomiar ruszającej windy w szkole z analizą fali upałów w Twojej gminie? W obu przypadkach dostajesz **surowy, poszarpany strumień liczb**, w którym prawdziwy sygnał fizyczny miesza się z przypadkowym szumem. W tej lekcji laboratoryjnej przećwiczysz dwie ścieżki warsztatu badawczego: **Ścieżkę A** (pomiary ruchu i otoczenia smartfonem) oraz **Ścieżkę B** (analizę lokalnych danych pogodowych i klimatycznych).

## Ścieżka A: Fizyka w Twoim smartfonie

Smartfon wie, kiedy obracasz ekran, na którym piętrze budynku się znajdujesz i jak głośno jest na szkolnym korytarzu, ponieważ w jego obudowie wlutowano zestaw precyzyjnych czujników fizycznych (*sensors*). Darmowe aplikacje dydaktyczne, takie jak **Phyphox** (stworzona przez fizyków z uniwersytetu w Akwizgranie), pozwalają odczytywać surowe dane z tych czujników i eksportować je do arkusza kalkulacyjnego w formacie CSV.

Zanim zaczniesz pomiary, poznaj angielskie nazwy czujników oraz symbole wielkości fizycznych, które pojawiają się na wykresach w aplikacjach pomiarowych:

| Czujnik (PL / EN) | Mierzona wielkość (PL / EN) | Symbol i źródło litery | Jednostka SI / praktyczna | Przykładowe badanie |
| :--- | :--- | :--- | :--- | :--- |
| Akcelerometr (*accelerometer*) | Przyspieszenie (*acceleration*) | $a$ (ang. *acceleration*) | $\text{m/s}^2$ | Ruszanie windy, swobodny spadek na poduszkę |
| Barometr (*barometer*) | Ciśnienie (*pressure*) | $p$ (ang. *pressure*) | $\text{Pa}$ lub $\text{hPa}$ | Zmiana ciśnienia między parterem a 3. piętrem |
| Mikrofon (*microphone*) | Poziom ciśnienia akustycznego (*sound level*) i częstotliwość (*frequency*) | $L$ (ang. *level*), $f$ (ang. *frequency*) | $\text{dB}$, $\text{Hz}$ | Hałas na korytarzu w czasie przerwy i lekcji |
| Czujnik światła (*ambient light sensor*) | Natężenie oświetlenia (*illuminance*) | $E$ (od fr. *éclairement*) | $\text{lx}$ (luks) | Spadek natężenia światła z kwadratem odległości |
| Magnetometr (*magnetometer*) | Indukcja magnetyczna (*magnetic flux density*) | $B$ (tradycyjny symbol Maxwella) | $\text{T}$ lub $\mu\text{T}$ | Pole magnetyczne Ziemi i magnesu sztabkowego |

### Głębokie „dlaczego?”: jak krzemowy akcelerometr MEMS mierzy przyspieszenie?

Skąd telefon bez okienka i bez GPS-u wie, że właśnie ruszasz w górę w zamkniętej windzie? Pod obudową nie ma żadnej ciężkiej kulki na stalowej sprężynie – a jednocześnie **dokładnie to tam jest**, tylko zmniejszone milion razy!

Wewnątrz maleńkiego układu scalonego (mniejszego niż ziarenko ryżu) wytrawiono w monokrysztale krzemu strukturę **MEMS** (ang. *Micro-Electro-Mechanical Systems*). Na mikroskopijnych, elastycznych krzemowych „sprężynkach” wisi tam ruchoma **masa próbna** (*proof mass*) o masie rzędu ułamka mikrograma. Z jej boków wystają drobne ząbki – tworzą one grzebień wsuwający się między nieruchome ząbki przymocowane na stałe do obudowy telefonu.

Co dzieje się na poziomie fizyki, gdy telefon przyspiesza?

1. **Bezwładność (I zasada Newtona):** Gdy winda rusza w górę, obudowa smartfona wraz z nieruchomymi elektrodami zaczyna przyspieszać w górę. Mikroskopijna masa próbna na ułamek sekundy „chce zostać na miejscu”, więc sprężynki uginają się w dół.
2. **Kondensator o zmiennej pojemności:** Sąsiadujące ząbki ruchome i nieruchome działają jak okładki mikroskopijnego **kondensatora** (*capacitor*). Przesunięcie masy próbnej choćby o ułamek nanometra zmniejsza odległość między jedną parą ząbków, a zwiększa między drugą.
3. **Zamiana ruchu na liczbę:** Zmiana odległości okładek zmienia pojemność elektryczną $C$ (*capacitance*) kondensatora. Elektronika mierzy tę minimalną zmianę ładunku i napięcia, a potem przelicza ugięcie sprężynek na wartość przyspieszenia $a$ w $\text{m/s}^2$.

Teraz uwaga na zagadkę, która zaskakuje każdego przy pierwszym uruchomieniu aplikacji Phyphox! Połóż smartfon płasko na nieruchomym stole i włącz odczyt akcelerometru (bez odejmowania grawitacji). Zamiast $0\text{ m/s}^2$ zobaczysz na osi pionowej $a_z \approx 9{,}81\text{ m/s}^2$. Natomiast gdy puścisz telefon swobodnie na miękką poduszkę, przez ułamek sekundy lotu wykres spadnie niemal dokładnie do **$0\text{ m/s}^2$**!

Dlaczego? Spójrz na zachowanie krzemowej masy próbnej w trzech sytuacjach:

```text
  1. NA STOLE (spoczynek)       2. WINDA RUSZA W GORE        3. SWOBODNY SPADEK
  +---------------------+       +---------------------+      +---------------------+
  |      obudowa        |       |   obudowa (a w gore)|      |  obudowa spada (g)  |
  |        | |          |       |        | |          |      |        | |          |
  |        | |          |       |        | |          |      |     [  masa ]       |
  |     [  masa ]       |       |        | |          |      |        | |          |
  |       |   |         |       |     [  masa ]       |      |  (sprezynki luzne!) |
  +---------------------+       +---------------------+      +---------------------+
   Grawitacja ciagnie mase       Winda dociska jeszcze        Obudowa i masa spadaja
   w dol, sprezynki ja           mocniej -> wieksze           razem z tym samym g ->
   podtrzymuja (ugiecie 1g).     ugiecie sprezyn (a > g).     brak nacisku miedzy nimi!
   Odczyt: ~9,81 m/s^2           Odczyt: np. 10,61 m/s^2      Odczyt: ~0,00 m/s^2
```

Akcelerometr w telefonie mierzy więc **przyspieszenie właściwe** – dokładnie to, co czuje Twoje ciało i co wskazuje waga łazienkowa pod stopami. W stanie swobodnego spadku zarówno obudowa telefonu, jak i krzemowa masa próbna spadają razem z przyspieszeniem $g$, więc względem siebie pozostają w spoczynku i sprężynki w ogóle się nie uginają. W trybie „Przyspieszenie liniowe” (*linear acceleration*) oprogramowanie telefonu (korzystając także z żyroskopu) odejmuje wyznaczony wektor przyspieszenia ziemskiego o wartości $9{,}81\text{ m/s}^2$, aby pokazywać samo przyspieszenie względem podłoża.

## Jak zaplanować i opracować pomiar cyfrowy?

Pojedyncza liczba spisana z ekranu nie jest jeszcze wynikiem naukowym. Każdy przyrząd ma ograniczoną rozdzielczość, a na wynik wpływają przypadkowe drgania ręki, opór powietrza albo moment naciśnięcia przycisku. Dlatego w fizyce zawsze wykonujesz **serię pomiarów** i wyznaczasz **niepewność pomiarową** (*measurement uncertainty*).

```scene
model: fizyka/rozrzut
title: 'Seria pomiarów: średnia i rozstęp'
caption: 'Przykład serii: okres wahadła mierzony stoperem (w modelu prawdziwa wartość to 2,00 s). Każda kulka to jeden wynik. Zmieniaj liczbę pomiarów i niedokładność refleksu. Wyniki są losowane w powtarzalny sposób; model nie zawiera błędów systematycznych.'
height: 480
controls:
  - { id: pomiary, label: Liczba pomiarów, type: slider, min: 1, max: 60, step: 1, value: 5 }
  - { id: reakcja, label: Niedokładność refleksu, type: slider, min: 0.02, max: 0.2, step: 0.01, value: 0.08, unit: s }
  - { id: dziesiec, label: Mierzę 10 wahnięć i dzielę przez 10, type: toggle, value: false }
  - { id: srednia, label: Pokaż średnią, type: toggle, value: true }
steps:
  - title: Jedna liczba to jeszcze nie wynik
    text: 'Jeden pomiar okresu wahadła – jedna kulka na osi czasu. Nie wiesz, czy trafiła blisko prawdziwej wartości, czy daleko od niej: z jednej liczby nie da się ocenić rozrzutu.'
    focus: wyniki
    state: { pomiary: 1, reakcja: 0.08, dziesiec: false, srednia: false }
  - title: Pięć powtórzeń
    text: 'Pięć prób w tych samych warunkach daje pięć różnych wyników. Palec na stoperze raz naciska za wcześnie, raz za późno – to niepewność przypadkowa.'
    focus: wyniki
    state: { pomiary: 5, reakcja: 0.08, dziesiec: false, srednia: false }
  - title: Średnia arytmetyczna
    text: 'Sumę wyników dzielimy przez ich liczbę. Odchyłki „za wcześnie” i „za późno” częściowo się znoszą, więc **średnia** leży zwykle bliżej prawdziwej wartości niż pojedynczy pomiar. Odczytaj ją nad znacznikiem.'
    focus: srednia
    state: { pomiary: 5, reakcja: 0.08, dziesiec: false, srednia: true }
  - title: Rozstęp i jego połowa
    text: 'Klamra obejmuje wyniki od najkrótszego do najdłuższego – to **rozstęp** $x_{\max} - x_{\min}$. Jego połowę przyjmujemy za niepewność $\Delta x$. Odczytaj obie skrajne wartości i policz $\Delta x$ dla tej serii.'
    focus: rozrzut
    state: { pomiary: 5, reakcja: 0.08, dziesiec: false, srednia: true }
  - title: Trzydzieści pomiarów
    text: 'Większość kulek skupia się blisko prawdziwej wartości, a średnia prawie przestaje się zmieniać. Rozstęp nie maleje – w długiej serii łatwiej o pojedynczy wynik skrajny. Dlatego połowa rozstępu to proste, ostrożne oszacowanie szkolne.'
    focus: wyniki
    state: { pomiary: 30, reakcja: 0.08, dziesiec: false, srednia: true }
  - title: Lepsza metoda zamiast lepszego refleksu
    text: 'Mierzymy czas $10$ wahnięć i dzielimy przez $10$. Pomyłka palca jest taka sama, ale rozkłada się na $10$ okresów, więc rozrzut maleje około dziesięciokrotnie. Czujnik cyfrowy robi krok dalej: w ogóle usuwa z pomiaru czas reakcji człowieka.'
    focus: rozrzut
    state: { pomiary: 30, reakcja: 0.08, dziesiec: true, srednia: true }
parts:
  - id: wahadlo
    name: Wahadło
    text: 'Wahadło o okresie 2,00 s (długość ok. 99 cm). Jego okres mierzymy stoperem.'
  - id: wyniki
    name: Wyniki pomiarów
    text: 'Każda kulka to jeden wynik. Kulki o zbliżonym wyniku układają się w słupek.'
  - id: os
    name: Oś czasu
    text: 'Skala wyników w sekundach. Najmniejsza kreska to 0,01 s – rozdzielczość stopera.'
  - id: srednia
    name: Średnia
    text: 'Suma wszystkich wyników podzielona przez ich liczbę – najlepsze przybliżenie mierzonej wielkości.'
  - id: wartosc
    name: Prawdziwa wartość
    text: 'W modelu ją znamy (2,00 s). W prawdziwym doświadczeniu jej nie znamy – dlatego potrzebujemy średniej i niepewności.'
  - id: rozrzut
    name: Rozstęp wyników
    text: 'Od najmniejszego do największego wyniku. Połowa rozstępu to proste oszacowanie niepewności serii.'
```

```callout
kind: definicja
title: 'Średnia arytmetyczna i niepewność pomiarowa'
text: 'Jeśli wykonasz $n$ niezależnych pomiarów tej samej wielkości ($x_1, x_2, \dots, x_n$), to najlepszym przybliżeniem wyniku jest **średnia arytmetyczna**: $\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}$. W szkolnych laboratoriach prostym oszacowaniem rozrzutu serii jest **połowa rozstępu**: $\Delta x = \frac{x_{\max} - x_{\min}}{2}$ (o ile nie jest mniejsza od rozdzielczości przyrządu pomiarowego). Końcowy wynik zapisujesz w postaci $x = \bar{x} \pm \Delta x$ z jednostką.'
```

Przejdź krok po kroku przez schemat rzetelnego doświadczenia z czujnikiem cyfrowym – możesz go wykorzystać zarówno do badania windy, jak i pomiaru hałasu w szkole czy czasu swobodnego spadku.

```steps
title: 'Planowanie i realizacja pomiaru ze smartfonem'
steps:
  - icon: '🎯'
    title: 'Krok 1: Pytanie badawcze i hipoteza'
    text: 'Sformułuj konkretne pytanie, np.: „Jakie jest maksymalne przyspieszenie przy ruszaniu szkolnej windy w górę?” albo „O ile decybeli wzrasta poziom hałasu na korytarzu podczas przerwy względem lekcji?”. Zapisz przewidywaną odpowiedź (hipotezę).'
  - icon: '⚙️'
    title: 'Krok 2: Zmienne kontrolowane i bezpieczeństwo'
    text: 'Ustal stałe warunki: połóż telefon płasko na podłodze windy (drżąca dłoń wprowadza ogromny szum!) albo przy badaniu spadku użyj grubego materaca lub dwóch poduszek i wysokości nie większej niż $1{,}2\text{ m}$. Sprawdź w ustawieniach częstotliwość próbkowania (*sampling rate*), np. $100\text{ Hz}$ (100 odczytów na sekundę).'
  - icon: '🔁'
    title: 'Krok 3: Seria co najmniej 5 powtórzeń'
    text: 'Wykonaj minimum $5$ niezależnych prób w tych samych warunkach. Jednorazowy pomiar nie pozwala wykryć przypadkowego błędu (np. szturchnięcia czy przejścia innej osoby obok mikrofonu).'
  - icon: '📊'
    title: 'Krok 4: Eksport danych, średnia i niepewność'
    text: 'Wyeksportuj tabelę CSV do arkusza kalkulacyjnego, odczytaj interesujące wartości z wykresu, policz średnią $\bar{x}$ oraz niepewność $\Delta x = \frac{x_{\max} - x_{\min}}{2}$. Jeśli rozrzut wyjdzie mniejszy niż działka przyrządu, za niepewność przyjmij rozdzielczość czujnika.'
  - icon: '✍️'
    title: 'Krok 5: Zaokrąglenie i ocena wiarygodności'
    text: 'Zaokrąglij niepewność $\Delta x$ do 1 (maksymalnie 2) cyfr znaczących, a średnią $\bar{x}$ do **tego samego miejsca po przecinku**. Wskazuj realne źródła niepewności (np. drgania mechaniczne, opór powietrza, niedokładny pomiar wysokości linijką).'
done: 'Masz gotowy schemat laboratorium!'
```

### Przykład rozwiązany: przyspieszenie windy

```derivation
title: 'Przykład rozwiązany – Przyspieszenie windy'
intro: |
  Zespół uczniów położył smartfon na płaskiej podłodze windy i włączył rejestrację przyspieszenia liniowego (po odjęciu $g$) podczas pięciu przejazdów z parteru na 3. piętro. Odczytane maksymalne przyspieszenia przy ruszaniu w górę wyniosły:

  $$
  a_1 = 0{,}82\text{ m/s}^2,\quad a_2 = 0{,}76\text{ m/s}^2,\quad a_3 = 0{,}85\text{ m/s}^2,\quad a_4 = 0{,}79\text{ m/s}^2,\quad a_5 = 0{,}78\text{ m/s}^2
  $$
steps:
  - label: 'Krok 1 – Średnia arytmetyczna serii pomiarów'
    eq: '\bar{a} = \frac{a_1 + a_2 + a_3 + a_4 + a_5}{5}'
    op: 'Podstawiamy pięć zmierzonych wartości przyspieszenia'
    why: 'Symbol $a$ pochodzi od ang. *acceleration* (przyspieszenie, jednostka $\text{m/s}^2$), a kreska nad literą ($\bar{a}$) oznacza średnią arytmetyczną z całej serii. Uśrednianie zmniejsza wpływ losowych drgań kabiny.'
  - eq: '\bar{a} = \frac{0{,}82 + 0{,}76 + 0{,}85 + 0{,}79 + 0{,}78}{5}\text{ m/s}^2'
    op: 'Sumujemy wyniki w liczniku'
    why: 'Wszystkie pięć pomiarów wyrażono w tej samej jednostce $\text{m/s}^2$, więc możemy je bezpośrednio dodać.'
  - eq: '\bar{a} = \frac{4{,}00\text{ m/s}^2}{5}'
    op: 'Dzielimy sumę przez liczbę pomiarów $n = 5$'
    why: 'Dzielenie przez liczbę niezależnych prób daje najlepsze przybliżenie szukanej wartości przyspieszenia.'
  - eq: '\bar{a} = 0{,}80\text{ m/s}^2'
    op: 'Wyznaczamy niepewność metodą połowy rozstępu'
    why: 'Z serii wybieramy wartość największą $a_{\max} = 0{,}85\text{ m/s}^2$ i najmniejszą $a_{\min} = 0{,}76\text{ m/s}^2$, aby oszacować rozrzut wyników.'
  - label: 'Krok 2 – Niepewność pomiarowa (połowa rozstępu)'
    eq: '\Delta a = \frac{a_{\max} - a_{\min}}{2}'
    op: 'Podstawiamy $a_{\max} = 0{,}85\text{ m/s}^2$ oraz $a_{\min} = 0{,}76\text{ m/s}^2$'
    why: 'Symbol $\Delta a$ oznacza niepewność bezwzględną przyspieszenia (w $\text{m/s}^2$). Połowa rozstępu pozwala szybko oszacować rozrzut serii w szkolnym laboratorium.'
  - eq: '\Delta a = \frac{0{,}85\text{ m/s}^2 - 0{,}76\text{ m/s}^2}{2}'
    op: 'Odejmujemy wartości skrajne'
    why: 'Różnica między najwyższym a najniższym wynikiem (rozstęp) wynosi $0{,}09\text{ m/s}^2$.'
  - eq: '\Delta a = \frac{0{,}09\text{ m/s}^2}{2}'
    op: 'Dzielimy rozstęp przez $2$'
    why: 'Połowa rozstępu wyznacza symetryczny przedział wokół średniej.'
  - eq: '\Delta a = 0{,}045\text{ m/s}^2'
    op: 'Zaokrąglamy niepewność do jednej cyfry znaczącej'
    why: 'Niepewność pomiarową zaokrąglamy do $1$ cyfry znaczącej (tutaj do części setnych), a średnią $\bar{a} = 0{,}80\text{ m/s}^2$ zapisujemy do tego samego miejsca po przecinku.'
  - eq: '\Delta a \approx 0{,}05\text{ m/s}^2'
    op: 'Obliczamy niepewność względną pomiaru'
    why: 'Iloraz $\frac{\Delta a}{\bar{a}}$ informuje, jaki ułamek średniego wyniku stanowi niepewność, co ułatwia ocenę jakości doświadczenia.'
  - label: 'Krok 3 – Niepewność względna i zapis końcowy'
    eq: '\frac{\Delta a}{\bar{a}} = \frac{0{,}05\text{ m/s}^2}{0{,}80\text{ m/s}^2}'
    op: 'Wykonujemy dzielenie'
    why: 'Jednostki $\text{m/s}^2$ w liczniku i mianowniku skracają się, więc niepewność względna jest liczbą bezwymiarową.'
  - eq: '\frac{\Delta a}{\bar{a}} = 0{,}0625'
    note: 'Po zamianie na procenty niepewność względna wynosi ok. $6\%$.'
result: 'Wynik końcowy zapisujemy jako $a = (0{,}80 \pm 0{,}05)\text{ m/s}^2$ (niepewność względna ok. $6\%$). Wniosek fizyczny: przyspieszenie windy podczas komfortowego rozruchu stanowi mniej niż $10\%$ przyspieszenia ziemskiego $g$, więc odczuwane przeciążenie jest łagodne (ok. $1{,}08g$).'
```

```callout
kind: uwaga
title: 'Pułapka „fałszywej dokładności” kalkulatora'
text: 'Jeśli niepewność wynosi $\Delta a = 0{,}05\text{ m/s}^2$, to już druga cyfra po przecinku jest niepewna. Zapisanie wyniku jako $0{,}801428\text{ m/s}^2$ sugeruje nieistniejącą precyzję! Zawsze dopasuj liczbę miejsc po przecinku średniej do zaokrąglonej niepewności.'
```

```reveal
title: 'Zadanie laboratoryjne 1: Wyznaczanie przyspieszenia g ze spadku swobodnego'
prompt: 'Zespół badawczy badał swobodny spadek smartfona z wysokości $h = 1{,}20\text{ m}$ na gruby materac gimnastyczny. Z wykresu akcelerometru odczytano czas trwania stanu nieważkości (gdy odczyt spadał w okolice $0\text{ m/s}^2$) w pięciu próbach: $0{,}48\text{ s}$, $0{,}51\text{ s}$, $0{,}49\text{ s}$, $0{,}52\text{ s}$ oraz $0{,}50\text{ s}$. Oblicz: (a) średni czas spadku $\bar{t}$ i jego niepewność $\Delta t$ metodą połowy rozstępu, (b) doświadczalną wartość przyspieszenia ziemskiego ze wzoru $g = \frac{2h}{\bar{t}^2}$ i oceń, czy wynik jest wiarygodny.'
hint: 'W ruchu jednostajnie przyspieszonym bez prędkości początkowej droga wynosi $h = \frac{1}{2}gt^2$, skąd $g = \frac{2h}{t^2}$. Najpierw zsumuj pięć czasów, podziel przez $5$, a niepewność policz jako $\frac{t_{\max} - t_{\min}}{2}$.'
steps:
  - label: 'Krok 1 – Średni czas spadku (podpunkt a)'
    eq: '\bar{t} = \frac{t_1 + t_2 + t_3 + t_4 + t_5}{5}'
    op: 'Podstawiamy pięć zmierzonych czasów lotu'
    why: 'Symbol $t$ pochodzi od ang. *time* (czas, jednostka $\text{s}$). Średnia arytmetyczna $\bar{t}$ z pięciu niezależnych rzutów ogranicza wpływ przypadkowych błędów.'
  - eq: '\bar{t} = \frac{0{,}48\text{ s} + 0{,}51\text{ s} + 0{,}49\text{ s} + 0{,}52\text{ s} + 0{,}50\text{ s}}{5}'
    op: 'Sumujemy wyniki w liczniku'
    why: 'Suma pięciu czasów wynosi dokładnie $2{,}50\text{ s}$.'
  - eq: '\bar{t} = \frac{2{,}50\text{ s}}{5}'
    op: 'Dzielimy sumę przez $5$'
    why: 'Otrzymujemy średni czas spadku z zachowaniem dwóch miejsc po przecinku.'
  - eq: '\bar{t} = 0{,}50\text{ s}'
    op: 'Szacujemy niepewność czasu metodą połowy rozstępu'
    why: 'Wybieramy najdłuższy czas $t_{\max} = 0{,}52\text{ s}$ i najkrótszy $t_{\min} = 0{,}48\text{ s}$ z serii.'
  - label: 'Krok 2 – Niepewność pomiaru czasu'
    eq: '\Delta t = \frac{t_{\max} - t_{\min}}{2}'
    op: 'Podstawiamy wartości skrajne $t_{\max}$ oraz $t_{\min}$'
    why: 'Różnica $t_{\max} - t_{\min}$ to rozstęp serii; jego połowa daje szkolne oszacowanie niepewności $\Delta t$.'
  - eq: '\Delta t = \frac{0{,}52\text{ s} - 0{,}48\text{ s}}{2}'
    op: 'Odejmujemy i dzielimy przez $2$'
    why: 'Rozstęp wynosi $0{,}04\text{ s}$, więc jego połowa to $0{,}02\text{ s}$ (jedna cyfra znacząca, rząd części setnych – zgodny z zapisem $\bar{t} = 0{,}50\text{ s}$).'
  - eq: '\Delta t = 0{,}02\text{ s}'
    note: 'Stąd pełny zapis czasu spadku: $t = (0{,}50 \pm 0{,}02)\text{ s}$.'
    op: 'Przechodzimy do obliczenia przyspieszenia ziemskiego $g$'
    why: 'Z równania drogi w spadku swobodnym $h = \frac{1}{2}gt^2$ ($h$ od ang. *height*, $g$ od *gravity*) wynika wzór $g = \frac{2h}{\bar{t}^2}$.'
  - label: 'Krok 3 – Wyznaczenie przyspieszenia ziemskiego g (podpunkt b)'
    eq: 'g = \frac{2h}{\bar{t}^2}'
    op: 'Podstawiamy wysokość $h = 1{,}20\text{ m}$ oraz średni czas $\bar{t} = 0{,}50\text{ s}$'
    why: 'Obie wielkości są już w podstawowych jednostkach układu SI ($\text{m}$ i $\text{s}$), więc wynik wyjdzie w $\text{m/s}^2$.'
  - eq: 'g = \frac{2 \cdot 1{,}20\text{ m}}{(0{,}50\text{ s})^2}'
    op: 'Mnożymy w liczniku i podnosimy czas do kwadratu w mianowniku'
    why: 'W mianowniku podnosimy do kwadratu zarówno liczbę $0{,}50$, jak i jednostkę $\text{s}$, uzyskując $0{,}25\text{ s}^2$ – częstą pułapką jest zapomnienie o kwadracie przy czasie.'
  - eq: 'g = \frac{2{,}40\text{ m}}{0{,}25\text{ s}^2}'
    op: 'Wykonujemy dzielenie'
    why: 'Dzielenie przez $0{,}25$ odpowiada pomnożeniu przez $4$.'
  - eq: 'g = 9{,}60\text{ m/s}^2'
result: '**a)** $t = (0{,}50 \pm 0{,}02)\text{ s}$. **b)** $g = 9{,}60\text{ m/s}^2$. Wynik jest wiarygodny: różnica względem wartości tablicowej $9{,}81\text{ m/s}^2$ wynosi zaledwie ok. $2\%$ i mieści się w granicach niepewności pomiaru czasu (wystarczy czas krótszy o $0{,}005\text{ s}$, by otrzymać $g \approx 9{,}80\text{ m/s}^2$). Główne źródła rozbieżności to moment puszczenia telefonu z ręki, niepewność pomiaru wysokości $h$ oraz opór powietrza.'
```

## Ścieżka B: Pogoda a klimat na twardych danych

Przejdźmy teraz z pojedynczego pokoju na skalę całej miejscowości i dekad. W dyskusjach o zmianie klimatu niezwykle często pojawia się pozornie błyskotliwy argument: „W styczniu było u nas $-18^\circ\text{C}$, a zeszły lipiec był chłodniejszy niż dwa lata temu – gdzie tu ocieplenie?”.

Aby odpowiedzieć na takie stwierdzenie nie opinią, lecz fizyką i statystyką, trzeba zrozumieć fundamentalną różnicę między **pogodą** (*weather*) a **klimatem** (*climate*).

```scene
model: fizyka/dane-z-wykresu
title: 'Jedna doba i sześć dekad'
caption: 'Dwa zestawy danych: temperatura w ciągu jednej majowej doby oraz średnia temperatura roczna w Polsce w kolejnych dekadach (dane IMGW-PIB, w przybliżeniu). Kliknij punkt – odczytasz wartość A; kliknij drugi – scena policzy zmianę i tempo zmiany. Suwak przesuwa początek osi pionowej.'
height: 440
params: { dane: pogoda, start: 0, a: -1, b: -1 }
controls:
  - id: dane
    label: Dane
    type: choice
    options: [{ value: pogoda, label: 'pogoda: jedna doba' }, { value: klimat, label: 'klimat: dekady' }]
  - { id: start, label: Początek osi pionowej, type: slider, min: 0, max: 7, step: 1, value: 0, unit: '°C' }
steps:
  - title: 'Pogoda: jedna doba'
    text: 'Temperatura powietrza co $3$ godziny w słoneczny majowy dzień. Linia wyraźnie faluje – to stan atmosfery tu i teraz.'
    state: { dane: pogoda, start: 0, a: -1, b: -1 }
  - title: Piętnaście stopni w kilka godzin
    text: 'O 6:00 było $8\ ^\circ\text{C}$, o 15:00 już $23\ ^\circ\text{C}$: zmiana o $15\ ^\circ\text{C}$ w $9$ godzin. Tak duże wahania są w pogodzie czymś zwyczajnym.'
    state: { dane: pogoda, start: 0, a: 2, b: 5 }
  - title: 'Klimat: każdy punkt to dziesięć lat'
    text: 'Teraz każdy punkt to średnia z całej dekady – z tysięcy dobowych pomiarów. Dobowe i sezonowe skoki się w niej znoszą, więc linia jest spokojna.'
    state: { dane: klimat, start: 0, a: -1, b: -1 }
  - title: Niecałe dwa stopnie w pół wieku
    text: 'Od dekady 1961–1970 do dekady 2011–2020 średnia wzrosła z $7{,}5\ ^\circ\text{C}$ do $9{,}4\ ^\circ\text{C}$: o $1{,}9\ ^\circ\text{C}$ w $50$ lat, czyli średnio $0{,}38\ ^\circ\text{C}$ na każde $10$ lat. Liczba mała w porównaniu z dobowym skokiem – ale dotyczy średniej z całego kraju i całych dekad.'
    state: { dane: klimat, start: 0, a: 0, b: 5 }
  - title: Tempo nie jest stałe
    text: 'Między dwiema ostatnimi dekadami średnia wzrosła o $0{,}8\ ^\circ\text{C}$ – ponad dwa razy szybciej niż średnio w całym okresie.'
    state: { dane: klimat, start: 0, a: 4, b: 5 }
  - title: 'Twoja kolej: uważaj na oś'
    text: 'Oś pionowa zaczyna się teraz od $7\ ^\circ\text{C}$ i ten sam wzrost wygląda dużo stromiej. Przesuń suwak z powrotem na $0$ i porównaj. Liczby się nie zmieniły – zmienił się tylko rysunek, dlatego zawsze sprawdzaj, od czego zaczyna się oś.'
    state: { dane: klimat, start: 7, a: 0, b: 5 }
parts:
  - id: wykres
    name: Seria danych
    text: 'Punkty z tabeli pomiarów. Kliknij jeden, a potem drugi, żeby je porównać.'
  - id: os
    name: Oś pionowa
    text: 'Skala temperatury. Zanim cokolwiek odczytasz, sprawdź jednostkę i to, od jakiej liczby zaczyna się oś.'
  - id: odczyt
    name: Odczyty A i B
    text: 'Wartości odczytane z dwóch wybranych punktów.'
  - id: porownanie
    name: Zmiana i tempo
    text: 'Różnica dwóch odczytów oraz zmiana podzielona przez czas, który upłynął: w $^\circ\text{C}$ na godzinę albo w $^\circ\text{C}$ na $10$ lat.'
```

### Głębokie „dlaczego?”: fala na plaży kontra przypływ

Wyobraź sobie, że stoisz nad brzegiem oceanu i mierzysz wysokość wody w jednym miejscu:

- **Pogoda (*weather*)** to pojedyncze fale rozbijające się o brzeg – raz woda sięga wyżej, za chwilę cofa się o pół metra. Atmosfera jest układem chaotycznym o krótkiej pamięci (dni do tygodni): pojedyncze wyże, niże i meandry prądu strumieniowego (*jet stream*) potrafią na tydzień sprowadzić arktyczny mróz albo zwrotnikowy upał.
- **Klimat (*climate*)** to średni poziom morza – statystyczny obraz pogody w danym miejscu uśredniony przez **co najmniej $30$ lat** (taki okres referencyjny przyjmuje Światowa Organizacja Meteorologiczna, WMO).
- **Trend klimatyczny (*climate trend*)** to powoli podnoszący się przypływ. Nawet podczas przypływu trafiają się mniejsze fale (chłodniejsze lata), ale średni poziom wody systematycznie rośnie – bo zmienia się globalny bilans energetyczny planety wskutek wzrostu stężenia antropogenicznych gazów cieplarnianych.

Przypomnij sobie w obrazie, jak gazy cieplarniane zmieniają ten bilans.

```scene
model: fizyka/efekt-cieplarniany
title: 'Przypomnij sobie: bilans energii Ziemi'
caption: 'Zmieniaj ilość gazów cieplarnianych i patrz na termometr. Model jest uproszczony – jedna warstwa atmosfery, fale nie w skali, a sekunda w modelu to wiele lat. Liczby są orientacyjne.'
height: 480
controls:
  - id: gazy
    label: Gazy cieplarniane
    type: choice
    options: [{ value: brak, label: brak }, { value: naturalnie, label: naturalna ilość }, { value: wiecej, label: więcej CO₂ }]
    value: naturalnie
  - { id: podczerwien, label: Pokaż podczerwień, type: toggle, value: true }
steps:
  - title: Dopływ i odpływ energii
    text: 'Słońce ogrzewa powierzchnię Ziemi światłem widzialnym. Ogrzana powierzchnia sama wysyła **podczerwień** (w modelu dłuższe, szare paczki fal). Gdyby cała uciekała w kosmos, średnia temperatura wynosiłaby ok. $-18\ ^\circ\text{C}$.'
    focus: powierzchnia
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: brak, podczerwien: true }
  - title: Cząsteczki, które łapią podczerwień
    text: 'Para wodna i dwutlenek węgla pochłaniają podczerwień, a po chwili wysyłają ją w losową stronę – także z powrotem w dół. Powierzchnię dogrzewa więc i Słońce, i atmosfera.'
    focus: gazy
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: naturalnie, podczerwien: true }
  - title: 'Równowaga: +15 °C'
    text: 'Temperatura rośnie, aż odpływ energii w kosmos zrówna się z dopływem ze Słońca. Przy naturalnej ilości gazów cieplarnianych dzieje się to przy ok. $+15\ ^\circ\text{C}$.'
    focus: termometr
    camera: [1.7, 2.0, 9.6]
    target: [1.7, 1.4, 0]
    state: { gazy: naturalnie, podczerwien: true }
  - title: Więcej CO₂ – nowa równowaga
    text: 'Dokładamy dwutlenku węgla (w modelu mniej więcej dwa razy tyle). Przez pewien czas ucieka mniej energii, niż przychodzi, więc powierzchnia się ogrzewa – aż do nowej, wyższej równowagi (w modelu ok. $+18\ ^\circ\text{C}$). To jest fizyczna przyczyna „przypływu” widocznego w wieloletnich danych.'
    focus: termometr
    camera: [1.7, 2.0, 9.6]
    target: [1.7, 1.4, 0]
    state: { gazy: wiecej, podczerwien: true }
parts:
  - id: slonce
    name: Słońce
    text: 'Wysyła energię głównie jako światło widzialne, które atmosfera prawie w całości przepuszcza.'
  - id: powierzchnia
    name: Powierzchnia Ziemi
    text: 'Pochłania światło i się nagrzewa. Sama wysyła podczerwień – tym więcej, im jest cieplejsza.'
  - id: podczerwien
    name: Podczerwień
    text: 'Niewidzialne promieniowanie cieplne, którym Ziemia oddaje energię. W modelu kolor i długość fal są umowne.'
  - id: azot-tlen
    name: Azot i tlen
    text: 'Główne składniki powietrza. Podczerwieni prawie nie pochłaniają.'
  - id: gazy
    name: Gazy cieplarniane
    text: 'Para wodna, dwutlenek węgla, metan. Pochłaniają podczerwień i oddają energię we wszystkie strony – także w dół.'
  - id: termometr
    name: Termometr
    text: 'Średnia temperatura powierzchni. Zmienia się stopniowo, aż dopływ i odpływ energii się wyrównają.'
```

### Jak wydobyć trend z szumu? Średnia krocząca na danych IMGW

Otwarte dane wieloletnie dla Polski znajdziesz w publicznym repozytorium **IMGW-PIB** (Instytut Meteorologii i Gospodarki Wodnej – Dane Publiczne), gdzie dla setek stacji synoptycznych i klimatologicznych zapisano dobowe i miesięczne temperatury średnie, maksymalne, sumy opadów, liczbę **dni upalnych** ($T_{\max} \ge 30^\circ\text{C}$) oraz **nocy tropikalnych** ($T_{\min} \ge 20^\circ\text{C}$).

Gdy narysujesz wykres rocznych wartości z kolejnych lat, zobaczysz poszarpaną „piłę” – to szum pogodowy. Jak go wygładzić? Stosuje się **średnią kroczącą** (*moving average*, np. 5-letnią lub 10-letnią): zamiast pojedynczego roku liczysz średnią z okna kolejnych 5 lat, a potem przesuwasz to okno o rok w przód.

```text
  Temp. / dni upalne
    ^               * (rok ekstremalny)       Legenda:
    |         *    / \     *                  * --- *  dane roczne (szum pogodowy)
    |    *   / \  /   \   /                   =======  srednia kroczaca (trend)
    |   / \ /   \/     \=/=====>
    |  *   *    =======
    | =======
    +-----------------------------> czas (lata)
```

Sprawdź, jak działa średnia krocząca na konkretnym przykładzie. Poniżej podano roczną liczbę dni upalnych ($T_{\max} \ge 30^\circ\text{C}$) zarejestrowaną na przykładowej stacji w Polsce środkowej w 7 kolejnych latach:

| Rok | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Liczba dni upalnych | $14$ | $18$ | $10$ | $13$ | $15$ | $19$ | $23$ |

```derivation
title: 'Przykład – Obliczanie 5-letniej średniej kroczącej'
intro: 'Policzmy kolejne 5-letnie średnie kroczące liczby dni upalnych ($T_{\max} \ge 30^\circ\text{C}$) z powyższej tabeli, przesuwając okno za każdym razem o jeden rok w przód.'
steps:
  - label: 'Krok 1 – Okno 2018–2022'
    eq: '\bar{N}_{2018\text{–}2022} = \frac{14 + 18 + 10 + 13 + 15}{5}'
    op: 'Sumujemy pięć pierwszych wartości ($70$) i dzielimy przez $5$'
    why: 'Dla pierwszego okna bierzemy pięć kolejnych lat 2018–2022 ($N$ od ang. *number* – liczba dni upalnych) i obliczamy ich średnią arytmetyczną.'
  - eq: '\bar{N}_{2018\text{–}2022} = \frac{70}{5}'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy średnią roczną liczbę dni upalnych dla pierwszego pięcioletniego okna.'
  - eq: '\bar{N}_{2018\text{–}2022} = 14{,}0\text{ dnia}'
    op: 'Przesuwamy 5-letnie okno o jeden rok w przód (na lata 2019–2023)'
    why: 'Odrzucamy najstarszy rok 2018 ($14$ dni) i dopisujemy kolejny rok 2023 ($19$ dni), zachowując stałą szerokość okna równą $5$ lat.'
  - label: 'Krok 2 – Okno 2019–2023'
    eq: '\bar{N}_{2019\text{–}2023} = \frac{18 + 10 + 13 + 15 + 19}{5}'
    op: 'Sumujemy wartości w drugim oknie ($75$) i dzielimy przez $5$'
    why: 'Rok 2023 miał o $5$ dni upalnych więcej niż odrzucony rok 2018, więc średnia w oknie wzrośnie dokładnie o $1{,}0$ dnia.'
  - eq: '\bar{N}_{2019\text{–}2023} = \frac{75}{5}'
    op: 'Wykonujemy dzielenie'
    why: 'Wyznaczamy drugą wartość średniej kroczącej.'
  - eq: '\bar{N}_{2019\text{–}2023} = 15{,}0\text{ dnia}'
    op: 'Przesuwamy okno o kolejny rok (na lata 2020–2024)'
    why: 'Odrzucamy rok 2019 ($18$ dni) i dopisujemy rok 2024 ($23$ dni).'
  - label: 'Krok 3 – Okno 2020–2024'
    eq: '\bar{N}_{2020\text{–}2024} = \frac{10 + 13 + 15 + 19 + 23}{5}'
    op: 'Sumujemy wartości w trzecim oknie ($80$) i dzielimy przez $5$'
    why: 'Chłodniejszy rok 2020 ($10$ dni) nadal znajduje się w oknie, ale wyższe wartości z kolejnych lat podnoszą średnią.'
  - eq: '\bar{N}_{2020\text{–}2024} = \frac{80}{5}'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy trzecią wartość 5-letniej średniej kroczącej.'
  - eq: '\bar{N}_{2020\text{–}2024} = 16{,}0\text{ dnia}'
result: 'Zauważ, jak działa ten filtr: choć w roku 2020 nastąpił wyraźny spadek do $10$ dni (chłodniejsze lato), 5-letnia średnia krocząca przesunęła się płynnie w górę: $14{,}0 \to 15{,}0 \to 16{,}0$ dnia.'
```

```callout
kind: wskazowka
title: 'Jak zrobić rzetelny miniprojekt klimatyczny dla swojej gminy?'
text: 'Powyższy 7-letni przykład pokazuje samą technikę liczenia średniej kroczącej. W prawdziwej analizie klimatycznej pobierz z bazy IMGW serię co najmniej **30–50 lat** (np. porównaj okres 1961–1990 z okresem 1991–2020) dla najbliższej stacji. Policz zmianę średniej temperatury roku, liczby dni upalnych oraz liczby dni z opadem nawalnym, a następnie odnieś wyniki do planów zagospodarowania swojej miejscowości.'
```

### Co twarde dane mówią samorządowi Twojej miejscowości?

Fizyka klimatu przekłada się wprost na codzienne decyzje w mieście i na wsi:

1. **Miejska wyspa ciepła (*Urban Heat Island*, UHI):** Ciemny asfalt, blaszane dachy i beton mają niskie albedo (pochłaniają dużo światła słonecznego) oraz dużą pojemność cieplną – w dzień działają jak wielkie piece akumulacyjne, a w nocy oddają ciepło. Brak drzew i wilgotnej gleby wyłącza naturalne chłodzenie przez parowanie wody z gleby i roślin (**ewapotranspiracja**, *evapotranspiration*). Skutek? W upalną noc w zabetonowanym centrum miasta bywa o **$3\text{–}7^\circ\text{C}$ cieplej** niż na zadrzewionych obrzeżach!
2. **Retencja wody (*water retention*):** Cieplejsza atmosfera potrafi pomieścić więcej pary wodnej (około $7\%$ więcej na każdy $1^\circ\text{C}$ wzrostu temperatury – to fizyczna zależność Clausiusa-Clapeyrona). Dlatego w ocieplającym się klimacie okresy długich susz przeplatają się z gwałtownymi ulewami nawalnymi. Jeśli miasto jest szczelnie wybetonowane, cała woda błyskawicznie spływa do kanalizacji i powoduje lokalne podtopienia, zamiast wsiąkać w grunt. Rozwiązaniem są **ogrody deszczowe**, rozszczelnianie placów, zielone dachy, drzewa dające cień i zbiorniki małej retencji.

```reveal
title: 'Zadanie laboratoryjne 2: Średnia krocząca i weryfikacja argumentu'
prompt: 'Na lokalnej stacji meteorologicznej zarejestrowano w sześciu kolejnych latach następujące średnie temperatury lata (VI–VIII): rok 1: $18{,}2^\circ\text{C}$, rok 2: $19{,}4^\circ\text{C}$, rok 3: $18{,}0^\circ\text{C}$, rok 4: $19{,}6^\circ\text{C}$, rok 5: $19{,}8^\circ\text{C}$, rok 6: $20{,}6^\circ\text{C}$. Oblicz dwie kolejne 5-letnie średnie kroczące (dla lat 1–5 oraz 2–6), a następnie oceń stwierdzenie: „W roku 3 było chłodniej niż w roku 1, więc klimat w naszej gminie się nie ociepla”.'
hint: 'Dla lat 1–5 dodaj pięć pierwszych temperatur i podziel przez $5$. Dla lat 2–6 odrzuć pierwszy pomiar ($18{,}2^\circ\text{C}$) i dopisz szósty ($20{,}6^\circ\text{C}$). Pamiętaj też o minimalnej długości serii do pełnej oceny klimatu!'
steps:
  - label: 'Krok 1 – Średnia krocząca dla lat 1–5'
    eq: '\bar{T}_{1\text{–}5} = \frac{18{,}2 + 19{,}4 + 18{,}0 + 19{,}6 + 19{,}8}{5}\,^\circ\text{C}'
    op: 'Sumujemy pięć pierwszych temperatur w liczniku'
    why: 'Symbol $T$ pochodzi od ang. *temperature* (temperatura, tutaj w stopniach Celsjusza $^\circ\text{C}$). Do pierwszego 5-letniego okna włączamy lata 1–5.'
  - eq: '\bar{T}_{1\text{–}5} = \frac{95{,}0^\circ\text{C}}{5}'
    op: 'Dzielimy sumę przez $5$'
    why: 'Otrzymujemy średnią temperaturę lata dla pierwszego pięciolecia.'
  - eq: '\bar{T}_{1\text{–}5} = 19{,}0^\circ\text{C}'
    op: 'Przesuwamy 5-letnie okno na lata 2–6'
    why: 'Odrzucamy rok 1 ($18{,}2^\circ\text{C}$) i dopisujemy rok 6 ($20{,}6^\circ\text{C}$), aby porównać sąsiednie 5-letnie średnie.'
  - label: 'Krok 2 – Średnia krocząca dla lat 2–6'
    eq: '\bar{T}_{2\text{–}6} = \frac{19{,}4 + 18{,}0 + 19{,}6 + 19{,}8 + 20{,}6}{5}\,^\circ\text{C}'
    op: 'Sumujemy pięć temperatur w drugim oknie'
    why: 'Suma wzrosła o $20{,}6 - 18{,}2 = 2{,}4^\circ\text{C}$, z $95{,}0^\circ\text{C}$ do $97{,}4^\circ\text{C}$.'
  - eq: '\bar{T}_{2\text{–}6} = \frac{97{,}4^\circ\text{C}}{5}'
    op: 'Dzielimy sumę przez $5$'
    why: 'Wyznaczamy dokładną wartość drugiej średniej kroczącej.'
  - eq: '\bar{T}_{2\text{–}6} = 19{,}48^\circ\text{C}'
    op: 'Zaokrąglamy do jednego miejsca po przecinku (jak w danych wejściowych)'
    why: 'Dane z tabeli podano z dokładnością do $0{,}1^\circ\text{C}$, więc końcową średnią warto zaokrąglić do tego samego rzędu.'
  - eq: '\bar{T}_{2\text{–}6} \approx 19{,}5^\circ\text{C}'
result: 'Średnie kroczące wynoszą $\bar{T}_{1\text{–}5} = 19{,}0^\circ\text{C}$ oraz $\bar{T}_{2\text{–}6} \approx 19{,}5^\circ\text{C}$. Stwierdzenie z zadania jest błędne z dwóch powodów. Po pierwsze, pojedynczy chłodniejszy sezon (rok 3) to naturalne **wahanie pogodowe**, a nie dowód na brak trendu – w tym samym okresie 5-letnia średnia krocząca wzrosła o ok. $0{,}5^\circ\text{C}$ (dokładnie o $0{,}48^\circ\text{C}$). Po drugie, do potwierdzenia albo obalenia trendu klimatycznego nie wystarcza porównanie dwóch lat ani nawet 6-letnia seria – rzetelna analiza klimatu wymaga co najmniej **30 lat** danych.'
```

## Połącz angielskie i polskie pojęcia warsztatu badacza

```match
title: 'Dopasuj czujnik lub pojęcie (PL / EN) do jego roli fizycznej'
pairs:
  - { left: 'Akcelerometr MEMS (*accelerometer*)', right: 'mierzy przyspieszenie przez zmianę pojemności kondensatora przy ugięciu krzemowych sprężynek' }
  - { left: 'Niepewność pomiarowa (*measurement uncertainty*)', right: 'przedział wokół średniej określający dokładność i rozrzut serii pomiarów' }
  - { left: 'Częstotliwość próbkowania (*sampling rate*)', right: 'liczba odczytów zapisywanych przez czujnik cyfrowy w ciągu jednej sekundy' }
  - { left: 'Średnia krocząca (*moving average*)', right: 'wygładza krótkoterminowe wahania pogody, aby odsłonić wieloletni trend' }
  - { left: 'Miejska wyspa ciepła (*Urban Heat Island*)', right: 'nocne przegrzewanie zabetonowanych centrów miast względem okolic zadrzewionych' }
  - { left: 'Retencja wody (*water retention*)', right: 'zatrzymywanie wody opadowej w glebie i zbiornikach zamiast szybkiego spływu do kanałów' }
```

## Sprawdź się

```quiz
title: 'Sprawdź swoje rozumienie warsztatu badawczego'
questions:
  - question: 'Smartfon leżący nieruchomo na biurku pokazuje w akcelerometrze pionowym około $9{,}81\text{ m/s}^2$, a upuszczony swobodnie na miękką poduszkę wskazuje w trakcie lotu niemal $0\text{ m/s}^2$. Dlaczego?'
    options:
      - text: 'Podczas spadku grawitacja Ziemi na chwilę przestaje działać na telefon.'
        feedback: 'Grawitacja działa cały czas – to właśnie ona powoduje przyspieszenie spadającego telefonu!'
      - text: 'W trakcie swobodnego spadku obudowa telefonu i mikroskopijna masa próbna MEMS spadają z tym samym przyspieszeniem $g$, więc krzemowe sprężynki nie uginają się.'
        correct: true
      - text: 'Podczas szybkiego ruchu czujnik nie nadąża z próbkowaniem i zawiesza odczyt na zerze.'
        feedback: 'Akcelerometr próbkuje nawet 100–400 razy na sekundę i dokładnie rejestruje przejście od $9{,}81$ do $0\text{ m/s}^2$.'
      - text: 'Powietrze wypycha telefon w górę z siłą równą jego ciężarowi od pierwszej milisekundy lotu.'
        feedback: 'Na małych wysokościach i małych prędkościach opór powietrza jest znikomy w porównaniu z ciężarem telefonu.'
    explanation: 'Na biurku sprężynki akcelerometru muszą podtrzymywać krzemową masę próbną przeciw grawitacji (ugięcie odpowiada $1g$). Podczas swobodnego spadku układ jest w stanie nieważkości, więc sprężynki są rozluźnione i pojemność kondensatora odpowiada odczytowi $0\text{ m/s}^2$.'
  - question: 'W czterech pomiarach przyspieszenia wózka uzyskano wyniki: $1{,}42$, $1{,}36$, $1{,}44$ i $1{,}38\text{ m/s}^2$. Który zapis końcowego wyniku ze średnią i niepewnością (połową rozstępu) jest poprawny?'
    options:
      - text: '$a = (1{,}40 \pm 0{,}04)\text{ m/s}^2$'
        correct: true
      - text: '$a = (1{,}40 \pm 0{,}08)\text{ m/s}^2$'
        feedback: 'Rozstęp wynosi $1{,}44 - 1{,}36 = 0{,}08\text{ m/s}^2$, ale niepewność szacujemy jako jego połowę!'
      - text: '$a = (1{,}4 \pm 0{,}04)\text{ m/s}^2$'
        feedback: 'Liczba miejsc po przecinku w średniej ($1{,}40$) musi zgadzać się z rzędem zaokrąglonej niepewności ($0{,}04$).'
      - text: '$a = (1{,}400 \pm 0{,}04)\text{ m/s}^2$'
        feedback: 'Trzecia cyfra po przecinku to fałszywa dokładność – już druga cyfra po przecinku ma niepewność $\pm 4$.'
    explanation: |
      Najpierw obliczamy średnią arytmetyczną z czterech pomiarów (ich suma wynosi $5{,}60\text{ m/s}^2$):

      $$
      \bar{a} = \frac{1{,}42 + 1{,}36 + 1{,}44 + 1{,}38}{4}\text{ m/s}^2
      $$

      $$
      \bar{a} = 1{,}40\text{ m/s}^2
      $$

      Następnie wyznaczamy połowę rozstępu (różnica skrajnych wyników wynosi $0{,}08\text{ m/s}^2$):

      $$
      \Delta a = \frac{1{,}44 - 1{,}36}{2}\text{ m/s}^2
      $$

      $$
      \Delta a = 0{,}04\text{ m/s}^2
      $$

      Obie liczby zapisujemy do drugiego miejsca po przecinku.
  - question: 'Dlaczego w analizie wieloletnich danych ze stacji meteorologicznej często nakłada się na wykres średnią kroczącą (np. 5-letnią lub 10-letnią)?'
    options:
      - text: 'Aby usunąć ze zbioru wszystkie lata, które nie pasują do założonej hipotezy.'
        feedback: 'Nigdy nie usuwamy poprawnych pomiarów! Średnia krocząca uwzględnia wszystkie kolejne lata bez wyjątku.'
      - text: 'Aby wygładzić krótkoterminowe, naturalne wahania pogodowe i wyraźniej zobaczyć długoterminowy trend klimatyczny.'
        correct: true
      - text: 'Ponieważ dane z pojedynczych lat mają różne jednostki temperatury.'
        feedback: 'Wszystkie lata są mierzone w tej samej skali temperatur (np. w stopniach Celsjusza).'
      - text: 'Aby zamienić temperaturę powietrza na sumę opadów atmosferycznych.'
        feedback: 'Średnia krocząca nie zmienia mierzonej wielkości fizycznej – uśrednia ją jedynie w przesuwającym się oknie czasowym.'
    explanation: 'Naturalna zmienność pogody z roku na rok tworzy na wykresie „poszarpaną piłę”. Średnia krocząca tłumi ten krótkookresowy szum, zachowując prawdziwy kierunek wieloletnich zmian.'
  - question: 'W lokalnej gminie dane z ostatnich 40 lat pokazują wyraźny wzrost liczby nocy tropikalnych oraz częstsze ulewy nawalne powodujące podtopienia rynku. Które rozwiązanie najlepiej odpowiada na oba te zjawiska naraz?'
    options:
      - text: 'Wyłożenie całego placu nową, ciemną kostką granitową i powiększenie rur kanalizacyjnych.'
        feedback: 'Ciemna, nieprzepuszczalna nawierzchnia jeszcze silniej nagrzewa się w słońcu (wzmacnia wyspę ciepła) i nie zatrzymuje wody w gruncie.'
      - text: 'Rozszczelnienie części nawierzchni, posadzenie wysokich drzew dających cień oraz założenie ogrodów deszczowych zatrzymujących wodę opadową.'
        correct: true
      - text: 'Zainstalowanie większej liczby klimatyzatorów w budynkach otaczających rynek.'
        feedback: 'Klimatyzatory chłodzą wnętrza, ale wyrzucają dodatkowe ciepło na zewnątrz – pogłębiając miejską wyspę ciepła – i nie pomagają w retencji wody.'
      - text: 'Codzienne podlewanie rozgrzanego betonu wodą pitną z wodociągu.'
        feedback: 'To marnowanie zasobów wody pitnej przy minimalnym i bardzo krótkotrwałym efekcie chłodzenia.'
    explanation: 'Drzewa i ogrody deszczowe jednocześnie obniżają temperaturę (cień + chłodzenie przez parowanie wody z roślin i gleby) oraz zwiększają lokalną retencję, przyjmując nadmiar wody podczas ulewy.'
```

## Podsumowanie

- **Akcelerometr MEMS** w smartfonie wykorzystuje bezwładność mikroskopijnej krzemowej masy na sprężynkach i pomiar pojemności kondensatora; reaguje na przyspieszenie właściwe (dlatego na stole wskazuje ok. $9{,}81\text{ m/s}^2$, a w swobodnym spadku $0\text{ m/s}^2$).
- **Rzetelny wynik pomiarowy** to nie pojedyncza liczba, lecz średnia arytmetyczna z serii powtórzeń wraz z oszacowaną niepewnością ($x = \bar{x} \pm \Delta x$), zapisana z dopasowaną liczbą cyfr znaczących.
- **Pogoda** to krótkoterminowy, zmienny stan atmosfery, natomiast **klimat** to wieloletnia statystyka (co najmniej $30$ lat). Pojedynczy chłodny sezon nie obala wieloletniego trendu klimatycznego.
- **Średnia krocząca** pozwala oddzielić roczny szum pogodowy od długoterminowego trendu w otwartych danych (np. z baz IMGW-PIB).
- **Fizyka wspiera decyzje lokalne:** analiza danych o upałach i opadach wskazuje, dlaczego miasta potrzebują zieleni, cienia i małej retencji zamiast kolejnych hektarów szczelnego betonu.
