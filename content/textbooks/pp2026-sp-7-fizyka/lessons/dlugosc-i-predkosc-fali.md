---
title: "Długość fali i jej prędkość"
requirements: ["2.p1.2", "2.2"]
minutes: 45
status: szkic
goals:
  - wskażesz na rysunku i wyjaśnisz, czym jest długość fali λ,
  - 'wyprowadzisz z prostej intuicji wzory na prędkość fali: v = λ/T oraz v = λ · f,'
  - obliczysz prędkość, długość lub częstotliwość dla fal na sznurze, na wodzie oraz fal dźwiękowych,
  - wyjaśnisz, dlaczego przy tej samej prędkości fali wyższa częstotliwość oznacza krótszą falę.
keywords: [długość fali, lambda, prędkość fali, okres drgań, częstotliwość, grzbiet, dolina]
---

## Ile „kroków” stawia fala w jedną sekundę?

Wyobraź sobie spacer długim szkolnym korytarzem. Każdy Twój krok ma długość $0{,}8\ \text{m}$, a w ciągu jednej sekundy stawiasz dokładnie $2$ kroki. Jaką odległość pokonujesz w $1\ \text{s}$ – czyli z jaką prędkością idziesz? Nie trzeba żadnego wzoru z książki: dwa kroki po $0{,}8\ \text{m}$ to $1{,}6\ \text{m}$ w każdą sekundę, czyli $1{,}6\ \text{m/s}$!

Fala biegnąca po sznurze, po jeziorze albo w powietrzu porusza się w dokładnie taki sam sposób. Ma długość jednego „kroku” – nazywamy ją **długością fali** – oraz liczbę takich „kroków” wykonywanych w ciągu jednej sekundy, czyli znaną już **częstotliwość**. Zobaczmy, jak z tej prostej myśli rodzi się najważniejszy wzór w nauce o falach.

## Co to jest długość fali λ?

Wyobraź sobie, że robisz błyskawiczne zdjęcie fali biegnącej po długim sznurze (albo kręgom rozchodzącym się po wodzie). Na zdjęciu fala zastyga w miejscu i widać wyraźny ciąg powtarzających się grzbietów i dolin.

```scene
model: fizyka/fala-na-linie
title: Zdjęcie fali na sznurze
caption: 'Fala na napiętym sznurze biegnie z prędkością 4 m/s, a ręka drga z częstotliwością 2 Hz. Klamra mierzy odległość od grzbietu do grzbietu. Sznur ciągnie się dalej poza kadr.'
height: 440
params: { sznur: true, predkosc: 4 }
controls:
  - { id: zdjecie, label: Zdjęcie (stop), type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Zastygła fala
    text: 'Robimy „błyskawiczne zdjęcie”: fala stoi. Widać powtarzające się **grzbiety** (najwyżej) i **doliny** (najniżej).'
    focus: sprezyna
    state: { rodzaj: poprzeczna, czestotliwosc: 2, amplituda: 30, osrodek: true, zdjecie: true, zwolnij: false, zapis: lf }
  - title: Od grzbietu do grzbietu
    text: 'Klamra łączy dwa **sąsiednie grzbiety**. Ta odległość to **długość fali** $\lambda$ – tu $2\ \text{m}$. Od grzbietu do najbliższej doliny jest tylko połowa, $1\ \text{m}$.'
    focus: dlugosc-fali
    state: { czestotliwosc: 2, zdjecie: true }
  - title: Fala rusza
    text: 'Puszczamy falę w ruch, zwolniony. Klamra jedzie razem z grzbietami w prawo: przesuwa się o jedną długość fali, wraca i znów jedzie.'
    focus: dlugosc-fali
    state: { czestotliwosc: 2, zdjecie: false, zwolnij: true }
  - title: Jeden okres – jeden krok fali
    text: 'Patrz na wstążkę. W czasie, gdy wykona **jedno pełne drganie** (jeden okres $T = 0{,}5\ \text{s}$), grzbiet przesuwa się dokładnie o $\lambda = 2\ \text{m}$.'
    focus: zwoj
    distance: 4.6
    state: { czestotliwosc: 2, zdjecie: false, zwolnij: true }
parts:
  - id: zrodlo
    name: Ręka – źródło drgań
    text: Drga z częstotliwością f. Każde jej pełne drganie dokłada na sznurze jeden grzbiet i jedną dolinę.
  - id: sprezyna
    name: Sznur
    text: 'Napięty sznur to ośrodek: od niego zależy prędkość fali (tu 4 m/s).'
  - id: dlugosc-fali
    name: Długość fali λ
    text: Odległość między dwoma sąsiednimi grzbietami (albo dolinami).
  - id: zwoj
    name: Wstążka
    text: Drga w górę i w dół w miejscu. Jedno jej pełne drganie trwa jeden okres T.
  - id: kierunek
    name: Kierunek biegu fali
    text: Fala biegnie od ręki w prawo z prędkością v.
```

Weź linijkę i zmierz odległość między **dwoma sąsiednimi grzbietami**. Ta odległość to właśnie **długość fali**. Oznaczamy ją grecką literą **lambda**: $\lambda$, a ponieważ jest to zwykła odległość, jej podstawową jednostką jest **metr** ($\text{m}$).

Można ją zmierzyć równie dobrze między dwoma sąsiednimi **dolinami** albo – w fali podłużnej na sprężynie czy w powietrzu – między środkami dwóch sąsiednich **zagęszczeń**. Zawsze dostaniesz dokładnie tę samą liczbę!

```callout
kind: definicja
title: Długość fali (λ)
text: '**Długość fali ($\lambda$)** to odległość między dwoma sąsiednimi grzbietami fali (lub dwoma sąsiednimi dolinami, a w fali podłużnej – dwoma sąsiednimi zagęszczeniami). Jest to droga, jaką fala pokonuje w czasie jednego pełnego okresu drgań $T$. Jednostką długości fali jest **metr ($\text{m}$)**.'
```

```callout
kind: uwaga
title: Nie pomyl z połową długości fali!
text: 'Odległość od **grzbietu** do najbliższej **doliny** to dopiero **połowa** długości fali ($\frac{1}{2}\lambda$). Pełna długość fali $\lambda$ obejmuje jeden cały grzbiet **oraz** jedną całą dolinę – od grzbietu aż do następnego grzbietu!'
```

## Prędkość fali: jak powstają wzory v = λ / T i v = λ · f

Skoro wiemy już, czym jest długość fali $\lambda$ i okres $T$, możemy w czterech prostych krokach policzyć prędkość fali $v$.

```steps
title: Wyprowadzenie wzoru na prędkość fali
steps:
  - icon: ⏱️
    title: 1. Jedno pełne drganie = jeden krok fali
    text: 'Gdy ręka wykonuje jedno pełne drganie końcem sznura (w czasie jednego okresu $T$), na sznurze powstaje dokładnie jeden pełny grzbiet i jedna dolina. Fala przesuwa się w tym czasie o odległość równą **jednej długości fali $\lambda$**.'
  - icon: 📏
    title: 2. Prędkość to droga przez czas
    text: 'Prędkość pokazuje, jaką drogę pokonuje fala w jednostce czasu. Skoro w czasie $T$ fala pokonuje drogę $\lambda$, to jej prędkość wynosi: $v = \frac{\lambda}{T}$.'
  - icon: 🔄
    title: 3. Zamieniamy okres na częstotliwość
    text: 'Z poprzedniej lekcji wiemy, że $f = \frac{1}{T}$. Podzielenie przez okres $T$ daje więc dokładnie to samo co pomnożenie przez częstotliwość $f$: $v = \lambda \cdot f$.'
  - icon: ✅
    title: 4. Sprawdzamy jednostki!
    text: 'Długość fali mierzymy w metrach ($\text{m}$), a częstotliwość w hercach ($\text{Hz} = \frac{1}{\text{s}}$). Po pomnożeniu dostajemy $\text{m} \cdot \frac{1}{\text{s}} = \text{m/s}$ – dokładnie jednostkę prędkości!'
done: Wzór jest zupełnie oczywisty!
```

Zapiszmy oba równoważne wzory razem:

$$
v = \frac{\lambda}{T} \qquad \text{oraz} \qquad v = \lambda \cdot f
$$

Z drugiego wzoru od razu wynikają też dwa przydatne przekształcenia:
- jeśli znamy prędkość fali $v$ i częstotliwość $f$, to długość jednego „kroku” fali wynosi $\lambda = \frac{v}{f}$ (cała droga w sekundzie podzielona przez liczbę kroków);
- jeśli znamy prędkość $v$ i długość fali $\lambda$, to liczba fal mieszczących się w jednej sekundzie wynosi $f = \frac{v}{\lambda}$.

```callout
kind: zapamietaj
title: Związek między prędkością, długością fali, okresem i częstotliwością
text: 'Prędkość fali obliczysz ze wzoru $v = \frac{\lambda}{T}$ albo $v = \lambda \cdot f$. Gdy szukasz długości fali, dzielisz prędkość przez częstotliwość: $\lambda = \frac{v}{f}$. Gdy szukasz częstotliwości, dzielisz prędkość przez długość fali: $f = \frac{v}{\lambda}$.'
```

## Wyższa częstotliwość oznacza krótszą falę!

Tu kryje się bardzo ciekawa i ważna obserwacja. Od czego zależy prędkość fali na sznurze? Okazuje się, że **nie zależy** od tego, jak szybko machasz ręką! Prędkość fali wyznacza sam **ośrodek** – w przypadku sznura to, jak mocno jest napięty i jak ciężki jest sam sznur; w przypadku dźwięku – czy biegnie w powietrzu ($v \approx 340\ \text{m/s}$), czy w wodzie ($v \approx 1500\ \text{m/s}$).

```scene
model: fizyka/fala-na-linie
title: Szybciej machasz – krótsza fala
caption: 'Zmieniaj częstotliwość ręki i napięcie sznura. Klamra mierzy długość fali, a odczyt u góry mnoży ją przez częstotliwość. Zwolnij ruch, jeśli klamra miga.'
height: 460
params: { sznur: true }
controls:
  - { id: czestotliwosc, label: Częstotliwość ręki, type: slider, min: 1.5, max: 4, step: 0.5, value: 2, unit: Hz }
  - id: predkosc
    label: Sznur
    type: choice
    options: [{ value: 4, label: 'mocno napięty (4 m/s)' }, { value: 2, label: 'słabiej napięty (2 m/s)' }]
    value: 4
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: true }
steps:
  - title: Prędkość z długości i częstotliwości
    text: 'Ręka drga z częstotliwością $2\ \text{Hz}$, a długość fali to $2\ \text{m}$. W każdej sekundzie fala robi $2$ „kroki” po $2\ \text{m}$: $v = \lambda \cdot f = 4\ \text{m/s}$.'
    focus: dlugosc-fali
    state: { rodzaj: poprzeczna, czestotliwosc: 2, predkosc: 4, amplituda: 30, osrodek: true, zdjecie: false, zwolnij: true, zapis: lf }
  - title: To samo przez okres
    text: 'Jedno drganie trwa $T = \frac{1}{2\ \text{Hz}} = 0{,}5\ \text{s}$, a w tym czasie fala przesuwa się o $\lambda$. Odczyt liczy teraz $v = \frac{\lambda}{T}$ – wynik jest ten sam.'
    state: { czestotliwosc: 2, predkosc: 4, zapis: lT }
  - title: Dwa razy szybciej
    text: 'Ręka drga z częstotliwością $4\ \text{Hz}$. Sznur jest ten sam, więc fala biegnie dalej $4\ \text{m/s}$ – grzbiety muszą się ścieśnić: $\lambda = \frac{4\ \text{m/s}}{4\ \text{Hz}} = 1\ \text{m}$.'
    focus: dlugosc-fali
    state: { czestotliwosc: 4, predkosc: 4, zapis: lf }
  - title: Ręka nie zmienia prędkości
    text: 'Teraz $3\ \text{Hz}$: fala ma około $1{,}33\ \text{m}$. Przy każdej częstotliwości długość fali jest inna, a iloczyn $\lambda \cdot f$ zostaje równy $4\ \text{m/s}$. Prędkość wyznacza **sznur**, nie ręka.'
    state: { czestotliwosc: 3, predkosc: 4, zapis: lf }
  - title: Słabiej napięty sznur
    text: 'Luzujemy sznur – fala biegnie wolniej, $2\ \text{m/s}$. Ręka drga jak na początku, z częstotliwością $2\ \text{Hz}$, a fala jest krótsza: $\lambda = \frac{2\ \text{m/s}}{2\ \text{Hz}} = 1\ \text{m}$.'
    focus: dlugosc-fali
    state: { czestotliwosc: 2, predkosc: 2, zapis: lf }
parts:
  - id: zrodlo
    name: Ręka – źródło drgań
    text: Narzuca częstotliwość f. Nie zmienia prędkości fali – tę wyznacza sznur.
  - id: sprezyna
    name: Sznur – ośrodek
    text: Od jego napięcia zależy prędkość fali v.
  - id: dlugosc-fali
    name: Długość fali λ
    text: Odległość od grzbietu do grzbietu. Przy stałej prędkości im większa częstotliwość, tym krótsza fala.
  - id: zwoj
    name: Wstążka
    text: Drga z tą samą częstotliwością co ręka.
  - id: kierunek
    name: Kierunek biegu fali
    text: Fala biegnie od ręki w prawo – w każdej sekundzie o v metrów.
```

Wyobraź sobie zatem napięty sznur, po którym fala biegnie zawsze ze stałą prędkością $v = 4\ \text{m/s}$.
- Jeśli machasz końcem sznura z częstotliwością $f = 2\ \text{Hz}$ (dwa pełne drgania w sekundę), to na $4\ \text{m}$ sznura mieszczą się $2$ fale. Każda ma długość $\lambda = \frac{4\ \text{m/s}}{2\ \text{Hz}} = 2\ \text{m}$.
- Teraz zacznij machać **dwa razy szybciej**, z częstotliwością $f = 4\ \text{Hz}$. Fala nadal biegnie $4\ \text{m/s}$, więc na tych samych $4\ \text{m}$ muszą zmieścić się aż $4$ grzbiety! Długość fali maleje o połowę: $\lambda = \frac{4\ \text{m/s}}{4\ \text{Hz}} = 1\ \text{m}$.

Im wyższa częstotliwość w tym samym ośrodku, tym gęściej ułożone grzbiety – czyli tym **krótsza długość fali**!

Spójrz na realistyczne przykłady różnych fal mechanicznych:

| Rodzaj fali | Prędkość $v$ | Częstotliwość $f$ | Okres $T$ | Długość fali $\lambda$ |
|---|---|---|---|---|
| Fala na sznurze (wolne drgania) | $4\ \text{m/s}$ | $2\ \text{Hz}$ | $0{,}5\ \text{s}$ | $2\ \text{m}$ |
| Fala na tym samym sznurze (szybsze drgania) | $4\ \text{m/s}$ | $4\ \text{Hz}$ | $0{,}25\ \text{s}$ | $1\ \text{m}$ |
| Fale na wodzie w stawie | $1{,}5\ \text{m/s}$ | $2\ \text{Hz}$ | $0{,}5\ \text{s}$ | $0{,}75\ \text{m}$ |
| Niski dźwięk w powietrzu | $340\ \text{m/s}$ | $170\ \text{Hz}$ | $\approx 0{,}006\ \text{s}$ | $2\ \text{m}$ |
| Wyższy dźwięk w powietrzu | $340\ \text{m/s}$ | $680\ \text{Hz}$ | $\approx 0{,}0015\ \text{s}$ | $0{,}5\ \text{m}$ |
| Dźwięk w wodzie (np. sygnał sonaru) | $1500\ \text{m/s}$ | $500\ \text{Hz}$ | $0{,}002\ \text{s}$ | $3\ \text{m}$ |

```callout
kind: ciekawostka
title: Co się dzieje, gdy dźwięk wchodzi z powietrza do wody?
text: 'Kiedy dźwięk o częstotliwości $500\ \text{Hz}$ wpada z powietrza do wody, jego częstotliwość **nie zmienia się** – rytm drgań narzuca źródło dźwięku. Jednak w wodzie dźwięk przyspiesza ponad czterokrotnie (z $340\ \text{m/s}$ aż do $1500\ \text{m/s}$). Ponieważ robi tyle samo „kroków” na sekundę, ale pędzi ponad cztery razy szybciej, jego długość fali rozciąga się ponad czterokrotnie: z $0{,}68\ \text{m}$ do $3\ \text{m}$!'
```

## Zadania rachunkowe – krok po kroku

Spróbuj najpierw rozwiązać każde zadanie samodzielnie na kartce, a dopiero potem odsłoń rozwiązanie.

```reveal
title: Zadanie 1 – fala na skakance
prompt: 'Podczas doświadczenia na sali gimnastycznej wzdłuż długiego sznura biegnie fala o częstotliwości $f = 2\ \text{Hz}$ i długości $\lambda = 2\ \text{m}$. (a) Oblicz prędkość tej fali. (b) Jaka będzie długość fali, jeśli przy takim samym napięciu sznura zwiększymy częstotliwość drgań ręki do $f = 4\ \text{Hz}$?'
hint: 'W podpunkcie (a) użyj wzoru $v = \lambda \cdot f$. W podpunkcie (b) prędkość fali na tym samym sznurze pozostaje stała!'
answer: '**(a)** Prędkość fali: $v = \lambda \cdot f = 2\ \text{m} \cdot 2\ \text{Hz} = 4\ \text{m/s}$. **(b)** Prędkość nadal wynosi $v = 4\ \text{m/s}$, a częstotliwość rośnie do $4\ \text{Hz}$. Długość fali: $\lambda = \frac{v}{f} = \frac{4\ \text{m/s}}{4\ \text{Hz}} = 1\ \text{m}$. Gdy częstotliwość wzrosła dwa razy, długość fali zmalała dwa razy.'
```

```reveal
title: Zadanie 2 – fale na jeziorze
prompt: 'Na jeziorze odległość między dwoma sąsiednimi grzbietami fali wynosi $\lambda = 0{,}6\ \text{m}$. Pływający na wodzie korek wykonuje jedno pełne drganie w górę i w dół w czasie $T = 0{,}4\ \text{s}$. Oblicz prędkość $v$ oraz częstotliwość $f$ tych fal.'
hint: 'Znasz długość fali $\lambda$ i okres $T$ – sięgnij bezpośrednio po wzór $v = \frac{\lambda}{T}$!'
answer: 'Prędkość fali: $v = \frac{\lambda}{T} = \frac{0{,}6\ \text{m}}{0{,}4\ \text{s}} = 1{,}5\ \text{m/s}$. Częstotliwość: $f = \frac{1}{T} = \frac{1}{0{,}4\ \text{s}} = 2{,}5\ \text{Hz}$. Sprawdzenie drugim wzorem: $v = \lambda \cdot f = 0{,}6\ \text{m} \cdot 2{,}5\ \text{Hz} = 1{,}5\ \text{m/s}$ – wszystko się zgadza!'
```

```reveal
title: Zadanie 3 – dźwięk fletu w powietrzu
prompt: 'Flet wydaje czysty dźwięk o częstotliwości $f = 850\ \text{Hz}$. Prędkość dźwięku w powietrzu wynosi $v = 340\ \text{m/s}$. Ile wynosi długość tej fali dźwiękowej?'
hint: 'Przekształć wzór $v = \lambda \cdot f$, żeby wyznaczyć $\lambda$.'
answer: 'Szukamy długości fali: $\lambda = \frac{v}{f} = \frac{340\ \text{m/s}}{850\ \text{Hz}} = 0{,}4\ \text{m} = 40\ \text{cm}$. Zagęszczenia powietrza w tym dźwięku są od siebie oddalone dokładnie o $40\ \text{cm}$!'
```

```reveal
title: Zadanie 4 – fala dźwiękowa pod wodą
prompt: 'Podwodny głośnik wysyła w jeziorze falę dźwiękową o długości $\lambda = 3\ \text{m}$. Prędkość dźwięku w wodzie wynosi $v = 1500\ \text{m/s}$. Oblicz częstotliwość $f$ i okres drgań $T$ tej fali.'
hint: 'Najpierw oblicz $f = \frac{v}{\lambda}$, a następnie $T = \frac{1}{f}$.'
answer: 'Częstotliwość: $f = \frac{v}{\lambda} = \frac{1500\ \text{m/s}}{3\ \text{m}} = 500\ \text{Hz}$. Okres drgań: $T = \frac{1}{f} = \frac{1}{500\ \text{Hz}} = 0{,}002\ \text{s}$.'
```

```match
title: Połącz dane fali z jej długością λ
pairs:
  - { left: 'sznur: v = 4 m/s, f = 2 Hz', right: 'λ = 2 m' }
  - { left: 'jezioro: v = 1,5 m/s, f = 2 Hz', right: 'λ = 0,75 m' }
  - { left: 'powietrze: v = 340 m/s, f = 680 Hz', right: 'λ = 0,5 m' }
  - { left: 'woda: v = 1500 m/s, f = 500 Hz', right: 'λ = 3 m' }
  - { left: 'powietrze: v = 340 m/s, f = 340 Hz', right: 'λ = 1 m' }
```

## Sprawdź się

```quiz
title: Sprawdź się – długość i prędkość fali
questions:
  - question: 'Na zdjęciu fali na sznurze odległość od jednego grzbietu do najbliższej doliny wynosi 40 cm. Ile wynosi długość tej fali λ?'
    options:
      - text: '80 cm (0,8 m)'
        correct: true
      - text: '40 cm (0,4 m)'
        feedback: 'Od grzbietu do najbliższej doliny to dopiero pół fali – pełna długość fali to odległość między dwoma sąsiednimi grzbietami.'
      - text: '20 cm (0,2 m)'
        feedback: 'Długość fali jest dwa razy większa, a nie mniejsza od odległości między grzbietem a doliną.'
    explanation: 'Odległość grzbiet–dolina to połowa długości fali, więc cała długość fali wynosi 2 · 40 cm = 80 cm.'
  - question: 'Fala na wodzie ma długość 0,5 m i częstotliwość 3 Hz. Z jaką prędkością biegnie?'
    options:
      - text: '1,5 m/s'
        correct: true
      - text: '6 m/s'
        feedback: 'Aby obliczyć prędkość, mnożymy długość fali przez częstotliwość (v = λ · f), a nie dzielimy.'
      - text: '3,5 m/s'
        feedback: 'We wzorze v = λ · f wielkości się mnoży, a nie dodaje.'
    explanation: 'v = λ · f = 0,5 m · 3 Hz = 1,5 m/s.'
  - question: 'Ktoś potrząsa napiętym sznurem coraz szybciej (zwiększa częstotliwość), ale prędkość fali na tym sznurze pozostaje taka sama. Co dzieje się z długością fali?'
    options:
      - text: 'maleje – grzbiety są coraz bliżej siebie'
        correct: true
      - text: 'rośnie – grzbiety oddalają się od siebie'
        feedback: 'Skoro w 1 sekundzie powstaje więcej fal na tej samej drodze, każda fala musi być krótsza.'
      - text: 'pozostaje bez zmian'
        feedback: 'Ze wzoru λ = v / f widać, że przy stałym v wzrost f zmniejsza λ.'
    explanation: 'Przy stałej prędkości fali v większa częstotliwość f oznacza mniejszą długość fali λ = v / f.'
  - question: 'Dźwięk o częstotliwości 170 Hz biegnie w powietrzu z prędkością 340 m/s. Jaka jest jego długość fali?'
    options:
      - text: '2 m'
        correct: true
      - text: '0,5 m'
        feedback: 'Uważaj na kolejność dzielenia: λ = v / f = 340 / 170, a nie 170 / 340.'
      - text: '510 m'
        feedback: 'Prędkości i częstotliwości nie dodajemy.'
    explanation: 'λ = v / f = 340 m/s : 170 Hz = 2 m.'
  - question: 'Jaką drogę pokonuje każda fala w czasie równym dokładnie jednemu okresowi T?'
    options:
      - text: 'równą jednej długości fali λ'
        correct: true
      - text: 'równą jednej amplitudzie A'
        feedback: 'Amplituda to wychylenie w poprzek fali, a nie droga przebyta do przodu.'
      - text: 'zawsze równą 1 metr'
        feedback: 'To zależy od prędkości i okresu fali – raz może to być 20 cm, a raz 3 m.'
    explanation: 'Z definicji prędkości v = λ / T wynika, że w czasie jednego okresu T fala przesuwa się dokładnie o jedną długość fali λ.'
```

## Podsumowanie

- **Długość fali ($\lambda$, w metrach)** to odległość między dwoma sąsiednimi grzbietami (albo dolinami, albo zagęszczeniami) – czyli jeden „krok” fali.
- W czasie jednego okresu drgań $T$ fala przesuwa się dokładnie o jedną długość fali $\lambda$.
- Prędkość fali obliczamy ze wzorów: $v = \frac{\lambda}{T}$ oraz $v = \lambda \cdot f$.
- Prędkość fali mechanicznej zależy od ośrodka (np. dźwięk biegnie ok. $340\ \text{m/s}$ w powietrzu i ok. $1500\ \text{m/s}$ w wodzie).
- W tym samym ośrodku (przy stałej prędkości $v$) **wyższa częstotliwość oznacza krótszą falę** ($\lambda = \frac{v}{f}$).
