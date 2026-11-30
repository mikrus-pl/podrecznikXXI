---
title: 'Powtórka: dane, wykresy, średnia i mediana'
requirements: ["kl7-8.4.1", "kl7-8.4.2", "kl7-8.4.3", "kl7-8.4.4", "kl7-8.4.5"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie umiejętności z działu o analizie danych i wykresach przed sprawdzianem,'
  - 'utrwalisz czytanie wykresów drogi od czasu, inflacji oraz porównywania wynagrodzeń z kosztami życia,'
  - 'bezbłędnie obliczysz średnią arytmetyczną i medianę oraz ocenisz wpływ wartości skrajnych,'
  - 'rozpoznasz i uzasadnisz manipulacje wizualne na wykresach.'
keywords: [powtórka statystyki, wykres drogi, inflacja, średnia arytmetyczna, mediana, wartość skrajna, manipulacja na wykresach]
---

## Mapa działu – cztery filary krytycznej analizy danych

Przejrzyj cały rozdział przed sprawdzianem w jednej zbiorczej tabeli.

| filar | co musisz umieć | najczęstsza pułapka |
|---|---|---|
| **1. Wiarygodność i wykresy zmian w czasie** | Oceniać źródło (GUS, NBP, IMGW, Eurostat) i czytać wykresy drogi od czasu (postój, powrót, nachylenie = prędkość). | Mylenie odcinka opadającego z jazdą „z górki” (to powrót do punktu startu!) lub poziomego ze stałą prędkością (to postój!). |
| **2. Inflacja i płace** | Rozumieć inflację jako procentowy wzrost cen i porównywać ją ze wzrostem zarobków (siła nabywcza). | Przekonanie, że spadek inflacji z $12\%$ do $4\%$ oznacza tańsze zakupy – ceny wciąż rosną, tylko wolniej! |
| **3. Średnia kontra mediana** | Obliczać średnią oraz medianę (dla $n$ nieparzystego i parzystego) i dobierać lepszą miarę do sytuacji. | Zapominanie o **uporządkowaniu danych rosnąco** przed wyznaczeniem mediany! |
| **4. Uczciwe wykresy i manipulacje** | Dobierać typ wykresu i wykrywać uciętą oś Y, cherry-picking, piktogramy 2D oraz wykresy 3D. | Ocenianie wzrostu „na oko” po wysokości słupków bez spojrzenia na to, od jakiej liczby zaczyna się oś pionowa! |

```scene
model: matematyka/srednia-i-mediana
title: Średnia czy mediana? – przypomnij i sprawdź
caption: 'Najpierw pytanie, potem odpowiedź. Kropki to pensje w małej firmie, zielona – pensja prezesa (możesz ją przeciągać). Trójkąt to średnia, kreska – mediana.'
height: 460
params: { tryb: srednia, dane: firma, daleko: false, pokazSrednia: true }
controls:
  - { id: gosc, label: Pensja prezesa, type: slider, min: 0, max: 40000, step: 500, value: 30000, unit: zł }
  - { id: pokazMediane, label: Pokaż medianę, type: toggle, value: false }
steps:
  - title: 'Przypomnij: która miara?'
    text: 'Czworo pracowników zarabia po $5000\ \text{zł}$, prezes $30\,000\ \text{zł}$. Średnia to $10\,000\ \text{zł}$. Ile wynosi mediana i która miara lepiej opisuje typową pensję?'
    focus: srednia
    state: { zGosciem: true, gosc: 30000, pokazMediane: false }
  - title: Sprawdź
    text: 'Szereg rosnąco: środkowa, trzecia liczba to $5000\ \text{zł}$. Typową pensję lepiej opisuje **mediana**.'
    focus: szereg
    state: { zGosciem: true, gosc: 30000, pokazMediane: true }
  - title: 'Przypomnij: wartość skrajna'
    text: 'Prezes podnosi sobie pensję do $40\,000\ \text{zł}$. Co stanie się ze średnią, a co z medianą? Zastanów się, zanim przejdziesz dalej.'
    focus: odstajacy
    state: { zGosciem: true, gosc: 30000, pokazMediane: false }
  - title: Sprawdź
    text: 'Średnia rośnie do $\frac{60\,000}{5} = 12\,000\ \text{zł}$, a mediana stoi na $5000\ \text{zł}$ – jest odporna na wartości skrajne.'
    focus: mediana
    state: { zGosciem: true, gosc: 40000, pokazMediane: true }
parts:
  - id: goscie
    name: Pensje pracowników
    text: 'Jedna kropka = jedna osoba.'
  - id: odstajacy
    name: Pensja prezesa
    text: 'Wartość skrajna – przeciągnij ją po osi.'
  - id: srednia
    name: Średnia
    text: 'Suma podzielona przez liczbę danych – wrażliwa na wartości skrajne.'
  - id: mediana
    name: Mediana
    text: 'Środek szeregu uporządkowanego rosnąco – odporna na wartości skrajne.'
  - id: szereg
    name: Szereg uporządkowany
    text: 'Dane ustawione rosnąco. Wyróżniona liczba to mediana.'
```

## Fiszki pojęć i pułapek

```flashcards
title: 'Najważniejsze pojęcia z działu o danych i wykresach'
cards:
  - { front: 'Co oznacza poziomy odcinek na wykresie odległości od czasu?', back: 'Postój – czas upływa, ale odległość od punktu startu nie zmienia się.' }
  - { front: 'Co oznacza spadek inflacji z 10% do 3%?', back: 'Dezinflację: ceny nadal rosną, ale w wolniejszym tempie (nie spadają!).' }
  - { front: 'Jaki jest obowiązkowy pierwszy krok przy wyznaczaniu mediany?', back: 'Uporządkowanie wszystkich danych rosnąco (od najmniejszej do największej).' }
  - { front: 'Jak liczymy medianę, gdy liczba danych jest parzysta?', back: 'Jako średnią arytmetyczną dwóch liczb stojących w środku uporządkowanego zestawu.' }
  - { front: 'Która miara jest odporna na jedną skrajnie wysoką pensję w firmie?', back: 'Mediana – zmiana największej lub najmniejszej wartości nie zmienia mediany.' }
  - { front: 'Dlaczego powiększenie piktogramu 2 razy w szerokości i wysokości zniekształca dane?', back: 'Ponieważ jego pole rośnie aż 4 razy ($2 \cdot 2 = 4$), sugerując poczwórny wzrost zamiast podwójnego.' }
```

```scene
model: matematyka/punkty-procentowe
title: Inflacja – przypomnij i sprawdź
caption: 'Górny wykres to cena koszyka zakupów w kolejnych latach, dolny – inflacja w danym roku. Najpierw pytanie, potem odpowiedź.'
height: 460
params: { tryb: zmiany, start: 100, zmiany: '12;4', kolumny: 'rok 1;rok 2;rok 3;rok 4', tempo: true, nazwaTempa: inflacja }
controls:
  - { id: etap, label: Pokaż lata, type: slider, min: 0, max: 3, step: 1, value: 1 }
steps:
  - title: 'Przypomnij: czy koszyk potanieje?'
    text: 'Koszyk kosztował $100\ \text{zł}$, w pierwszym roku inflacja wyniosła $12\%$. W kolejnym roku inflacja spadła do $4\%$. Czy koszyk potaniał?'
    focus: tempo
    state: { zmiany: '12;4', etap: 1 }
  - title: Sprawdź
    text: 'Nie: $112 \cdot 1{,}04 = 116{,}48\ \text{zł}$. Spadło tempo wzrostu cen (inflacja), a poziom cen nadal rośnie.'
    focus: poziom
    state: { zmiany: '12;4', etap: 2 }
  - title: 'Przypomnij: kiedy ceny spadają?'
    text: 'Jaka musiałaby być inflacja w kolejnym roku, żeby koszyk naprawdę potaniał?'
    state: { zmiany: '12;4', etap: 2 }
  - title: Sprawdź
    text: 'Ujemna – to **deflacja**. Przy $-2\%$: $116{,}48 \cdot 0{,}98 \approx 114{,}15\ \text{zł}$.'
    focus: tempo
    state: { zmiany: '12;4;-2', etap: 3 }
parts:
  - id: poziom
    name: Poziom cen
    text: 'Cena tego samego koszyka w kolejnych latach.'
  - id: zmiana
    name: Zmiana ceny
    text: 'O ile złotych koszyk podrożał albo potaniał w danym roku.'
  - id: tempo
    name: Inflacja (tempo)
    text: 'Procentowy wzrost cen w danym roku.'
```

## Trening przed sprawdzianem

```match
title: 'Dopasuj pojęcie lub wykres do poprawnego wyjaśnienia'
pairs:
  - { left: 'Ujemna inflacja (np. −1%)', right: 'deflacja – przeciętny poziom cen spada' }
  - { left: 'Odcinek opadający na wykresie odległości od domu', right: 'powrót w kierunku domu' }
  - { left: 'Oś pionowa wykresu słupkowego zaczynająca się od 98', right: 'manipulacja skalą (ucięta oś Y)' }
  - { left: 'Średni rachunek miesięczny do zaplanowania rocznego budżetu', right: 'lepiej użyć średniej arytmetycznej' }
  - { left: 'Typowe zarobki w firmie z jednym bardzo wysokim wynagrodzeniem', right: 'lepiej użyć mediany' }
```

```order
task: 'Ułóż kroki krytycznej oceny wykresu znalezionego w internecie.'
items:
  - 'Sprawdź źródło danych (np. GUS, NBP, IMGW), autora oraz okres, którego dotyczą dane.'
  - 'Odczytaj tytuły i jednostki na obu osiach oraz sprawdź, czy oś pionowa słupków zaczyna się od zera.'
  - 'Porównaj wartości liczbowe z wrażeniem wizualnym (czy nie ma wyciętego okresu lub przeskalowanych piktogramów).'
  - 'Sformułuj rzeczowy wniosek poparty konkretnymi liczbami z wykresu.'
```

```reveal
title: 'Ćwiczenie 1 – wykres wycieczki rowerowej'
prompt: 'Rowerzysta wyjechał z domu o 9:00. O 10:00 był $18\ \text{km}$ od domu, o 10:30 nadal $18\ \text{km}$ od domu, o 12:00 był $42\ \text{km}$ od domu, a o 14:00 wrócił do domu ($0\ \text{km}$). a) Ile trwał postój? b) Na którym etapie (tam czy z powrotem) jechał ze średnią prędkością $21\ \text{km/h}$?'
hint: 'Oblicz średnią prędkość dla każdego odcinka jako iloraz pokonanej drogi i czasu jazdy.'
idea: 'Średnia prędkość to droga podzielona przez czas – ile kilometrów przypada na jedną godzinę jazdy. Na wykresie odległości od domu postój to pozioma kreska: czas płynie, a odległość się nie zmienia.'
parts:
  - label: 'a) postój'
    steps:
      - text: 'Od 10:00 do 10:30 odległość od domu wynosiła stale $18\ \text{km}$ – rowerzysta stał w miejscu.'
    final: '\text{postój} = 30\ \text{min} = 0{,}5\ \text{h}'
  - label: 'b) etap 1, 9:00–10:00'
    task: 'v_1 = \frac{18\ \text{km}}{1\ \text{h}}'
    idea: 'W ciągu $1\ \text{h}$ rowerzysta oddalił się od domu o $18\ \text{km}$.'
    final: 'v_1 = 18\ \text{km/h}'
  - label: 'b) etap 2, 10:30–12:00'
    task: 'v_2 = \frac{24\ \text{km}}{1{,}5\ \text{h}}'
    idea: 'Rowerzysta oddalił się z $18\ \text{km}$ na $42\ \text{km}$, czyli przejechał $42 - 18 = 24\ \text{km}$ w półtorej godziny.'
    final: 'v_2 = 16\ \text{km/h}'
  - label: 'b) powrót, 12:00–14:00'
    task: 'v_3 = \frac{42\ \text{km}}{2\ \text{h}}'
    idea: 'Rowerzysta wrócił z odległości $42\ \text{km}$ do domu, czyli przejechał $42\ \text{km}$ w ciągu $2\ \text{h}$.'
    final: 'v_3 = 21\ \text{km/h}'
result: '**Odpowiedź:** a) Postój trwał **$30$ minut**, b) z prędkością $21\ \text{km/h}$ rowerzysta jechał podczas **powrotu (12:00–14:00)**.'
```

```reveal
title: 'Ćwiczenie 2 – dwa lata inflacji'
prompt: 'Bilet na basen kosztował $20\ \text{zł}$ i drożał dokładnie w tempie inflacji: w pierwszym roku o $15\%$, a w drugim roku inflacja spadła do $10\%$. Ile kosztował bilet po dwóch latach?'
hint: 'Zwiększ najpierw $20\ \text{zł}$ o $15\%$, a potem podwyższoną cenę jeszcze o $10\%$.'
idea: 'Wzrost ceny o $15\%$ to mnożenie przez $1{,}15$ – cała cena ($100\%$) i jeszcze $15\%$. Drugi wzrost liczymy od ceny już podniesionej, więc mnożymy jeszcze raz – przez $1{,}10$.'
steps:
  - eq: '20\ \text{zł} \cdot 1{,}15 = 23\ \text{zł}'
    op: 'Mnożymy nową cenę przez $1{,}10$'
    why: 'Inflacja spadła, ale wciąż jest dodatnia – ceny dalej rosną, tylko wolniej. Liczymy ją od nowej ceny $23\ \text{zł}$, a nie od początkowych $20\ \text{zł}$.'
  - eq: '23\ \text{zł} \cdot 1{,}10 = 25{,}30\ \text{zł}'
final: '20\ \text{zł} \cdot 1{,}15 \cdot 1{,}10 = 25{,}30\ \text{zł}'
result: '**Odpowiedź:** Po dwóch latach bilet kosztował **$25{,}30\ \text{zł}$** (mimo spadku inflacji cena nadal rosła!).'
```

```reveal
title: 'Ćwiczenie 3 – średnia i mediana w sześcioosobowej pracowni'
prompt: 'W pracowni graficznej sześć osób zarabia miesięcznie (w złotych): $5200,\ 4600,\ 17\,000,\ 4800,\ 5400,\ 5000$. Oblicz średnią arytmetyczną oraz medianę wynagrodzeń. Która miara rzetelniej pokazuje zarobki typowego pracownika?'
hint: 'Uporządkuj najpierw wszystkie sześć liczb rosnąco i weź średnią dwóch środkowych.'
idea: 'Mediana to wartość środkowa uporządkowanych danych – połowa osób zarabia nie więcej, połowa nie mniej. Średnia to suma rozdzielona po równo na wszystkich – dlatego jedna bardzo duża wartość potrafi ją mocno podciągnąć.'
parts:
  - label: 'a) mediana'
    steps:
      - text: 'Porządkujemy dane rosnąco ($n = 6$):'
        eq: '4600, \quad 4800, \quad \mathbf{5000}, \quad \mathbf{5200}, \quad 5400, \quad 17\,000'
        op: 'Bierzemy średnią dwóch środkowych liczb ($5000$ i $5200$)'
        why: 'Liczba danych ($6$) jest parzysta, więc nie ma jednej środkowej – środek wypada między trzecią a czwartą liczbą. Bierzemy liczbę leżącą dokładnie w połowie między nimi.'
      - eq: '\text{Mediana} = \frac{5000 + 5200}{2} = 5100\ \text{zł}'
    final: '\text{Mediana} = 5100\ \text{zł}'
  - label: 'b) średnia arytmetyczna'
    steps:
      - eq: '\bar{x} = \frac{4600 + 4800 + 5000 + 5200 + 5400 + 17\,000}{6}'
        op: 'Sumujemy wynagrodzenia i dzielimy przez $6$'
        why: 'Średnia mówi, ile dostałaby każda osoba, gdyby całą sumę wypłat ($42\,000\ \text{zł}$) podzielić po równo między sześć osób.'
      - eq: '\bar{x} = \frac{42\,000}{6} = 7000\ \text{zł}'
    final: '\bar{x} = 7000\ \text{zł}'
result: '**Wniosek:** Zarobki typowego pracownika znacznie uczciwiej opisuje **mediana ($5100\ \text{zł}$)**, bo $5$ z $6$ osób zarabia między $4600$ a $5400\ \text{zł}$, a średnią ($7000\ \text{zł}$) mocno podniosła jedna wartość odstająca ($17\,000\ \text{zł}$).'
```

```reveal
title: 'Ćwiczenie 4 – wykrywanie manipulacji osią pionową'
prompt: 'Liczba użytkowników aplikacji wzrosła z $500$ tysięcy do $520$ tysięcy. Na wykresie reklamowym słupki zaczynają się na wysokości $495$ tysięcy. O ile procent naprawdę wzrosła liczba użytkowników, a ile razy wyższy jest drugi słupek na tym wykresie?'
hint: 'Policz realny procent wzrostu ($\frac{20}{500}$), a potem porównaj wysokości słupków ponad linią $495$: $500 - 495$ oraz $520 - 495$.'
idea: 'Procent wzrostu liczymy względem wartości początkowej: przyrost dzielimy przez to, co było na początku. Na wykresie z uciętą osią wysokość słupka nie pokazuje całej wartości, tylko nadwyżkę ponad początek osi.'
parts:
  - label: 'a) realny wzrost (w tysiącach)'
    steps:
      - eq: '\frac{520 - 500}{500} = \frac{20}{500}'
        op: 'Dzielimy licznik i mianownik przez $5$'
        why: 'Ułamek o mianowniku $100$ to od razu procent – „ile na sto”.'
      - eq: '\frac{20}{500} = \frac{4}{100} = 4\%'
    final: '\text{wzrost} = 4\%'
  - label: 'b) słupki na wykresie'
    steps:
      - text: 'Oś zaczyna się od $495$, więc widać tylko nadwyżkę ponad $495$:'
        eq: '500 - 495 = 5 \qquad \text{oraz} \qquad 520 - 495 = 25'
        op: 'Dzielimy wysokość drugiego słupka przez wysokość pierwszego'
        why: '„Ile razy wyższy” to pytanie o iloraz, a nie o różnicę.'
      - eq: '25 : 5 = 5'
    final: '\text{drugi słupek jest } 5 \text{ razy wyższy}'
result: '**Odpowiedź:** Liczba użytkowników wzrosła naprawdę o **$4\%$**, ale na zmanipulowanym wykresie słupek jest aż **$5$ razy wyższy**!'
```

## Sprawdź się

```quiz
title: 'Test powtórkowy z analizy danych i wykresów'
questions:
  - question: 'Ile wynosi mediana zestawu liczb: $9,\ 3,\ 15,\ 7,\ 3,\ 11,\ 21$?'
    options:
      - text: '$9$'
        correct: true
      - text: '$7$'
        feedback: 'Posortuj liczby rosnąco, pamiętając o obu trójkach: $3, 3, 7, \mathbf{9}, 11, 15, 21$!'
      - text: '$11$'
      - text: '$9{,}86$'
    explanation: 'Po uporządkowaniu rosnąco mamy $7$ liczb: $3, 3, 7, \mathbf{9}, 11, 15, 21$. Czwartą (środkową) liczbą jest $9$.'
  - question: 'Ile wynosi mediana czterech cen: $34\ \text{zł},\ 28\ \text{zł},\ 40\ \text{zł},\ 30\ \text{zł}$?'
    options:
      - text: '$32\ \text{zł}$'
        correct: true
      - text: '$34\ \text{zł}$'
        feedback: 'Uporządkuj najpierw rosnąco: $28, \mathbf{30}, \mathbf{34}, 40$. Mediana to średnia z $30$ i $34$!'
      - text: '$33\ \text{zł}$'
        feedback: '$33\ \text{zł}$ to średnia arytmetyczna wszystkich czterech cen ($\frac{132}{4} = 33$), a nie mediana!'
      - text: '$30\ \text{zł}$'
    explanation: |
      Porządkujemy ceny rosnąco: $28,\ \mathbf{30},\ \mathbf{34},\ 40$. Mediana to średnia dwóch środkowych liczb:

      $$
      \text{Mediana} = \frac{30 + 34}{2} = 32\ \text{zł}
      $$
  - question: 'Jeśli roczna inflacja spadła z $14\%$ do $6\%$, to ceny w sklepach:'
    options:
      - text: 'nadal rosną, ale ponad dwukrotnie wolniej niż rok wcześniej'
        correct: true
      - text: 'spadły o $8\%$'
        feedback: 'Dodatnia inflacja ($+6\%$) zawsze oznacza wzrost cen, nie ich spadek!'
      - text: 'zatrzymały się całkowicie'
      - text: 'spadły o $6\%$'
    explanation: 'Spadek dodatniej inflacji (dezinflacja) oznacza wolniejsze tempo wzrostu cen, a nie spadek cen.'
  - question: 'Która z poniższych sytuacji opisuje manipulację zwaną uciętą osią Y?'
    options:
      - text: 'Wykres słupkowy porównujący wyniki $82\%$ i $86\%$, na którym oś pionowa zaczyna się od $80\%$.'
        correct: true
      - text: 'Wykres słupkowy z osią od $0\%$ i podpisanymi wartościami.'
      - text: 'Zastosowanie mediany zamiast średniej do opisu cen mieszkań.'
      - text: 'Podanie źródła danych pod wykresem.'
    explanation: 'Przy osi od $80\%$ słupek $86\%$ ma wysokość $6$, a słupek $82\%$ tylko $2$ – wydaje się $3$ razy wyższy, choć różnica to zaledwie $4$ punkty procentowe!'
  - question: 'W pewnej klasie $5$ uczniów uzyskało z kartkówki wyniki: $6,\ 7,\ 8,\ 9,\ 10$ punktów. Jeśli uczeń z wynikiem $6$ dostałby $1$ punkt (zamiast $6$), to:'
    options:
      - text: 'średnia spadnie o $1$ punkt, a mediana nadal wyniesie $8$ punktów.'
        correct: true
      - text: 'zarówno średnia, jak i mediana spadną.'
        feedback: 'Sprawdź nowy ciąg: $1, 7, \mathbf{8}, 9, 10$ – środkowa liczba to wciąż $8$!'
      - text: 'mediana spadnie, a średnia pozostanie bez zmian.'
      - text: 'średnia spadnie o $5$ punktów.'
        feedback: 'Suma spadła o $5$ punktów, a po podzieleniu przez $5$ uczniów średnia spada o $5 : 5 = 1$ punkt!'
    explanation: |
      Nowy zestaw wyników po uporządkowaniu to $1,\ 7,\ \mathbf{8},\ 9,\ 10$, więc mediana nadal wynosi $8$.

      Porównujemy średnią przed zmianą i po zmianie:

      $$
      \bar{x}_1 = \frac{40}{5} = 8
      $$

      $$
      \bar{x}_2 = \frac{35}{5} = 7
      $$

      Średnia spada dokładnie o $1$ punkt.
  - question: 'Na wykresie odległości pociągu od stacji początkowej pierwszy odcinek wznosi się z $0$ do $90\ \text{km}$ w $1$ godzinę, a drugi z $90$ do $150\ \text{km}$ w $1$ godzinę. W której godzinie pociąg jechał szybciej?'
    options:
      - text: 'W pierwszej godzinie ($90\ \text{km/h}$ wobec $60\ \text{km/h}$ w drugiej godzinie).'
        correct: true
      - text: 'W drugiej godzinie, bo pociąg był dalej od stacji ($150\ \text{km}$).'
        feedback: 'W drugiej godzinie pociąg przejechał $150 - 90 = 60\ \text{km}$, czyli mniej niż $90\ \text{km}$ w pierwszej!'
      - text: 'W obu godzinach jechał tak samo szybko.'
      - text: 'W drugiej godzinie pociąg stał w miejscu.'
    explanation: 'Pierwszy odcinek ma większy przyrost drogi w $1\ \text{h}$ ($90\ \text{km/h}$ vs $60\ \text{km/h}$), więc jest bardziej stromy na wykresie.'
```

## Podsumowanie

- Czytaj wykresy uważnie: sprawdzaj **źródło**, **jednostki**, **początek osi pionowej** i **zakres czasu**.
- Pamiętaj różnicę między **poziomem cen** a **inflacją** (tempem wzrostu cen).
- Przed wyznaczeniem **mediany** zawsze sortuj liczby rosnąco – i pamiętaj, kiedy lepiej użyć mediany (dane ze skrajnymi wartościami), a kiedy średniej (budżet i łączna suma).
- Jeśli wszystkie zadania poszły sprawnie, przejdź do sprawdzianu końcowego tego rozdziału!
