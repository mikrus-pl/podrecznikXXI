---
title: "Nawiasy, kolejność działań i ułamki bez paniki"
requirements: ["I.1"]
minutes: 40
status: szkic
goals:
  - zrozumiesz, skąd bierze się kolejność działań i dlaczego nie trzeba jej wkuwać na ślepo,
  - 'opanujesz otwieranie nawiasów, w tym najczęstszą pułapkę: minus przed nawiasem,'
  - zauważysz „ukryty nawias” w kresce ułamkowej i przestaniesz mylić skracanie w sumie z iloczynem,
  - odświeżysz dodawanie, mnożenie i dzielenie ułamków w prosty, obrazowy sposób.
keywords: [kolejność działań, nawias, minus przed nawiasem, ułamek, wspólny mianownik, odwrotność, wyrażenie algebraiczne]
---

## Po co w ogóle wracać do podstaw?

Kolejność działań, nawiasy i ułamki pojawiają się wszędzie tam, gdzie liczy się cokolwiek z wzoru – w arkuszach kalkulacyjnych, kodzie programów, fizyce, chemii i przy zwykłym liczeniu rabatów. Jeden źle postawiony nawias albo błędnie skrócony ułamek potrafi całkowicie zmienić wynik obliczeń.

W szkole często zakłada się, że te zasady każdy już zna, więc łatwo zacząć zgadywać zamiast liczyć pewnie. Ta lekcja porządkuje wszystkie reguły od zera i odblokowuje spokojną pracę z każdym wzorem w liceum – możesz tu wrócić w dowolnym momencie.

## Dlaczego w ogóle istnieje kolejność działań?

Spójrz na proste **wyrażenie** (czyli zapis z liczb i znaków działań, który ma jedną konkretną wartość):

$$
2 + 3 \cdot 4
$$

Gdyby liczyć po prostu od lewej do prawej, wyszłoby $(2 + 3) \cdot 4 = 20$. Gdyby najpierw pomnożyć, wyjdzie $2 + 12 = 14$. Dwie różne odpowiedzi na to samo pytanie to w matematyce katastrofa – więc ustalono jedną wspólną zasadę.

Ta zasada nie jest przypadkowa. Pomyśl o działaniach jak o **poziomach pakowania**:

- **Mnożenie to skrócone dodawanie:** zapis $3 \cdot 4$ jest paczką oznaczającą $4 + 4 + 4$.
- **Potęgowanie to skrócone mnożenie:** zapis $2^3$ jest jeszcze ciaśniej spakowaną paczką oznaczającą $2 \cdot 2 \cdot 2$.

Kiedy obliczasz wartość wyrażenia, musisz najpierw **rozpakować najciaśniejsze paczki**, zanim zaczniesz wszystko dodawać i odejmować. Właśnie stąd bierze się **kolejność działań**:

```steps
title: Cztery piętra kolejności działań (zawsze od góry do dołu)
steps:
  - icon: 1️⃣
    title: 'Najpierw nawiasy (i wnętrza „paczek”)'
    text: 'Nawias to wyraźny rozkaz: **„zatrzymaj się, najpierw policz to w środku”**. Jeśli są nawiasy w nawiasach, zaczynasz od najbardziej wewnętrznego.'
  - icon: 2️⃣
    title: 'Potęgi i pierwiastki'
    text: 'Rozpakowujemy najciaśniejsze paczki, np. $3^2 = 3 \cdot 3 = 9$ oraz pierwiastek $\sqrt{16} = 4$ (bo $4 \cdot 4 = 16$). O potęgach i pierwiastkach przeczytasz dokładnie w kolejnej lekcji.'
  - icon: 3️⃣
    title: 'Mnożenie i dzielenie – od lewej do prawej'
    text: 'Mnożenie i dzielenie są **równie ważne**! Mnożenie nie wygrywa z dzieleniem. W zapisie $12 : 3 \cdot 2$ najpierw dzielisz ($12 : 3 = 4$), a dopiero potem mnożysz ($4 \cdot 2 = 8$).'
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

Nawias pełni dwie proste role: zmienia kolejność liczenia (każe policzyć coś wcześniej) oraz **pakuje kilka składników (wyrazów) w jedną całość**. Składnik lub wyraz to pojedynczy element oddzielony znakiem plus albo minus.

Jeśli przed nawiasem stoi liczba (np. $3(x + 2)$), to mnoży ona **każdy** składnik w środku paczki (nazywamy to **rozdzielnością mnożenia** względem dodawania):

$$
3 \cdot (x + 2) = 3x + 6
$$

Skąd więc bierze się słynny błąd z **minusem przed nawiasem**? Popatrz na zapis:

$$
10 - (4 - 1)
$$

Jeśli najpierw policzysz środek nawiasu, od razu widzisz poprawny wynik: $4 - 1 = 3$, więc $10 - 3 = 7$. Gdy w środku są litery (np. $10 - (x - 1)$), musisz **opuścić nawias** bez wcześniejszego wyliczenia środka.

Znak **minus przed nawiasem oznacza mnożenie całego nawiasu przez $-1$**, czyli zamianę każdego wyrazu w środku na **liczbę przeciwną** (tę samą liczbę ze zmienionym znakiem: plus na minus, minus na plus):

$$
-(x - 1) = -x + 1
$$

```derivation
title: 'Minus przed nawiasem – sprawdzenie na liczbach'
task: '10 - (4 - 1)'
idea: 'Licząc najpierw środek, dostajemy $10 - 3 = 7$. Teraz opuszczamy nawias: minus przed nawiasem to mnożenie całego nawiasu przez $-1$, więc zmienia znak **każdego** wyrazu w środku. Jeśli reguła jest dobra, znowu wyjdzie $7$.'
steps:
  - eq: '10 - (4 - 1)'
    op: 'Zapisujemy minus jako mnożenie nawiasu przez $-1$'
    why: 'Odjąć liczbę to dodać liczbę do niej przeciwną, a liczba przeciwna do $a$ to $(-1) \cdot a$. Odejmujemy całą paczkę $(4 - 1)$, a nie samą czwórkę.'
  - eq: '10 + (-1) \cdot (4 - 1)'
    op: 'Mnożymy przez $-1$ każdy wyraz w nawiasie'
    why: 'Liczba przed nawiasem mnoży każdy składnik w środku (rozdzielność mnożenia). Razy $-1$ to zmiana znaku: $4$ staje się $-4$, a $-1$ staje się $+1$ – minus razy minus daje plus.'
  - eq: '10 - 4 + 1'
    op: 'Liczymy po kolei od lewej'
    why: 'Dodawanie i odejmowanie mają równe prawa, więc wykonujemy je w kolejności zapisu: najpierw $10 - 4$, potem dodajemy $1$.'
  - eq: '10 - 4 + 1 = 6 + 1'
final: '10 - (4 - 1) = 7'
result: 'Wychodzi to samo co przy liczeniu środka nawiasu. Gdyby zmienić znak tylko pierwszej liczbie ($10 - 4 - 1$), wyszłoby błędnie $5$.'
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

W każdym ułamku górna liczba (nad kreską) to **licznik**, a dolna liczba (pod kreską) to **mianownik**. Spójrz na ułamek:

$$
\frac{6 + 4}{2}
$$

Nie widać tu nawiasów, ale długa kreska ułamkowa **działa dokładnie jak nawias wokół całego licznika i całego mianownika**:

```derivation
title: 'Przykład – kreska ułamkowa jako ukryty nawias'
task: '\frac{6 + 4}{2}'
idea: 'Ułamek $\frac{a}{b}$ to dzielenie $a : b$ – całej góry przez cały dół. Zapisujemy ukryty nawias wokół licznika jawnie, liczymy jego środek, a dopiero potem dzielimy.'
steps:
  - eq: '\frac{6 + 4}{2}'
    op: 'Zapisujemy ułamek jako dzielenie, z licznikiem w nawiasie'
    why: 'Kreska obejmuje całą sumę $6 + 4$, więc w zapisie z dwukropkiem ta suma musi trafić do nawiasu. Bez nawiasu $6 + 4 : 2$ znaczyłoby co innego – dzielenie wykonuje się przed dodawaniem, więc podzielilibyśmy przez $2$ samą czwórkę.'
  - eq: '(6 + 4) : 2'
    op: 'Najpierw środek nawiasu: $6 + 4 = 10$'
    why: 'Nawias każe policzyć swoje wnętrze przed wszystkim innym, także przed dzieleniem.'
  - eq: '10 : 2'
final: '\frac{6 + 4}{2} = 5'
```

Właśnie dlatego **NIE WOLNO skracać** (czyli dzielić góry i dołu przez tę samą liczbę) pojedynczego składnika w **sumie** (wyniku dodawania) ani w różnicy! Kto „skróci” $6$ z $2$ i napisze $3 + 4 = 7$, podzielił przez $2$ tylko szóstkę, a czwórkę pominął.

- **W iloczynie (wyniku mnożenia) skracać wolno:** w ułamku $\frac{6 \cdot 4}{2}$ cała góra to jedno mnożenie, więc skrócenie $6$ przez $2$ daje $3 \cdot 4 = 12$.
- **W sumie dzielisz KAŻDY składnik:** ułamek $\frac{6 + 4}{2}$ rozbija się na sumę $\frac{6}{2} + \frac{4}{2}$, czyli $3 + 2 = 5$.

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

Ułamek $\frac{a}{b}$ oznacza dwie rzeczy naraz: **kawałki całości** (mianownik $b$ mówi, na ile równych części podzielono całość, a licznik $a$ – ile ich bierzemy) oraz **dzielenie** $a : b$.

Przed tabelą zapamiętaj dwa kluczowe pojęcia. **Odwrotność** ułamka to ułamek odwrócony „do góry nogami”, czyli z zamienionym licznikiem i mianownikiem (odwrotność $\frac{3}{8}$ to $\frac{8}{3}$ – bez zmiany znaku!). **Liczba całkowita** to liczba bez części ułamkowej, np. $-3$, $0$ czy $5$.

| działanie | jak liczymy | dlaczego to działa | przykład |
|---|---|---|---|
| **dodawanie i odejmowanie** | sprowadzamy do **wspólnego mianownika** (tego samego dołu), potem dodajemy lub odejmujemy liczniki | nie dodasz ćwiartek do trzecich części, bo mają różne rozmiary – musisz pociąć je na jednakowe kawałki | $\frac{1}{2} + \frac{1}{3}$: po sprowadzeniu do mianownika $6$ mamy $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ |
| **mnożenie** | licznik razy licznik, mianownik razy mianownik (warto najpierw **skrócić na krzyż**, czyli podzielić licznik jednego ułamka i mianownik drugiego przez tę samą liczbę) | $\frac{1}{2} \cdot \frac{1}{3}$ to po prostu połowa z jednej trzeciej, czyli jedna szósta | $\frac{2}{3} \cdot \frac{3}{5} = \frac{2}{5}$ |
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
idea: 'Liczba przed nawiasem mnoży **każdy** wyraz w środku – razem ze swoim znakiem. Przed pierwszym nawiasem stoi $-2$, a przed drugim sam minus, czyli $-1$. Po opuszczeniu nawiasów łączymy **wyrazy podobne** (wyrazy z tą samą literą): osobno te z $x$, osobno same liczby.'
steps:
  - eq: '5x - 2(x - 3) - (4 - x)'
    op: 'Mnożymy każdy wyraz pierwszego nawiasu przez $-2$'
    why: '$-2 \cdot x = -2x$ oraz $-2 \cdot (-3) = +6$, bo minus razy minus daje plus. Gdyby pomnożyć przez $-2$ tylko $x$, zgubilibyśmy zmianę znaku przy trójce.'
  - eq: '5x - 2x + 6 - (4 - x)'
    op: 'Opuszczamy drugi nawias – minus zmienia znak każdego wyrazu'
    why: 'Minus przed nawiasem to mnożenie przez $-1$: $4$ zmienia się w $-4$, a $-x$ w $+x$.'
  - eq: '5x - 2x + 6 - 4 + x'
    op: 'Zbieramy razem wyrazy z $x$ i razem same liczby'
    why: 'Składniki wolno przestawiać, jeśli każdy zabiera ze sobą swój znak. Wyrazy z $x$ to „sztuki $x$” – dodajemy je do siebie, a liczby bez $x$ osobno, bo to inny rodzaj (jak jabłka i gruszki).'
  - eq: '(5x - 2x + x) + (6 - 4)'
    op: 'Liczymy w każdym nawiasie: $5 - 2 + 1 = 4$ sztuki $x$ i $6 - 4 = 2$'
final: '5x - 2(x - 3) - (4 - x) = 4x + 2'
```

```reveal
title: 'Zadanie 2: Ułamek z działaniami na górze i na dole'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  \frac{18 - 3 \cdot 4}{1 + \frac{1}{2}}
  $$
hint: 'Policz osobno licznik (pamiętając o kolejności działań!) i osobno mianownik (sprowadzając do wspólnego mianownika), a na końcu podziel licznik przez mianownik.'
idea: 'Kreska ułamkowa to ukryty nawias wokół całej góry i całego dołu. Liczymy więc do końca osobno licznik, osobno mianownik, a na koniec dzielimy jedno przez drugie.'
parts:
  - label: 'Licznik'
    task: '18 - 3 \cdot 4'
    steps:
      - eq: '18 - 3 \cdot 4'
        op: 'Najpierw mnożenie: $3 \cdot 4 = 12$'
        why: 'Mnożenie wiąże mocniej niż odejmowanie: $3 \cdot 4$ to jedna paczka (trzy czwórki), którą trzeba policzyć, zanim cokolwiek od niej odejmiemy.'
      - eq: '18 - 12'
    final: '18 - 3 \cdot 4 = 6'
  - label: 'Mianownik'
    task: '1 + \frac{1}{2}'
    steps:
      - eq: '1 + \frac{1}{2}'
        op: 'Zapisujemy jedynkę jako $\frac{2}{2}$'
        why: 'Dodawać można tylko kawałki tej samej wielkości. Całość pocięta na połówki to dwie połówki, więc $1 = \frac{2}{2}$.'
      - eq: '\frac{2}{2} + \frac{1}{2}'
        op: 'Dodajemy liczniki, mianownik zostaje'
        why: 'Dwie połówki i jeszcze jedna połówka to trzy połówki. Mianownik mówi tylko, jakie są kawałki – przy dodawaniu się nie zmienia.'
    final: '1 + \frac{1}{2} = \frac{3}{2}'
  - label: 'Całość: licznik przez mianownik'
    task: '\frac{6}{\frac{3}{2}}'
    steps:
      - eq: '\frac{6}{\frac{3}{2}} = 6 : \frac{3}{2}'
        op: 'Zamieniamy dzielenie na mnożenie przez odwrotność $\frac{2}{3}$'
        why: 'Pytamy, ile razy $\frac{3}{2}$ mieści się w $6$. Sześć całości to $6 \cdot 2 = 12$ połówek, a $\frac{3}{2}$ to $3$ połówki, więc trzeba pomnożyć przez $2$ i podzielić przez $3$ – czyli pomnożyć przez $\frac{2}{3}$.'
      - eq: '6 \cdot \frac{2}{3}'
        op: 'Skracamy $6$ z $3$'
        why: '$6 \cdot \frac{2}{3}$ to $6 \cdot 2 : 3$. Mnożenie i dzielenie wolno zamienić kolejnością, więc najpierw $6 : 3 = 2$.'
      - eq: '2 \cdot 2'
    final: '\frac{18 - 3 \cdot 4}{1 + \frac{1}{2}} = \frac{6}{\frac{3}{2}} = 4'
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
        feedback: 'Nie mnożymy $4 \cdot 2$ przed dzieleniem! Dzielenie i mnożenie mają to samo pierwszeństwo i wykonujemy je od lewej do prawej: $12 : 4 = 3$, potem $3 \cdot 2 = 6$, i na końcu $20 - 6 = 14$.'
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
- **Kreska ułamkowa** działa jak ukryty nawias dla licznika i mianownika – w sumie nie wolno skracać jednego składnika.

- W ułamkach: przy dodawaniu szukasz wspólnego mianownika, przy mnożeniu mnożysz góra z górą i dół z dołem, a przy dzieleniu mnożysz przez odwrotność.
- Wszystko jasne? Przejdź do lekcji [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki).
