---
title: "Powtórka: drgania, fale i dźwięk"
requirements: ["2.1", "2.2", "2.3", "2.p1.2"]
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
answer: '**(a)** Okres: $T = \frac{6\ \text{s}}{12} = 0{,}5\ \text{s}$. Częstotliwość: $f = \frac{12}{6\ \text{s}} = 2\ \text{Hz}$ (albo $f = \frac{1}{0{,}5\ \text{s}} = 2\ \text{Hz}$). Prędkość fali: $v = \lambda \cdot f = 2\ \text{m} \cdot 2\ \text{Hz} = 4\ \text{m/s}$. **(b)** Nowa częstotliwość wynosi $f_2 = 4\ \text{Hz}$, a prędkość pozostaje równa $v = 4\ \text{m/s}$. Nowa długość fali: $\lambda_2 = \frac{v}{f_2} = \frac{4\ \text{m/s}}{4\ \text{Hz}} = 1\ \text{m}$ – długość fali zmalała dwa razy.'
```

```reveal
title: Zadanie 2 – fale na jeziorze i korek
prompt: 'Na jeziorze pływający korek unosi się i opada na nadbiegających falach, wykonując $5$ pełnych drgań w czasie $10\ \text{s}$. Prędkość fal na powierzchni wody wynosi $v = 1{,}5\ \text{m/s}$. (a) Oblicz okres drgań $T$, częstotliwość $f$ oraz długość fali $\lambda$. (b) Wyjaśnij, dlaczego mimo nadbiegających fal korek nie dopływa razem z nimi do brzegu.'
hint: 'Skoro znasz $v$ oraz $T$, długość fali obliczysz od razu z $\lambda = v \cdot T$ (lub $\lambda = \frac{v}{f}$).'
answer: '**(a)** Okres drgań: $T = \frac{10\ \text{s}}{5} = 2\ \text{s}$. Częstotliwość: $f = \frac{5}{10\ \text{s}} = 0{,}5\ \text{Hz}$. Długość fali: $\lambda = v \cdot T = 1{,}5\ \text{m/s} \cdot 2\ \text{s} = 3\ \text{m}$ (sprawdzenie: $\lambda = \frac{1{,}5\ \text{m/s}}{0{,}5\ \text{Hz}} = 3\ \text{m}$). **(b)** Fala mechaniczna przenosi zaburzenie i energię, a nie samą wodę. Cząsteczki wody (a z nimi korek) drgają na miejscu wokół swoich położeń równowagi, podczas gdy zaburzenie biegnie dalej w stronę brzegu.'
```

```reveal
title: Zadanie 3 – burza, grzmot i kosmos
prompt: 'Podczas burzy między błyskiem pioruna a grzmotem upłynęło $6\ \text{s}$. (a) Jak daleko uderzył piorun (przyjmij prędkość dźwięku w powietrzu $v = 340\ \text{m/s}$)? (b) Ile czasu potrzebowałaby fala dźwiękowa na przebycie tej samej odległości w wodzie ($v = 1500\ \text{m/s}$)? (c) Dlaczego na Księżycu nawet ogromne uderzenie meteorytu nie wywołałoby żadnego słyszalnego huku?'
hint: 'W (a) użyj $s = v \cdot t$, w (b) użyj $t = \frac{s}{v}$, a w (c) pomyśl o tym, co otacza Księżyc.'
answer: '**(a)** Odległość pioruna: $s = 340\ \text{m/s} \cdot 6\ \text{s} = 2040\ \text{m} \approx 2\ \text{km}$ (reguła 3 sekund daje od razu $6 : 3 = 2\ \text{km}$). **(b)** Czas w wodzie: $t = \frac{2040\ \text{m}}{1500\ \text{m/s}} = 1{,}36\ \text{s}$ – ponad cztery razy szybciej niż w powietrzu! **(c)** Księżyc nie ma atmosfery – otacza go **próżnia**. Dźwięk jest falą mechaniczną, więc bez ośrodka materialnego nie może się rozchodzić.'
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
        feedback: 'Policz uważnie: T = t / N = 10 s / 20 = 0,5 s, a f = N / t = 20 / 10 s = 2 Hz.'
      - text: 'T = 10 s, f = 20 Hz'
        feedback: '10 s to łączny czas 20 drgań, a nie czas jednego cyklu.'
    explanation: 'Jedno pełne drganie trwa T = 10 s / 20 = 0,5 s, więc w 1 sekundzie mieszczą się f = 2 drgania (2 Hz).'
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
        feedback: 'Sprawdź wzór: λ = v / f = 340 / 680 = 0,5 m (nie dziel f przez v!).'
      - text: '1020 m'
        feedback: 'Prędkości i częstotliwości nie dodajemy.'
    explanation: 'λ = v / f = 340 m/s : 680 Hz = 0,5 m.'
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
- Prędkość fali łączy długość fali $\lambda$ z okresem i częstotliwością: $v = \frac{\lambda}{T} = \lambda \cdot f$.
- **Dźwięk** w powietrzu jest falą podłużną (zagęszczenia i rozrzedzenia), biegnie ok. $340\ \text{m/s}$, a w próżni nie rozchodzi się wcale.
- **Wysokość dźwięku** zależy od **częstotliwości $f$**, a **głośność** od **amplitudy $A$**; człowiek słyszy dźwięki w zakresie ok. $20\text{–}20\ 000\ \text{Hz}$.
