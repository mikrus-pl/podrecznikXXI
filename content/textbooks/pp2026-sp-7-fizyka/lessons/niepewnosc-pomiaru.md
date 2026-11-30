---
title: Każdy pomiar jest trochę niedokładny
requirements: ["1.2", "1.5"]
minutes: 45
status: szkic
goals:
  - wymienisz źródła niedokładności pomiarów,
  - obliczysz średnią z serii pomiarów,
  - oszacujesz rozrzut wyników i niepewność pomiaru,
  - poznasz sposoby, żeby mierzyć dokładniej.
keywords: [niepewność pomiaru, seria pomiarów, średnia, rozrzut, czas reakcji, źródła niedokładności]
---

## Pięć stoperów, pięć wyników

Pięć osób mierzy stoperami w telefonach okres tego samego wahadła. Każda włącza stoper, gdy ciężarek jest po prawej stronie, i wyłącza, gdy tam wraca. Oto wyniki:

| osoba | Ola | Kuba | Zosia | Tymek | Maja |
|---|---|---|---|---|---|
| okres $T$ | 1,93 s | 2,08 s | 2,01 s | 1,97 s | 2,11 s |

Wahadło jest jedno, więc okres też jest jeden. Kto ma rację? Czy ktoś się pomylił?

Nikt nie zrobił błędu. **Każdy pomiar jest trochę niedokładny** – i to normalne. Dziś zobaczysz, skąd się to bierze i co z tym zrobić.

## Skąd biorą się niedokładności?

```steps
title: Źródła niedokładności pomiarów
steps:
  - icon: 🖐️
    text: '**Refleks.** Palec naciska przycisk stopera trochę za późno albo trochę za wcześnie. Za każdym razem o inny ułamek sekundy.'
  - icon: 📏
    text: '**Przyrząd.** Nie odczytasz wyniku dokładniej niż działka elementarna. Na linijce z działką 1 mm nie zmierzysz dziesiątych części milimetra.'
  - icon: 👁️
    text: '**Odczyt.** Oko patrzy z ukosa (błąd paralaksy), wskazówka jest między kreskami, a wyświetlacz zmienia się zbyt szybko.'
  - icon: 🌬️
    text: '**Warunki.** Przeciąg porusza wahadłem, słońce ogrzewa termometr, ktoś trącił stół.'
  - icon: 🎯
    text: '**Samo zjawisko.** Kroki są różnej długości, a kartka za każdym razem spada inaczej.'
  - title: Wniosek
    text: Dokładnego wyniku nie poznamy nigdy. Możemy jednak **zmniejszyć** niedokładność i **oszacować**, jak duża jest.
done: Co z tym zrobić?
```

## Seria pomiarów

Jeden pomiar to za mało – może być za duży albo za mały. Dlatego wykonujemy **serię pomiarów**, czyli mierzymy wiele razy to samo.

W laboratorium poniżej każda kulka to **jeden wynik** pomiaru okresu wahadła stoperem. Kulki spadają na oś czasu i układają się w słupki. Wahadło ma okres 2,00 s – tę wartość znamy, bo to model komputerowy. W prawdziwym doświadczeniu nikt jej nie zna.

```scene
model: fizyka/rozrzut
title: Seria pomiarów okresu wahadła
caption: Zmieniaj liczbę pomiarów i refleks osoby mierzącej. Sprawdź, co daje pomiar 10 wahnięć naraz.
height: 480
controls:
  - { id: pomiary, label: Liczba pomiarów, type: slider, min: 1, max: 60, step: 1, value: 5 }
  - { id: reakcja, label: Niedokładność refleksu, type: slider, min: 0.02, max: 0.2, step: 0.01, value: 0.08, unit: s }
  - { id: dziesiec, label: Mierzę 10 wahnięć i dzielę przez 10, type: toggle, value: false }
  - { id: srednia, label: Pokaż średnią, type: toggle, value: true }
steps:
  - title: Jeden pomiar
    text: Wahadło sekundowe ma okres **2,00 s**. Ktoś mierzy okres stoperem w telefonie. Wynik to jedna kulka na osi czasu.
    focus: wahadlo
    state: { pomiary: 1, reakcja: 0.08, dziesiec: false, srednia: false }
  - title: Pięć pomiarów
    text: Pięć osób, pięć wyników – każdy trochę inny. Żaden nie jest dokładnie równy 2,00 s.
    focus: wyniki
    state: { pomiary: 5 }
  - title: Trzydzieści pomiarów
    text: 'Gdy wyników jest dużo, widać regułę: najwięcej kulek leży **blisko** prawdziwej wartości, a im dalej od niej, tym mniej. Kulki **zielone** są blisko 2,00 s, **różowe** – daleko.'
    focus: wyniki
    state: { pomiary: 30 }
  - title: Średnia
    text: '**Średnia** to suma wszystkich wyników podzielona przez ich liczbę. Średnia jest zwykle bliżej prawdziwej wartości niż większość pojedynczych pomiarów.'
    focus: srednia
    state: { srednia: true }
  - title: Rozrzut
    text: 'Różowa klamra pokazuje **rozrzut** – od najkrótszego do najdłuższego wyniku. Im większy rozrzut, tym mniej pewny jest pomiar.'
    focus: rozrzut
  - title: Lepszy refleks
    text: 'Osoba z lepszym refleksem myli się mniej. Kulki układają się ciaśniej, a rozrzut maleje.'
    focus: wyniki
    state: { reakcja: 0.04 }
  - title: Sprytny sposób
    text: 'Zamiast jednego wahnięcia mierzymy **10 wahnięć** i dzielimy czas przez 10. Pomyłka palca jest taka sama, ale rozkłada się na 10 okresów. Rozrzut maleje **10 razy**!'
    focus: wyniki
    state: { reakcja: 0.08, dziesiec: true }
  - title: Prawdziwa wartość
    text: 'Niebieska przerywana linia to prawdziwy okres: 2,00 s. W modelu ją znamy. W prawdziwym badaniu jej nie znamy – najlepsze, co mamy, to **średnia** z wielu dobrych pomiarów.'
    focus: wartosc
parts:
  - id: wahadlo
    name: Wahadło sekundowe
    text: 'Wahadło o długości około 99 cm. Jego okres to 2,00 s – jedno wychylenie w jedną stronę trwa sekundę.'
  - id: wyniki
    name: Wyniki pomiarów
    text: Każda kulka to jeden wynik. Kulki o tym samym wyniku (z dokładnością do 0,02 s) układają się w słupek.
  - id: os
    name: Oś czasu
    text: Pokazuje wyniki od 1,60 s do 2,40 s. Najmniejsza kreska to 0,01 s – tyle pokazuje stoper.
  - id: srednia
    name: Średnia
    text: 'Suma wszystkich wyników podzielona przez ich liczbę. Odczyt nad znacznikiem zmienia się, gdy dodajesz pomiary.'
  - id: wartosc
    name: Prawdziwa wartość
    text: Okres, jaki ma wahadło (2,00 s). W prawdziwym doświadczeniu tej wartości nie znamy.
  - id: rozrzut
    name: Rozrzut wyników
    text: Odległość od najmniejszego do największego wyniku. Pokazuje, jak bardzo wyniki różnią się od siebie.
```

```callout
kind: uwaga
title: Co jest uproszczone w modelu?
text: 'Model losuje pomyłki palca tak, jak zdarzają się w prawdziwych pomiarach: małe pomyłki są częste, duże – rzadkie. Nie ma w nim pomyłek, które zawsze przesuwają wynik w tę samą stronę (np. stoper, który się spieszy). Takie pomyłki są groźniejsze, bo średnia ich nie usuwa.'
```

## Liczymy średnią

Wróćmy do pięciu stoperów:

```derivation
title: 'Przykład – średnia i niepewność z pięciu pomiarów'
intro: 'Pięć osób zmierzyło okres tego samego wahadła: $1{,}93\ \text{s}$; $2{,}08\ \text{s}$; $2{,}01\ \text{s}$; $1{,}97\ \text{s}$; $2{,}11\ \text{s}$.'
steps:
  - label: 'Krok 1 – Suma wszystkich wyników'
    eq: '1{,}93\ \text{s} + 2{,}08\ \text{s} + 2{,}01\ \text{s} + 1{,}97\ \text{s} + 2{,}11\ \text{s} = 10{,}10\ \text{s}'
    op: 'Dzielimy sumę przez liczbę pomiarów ($5$)'
    why: 'Średnia łączy wszystkie pięć pomiarów w jeden wynik – przypadkowe pomyłki w górę i w dół częściowo się znoszą.'
  - label: 'Krok 2 – Średnia z serii pomiarów'
    eq: 'T = 10{,}10\ \text{s} : 5 = 2{,}02\ \text{s}'
    op: 'Obliczamy rozrzut (największy wynik minus najmniejszy)'
    why: 'Rozrzut pokazuje, jak bardzo wyniki różnią się między sobą.'
  - label: 'Krok 3 – Rozrzut wyników'
    text: 'Największy wynik to $2{,}11\ \text{s}$, a najmniejszy to $1{,}93\ \text{s}$.'
    eq: '2{,}11\ \text{s} - 1{,}93\ \text{s} = 0{,}18\ \text{s}'
    op: 'Dzielimy rozrzut przez $2$'
    why: 'Połowa rozrzutu mówi, o ile mniej więcej może się mylić nasza średnia – to **niepewność pomiaru**.'
  - label: 'Krok 4 – Niepewność pomiaru'
    eq: '0{,}18\ \text{s} : 2 = 0{,}09\ \text{s}'
    op: 'Zapisujemy średnią razem z niepewnością'
    why: 'W fizyce podajemy wynik wraz z przedziałem niepewności za pomocą znaku $\pm$.'
  - label: 'Krok 5 – Zapis wyniku'
    eq: 'T = (2{,}02 \pm 0{,}09)\ \text{s}'
result: 'Czytamy: „dwie i dwie setne sekundy, plus minus dziewięć setnych”. Prawdziwy okres leży najpewniej między **$1{,}93\ \text{s}$** a **$2{,}11\ \text{s}$**.'
```

```callout
kind: zapamietaj
title: Wynik serii pomiarów
text: 'Wynik serii pomiarów to **średnia**. Niepewność możesz oszacować jako **połowę różnicy** między największym a najmniejszym wynikiem. Niepewność nigdy nie jest mniejsza niż działka elementarna przyrządu.'
```

## Jak mierzyć dokładniej?

| sposób | dlaczego pomaga |
|---|---|
| mierz **wiele razy** i licz średnią | przypadkowe pomyłki w górę i w dół częściowo się znoszą |
| mierz **wiele okresów** naraz (10 wahnięć, 100 kropli) | pomyłka rozkłada się na wiele sztuk |
| wybierz przyrząd z **mniejszą działką** | możesz odczytać wynik dokładniej |
| patrz **na wprost** podziałki | unikasz błędu paralaksy |
| zadbaj o **stałe warunki** | zamknięte okno, stabilny stół |

```reveal
title: Zadanie – kto zmierzył dokładniej?
prompt: 'Ola zmierzyła czas 1 wahnięcia: 2,1 s. Kuba zmierzył czas 10 wahnięć: 20,3 s. Oboje mylą się palcem o mniej więcej 0,1 s. Jaki okres wyszedł Kubie i czyj wynik jest dokładniejszy?'
hint: Kuba musi podzielić swój czas przez 10. Co dzieje się wtedy z pomyłką 0,1 s?
steps:
  - label: 'Krok 1 – Okres wahadła z pomiaru Kuby'
    text: 'Kuba zmierzył czas $10$ wahnięć ($20{,}3\ \text{s}$), więc dzielimy ten czas przez $10$.'
    eq: 'T = 20{,}3\ \text{s} : 10 = 2{,}03\ \text{s}'
    op: 'Dzielimy przez $10$ także pomyłkę refleksu ($0{,}1\ \text{s}$)'
    why: 'Kuba nacisnął stoper tylko na początku i końcu całej dziesiątki wahnięć, więc pomyłka palca rozkłada się równo na $10$ okresów.'
  - label: 'Krok 2 – Niepewność jednego okresu u Kuby'
    eq: '0{,}1\ \text{s} : 10 = 0{,}01\ \text{s}'
    note: 'U Oli (pomiar jednego wahnięcia) niepewność to całe $0{,}1\ \text{s}$ – aż $10$ razy więcej.'
result: 'Kubie wyszedł okres **$T = 2{,}03\ \text{s}$** z niepewnością ok. **$0{,}01\ \text{s}$**. **Dokładniejszy jest wynik Kuby.**'
```

## Doświadczenie do domu: zmierz swój refleks

Potrzebujesz: linijki 30 cm i drugiej osoby.

1. Druga osoba trzyma linijkę pionowo za koniec z liczbą 30. Ty trzymasz palce otwarte przy kresce 0, ale nie dotykasz linijki.
2. Druga osoba puszcza linijkę bez ostrzeżenia. Łapiesz ją jak najszybciej.
3. Odczytaj, przy której kresce złapały ją palce. Im mniejsza liczba, tym lepszy refleks.
4. Powtórz 10 razy, policz średnią i oszacuj niepewność.

Linijka spada tak samo jak kulki na lekcji o hipotezie, więc z drogi spadania można obliczyć czas:

| droga spadania | 5 cm | 10 cm | 15 cm | 20 cm | 25 cm | 30 cm |
|---|---|---|---|---|---|---|
| czas reakcji | 0,10 s | 0,14 s | 0,17 s | 0,20 s | 0,23 s | 0,25 s |

```callout
kind: ciekawostka
title: Refleks a stoper
text: Czas reakcji większości osób to około 0,2 s. Na szczęście przy pomiarze stoperem spóźniasz się i przy włączaniu, i przy wyłączaniu, więc spóźnienia częściowo się znoszą. Zostaje tylko ich różnica – kilka setnych sekundy.
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Trzy pomiary długości ławki dały wyniki 152 cm, 150 cm i 151 cm. Jaka jest średnia?
    options:
      - text: 151 cm
        correct: true
      - text: 453 cm
        feedback: To suma. Trzeba ją jeszcze podzielić przez liczbę pomiarów (3).
      - text: 150 cm
    explanation: |
      Najpierw dodajemy wszystkie trzy wyniki:

      $$
      152\ \text{cm} + 150\ \text{cm} + 151\ \text{cm} = 453\ \text{cm}
      $$

      Następnie dzielimy sumę przez liczbę pomiarów ($3$):

      $$
      453\ \text{cm} : 3 = 151\ \text{cm}
      $$
  - question: Zaznacz wszystkie możliwe źródła niedokładności pomiaru czasu stoperem.
    multiple: true
    options:
      - text: czas reakcji osoby mierzącej
        correct: true
      - text: zbyt mała dokładność stopera
        correct: true
      - text: przeciąg, który rusza wahadłem
        correct: true
      - text: kolor stopera
        feedback: Kolor nie ma wpływu na pomiar.
  - question: Dlaczego mierzymy czas 10 wahnięć zamiast jednego?
    options:
      - text: bo pomyłka palca rozkłada się na 10 wahnięć
        correct: true
      - text: bo wahadło po 10 wahnięciach zwalnia
        feedback: Okres wahadła prawie się nie zmienia.
      - text: bo tak jest szybciej
  - question: 'Wyniki serii pomiarów: od 4,1 s do 4,5 s. Ile wynosi niepewność oszacowana z rozrzutu?'
    options:
      - text: 0,2 s
        correct: true
      - text: 0,4 s
        feedback: 0,4 s to cały rozrzut. Niepewność to połowa rozrzutu.
      - text: 4,3 s
        feedback: To byłaby środkowa wartość, a nie niepewność.
    explanation: |
      Najpierw obliczamy cały rozrzut wyników:

      $$
      4{,}5\ \text{s} - 4{,}1\ \text{s} = 0{,}4\ \text{s}
      $$

      Niepewność to połowa rozrzutu, więc dzielimy przez $2$:

      $$
      0{,}4\ \text{s} : 2 = 0{,}2\ \text{s}
      $$
```

## Podsumowanie

- Każdy pomiar jest obarczony **niepewnością**. Jej źródła to m.in. refleks, dokładność przyrządu, sposób odczytu i zmieniające się warunki.
- Wykonujemy **serię pomiarów** i liczymy **średnią** – jest bliżej prawdy niż pojedynczy wynik.
- **Rozrzut** wyników pokazuje, jak bardzo się różnią. Niepewność szacujemy jako połowę rozrzutu: $T = (2{,}02 \pm 0{,}09)\ \text{s}$.
- Mierząc wiele okresów (lub kropli, kartek) naraz, zmniejszamy niepewność.
