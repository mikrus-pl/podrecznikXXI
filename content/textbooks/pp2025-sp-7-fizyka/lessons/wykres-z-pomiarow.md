---
title: "Rysujemy wykres z pomiarów"
requirements: ["I.1", "I.8"]
minutes: 45
status: szkic
goals:
  - 'przypiszesz zmienną niezależną do osi poziomej, a zmienną zależną do osi pionowej,'
  - 'dobierzesz równą skalę na obu osiach i poprawnie je podpiszesz z jednostkami,'
  - 'naniesiesz punkty pomiarowe z tabeli na układ osi,'
  - 'wyjaśnisz, dlaczego przez punkty pomiarowe prowadzimy gładką krzywą lub prostą trendu zamiast łamanej.'
keywords: [wykres, oś pozioma, oś pionowa, skala, punkt pomiarowy, linia trendu, niepewność pomiaru]
---

## Jeden obraz zamiast dwudziestu liczb

Popatrz na tabelę z wynikami badania sprężyny. Ola zawieszała na sprężynie coraz większe odważniki i za każdym razem mierzyła linijką, o ile centymetrów sprężyna się wydłużyła:

| masa odważnika $m$ [g] | wydłużenie sprężyny $x$ [cm] |
|---|---|
| 0 | 0,0 |
| 50 | 2,1 |
| 100 | 3,9 |
| 150 | 6,1 |
| 200 | 8,0 |

W tabeli widać, że gdy masa rośnie, wydłużenie też rośnie. Ale czy rośnie **równomiernie** (w takim samym tempie), czy coraz wolniej jak przy stygnięciu herbaty? Żeby to sprawdzić w samej tabeli, trzeba w głowie liczyć kolejne różnice.

Gdy jednak przeniesiesz te pięć wierszy na **wykres**, odpowiedź rzuca się w oczy w ułamku sekundy: punkty układają się niemal idealnie wzdłuż **linii prostej**! Wykres zamienia kolumny liczb w kształt, który nasz wzrok rozumie natychmiast.

## Co trafia na którą oś?

Wykres przypomina mapę na kartce w kratkę. Zamiast kierunków świata mamy dwie prostopadłe linie ze strzałkami – **osie wykresu**:

- **Oś pozioma** (biegnie w prawo) należy do **zmiennej niezależnej** – czyli tego, co w doświadczeniu celowo zmieniasz albo ustalasz z góry (np. masa odważnika, długość wahadła, czas odczytu).
- **Oś pionowa** (biegnie w górę) należy do **zmiennej zależnej** – czyli wyniku pomiaru, który obserwujesz jako skutek tej zmiany (np. wydłużenie sprężyny, okres wahadła, temperatura herbaty).

Każdy wiersz tabeli to jedna **para liczb**. Na przykład wiersz `100 g` i `3,9 cm` mówi: idź na osi poziomej do liczby `100`, a potem pionowo w górę do wysokości `3,9` i postaw w tym miejscu znak.

```callout
kind: definicja
title: Co to jest wykres zależności?
text: 'Wykres to graficzny obraz związku między dwiema wielkościami fizycznymi. Na osi poziomej odkładamy zmienną niezależną, a na osi pionowej – zmienną zależną. Każda para wyników z tabeli staje się jednym punktem na kratce.'
```

## Od tabeli do wykresu w sześciu krokach

Zanim weźmiesz ołówek, zobacz, jak wiersze tabeli Oli zamieniają się w punkty.

```scene
model: fizyka/wykres-z-punktow
title: Od tabeli Oli do wykresu
caption: 'Naciskaj „Nanieś punkt” – każdy wiersz tabeli staje się krzyżykiem. Kliknij wiersz albo punkt, żeby zobaczyć parę liczb. Suwak rozrzutu udaje mniej staranny pomiar (zmienione liczby są żółte).'
height: 460
params: { dane: sprezyna, naniesione: 0, linia: brak, rozrzut: 0 }
controls:
  - { id: naniesione, label: Wiersze na wykresie, type: slider, min: 0, max: 5, step: 1, value: 0 }
  - id: linia
    label: Linia przez punkty
    type: choice
    options: [{ value: brak, label: bez linii }, { value: lamana, label: łamana }, { value: gladka, label: prosta trendu }, { value: obie, label: obie }]
  - { id: rozrzut, label: Rozrzut pomiarów, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Tabela i puste osie
    text: 'Po lewej tabela Oli, po prawej dwie prostopadłe osie ze strzałkami. Na razie wykres jest pusty.'
    state: { naniesione: 0, linia: brak, rozrzut: 0 }
  - title: Oś pozioma – to, co zmieniamy
    text: 'Ola sama wybierała odważniki, więc **masa** jest zmienną niezależną. Trafia na **oś poziomą**: 2 kratki = 50 g.'
    focus: os-pozioma
    state: { naniesione: 0, linia: brak, rozrzut: 0 }
  - title: Oś pionowa – to, co mierzymy
    text: '**Wydłużenie** sprężyny to wynik pomiaru – zmienna zależna. Trafia na **oś pionową**: 2 kratki = 2 cm.'
    focus: os-pionowa
  - title: Wiersz = punkt
    text: 'Patrz, jak powstają punkty: najpierw idziemy po osi poziomej do masy, potem pionowo w górę do wydłużenia i stawiamy krzyżyk. Trzeci wiersz: **100 g i 3,9 cm**.'
    state: { naniesione: 3, linia: brak, rozrzut: 0, wybor: 2 }
  - title: Wszystkie pomiary
    text: 'Pięć wierszy – pięć krzyżyków. Już widać, że układają się prawie wzdłuż jednej prostej.'
    state: { naniesione: 5, linia: brak, rozrzut: 0 }
  - title: Łamana się zacina
    text: 'Połączmy punkty od krzyżyka do krzyżyka. Wychodzi lekko ząbkowana linia – jakby sprężyna raz była sztywniejsza, a raz bardziej miękka. To nieprawda: ząbki to tylko **niepewność** pomiaru.'
    state: { naniesione: 5, linia: lamana, rozrzut: 0 }
  - title: Prosta trendu
    text: 'Zamiast łamanej prowadzimy **jedną prostą** jak najbliżej wszystkich punktów. Część krzyżyków jest trochę nad nią, część trochę pod nią – i tak ma być.'
    state: { naniesione: 5, linia: gladka, rozrzut: 0 }
  - title: Gorsze pomiary
    text: 'Przesuń suwak rozrzutu. Łamana skacze coraz mocniej, a prosta trendu przesuwa się tylko trochę. Prosta pokazuje **regułę**, łamana – przypadkowe drgnięcia ręki.'
    state: { naniesione: 5, linia: obie, rozrzut: 2 }
parts:
  - id: naglowek
    name: Nagłówek tabeli
    text: 'Nazwy wielkości z jednostkami: `masa m [g]`, `wydłużenie x [cm]`. Te same podpisy trafiają na osie wykresu.'
  - id: os-pozioma
    name: Oś pozioma
    text: 'Zmienna niezależna – masa odważnika. Podpis z jednostką, równa skala: 2 kratki = 50 g.'
  - id: os-pionowa
    name: Oś pionowa
    text: 'Zmienna zależna – wydłużenie sprężyny. Podpis z jednostką, równa skala: 2 kratki = 2 cm.'
  - id: punkt
    name: Punkty pomiarowe
    text: 'Każdy krzyżyk to jeden wiersz tabeli – para liczb (masa, wydłużenie). Kliknij krzyżyk, a w tabeli podświetli się jego wiersz.'
  - id: linia
    name: Linia przez punkty
    text: 'Łamana łączy krzyżyki po kolei. Prosta trendu biegnie jak najbliżej wszystkich naraz – pokazuje regułę, a nie przypadkowe odchylenia.'
```

```steps
title: Jak narysować wykres z tabeli pomiarów?
steps:
  - icon: 📐
    title: 1. Narysuj dwie prostopadłe osie
    text: 'Użyj ołówka i linijki na kartce w kratkę. Narysuj oś poziomą ze strzałką w prawo i oś pionową ze strzałką w górę. Zostaw sobie na wykres sporo miejsca – mały wykres ściśnięty w rogu strony jest nieczytelny.'
  - icon: 🏷️
    title: 2. Podpisz obie osie wraz z jednostkami
    text: 'Przy końcach osi zapisz nazwy (lub symbole) wielkości i jednostki w nawiasach kwadratowych, np. `masa m [g]` na osi poziomej i `wydłużenie x [cm]` na osi pionowej. Wykres bez podpisów osi jest jak mapa bez nazw miast.'
  - icon: 📏
    title: 3. Dobierz równą skalę na każdej osi
    text: 'Zdecyduj, jakiej wartości odpowiada jedna lub dwie kratki, i trzymaj się tego wyboru na całej długości osi! Na przykład na osi poziomej 2 kratki = 50 g (`0, 50, 100, 150, 200`), a na pionowej 2 kratki = 2 cm (`0, 2, 4, 6, 8`).'
  - icon: ✖️
    title: 4. Nanieś punkty pomiarowe
    text: 'Każdy wiersz tabeli zaznacz wyraźnym, małym krzyżykiem `×` albo kropką w kółeczku dokładnie na przecięciu wartości z obu osi. Krzyżyk jest świetny, bo jego środek precyzyjnie wskazuje położenie punktu.'
  - icon: 〰️
    title: 5. Poprowadź gładką linię trendu
    text: 'Popatrz z daleka na wszystkie punkty. Jeśli układają się wzdłuż prostej – przyłóż linijkę tak, by prosta biegła jak najbliżej wszystkich punktów. Jeśli tworzą łuk – narysuj jedną płynną, gładką krzywą. **Nie łącz punktów łamaną od krzyżyka do krzyżyka!**'
  - icon: 📝
    title: 6. Dodaj tytuł wykresu
    text: 'Nad wykresem napisz krótki tytuł, np. „Zależność wydłużenia sprężyny od masy odważnika”. Ktoś, kto zajrzy do zeszytu za miesiąc, od razu zrozumie, co przedstawia rysunek.'
done: Gotowe do rysowania!
```

## Równa skala – najczęstsza pułapka

```scene
model: fizyka/wykres-z-punktow
title: Równa i zepsuta skala
caption: 'Te same pięć pomiarów herbaty (po 0, 2, 4, 10 i 20 minutach). Przełącz skalę osi czasu i patrz, co dzieje się z kształtem wykresu.'
height: 440
params: { dane: nierowna, naniesione: 5, linia: gladka, skala: rowna }
controls:
  - id: skala
    label: Skala osi czasu
    type: choice
    options: [{ value: rowna, label: równa }, { value: zepsuta, label: zepsuta }]
  - id: linia
    label: Linia przez punkty
    type: choice
    options: [{ value: brak, label: bez linii }, { value: lamana, label: łamana }, { value: gladka, label: gładka }]
steps:
  - title: Równa skala
    text: 'Na osi czasu **1 kratka = 1 minuta** na całej długości. Herbata stygnie szybko na początku, a potem coraz wolniej – krzywa łagodnieje.'
    focus: skala
    state: { skala: rowna, linia: gladka }
  - title: Liczby z tabeli co 2 kratki
    text: 'Teraz ktoś wpisał pod osią co 2 kratki kolejne liczby z tabeli: 0, 2, 4, 10, 20. Punkty stoją w równych odstępach, choć pomiary nie były równo rozłożone w czasie.'
    focus: skala
    state: { skala: zepsuta, linia: gladka }
  - title: Krzywe lustro
    text: 'Pierwsze 2 kratki to 2 minuty, ostatnie 2 kratki – aż **10 minut**. Wykres się ścisnął i wygląda, jakby herbata stygła coraz **szybciej**. To fałsz – zrobiła to zepsuta skala.'
    state: { skala: zepsuta, linia: gladka }
  - title: Wracamy do równej skali
    text: 'Przy równej skali ten sam przyrost kratek zawsze oznacza ten sam przyrost czasu. Tylko wtedy kształt wykresu mówi prawdę o zjawisku.'
    state: { skala: rowna, linia: gladka }
parts:
  - id: skala
    name: Skala osi czasu
    text: 'Co oznaczają 2 kratki? Przy równej skali – zawsze 2 minuty. Przy zepsutej – raz 2, raz 6, raz 10 minut.'
  - id: os-pozioma
    name: Oś czasu
    text: 'Podpisy pod osią. Przy zepsutej skali są pomarańczowe – odstępy między liczbami nie są równe.'
  - id: linia
    name: Linia trendu
    text: 'Ta sama gładka krzywa przez te same punkty – zmienia się tylko jej kształt, bo zmienia się skala.'
```

Jednym z najczęstszych błędów na pierwszym wykresie jest wpisywanie na osi tylko liczb z tabeli w równych odstępach, nawet jeśli różnice między nimi są nierówne!

Wyobraź sobie, że ktoś zmierzył temperaturę po 0, 2, 4, 10 i 20 minutach, a na osi poziomej wpisał co dwie kratki kolejno: `0`, `2`, `4`, `10`, `20`. Wtedy pierwsze dwie kratki oznaczają 2 minuty, a ostatnie dwie kratki aż **10 minut**! Taki wykres zniekształca czas jak krzywe lustro – wolne stygnięcie wygląda na nim na błyskawiczne.

```callout
kind: zapamietaj
title: Złota zasada skali
text: 'Na jednej osi **taka sama liczba kratek musi zawsze oznaczać taki sam przyrost wartości**. Oś pozioma i oś pionowa mogą mieć różne skale (bo przedstawiają różne wielkości i różne jednostki), ale każda z nich z osobna musi być równomierna.'
```

Dobra skala ma też wygodne „okrągłe” liczby – najlepiej, gdy jedna albo dwie kratki odpowiadają liczbom typu `1`, `2`, `5`, `10`, `20`, `50`. Skali typu „1 kratka = 3,7 cm” unikamy jak ognia, bo trudno na niej dokładnie zaznaczyć jakikolwiek punkt.

```numberline
title: Ćwiczenie skali na osi czasu
task: 'Na osi poziomej główna kreska stoi co 1 minutę, a każdą minutę podzielono na 4 równe części (po 15 sekund). Zaznacz na osi chwilę 2 minuty i 15 sekund.'
min: 0
max: 5
subdivisions: 4
target: 2.25
```

## Dlaczego NIE łączymy punktów łamaną?

Wróćmy do sprężyny Oli. Spójrz uważnie na jej wyniki:

- dla 50 g wyszło `2,1 cm` (o 0,1 cm więcej niż `2,0`),
- dla 100 g wyszło `3,9 cm` (o 0,1 cm mniej niż `4,0`),
- dla 150 g wyszło `6,1 cm` (o 0,1 cm więcej niż `6,0`),
- dla 200 g wyszło `8,0 cm`.

Gdyby Ola połączyła te punkty linijką „od punktu do punktu”, powstałaby lekko ząbkowana łamana. Czy to znaczy, że sprężyna przy 100 g nagle zrobiła się sztywniejsza, a przy 150 g znów bardziej miękka? Oczywiście, że nie!

Pamiętasz z pierwszego rozdziału: **każdy pomiar ma niepewność**. Linijka ma działkę 1 mm, oko mogło spojrzeć odrobinę z ukosa, sprężyna delikatnie drgnęła. Dlatego prawdziwe punkty pomiarowe niemal zawsze lekko „tańczą” raz minimalnie nad idealną linią, raz minimalnie pod nią.

Gdy rysujemy **gładką prostą albo krzywą trendu**, szukamy prawdziwej reguły przyrody, a nie przypadkowych drgnięć ręki. Linia trendu wcale nie musi trafiać w środek każdego krzyżyka – ważne, żeby biegła blisko punktów, tak by mniej więcej tyle samo drobnych odchyleń było nad nią, co pod nią.

```callout
kind: uwaga
title: Co zrobić, gdy jeden punkt ucieka daleko od reszty?
text: 'Jeśli cztery punkty układają się w gładką linię, a piąty leży bardzo daleko obok, **nie wyginaj linii** specjalnie dla niego! Najpierw sprawdź, czy nie zaszła pomyłka w zapisie lub odczycie, a jeśli to możliwe – powtórz ten jeden pomiar.'
```

```callout
kind: ciekawostka
title: Czy łamana bywa czasem używana?
text: 'Na wykresach z pogody lub ekonomii (np. temperatura każdego kolejnego dnia miesiąca) czasem łączy się punkty odcinkami, bo między poniedziałkiem a wtorkiem pogoda może się zmienić skokowo, a odcinki pomagają oczom śledzić kolejność dni. W doświadczeniach fizycznych badamy jednak płynne zależności – dlatego wybieramy gładką prostą lub krzywą.'
```

## Poćwicz przed rysowaniem w zeszycie

```order
task: Ułóż etapy tworzenia wykresu z tabeli pomiarów w poprawnej kolejności.
items:
  - 'narysowanie osi poziomej i pionowej ołówkiem od linijki'
  - 'podpisanie osi nazwami wielkości fizycznych wraz z jednostkami'
  - 'dobranie wygodnej, równej skali na każdej osi'
  - 'naniesienie punktów pomiarowych z tabeli (krzyżyki)'
  - 'poprowadzenie gładkiej prostej lub krzywej trendu blisko punktów'
  - 'zapisanie krótkiego tytułu wykresu'
```

```reveal
title: Zadanie 1 – dobierz wygodną skalę
prompt: 'Chcesz narysować w zeszycie wykres stygnięcia herbaty przez 30 minut (od 0 min do 30 min). Na szerokość masz do dyspozycji 16 kratek. Jaką skalę na osi poziomej wybierzesz: 1 kratka = 1 min, 1 kratka = 2 min, czy 1 kratka = 10 min? Uzasadnij wybór.'
hint: 'Policz, ile kratek zajmie 30 minut w każdej z trzech propozycji. Wykres powinien zmieścić się w 16 kratkach, ale nie być maleńki.'
answer: 'Najlepsza jest skala **1 kratka = 2 min** (czyli 5 kratek = 10 min): wtedy 30 minut zajmuje dokładnie **15 kratek**, więc wykres mieści się w 16 kratkach i jest duży oraz czytelny. Przy 1 kratce = 1 min zabrakłoby miejsca (trzeba 30 kratek), a przy 1 kratce = 10 min cały wykres ścisnąłby się w zaledwie 3 kratkach!'
```

```reveal
title: Zadanie 2 – gdzie jest błąd na osiach?
prompt: 'Maja badała okres wahadła $T$ dla długości nici $l$ równych 25 cm, 50 cm, 75 cm i 100 cm. Na osi poziomej umieściła okres $T$, a na pionowej długość $l$. Ponadto nie napisała jednostek. Wskaż dwa błędy Mai.'
hint: 'Przypomnij sobie, co było zmienną niezależną w badaniu wahadła oraz jakie informacje muszą znaleźć się przy osiach.'
answer: 'Po pierwsze, Maja zamieniła osie: to **długość wahadła $l$** była zmienną niezależną (zmienianą celowo), więc powinna trafić na **oś poziomą**, a mierzony **okres $T$** – na **oś pionową**. Po drugie, brakuje **jednostek** przy opisach osi (`[cm]` oraz `[s]`).'
```

## Zadanie do zeszytu: narysuj wykres z lekcji 1

Otwórz tabelę stygnięcia herbaty z poprzedniej lekcji (kubek otwarty: 0 min – 88 °C; 4 min – 79 °C; 8 min – 72 °C; 12 min – 66 °C; 16 min – 61 °C). Na kartce w kratkę narysuj wykres zależności temperatury od czasu:

1. Na osi poziomej zaznacz `czas t [min]` (np. 2 kratki = 2 min).
2. Na osi pionowej zaznacz `temperatura T [°C]` (np. 1 kratka = 5 °C, od 0 do 95 °C).
3. Nanieś 5 krzyżyków i poprowadź przez nie jedną płynną, opadającą krzywą. Zauważ, czy jest to linia prosta, czy łagodny łuk!

## Sprawdź się

```quiz
title: Sprawdź się – rysowanie wykresu
questions:
  - question: Którą wielkość odkładamy zwykle na osi poziomej wykresu?
    options:
      - text: 'zmienną niezależną (to, co zmieniamy lub ustalamy z góry)'
        correct: true
      - text: 'zmienną zależną (wynik pomiaru)'
        feedback: Zmienna zależna trafia na oś pionową.
      - text: 'zawsze większą liczbę z tabeli'
        feedback: O wyborze osi nie decyduje wielkość liczb, tylko rola wielkości w doświadczeniu.
  - question: Czy oś pozioma i oś pionowa muszą mieć taką samą skalę?
    options:
      - text: 'nie – mogą mieć różne skale, ale na każdej osi z osobna skala musi być równa'
        correct: true
      - text: 'tak – na obu osiach 1 kratka musi oznaczać dokładnie 1'
        feedback: Czas w minutach i temperatura w stopniach Celsjusza to różne wielkości – rzadko pasuje do nich ta sama skala.
      - text: 'nie – na jednej osi odstępy też można zmieniać dowolnie'
        feedback: Nierówne odstępy na jednej osi fałszują kształt wykresu!
  - question: Dlaczego przez punkty pomiarowe z doświadczenia fizycznego prowadzimy gładką linię trendu zamiast łamanej od punktu do punktu?
    options:
      - text: 'bo pojedyncze pomiary mają niepewność, a linia trendu oddaje płynną zależność przyrody'
        correct: true
      - text: 'bo łamana zużywa za dużo grafitu w ołówku'
      - text: 'bo punkty pomiarowe w ogóle nie mają znaczenia'
        feedback: Punkty pomiarowe są bardzo ważne – to one wyznaczają położenie linii trendu!
  - question: 'Kuba zaznaczył na osi poziomej co 2 kratki liczby: 0, 5, 10, 20, 40. Jaki błąd popełnił?'
    options:
      - text: 'użył nierównej skali na jednej osi'
        correct: true
      - text: 'zaczął oś od zera'
        feedback: Zaczynanie osi od zera jest zazwyczaj świetnym pomysłem.
      - text: 'użył parzystych odstępów po 2 kratki'
    explanation: 'Pierwsze 2 kratki to przyrost o 5, a ostatnie 2 kratki to przyrost aż o 20 – skala na osi nie jest równa.'
  - question: Zaznacz wszystkie elementy, które powinien zawierać poprawny wykres z doświadczenia.
    multiple: true
    options:
      - text: 'podpisy obu osi z jednostkami'
        correct: true
      - text: 'równa skala na każdej z osi'
        correct: true
      - text: 'wyraźnie zaznaczone punkty pomiarowe'
        correct: true
      - text: 'gładka linia trendu (prosta lub krzywa)'
        correct: true
      - text: 'jednostki wpisane przy każdej pojedynczej liczbie na osi'
        feedback: Wystarczy jedna jednostka w podpisie osi – przy samych liczbach jej nie powtarzamy.
```

## Podsumowanie

- Na **osi poziomej** umieszczamy **zmienną niezależną**, a na **osi pionowej** – **zmienną zależną**.
- Każda oś musi mieć **podpis z jednostką** oraz **równą, wygodną skalę** na całej swojej długości.
- Każdy wiersz tabeli daje jeden **punkt pomiarowy** (krzyżyk `×`), wyznaczony przez parę liczb z obu osi.
- Ponieważ rzeczywiste pomiary są obarczone **niepewnością**, prowadzimy wzdłuż punktów **gładką prostą lub krzywą trendu**, a nie ząbkowaną łamaną.
- Dobry wykres jest duży, czytelny i opatrzony krótkim **tytułem**.
