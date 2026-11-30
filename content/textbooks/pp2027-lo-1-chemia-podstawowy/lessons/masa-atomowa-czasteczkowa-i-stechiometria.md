---
title: "Masa atomowa, masa cząsteczkowa i obliczenia stechiometryczne"
requirements: ["II.1", "II.6", "II.7"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest unit (u) oraz odczytasz z układu okresowego masy atomowe pierwiastków z rozsądnym zaokrągleniem,'
  - 'obliczysz masę cząsteczkową (masę wzoru) związków jonowych, w tym soli z nawiasami i hydratów,'
  - 'wykorzystasz zbilansowane równanie reakcji oraz stosunki masowe do obliczenia mas substratów potrzebnych do otrzymania zadanej masy produktu,'
  - 'przedstawisz wyniki obliczeń stechiometrycznych z zachowaniem odpowiedniej liczby cyfr znaczących.'
keywords: [unit, masa atomowa, masa cząsteczkowa, hydrat, stechiometria, stosunek masowy, prawo zachowania masy, cyfry znaczące]
---

## Jak policzyć atomy za pomocą zwykłej wagi?

W laboratorium masz otrzymać dokładnie $4{,}0\ \text{g}$ czarnego tlenku miedzi(II) ($\text{CuO}$) w dwuetapowej syntezie: najpierw strącając wodorotlenek miedzi(II) z $\text{CuSO}_4$ i $\text{NaOH}$, a potem rozkładając go termicznie. Na stole stoi waga i słoiki z odczynnikami. Pojawia się bardzo konkretne pytanie: **ile gramów $\text{CuSO}_4$ oraz ile gramów $\text{NaOH}$ trzeba odważyć?**

Z równania reakcji wynika, że na każdą jedną jednostkę $\text{CuSO}_4$ przypadają dokładnie dwie jednostki $\text{NaOH}$. Nie możemy jednak liczyć pojedynczych jonów pęsetą – w zaledwie czterech gramach $\text{CuO}$ znajduje się ponad $3 \cdot 10^{22}$ jonów miedzi! Na szczęście w chemii potrafimy **liczyć atomy przez ważenie**. Jeśli znamy masy pojedynczych atomów z układu okresowego, to ich stały stosunek masowy przenosi się wprost na gramy na szalce wagi.

## Unit i masa atomowa w układzie okresowym

Pojedyncze atomy są niewyobrażalnie lekkie – jeden atom wodoru ma masę około $1{,}67 \cdot 10^{-24}\ \text{g}$. Posługiwanie się na co dzień tak małymi ułamkami w gramach byłoby skrajnie niewygodne. Dlatego chemicy wprowadzili specjalną jednostkę dla świata mikroskopowego: **unit** (symbol $\text{u}$).

```callout
kind: definicja
title: 'Unit (u) i masa atomowa'
text: '**Unit ($1\ \text{u}$)** to jednostka masy atomowej równa $\frac{1}{12}$ masy atomu najpowszechniejszego izotopu węgla $^{12}\text{C}$ ($1\ \text{u} \approx 1{,}66 \cdot 10^{-24}\ \text{g}$). **Masa atomowa** pierwiastka podawana w układzie okresowym to wyrażona w unitach średnia ważona mas atomów wszystkich jego naturalnych izotopów.'
```

To właśnie obecność różnych izotopów tłumaczy, dlaczego w układzie okresowym masy atomowe nie są liczbami całkowitymi. Na przykład naturalny chlor to mieszanina w przybliżeniu $75\%$ izotopu $^{35}\text{Cl}$ i $25\%$ izotopu $^{37}\text{Cl}$, dlatego jego średnia masa atomowa wynosi $35{,}45\ \text{u}$ – niemal dokładnie pośrodku między $35$ a $36$!

```callout
kind: wskazowka
title: 'Jak zaokrąglać masy atomowe i pilnować cyfr znaczących?'
text: 'W obliczeniach szkolnych większość mas atomowych zaokrąglamy do najbliższej liczby całkowitej (np. $\text{H} = 1\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{Na} = 23\ \text{u}$), **ale dla pierwiastków o części dziesiętnej bliskiej $0{,}5$ zachowujemy pierwszą cyfrę po przecinku** – dotyczy to szczególnie chloru ($\text{Cl} = 35{,}5\ \text{u}$) oraz miedzi ($\text{Cu} = 63{,}5\ \text{u}$). Wynik końcowy zadania zaokrąglamy zgodnie z liczbą **cyfr znaczących** danych wejściowych (np. dla danej $4{,}0\ \text{g}$ podajemy $2$ cyfry znaczące, a dla $2{,}87\ \text{g}$ podajemy $3$ cyfry znaczące).'
```

Oto podręczny wyciąg mas atomowych pierwiastków, z których najczęściej korzystamy w tym rozdziale:

| Pierwiastek | Symbol | Masa w układzie okresowym ($\text{u}$) | Wartość przyjmowana w obliczeniach ($\text{u}$) |
| :--- | :---: | :---: | :---: |
| Wodór | $\text{H}$ | $1{,}008$ | $1$ |
| Węgiel | $\text{C}$ | $12{,}011$ | $12$ |
| Azot | $\text{N}$ | $14{,}007$ | $14$ |
| Tlen | $\text{O}$ | $15{,}999$ | $16$ |
| Sód | $\text{Na}$ | $22{,}990$ | $23$ |
| Fosfor | $\text{P}$ | $30{,}974$ | $31$ |
| Siarka | $\text{S}$ | $32{,}06$ | $32$ |
| Chlor | $\text{Cl}$ | $35{,}45$ | $35{,}5$ |
| Wapń | $\text{Ca}$ | $40{,}078$ | $40$ |
| Miedź | $\text{Cu}$ | $63{,}546$ | $63{,}5$ |
| Srebro | $\text{Ag}$ | $107{,}87$ | $108$ |

## Masa cząsteczkowa (masa wzoru) związków jonowych i hydratów

Wiesz już z Lekcji 1, że związki jonowe tworzą sieć krystaliczną, a nie pojedyncze cząsteczki. Mimo to w praktyce szkolnej sumę mas atomowych wszystkich atomów występujących we wzorze związku nazywamy tradycyjnie **masą cząsteczkową** (ściślej: masą jednostki formalnej / masą wzoru).

```scene
model: chemia/stechiometria-waga
title: Linijka mas – z czego składa się masa wzoru
caption: 'Każdy klocek to jeden atom, a jego długość jest proporcjonalna do masy atomowej (H 1 u, O 16 u, Cu 63,5 u…). Kliknij wiersz, żeby podświetlić atomy jednego pierwiastka.'
height: 470
start: steps
params: { tryb: masa, zwiazek: NaOH, suma: true }
controls:
  - id: zwiazek
    label: Związek
    type: choice
    options: [{ value: NaOH, label: NaOH }, { value: CuO, label: CuO }, { value: CuSO4, label: 'CuSO₄' }, { value: 'Ca3(PO4)2', label: 'Ca₃(PO₄)₂' }, { value: 'CaSO4·2H2O', label: 'CaSO₄·2H₂O' }, { value: AgNO3, label: 'AgNO₃' }, { value: NaCl, label: NaCl }, { value: AgCl, label: AgCl }]
steps:
  - title: Atomy na linijce
    text: 'Wodorotlenek sodu: jeden atom Na, jeden O i jeden H. Klocek wodoru jest ledwie widoczny – $1\ \text{u}$ przy $23\ \text{u}$ sodu. Suma mas wszystkich atomów to masa wzoru: $40\ \text{u}$.'
    state: { zwiazek: NaOH, suma: true }
  - title: Połówka zostaje
    text: 'Tlenek miedzi(II): $63{,}5\ \text{u} + 16\ \text{u} = 79{,}5\ \text{u}$. Masę miedzi zaokrąglamy do $63{,}5$, a nie do $64$.'
    focus: sklad
    state: { zwiazek: CuO, suma: true }
  - title: Indeks mnoży atom
    text: 'W $\text{CuSO}_4$ indeks $4$ stoi przy tlenie: cztery klocki po $16\ \text{u}$, razem $64\ \text{u}$. Cały wzór: $159{,}5\ \text{u}$.'
    state: { zwiazek: CuSO4, suma: true }
  - title: Indeks za nawiasem
    text: 'W $\text{Ca}_3(\text{PO}_4)_2$ indeks $2$ za nawiasem mnoży wszystko w środku: $2$ atomy P i $2 \cdot 4 = 8$ atomów O. Policz klocki tlenu na linijce.'
    focus: linijka
    state: { zwiazek: 'Ca3(PO4)2', suma: true }
  - title: Hydrat – kropka to dodawanie
    text: 'Gips $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$: do $136\ \text{u}$ soli dodajemy dwie cząsteczki wody po $18\ \text{u}$. Niebieskie klocki na końcu linijki to woda krystalizacyjna.'
    state: { zwiazek: 'CaSO4·2H2O', suma: true }
  - title: Twoja kolej
    text: 'Niebieskie kryształy z pracowni, $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$. Policz w zeszycie masę soli i masę pięciu cząsteczek wody – wynik sprawdzisz w zadaniach pod lekcją.'
    focus: sklad
    state: { zwiazek: 'CuSO4·5H2O', suma: false }
parts:
  - id: linijka
    name: Linijka mas
    text: 'Atomy wzoru ułożone jeden za drugim; długość klocka jest proporcjonalna do masy atomowej. Cała długość to masa wzoru.'
  - id: sklad
    name: Skład wzoru
    text: 'Liczba atomów każdego pierwiastka razy jego masa atomowa (w unitach, zaokrąglona jak w lekcji).'
  - id: suma
    name: Masa wzoru
    text: 'Suma mas wszystkich atomów we wzorze – masa cząsteczkowa (ściślej: masa wzoru) w unitach.'
```

Jak ją obliczyć? Mnożymy masę atomową każdego pierwiastka przez liczbę jego atomów we wzorze i sumujemy wyniki. Zwróć szczególną uwagę na **nawiasy** oraz na **hydraty** (sole uwodnione)!

### Przykłady obliczeń krok po kroku

```derivation
title: 'Przykłady 1–3 – Masy wzorów prostych związków jonowych (NaOH, CuO, CuSO₄)'
intro: 'Korzystamy z zaokrąglonych mas atomowych z powyższej tabeli: $\text{H} = 1\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{Na} = 23\ \text{u}$, $\text{S} = 32\ \text{u}$, $\text{Cu} = 63{,}5\ \text{u}$.'
steps:
  - label: 'Przykład 1 – Wodorotlenek sodu ($\text{NaOH}$)'
    text: 'We wzorze występuje po jednym atomie sodu, tlenu i wodoru:'
    eq: 'm_{\text{NaOH}} = 23\ \text{u} + 16\ \text{u} + 1\ \text{u} = 40\ \text{u}'
    op: 'Przechodzimy do tlenku miedzi(II) ($\text{CuO}$)'
    why: 'Dla miedzi zachowujemy pierwszą cyfrę po przecinku ($63{,}5\ \text{u}$), zamiast zaokrąglać ją do $64\ \text{u}$.'
  - label: 'Przykład 2 – Tlenek miedzi(II) ($\text{CuO}$)'
    eq: 'm_{\text{CuO}} = 63{,}5\ \text{u} + 16\ \text{u} = 79{,}5\ \text{u}'
    op: 'Obliczamy masę bezwodnego siarczanu(VI) miedzi(II) ($\text{CuSO}_4$)'
    why: 'Indeks $4$ stoi bezpośrednio przy tlenie, więc dotyczy wyłącznie atomów tlenu ($4 \cdot 16\ \text{u}$).'
  - label: 'Przykład 3 – Bezwodny siarczan(VI) miedzi(II) ($\text{CuSO}_4$)'
    eq: 'm_{\text{CuSO}_4} = 63{,}5\ \text{u} + 32\ \text{u} + 4 \cdot 16\ \text{u}'
    op: 'Wykonujemy mnożenie dla tlenu ($4 \cdot 16 = 64$)'
    why: 'Zgodnie z kolejnością działań najpierw obliczamy łączną masę czterech atomów tlenu.'
  - eq: 'm_{\text{CuSO}_4} = 63{,}5\ \text{u} + 32\ \text{u} + 64\ \text{u} = 159{,}5\ \text{u}'
result: 'Masy wzorów wynoszą: $m_{\text{NaOH}} = 40\ \text{u}$, $m_{\text{CuO}} = 79{,}5\ \text{u}$ oraz $m_{\text{CuSO}_4} = 159{,}5\ \text{u}$.'
```

```derivation
title: 'Przykład 4 – Sól z nawiasem: fosforan(V) wapnia Ca₃(PO₄)₂'
intro: 'Indeks $2$ za nawiasem mnoży wszystkie atomy wewnątrz nawiasu – mamy więc $2$ atomy fosforu i $2 \cdot 4 = 8$ atomów tlenu ($\text{Ca} = 40\ \text{u}$, $\text{P} = 31\ \text{u}$, $\text{O} = 16\ \text{u}$).'
steps:
  - label: 'Krok 1 – Zapisanie sumy mas atomów z nawiasem'
    eq: 'm_{\text{Ca}_3(\text{PO}_4)_2} = 3 \cdot 40\ \text{u} + 2 \cdot (31\ \text{u} + 4 \cdot 16\ \text{u})'
    op: 'Obliczamy masę atomów wapnia oraz zawartość nawiasu ($\text{PO}_4$)'
    why: 'Masa jednej grupy fosforanowej(V) wynosi $31\ \text{u} + 64\ \text{u} = 95\ \text{u}$, a trzech atomów wapnia $3 \cdot 40\ \text{u} = 120\ \text{u}$.'
  - label: 'Krok 2 – Pomnożenie masy grupy w nawiasie przez indeks $2$'
    eq: 'm_{\text{Ca}_3(\text{PO}_4)_2} = 120\ \text{u} + 2 \cdot 95\ \text{u}'
    op: 'Wykonujemy mnożenie $2 \cdot 95\ \text{u} = 190\ \text{u}$'
    why: 'Indeks za nawiasem oznacza dwie kompletne grupy $\text{PO}_4$ w jednej jednostce wzoru soli.'
  - label: 'Krok 3 – Dodanie obu składników'
    eq: 'm_{\text{Ca}_3(\text{PO}_4)_2} = 120\ \text{u} + 190\ \text{u} = 310\ \text{u}'
result: 'Masa wzoru fosforanu(V) wapnia wynosi **$m_{\text{Ca}_3(\text{PO}_4)_2} = 310\ \text{u}$**.'
```

```derivation
title: 'Przykład 5 – Hydraty: CuSO₄·5H₂O oraz gips CaSO₄·2H₂O'
intro: 'Hydraty to sole zawierające wodę krystalizacyjną w sieci kryształu. Zaczynamy od masy jednej cząsteczki wody, a potem dodajemy wielokrotność tej masy do masy soli bezwodnej.'
steps:
  - label: 'Krok 1 – Masa jednej cząsteczki wody ($\text{H}_2\text{O}$)'
    eq: 'm_{\text{H}_2\text{O}} = 2 \cdot 1\ \text{u} + 16\ \text{u} = 18\ \text{u}'
    op: 'Obliczamy masę pięciowodnego $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ (błękitne kryształy z pracowni)'
    why: 'Do znanej już masy bezwodnego $\text{CuSO}_4$ ($159{,}5\ \text{u}$) dodajemy masę pięciu cząsteczek wody ($5 \cdot 18\ \text{u}$).'
  - label: 'Krok 2 – Pięciowodny siarczan(VI) miedzi(II) ($\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$)'
    eq: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 159{,}5\ \text{u} + 5 \cdot 18\ \text{u}'
    op: 'Obliczamy masę wody krystalizacyjnej ($5 \cdot 18 = 90$) i sumujemy'
    why: 'Kropka we wzorze hydratu oznacza przyłączenie cząsteczek wody w sieci kryształu, dlatego ich masę dodajemy.'
  - eq: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 159{,}5\ \text{u} + 90\ \text{u} = 249{,}5\ \text{u}'
    op: 'Obliczamy masę bezwodnego $\text{CaSO}_4$ potrzebną dla gipsu ($\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$)'
    why: 'Najpierw wyznaczamy masę części solnej ($\text{Ca} = 40\ \text{u}$, $\text{S} = 32\ \text{u}$, $4 \cdot \text{O} = 64\ \text{u}$), a następnie dodamy dwie cząsteczki wody.'
  - label: 'Krok 3 – Dwuwodny siarczan(VI) wapnia ($\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$ – gips)'
    eq: 'm_{\text{CaSO}_4} = 40\ \text{u} + 32\ \text{u} + 4 \cdot 16\ \text{u} = 136\ \text{u}'
    op: 'Dodajemy masę dwóch cząsteczek wody ($2 \cdot 18\ \text{u} = 36\ \text{u}$)'
    why: 'We wzorze gipsu na jedną jednostkę $\text{CaSO}_4$ przypadają dwie cząsteczki wody krystalizacyjnej.'
  - eq: 'm_{\text{CaSO}_4 \cdot 2\text{H}_2\text{O}} = 136\ \text{u} + 36\ \text{u} = 172\ \text{u}'
result: 'Masy hydratów wynoszą: **$m_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 249{,}5\ \text{u}$** oraz **$m_{\text{CaSO}_4 \cdot 2\text{H}_2\text{O}} = 172\ \text{u}$**.'
```

```callout
kind: uwaga
title: 'Kropka w hydracie to dodawanie, NIE mnożenie!'
text: 'Kropka we wzorze $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ nie jest znakiem mnożenia z matematyki! Oznacza ona, że w sieci krystalicznej na każdą jednostkę $\text{CuSO}_4$ przypada $5$ cząsteczek wody – ich masy **dodajemy**. W kryształach $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ aż $\frac{90}{249{,}5} \cdot 100\% \approx 36\%$ masy stanowi woda krystalizacyjna!'
```

## Obliczenia stechiometryczne – ile substratów odważyć?

**Stechiometria** to dział chemii zajmujący się zależnościami ilościowymi między substratami a produktami reakcji. Jej fundamentem jest prosta obserwacja: jeśli w reakcji jedna jednostka substancji A o masie $159{,}5\ \text{u}$ daje jedną jednostkę produktu C o masie $79{,}5\ \text{u}$, to dokładnie taki sam **stosunek masowy** obowiązuje dla miliardów jednostek ważonych w gramach:

$$
159{,}5\ \text{g}\ \text{substancji A} \longrightarrow 79{,}5\ \text{g}\ \text{produktu C}
$$

```scene
model: chemia/stechiometria-waga
title: Waga reakcji – unity i gramy
caption: 'Na lewej szalce substraty, na prawej produkty; wysokość klocka jest proporcjonalna do masy (współczynnik · masa wzoru). Przełącz jednostkę, żeby zobaczyć ten sam stosunek mas w gramach.'
height: 470
start: steps
params: { tryb: reakcja, reakcja: cuo, jednostka: u, bladWspolczynnika: false }
controls:
  - id: reakcja
    label: Reakcja
    type: choice
    options: [{ value: cuo, label: 'CuSO₄ + 2 NaOH (→ CuO)' }, { value: agcl, label: 'AgNO₃ + NaCl (→ AgCl)' }]
  - id: jednostka
    label: Jednostka
    type: choice
    options: [{ value: u, label: unity (u) }, { value: g, label: gramy (g) }]
  - { id: bladWspolczynnika, label: Pomiń „2” przed NaOH, type: toggle, value: false }
steps:
  - title: Masy po obu stronach
    text: 'Zapis sumaryczny syntezy $\text{CuO}$. Substraty: $159{,}5\ \text{u} + 2 \cdot 40\ \text{u} = 239{,}5\ \text{u}$. Produkty: $79{,}5 + 142 + 18 = 239{,}5\ \text{u}$. Belka stoi poziomo – prawo zachowania masy.'
    state: { reakcja: cuo, jednostka: u, bladWspolczynnika: false }
  - title: Bez współczynnika 2
    text: 'Gdy zapomnimy o $2$ przed $\text{NaOH}$, po lewej zostaje tylko $199{,}5\ \text{u}$. Masy się nie zgadzają – to znak, że równanie jest źle zbilansowane, a w zlewce zabrakłoby połowy wodorotlenku.'
    focus: szalka-substraty
    state: { reakcja: cuo, jednostka: u, bladWspolczynnika: true }
  - title: Z unitów na gramy
    text: 'Stosunek mas jest ten sam dla jednej jednostki wzoru i dla miliardów. Dla $4{,}0\ \text{g}$ $\text{CuO}$: $159{,}5\ \text{g} \cdot 4{,}0\ \text{g} / 79{,}5\ \text{g} \approx 8{,}0\ \text{g}$ $\text{CuSO}_4$ i $80\ \text{g} \cdot 4{,}0\ \text{g} / 79{,}5\ \text{g} \approx 4{,}0\ \text{g}$ $\text{NaOH}$.'
    focus: rachunek
    state: { reakcja: cuo, jednostka: g, bladWspolczynnika: false }
  - title: Strącanie AgCl w unitach
    text: 'Tu wszystkie współczynniki są równe $1$: $170\ \text{u} + 58{,}5\ \text{u} = 143{,}5\ \text{u} + 85\ \text{u}$.'
    state: { reakcja: agcl, jednostka: u, bladWspolczynnika: false }
  - title: 'AgCl w gramach: kontrola'
    text: 'Dla $2{,}87\ \text{g}$ $\text{AgCl}$ potrzeba $3{,}40\ \text{g}$ $\text{AgNO}_3$ i $1{,}17\ \text{g}$ $\text{NaCl}$; powstaje też $1{,}70\ \text{g}$ $\text{NaNO}_3$. Obie szalki: $4{,}57\ \text{g}$.'
    state: { reakcja: agcl, jednostka: g, bladWspolczynnika: false }
parts:
  - id: szalka-substraty
    name: Substraty
    text: 'Masy substratów z uwzględnieniem współczynników stechiometrycznych (2 NaOH to 80 u, nie 40 u).'
  - id: szalka-produkty
    name: Produkty
    text: 'Masy wszystkich produktów, także tych „ubocznych”, jak $\text{Na}_2\text{SO}_4$ i woda.'
  - id: belka
    name: Belka wagi
    text: 'Poziomo, gdy masy po obu stronach są równe. Przechył oznacza błąd w równaniu – masa nie może zniknąć ani powstać.'
  - id: rachunek
    name: Rachunek
    text: 'Sumy mas w unitach albo proporcja w gramach z wynikiem zaokrąglonym do liczby cyfr znaczących danej.'
```

### Przykład 1: Ile CuSO₄ i NaOH potrzeba na 4,0 g CuO?

Wróćmy do naszego wyzwania ze wstępu! Otrzymywanie tlenku miedzi(II) przebiega w dwóch etapach:

- Etap 1 (strącanie): $\text{CuSO}_4 + 2\ \text{NaOH} \to \text{Cu(OH)}_2\downarrow + \text{Na}_2\text{SO}_4$
- Etap 2 (rozkład termiczny): $\text{Cu(OH)}_2 \xrightarrow{T} \text{CuO} + \text{H}_2\text{O}$

Zauważ, że każda jednostka $\text{CuSO}_4$ daje dokładnie jedną jednostkę $\text{Cu(OH)}_2$, a ta po ogrzaniu daje jedną jednostkę $\text{CuO}$. Zapis sumaryczny obu etapów ma więc postać:

$$
\text{CuSO}_4 + 2\ \text{NaOH} \to \text{CuO} + \text{Na}_2\text{SO}_4 + \text{H}_2\text{O}
$$

```derivation
title: 'Przykład 1 – Obliczenie mas substratów do otrzymania 4,0 g CuO'
intro: 'W zbilansowanym zapisie sumarycznym $\text{CuSO}_4 + 2\ \text{NaOH} \to \text{CuO} + \text{Na}_2\text{SO}_4 + \text{H}_2\text{O}$ zgadzają się wszystkie atomy ($\text{Cu}: 1$, $\text{S}: 1$, $\text{Na}: 2$, $\text{H}: 2$, $\text{O}: 6$). Kluczowy jest współczynnik **$2$** przed $\text{NaOH}$.'
steps:
  - label: 'Krok 1 – Masy wzorów ze współczynnikami stechiometrycznymi'
    text: 'Odczytujemy znane masy: $m_{\text{CuSO}_4} = 159{,}5\ \text{u}$ oraz $m_{\text{CuO}} = 79{,}5\ \text{u}$. Dla dwóch jednostek wodorotlenku sodu obliczamy:'
    eq: 'm_{2\ \text{NaOH}} = 2 \cdot 40\ \text{u} = 80\ \text{u}'
    note: 'Kontrola prawa zachowania masy: substraty $159{,}5\ \text{u} + 80\ \text{u} = 239{,}5\ \text{u}$; produkty $79{,}5\ \text{u} + 142\ \text{u} + 18\ \text{u} = 239{,}5\ \text{u}$.'
    op: 'Układamy proporcję dla bezwodnego $\text{CuSO}_4$'
    why: 'Skoro z $159{,}5\ \text{g}$ $\text{CuSO}_4$ powstaje $79{,}5\ \text{g}$ $\text{CuO}$, to taki sam stosunek mas obowiązuje dla docelowych $4{,}0\ \text{g}$ produktu.'
  - label: 'Krok 2 – Proporcja dla bezwodnego siarczanu(VI) miedzi(II)'
    eq: '\frac{m_{\text{CuSO}_4}}{4{,}0\ \text{g}} = \frac{159{,}5\ \text{g}}{79{,}5\ \text{g}}'
    op: 'Wyznaczamy $m_{\text{CuSO}_4}$ i obliczamy licznik'
    why: 'Mnożymy obie strony proporcji przez $4{,}0\ \text{g}$; gramy w liczniku i mianowniku częściowo się skracają, zostawiając wynik w gramach.'
  - eq: 'm_{\text{CuSO}_4} = \frac{638}{79{,}5}\ \text{g} \approx 8{,}025\ \text{g}'
    op: 'Układamy proporcję dla wodorotlenku sodu (pamiętając o współczynniku $2$!)'
    why: 'Na $79{,}5\ \text{g}$ $\text{CuO}$ przypada $80\ \text{g}$ $\text{NaOH}$ ($2 \cdot 40\ \text{g}$). Pominięcie dwójki oznaczałoby brak połowy wodorotlenku i niepełne strącenie miedzi.'
  - label: 'Krok 3 – Proporcja dla wodorotlenku sodu'
    eq: '\frac{m_{\text{NaOH}}}{4{,}0\ \text{g}} = \frac{80\ \text{g}}{79{,}5\ \text{g}}'
    op: 'Wyznaczamy $m_{\text{NaOH}}$'
    why: 'Mnożymy obie strony przez $4{,}0\ \text{g}$ i obliczamy iloraz.'
  - eq: 'm_{\text{NaOH}} = \frac{320}{79{,}5}\ \text{g} \approx 4{,}025\ \text{g}'
    op: 'Zaokrąglamy oba wyniki do $2$ cyfr znaczących'
    why: 'Dana masa produktu ($4{,}0\ \text{g}$) ma $2$ cyfry znaczące, więc wyniki końcowe również zapisujemy z dwoma cyframi znaczącymi.'
result: 'Do otrzymania $4{,}0\ \text{g}$ $\text{CuO}$ potrzeba **$8{,}0\ \text{g}$ bezwodnego $\text{CuSO}_4$** oraz **$4{,}0\ \text{g}$ $\text{NaOH}$**.'
```

### Przykład 2: Ile AgNO₃ i NaCl daje 2,87 g osadu AgCl?

Rozważmy reakcję strącania z naszego laboratorium:

$$
\text{AgNO}_3 + \text{NaCl} \to \text{AgCl}\downarrow + \text{NaNO}_3
$$

```derivation
title: 'Przykład 2 – Obliczenie mas AgNO₃ i NaCl na 2,87 g osadu AgCl'
intro: 'Wszystkie współczynniki stechiometryczne w równaniu wynoszą $1$. Masa produktu ($2{,}87\ \text{g}$) ma $3$ cyfry znaczące, więc wyniki zapiszemy z trzema cyframi znaczącymi.'
steps:
  - label: 'Krok 1 – Masy wzorów reagentów'
    text: 'Obliczamy masę wzoru azotanu(V) srebra(I) ($\text{Ag} = 108\ \text{u}$, $\text{N} = 14\ \text{u}$, $\text{O} = 16\ \text{u}$):'
    eq: 'm_{\text{AgNO}_3} = 108\ \text{u} + 14\ \text{u} + 3 \cdot 16\ \text{u} = 170\ \text{u}'
    op: 'Obliczamy masę wzoru chlorku sodu ($\text{Na} = 23\ \text{u}$, $\text{Cl} = 35{,}5\ \text{u}$)'
    why: 'Dla chloru zachowujemy połówkę $35{,}5\ \text{u}$, co zapewnia wysoką dokładność dalszych rachunków.'
  - eq: 'm_{\text{NaCl}} = 23\ \text{u} + 35{,}5\ \text{u} = 58{,}5\ \text{u}'
    op: 'Obliczamy masę wzoru powstającego osadu $\text{AgCl}$'
    why: 'Znamy masę produktu w gramach ($2{,}87\ \text{g}$), więc masa wzoru $\text{AgCl}$ będzie mianownikiem w obu proporcjach.'
  - eq: 'm_{\text{AgCl}} = 108\ \text{u} + 35{,}5\ \text{u} = 143{,}5\ \text{u}'
    op: 'Układamy proporcję dla $\text{AgNO}_3$ na $2{,}87\ \text{g}$ osadu'
    why: 'Skoro $170\ \text{g}$ $\text{AgNO}_3$ daje $143{,}5\ \text{g}$ $\text{AgCl}$, to ten sam stosunek mas wyznacza masę potrzebną na $2{,}87\ \text{g}$ produktu.'
  - label: 'Krok 2 – Masa potrzebnego azotanu(V) srebra(I)'
    eq: 'm_{\text{AgNO}_3} = \frac{170\ \text{g} \cdot 2{,}87\ \text{g}}{143{,}5\ \text{g}}'
    op: 'Skracamy iloraz $\frac{2{,}87}{143{,}5} = 0{,}0200$'
    why: 'Liczba $2{,}87$ to dokładnie dwie setne liczby $143{,}5$, więc uproszczenie ułamka przed mnożeniem daje wynik bez błędów zaokrągleń.'
  - eq: 'm_{\text{AgNO}_3} = 170\ \text{g} \cdot 0{,}0200 = 3{,}40\ \text{g}'
    op: 'Analogicznie obliczamy masę chlorku sodu $\text{NaCl}$'
    why: 'Współczynniki przy $\text{NaCl}$ i $\text{AgCl}$ wynoszą $1$, więc $58{,}5\ \text{g}$ $\text{NaCl}$ odpowiada $143{,}5\ \text{g}$ $\text{AgCl}$.'
  - label: 'Krok 3 – Masa potrzebnego chlorku sodu'
    eq: 'm_{\text{NaCl}} = \frac{58{,}5\ \text{g} \cdot 2{,}87\ \text{g}}{143{,}5\ \text{g}}'
    op: 'Ponownie korzystamy z ilorazu $0{,}0200$'
    why: 'Ten sam mnożnik skali obowiązuje dla każdego reagenta w tym równaniu.'
  - eq: 'm_{\text{NaCl}} = 58{,}5\ \text{g} \cdot 0{,}0200 = 1{,}17\ \text{g}'
    op: 'Sprawdzamy obliczenia prawem zachowania masy'
    why: 'W reakcji powstaje także produkt uboczny $\text{NaNO}_3$ ($85\ \text{u}$). Suma mas substratów musi być równa sumie mas wszystkich produktów.'
  - label: 'Krok 4 – Szybka kontrola prawem zachowania masy'
    text: 'Obliczamy masę rozpuszczalnego $\text{NaNO}_3$ ($m_{\text{NaNO}_3} = 85\ \text{u}$):'
    eq: 'm_{\text{NaNO}_3} = 85\ \text{g} \cdot 0{,}0200 = 1{,}70\ \text{g}'
    note: 'Substraty: $3{,}40\ \text{g} + 1{,}17\ \text{g} = 4{,}57\ \text{g}$. Produkty: $2{,}87\ \text{g} + 1{,}70\ \text{g} = 4{,}57\ \text{g}$. Rachunki zgadzają się co do setnej grama!'
result: 'Do otrzymania $2{,}87\ \text{g}$ osadu $\text{AgCl}$ potrzeba **$3{,}40\ \text{g}$ $\text{AgNO}_3$** oraz **$1{,}17\ \text{g}$ $\text{NaCl}$**.'
```

## Poćwicz w praktyce

```match
title: 'Dopasuj wzór związku chemicznego do jego masy cząsteczkowej (masy wzoru)'
pairs:
  - { left: '$\text{NaOH}$', right: '$40\ \text{u}$' }
  - { left: '$\text{CuO}$', right: '$79{,}5\ \text{u}$' }
  - { left: '$\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$', right: '$172\ \text{u}$' }
  - { left: '$\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$', right: '$249{,}5\ \text{u}$' }
  - { left: '$\text{Ca}_3(\text{PO}_4)_2$', right: '$310\ \text{u}$' }
```

```reveal
title: 'Zadanie 1: Pułapka hydratu na półce w laboratorium'
prompt: 'W szkolnej pracowni zamiast białego bezwodnego $\text{CuSO}_4$ stoi zwykle słoik z błękitnym hydratem $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$. Jaką masę tego hydratu należy odważyć, aby otrzymać $4{,}00\ \text{g}$ $\text{CuO}$? Zapisz wynik z trzema cyframi znaczącymi.'
hint: 'Jedna jednostka $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ ($249{,}5\ \text{u}$) nadal zawiera dokładnie jeden jon $\text{Cu}^{2+}$, czyli daje jedną jednostkę $\text{CuO}$ ($79{,}5\ \text{u}$).'
steps:
  - label: 'Krok 1 – Ułożenie proporcji dla hydratu'
    text: 'Z $249{,}5\ \text{g}$ hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ powstaje $79{,}5\ \text{g}$ $\text{CuO}$. Zapisujemy proporcję dla $4{,}00\ \text{g}$ produktu:'
    eq: '\frac{m_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}}}{4{,}00\ \text{g}} = \frac{249{,}5\ \text{g}}{79{,}5\ \text{g}}'
    op: 'Wyznaczamy szukaną masę hydratu'
    why: 'W masie wzoru $249{,}5\ \text{u}$ zawarta jest już masa pięciu cząsteczek wody krystalizacyjnej, więc proporcja daje wprost masę niebieskich kryształów do odważenia.'
  - label: 'Krok 2 – Obliczenie ilorazu'
    eq: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = \frac{249{,}5 \cdot 4{,}00\ \text{g}}{79{,}5} = \frac{998}{79{,}5}\ \text{g}'
    op: 'Dzielimy i zaokrąglamy do $3$ cyfr znaczących'
    why: 'Dana masa produktu ($4{,}00\ \text{g}$) ma trzy cyfry znaczące, więc wartość $12{,}553\ldots\ \text{g}$ zaokrąglamy do $12{,}6\ \text{g}$.'
  - label: 'Krok 3 – Wynik końcowy'
    eq: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} \approx 12{,}6\ \text{g}'
    note: 'To ponad połowę więcej niż masa bezwodnej soli ($8{,}03\ \text{g}$), ponieważ ponad jedną trzecią masy kryształów stanowi woda krystalizacyjna.'
result: 'Aby otrzymać $4{,}00\ \text{g}$ $\text{CuO}$, należy odważyć **$12{,}6\ \text{g}$ hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$**.'
```

```reveal
title: 'Zadanie 2: Strącanie węglanu wapnia'
prompt: |
  Oblicz masy $\text{CaCl}_2$ oraz $\text{Na}_2\text{CO}_3$ potrzebne do otrzymania $5{,}00\ \text{g}$ osadu $\text{CaCO}_3$ zgodnie z równaniem:

  $$
  \text{CaCl}_2 + \text{Na}_2\text{CO}_3 \to \text{CaCO}_3\downarrow + 2\ \text{NaCl}
  $$
hint: 'Oblicz najpierw masy wzorów: $\text{CaCO}_3$ ($100\ \text{u}$), $\text{CaCl}_2$ ($111\ \text{u}$) i $\text{Na}_2\text{CO}_3$ ($106\ \text{u}$).'
steps:
  - label: 'Krok 1 – Masa wzoru osadu CaCO₃'
    text: 'Współczynniki przy $\text{CaCl}_2$, $\text{Na}_2\text{CO}_3$ i $\text{CaCO}_3$ wynoszą $1$. Zaczynamy od masy wzoru produktu:'
    eq: 'm_{\text{CaCO}_3} = 40\ \text{u} + 12\ \text{u} + 3 \cdot 16\ \text{u} = 100\ \text{u}'
    op: 'Obliczamy masę wzoru chlorku wapnia ($\text{CaCl}_2$)'
    why: 'Dla chloru zachowujemy połówkę ($35{,}5\ \text{u}$), a indeks $2$ mnoży tę masę przez dwa.'
  - label: 'Krok 2 – Masy wzorów substratów'
    eq: 'm_{\text{CaCl}_2} = 40\ \text{u} + 2 \cdot 35{,}5\ \text{u} = 111\ \text{u}'
    op: 'Obliczamy masę wzoru węglanu sodu ($\text{Na}_2\text{CO}_3$)'
    why: 'Dwa atomy sodu dają $2 \cdot 23\ \text{u} = 46\ \text{u}$, a trzy atomy tlenu dają $3 \cdot 16\ \text{u} = 48\ \text{u}$.'
  - eq: 'm_{\text{Na}_2\text{CO}_3} = 2 \cdot 23\ \text{u} + 12\ \text{u} + 3 \cdot 16\ \text{u} = 106\ \text{u}'
    op: 'Układamy proporcję dla $\text{CaCl}_2$ na $5{,}00\ \text{g}$ osadu'
    why: 'Skoro $111\ \text{g}$ $\text{CaCl}_2$ daje $100\ \text{g}$ $\text{CaCO}_3$, to proporcja bezpośrednio wyznacza szukaną masę substratu.'
  - label: 'Krok 3 – Masa potrzebnego chlorku wapnia'
    eq: 'm_{\text{CaCl}_2} = \frac{111 \cdot 5{,}00\ \text{g}}{100} = 5{,}55\ \text{g}'
    op: 'Analogicznie obliczamy masę $\text{Na}_2\text{CO}_3$'
    why: 'Z równania wynika, że $106\ \text{g}$ $\text{Na}_2\text{CO}_3$ również daje $100\ \text{g}$ $\text{CaCO}_3$.'
  - label: 'Krok 4 – Masa potrzebnego węglanu sodu'
    eq: 'm_{\text{Na}_2\text{CO}_3} = \frac{106 \cdot 5{,}00\ \text{g}}{100} = 5{,}30\ \text{g}'
    note: 'Zapisujemy końcowe zero w $5{,}30\ \text{g}$, ponieważ dana wejściowa ($5{,}00\ \text{g}$) ma trzy cyfry znaczące.'
result: 'Do otrzymania $5{,}00\ \text{g}$ osadu $\text{CaCO}_3$ potrzeba **$5{,}55\ \text{g}$ $\text{CaCl}_2$** oraz **$5{,}30\ \text{g}$ $\text{Na}_2\text{CO}_3$**.'
```

## Sprawdź się

```quiz
title: 'Masy atomowe, masy cząsteczkowe i stechiometria'
questions:
  - question: 'Dlaczego masa atomowa chloru w układzie okresowym wynosi ok. $35{,}45\ \text{u}$, a nie jest liczbą całkowitą?'
    options:
      - text: 'Ponieważ protony w jądrze chloru ważą nieco mniej niż w innych pierwiastkach.'
        feedback: 'Masa protonu jest identyczna we wszystkich pierwiastkach.'
      - text: 'Ponieważ jest to średnia ważona mas naturalnie występujących izotopów chloru ($^{35}\text{Cl}$ i $^{37}\text{Cl}$).'
        correct: true
      - text: 'Ponieważ chlor tworzy dwuatomowe cząsteczki $\text{Cl}_2$.'
        feedback: 'Masa atomowa dotyczy pojedynczego atomu; masa cząsteczki $\text{Cl}_2$ to ok. $71\ \text{u}$.'
      - text: 'Ponieważ elektrony walencyjne chloru stanowią $0{,}45\ \text{u}$.'
        feedback: 'Masa wszystkich $17$ elektronów atomu chloru to zaledwie niecała setna część unitu.'
    explanation: 'Naturalny chlor to mieszanina ok. $75\%$ izotopu $^{35}\text{Cl}$ i $25\%$ izotopu $^{37}\text{Cl}$, stąd średnia wynosi $35{,}45\ \text{u}$.'

  - question: 'Ile wynosi masa wzoru pięciowodnego siarczanu(VI) miedzi(II) ($\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$), przyjmując $\text{Cu} = 63{,}5\ \text{u}$, $\text{S} = 32\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{H} = 1\ \text{u}$?'
    options:
      - text: '$177{,}5\ \text{u}$'
        feedback: 'Uwzględniono tylko jedną cząsteczkę wody zamiast pięciu ($159{,}5 + 18 = 177{,}5$).'
      - text: '$244{,}5\ \text{u}$'
        feedback: 'Sprawdź masę cząsteczki wody: $2 \cdot 1 + 16 = 18\ \text{u}$, a nie $17\ \text{u}$.'
      - text: '$249{,}5\ \text{u}$'
        correct: true
      - text: '$14\,355\ \text{u}$'
        feedback: 'Kropka we wzorze hydratu oznacza dodawanie masy wody krystalizacyjnej, a nie mnożenie!'
    explanation: |
      Dodajemy masę bezwodnej soli ($159{,}5\ \text{u}$) oraz masę pięciu cząsteczek wody ($5 \cdot 18\ \text{u}$):

      $$
      m_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 159{,}5\ \text{u} + 5 \cdot 18\ \text{u}
      $$

      $$
      m_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 159{,}5\ \text{u} + 90\ \text{u}
      $$

      $$
      m_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 249{,}5\ \text{u}
      $$

  - question: 'Ile gramów $\text{NaOH}$ ($40\ \text{u}$) potrzeba do całkowitego strącenia osadu z $15{,}95\ \text{g}$ bezwodnego $\text{CuSO}_4$ ($159{,}5\ \text{u}$) w reakcji $\text{CuSO}_4 + 2\ \text{NaOH} \to \text{Cu(OH)}_2\downarrow + \text{Na}_2\text{SO}_4$?'
    options:
      - text: '$4{,}00\ \text{g}$'
        feedback: 'Pominięto współczynnik stechiometryczny $2$ przed $\text{NaOH}$!'
      - text: '$8{,}00\ \text{g}$'
        correct: true
      - text: '$16{,}0\ \text{g}$'
        feedback: 'Sprawdź stosunek: $15{,}95\ \text{g}$ to dokładnie $0{,}1$ masy $159{,}5\ \text{g}$, a $0{,}1 \cdot 80\ \text{g} = 8{,}00\ \text{g}$.'
      - text: '$9{,}75\ \text{g}$'
        feedback: '$9{,}75\ \text{g}$ to masa powstającego osadu $\text{Cu(OH)}_2$, a pytanie dotyczy $\text{NaOH}$.'
    explanation: 'Na $159{,}5\ \text{g}$ $\text{CuSO}_4$ przypada $2 \cdot 40\ \text{g} = 80\ \text{g}$ $\text{NaOH}$, więc na $15{,}95\ \text{g}$ przypada dokładnie $8{,}00\ \text{g}$ $\text{NaOH}$.'

  - question: 'Jaka jest poprawna masa wzoru azotanu(V) wapnia ($\text{Ca(NO}_3)_2$), jeśli $\text{Ca} = 40\ \text{u}$, $\text{N} = 14\ \text{u}$, $\text{O} = 16\ \text{u}$?'
    options:
      - text: '$102\ \text{u}$'
        feedback: 'Indeks $2$ za nawiasem oznacza dwie grupy $\text{NO}_3$ ($2 \cdot 62\ \text{u}$), a nie jedną.'
      - text: '$150\ \text{u}$'
        feedback: 'Indeks $2$ za nawiasem mnoży także azot ($2 \cdot 14\ \text{u}$), a nie tylko tlen.'
      - text: '$164\ \text{u}$'
        correct: true
      - text: '$204\ \text{u}$'
        feedback: 'Indeks $2$ dotyczy wyłącznie zawartości nawiasu – wapń nie jest w nawiasie.'
    explanation: |
      Indeks $2$ za nawiasem mnoży całą grupę $\text{NO}_3$:

      $$
      m_{\text{Ca(NO}_3)_2} = 40\ \text{u} + 2 \cdot (14\ \text{u} + 3 \cdot 16\ \text{u})
      $$

      Obliczamy masę jednej grupy $\text{NO}_3$ ($62\ \text{u}$) i mnożymy ją przez $2$:

      $$
      m_{\text{Ca(NO}_3)_2} = 40\ \text{u} + 124\ \text{u}
      $$

      $$
      m_{\text{Ca(NO}_3)_2} = 164\ \text{u}
      $$

  - question: 'Z obliczeń na kalkulatorze otrzymano wynik masy substratu $6{,}4183\ \text{g}$, przy czym masa docelowego produktu w treści zadania była podana jako $3{,}2\ \text{g}$. Jak najlepiej zapisać wynik końcowy?'
    options:
      - text: '$6{,}4183\ \text{g}$'
        feedback: 'Wynik nie powinien mieć więcej cyfr znaczących niż najmniej dokładna dana pomiarowa.'
      - text: '$6{,}4\ \text{g}$'
        correct: true
      - text: '$6\ \text{g}$'
        feedback: 'Dana $3{,}2\ \text{g}$ ma dwie cyfry znaczące, więc niepotrzebnie tracimy dokładność, zaokrąglając do jednej cyfry.'
      - text: '$6{,}42\ \text{g}$'
        feedback: 'To są trzy cyfry znaczące, podczas gdy dana wejściowa ma tylko dwie.'
    explanation: 'Liczba $3{,}2\ \text{g}$ ma $2$ cyfry znaczące, dlatego wynik końcowy zaokrąglamy do $2$ cyfr znaczących: $6{,}4\ \text{g}$.'
```

## Podsumowanie

- **Unit ($\text{u}$)** to jednostka masy atomowej równa $\frac{1}{12}$ masy atomu węgla $^{12}\text{C}$; masy atomowe z układu okresowego zaokrąglamy rozsądnie, zachowując połówki dla chloru ($\text{Cl} = 35{,}5\ \text{u}$) i miedzi ($\text{Cu} = 63{,}5\ \text{u}$).
- **Masa cząsteczkowa (masa wzoru)** to suma mas wszystkich atomów we wzorze; indeks za nawiasem mnoży wszystkie atomy wewnątrz nawiasu, a w **hydratach** (np. $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$) masę wody krystalizacyjnej **dodajemy**.
- W **obliczeniach stechiometrycznych** zawsze zaczynamy od zbilansowania równania reakcji i uwzględnienia współczynników stechiometrycznych przed wzorami reagentów.
- Stosunek masowy wyznaczony z mas wzorów w unitach obowiązuje dokładnie tak samo w gramach – pozwala wyliczyć masy substratów dla dowolnej zadanej masy produktu.
- Wynik końcowy zapisujemy z zachowaniem odpowiedniej liczby **cyfr znaczących**, dopasowanej do dokładności danych wejściowych.
