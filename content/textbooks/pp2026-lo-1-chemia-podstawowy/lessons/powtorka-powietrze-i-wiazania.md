---
title: "Powtórka: powietrze, wiązania kowalencyjne i chemia środowiska"
requirements: ["II.1", "II.3", "III.1", "III.2", "III.4", "IV.2", "VI.1", "VII.3", "VII.4", "VII.9", "VII.11", "XXII.2", "XXII.3"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz całą wiedzę z rozdziału – od składu powietrza i konfiguracji powłokowych przez wiązania kowalencyjne i dipol wody po gazy, kwaśne opady i pyły PM,'
  - 'przećwiczysz najważniejsze pułapki egzaminacyjne i sprawdzianowe w zadaniach przekrojowych,'
  - 'ocenisz swoją gotowość do sprawdzianu z całego rozdziału.'
keywords: [powtórka, powietrze, konfiguracja elektronowa, wiązanie kowalencyjne, wzór elektronowy, dipol, gazy, kwaśne opady, zakwaszanie oceanów, pyły zawieszone]
---

## Jedna historia w trzech skalach

W całym rozdziale o powietrzu bez przerwy przeskakiwaliśmy między trzema poziomami opisu chemii:
1. **Poziom submikroskopowy** – powłoki elektronowe, oktet gazów szlachetnych, uwspólniane i wolne pary elektronowe, kątowy kształt dipola wody kontra liniowy $\text{CO}_2$.
2. **Poziom symboliczny** – zapisy $\text{K}^2\text{L}^6$, wzory kropkowe i kreskowe, ładunki $\delta^+$ i $\delta^-$, równania otrzymywania gazów oraz pierwszego etapu dysocjacji kwasów.
3. **Poziom makroskopowy** – to, co widzisz w probówce i za oknem: dlaczego azot chroni żywność, dlaczego $\text{H}_2$ „szczeka”, jak $\text{CO}_2$ gasi płomień i zakwasza oceany oraz dlaczego pył $\text{PM}_{2{,}5}$ szkodzi sercu i płucom.

Zanim podejdziesz do sprawdzianu, zbierzmy cały dział na jednej przejrzystej mapie. Taki przegląd pozwala utrwalić kluczowe wzory i równania, wyłapać najczęstsze pułapki i spokojnie przejść do kolejnego rozdziału o związkach jonowych oraz stechiometrii.

```recap
title: 'Szybki powrót do lekcji z tego rozdziału'
prompt: 'Jeśli podczas powtórki któryś temat wymaga głębszego odświeżenia, przejdź bezpośrednio do właściwej lekcji.'
tabs:
  - label: 'Powietrze i konfiguracje powłokowe'
    text: 'Skład suchego powietrza, źródła naturalne i antropogeniczne, powłoki $\text{K, L, M}$ oraz odczyt liczby elektronów walencyjnych z numeru grupy.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/sklad-powietrza-i-konfiguracje
    linkLabel: 'Wróć do lekcji o składzie powietrza'
  - label: 'Wiązanie kowalencyjne i wzory Lewisa'
    text: 'Dublet i oktet gazów szlachetnych, uwspólnianie par elektronowych, krotność wiązań oraz wolne pary elektronowe w sześciu cząsteczkach.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: 'Wróć do lekcji o wiązaniu kowalencyjnym'
  - label: 'Elektroujemność i dipol wody'
    text: 'Skala Paulinga ($\Delta E$), polaryzacja wiązań oraz kształt kątowy dipola $\text{H}_2\text{O}$ w porównaniu z liniowym, niepolarnym $\text{CO}_2$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/elektroujemnosc-polaryzacja-i-dipol
    linkLabel: 'Wróć do lekcji o dipolu wody'
  - label: 'Kwaśne opady i pyły zawieszone'
    text: 'Równania powstawania i dysocjacji $\text{H}_2\text{CO}_3$ oraz $\text{H}_2\text{SO}_3$, zakwaszanie oceanów, a także frakcje pyłów $\text{PM}_{10}$ i $\text{PM}_{2{,}5}$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/kwasne-opady-i-zakwaszanie-oceanow
    linkLabel: 'Wróć do lekcji o kwaśnych opadach'
```

## Część 1: Skład powietrza, powłoki i elektrony walencyjne

- **Suche powietrze:** główne składniki to $\text{N}_2$ ($\approx 78\%$), $\text{O}_2$ ($\approx 21\%$), $\text{Ar}$ ($\approx 0{,}93\%$) i $\text{CO}_2$ ($\approx 0{,}04\%$). Towarzyszą im zmienna para wodna $\text{H}_2\text{O}_{(\text{g})}$ oraz gazy śladowe i zanieczyszczenia ($\text{He, Ne, Kr, Xe, CH}_4, \text{H}_2, \text{O}_3, \text{SO}_2, \text{NO}_x$).
- **Numer okresu** = liczba zajętych powłok elektronowych ($\text{K, L, M}$).
- **Liczba elektronów walencyjnych:** w grupach 1 i 2 jest równa numerowi grupy ($1, 2$), a w grupach 13–17 wynosi numer grupy minus $10$ ($3$–$7$). W grupie 18 wynosi $8$ (z wyjątkiem helu $\text{He}$, który ma $2$ elektrony).

**Konfiguracje wszystkich 8 pierwiastków powietrza w jednym wierszu pamięci:**
$\text{H}: \text{K}^1$ | $\text{He}: \text{K}^2$ | $\text{C}: \text{K}^2\text{L}^4$ | $\text{N}: \text{K}^2\text{L}^5$ | $\text{O}: \text{K}^2\text{L}^6$ | $\text{Ne}: \text{K}^2\text{L}^8$ | $\text{S}: \text{K}^2\text{L}^8\text{M}^6$ | $\text{Ar}: \text{K}^2\text{L}^8\text{M}^8$.

```scene
model: chemia/powloki-elektronowe
title: 'Przypomnij i sprawdź: powietrze i powłoki elektronowe'
caption: 'Najpierw odpowiedz w myślach albo w zeszycie, dopiero potem przejdź do następnego kroku. Model powłokowy: okręgi to powłoki K, L, M, niebieskie kulki to elektrony; rozmiary są umowne.'
height: 470
params: { widok: powietrze, probka: 100 }
controls:
  - id: pierwiastek
    label: Pierwiastek
    type: choice
    value: H
    options: [{ value: H, label: H }, { value: He, label: He }, { value: C, label: C }, { value: N, label: N }, { value: O, label: O }, { value: Ne, label: Ne }, { value: S, label: S }, { value: Ar, label: Ar }]
  - { id: walencyjne, label: Elektrony walencyjne, type: toggle, value: false }
steps:
  - title: 'Przypomnij: sto drobin powietrza'
    text: 'Na rysunku 100 drobin suchego powietrza. Najpierw powiedz, ile spodziewasz się cząsteczek $\text{N}_2$ i $\text{O}_2$ – a potem sprawdź na słupkach pod próbką.'
    state: { widok: powietrze, probka: 100 }
  - title: 'Sprawdź: tlen'
    text: 'Pytanie: jaką konfigurację powłokową ma atom tlenu ($Z = 8$) i ilu elektronów brakuje mu do oktetu? Odpowiedz, zanim przejdziesz dalej.'
    state: { widok: powietrze, probka: 100 }
  - title: 'Odpowiedź: tlen'
    text: 'Tlen: $\text{K}^2\text{L}^6$. Leży w grupie 16, więc ma $16 - 10 = 6$ elektronów walencyjnych; do oktetu brakuje mu $2$.'
    state: { widok: atom, pierwiastek: O, walencyjne: true }
  - title: 'Sprawdź: węgiel'
    text: 'Pytanie: w którym okresie leży węgiel ($Z = 6$) i ile ma elektronów walencyjnych? Jak to odczytać z konfiguracji?'
    state: { widok: atom, pierwiastek: O, walencyjne: true }
  - title: 'Odpowiedź: węgiel'
    text: 'Węgiel: $\text{K}^2\text{L}^4$ – dwie powłoki, więc 2. okres; na ostatniej powłoce $4$ elektrony walencyjne (grupa 14: $14 - 10 = 4$).'
    state: { widok: atom, pierwiastek: C, walencyjne: true }
  - title: Twoja kolej
    text: 'Wybieraj pierwiastki powietrza pod sceną albo w układzie okresowym. Przy każdym najpierw powiedz konfigurację na głos, dopiero potem spójrz na model. Siarkę sprawdź po rozwiązaniu mini-testu.'
    state: { widok: atom, pierwiastek: H, walencyjne: false }
parts:
  - id: jadro
    name: Jądro atomowe
    text: 'Liczba w jądrze to jego ładunek, równy liczbie atomowej $Z$ i liczbie elektronów w obojętnym atomie.'
  - id: powloka-k
    name: Powłoka K
    text: 'Pierwsza powłoka – mieści najwyżej $2$ elektrony.'
  - id: powloka-l
    name: Powłoka L
    text: 'Druga powłoka – mieści najwyżej $8$ elektronów.'
  - id: walencyjne
    name: Elektrony walencyjne
    text: 'Elektrony ostatniej powłoki – to one biorą udział w tworzeniu wiązań.'
  - id: konfiguracja
    name: Zapis konfiguracji
    text: 'Litery powłok z liczbą elektronów w indeksie górnym, np. $\text{K}^2\text{L}^5$.'
  - id: uklad-okresowy
    name: Wycinek układu okresowego
    text: 'Okresy 1–3 i grupy 1, 2, 13–18. Numer okresu = liczba powłok, numer grupy podpowiada liczbę elektronów walencyjnych.'
```

```flashcards
title: Fiszki powtórkowe – pojęcia kluczowe całego działu
cards:
  - { front: 'Dlaczego gazy szlachetne (He, Ne, Ar) mają bardzo niską reaktywność?', back: 'Mają trwałą, całkowicie zapełnioną powłokę walencyjną: dublet (He: K²) lub oktet (Ne: K²L⁸, Ar: K²L⁸M⁸).' }
  - { front: 'Co to jest wiązanie kowalencyjne?', back: 'Wiązanie między atomami niemetali powstające przez uwspólnienie jednej (pojedyncze), dwóch (podwójne) lub trzech (potrójne) par elektronowych.' }
  - { front: 'Czym różni się polaryzacja wiązania od polarności całej cząsteczki?', back: 'Polaryzacja wiązania zależy wyłącznie od ΔE w skali Paulinga. Polarność całej cząsteczki zależy zarówno od polaryzacji wiązań, jak i od jej kształtu (symetrii).' }
  - { front: 'Dlaczego H₂O jest dipolem, a CO₂ nie jest?', back: 'H₂O ma spolaryzowane wiązania O–H (ΔE = 1,2) i kształt kątowy (~104,5° przez 2 wolne pary na O), więc przesunięcia ładunku się sumują. CO₂ ma kształt liniowy (180°), więc dwa równe ciągnięcia ku tlenom znoszą się.' }
  - { front: 'Jakie pH ma naturalny deszcz, a jakie kwaśny opad?', back: 'Naturalny deszcz ma pH ≈ 5,6 (rozpuszczony naturalny CO₂ → H₂CO₃). Kwaśny opad ma pH < 5,6 (głównie przez SO₂ i NOₓ).' }
  - { front: 'Co oznaczają zapisy PM10 i PM2,5?', back: 'Pyły zawieszone o średnicy aerodynamicznej odpowiednio ≤ 10 μm (oskrzela) oraz ≤ 2,5 μm (pęcherzyki płucne i krwiobieg).' }
```

## Część 2: Sześć cząsteczek w jednej tabeli – wiązania, wolne pary i polarność

Spójrz na tabelę łączącą lekcję 2 i lekcję 3 – dokładnie taki przekrój pojawia się najczęściej na sprawdzianach!

| Cząsteczka | Wiązania (liczba i krotność) | Wolne pary (szczegóły / razem) | $\Delta E$ wiązania | Kształt i polarność cząsteczki |
| :--- | :--- | :--- | :---: | :--- |
| $\text{H}_2$ | $1$ pojedyncze ($\text{H}-\text{H}$) | brak / **$0$** | $0{,}0$ | liniowa, **niepolarna** |
| $\text{O}_2$ | $1$ podwójne ($\text{O}=\text{O}$) | po $2$ na każdym $\text{O}$ / **$4$** | $0{,}0$ | liniowa, **niepolarna** |
| $\text{N}_2$ | $1$ potrójne ($\text{N}\equiv\text{N}$) | po $1$ na każdym $\text{N}$ / **$2$** | $0{,}0$ | liniowa, **niepolarna** |
| $\text{CH}_4$ | $4$ pojedyncze ($\text{C}-\text{H}$) | brak / **$0$** | $0{,}3$ | symetryczna (tetraedr), **niepolarna** |
| $\text{CO}_2$ | $2$ podwójne ($\text{C}=\text{O}$) | po $2$ na każdym $\text{O}$, $0$ na $\text{C}$ / **$4$** | $0{,}9$ | liniowa ($180^\circ$), **niepolarna** |
| $\text{H}_2\text{O}$ | $2$ pojedyncze ($\text{O}-\text{H}$) | $2$ na $\text{O}$, $0$ na $\text{H}$ / **$2$** | $1{,}2$ | kątowa ($104{,}5^\circ$), **dipol (polarna)** |

```match
title: Połącz cząsteczkę lub gaz z jego unikalną wizytówką
pairs:
  - { left: '$\text{N}_2$', right: 'wiązanie potrójne i po 1 wolnej parze na atom; $78\%$ powietrza' }
  - { left: '$\text{H}_2\text{O}$', right: '2 wiązania pojedyncze, 2 wolne pary na O, silny dipol kątowy' }
  - { left: '$\text{CO}_2$', right: '2 wiązania podwójne, niepolarna mimo $\Delta E = 0{,}9$, powoduje mętnienie wody wapiennej' }
  - { left: '$\text{H}_2$', right: '1 wiązanie pojedyncze, $14{,}5\times$ lżejszy od powietrza, „szczeknięcie” z łuczywkiem' }
  - { left: '$\text{O}_2$', right: '1 wiązanie podwójne, niepalny ale zapala żarzące się łuczywko' }
  - { left: '$\text{CH}_4$', right: '4 wiązania pojedyncze, 0 wolnych par, gaz cieplarniany' }
```

## Część 3: Wszystkie obowiązkowe równania rozdziału w jednym miejscu

Przed sprawdzianem upewnij się, że potrafisz zapisać z pamięci – z poprawnymi współczynnikami – wszystkie **9 kluczowych równań** tego rozdziału. Pamiętaj, że **katalizator** (substancja przyspieszająca reakcję, która sama się nie zużywa, jak $\text{MnO}_2$) zapisujemy zawsze nad strzałką, a w pierwszym etapie dysocjacji kwasu odłącza się dokładnie jeden kation $\text{H}^+$.

```scene
model: chemia/gazy-powietrza-lab
title: 'Przypomnij i sprawdź: otrzymywanie gazów'
caption: 'Najpierw odpowiedz, potem przejdź dalej – w krokach z pytaniem równanie jest ukryte. Model doświadczenia z pracowni (okulary, rękawice, praca pod nadzorem); liczba drobin i tempo są umowne.'
height: 470
params: { etap: zbieranie, masy: false }
controls:
  - id: gaz
    label: Gaz
    type: choice
    value: H2
    options: [{ value: H2, label: 'wodór H₂' }, { value: O2, label: 'tlen O₂' }, { value: CO2, label: 'dwutlenek węgla CO₂' }]
  - id: zbieranie
    label: Sposób zbierania
    type: choice
    value: nad-woda
    options: [{ value: dnem-do-gory, label: dnem do góry }, { value: dnem-do-dolu, label: dnem do dołu }, { value: nad-woda, label: nad wodą }]
steps:
  - title: 'Sprawdź: wodór z cynku'
    text: 'Na dnie granulki cynku, lejkiem wpływa kwas solny. Zapisz w zeszycie równanie tej reakcji, a potem kliknij w scenie **Zbieraj gaz**.'
    state: { gaz: H2, zbieranie: nad-woda, gotowe: false, opisy: false, masy: false }
  - title: 'Odpowiedź: wodór'
    text: '$\text{Zn} + 2\text{ HCl} \to \text{ZnCl}_2 + \text{H}_2\uparrow$. Wodór prawie nie rozpuszcza się w wodzie, więc można go zbierać nad wodą.'
    state: { gaz: H2, zbieranie: nad-woda, gotowe: true, opisy: true, masy: false }
  - title: 'Sprawdź: tlen i czarny proszek'
    text: 'Na dnie leży szczypta czarnego $\text{MnO}_2$, a lejkiem wpływa roztwór $\text{H}_2\text{O}_2$. Jaką rolę pełni $\text{MnO}_2$ i jak zapiszesz równanie?'
    state: { gaz: O2, zbieranie: nad-woda, gotowe: false, opisy: false, masy: false }
  - title: 'Odpowiedź: tlen'
    text: '$2\text{ H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{ H}_2\text{O} + \text{O}_2\uparrow$. $\text{MnO}_2$ to **katalizator**: przyspiesza rozkład, ale się nie zużywa – po reakcji nadal leży na dnie, dlatego zapisujemy go nad strzałką.'
    state: { gaz: O2, zbieranie: nad-woda, gotowe: true, opisy: true, masy: false }
  - title: 'Sprawdź: CO₂ nad wodą?'
    text: 'Czy dwutlenek węgla z marmuru i kwasu solnego warto zbierać nad wodą? Przewiduj, a potem kliknij **Zbieraj gaz**.'
    state: { gaz: CO2, zbieranie: nad-woda, gotowe: false, opisy: false, masy: false }
  - title: 'Odpowiedź: CO₂'
    text: 'Część $\text{CO}_2$ rozpuszcza się w wodzie, więc zbierzesz go mniej. Równanie: $\text{CaCO}_3 + 2\text{ HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow$.'
    state: { gaz: CO2, zbieranie: nad-woda, gotowe: true, opisy: true, masy: false }
parts:
  - id: naczynie
    name: Probówka reakcyjna
    text: 'Ciało stałe na dnie (Zn, $\text{MnO}_2$ albo $\text{CaCO}_3$) i ciecz wlewana lejkiem (kwas solny albo roztwór $\text{H}_2\text{O}_2$).'
  - id: rurka
    name: Rurka odprowadzająca
    text: 'Prowadzi gaz z naczynia reakcyjnego pod odwróconą probówkę w wannie.'
  - id: wanna
    name: Zbieranie nad wodą
    text: 'Probówka wypełniona wodą stoi wylotem w dół w wannie. Gaz wypiera z niej wodę – tak zbiera się gazy, które słabo rozpuszczają się w wodzie.'
  - id: probowka
    name: Probówka z gazem
    text: 'Gaz zbiera się pod dnem odwróconej probówki, a woda ustępuje w dół.'
  - id: rownanie
    name: Równanie reakcji
    text: 'Widoczne w krokach z odpowiedzią. Katalizator zapisujemy nad strzałką.'
```

**Otrzymywanie trzech gazów w laboratorium:**

1. Wodór (zbierany dnem do góry, $2\ \text{u} < 29\ \text{u}$):

   $$
   \text{Zn} + 2\text{ HCl} \to \text{ZnCl}_2 + \text{H}_2\uparrow
   $$

2. Tlen (zbierany dnem do dołu lub nad wodą, $32\ \text{u} > 29\ \text{u}$):

   $$
   2\text{ H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{ H}_2\text{O} + \text{O}_2\uparrow
   $$

3. Dwutlenek węgla (zbierany dnem do dołu, $44\ \text{u} > 29\ \text{u}$):

   $$
   \text{CaCO}_3 + 2\text{ HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow
   $$

```scene
model: chemia/kwasne-opady-i-ocean
title: 'Przypomnij i sprawdź: od siarki do kwaśnego deszczu'
caption: 'Najpierw odpowiedz, potem przejdź dalej – w krokach z pytaniem równania są ukryte. Model drobinowy kropli i umowna skala emisji; liczby pH wynikają z modelu z lekcji o kwaśnych opadach.'
height: 470
params: { widok: kropla, tlenek: SO2 }
controls:
  - id: widok
    label: Widok
    type: choice
    value: kropla
    options: [{ value: kropla, label: kropla pod lupą }, { value: deszcz, label: deszcz i emisja }]
  - { id: so2, label: 'Emisja SO₂ (elektrownia)', type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - { id: odsiarczanie, label: Odsiarczanie spalin, type: toggle, value: false }
steps:
  - title: 'Sprawdź: siarka w kropli'
    text: 'Spalanie węgla z domieszką siarki daje $\text{SO}_2$. Zapisz trzy równania: powstawanie $\text{SO}_2$ z pierwiastków, jego reakcję z wodą i pierwszy etap dysocjacji powstałego kwasu. Potem kliknij **Rozpuść w kropli**.'
    state: { widok: kropla, tlenek: SO2, faza: start, opisy: false }
  - title: 'Odpowiedź: trzy równania'
    text: '$\text{S} + \text{O}_2 \to \text{SO}_2$, potem $\text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3$ i $\text{H}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HSO}_3^-$. W pierwszym etapie odchodzi tylko jeden kation $\text{H}^+$.'
    state: { widok: kropla, tlenek: SO2, faza: jony, opisy: true }
  - title: 'Sprawdź: emisja a pH'
    text: 'Bez $\text{SO}_2$ pH-metr pokazuje $5{,}6$. Co się stanie z pH, gdy elektrownia zacznie spalać zasiarczony węgiel – wzrośnie czy spadnie? Przewiduj, zanim przejdziesz dalej.'
    state: { widok: deszcz, so2: 0, odsiarczanie: false }
  - title: 'Odpowiedź: pH spada'
    text: 'Przy emisji $40\%$ pH deszczu spada w modelu do ok. $4{,}0$ – to kwaśny opad. Kationów $\text{H}^+$ jest ok. 40 razy więcej niż w czystym deszczu.'
    state: { widok: deszcz, so2: 40, odsiarczanie: false }
  - title: 'Sprawdź: co pomogło Europie?'
    text: 'Od 1990 roku emisja $\text{SO}_2$ w Europie spadła o ponad $80\%$, a lasy zaczęły się odradzać. Dzięki jakim rozwiązaniom technicznym?'
    state: { widok: deszcz, so2: 40, odsiarczanie: false }
  - title: 'Odpowiedź: odsiarczanie i czystsze paliwa'
    text: 'Instalacje **odsiarczania spalin** w elektrowniach, paliwa niskosiarkowe i katalizatory samochodowe. Przy tej samej pracy elektrowni pH deszczu w modelu rośnie z ok. $4{,}0$ do ok. $4{,}6$.'
    state: { widok: deszcz, so2: 40, odsiarczanie: true }
parts:
  - id: kropla
    name: Kropla deszczu
    text: 'Woda w kropli rozpuszcza tlenki z powietrza.'
  - id: kwas
    name: Kwas siarkowy(IV)
    text: '$\text{H}_2\text{SO}_3$ – powstaje z $\text{SO}_2$ i wody, w wodzie odłącza kation $\text{H}^+$.'
  - id: rownania
    name: Równania
    text: 'Widoczne w krokach z odpowiedzią.'
  - id: elektrownia
    name: Elektrownia
    text: 'Źródło $\text{SO}_2$. Odsiarczanie spalin zatrzymuje większość tego gazu.'
  - id: ph-deszczu
    name: pH deszczówki
    text: 'Przerywana linia $5{,}6$ oddziela naturalny deszcz od kwaśnego opadu.'
```

**Chemia kwaśnych opadów i zakwaszania oceanów:**

4. Otrzymywanie $\text{CO}_2$ z pierwiastków:

   $$
   \text{C} + \text{O}_2 \to \text{CO}_2
   $$

5. Otrzymywanie $\text{SO}_2$ z pierwiastków:

   $$
   \text{S} + \text{O}_2 \to \text{SO}_2
   $$

6. Reakcja $\text{CO}_2$ z wodą:

   $$
   \text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3
   $$

7. Reakcja $\text{SO}_2$ z wodą:

   $$
   \text{SO}_2 + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{SO}_3
   $$

8. Pierwszy etap dysocjacji kwasu węglowego:

   $$
   \text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HCO}_3^-
   $$

9. Pierwszy etap dysocjacji kwasu siarkowego(IV):

   $$
   \text{H}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HSO}_3^-
   $$

```order
task: Ułóż gazy w kolejności od NAJLŻEJSZEGO do NAJCIĘŻSZEGO (w tych samych warunkach ciśnienia i temperatury).
items:
  - Wodór H₂ (masa cząsteczkowa 2 u – zbierany dnem do góry)
  - Azot N₂ (masa cząsteczkowa 28 u – główny składnik powietrza)
  - Powietrze (średnia umowna masa cząsteczkowa ok. 29 u)
  - Tlen O₂ (masa cząsteczkowa 32 u – zbierany dnem do dołu lub nad wodą)
  - Dwutlenek węgla CO₂ (masa cząsteczkowa 44 u – zbierany dnem do dołu)
```

## Część 4: Trzy typowe pułapki sprawdzianowe

```reveal
title: 'Pułapka 1: Trzy gazy i jedna zapałka'
prompt: 'Masz trzy nieopisane probówki z gazami $\text{H}_2$, $\text{O}_2$ i $\text{CO}_2$. Probówka 1 stoi dnem do góry, a probówki 2 i 3 dnem do dołu. Zbliżenie płonącego łuczywka do probówki 1 wywołuje krótkie „szczeknięcie”. Włożenie żarzącego się łuczywka do probówki 2 rozpala je jasnym płomieniem, a płonące łuczywko w probówce 3 gaśnie. Przypisz gazy do probówek i podaj jedną dodatkową próbę potwierdzającą zawartość probówki 3.'
hint: 'Zwróć uwagę na położenie probówki 1 oraz na różnicę między gazem palnym a gazem podtrzymującym spalanie.'
answer: 'Probówka 1 to **wodór ($\text{H}_2$)** (lżejszy od powietrza, palny – „szczeknięcie”). Probówka 2 to **tlen ($\text{O}_2$)** (nieco cięższy od powietrza, niepalny, podtrzymuje spalanie – zapala żarzące się łuczywko). Probówka 3 to **dwutlenek węgla ($\text{CO}_2$)** (cięższy od powietrza, niepalny i nie podtrzymuje spalania). Dodatkową próbą potwierdzającą $\text{CO}_2$ jest przepuszczenie gazu przez klarowną **wodę wapienną ($\text{Ca(OH)}_2$)**, która mętnieje na biało.'
```

```reveal
title: 'Pułapka 2: Liczenie wolnych par w CO₂ i H₂O'
prompt: 'Ktoś napisał na sprawdzianie: „Cząsteczka $\text{CO}_2$ ma 0 wolnych par elektronowych, więc jest liniowa”. Oceń poprawność tego zdania – co jest w nim prawdą, a gdzie kryje się błąd merytoryczny?'
hint: 'Rozróżnij wolne pary na centralnym atomie węgla od wolnych par w CAŁEJ cząsteczce.'
answer: 'Zdanie zawiera **poważną nieścisłość**! To centralny **atom węgla** w $\text{CO}_2$ ma $0$ wolnych par elektronowych (i rzeczywiście dlatego cząsteczka jest liniowa). Natomiast **cała cząsteczka $\text{CO}_2$** ma aż **$4$ wolne pary elektronowe** – po $2$ na każdym z dwóch atomów tlenu!'
```

```reveal
title: 'Pułapka 3: Zakwaszanie oceanów i skala pH'
prompt: 'W zadaniu pojawia się zdanie: „Ponieważ pH oceanów wynosi obecnie około 8,1, zakwaszanie oceanów jest mitem – woda morska nie jest przecież kwaśna”. Jak obalisz to zdanie, używając dwóch argumentów chemicznych?'
hint: 'Odwołaj się do znaczenia słowa „zakwaszanie”, logarytmicznego charakteru skali pH oraz losu jonów węglanowych $\text{CO}_3^{2-}$.'
answer: 'Po pierwsze, **zakwaszanie** oznacza spadek pH (wzrost stężenia jonów $\text{H}^+$), a nie osiągnięcie $\text{pH} < 7$ – spadek z $8{,}2$ do $8{,}1$ w logarytmicznej skali pH oznacza aż ok. **26–30% więcej jonów $\text{H}^+$** w wodzie. Po drugie, te dodatkowe jony $\text{H}^+$ pochodzące z dysocjacji $\text{H}_2\text{CO}_3$ reagują z jonami węglanowymi ($\text{CO}_3^{2-}$), co już przy obecnym pH wyraźnie utrudnia koralowcom i mięczakom budowanie szkieletów z $\text{CaCO}_3$.'
```

## Mini-test powtórkowy

```quiz
title: Mini-test powtórkowy przed sprawdzianem
questions:
  - question: 'Który pierwiastek powietrza ma konfigurację powłokową $\text{K}^2\text{L}^8\text{M}^6$ i ile ma elektronów walencyjnych?'
    options:
      - text: 'siarka ($\text{S}$), $6$ elektronów walencyjnych'
        correct: true
      - text: 'tlen ($\text{O}$), $6$ elektronów walencyjnych'
        feedback: 'Tlen leży w 2. okresie, więc ma tylko dwie powłoki ($\text{K}^2\text{L}^6$), a tu widzimy trzy powłoki ($\text{K, L, M}$).'
      - text: 'argon ($\text{Ar}$), $8$ elektronów walencyjnych'
        feedback: 'Argon ma konfigurację $\text{K}^2\text{L}^8\text{M}^8$, czyli $18$ elektronów, a nie $16$.'
  - question: 'Wskaż zestaw cząsteczek, w którym KAŻDA cząsteczka ma wiązania kowalencyjne spolaryzowane ($\Delta E > 0{,}4$).'
    options:
      - text: '$\text{H}_2\text{O}$ i $\text{CO}_2$'
        correct: true
      - text: '$\text{H}_2\text{O}$ i $\text{CH}_4$'
        feedback: 'W metanie ($\text{CH}_4$) różnica elektroujemności wynosi zaledwie $\Delta E = 2{,}5 - 2{,}2 = 0{,}3$ (wiązania praktycznie niespolaryzowane).'
      - text: '$\text{CO}_2$ i $\text{O}_2$'
        feedback: 'W $\text{O}_2$ oba atomy są identyczne, więc $\Delta E = 0$ (wiązanie niespolaryzowane).'
  - question: 'Który gaz z listy jest niepalny, nie podtrzymuje spalania i jest ok. 1,5 razy cięższy od powietrza?'
    options:
      - text: '$\text{CO}_2$'
        correct: true
      - text: '$\text{O}_2$'
        feedback: 'Tlen podtrzymuje spalanie i jest tylko ok. $1{,}1$ raza cięższy od powietrza.'
      - text: '$\text{H}_2$'
        feedback: 'Wodór jest palny i ok. $14{,}5$ razy lżejszy od powietrza.'
  - question: 'Które równanie poprawnie przedstawia pierwszy etap dysocjacji kwasu węglowego?'
    options:
      - text: '$\text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + \text{HCO}_3^-$'
        correct: true
      - text: '$\text{H}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} 2\text{ H}^+ + \text{CO}_3^{2-}$'
        feedback: 'To zapis sumaryczny obu etapów; pierwszy etap odłącza jeden jon $\text{H}^+$, pozostawiając $\text{HCO}_3^-$.'
      - text: '$\text{CO}_2 + \text{H}_2\text{O} \to \text{H}^+ + \text{HCO}_3^-$'
        feedback: 'W pierwszym etapie dysocjacji substratem jest cząsteczka kwasu $\text{H}_2\text{CO}_3$.'
  - question: 'Wskaż poprawne porównanie pyłów PM10 i PM2,5.'
    options:
      - text: 'Wszystkie cząstki $\text{PM}_{2{,}5}$ należą również do frakcji $\text{PM}_{10}$, ale ze względu na mniejszy rozmiar ($\le 2{,}5\ \mu\text{m}$) mogą przenikać z pęcherzyków płucnych do krwiobiegu.'
        correct: true
      - text: 'Pyły $\text{PM}_{10}$ są cztery razy mniejsze od $\text{PM}_{2{,}5}$, dlatego łatwiej trafiają do krwi.'
        feedback: 'Odwrotnie! $10\ \mu\text{m}$ jest czterokrotnie większe niż $2{,}5\ \mu\text{m}$.'
      - text: 'Pyły $\text{PM}_{2{,}5}$ pochodzą wyłącznie ze źródeł naturalnych, a $\text{PM}_{10}$ wyłącznie od człowieka.'
        feedback: 'Obie frakcje mogą mieć źródła zarówno naturalne, jak i antropogeniczne (przy czym zimą w miastach dominuje niska emisja antropogeniczna).'
  - question: 'Ile łącznie wolnych par elektronowych znajduje się w jednej cząsteczce $\text{N}_2$ i jednej cząsteczce $\text{O}_2$?'
    options:
      - text: 'w $\text{N}_2$: $2$ wolne pary; w $\text{O}_2$: $4$ wolne pary'
        correct: true
      - text: 'w $\text{N}_2$: $1$ wolna para; w $\text{O}_2$: $2$ wolne pary'
        feedback: 'Pamiętaj, że cząsteczki są dwuatomowe! Po $1$ wolnej parze na każdym atomie $\text{N}$ daje razem $2$, a po $2$ na każdym atomie $\text{O}$ daje razem $4$.'
      - text: 'w $\text{N}_2$: $3$ wolne pary; w $\text{O}_2$: $2$ wolne pary'
        feedback: 'Pomylono liczbę wiązań (wspólnych par) z liczbą wolnych par!'
```

## Podsumowanie – lista kontrolna przed sprawdzianem

Sprawdź, czy przed rozwiązaniem sprawdzianu potrafisz pewnie wykonać każdy punkt z listy:

- Znam skład suchego powietrza ($\text{N}_2, \text{O}_2, \text{Ar}, \text{CO}_2$), rolę pary wodnej oraz pochodzenie składników śladowych i zanieczyszczeń.
- Zapisuję z pamięci konfiguracje powłokowe $\text{H, He, C, N, O, Ne, S, Ar}$ i odczytuję liczbę elektronów walencyjnych w grupach 1, 2 i 13–17.
- Wyjaśniam małą reaktywność gazów szlachetnych oraz rysuję wzory elektronowe kropkowe i kreskowe $\text{H}_2, \text{N}_2, \text{O}_2, \text{H}_2\text{O}, \text{CO}_2, \text{CH}_4$ z krotnością wiązań i wolnymi parami.
- Oceniam polaryzację wiązań z $\Delta E$ w skali Paulinga oraz wyjaśniam, dlaczego $\text{H}_2\text{O}$ jest dipolem, a $\text{CO}_2$ nie.
- Zapisuję równania otrzymywania $\text{H}_2, \text{O}_2, \text{CO}_2$, dobieram metodę ich zbierania i rozpoznaję je w doświadczeniu.
- Zapisuję równania powstawania $\text{CO}_2$ i $\text{SO}_2$ z pierwiastków, ich reakcje z wodą oraz pierwsze etapy dysocjacji kwasów, a także wyjaśniam kwaśne opady i zakwaszanie oceanów.
- Rozróżniam pyły naturalne od antropogenicznych, wyjaśniam zapisy $\text{PM}_{10}$ i $\text{PM}_{2{,}5}$ i proponuję konkretne sposoby ograniczania emisji pyłów.
