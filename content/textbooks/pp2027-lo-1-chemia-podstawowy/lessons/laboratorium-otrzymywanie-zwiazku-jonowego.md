---
title: "Laboratorium: wieloetapowe otrzymywanie związku jonowego i wydajność"
requirements: ["II.5", "II.8", "II.10", "II.11", "II.12", "S1.3"]
minutes: 45
status: szkic
goals:
  - 'zaplanujesz i przeprowadzisz dwuetapową syntezę tlenku miedzi(II) CuO, łącząc reakcję strąceniową z termicznym rozkładem wodorotlenku,'
  - 'wykonasz spójne obliczenia stechiometryczne i stężeniowe z uwzględnieniem wody krystalizacyjnej w hydracie CuSO₄·5H₂O oraz niewielkiego nadmiaru NaOH,'
  - 'wyizolujesz, przemyjesz i wysuszysz produkt do stałej masy, a następnie obliczysz wydajność syntezy W i zinterpretujesz przyczyny strat,'
  - 'porównasz tę procedurę z otrzymywaniem gipsu dwuwodnego CaSO₄·2H₂O i cytrynianu sodu oraz opracujesz kompletny raport laboratoryjny.'
keywords: [synteza związku jonowego, tlenek miedzi(II), wodorotlenek miedzi(II), hydrat, rozkład termiczny, wydajność syntezy, gips dwuwodny, cytrynian sodu, raport laboratoryjny]
---

## Wyzwanie technologa: otrzymaj 2,00 g czarnego tlenku miedzi(II)

W przemyśle farmaceutycznym, produkcji pigmentów i nowoczesnych materiałów chemik nie miesza odczynników „na oko”. Musi wcześniej policzyć masy surowców, uwzględnić wodę uwięzioną w kryształach i na końcu zmierzyć **wydajność syntezy ($W$)** – czyli sprawdzić, jaki procent teoretycznie możliwej masy produktu naprawdę udało się otrzymać.

W tym doświadczeniu (w 2–3-osobowym zespole) połączysz całą wiedzę z tego rozdziału w jednej procedurze. Twój cel brzmi konkretnie: **otrzymać teoretycznie $2{,}00\ \text{g}$ czystego, czarnego tlenku miedzi(II) $\text{CuO}$**, zaczynając od niebieskich kryształów **hydratu** (soli uwodnionej, zawierającej w krysztale wodę krystalizacyjną) $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ oraz $10\%$ roztworu $\text{NaOH}$. Na koniec wyznaczysz wydajność $W$ i opracujesz raport laboratoryjny.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie'
prompt: 'Ta synteza wykorzystuje obliczenia mas wzorów, stężeń procentowych oraz techniki oddzielania osadów z poprzednich lekcji. Otwórz wybraną zakładkę, jeśli chcesz odświeżyć podstawy.'
tabs:
  - label: 'Masy wzorów, hydraty i stechiometria'
    text: 'We wzorze hydratu kropka oznacza dodawanie masy wody krystalizacyjnej. Stosunek masowy reagentów w unitach przenosi się wprost na gramy.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: 'Wróć do lekcji o stechiometrii i hydratach'
  - label: 'Stężenie procentowe i wydajność'
    text: 'Stężenie $c_p = \frac{m_s}{m_r} \cdot 100\%$ pozwala przygotować roztwór, a wydajność $W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$ ocenia straty procesu.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/stezenie-procentowe-i-wydajnosc
    linkLabel: 'Wróć do lekcji o stężeniu i wydajności'
  - label: 'Planowanie syntezy i rozdział mieszanin'
    text: 'Ciężki osad oddzielamy przez dekantację i sączenie na zważonym sączku, a dobrze rozpuszczalne sole przez odparowanie i krystalizację.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/planowanie-syntezy-i-rozdzial-mieszanin
    linkLabel: 'Wróć do lekcji o planowaniu syntezy'
```

```callout
kind: uwaga
title: 'Bezpieczeństwo w pracowni (BHP) przed rozpoczęciem pracy'
text: 'Obowiązkowo załóż **okulary ochronne, fartuch i rękawice nitrylowe**. Roztwór wodorotlenku sodu $\text{NaOH}$ ma działanie **żrące** – w razie kontaktu ze skórą natychmiast spłukuj miejsce obfitym strumieniem zimnej wody i zgłoś to nauczycielowi. Podczas ogrzewania zawiesiny mieszaj ją stale bagietką, aby nie doszło do gwałtownego wrzenia i pryskania gorącej cieczy; gorącą zlewkę chwytaj wyłącznie przez łapę lub rękawicę termiczną. **Związki miedzi(II) są toksyczne dla organizmów wodnych** – przesączu i pozostałości nie wylewaj bez kontroli do zlewu, lecz zbierz je do wskazanego pojemnika na odpady nieorganiczne.'
```

## Chemia dwuetapowej syntezy CuO

Dlaczego nie można strącić $\text{CuO}$ od razu w temperaturze pokojowej? Po zmieszaniu roztworów soli miedzi(II) i wodorotlenku sodu zachodzi najpierw **reakcja strąceniowa** (wytrąca się nierozpuszczalny osad wodorotlenku miedzi(II)). Dopiero ogrzanie tej **zawiesiny** (cieczy z nierozpuszczonymi drobinami ciała stałego) wywołuje **rozkład termiczny** – pod wpływem ciepła wodorotlenek oddaje wodę i zamienia się w czarny $\text{CuO}$.

1. **Etap 1 – reakcja strąceniowa w temperaturze pokojowej:**

   $$
   \text{CuSO}_4 + 2\text{NaOH} \to \text{Cu(OH)}_2\downarrow + \text{Na}_2\text{SO}_4
   $$

   Zapis jonowy skrócony:

   $$
   \text{Cu}^{2+} + 2\text{OH}^- \to \text{Cu(OH)}_2\downarrow
   $$

   **Obserwacja:** po połączeniu błękitnego roztworu $\text{CuSO}_4$ z bezbarwnym roztworem $\text{NaOH}$ natychmiast pojawia się obfity, **niebieski, galaretowaty osad** $\text{Cu(OH)}_2$.

2. **Etap 2 – termiczny rozkład zawiesiny:**

   $$
   \text{Cu(OH)}_2 \xrightarrow{T} \text{CuO}\downarrow + \text{H}_2\text{O}
   $$

   **Obserwacja:** podczas ostrożnego ogrzewania zawiesiny w temperaturze ok. 70–90 °C (bez gwałtownego wrzenia) niebieski osad ciemnieje i zamienia się w ciężki, **czarny, drobnoziarnisty osad** $\text{CuO}$. Dodatkowa korzyść praktyczna: czarny $\text{CuO}$ szybko opada na dno i sączy się znacznie sprawniej niż galaretowaty $\text{Cu(OH)}_2$.

Łącząc oba etapy i pamiętając, że w słoiku mamy niebieskie kryształy **pentahydratu** (soli pięciowodnej – przedrostek *penta-* oznacza pięć) $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$, zapisujemy **sumaryczny bilans syntezy**:

$$
\text{CuSO}_4 \cdot 5\text{H}_2\text{O} + 2\text{NaOH} \xrightarrow{T} \text{CuO}\downarrow + \text{Na}_2\text{SO}_4 + 6\text{H}_2\text{O}
$$

## Obliczenia przed wejściem na stanowisko

Zanim dotkniesz wagi, wykonaj kompletne obliczenia. Przyjmujemy szkolne masy atomowe z układu okresowego: $\text{Cu} = 63{,}5\ \text{u}$, $\text{S} = 32\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{H} = 1\ \text{u}$, $\text{Na} = 23\ \text{u}$.

```derivation
title: 'Masy wzorów reagentów'
intro: 'Dane (masy atomowe): $\text{Cu} = 63{,}5\ \text{u}$, $\text{S} = 32\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{H} = 1\ \text{u}$, $\text{Na} = 23\ \text{u}$. Szukane: masy wzorów $\text{CuO}$, $\text{CuSO}_4$, $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ i $2\ \text{NaOH}$ z równania sumarycznego.'
idea: 'Masa wzoru to suma mas wszystkich atomów, które ten wzór opisuje: indeks mnoży masę jednego atomu, a współczynnik z równania – masę całej jednostki. Te masy w unitach pokazują, w jakim stosunku masowym substancje reagują; w następnych obliczeniach przeniesiemy go na gramy.'
parts:
  - label: 'a) tlenek miedzi(II)'
    task: 'M(\text{CuO}) = m_{\text{Cu}} + m_{\text{O}}'
    steps:
      - eq: 'M(\text{CuO}) = 63{,}5\ \text{u} + 16\ \text{u}'
        op: 'Dodajemy'
        why: 'Masy miedzi nie zaokrąglamy do całości: $63{,}5\ \text{u}$ to średnia mas dwóch izotopów miedzi występujących w przyrodzie. Zaokrąglenie do $64\ \text{u}$ przesunęłoby wszystkie dalsze wyniki.'
    final: 'M(\text{CuO}) = 79{,}5\ \text{u}'
  - label: 'b) siarczan(VI) miedzi(II) bezwodny i jego pentahydrat'
    task: 'M(\text{CuSO}_4 \cdot 5\text{H}_2\text{O})'
    steps:
      - eq: 'M(\text{CuSO}_4) = 63{,}5\ \text{u} + 32\ \text{u} + 4 \cdot 16\ \text{u} = 159{,}5\ \text{u}'
        op: 'Doliczamy pięć cząsteczek wody: $5 \cdot 18\ \text{u}$'
        why: 'Kropka we wzorze hydratu nie oznacza mnożenia. Mówi, że na każdą jednostkę $\text{CuSO}_4$ przypada w krysztale $5$ cząsteczek wody krystalizacyjnej – odważamy niebieskie kryształy razem z tą wodą. Jedna cząsteczka $\text{H}_2\text{O}$ waży $2 \cdot 1\ \text{u} + 16\ \text{u} = 18\ \text{u}$.'
      - eq: 'M(\text{CuSO}_4 \cdot 5\text{H}_2\text{O}) = 159{,}5\ \text{u} + 90\ \text{u}'
    final: 'M(\text{CuSO}_4 \cdot 5\text{H}_2\text{O}) = 249{,}5\ \text{u}'
  - label: 'c) wodorotlenek sodu ze współczynnikiem $2$'
    task: '2 \cdot M(\text{NaOH})'
    steps:
      - eq: 'M(\text{NaOH}) = 23\ \text{u} + 16\ \text{u} + 1\ \text{u} = 40\ \text{u}'
        op: 'Mnożymy przez współczynnik $2$ z równania'
        why: 'W równaniu sumarycznym przed $\text{NaOH}$ stoi $2$: jon $\text{Cu}^{2+}$ wiąże dwa jony $\text{OH}^-$, więc na jedną jednostkę hydratu zużywają się dwie jednostki $\text{NaOH}$. W proporcji masowej wstawiamy masę obu.'
    final: '2 \cdot M(\text{NaOH}) = 2 \cdot 40\ \text{u} = 80\ \text{u}'
```

### 1. Masa hydratu CuSO₄·5H₂O i przygotowanie 10% roztworu

```derivation
title: 'Ile hydratu odważyć i ile wody dolać'
intro: 'Dane: chcemy otrzymać $m_{\text{teor}}(\text{CuO}) = 2{,}00\ \text{g}$; z równania sumarycznego $249{,}5\ \text{u}$ hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ (w tym $159{,}5\ \text{u}$ bezwodnego $\text{CuSO}_4$) daje $79{,}5\ \text{u}$ $\text{CuO}$; roztwór ma mieć stężenie $10\%$. Szukane: masa kryształów $x$ i masa wody do dolania.'
idea: 'Z jednej jednostki hydratu powstaje jedna jednostka $\text{CuO}$, więc masy w gramach muszą być w tym samym stosunku co masy wzorów w unitach. Potem korzystamy z definicji stężenia procentowego: $10\%$ to $10\ \text{g}$ soli bezwodnej w każdych $100\ \text{g}$ roztworu.'
steps:
  - eq: '\frac{x}{2{,}00\ \text{g}} = \frac{249{,}5\ \text{u}}{79{,}5\ \text{u}}'
    op: 'Mnożymy obie strony przez $2{,}00\ \text{g}$'
    why: 'Każda jednostka hydratu ($249{,}5\ \text{u}$) zamienia się w jedną jednostkę $\text{CuO}$ ($79{,}5\ \text{u}$). Gdy bierzemy ogromną liczbę takich jednostek, stosunek mas się nie zmienia – dlatego wolno go przenieść z unitów na gramy.'
  - eq: 'x = \frac{249{,}5 \cdot 2{,}00\ \text{g}}{79{,}5} = \frac{499{,}0}{79{,}5}\ \text{g}'
    op: 'Dzielimy i zaokrąglamy do $0{,}01\ \text{g}$'
    why: 'Z taką dokładnością waży waga laboratoryjna, a masa docelowa $2{,}00\ \text{g}$ też ma trzy cyfry znaczące.'
  - eq: 'x \approx 6{,}28\ \text{g}'
    op: 'Liczymy, ile w tych kryształach jest soli bezwodnej'
    why: 'Stężenie procentowe dotyczy samego $\text{CuSO}_4$. Woda krystalizacyjna po rozpuszczeniu kryształów staje się zwykłą wodą roztworu – nie należy do substancji rozpuszczonej.'
  - eq: '\frac{m(\text{CuSO}_4)}{2{,}00\ \text{g}} = \frac{159{,}5\ \text{u}}{79{,}5\ \text{u}}'
    op: 'Mnożymy obie strony przez $2{,}00\ \text{g}$'
  - eq: 'm(\text{CuSO}_4) = \frac{159{,}5 \cdot 2{,}00\ \text{g}}{79{,}5} \approx 4{,}01\ \text{g}'
    note: 'Reszta kryształów, $6{,}28\ \text{g} - 4{,}01\ \text{g} = 2{,}27\ \text{g}$, to woda krystalizacyjna.'
    op: 'Liczymy masę roztworu: $m_r = \frac{m_s \cdot 100\%}{c_p}$'
    why: 'Stężenie $10\%$ oznacza $10\ \text{g}$ soli w każdych $100\ \text{g}$ roztworu – roztwór waży $10$ razy więcej niż rozpuszczona w nim sól.'
  - eq: 'm_r = \frac{4{,}01\ \text{g} \cdot 100\%}{10\%} = 40{,}1\ \text{g}'
    op: 'Odejmujemy masę całych kryształów'
    why: 'Roztwór to kryształy (sól razem z ich wodą krystalizacyjną) i dolana woda. Odejmując pełne $6{,}28\ \text{g}$, uwzględniamy od razu wodę, którą wnoszą kryształy – resztę trzeba dolać.'
final: 'm_{\text{H}_2\text{O}} = 40{,}1\ \text{g} - 6{,}28\ \text{g} = 33{,}82\ \text{g}'
result: 'Odważamy **$6{,}28\ \text{g}$ hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$** i rozpuszczamy go w ok. **$34\ \text{cm}^3$ wody destylowanej** (woda ma gęstość ok. $1\ \text{g/cm}^3$), otrzymując $10\%$ roztwór $\text{CuSO}_4$.'
```

### 2. Masa 10% roztworu NaOH z lekkim nadmiarem

```derivation
title: 'Masa 10% roztworu NaOH z lekkim nadmiarem'
intro: 'Dane: $m_{\text{teor}}(\text{CuO}) = 2{,}00\ \text{g}$; z równania sumarycznego $2 \cdot 40\ \text{u} = 80\ \text{u}$ $\text{NaOH}$ odpowiada $79{,}5\ \text{u}$ $\text{CuO}$; w pracowni jest roztwór $\text{NaOH}$ o stężeniu $10\%$. Szukane: masa czystego $\text{NaOH}$ $y$ i masa roztworu do odmierzenia.'
idea: 'Te same dwa kroki co przy hydracie: proporcja z równania reakcji (razem ze współczynnikiem $2$), a potem przeliczenie czystego $\text{NaOH}$ na roztwór $10\%$. Na koniec bierzemy trochę więcej, niż wynika z rachunku.'
steps:
  - eq: '\frac{y}{2{,}00\ \text{g}} = \frac{80\ \text{u}}{79{,}5\ \text{u}}'
    op: 'Mnożymy obie strony przez $2{,}00\ \text{g}$'
    why: 'Jeden jon $\text{Cu}^{2+}$ wiąże dwa jony $\text{OH}^-$, dlatego w proporcji stoi masa dwóch jednostek $\text{NaOH}$: $2 \cdot 40\ \text{u} = 80\ \text{u}$, a nie $40\ \text{u}$.'
  - eq: 'y = \frac{80 \cdot 2{,}00\ \text{g}}{79{,}5} = \frac{160{,}0}{79{,}5}\ \text{g} \approx 2{,}01\ \text{g}'
    op: 'Przeliczamy czysty $\text{NaOH}$ na roztwór $10\%$'
    why: 'W roztworze $10\%$ na każde $100\ \text{g}$ przypada $10\ \text{g}$ $\text{NaOH}$, więc roztworu trzeba $10$ razy więcej niż samej substancji.'
  - eq: 'm_r(\text{NaOH})_{\text{stech}} = \frac{2{,}01\ \text{g} \cdot 100\%}{10\%} = 20{,}1\ \text{g}'
    op: 'Bierzemy ok. $24\%$ więcej'
    why: 'Rachunek daje ilość „na styk”. Każdy jon $\text{Cu}^{2+}$, któremu zabraknie jonów $\text{OH}^-$, zostanie w przesączu i obniży wydajność. Nadmiar taniego $\text{NaOH}$ łatwo usunąć – wypłukuje się go wodą przy przemywaniu osadu.'
final: 'm_r(\text{NaOH}) = 25{,}0\ \text{g}'
result: 'Przygotowujemy wygodne **$25{,}0\ \text{g}$ roztworu $10\%$ $\text{NaOH}$** – ok. $24\%$ więcej niż stechiometryczne $20{,}1\ \text{g}$. W tym celu odważamy $2{,}50\ \text{g}$ stałego $\text{NaOH}$ i rozpuszczamy w $22{,}5\ \text{g}$ (ok. $22{,}5\ \text{cm}^3$) wody destylowanej.'
```

```callout
kind: zapamietaj
title: 'Dlaczego w obliczeniach uwzględniamy wodę z hydratu?'
text: 'Woda krystalizacyjna w niebieskich kryształach $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ stanowi aż $\frac{90}{249{,}5} \cdot 100\% \approx 36{,}1\%$ całej ich masy! Jeśli przez pomyłkę odważysz tylko $4{,}01\ \text{g}$ niebieskich kryształów (jak dla soli bezwodnej), wprowadzisz o ponad jedną trzecią za mało jonów $\text{Cu}^{2+}$ i teoretycznie nie zdołasz otrzymać $2{,}00\ \text{g}$ $\text{CuO}$.'
```

## Procedura wykonania syntezy krok po kroku

**Potrzebny sprzęt:** waga laboratoryjna (dokładność $0{,}01\ \text{g}$), dwie zlewki ($100\ \text{cm}^3$ i $250\ \text{cm}^3$), cylinder miarowy ($50\ \text{cm}^3$), bagietka szklana, płyta grzewcza lub palnik z siatką oraz termometr (opcjonalnie). Do izolacji i kontroli produktu przygotuj lejek, statyw z pierścieniem, sączek bibułowy, tryskawkę z wodą destylowaną, pipetę, papierki wskaźnikowe, szkiełko zegarkowe i suszarkę.

```scene
model: chemia/synteza-i-wydajnosc
title: Synteza 2,00 g CuO na stanowisku
caption: 'Liczby z tej lekcji: 6,28 g CuSO₄·5H₂O, 25,0 g roztworu NaOH 10%, sączek 0,64 g. Pasek u dołu: ile CuO da miedź, która została w obiegu; podział strat między etapy 5 i 6 jest umowny. Kliknij kółko etapu albo „Dalej”.'
height: 480
start: steps
params: { widok: linia, przyklad: lab, etap: 1 }
controls:
  - { id: etap, label: Etap syntezy, type: slider, min: 1, max: 7, step: 1, value: 1 }
steps:
  - title: Ważenie sączka i hydratu
    text: 'Najpierw pusty, suchy sączek ($0{,}64\ \text{g}$), potem $6{,}28\ \text{g}$ niebieskich kryształów $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ – tyle, ile potrzeba na $2{,}00\ \text{g}$ $\text{CuO}$, razem z wodą krystalizacyjną.'
    state: { etap: 1 }
  - title: Dwa roztwory
    text: 'Kryształy + $34\ \text{cm}^3$ wody destylowanej – błękitny roztwór. Roztwór $\text{NaOH}$ ($25{,}0\ \text{g}$, $10\%$) jest żrący: okulary i rękawice.'
    state: { etap: 2 }
  - title: Niebieski osad
    text: 'Roztwór $\text{NaOH}$ wlewamy powoli, mieszając. Wytrąca się niebieski, galaretowaty $\text{Cu(OH)}_2$.'
    state: { etap: 3 }
  - title: Ogrzewanie i kontrola
    text: 'W $70$–$90\ ^\circ\text{C}$ osad czernieje: powstaje ciężki $\text{CuO}$. Kropla $\text{NaOH}$ do klarownej cieczy nad osadem – brak zmętnienia, strącanie jest kompletne.'
    focus: aparatura
    state: { etap: 4 }
  - title: Dekantacja i sączenie
    text: 'Zlewamy ciecz znad osadu, potem przenosimy osad na zważony sączek. Tu powstaje większość strat – osad na ściankach zlewki i bagietce, drobne ziarna w zlanej cieczy.'
    focus: masa
    state: { etap: 5 }
  - title: Przemywanie do pH 7
    text: 'Małe porcje ciepłej wody destylowanej. Gdy papierek pokaże w przesączu odczyn obojętny, nadmiar $\text{NaOH}$ i $\text{Na}_2\text{SO}_4$ są wypłukane.'
    state: { etap: 6 }
  - title: Stała masa i wydajność
    text: 'Sączek z osadem waży $2{,}46\ \text{g}$, więc $m_{\text{rzecz}} = 2{,}46 - 0{,}64 = 1{,}82\ \text{g}$. Wydajność: $1{,}82 / 2{,}00 \cdot 100\% = 91{,}0\%$.'
    focus: wydajnosc
    state: { etap: 7 }
parts:
  - id: etapy
    name: Etapy syntezy
    text: 'Siedem etapów procedury z lekcji – od ważenia sączka do ważenia suchego produktu.'
  - id: aparatura
    name: Stanowisko
    text: 'Waga, zlewki, płyta grzejna, lejek z sączkiem, tryskawka. Barwy: błękitny roztwór $\text{Cu}^{2+}$, niebieski $\text{Cu(OH)}_2$, czarny $\text{CuO}$.'
  - id: dane
    name: Liczby etapu
    text: 'Masy i objętości z obliczeń przed doświadczeniem i z tabeli pomiarów; na różowo – źródła strat.'
  - id: masa
    name: Pasek masy
    text: 'Cały pasek to $m_{\text{teor}} = 2{,}00\ \text{g}$ $\text{CuO}$. Kreskowana część to straty mechaniczne ($0{,}18\ \text{g}$ łącznie).'
  - id: wydajnosc
    name: Wydajność
    text: '$W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$; masę rzeczywistą liczymy po odjęciu masy pustego sączka.'
```

```steps
title: 'Przebieg syntezy i izolacji czarnego tlenku miedzi(II)'
steps:
  - icon: ⚖️
    title: 'Krok 1: Zważenie pustego sączka i odważenie substratów'
    text: 'Zważ suchy sączek bibułowy i zapisz wynik (w naszym wzorcowym pomiarze: $m_{\text{sączka}} = 0{,}64\ \text{g}$). Następnie odważ $6{,}28\ \text{g}$ niebieskich kryształów $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ w zlewce $250\ \text{cm}^3$ oraz przygotuj $25{,}0\ \text{g}$ roztworu $10\%$ $\text{NaOH}$ w zlewce $100\ \text{cm}^3$ (lub odmierz gotowy $10\%$ roztwór ze stanowiska).'
  - icon: 💧
    title: 'Krok 2: Rozpuszczenie hydratu'
    text: 'Do zlewki z kryształami $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ wlej $34\ \text{cm}^3$ wody destylowanej i mieszaj bagietką do całkowitego rozpuszczenia kryształów. Powstaje klarowny, intensywnie błękitny roztwór.'
  - icon: 💙
    title: 'Krok 3: Strącenie niebieskiego wodorotlenku miedzi(II)'
    text: 'Powoli, cienkim strumieniem i przy ciągłym mieszaniu bagietką, wlewaj $10\%$ roztwór $\text{NaOH}$ do roztworu $\text{CuSO}_4$. Natychmiast wytrąca się gęsty, niebieski, galaretowaty osad $\text{Cu(OH)}_2$.'
  - icon: 🔥
    title: 'Krok 4: Ogrzewanie zawiesiny i kontrola kompletności strącenia'
    text: 'Ogrzewaj zawiesinę łagodnie (ok. 70–90 °C), cały czas mieszając bagietką, przez 5–10 minut – aż cały osad zmieni barwę na jednolicie czarną (rozkład $\text{Cu(OH)}_2$ do $\text{CuO}$). Zdejmij zlewkę z płyty i odczekaj $2$ minuty, aż ciężki czarny osad opadnie. Do klarownej, bezbarwnej cieczy nad osadem wkropl $2$ krople $\text{NaOH}$ – brak niebieskiego zmętnienia potwierdza kompletność strącenia!'
  - icon: ⏳
    title: 'Krok 5: Dekantacja i sączenie na zważonym sączku'
    text: 'Ostrożnie zlej (zdekantuj) po bagietce większość gorącej, klarownej cieczy znad osadu do osobnej zlewki (pojemnik na przesącz). Do czarnego osadu dolej ok. $30\ \text{cm}^3$ ciepłej wody destylowanej, zamieszaj, znów poczekaj na opadnięcie i zdekantuj. Następnie przenieś cały osad na zwilżony, wcześniej zważony sączek w lejku, spłukując resztki ze ścianek zlewki tryskawką.'
  - icon: 🚿
    title: 'Krok 6: Przemywanie osadu do odczynu obojętnego'
    text: 'Przemywaj osad na sączku 3–4 małymi porcjami (5–10 cm³) ciepłej wody destylowanej, za każdym razem czekając, aż woda ścieknie. Sprawdź kroplę ostatniego przesączu papierkiem uniwersalnym: gdy wskaże odczyn obojętny ($\text{pH} \approx 7$), masz dowód, że wypłukano cały nadmiar $\text{NaOH}$ oraz rozpuszczalny $\text{Na}_2\text{SO}_4$.'
  - icon: 🌡️
    title: 'Krok 7: Suszenie do stałej masy i ważenie końcowe'
    text: 'Ostrożnie wyjmij sączek z czarnym osadem, rozłóż na szkiełku zegarkowym i susz w suszarce w temperaturze ok. $105\ ^\circ\text{C}$ (lub do następnej lekcji w temperaturze pokojowej w bezpiecznym miejscu). Po ostudzeniu zważ sączek z produktem, dosusz jeszcze $10$ minut i powtórz ważenie – gdy wynik się nie zmienia, zapisz masę końcową.'
done: Procedura syntezy CuO krok po kroku opanowana!
```

## Wzorcowe opracowanie wyników i wydajności

Sprawdź na realistycznym zestawie pomiarów, jak zapisać obliczenia końcowe w raporcie:

| Wielkość pomiarowa lub obliczeniowa | Symbol | Wartość |
| --- | --- | --- |
| Masa teoretyczna tlenku miedzi(II) | $m_{\text{teor}}(\text{CuO})$ | $2{,}00\ \text{g}$ |
| Masa pustego, suchego sączka | $m_{\text{sączka}}$ | $0{,}64\ \text{g}$ |
| Masa sączka z wysuszonym osadem (stała masa) | $m_{\text{całk}}$ | $2{,}46\ \text{g}$ |
| **Masa rzeczywista otrzymanego $\text{CuO}$** | $m_{\text{rzecz}} = m_{\text{całk}} - m_{\text{sączka}}$ | **$1{,}82\ \text{g}$** |
| Strata masy podczas syntezy | $\Delta m = m_{\text{teor}} - m_{\text{rzecz}}$ | $0{,}18\ \text{g}$ |

```derivation
title: 'Masa rzeczywista i wydajność syntezy CuO'
intro: 'Dane (z tabeli): $m_{\text{teor}} = 2{,}00\ \text{g}$, masa pustego sączka $m_{\text{sączka}} = 0{,}64\ \text{g}$, masa sączka z wysuszonym osadem $m_{\text{całk}} = 2{,}46\ \text{g}$. Szukane: masa otrzymanego $\text{CuO}$ i wydajność $W$.'
idea: 'Wydajność mówi, jaką część produktu, który mógł powstać według równania, naprawdę mamy w ręku: dzielimy masę rzeczywistą przez teoretyczną i wyrażamy wynik w procentach. Najpierw trzeba poznać masę samego osadu – bez sączka.'
steps:
  - eq: 'm_{\text{rzecz}} = m_{\text{całk}} - m_{\text{sączka}}'
    op: 'Podstawiamy zmierzone masy'
    why: 'Na wadze leży osad razem z papierem sączka (tarą). Gdyby jej nie odjąć, liczylibyśmy papier jako produkt i zawyżyli masę $\text{CuO}$.'
  - eq: 'm_{\text{rzecz}} = 2{,}46\ \text{g} - 0{,}64\ \text{g} = 1{,}82\ \text{g}'
    note: 'Do masy teoretycznej brakuje $\Delta m = 2{,}00\ \text{g} - 1{,}82\ \text{g} = 0{,}18\ \text{g}$.'
    op: 'Zapisujemy wzór na wydajność'
    why: 'Masa teoretyczna to tyle $\text{CuO}$, ile powstałoby, gdyby każdy jon $\text{Cu}^{2+}$ z odważonych kryształów trafił do osadu. Wydajność mówi, jaki procent tej masy udało się zebrać jako czysty, suchy produkt.'
  - eq: 'W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%'
    op: 'Podstawiamy masy'
    why: 'Gramy stoją w liczniku i w mianowniku, więc się skracają – wydajność to sama liczba, którą wyrażamy w procentach.'
  - eq: 'W = \frac{1{,}82\ \text{g}}{2{,}00\ \text{g}} \cdot 100\% = 0{,}91 \cdot 100\%'
final: 'W = 91{,}0\%'
result: 'Otrzymano **$1{,}82\ \text{g}$ tlenku miedzi(II)**, czyli wydajność procesu wynosi **$W = 91{,}0\%$**.'
```

**Jak zinterpretować wynik $91{,}0\%$?** W warunkach szkolnej pracowni to bardzo dobry rezultat! Brakujące $0{,}18\ \text{g}$ ($9{,}0\%$) to typowe, nieuniknione straty mechaniczne: cienka warstwa drobinek $\text{CuO}$ przyległa do ścianek zlewki i bagietki podczas przenoszenia na sączek, a najdrobniejsze ziarna mogły przemknąć przy zlewaniu w trakcie dekantacji.

## Inne warianty tego doświadczenia

Tę samą zasadę otrzymywania związku jonowego można przećwiczyć także na innych zestawach odczynników – wybierz wariant zaplanowany na lekcji albo porównaj jego technikę rozdziału z syntezą $\text{CuO}$!

### Karta alternatywna A: Gips dwuwodny CaSO₄·2H₂O przez strącanie

- **Równanie reakcji:**

  $$
  \text{CaCl}_2 + \text{Na}_2\text{SO}_4 + 2\text{H}_2\text{O} \to \text{CaSO}_4 \cdot 2\text{H}_2\text{O}\downarrow + 2\text{NaCl}
  $$

  Zapis jonowy skrócony:

  $$
  \text{Ca}^{2+} + \text{SO}_4^{2-} + 2\text{H}_2\text{O} \to \text{CaSO}_4 \cdot 2\text{H}_2\text{O}\downarrow
  $$

- **Masy cząsteczkowe:** $M(\text{CaCl}_2) = 111\ \text{u}$, $M(\text{Na}_2\text{SO}_4) = 142\ \text{u}$, $M(\text{CaSO}_4 \cdot 2\text{H}_2\text{O}) = 172\ \text{u}$.
- **Obserwacja i metoda izolacji:** wytrąca się biały, drobnokrystaliczny osad gipsu dwuwodnego, który oddziela się przez **sączenie na zważonym sączku**.
- **Ważna specyfika laboratoryjna:** siarczan(VI) wapnia jest solą *trudno rozpuszczalną*, ale jego rozpuszczalność w wodzie wynosi ok. $0{,}2\ \text{g}$ na $100\ \text{g}$ wody (jest zauważalnie wyższa niż dla $\text{CuO}$ czy $\text{BaSO}_4$). Dlatego używa się bardziej stężonych roztworów, osad przemywa się bardzo małymi porcjami **zimnej** wody destylowanej (aby nie rozpuścić produktu!), a suszenie prowadzi się w umiarkowanej temperaturze (40–50 °C), by nie utracić wody krystalizacyjnej.

### Karta alternatywna B: Cytrynian sodu przez zobojętnienie i krystalizację

W tym wariancie przeprowadzamy **zobojętnianie**, czyli reakcję kwasu z zasadą prowadzącą do powstania soli i wody:

- **Równanie reakcji:**

  $$
  \text{H}_3\text{C}_6\text{H}_5\text{O}_7 + 3\text{NaOH} \to \text{Na}_3\text{C}_6\text{H}_5\text{O}_7 + 3\text{H}_2\text{O}
  $$

  *(W łagodniejszym wariancie można użyć wodorowęglanu sodu $\text{NaHCO}_3$ – wtedy obserwuje się burzliwe wydzielanie $\text{CO}_2$.)*
- **Masy cząsteczkowe:** $M(\text{H}_3\text{C}_6\text{H}_5\text{O}_7) = 192\ \text{u}$, $3 \cdot M(\text{NaOH}) = 120\ \text{u}$, $M(\text{Na}_3\text{C}_6\text{H}_5\text{O}_7) = 258\ \text{u}$. Z roztworu wodnego sól często krystalizuje jako hydrat dwuwodny $\text{Na}_3\text{C}_6\text{H}_5\text{O}_7 \cdot 2\text{H}_2\text{O}$ ($294\ \text{u}$).
- **Obserwacja i metoda izolacji:** cytrynian sodu jest **bardzo dobrze rozpuszczalny w wodzie**, więc po reakcji nie powstaje osad. Nie wolno dodawać dużego nadmiaru $\text{NaOH}$, bo zanieczyściłby kryształy – odczyn kontroluje się papierkiem wskaźnikowym lub pH-metrem. Produkt wydziela się przez **odparowanie części wody i krystalizację** podczas studzenia.

## Szablon profesjonalnego raportu laboratoryjnego

Dobre doświadczenie kończy się czytelnym raportem, który pozwoliłby innemu zespołowi odtworzyć Twoje wyniki. Użyj poniższej struktury jako gotowej listy kontrolnej:

| Sekcja raportu | Co dokładnie trzeba w niej zawrzeć? |
| --- | --- |
| **1. Tytuł, autorzy, data i cel** | Jedno konkretne zdanie celu (np. „Otrzymanie $2{,}00\ \text{g}$ tlenku miedzi(II) z $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ i $\text{NaOH}$ oraz wyznaczenie wydajności procesu”). |
| **2. Podstawy teoretyczne** | Uzgodnione równania wszystkich etapów (cząsteczkowe i jonowe skrócone) oraz uzasadnienie dobranej metody izolacji. |
| **3. Obliczenia przed doświadczeniem** | Wyznaczenie mas cząsteczkowych, masy substratu ograniczającego, masy i stężenia roztworów oraz wielkości zaplanowanego nadmiaru. |
| **4. Sprzęt, odczynniki i BHP** | Lista użytego szkła, stężenia roztworów, dokładność wagi ($0{,}01\ \text{g}$) oraz zastosowane środki ochrony i sposób utylizacji odpadów. |
| **5. Przebieg i obserwacje** | Krótki opis wykonanych czynności (w formie bezosobowej) oraz zanotowane obserwacje makroskopowe: zmiany barwy, konsystencja osadu, wynik próby kompletności strącenia i wynik testu $\text{pH}$ przesączu. |
| **6. Tabela pomiarów i wydajność** | Zestawienie wszystkich zmierzonych mas (z jednostkami i jednakową liczbą miejsc po przecinku) oraz pełne obliczenie $m_{\text{rzecz}}$ i $W$. |
| **7. Dyskusja błędów i wnioski** | Ocena jakości produktu (barwa, suchość), wskazanie konkretnych źródeł strat lub możliwych zanieczyszczeń oraz odpowiedź, czy cel doświadczenia został osiągnięty. |

```reveal
title: 'Diagnoza laboratoryjna – sprawdź dwa raporty innych zespołów'
prompt: 'Podczas syntezy $\text{CuO}$ z $6{,}28\ \text{g}$ $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ dwa zespoły napotkały nietypowe objawy: a) Zespół A po wysuszeniu zauważył, że czarny proszek ma wyraźny **niebieskozielonkawy nalot**, a obliczona wydajność wyniosła $104\%$. b) Zespół B sprawdził ostatni przesącz papierkiem uniwersalnym i uzyskał ciemnoniebieskie zabarwienie ($\text{pH} \approx 12$). Wyjaśnij przyczynę obu problemów i podaj, co powinien zrobić każdy z zespołów.'
hint: 'Przypomnij sobie barwę produktu pośredniego ($\text{Cu(OH)}_2$), jego masę cząsteczkową ($97{,}5\ \text{u}$ kontra $79{,}5\ \text{u}$ dla $\text{CuO}$) oraz to, który odczynnik miał odczyn silnie zasadowy.'
answer: 'a) Niebieskozielonkawy odcień oznacza **niecałkowity rozkład termiczny** wodorotlenku miedzi(II) $\text{Cu(OH)}_2$ (zbyt krótkie ogrzewanie lub za niska temperatura zawiesiny). Ponieważ $\text{Cu(OH)}_2$ ma większą masę cząsteczkową ($97{,}5\ \text{u}$) niż $\text{CuO}$ ($79{,}5\ \text{u}$), obecność nierozłożonego wodorotlenku zawyża masę próbki – stąd fałszywa wydajność powyżej $100\%$. Zespół A powinien ponownie zawiesić produkt w wodzie i dokładnie ogrzać zawiesinę aż do całkowitego sczernienia (lub ostrożnie wyprażyć osad). b) Silnie zasadowy odczyn przesączu ($\text{pH} \approx 12$) dowodzi, że na osadzie wciąż znajduje się **niewypłukany nadmiar $\text{NaOH}$**. Zespół B musi kontynuować przemywanie osadu małymi porcjami ciepłej wody destylowanej, aż papierek wskaźnikowy w przesączu pokaże odczyn obojętny ($\text{pH} \approx 7$).'
```

## Sprawdź się

```quiz
title: 'Laboratorium – synteza związku jonowego i wydajność'
questions:
  - question: 'Dlaczego podczas syntezy $\text{CuO}$ ogrzewamy niebieską zawiesinę $\text{Cu(OH)}_2$ jeszcze przed jej odsączeniem?'
    options:
      - text: 'Aby rozpuścić niebieski osad i potem przeprowadzić krystalizację.'
        feedback: 'Ani $\text{Cu(OH)}_2$, ani $\text{CuO}$ nie rozpuszczają się w gorącej wodzie.'
      - text: 'Aby wywołać termiczny rozkład $\text{Cu(OH)}_2$ do czarnego, drobnoziarnistego $\text{CuO}$ i wody – taki osad łatwiej też dekantować i sączyć.'
        correct: true
      - text: 'Aby odparować cały siarczan(VI) sodu w postaci gazu.'
        feedback: 'Siarczan(VI) sodu nie jest gazem – pozostaje rozpuszczony w wodzie i usuwa się go przez dekantację, sączenie oraz przemywanie.'
      - text: 'Aby utlenić tlenek miedzi(II) do czystej miedzi.'
        feedback: 'Ogrzewanie $\text{Cu(OH)}_2$ w wodzie nie daje metalicznej miedzi – zachodzi reakcja rozkładu do czarnego tlenku $\text{CuO}$ i wody.'
    explanation: 'Pod wpływem podwyższonej temperatury galaretowaty niebieski $\text{Cu(OH)}_2$ rozkłada się według równania $\text{Cu(OH)}_2 \xrightarrow{T} \text{CuO}\downarrow + \text{H}_2\text{O}$ na ciężki czarny osad.'
  - question: 'Ile gramów uwodnionego $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ ($M = 249{,}5\ \text{u}$) potrzeba teoretycznie do otrzymania $1{,}00\ \text{g}$ $\text{CuO}$ ($M = 79{,}5\ \text{u}$)?'
    options:
      - text: 'Ok. 2,01 g'
        feedback: 'Ta wartość odpowiada masie bezwodnego $\text{CuSO}_4$, a nie uwodnionego hydratu z pięcioma cząsteczkami wody.'
      - text: 'Ok. 3,14 g'
        correct: true
      - text: 'Ok. 6,28 g'
        feedback: '$6{,}28\ \text{g}$ hydratu pozwala otrzymać $2{,}00\ \text{g}$ $\text{CuO}$ – tutaj pytamy o połowę tej masy ($1{,}00\ \text{g}$).'
      - text: 'Ok. 1,00 g'
        feedback: 'Z proporcji masowej $249{,}5 : 79{,}5$ wynika, że hydratu potrzeba ponad trzy razy więcej niż masa powstającego $\text{CuO}$.'
    explanation: |
      Układamy proporcję masową dla $1{,}00\ \text{g}$ $\text{CuO}$:

      $$
      x = \frac{249{,}5 \cdot 1{,}00\ \text{g}}{79{,}5}
      $$

      $$
      x \approx 3{,}14\ \text{g}
      $$

      Tyle uwodnionego siarczanu(VI) miedzi(II) potrzeba teoretycznie.
  - question: 'W opisywanej syntezie $\text{CuO}$ suchy sączek ważył $0{,}64\ \text{g}$, a sączek z wysuszonym osadem $2{,}46\ \text{g}$. Przy masie teoretycznej $2{,}00\ \text{g}$ wydajność wyniosła $91{,}0\%$. Co by się stało z wyliczoną wydajnością, gdyby zapomniano odjąć masę pustego sączka?'
    options:
      - text: 'Wyszłaby poprawna wydajność 91,0%.'
        feedback: 'Bez odjęcia masy sączka w liczniku znalazłaby się masa produktu powiększona o $0{,}64\ \text{g}$ papieru.'
      - text: 'Wyszłaby zaniżona wydajność 59,0%.'
        feedback: 'Dodanie masy sączka do masy produktu zawyża wynik, a nie go zaniża.'
      - text: 'Wyszłaby błędna, niemożliwa fizycznie wydajność 123,0%.'
        correct: true
      - text: 'Wyszłaby dokładnie 100,0%.'
        feedback: 'Policz stosunek $\frac{2{,}46}{2{,}00} \cdot 100\%$ – przekracza on znacznie $100\%$.'
    explanation: 'Bez odjęcia tary sączka otrzymalibyśmy $\frac{2{,}46\ \text{g}}{2{,}00\ \text{g}} \cdot 100\% = 123{,}0\%$. Zważenie pustego sączka przed sączeniem to fundament pracy ilościowej!'
  - question: 'Po co w kroku 6 syntezy $\text{CuO}$ sprawdzamy przesącz uniwersalnym papierkiem wskaźnikowym?'
    options:
      - text: 'Aby sprawdzić, czy czarny osad nie zamienił się w kwas.'
        feedback: 'Tlenek miedzi(II) jest nierozpuszczalny i nie zakwasza wody.'
      - text: 'Aby upewnić się, że z osadu wypłukano cały zasadowy nadmiar $\text{NaOH}$ (przesącz osiągnął odczyn obojętny).'
        correct: true
      - text: 'Aby sprawdzić temperaturę wody z tryskawki.'
        feedback: 'Papierek wskaźnikowy służy do oceny odczynu ($\text{pH}$), a nie temperatury.'
      - text: 'Aby zmierzyć stężenie procentowe miedzi w osadzie.'
        feedback: 'Papierek uniwersalny wskazuje odczyn roztworu, a nie zawartość miedzi.'
    explanation: 'Użyliśmy nadmiaru silnie zasadowego $\text{NaOH}$, więc spadek $\text{pH}$ przesączu do ok. $7$ potwierdza skuteczne przemycie osadu.'
  - question: 'Czym zasadniczo różni się izolacja cytrynianu sodu (karta alternatywna B) od izolacji $\text{CuO}$ lub $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$?'
    options:
      - text: 'Cytrynian sodu jest dobrze rozpuszczalny w wodzie, więc zamiast sączyć go od razu po reakcji, najpierw zatęża się roztwór przez odparowanie i prowadzi krystalizację.'
        correct: true
      - text: 'Cytrynian sodu jest gazem, więc zbiera się go nad wodą w cylindrze.'
        feedback: 'Cytrynian sodu to stały związek jonowy dobrze rozpuszczalny w wodzie, nie jest gazem.'
      - text: 'Cytrynian sodu jest czarny i nie wymaga w ogóle suszenia.'
        feedback: 'Cytrynian sodu tworzy białe kryształy, które po odsączeniu trzeba wysuszyć.'
      - text: 'W syntezie cytrynianu sodu zawsze dodaje się 50% nadmiaru $\text{NaOH}$ dla pewności.'
        feedback: 'Duży nadmiar $\text{NaOH}$ pozostałby w roztworze i zanieczyścił kryształy cytrynianu sodu – w reakcji zobojętniania kluczowa jest ścisła kontrola $\text{pH}$.'
    explanation: 'Rozpuszczalność produktu rozstrzyga o technice izolacji: osady oddzielamy przez dekantację i sączenie, a sole dobrze rozpuszczalne przez odparowanie części wody i krystalizację.'
```

## Podsumowanie

- **Dwuetapowa synteza $\text{CuO}$** łączy strącanie niebieskiego, galaretowatego $\text{Cu(OH)}_2$ ($\text{Cu}^{2+} + 2\text{OH}^- \to \text{Cu(OH)}_2\downarrow$) z jego termicznym rozkładem do czarnego, drobnoziarnistego $\text{CuO}$ ($\text{Cu(OH)}_2 \xrightarrow{T} \text{CuO}\downarrow + \text{H}_2\text{O}$).
- **W obliczeniach z hydratami** (takimi jak $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$, $M = 249{,}5\ \text{u}$) zawsze wlicza się masę wody krystalizacyjnej – inaczej odważona próbka zawiera za mało substratu głównego.
- **Praca ilościowa wymaga tary sączka i przemywania do czystości**: od masy końcowej zawsze odejmujemy masę pustego suchego sączka, a koniec płukania nadmiaru $\text{NaOH}$ potwierdzamy obojętnym odczynem przesączu.
- **Wydajność syntezy** $W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$ w dobrze wykonanej procedurze szkolnej wynosi zwykle 80–95%; wynik powyżej $100\%$ świadczy o wilgoci, niewypłukanych solach ubocznych lub niepełnym rozkładzie $\text{Cu(OH)}_2$.
- **Profesjonalny raport laboratoryjny** dokumentuje cel, równania, obliczenia wstępne, obserwacje, tabelę pomiarów z dokładnością przyrządów, wyznaczenie $W$ oraz krytyczną analizę źródeł błędów.
