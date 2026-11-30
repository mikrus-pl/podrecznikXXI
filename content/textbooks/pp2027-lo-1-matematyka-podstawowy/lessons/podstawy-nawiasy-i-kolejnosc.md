---
title: "Nawiasy, kolejność działań i ułamki bez paniki"
requirements: ["I.1", "II.1"]
minutes: 40
status: szkic
goals:
  - zrozumiesz, skąd bierze się kolejność działań i dlaczego nie trzeba jej wkuwać na ślepo,
  - 'opanujesz otwieranie nawiasów, w tym najczęstszą pułapkę: minus przed nawiasem,'
  - zauważysz „ukryty nawias” w kresce ułamkowej i przestaniesz mylić skracanie w sumie z iloczynem,
  - odświeżysz dodawanie, mnożenie i dzielenie ułamków w prosty, obrazowy sposób.
keywords: [kolejność działań, nawias, minus przed nawiasem, ułamek, wspólny mianownik, odwrotność, wyrażenie algebraiczne]
---

## Powrót bez żadnego wstydu

Dodawanie i mnożenie pamięta prawie każdy. Prawdziwe kłopoty zaczynają się wtedy, gdy w jednym zapisie spotykają się jednocześnie nawiasy, minus przed nawiasem, kreska ułamkowa i mnożenie. W szkole często zakłada się, że „to już dawno było”, więc uczniowie krępują się zapytać i po prostu zgadują.

Ten rozdział istnieje dokładnie po to, żeby można było **wrócić tutaj w dowolnej chwili** z trudniejszej lekcji, spokojnie sprawdzić podstawy i poczuć pewny grunt pod nogami.

## Dlaczego w ogóle istnieje kolejność działań?

Spójrz na proste wyrażenie:

$$
2 + 3 \cdot 4
$$

Gdyby liczyć po prostu od lewej do prawej, wyszłoby $(2 + 3) \cdot 4 = 20$. Gdyby najpierw pomnożyć, wyjdzie $2 + 12 = 14$. Dwie różne odpowiedzi na to samo pytanie to w matematyce katastrofa – więc ludzie musieli ustalić jedną wspólną zasadę.

Ta zasada nie jest jednak przypadkowa. Pomyśl o tym jak o **poziomach pakowania**:

- **Mnożenie to skrócone dodawanie:** zapis $3 \cdot 4$ jest po prostu paczką oznaczającą $4 + 4 + 4$.
- **Potęgowanie to skrócone mnożenie:** zapis $2^3$ jest jeszcze ciaśniej spakowaną paczką oznaczającą $2 \cdot 2 \cdot 2$.

Kiedy liczysz wartość wyrażenia, musisz najpierw **rozpakować najciaśniejsze paczki**, zanim zaczniesz wszystko dodawać i odejmować. Właśnie stąd bierze się **kolejność działań**:

```steps
title: Cztery piętra kolejności działań (zawsze od góry do dołu)
steps:
  - icon: 1️⃣
    title: 'Najpierw nawiasy (i wnętrza „paczek”)'
    text: 'Nawias to wyraźny rozkaz: **„zatrzymaj się, najpierw policz to w środku”**. Jeśli są nawiasy w nawiasach, zaczynasz od najbardziej wewnętrznego.'
  - icon: 2️⃣
    title: 'Potęgi i pierwiastki'
    text: 'Rozpakowujemy najciaśniejsze paczki (np. $3^2 = 9$, $\sqrt{16} = 4$). O pułapkach z potęgami i znakami przeczytasz dokładnie w kolejnej lekcji.'
  - icon: 3️⃣
    title: 'Mnożenie i dzielenie – od lewej do prawej'
    text: 'Mnożenie i dzielenie są **równie ważne**! Nie jest tak, że mnożenie zawsze wygrywa z dzieleniem. W zapisie $12 : 3 \cdot 2$ najpierw dzielisz ($12 : 3 = 4$), a dopiero potem mnożysz ($4 \cdot 2 = 8$).'
  - icon: 4️⃣
    title: 'Dodawanie i odejmowanie – od lewej do prawej'
    text: 'Dodawanie i odejmowanie także są **równie ważne**. W zapisie $10 - 6 + 2$ najpierw odejmujesz ($10 - 6 = 4$), a potem dodajesz ($4 + 2 = 6$).'
done: Teraz ta hierarchia ma sens!
```

Te same piętra widać na rysunku: każde działanie to pudełko, w którym leżą jego składniki. Policzyć można tylko pudełko, w którym są już same liczby.

```scene
model: matematyka/kolejnosc-dzialan
title: Paczki w paczkach
caption: Kliknij podświetlone pudełko albo przesuń suwak, żeby policzyć kolejne działanie. Przełącznik „rozpakuj” pokazuje, co kryje się w paczce.
height: 440
params: { wyrazenie: podstawa }
controls:
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: rozpakuj, label: Rozpakuj mnożenie, type: toggle }
steps:
  - title: Dwie paczki
    text: 'W zapisie $2 + 3 \cdot 4$ mnożenie $3 \cdot 4$ siedzi w osobnym, mniejszym pudełku – w środku dużego pudełka z dodawaniem.'
    focus: paczka
    state: { wyrazenie: podstawa, krok: 0, rozpakuj: false }
  - title: Co jest w paczce?
    text: 'Paczka $3 \cdot 4$ to skrót dodawania $4 + 4 + 4$. Dopóki jej nie rozpakujesz, nie wiesz, ile naprawdę dodajesz do dwójki.'
    focus: nastepne
    state: { wyrazenie: podstawa, krok: 0, rozpakuj: true }
  - title: Najpierw wnętrze
    text: 'Liczymy pudełko, w którym są same liczby: $3 \cdot 4 = 12$. Paczka zamienia się w zwykłą liczbę.'
    state: { wyrazenie: podstawa, krok: 1, rozpakuj: false }
  - title: Na końcu dodawanie
    text: 'Zostaje $2 + 12 = 14$. Gdyby liczyć po kolei od lewej, wyszłoby błędne $20$.'
    focus: wynik
    state: { wyrazenie: podstawa, krok: 2 }
  - title: Mnożenie i dzielenie są równe
    text: 'W zapisie $2 + 18 : 3 \cdot 2$ dzielenie i mnożenie stoją obok siebie. Liczymy je **od lewej**: najpierw $18 : 3$.'
    focus: nastepne
    state: { wyrazenie: kolejnosc, krok: 0 }
  - title: Krok po kroku
    text: 'Potem $6 \cdot 2 = 12$, a na końcu $2 + 12 = 14$. Przesuń suwak albo klikaj pudełka i sprawdź każdy krok.'
    focus: wynik
    state: { wyrazenie: kolejnosc, krok: 3 }
parts:
  - id: paczka
    name: Całe wyrażenie
    text: 'Największe pudełko to całe wyrażenie. Jego wynik poznasz dopiero wtedy, gdy wszystkie mniejsze pudełka zamienią się w liczby.'
  - id: nastepne
    name: Następne działanie
    text: 'Podświetlone pudełko zawiera same liczby i ma najwyższe piętro w kolejności działań. Kliknij je, żeby je policzyć.'
  - id: wynik
    name: Co już policzono
    text: Pod rysunkiem widać ostatni krok i to, co liczymy teraz – razem z powodem.
```

## Po co są nawiasy i dlaczego minus przed nawiasem jest tak zdradliwy?

Nawias pełni dwie proste role: zmienia kolejność liczenia (każe coś policzyć wcześniej) oraz **pakuje całe wyrażenie w jedną całość**.

Jeśli przed nawiasem stoi liczba (np. $3(x + 2)$), to mnoży ona **każdy** składnik w środku paczki:

$$
3 \cdot (x + 2) = 3x + 6
$$

Skąd więc bierze się słynny błąd z **minusem przed nawiasem**? Popatrz na zapis:

$$
10 - (4 - 1)
$$

Jeśli najpierw policzysz środek nawiasu, od razu widzisz poprawny wynik: $4 - 1 = 3$, więc $10 - 3 = 7$. A co się stanie, jeśli chcesz najpierw **opuścić nawias** (bo w środku są litery, na przykład $10 - (x - 1)$)?

Znak **minus przed nawiasem oznacza mnożenie całego nawiasu przez $-1$**:

$$
-(x - 1) = -x + 1
$$

```derivation
title: 'Sprawdźmy to na liczbach – opuszczanie nawiasu z minusem'
intro: 'Sprawdźmy na przykładzie $10 - (4 - 1)$, że opuszczenie nawiasu daje dokładnie ten sam wynik co wcześniejsze policzenie środka ($10 - 3 = 7$).'
steps:
  - label: 'Krok 1 – Minus jako mnożenie przez $-1$'
    eq: '10 - (4 - 1)'
    op: 'Zapisujemy minus przed nawiasem jako mnożenie całej zawartości przez $-1$'
    why: 'Znak minus dotyczy całego nawiasu $(4 - 1)$, a nie tylko pierwszej liczby $4$.'
  - eq: '10 + (-1) \cdot (4 - 1)'
    op: 'Mnożymy każdy składnik w nawiasie przez $-1$'
    why: 'Mnożenie przez $-1$ zmienia znak każdego wyrazu w środku na przeciwny: $4$ zamienia się w $-4$, a $-1$ w $+1$.'
  - label: 'Krok 2 – Obliczenie po opuszczeniu nawiasu'
    eq: '10 - 4 + 1'
    op: 'Wykonujemy odejmowanie i dodawanie od lewej do prawej'
    why: 'Najpierw $10 - 4 = 6$, a potem $6 + 1 = 7$.'
  - eq: '7'
result: 'Wynik $7$ zgadza się co do joty! Gdyby zmienić znak tylko pierwszej liczbie ($10 - 4 - 1$), otrzymalibyśmy błędny wynik $5$.'
```

```scene
model: matematyka/kolejnosc-dzialan
title: Minus przed nawiasem
caption: Włącz „opuść nawias” i patrz na znaki w środku. Suwak liczy kolejne działania – wynik wychodzi ten sam.
height: 420
params: { wyrazenie: minus }
controls:
  - { id: opusc, label: Opuść nawias, type: toggle }
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: Minus stoi przed całą paczką
    text: 'W zapisie $10 - (4 - 1)$ minus nie dotyczy samej czwórki. Odejmujemy **całe pudełko** $(4 - 1)$.'
    focus: minus
    state: { opusc: false, krok: 0 }
  - title: Najpierw środek
    text: 'Możesz po prostu policzyć wnętrze: $4 - 1 = 3$, a potem $10 - 3 = 7$.'
    focus: wynik
    state: { opusc: false, krok: 2 }
  - title: Opuszczamy nawias
    text: 'Gdy w środku są litery, nawias trzeba opuścić. Minus zmienia wtedy znak **każdego** wyrazu: $-(4 - 1) = -4 + 1$. Zmienione znaki są podświetlone.'
    focus: paczka
    state: { opusc: true, krok: 0 }
  - title: Ten sam wynik
    text: 'Liczymy od lewej: $10 - 4 = 6$, potem $6 + 1 = 7$. Wychodzi tyle samo co przed opuszczeniem nawiasu – i o to chodzi.'
    focus: wynik
    state: { opusc: true, krok: 2 }
parts:
  - id: minus
    name: Minus przed nawiasem
    text: 'Działa jak mnożenie całego nawiasu przez $-1$, więc zmienia znak każdego wyrazu w środku.'
  - id: nawias
    name: Nawias
    text: Pakuje kilka wyrazów w jedną całość. Wszystko, co stoi przed nim, działa na całą paczkę.
  - id: paczka
    name: Całe wyrażenie
    text: Z nawiasem i bez niego to wciąż to samo wyrażenie o tej samej wartości.
  - id: wynik
    name: Co już policzono
    text: Ostatni krok i to, co liczymy teraz.
```

```callout
kind: zapamietaj
title: Złota reguła opuszczania nawiasu
text: '**Plus przed nawiasem** niczego nie zmienia – możesz po prostu zdjąć nawias. **Minus przed nawiasem** zmienia znak **każdego** wyrazu w środku na przeciwny (plus zamienia się w minus, a minus zamienia się w plus).'
```

## Kreska ułamkowa to ukryty nawias!

To druga najczęstsza pułapka w liceum. Spójrz na ułamek:

$$
\frac{6 + 4}{2}
$$

Nie ma tu napisanych nawiasów, ale długa kreska ułamkowa **działa dokładnie jak nawias wokół całego licznika i całego mianownika**:

```derivation
title: 'Przykład – Kreska ułamkowa jako ukryty nawias'
intro: 'Obliczmy wartość ułamka $\frac{6 + 4}{2}$, zapisując jawnie ukryty nawias w liczniku.'
steps:
  - label: 'Krok 1 – Ujawnienie nawiasu'
    eq: '\frac{6 + 4}{2}'
    op: 'Zapisujemy dzielenie całego licznika przez mianownik'
    why: 'Długa kreska ułamkowa obejmuje całą górę naraz – najpierw trzeba policzyć cały licznik, zanim podzielimy przez $2$.'
  - eq: '(6 + 4) : 2'
    op: 'Obliczamy sumę wewnątrz nawiasu'
    why: 'Działanie w nawiasie ma wyższy priorytet niż dzielenie: $6 + 4 = 10$.'
  - label: 'Krok 2 – Dzielenie'
    eq: '10 : 2'
    op: 'Dzielimy wynik licznika przez $2$'
    why: 'Po obliczeniu całej góry możemy wykonać dzielenie przez mianownik.'
  - eq: '5'
result: 'Wartość ułamka wynosi $5$.'
```

Właśnie dlatego **NIE WOLNO** skracać pojedynczego składnika w dodawaniu ani odejmowaniu! Jeśli ktoś „skróci” $6$ z $2$ i dostanie $3 + 4 = 7$, popełnia poważny błąd, bo podzielił przez $2$ tylko szóstkę, a czwórkę zostawił bez dzielenia.

- **W mnożeniu skracać wolno:** w ułamku $\frac{6 \cdot 4}{2}$ cała góra to jedna paczka iloczynu, więc skrócenie $6$ przez $2$ daje $3 \cdot 4 = 12$.
- **W dodawaniu dzielisz KAŻDY składnik:** ułamek $\frac{6 + 4}{2}$ rozbija się na sumę $\frac{6}{2} + \frac{4}{2}$, czyli $3 + 2 = 5$.

```scene
model: matematyka/kolejnosc-dzialan
title: Ukryty nawias w kresce ułamkowej
caption: Włącz „pokaż ukryte nawiasy”. Suwak liczy kolejne działania.
height: 420
params: { wyrazenie: ulamek }
controls:
  - { id: nawiasy, label: Pokaż ukryte nawiasy, type: toggle }
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: Nie widać nawiasów…
    text: 'W ułamku $\frac{6 + 4}{2}$ nikt nie napisał nawiasów. Ale cała góra leży w jednym pudełku.'
    focus: kreska
    state: { nawiasy: false, krok: 0 }
  - title: …a jednak są
    text: 'Kreska ułamkowa działa jak nawias wokół całej góry i całego dołu: $(6 + 4) : 2$.'
    focus: paczka
    state: { nawiasy: true, krok: 0 }
  - title: Najpierw cała góra
    text: 'Liczymy pudełko w liczniku: $6 + 4 = 10$. Dopiero potem dzielimy: $10 : 2 = 5$.'
    focus: wynik
    state: { nawiasy: true, krok: 2 }
parts:
  - id: kreska
    name: Kreska ułamkowa
    text: 'Oznacza dzielenie całej góry przez cały dół – jak nawias wokół licznika i wokół mianownika.'
  - id: paczka
    name: Cały ułamek
    text: Licznik i mianownik to osobne paczki. Każdą liczysz do końca, zanim podzielisz.
  - id: nastepne
    name: Następne działanie
    text: Kliknij podświetlone pudełko, żeby je policzyć.
  - id: wynik
    name: Co już policzono
    text: Ostatni krok i to, co liczymy teraz.
```

## Cztery działania na ułamkach w jednej pigułce

Ułamek $\frac{a}{b}$ oznacza dwie rzeczy naraz: **kawałki całości** (mianownik $b$ mówi, jak duże są kawałki, a licznik $a$, ile ich bierzemy) oraz **dzielenie** $a : b$. Dzięki temu każda zasada działań na ułamkach staje się logiczna:

| działanie | jak liczymy | dlaczego to działa | przykład |
|---|---|---|---|
| **dodawanie i odejmowanie** | sprowadzamy do **wspólnego mianownika**, potem dodajemy lub odejmujemy same liczniki | nie dodasz bezpośrednio ćwiartek do trzecich części, bo mają różne rozmiary – musisz pociąć je na jednakowe kawałki | $\frac{1}{2} + \frac{1}{3}$: po sprowadzeniu do mianownika $6$ mamy $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ |
| **mnożenie** | licznik razy licznik, mianownik razy mianownik (warto najpierw skrócić na krzyż) | $\frac{1}{2} \cdot \frac{1}{3}$ to po prostu połowa z jednej trzeciej, czyli jedna szósta | $\frac{2}{3} \cdot \frac{3}{5} = \frac{2}{5}$ |
| **dzielenie** | mnożymy pierwszy ułamek przez **odwrotność** drugiego | pytanie $6 : \frac{1}{2}$ znaczy: „ile połówek zmieści się w $6$ całościach?” – mieści się ich $6 \cdot 2 = 12$! | $\frac{3}{4} : \frac{3}{8}$: zamieniamy na iloczyn $\frac{3}{4} \cdot \frac{8}{3} = 2$ |
| **liczba całkowita z ułamkiem** | zapisz liczbę $k$ jako $\frac{k}{1}$ | każda liczba całkowita to ułamek o mianowniku $1$ | $5 \cdot \frac{2}{3}$: zapisujemy jako $\frac{5}{1} \cdot \frac{2}{3} = \frac{10}{3}$ |

## Ćwiczenia na rozbrojenie pułapek

```match
title: Rozpoznaj wynik bez zgadywania
pairs:
  - { left: '$12 : 3 \cdot 2$', right: '$8$ (dzielenie i mnożenie idą od lewej do prawej)' }
  - { left: '$10 - (6 - 2)$', right: '$6$ (minus zmienia znak obu liczbom w nawiasie)' }
  - { left: '$\frac{8 + 4}{2}$', right: '$6$ (kreska ułamkowa to ukryty nawias dla całej góry)' }
  - { left: '$4 : \frac{1}{2}$', right: '$8$ (dzielenie przez pół to pytanie, ile połówek jest w $4$)' }
```

```reveal
title: 'Zadanie 1: Opuszczanie nawiasu z minusem i liczbą'
prompt: 'Uprość wyrażenie $5x - 2(x - 3) - (4 - x)$.'
hint: 'Zwróć uwagę na oba minusy przed nawiasami: w pierwszym mnożysz cały nawias przez $-2$, a w drugim przez $-1$.'
steps:
  - label: 'Krok 1 – Punkt wyjścia'
    eq: '5x - 2(x - 3) - (4 - x)'
    op: 'Opuszczamy pierwszy nawias, mnożąc każdy jego wyraz przez $-2$'
    why: 'Mnożymy $-2 \cdot x = -2x$ oraz $-2 \cdot (-3) = +6$ (minus razy minus daje plus).'
  - eq: '5x - 2x + 6 - (4 - x)'
    op: 'Opuszczamy drugi nawias ze znakiem minus przed nim'
    why: 'Minus przed nawiasem działa jak mnożenie przez $-1$ i zmienia znak każdego wyrazu w środku: $4$ na $-4$, a $-x$ na $+x$.'
  - label: 'Krok 2 – Redukcja wyrazów podobnych'
    eq: '5x - 2x + 6 - 4 + x'
    op: 'Grupujemy osobno wyrazy z $x$ i osobno same liczby'
    why: 'Łączymy ze sobą wyłącznie wyrazy tego samego rodzaju: składniki z $x$ razem i liczby razem.'
  - eq: '(5x - 2x + x) + (6 - 4)'
    op: 'Obliczamy obie sumy w nawiasach'
    why: 'Dla wyrazów z $x$ mamy $5 - 2 + 1 = 4$, a dla liczb $6 - 4 = 2$.'
  - label: 'Krok 3 – Wynik końcowy'
    eq: '4x + 2'
result: 'Po uproszczeniu wyrażenie ma postać **$4x + 2$**.'
```

```reveal
title: 'Zadanie 2: Ułamek z działaniami na górze i na dole'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  \frac{18 - 3 \cdot 4}{1 + \frac{1}{2}}
  $$
hint: 'Policz osobno licznik (pamiętając o kolejności działań!) i osobno mianownik (sprowadzając do wspólnego mianownika), a na końcu podziel licznik przez mianownik.'
steps:
  - label: 'Krok 1 – Obliczenie licznika'
    text: 'Kreska ułamkowa oddziela cały licznik od mianownika. W liczniku wykonujemy najpierw mnożenie.'
    eq: '18 - 3 \cdot 4 = 18 - 12'
    op: 'Wykonujemy odejmowanie w liczniku'
    why: 'Mnożenie $3 \cdot 4 = 12$ ma wyższy priorytet niż odejmowanie.'
  - eq: '18 - 12 = 6'
    op: 'Przechodzimy do obliczenia mianownika $1 + \frac{1}{2}$'
    why: 'Zanim podzielimy przez kreskę ułamkową, musimy obliczyć osobno cały licznik i cały mianownik.'
  - label: 'Krok 2 – Obliczenie mianownika'
    eq: '1 + \frac{1}{2} = \frac{2}{2} + \frac{1}{2}'
    op: 'Dodajemy liczniki przy wspólnym mianowniku $2$'
    why: 'Zapisujemy jedynkę jako $\frac{2}{2}$, aby dodać ułamki o takim samym mianowniku.'
  - eq: '\frac{2}{2} + \frac{1}{2} = \frac{3}{2}'
    op: 'Dzielimy gotowy licznik przez gotowy mianownik'
    why: 'Kreska ułamkowa oznacza dzielenie całej góry ($6$) przez cały dół ($\frac{3}{2}$).'
  - label: 'Krok 3 – Dzielenie przez ułamek'
    eq: '6 : \frac{3}{2}'
    op: 'Zamieniamy dzielenie na mnożenie przez odwrotność $\frac{2}{3}$'
    why: 'Dzielenie przez ułamek polega na pomnożeniu przez jego odwrotność.'
  - eq: '6 \cdot \frac{2}{3}'
    op: 'Skracamy $6$ z $3$ i mnożymy'
    why: 'Po podzieleniu $6$ przez $3$ dostajemy $2$, a $2 \cdot 2 = 4$.'
  - eq: '4'
result: 'Wartość całego wyrażenia wynosi $4$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi $20 - 12 : 4 \cdot 2$?'
    options:
      - text: '$14$'
        correct: true
      - text: '$18{,}5$'
        feedback: 'Nie mnożymy $4 \cdot 2$ przed dzieleniem! Dzielenie i mnożenie mają ten sam priorytet i wykonujemy je od lewej do prawej: $12 : 4 = 3$, potem $3 \cdot 2 = 6$, i na końcu $20 - 6 = 14$.'
      - text: '$4$'
        feedback: 'Najpierw wykonujemy dzielenie i mnożenie, a dopiero na końcu odejmujemy od $20$.'
  - question: 'Który zapis jest równy wyrażeniu $a - (b - c)$?'
    options:
      - text: '$a - b + c$'
        correct: true
      - text: '$a - b - c$'
        feedback: 'Minus przed nawiasem zmienia znak każdego wyrazu w środku, więc $-(-c)$ zamienia się na $+c$.'
      - text: '$a + b - c$'
  - question: 'Które przekształcenie ułamka jest **poprawne**?'
    options:
      - text: '$\frac{6x + 4}{2} = 3x + 2$'
        correct: true
      - text: '$\frac{6x + 4}{2} = 3x + 4$'
        feedback: 'Kreska ułamkowa obejmuje całą górę: dzieląc przez $2$, trzeba podzielić zarówno $6x$, jak i $4$.'
      - text: '$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$'
        feedback: 'Przy dodawaniu ułamków nie dodajemy mianowników! Trzeba sprowadzić je do wspólnego mianownika $6$: $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.'
  - question: 'Ile wynosi $\frac{2}{5} : \frac{4}{15}$?'
    options:
      - text: '$\frac{3}{2}$ (czyli $1{,}5$)'
        correct: true
      - text: '$\frac{8}{75}$'
        feedback: 'Tak byłoby przy mnożeniu. Przy dzieleniu mnożymy przez odwrotność drugiego ułamka: $\frac{2}{5} \cdot \frac{15}{4}$, co po skróceniu daje $\frac{3}{2}$.'
      - text: '$\frac{2}{3}$'
```

## Podsumowanie

- **Kolejność działań** wynika z rozpakowywania coraz ściślejszych paczek: nawiasy → potęgi i pierwiastki → mnożenie i dzielenie (od lewej do prawej) → dodawanie i odejmowanie (od lewej do prawej).
- **Minus przed nawiasem** zmienia znak każdego wyrazu w środku na przeciwny.
- **Kreska ułamkowa działa jak ukryty nawias** dla całego licznika i całego mianownika – w sumie nie wolno skracać tylko jednego składnika.
- Dodając ułamki, szukasz wspólnego mianownika; mnożąc, mnożysz góra z górą i dół z dołem; dzieląc, mnożysz przez odwrotność.
- Wszystko jasne? Czas na kolejny krok: przejdź do lekcji [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki).
