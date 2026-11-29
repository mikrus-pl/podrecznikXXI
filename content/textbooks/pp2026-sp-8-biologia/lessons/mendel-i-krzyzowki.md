---
title: 'Pierwsze prawo Mendla: geny, allele i krzyżówki'
requirements: ["8.1", "1.p1.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz znaczenie badań Gregora Mendla dla powstania genetyki,'
  - 'posłużysz się pojęciami: chromosom, gen, allel dominujący i recesywny, genotyp, fenotyp, homozygota i heterozygota,'
  - 'wyjaśnisz treść pierwszego prawa Mendla,'
  - 'zapiszesz i przeanalizujesz krzyżówkę jednogenową z użyciem szachownicy Punnetta.'
keywords: [Gregor Mendel, pierwsze prawo Mendla, chromosom, gen, allel, allel dominujący, allel recesywny, genotyp, fenotyp, homozygota, heterozygota, krzyżówka jednogenowa, szachownica Punnetta]
---

## Zagadka znikającego koloru

Dwoje rodziców ma brązowe oczy, a ich dziecko rodzi się z oczami niebieskimi. Albo jeszcze prościej – w ogrodzie krzyżujesz ze sobą dwie rośliny grochu o fioletowych kwiatach i nagle wśród ich potomstwa pojawiają się kwiaty czysto białe. Skąd wzięła się cecha, której nie było widać ani u mamy, ani u taty?

Jeszcze w XIX wieku większość uczonych sądziła, że cechy rodziców **mieszają się jak farby w kubku**: z fioletowego i białego powinien powstać bladofioletowy, a potem już nigdy nie dałoby się rozdzielić tych kolorów z powrotem.

Zagadkę rozwiązał zakonnik i nauczyciel przyrody z Brna, **Gregor Mendel**. Jego cierpliwe eksperymenty w klasztornym ogrodzie pokazały, że cechy nie zlewają się ze sobą – działają raczej jak **oddzielne cegiełki**, które mogą się ukryć na jedno pokolenie, a w następnym znów wyjść na światło dzienne.

## Ogród Gregora Mendla – narodziny genetyki

W latach 1856–1863 Gregor Mendel przeprowadził jedno z najsłynniejszych badań w historii biologii. Wybrał **groch zwyczajny** i nie był to przypadek:

- groch rośnie szybko i łatwo go uprawiać w dużych ilościach,
- ma wyraźne, jednoznaczne pary cech (nasiona żółte albo zielone, gładkie albo pomarszczone, kwiaty fioletowe albo białe – bez form pośrednich),
- badacz może dokładnie kontrolować, który kwiat zapyli który (przenosząc pyłek pędzelkiem).

Mendel policzył wyniki dla około **28 000 roślin grochu**! Zastosował statystykę tam, gdzie inni widzieli tylko przypadki.

```steps
title: Słynne doświadczenie Mendla z barwą nasion grochu
steps:
  - icon: 🌱
    title: Pokolenie wyjściowe (P)
    text: 'Mendel skrzyżował dwie czyste linie grochu: roślinę od pokoleń wydającą wyłącznie **żółte nasiona** z rośliną wydającą wyłącznie **zielone nasiona**.'
  - icon: 🟡
    title: Pierwsze pokolenie potomne (F1)
    text: 'Niespodzianka! **Wszystkie (100%)** nasiona w pokoleniu F1 były **żółte**. Zielony kolor zupełnie zniknął – nie powstały żadne nasiona żółtozielone.'
  - icon: 🟢
    title: Drugie pokolenie potomne (F2)
    text: 'Mendel pozwolił roślinom z pokolenia F1 zapylić się między sobą. W pokoleniu F2 zielony kolor nagle wrócił! Na każde **3 nasiona żółte** przypadało niemal dokładnie **1 nasiono zielone** (stosunek $3:1$).'
  - icon: 💡
    title: Wielki wniosek Mendla
    text: 'Skoro zielona cecha wróciła nienaruszona, to w roślinach F1 nie zniknęła – tylko została **przykryta** przez cechę żółtą. Każda roślina niesie więc po **dwa czynniki dziedziczne** dla jednej cechy: jeden od mamy i jeden od taty.'
done: Tak narodziła się genetyka!
```

```callout
kind: ciekawostka
title: Wyprzedził swoją epokę o 35 lat
text: 'Mendel ogłosił swoje odkrycia w 1865 roku, zanim ktokolwiek wiedział o DNA czy chromosomach. Współcześni mu uczeni początkowo nie zrozumieli znaczenia tych liczb. Dopiero w 1900 roku trzej badacze niezależnie potwierdzili jego wyniki i uznali Mendla za twórcę **genetyki**.'
```

## Słownik genetyki od zera

Dziś wiemy dokładnie, czym były tajemnicze „czynniki dziedziczne” Mendla. Poznaj osiem pojęć, bez których nie ruszymy dalej – każde z nich ma bardzo prosty sens.

Wyobraź sobie, że całe DNA w komórce to wielotomowa **encyklopedia instrukcji**.

- **Chromosom** – to jeden „tom” tej encyklopedii, czyli długa nić DNA ciasno nawinięta na białka. W komórkach ciała (somatycznych) chromosomy występują **parami**: jeden pochodzi z komórki jajowej mamy, drugi z plemnika taty. Człowiek ma 23 pary, czyli **46 chromosomów** w komórce ciała (a w komórkach rozrodczych – po 23 pojedyncze chromosomy).
- **Gen** – to konkretny „przepis” w encyklopedii: krótki odcinek DNA na chromosomie, który zawiera informację o jednej cesze (np. o barwie nasion grochu albo o rodzaju białka budującego włosy).
- **Allel** – to konkretna **wersja** tego samego genu. Gen barwy nasion grochu ma dwa allele: wersję na kolor żółty oraz wersję na kolor zielony. Ponieważ chromosomy tworzą pary, każdy organizm ma po **dwa allele** każdego genu (po jednym na każdym chromosomie z pary).

```callout
kind: definicja
title: Allel dominujący i allel recesywny
text: '**Allel dominujący** (zapisujemy wielką literą, np. $A$) ujawnia się w wyglądzie organizmu już wtedy, gdy występuje choć jedna jego kopia ($AA$ albo $Aa$). **Allel recesywny** (zapisujemy małą literą, np. $a$) ujawnia się dopiero wtedy, gdy organizm ma **dwie** jego kopie ($aa$), bo nie przykrywa go żaden allel dominujący.'
```

Teraz wystarczy już tylko połączyć zapis literowy z tym, co widać na zewnątrz:

- **Genotyp** – zestaw alleli zapisany w DNA organizmu (np. $AA$, $Aa$ lub $aa$). Tego nie widać gołym okiem – to „kod w środku”.
- **Fenotyp** – zestaw widocznych lub mierzalnych cech organizmu (np. żółte nasiona, zielone nasiona, ciemne oczy, wzrost). Fenotyp zależy od genotypu, ale – jak pamiętasz z poprzedniej lekcji – może na niego wpływać też środowisko.
- **Homozygota** (z gr. *homos* = taki sam) – organizm, który dla danej cechy ma **dwa jednakowe allele**:
  - **homozygota dominująca**: $AA$,
  - **homozygota recesywna**: $aa$.
- **Heterozygota** (z gr. *heteros* = różny) – organizm, który ma **dwa różne allele** tego genu: $Aa$. W fenotypie heterozygoty widać cechę dominującą, ale allel recesywny $a$ nadal w niej jest i może trafić do potomstwa!

Zobacz całe zestawienie na przykładzie barwy nasion grochu ($A$ – nasiona żółte, $a$ – nasiona zielone):

| genotyp | nazwa genotypu | jaki allel dochodzi do głosu? | fenotyp (widoczna cecha) |
|---|---|---|---|
| $AA$ | homozygota dominująca | dominujący ($A$) | nasiona żółte |
| $Aa$ | heterozygota | dominujący ($A$), a recesywny ($a$) jest ukryty | nasiona żółte |
| $aa$ | homozygota recesywna | recesywny ($a$), bo brak allelu $A$ | nasiona zielone |

```callout
kind: uwaga
title: Dominujący nie znaczy „lepszy” ani „częstszy”
text: 'Słowo „dominujący” w genetyce oznacza wyłącznie sposób ujawniania się allelu u heterozygoty ($Aa$). Allel dominujący nie jest ani zdrowszy, ani „silniejszy” – na przykład cecha posiadania sześciu palców u dłoni (polidaktylia) u ludzi jest dominująca, a mimo to występuje niezwykle rzadko.'
```

## Pierwsze prawo Mendla – prawo czystości gamet

Kiedy organizm wytwarza komórki rozrodcze (gamety: komórki jajowe lub plemniki, a u roślin ziarna pyłku i komórki jajowe), musi podzielić zestaw chromosomów dokładnie na pół. Gdyby tego nie zrobił, w każdym kolejnym pokoleniu liczba chromosomów podwajałaby się bez końca!

Właśnie o tym mówi **pierwsze prawo Mendla**:

```callout
kind: definicja
title: Pierwsze prawo Mendla (prawo czystości gamet)
text: 'Do każdej gamety (komórki rozrodczej) trafia **tylko jeden allel** z każdej pary alleli danego genu. Dlatego gamety są „czyste” pod względem danej cechy – niosą pojedynczą kopię genu.'
```

Co to oznacza w praktyce przy zapisywaniu krzyżówek?

- Homozygota dominująca **$AA$** wytwarza wyłącznie gamety z allelem **$A$**.
- Homozygota recesywna **$aa$** wytwarza wyłącznie gamety z allelem **$a$**.
- Heterozygota **$Aa$** wytwarza dwa rodzaje gamet w równej liczbie: połowa dostaje **$A$**, a druga połowa **$a$**.

## Krzyżówka jednogenowa krok po kroku

Krzyżówka jednogenowa pozwala przewidzieć, jakie genotypy i fenotypy – oraz z jakim prawdopodobieństwem – mogą pojawić się u potomstwa dla jednej cechy. Najwygodniej rozrysować ją w tabeli zwanej **szachownicą Punnetta**.

```scene
model: biologia/krzyzowka-mendla
title: Szachownica Punnetta – Ty wybierasz rodziców, scena liczy
caption: 'Allel $A$ (nasiona żółte) jest żółty, allel $a$ (nasiona zielone) – zielony. Wynik to prawdopodobieństwo dla każdego nasiona, a nie gwarancja dla czterech nasion.'
height: 480
start: steps
params: { tryb: gen, ojciec: AA, matka: aa, pokaz: 0 }
steps:
  - title: Dwie czyste linie
    text: 'Pierwsze doświadczenie Mendla. Rodzic 1 to homozygota dominująca $AA$ (nasiona żółte), rodzic 2 – homozygota recesywna $aa$ (nasiona zielone).'
    focus: rodzice
    state: { ojciec: AA, matka: aa, pokaz: 0 }
  - title: Do gamety trafia jeden allel
    text: 'Para alleli rozdziela się: każda gameta dostaje **tylko jeden**. Rodzic $AA$ może dać wyłącznie $A$, rodzic $aa$ – wyłącznie $a$.'
    focus: gamety
    state: { ojciec: AA, matka: aa, pokaz: 1 }
  - title: Gamety się łączą
    text: 'Każde pole to połączenie gamety z góry z gametą z boku. Wielką literę zapisujemy pierwszą. We wszystkich polach wychodzi to samo: $Aa$.'
    state: { ojciec: AA, matka: aa, pokaz: 2 }
  - title: 'Pokolenie F1: same żółte'
    text: 'Wszystkie rośliny to heterozygoty $Aa$ o żółtych nasionach. Allel $a$ nie zniknął – jest w każdej z nich, tylko ukryty.'
    state: { ojciec: AA, matka: aa, pokaz: 3 }
  - title: Krzyżujemy dwie heterozygoty
    text: 'Teraz rodzicami są dwie rośliny z F1: $Aa \times Aa$. Każda tworzy **dwa rodzaje gamet**: połowa niesie $A$, połowa $a$. Zanim przejdziesz dalej, spróbuj wypełnić cztery pola w zeszycie.'
    state: { ojciec: Aa, matka: Aa, pokaz: 1 }
  - title: Zielone wracają
    text: 'W jednym polu spotkały się dwa allele $a$ – stąd homozygota recesywna $aa$ o zielonych nasionach. Policz pola: ile jest $AA$, ile $Aa$, ile $aa$?'
    state: { ojciec: Aa, matka: Aa, pokaz: 2 }
  - title: 'Stosunek 1 : 2 : 1 i 3 : 1'
    text: 'Genotypy: $1\ AA : 2\ Aa : 1\ aa$. Fenotypy: $3$ żółte $: 1$ zielone, czyli $75\%$ i $25\%$ – dokładnie to, co policzył Mendel w pokoleniu F2.'
    state: { ojciec: Aa, matka: Aa, pokaz: 3 }
  - title: Twoja kolej
    text: 'Zmień genotypy rodziców pod sceną. Sprawdź $Aa \times aa$ – a potem poszukaj par, z których nigdy nie powstanie zielone nasiono.'
    state: { ojciec: Aa, matka: aa, pokaz: 3 }
parts:
  - id: rodzice
    name: Rodzice
    text: 'Dwie rośliny grochu. Każda ma **dwa allele** genu barwy nasion: $A$ (nasiona żółte) albo $a$ (nasiona zielone).'
  - id: gamety
    name: Gamety
    text: 'Komórki rozrodcze. Do każdej trafia **tylko jeden allel** z pary – to pierwsze prawo Mendla. Heterozygota $Aa$ tworzy po połowie gamety $A$ i $a$.'
  - id: szachownica
    name: Szachownica Punnetta
    text: 'Każde pole to jedno możliwe połączenie gamet. Cztery pola są jednakowo prawdopodobne – każde to $25\%$.'
  - id: licznik
    name: Wynik krzyżówki
    text: 'Stosunek genotypów i fenotypów policzony z czterech pól. To prawdopodobieństwo dla każdego kolejnego potomka, a nie gwarancja dla małej grupy.'
controls:
  - id: ojciec
    label: Rodzic 1
    type: choice
    value: AA
    options: [{ value: AA, label: AA }, { value: Aa, label: Aa }, { value: aa, label: aa }]
  - id: matka
    label: Rodzic 2
    type: choice
    value: aa
    options: [{ value: AA, label: AA }, { value: Aa, label: Aa }, { value: aa, label: aa }]
  - { id: pokaz, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
```

Prześledźmy najpierw **pierwsze doświadczenie Mendla** ($AA \times aa$), a zaraz potem słynną krzyżówkę **dwóch heterozygot** ($Aa \times Aa$).

### Przykład 1: Homozygota dominująca × homozygota recesywna (AA × aa)

- Oznaczenia: $A$ – żółte nasiona, $a$ – zielone nasiona.
- Pokolenie rodzicielskie (P): $AA \times aa$.
- Gamety: rodzic $AA$ tworzy gamety $A$ i $A$; rodzic $aa$ tworzy gamety $a$ i $a$.

| gamety | $A$ | $A$ |
|---|---|---|
| **$a$** | $Aa$ | $Aa$ |
| **$a$** | $Aa$ | $Aa$ |

**Wynik w pokoleniu F1:** wszystkie potomne rośliny ($100\%$) mają genotyp **$Aa$** (heterozygoty) i fenotyp **żółte nasiona**. Dokładnie tak zaobserwował Mendel!

### Przykład 2: Dwie heterozygoty (Aa × Aa)

Teraz skrzyżujmy dwie żółtonasienne rośliny z pokolenia F1. Przejdź przez zapis krok po kroku:

```steps
title: Jak rozwiązać krzyżówkę Aa × Aa w pięciu krokach
steps:
  - icon: 1️⃣
    title: Wypisz oznaczenia alleli
    text: 'Zawsze zacznij od legendy: $A$ – allel dominujący (żółte nasiona), $a$ – allel recesywny (zielone nasiona).'
  - icon: 2️⃣
    title: Zapisz genotypy rodziców (P)
    text: 'Oba osobniki są heterozygotami: $P: Aa \times Aa$.'
  - icon: 3️⃣
    title: Wyznacz gamety (I prawo Mendla)
    text: 'Każda heterozygota $Aa$ dzieli swoją parę alleli na dwa typy gamet: $A$ oraz $a$.'
  - icon: 4️⃣
    title: Wypełnij szachownicę Punnetta
    text: 'W górnym wierszu wpisz gamety jednego rodzica ($A$, $a$), w lewej kolumnie gamety drugiego ($A$, $a$), a w kratkach połącz litery. Wielką literę zawsze pisz jako pierwszą ($Aa$, nie $aA$).'
  - icon: 5️⃣
    title: Odczytaj genotypy, fenotypy i prawdopodobieństwa
    text: 'Policz kratki w tabeli i podaj stosunek liczbowy oraz procenty (każda z 4 kratek to $25\%$).'
done: Zobacz tabelę poniżej!
```

| gamety | $A$ | $a$ |
|---|---|---|
| **$A$** | $AA$ (żółte) | $Aa$ (żółte) |
| **$a$** | $Aa$ (żółte) | $aa$ (zielone) |

Odczytujemy wynik pokolenia F2:

- **Genotypy:** $1\ AA : 2\ Aa : 1\ aa$ (czyli $25\%\ AA$, $50\%\ Aa$, $25\%\ aa$).
- **Fenotypy:** $3$ żółte : $1$ zielone (czyli **$75\%$ żółtych** i **$25\%$ zielonych**).

```callout
kind: wskazowka
title: Ważne przy prawdopodobieństwie!
text: 'Wynik $75\%$ i $25\%$ oznacza **szansę przy każdym kolejnym potomku**, a nie sztywną gwarancję dla małej rodziny. Jeśli rodzina ma czworo dzieci, nie musi to być dokładnie 3 do 1 – tak jak przy czterech rzutach monetą mogą wypaść cztery orły. Stosunek $3:1$ wychodzi idealnie dopiero przy dużych liczbach, jak u Mendla z tysiącami ziaren grochu.'
```

## Poćwicz pojęcia i krzyżówki

```flashcards
title: Osiem najważniejszych pojęć genetyki
cards:
  - { front: 'chromosom', back: 'Ciasno zwinięta nić DNA na białkach w jądrze komórkowym. W komórkach ciała chromosomy tworzą pary.' }
  - { front: 'gen', back: 'Odcinek DNA zawierający instrukcję dotyczącą jednej cechy lub jednego białka.' }
  - { front: 'allel', back: 'Jedna z wersji tego samego genu (np. allel na żółte lub zielone nasiona).' }
  - { front: 'allel dominujący', back: 'Wersja genu (wielka litera, np. $A$), która ujawnia się w fenotypie u homozygoty $AA$ i heterozygoty $Aa$.' }
  - { front: 'allel recesywny', back: 'Wersja genu (mała litera, np. $a$), która ujawnia się w fenotypie dopiero u homozygoty $aa$.' }
  - { front: 'genotyp', back: 'Zestaw alleli danego organizmu zapisany w jego DNA, np. $AA$, $Aa$, $aa$.' }
  - { front: 'fenotyp', back: 'Zestaw obserwowanych cech organizmu (wygląd, funkcjonowanie), zależny od genotypu i środowiska.' }
  - { front: 'homozygota i heterozygota', back: 'Homozygota ma dwa jednakowe allele ($AA$ lub $aa$); heterozygota ma dwa różne allele ($Aa$).' }
```

```match
title: Rozpoznaj zapis genetyczny
task: Połącz zapis lub opis po lewej z właściwym pojęciem po prawej.
pairs:
  - { left: '$BB$', right: 'homozygota dominująca' }
  - { left: '$Bb$', right: 'heterozygota' }
  - { left: '$bb$', right: 'homozygota recesywna' }
  - { left: '„Brązowe oczy” lub „gładkie nasiona”', right: 'fenotyp' }
  - { left: 'Do jednej gamety trafia tylko $B$ albo tylko $b$', right: 'pierwsze prawo Mendla' }
```

```reveal
title: Zadanie 1 – krzyżówka z oczami
prompt: 'W uproszczonym modelu szkolnym przyjmujemy, że allel brązowych oczu ($B$) dominuje nad allelem niebieskich oczu ($b$). Mama ma oczy niebieskie, a tata ma oczy brązowe i jest heterozygotą. Zapisz krzyżówkę i oblicz prawdopodobieństwo, że ich dziecko będzie miało oczy niebieskie.'
hint: 'Skoro mama ma cechę recesywną (niebieskie oczy), musi być homozygotą recesywną – ma więc genotyp $bb$. Tata jest heterozygotą ($Bb$).'
answer: |
  **Oznaczenia:** $B$ – oczy brązowe, $b$ – oczy niebieskie.
  **Pokolenie P:** $bb \times Bb$.
  **Gamety:** mama tylko $b$ (zapisujemy $b$, $b$); tata $B$ oraz $b$.

  | gamety | $B$ | $b$ |
  |---|---|---|
  | **$b$** | $Bb$ (brązowe) | $bb$ (niebieskie) |
  | **$b$** | $Bb$ (brązowe) | $bb$ (niebieskie) |

  **Wynik:**
  - Genotypy: $50\%\ Bb$, $50\%\ bb$ (stosunek $1:1$).
  - Fenotypy: $50\%$ oczy brązowe, **$50\%$ oczy niebieskie**.
  Prawdopodobieństwo urodzenia dziecka o niebieskich oczach wynosi **$50\%$**.
```

```reveal
title: Zadanie 2 – detektyw genetyczny (kwiaty grochu)
prompt: 'U grochu allel fioletowych kwiatów ($F$) dominuje nad allelem białych kwiatów ($f$). Skrzyżowano dwie rośliny o fioletowych kwiatach. Wśród potomstwa wyrosły 74 rośliny o kwiatach fioletowych i 26 roślin o kwiatach białych. Podaj genotypy obu roślin rodzicielskich i wyjaśnij, skąd to wiadomo.'
hint: 'Zwróć uwagę na stosunek $74:26$ – jest bardzo bliski stosunkowi $3:1$. Aby pojawiło się potomstwo o białych kwiatach ($ff$), oboje rodzice muszą mieć ukryty allel $f$.'
answer: |
  Obie rośliny rodzicielskie muszą być **heterozygotami ($Ff$)**.

  Uzasadnienie: potomstwo o białych kwiatach ma genotyp **$ff$** – jeden allel $f$ dostało od pierwszego rodzica, a drugi $f$ od drugiego. Ponieważ oba osobniki rodzicielskie miały kwiaty fioletowe, każdy z nich musiał mieć także allel dominujący $F$.

  | gamety | $F$ | $f$ |
  |---|---|---|
  | **$F$** | $FF$ (fioletowe) | $Ff$ (fioletowe) |
  | **$f$** | $Ff$ (fioletowe) | $ff$ (białe) |

  Krzyżówka $Ff \times Ff$ daje stosunek fenotypów $3:1$ ($75\%$ fioletowych i $25\%$ białych), co świetnie zgadza się z wynikiem $74:26$.
```

## Sprawdź się

```quiz
title: Pięć pytań z genetyki Mendla
questions:
  - question: Jaką najważniejszą zasadę opisuje pierwsze prawo Mendla?
    options:
      - text: Podczas powstawania gamet para alleli rozdziela się tak, że do każdej gamety trafia tylko jeden allel danego genu.
        correct: true
      - text: Wszystkie cechy rodziców mieszają się u potomstwa dokładnie po połowie jak farby.
        feedback: Mendel właśnie obalił hipotezę mieszania się cech jak farb!
      - text: Allel recesywny znika bezpowrotnie po pierwszym pokoleniu.
        feedback: Allel recesywny może pozostać ukryty w heterozygocie i ujawnić się w kolejnym pokoleniu.
    explanation: Pierwsze prawo Mendla nazywamy prawem czystości gamet – każda gameta niesie po jednym allelu z pary.
  - question: Który zestaw słów poprawnie opisuje genotyp $Dd$ (gdzie $D$ to allel dominujący, a $d$ – recesywny)?
    options:
      - text: Heterozygota; w fenotypie ujawni się cecha dominująca.
        correct: true
      - text: Homozygota dominująca; w fenotypie ujawni się cecha dominująca.
        feedback: Homozygota ma dwa jednakowe allele ($DD$ albo $dd$), a tu są dwa różne.
      - text: Heterozygota; w fenotypie ujawni się cecha recesywna.
        feedback: W heterozygocie $Dd$ allel dominujący $D$ przykrywa działanie allelu recesywnego $d$.
    explanation: Dwa różne allele oznaczają heterozygotę, a obecność choć jednego allelu dominującego decyduje o fenotypie.
  - question: Jakie rodzaje gamet wytworzy roślina o genotypie $aa$?
    options:
      - text: Wyłącznie gamety z allelem $a$.
        correct: true
      - text: Połowę gamet z allelem $A$ i połowę z allelem $a$.
        feedback: Ten organizm w ogóle nie ma allelu $A$, więc nie może go przekazać do gamet.
      - text: Gamety z parą alleli $aa$.
        feedback: Zgodnie z I prawem Mendla do gamety trafia tylko jeden allel, a nie cała para.
    explanation: Homozygota recesywna $aa$ produkuje jeden rodzaj gamet – wszystkie zawierają allel $a$.
  - question: 'Skrzyżowano dwa osobniki o genotypach $Aa \times Aa$. Jaka część potomstwa będzie statystycznie **homozygotą recesywną ($aa$)**?'
    options:
      - text: '25% (1 na 4)'
        correct: true
      - text: '50% (2 na 4)'
        feedback: '50% potomstwa w krzyżówce $Aa \times Aa$ to heterozygoty $Aa$.'
      - text: '75% (3 na 4)'
        feedback: '75% to odsetek osobników o fenotypie dominującym ($AA$ oraz $Aa$ razem).'
    explanation: 'Szachownica Punnetta dla $Aa \times Aa$ daje cztery równe pola: $AA$, $Aa$, $Aa$, $aa$. Tylko jedno pole (25%) to $aa$.'
  - question: Dlaczego wybór grochu zwyczajnego był tak trafny w badaniach Gregora Mendla?
    multiple: true
    options:
      - { text: 'Groch ma wyraźne, kontrastowe cechy (np. żółte lub zielone nasiona).', correct: true }
      - { text: 'Można łatwo kontrolować zapylanie i szybko uzyskać wiele pokoleń.', correct: true }
      - { text: 'Można wyhodować tysiące roślin, co pozwala policzyć wiarygodne proporcje.', correct: true }
      - { text: 'Groch nie ma w ogóle DNA ani chromosomów.', feedback: 'Groch – jak każda roślina – ma DNA i chromosomy w jądrach komórkowych.' }
    explanation: Dobry obiekt badawczy i wielka liczba obserwacji pozwoliły Mendlowi odkryć uniwersalne prawa dziedziczenia.
```

## Podsumowanie

- **Gregor Mendel**, badając tysiące roślin grochu zwyczajnego, odkrył matematyczne zasady dziedziczenia cech i położył fundamenty **genetyki**.
- DNA w jądrze tworzy **chromosomy** (w komórkach ciała występujące parami). Odcinek DNA odpowiedzialny za cechę to **gen**, a jego warianty to **allele**: dominujący ($A$) i recesywny ($a$).
- **Genotyp** to zestaw alleli ($AA$ – homozygota dominująca, $Aa$ – heterozygota, $aa$ – homozygota recesywna), a **fenotyp** to widoczna cecha organizmu.
- **Pierwsze prawo Mendla** głosi, że do każdej gamety trafia tylko **jeden allel** z każdej pary.
- **Szachownica Punnetta** pozwala krok po kroku wyznaczyć prawdopodobieństwo genotypów i fenotypów potomstwa w krzyżówkach jednogenowych (np. $Aa \times Aa$ daje $3:1$ w fenotypach i $1:2:1$ w genotypach).
