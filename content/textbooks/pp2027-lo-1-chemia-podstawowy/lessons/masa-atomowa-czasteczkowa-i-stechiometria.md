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

W pracowni chemicznej, w fabryce leków i przy produkcji materiałów nikt nie liczy pojedynczych atomów na sztuki. Gdy masz otrzymać dokładnie $4{,}0\ \text{g}$ czarnego tlenku miedzi(II) ($\text{CuO}$) z roztworów $\text{CuSO}_4$ i $\text{NaOH}$, na stole stoi waga i słoiki z odczynnikami. Pojawia się konkretne pytanie: **ile gramów $\text{CuSO}_4$ oraz ile gramów $\text{NaOH}$ trzeba odważyć?**

W czterech gramach $\text{CuO}$ znajduje się ponad $3 \cdot 10^{22}$ jonów miedzi – nie sposób ich policzyć pęsetą. Na szczęście w chemii potrafimy **liczyć atomy przez ważenie**. Jeśli znamy masy pojedynczych atomów z układu okresowego, ich stały stosunek masowy przenosi się wprost na gramy na szalce wagi.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie'
prompt: 'Ta lekcja zamienia wzory i równania reakcji w konkretne masy do odważenia na wadze. Otwórz wybraną zakładkę, jeśli chcesz odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Izotopy i budowa jądra (SP)'
    text: 'Izotopy to odmiany atomów tego samego pierwiastka o tej samej liczbie protonów, ale różnej liczbie neutronów – dlatego różnią się masą.'
    link: /lekcja/pp2026-sp-7-chemia/izotopy-i-zapis-jadra
    linkLabel: 'Wróć do lekcji o izotopach (SP)'
  - label: 'Wzory związków jonowych'
    text: 'Indeks dolny we wzorze pokazuje liczbę jonów lub atomów danego pierwiastka, a nawias z indeksem mnoży całą grupę w nawiasie.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/wiazanie-jonowe-i-dysocjacja-dipolowa
    linkLabel: 'Wróć do lekcji o wiązaniu jonowym'
  - label: 'Bilansowanie równań i prawo zachowania masy (SP)'
    text: 'W poprawnym równaniu reakcji liczba atomów każdego pierwiastka po obu stronach strzałki jest jednakowa, więc łączna masa substratów równa się masie produktów.'
    link: /lekcja/pp2026-sp-8-chemia/bilansowanie-rownan-chemicznych
    linkLabel: 'Wróć do bilansowania równań (SP)'
```

## Unit i masa atomowa w układzie okresowym

Pojedyncze atomy są niewyobrażalnie lekkie – jeden atom wodoru ma masę około $1{,}67 \cdot 10^{-24}\ \text{g}$. Posługiwanie się na co dzień tak małymi ułamkami w gramach byłoby skrajnie niewygodne. Dlatego chemicy wprowadzili specjalną jednostkę dla świata mikroskopowego: **unit** (symbol $\text{u}$).

```callout
kind: definicja
title: 'Unit (u) i masa atomowa'
text: '**Unit ($1\ \text{u}$)** to jednostka masy atomowej równa $\frac{1}{12}$ masy atomu najpowszechniejszego izotopu węgla $^{12}\text{C}$ ($1\ \text{u} \approx 1{,}66 \cdot 10^{-24}\ \text{g}$). **Masa atomowa** pierwiastka w układzie okresowym to wyrażona w unitach **średnia ważona** mas jego naturalnych **izotopów** (odmian tego samego pierwiastka o różnej liczbie neutronów). Uwzględnia ona, jak często każdy izotop występuje w przyrodzie.'
```

Obecność różnych izotopów tłumaczy, dlaczego w układzie okresowym masy atomowe nie są liczbami całkowitymi. Naturalny chlor to mieszanina ok. $75\%$ izotopu $^{35}\text{Cl}$ i $25\%$ izotopu $^{37}\text{Cl}$, dlatego jego średnia masa atomowa wynosi $35{,}45\ \text{u}$ – blisko połowy między $35$ a $36$.

```callout
kind: wskazowka
title: 'Jak zaokrąglać masy atomowe i pilnować cyfr znaczących?'
text: 'Większość mas atomowych zaokrąglamy w szkole do liczby całkowitej (np. $\text{H} = 1\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{Na} = 23\ \text{u}$), **ale dla wartości bliskich $0{,}5$ zachowujemy pierwszą cyfrę po przecinku** – zwłaszcza dla chloru ($\text{Cl} = 35{,}5\ \text{u}$) i miedzi ($\text{Cu} = 63{,}5\ \text{u}$). Wynik końcowy dopasowujemy do liczby **cyfr znaczących** danych (wszystkich cyfr od pierwszej różnej od zera, pokazujących dokładność pomiaru: np. $4{,}0\ \text{g}$ ma $2$ cyfry znaczące, a $2{,}87\ \text{g}$ ma $3$).'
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

Wiesz już z początku tego rozdziału, że związki jonowe tworzą sieć krystaliczną, a nie pojedyncze cząsteczki. Mimo to sumę mas atomowych wszystkich atomów we wzorze związku nazywamy tradycyjnie **masą cząsteczkową** (ściślej: masą wzoru lub masą jednostki formalnej).

Aby ją wyznaczyć, mnożymy masę atomową każdego pierwiastka przez liczbę jego atomów we wzorze i sumujemy wyniki. Indeks za nawiasem mnoży wszystkie atomy wewnątrz nawiasu. Z kolei w **hydratach** (solach uwodnionych, które w sieci kryształu wiążą cząsteczki tzw. **wody krystalizacyjnej**, np. $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$) kropka oznacza **dodanie** masy wody, a nie mnożenie.

Zobacz na interaktywnej linijce mas, jak poszczególne atomy, nawiasy i woda krystalizacyjna składają się na masę całego wzoru.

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

Przeanalizuj teraz pięć pełnych przykładów obliczeń krok po kroku – od prostych wzorów po nawiasy i hydraty.

### Przykłady obliczeń krok po kroku

```derivation
title: 'Przykłady 1–3 – masy wzorów prostych związków jonowych'
intro: 'Dane (zaokrąglone masy atomowe z tabeli): $\text{H} = 1\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{Na} = 23\ \text{u}$, $\text{S} = 32\ \text{u}$, $\text{Cu} = 63{,}5\ \text{u}$. Szukane: masy wzorów $\text{NaOH}$, $\text{CuO}$ i $\text{CuSO}_4$.'
idea: 'Masa wzoru to suma mas wszystkich atomów, które opisuje wzór. Brak indeksu oznacza jeden atom, a indeks stoi zawsze **za** symbolem i mnoży masę tylko tego jednego pierwiastka.'
parts:
  - label: 'a) wodorotlenek sodu'
    task: 'm_{\text{NaOH}} = m_{\text{Na}} + m_{\text{O}} + m_{\text{H}}'
    steps:
      - eq: 'm_{\text{NaOH}} = 23\ \text{u} + 16\ \text{u} + 1\ \text{u}'
        op: 'Dodajemy'
        why: 'Przy żadnym symbolu nie ma indeksu – w jednostce wzoru jest po jednym atomie sodu, tlenu i wodoru, więc każdą masę bierzemy raz.'
    final: 'm_{\text{NaOH}} = 40\ \text{u}'
  - label: 'b) tlenek miedzi(II)'
    task: 'm_{\text{CuO}} = m_{\text{Cu}} + m_{\text{O}}'
    steps:
      - eq: 'm_{\text{CuO}} = 63{,}5\ \text{u} + 16\ \text{u}'
        op: 'Dodajemy'
        why: 'Masy miedzi nie zaokrąglamy do $64\ \text{u}$. Jest to średnia mas jej izotopów ($63{,}546\ \text{u}$), bliska połówce – zaokrąglenie do całości przesunęłoby wszystkie dalsze wyniki.'
    final: 'm_{\text{CuO}} = 79{,}5\ \text{u}'
  - label: 'c) siarczan(VI) miedzi(II)'
    task: 'm_{\text{CuSO}_4} = m_{\text{Cu}} + m_{\text{S}} + 4 \cdot m_{\text{O}}'
    steps:
      - eq: 'm_{\text{CuSO}_4} = 63{,}5\ \text{u} + 32\ \text{u} + 4 \cdot 16\ \text{u}'
        op: 'Najpierw mnożenie: $4 \cdot 16\ \text{u} = 64\ \text{u}$'
        why: 'Indeks $4$ stoi za tlenem, więc dotyczy tylko tlenu: w jednostce wzoru są cztery atomy $\text{O}$, a miedź i siarka występują po jednym razie.'
      - eq: 'm_{\text{CuSO}_4} = 63{,}5\ \text{u} + 32\ \text{u} + 64\ \text{u}'
    final: 'm_{\text{CuSO}_4} = 159{,}5\ \text{u}'
```

```derivation
title: 'Przykład 4 – sól z nawiasem: fosforan(V) wapnia'
intro: 'Dane: $\text{Ca} = 40\ \text{u}$, $\text{P} = 31\ \text{u}$, $\text{O} = 16\ \text{u}$. Szukane: masa wzoru $\text{Ca}_3(\text{PO}_4)_2$.'
task: 'm_{\text{Ca}_3(\text{PO}_4)_2}'
idea: 'Nawias zamyka jedną grupę atomów – anion fosforanowy(V) $\text{PO}_4^{3-}$. Indeks $2$ za nawiasem mówi, że takie grupy są dwie: mnoży wszystko, co jest w nawiasie, tak jak liczba przed nawiasem w matematyce. Liczymy więc masę jednej grupy i mnożymy ją przez $2$.'
steps:
  - eq: 'm_{\text{Ca}_3(\text{PO}_4)_2} = 3 \cdot 40\ \text{u} + 2 \cdot (31\ \text{u} + 4 \cdot 16\ \text{u})'
    op: 'Liczymy masę trzech atomów wapnia i zawartość nawiasu'
    why: 'Indeks $3$ za wapniem to trzy atomy $\text{Ca}$: $3 \cdot 40\ \text{u} = 120\ \text{u}$. W nawiasie jest jeden atom fosforu i cztery atomy tlenu: $31\ \text{u} + 64\ \text{u} = 95\ \text{u}$ – to masa jednej grupy $\text{PO}_4$.'
  - eq: 'm_{\text{Ca}_3(\text{PO}_4)_2} = 120\ \text{u} + 2 \cdot 95\ \text{u}'
    op: 'Mnożymy masę grupy przez $2$'
    why: 'W jednej jednostce soli są dwie całe grupy $\text{PO}_4$ – dwa aniony na trzy kationy, bo dopiero wtedy ładunki się równoważą: $3 \cdot (+2) + 2 \cdot (-3) = 0$.'
  - eq: 'm_{\text{Ca}_3(\text{PO}_4)_2} = 120\ \text{u} + 190\ \text{u}'
final: 'm_{\text{Ca}_3(\text{PO}_4)_2} = 310\ \text{u}'
```

```derivation
title: 'Przykład 5 – hydraty: CuSO₄·5H₂O i gips CaSO₄·2H₂O'
intro: 'Dane: $\text{H} = 1\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{S} = 32\ \text{u}$, $\text{Ca} = 40\ \text{u}$, masa bezwodnego $\text{CuSO}_4$: $159{,}5\ \text{u}$. Szukane: masy wzorów obu hydratów.'
idea: 'Hydrat to sól, która w krysztale więzi cząsteczki wody. Kropka we wzorze nie jest mnożeniem: liczba za kropką mówi, ile cząsteczek wody przypada na jedną jednostkę soli – ich masę **dodajemy** do masy soli bezwodnej. Jedna cząsteczka wody waży $m_{\text{H}_2\text{O}} = 2 \cdot 1\ \text{u} + 16\ \text{u} = 18\ \text{u}$.'
parts:
  - label: 'a) pięciowodny siarczan(VI) miedzi(II)'
    task: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = m_{\text{CuSO}_4} + 5 \cdot m_{\text{H}_2\text{O}}'
    steps:
      - eq: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 159{,}5\ \text{u} + 5 \cdot 18\ \text{u}'
        op: 'Najpierw mnożenie: $5 \cdot 18\ \text{u} = 90\ \text{u}$'
        why: 'Te pięć cząsteczek wody jest wbudowane w sieć kryształu – to dzięki nim kryształy są niebieskie, a bezwodna sól jest biała. Odważając kryształy, ważymy więc także ich wodę.'
      - eq: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 159{,}5\ \text{u} + 90\ \text{u}'
    final: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 249{,}5\ \text{u}'
  - label: 'b) gips – dwuwodny siarczan(VI) wapnia'
    task: 'm_{\text{CaSO}_4 \cdot 2\text{H}_2\text{O}} = m_{\text{CaSO}_4} + 2 \cdot m_{\text{H}_2\text{O}}'
    steps:
      - eq: 'm_{\text{CaSO}_4} = 40\ \text{u} + 32\ \text{u} + 4 \cdot 16\ \text{u} = 136\ \text{u}'
        op: 'Doliczamy dwie cząsteczki wody: $2 \cdot 18\ \text{u} = 36\ \text{u}$'
        why: 'Masy części solnej jeszcze nie znaliśmy, więc policzyliśmy ją z mas atomów. Wzór gipsu mówi, że na jedną jednostkę $\text{CaSO}_4$ przypadają w krysztale dwie cząsteczki wody.'
    final: 'm_{\text{CaSO}_4 \cdot 2\text{H}_2\text{O}} = 136\ \text{u} + 36\ \text{u} = 172\ \text{u}'
```

```callout
kind: uwaga
title: 'Kropka w hydracie to dodawanie, NIE mnożenie!'
text: 'Kropka we wzorze $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ nie jest znakiem mnożenia z matematyki! Oznacza ona, że w sieci krystalicznej na każdą jednostkę $\text{CuSO}_4$ przypada $5$ cząsteczek wody – ich masy **dodajemy**. W kryształach $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ aż $\frac{90}{249{,}5} \cdot 100\% \approx 36\%$ masy stanowi woda krystalizacyjna!'
```

## Obliczenia stechiometryczne – ile substratów odważyć?

**Stechiometria** to dział chemii zajmujący się zależnościami ilościowymi między substratami a produktami reakcji. Opiera się na **prawie zachowania masy**: łączna masa substratów równa się łącznej masie produktów, bo atomy nie giną ani nie powstają z niczego. Kluczową rolę pełnią **współczynniki stechiometryczne** – duże liczby przed wzorami mówiące, ile jednostek danej substancji reaguje (w odróżnieniu od małych indeksów dolnych we wzorze).

Zasada obliczeń jest prosta. Jeśli jedna jednostka substancji A ($159{,}5\ \text{u}$) daje jedną jednostkę produktu C ($79{,}5\ \text{u}$), to ten sam **stosunek masowy** obowiązuje dla miliardów jednostek ważonych w gramach:

$$
159{,}5\ \text{g}\ \text{substancji A} \longrightarrow 79{,}5\ \text{g}\ \text{produktu C}
$$

Sprawdź ten bilans na interaktywnej wadze reakcji – najpierw w unitach, a potem w gramach.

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
title: 'Przykład 1 – masy substratów do syntezy CuO'
intro: 'Dane: $m_{\text{CuO}} = 4{,}0\ \text{g}$; masy wzorów $m_{\text{CuSO}_4} = 159{,}5\ \text{u}$, $m_{\text{NaOH}} = 40\ \text{u}$, $m_{\text{CuO}} = 79{,}5\ \text{u}$; równanie $\text{CuSO}_4 + 2\ \text{NaOH} \to \text{CuO} + \text{Na}_2\text{SO}_4 + \text{H}_2\text{O}$ (po obu stronach: $\text{Cu}: 1$, $\text{S}: 1$, $\text{Na}: 2$, $\text{H}: 2$, $\text{O}: 6$). Szukane: masy $\text{CuSO}_4$ i $\text{NaOH}$.'
idea: 'Współczynniki równania mówią, ile jednostek reaguje: $1$ jednostka $\text{CuSO}_4$ i $2$ jednostki $\text{NaOH}$ dają $1$ jednostkę $\text{CuO}$. Stąd stosunek mas w unitach – a ten sam stosunek obowiązuje dla miliardów jednostek ważonych w gramach. Układamy proporcję i mnożymy obie jej strony przez $4{,}0\ \text{g}$.'
parts:
  - label: 'a) siarczan(VI) miedzi(II)'
    steps:
      - eq: '\frac{m_{\text{CuSO}_4}}{4{,}0\ \text{g}} = \frac{159{,}5\ \text{g}}{79{,}5\ \text{g}}'
        op: 'Mnożymy obie strony przez $4{,}0\ \text{g}$'
        why: 'Z jednej jednostki $\text{CuSO}_4$ powstaje jedna jednostka $\text{CuO}$, więc na każde $79{,}5$ części masy $\text{CuO}$ przypada $159{,}5$ części masy $\text{CuSO}_4$ – w unitach i w gramach tak samo. Po pomnożeniu po lewej zostaje samo $m_{\text{CuSO}_4}$.'
      - eq: 'm_{\text{CuSO}_4} = \frac{159{,}5 \cdot 4{,}0}{79{,}5}\ \text{g} = \frac{638}{79{,}5}\ \text{g} \approx 8{,}025\ \text{g}'
        op: 'Zaokrąglamy do $2$ cyfr znaczących'
        why: 'Masa produktu $4{,}0\ \text{g}$ ma dwie cyfry znaczące – wynik nie może być podany dokładniej niż dane.'
    final: 'm_{\text{CuSO}_4} \approx 8{,}0\ \text{g}'
  - label: 'b) wodorotlenek sodu – ze współczynnikiem $2$'
    steps:
      - eq: '\frac{m_{\text{NaOH}}}{4{,}0\ \text{g}} = \frac{80\ \text{g}}{79{,}5\ \text{g}}'
        op: 'Mnożymy obie strony przez $4{,}0\ \text{g}$'
        why: 'Jon $\text{Cu}^{2+}$ wiąże dwa jony $\text{OH}^-$, dlatego na $79{,}5\ \text{g}$ $\text{CuO}$ przypada masa dwóch jednostek $\text{NaOH}$: $2 \cdot 40\ \text{g} = 80\ \text{g}$. Bez tej dwójki zabrakłoby połowy wodorotlenku i część miedzi nie strąciłaby się.'
      - eq: 'm_{\text{NaOH}} = \frac{80 \cdot 4{,}0}{79{,}5}\ \text{g} = \frac{320}{79{,}5}\ \text{g} \approx 4{,}025\ \text{g}'
        op: 'Zaokrąglamy do $2$ cyfr znaczących'
    final: 'm_{\text{NaOH}} \approx 4{,}0\ \text{g}'
result: 'Do otrzymania $4{,}0\ \text{g}$ $\text{CuO}$ potrzeba **$8{,}0\ \text{g}$ bezwodnego $\text{CuSO}_4$** i **$4{,}0\ \text{g}$ $\text{NaOH}$**. Kontrola prawem zachowania masy w unitach: substraty $159{,}5\ \text{u} + 80\ \text{u} = 239{,}5\ \text{u}$, produkty $79{,}5\ \text{u} + 142\ \text{u} + 18\ \text{u} = 239{,}5\ \text{u}$.'
```

### Przykład 2: Ile AgNO₃ i NaCl daje 2,87 g osadu AgCl?

Rozważmy reakcję strącania z naszego laboratorium:

$$
\text{AgNO}_3 + \text{NaCl} \to \text{AgCl}\downarrow + \text{NaNO}_3
$$

```derivation
title: 'Przykład 2 – masy AgNO₃ i NaCl na osad AgCl'
intro: 'Dane: $m_{\text{AgCl}} = 2{,}87\ \text{g}$ (trzy cyfry znaczące); $\text{Ag} = 108\ \text{u}$, $\text{N} = 14\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{Na} = 23\ \text{u}$, $\text{Cl} = 35{,}5\ \text{u}$; masa wzoru osadu $m_{\text{AgCl}} = 108\ \text{u} + 35{,}5\ \text{u} = 143{,}5\ \text{u}$. Wszystkie współczynniki w równaniu wynoszą $1$. Szukane: masy $\text{AgNO}_3$ i $\text{NaCl}$.'
idea: 'Jedna jednostka $\text{AgNO}_3$ i jedna jednostka $\text{NaCl}$ dają jedną jednostkę $\text{AgCl}$, więc masy w gramach są w takim samym stosunku jak masy wzorów. Nasze $2{,}87\ \text{g}$ to dokładnie $0{,}0200$ masy wzoru $\text{AgCl}$ wziętej w gramach ($143{,}5\ \text{g}$) – tę samą część bierzemy z masy każdego substratu.'
parts:
  - label: 'a) azotan(V) srebra(I)'
    steps:
      - text: 'Masa wzoru $\text{AgNO}_3$:'
        eq: '108\ \text{u} + 14\ \text{u} + 3 \cdot 16\ \text{u} = 170\ \text{u}'
        op: 'Przenosimy stosunek mas na gramy'
        why: 'Skoro $170\ \text{g}$ $\text{AgNO}_3$ daje $143{,}5\ \text{g}$ $\text{AgCl}$, to masa potrzebna na $2{,}87\ \text{g}$ osadu jest z nią w tym samym stosunku.'
      - eq: 'm_{\text{AgNO}_3} = \frac{170\ \text{g} \cdot 2{,}87\ \text{g}}{143{,}5\ \text{g}}'
        op: 'Najpierw liczymy ułamek $\frac{2{,}87}{143{,}5} = 0{,}0200$'
        why: '$2{,}87$ to dokładnie dwie setne z $143{,}5$. Gdy najpierw skrócimy ten ułamek, mnożymy przez okrągłą liczbę i nie gubimy dokładności na zaokrągleniach.'
      - eq: 'm_{\text{AgNO}_3} = 170\ \text{g} \cdot 0{,}0200'
    final: 'm_{\text{AgNO}_3} = 3{,}40\ \text{g}'
  - label: 'b) chlorek sodu'
    steps:
      - text: 'Masa wzoru $\text{NaCl}$:'
        eq: '23\ \text{u} + 35{,}5\ \text{u} = 58{,}5\ \text{u}'
        op: 'Bierzemy tę samą część: $0{,}0200$'
        why: 'Przy $\text{NaCl}$ i $\text{AgCl}$ współczynniki też wynoszą $1$: z $58{,}5\ \text{g}$ $\text{NaCl}$ powstaje $143{,}5\ \text{g}$ $\text{AgCl}$. Cała reakcja zachodzi w tej samej skali, więc mnożnik się nie zmienia.'
      - eq: 'm_{\text{NaCl}} = \frac{58{,}5\ \text{g} \cdot 2{,}87\ \text{g}}{143{,}5\ \text{g}} = 58{,}5\ \text{g} \cdot 0{,}0200'
    final: 'm_{\text{NaCl}} = 1{,}17\ \text{g}'
  - label: 'c) kontrola prawem zachowania masy'
    steps:
      - text: 'Masa wzoru $\text{NaNO}_3$:'
        eq: '23\ \text{u} + 14\ \text{u} + 3 \cdot 16\ \text{u} = 85\ \text{u}'
        op: 'Ta sama część: $85\ \text{g} \cdot 0{,}0200$'
        why: 'Oprócz osadu powstaje rozpuszczalny $\text{NaNO}_3$ – nie widać go w zlewce, ale ma masę i trzeba ją doliczyć do produktów.'
      - eq: 'm_{\text{NaNO}_3} = 85\ \text{g} \cdot 0{,}0200 = 1{,}70\ \text{g}'
        op: 'Porównujemy masy substratów i produktów'
        why: 'W reakcji atomy tylko zmieniają partnerów – żaden nie znika ani nie powstaje. Suma mas substratów musi więc być równa sumie mas produktów.'
      - eq: '3{,}40\ \text{g} + 1{,}17\ \text{g} = 2{,}87\ \text{g} + 1{,}70\ \text{g}'
    final: '4{,}57\ \text{g} = 4{,}57\ \text{g}'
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
idea: 'Woda w krysztale nie zmienia liczby jonów miedzi: z jednej jednostki hydratu ($249{,}5\ \text{u}$) powstaje jedna jednostka $\text{CuO}$ ($79{,}5\ \text{u}$). Układamy proporcję jak dla soli bezwodnej, tylko z masą hydratu.'
steps:
  - eq: '\frac{m_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}}}{4{,}00\ \text{g}} = \frac{249{,}5\ \text{g}}{79{,}5\ \text{g}}'
    op: 'Mnożymy obie strony przez $4{,}00\ \text{g}$'
    why: 'W masie $249{,}5\ \text{u}$ jest już masa pięciu cząsteczek wody, więc proporcja od razu daje masę niebieskich kryształów do odważenia – razem z wodą, którą zawierają.'
  - eq: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = \frac{249{,}5 \cdot 4{,}00\ \text{g}}{79{,}5} = \frac{998}{79{,}5}\ \text{g} \approx 12{,}553\ \text{g}'
    op: 'Zaokrąglamy do $3$ cyfr znaczących'
    why: 'Dana masa produktu ($4{,}00\ \text{g}$) ma trzy cyfry znaczące, więc wynik też.'
final: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} \approx 12{,}6\ \text{g}'
result: 'Trzeba odważyć **$12{,}6\ \text{g}$ hydratu** – ponad połowę więcej niż bezwodnej soli ($8{,}03\ \text{g}$), bo ponad jedną trzecią masy kryształów stanowi woda krystalizacyjna.'
```

```reveal
title: 'Zadanie 2: Strącanie węglanu wapnia'
prompt: |
  Oblicz masy $\text{CaCl}_2$ oraz $\text{Na}_2\text{CO}_3$ potrzebne do otrzymania $5{,}00\ \text{g}$ osadu $\text{CaCO}_3$ zgodnie z równaniem:

  $$
  \text{CaCl}_2 + \text{Na}_2\text{CO}_3 \to \text{CaCO}_3\downarrow + 2\ \text{NaCl}
  $$
hint: 'Oblicz najpierw masy wzorów: $\text{CaCO}_3$ ($100\ \text{u}$), $\text{CaCl}_2$ ($111\ \text{u}$) i $\text{Na}_2\text{CO}_3$ ($106\ \text{u}$).'
intro: 'Dane: $m_{\text{CaCO}_3} = 5{,}00\ \text{g}$; $\text{Ca} = 40\ \text{u}$, $\text{C} = 12\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{Na} = 23\ \text{u}$, $\text{Cl} = 35{,}5\ \text{u}$; masa wzoru osadu $m_{\text{CaCO}_3} = 40\ \text{u} + 12\ \text{u} + 3 \cdot 16\ \text{u} = 100\ \text{u}$.'
idea: 'Przy $\text{CaCl}_2$, $\text{Na}_2\text{CO}_3$ i $\text{CaCO}_3$ współczynniki wynoszą $1$: jedna jednostka każdego substratu daje jedną jednostkę osadu. Liczymy masę wzoru substratu i przenosimy stosunek mas z unitów na gramy.'
parts:
  - label: 'a) chlorek wapnia'
    steps:
      - text: 'Masa wzoru $\text{CaCl}_2$:'
        eq: '40\ \text{u} + 2 \cdot 35{,}5\ \text{u} = 111\ \text{u}'
        op: 'Układamy proporcję: $111\ \text{g}$ $\text{CaCl}_2$ daje $100\ \text{g}$ $\text{CaCO}_3$'
        why: 'Każdy jon $\text{Ca}^{2+}$ z chlorku trafia do jednej jednostki osadu, więc masy $\text{CaCl}_2$ i $\text{CaCO}_3$ są w stosunku $111 : 100$ – w unitach i w gramach tak samo.'
      - eq: 'm_{\text{CaCl}_2} = \frac{111 \cdot 5{,}00\ \text{g}}{100}'
    final: 'm_{\text{CaCl}_2} = 5{,}55\ \text{g}'
  - label: 'b) węglan sodu'
    steps:
      - text: 'Masa wzoru $\text{Na}_2\text{CO}_3$:'
        eq: '2 \cdot 23\ \text{u} + 12\ \text{u} + 3 \cdot 16\ \text{u} = 106\ \text{u}'
        op: 'Układamy proporcję: $106\ \text{g}$ $\text{Na}_2\text{CO}_3$ daje $100\ \text{g}$ $\text{CaCO}_3$'
        why: 'Każdy jon węglanowy $\text{CO}_3^{2-}$ trafia do jednej jednostki osadu – stąd stosunek mas $106 : 100$.'
      - eq: 'm_{\text{Na}_2\text{CO}_3} = \frac{106 \cdot 5{,}00\ \text{g}}{100}'
        op: 'Zostawiamy końcowe zero'
        why: 'Dana $5{,}00\ \text{g}$ ma trzy cyfry znaczące, więc wynik też: $5{,}30\ \text{g}$, a nie $5{,}3\ \text{g}$.'
    final: 'm_{\text{Na}_2\text{CO}_3} = 5{,}30\ \text{g}'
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
