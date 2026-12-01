---
title: "Powtórka: drgania, fale i dźwięk"
requirements: ["VIII.1", "VIII.3", "VIII.4", "VIII.5", "VIII.6"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie pojęcia i wzory z rozdziału: T, f, A, λ oraz v,'
  - wyjaśnisz swoimi słowami, jak powstaje i rozchodzi się fala mechaniczna oraz dźwięk,
  - 'rozwiążesz zadania o falach na sznurze, falach na wodzie, burzy oraz wysokości i głośności dźwięku.'
keywords: [powtórka, drgania, okres drgań, częstotliwość, amplituda, fala mechaniczna, długość fali, prędkość fali, dźwięk, wysokość dźwięku]
---

## Mapa pojęć i wzorów z rozdziału

W ciągu pięciu lekcji przeszliśmy całą drogę: od zwykłej huśtawki i linijki na ławce, przez wędrujące zaburzenie na sznurze i jeziorze, aż po fale dźwiękowe, burzę i dźwięki gitary. Wszystkie nowe słowa i wzory układają się w jedną przejrzystą mapę.

| Wielkość fizyczna | Symbol | Co opisuje? | Podstawowa jednostka | Najważniejszy wzór |
|---|---|---|---|---|
| **Amplituda** | $A$ | największe wychylenie od położenia równowagi (dla dźwięku: decyduje o głośności) | metr ($\text{m}$) | połowa odległości skraj–skraj |
| **Okres drgań** | $T$ | czas jednego pełnego drgania („tam i z powrotem”) | sekunda ($\text{s}$) | $T = \frac{1}{f}$, $T = \frac{t}{N}$ |
| **Częstotliwość** | $f$ | liczba pełnych drgań w $1\ \text{s}$ (dla dźwięku: decyduje o wysokości) | herc ($\text{Hz} = \frac{1}{\text{s}}$) | $f = \frac{1}{T}$, $f = \frac{N}{t}$ |
| **Długość fali** | $\lambda$ | odległość między dwoma sąsiednimi grzbietami (albo zagęszczeniami) | metr ($\text{m}$) | $\lambda = \frac{v}{f}$, $\lambda = v \cdot T$ |
| **Prędkość fali** | $v$ | jak szybko zaburzenie wędruje przez ośrodek | $\text{m/s}$ | $v = \frac{\lambda}{T}$, $v = \lambda \cdot f$ |

```callout
kind: zapamietaj
title: Trzy złote zasady tego rozdziału
text: '**1.** Fala mechaniczna przenosi **zaburzenie i energię**, ale **nie przenosi materii** – cząsteczki ośrodka drgają na miejscu. **2.** Każda fala mechaniczna (w tym dźwięk) potrzebuje **ośrodka** – w próżni panuje cisza. **3.** **Wysokość dźwięku** zależy od **częstotliwości $f$**, a **głośność** od **amplitudy $A$**!'
```

Trzecią zasadę i wzór $\lambda = \frac{v}{f}$ przypomnij sobie w obrazie – na strunie gitary z zadania 4.

```scene
model: fizyka/wysokosc-i-glosnosc
title: 'Przypomnij sobie w obrazie: struna, fala i dwa suwaki'
caption: 'Struna gitary, a obok trzy metry powietrza w ogromnym powiększeniu (ruch zwolniony 340 razy). Przejdź kroki, a potem ustawiaj suwaki i sprawdzaj swoje rachunki klamrą λ.'
height: 470
params: { tryb: fala, zrodlo: struna }
controls:
  - { id: czestotliwosc, label: Częstotliwość f, type: slider, min: 220, max: 680, step: 4, value: 220, unit: Hz }
  - { id: amplituda, label: Amplituda A, type: slider, min: 0, max: 100, step: 5, value: 25, unit: "%" }
  - { id: gra, label: Struna drga, type: toggle, value: false }
steps:
  - title: Wolna struna
    text: Struna czeka na szarpnięcie. Powietrze obok jest spokojne, a wykres fali płaski. Zanim pójdziesz dalej, przypomnij sobie – co decyduje o **głośności**, a co o **wysokości** dźwięku?
    state: { gra: false, czestotliwosc: 220, amplituda: 25, klamry: brak }
  - title: Delikatnie
    text: 'Delikatne szarpnięcie to mała **amplituda** $A$. Klamra na wykresie sięga od środka do grzbietu – nie od doliny do grzbietu! Zagęszczenia są słabe, dźwięk **cichy**.'
    state: { gra: true, czestotliwosc: 220, amplituda: 25, klamry: A }
  - title: Mocno
    text: 'Ta sama struna szarpnięta mocno – amplituda rośnie, dźwięk jest **głośniejszy**. Rytm drgań i odstęp zagęszczeń zostały te same, więc **wysokość** się nie zmieniła.'
    state: { gra: true, czestotliwosc: 220, amplituda: 90, klamry: A }
  - title: W połowie długości, delikatnie
    text: 'Palec skraca strunę o połowę, więc drga ona dwa razy szybciej ($440\ \text{Hz}$) – dźwięk jest **wyższy**. Szarpnięcie było delikatne, więc jest też **cichszy**. Zmieniły się obie cechy, każda z innego powodu.'
    state: { gra: true, czestotliwosc: 440, amplituda: 25, klamry: A }
  - title: Długość fali
    text: 'Klamra $\lambda$ mierzy odstęp od zagęszczenia do **następnego** zagęszczenia (od grzbietu do grzbietu). Przy $340\ \text{Hz}$ wychodzi $1\ \text{m}$, bo $\lambda = \frac{v}{f} = \frac{340\ \text{m/s}}{340\ \text{Hz}}$.'
    state: { gra: true, czestotliwosc: 340, amplituda: 60, klamry: lambda }
  - title: 680 Hz
    text: 'Częstotliwość dwa razy większa, prędkość ta sama – zagęszczenia leżą dwa razy gęściej: $\lambda = \frac{340\ \text{m/s}}{680\ \text{Hz}} = 0{,}5\ \text{m}$. Fale biegną po pasku tak samo szybko jak przedtem.'
    state: { gra: true, czestotliwosc: 680, amplituda: 60, klamry: lambda }
  - title: Twoja kolej
    text: 'Ustaw $f = 500\ \text{Hz}$ i policz w zeszycie $\lambda$. Potem sprawdź wynik klamrą. Na koniec włącz cichy **dźwięk** przyciskiem w rogu sceny i posłuchaj, co robi każdy suwak.'
    state: { gra: true, klamry: obie }
parts:
  - id: zrodlo
    name: Struna
    text: Źródło dźwięku. Długość drgającej części ustala **częstotliwość** (krótsza – szybciej), a siła szarpnięcia – **amplitudę**.
  - id: wykres
    name: Wykres fali
    text: Grzbiet leży nad zagęszczeniem powietrza, dolina nad rozrzedzeniem. To obraz fali podłużnej narysowany tak jak fala na sznurze.
  - id: amplituda
    name: Amplituda
    text: 'Największe wychylenie od środka – klamra $A$ sięga od przerywanej linii do grzbietu. Decyduje o **głośności**.'
  - id: dlugosc-fali
    name: Długość fali
    text: 'Odległość między sąsiednimi zagęszczeniami. Scena mierzy ją na pasku, a wynik zgadza się ze wzorem $\lambda = \frac{v}{f}$ dla $v = 340\ \text{m/s}$.'
  - id: powietrze
    name: Powietrze
    text: Cząsteczki kołyszą się w miejscu, a zagęszczenia (limonkowe pasma) biegną w prawo – fala przenosi zaburzenie i energię, nie materię.
  - id: wysokosc
    name: Wysokość dźwięku
    text: Zależy od częstotliwości $f$.
  - id: glosnosc
    name: Głośność dźwięku
    text: Zależy od amplitudy $A$.
```

## Połącz i uporządkuj

Zacznijmy od rozgrzewki – połącz pojęcia z ich znaczeniem i ułóż drogę dźwięku ze struny gitary do ucha.

```match
title: Połącz pojęcie z jego znaczeniem lub jednostką
pairs:
  - { left: 'okres drgań (T)', right: 'czas jednego pełnego drgania; jednostka: s' }
  - { left: 'częstotliwość (f)', right: 'liczba pełnych drgań w 1 s; jednostka: Hz' }
  - { left: 'amplituda (A)', right: 'największe wychylenie z położenia równowagi; decyduje o głośności dźwięku' }
  - { left: 'długość fali (λ)', right: 'odległość między dwoma sąsiednimi grzbietami lub zagęszczeniami; jednostka: m' }
  - { left: 'prędkość fali (v)', right: 'v = λ / T = λ · f; w powietrzu dla dźwięku ok. 340 m/s' }
  - { left: 'fala podłużna', right: 'drgania równoległe do biegu fali (zagęszczenia i rozrzedzenia, np. dźwięk w powietrzu)' }
  - { left: 'wysokość dźwięku', right: 'zależy od częstotliwości drgań – wyższa częstotliwość to wyższy ton' }
  - { left: 'ultradźwięki', right: 'fale dźwiękowe o częstotliwości powyżej 20 000 Hz (np. echolokacja nietoperzy, USG)' }
```

```order
task: Ułóż po kolei, jak dźwięk ze struny gitary dociera do ucha.
items:
  - 'Palec szarpie strunę gitary i wprawia ją w szybkie drgania wokół położenia równowagi.'
  - 'Drgająca struna (i pudło gitary) na przemian ściska i rozrzedza sąsiednie cząsteczki powietrza.'
  - 'Fala podłużna (zagęszczenia i rozrzedzenia) wędruje przez pokój z prędkością ok. 340 m/s.'
  - 'Zmiany ciśnienia powietrza wprawiają w drgania błonę bębenkową w uchu.'
  - 'Impuls dociera do mózgu i słyszymy dźwięk o wysokości odpowiadającej częstotliwości struny.'
```

## Fiszki do szybkiej powtórki

Przeklikaj karty i sprawdź, czy potrafisz odpowiedzieć na każde hasło swoimi słowami, zanim odwrócisz fiszkę.

```flashcards
title: Słowniczek rozdziału – drgania, fale i dźwięk
cards:
  - { front: 'Jedno pełne drganie', back: 'Pełny ruch „tam i z powrotem” aż do powrotu w położenie startowe w tę samą stronę.' }
  - { front: 'Związek między okresem T i częstotliwością f', back: 'f = 1/T oraz T = 1/f. Im krótszy okres (szybsze drgania), tym większa częstotliwość.' }
  - { front: 'Fala poprzeczna vs podłużna', back: 'Poprzeczna: drgania prostopadłe do biegu fali (sznur – grzbiety i doliny). Podłużna: drgania równoległe (sprężyna, dźwięk – zagęszczenia i rozrzedzenia).' }
  - { front: 'Co wędruje w fali mechanicznej?', back: 'Zaburzenie i energia. Cząsteczki ośrodka (np. kawałki sznura, woda, powietrze) drgają na miejscu.' }
  - { front: 'Wzór na prędkość fali', back: 'v = λ / T = λ · f. W czasie jednego okresu T fala przesuwa się o jedną długość fali λ.' }
  - { front: 'Co się dzieje z λ, gdy rośnie f przy stałym v?', back: 'Długość fali λ maleje (grzbiety zagęszczają się), ponieważ λ = v / f.' }
  - { front: 'Reguła 3 sekund podczas burzy', back: 'Dźwięk biegnie ok. 340 m/s, czyli 1 km w ok. 3 s. Podziel sekundy między błyskiem a grzmotem przez 3, a dostaniesz odległość w km.' }
  - { front: 'Zakres słyszalności człowieka', back: 'Około 20–20 000 Hz. Poniżej 20 Hz: infradźwięki; powyżej 20 000 Hz: ultradźwięki.' }
```

## Zadania powtórkowe

```callout
kind: uwaga
title: Cztery najczęstsze pułapki przed sprawdzianem
text: '**1.** Amplituda to wychylenie od **środka** do skraju, a nie od skraju do skraju. **2.** Jedno pełne drganie to droga **tam i z powrotem** do punktu startu w tę samą stronę. **3.** Długość fali $\lambda$ to odległość od grzbietu do **następnego grzbietu** (od grzbietu do doliny jest tylko $\frac{1}{2}\lambda$). **4.** Mocniejsze szarpnięcie struny zwiększa **głośność** (amplitudę), a nie **wysokość** (częstotliwość)!'
```

Rozwiąż cztery przekrojowe zadania w zeszycie, a następnie porównaj swoje rachunki i uzasadnienia z odpowiedziami.

```reveal
title: Zadanie 1 – fala na sznurze
prompt: 'Ktoś porusza końcem napiętego sznura w górę i w dół, wykonując $12$ pełnych drgań w czasie $6\ \text{s}$. Odległość między dwoma sąsiednimi grzbietami biegnącej fali wynosi $\lambda = 2\ \text{m}$. (a) Oblicz okres $T$, częstotliwość $f$ i prędkość fali $v$. (b) Jaka będzie długość fali, jeśli przy tym samym napięciu sznura zwiększymy częstotliwość drgań ręki dwukrotnie?'
hint: 'Najpierw oblicz $T = \frac{t}{N}$ i $f = \frac{N}{t}$, potem użyj $v = \lambda \cdot f$. Pamiętaj, że prędkość fali na tym samym sznurze się nie zmienia!'
intro: 'Dane: $N = 12$ pełnych drgań w czasie $t = 6\ \text{s}$, $\lambda = 2\ \text{m}$; w (b) częstotliwość rośnie dwukrotnie, a napięcie sznura się nie zmienia. Szukane: okres $T$, częstotliwość $f$, prędkość fali $v$ i nowa długość fali $\lambda_2$.'
parts:
  - label: '(a) Okres drgań $T$'
    task: 'T = \frac{t}{N}'
    idea: '**Okres** to czas jednego pełnego drgania. Ręka wykonała $12$ jednakowych drgań, więc łączny czas $6\ \text{s}$ dzielimy po równo na $12$ części.'
    steps:
      - eq: 'T = \frac{6\ \text{s}}{12}'
        op: 'Dzielimy $6$ przez $12$'
        why: 'Drgań jest więcej niż sekund, więc jedno drganie trwa krócej niż sekundę. $12$ to liczba drgań bez jednostki, więc wynik zostaje w sekundach.'
    final: 'T = 0{,}5\ \text{s}'
  - label: '(a) Częstotliwość $f$'
    task: 'f = \frac{N}{t}'
    idea: '**Częstotliwość** mówi, ile pełnych drgań mieści się w jednej sekundzie: liczbę drgań dzielimy przez czas.'
    steps:
      - eq: 'f = \frac{12}{6\ \text{s}}'
        op: 'Dzielimy $12$ przez $6$'
        why: '$12$ drgań rozłożonych równo na $6$ sekund to po $2$ drgania w każdej sekundzie. „Na sekundę” to herc: $1\ \text{Hz} = \frac{1}{\text{s}}$.'
      - eq: 'f = 2\ \text{Hz}'
        op: 'Sprawdzamy odwrotnością okresu: $f = \frac{1}{T}$'
        why: 'Jedno drganie trwa $0{,}5\ \text{s}$, więc w sekundzie mieszczą się dokładnie dwa – oba sposoby muszą dać ten sam wynik.'
      - label: 'Sprawdzenie'
        eq: 'f = \frac{1}{0{,}5\ \text{s}} = 2\ \text{Hz}'
    final: 'f = 2\ \text{Hz}'
  - label: '(a) Prędkość fali $v$'
    task: 'v = \lambda \cdot f'
    idea: 'W każdej sekundzie ręka wysyła $f$ fal, a każda ma długość $\lambda$. Fala przesuwa się w ciągu sekundy o tyle metrów, ile mają razem te fale ułożone jedna za drugą.'
    steps:
      - eq: 'v = 2\ \text{m} \cdot 2\ \text{Hz}'
        op: 'Mnożymy'
        why: '$2$ fale po $2\ \text{m}$ to $4\ \text{m}$ w każdej sekundzie. Ponieważ $1\ \text{Hz} = \frac{1}{\text{s}}$, iloczyn jednostek $\text{m} \cdot \text{Hz}$ daje metry na sekundę ($\text{m/s}$).'
    final: 'v = 4\ \text{m/s}'
  - label: '(b) Długość fali przy dwa razy większej częstotliwości'
    task: '\lambda_2 = \frac{v}{f_2}'
    idea: 'Napięcie sznura się nie zmienia, więc prędkość fali zostaje ta sama: $v = 4\ \text{m/s}$. Zmienia się tylko częstotliwość drgań ręki. Wzór $\lambda = \frac{v}{f}$ dostajemy z $v = \lambda \cdot f$, dzieląc obie strony przez $f$.'
    steps:
      - eq: 'f_2 = 2 \cdot 2\ \text{Hz} = 4\ \text{Hz}'
        op: 'Podstawiamy $v = 4\ \text{m/s}$ i $f_2 = 4\ \text{Hz}$'
        why: 'W ciągu sekundy fala przebiega te same $4\ \text{m}$, ale mieści się na nich teraz dwa razy więcej fal – grzbiety leżą bliżej siebie, a każda fala jest krótsza.'
      - eq: '\lambda_2 = \frac{4\ \text{m/s}}{4\ \text{Hz}}'
    final: '\lambda_2 = 1\ \text{m}'
result: '**(a)** Okres wynosi $T = 0{,}5\ \text{s}$, częstotliwość $f = 2\ \text{Hz}$, a prędkość fali $v = 4\ \text{m/s}$. **(b)** Nowa długość fali to $\lambda_2 = 1\ \text{m}$ – długość fali zmalała dwa razy.'
```

```reveal
title: Zadanie 2 – fale na jeziorze i korek
prompt: 'Na jeziorze pływający korek unosi się i opada na nadbiegających falach, wykonując $5$ pełnych drgań w czasie $10\ \text{s}$. Prędkość fal na powierzchni wody wynosi $v = 1{,}5\ \text{m/s}$. (a) Oblicz okres drgań $T$, częstotliwość $f$ oraz długość fali $\lambda$. (b) Wyjaśnij, dlaczego mimo nadbiegających fal korek nie dopływa razem z nimi do brzegu.'
hint: 'Skoro znasz $v$ oraz $T$, długość fali obliczysz od razu z $\lambda = v \cdot T$ (lub $\lambda = \frac{v}{f}$).'
intro: 'Dane: korek wykonuje $N = 5$ pełnych drgań w czasie $t = 10\ \text{s}$; prędkość fal $v = 1{,}5\ \text{m/s}$. Szukane: okres $T$, częstotliwość $f$, długość fali $\lambda$ oraz odpowiedź, dlaczego korek nie dopływa do brzegu.'
parts:
  - label: '(a) Okres drgań $T$'
    task: 'T = \frac{t}{N}'
    steps:
      - eq: 'T = \frac{10\ \text{s}}{5}'
        op: 'Dzielimy $10$ przez $5$'
        why: 'Okres to czas jednego pełnego drgania korka – w górę i w dół. Łączny czas $10\ \text{s}$ dzielimy po równo na $5$ jednakowych drgań.'
    final: 'T = 2\ \text{s}'
  - label: '(a) Częstotliwość $f$'
    task: 'f = \frac{N}{t}'
    steps:
      - eq: 'f = \frac{5}{10\ \text{s}}'
        op: 'Dzielimy $5$ przez $10$'
        why: 'Częstotliwość mówi, ile drgań korek wykonuje w ciągu jednej sekundy. Jedno drganie trwa aż $2\ \text{s}$, więc w sekundzie mieści się tylko pół drgania.'
    final: 'f = 0{,}5\ \text{Hz}'
  - label: '(a) Długość fali $\lambda$'
    task: '\lambda = v \cdot T'
    idea: 'W czasie jednego okresu $T$ grzbiet fali przesuwa się dokładnie o jedną długość fali $\lambda$ – korek zdąży wtedy raz się unieść i opaść. Droga to prędkość razy czas.'
    steps:
      - eq: '\lambda = 1{,}5\ \text{m/s} \cdot 2\ \text{s}'
        op: 'Mnożymy'
        why: 'W każdej z $2$ sekund fala przesuwa się o $1{,}5\ \text{m}$. Sekundy w jednostkach $\text{m/s} \cdot \text{s}$ się skracają i dostajemy wynik w metrach.'
      - eq: '\lambda = 3\ \text{m}'
        op: 'Sprawdzamy drugim wzorem: $\lambda = \frac{v}{f}$'
        why: 'Oba wzory opisują tę samą falę, więc muszą dać tę samą długość.'
      - label: 'Sprawdzenie'
        eq: '\lambda = \frac{1{,}5\ \text{m/s}}{0{,}5\ \text{Hz}} = 3\ \text{m}'
    final: '\lambda = 3\ \text{m}'
result: '**(a)** Okres drgań korka wynosi $T = 2\ \text{s}$, częstotliwość $f = 0{,}5\ \text{Hz}$, a długość fali $\lambda = 3\ \text{m}$. **(b)** Korek nie dopływa do brzegu, bo fala mechaniczna przenosi **zaburzenie i energię**, a nie samą wodę. Cząsteczki wody (a z nimi korek) drgają w miejscu wokół swoich położeń równowagi, a zaburzenie biegnie dalej w stronę brzegu.'
```

```reveal
title: Zadanie 3 – burza, grzmot i kosmos
prompt: 'Podczas burzy między błyskiem pioruna a grzmotem upłynęło $6\ \text{s}$. (a) Jak daleko uderzył piorun (przyjmij prędkość dźwięku w powietrzu $v = 340\ \text{m/s}$)? (b) Ile czasu potrzebowałaby fala dźwiękowa na przebycie tej samej odległości w wodzie ($v = 1500\ \text{m/s}$)? (c) Dlaczego na Księżycu nawet ogromne uderzenie meteorytu nie wywołałoby żadnego słyszalnego huku?'
hint: 'W (a) użyj $s = v \cdot t$, w (b) użyj $t = \frac{s}{v}$, a w (c) pomyśl o tym, co otacza Księżyc.'
intro: 'Dane: czas między błyskiem a grzmotem $t = 6\ \text{s}$; prędkość dźwięku w powietrzu $v = 340\ \text{m/s}$, w wodzie $v_{\text{w}} = 1500\ \text{m/s}$. Szukane: odległość pioruna $s$, czas biegu dźwięku w wodzie $t_{\text{w}}$ i wyjaśnienie ciszy na Księżycu.'
parts:
  - label: '(a) Jak daleko uderzył piorun?'
    task: 's = v \cdot t'
    idea: 'Błysk dociera do oczu praktycznie od razu, więc $6\ \text{s}$ to czas, w którym grzmot przebiegł drogę od pioruna do ucha. Droga to prędkość razy czas.'
    steps:
      - eq: 's = 340\ \text{m/s} \cdot 6\ \text{s}'
        op: 'Mnożymy'
        why: 'W każdej z $6$ sekund dźwięk przebiega $340\ \text{m}$. Sekundy się skracają – metry na sekundę razy sekundy dają metry.'
      - eq: 's = 2040\ \text{m}'
        op: 'Sprawdzamy regułą $3$ sekund'
        why: 'Dźwięk przebiega ok. $1\ \text{km}$ w $3\ \text{s}$, więc $6 : 3 = 2$, czyli około $2\ \text{km}$ – wynik dokładny się zgadza.'
    final: 's = 2040\ \text{m} \approx 2\ \text{km}'
  - label: '(b) Ile czasu w wodzie?'
    task: 't_{\text{w}} = \frac{s}{v_{\text{w}}}'
    idea: 'Odległość zostaje ta sama, $s = 2040\ \text{m}$, ale w wodzie dźwięk biegnie znacznie szybciej. Czas to liczba sekund potrzebnych, żeby przy tej prędkości przebyć całą drogę – drogę dzielimy przez prędkość.'
    steps:
      - eq: 't_{\text{w}} = \frac{2040\ \text{m}}{1500\ \text{m/s}}'
        op: 'Dzielimy $2040$ przez $1500$'
        why: 'W pierwszej sekundzie dźwięk przebiega $1500\ \text{m}$; zostaje jeszcze $540\ \text{m}$, czyli $0{,}36$ z kolejnych $1500\ \text{m}$. Metry się skracają, a wynik wychodzi w sekundach.'
    final: 't_{\text{w}} = 1{,}36\ \text{s}'
result: '**(a)** Piorun uderzył w odległości $s = 2040\ \text{m} \approx 2\ \text{km}$. **(b)** W wodzie dźwięk przebyłby tę drogę w czasie $1{,}36\ \text{s}$ – ponad cztery razy szybciej niż w powietrzu! **(c)** Księżyc nie ma atmosfery – otacza go **próżnia**. Dźwięk jest falą mechaniczną, więc bez ośrodka materialnego nie może się rozchodzić.'
```

```reveal
title: 'Zadanie 4 – gitara: wysokość a głośność'
prompt: 'Podczas próby zespołu gitarzystka najpierw szarpnęła wolną strunę bardzo delikatnie, potem tę samą strunę szarpnęła bardzo mocno, a na końcu docisnęła ją palcem w połowie długości i znów szarpnęła delikatnie. Opisz, jak w kolejnych krokach zmieniały się: amplituda $A$, częstotliwość $f$, głośność oraz wysokość dźwięku.'
hint: 'Pamiętaj o rozdzieleniu dwóch par: moc szarpnięcia ↔ amplituda ↔ głośność oraz długość struny ↔ częstotliwość ↔ wysokość.'
answer: '**Krok 1 → 2 (mocniejsze szarpnięcie tej samej struny):** wzrosła **amplituda $A$**, więc dźwięk stał się **głośniejszy**; długość struny nie uległa zmianie, więc **częstotliwość $f$** i **wysokość dźwięku** pozostały takie same. **Krok 2 → 3 (skrócenie struny palcem i delikatniejsze szarpnięcie):** skrócenie struny zwiększyło **częstotliwość $f$**, więc dźwięk stał się **wyższy**; jednocześnie delikatniejsze szarpnięcie zmniejszyło **amplitudę $A$**, więc dźwięk stał się **cichszy**.'
```

## Sprawdź się – test powtórkowy

```quiz
title: Sprawdź się – powtórka z drgań, fal i dźwięku
questions:
  - question: 'Wahadło wykonało 20 pełnych drgań w czasie 10 s. Ile wynoszą jego okres T i częstotliwość f?'
    options:
      - text: 'T = 0,5 s, f = 2 Hz'
        correct: true
      - text: 'T = 2 s, f = 0,5 Hz'
        feedback: 'Policz uważnie: okres to czas podzielony przez liczbę drgań ($10\ \text{s} : 20 = 0{,}5\ \text{s}$), a częstotliwość to liczba drgań w jednej sekundzie ($20 : 10\ \text{s} = 2\ \text{Hz}$).'
      - text: 'T = 10 s, f = 20 Hz'
        feedback: '10 s to łączny czas 20 drgań, a nie czas jednego cyklu.'
    explanation: |
      Najpierw obliczamy okres jednego pełnego drgania:

      $$
      T = \frac{10\ \text{s}}{20} = 0{,}5\ \text{s}
      $$

      Następnie wyznaczamy częstotliwość (liczbę drgań w jednej sekundzie):

      $$
      f = \frac{20}{10\ \text{s}} = 2\ \text{Hz}
      $$
  - question: 'Czerwona wstążka jest przywiązana w połowie napiętego sznura. Gdy po sznurze biegnie fala poprzeczna w prawo, to wstążka...'
    options:
      - text: 'porusza się tylko w górę i w dół, pozostając w połowie sznura'
        correct: true
      - text: 'biegnie w prawo aż do końca sznura razem z grzbietem fali'
        feedback: 'Fala nie przenosi materii sznura – przenosi wyłącznie zaburzenie i energię.'
      - text: 'porusza się w prawo i w lewo wzdłuż sznura'
        feedback: 'Taki ruch wystąpiłby w fali podłużnej, a tu mowa o fali poprzecznej.'
    explanation: 'W fali poprzecznej na sznurze cząstki drgają prostopadle do kierunku biegu fali (góra–dół) i zostają na swoim miejscu.'
  - question: 'Fala dźwiękowa o częstotliwości 680 Hz biegnie w powietrzu z prędkością 340 m/s. Ile wynosi długość tej fali λ?'
    options:
      - text: '0,5 m'
        correct: true
      - text: '2 m'
        feedback: 'Sprawdź wzór: długość fali to $\lambda = \frac{v}{f}$, czyli $\frac{340\ \text{m/s}}{680\ \text{Hz}} = 0{,}5\ \text{m}$ (nie dziel $f$ przez $v$!).'
      - text: '1020 m'
        feedback: 'Prędkości i częstotliwości nie dodajemy.'
    explanation: |
      Korzystamy ze wzoru na długość fali:

      $$
      \lambda = \frac{v}{f}
      $$

      Podstawiamy prędkość dźwięku i częstotliwość:

      $$
      \lambda = \frac{340\ \text{m/s}}{680\ \text{Hz}} = 0{,}5\ \text{m}
      $$
  - question: 'Dlaczego astronauta w przestrzeni kosmicznej nie usłyszy uderzenia narzędzia o zewnętrzną ścianę stacji kosmicznej, jeśli nie dotyka jej skafandrem?'
    options:
      - text: 'Ponieważ między narzędziem a hełmem panuje próżnia, a dźwięk wymaga ośrodka.'
        correct: true
      - text: 'Ponieważ w kosmosie dźwięk biegnie za szybko dla ludzkiego ucha.'
        feedback: 'W próżni dźwięk nie biegnie ani szybko, ani wolno – w ogóle się nie rozchodzi.'
      - text: 'Ponieważ w kosmosie metalowe narzędzie nie może drgać.'
        feedback: 'Narzędzie jak najbardziej drga po uderzeniu, ale brakuje powietrza, które przeniosłoby drgania dalej.'
    explanation: 'Dźwięk jest falą mechaniczną i nie może rozchodzić się w próżni.'
  - question: 'Która zmiana sprawi, że dźwięk wydawany przez strunę stanie się WYŻSZY (ale nie musi być głośniejszy)?'
    options:
      - text: 'skrócenie drgającej części struny lub mocniejsze jej napięcie'
        correct: true
      - text: 'mocniejsze szarpnięcie tej samej struny'
        feedback: 'Mocniejsze szarpnięcie zwiększa amplitudę, a więc tylko głośność, nie wysokość dźwięku.'
      - text: 'zamiana struny na grubszą i cięższą'
        feedback: 'Grubsza struna drga wolniej, więc dźwięk staje się niższy, nie wyższy.'
    explanation: 'Krótsza lub mocniej napięta struna drga z większą częstotliwością, co podnosi wysokość dźwięku.'
  - question: 'Zaznacz wszystkie prawdziwe zdania o falach i dźwięku.'
    multiple: true
    options:
      - text: 'Dźwięk biegnie znacznie szybciej w wodzie niż w powietrzu.'
        correct: true
      - text: 'Ultradźwięki mają częstotliwość większą niż 20 000 Hz.'
        correct: true
      - text: 'Przy tej samej prędkości fali wyższa częstotliwość oznacza krótszą długość fali.'
        correct: true
      - text: 'Głośność dźwięku zależy od częstotliwości drgań.'
        feedback: 'Głośność zależy od amplitudy drgań; od częstotliwości zależy wysokość dźwięku.'
    explanation: 'W wodzie dźwięk ma ok. 1500 m/s (w powietrzu 340 m/s), ultradźwięki leżą powyżej 20 000 Hz, a ze wzoru λ = v / f wyższa częstotliwość daje krótszą falę.'
```

## Podsumowanie

- **Okres ($T$)** i **częstotliwość ($f$)** opisują rytm drgań i są swoimi odwrotnościami: $f = \frac{1}{T}$ oraz $T = \frac{1}{f}$.
- **Fala mechaniczna** przenosi **zaburzenie i energię**, a nie materię – i zawsze potrzebuje **ośrodka** (ciała stałego, cieczy lub gazu).
- Prędkość fali łączy długość fali $\lambda$ z okresem i częstotliwością: $v = \frac{\lambda}{T}$ oraz $v = \lambda \cdot f$.
- **Dźwięk** w powietrzu jest falą podłużną (zagęszczenia i rozrzedzenia), biegnie ok. $340\ \text{m/s}$, a w próżni nie rozchodzi się wcale.
- **Wysokość dźwięku** zależy od **częstotliwości $f$**, a **głośność** od **amplitudy $A$**; człowiek słyszy dźwięki w zakresie ok. $20\text{–}20\ 000\ \text{Hz}$.
