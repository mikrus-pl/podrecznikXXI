---
title: "Tam i z powrotem: drgania, okres i częstotliwość"
requirements: ["VIII.1", "VIII.2", "VIII.8.a"]
minutes: 45
status: szkic
goals:
  - rozpoznasz ruch drgający wokół siebie oraz wskażesz położenie równowagi i amplitudę,
  - dokładnie wyjaśnisz, czym jest jedno pełne drganie, okres drgań T i częstotliwość f,
  - 'zastosujesz w obliczeniach związki f = 1/T, T = 1/f oraz T = t/N i f = N/t.'
keywords: [drgania, ruch drgający, położenie równowagi, amplituda, okres drgań, częstotliwość, herc]
---

## Świat, który kołysze się w rytmie

Usiądź na huśtawce i odepchnij się nogami. Lecisz do przodu, na chwilę się zatrzymujesz, wracasz, mijasz najniższy punkt, lecisz do tyłu – i znów wszystko zaczyna się od nowa. Połóż palce na nadgarstku albo szyi: pod skórą wyczuwasz równy, powtarzający się puls. Dociśnij plastikową linijkę do brzegu ławki tak, żeby jej część wystawała, i lekko ją pstryknij – jej końcówka błyskawicznie lata w górę i w dół.

Huśtawka, wahadło z klasy VII, szarpnięta struna gitary, skrzydełka pszczoły, serce w klatce piersiowej – na pierwszy rzut oka to zupełnie różne rzeczy. A jednak wszystkie wykonują ten sam rodzaj ruchu: **poruszają się tam i z powrotem wokół jednego środkowego miejsca**. W fizyce nazywamy to **ruchem drgającym**.

```callout
kind: definicja
title: Ruch drgający (drgania)
text: '**Ruch drgający** to powtarzający się ruch ciała tam i z powrotem (albo w górę i w dół) wokół jednego stałego położenia, zwanego **położeniem równowagi**.'
```

## Położenie równowagi, amplituda i jedno pełne drganie

Zanim zaczniemy cokolwiek mierzyć i liczyć, przyjrzyjmy się uważnie zwykłej huśtawce.

Gdy nikt na niej nie siedzi i nie wieje wiatr, huśtawka wisi pionowo w dół i stoi w miejscu. To właśnie jej **położenie równowagi**. Odciągnij siedzisko w bok o $60\ \text{cm}$ i puść. Huśtawka przeleci przez środek i wzniesie się na $60\ \text{cm}$ po drugiej stronie, potem znów wróci przez środek na start.

Ta największa odległość, na jaką drgające ciało wychyla się od położenia równowagi, ma swoją nazwę: **amplituda drgań** (symbol $A$). Dla naszej huśtawki amplituda wynosi $A = 60\ \text{cm}$, a **nie** $120\ \text{cm}$ – mierzymy ją zawsze od środka do jednego skrajnego punktu, a nie od skraju do skraju!

```callout
kind: definicja
title: Położenie równowagi i amplituda
text: '**Położenie równowagi** to miejsce, w którym ciało spoczywa, gdy nie drga. **Amplituda drgań ($A$)** to największe wychylenie drgającego ciała z położenia równowagi. Mierzymy ją w jednostkach długości (np. w metrach $\text{m}$ lub centymetrach $\text{cm}$).'
```

Zobacz to najpierw na wahadle – odczyt nad nim liczy, jaką część drgania ciężarek ma już za sobą.

```scene
model: fizyka/wahadlo
title: Jedno pełne drganie wahadła
caption: 'Ciężarek rusza ze skrajnego lewego położenia. Odczyt „ile drgania za nami” liczy ćwiartki, stoper mierzy czas. Kreska na kątomierzu to pion – położenie równowagi.'
height: 460
params: { cwiartki: true, wzorzec: false, start: lewo, masa: 100 }
controls:
  - { id: dlugosc, label: Długość nici, type: slider, min: 25, max: 140, step: 1, value: 99, unit: cm }
  - { id: tempo, label: Tempo, type: slider, min: 0.25, max: 2, step: 0.25, value: 0.5, unit: "×" }
steps:
  - title: Start na skraju
    text: 'Odchylamy ciężarek w lewo i puszczamy. Zwolniony ruch pozwala śledzić, jak odczyt nad wahadłem rośnie co ćwierć drgania, a stoper odmierza czas.'
    state: { dlugosc: 99, wychylenie: 10, tempo: 0.5, pauza: 0, liczDo: 0, proba: 1 }
  - title: Ćwierć – mija środek
    text: 'Stop-klatka: ciężarek właśnie mija pion, czyli **położenie równowagi**, pędząc w prawo. Za nami dopiero **ćwierć** drgania, a stoper pokazuje około $0{,}5\ \text{s}$.'
    state: { dlugosc: 99, wychylenie: 10, tempo: 0.5, pauza: 1, liczDo: 0 }
  - title: Połowa – drugi skraj
    text: 'Ciężarek doleciał do skrajnego prawego położenia i na chwilę stanął. Dotarł „tam”, ale jeszcze nie wrócił – to **połowa** drgania, około $1\ \text{s}$.'
    state: { dlugosc: 99, wychylenie: 10, tempo: 0.5, pauza: 2, liczDo: 0 }
  - title: Trzy czwarte – znów środek
    text: 'Ciężarek drugi raz mija pion, tym razem w lewo. Uwaga, pułapka – to jeszcze **nie** koniec drgania, tylko **trzy czwarte**.'
    state: { dlugosc: 99, wychylenie: 10, tempo: 0.5, pauza: 3, liczDo: 0 }
  - title: Pełne drganie
    text: 'Ciężarek wrócił na lewy skraj i znów rusza w prawo. Dopiero teraz minęło **jedno pełne drganie**. Stoper pokazuje około $2\ \text{s}$ – to **okres** tego wahadła.'
    state: { dlugosc: 99, wychylenie: 10, tempo: 0.5, pauza: 4, liczDo: 0 }
  - title: Mierzymy 20 drgań naraz
    text: 'Puszczamy wahadło dwa razy szybciej niż w rzeczywistości i liczymy $N = 20$ pełnych wahnięć – potem stoper staje. Wyjdzie $t \approx 40\ \text{s}$, więc $T = \frac{t}{N} = \frac{40\ \text{s}}{20} = 2\ \text{s}$, a $f = \frac{1}{T} = 0{,}5\ \text{Hz}$.'
    focus: stoper
    state: { dlugosc: 99, wychylenie: 10, tempo: 2, pauza: 0, liczDo: 20 }
  - title: Krótsza nić – szybsze drgania
    text: 'Skracamy nić do $25\ \text{cm}$ i znów liczymy, tym razem $10$ wahnięć. Jedno drganie trwa teraz około $1\ \text{s}$, więc w każdej sekundzie mieści się jedno drganie: $f = 1\ \text{Hz}$.'
    state: { dlugosc: 25, wychylenie: 10, tempo: 1, pauza: 0, liczDo: 10 }
parts:
  - id: ciezarek
    name: Ciężarek
    text: Ciało, które drga. Pełne drganie kończy się dopiero wtedy, gdy wraca na start i znów rusza w tę samą stronę.
  - id: nic
    name: Nić
    text: Im dłuższa, tym wolniej wahadło drga – tym dłuższy okres.
  - id: katomierz
    name: Kątomierz
    text: Kreska w środku to pion – położenie równowagi. Zielony klin pokazuje, jak daleko odchyliliśmy ciężarek na starcie.
  - id: stoper
    name: Stoper
    text: Mierzy łączny czas t i liczy pełne wahnięcia N. Okres to T = t / N.
  - id: statyw
    name: Statyw
    text: Trzyma punkt zawieszenia nieruchomo – drga tylko ciężarek na nici.
```

A co to dokładnie znaczy **jedno pełne drganie**? Tutaj kryje się pułapka, w którą łatwo wpaść przy mierzeniu czasu stoperem. Prześledź drogę huśtawki krok po kroku.

```steps
title: Śledzimy jedno pełne drganie huśtawki
steps:
  - icon: ⬅️
    title: 1. Start – maksymalnie w lewo
    text: 'Zaczynamy stoper w chwili, gdy huśtawka znajduje się w skrajnym lewym położeniu i rusza w prawo.'
  - icon: ⬇️
    title: 2. Pierwszy przelot przez środek
    text: 'Huśtawka mija **położenie równowagi**, pędząc w prawo. To dopiero **ćwierć** pełnego drgania.'
  - icon: ➡️
    title: 3. Skrajne prawe położenie
    text: 'Huśtawka na ułamek sekundy zatrzymuje się po prawej stronie i zawraca. Za nią jest **połowa** drgania – dotarła „tam”, ale jeszcze nie wróciła!'
  - icon: ⬇️
    title: 4. Drugi przelot przez środek
    text: 'Ponownie mija położenie równowagi, tym razem pędząc w lewo. To już **trzy czwarte** cyklu.'
  - icon: 🔄
    title: 5. Powrót na start – pełne drganie!
    text: 'Huśtawka wraca do skrajnego lewego położenia i znów zaczyna ruch w prawo. Dopiero teraz zakończyło się **jedno pełne drganie** (jeden pełny cykl).'
done: Już wiem, jak liczyć pełne drganie!
```

```callout
kind: uwaga
title: Najczęstsza pułapka przy liczeniu drgań
text: 'Jeżeli startujesz stoper w chwili, gdy wahadło mija środek w drodze **w prawo**, to pierwsze kolejne minięcie środka (w drodze **w lewo**) to dopiero **pół drgania**! Pełne drganie kończy się dopiero wtedy, gdy ciało wraca w to samo miejsce **i porusza się w tę samą stronę**.'
```

## Okres drgań T i częstotliwość f

Jedne ciała drgają leniwie i powoli (duża huśtawka, wahadło starego zegara), a inne tak szybko, że oko widzi tylko rozmazaną smugę (struna gitary, skrzydła komara). Jak opisać ten rytm liczbami? Fizycy używają dwóch bliźniaczych wielkości: **okresu** i **częstotliwości**.

Gdy ruch jest powolny, najwygodniej zapytać: **ile sekund trwa jedno pełne drganie?** To właśnie **okres drgań** (symbol $T$, od angielskiego *time* – czas). Jeśli jedno pełne wahnięcie huśtawki „tam i z powrotem” trwa $2\ \text{s}$, to zapisujemy $T = 2\ \text{s}$.

Gdy ruch jest bardzo szybki, pytanie o czas jednego drgania daje ułamki sekundy trudne do wyobrażenia. Wtedy wygodniej zapytać odwrotnie: **ile pełnych drgań mieści się w jednej sekundzie?** To właśnie **częstotliwość drgań** (symbol $f$, od *frequency*). Jednostką częstotliwości jest **herc** ($\text{Hz}$), nazwany na cześć niemieckiego fizyka Heinricha Hertza. Częstotliwość $1\ \text{Hz}$ oznacza dokładnie **jedno pełne drganie na sekundę**. Jeśli skrzydła pszczoły wykonują $200$ drgań w sekundę, ich częstotliwość wynosi $f = 200\ \text{Hz}$.

```callout
kind: definicja
title: Okres drgań i częstotliwość
text: '**Okres drgań ($T$)** to czas trwania jednego pełnego drgania. Jego podstawową jednostką jest **sekunda ($\text{s}$)**. **Częstotliwość ($f$)** to liczba pełnych drgań wykonanych w czasie $1\ \text{s}$. Jej jednostką jest **herc ($\text{Hz}$)**, przy czym $1\ \text{Hz} = \frac{1}{\text{s}}$.'
```

Okres i częstotliwość najłatwiej odczytać z wykresu, który drgający ciężarek rysuje sam.

```scene
model: fizyka/drgania-wykres
title: Odczytaj okres z wykresu
caption: 'Pisak przy ciężarku rysuje jego położenie na przesuwającym się papierze. Jedna kratka to 0,5 s. Wybierz okres i sprawdź, ile drgań mieści się w sekundzie.'
height: 440
params: { okres: 2, kratki: true }
controls:
  - id: okres
    label: Okres drgań
    type: choice
    options: [{ value: 2, label: 2 s }, { value: 1, label: 1 s }, { value: 0.5, label: '0,5 s' }]
    value: 2
  - { id: amplituda, label: Amplituda, type: slider, min: 10, max: 50, step: 5, value: 30, unit: cm }
steps:
  - title: Ciężarek rysuje swój ruch
    text: 'Ciężarek drga w górę i w dół, a pisak zapisuje, gdzie był w każdej chwili. Papier odjeżdża w prawo – najnowszy ślad jest przy pisaku.'
    focus: wykres
    state: { klamry: brak, okres: 2, amplituda: 30 }
  - title: Amplituda – od środka do grzbietu
    text: 'Przerywana linia to położenie równowagi. **Amplituda** to wysokość grzbietu nad tą linią – tu $30\ \text{cm}$. Odległość od doliny do grzbietu jest dwa razy większa i amplitudą nie jest.'
    focus: amplituda
    state: { klamry: amplituda, okres: 2, amplituda: 30 }
  - title: Jedno drganie – od grzbietu do grzbietu
    text: 'Od jednego grzbietu do następnego ciężarek wykonuje **jedno pełne drganie**. Na papierze to $4$ kratki po $0{,}5\ \text{s}$, czyli okres $T = 2\ \text{s}$.'
    focus: okres
    state: { klamry: okres, okres: 2 }
  - title: Ile drgań w sekundzie?
    text: 'Jedna sekunda to tylko $2$ kratki – połowa drgania. Częstotliwość wynosi więc $f = \frac{1}{T} = \frac{1}{2\ \text{s}} = 0{,}5\ \text{Hz}$. Odczyt nad papierem liczy to samo.'
    state: { klamry: obie, okres: 2 }
  - title: Okres 1 s
    text: 'Teraz jedno drganie trwa $1\ \text{s}$ – grzbiety leżą co $2$ kratki. W każdej sekundzie mieści się dokładnie jedno drganie: $f = 1\ \text{Hz}$.'
    state: { klamry: okres, okres: 1 }
  - title: Okres pół sekundy
    text: 'Grzbiety co jedną kratkę: $T = 0{,}5\ \text{s}$. W sekundzie mieszczą się $2$ drgania, czyli $f = 2\ \text{Hz}$. Krótszy okres – większa częstotliwość.'
    state: { klamry: okres, okres: 0.5 }
parts:
  - id: ciezarek
    name: Ciężarek
    text: Drgające ciało. Porusza się w górę i w dół wokół położenia równowagi.
  - id: sprezyna
    name: Sprężyna
    text: Ciągnie ciężarek z powrotem, gdy ten oddala się od położenia równowagi.
  - id: rownowaga
    name: Położenie równowagi
    text: Tu ciężarek wisiałby w spoczynku. Wychylenia liczymy od tej linii.
  - id: wykres
    name: Wykres położenia
    text: Każdy punkt to położenie ciężarka w jakiejś chwili. Jedna kratka papieru to 0,5 s.
  - id: amplituda
    name: Amplituda (A)
    text: Największe wychylenie od położenia równowagi – od linii do grzbietu.
  - id: okres
    name: Okres (T)
    text: Czas jednego pełnego drgania – na wykresie odległość między sąsiednimi grzbietami.
```

### Jak łączą się okres i częstotliwość?

Nie trzeba uczyć się wzoru na pamięć – wystarczy prosta, codzienna logika!

- Wyobraź sobie drganie, którego **okres** wynosi $T = 0{,}5\ \text{s}$ (pół sekundy na jeden cykl). Ile takich pełnych cyklów zmieści się w $1\ \text{s}$? Oczywiście **$2$**! Policzmy: $1 : 0{,}5 = 2$, czyli $f = 2\ \text{Hz}$.
- A jeśli jedno drganie trwa tylko ćwierć sekundy ($T = 0{,}25\ \text{s}$)? W jednej sekundzie zmieszczą się **$4$** drgania: $1 : 0{,}25 = 4$, czyli $f = 4\ \text{Hz}$.
- A jeśli wahadło jest wolne i jeden pełny cykl trwa aż $T = 2\ \text{s}$? W ciągu $1\ \text{s}$ zdąży wykonać tylko **pół** drgania: $1 : 2 = 0{,}5$, czyli $f = 0{,}5\ \text{Hz}$.

W każdym z tych przypadków robimy dokładnie to samo: dzielimy $1$ przez drugą wielkość!

$$
f = \frac{1}{T} \qquad \text{oraz} \qquad T = \frac{1}{f}
$$

```callout
kind: zapamietaj
title: Okres i częstotliwość są swoimi odwrotnościami
text: 'Im **krótszy okres $T$** (szybsze drgania), tym **większa częstotliwość $f$**. Im **dłuższy okres $T$** (wolniejsze drgania), tym **mniejsza częstotliwość $f$**. Zawsze zachodzi zależność $f = \frac{1}{T}$ oraz $T = \frac{1}{f}$.'
```

Spójrz na przykłady drgań z codziennego świata – zwróć uwagę, jak iloczyn $T \cdot f$ zawsze daje $1$:

| Przykład drgań | Okres $T$ | Częstotliwość $f$ | Jak to sobie wyobrazić? |
|---|---|---|---|
| Plac zabaw – długa huśtawka | $4\ \text{s}$ | $0{,}25\ \text{Hz}$ | ćwierć cyklu na sekundę |
| Wahadło zegara ściennego | $2\ \text{s}$ | $0{,}5\ \text{Hz}$ | pół cyklu na sekundę |
| Serce w spoczynku (75 uderzeń/min) | $0{,}8\ \text{s}$ | $1{,}25\ \text{Hz}$ | nieco ponad 1 uderzenie na sekundę |
| Plastikowa linijka na ławce | $0{,}1\ \text{s}$ | $10\ \text{Hz}$ | 10 pełnych drgań w sekundę |
| Skrzydła pszczoły w locie | $0{,}005\ \text{s}$ | $200\ \text{Hz}$ | 200 uderzeń w jedną sekundę |
| Struna gitary (dźwięk $a^1$) | $\approx 0{,}0023\ \text{s}$ | $440\ \text{Hz}$ | 440 drgań w każdą sekundę |

## Jak zmierzyć okres i częstotliwość w praktyce?

Gdy w klasie VII badaliśmy wahadło, szybko okazało się, że mierzenie czasu **jednego** wahnięcia jest mało dokładne – nasz czas reakcji na stoperze (ok. $0{,}2\ \text{s}$) potrafi mocno zepsuć wynik. Dlatego fizycy mierzą łączny czas $t$ dużej liczby $N$ pełnych drgań (np. $N = 10$ albo $N = 20$), a potem dzielą:

$$
T = \frac{t}{N} \qquad \text{oraz} \qquad f = \frac{N}{t}
$$

Zauważ, jak naturalne są oba wzory:
- żeby dostać czas **jednego** drgania ($T$), dzielisz łączny **czas** przez liczbę drgań ($t : N$);
- żeby dostać liczbę drgań w **jednej sekundzie** ($f$), dzielisz **liczbę drgań** przez czas ($N : t$).

```derivation
title: 'Przykład – okres i częstotliwość huśtawki'
intro: 'Dane: na huśtawce wykonano $N = 20$ pełnych wahnięć w czasie $t = 40\ \text{s}$. Szukane: okres drgań $T$ i częstotliwość $f$.'
parts:
  - label: 'a) Okres drgań'
    task: 'T = \frac{t}{N}'
    idea: '**Okres** to czas jednego pełnego wahnięcia – tam i z powrotem. Kolejne wahnięcia trwają tyle samo, więc łączny czas $40\ \text{s}$ dzielimy po równo na $20$ wahnięć.'
    steps:
      - eq: 'T = \frac{40\ \text{s}}{20}'
        op: 'Dzielimy $40$ przez $20$'
        why: '$20$ to liczba wahnięć – nie ma jednostki – więc wynik zostaje w sekundach. Tak ma być: okres to czas.'
    final: 'T = 2\ \text{s}'
  - label: 'b) Częstotliwość'
    task: 'f = \frac{1}{T}'
    idea: '**Częstotliwość** mówi, ile pełnych wahnięć mieści się w jednej sekundzie. Skoro jedno wahnięcie trwa $2\ \text{s}$, to w ciągu $1\ \text{s}$ huśtawka zdąży wykonać tylko połowę wahnięcia.'
    steps:
      - eq: 'f = \frac{1}{2\ \text{s}}'
        op: 'Dzielimy $1$ przez $2$'
        why: '$1 : 2 = 0{,}5$ – pół wahnięcia na sekundę. Jednostka „na sekundę”, $\frac{1}{\text{s}}$, ma własną nazwę: herc, $1\ \text{Hz} = \frac{1}{\text{s}}$.'
    final: 'f = 0{,}5\ \text{Hz}'
result: 'Okres drgań huśtawki wynosi **$T = 2\ \text{s}$** (jedno pełne wahnięcie trwa $2\ \text{s}$), a częstotliwość to **$f = 0{,}5\ \text{Hz}$**. Sprawdzenie wzorem $f = \frac{N}{t}$: dzieląc $20$ przez $40\ \text{s}$, otrzymujemy dokładnie taki sam wynik ($0{,}5\ \text{Hz}$).'
```

```callout
kind: wskazowka
title: Mini-doświadczenie w domu – własny puls w hercach
text: 'Włącz minutnik na $60\ \text{s}$ (albo $15\ \text{s}$, a potem pomnóż wynik przez $4$) i policz uderzenia swojego serca na nadgarstku. Podziel liczbę uderzeń przez czas w sekundach: otrzymasz częstotliwość bicia własnego serca w hercach! U większości osób w spoczynku wynosi ona ok. $1\text{–}1{,}4\ \text{Hz}$. Sprawdź, jak zmienia się po $20$ przysiadach!'
```

## Ćwiczenia i zadania

```match
title: Połącz wielkość fizyczną z jej opisem i jednostką
pairs:
  - { left: 'okres drgań (T)', right: 'czas jednego pełnego drgania; jednostka: sekunda (s)' }
  - { left: 'częstotliwość (f)', right: 'liczba pełnych drgań w 1 sekundzie; jednostka: herc (Hz)' }
  - { left: 'amplituda (A)', right: 'największe wychylenie z położenia równowagi; jednostka: metr (m)' }
  - { left: 'położenie równowagi', right: 'środkowe położenie, w którym ciało spoczywa bez drgań' }
  - { left: '1 Hz', right: 'dokładnie 1 pełne drganie w ciągu 1 sekundy' }
```

```reveal
title: Zadanie 1 – pomiar wahadła
prompt: 'Podczas doświadczenia wahadło wykonało $25$ pełnych drgań w czasie $50\ \text{s}$. Oblicz jego okres drgań $T$ oraz częstotliwość $f$.'
hint: 'Skorzystaj ze wzorów $T = \frac{t}{N}$ oraz $f = \frac{1}{T}$ (lub $f = \frac{N}{t}$).'
intro: 'Dane: $N = 25$ pełnych drgań w czasie $t = 50\ \text{s}$. Szukane: okres drgań $T$ i częstotliwość $f$.'
parts:
  - label: 'a) Okres drgań'
    task: 'T = \frac{t}{N}'
    idea: 'Okres to czas jednego pełnego drgania. Wahadło wykonało $25$ jednakowych drgań, więc łączny czas $50\ \text{s}$ dzielimy po równo na $25$ części.'
    steps:
      - eq: 'T = \frac{50\ \text{s}}{25}'
        op: 'Dzielimy $50$ przez $25$'
        why: '$25$ to liczba drgań – nie ma jednostki – więc wynik zostaje w sekundach, jak przystało na czas.'
    final: 'T = 2\ \text{s}'
  - label: 'b) Częstotliwość'
    task: 'f = \frac{1}{T}'
    idea: 'Częstotliwość mówi, ile pełnych drgań mieści się w jednej sekundzie – to odwrotność okresu. Jedno drganie trwa $2\ \text{s}$, więc w ciągu sekundy wahadło wykonuje tylko jego połowę.'
    steps:
      - eq: 'f = \frac{1}{2\ \text{s}}'
        op: 'Dzielimy $1$ przez $2$'
        why: '$1 : 2 = 0{,}5$, czyli pół drgania na sekundę. „Na sekundę” to herc: $1\ \text{Hz} = \frac{1}{\text{s}}$.'
      - eq: 'f = 0{,}5\ \text{Hz}'
        op: 'Sprawdzamy drugim wzorem: $f = \frac{N}{t}$'
        why: 'Częstotliwość można też policzyć od razu: $25$ drgań rozkładamy po równo na $50$ sekund. Gdy oba sposoby dają ten sam wynik, wiemy, że nie pomyliliśmy kolejności dzielenia.'
      - label: 'Sprawdzenie'
        eq: 'f = \frac{25}{50\ \text{s}} = 0{,}5\ \text{Hz}'
    final: 'f = 0{,}5\ \text{Hz}'
result: 'Okres drgań wahadła wynosi **$T = 2\ \text{s}$**, a częstotliwość to **$f = 0{,}5\ \text{Hz}$**.'
```

```reveal
title: Zadanie 2 – skrzydełka kolibra
prompt: 'Skrzydełka kolibra w zawisie drgają z częstotliwością $f = 50\ \text{Hz}$. Ile czasu trwa jedno pełne uderzenie skrzydeł (jaki jest okres drgań $T$)?'
hint: 'Jeśli w $1\ \text{s}$ mieści się $50$ cykli, to jaki ułamek sekundy przypada na jeden cykl?'
intro: 'Dane: $f = 50\ \text{Hz}$. Szukane: okres drgań $T$.'
task: 'T = \frac{1}{f}'
idea: '$50\ \text{Hz}$ oznacza $50$ pełnych uderzeń skrzydeł w każdej sekundzie. Jedna sekunda dzieli się więc na $50$ równych kawałków – jeden kawałek to czas jednego uderzenia.'
steps:
  - eq: 'T = \frac{1}{50\ \text{Hz}}'
    op: 'Herc zamieniamy na „na sekundę”'
    why: '$1\ \text{Hz} = \frac{1}{\text{s}}$, czyli „jedno drganie na sekundę”. Gdy dzielimy przez „$50$ na sekundę”, dostajemy ułamek sekundy – wynik jest czasem, tak jak okres powinien.'
  - eq: 'T = \frac{1}{50}\ \text{s}'
    op: 'Zamieniamy ułamek na dziesiętny'
    why: 'Rozszerzamy ułamek przez $2$: $\frac{1}{50} = \frac{2}{100}$, czyli dwie setne.'
final: 'T = 0{,}02\ \text{s}'
result: 'Okres drgań wynosi **$T = 0{,}02\ \text{s}$** – jedno pełne uderzenie skrzydeł kolibra trwa zaledwie dwie setne sekundy!'
```

```reveal
title: Zadanie 3 – uwaga na pułapkę z amplitudą i okresem!
prompt: 'Siedzisko huśtawki porusza się od skrajnego lewego punktu do skrajnego prawego punktu na odległość $80\ \text{cm}$. Przelot z lewej strony na prawą trwa $1\ \text{s}$. Wyznacz: (a) amplitudę $A$, (b) okres drgań $T$, (c) częstotliwość $f$.'
hint: 'Czy odległość od skraju do skraju to amplituda? Czy przelot z lewej na prawą to już pełne drganie?'
intro: 'Dane: odległość od skraju do skraju $80\ \text{cm}$, przelot z lewej strony na prawą trwa $1\ \text{s}$. Szukane: amplituda $A$, okres $T$ i częstotliwość $f$.'
parts:
  - label: '(a) Amplituda'
    task: 'A = \frac{\text{odległość od skraju do skraju}}{2}'
    idea: '**Amplituda** to największe wychylenie liczone od **środka** (położenia równowagi) do jednego skraju – a nie od skraju do skraju.'
    steps:
      - eq: 'A = 80\ \text{cm} : 2'
        op: 'Dzielimy przez $2$'
        why: 'Położenie równowagi leży dokładnie w połowie drogi między skrajami, więc od środka do skraju jest połowa z $80\ \text{cm}$.'
      - eq: 'A = 40\ \text{cm}'
        op: 'Zamieniamy na metry'
        why: '$1\ \text{m} = 100\ \text{cm}$, więc $40\ \text{cm}$ to $40$ setnych metra, czyli $0{,}4\ \text{m}$.'
    final: 'A = 40\ \text{cm} = 0{,}4\ \text{m}'
  - label: '(b) Okres drgań'
    task: 'T = 2 \cdot t_{\text{przelotu}}'
    idea: '**Okres** to czas **pełnego** drgania: z lewej na prawą **i z powrotem**. Przelot z lewej strony na prawą to dopiero połowa drgania.'
    steps:
      - eq: 'T = 2 \cdot 1\ \text{s}'
        op: 'Mnożymy'
        why: 'Powrót z prawej strony na lewą trwa tyle samo co przelot w drugą stronę, więc pełne drganie trwa dwa razy dłużej niż jeden przelot.'
    final: 'T = 2\ \text{s}'
  - label: '(c) Częstotliwość'
    task: 'f = \frac{1}{T}'
    idea: 'Częstotliwość mówi, ile pełnych drgań mieści się w jednej sekundzie. Jedno drganie trwa $2\ \text{s}$, więc w ciągu sekundy huśtawka wykonuje tylko jego połowę.'
    steps:
      - eq: 'f = \frac{1}{2\ \text{s}}'
        op: 'Dzielimy $1$ przez $2$'
        why: 'Pół drgania na sekundę to $0{,}5\ \text{Hz}$ – herc oznacza właśnie „jedno drganie na sekundę”, $1\ \text{Hz} = \frac{1}{\text{s}}$.'
    final: 'f = 0{,}5\ \text{Hz}'
result: '**(a)** Amplituda wynosi **$40\ \text{cm}$** ($0{,}4\ \text{m}$), **(b)** okres drgań to **$2\ \text{s}$**, a **(c)** częstotliwość wynosi **$0{,}5\ \text{Hz}$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się – drgania, okres i częstotliwość
questions:
  - question: 'Ciężarek na sprężynie drga w górę i w dół. Od najniższego do najwyższego punktu ma 16 cm. Ile wynosi amplituda tych drgań?'
    options:
      - text: '8 cm'
        correct: true
      - text: '16 cm'
        feedback: '16 cm to odległość między dwoma skrajnymi położeniami (dwie amplitudy). Amplitudę mierzymy od położenia równowagi.'
      - text: '32 cm'
        feedback: 'Amplituda to połowa pełnej rozpiętości ruchu, a nie jej dwukrotność.'
    explanation: |
      Amplituda to największe wychylenie od położenia równowagi (środka), czyli połowa odległości między skrajnymi punktami:

      $$
      A = 16\ \text{cm} : 2 = 8\ \text{cm}
      $$
  - question: 'Co oznacza zapis f = 4 Hz?'
    options:
      - text: 'Ciało wykonuje 4 pełne drgania w czasie 1 sekundy.'
        correct: true
      - text: 'Jedno pełne drganie trwa 4 sekundy.'
        feedback: 'To byłby okres T = 4 s, a nie częstotliwość f = 4 Hz.'
      - text: 'Ciało wychyla się na 4 metry.'
        feedback: 'Wychylenie mierzymy w metrach jako amplitudę, nie w hercach.'
    explanation: 'Herc (Hz) oznacza liczbę pełnych drgań w jednej sekundzie.'
  - question: 'Okres drgań pewnego wahadła wynosi T = 0,2 s. Ile wynosi jego częstotliwość f?'
    options:
      - text: '5 Hz'
        correct: true
      - text: '0,2 Hz'
        feedback: 'Okres i częstotliwość są swoimi odwrotnościami: trzeba podzielić 1 przez 0,2.'
      - text: '2 Hz'
        feedback: 'Sprawdź rachunek: ile razy 0,2 mieści się w jedynce?'
    explanation: |
      Korzystamy ze związku między częstotliwością a okresem:

      $$
      f = \frac{1}{T}
      $$

      Podstawiamy $T = 0{,}2\ \text{s}$:

      $$
      f = \frac{1}{0{,}2\ \text{s}} = 5\ \text{Hz}
      $$

      Pięć drgań po $0{,}2\ \text{s}$ zajmuje dokładnie $1$ sekundę.
  - question: 'Które z poniższych drgań są NAJSZYBSZE?'
    options:
      - text: 'drgania o okresie T = 0,05 s'
        correct: true
      - text: 'drgania o częstotliwości f = 10 Hz'
        feedback: 'Policz częstotliwość dla T = 0,05 s: f = 1 / 0,05 = 20 Hz, czyli dwa razy szybciej niż 10 Hz.'
      - text: 'drgania o okresie T = 0,5 s'
        feedback: 'Dla T = 0,5 s częstotliwość wynosi tylko 2 Hz.'
    explanation: |
      Przeliczamy okresy na częstotliwości ze wzoru $f = \frac{1}{T}$:

      $$
      f_1 = \frac{1}{0{,}05\ \text{s}} = 20\ \text{Hz}
      $$

      $$
      f_2 = \frac{1}{0{,}5\ \text{s}} = 2\ \text{Hz}
      $$

      Porównujemy wszystkie trzy częstotliwości ($20\ \text{Hz}$, $10\ \text{Hz}$ oraz $2\ \text{Hz}$): najszybsze są drgania o okresie $T = 0{,}05\ \text{s}$.
  - question: 'Dziecko na huśtawce wykonało 15 pełnych drgań w czasie 30 s. Jakie są okres T i częstotliwość f?'
    options:
      - text: 'T = 2 s, f = 0,5 Hz'
        correct: true
      - text: 'T = 0,5 s, f = 2 Hz'
        feedback: 'Uważaj na kolejność dzielenia! Czas dzielimy przez liczbę drgań: T = 30 s / 15 = 2 s.'
      - text: 'T = 15 s, f = 30 Hz'
        feedback: '15 to liczba drgań (N), a 30 s to łączny czas (t), nie okres ani częstotliwość.'
    explanation: |
      Okres obliczamy, dzieląc łączny czas przez liczbę drgań ($T = \frac{t}{N}$):

      $$
      T = \frac{30\ \text{s}}{15} = 2\ \text{s}
      $$

      Częstotliwość to liczba drgań podzielona przez czas ($f = \frac{N}{t}$):

      $$
      f = \frac{15}{30\ \text{s}} = 0{,}5\ \text{Hz}
      $$
```

## Podsumowanie

- **Ruch drgający** to powtarzający się ruch ciała tam i z powrotem wokół **położenia równowagi**.
- **Amplituda ($A$)** to największe wychylenie od położenia równowagi (połowa odległości między skrajnymi punktami).
- **Jedno pełne drganie** to pełny cykl „tam i z powrotem” do stanu początkowego w tę samą stronę.
- **Okres drgań ($T$, w sekundach)** to czas jednego cyklu, a **częstotliwość ($f$, w hercach)** to liczba pełnych drgań w ciągu $1\ \text{s}$.
- Obie wielkości łączą proste wzory: $f = \frac{1}{T}$, $T = \frac{1}{f}$ oraz w pomiarze wielu cykli $T = \frac{t}{N}$ i $f = \frac{N}{t}$.
