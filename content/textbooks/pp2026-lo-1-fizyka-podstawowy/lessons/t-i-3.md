---
title: "Niepewności pomiarowe i wiarygodność wyników"
requirements: ["I.11", "I.12", "I.13"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego każdy pomiar obarczony jest niepewnością, i odróżnisz rozrzut losowy od błędu systematycznego,'
  - 'oszacujesz niepewność z podziałki przyrządu oraz jako połowę rozstępu w serii pomiarów,'
  - 'zapiszesz wynik pomiaru ze spójnym zaokrągleniem do rzędu niepewności,'
  - 'ocenisz, czy dwa wyniki doświadczalne są ze sobą zgodne w granicach niepewności.'
keywords: [niepewność pomiarowa, działka elementarna, połowa rozstępu, rozrzut losowy, błąd systematyczny, zaokrąglanie wyniku, zgodność wyników]
---

## Dziewięć cyfr z kalkulatora – czy to na pewno dokładność?

Dwie osoby w tej samej ławce mierzą stoperem w telefonie czas zjazdu kulki z pochylonej listwy. W trzech próbach wychodzi kolejno: $1{,}42\ \text{s}$, $1{,}51\ \text{s}$ i $1{,}38\ \text{s}$. Po wpisaniu tych liczb do kalkulatora i podzieleniu przez $3$ na ekranie pojawia się kuszący, „bardzo naukowy” wynik:

$$
1{,}436666667\ \text{s}
$$

Czy naprawdę znamy czas zjazdu kulki z dokładnością do jednej miliardowej sekundy? Oczywiście, że nie! Same pomiary różniły się między sobą o ponad jedną dziesiątą sekundy. Wypisywanie dziewięciu cyfr po przecinku nie świadczy o precyzji, tylko o tym, że zignorowano ograniczenia pomiaru. W fizyce uczciwy wynik zawsze mówi dwie rzeczy naraz: **ile wyszło** oraz **na ile dokładnie to wiemy**.

## Skąd biorą się niepewności pomiarowe?

Żaden pomiar na świecie – nawet w najlepszych laboratoriach fizycznych – nie daje absolutnie dokładnej liczby. Zawsze istnieje pewien przedział, w którym z dużym zaufaniem mieści się prawdziwa wartość mierzonej wielkości. Ten przedział opisuje **niepewność pomiarowa** $\Delta x$.

```callout
kind: definicja
title: Zapis wyniku z niepewnością pomiarową
text: |
  Wynik pomiaru wielkości $x$ zapisujemy w postaci przedziału wokół wartości zmierzonej (lub średniej $\bar{x}$):

  $$
  x = (\bar{x} \pm \Delta x)\ \text{jednostka}
  $$

  Na przykład zapis $t = (1{,}4 \pm 0{,}1)\ \text{s}$ oznacza, że według naszych pomiarów rzeczywisty czas mieści się najprawdopodobniej w przedziale od $1{,}3\ \text{s}$ do $1{,}5\ \text{s}$.
```

Skąd bierze się ta niepewność? Najważniejsze źródła dzielimy na dwie zupełnie różne grupy:

1. **Rozrzut losowy (niepewności przypadkowe)** – drobne, nieprzewidywalne wahania raz w górę, raz w dół. Należą do nich zmienny czas reakcji człowieka (zwykle $0{,}15\text{–}0{,}25\ \text{s}$), lekkie podmuchy powietrza, drgania stołu albo minimalnie inny sposób puszczenia kulki. Ponieważ odchylenia losowe raz zawyżają, a raz zaniżają pomiar, **można je zmniejszyć przez wielokrotne powtarzanie pomiaru i obliczenie średniej**.
2. **Błąd systematyczny** – stałe przesunięcie wszystkich wyników w jedną stronę. Powstaje na przykład wtedy, gdy waga bez obciążenia pokazuje $+12\ \text{g}$, linijka ma ułamany początek skali, termometr jest źle skalibrowany albo zawsze patrzymy na skalę pod skosem (tzw. **błąd paralaksy**). Uwaga: **powtarzanie pomiaru sto razy w ogóle nie usuwa błędu systematycznego!** Trzeba wykryć jego przyczynę (np. wyzerować wagę, patrzeć na wprost podziałki) i poprawić układ.

Działkę przyrządu i błąd systematyczny łatwo zobaczyć na menzurce:

```scene
model: fizyka/menzurka
title: Działka, odczyt i błąd paralaksy
caption: Zmieniaj ilość wody i wysokość oka. Żółta przerywana linia pokazuje, jak biegnie wzrok. Model przesadza z odległościami, żeby błąd paralaksy był dobrze widoczny.
height: 460
params: { naczynie: cylinder }
controls:
  - { id: woda, label: Woda, type: slider, min: 10, max: 90, step: 2, value: 50, unit: ml }
  - { id: oko, label: "Oko: niżej ↔ wyżej", type: slider, min: -1, max: 1, step: 0.1, value: 0 }
  - { id: dzialka, label: Pokaż działkę, type: toggle, value: true }
steps:
  - title: Działka elementarna
    text: 'Między kreskami 10 ml i 20 ml jest pięć odstępów, więc jeden odstęp to $2\ \text{ml}$. To **działka elementarna** tej menzurki – żółty pasek.'
    focus: dzialka
    state: { woda: 50, oko: 0, dzialka: true, odczyt: true, kamien: false }
  - title: Wynik pojedynczego odczytu
    text: 'Oko jest na wysokości dna menisku, odczyt to $50\ \text{ml}$. Dokładniej niż co jedną działkę go nie podamy, więc zapisujemy $V = (50 \pm 2)\ \text{ml}$.'
    focus: menisk
    state: { woda: 50, oko: 0, dzialka: false }
  - title: Oko za wysoko
    text: 'Patrzymy z góry. Linia wzroku trafia w podziałkę powyżej menisku i odczyt rośnie do $56\ \text{ml}$ – o $6\ \text{ml}$ za dużo. To **błąd paralaksy**.'
    focus: oko
    camera: [-1.3, 1.4, 3.2]
    target: [0.45, 1.0, 0.4]
    state: { woda: 50, oko: 0.9 }
  - title: Ten sam błąd w innym pomiarze
    text: 'Dolewamy wody do $70\ \text{ml}$ i znów patrzymy z tej samej, za wysokiej pozycji. Odczyt: $76\ \text{ml}$ – znowu o $6\ \text{ml}$ za dużo. Błąd ma **zawsze ten sam znak**, więc średnia z wielu takich odczytów też byłaby zawyżona.'
    focus: oko
    camera: [-1.3, 1.4, 3.2]
    target: [0.45, 1.0, 0.4]
    state: { woda: 70, oko: 0.9 }
  - title: Usuwamy przyczynę
    text: 'Błędu systematycznego nie usuwa powtarzanie, tylko poprawa metody: oko na wysokości menisku. Teraz odczyt to poprawne $70\ \text{ml}$.'
    focus: oko
    camera: [-1.3, 1.4, 3.2]
    target: [0.45, 1.0, 0.4]
    state: { woda: 70, oko: 0 }
parts:
  - id: skala
    name: Podziałka
    text: Liczby co 10 ml, najkrótsze kreski co 2 ml.
  - id: zakres
    name: Zakres
    text: 'Największa wartość na podziałce: 100 ml.'
  - id: dzialka
    name: Działka elementarna
    text: 'Najmniejszy odstęp skali: 2 ml. Przy pojedynczym odczycie przyjmujemy ją jako niepewność.'
  - id: menisk
    name: Menisk
    text: Wklęsła powierzchnia wody. Odczytujemy przy jej dolnym brzegu.
  - id: oko
    name: Oko i linia wzroku
    text: 'Oko powyżej menisku zawyża odczyt, poniżej – zaniża. Ten błąd ma stały kierunek, dopóki nie zmienimy sposobu patrzenia.'
```

Nie możemy też zapominać o ograniczeniu samego narzędzia – każdy przyrząd ma **działkę elementarną**, czyli najmniejszy odstęp na skali (na zwykłej linijce $1\ \text{mm}$, na termometrze cieczowym często $1\ ^\circ\text{C}$, na wadze kuchennej $1\ \text{g}$).

## Jak prosto oszacować niepewność w praktyce?

W laboratorium szkolnym wystarczą dwa proste i niezwykle skuteczne sposoby szacowania niepewności.

### 1. Pojedynczy pomiar – niepewność z podziałki przyrządu

Gdy mierzymy długość zeszytu linijką z podziałką co $1\ \text{mm}$, możemy przyjąć niepewność równą jednej działce elementarnej (a przy bardzo starannym przyłożeniu – jej połowie). Zapisujemy więc na przykład $l = (29{,}7 \pm 0{,}1)\ \text{cm}$.

Uważaj na przyrządy cyfrowe! Stoper w smartfonie wyświetla setne części sekundy ($0{,}01\ \text{s}$), ale ludzki palec nie reaguje z taką szybkością. Jeśli uruchamiasz i zatrzymujesz stoper ręcznie, rzeczywista niepewność wynosi co najmniej $0{,}1\text{–}0{,}2\ \text{s}$, a nie $0{,}01\ \text{s}$.

```callout
kind: wskazowka
title: Sprytny trik z wielokrotnością
text: 'Jak zmierzyć okres drgań wahadła ręcznym stoperem z dokładnością do $0{,}02\ \text{s}$, skoro czas reakcji to $0{,}2\ \text{s}$? Zmierz czas **10 pełnych drgań** (np. $t_{10} = (20{,}1 \pm 0{,}2)\ \text{s}$), a potem podziel przez $10$ zarówno wynik, jak i niepewność! Otrzymasz $T = (2{,}01 \pm 0{,}02)\ \text{s}$ – aż dziesięć razy dokładniej!'
```

### 2. Seria pomiarów – średnia i połowa rozstępu

Zanim przejdziemy do wzoru, zobacz, jak wygląda seria pomiarów okresu wahadła wykonanych stoperem:

```scene
model: fizyka/rozrzut
title: Seria pomiarów, średnia i połowa rozstępu
caption: Każda kulka to jeden wynik pomiaru okresu wahadła stoperem. Wahadło w modelu ma okres 2,00 s – w prawdziwym doświadczeniu tej wartości nie znamy. Pomyłki palca są losowane (zawsze tak samo), błędu systematycznego model nie ma.
height: 480
controls:
  - { id: pomiary, label: Liczba pomiarów, type: slider, min: 1, max: 60, step: 1, value: 5 }
  - { id: reakcja, label: Niedokładność refleksu, type: slider, min: 0.02, max: 0.2, step: 0.01, value: 0.08, unit: s }
  - { id: dziesiec, label: Mierzę 10 drgań i dzielę przez 10, type: toggle, value: false }
  - { id: srednia, label: Pokaż średnią, type: toggle, value: true }
steps:
  - title: Jeden pomiar
    text: 'Pierwszy pomiar okresu daje $1{,}90\ \text{s}$. Z jednego wyniku nie wiadomo, czy to za dużo, czy za mało – ani o ile.'
    focus: wyniki
    state: { pomiary: 1, reakcja: 0.08, dziesiec: false, srednia: false }
  - title: Seria pięciu pomiarów
    text: 'Pięć prób: $1{,}90$; $1{,}99$; $2{,}13$; $2{,}20$; $2{,}03\ \text{s}$. Każdy wynik jest trochę inny – to **rozrzut losowy** (refleks palca raz spóźnia się bardziej, raz mniej).'
    focus: wyniki
    state: { pomiary: 5 }
  - title: Średnia
    text: 'Średnia: $\bar{T} = \frac{10{,}25\ \text{s}}{5} = 2{,}05\ \text{s}$. Żółty znacznik pokazuje ją na osi.'
    focus: srednia
    state: { pomiary: 5, srednia: true }
  - title: Połowa rozstępu
    text: 'Różowa klamra sięga od $1{,}90$ do $2{,}20\ \text{s}$. Połowa rozstępu: $\Delta T = \frac{2{,}20 - 1{,}90}{2} = 0{,}15\ \text{s}$.'
    focus: rozrzut
  - title: Spójny zapis wyniku
    text: 'Niepewność zaokrąglamy w górę do jednej cyfry znaczącej: $0{,}15 \to 0{,}2\ \text{s}$. Średnią – do tego samego miejsca: $2{,}05 \to 2{,}1\ \text{s}$. Wynik: $T = (2{,}1 \pm 0{,}2)\ \text{s}$, czyli od $1{,}9$ do $2{,}3\ \text{s}$. Niebieska linia (prawdziwe $2{,}00\ \text{s}$) leży w tym przedziale.'
  - title: Więcej pomiarów
    text: 'Dziesięć prób: średnia $2{,}03\ \text{s}$, klamra od $1{,}88$ do $2{,}20\ \text{s}$, więc $\Delta T = 0{,}16 \to 0{,}2\ \text{s}$ i $T = (2{,}0 \pm 0{,}2)\ \text{s}$. Klamra się nie skurczyła, ale średnia leży bliżej prawdziwej wartości – losowe pomyłki w górę i w dół częściowo się znoszą.'
    state: { pomiary: 10 }
  - title: Trik z dziesięcioma drganiami
    text: 'Mierzymy czas **10 drgań** i dzielimy przez 10. Pięć wyników: od $1{,}99$ do $2{,}02\ \text{s}$, średnia $2{,}00\ \text{s}$. $\Delta T = 0{,}015 \to 0{,}02\ \text{s}$, więc $T = (2{,}00 \pm 0{,}02)\ \text{s}$ – dziesięć razy dokładniej, jak w ramce wyżej.'
    focus: wyniki
    state: { pomiary: 5, dziesiec: true }
  - title: Twoja kolej
    text: 'Gorszy refleks: pięć wyników od $1{,}81$ do $2{,}37\ \text{s}$, średnia $2{,}09\ \text{s}$. Policz połowę rozstępu, zaokrąglij i zapisz wynik. (Odpowiedź: $\Delta T = 0{,}28 \to 0{,}3\ \text{s}$, $T = (2{,}1 \pm 0{,}3)\ \text{s}$ – przedział jest szerszy, wiemy mniej.)'
    state: { pomiary: 5, reakcja: 0.15, dziesiec: false }
parts:
  - id: wahadlo
    name: Wahadło
    text: 'Wahadło o długości ok. 99 cm i okresie 2,00 s. Jego okres mierzymy stoperem.'
  - id: wyniki
    name: Wyniki pomiarów
    text: 'Każda kulka to jeden wynik (stoper pokazuje setne części sekundy). Kulki zielone leżą blisko 2,00 s, różowe – daleko.'
  - id: os
    name: Oś czasu
    text: Wyniki od 1,60 s do 2,40 s, najmniejsza kreska to 0,01 s.
  - id: srednia
    name: Średnia
    text: 'Suma wyników podzielona przez ich liczbę – w zapisie wyniku to wartość $\bar{x}$.'
  - id: rozrzut
    name: Rozstęp
    text: 'Od najmniejszego do największego wyniku. Połowa tej odległości to prosta miara niepewności: $\Delta x = \frac{x_{\max} - x_{\min}}{2}$.'
  - id: wartosc
    name: Prawdziwa wartość
    text: Okres wahadła w modelu (2,00 s). W prawdziwym badaniu jej nie znamy – sprawdzamy tylko, czy wynik jest z nią zgodny w granicach niepewności.
```

Gdy powtarzamy pomiar kilka razy (np. 4–6 powtórzeń), obliczamy **średnią arytmetyczną** $\bar{x}$, a jako prostą miarę rozrzutu wyznaczamy **połowę rozstępu**, czyli połowę różnicy między największym a najmniejszym wynikiem w serii:

$$
\Delta x = \frac{x_{\max} - x_{\min}}{2}
$$

```derivation
title: 'Przykład – średnia i niepewność z serii pięciu pomiarów'
intro: 'Zespół zmierzył pięciokrotnie czas staczania się kulki po równi. Dane: $t_1 = 2{,}3\ \text{s}$, $t_2 = 2{,}5\ \text{s}$, $t_3 = 2{,}4\ \text{s}$, $t_4 = 2{,}6\ \text{s}$, $t_5 = 2{,}4\ \text{s}$. Szukane: średnia arytmetyczna $\bar{t}$ i niepewność $\Delta t$ metodą połowy rozstępu.'
idea: 'Średnia „wyrównuje” wyniki: gdyby wszystkie pomiary były jednakowe, każdy wynosiłby właśnie tyle. Połowa rozstępu mówi, jak daleko od środka sięgają skrajne wyniki – to prosta miara rozrzutu.'
parts:
  - label: 'a) średnia'
    task: '\bar{t} = \frac{t_1 + t_2 + t_3 + t_4 + t_5}{5}'
    steps:
      - eq: '\bar{t} = \frac{2{,}3\ \text{s} + 2{,}5\ \text{s} + 2{,}4\ \text{s} + 2{,}6\ \text{s} + 2{,}4\ \text{s}}{5}'
        op: 'Dodajemy wyniki w liczniku'
        why: 'Wszystkie pomiary są w sekundach, więc można je dodać. Średnia z wielu prób jest pewniejsza niż pojedynczy wynik: przypadkowe pomyłki w górę i w dół częściowo się znoszą.'
      - eq: '\bar{t} = \frac{12{,}2\ \text{s}}{5}'
        op: 'Dzielimy przez liczbę pomiarów'
        why: 'Zostawiamy pełny wynik dzielenia – zaokrąglimy go dopiero wtedy, gdy poznamy niepewność.'
    final: '\bar{t} = 2{,}44\ \text{s}'
  - label: 'b) niepewność – połowa rozstępu'
    task: '\Delta t = \frac{t_{\max} - t_{\min}}{2}'
    steps:
      - eq: 't_{\max} = 2{,}6\ \text{s}, \qquad t_{\min} = 2{,}3\ \text{s}'
        op: 'Podstawiamy skrajne wyniki'
        why: 'Rozstęp $t_{\max} - t_{\min}$ to szerokość całego pasa, w którym leżą wyniki. Niepewność to odległość od środka pasa do jego brzegu – połowa szerokości, stąd dzielenie przez $2$.'
      - eq: '\Delta t = \frac{2{,}6\ \text{s} - 2{,}3\ \text{s}}{2} = \frac{0{,}3\ \text{s}}{2}'
        op: 'Dzielimy różnicę na pół'
    final: '\Delta t = 0{,}15\ \text{s}'
result: 'Średni czas zjazdu wynosi $\bar{t} = 2{,}44\ \text{s}$, a niepewność oszacowana jako połowa rozstępu to $\Delta t = 0{,}15\ \text{s}$.'
```

Jeśli w serii wszystkie wyniki wyszły identyczne (rozstęp wynosi $0$), nie oznacza to zerowej niepewności! Wtedy jako niepewność przyjmujemy dokładność przyrządu (działkę elementarną).

## Spójne zaokrąglanie i porównywanie wyników

Wróćmy teraz do naszego przykładu: $\bar{t} = 2{,}44\ \text{s}$ oraz $\Delta t = 0{,}15\ \text{s}$. Jak to poprawnie zapisać? Obowiązują dwie proste reguły:

1. **Najpierw zaokrąglamy niepewność $\Delta x$** – w szkole zazwyczaj do **jednej cyfry znaczącej w górę** (żeby nie udawać większej dokładności, niż mamy). Zatem $\Delta t = 0{,}15\ \text{s}$ zaokrąglamy w górę do $0{,}2\ \text{s}$.
2. **Potem zaokrąglamy wynik główny do tego samego miejsca po przecinku co niepewność.** Skoro niepewność jest podana z dokładnością do części dziesiątych ($0{,}2\ \text{s}$), średnią $2{,}44\ \text{s}$ zaokrąglamy także do części dziesiątych: $2{,}4\ \text{s}$.

Gotowy, profesjonalny zapis brzmi:

$$
t = (2{,}4 \pm 0{,}2)\ \text{s}
$$

| Zapis z kalkulatora | Niepoprawny zapis | Poprawny zapis spójny | Dlaczego? |
| --- | --- | --- | --- |
| $\bar{t} = 1{,}4378\ \text{s}$, $\Delta t = 0{,}1\ \text{s}$ | $1{,}4378 \pm 0{,}1\ \text{s}$ | $(1{,}4 \pm 0{,}1)\ \text{s}$ | Skoro niepewna jest cyfra dziesiątych, dalsze cyfry nie niosą informacji. |
| $\bar{l} = 18{,}52\ \text{cm}$, $\Delta l = 0{,}1\ \text{cm}$ | $(18{,}52 \pm 0{,}1)\ \text{cm}$ | $(18{,}5 \pm 0{,}1)\ \text{cm}$ | Wynik i niepewność muszą kończyć się na tym samym rzędzie dziesiętnym. |
| $\bar{m} = 247{,}6\ \text{g}$, $\Delta m = 4{,}3\ \text{g}$ | $(247{,}6 \pm 4{,}3)\ \text{g}$ | $(248 \pm 5)\ \text{g}$ | Niepewność zaokrąglamy w górę do jedności ($5\ \text{g}$), więc masę też do jedności. |
| $\bar{v} = 3{,}004\ \text{m/s}$, $\Delta v = 0{,}05\ \text{m/s}$ | $(3 \pm 0{,}05)\ \text{m/s}$ | $(3{,}00 \pm 0{,}05)\ \text{m/s}$ | Zera na końcu po przecinku są ważne – pokazują dokładność do setnych! |

### Kiedy dwa wyniki są ze sobą zgodne?

Wyobraź sobie, że dwa zespoły wyznaczały w klasie przyspieszenie ziemskie $g$ za pomocą wahadła:
- Zespół A otrzymał $(9{,}6 \pm 0{,}3)\ \text{m/s}^2$, czyli przedział od $9{,}3$ do $9{,}9\ \text{m/s}^2$.
- Zespół B otrzymał $(9{,}9 \pm 0{,}2)\ \text{m/s}^2$, czyli przedział od $9{,}7$ do $10{,}1\ \text{m/s}^2$.
- Zespół C otrzymał $(8{,}9 \pm 0{,}2)\ \text{m/s}^2$, czyli przedział od $8{,}7$ do $9{,}1\ \text{m/s}^2$.

Przedziały zespołów A i B nakładają się (wspólna część to $9{,}7\text{–}9{,}9\ \text{m/s}^2$), a oba obejmują wartość tablicową $9{,}81\ \text{m/s}^2$. Oba wyniki są więc **zgodne w granicach niepewności**! Natomiast przedział zespołu C ($8{,}7\text{–}9{,}1\ \text{m/s}^2$) zupełnie nie zahacza o $9{,}81\ \text{m/s}^2$. To wyraźny sygnał, że w doświadczeniu zespołu C ukrył się **błąd systematyczny** – na przykład zmierzono długość samej nici bez dodania promienia kulki ciężarka albo pomylono pełne drganie z półdrganiem.

```callout
kind: zapamietaj
title: Zgodność w granicach niepewności
text: 'Dwa wyniki pomiarów są ze sobą **zgodne**, gdy ich przedziały niepewności mają część wspólną (nakładają się). Podobnie wynik doświadczenia zgadza się z wartością tablicową, gdy wartość tablicowa leży wewnątrz przedziału $[\bar{x} - \Delta x;\ \bar{x} + \Delta x]$.'
```

## Trening pomiarowca

```numberline
title: Górna granica przedziału niepewności
task: 'Wynik pomiaru czasu zjazdu kulki zapisano jako $(2{,}4 \pm 0{,}2)\ \text{s}$. Zaznacz na osi liczbowej **górną granicę** tego przedziału niepewności (w sekundach).'
min: 2
max: 3
subdivisions: 10
target: 2.6
tolerance: 0.03
```

```reveal
title: 'Zadanie 1: Opracuj serię pomiarów'
prompt: 'Podczas badania zjazdu wózka z równi uzyskano cztery pomiary czasu: $3{,}12\ \text{s}$, $3{,}28\ \text{s}$, $3{,}18\ \text{s}$ oraz $3{,}22\ \text{s}$. Oblicz średnią, oszacuj niepewność metodą połowy rozstępu i zapisz wynik ze spójnym zaokrągleniem.'
hint: 'Najpierw znajdź największą i najmniejszą wartość w serii, policz połowę ich różnicy i zaokrąglij niepewność do jednej cyfry znaczącej.'
intro: 'Dane: $3{,}12\ \text{s}$, $3{,}28\ \text{s}$, $3{,}18\ \text{s}$, $3{,}22\ \text{s}$ – cztery pomiary. Szukane: średnia $\bar{t}$, niepewność $\Delta t$ i zapis wyniku.'
idea: 'Jak w przykładzie: średnia to suma podzielona przez liczbę pomiarów, niepewność – połowa rozstępu. Na koniec obie liczby muszą kończyć się na tym samym miejscu po przecinku, bo niepewność mówi, która cyfra wyniku jest już niepewna.'
parts:
  - label: 'a) średnia'
    task: '\bar{t} = \frac{t_1 + t_2 + t_3 + t_4}{4}'
    steps:
      - eq: '\bar{t} = \frac{3{,}12\ \text{s} + 3{,}28\ \text{s} + 3{,}18\ \text{s} + 3{,}22\ \text{s}}{4}'
        op: 'Dodajemy wyniki'
        why: 'Zero na końcu sumy $12{,}80$ zostawiamy: pomiary były podane z dokładnością do setnych, więc i suma ma setne.'
      - eq: '\bar{t} = \frac{12{,}80\ \text{s}}{4}'
        op: 'Dzielimy przez liczbę pomiarów'
        why: 'Dzielimy na cztery równe części: $12 : 4 = 3$ i $0{,}80 : 4 = 0{,}20$.'
    final: '\bar{t} = 3{,}20\ \text{s}'
  - label: 'b) niepewność'
    task: '\Delta t = \frac{t_{\max} - t_{\min}}{2}'
    steps:
      - eq: 't_{\max} = 3{,}28\ \text{s}, \qquad t_{\min} = 3{,}12\ \text{s}'
        op: 'Podstawiamy skrajne wyniki'
        why: 'Liczą się tylko największy i najmniejszy wynik – to one wyznaczają szerokość pasa, w którym leżą wszystkie pomiary.'
      - eq: '\Delta t = \frac{3{,}28\ \text{s} - 3{,}12\ \text{s}}{2} = \frac{0{,}16\ \text{s}}{2}'
        op: 'Dzielimy przez $2$'
        why: 'Częsta pułapka: podanie samej różnicy $0{,}16\ \text{s}$. To szerokość całego pasa, a niepewność to odległość od środka do brzegu – połowa.'
    final: '\Delta t = 0{,}08\ \text{s}'
  - label: 'c) zapis wyniku'
    task: 't = (\bar{t} \pm \Delta t)'
    steps:
      - eq: '\bar{t} = 3{,}20\ \text{s}, \qquad \Delta t = 0{,}08\ \text{s}'
        op: 'Łączymy średnią z niepewnością'
        why: 'Niepewność $0{,}08\ \text{s}$ ma już jedną cyfrę znaczącą – na miejscu setnych – więc jej nie zaokrąglamy. Średnią zapisujemy do tego samego miejsca. Zera na końcu $3{,}20$ nie skreślamy: mówi, że zmierzyliśmy czas do setnych, a nie tylko do dziesiątych.'
    final: 't = (3{,}20 \pm 0{,}08)\ \text{s}'
result: 'Poprawnie zapisany wynik pomiaru to $t = (3{,}20 \pm 0{,}08)\ \text{s}$ (z zachowanym zerem na końcu $3{,}20$, bo określa ono rząd dokładności).'
```

```reveal
title: 'Zadanie 2: Czy kostka jest z aluminium?'
prompt: 'Zespół wyznaczył gęstość nieznanej metalowej kostki i uzyskał wynik $\rho = (2{,}62 \pm 0{,}12)\ \text{g/cm}^3$. Tablicowa gęstość aluminium wynosi $2{,}70\ \text{g/cm}^3$, a magnezu $1{,}74\ \text{g/cm}^3$. Czy wynik jest zgodny z gęstością aluminium? Jak poprawnie zaokrąglić ten zapis do jednej cyfry znaczącej niepewności?'
hint: 'Wyznacz przedział od $\bar{\rho} - \Delta\rho$ do $\bar{\rho} + \Delta\rho$ i sprawdź, czy leży w nim $2{,}70\ \text{g/cm}^3$.'
intro: 'Dane: $\rho = (2{,}62 \pm 0{,}12)\ \text{g/cm}^3$; gęstość aluminium $2{,}70\ \text{g/cm}^3$, magnezu $1{,}74\ \text{g/cm}^3$. Szukane: czy wynik zgadza się z gęstością aluminium i jak go zapisać z niepewnością zaokrągloną do jednej cyfry znaczącej.'
idea: 'Zapis z $\pm$ oznacza przedział: prawdziwa gęstość leży gdzieś między $\bar{\rho} - \Delta\rho$ a $\bar{\rho} + \Delta\rho$. Wynik zgadza się z tablicą, gdy wartość tablicowa wpada do tego przedziału.'
parts:
  - label: 'a) zgodność z gęstością aluminium'
    task: '\bar{\rho} - \Delta\rho \le \rho_{\text{Al}} \le \bar{\rho} + \Delta\rho'
    steps:
      - eq: '\rho_{\min} = 2{,}62\ \text{g/cm}^3 - 0{,}12\ \text{g/cm}^3 = 2{,}50\ \text{g/cm}^3'
        op: 'Teraz górna granica – niepewność dodajemy'
        why: 'Gęstość mówi, ile gramów waży $1\ \text{cm}^3$ substancji. Niepewność działa w obie strony: prawdziwa wartość może być o $0{,}12\ \text{g/cm}^3$ mniejsza albo większa od zmierzonej.'
      - eq: '\rho_{\max} = 2{,}62\ \text{g/cm}^3 + 0{,}12\ \text{g/cm}^3 = 2{,}74\ \text{g/cm}^3'
        op: 'Sprawdzamy, czy $2{,}70\ \text{g/cm}^3$ leży między granicami'
        why: 'Jeśli wartość tablicowa leży w przedziale, mogłaby być tą prawdziwą wartością, której szukaliśmy – pomiar jej nie wyklucza.'
    final: '2{,}50\ \text{g/cm}^3 \le 2{,}70\ \text{g/cm}^3 \le 2{,}74\ \text{g/cm}^3'
  - label: 'b) spójne zaokrąglenie'
    task: '\rho = (2{,}62 \pm 0{,}12)\ \text{g/cm}^3'
    idea: 'Najpierw zaokrąglamy niepewność, potem wynik główny – do tego samego miejsca po przecinku.'
    steps:
      - eq: '\Delta\rho = 0{,}12\ \text{g/cm}^3'
        op: 'Zaokrąglamy w górę do jednej cyfry znaczącej'
        why: 'Pierwsza niezerowa cyfra liczby $0{,}12$ stoi na miejscu dziesiątych. Zaokrąglamy w górę, żeby nie udawać większej dokładności pomiaru, niż rzeczywiście mamy – $0{,}1$ byłoby zbyt optymistyczne.'
      - eq: '\Delta\rho \approx 0{,}2\ \text{g/cm}^3'
        op: 'Wynik główny zaokrąglamy do dziesiątych'
        why: 'Skoro niepewna jest już cyfra dziesiątych, cyfra setnych w $2{,}62$ nie jest wiarygodna. Zaokrąglamy zwyczajnie: $2{,}62 \approx 2{,}6$.'
      - eq: '\bar{\rho} \approx 2{,}6\ \text{g/cm}^3'
        op: 'Łączymy w jeden zapis'
    final: '\rho = (2{,}6 \pm 0{,}2)\ \text{g/cm}^3'
result: 'Wynik jest **zgodny z gęstością aluminium**, a gęstość magnezu ($1{,}74\ \text{g/cm}^3$) leży daleko poza przedziałem, więc magnez wykluczamy. Poprawny, spójnie zaokrąglony zapis to $\rho = (2{,}6 \pm 0{,}2)\ \text{g/cm}^3$ – przedział po zaokrągleniu ($2{,}4\text{–}2{,}8\ \text{g/cm}^3$) również obejmuje $2{,}70\ \text{g/cm}^3$.'
```

```flashcards
title: Słowniczek pomiarowca
cards:
  - { front: 'Działka elementarna', back: 'Najmniejsza różnica między dwiema sąsiednimi kreskami skali przyrządu (np. $1\ \text{mm}$ na szkolnej linijce).' }
  - { front: 'Połowa rozstępu', back: 'Prosty sposób szacowania niepewności w serii pomiarów: $\Delta x = \frac{x_{\max} - x_{\min}}{2}$.' }
  - { front: 'Rozrzut losowy', back: 'Przypadkowe odchylenia wyników raz w górę, raz w dół; zmniejsza je wielokrotne powtarzanie pomiaru i uśrednianie.' }
  - { front: 'Błąd systematyczny', back: 'Stałe przesunięcie wszystkich pomiarów w jedną stronę (np. niewyzerowana waga); powtarzanie pomiaru go nie usuwa.' }
  - { front: 'Błąd paralaksy', back: 'Błędny odczyt skali wynikający z patrzenia na wskazówkę lub menisk pod kątem zamiast na wprost.' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Który zapis wyniku pomiaru jest poprawny pod względem spójnego zaokrąglenia?'
    options:
      - text: '$(4{,}7 \pm 0{,}2)\ \text{m}$'
        correct: true
      - text: '$(4{,}734 \pm 0{,}2)\ \text{m}$'
        feedback: 'Niepewność jest rzędu części dziesiątych ($0{,}2$), więc cyfry setnych i tysięcznych nie mają sensu fizycznego.'
      - text: '$(4{,}7 \pm 0{,}02)\ \text{m}$'
        feedback: 'Skoro niepewność wynosi $0{,}02\ \text{m}$, wynik główny też trzeba podać do części setnych, np. $4{,}70\ \text{m}$.'
      - text: '$(4{,}73 \pm 0{,}234)\ \text{m}$'
        feedback: 'Niepewności nie podaje się z trzema cyframi znaczącymi i innym rzędem niż wynik główny.'
  - question: 'Waga elektroniczna przed położeniem odważnika cały czas pokazuje $5\ \text{g}$, choć nic na niej nie stoi. Z jakiego rodzaju błędem mamy do czynienia, jeśli tego nie zauważymy i wykonamy 10 pomiarów?'
    options:
      - text: 'Z błędem systematycznym – każdy pomiar będzie zawyżony o $5\ \text{g}$, a uśrednienie tego nie usunie.'
        correct: true
      - text: 'Z rozrzutem losowym – po 10 pomiarach błąd sam się zniesie.'
        feedback: 'Wszystkie wyniki są przesunięte w tę samą stronę, więc średnia też będzie zawyżona o $5\ \text{g}$.'
      - text: 'Z błędem paralaksy.'
        feedback: 'Błąd paralaksy dotyczy odczytu skali analogowej pod kątem, a nie przesunięcia zera wagi.'
      - text: 'To nie jest żaden błąd, bo waga ma wyświetlacz cyfrowy.'
        feedback: 'Przyrządy cyfrowe również ulegają błędom systematycznym, gdy nie są wyzerowane (wytarowane).'
  - question: 'W serii pomiarów długości otrzymano wyniki: $12{,}1\ \text{cm}$, $12{,}4\ \text{cm}$, $12{,}2\ \text{cm}$, $12{,}5\ \text{cm}$. Ile wynosi niepewność oszacowana jako połowa rozstępu?'
    options:
      - text: '$0{,}2\ \text{cm}$'
        correct: true
      - text: '$0{,}4\ \text{cm}$'
        feedback: '$0{,}4\ \text{cm}$ to cały rozstęp ($12{,}5 - 12{,}1$). Pamiętaj o podzieleniu przez $2$!'
      - text: '$0{,}1\ \text{cm}$'
        feedback: 'Rozstęp wynosi $0{,}4\ \text{cm}$ ($12{,}5\ \text{cm} - 12{,}1\ \text{cm}$), więc jego połowa to $0{,}2\ \text{cm}$.'
      - text: '$12{,}3\ \text{cm}$'
        feedback: '$12{,}3\ \text{cm}$ to wartość średnia, a nie niepewność.'
  - question: 'Zespół zmierzył czas 20 pełnych drgań wahadła ręcznym stoperem i uzyskał $t_{20} = (32{,}4 \pm 0{,}2)\ \text{s}$. Ile wynosi okres jednego drgania wraz z niepewnością?'
    options:
      - text: '$(1{,}62 \pm 0{,}01)\ \text{s}$'
        correct: true
      - text: '$(1{,}6 \pm 0{,}2)\ \text{s}$'
        feedback: 'Dzieląc czas przez $20$, dzielimy przez $20$ również niepewność: $\frac{0{,}2\ \text{s}}{20} = 0{,}01\ \text{s}$.'
      - text: '$(1{,}62 \pm 0{,}2)\ \text{s}$'
        feedback: 'Niepewność także ulega dwudziestokrotnemu zmniejszeniu – właśnie dlatego mierzy się wiele drgań naraz!'
      - text: '$(0{,}62 \pm 0{,}01)\ \text{s}$'
        feedback: 'Sprawdź dzielenie: $32{,}4\ \text{s} : 20 = 1{,}62\ \text{s}$.'
  - question: 'Zespół A otrzymał wynik $(4{,}2 \pm 0{,}3)\ \text{J}$, a zespół B uzyskał $(4{,}8 \pm 0{,}2)\ \text{J}$. Czy te wyniki są zgodne w granicach niepewności?'
    options:
      - text: 'Nie, ponieważ przedział A to $3{,}9\text{–}4{,}5\ \text{J}$, a przedział B to $4{,}6\text{–}5{,}0\ \text{J}$ – nie nakładają się.'
        correct: true
      - text: 'Tak, bo różnica średnich jest mniejsza niż $1\ \text{J}$.'
        feedback: 'O zgodności decyduje nakładanie się przedziałów niepewności, a nie dowolny próg typu $1\ \text{J}$.'
      - text: 'Tak, ponieważ oba wyniki wyrażono w tej samej jednostce.'
        feedback: 'Wspólna jednostka jest warunkiem porównywania, ale przedziały muszą mieć część wspólną.'
      - text: 'Nie da się tego ocenić bez wykonania trzeciego pomiaru.'
        feedback: 'Zgodność dwóch wyników można od razu rozstrzygnąć, sprawdzając, czy ich przedziały się pokrywają.'
```

## Podsumowanie

- Każdy pomiar ma swoją **niepewność pomiarową** $\Delta x$, dlatego uczciwy wynik podajemy jako przedział $(\bar{x} \pm \Delta x)$.
- **Rozrzut losowy** zmniejszamy przez powtarzanie pomiarów i uśrednianie; **błąd systematyczny** wymaga znalezienia usterki w przyrządzie lub metodzie.
- W serii pomiarów prostym oszacowaniem niepewności jest **połowa rozstępu**: $\Delta x = \frac{x_{\max} - x_{\min}}{2}$, a w pojedynczym pomiarze – działka elementarna (lub czas reakcji przy ręcznym stoperze).
- Niepewność zaokrąglamy zwykle do jednej cyfry znaczącej w górę, a wynik główny do **tego samego rzędu dziesiętnego**.
- Dwa wyniki są **zgodne w granicach niepewności**, gdy ich przedziały niepewności nakładają się na siebie.
