---
title: "Rysujemy wzory strukturalne: proste cząsteczki"
requirements: ["II.9"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym różni się wzór strukturalny od wzoru sumarycznego cząsteczki'
  - 'zastosujesz zasadę: liczba kresek odchodzących od atomu równa się jego wartościowości'
  - 'narysujesz wzory strukturalne cząsteczek: H₂, N₂, O₂, Cl₂, NH₃, H₂O, HCl, CO, CO₂ i SO₂'
  - 'rozpoznasz wiązania pojedyncze, podwójne i potrójne oraz wykryjesz błędy w gotowych wzorach'
keywords: [wzór strukturalny, wartościowość, wiązanie pojedyncze, wiązanie podwójne, wiązanie potrójne, atom centralny]
---

Wyobraź sobie, że dostajesz pudełko z klockami i krótką kartkę: „2 klocki białe, 1 klocek czerwony”. Wiesz już, z czego powstanie budowla, ale wciąż nie masz pewności, **jak połączyć te elementy**. Czy białe klocki stykają się ze sobą, czy każdy z nich przyczepia się osobno do czerwonego?

W chemii dokładnie taką listą składników jest **wzór sumaryczny** (na przykład $\text{H}_2\text{O}$). Mówi on, jakie pierwiastki i w jakiej liczbie tworzą cząsteczkę, ale milczy o kolejności połączeń. Dopiero **wzór strukturalny** działa jak dokładny plan budowy – pokazuje, który atom łączy się z którym i ile połączeń tworzy każda para.

## Kreski zamiast zagadek: co pokazuje wzór strukturalny?

Na poprzednich lekcjach poznaliśmy **wartościowość** – liczbę połączeń, jakie dany atom tworzy z innymi atomami w cząsteczce. Teraz zamienimy tę liczbę na prosty rysunek. Każde pojedyncze połączenie między dwoma atomami oznaczamy **jedną kreską** (`-`).

```callout
kind: definicja
title: Wzór strukturalny
text: '**Wzór strukturalny** to graficzny zapis budowy cząsteczki, w którym symbole pierwiastków są połączone kreskami oznaczającymi wiązania chemiczne. Od każdego symbolu atomu musi odchodzić **dokładnie tyle kresek, ile wynosi jego wartościowość**.'
```

Między parą atomów może powstać więcej niż jedno połączenie:

| Rodzaj wiązania | Zapis między atomami | Ile kresek wlicza się do wartościowości każdego z dwóch atomów? | Przykład cząsteczki |
| :--- | :---: | :---: | :---: |
| Wiązanie pojedyncze | `-` (lub pionowa kreska) | 1 kreska | $\text{H}_2$, $\text{HCl}$, $\text{H}_2\text{O}$ |
| Wiązanie podwójne | `=` | 2 kreski | $\text{O}_2$, $\text{CO}_2$, $\text{SO}_2$ |
| Wiązanie potrójne | `≡` | 3 kreski | $\text{N}_2$ |

Zanim weźmiesz ołówek do ręki, przypomnij sobie wartościowości pierwiastków, z których zbudujemy dzisiejsze dziesięć cząsteczek:

- **wodór ($\text{H}$)** – zawsze **I** (1 kreska),
- **chlor ($\text{Cl}$)** – w prostych cząsteczkach **I** (1 kreska),
- **tlen ($\text{O}$)** – zawsze **II** (2 kreski),
- **azot ($\text{N}$)** – w $\text{N}_2$ i $\text{NH}_3$ ma wartościowość **III** (3 kreski),
- **węgiel ($\text{C}$)** – **II** (2 kreski w $\text{CO}$) lub **IV** (4 kreski w $\text{CO}_2$),
- **siarka ($\text{S}$)** – w $\text{SO}_2$ ma wartościowość **IV** (4 kreski).

```scene
model: chemia/ukladanka-wartosciowosci
title: Wzór strukturalny krok po kroku
caption: 'Najpierw atomy z rękami (tyle, ile wynosi wartościowość), potem pojedyncze kreski między sąsiadami, na końcu kreski wielokrotne i kontrola. Etapy przełączasz przyciskami pod rysunkiem. Wzór strukturalny to płaski schemat połączeń – nie pokazuje kształtu cząsteczki.'
height: 460
params: { tryb: struktura, czasteczka: h2, etap: 0 }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    value: h2
    options:
      - { value: h2, label: H₂ }
      - { value: cl2, label: Cl₂ }
      - { value: o2, label: O₂ }
      - { value: n2, label: N₂ }
      - { value: hcl, label: HCl }
      - { value: h2o, label: H₂O }
      - { value: nh3, label: NH₃ }
      - { value: co, label: CO }
      - { value: co2, label: CO₂ }
      - { value: so2, label: SO₂ }
steps:
  - title: Dwa wodory, po jednej ręce
    text: 'Każdy atom wodoru ma wartościowość **I** – jedną rękę. Ręce wyciągają się do siebie.'
    state: { czasteczka: h2, etap: 0 }
  - title: 'H–H'
    text: 'Ręce się łączą w jedną kreskę. Nie zostało nic wolnego: wzór strukturalny $\text{H}-\text{H}$.'
    state: { czasteczka: h2, etap: 1 }
  - title: 'Tlen: jedna kreska to za mało'
    text: 'Każdy tlen ma **2** ręce. Po jednej kresce oba atomy mają jeszcze po jednej wolnej ręce.'
    state: { czasteczka: o2, etap: 1 }
  - title: 'O=O'
    text: 'Wolne ręce łączą się w drugą kreskę – wiązanie podwójne. Każdy tlen ma teraz $2$ kreski.'
    state: { czasteczka: o2, etap: 2 }
  - title: 'Amoniak: atom centralny'
    text: 'Azot ma $3$ ręce, więc stoi w środku, a trzy wodory – na brzegach. Kontrola: przy $\text{N}$ są $3$ kreski, przy każdym $\text{H}$ – $1$.'
    state: { czasteczka: nh3, etap: 3 }
  - title: 'SO₂: brakuje kresek'
    text: 'Siarka (IV) w środku, tleny po bokach. Po pojedynczych kreskach siarka ma jeszcze $2$ wolne ręce, a każdy tlen – $1$.'
    state: { czasteczka: so2, etap: 1 }
  - title: 'O=S=O'
    text: 'Dokładamy po drugiej kresce z każdej strony. Kontrola: siarka $2 + 2 = 4$, każdy tlen $2$.'
    state: { czasteczka: so2, etap: 3 }
  - title: Twoja kolej
    text: 'Tlenek węgla(IV). Najpierw przewidź na kartce, ile kresek połączy węgiel z każdym tlenem, a potem sprawdź przyciskiem „dalej”.'
    state: { czasteczka: co2, etap: 0 }
parts:
  - id: rysunek
    name: Wzór strukturalny
    text: 'Kulki to atomy, kreski – wiązania. Półkreski z kółeczkiem to ręce, które czekają jeszcze na partnera. W ostatnim etapie przy każdym atomie (bez wodorów) stoi liczba jego kresek.'
  - id: wzor
    name: Wzór sumaryczny i nazwa
    text: 'Jaki to związek – zapis z indeksami i nazwa z lekcji.'
  - id: opis
    name: Co dzieje się w tym etapie
    text: 'Opis bieżącego etapu: ile rąk ma każdy atom, które ręce są jeszcze wolne, ile kresek jest przy atomie centralnym.'
  - id: etapy
    name: Etapy budowy
    text: 'Przycisk ◀ cofa o jeden etap, „dalej” przechodzi do następnego, a po kontroli – „od nowa”.'
```

```steps
title: Jak narysować wzór strukturalny prostej cząsteczki?
steps:
  - icon: '1'
    title: 'Ustal wartościowość każdego atomu'
    text: 'Zapisz rzymskie cyfry nad symbolami albo na marginesie (np. dla $\text{H}_2\text{O}$: wodór I, tlen II). Każda cyfra to dokładna liczba kresek, które muszą dotykać danego symbolu.'
  - icon: '2'
    title: 'Wybierz atom w środku (atom centralny)'
    text: 'Jeśli cząsteczka ma więcej niż dwa atomy, na środku umieść ten, który ma największą wartościowość albo występuje pojedynczo (np. $\text{O}$ w $\text{H}_2\text{O}$, $\text{N}$ w $\text{NH}_3$, $\text{C}$ w $\text{CO}_2$).'
  - icon: '3'
    title: 'Ułóż pozostałe atomy wokół środka'
    text: 'Rozmieść atomy symetrycznie wokół atomu centralnego. Atomy o wartościowości I (takie jak $\text{H}$ i $\text{Cl}$) zawsze stoją na brzegach, bo mogą mieć tylko jedną kreskę.'
  - icon: '4'
    title: 'Narysuj kreski wiązań'
    text: 'Najpierw połącz sąsiadów pojedynczymi kreskami. Jeśli atomom wciąż brakuje kresek do ich wartościowości, dołóż między nimi drugą (`=`) albo trzecią (`≡`) kreskę.'
  - icon: '5'
    title: 'Wykonaj test kontrolny: policz kreski!'
    text: 'Dotknij palcem każdego symbolu po kolei i policz wszystkie kreski, które z niego wychodzą. Jeśli zgadzają się z wartościowością każdego pierwiastka, wzór jest poprawny.'
done: 'Gotowe – pora na dziesięć wzorów krok po kroku!'
```

## Grupa 1: Cząsteczki dwuatomowe pierwiastków (H₂, Cl₂, O₂, N₂)

Wiele gazów występujących w przyrodzie nie lata w postaci samotnych atomów – ich atomy łączą się w pary. To najprostsza grupa do rysowania, bo dwa identyczne atomy łączą się wyłącznie ze sobą.

### Wodór (H₂) i chlor (Cl₂) – wiązanie pojedyncze

Atom wodoru ma wartościowość **I**, więc potrzebuje jednej kreski. Dwa atomy wodoru podają sobie dokładnie jedną „dłoń”:

```text
H-H
```

Dokładnie tak samo zachowują się dwa atomy chloru (wartościowość **I** w cząsteczce $\text{Cl}_2$):

```text
Cl-Cl
```

Sprawdź test kontrolny: każdy $\text{H}$ dotyka 1 kreski, każdy $\text{Cl}$ dotyka 1 kreski. Wszystko się zgadza!

### Tlen (O₂) – wiązanie podwójne

Tlen, którym oddychamy, ma wzór $\text{O}_2$. Każdy atom tlenu jest **dwuwartościowy (II)** – potrzebuje dwóch kresek. Gdybyśmy połączyli je tylko jedną kreską (`O-O`), oba atomy miałyby po jednej „wolnej ręce”. Dlatego łączą się **wiązaniem podwójnym**:

```text
O=O
```

Każdy atom tlenu ma teraz dokładnie 2 kreski.

### Azot (N₂) – wiązanie potrójne

Azot stanowi około 78% powietrza. W cząsteczce $\text{N}_2$ każdy atom azotu jest **trójwartościowy (III)**, więc potrzebuje aż trzech kresek. Dwa atomy azotu splatają się bardzo mocnym **wiązaniem potrójnym**:

```text
N≡N
```

```callout
kind: ciekawostka
title: Dlaczego azot z powietrza tak trudno zmusić do reakcji?
text: 'Potrójne wiązanie w cząsteczce $\text{N}_2$ (`N≡N`) jest niezwykle trwałe – trzeba dostarczyć ogromnej ilości energii, aby rozerwać wszystkie trzy połączenia naraz. Dlatego w zwykłych warunkach azot z powietrza niemal z niczym nie reaguje, a w przyrodzie rozrywają go dopiero wyładowania atmosferyczne (pioruny) lub specjalne bakterie żyjące przy korzeniach roślin strączkowych.'
```

## Grupa 2: Połączenia z wodorem (HCl, H₂O, NH₃)

Teraz łączymy wodór (zawsze **I**, czyli 1 kreska) z innymi niemetalami. Ponieważ wodór może mieć tylko jedną kreskę, nigdy nie staje w środku łańcucha – zawsze siedzi na zewnątrz.

### Chlorowodór (HCl)

Wodór ma wartościowość **I**, chlor również **I**. Wystarczy jedna kreska między nimi:

```text
H-Cl
```

### Woda (H₂O)

Wodór ma wartościowość **I**, a tlen **II**. Atomem centralnym jest tlen, bo potrzebuje dwóch kresek i występuje pojedynczo. Przyłączamy do niego oba atomy wodoru:

```text
H-O-H
```

Zastanów się przez chwilę: dlaczego zapis `H-H-O` byłby **błędny**? Policz kreski! W zapisie `H-H-O` środkowy atom wodoru ma aż 2 kreski (a wolno mu mieć tylko 1), natomiast tlen ma zaledwie 1 kreskę (a potrzebuje 2). Liczenie kresek natychmiast wyłapuje taki błąd.

### Amoniak (NH₃)

Amoniak to bezbarwny gaz o bardzo ostrym zapachu, stosowany m.in. w produkcji nawozów i chłodnictwie. Azot ma tu wartościowość **III** (3 kreski), a każdy z trzech atomów wodoru ma wartościowość **I** (1 kreska). Azot staje w środku i trzyma trzy atomy wodoru:

```text
  H
  |
H-N-H
```

Sprawdź każdy atom: przy $\text{N}$ widzimy 3 kreski (w lewo, w górę i w prawo), a przy każdym $\text{H}$ dokładnie 1 kreskę.

## Grupa 3: Tlenki niemetali (CO, CO₂, SO₂)

W tlenkach centralny atom niemetalu łączy się z atomami tlenu. Pamiętaj, że **każdy atom tlenu wymaga dokładnie dwóch kresek**! Gdy atom tlenu znajduje się na brzegu cząsteczki i dotyka tylko jednego sąsiada, musi się z nim połączyć wiązaniem podwójnym (`=`).

### Tlenek węgla(II), czyli czad (CO)

W tlenku węgla(II) węgiel ma wartościowość **II**, a tlen także **II**. Ponieważ oba atomy potrzebują po 2 kreski, w szkolnym modelu wartościowości łączymy je wiązaniem podwójnym:

```text
C=O
```

```callout
kind: uwaga
title: Szkolny model wzoru CO
text: 'W szkole podstawowej łączymy atomy zgodnie z ich wartościowością (węgiel II i tlen II), dlatego dla $\text{CO}$ rysujemy dwie kreski: `C=O`. W liceum poznasz bardziej zaawansowany opis wiązań elektronowych w cząsteczce czadu – na tym etapie najważniejsze jest konsekwentne stosowanie zasady: wartościowość pierwiastka odpowiada liczbie kresek przy jego symbolu.'
```

### Tlenek węgla(IV), czyli dwutlenek węgla (CO₂)

W gazie, który wydychamy i który tworzy bąbelki w wodzie gazowanej, węgiel jest **czterowartościowy (IV)**, a każdy z dwóch atomów tlenu **dwuwartościowy (II)**. Atom węgla umieszczamy w środku, a dwa atomy tlenu po bokach. Aby każdy tlen miał po 2 kreski, rysujemy dwa wiązania podwójne:

```text
O=C=O
```

Policz kreski przy węglu: 2 z lewej strony + 2 z prawej strony = **4 kreski** (wartościowość IV). Każdy tlen ma po **2 kreski** (wartościowość II).

### Tlenek siarki(IV) (SO₂)

Ten gaz o ostrym, duszącym zapachu powstaje m.in. podczas spalania siarki i zasiarczonego węgla. Siarka ma tu wartościowość **IV**, a tlen **II**. Budowa wzoru strukturalnego wygląda analogicznie do $\text{CO}_2$ – atom siarki w środku łączy się dwoma wiązaniami podwójnymi z atomami tlenu:

```text
O=S=O
```

Kontrola: siarka ma $2 + 2 = 4$ kreski (IV), oba atomy tlenu mają po 2 kreski (II).

## Zbiorcza mapa 10 prostych cząsteczek

Zestawienie wszystkich dziesięciu cząsteczek ułatwia szybkie porównanie liczby i rodzaju wiązań:

| Wzór sumaryczny | Nazwa substancji | Wartościowości | Rodzaj wiązań w cząsteczce |
| :---: | :--- | :--- | :--- |
| $\text{H}_2$ | wodór | $\text{H}$: I | 1 pojedyncze |
| $\text{Cl}_2$ | chlor | $\text{Cl}$: I | 1 pojedyncze |
| $\text{O}_2$ | tlen | $\text{O}$: II | 1 podwójne |
| $\text{N}_2$ | azot | $\text{N}$: III | 1 potrójne |
| $\text{HCl}$ | chlorowodór | $\text{H}$: I, $\text{Cl}$: I | 1 pojedyncze |
| $\text{H}_2\text{O}$ | woda | $\text{H}$: I, $\text{O}$: II | 2 pojedyncze |
| $\text{NH}_3$ | amoniak | $\text{N}$: III, $\text{H}$: I | 3 pojedyncze |
| $\text{CO}$ | tlenek węgla(II) | $\text{C}$: II, $\text{O}$: II | 1 podwójne (model szkolny) |
| $\text{CO}_2$ | tlenek węgla(IV) | $\text{C}$: IV, $\text{O}$: II | 2 podwójne |
| $\text{SO}_2$ | tlenek siarki(IV) | $\text{S}$: IV, $\text{O}$: II | 2 podwójne |

```callout
kind: zapamietaj
title: Złota zasada kontroli
text: 'Po narysowaniu każdego wzoru strukturalnego **zawsze policz kreski przy każdym symbolu**. Wodór i chlor muszą mieć dokładnie 1 kreskę, tlen dokładnie 2 kreski, azot w $\text{N}_2$ i $\text{NH}_3$ – 3 kreski, węgiel w $\text{CO}_2$ i siarka w $\text{SO}_2$ – po 4 kreski.'
```

## Trening detektywa błędów

Zanim przejdziesz do quizu, sprawdź swoją czujność na typowych pomyłkach i przećwicz dopasowywanie wzorów.

```reveal
title: 'Zadanie 1: Wykryj błędy w trzech wzorach'
prompt: 'Ktoś w pośpiechu zapisał trzy wzory strukturalne: (a) `O-C-O` dla $\text{CO}_2$, (b) `N=N` dla $\text{N}_2$, (c) `H-H-O` dla $\text{H}_2\text{O}$. Wskaż dokładnie, co nie zgadza się w każdym zapisie, i podaj poprawną postać.'
hint: 'Policz kreski przy każdym atomie i porównaj z jego wartościowością: $\text{H}$ (I), $\text{O}$ (II), $\text{N}$ (III), $\text{C}$ w $\text{CO}_2$ (IV).'
answer: |
  - **(a) `O-C-O` jest błędny**, bo węgiel ma tylko 2 kreski zamiast 4, a każdy tlen ma po 1 kresce zamiast 2. Poprawny wzór to `O=C=O`.
  - **(b) `N=N` jest błędny**, bo każdy atom azotu ma 2 kreski, a azot w $\text{N}_2$ jest trójwartościowy (III). Poprawny wzór to `N≡N`.
  - **(c) `H-H-O` jest błędny**, bo środkowy atom wodoru ma aż 2 kreski (a wodór jest zawsze jednowartościowy!), zaś tlen tylko 1 zamiast 2. Poprawny wzór to `H-O-H`.
```

```match
title: 'Dopasuj cząsteczkę do opisu jej wiązań'
task: 'Połącz wzór sumaryczny z liczbą i rodzajem kresek w jego wzorze strukturalnym.'
pairs:
  - { left: '$\text{N}_2$', right: 'jedno wiązanie potrójne między identycznymi atomami' }
  - { left: '$\text{SO}_2$', right: 'dwa wiązania podwójne odchodzące od atomu centralnego' }
  - { left: '$\text{NH}_3$', right: 'trzy wiązania pojedyncze odchodzące od atomu azotu' }
  - { left: '$\text{O}_2$', right: 'jedno wiązanie podwójne między dwoma atomami tlenu' }
  - { left: '$\text{HCl}$', right: 'jedno wiązanie pojedyncze między różnymi atomami' }
```

```flashcards
title: 'Fiszki: szybki sprawdzian 10 wzorów'
cards:
  - { front: 'Ile kresek odchodzi od atomu siarki we wzorze strukturalnym $\text{SO}_2$?', back: 'Dokładnie 4 kreski (dwa wiązania podwójne: `O=S=O`), ponieważ siarka ma tu wartościowość IV.' }
  - { front: 'Dlaczego wodór nigdy nie może stać w środku wzoru strukturalnego?', back: 'Ponieważ wodór ma wartościowość I – tworzy tylko jedną kreskę, więc może się połączyć wyłącznie z jednym atomem.' }
  - { front: 'Jak wygląda wzór strukturalny cząsteczki azotu $\text{N}_2$?', back: '`N≡N` – jedno wiązanie potrójne, ponieważ każdy atom azotu ma wartościowość III.' }
  - { front: 'Czym różnią się wzory strukturalne $\text{CO}$ i $\text{CO}_2$ w modelu szkolnym?', back: 'W $\text{CO}$ węgiel ma wartościowość II (`C=O`, 2 kreski przy węglu), a w $\text{CO}_2$ ma wartościowość IV (`O=C=O`, 4 kreski przy węglu).' }
  - { front: 'Ile łącznie kresek wiązań narysujesz we wzorze strukturalnym amoniaku $\text{NH}_3$?', back: 'Trzy pojedyncze kreski – każda łączy centralny atom azotu (III) z jednym z trzech atomów wodoru (I).' }
```

## Sprawdź się

```quiz
title: 'Quiz: Wzory strukturalne prostych cząsteczek'
questions:
  - question: 'Która z poniższych cząsteczek zawiera we wzorze strukturalnym wiązanie potrójne?'
    options:
      - { text: '$\text{O}_2$', feedback: 'Tlen ma wartościowość II, więc w cząsteczce $\text{O}_2$ jest wiązanie podwójne (`O=O`).' }
      - { text: '$\text{N}_2$', correct: true }
      - { text: '$\text{NH}_3$', feedback: 'W $\text{NH}_3$ azot ma wartościowość III, ale każdą z trzech kresek kieruje do innego atomu wodoru – są to trzy wiązania pojedyncze.' }
      - { text: '$\text{CO}_2$', feedback: 'W $\text{CO}_2$ występują dwa wiązania podwójne (`O=C=O`).' }
    explanation: 'W cząsteczce $\text{N}_2$ dwa trójwartościowe atomy azotu łączą się wyłącznie ze sobą, dlatego tworzą wiązanie potrójne `N≡N`.'
  - question: 'W którym z poniższych zapisów liczba kresek przy KAŻDYM atomie zgadza się z jego wartościowością?'
    options:
      - { text: '`O-S-O`', feedback: 'Tlen ma tu tylko po 1 kresce zamiast 2, a siarka 2 kreski zamiast 4.' }
      - { text: '`O=S=O`', correct: true }
      - { text: '`S=O=O`', feedback: 'Środkowy tlen miałby aż 4 kreski, a tlen jest zawsze dwuwartościowy (II).' }
      - { text: '`O-S=O`', feedback: 'Lewy tlen ma tylko 1 kreskę zamiast 2, a siarka ma łącznie 3 kreski zamiast 4.' }
    explanation: 'W tlenku siarki(IV) ($\text{SO}_2$) siarka ma wartościowość IV (4 kreski), a każdy z dwóch atomów tlenu ma wartościowość II (po 2 kreski): `O=S=O`.'
  - question: 'Dlaczego w cząsteczce amoniaku ($\text{NH}_3$) nie może być wiązań podwójnych?'
    options:
      - { text: 'Ponieważ azot nie potrafi tworzyć wiązań wielokrotnych.', feedback: 'Azot jak najbardziej tworzy wiązania wielokrotne – np. potrójne w cząsteczce $\text{N}_2$!' }
      - { text: 'Ponieważ każdy atom wodoru ma wartościowość I i może przyjąć tylko jedną kreskę.', correct: true }
      - { text: 'Ponieważ cząsteczka ma cztery atomy, a przy czterech atomach nie ma wiązań podwójnych.', feedback: 'Liczba atomów nie wyklucza wiązań podwójnych – decydują wartościowości pierwiastków.' }
      - { text: 'Ponieważ amoniak jest kryształem jonowym, a nie cząsteczką.', feedback: 'Amoniak $\text{NH}_3$ ma budowę cząsteczkową.' }
    explanation: 'Każdy atom wodoru jest jednowartościowy (I), więc do każdego $\text{H}$ można poprowadzić wyłącznie jedną kreskę.'
  - question: 'Która para cząsteczek ma we wzorach strukturalnych wyłącznie wiązania pojedyncze?'
    options:
      - { text: '$\text{H}_2\text{O}$ i $\text{O}_2$', feedback: 'W $\text{O}_2$ jest wiązanie podwójne (`O=O`).' }
      - { text: '$\text{HCl}$ i $\text{CO}$', feedback: 'W szkolnym wzorze $\text{CO}$ jest wiązanie podwójne (`C=O`).' }
      - { text: '$\text{Cl}_2$ i $\text{NH}_3$', correct: true }
      - { text: '$\text{CO}_2$ i $\text{H}_2$', feedback: 'W $\text{CO}_2$ występują dwa wiązania podwójne (`O=C=O`).' }
    explanation: 'W $\text{Cl}_2$ mamy jedno wiązanie pojedyncze (`Cl-Cl`), a w $\text{NH}_3$ trzy wiązania pojedyncze od azotu do trzech atomów wodoru.'
  - question: 'Ile łącznie kresek wiązań występuje we wzorze strukturalnym cząsteczki $\text{CO}_2$ (`O=C=O`)?'
    options:
      - { text: '2 kreski', feedback: 'Dwie kreski to jedno wiązanie podwójne – w $\text{CO}_2$ mamy dwa atomy tlenu.' }
      - { text: '3 kreski', feedback: 'Policz kreski po obu stronach węgla: z lewej są dwie i z prawej dwie.' }
      - { text: '4 kreski', correct: true }
      - { text: '6 kresek', feedback: 'Nie dodajemy kresek dwa razy dla tego samego wiązania – każda kreska między $\text{C}$ i $\text{O}$ jest jedna, tylko liczy się jednocześnie dla węgla i dla tlenu.' }
    explanation: 'Między węglem a każdym z dwóch atomów tlenu biegną po dwie kreski, co daje łącznie 4 kreski w całej cząsteczce (i jednocześnie wartościowość IV węgla).'
```

## Podsumowanie

- **Wzór strukturalny** pokazuje nie tylko skład cząsteczki, ale przede wszystkim **kolejność i liczbę połączeń** między atomami.
- Podstawowa zasada rysowania brzmi: **od każdego symbolu atomu odchodzi dokładnie tyle kresek, ile wynosi jego wartościowość**.
- Wiązania dzielimy na pojedyncze (`-`, 1 kreska), podwójne (`=`, 2 kreski) i potrójne (`≡`, 3 kreski).
- Pierwiastki jednowartościowe ($\text{H}$, $\text{Cl}$) zawsze leżą na skraju cząsteczki, natomiast atom o najwyższej wartościowości staje w jej centrum (np. $\text{N}$ w $\text{NH}_3$, $\text{C}$ w $\text{CO}_2$, $\text{S}$ w $\text{SO}_2$).
- Zawsze kończ rysowanie **testem kontrolnym**: policz kreski przy każdym symbolu osobno – jeśli liczby zgadzają się z wartościowościami, wzór jest poprawny.
