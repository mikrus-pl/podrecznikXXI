---
title: "Powtórka i sprawdzian klasy I: atom, wiązania, stechiometria, gazy i roztwory"
requirements: ["I.2", "I.4", "I.5", "I.6", "I.7", "I.8", "II.2", "II.3", "II.4", "III.2", "III.3", "III.5", "III.7", "V.2", "V.3"]
minutes: 50
status: recenzja
goals:
  - unikniesz najczęstszych pułapek maturalnych z działów I, II, III i V chemii rozszerzonej,
  - rozwiążesz przekrojowe zadania łączące budowę atomu i wiązań z obliczeniami stechiometrycznymi, gazowymi i roztworami,
  - sprawdzisz swoją gotowość w przekrojowym sprawdzianie podsumowującym klasę I LO.
keywords: [powtórka klasa I, sprawdzian, konfiguracja elektronowa, przemiany jądrowe, hybrydyzacja, wiązania sigma i pi, kryształy, stechiometria, równanie Clapeyrona, stężenie molowe]
---

## Wielka synteza klasy I: jak łączą się ze sobą działy I, II, III i V?

Na maturze rozszerzonej zadania bardzo rzadko sprawdzają wyłącznie jeden izolowany temat. Jedno polecenie potrafi rozpocząć się od identyfikacji pierwiastka po konfiguracji jonu (dział II), przejść przez budowę jego tlenku i typ kryształu (dział III), a zakończyć obliczeniem objętości gazu z równania Clapeyrona lub stężenia molowego roztworu hydratu (działy I i V). Ta lekcja porządkuje najczęstsze pułapki klasy I, trenuje zadania łączone i zamyka rok przekrojowym sprawdzianem.

```recap
title: Zanim zaczniesz – szybkie powtórki z podstawy
prompt: Jeśli potrzebujesz wrócić do podstawowych pojęć przed zadaniami rozszerzonymi, otwórz odpowiednią zakładkę.
tabs:
  - label: Powietrze i wiązania
    text: 'Konfiguracje powłokowe, wiązania kowalencyjne, elektroujemność i wzory elektronowe Lewisa.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/powtorka-powietrze-i-wiazania
    linkLabel: Przejdź do powtórki wiązań (zakres podstawowy)
  - label: Stechiometria i wydajność
    text: 'Masa wzoru, bilansowanie równań, osady oraz wydajność syntezy chemicznej.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/powtorka-zwiazki-jonowe-i-stechiometria
    linkLabel: Przejdź do powtórki stechiometrii (zakres podstawowy)
  - label: Roztwory wodne
    text: 'Rozpuszczalność, krzywe rozpuszczalności i podstawowe obliczenia ze stężenia procentowego.'
    link: /lekcja/pp2025-sp-7-chemia/powtorka-i-sprawdzian-roztwory
    linkLabel: Przejdź do powtórki roztworów (klasa VII)
```

## Mapa najczęstszych pułapek maturalnych klasy I

Zanim przejdziesz do zadań, sprawdź w tabeli dziesięć miejsc, w których maturzyści najczęściej tracą punkty z działów I, II, III i V:

| Dział | Typowa pułapka | Poprawna zasada maturalna |
| :--- | :--- | :--- |
| **II.2, II.3** | Zapis konfiguracji $\text{Cr}$ jako $[\text{Ar}]\,4s^2\,3d^4$ lub $\text{Cu}$ jako $[\text{Ar}]\,4s^2\,3d^9$ | Promocja elektronowa: $\text{Cr}$ ($Z=24$): $[\text{Ar}]\,4s^1\,3d^5$; $\text{Cu}$ ($Z=29$): $[\text{Ar}]\,4s^1\,3d^{10}$. |
| **II.3** | Odrywanie elektronów z podpowłoki $3d$ przed $4s$ przy tworzeniu kationów bloku $d$ | Zawsze najpierw odrywasz elektrony z powłoki najbardziej zewnętrznej (**$4s$**): $\text{Fe}^{2+}$ to $[\text{Ar}]\,3d^6$, a $\text{Fe}^{3+}$ to $[\text{Ar}]\,3d^5$ ($5$ niesparowanych!). |
| **II.4** | Pominięcie elektronów $3d$ w elektronach walencyjnych pierwiastków bloku $d$ | Elektrony walencyjne w bloku $d$ to $ns$ **oraz** $(n-1)d$ (np. $\text{Fe}$ ma $8$ elektronów walencyjnych: $4s^2\,3d^6$). |
| **I.4** | Mylenie zmian liczb $Z$ i $A$ w rozpadzie $\beta^-$ | Rozpad $\alpha$ ($^4_2\text{He}$): $Z - 2$, $A - 4$. Rozpad $\beta^-$ ($^0_{-1}e$): **$Z + 1$**, a $A$ **bez zmian**! |
| **III.2, III.3** | Pomijanie wolnych par elektronowych atomu centralnego przy określaniu hybrydyzacji | Liczba przestrzenna = wiązania $\sigma$ + **wolne pary elektronowe**. Dlatego $\text{CH}_4$, $\text{NH}_3$ i $\text{H}_2\text{O}$ mają wspólną hybrydyzację **$sp^3$**, mimo różnych kształtów. |
| **III.5** | Zliczanie wiązania podwójnego jako dwóch wiązań $\pi$ | Wiązanie pojedyncze = $1\sigma$; podwójne = $1\sigma + 1\pi$; potrójne = $1\sigma + 2\pi$. |
| **III.7** | Mylenie kryształu kowalencyjnego (np. $\text{SiO}_2$) z molekularnym (np. $\text{CO}_2$) | Kryształ **kowalencyjny** ma sieć wiązań kowalencyjnych w całej bryle (bardzo wysoka $T_t$, twardy, nie przewodzi); **molekularny** trzymają słabe oddziaływania międzycząsteczkowe (niska $T_t$, miękki). |
| **I.6, I.7** | Wskazywanie niedomiaru na podstawie samej masy lub samej liczby moli | Zawsze dziel liczbę moli przez współczynnik stechiometryczny ($\frac{n_i}{\nu_i}$); wydajności etapów mnożysz ($W = W_1 \cdot W_2$). |
| **I.8** | Stosowanie $V_m = 22{,}4\ \text{dm}^3/\text{mol}$ poza warunkami normalnymi lub dla cieczy | Poza w.n. używaj $pV = nRT$ z temperaturą w **kelwinach** i spójną stałą $R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$. |
| **V.2, V.3** | Wstawianie gęstości w $\text{g/cm}^3$ bez mnożenia przez $1000$ lub liczenie hydratu jako $m_s$ | Zamieniaj $d$ na $\text{g/dm}^3$; w hydratach $m_s$ to masa **soli bezwodnej**; roztwór molowy uzupełniaj w **kolbie miarowej** do kreski. |

Przeklikaj szybko fiszki kontrolne, aby utrwalić kluczowe wyjątki i wzory klasy I:

```flashcards
title: 'Szybkie fiszki – pułapki klasy I LO'
cards:
  - front: 'Konfiguracja elektronowa kationu $\text{Fe}^{3+}$ ($Z = 26$) i liczba jego niesparowanych elektronów'
    back: '$[\text{Ar}]\,3d^5$ – najpierw odrywasz dwa elektrony z $4s$, a potem jeden z $3d$. Ma $5$ niesparowanych elektronów (reguła Hunda).'
  - front: 'Zmiana liczb $Z$ i $A$ podczas rozpadu $\alpha$ i rozpadu $\beta^-$'
    back: 'Rozpad $\alpha$ ($^4_2\text{He}$): $Z \to Z - 2$, $A \to A - 4$. Rozpad $\beta^-$ ($^0_{-1}e$): $Z \to Z + 1$, $A$ bez zmian.'
  - front: 'Hybrydyzacja i kształt cząsteczek $\text{NH}_3$ oraz $\text{BF}_3$'
    back: '$\text{NH}_3$: $3\sigma + 1\ \text{wolna para} \implies sp^3$, piramida trygonalna. $\text{BF}_3$: $3\sigma + 0\ \text{wolnych par} \implies sp^2$, trójkąt równoboczny (płaska).'
  - front: 'Jak odróżnić kryształ jonowy od metalicznego po przewodnictwie elektrycznym?'
    back: 'Metal przewodzi prąd już w stanie stałym (zdelokalizowane elektrony); kryształ jonowy w stanie stałym jest izolatorem, a przewodzi dopiero po stopieniu lub w roztworze wodnym (ruchliwe jony).'
  - front: 'Wzór na masę molową gazu z gęstości w dowolnych $(p, T)$'
    back: '$M = \frac{\rho R T}{p}$, gdzie dla $\rho$ w $\text{g/dm}^3$, $p$ w $\text{hPa}$ i $T$ w $\text{K}$ przyjmujesz $R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$.'
  - front: 'Jak prawidłowo sporządzić $250\ \text{cm}^3$ roztworu $\text{NaCl}$ o stężeniu $0{,}5\ \text{mol/dm}^3$?'
    back: 'Odważ $0{,}125\ \text{mol}$ ($7{,}31\ \text{g}$) $\text{NaCl}$, rozpuść w zlewce w mniejszej objętości wody, przenieś ilościowo z popłuczynami do kolby miarowej $250\ \text{cm}^3$ i uzupełnij wodą do kreski.'
```

## Przypomnij sobie w obrazie

Najczęstsza pułapka z gazów to $22{,}4\ \text{dm}^3/\text{mol}$ użyte poza warunkami normalnymi. Odpowiedz w myślach na pytanie w kroku, a dopiero potem przejdź dalej.

```scene
model: chemia/gaz-clapeyron-lab
title: 'Przypomnij sobie w obrazie – gaz w cylindrze z tłokiem'
caption: 'Ten sam model co w lekcji o równaniu Clapeyrona: położenie tłoka to objętość V = nRT/p (R = 83,1 hPa·dm³/(mol·K)), cząsteczek jest umownie 15 na 1 mol, strzałki pokazują ich średnią prędkość.'
height: 500
params: { widok: cylinder }
controls:
  - id: gaz
    label: Gaz
    type: choice
    options: [{ value: H2, label: 'H₂' }, { value: O2, label: 'O₂' }, { value: Cl2, label: 'Cl₂' }, { value: CO2, label: 'CO₂' }, { value: C4H10, label: 'C₄H₁₀' }]
  - { id: n, label: Liczba moli n, type: slider, min: 0.05, max: 1, step: 0.01, value: 1, unit: mol }
  - { id: T, label: Temperatura T, type: slider, min: 200, max: 600, step: 1, value: 273, unit: K }
  - { id: p, label: Ciśnienie p, type: slider, min: 500, max: 2000, step: 1, value: 1013, unit: hPa }
steps:
  - title: Pytanie – cieplej niż w warunkach normalnych
    text: 'Tu $1\ \text{mol}$ tlenu jest w warunkach normalnych i zajmuje $22{,}4\ \text{dm}^3$. Ile miejsca zajmie w $27\,^\circ\text{C}$ pod ciśnieniem $1000\ \text{hPa}$ – więcej czy mniej? Oszacuj, zanim przejdziesz dalej.'
    state: { gaz: O2, n: 1, T: 273, p: 1013 }
  - title: Sprawdź
    text: 'Więcej: $24{,}9\ \text{dm}^3$. Szybsze cząsteczki mocniej naciskają na tłok, a ciśnienie jest nieco mniejsze, więc tłok idzie w górę. Wartość $22{,}4\ \text{dm}^3/\text{mol}$ obowiązuje tylko w warunkach normalnych.'
    state: { gaz: O2, n: 1, T: 300, p: 1000 }
  - title: Pytanie – lekki czy ciężki gaz?
    text: 'Teraz w cylindrze jest $1\ \text{mol}$ $\text{CO}_2$ w tych samych warunkach. Czy $1\ \text{mol}$ wodoru zająłby więcej miejsca, mniej czy tyle samo? A który gaz ma większą gęstość?'
    state: { gaz: CO2, n: 1, T: 300, p: 1000 }
  - title: Sprawdź
    text: 'Tyle samo – o objętości decyduje liczba cząsteczek, a nie ich masa. Gęstość $\text{CO}_2$ ($1{,}76\ \text{g/dm}^3$) jest za to $22$ razy większa niż wodoru ($0{,}080\ \text{g/dm}^3$), tak jak $\frac{44}{2} = 22$.'
    state: { gaz: H2, n: 1, T: 300, p: 1000 }
  - title: Pytanie – mniej moli, większe ciśnienie
    text: 'Policz w zeszycie: jaką objętość zajmie $0{,}50\ \text{mol}$ gazu w $300\ \text{K}$ pod ciśnieniem $2000\ \text{hPa}$?'
    state: { gaz: H2, n: 1, T: 300, p: 1000 }
  - title: Sprawdź
    text: '$V = \frac{0{,}50 \cdot 83{,}1 \cdot 300}{2000} \approx 6{,}23\ \text{dm}^3$. Połowa moli zmniejsza objętość dwa razy i dwa razy większe ciśnienie – jeszcze dwa razy: razem cztery razy mniej niż $24{,}9\ \text{dm}^3$.'
    state: { gaz: H2, n: 0.5, T: 300, p: 2000 }
parts:
  - id: tlok
    name: Tłok z odważnikami
    text: 'Więcej odważników – większe ciśnienie, tłok niżej.'
  - id: czasteczki
    name: Cząsteczki gazu
    text: 'Liczba cząsteczek rośnie z liczbą moli; strzałki pokazują średnią prędkość.'
  - id: odczyty
    name: Odczyty
    text: 'n, T, p, objętość, masa, gęstość i objętość molowa $V_m = \frac{V}{n}$.'
  - id: rownanie
    name: Równanie Clapeyrona
    text: '$V = \frac{nRT}{p}$ z bieżącymi liczbami.'
```

## Cztery przekrojowe zadania maturalne (działy I–III i V)

Przeanalizuj najpierw dwa rozbudowane zadania rozwiązane krok po kroku, a następnie spróbuj samodzielnie zmierzyć się z dwoma kolejnymi.

```derivation
title: 'Zadanie przekrojowe 1 (działy I, II, III) – rozpad $\beta^-$, konfiguracje i wiązania w $\text{HCN}$'
intro: 'Naturalny izotop promieniotwórczy $^{14}_6\text{C}$ ulega samorzutnemu rozpadowi $\beta^-$, przekształcając się w trwały izotop pierwiastka $Y$. a) Zapisz równanie tej przemiany jądrowej oraz porównaj konfigurację elektronową i liczbę niesparowanych elektronów atomów węgla i pierwiastka $Y$ w stanie podstawowym. b) Węgiel i pierwiastek $Y$ tworzą z wodorem cząsteczkę $\text{H}-\text{C}\equiv Y$. Określ hybrydyzację atomu węgla, kształt cząsteczki oraz liczbę wiązań $\sigma$ i $\pi$.'
parts:
  - label: 'a) Przemiana jądrowa i konfiguracje elektronowe'
    task: '{}^{14}_{6}\text{C} \longrightarrow {}^{A}_{Z}Y + {}^{0}_{-1}e'
    idea: 'Z zasady zachowania liczby masowej $A$ i atomowej $Z$ wyznacz pierwiastek $Y$, a następnie rozpisz konfiguracje podpowłokowe z uwzględnieniem reguły Hunda.'
    steps:
      - eq: '{}^{14}_{6}\text{C} \longrightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e'
        op: 'Zapisujemy konfigurację elektronową węgla ($Z = 6$) i azotu ($Z = 7$)'
        why: 'W rozpadzie $\beta^-$ jeden neutron zamienia się w proton i elektron – dlatego $Z$ rośnie o $1$ ($6 \to 7$), a $A$ pozostaje równe $14$.'
      - eq: '{}_{6}\text{C}: 1s^2\,2s^2\,2p^2 \quad (2\ \text{niesparowane elektrony na } 2p)'
        op: 'Rozpisujemy analogicznie azot ($Z = 7$)'
      - eq: '{}_{7}\text{N}: 1s^2\,2s^2\,2p^3 \quad (3\ \text{niesparowane elektrony na } 2p)'
    final: 'Y = {}^{14}_{7}\text{N} \quad (\text{C: } 2\ \text{niesp.}, \;\text{N: } 3\ \text{niesp.})'
  - label: 'b) Budowa cząsteczki cyjanowodoru $\text{HCN}$'
    task: '\text{H}-\text{C}\equiv\text{N}\colon'
    idea: 'Policz wiązania $\sigma$ i wolne pary wokół atomu centralnego $\text{C}$, aby wyznaczyć liczbę przestrzenną i hybrydyzację, a wiązanie potrójne rozłóż na $1\sigma + 2\pi$.'
    steps:
      - eq: '\text{liczba przestrzenna atomu C} = 2\ \text{wiązania }\sigma + 0\ \text{wolnych par} = 2 \implies \text{hybrydyzacja } sp'
        op: 'Określamy geometrię i zliczamy wszystkie wiązania $\sigma$ i $\pi$ w cząsteczce'
      - eq: '\text{wiązania } \sigma: 1\ (\text{H}-\text{C}) + 1\ (\text{C}-\text{N}) = 2\sigma, \qquad \text{wiązania } \pi: 2\pi\ (\text{w } \text{C}\equiv\text{N})'
    final: '\text{hybrydyzacja C: } sp, \quad \text{kształt liniowy } (180^\circ), \quad 2\sigma \text{ oraz } 2\pi'
result: 'Atom azotu w $\text{HCN}$ zachowuje jedną wolną parę elektronową, dzięki czemu oba atomy (C i N) spełniają regułę oktetu.'
```

```derivation
title: 'Zadanie przekrojowe 2 (działy I i V) – zanieczyszczony metal, niedomiar, stężenie molowe i równanie Clapeyrona'
intro: 'Do $200\ \text{cm}^3$ wodnego roztworu kwasu solnego o stężeniu $C_m = 2{,}0\ \text{mol/dm}^3$ wrzucono $6{,}5\ \text{g}$ zanieczyszczonego cynku zawierającego $80\%$ czystego $\text{Zn}$ ($M_{\text{Zn}} = 65\ \text{g/mol}$; zanieczyszczenia nie reagują z kwasem). Zaszła całkowita reakcja $\text{Zn} + 2\,\text{HCl} \longrightarrow \text{ZnCl}_2 + \text{H}_2\uparrow$. a) Wskaż substrat w niedomiarze i oblicz stężenie molowe nieprzereagowanego $\text{HCl}$ po reakcji (załóż stałą objętość roztworu $200\ \text{cm}^3$). b) Oblicz objętość wydzielonego wodoru w temperaturze $27\,^\circ\text{C}$ ($300\ \text{K}$) i pod ciśnieniem $1000\ \text{hPa}$.'
parts:
  - label: 'a) Niedomiar i stężenie molowe pozostałego $\text{HCl}$'
    task: 'm_{\text{próbki Zn}} = 6{,}5\ \text{g}\ (80\%),\; V_{\text{HCl}} = 0{,}200\ \text{dm}^3,\; C_{m,\text{HCl}} = 2{,}0\ \text{mol/dm}^3'
    idea: 'Oblicz liczbę moli czystego $\text{Zn}$ i początkową liczbę moli $\text{HCl}$, porównaj $n/\nu$, a z nadmiaru moli $\text{HCl}$ policz końcowe $C_m$.'
    steps:
      - eq: 'm_{\text{Zn}} = 6{,}5\ \text{g} \cdot 0{,}80 = 5{,}2\ \text{g} \implies n_{\text{Zn}} = \frac{5{,}2\ \text{g}}{65\ \text{g/mol}} = 0{,}080\ \text{mol}'
        op: 'Obliczamy początkową liczbę moli $\text{HCl}$ w roztworze'
      - eq: 'n_{\text{HCl, pocz}} = C_m \cdot V = 2{,}0\ \text{mol/dm}^3 \cdot 0{,}200\ \text{dm}^3 = 0{,}40\ \text{mol}'
        op: 'Porównujemy ilorazy $n / \nu$: $\text{Zn}$ ($1$) i $\text{HCl}$ ($2$)'
      - eq: 'q_{\text{Zn}} = \frac{0{,}080}{1} = 0{,}080\ \text{mol} < q_{\text{HCl}} = \frac{0{,}40}{2} = 0{,}20\ \text{mol} \implies \text{Zn w niedomiarze}'
        op: 'Obliczamy zużyty i pozostały nadmiar $\text{HCl}$ oraz końcowe $C_m$'
      - eq: 'n_{\text{HCl, pozostały}} = 0{,}40\ \text{mol} - 2 \cdot 0{,}080\ \text{mol} = 0{,}24\ \text{mol}'
        op: 'Dzielimy pozostałe mole $\text{HCl}$ przez objętość roztworu $0{,}200\ \text{dm}^3$'
      - eq: 'C_{m,\text{HCl, po}} = \frac{0{,}24\ \text{mol}}{0{,}200\ \text{dm}^3} = 1{,}20\ \text{mol/dm}^3'
    final: '\text{Zn w niedomiarze}, \quad C_{m,\text{HCl, po}} = 1{,}20\ \text{mol/dm}^3'
  - label: 'b) Objętość wydzielonego wodoru z równania Clapeyrona'
    task: 'n_{\text{H}_2} = 0{,}080\ \text{mol},\; T = 300\ \text{K},\; p = 1000\ \text{hPa} \;\longrightarrow\; V_{\text{H}_2} = ?'
    idea: 'Z substratu w niedomiarze ($\text{Zn}$) wyznacz liczbę moli $\text{H}_2$ ($1:1$), a potem podstaw do $V = \frac{nRT}{p}$.'
    steps:
      - eq: 'n_{\text{H}_2} = n_{\text{Zn}} = 0{,}080\ \text{mol}'
        op: 'Obliczamy objętość wodoru ($R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$)'
      - eq: 'V_{\text{H}_2} = \frac{0{,}080\ \text{mol} \cdot 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}} \cdot 300\ \text{K}}{1000\ \text{hPa}} = 1{,}994\ \text{dm}^3 \approx 1{,}99\ \text{dm}^3'
    final: 'V_{\text{H}_2} \approx 1{,}99\ \text{dm}^3'
```

Teraz Twoja kolej! Rozwiąż dwa przekrojowe zadania samodzielnie, zanim odsłonisz odpowiedzi.

```reveal
title: 'Zadanie przekrojowe 3 (działy I i III) – analiza spalania, gęstość gazu i hybrydyzacja'
prompt: 'Całkowicie spalono $2{,}80\ \text{g}$ gazowego związku organicznego $A$, otrzymując $8{,}80\ \text{g}$ $\text{CO}_2$ i $3{,}60\ \text{g}$ $\text{H}_2\text{O}$. Gęstość tego gazu w warunkach normalnych wynosi $\rho = 1{,}25\ \text{g/dm}^3$. a) Wyznacz wzór empiryczny i rzeczywisty związku $A$. b) Podaj typ hybrydyzacji atomów węgla oraz liczbę wiązań $\sigma$ i $\pi$ w cząsteczce $A$.'
hint: 'Najpierw sprawdź, czy związek zawiera tlen ($m_{\text{C}} + m_{\text{H}}$ vs $2{,}80\ \text{g}$), a masę molową oblicz ze wzoru $M = \rho \cdot V_m$.'
parts:
  - label: 'a) Wzór empiryczny i rzeczywisty'
    task: 'm = 2{,}80\ \text{g},\; m_{\text{CO}_2} = 8{,}80\ \text{g},\; m_{\text{H}_2\text{O}} = 3{,}60\ \text{g},\; \rho_{\text{w.n.}} = 1{,}25\ \text{g/dm}^3'
    idea: 'Wyznacz mole C i H, potwierdź brak tlenu, oblicz masę molową z gęstości w warunkach normalnych i wyznacz krotność wzoru empirycznego.'
    steps:
      - eq: 'n_{\text{C}} = \frac{8{,}80\ \text{g}}{44\ \text{g/mol}} = 0{,}20\ \text{mol}\ (m_{\text{C}} = 2{,}40\ \text{g})'
        op: 'Obliczamy mole i masę wodoru'
      - eq: 'n_{\text{H}} = 2 \cdot \frac{3{,}60\ \text{g}}{18\ \text{g/mol}} = 0{,}40\ \text{mol}\ (m_{\text{H}} = 0{,}40\ \text{g})'
        op: 'Sprawdzamy bilans masy próbki: $2{,}40 + 0{,}40 = 2{,}80\ \text{g}$ (brak tlenu)'
      - eq: 'n_{\text{C}} : n_{\text{H}} = 0{,}20 : 0{,}40 = 1 : 2 \implies \text{wzór empiryczny: } \text{CH}_2\ (M_{\text{emp}} = 14\ \text{g/mol})'
        op: 'Obliczamy masę molową z gęstości w warunkach normalnych'
      - eq: 'M_A = \rho \cdot V_m = 1{,}25\ \text{g/dm}^3 \cdot 22{,}4\ \text{dm}^3/\text{mol} = 28{,}0\ \text{g/mol} \implies k = \frac{28}{14} = 2'
    final: '\text{wzór empiryczny: } \text{CH}_2, \quad \text{wzór rzeczywisty: } \text{C}_2\text{H}_4'
  - label: 'b) Hybrydyzacja i wiązania $\sigma$ oraz $\pi$ w etenie'
    task: '\text{H}_2\text{C}=\text{CH}_2'
    idea: 'Każdy atom węgla w etenie tworzy $3$ wiązania $\sigma$ i nie ma wolnych par elektronowych ($sp^2$), a wiązanie podwójne składa się z $1\sigma + 1\pi$.'
    steps:
      - eq: '\text{hybrydyzacja obu atomów C: } sp^2 \quad (\text{cząsteczka płaska, kąty ok. } 120^\circ)'
        op: 'Zliczamy wiązania $\sigma$ i $\pi$'
      - eq: '4\ (\text{C}-\text{H}) + 1\ (\text{C}-\text{C}) = 5\ \text{wiązań }\sigma, \qquad 1\ \text{wiązanie }\pi'
    final: 'sp^2, \quad 5\ \text{wiązań }\sigma \text{ oraz } 1\ \text{wiązanie }\pi'
```

```reveal
title: 'Zadanie przekrojowe 4 (działy II, III i V) – jon bloku $d$, kryształ jonowy, hydrat i kolba miarowa'
prompt: 'Niebieski krystaliczny hydrat $S$ ma wzór $M\text{SO}_4 \cdot 5\text{H}_2\text{O}$, gdzie dwudodatni kation metalu $M^{2+}$ ma w stanie podstawowym konfigurację elektronową $[\text{Ar}]\,3d^9$. a) Zidentyfikuj metal $M$, zapisz konfigurację elektronową jego obojętnego atomu (uwzględnij promocję!) oraz podaj rodzaj kryształu bezwodnej soli $M\text{SO}_4$ i jej zachowanie w przewodnictwie elektrycznym. b) Oblicz masę hydratu $S$ potrzebną do sporządzenia w kolbie miarowej $250\ \text{cm}^3$ roztworu o stężeniu $C_m = 0{,}40\ \text{mol/dm}^3$ oraz wyznacz stężenie procentowe $C_p$ tego roztworu, jeśli jego gęstość wynosi $d = 1{,}06\ \text{g/cm}^3$ (wynik $C_p$ podaj z dokładnością do $0{,}1\%$; $M_{\text{Cu}} = 63{,}5\ \text{g/mol}$).'
hint: 'Dodaj $2$ elektrony z powrotem do konfiguracji jonu $M^{2+}$, aby wyznaczyć $Z$ obojętnego atomu. Przy obliczaniu $C_p$ użyj masy molowej soli bezwodnej $\text{CuSO}_4$ ($159{,}5\ \text{g/mol}$), a nie hydratu!'
parts:
  - label: 'a) Identyfikacja metalu $M$ i rodzaj kryształu'
    task: 'M^{2+}\colon [\text{Ar}]\,3d^9 \;\longrightarrow\; M = ?,\;\; \text{typ kryształu } M\text{SO}_4 = ?'
    idea: 'Policz łączną liczbę elektronów jonu ($18 + 9 = 27$), dodaj $2$ elektrony i rozpoznaj pierwiastek o $Z = 29$ z promocją elektronową.'
    steps:
      - eq: 'Z = 18 + 9 + 2 = 29 \implies M = \text{Cu}\ (\text{miedź}), \quad {}_{29}\text{Cu}\colon [\text{Ar}]\,4s^1\,3d^{10}'
        op: 'Określamy typ kryształu bezwodnego $\text{CuSO}_4$'
      - text: 'Bezwodny $\text{CuSO}_4$ tworzy **kryształ jonowy** – w stanie stałym nie przewodzi prądu elektrycznego (jony unieruchomione w sieci), natomiast przewodzi go w roztworze wodnym i po stopieniu.'
    final: 'M = \text{Cu}\ ([\text{Ar}]\,4s^1\,3d^{10}), \quad \text{kryształ jonowy}'
  - label: 'b) Masa hydratu do kolby miarowej i stężenie procentowe $C_p$'
    task: 'V = 0{,}250\ \text{dm}^3,\; C_m = 0{,}40\ \text{mol/dm}^3,\; d = 1{,}06\ \text{g/cm}^3 \;\longrightarrow\; m_{\text{hydratu}} = ?,\; C_p = ?'
    idea: 'Oblicz liczbę moli soli w $250\ \text{cm}^3$, pomnóż przez masę molową hydratu ($249{,}5\ \text{g/mol}$), a $C_p$ oblicz z masy molowej soli bezwodnej ($159{,}5\ \text{g/mol}$) i gęstości w $\text{g/dm}^3$.'
    steps:
      - eq: 'n_{\text{CuSO}_4} = C_m \cdot V = 0{,}40\ \text{mol/dm}^3 \cdot 0{,}250\ \text{dm}^3 = 0{,}10\ \text{mol}'
        op: 'Obliczamy masę odważanego hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ ($M = 249{,}5\ \text{g/mol}$)'
      - eq: 'm_{\text{hydratu}} = 0{,}10\ \text{mol} \cdot 249{,}5\ \text{g/mol} = 24{,}95\ \text{g}'
        op: 'Przeliczamy gęstość na $\text{g/dm}^3$ i obliczamy $C_p$ względem bezwodnego $\text{CuSO}_4$ ($159{,}5\ \text{g/mol}$)'
        why: 'W roztworze substancją rozpuszczoną jest bezwodny $\text{CuSO}_4$, dlatego we wzorze na $C_p$ wstawiasz $M_{\text{CuSO}_4} = 159{,}5\ \text{g/mol}$.'
      - eq: 'C_p = \frac{C_m \cdot M_{\text{CuSO}_4}}{d} \cdot 100\% = \frac{0{,}40\ \text{mol/dm}^3 \cdot 159{,}5\ \text{g/mol}}{1060\ \text{g/dm}^3} \cdot 100\% = 6{,}02\% \approx 6{,}0\%'
    final: 'm_{\text{CuSO}_4 \cdot 5\text{H}_2\text{O}} = 24{,}95\ \text{g}, \quad C_p \approx 6{,}0\%'
```

## Sprawdzian podsumowujący klasę I LO (8 pytań)

```quiz
title: 'Sprawdzian klasy I – atom, wiązania, stechiometria, gazy i roztwory'
questions:
  - question: 'Który zapis przedstawia poprawną skróconą konfigurację elektronową kationu żelaza(III) $\text{Fe}^{3+}$ ($Z = 26$) oraz liczbę jego niesparowanych elektronów?'
    options:
      - text: '$[\text{Ar}]\,4s^2\,3d^3$, $3$ niesparowane elektrony'
        feedback: 'Błąd kolejności jonizacji: w pierwiastkach bloku $d$ najpierw odrywasz elektrony z podpowłoki $4s$, a dopiero potem z $3d$.'
      - text: '$[\text{Ar}]\,3d^5$, $5$ niesparowanych elektronów'
        correct: true
      - text: '$[\text{Ar}]\,4s^1\,3d^4$, $5$ niesparowanych elektronów'
        feedback: 'Oba elektrony $4s$ muszą opuścić atom przed usunięciem elektronu z podpowłoki $3d$.'
      - text: '$[\text{Ar}]\,3d^5$, $1$ niesparowany elektron'
        feedback: 'Zgodnie z regułą Hunda $5$ elektronów zajmuje osobno wszystkie $5$ orbitali podpowłoki $3d$ o równoległych spinach.'
    explanation: 'Obojętny atom $\text{Fe}$ ma konfigurację $[\text{Ar}]\,4s^2\,3d^6$. Tworząc $\text{Fe}^{3+}$, oddaje $2$ elektrony z $4s$ i $1$ z $3d$, dając $[\text{Ar}]\,3d^5$ (półzapełniona podpowłoka, $5$ niesparowanych elektronów).'
  - question: 'Który szereg poprawnie porządkuje atomy pierwiastków według **rosnącego promienia atomowego**?'
    options:
      - text: '$\text{K} < \text{Na} < \text{Mg} < \text{Al}$'
        feedback: 'To kolejność malejącego, a nie rosnącego promienia atomowego.'
      - text: '$\text{Al} < \text{Mg} < \text{Na} < \text{K}$'
        correct: true
      - text: '$\text{Na} < \text{Mg} < \text{Al} < \text{K}$'
        feedback: 'W 3. okresie ze wzrostem $Z$ rośnie ładunek jądra przy tej samej liczbie powłok, więc promień maleje od $\text{Na}$ do $\text{Al}$.'
      - text: '$\text{Mg} < \text{Al} < \text{Na} < \text{K}$'
        feedback: 'Glin ($Z = 13$) przyciąga powłokę walencyjną silniej niż magnez ($Z = 12$), więc ma mniejszy promień.'
    explanation: 'Promień atomowy maleje w okresie w prawo ($\text{Na} > \text{Mg} > \text{Al}$) i rośnie w grupie w dół ($\text{K} > \text{Na}$, bo potas ma 4 powłoki zamiast 3). Stąd rosnąco: $\text{Al} < \text{Mg} < \text{Na} < \text{K}$.'
  - question: 'Jądro izotopu $^{238}_{92}\text{U}$ uległo kolejno **jednemu rozpadowi $\alpha$** oraz **dwóm rozpadom $\beta^-$**. Jakie jądro powstało w wyniku tego ciągu przemian?'
    options:
      - text: '$^{234}_{90}\text{Th}$'
        feedback: 'To wynik samego rozpadu $\alpha$, bez uwzględnienia dwóch kolejnych rozpadów $\beta^-$.'
      - text: '$^{234}_{92}\text{U}$'
        correct: true
      - text: '$^{234}_{88}\text{Ra}$'
        feedback: 'Rozpad $\beta^-$ zwiększa liczbę atomową $Z$ o $1$, a nie zmniejsza.'
      - text: '$^{236}_{92}\text{U}$'
        feedback: 'Rozpad $\alpha$ zmniejsza liczbę masową $A$ o $4$ ($238 - 4 = 234$), a rozpady $\beta^-$ nie zmieniają $A$.'
    explanation: 'Po rozpadzie $\alpha$: $Z = 92 - 2 = 90$, $A = 238 - 4 = 234$. Po dwóch rozpadach $\beta^-$: $Z = 90 + 2 = 92$, $A = 234$. Powstaje lżejszy izotop tego samego pierwiastka: $^{234}_{92}\text{U}$.'
  - question: 'Który zestaw poprawnie opisuje cząsteczkę tlenku węgla(IV) ($\text{O}=\text{C}=\text{O}$)?'
    options:
      - text: 'hybrydyzacja atomu $\text{C}$: $sp^2$, kształt kątowy, $2\sigma$ i $2\pi$'
        feedback: 'Atom węgla w $\text{CO}_2$ nie ma wolnych par elektronowych – tworzy tylko $2$ wiązania $\sigma$, więc ma hybrydyzację $sp$.'
      - text: 'hybrydyzacja atomu $\text{C}$: $sp$, kształt liniowy, $2\sigma$ i $2\pi$'
        correct: true
      - text: 'hybrydyzacja atomu $\text{C}$: $sp$, kształt liniowy, $4\sigma$ i $0\pi$'
        feedback: 'Każde z dwóch wiązań podwójnych zawiera jedno wiązanie $\sigma$ i jedno wiązanie $\pi$.'
      - text: 'hybrydyzacja atomu $\text{C}$: $sp^3$, kształt liniowy, $2\sigma$ i $2\pi$'
        feedback: 'Hybrydyzacji $sp^3$ odpowiada układ tetraedryczny, a nie liniowy.'
    explanation: 'Atom węgla w $\text{CO}_2$ ma liczbę przestrzenną $2$ ($2$ wiązania $\sigma$, $0$ wolnych par) $\implies$ hybrydyzacja $sp$, kształt liniowy ($180^\circ$) oraz $2$ wiązania $\sigma$ i $2$ wiązania $\pi$.'
  - question: 'Pewna krystaliczna substancja ma temperaturę topnienia $1710\,^\circ\text{C}$, jest bardzo twarda, nierozpuszczalna w wodzie i nie przewodzi prądu ani w stanie stałym, ani po stopieniu. Jaki rodzaj kryształu tworzy?'
    options:
      - text: 'Kryształ jonowy'
        feedback: 'Kryształ jonowy przewodzi prąd elektryczny po stopieniu (ruchliwe jony).'
      - text: 'Kryształ molekularny'
        feedback: 'Kryształy molekularne mają niskie temperatury topnienia i są miękkie.'
      - text: 'Kryształ kowalencyjny (atomowy)'
        correct: true
      - text: 'Kryształ metaliczny'
        feedback: 'Metale bardzo dobrze przewodzą prąd elektryczny już w stanie stałym.'
    explanation: 'Opisane cechy (bardzo wysoka $T_t$, twardość, brak przewodnictwa nawet w stanie stopionym) są typowe dla kryształu kowalencyjnego, np. kwarcu $\text{SiO}_2$.'
  - question: 'W reakcji $2\,\text{SO}_2 + \text{O}_2 \longrightarrow 2\,\text{SO}_3$ użyto $6{,}0\ \text{moli}$ $\text{SO}_2$ i $4{,}0\ \text{moli}$ $\text{O}_2$, a reakcja zaszła z wydajnością $80\%$. Ile moli $\text{SO}_3$ otrzymano?'
    options:
      - text: '$4{,}8\ \text{mola}$'
        correct: true
      - text: '$6{,}4\ \text{mola}$'
        feedback: 'Policzono z tlenu, który jest w nadmiarze ($4{,}0/1 > 6{,}0/2$).'
      - text: '$6{,}0\ \text{mola}$'
        feedback: 'To ilość teoretyczna (dla $100\%$ wydajności) – nie uwzględniono $W = 80\%$.'
      - text: '$3{,}2\ \text{mola}$'
        feedback: 'Z $6{,}0\ \text{moli}$ $\text{SO}_2$ powstaje teoretycznie $6{,}0\ \text{moli}$ $\text{SO}_3$ (stosunek $2:2 = 1:1$).'
    explanation: 'Porównanie $n/\nu$: $\text{SO}_2$ daje $6{,}0/2 = 3{,}0$, a $\text{O}_2$ daje $4{,}0/1 = 4{,}0 \implies \text{SO}_2$ w niedomiarze. Teoretycznie powstaje $6{,}0\ \text{moli}$ $\text{SO}_3$, a przy $W = 80\%$ dokładnie $6{,}0 \cdot 0{,}80 = 4{,}8\ \text{mola}$.'
  - question: 'Ile wynosi masa molowa gazu, którego gęstość w temperaturze $27\,^\circ\text{C}$ ($300\ \text{K}$) i pod ciśnieniem $831\ \text{hPa}$ wynosi $1{,}00\ \text{g/dm}^3$? ($R = 83{,}1\ \frac{\text{hPa}\cdot\text{dm}^3}{\text{mol}\cdot\text{K}}$)'
    options:
      - text: '$22{,}4\ \text{g/mol}$'
        feedback: 'Podane warunki nie są warunkami normalnymi – musisz użyć równania Clapeyrona $M = \frac{\rho R T}{p}$.'
      - text: '$30{,}0\ \text{g/mol}$'
        correct: true
      - text: '$2{,}70\ \text{g/mol}$'
        feedback: 'Wstawiono $27\,^\circ\text{C}$ zamiast $300\ \text{K}$!'
      - text: '$60{,}0\ \text{g/mol}$'
        feedback: 'Sprawdź rachunek: $\frac{1{,}00 \cdot 83{,}1 \cdot 300}{831} = 30{,}0$.'
    explanation: 'Ze wzoru $M = \frac{\rho R T}{p} = \frac{1{,}00 \cdot 83{,}1 \cdot 300}{831} = 30{,}0\ \text{g/mol}$ (np. etan $\text{C}_2\text{H}_6$ lub tlenek azotu(II) $\text{NO}$).'
  - question: 'Która z poniższych czynności prowadzi do otrzymania roztworu o **niższym** stężeniu molowym niż zamierzone podczas sporządzania $250\ \text{cm}^3$ roztworu $\text{CuSO}_4$ z hydratu?'
    options:
      - text: 'Odważenie obliczonej masy soli bezwodnej zamiast masy hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$.'
        correct: true
      - text: 'Uzupełnienie kolby miarowej wodą poniżej kreski miarowej.'
        feedback: 'Mniejsza objętość roztworu przy tej samej liczbie moli soli daje stężenie **wyższe**, a nie niższe.'
      - text: 'Wpisanie do obliczeń masy molowej hydratu, gdy w rzeczywistości użyto soli bezwodnej.'
        feedback: 'Wtedy odważono za dużo bezwodnego $\text{CuSO}_4$, więc stężenie wyszłoby **zbyt wysokie**.'
      - text: 'Częściowe odparowanie wody z otwartej kolby przed oznaczeniem.'
        feedback: 'Ubytek rozpuszczalnika zatęża roztwór, czyli zwiększa jego stężenie.'
    explanation: 'Hydrat zawiera wodę krystalizacyjną ($M = 249{,}5 > 159{,}5\ \text{g/mol}$). Odważenie mniejszej masy (jak dla soli bezwodnej) wprowadza do kolby mniej moli $\text{CuSO}_4$, co obniża stężenie molowe.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - **Budowa atomu i jądra**: pamiętaj o promocji ($\text{Cr}$, $\text{Cu}$), odrywaniu elektronów najpierw z $4s$ w kationach bloku $d$, regule Hunda oraz bilansie $Z$ i $A$ w rozpadach $\alpha$ i $\beta^-$.
  - **Wiązania i kryształy**: wolne pary atomu centralnego wchodzą w hybrydyzację (liczbę przestrzenną), wiązania wielokrotne rozkładaj na $\sigma$ i $\pi$, a właściwości kryształów wiąż z typem oddziaływań w sieci.
  - **Stechiometria i gazy**: każdą reakcję opieraj na substracie w niedomiarze ($\min \frac{n_i}{\nu_i}$), wydajności etapów mnożysz, a poza warunkami normalnymi przechodzisz na $pV = nRT$ z temperaturą w kelwinach.
  - **Roztwory**: w $C_p \leftrightarrow C_m$ zawsze przeliczaj gęstość na $\text{g/dm}^3$, w hydratach oddzielaj sól bezwodną od wody krystalizacyjnej, a roztwory molowe sporządzaj w kolbie miarowej.
```
