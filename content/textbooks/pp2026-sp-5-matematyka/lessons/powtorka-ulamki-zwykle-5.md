---
title: 'Powtórka i sprawdzian: działania na ułamkach zwykłych'
requirements: ["kl4-6.1.19", "kl4-6.1.26", "kl4-6.1.27", "kl4-6.1.31"]
minutes: 45
status: szkic
goals:
  - uporządkujesz wszystkie zasady skracania, porównywania, czterech działań i potęgowania ułamków zwykłych,
  - sprawdzisz swoją pewność w próbnym sprawdzianie zamkniętym i otwartym,
  - rozpoznasz własne najczęstsze pułapki i dowiesz się, do której lekcji wrócić przed kartkówką lub sprawdzianem.
keywords: [powtórka, sprawdzian, ułamki zwykłe, działania na ułamkach, potęgi ułamków, wspólny mianownik]
---

## Mapa rozdziału

Przed Tobą cały rozdział „Ułamki zwykłe – wszystkie działania” zebrany w siedmiu zwięzłych krokach. Przeklikaj mapę i zaznacz w głowie te tematy, które masz już opanowane, oraz te, na które warto zwrócić szczególną uwagę!

```steps
title: Siedem filarów działań na ułamkach zwykłych
steps:
  - icon: 🍕
    text: '**Skracanie i rozszerzanie**: mnożenie lub dzielenie licznika i mianownika przez tę samą liczbę $\neq 0$ nie zmienia wartości ułamka. Dzieląc od razu przez $\text{NWD}$, dostajesz **ułamek nieskracalny**.'
  - icon: ⚖️
    text: '**Porównywanie i wspólny mianownik**: używamy $\text{NWW}$ mianowników albo sprytnych skrótów – porównania z **$\frac{1}{2}$**, sprawdzenia ile brakuje do **$1$** lub porównania całości.'
  - icon: ➕
    text: '**Dodawanie i odejmowanie**: najpierw ZAWSZE wspólny mianownik! Przy odejmowaniu liczb mieszanych pamiętamy o **pożyczaniu (rozmienianiu) całości**, np. $4\frac{2}{12} = 3\frac{14}{12}$.'
  - icon: 🟩
    text: '**Mnożenie**: licznik razy licznik, mianownik razy mianownik (model siatki prostokąta!). Zawsze **skracamy przed mnożeniem**, a liczby mieszane zamieniamy na niewłaściwe.'
  - icon: 🧃
    text: '**Odwrotność i dzielenie**: dzielenie przez ułamek to mnożenie przez **odwrotność dzielnika**. Odwracamy zawsze drugą liczbę i skracamy dopiero po zamianie na mnożenie!'
  - icon: 📐
    text: '**Ułamek liczby i potęgi**: ułamek danej liczby to mnożenie. W potęgach pilnujemy nawiasu ($\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, ale $\frac{2^2}{3} = \frac{4}{3}$), a dla ułamków właściwych kwadrat jest **mniejszy** niż sam ułamek!'
  - icon: 📏
    text: '**Zadania tekstowe i kolejność działań**: rysunek paskowy chroni przed pułapką „z reszty”, a w wyrażeniach liczymy po kolei: nawiasy, potęgi, mnożenie/dzielenie, dodawanie/odejmowanie.'
done: Gotowe do rozgrzewki!
```

Najważniejsza myśl całego rozdziału w jednym obrazie: ułamki dodajemy i porównujemy dopiero wtedy, gdy ich kawałki mają tę samą wielkość.

```scene
model: matematyka/wspolny-mianownik
title: 'Przypomnij sobie w obrazie: wspólny mianownik'
caption: Przejdź przewodnik, a potem ustaw własne ułamki. Dołożone cięcia dzielą oba prostokąty na równe kratki.
height: 460
params: { tryb: porownaj }
controls:
  - { id: l1, label: Pierwszy – licznik, type: slider, min: 0, max: 12, value: 1 }
  - { id: m1, label: Pierwszy – mianownik, type: slider, min: 1, max: 12, value: 2 }
  - { id: l2, label: Drugi – licznik, type: slider, min: 0, max: 12, value: 1 }
  - { id: m2, label: Drugi – mianownik, type: slider, min: 1, max: 12, value: 3 }
  - id: ciecia
    label: Cięcia
    type: choice
    value: 0
    options: [{ value: 0, label: własne }, { value: 1, label: najmniej kratek }, { value: 2, label: wszystkie }]
  - id: dzialanie
    label: Działanie
    type: choice
    value: dodaj
    options: [{ value: dodaj, label: dodaj }, { value: odejmij, label: odejmij }, { value: porownaj, label: porównaj }]
steps:
  - title: Różne kawałki
    text: 'Połówka i trzecia część mają różną wielkość. Tak jak są, nie da się ich policzyć razem.'
    state: { l1: 1, m1: 2, l2: 1, m2: 3, ciecia: 0, dzialanie: dodaj }
  - title: Równe kratki
    text: 'Po dołożeniu cięć oba prostokąty mają $\text{NWW}(2, 3) = 6$ kratek: $\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.'
    state: { l1: 1, m1: 2, l2: 1, m2: 3, ciecia: 1, dzialanie: dodaj }
  - title: Więcej niż całość
    text: '$\frac{5}{6} + \frac{3}{4}$: wspólna kratka to dwunasta. $\frac{10}{12} + \frac{9}{12} = \frac{19}{12} = 1\frac{7}{12}$.'
    state: { l1: 5, m1: 6, l2: 3, m2: 4, ciecia: 1, dzialanie: dodaj }
  - title: Porównywanie
    text: 'Która część jest większa: $\frac{5}{6}$ czy $\frac{7}{9}$? Na $18$ kratkach widać od razu: $\frac{15}{18} > \frac{14}{18}$.'
    state: { l1: 5, m1: 6, l2: 7, m2: 9, ciecia: 1, dzialanie: porownaj }
  - title: 'Pułapka Antka'
    text: '$\frac{2}{3} + \frac{1}{4}$ to nie $\frac{3}{7}$ – mianowników się nie dodaje. Na wspólnych kratkach: $\frac{8}{12} + \frac{3}{12} = \frac{11}{12}$.'
    state: { l1: 2, m1: 3, l2: 1, m2: 4, ciecia: 1, dzialanie: dodaj }
parts:
  - id: pierwszy
    name: Pierwszy ułamek
    text: 'Paski **pionowe**: mianownik mówi, na ile pasków pocięto całość, licznik – ile zamalowano.'
  - id: drugi
    name: Drugi ułamek
    text: 'Pasy **poziome**. Po dołożeniu cięć oba prostokąty mają tyle samo równych kratek.'
  - id: kratka
    name: Wspólna kratka
    text: 'Ta sama wielkość w obu prostokątach. Liczba kratek w całości to **wspólny mianownik**.'
  - id: wynik
    name: Wynik
    text: 'Dodajemy, odejmujemy albo porównujemy tylko **liczby kratek** (liczniki). Mianownik – wielkość kratki – się nie zmienia.'
```

## Słowniczek i zasady na fiszkach

Przetestuj pamięć – przeczytaj przód karty, pomyśl o odpowiedzi (albo powiedz ją na głos), a dopiero potem kliknij, aby odwrócić fiszkę!

```flashcards
title: Fiszki z rozdziału o ułamkach zwykłych
cards:
  - front: 'Ułamek nieskracalny'
    back: 'Ułamek, którego licznik i mianownik mają $\text{NWD} = 1$ (nie mają wspólnego dzielnika większego od $1$), np. $\frac{3}{4}$ albo $\frac{14}{25}$.'
  - front: 'Najmniejszy wspólny mianownik'
    back: 'To $\text{NWW}$ mianowników obu ułamków – dzięki niemu rozszerzamy na najmniejszych możliwych liczbach.'
  - front: 'Pożyczanie całości przy odejmowaniu'
    back: 'Rozmienienie $1$ całości na części ułamkowe, gdy pierwszy licznik jest za mały, np. $5\frac{1}{6} = 4\frac{7}{6}$.'
  - front: 'Skracanie przed mnożeniem'
    back: 'Dzielenie dowolnego licznika i dowolnego mianownika przez wspólny dzielnik jeszcze przed pomnożeniem ułamków.'
  - front: 'Liczby odwrotne'
    back: 'Dwie liczby, których iloczyn wynosi $1$ (np. $\frac{3}{5}$ i $\frac{5}{3}$). Liczba $0$ nie ma odwrotności!'
  - front: 'Dzielenie przez ułamek'
    back: 'Mnożenie pierwszej liczby przez odwrotność drugiej (dzielnika): $\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}$.'
  - front: 'Różnica między $\left(\frac{2}{5}\right)^2$ a $\frac{2^2}{5}$'
    back: '$\left(\frac{2}{5}\right)^2 = \frac{4}{25}$ (potęgujemy cały ułamek), natomiast $\frac{2^2}{5} = \frac{4}{5}$ (potęgujemy tylko licznik).'
```

## Szybka rozgrzewka – dopasuj wynik

```match
title: Połącz każde działanie z jego najprostszym wynikiem
pairs:
  - { left: '$\frac{24}{36}$ po skróceniu', right: '$\frac{2}{3}$' }
  - { left: '$\frac{1}{2} + \frac{1}{3}$', right: '$\frac{5}{6}$' }
  - { left: '$2\frac{1}{4} - \frac{3}{4}$', right: '$1\frac{1}{2}$' }
  - { left: '$\frac{3}{5} \cdot \frac{10}{12}$', right: '$\frac{1}{2}$' }
  - { left: '$\frac{5}{6} : \frac{5}{12}$', right: '$2$' }
  - { left: '$\left(\frac{3}{5}\right)^2$', right: '$\frac{9}{25}$' }
```

## Próbny sprawdzian – jak z niego skorzystać?

Weź kartkę i długopis – dokładnie tak jak na prawdziwym sprawdzianie. Najpierw rozwiąż każde zadanie samodzielnie na papierze, a dopiero potem wybierz odpowiedź lub odsłoń rozwiązanie! Jeśli coś pójdzie nie tak, nie przejmuj się: błędy podczas powtórki to najlepszy sposób, by nie zrobić ich na lekcji.

### Część I – zadania zamknięte (8 pytań)

```quiz
title: Próbny sprawdzian – ułamki zwykłe
questions:
  - question: '1. Jaką postać nieskracalną ma ułamek $\frac{28}{42}$?'
    options:
      - text: '$\frac{2}{3}$'
        correct: true
      - text: '$\frac{4}{6}$'
        feedback: 'Ten ułamek da się jeszcze skrócić przez $2$!'
      - text: '$\frac{14}{21}$'
        feedback: 'Obie liczby dzielą się jeszcze przez $7$.'
      - text: '$\frac{3}{4}$'
    explanation: '$\text{NWD}(28, 42) = 14$, więc $\frac{28 : 14}{42 : 14} = \frac{2}{3}$.'
  - question: '2. Która z poniższych nierówności jest **prawdziwa**?'
    options:
      - text: '$\frac{5}{6} > \frac{7}{9}$'
        correct: true
      - text: '$\frac{3}{4} > \frac{4}{5}$'
        feedback: 'Sprawdź na wspólnym mianowniku $20$: $\frac{15}{20} < \frac{16}{20}$ (albo dopełnieniem do $1$: $\frac{1}{5} < \frac{1}{4}$).'
      - text: '$\frac{5}{11} > \frac{1}{2}$'
        feedback: 'Połowa z $11$ to $5{,}5$, więc $\frac{5}{11} < \frac{1}{2}$.'
      - text: '$\frac{7}{8} > \frac{8}{9}$'
        feedback: 'Do jedności mniej brakuje ułamkowi $\frac{8}{9}$ (tylko $\frac{1}{9}$), więc $\frac{8}{9}$ jest większe!'
    explanation: |
      Sprowadzamy oba ułamki do najmniejszego wspólnego mianownika $\text{NWW}(6, 9) = 18$:

      $$
      \frac{5}{6} = \frac{15}{18}
      $$

      $$
      \frac{7}{9} = \frac{14}{18}
      $$

      Ponieważ $\frac{15}{18} > \frac{14}{18}$, prawdziwa jest nierówność $\frac{5}{6} > \frac{7}{9}$.
  - question: '3. Ile wynosi suma $\frac{5}{6} + \frac{3}{4}$?'
    options:
      - text: '$1\frac{7}{12}$'
        correct: true
      - text: '$\frac{8}{10}$'
        feedback: 'Nie dodajemy mianowników! Sprowadź oba ułamki do wspólnego mianownika $12$.'
      - text: '$1\frac{5}{12}$'
        feedback: '$\frac{5}{6} = \frac{10}{12}$ i $\frac{3}{4} = \frac{9}{12}$, a $10 + 9 = 19$.'
      - text: '$1\frac{1}{2}$'
    explanation: |
      Sprowadzamy oba ułamki do wspólnego mianownika $12$:

      $$
      \frac{5}{6} + \frac{3}{4} = \frac{10}{12} + \frac{9}{12}
      $$

      Dodajemy liczniki:

      $$
      \frac{10}{12} + \frac{9}{12} = \frac{19}{12}
      $$

      Wyłączamy całość z ułamka niewłaściwego:

      $$
      \frac{19}{12} = 1\frac{7}{12}
      $$
  - question: '4. Oblicz różnicę $5\frac{1}{6} - 2\frac{3}{4}$.'
    options:
      - text: '$2\frac{5}{12}$'
        correct: true
      - text: '$3\frac{7}{12}$'
        feedback: 'Po sprowadzeniu do $12$ masz $5\frac{2}{12} - 2\frac{9}{12}$ – musisz pożyczyć jedną całość!'
      - text: '$3\frac{5}{12}$'
        feedback: 'Po pożyczeniu jednej całości z $5$ zostały $4$, a $4 - 2 = 2$.'
      - text: '$2\frac{7}{12}$'
    explanation: |
      Sprowadzamy ułamki do wspólnego mianownika $12$:

      $$
      5\frac{1}{6} - 2\frac{3}{4} = 5\frac{2}{12} - 2\frac{9}{12}
      $$

      Pożyczamy jedną całość z piątki ($5\frac{2}{12} = 4\frac{14}{12}$) i odejmujemy:

      $$
      4\frac{14}{12} - 2\frac{9}{12} = 2\frac{5}{12}
      $$
  - question: '5. Ile wynosi iloczyn $1\frac{3}{4} \cdot 2\frac{2}{7}$?'
    options:
      - text: '$4$'
        correct: true
      - text: '$2\frac{3}{14}$'
        feedback: 'Nie wolno mnożyć osobno całości i ułamków! Zamień obie liczby na ułamki niewłaściwe.'
      - text: '$3\frac{1}{2}$'
      - text: '$4\frac{1}{4}$'
    explanation: |
      Zamieniamy obie liczby mieszane na ułamki niewłaściwe:

      $$
      1\frac{3}{4} \cdot 2\frac{2}{7} = \frac{7}{4} \cdot \frac{16}{7}
      $$

      Skracamy na krzyż siódemki oraz $16$ z $4$:

      $$
      \frac{1}{1} \cdot \frac{4}{1} = 4
      $$
  - question: '6. Oblicz iloraz $2\frac{1}{3} : 1\frac{1}{6}$.'
    options:
      - text: '$2$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: 'Odwracamy drugą liczbę ($1\frac{1}{6} = \frac{7}{6}$), a nie pierwszą!'
      - text: '$2\frac{13}{18}$'
        feedback: 'Tu pomnożono zamiast podzielić przez odwrotność.'
      - text: '$3$'
    explanation: |
      Zamieniamy obie liczby mieszane na ułamki niewłaściwe:

      $$
      2\frac{1}{3} : 1\frac{1}{6} = \frac{7}{3} : \frac{7}{6}
      $$

      Zamieniamy dzielenie na mnożenie przez odwrotność dzielnika:

      $$
      \frac{7}{3} \cdot \frac{6}{7}
      $$

      Skracamy siódemki i dzielimy $6$ przez $3$:

      $$
      \frac{6}{3} = 2
      $$
  - question: '7. Ile wynosi $\left(1\frac{1}{2}\right)^2 - \frac{3}{4}$?'
    options:
      - text: '$1\frac{1}{2}$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: '$\left(1\frac{1}{2}\right)^2$ to NIE $1\frac{1}{4}$, lecz $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$ (czyli $2\frac{1}{4}$)!'
      - text: '$2\frac{1}{4}$'
        feedback: 'Nie zapomnij odjąć $\frac{3}{4}$ na końcu!'
      - text: '$1\frac{3}{4}$'
    explanation: |
      Zamieniamy liczbę mieszaną w nawiasie na ułamek niewłaściwy i podnosimy do kwadratu:

      $$
      \left(\frac{3}{2}\right)^2 - \frac{3}{4} = \frac{9}{4} - \frac{3}{4}
      $$

      Odejmujemy liczniki:

      $$
      \frac{9}{4} - \frac{3}{4} = \frac{6}{4}
      $$

      Wyłączamy całość i skracamy część ułamkową:

      $$
      \frac{6}{4} = 1\frac{1}{2}
      $$
  - question: '8. Staś ma w pudełku $48$ klocków. $\frac{3}{8}$ z nich jest czerwonych, a pozostałe są niebieskie. Ile klocków jest niebieskich?'
    options:
      - text: '$30$'
        correct: true
      - text: '$18$'
        feedback: '$18$ to liczba klocków czerwonych ($\frac{3}{8} \cdot 48$). Pytanie dotyczy klocków niebieskich!'
      - text: '$24$'
      - text: '$36$'
    explanation: |
      Najpierw obliczamy liczbę klocków czerwonych:

      $$
      \frac{3}{8} \cdot 48 = 18
      $$

      Odejmujemy je od wszystkich klocków (albo od razu liczymy $\frac{5}{8} \cdot 48$):

      $$
      48 - 18 = 30
      $$
```

### Część II – zadania otwarte (z pełnym rozwiązaniem)

```reveal
title: Zadanie otwarte 1 – kolejność działań
prompt: |
  Oblicz wartość wyrażenia, zapisując każdy krok:

  $$
  \left(2\frac{1}{4} - \frac{5}{6}\right) : \frac{17}{12} + \left(\frac{2}{3}\right)^2
  $$
hint: 'Kolejność: 1) odejmowanie w nawiasie na wspólnym mianowniku $12$, 2) potęga, 3) dzielenie, 4) dodawanie.'
steps:
  - label: 'Krok 1 – Wspólny mianownik w nawiasie'
    text: 'Sprowadzamy ułamki w nawiasie do najmniejszego wspólnego mianownika $12$.'
    eq: '2\frac{1}{4} - \frac{5}{6} = 2\frac{3}{12} - \frac{10}{12}'
    op: 'Pożyczamy $1$ całość z dwójki'
    why: 'Licznik $3$ jest za mały, żeby odjąć $10$, więc rozmieniamy jedną całość na $\frac{12}{12}$ i dodajemy do $\frac{3}{12}$.'
  - label: 'Krok 2 – Odejmowanie w nawiasie po pożyczeniu całości'
    eq: '1\frac{15}{12} - \frac{10}{12} = 1\frac{5}{12}'
    op: 'Zamieniamy wynik nawiasu na ułamek niewłaściwy'
    why: 'Za chwilę będziemy dzielić ten wynik przez ułamek, więc zamieniamy liczbę mieszaną na ułamek niewłaściwy.'
  - label: 'Krok 3 – Wynik nawiasu jako ułamek niewłaściwy'
    eq: '1\frac{5}{12} = \frac{17}{12}'
    op: 'Obliczamy potęgę $\left(\frac{2}{3}\right)^2$'
    why: 'Zgodnie z kolejnością działań po nawiasach wykonujemy potęgowanie (osobno licznika i mianownika).'
  - label: 'Krok 4 – Potęga'
    eq: '\left(\frac{2}{3}\right)^2 = \frac{4}{9}'
    op: 'Wykonujemy dzielenie'
    why: 'Dzielenie ma pierwszeństwo przed dodawaniem. Każda liczba różna od zera podzielona przez samą siebie daje $1$!'
  - label: 'Krok 5 – Dzielenie'
    eq: '\frac{17}{12} : \frac{17}{12} = 1'
    op: 'Dodajemy wynik dzielenia i wynik potęgowania'
    why: 'Na samym końcu wykonujemy dodawanie.'
  - label: 'Krok 6 – Dodawanie końcowe'
    eq: '1 + \frac{4}{9} = 1\frac{4}{9}'
result: 'Wartość wyrażenia wynosi **$1\frac{4}{9}$**. (*Sprawdź siebie:* czy udało się zamienić $1\frac{5}{12}$ na $\frac{17}{12}$ przed dzieleniem?)'
```

```reveal
title: Zadanie otwarte 2 – kasa klasowa przed wycieczką
prompt: 'Klasa V zebrała $450\text{ zł}$ na jednodniową wycieczkę. Na bilety kolejowe wydano $\frac{2}{5}$ całej kwoty, a na bilety do muzeum $\frac{1}{3}$ **pozostałych** pieniędzy. Ile złotych zostało jeszcze w klasowej kasie?'
hint: 'Zrób szybki rysunek paskowy! Najpierw policz, ile pieniędzy zostało po zakupie biletów kolejowych, a dopiero z tej reszty policz $\frac{1}{3}$.'
steps:
  - label: 'Krok 1 – Koszt biletów kolejowych ($\frac{2}{5}$ z $450\text{ zł}$)'
    text: 'Skracamy $450$ przez $5$ ($450 : 5 = 90$), a potem mnożymy $2 \cdot 90$.'
    eq: '\frac{2}{5} \cdot 450\text{ zł} = 180\text{ zł}'
    op: 'Obliczamy, ile pieniędzy zostało po zakupie biletów kolejowych'
    why: 'Bilety do muzeum stanowią $\frac{1}{3}$ **pozostałych** pieniędzy, a nie całej początkowej kwoty.'
  - label: 'Krok 2 – Kwota pozostała po biletach kolejowych'
    eq: '450\text{ zł} - 180\text{ zł} = 270\text{ zł}'
    op: 'Obliczamy $\frac{1}{3}$ z pozostałych $270\text{ zł}$ (bilety do muzeum)'
    why: 'Dzielimy pozostałą kwotę przez $3$.'
  - label: 'Krok 3 – Koszt biletów do muzeum'
    eq: '\frac{1}{3} \cdot 270\text{ zł} = 90\text{ zł}'
    op: 'Odejmujemy koszt biletów do muzeum od kwoty $270\text{ zł}$'
    why: 'Różnica wskaże dokładnie, ile pieniędzy zostało jeszcze w kasie.'
  - label: 'Krok 4 – Pieniądze pozostałe w klasowej kasie'
    eq: '270\text{ zł} - 90\text{ zł} = 180\text{ zł}'
    note: 'Sprawdzenie: $180\text{ zł} + 90\text{ zł} + 180\text{ zł} = 450\text{ zł}$ – wszystko się zgadza!'
result: 'W klasowej kasie zostało jeszcze **$180\text{ zł}$**.'
```

```reveal
title: Zadanie otwarte 3 – zostań nauczycielem i popraw błędy!
prompt: |-
  Antek zapisał w zeszycie trzy poniższe zdania – w każdym popełnił typowy błąd. Wyjaśnij krótko, na czym polega błąd, i podaj poprawny zapis:  
  a) $\frac{2}{3} + \frac{1}{4} = \frac{3}{7}$  
  b) $\left(\frac{1}{3}\right)^2 > \frac{1}{3}$  
  c) $2 : \frac{1}{4} = \frac{1}{2}$
hint: 'Sprawdź: a) czy wolno dodawać mianowniki, b) ile wynosi $\left(\frac{1}{3}\right)^2$, c) ile ćwiartek mieści się w dwóch całościach.'
steps:
  - label: 'Podpunkt a) – Sprowadzenie do wspólnego mianownika $12$'
    text: '**Błąd:** dodano mianowniki zamiast sprowadzić ułamki do wspólnego mianownika $12$! (W dodatku $\frac{3}{7}$ jest mniejsze od samego $\frac{2}{3}$.)'
    eq: '\frac{2}{3} + \frac{1}{4} = \frac{8}{12} + \frac{3}{12}'
    op: 'Dodajemy liczniki przy wspólnym mianowniku $12$'
    why: 'Mianownik się nie zmienia, dodajemy tylko liczby jednakowych kawałków w licznikach.'
  - label: 'Podpunkt a) – Poprawna suma'
    eq: '\frac{8}{12} + \frac{3}{12} = \frac{11}{12}'
    op: 'Sprawdzamy zdanie b) – obliczamy kwadrat ułamka $\frac{1}{3}$'
    why: 'Porównamy otrzymany kwadrat z samym ułamkiem $\frac{1}{3}$.'
  - label: 'Podpunkt b) – Kwadrat ułamka właściwego'
    text: '**Błąd:** kwadrat ułamka właściwego jest **mniejszy**, a nie większy od tego ułamka!'
    eq: '\left(\frac{1}{3}\right)^2 = \frac{1}{9}'
    note: 'Ponieważ $\frac{1}{9} < \frac{1}{3}$, poprawny zapis to $\left(\frac{1}{3}\right)^2 < \frac{1}{3}$.'
    op: 'Sprawdzamy zdanie c) – dzielenie $2 : \frac{1}{4}$'
    why: 'Dzielenie przez ułamek zamieniamy zawsze na mnożenie przez odwrotność dzielnika.'
  - label: 'Podpunkt c) – Zamiana dzielenia na mnożenie przez odwrotność'
    text: '**Błąd:** Antek pomnożył $2$ przez $\frac{1}{4}$ zamiast przez odwrotność ($4$).'
    eq: '2 : \frac{1}{4} = 2 \cdot 4'
    op: 'Obliczamy iloczyn'
    why: 'W dwóch całościach mieści się dokładnie $2 \cdot 4$ ćwiartek.'
  - label: 'Podpunkt c) – Poprawny wynik dzielenia'
    eq: '2 \cdot 4 = 8'
result: 'Poprawne zapisy: a) **$\frac{2}{3} + \frac{1}{4} = \frac{11}{12}$**, b) **$\left(\frac{1}{3}\right)^2 < \frac{1}{3}$**, c) **$2 : \frac{1}{4} = 8$**.'
```

## Co warto powtórzyć?

Sprawdź swoje wyniki ze sprawdzianu i skorzystaj z krótkiej mapy ratunkowej:

| jeśli sprawiło trudność… | wróć do lekcji… |
|---|---|
| skracanie ułamków lub szukanie $\text{NWD}$ | *Skracanie i rozszerzanie ułamków zwykłych* |
| porównywanie lub szukanie $\text{NWW}$ | *Wspólny mianownik i porównywanie ułamków* |
| pożyczanie całości przy odejmowaniu | *Dodawanie i odejmowanie ułamków o różnych mianownikach* |
| skracanie na krzyż albo mnożenie liczb mieszanych | *Mnożenie ułamków zwykłych i liczb mieszanych* |
| dzielenie przez ułamek lub odwrotność liczby mieszanej | *Odwrotność i dzielenie ułamków zwykłych* |
| nawiasy w potęgach albo ułamek danej liczby | *Ułamek danej liczby i potęgi ułamków* |
| kolejność działań lub pułapka „z reszty” | *Zadania tekstowe z ułamkami zwykłymi* |

## Podsumowanie

- **Dodawanie i odejmowanie** wymagają wspólnego mianownika; **mnożenie i dzielenie** – nie!
- **Liczby mieszane** przy mnożeniu, dzieleniu i potęgowaniu zawsze zamieniamy na ułamki niewłaściwe.
- Przy dzieleniu odwracamy zawsze **dzielnik**, a skracamy dopiero **po** zamianie na mnożenie.
- Zanim postawisz kropkę przy wyniku, zrób dwa ostatnie kroki: **wyłącz całości**, **skróć ułamek** i sprawdź zdrowym rozsądkiem, czy liczba ma sens!
