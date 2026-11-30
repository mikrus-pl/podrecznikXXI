---
title: "Przeliczanie rozpuszczalności na stężenie procentowe i odwrotnie"
requirements: ["4.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego rozpuszczalność i stężenie procentowe roztworu nasyconego to dwie różne liczby i jak łączy je masa roztworu (100 + R),'
  - 'obliczysz stężenie procentowe roztworu nasyconego na podstawie podanej rozpuszczalności,'
  - 'obliczysz rozpuszczalność substancji na podstawie stężenia procentowego jej roztworu nasyconego,'
  - 'obliczysz masę substancji rozpuszczonej i masę wody w dowolnej porcji (np. 250 g lub 410 g) roztworu nasyconego na podstawie rozpuszczalności.'
keywords: [rozpuszczalność, stężenie procentowe, roztwór nasycony, przeliczanie, proporcja, masa wody, masa substancji]
---

## Pułapka za milion punktów: czy R = 25 g oznacza 25%?

```scene
model: chemia/stezenie-procentowe
title: 'Ta sama zlewka, dwie liczby: R i cₚ'
caption: 'Górny pasek: roztwór nasycony zbudowany tak jak w definicji rozpuszczalności – R gramów substancji i 100 g wody. Dolny pasek: 100 g tego samego roztworu.'
height: 440
params: { skala: 300, ukryj: true, woda: 100 }
controls:
  - { id: ms, label: Masa substancji, type: slider, min: 5, max: 150, step: 1, value: 25, unit: g }
steps:
  - title: 'R = 25 g – czy to 25%?'
    text: 'W 100 g wody rozpuszczono 25 g soli i roztwór jest nasycony. Spójrz na wagę i na górny pasek: ile waży **cały** roztwór? Zanim przejdziesz dalej, zdecyduj: $25\%$ czy mniej?'
    state: { ms: 25, woda: 100, wynik: false }
  - title: 'Nie 25%, tylko 20%'
    text: 'Roztwór waży $100 + 25 = 125\ \text{g}$, więc $c_p = 25 : 125 \cdot 100\% = 20\%$. Dolny pasek pokazuje to samo inaczej: w 100 g tego roztworu jest 20 g soli i 80 g wody.'
    state: { ms: 25, woda: 100, wynik: true }
  - title: 'Sól kuchenna: R = 36 g'
    text: 'Porcja wzorcowa ma masę $100 + 36 = 136\ \text{g}$. Stężenie roztworu nasyconego: $36 : 136 \cdot 100\% \approx 26{,}5\%$. Bardziej stężonego roztworu soli kuchennej w $20^\circ\text{C}$ nie da się zrobić.'
    state: { ms: 36, woda: 100, wynik: true }
  - title: 'R = 50 g'
    text: 'Masa roztworu to 150 g, a stężenie $33{,}3\%$. Liczba $c_p$ znów jest mniejsza od liczby $R$ – bo dzielimy przez $100 + R$, a nie przez 100.'
    state: { ms: 50, woda: 100, wynik: true }
  - title: 'R = 100 g, czyli pół na pół'
    text: 'Substancji jest tyle samo co wody, więc w 200 g roztworu dokładnie połowa to substancja: $c_p = 50\%$.'
    state: { ms: 100, woda: 100, wynik: true }
  - title: Większa porcja, to samo stężenie
    text: 'Wracamy do $R = 25\ \text{g}$, ale bierzemy **250 g** roztworu nasyconego – dwie porcje wzorcowe po 125 g. Jest w nich $2 \cdot 25 = 50\ \text{g}$ soli i $2 \cdot 100 = 200\ \text{g}$ wody. Stężenie się nie zmieniło: nadal $20\%$.'
    state: { ms: 50, woda: 200, wynik: true }
  - title: Twoja kolej
    text: 'Ostatni wiersz tabeli szybkiej kontroli: $R = 150\ \text{g}$. Policz masę roztworu i $c_p$, a potem kliknij **Pokaż wynik**. Możesz też ustawić suwakiem inne $R$ i sprawdzać swoje rachunki.'
    state: { ms: 150, woda: 100, wynik: false }
parts:
  - id: klocki
    name: Porcja wzorcowa (100 + R)
    text: 'Niebieski klocek to 100 g wody z definicji rozpuszczalności, kremowy – $R$ gramów substancji. Cały pasek ma masę $(100 + R)\ \text{g}$.'
  - id: klocki-po
    name: 100 g roztworu nasyconego
    text: 'Ten sam roztwór, ale odmierzone dokładnie 100 g. Masa kremowego klocka to stężenie procentowe – zawsze mniej niż $R$.'
  - id: odczyty
    name: Masy i wzór
    text: 'Dla roztworu nasyconego $m_s = R$ i $m_r = 100 + R$, stąd $c_p = \frac{R}{100 + R} \cdot 100\%$.'
  - id: waga
    name: Waga
    text: 'Pokazuje masę całego roztworu – to przez nią dzielimy, licząc stężenie procentowe.'
  - id: naczynie
    name: Zlewka z roztworem nasyconym
    text: 'W tym modelu cała substancja jest rozpuszczona – roztwór jest nasycony, ale bez osadu.'
```

Spójrz na takie zdanie z tablic chemicznych: *„W temperaturze $20^\circ\text{C}$ rozpuszczalność pewnej soli w wodzie wynosi $R = 25\ \text{g}$ na $100\ \text{g}$ wody”*.

Ktoś rzuca szybko odpowiedź: „Super, czyli nasycony roztwór tej soli ma stężenie $25\%$!”. **Prawda czy fałsz?**

Policzmy spokojnie! Skoro mamy $25\ \text{g}$ soli i $100\ \text{g}$ wody, to ile waży cały powstały roztwór?

$$
m_r = 25\ \text{g} + 100\ \text{g} = 125\ \text{g}
$$

A teraz obliczmy stężenie procentowe:

$$
c_p = \frac{25\ \text{g}}{125\ \text{g}} \cdot 100\% = 20\%
$$

Nie $25\%$, lecz **$20\%$**! Właśnie odkryliśmy najważniejszy most w całym rozdziale: połączenie między **rozpuszczalnością ($R$)** a **stężeniem procentowym ($c_p$)** roztworu nasyconego.

## Genialny most między rozpuszczalnością a stężeniem procentowym

Wszystko wynika z jednej linijki, którą już dobrze znasz:

- Rozpuszczalność **$R$** to liczba gramów substancji rozpuszczonej w dokładnie **$100\ \text{g}$ wody** (w roztworze nasyconym).
- Dlatego masa takiego wzorcowego roztworu nasyconego wynosi zawsze dokładnie **$(100 + R)\ \text{g}$**!

Wystarczy podstawić $m_s = R$ i $m_r = 100 + R$ do zwykłego wzoru na stężenie procentowe:

$$
c_p = \frac{R}{100 + R} \cdot 100\%
$$

```callout
kind: definicja
title: Związek rozpuszczalności i stężenia procentowego roztworu nasyconego
text: 'Dla **roztworu nasyconego** w danej temperaturze stężenie procentowe wyraża się wzorem $c_p = \frac{R}{100 + R} \cdot 100\%$, gdzie $R$ to wartość liczbowa rozpuszczalności (liczba gramów substancji na $100\ \text{g}$ wody). Uwaga: wzór działa **wyłącznie dla roztworu nasyconego** – dla roztworu nienasyconego jego stężenie jest mniejsze niż wynik z tego wzoru!'
```

Zauważ od razu świetną właściwość do szybkiego sprawdzania obliczeń: ponieważ mianownik $(100 + R)$ jest zawsze większy od $100$, **liczba $c_p$ (w $\%$) jest dla każdego roztworu nasyconego zawsze mniejsza niż liczba $R$ (w $\text{g}/100\ \text{g}$ wody)**! Jeśli wyjdzie odwrotnie – gdzieś wkradł się błąd rachunkowy!

## Trzy typy obliczeń, które warto mieć w małym palcu

Wszystkie zadania z tego tematu dzielą się na dokładnie trzy rodzaje. Zobaczmy każdy z nich na klarownych przykładach.

### Typ 1: Z rozpuszczalności obliczamy stężenie procentowe roztworu nasyconego

```derivation
title: 'Przykład 1 – Stężenie nasyconego roztworu soli kuchennej'
intro: 'W temperaturze $20^\circ\text{C}$ rozpuszczalność chlorku sodu ($\text{NaCl}$) wynosi $R = 36\ \text{g}/100\ \text{g}$ wody. Jakie jest maksymalne stężenie procentowe wodnego roztworu soli kuchennej w $20^\circ\text{C}$ (czyli stężenie roztworu nasyconego)?'
steps:
  - label: 'Krok 1 – Odczytujemy skład porcji wzorcowej'
    text: 'Z definicji rozpuszczalności w $100\ \text{g}$ wody rozpuszcza się maksymalnie $36\ \text{g}$ soli.'
    eq: 'm_s = 36\ \text{g}, \qquad m_{\text{wody}} = 100\ \text{g}'
    op: 'Dodajemy masę soli i masę wody'
    why: 'We wzorze na stężenie procentowe dzielimy przez masę całego roztworu ($m_r$), a nie przez masę samej wody.'
  - label: 'Krok 2 – Obliczamy masę roztworu nasyconego'
    eq: 'm_r = 100\ \text{g} + 36\ \text{g} = 136\ \text{g}'
    op: 'Podstawiamy $m_s = 36\ \text{g}$ i $m_r = 136\ \text{g}$ do wzoru na $c_p$'
    why: 'Dzielenie masy soli przez masę całego roztworu i pomnożenie przez $100\%$ mówi nam, ile gramów soli przypada na $100\ \text{g}$ roztworu.'
  - label: 'Krok 3 – Obliczamy stężenie procentowe'
    eq: 'c_p = \frac{36\ \text{g}}{136\ \text{g}} \cdot 100\%'
    op: 'Skracamy gramy, dzielimy $36$ przez $136$ i zaokrąglamy'
    why: 'Iloraz $\frac{36}{136} \approx 0{,}2647$, więc po pomnożeniu przez $100\%$ i zaokrągleniu do jednego miejsca po przecinku otrzymujemy $26{,}5\%$.'
  - eq: 'c_p \approx 26{,}5\%'
result: 'Nasycony roztwór soli kuchennej w temperaturze pokojowej ma stężenie około **$26{,}5\%$** – dlatego w $20^\circ\text{C}$ nie da się sporządzić np. $30\%$ roztworu $\text{NaCl}$.'
```

### Typ 2: Ze stężenia procentowego roztworu nasyconego obliczamy rozpuszczalność

Tu w ogóle nie trzeba kuć nowego, trudnego wzoru! Wystarczy pomyśleć o **$100\ \text{g}$ roztworu nasyconego**.

```derivation
title: 'Przykład 2 – Jak policzyć rozpuszczalność R ze stężenia 40%?'
intro: 'Nasycony roztwór pewnej soli w temperaturze $50^\circ\text{C}$ ma stężenie procentowe $c_p = 40\%$. Oblicz rozpuszczalność tej soli w $50^\circ\text{C}$.'
steps:
  - label: 'Krok 1 – Rozbijamy 100 g roztworu na sól i wodę'
    text: 'Skoro roztwór ma stężenie $40\%$, to w $100\ \text{g}$ tego roztworu jest $40\ \text{g}$ soli, a resztę stanowi woda:'
    eq: 'm_{\text{wody}} = 100\ \text{g} - 40\ \text{g} = 60\ \text{g}'
    op: 'Układamy proporcję na $100\ \text{g}$ wody'
    why: 'Rozpuszczalność $R$ zawsze podajemy na dokładnie $100\ \text{g}$ wody, a my na razie wiemy, ile soli rozpuszcza się w $60\ \text{g}$ wody.'
  - label: 'Krok 2 – Proporcja na 100 g wody'
    text: 'Skoro $40\ \text{g}$ soli przypada na $60\ \text{g}$ wody, to na $100\ \text{g}$ wody przypada $R$ gramów soli:'
    eq: '\frac{R}{100\ \text{g}} = \frac{40\ \text{g}}{60\ \text{g}}'
    op: 'Mnożymy obie strony przez $100\ \text{g}$'
    why: 'Dzięki temu po lewej stronie zostaje sama szukana rozpuszczalność $R$.'
  - label: 'Krok 3 – Wyznaczamy R'
    eq: 'R = \frac{40\ \text{g} \cdot 100\ \text{g}}{60\ \text{g}}'
    op: 'Skracamy gramy i dzielimy $4000$ przez $60$'
    why: 'Po skróceniu zer zostaje $400 : 6 = 66{,}666\dots$, co zaokrąglamy do jednego miejsca po przecinku.'
  - eq: 'R \approx 66{,}7\ \text{g}'
result: 'Rozpuszczalność tej soli w $50^\circ\text{C}$ wynosi około **$66{,}7\ \text{g}/100\ \text{g}$ wody**. Sprawdzenie intuicyjne: liczba $R$ ($66{,}7$) jest większa niż $c_p$ ($40\%$) – wszystko się zgadza!'
```

*(Jeśli wolisz korzystać z gotowego przekształconego wzoru, prowadzi on do tego samego rachunku: $R = \frac{c_p \cdot 100}{100\% - c_p}$, gdzie $100\% - c_p$ oznacza właśnie udział procentowy wody!)*

### Typ 3: Masa substancji i masa wody w dowolnej porcji roztworu nasyconego

Często znamy rozpuszczalność $R$ z tabeli, a mamy odpowiedzieć, ile gramów soli i ile gramów wody siedzi w konkretnej porcji roztworu nasyconego – na przykład w $250\ \text{g}$ albo w $410\ \text{g}$.

```derivation
title: 'Przykład 3A – Skład 250 g roztworu nasyconego (okrągły mnożnik)'
intro: 'W temperaturze $40^\circ\text{C}$ rozpuszczalność pewnej soli wynosi $R = 25\ \text{g}/100\ \text{g}$ wody. Oblicz masę soli i masę wody w **$250\ \text{g}$** roztworu nasyconego.'
steps:
  - label: 'Krok 1 – Budujemy porcję wzorcową'
    text: 'Z definicji rozpuszczalności łączymy $100\ \text{g}$ wody z $25\ \text{g}$ soli:'
    eq: '100\ \text{g}\ \text{wody} + 25\ \text{g}\ \text{soli} = 125\ \text{g}\ \text{roztworu}'
    op: 'Sprawdzamy, ile porcji wzorcowych mieści się w $250\ \text{g}$'
    why: 'Każda porcja tego samego roztworu nasyconego ma identyczny udział soli i wody, więc wystarczy znaleźć mnożnik.'
  - label: 'Krok 2 – Wyznaczamy mnożnik porcji'
    eq: '\frac{250\ \text{g}}{125\ \text{g}} = 2'
    op: 'Mnożymy masę soli z porcji wzorcowej przez $2$'
    why: 'Nasza porcja jest dokładnie $2$ razy większa od wzorcowej, więc mieści $2$ razy więcej soli.'
  - label: 'Krok 3 – Obliczamy masę soli'
    eq: 'm_s = 2 \cdot 25\ \text{g} = 50\ \text{g}'
    op: 'Mnożymy masę wody z porcji wzorcowej przez $2$'
    why: 'Tak samo podwajamy masę wody – możemy też odjąć $250\ \text{g} - 50\ \text{g}$ i dostaniemy ten sam wynik.'
  - label: 'Krok 4 – Obliczamy masę wody'
    eq: 'm_{\text{wody}} = 2 \cdot 100\ \text{g} = 200\ \text{g}'
    note: 'Sprawdzenie: $50\ \text{g} + 200\ \text{g} = 250\ \text{g}$.'
result: 'W $250\ \text{g}$ roztworu nasyconego znajduje się **$50\ \text{g}$ soli** i **$200\ \text{g}$ wody**.'
```

```derivation
title: 'Przykład 3B – Skład 410 g nasyconego roztworu KNO₃ (z proporcji)'
intro: 'W temperaturze $40^\circ\text{C}$ rozpuszczalność azotanu(V) potasu ($\text{KNO}_3$) wynosi $R = 64\ \text{g}/100\ \text{g}$ wody. Oblicz masę $\text{KNO}_3$ i masę wody zawarte w **$410\ \text{g}$** nasyconego roztworu tej soli.'
steps:
  - label: 'Krok 1 – Masa porcji wzorcowej'
    text: 'Z definicji rozpuszczalności budujemy porcję wzorcową z $100\ \text{g}$ wody i $64\ \text{g}$ soli:'
    eq: '100\ \text{g}\ \text{wody} + 64\ \text{g}\ \text{soli} = 164\ \text{g}\ \text{roztworu}'
    op: 'Układamy proporcję dla masy soli $m_s$'
    why: 'W $164\ \text{g}$ roztworu nasyconego jest $64\ \text{g}$ $\text{KNO}_3$, a my szukamy masy $m_s$ soli zawartej w $410\ \text{g}$ tego roztworu.'
  - label: 'Krok 2 – Proporcja dla masy soli'
    eq: '\frac{m_s}{410\ \text{g}} = \frac{64\ \text{g}}{164\ \text{g}}'
    op: 'Mnożymy obie strony przez $410\ \text{g}$'
    why: 'Zostawiamy szukaną masę $m_s$ samą po lewej stronie równania.'
  - label: 'Krok 3 – Wyznaczamy masę soli'
    eq: 'm_s = \frac{410\ \text{g} \cdot 64\ \text{g}}{164\ \text{g}}'
    op: 'Dzielimy $410$ przez $164$'
    why: 'Iloraz $\frac{410}{164} = 2{,}5$ jest dokładny – nasza porcja to $2{,}5$ porcji wzorcowej.'
  - eq: 'm_s = 2{,}5 \cdot 64\ \text{g}'
    op: 'Wykonujemy mnożenie'
    why: 'Dwa razy $64$ to $128$, a połowa z $64$ to $32$; razem $128 + 32 = 160$.'
  - eq: 'm_s = 160\ \text{g}'
    op: 'Odejmujemy masę soli od masy całego roztworu'
    why: 'Cały roztwór waży $410\ \text{g}$ i składa się tylko z soli i wody, więc różnica daje masę wody.'
  - label: 'Krok 4 – Obliczamy masę wody'
    eq: 'm_{\text{wody}} = 410\ \text{g} - 160\ \text{g} = 250\ \text{g}'
result: 'W $410\ \text{g}$ roztworu nasyconego znajduje się **$160\ \text{g}$ $\text{KNO}_3$** i **$250\ \text{g}$ wody**.'
```

## Tabela szybkiej kontroli – zapamiętaj te pary!

Spójrz na cztery bardzo charakterystyczne pary wartości dla roztworów nasyconych. Pomagają błyskawicznie oszacować wynik jeszcze przed sięgnięciem po kalkulator:

| Rozpuszczalność $R$ ($\text{g}/100\ \text{g}$ wody) | Masa roztworu wzorcowego ($100 + R$) | Stężenie roztworu nasyconego $c_p$ |
| :---: | :---: | :---: |
| $25\ \text{g}$ | $125\ \text{g}$ | **$20\%$** |
| $50\ \text{g}$ | $150\ \text{g}$ | **$33{,}3\%$** |
| $100\ \text{g}$ | $200\ \text{g}$ | **$50\%$** |
| $150\ \text{g}$ | $250\ \text{g}$ | **$60\%$** |

```callout
kind: wskazowka
title: 'Kiedy roztwór nasycony ma dokładnie 50%?'
text: 'Dokładnie wtedy, gdy w $100\ \text{g}$ wody rozpuszcza się **$100\ \text{g}$ substancji** ($R = 100\ \text{g}/100\ \text{g}$ wody)! Wtedy masa substancji jest równa masie wody, więc w $200\ \text{g}$ roztworu połowę ($50\%$) stanowi substancja, a połowę woda.'
```

## Trening wszystkich trzech typów zadań

```reveal
title: 'Zadanie 1 (Typ 1: z rozpuszczalności do stężenia) – gorący roztwór KNO₃'
prompt: 'W temperaturze $60^\circ\text{C}$ rozpuszczalność azotanu(V) potasu ($\text{KNO}_3$) wynosi $110\ \text{g}/100\ \text{g}$ wody. Oblicz stężenie procentowe roztworu nasyconego $\text{KNO}_3$ w tej temperaturze (wynik zaokrąglij do jednego miejsca po przecinku).'
hint: 'Masa roztworu wzorcowego to $100\ \text{g} + 110\ \text{g} = 210\ \text{g}$. Podziel $110$ przez $210$ i pomnóż przez $100\%$.'
steps:
  - label: 'Krok 1 – Masa porcji wzorcowej roztworu'
    text: 'Z definicji rozpuszczalności w $100\ \text{g}$ wody rozpuszcza się $110\ \text{g}$ soli $\text{KNO}_3$.'
    eq: 'm_r = 100\ \text{g} + 110\ \text{g} = 210\ \text{g}'
    op: 'Podstawiamy $m_s = 110\ \text{g}$ i $m_r = 210\ \text{g}$ do wzoru na $c_p$'
    why: 'Stężenie procentowe zawsze liczymy względem masy całego roztworu ($m_r$), a nie samej wody.'
  - label: 'Krok 2 – Obliczamy stężenie procentowe'
    eq: 'c_p = \frac{110\ \text{g}}{210\ \text{g}} \cdot 100\%'
    op: 'Skracamy gramy, dzielimy $110$ przez $210$ i zaokrąglamy'
    why: 'Po skróceniu zer otrzymujemy $\frac{11}{21} \approx 0{,}5238$, czyli po pomnożeniu przez $100\%$ około $52{,}4\%$.'
  - eq: 'c_p \approx 52{,}4\%'
result: 'Stężenie procentowe roztworu nasyconego $\text{KNO}_3$ w $60^\circ\text{C}$ wynosi około **$52{,}4\%$**.'
```

```reveal
title: 'Zadanie 2 (Typ 2: ze stężenia do rozpuszczalności) – wyznaczamy R'
prompt: 'W temperaturze $30^\circ\text{C}$ stężenie procentowe nasyconego roztworu pewnej soli wynosi $25\%$. Oblicz rozpuszczalność tej soli w $30^\circ\text{C}$ (wynik podaj z dokładnością do jednego miejsca po przecinku).'
hint: 'W $100\ \text{g}$ roztworu $25\%$ jest $25\ \text{g}$ soli i $75\ \text{g}$ wody. Policz z proporcji, ile soli przypada na $100\ \text{g}$ wody!'
steps:
  - label: 'Krok 1 – Skład 100 g roztworu nasyconego'
    text: 'W $100\ \text{g}$ roztworu o stężeniu $25\%$ znajduje się $25\ \text{g}$ soli. Obliczamy masę wody:'
    eq: 'm_{\text{wody}} = 100\ \text{g} - 25\ \text{g} = 75\ \text{g}'
    op: 'Układamy proporcję na $100\ \text{g}$ wody'
    why: 'Rozpuszczalność $R$ zawsze podajemy na dokładnie $100\ \text{g}$ wody, a my znamy masę soli przypadającą na $75\ \text{g}$ wody.'
  - label: 'Krok 2 – Proporcja na 100 g wody'
    eq: '\frac{R}{100\ \text{g}} = \frac{25\ \text{g}}{75\ \text{g}}'
    op: 'Mnożymy obie strony przez $100\ \text{g}$'
    why: 'Dzięki temu po lewej stronie zostaje samo $R$.'
  - label: 'Krok 3 – Wyznaczamy rozpuszczalność R'
    eq: 'R = \frac{25\ \text{g} \cdot 100\ \text{g}}{75\ \text{g}}'
    op: 'Skracamy ułamek $\frac{25}{75} = \frac{1}{3}$ i dzielimy $100$ przez $3$'
    why: 'Skrócenie przez $25$ daje proste dzielenie $100 : 3 = 33{,}333\dots$, które zaokrąglamy do jednego miejsca po przecinku.'
  - eq: 'R \approx 33{,}3\ \text{g}'
result: 'Rozpuszczalność tej soli w $30^\circ\text{C}$ wynosi około **$33{,}3\ \text{g}/100\ \text{g}$ wody**.'
```

```reveal
title: 'Zadanie 3 (Typ 3: porcja roztworu nasyconego) – skład 300 g roztworu'
prompt: 'Rozpuszczalność pewnej soli w temperaturze $40^\circ\text{C}$ wynosi $R = 50\ \text{g}/100\ \text{g}$ wody. Oblicz masę soli i masę wody zawarte w $300\ \text{g}$ roztworu nasyconego tej soli w $40^\circ\text{C}$.'
hint: 'Z $100\ \text{g}$ wody i $50\ \text{g}$ soli powstaje $150\ \text{g}$ roztworu nasyconego. Ile takich porcji mieści się w $300\ \text{g}$?'
steps:
  - label: 'Krok 1 – Masa porcji wzorcowej'
    text: 'Z definicji rozpuszczalności $100\ \text{g}$ wody i $50\ \text{g}$ soli tworzą jedną porcję wzorcową:'
    eq: '100\ \text{g}\ \text{wody} + 50\ \text{g}\ \text{soli} = 150\ \text{g}\ \text{roztworu}'
    op: 'Sprawdzamy, ile porcji wzorcowych mieści się w $300\ \text{g}$'
    why: 'Dzielenie docelowej masy roztworu przez masę porcji wzorcowej pokazuje, przez ile trzeba pomnożyć oba składniki.'
  - label: 'Krok 2 – Porównujemy porcje'
    eq: '\frac{300\ \text{g}}{150\ \text{g}} = 2'
    op: 'Mnożymy masę soli z porcji wzorcowej przez $2$'
    why: 'Skoro porcja roztworu jest $2$ razy większa, zawiera dokładnie $2$ razy więcej soli.'
  - label: 'Krok 3 – Masa soli w 300 g roztworu'
    eq: 'm_s = 2 \cdot 50\ \text{g} = 100\ \text{g}'
    op: 'Mnożymy masę wody z porcji wzorcowej przez $2$'
    why: 'Tak samo skalujemy masę wody (można też odjąć $300\ \text{g} - 100\ \text{g} = 200\ \text{g}$).'
  - label: 'Krok 4 – Masa wody w 300 g roztworu'
    eq: 'm_{\text{wody}} = 2 \cdot 100\ \text{g} = 200\ \text{g}'
result: 'W $300\ \text{g}$ roztworu nasyconego znajduje się **$100\ \text{g}$ soli** i **$200\ \text{g}$ wody**.'
```

```flashcards
title: Fiszki – błyskawiczne przeliczanie rozpuszczalności i stężenia
cards:
  - { front: 'Jaki wzór łączy stężenie procentowe $c_p$ roztworu nasyconego z rozpuszczalnością $R$?', back: '$c_p = \frac{R}{100 + R} \cdot 100\%$' }
  - { front: 'Czy liczba $c_p$ (w %) dla roztworu nasyconego jest większa czy mniejsza od liczby $R$ (w g/100 g wody)?', back: 'Zawsze **mniejsza**, ponieważ w mianowniku dzielimy przez $(100 + R) > 100$.' }
  - { front: 'Rozpuszczalność wynosi $R = 100\ \text{g}/100\ \text{g}$ wody. Jakie jest $c_p$ roztworu nasyconego?', back: 'Dokładnie $50\%$, bo $100\ \text{g}$ substancji znajduje się w $200\ \text{g}$ roztworu.' }
  - { front: 'Roztwór nasycony ma $c_p = 20\%$. Ile wynosi rozpuszczalność $R$?', back: '$25\ \text{g}/100\ \text{g}$ wody (bo $20\ \text{g}$ soli przypada na $80\ \text{g}$ wody, a $\frac{20}{80} \cdot 100 = 25$).' }
  - { front: 'Czy ze wzoru $c_p = \frac{R}{100 + R} \cdot 100\%$ można obliczyć stężenie roztworu **nienasyconego**?', back: 'Nie! Ten wzór dotyczy wyłącznie **roztworu nasyconego** (dla nienasyconego nie wykorzystujemy całego limitu $R$).' }
```

## Sprawdź się

```quiz
title: Sprawdź się – rozpuszczalność a stężenie procentowe
questions:
  - question: 'W pewnej temperaturze rozpuszczalność soli wynosi R = 60 g/100 g wody. Jakie jest stężenie procentowe roztworu nasyconego tej soli?'
    options:
      - text: '37,5%'
        correct: true
      - text: '60%'
        feedback: '60 g substancji rozpuszczono w 100 g wody, więc masa całego roztworu wynosi 160 g, a nie 100 g!'
      - text: '40%'
        feedback: 'Sprawdź obliczenie: masa całego roztworu wynosi $160\ \text{g}$, a udział $60\ \text{g}$ w $160\ \text{g}$ to $37{,}5\%$.'
      - text: '62,5%'
        feedback: '62,5% to udział procentowy wody w tym roztworze (100 g / 160 g), a pytamy o stężenie soli.'
    explanation: |
      Najpierw obliczamy masę porcji wzorcowej roztworu nasyconego:

      $$
      m_r = 100\ \text{g} + 60\ \text{g} = 160\ \text{g}
      $$

      Następnie wyznaczamy stężenie procentowe:

      $$
      c_p = \frac{60\ \text{g}}{160\ \text{g}} \cdot 100\% = 37{,}5\%
      $$
  - question: 'Roztwór nasycony pewnej substancji ma w temperaturze 20 °C stężenie procentowe 50%. Ile wynosi jej rozpuszczalność w tej temperaturze?'
    options:
      - text: '100 g/100 g wody'
        correct: true
      - text: '50 g/100 g wody'
        feedback: 'Jeśli R = 50 g/100 g wody, to w 150 g roztworu jest 50 g substancji, co daje tylko 33,3%, a nie 50%.'
      - text: '200 g/100 g wody'
        feedback: 'W roztworze 50% masa substancji jest równa masie wody (50 g na 50 g wody), więc na 100 g wody przypada dokładnie 100 g substancji.'
    explanation: |
      W $100\ \text{g}$ roztworu $50\%$ jest $50\ \text{g}$ substancji i dokładnie $50\ \text{g}$ wody:

      $$
      m_{\text{wody}} = 100\ \text{g} - 50\ \text{g} = 50\ \text{g}
      $$

      Aby otrzymać rozpuszczalność (na $100\ \text{g}$ wody), podwajamy masę substancji:

      $$
      R = 2 \cdot 50\ \text{g} = 100\ \text{g}
      $$
  - question: 'Rozpuszczalność pewnej soli wynosi 40 g/100 g wody. Ile gramów soli i ile gramów wody znajduje się w 280 g roztworu nasyconego tej soli?'
    options:
      - text: '80 g soli i 200 g wody'
        correct: true
      - text: '112 g soli i 168 g wody'
        feedback: '40% z 280 g to 112 g, ale R = 40 g/100 g wody NIE oznacza stężenia 40%! Masa porcji wzorcowej to 140 g, a 280 g to dokładnie 2 takie porcje.'
      - text: '40 g soli i 240 g wody'
        feedback: '40 g soli nasyca 100 g wody, co daje 140 g roztworu. W 280 g (dwa razy więcej) mieści się dwa razy więcej soli i dwa razy więcej wody.'
    explanation: |
      Najpierw obliczamy masę porcji wzorcowej:

      $$
      100\ \text{g}\ \text{wody} + 40\ \text{g}\ \text{soli} = 140\ \text{g}\ \text{roztworu}
      $$

      Porcja $280\ \text{g}$ jest dwa razy większa ($\frac{280\ \text{g}}{140\ \text{g}} = 2$), więc mnożymy oba składniki przez $2$:

      $$
      m_s = 2 \cdot 40\ \text{g} = 80\ \text{g}
      $$

      $$
      m_{\text{wody}} = 2 \cdot 100\ \text{g} = 200\ \text{g}
      $$
  - question: 'Które z poniższych zdań jest ZAWSZE prawdziwe dla każdego wodnego roztworu nasyconego?'
    options:
      - text: 'Wartość liczbowa stężenia procentowego $c_p$ jest mniejsza od wartości liczbowej rozpuszczalności $R$ (wyrażonej w $\text{g}/100\ \text{g}$ wody).'
        correct: true
      - text: 'Wartość liczbowa stężenia procentowego $c_p$ jest zawsze równa wartości liczbowej rozpuszczalności $R$.'
        feedback: 'Ponieważ masa roztworu $(100 + R)$ jest zawsze większa niż $100\ \text{g}$ samej wody, $c_p$ jest zawsze mniejsze od $R$.'
      - text: 'Stężenie procentowe roztworu nasyconego może przekroczyć $100\%$, jeśli $R > 100\ \text{g}/100\ \text{g}$ wody.'
        feedback: 'Nawet gdy $R = 200\ \text{g}/100\ \text{g}$ wody, masa roztworu wynosi $300\ \text{g}$, więc $c_p = \frac{200}{300} \cdot 100\% \approx 66{,}7\%$ – stężenie nigdy nie przekracza $100\%$!'
  - question: 'W $20^\circ\text{C}$ rozpuszczalność $\text{NaCl}$ wynosi $36\ \text{g}/100\ \text{g}$ wody ($c_p$ roztworu nasyconego $\approx 26{,}5\%$). Czy w $20^\circ\text{C}$ można otrzymać wodny roztwór $\text{NaCl}$ o stężeniu $30\%$?'
    options:
      - text: 'Nie, ponieważ w 20 °C maksymalne możliwe stężenie roztworu NaCl wynosi około 26,5% – nadmiar soli zostanie na dnie.'
        correct: true
      - text: 'Tak, wystarczy dosypać więcej soli i dłużej mieszać.'
        feedback: 'Rozpuszczalność wyznacza nieprzekraczalny limit w danej temperaturze – w 20 °C roztwór NaCl nie może przekroczyć 26,5%.'
      - text: 'Tak, wystarczy przygotować większą objętość roztworu.'
        feedback: 'Większa ilość wody pozwala rozpuścić więcej gramów soli, ale nie zmienia maksymalnego stężenia procentowego.'
```

## Podsumowanie

- Ponieważ rozpuszczalność $R$ dotyczy **$100\ \text{g}$ wody**, masa wzorcowego roztworu nasyconego wynosi zawsze **$(100 + R)\ \text{g}$**.
- Stężenie procentowe roztworu nasyconego obliczamy z rozpuszczalności wzorem: $c_p = \frac{R}{100 + R} \cdot 100\%$.
- Aby obliczyć rozpuszczalność $R$ ze stężenia $c_p$ roztworu nasyconego, bierzemy $100\ \text{g}$ roztworu ($c_p$ gramów substancji i $(100 - c_p)$ gramów wody) i przeliczamy z proporcji na $100\ \text{g}$ wody.
- Aby znaleźć masę substancji i wody w dowolnej porcji roztworu nasyconego (np. $250\ \text{g}$), budujemy porcję wzorcową o masie $(100 + R)\ \text{g}$ i skalujemy oba składniki za pomocą proporcji.
- Dla każdego roztworu nasyconego liczba $c_p$ (w $\%$) jest zawsze **mniejsza** od liczby $R$ (w $\text{g}/100\ \text{g}$ wody) i nigdy nie może przekroczyć $100\%$.
