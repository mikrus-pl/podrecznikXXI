---
title: "Modele reakcji: przestawiamy klocki atomów"
requirements: ["III.2", "II.9"]
minutes: 45
status: szkic
goals:
  - 'zbudujesz i narysujesz modele cząsteczek substratów oraz produktów dla prostych reakcji chemicznych,'
  - 'zilustrujesz za pomocą modeli zbilansowane równanie reakcji, dbając o zachowanie liczby kulek każdego koloru,'
  - 'odczytasz gotowe równanie reakcji chemicznej bezpośrednio z rysunku modeli cząsteczek,'
  - 'powiążesz liczbę połączeń przy każdej kulce z wartościowością pierwiastka.'
keywords: [model cząsteczki, model reakcji chemicznej, wiązanie chemiczne, wartościowość, bilans atomów]
---

## Klocki, z których zbudowany jest świat

Wyobraź sobie, że masz na biurku dokładnie cztery białe klocki i dwa czerwone. Zbudowano z nich małe pojazdy, a po chwili rozkładasz wszystko na pojedyncze elementy i składasz domek. Choć konstrukcja wygląda zupełnie inaczej niż wcześniej, na stole wciąż leżą **dokładnie cztery białe klocki i dokładnie dwa czerwone** – żaden nie zniknął pod dywanem i żaden nie pojawił się z powietrza!

Dokładnie tak wygląda każda reakcja chemiczna na poziomie atomów. Modele kulkowo-pręcikowe pozwalają „zobaczyć” gołym okiem to, co w równaniach zapisujemy literami i cyframi: podczas reakcji **stare połączenia (pręciki) pękają, a te same kolorowe kulki (atomowe klocki) łączą się w nowe cząsteczki**.

## Tajny kod kolorów i liczba połączeń

Chemicy na całym świecie umówili się na wspólny kod kolorów dla modeli cząsteczek (nazywany standardem CPK). Dzięki niemu nawet bez podpisów od razu rozpoznajesz, który pierwiastek trzymasz w ręku. Równie ważna jest liczba pręcików (wiązań) wychodzących z każdej kulki – odpowiada ona **wartościowości pierwiastka**, którą znasz z poprzednich rozdziałów!

| Pierwiastek | Symbol | Kolor kulki w modelu | Wartościowość (liczba wiązań) | Przykładowa cząsteczka |
| :--- | :--- | :--- | :--- | :--- |
| Wodór | $\text{H}$ | Biały (mała kulka) | I (1 połączenie) | $\text{H}_2$, $\text{H}_2\text{O}$, $\text{HCl}$ |
| Chlor | $\text{Cl}$ | Zielony | I (1 połączenie) | $\text{Cl}_2$, $\text{HCl}$ |
| Tlen | $\text{O}$ | Czerwony | II (2 połączenia) | $\text{O}_2$, $\text{H}_2\text{O}$, $\text{CO}_2$ |
| Azot | $\text{N}$ | Niebieski | III (3 połączenia) | $\text{N}_2$, $\text{NH}_3$ |
| Węgiel | $\text{C}$ | Czarny | IV (4 połączenia) | $\text{CH}_4$, $\text{CO}_2$ |

```callout
kind: zapamietaj
title: Dwie żelazne zasady każdego modelu reakcji
text: '1. **Zgadza się liczba kulek:** po lewej i po prawej stronie strzałki musi leżeć **dokładnie tyle samo kulek każdego koloru** (to graficzny obraz bilansowania równania!). 2. **Zgadza się liczba wiązań:** przy białej kulce $\text{H}$ i zielonej $\text{Cl}$ rysujemy zawsze $1$ kreskę, przy czerwonej $\text{O}$ zawsze $2$, przy niebieskiej $\text{N}$ zawsze $3$, a przy czarnej $\text{C}$ zawsze $4$.'
```

## Cztery klasyczne reakcje w modelach

```scene
model: chemia/bilans-i-masa-reakcji
title: Przebudowa klocków – cztery reakcje w modelach
caption: 'Kolory kulek jak w tabeli powyżej. Klikaj „rozłącz wiązania” i „złóż produkty” – licznik pilnuje, czy żadna kulka nie zginęła. Model jest płaski i umowny.'
height: 460
params: { widok: model }
controls:
  - id: reakcja
    label: Reakcja
    type: choice
    value: chlorowodor
    options:
      - { value: chlorowodor, label: '1. chlorowodór' }
      - { value: woda, label: '2. woda' }
      - { value: amoniak, label: '3. amoniak' }
      - { value: metan, label: '4. spalanie metanu' }
steps:
  - title: Wodór i chlor
    text: 'Jedna cząsteczka wodoru (dwie białe kulki) i jedna cząsteczka chloru (dwie zielone). Każdą parę trzyma jedno wiązanie.'
    state: { reakcja: chlorowodor, etap: 0 }
  - title: Wiązania pękają
    text: 'Oba wiązania pękły. Na środku leżą te same cztery kulki – spójrz na licznik.'
    state: { reakcja: chlorowodor, etap: 1 }
  - title: Nowe pary
    text: 'Każda biała kulka łączy się z zieloną. Z tych samych czterech kulek powstały dwie cząsteczki chlorowodoru.'
    state: { reakcja: chlorowodor, etap: 2 }
  - title: Dlaczego dwie cząsteczki wodoru?
    text: 'W cząsteczce tlenu są dwie czerwone kulki złączone wiązaniem **podwójnym**. Każda z nich potrzebuje dwóch białych kulek – razem czterech.'
    state: { reakcja: woda, etap: 0 }
  - title: Dwie cząsteczki wody
    text: 'Żadna czerwona kulka nie została sama. Przy każdym atomie tlenu są dwa wiązania – tak samo jak wcześniej w $\text{O}_2$.'
    state: { reakcja: woda, etap: 2 }
  - title: Potrójne wiązanie azotu
    text: 'Dwie niebieskie kulki trzymają się aż trzema wiązaniami. Po rozłączeniu każda potrzebuje trzech białych kulek.'
    state: { reakcja: amoniak, etap: 0 }
  - title: Twoja kolej – spalanie metanu
    text: 'Rozłącz wiązania i złóż produkty. Zanim klikniesz, przewidź: z kim połączy się czarna kulka węgla, a z kim białe kulki wodoru?'
    state: { reakcja: metan, etap: 0 }
parts:
  - id: substraty
    name: Substraty
    text: 'Cząsteczki przed reakcją. Liczba przed wzorem mówi, ile osobnych cząsteczek trzeba ułożyć.'
  - id: strzalka
    name: Strzałka
    text: 'Kierunek reakcji: od substratów do produktów.'
  - id: produkty
    name: Produkty
    text: 'Cząsteczki po reakcji – złożone z **tych samych kulek**, tylko inaczej połączonych.'
  - id: licznik
    name: Inwentaryzacja kulek
    text: 'Liczba kulek każdego koloru po lewej i po prawej stronie. W poprawnym modelu zawsze jest równo.'
```

Przyjrzyj się czterem reakcjom rozrysowanym krok po kroku. W naszych schematach pojedyncze wiązanie oznaczamy `-` (lub `/` i `|`), podwójne `=`, a potrójne `===`. Każdej reakcji towarzyszy szybka „inwentaryzacja kulek”.

### 1. Synteza chlorowodoru: H₂ + Cl₂ → 2 HCl

Najprostsza wymiana partnerów: jedna cząsteczka wodoru (dwie białe kulki) spotyka jedną cząsteczkę chloru (dwie zielone kulki). Oba pojedyncze wiązania pękają, a każda biała kulka chwyta za rękę jedną zieloną.

```text
  SUBSTRATY                                    PRODUKTY

  (H)-(H)      +      (Cl)-(Cl)      --->      (H)-(Cl)      (H)-(Cl)
  [białe]             [zielone]                [biała+ziel.] [biała+ziel.]

  Inwentaryzacja kulek:
  Lewa strona:  2 białe (H), 2 zielone (Cl)
  Prawa strona: 2 białe (H), 2 zielone (Cl)  ->  RÓWNO!
```

### 2. Synteza wody: 2 H₂ + O₂ → 2 H₂O

Dlaczego nie można złożyć jednej cząsteczki wody z jednej cząsteczki $\text{H}_2$ i jednej cząsteczki $\text{O}_2$? Model natychmiast daje odpowiedź: po wykorzystaniu jednej czerwonej kulki druga zostałaby samotna! Potrzeba więc **dwóch** cząsteczek wodoru, żeby każda z dwóch czerwonych kulek dostała swoją parę białych.

```text
  SUBSTRATY                                      PRODUKTY

  (H)-(H)                                            (O)            (O)
                +      (O)=(O)        --->           / \            / \
  (H)-(H)              [podwójne]                  (H) (H)        (H) (H)
  [2 pary H]           [2 czerwone]                [2 cząsteczki wody]

  Inwentaryzacja kulek:
  Lewa strona:  4 białe (H), 2 czerwone (O)
  Prawa strona: 4 białe (H), 2 czerwone (O)  ->  RÓWNO!
```

Sprawdź też kreski (wiązania): w cząsteczce $\text{O}_2$ między czerwonymi kulkami jest wiązanie **podwójne** (`=`), więc każdy atom tlenu ma dokładnie $2$ połączenia – tak samo jak w cząsteczce wody!

### 3. Synteza amoniaku: N₂ + 3 H₂ → 2 NH₃

Azot ma wartościowość III, więc w cząsteczce $\text{N}_2$ dwie niebieskie kulki trzymają się mocno aż trzema wiązaniami (wiązanie potrójne `===`). Kiedy się rozłączą, każda niebieska kulka potrzebuje aż trzech białych kulek wodoru. Dwie niebieskie kulki potrzebują więc $2 \cdot 3 = 6$ białych kulek, czyli dokładnie **trzech** cząsteczek $\text{H}_2$.

```text
  SUBSTRATY                                         PRODUKTY

                    (H)-(H)                             (N)          (N)
  (N)===(N)    +    (H)-(H)           --->             / | \        / | \
  [potrójne]        (H)-(H)                          (H)(H)(H)    (H)(H)(H)
  [2 nieb.]         [3 pary H]                       [2 cząsteczki amoniaku]

  Inwentaryzacja kulek:
  Lewa strona:  2 niebieskie (N), 6 białych (H)
  Prawa strona: 2 niebieskie (N), 6 białych (H)  ->  RÓWNO!
```

### 4. Spalanie metanu: CH₄ + 2 O₂ → CO₂ + 2 H₂O

Oto najciekawsza układanka! Czarna kulka węgla trzyma cztery białe kulki wodoru, a obok czekają dwie dwuatomowe cząsteczki tlenu. Po rozpadzie wszystkich wiązań węgiel (4 wiązania) łączy się podwójnymi wiązaniami z dwiema czerwonymi kulkami tlenu, tworząc liniową cząsteczkę $\text{CO}_2$, a dwie pozostałe czerwone kulki zabierają po dwie białe kulki wodoru, tworząc dwie cząsteczki wody.

```text
  SUBSTRATY                                              PRODUKTY

       (H)
        |             (O)=(O)                                          (O)   (O)
  (H)--(C)--(H)  +                    --->   (O)=(C)=(O)      +        / \   / \
        |             (O)=(O)                                        (H) (H)(H) (H)
       (H)            [2 cząst. O2]          [1 cząst. CO2]          [2 cząst. H2O]
  [1 cząst. CH4]

  Inwentaryzacja kulek:
  Lewa strona:  1 czarna (C), 4 białe (H), 4 czerwone (O)
  Prawa strona: 1 czarna (C), 4 białe (H), 4 czerwone (O)  ->  RÓWNO!
```

```steps
title: 'Jak narysować lub zbudować model dowolnej reakcji?'
steps:
  - icon: 1
    title: 'Zbilansuj równanie na papierze'
    text: 'Zanim sięgniesz po kulki lub kredki, upewnij się, że równanie ma poprawne współczynniki stechiometryczne (np. $\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$).'
  - icon: 2
    title: 'Zbuduj wszystkie cząsteczki substratów'
    text: 'Współczynnik przed wzorem mówi, ile osobnych cząsteczek tego rodzaju układasz po lewej stronie strzałki. Pamiętaj o liczbie wiązań (np. podwójne w $\text{O}_2$ i $\text{CO}_2$, potrójne w $\text{N}_2$).'
  - icon: 3
    title: 'Przenieś tę samą pulę kulek na prawą stronę'
    text: 'Jeśli budujesz model fizycznie (z zestawu lub z plasteliny i wykałaczek), rozłóż substraty na osobne kulki i złóż z nich **dokładnie wszystkie** cząsteczki produktów. Nie może zostać żadna luźna kulka!'
  - icon: 4
    title: 'Zrób kontrolę jakości'
    text: 'Policz kulki każdego koloru po obu stronach i sprawdź liczbę wiązań przy każdej kulce. Jeśli wszystko się zgadza – model jest bezbłędny!'
done: Umiem budować modele reakcji!
```

```callout
kind: wskazowka
title: Domowy zestaw modelarski w 5 minut!
text: 'Nie trzeba profesjonalnego zestawu laboratoryjnego, żeby poczuć chemię w dłoniach. Wystarczy **plastelina w kilku kolorach** (albo kolorowe żelki!) oraz **wykałaczki** jako wiązania chemiczne. Zrób $4$ małe białe kulki, $4$ czerwone i $1$ czarną, złóż z nich $\text{CH}_4$ i $\text{2 O}_2$, a potem rozbierz je i złóż $\text{CO}_2$ oraz $\text{2 H}_2\text{O}$ bez dokładania choćby jednej kulki!'
```

## Odczytaj równanie z rysunku modeli

Chemik potrafi pracować w obie strony: nie tylko rysuje modele z równania, ale też **odczytuje równanie bezpośrednio z rysunku modeli**. Spróbuj swoich sił w trzech zadaniach!

### Ćwiczenie 1 – Zagadkowy rozkład z apteczki

```text
  (H)-(O)-(O)-(H)                                (O)        (O)
                          --->       (O)=(O)  +  / \        / \
  (H)-(O)-(O)-(H)                              (H) (H)    (H) (H)
```

```reveal
title: 'Zadanie 1 – Odczytaj równanie z powyższego modelu'
prompt: 'Na powyższym rysunku białe kulki oznaczają atomy wodoru ($\text{H}$), a czerwone – atomy tlenu ($\text{O}$). Odczytaj i zapisz zbilansowane równanie tej reakcji chemicznej.'
hint: 'Policz atomy w jednej cząsteczce po lewej stronie (dwa białe, dwa czerwone – co to za wzór?) oraz sprawdź, ile takich całych cząsteczek stoi przed strzałką.'
answer: 'Po lewej stoją **dwie** cząsteczki o wzorze $\text{H}_2\text{O}_2$ (nadtlenek wodoru). Po prawej stoi **jedna** cząsteczka $\text{O}_2$ (tlen) oraz **dwie** cząsteczki $\text{H}_2\text{O}$ (woda). Zbilansowane równanie: **$\text{2 H}_2\text{O}_2 \to \text{2 H}_2\text{O} + \text{O}_2$**.'
```

### Ćwiczenie 2 – Spalanie węgla na grillu

```text
  (C)     +     (O)=(O)     --->     (O)=(C)=(O)
[czarna]       [czerwone]            [czarna i 2 czerwone]
```

```reveal
title: 'Zadanie 2 – Odczytaj równanie i sprawdź bilans kulek'
prompt: 'Zapisz równanie reakcji przedstawionej na powyższym modelu (czarna kulka = $\text{C}$, czerwona = $\text{O}$) oraz podaj liczbę kulek każdego koloru po obu stronach strzałki.'
hint: 'Po lewej stoi jeden samotny atom węgla i jedna dwuatomowa cząsteczka tlenu.'
answer: 'Równanie reakcji: **$\text{C} + \text{O}_2 \to \text{CO}_2$**. Inwentaryzacja: po lewej $1$ czarna kulka ($\text{C}$) i $2$ czerwone ($\text{O}$); po prawej $1$ czarna i $2$ czerwone. Węgiel w $\text{CO}_2$ ma $4$ wiązania (dwa podwójne), a każdy tlen po $2$ wiązania.'
```

```reveal
title: 'Zadanie 3 – Wykryj błąd w modelu ucznia!'
prompt: 'Uczeń narysował model reakcji syntezy wody w taki sposób: `(H)-(H) + (O)=(O) ---> (H)-(O)-(H)`. Dlaczego ten model jest błędny i czego w nim brakuje?'
hint: 'Policz czerwone kulki po obu stronach strzałki!'
answer: 'Po lewej stronie są **$2$ czerwone kulki tlenu**, a po prawej tylko **$1$ czerwona kulka** – jeden atom tlenu zniknął! Aby poprawić model, trzeba dorysować po lewej drugą cząsteczkę wodoru `(H)-(H)`, a po prawej drugą cząsteczkę wody `(H)-(O)-(H)`. Wtedy model odpowiada poprawnemu równaniu $\text{2 H}_2 + \text{O}_2 \to \text{2 H}_2\text{O}$.'
```

```match
title: 'Dopasuj model cząsteczki do wzoru i liczby wiązań'
task: 'Połącz każdy schemat modelu z opisem cząsteczki.'
pairs:
  - { left: '`(O)=(C)=(O)`', right: 'Cząsteczka $\text{CO}_2$ – dwa wiązania podwójne' }
  - { left: '`(N)===(N)`', right: 'Cząsteczka $\text{N}_2$ – jedno wiązanie potrójne' }
  - { left: '`(H)-(Cl)`', right: 'Cząsteczka $\text{HCl}$ – jedno wiązanie pojedyncze' }
  - { left: '`(O)=(O)`', right: 'Cząsteczka $\text{O}_2$ – jedno wiązanie podwójne' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się – modele reakcji chemicznych'
questions:
  - question: 'Ile białych kulek (wodoru) i ile niebieskich kulek (azotu) potrzeba do zbudowania substratów modelu reakcji $\text{N}_2 + \text{3 H}_2 \to \text{2 NH}_3$?'
    options:
      - text: '$2$ niebieskie i $2$ białe'
        feedback: 'Spójrz na współczynnik $3$ przed $\text{H}_2$: trzy pary białych kulek to więcej niż $2$.'
      - text: '$1$ niebieska i $3$ białe'
        feedback: 'Z jednej niebieskiej kulki nie zbudujesz cząsteczki $\text{N}_2$!'
      - text: '$2$ niebieskie i $6$ białych'
        correct: true
      - text: '$4$ niebieskie i $6$ białych'
        feedback: 'Przed $\text{N}_2$ stoi współczynnik $1$, więc w substratach jest jedna cząsteczka $\text{N}_2$ ($2$ niebieskie kulki).'
    explanation: 'Jedna cząsteczka $\text{N}_2$ to $2$ niebieskie kulki, a trzy cząsteczki $\text{H}_2$ to $3 \cdot 2 = 6$ białych kulek. Po prawej te same kulki tworzą dwie cząsteczki $\text{NH}_3$.'
  - question: 'Co w modelu reakcji chemicznej oznacza fakt, że po obu stronach strzałki leży dokładnie tyle samo kulek każdego koloru?'
    options:
      - text: 'Że cząsteczki substratów i produktów mają taki sam kształt.'
        feedback: 'Kształt cząsteczek zmienia się diametralnie – np. liniowe $\text{H}_2$ i $\text{O}_2$ tworzą załamaną cząsteczkę $\text{H}_2\text{O}$.'
      - text: 'Że w reakcji atomy nie giną ani nie powstają z niczego – tylko zmieniają sposób połączenia.'
        correct: true
      - text: 'Że reakcja w ogóle nie zaszła.'
        feedback: 'Reakcja zaszła, ponieważ zmieniły się połączenia między kulkami i powstały nowe cząsteczki.'
      - text: 'Że wszystkie cząsteczki mają identyczną masę.'
        feedback: 'Cząsteczki $\text{H}_2$ i $\text{O}_2$ mają zupełnie różne masy, ale łączna liczba atomów każdego pierwiastka pozostaje stała.'
    explanation: 'Podczas reakcji chemicznej przegrupowują się wyłącznie wiązania między atomami, natomiast zbiór wszystkich atomów przed reakcją i po reakcji jest identyczny.'
  - question: 'Przygotowano zestaw kulek dokładnie wystarczający na substraty reakcji spalania metanu ($\text{CH}_4 + \text{2 O}_2 \to \text{CO}_2 + \text{2 H}_2\text{O}$). Ile łącznie kulek leży na stole po stronie substratów?'
    options:
      - text: '$5$ kulek'
        feedback: '$5$ kulek buduje samą cząsteczkę metanu $\text{CH}_4$, bez tlenu.'
      - text: '$7$ kulek'
        feedback: 'Przed $\text{O}_2$ stoi współczynnik $2$ – pamiętaj o dwóch cząsteczkach tlenu!'
      - text: '$9$ kulek'
        correct: true
      - text: '$11$ kulek'
        feedback: 'Policz uważnie: $1$ czarna ($\text{C}$) + $4$ białe ($\text{H}$) + $2 \cdot 2$ czerwone ($\text{O}$).'
    explanation: '$\text{CH}_4$ składa się z $5$ kulek ($1\ \text{C} + 4\ \text{H}$), a $\text{2 O}_2$ z $4$ czerwonych kulek. Razem to $9$ kulek (tyle samo co w $\text{CO}_2 + \text{2 H}_2\text{O}$: $3 + 2 \cdot 3 = 9$).'
  - question: 'Ile pręcików (wiązań) powinno wychodzić z każdej czerwonej kulki tlenu w poprawnym modelu cząsteczek $\text{O}_2$, $\text{H}_2\text{O}$ i $\text{CO}_2$?'
    options:
      - text: '$1$'
        feedback: 'Jedno wiązanie tworzy wodór (wartościowość I), a nie tlen.'
      - text: '$2$'
        correct: true
      - text: '$3$'
        feedback: 'Trzy wiązania tworzy azot (np. w $\text{N}_2$ i $\text{NH}_3$).'
      - text: '$4$'
        feedback: 'Cztery wiązania tworzy węgiel (np. w $\text{CH}_4$ i $\text{CO}_2$).'
    explanation: 'Tlen jest zawsze dwuwartościowy (II), dlatego w poprawnych modelach każdej czerwonej kulce odpowiadają dokładnie $2$ wiązania (dwa pojedyncze jak w $\text{H}_2\text{O}$ albo jedno podwójne jak w $\text{O}_2$ i $\text{CO}_2$).'
  - question: 'Model przedstawia po lewej stronie dwie pary białych kulek i dwie zielone pary, a po prawej cztery cząsteczki złożone z jednej białej i jednej zielonej kulki. Jaki jest najmniejszy poprawny zapis tego równania?'
    options:
      - text: '$\text{2 H}_2 + \text{2 Cl}_2 \to \text{4 HCl}$'
        feedback: 'Rysunek pokazuje podwójną porcję tej reakcji – w równaniu zawsze skracamy współczynniki do najmniejszych liczb całkowitych!'
      - text: '$\text{H}_2 + \text{Cl}_2 \to \text{2 HCl}$'
        correct: true
      - text: '$\text{H}_2 + \text{Cl}_2 \to \text{HCl}$'
        feedback: 'W takim zapisie brakuje jednej białej i jednej zielonej kulki po prawej stronie.'
      - text: '$\text{2 H} + \text{2 Cl} \to \text{2 HCl}$'
        feedback: 'Wodór i chlor w modelu były połączone w pary ($\text{H}_2$ i $\text{Cl}_2$), a nie leżały jako samotne atomy.'
    explanation: 'Wszystkie współczynniki w $\text{2 H}_2 + \text{2 Cl}_2 \to \text{4 HCl}$ dzielą się przez $2$, więc najprostsze równanie to $\text{H}_2 + \text{Cl}_2 \to \text{2 HCl}$.'
```

## Podsumowanie

- **Model reakcji chemicznej** pokazuje na kolorowych kulkach (atomach) i pręcikach (wiązaniach), jak z cząsteczek substratów powstają cząsteczki produktów.
- W standardowym kodzie barw wodór jest **biały** (1 wiązanie), chlor **zielony** (1 wiązanie), tlen **czerwony** (2 wiązania), azot **niebieski** (3 wiązania), a węgiel **czarny** (4 wiązania).
- Liczba kulek każdego koloru przed strzałką musi być **dokładnie taka sama** jak za strzałką – to wizualny dowód, dlaczego równania wymagają bilansowania.
- Z dobrze zbudowanego modelu można w kilka sekund odczytać gotowe, zbilansowane równanie reakcji chemicznej (pamiętając o uproszczeniu współczynników do najmniejszych liczb całkowitych).
