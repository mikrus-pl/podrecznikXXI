---
title: "Doświadczenie: wyznaczamy gęstość ciała stałego"
requirements: ["V.9.a", "V.2"]
minutes: 45
status: szkic
goals:
  - wyznaczysz gęstość prostopadłościanu za pomocą wagi i przymiaru,
  - wyznaczysz gęstość ciała o nieregularnym kształcie za pomocą wagi, wody i cylindra miarowego,
  - rozpoznasz substancję, porównując wynik z tabelą gęstości,
  - wskażesz, co może zafałszować wynik, i zaproponujesz, jak tego uniknąć.
keywords: [gęstość, doświadczenie, waga, przymiar, cylinder miarowy, objętość, prostopadłościan, ciało o nieregularnym kształcie, tabela gęstości]
---

## Z czego jest ten klocek?

Na stole leży metalowy klocek bez żadnego opisu. Jest srebrzysty – może być z aluminium, ale też ze stali pokrytej farbą. Wygląd potrafi zmylić. Gęstość – nie.

Gęstość to cecha substancji. Gdy ją wyznaczysz, porównasz wynik z tabelą i rozpoznasz materiał. Potrzebujesz do tego dwóch wielkości – masy i objętości:

$$
\rho = \frac{m}{V}
$$

Masę $m$ zmierzysz wagą. Objętość $V$ można zmierzyć na dwa sposoby – zależnie od kształtu ciała.

```callout
kind: definicja
title: Problem badawczy i hipoteza
text: '**Problem badawczy:** z jakiej substancji są zrobione klocek i kamień? **Hipoteza (przykład):** klocek jest z aluminium, bo jak na swoją wielkość jest lekki; kamień ma gęstość podobną do szkła, około $2{,}5\ \text{g/cm}^3$.'
```

```callout
kind: uwaga
title: Bezpiecznie przy stanowisku
text: 'Cylinder miarowy jest ze szkła albo z kruchego plastiku – stawiaj go na środku stołu. Kamienia nie wrzucaj do cylindra: może stłuc dno i ochlapać wagę. Rozlaną wodę od razu wytrzyj. Wagi elektronicznej nie zalewaj wodą.'
```

## Część A: prostopadłościan – waga i przymiar

**Przyrządy:** waga elektroniczna (działka $0{,}1\ \text{g}$), linijka albo przymiar z działką $1\ \text{mm}$, klocki o kształcie prostopadłościanu.

```steps
title: Gęstość klocka krok po kroku
steps:
  - icon: ⚖️
    title: Wyzeruj wagę
    text: 'Włącz wagę i naciśnij przycisk zerowania (TARA). Na pustej szalce ma być $0{,}0\ \text{g}$.'
  - icon: 🧱
    title: Zważ klocek
    text: 'Połóż klocek na środku szalki i zapisz masę $m$.'
  - icon: 📏
    title: Zmierz krawędzie
    text: 'Zmierz trzy krawędzie: długość $a$, szerokość $b$ i wysokość $c$. Przykładaj linijkę zerem dokładnie do brzegu klocka i patrz na podziałkę na wprost. Każdą krawędź zmierz w dwóch miejscach i weź średnią.'
  - icon: 🧮
    title: Oblicz objętość i gęstość
    text: 'Objętość prostopadłościanu: $V = a \cdot b \cdot c$. Gęstość: $\rho = m : V$.'
  - icon: 🔎
    title: Porównaj z tabelą
    text: 'Znajdź w tabeli gęstości substancję o podobnej gęstości. Pamiętaj o niepewności – wynik nie musi zgadzać się co do setnych.'
done: Do pomiaru
```

```scene
model: fizyka/gestosc
title: Klocek na wadze i przymiar
caption: 'Wirtualne stanowisko. Przymiar nad klockiem ma podziałkę w centymetrach – przerywane linie przenoszą na niego brzegi klocka. Krawędzie b (w głąb) i c (wysokość) podpisano obok. Wybierz klocek przyciskiem pod sceną. Gdy wyłączysz przełącznik „Pokaż wynik”, nazwa materiału i gęstość znikną – wtedy policz je samodzielnie.'
height: 460
params: { tryb: pomiar, cialo: klocek, material: aluminium, odczyt: true }
controls:
  - id: material
    label: Klocek
    type: choice
    options: [{ value: aluminium, label: srebrzysty lekki }, { value: stal, label: srebrzysty ciężki }, { value: miedz, label: rudy }, { value: drewno, label: drewniany }]
  - { id: odczyt, label: Pokaż wynik, type: toggle, value: true }
steps:
  - title: Masa
    text: 'Klocek leży na wyzerowanej wadze. Waga pokazuje $108{,}0\ \text{g}$.'
    state: { material: aluminium, odczyt: true }
    focus: waga
  - title: Długość
    text: 'Lewy brzeg klocka leży przy kresce 0, prawy – przy kresce 5. Długość $a = 5{,}0\ \text{cm}$.'
    state: { material: aluminium, odczyt: true }
    focus: przymiar
  - title: Szerokość i wysokość
    text: 'Tak samo mierzymy pozostałe krawędzie: $b = 4{,}0\ \text{cm}$, $c = 2{,}0\ \text{cm}$. Objętość $V = 5{,}0 \cdot 4{,}0 \cdot 2{,}0 = 40\ \text{cm}^3$.'
    state: { material: aluminium, odczyt: true }
    focus: klocek
  - title: Gęstość
    text: '$\rho = 108\ \text{g} : 40\ \text{cm}^3 = 2{,}7\ \text{g/cm}^3$. W tabeli taką gęstość ma aluminium – hipoteza się potwierdziła.'
    state: { material: aluminium, odczyt: true }
    focus: rachunek
  - title: Twoja kolej
    text: 'Wybierz rudy klocek. Odczytaj masę i krawędzie, oblicz gęstość i rozpoznaj metal w tabeli. Potem włącz „Pokaż wynik” i sprawdź.'
    state: { material: miedz, odczyt: false }
parts:
  - id: waga
    name: Waga elektroniczna
    text: 'Mierzy masę z dokładnością do 0,1 g. Przed ważeniem zerujemy ją przyciskiem TARA.'
  - id: klocek
    name: Klocek
    text: 'Prostopadłościan. Krawędź b biegnie w głąb rysunku, c to wysokość.'
  - id: przymiar
    name: Przymiar
    text: 'Podziałka w centymetrach. Zero przykładamy do brzegu klocka i odczytujemy, przy której kresce wypada drugi brzeg.'
  - id: rachunek
    name: Obliczenia
    text: 'Objętość $V = a \cdot b \cdot c$ i gęstość $\rho = m : V$.'
```

## Część B: kamień – waga, woda i cylinder miarowy

Kamień nie ma prostych krawędzi, więc objętości nie policzymy z wymiarów. Zmierzymy ją inaczej: kamień zanurzony w wodzie **wypiera** tyle wody, ile sam zajmuje miejsca. Poziom wody w cylindrze podnosi się dokładnie o objętość kamienia.

**Przyrządy:** waga, cylinder miarowy (np. $100\ \text{ml}$ z działką $2\ \text{ml}$), woda, kamień, który mieści się w cylindrze.

```steps
title: Gęstość kamienia krok po kroku
steps:
  - icon: ⚖️
    title: Najpierw zważ
    text: 'Zważ **suchy** kamień i zapisz masę $m$. Kolejność jest ważna: mokry kamień miałby większą masę.'
  - icon: 💧
    title: Nalej wody
    text: 'Nalej do cylindra tyle wody, żeby kamień zmieścił się cały pod powierzchnią, a woda się nie przelała. Odczytaj objętość $V_1$ – oko na wysokości dna menisku.'
  - icon: 🪨
    title: Zanurz kamień
    text: 'Przechyl cylinder i pozwól kamieniowi powoli zsunąć się po ściance na dno. Sprawdź, czy kamień jest cały pod wodą i czy nie przywarły do niego pęcherzyki powietrza.'
  - icon: 👁️
    title: Odczytaj drugi raz
    text: 'Odczytaj nowy poziom wody $V_2$.'
  - icon: 🧮
    title: Oblicz
    text: 'Objętość kamienia: $V = V_2 - V_1$. Pamiętaj, że $1\ \text{ml} = 1\ \text{cm}^3$. Gęstość: $\rho = m : V$.'
done: Do pomiaru
```

```scene
model: fizyka/gestosc
title: Kamień na wadze i w cylindrze miarowym
caption: 'Wirtualne stanowisko. Przełącznik „Zanurz kamień” przenosi kamień z wagi na dno cylindra. Podziałka cylindra jest w mililitrach, działka elementarna to 2 ml.'
height: 460
params: { tryb: pomiar, cialo: kamien, zanurz: false, odczyt: true }
controls:
  - { id: zanurz, label: Zanurz kamień, type: toggle, value: false }
steps:
  - title: Masa kamienia
    text: 'Suchy kamień na wadze: $m = 52{,}0\ \text{g}$.'
    state: { zanurz: false }
    focus: waga
  - title: Woda przed zanurzeniem
    text: 'W cylindrze jest $V_1 = 50\ \text{ml}$ wody.'
    state: { zanurz: false }
    focus: cylinder
  - title: Kamień w wodzie
    text: 'Kamień leży na dnie, cały pod wodą. Poziom wody podniósł się do $V_2 = 70\ \text{ml}$.'
    state: { zanurz: true }
    focus: cylinder
  - title: Objętość i gęstość
    text: '$V = 70\ \text{ml} - 50\ \text{ml} = 20\ \text{cm}^3$, więc $\rho = 52{,}0\ \text{g} : 20\ \text{cm}^3 = 2{,}6\ \text{g/cm}^3$. Tyle mają typowe skały, na przykład granit. Hipoteza (około $2{,}5\ \text{g/cm}^3$) była blisko.'
    state: { zanurz: true }
    focus: rachunek
parts:
  - id: waga
    name: Waga
    text: 'Mierzy masę suchego kamienia. Po przeniesieniu kamienia do cylindra pokazuje zero.'
  - id: cylinder
    name: Cylinder miarowy
    text: 'Zakres 100 ml, działka 2 ml. Odczytujemy poziom dna menisku.'
  - id: kamien
    name: Kamień
    text: 'Ciało o nieregularnym kształcie. Jego objętość to przyrost objętości wody w cylindrze.'
  - id: rachunek
    name: Obliczenia
    text: 'Objętość z różnicy odczytów $V = V_2 - V_1$, gęstość $\rho = m : V$.'
```

```callout
kind: zapamietaj
title: Dwa sposoby pomiaru objętości
text: 'Objętość **prostopadłościanu** liczymy z wymiarów: $V = a \cdot b \cdot c$. Objętość ciała o **nieregularnym kształcie** mierzymy cylindrem miarowym: $V = V_2 - V_1$ – to objętość wody wypartej przez zanurzone ciało. W obu przypadkach gęstość to $\rho = m : V$.'
```

## Tabela wyników

Wyniki zapisz w tabeli. Tak mogła wyglądać tabela Kasi, która badała stalowy klocek:

| ciało | $m$ | wymiary albo $V_1$, $V_2$ | $V$ | $\rho$ | substancja z tabeli |
|---|---|---|---|---|---|
| klocek | $351\ \text{g}$ | $6{,}0 \times 3{,}0 \times 2{,}5\ \text{cm}$ | $45\ \text{cm}^3$ | $7{,}8\ \text{g/cm}^3$ | stal (żelazo) |
| kamień | ... | $V_1 = \ldots$, $V_2 = \ldots$ | ... | ... | ... |

```derivation
title: Przykład – klocek Kasi
intro: 'Kasia zmierzyła: $m = 351\ \text{g}$, $a = 6{,}0\ \text{cm}$, $b = 3{,}0\ \text{cm}$, $c = 2{,}5\ \text{cm}$. Z czego jest klocek?'
idea: 'Najpierw objętość z trzech krawędzi, potem gęstość, na końcu porównanie z tabelą.'
steps:
  - eq: 'V = 6{,}0\ \text{cm} \cdot 3{,}0\ \text{cm} \cdot 2{,}5\ \text{cm} = 45\ \text{cm}^3'
    op: 'Dzielimy masę przez objętość'
  - eq: '\rho = \frac{351\ \text{g}}{45\ \text{cm}^3} = 7{,}8\ \text{g/cm}^3'
final: '\rho = 7{,}8\ \text{g/cm}^3'
result: 'Gęstość $7{,}8\ \text{g/cm}^3$ ma **stal** (żelazo). Klocek jest stalowy.'
```

## Co, gdy wynik wyjdzie inaczej?

| co się stało | jak to zmienia wynik | co zrobić |
|---|---|---|
| krawędź zmierzona z błędem 1 mm | przy krawędzi 2,0 cm to błąd objętości o 5% | mierz krawędzie w kilku miejscach; krótkie krawędzie zmierz suwmiarką |
| do kamienia przywarły pęcherzyki powietrza | wychodzi za duża objętość i za mała gęstość | poruszaj cylindrem albo strąć pęcherzyki patyczkiem |
| kamień wchłania wodę (np. pumeks, cegła) | poziom wody rośnie mniej, gęstość wychodzi za duża | wybierz zwarty kamień albo namocz go wcześniej i dopiero wtedy mierz objętość (zważ go suchy!) |
| kamień zważono już po zanurzeniu | mokry kamień ma większą masę | zawsze najpierw ważymy, potem zanurzamy |
| gęstość nie pasuje do żadnej substancji z tabeli | ciało może być ze stopu metali (np. mosiądzu) albo puste w środku | zapisz to we wniosku i poszukaj w szerszej tabeli |

Kamień za duży na cylinder? Użyj naczynia z przelewem i zmierz objętość wody, która się wylała – tak jak na lekcji [o prawie Archimedesa](/lekcja/pp2025-sp-7-fizyka/t-3-p1-1).

## Twoja kolej

```reveal
title: Zadanie 1 – klucz
prompt: 'Ola zważyła klucz: $42{,}5\ \text{g}$. W cylindrze z działką $2\ \text{ml}$ było $60\ \text{ml}$ wody, a po zanurzeniu klucza – $65\ \text{ml}$. Oblicz gęstość klucza. Klucze często robi się z mosiądzu (gęstość $8{,}4$–$8{,}7\ \text{g/cm}^3$). Czy ten klucz może być mosiężny?'
hint: 'Objętość klucza to różnica dwóch odczytów cylindra.'
steps:
  - eq: 'V = 65\ \text{ml} - 60\ \text{ml} = 5\ \text{ml} = 5\ \text{cm}^3'
    op: 'Dzielimy masę przez objętość'
  - eq: '\rho = \frac{42{,}5\ \text{g}}{5\ \text{cm}^3} = 8{,}5\ \text{g/cm}^3'
final: '\rho = 8{,}5\ \text{g/cm}^3'
result: 'Gęstość $8{,}5\ \text{g/cm}^3$ mieści się w przedziale dla mosiądzu – klucz **może być mosiężny**. Uwaga: przyrost $5\ \text{ml}$ to tylko dwie i pół działki cylindra, więc wynik jest dość niepewny. Dokładniej zmierzymy kilka kluczy naraz.'
```

```reveal
title: Zadanie 2 – sześcian
prompt: 'Sześcian ma krawędź $3{,}0\ \text{cm}$ i masę $240{,}3\ \text{g}$. Oblicz jego gęstość i rozpoznaj metal.'
hint: 'Objętość sześcianu to krawędź razy krawędź razy krawędź.'
steps:
  - eq: 'V = 3{,}0\ \text{cm} \cdot 3{,}0\ \text{cm} \cdot 3{,}0\ \text{cm} = 27\ \text{cm}^3'
    op: 'Dzielimy masę przez objętość'
  - eq: '\rho = \frac{240{,}3\ \text{g}}{27\ \text{cm}^3} = 8{,}9\ \text{g/cm}^3'
final: '\rho = 8{,}9\ \text{g/cm}^3'
result: 'Taką gęstość ma **miedź**.'
```

```reveal
title: Zadanie 3 – notatka
prompt: 'Zapisz wniosek z części B doświadczenia (kamień): co zmierzono, jak obliczono gęstość, jaki wyszedł wynik i czy hipoteza się potwierdziła.'
hint: 'Wniosek odpowiada na problem badawczy i odnosi się do hipotezy.'
answer: 'Zmierzono masę suchego kamienia wagą ($52{,}0\ \text{g}$) i jego objętość cylindrem miarowym z różnicy poziomów wody ($70\ \text{ml} - 50\ \text{ml} = 20\ \text{cm}^3$). Gęstość kamienia wynosi $\rho = 52{,}0\ \text{g} : 20\ \text{cm}^3 = 2{,}6\ \text{g/cm}^3$. Hipoteza (około $2{,}5\ \text{g/cm}^3$) potwierdziła się w przybliżeniu – kamień ma gęstość typową dla skał, takich jak granit.'
```

## Sprawdź się

```quiz
title: Wyznaczanie gęstości
questions:
  - question: 'Dlaczego kamień ważymy przed zanurzeniem w wodzie, a nie po?'
    options:
      - text: 'bo mokry kamień ma większą masę – woda na nim też waży'
        correct: true
      - text: 'bo w wodzie kamień traci masę'
        feedback: 'Masa kamienia się nie zmienia. Po wyjęciu z wody kamień jest po prostu mokry, a waga zważy też tę wodę.'
      - text: 'kolejność nie ma znaczenia'
        feedback: 'Ma znaczenie: woda, która zostaje na kamieniu, zwiększa wskazanie wagi.'
  - question: 'W cylindrze było $40\ \text{ml}$ wody, po zanurzeniu ciała – $55\ \text{ml}$. Jaka jest objętość ciała?'
    options:
      - text: '$15\ \text{cm}^3$'
        correct: true
      - text: '$55\ \text{cm}^3$'
        feedback: 'To objętość wody razem z ciałem. Odejmij objętość samej wody.'
      - text: '$95\ \text{cm}^3$'
        feedback: 'Odczyty trzeba odjąć, a nie dodać: $55 - 40$.'
  - question: 'Prostopadłościan ma wymiary $5\ \text{cm} \times 2\ \text{cm} \times 1\ \text{cm}$ i masę $27\ \text{g}$. Jaka jest jego gęstość?'
    options:
      - text: '$2{,}7\ \text{g/cm}^3$'
        correct: true
      - text: '$3{,}375\ \text{g/cm}^3$'
        feedback: 'Wymiary trzeba pomnożyć, a nie dodać: $V = 5 \cdot 2 \cdot 1 = 10\ \text{cm}^3$.'
      - text: '$270\ \text{g/cm}^3$'
        feedback: 'Masę dzielimy przez objętość: $27\ \text{g} : 10\ \text{cm}^3$.'
  - question: 'Do kamienia w cylindrze przywarły pęcherzyki powietrza. Jak to zmieni wynik?'
    options:
      - text: 'objętość wyjdzie za duża, a gęstość – za mała'
        correct: true
      - text: 'objętość wyjdzie za mała, a gęstość – za duża'
        feedback: 'Pęcherzyki też wypierają wodę, więc poziom podnosi się bardziej, niż wynika z samego kamienia.'
      - text: 'nic się nie zmieni'
        feedback: 'Pęcherzyki też zajmują miejsce w wodzie, więc zmieniają odczyt.'
  - question: 'Ile to jest $1\ \text{ml}$?'
    options:
      - text: '$1\ \text{cm}^3$'
        correct: true
      - text: '$1\ \text{dm}^3$'
        feedback: '$1\ \text{dm}^3$ to $1\ \text{l}$, czyli $1000\ \text{ml}$.'
      - text: '$10\ \text{cm}^3$'
        feedback: '$1\ \text{ml}$ to jedna tysięczna litra, czyli $1\ \text{cm}^3$.'
```

## Podsumowanie

- Gęstość wyznaczamy pośrednio: mierzymy **masę** wagą i **objętość**, a potem liczymy $\rho = m : V$.
- Objętość **prostopadłościanu**: $V = a \cdot b \cdot c$ (krawędzie mierzymy przymiarem).
- Objętość ciała o **nieregularnym kształcie**: $V = V_2 - V_1$ z cylindra miarowego. Najpierw ważymy, potem zanurzamy.
- Wynik porównujemy z **tabelą gęstości**, żeby rozpoznać substancję.
- Wynik psują m.in. błędy w pomiarze krótkich krawędzi, pęcherzyki powietrza i ważenie mokrego ciała.
