---
title: 'Powtórka i sprawdzian klasy II: kinetyka, równowaga, pH, nieorganiczna, redoks i ogniwa'
requirements: ["IV.3", "IV.5", "IV.7", "IV.8", "VI.4", "VI.6", "VI.8", "VII.4", "VII.8", "VII.10", "VIII.5", "VIII.6", "IX.2", "IX.4", "IX.5.a"]
minutes: 55
status: recenzja
goals:
  - rozpoznasz bez podpowiedzi w nagłówku właściwy model chemiczny z całego programu klasy II (kinetyka i równowaga, roztwory wodne i pH, systematyka nieorganiczna, bilans redoks oraz elektrochemia),
  - ominiesz siedem najczęstszych pułapek maturalnych klasy II, które najczęściej kosztują utratę punktów na sprawdzianach i egzaminie,
  - rozwiążesz cztery przekrojowe zadania otwarte w standardzie CKE ($K_c$ i reguła przekory, prawo Ostwalda i pH po zmieszaniu, bilans redoks ze stechiometrią oraz projektowanie ogniwa z obliczeniem SEM i zmian masy elektrod),
  - zweryfikujesz swoją gotowość w ośmiopytaniowym sprawdzianie przekrojowym obejmującym wszystkie pięć działów klasy II.
keywords:
  - powtórka klasy II
  - sprawdzian chemia rozszerzona
  - stała równowagi Kc
  - prawo rozcieńczeń Ostwalda
  - obliczanie pH
  - hydroliza soli
  - hydroksokompleksy
  - bilans elektronowo-jonowy
  - ogniwo galwaniczne i SEM
  - korozja elektrochemiczna
---

## Zanim rozwiążesz sprawdzian: połącz pięć działów klasy II w jeden spójny obraz

Na klasówce z jednego rozdziału od razu wiesz, czy masz układać tabelkę ICE, stosować prawo Ostwalda, czy pisać równania połówkowe. Na sprawdzianie rocznym i na maturze rozszerzonej CKE jedno polecenie potrafi połączyć **dwa lub trzy działy naraz**: najpierw bilansujesz reakcję redoks, potem przewidujesz jej kierunek z tablicy potencjałów $E^\circ$, a na końcu oceniasz odczyn powstałego roztworu albo masę osadu amfoterycznego.

Ta lekcja powtórkowa porządkuje cały materiał klasy II (działy IV, VI, VII, VIII i IX). Najpierw znajdziesz mapę ratunkową podstaw, potem **mapę 7 najczęstszych pułapek klasy II**, cztery rozbudowane zadania maturalne z pełnymi rozwiązaniami krok po kroku, a na koniec ośmiopytaniowy sprawdzian przekrojowy.

```recap
title: Mapa ratunkowa – fundamenty matematyczne i chemiczne do powtórki
prompt: Jeśli w zadaniach klasy II pojawiają się potknięcia na logarytmach pH, równaniach kwadratowych albo podstawach dysocjacji i ogniw, sięgnij po szybką powtórkę.
tabs:
  - label: Logarytm dziesiętny (skala pH)
    text: '$\text{pH} = -\log[\text{H}_3\text{O}^+]$ oraz $[\text{H}_3\text{O}^+] = 10^{-\text{pH}}$. Zapamiętaj: zmiana $\text{pH}$ o $1$ jednostkę oznacza $10$-krotną zmianę stężenia jonów $\text{H}_3\text{O}^+$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/logarytm
    linkLabel: Wróć do logarytmów (matematyka LO kl. I)
  - label: Równania kwadratowe (Kc i Ostwald)
    text: 'Gdy warunek uproszczenia prawa Ostwalda ($c_0 / K_a \ge 400$) nie zachodzi albo gdy w $K_c$ nie można spierwiastkować obu stron, rozwiązujesz równanie kwadratowe i wybierasz pierwiastek fizyczny ($0 < \alpha < 1$, $x > 0$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych (matematyka LO kl. I)
  - label: Podstawy dysocjacji
    text: 'Mocne kwasy i zasady dysocjują praktycznie w $100\%$; słabe elektrolity tworzą stan równowagi opisywany stałą $K_a$ lub $K_b$.'
    link: /lekcja/pp2025-sp-8-chemia/dysocjacja-kwasow-i-zasad
    linkLabel: Wróć do dysocjacji kwasów i zasad (klasa VIII)
  - label: Ogniwo galwaniczne (podstawy)
    text: 'Anoda $(-)$: utlenianie (niższy $E^\circ$); katoda $(+)$: redukcja (wyższy $E^\circ$). Elektrony płyną przewodem, jony płyną przez klucz.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-ogniwo-volty
    linkLabel: Wróć do ogniwa Volty i Daniella (klasa I)
```

## Mapa 7 najczęstszych pułapek klasy II (i jak je ominąć)

Przejrzyj poniższą tabelę jak przedstartową listę kontrolną pilota – każda z tych siedmiu pułapek pojawia się regularnie w arkuszach maturalnych CKE.

| Nr | Dział | Najczęstsza pułapka | Jak postępować poprawnie? |
|---|---|---|---|
| **1** | Kinetyka (IV.3, IV.5) | „Katalizator przesuwa równowagę w prawo i zwiększa wydajność reakcji” albo „rząd reakcji odczytuję zawsze ze współczynników równania stechiometrycznego”. | Katalizator obniża energię aktywacji $E_a$ **równo w obie strony**, więc przyspiesza osiągnięcie równowagi, ale **NIE zmienia $K_c$ ani wydajności**! Rząd reakcji wyznaczasz wyłącznie **z danych doświadczalnych** lub podanego równania kinetycznego. |
| **2** | Równowaga (IV.7, IV.8) | Wpisywanie ciał stałych do wyrażenia na $K_c$ oraz przekonanie, że wzrost stężenia substratu zwiększa wartość $K_c$. | Do $K_c$ wpisujemy tylko gazy i substancje rozpuszczone (pomijamy fazy stałe i czyste ciecze). **Stała $K_c$ zależy WYŁĄCZNIE od temperatury!** Zmiana stężenia lub ciśnienia przesuwa równowagę, ale nie zmienia $K_c$. |
| **3** | Ostwald i pH (VI.4) | Automatyczne użycie wzoru uproszczonego $K_a = \alpha^2 c_0$ bez sprawdzenia warunku $\alpha \le 5\%$ (czyli $c_0/K_a \ge 400$). | Zawsze zacznij od testu $c_0/K_a \ge 400$! Jeśli iloraz jest mniejszy niż $400$, **musisz** rozwiązać pełne równanie $K_a = \frac{\alpha^2 c_0}{1 - \alpha}$ (równanie kwadratowe). |
| **4** | Hydroliza i odczyn po reakcji (VI.6, VI.8) | Twierdzenie, że po zmieszaniu stechiometrycznych ilości kwasu i zasady roztwór ma zawsze $\text{pH} = 7$. | $\text{pH} = 7$ uzyskasz tylko dla **mocnego** kwasu z **mocną** zasadą! Sól słabego kwasu i mocnej zasady (np. $\text{CH}_3\text{COONa}$, $\text{Na}_2\text{CO}_3$) daje $\text{pH} > 7$ (hydroliza anionowa), a sól mocnego kwasu i słabej zasady (np. $\text{NH}_4\text{Cl}$, $\text{AlCl}_3$) daje $\text{pH} < 7$ (hydroliza kationowa). |
| **5** | Tlenki, wodorotlenki, kwasy (VII.4, VII.8, VII.10) | Dowodzenie amfoteryczności $\text{Al}(\text{OH})_3$ lub $\text{ZnO}$ tylko jedną reakcją (albo zapominanie o pasywacji i kwasach utleniających). | Dowód amfoteryczności wymaga **dwóch** prób: roztwarzania w mocnym kwasie **i** w nadmiarze mocnej zasady (tworzenie $[\text{Al}(\text{OH})_4]^-$ lub $[\text{Zn}(\text{OH})_4]^{2-}$). Pamiętaj też, że $\text{SiO}_2$ jest kwasowy mimo braku reakcji z wodą, a $\text{Cu}$ nie reaguje z $\text{HCl}$, lecz reaguje z $\text{HNO}_3$ (bez wydzielania $\text{H}_2$!). |
| **6** | Bilans redoks i $E^\circ$ (VIII.5, VIII.6) | Gubienie indeksu $2$ w $\text{Cr}_2\text{O}_7^{2-} \to 2\text{Cr}^{3+}$ ($6e^-$, nie $3e^-$!) oraz mnożenie $E^\circ$ przez współczynniki stechiometryczne. | W metodzie elektronowo-jonowej najpierw wyrównaj liczbę atomów pierwiastka redoks, a na końcu **zawsze** sprawdź bilans ładunku i tlenu. Potencjałów standardowych **$E^\circ$ NIGDY nie mnożymy** przez współczynniki! |
| **7** | Ogniwa i korozja (IX.2, IX.4, IX.5.a) | Twierdzenie, że elektrony płyną przez klucz elektrolityczny, oraz mylenie skutków zarysowania powłoki cynkowej i cynowej. | Elektrony płyną wyłącznie przewodem od anody $(-)$ do katody $(+)$; przez klucz wędrują **tylko jony** (aniony do anody, kationy do katody). Zarysowana powłoka **cynkowa** (anodowa, $E^\circ < E^\circ_{\text{Fe}}$) **chroni** stal, a zarysowana **cynowa** (katodowa, $E^\circ > E^\circ_{\text{Fe}}$) **przyspiesza** rdzewienie! |

## Przypomnij sobie w obrazie

Dwie pułapki z tabeli – amfoteryczność (5) i zarysowane powłoki (7) – najłatwiej zapamiętać jako obraz. W każdej scenie najpierw przypomnij sobie, co widzisz, potem odpowiedz na pytanie, a dopiero w następnym kroku sprawdź.

```scene
model: chemia/amfoterycznosc-hydroksokompleksy
title: 'Przypomnij sobie: osad w nadmiarze zasady'
caption: 'Do roztworu soli metalu dolewamy zasadę sodową; suwak pod rysunkiem – mol OH⁻ na mol kationu. W krokach z pytaniem wykres kończy się w bieżącym punkcie.'
height: 520
markers: false
params: { tryb: nadmiar, metal: al, oh: 3, zagadka: true }
controls:
  - id: metal
    label: Kation w roztworze
    type: choice
    options: [{ value: al, label: 'Al³⁺' }, { value: mg, label: 'Mg²⁺' }]
  - { id: oh, label: 'Dodany NaOH (mol OH⁻ na 1 mol kationu)', type: slider, min: 0, max: 5, step: 0.25, value: 3 }
steps:
  - title: 'Przypomnij: maksimum osadu'
    text: 'Do roztworu $\text{AlCl}_3$ dodano $3$ mole $\text{OH}^-$ na mol $\text{Al}^{3+}$. Cały glin jest teraz w białym, galaretowatym osadzie $\text{Al}(\text{OH})_3$.'
    state: { metal: al, oh: 3, zagadka: true }
  - title: 'Sprawdź: jeszcze jeden mol OH⁻'
    text: 'Co stanie się z osadem po dodaniu kolejnego mola $\text{OH}^-$ na mol glinu? Odpowiedz, zanim przejdziesz dalej.'
    state: { metal: al, oh: 3, zagadka: true }
  - title: 'Odpowiedź: osad znika'
    text: 'Osad roztwarza się: $\text{Al}(\text{OH})_3 + \text{OH}^- \to [\text{Al}(\text{OH})_4]^-$. To druga z dwóch prób, które dowodzą amfoteryczności.'
    state: { metal: al, oh: 4, zagadka: false }
  - title: 'Sprawdź: osad Mg(OH)₂'
    text: 'Teraz roztwór $\text{MgCl}_2$ i $2$ mole $\text{OH}^-$ na mol $\text{Mg}^{2+}$. Czy ten osad zniknie w nadmiarze zasady?'
    state: { metal: mg, oh: 2, zagadka: true }
  - title: 'Odpowiedź: osad zostaje'
    text: 'Nie – wykres zostaje na $100\%$, bo $\text{Mg}(\text{OH})_2$ nie tworzy hydroksokompleksu. To wodorotlenek wyłącznie zasadowy.'
    state: { metal: mg, oh: 5, zagadka: false }
parts:
  - id: probowka
    name: Probówka
    text: 'Roztwór soli metalu z dodaną zasadą sodową i powstającym osadem.'
  - id: wykres
    name: Wykres ilości osadu
    text: 'Jaka część metalu jest w osadzie przy danej liczbie moli $\text{OH}^-$ na mol kationu.'
  - id: lancuch
    name: Kation, wodorotlenek, hydroksokompleks
    text: 'Drobiny, które mogą być w probówce; pełnym kolorem te, które są w niej teraz.'
```

```scene
model: chemia/korozja-powloki
title: 'Przypomnij sobie: rysa w powłoce'
caption: 'Przekrój zarysowanej blachy z kroplą wody. W kroku z pytaniem podpisy anody i katody pojawią się dopiero po kliknięciu „Uruchom”.'
height: 540
markers: false
params: { powloka: zn, srodowisko: obojetne, etap: 1 }
steps:
  - title: 'Przypomnij: blacha ocynkowana'
    text: 'Na zarysowanej blasze ocynkowanej anodą jest cynk ($-0{,}76\ \text{V}$): to on przechodzi do kropli, a żelazo w rysie jest katodą i nie rdzewieje.'
    state: { powloka: zn, etap: 1, zagadka: false }
  - title: 'Sprawdź: blacha ocynowana'
    text: 'Teraz powłoka z cyny ($-0{,}14\ \text{V}$). Który metal będzie anodą i co stanie się ze stalą w rysie? Odpowiedz, a potem kliknij „Uruchom”.'
    state: { powloka: sn, etap: 0, zagadka: true }
  - title: 'Odpowiedź: rdzewieje żelazo'
    text: 'Anodą jest żelazo, bo ma niższy potencjał niż cyna – wżer w rysie pogłębia się szybciej niż na gołej stali. Powłoka katodowa chroni tylko wtedy, gdy jest szczelna.'
    state: { powloka: sn, etap: 1, zagadka: false }
parts:
  - id: potencjaly
    name: Potencjały standardowe
    text: 'Anodą jest metal o niższym $E^\circ$.'
  - id: kropla
    name: Kropla elektrolitu
    text: 'Z anody przechodzą do kropli kationy metalu, na katodzie redukuje się tlen.'
  - id: blacha
    name: Blacha z powłoką
    text: 'Stal z powłoką i rysą; strzałki w metalu – droga elektronów od anody do katody.'
  - id: rownania
    name: Równania i wniosek
    text: 'Równanie utleniania na anodzie i redukcji tlenu na katodzie.'
```

## Cztery rozbudowane zadania maturalne (krok po kroku)

### Zadanie 1 (Dział IV): stała równowagi Kc, tabelka ICE i reguła przekory

```derivation
title: 'Zadanie maturalne 1 – Równowaga syntezy jodowodoru i analiza czynników'
intro: 'Do pustego reaktora o pojemności $V = 2{,}0\text{ dm}^3$ wprowadzono $1{,}00\text{ mol}\ \text{H}_{2(g)}$ i $1{,}00\text{ mol}\ \text{I}_{2(g)}$. W stałej temperaturze $T$ ustalił się stan równowagi reakcji egzoenergetycznej ($\Delta H < 0$): $\text{H}_{2(g)} + \text{I}_{2(g)} \rightleftharpoons 2\text{HI}_{(g)}$, dla której $K_c = 64$. Oblicz stężenia równowagowe wszystkich gazów, stopień przereagowania wodoru oraz oceń wpływ: (1) izotermicznego zmniejszenia objętości reaktora, (2) ogrzania układu i (3) dodania katalizatora na wydajność tej reakcji.'
parts:
  - label: 'a) Stężenia równowagowe i stopień przereagowania wodoru'
    idea: 'Przelicz początkowe liczby moli na stężenia molowe ($c_0 = n_0/V$), ułóż tabelkę ICE z niewiadomą $x$ i spierwiastkuj obie strony wyrażenia na $K_c$.'
    steps:
      - eq: 'c_0(\text{H}_2) = c_0(\text{I}_2) = \frac{1{,}00\text{ mol}}{2{,}0\text{ dm}^3} = 0{,}50\ \frac{\text{mol}}{\text{dm}^3}, \qquad c_0(\text{HI}) = 0'
        op: 'Obliczamy stężenia początkowe'
      - eq: '[\text{H}_2] = 0{,}50 - x, \qquad [\text{I}_2] = 0{,}50 - x, \qquad [\text{HI}] = 2x'
        op: 'Zapisujemy stężenia równowagowe z tabelki ICE ($0 < x < 0{,}50$)'
      - eq: 'K_c = \frac{[\text{HI}]^2}{[\text{H}_2][\text{I}_2]} = \frac{(2x)^2}{(0{,}50 - x)^2} = 64'
        op: 'Podstawiamy wyrażenia do stałej równowagi'
      - eq: '\frac{2x}{0{,}50 - x} = \sqrt{64} = 8'
        op: 'Pierwiastkujemy obie strony (wyrażenia są dodatnie)'
        why: 'Dzięki równym stężeniom początkowym substratów unikamy równania kwadratowego – oba człony są pełnymi kwadratami!'
      - eq: '2x = 4{,}0 - 8x \implies 10x = 4{,}0 \implies x = 0{,}40\ \frac{\text{mol}}{\text{dm}^3}'
        op: 'Wyznaczamy ubytek stężenia $x$'
      - eq: '[\text{H}_2] = [\text{I}_2] = 0{,}10\ \frac{\text{mol}}{\text{dm}^3}, \qquad [\text{HI}] = 0{,}80\ \frac{\text{mol}}{\text{dm}^3}'
        op: 'Obliczamy wszystkie stężenia równowagowe (kontrola: $0{,}80^2 / (0{,}10 \cdot 0{,}10) = 64$)'
      - eq: '\alpha_{\text{H}_2} = \frac{x}{c_0(\text{H}_2)} \cdot 100\% = \frac{0{,}40}{0{,}50} \cdot 100\% = 80\%'
        op: 'Obliczamy stopień przereagowania wodoru'
    final: '[\text{H}_2] = [\text{I}_2] = 0{,}10\ \frac{\text{mol}}{\text{dm}^3}, \quad [\text{HI}] = 0{,}80\ \frac{\text{mol}}{\text{dm}^3}, \quad \alpha = 80\%'
  - label: 'b) Wpływ ciśnienia, temperatury i katalizatora (reguła przekory)'
    steps:
      - eq: '\Delta n_{\text{gaz}} = 2 - (1 + 1) = 0 \implies \text{zmiana ciśnienia/objętości nie zmienia wydajności}'
        op: '(1) Liczba moli gazów po obu stronach jest jednakowa'
      - eq: '\Delta H < 0 \implies \text{wzrost } T \text{ przesuwa równowagę w lewo (maleje } K_c \text{ i wydajność)}'
        op: '(2) Reakcja jest egzoenergetyczna, więc podgrzanie faworyzuje reakcję odwrotną (endoenergetyczną)'
      - eq: '\text{Katalizator obniża } E_a \text{ w obie strony} \implies \text{brak wpływu na } K_c \text{ i wydajność}'
        op: '(3) Katalizator jedynie skraca czas dochodzenia do stanu równowagi'
    final: '(1)\text{ bez zmian}, \quad (2)\text{ spadek wydajności}, \quad (3)\text{ bez zmian}'
```

### Zadanie 2 (Dział VI): Prawo rozcieńczeń Ostwalda, pH po zmieszaniu i hydroliza soli

```derivation
title: 'Zadanie maturalne 2 – Słaby kwas octowy, mieszanie mocnych elektrolitów i hydroliza'
intro: 'W temperaturze $25\,^\circ\text{C}$ ($K_w = 10^{-14}$): a) Oblicz stopień dysocjacji i $\text{pH}$ wodnego roztworu kwasu octowego $\text{CH}_3\text{COOH}$ o stężeniu $c_0 = 0{,}020\ \text{mol/dm}^3$ ($K_a = 1{,}8 \cdot 10^{-5}$). b) Oblicz $\text{pH}$ roztworu otrzymanego przez zmieszanie $200\text{ cm}^3$ roztworu $\text{HCl}$ o stężeniu $0{,}20\ \text{mol/dm}^3$ z $300\text{ cm}^3$ roztworu $\text{NaOH}$ o stężeniu $0{,}15\ \text{mol/dm}^3$ (załóż addytywność objętości). c) Podaj odczyn roztworu powstałego po stechiometrycznym zobojętnieniu $\text{CH}_3\text{COOH}$ roztworem $\text{NaOH}$ i uzasadnij go równaniem jonowym.'
parts:
  - label: 'a) Prawo Ostwalda dla CH₃COOH'
    idea: 'Zacznij od sprawdzenia warunku $c_0/K_a \ge 400$; jeśli jest spełniony, użyj uproszczonego wzoru $\alpha = \sqrt{K_a/c_0}$.'
    steps:
      - eq: '\frac{c_0}{K_a} = \frac{0{,}020}{1{,}8 \cdot 10^{-5}} \approx 1111 \ge 400'
        op: 'Warunek uproszczenia prawa Ostwalda jest spełniony'
      - eq: '\alpha = \sqrt{\frac{K_a}{c_0}} = \sqrt{\frac{1{,}8 \cdot 10^{-5}}{2{,}0 \cdot 10^{-2}}} = \sqrt{9{,}0 \cdot 10^{-4}} = 3{,}0 \cdot 10^{-2} = 3{,}0\%'
        op: 'Obliczamy stopień dysocjacji ($\alpha = 3{,}0\% \le 5\%$ – uproszczenie poprawne!)'
      - eq: '[\text{H}_3\text{O}^+] = \alpha \cdot c_0 = 3{,}0 \cdot 10^{-2} \cdot 0{,}020\ \frac{\text{mol}}{\text{dm}^3} = 6{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3}'
        op: 'Wyznaczamy stężenie jonów oksoniowych'
      - eq: '\text{pH} = -\log(6{,}0 \cdot 10^{-4}) = 4 - \log 6{,}0 \approx 4 - 0{,}78 = 3{,}22'
        op: 'Obliczamy pH roztworu'
    final: '\alpha = 3{,}0\%, \qquad \text{pH} \approx 3{,}22'
  - label: 'b) pH po zmieszaniu HCl z NaOH'
    idea: 'Porównaj liczby moli jonów $\text{H}^+$ i $\text{OH}^-$, wyznacz nadmiar jednego z nich, podziel przez łączną objętość mieszaniny i policz pH.'
    steps:
      - eq: 'n_{\text{H}^+} = 0{,}200\text{ dm}^3 \cdot 0{,}20\ \frac{\text{mol}}{\text{dm}^3} = 0{,}040\text{ mol}'
        op: 'Liczba moli jonów $\text{H}^+$ z kwasu solnego'
      - eq: 'n_{\text{OH}^-} = 0{,}300\text{ dm}^3 \cdot 0{,}15\ \frac{\text{mol}}{\text{dm}^3} = 0{,}045\text{ mol}'
        op: 'Liczba moli jonów $\text{OH}^-$ z zasady sodowej'
      - eq: 'n_{\text{OH}^-\text{ (nadmiar)}} = 0{,}045\text{ mol} - 0{,}040\text{ mol} = 0{,}005\text{ mol}'
        op: 'Zasada jest w nadmiarze ($0{,}040\text{ mol}$ zobojętniło kwas)'
      - eq: 'V_{\text{całk}} = 0{,}200\text{ dm}^3 + 0{,}300\text{ dm}^3 = 0{,}500\text{ dm}^3'
        op: 'Obliczamy łączną objętość roztworu po zmieszaniu'
      - eq: '[\text{OH}^-] = \frac{0{,}005\text{ mol}}{0{,}500\text{ dm}^3} = 0{,}010\ \frac{\text{mol}}{\text{dm}^3} = 10^{-2}\ \frac{\text{mol}}{\text{dm}^3}'
        op: 'Obliczamy stężenie nadmiarowych jonów $\text{OH}^-$'
      - eq: '\text{pOH} = -\log(10^{-2}) = 2{,}0 \implies \text{pH} = 14{,}0 - 2{,}0 = 12{,}0'
        op: 'Wyznaczamy pH z iloczynu jonowego wody ($\text{pH} + \text{pOH} = 14$)'
    final: '\text{pH} = 12{,}0'
  - label: 'c) Odczyn roztworu po stechiometrycznym zobojętnieniu CH₃COOH przez NaOH'
    steps:
      - eq: '\text{CH}_3\text{COO}^- + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COOH} + \text{OH}^-'
        op: 'Powstały octan sodu $\text{CH}_3\text{COONa}$ ulega hydrolizie anionowej (zgodnie z teorią Brønsteda anion $\text{CH}_3\text{COO}^-$ jest zasadą sprzężoną ze słabym kwasem i odbiera proton od wody)'
    final: '\text{odczyn zasadowy } (\text{pH} > 7)'
```

### Zadanie 3 (Dział VIII): Bilans elektronowo-jonowy i obliczenie stechiometryczne

```reveal
title: 'Zadanie maturalne 3 – Miareczkowanie jonów Fe²⁺ dichromianem(VI) potasu'
prompt: 'Zakwaszony roztwór siarczanu(VI) żelaza(II) zmiareczkowano roztworem dichromianu(VI) potasu $\text{K}_2\text{Cr}_2\text{O}_7$ o stężeniu $0{,}020\ \text{mol/dm}^3$, zużywając dokładnie $25{,}0\text{ cm}^3$ tego roztworu. a) Zbilansuj metodą elektronowo-jonową równanie zachodzącej reakcji redoks ($\text{Cr}_2\text{O}_7^{2-} + \text{Fe}^{2+} + \text{H}^+ \to \text{Cr}^{3+} + \text{Fe}^{3+} + \text{H}_2\text{O}$). b) Oblicz masę $\text{FeSO}_4$ ($M = 152\ \text{g/mol}$) zawartego w analizowanej próbce. c) Wyjaśnij, czy reakcja przebiegnie samorzutnie, jeśli $E^\circ(\text{Cr}_2\text{O}_7^{2-}, \text{H}^+/\text{Cr}^{3+}) = +1{,}33\text{ V}$ i $E^\circ(\text{Fe}^{3+}/\text{Fe}^{2+}) = +0{,}77\text{ V}$.'
hint: 'Pamiętaj o $6$ elektronach na $1\text{ mol}\ \text{Cr}_2\text{O}_7^{2-}$ (dwa atomy chromu!). Stosunek molowy $\text{Cr}_2\text{O}_7^{2-} : \text{Fe}^{2+}$ wynosi $1 : 6$.'
parts:
  - label: 'a) Bilans elektronowo-jonowy'
    steps:
      - eq: '\text{Utlenianie: } \text{Fe}^{2+} \longrightarrow \text{Fe}^{3+} + e^- \qquad |\cdot 6'
        op: 'Żelazo oddaje $1e^-$'
      - eq: '\text{Redukcja: } \text{Cr}_2\text{O}_7^{2-} + 6e^- + 14\text{H}^+ \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O} \qquad |\cdot 1'
        op: 'Dwa atomy chromu pobierają razem $6e^-$'
      - eq: '\text{Cr}_2\text{O}_7^{2-} + 6\text{Fe}^{2+} + 14\text{H}^+ \longrightarrow 2\text{Cr}^{3+} + 6\text{Fe}^{3+} + 7\text{H}_2\text{O}'
        op: 'Kontrola ładunku: $-2 + 12 + 14 = +24$ po lewej oraz $+6 + 18 = +24$ po prawej'
    final: '\text{Cr}_2\text{O}_7^{2-} + 6\text{Fe}^{2+} + 14\text{H}^+ \longrightarrow 2\text{Cr}^{3+} + 6\text{Fe}^{3+} + 7\text{H}_2\text{O}'
  - label: 'b) Stechiometria analizy próbki FeSO₄'
    steps:
      - eq: 'n_{\text{Cr}_2\text{O}_7^{2-}} = 0{,}0250\text{ dm}^3 \cdot 0{,}020\ \frac{\text{mol}}{\text{dm}^3} = 5{,}0 \cdot 10^{-4}\text{ mol}'
        op: 'Liczba moli zużytych jonów dichromianowych(VI)'
      - eq: 'n_{\text{FeSO}_4} = n_{\text{Fe}^{2+}} = 6 \cdot 5{,}0 \cdot 10^{-4}\text{ mol} = 3{,}0 \cdot 10^{-3}\text{ mol}'
        op: 'Ze stechiometrii $1 : 6$ wyznaczamy liczbę moli $\text{FeSO}_4$'
      - eq: 'm_{\text{FeSO}_4} = 3{,}0 \cdot 10^{-3}\text{ mol} \cdot 152\ \frac{\text{g}}{\text{mol}} = 0{,}456\text{ g}'
        op: 'Przeliczamy mole na masę'
    final: 'm_{\text{FeSO}_4} = 0{,}456\text{ g}'
  - label: 'c) Ocena samorzutności z E°'
    steps:
      - eq: '\Delta E^\circ = E^\circ_{\text{utl}} - E^\circ_{\text{red}} = 1{,}33\text{ V} - 0{,}77\text{ V} = +0{,}56\text{ V} > 0'
        op: 'Dodatnia wartość $\Delta E^\circ$ potwierdza samorzutny przebieg reakcji w warunkach standardowych'
    final: '\Delta E^\circ = +0{,}56\text{ V} > 0 \quad (\text{reakcja samorzutna})'
```

### Zadanie 4 (Dział IX): Projektowanie ogniwa Ni–Ag, SEM i bilans masy elektrod

```reveal
title: 'Zadanie maturalne 4 – Ogniwo niklowo-srebrowe: schemat IUPAC, SEM i zmiany masy'
prompt: 'Zbudowano ogniwo galwaniczne z półogniw $\text{Ni}^{2+}/\text{Ni}$ ($E^\circ = -0{,}25\text{ V}$, $M_{\text{Ni}} = 58{,}7\ \text{g/mol}$) oraz $\text{Ag}^+/\text{Ag}$ ($E^\circ = +0{,}80\text{ V}$, $M_{\text{Ag}} = 107{,}9\ \text{g/mol}$), połączonych kluczem z $\text{KNO}_3$. a) Zapisz schemat ogniwa w konwencji IUPAC, równania elektrodowe i oblicz $\text{SEM}^\circ$. b) Po pewnym czasie pracy masa jednej z elektrod zmalała o $1{,}174\text{ g}$. Wskaż, która to elektroda, i oblicz zmianę masy drugiej elektrody. c) Wyjaśnij, czy powłoka niklowa na stali ($E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$) chroniłaby żelazo po zarysowaniu.'
hint: 'Porównaj $-0{,}25\text{ V}$ z $+0{,}80\text{ V}$ (dla ogniwa) oraz $-0{,}25\text{ V}$ z $-0{,}44\text{ V}$ (dla korozji stali!).'
parts:
  - label: 'a) Schemat IUPAC, równania i SEM°'
    steps:
      - eq: '(-)\ \text{Ni}_{(s)} \mid \text{Ni}^{2+}_{(aq)} \parallel \text{Ag}^+_{(aq)} \mid \text{Ag}_{(s)}\ (+)'
        op: 'Nikiel ma niższy potencjał ($-0{,}25 < +0{,}80$), więc jest anodą po lewej'
      - eq: '\text{Anoda } (-): \ \text{Ni} \to \text{Ni}^{2+} + 2e^-; \qquad \text{Katoda } (+): \ 2\text{Ag}^+ + 2e^- \to 2\text{Ag}'
        op: 'Równania połówkowe (sumarycznie: $\text{Ni} + 2\text{Ag}^+ \to \text{Ni}^{2+} + 2\text{Ag}$)'
      - eq: '\text{SEM}^\circ = 0{,}80\text{ V} - (-0{,}25\text{ V}) = 1{,}05\text{ V}'
        op: 'Obliczamy SEM (bez mnożenia $0{,}80\text{ V}$ przez $2$!)'
    final: '\text{SEM}^\circ = 1{,}05\text{ V}'
  - label: 'b) Bilans zmian masy elektrod'
    steps:
      - eq: 'n_{\text{Ni}} = \frac{1{,}174\text{ g}}{58{,}7\ \text{g/mol}} = 0{,}0200\text{ mol}'
        op: 'Maleje masa anody niklowej (utlenianie $\text{Ni} \to \text{Ni}^{2+} + 2e^-$)'
      - eq: 'n_{\text{Ag}} = 2 \cdot n_{\text{Ni}} = 0{,}0400\text{ mol}'
        op: 'Na katodzie osadzają się $2\text{ mole}$ srebra na każdy $1\text{ mol}$ roztworzonego niklu'
      - eq: '\Delta m_{\text{Ag}} = +0{,}0400\text{ mol} \cdot 107{,}9\ \frac{\text{g}}{\text{mol}} = +4{,}316\text{ g} \approx +4{,}32\text{ g}'
        op: 'Obliczamy przyrost masy katody srebrnej'
    final: '\text{Anoda Ni: } -1{,}174\text{ g}; \qquad \text{Katoda Ag: } +4{,}32\text{ g}'
  - label: 'c) Powłoka niklowa na stali po zarysowaniu'
    steps:
      - eq: 'E^\circ(\text{Ni}^{2+}/\text{Ni}) = -0{,}25\text{ V} > E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}'
        op: 'Nikiel ma wyższy potencjał niż żelazo – tworzy na stali powłokę **katodową**'
    final: '\text{NIE chroni po zarysowaniu – przyspiesza korozję żelaza (Fe jest anodą)}'
```

## Szybka rozgrzewka diagnostyczna przed sprawdzianem

```match
title: 'Rozpoznaj problem maturalny i właściwe narzędzie z klasy II'
pairs:
  - left: 'zależność szybkości reakcji $v$ od początkowych stężeń w tabeli'
    right: 'wyznaczanie rzędu reakcji i stałej szybkości $k$ z równania kinetycznego'
  - left: 'rozkład lub synteza w reaktorze o objętości $V$ przy zadanym $K_c$'
    right: 'tabelka ICE i równanie na stałą równowagi $K_c$'
  - left: 'obliczenie pH słabego kwasu o znanym $c_0$ i $K_a$'
    right: 'sprawdzenie $c_0/K_a \ge 400$ i zastosowanie prawa rozcieńczeń Ostwalda'
  - left: 'roztwarzanie świeżego osadu $\text{Al}(\text{OH})_3$ w $\text{HCl}$ i nadmiarze $\text{NaOH}$'
    right: 'dowód amfoteryczności i tworzenie hydroksokompleksu $[\text{Al}(\text{OH})_4]^-$'
  - left: 'dobór współczynników dla $\text{MnO}_4^-$ w środowisku kwasowym lub zasadowym'
    right: '6-krokowy bilans elektronowo-jonowy z kontrolą ładunku i tlenu'
  - left: 'ocena, czy zarysowana blacha zardzewieje szybciej niż czysta stal'
    right: 'porównanie $E^\circ$ powłoki z $E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$'
```

## Sprawdzian przekrojowy klasy II (8 pytań)

```quiz
title: 'Sprawdzian klasy II – chemia rozszerzona (działy IV, VI, VII, VIII, IX)'
questions:
  - question: 'Dla reakcji $2\text{A} + \text{B} \to \text{C}$ ustalono doświadczalnie, że dwukrotny wzrost stężenia $\text{A}$ (przy stałym $c_{\text{B}}$) zwiększa szybkość $4$-krotnie, a trzykrotny wzrost stężenia $\text{B}$ (przy stałym $c_{\text{A}}$) zwiększa szybkość $3$-krotnie. Równanie kinetyczne i rząd całkowity tej reakcji wynoszą:'
    options:
      - text: '$v = k \cdot c_{\text{A}} \cdot c_{\text{B}}$, rząd całkowity $= 2$'
        feedback: 'Gdyby wykładnik przy $c_{\text{A}}$ wynosił $1$, dwukrotny wzrost $c_{\text{A}}$ zwiększyłby szybkość tylko $2$-krotnie, a nie $4$-krotnie.'
      - text: '$v = k \cdot c_{\text{A}}^2 \cdot c_{\text{B}}$, rząd całkowity $= 3$'
        correct: true
      - text: '$v = k \cdot c_{\text{A}}^4 \cdot c_{\text{B}}^3$, rząd całkowity $= 7$'
        feedback: 'Krotność wzrostu szybkości to $2^a = 4 \implies a = 2$ oraz $3^b = 3 \implies b = 1$, a nie wykładniki równe krotnościom.'
      - text: '$v = k \cdot c_{\text{A}}^2 \cdot c_{\text{B}}^2$, rząd całkowity $= 4$'
        feedback: 'Dla $\text{B}$ mamy $3^b = 3$, czyli rząd względem $\text{B}$ wynosi $1$.'
    explanation: 'Z $2^a = 4$ dostajemy $a = 2$, z $3^b = 3$ dostajemy $b = 1$; stąd $v = k \cdot c_{\text{A}}^2 \cdot c_{\text{B}}$, a rząd całkowity wynosi $2 + 1 = 3$.'
  - question: 'Dla odwracalnej syntezy amoniaku $\text{N}_{2(g)} + 3\text{H}_{2(g)} \rightleftharpoons 2\text{NH}_{3(g)}$ ($\Delta H < 0$) dodanie katalizatora żelazowego w stałej temperaturze powoduje:'
    options:
      - text: 'wzrost stałej równowagi $K_c$ i zwiększenie wydajności reakcji'
        feedback: 'Katalizator nie zmienia ani $K_c$, ani równowagowej wydajności!'
      - text: 'obniżenie energii aktywacji reakcji w prawo i w lewo o tę samą wartość oraz szybsze osiągnięcie stanu równowagi'
        correct: true
      - text: 'obniżenie energii aktywacji wyłącznie reakcji w prawo (syntezy)'
        feedback: 'Katalizator zmienia drogę reakcji na niższą barierę dla obu kierunków jednakowo.'
      - text: 'przesunięcie równowagi w stronę substratów'
        feedback: 'Katalizator nie przesuwa stanu równowagi.'
    explanation: 'Katalizator obniża energię aktywacji $E_a$ jednakowo dla reakcji w prawo i w lewo, przyspieszając dojście do równowagi bez zmiany jej położenia i bez zmiany $K_c$.'
  - question: 'W temperaturze $25\,^\circ\text{C}$ rozcieńczono $100$-krotnie wodny roztwór mocnego kwasu $\text{HNO}_3$ o wyjściowym $\text{pH} = 2{,}0$. Jakie będzie $\text{pH}$ roztworu po rozcieńczeniu?'
    options:
      - text: '$\text{pH} = 3{,}0$'
        feedback: 'Wzrost pH o $1$ odpowiada $10$-krotnemu rozcieńczeniu, a tutaj rozcieńczono $100$-krotnie ($10^2$).'
      - text: '$\text{pH} = 4{,}0$'
        correct: true
      - text: '$\text{pH} = 0{,}02$'
        feedback: 'Rozcieńczenie kwasu podnosi pH w stronę $7$, a nie obniża!'
      - text: '$\text{pH} = 7{,}0$'
        feedback: 'Stężenie jonów $\text{H}^+$ spadło z $10^{-2}$ do $10^{-4}\ \text{mol/dm}^3$, co wciąż daje wyraźnie kwaśny roztwór.'
    explanation: 'Stężenie $\text{H}_3\text{O}^+$ maleje $100$-krotnie: $10^{-2} / 100 = 10^{-4}\ \text{mol/dm}^3$, stąd $\text{pH} = -\log(10^{-4}) = 4{,}0$.'
  - question: 'Który zestaw wodnych roztworów soli zawiera kolejno sól o odczynie: **kwasowym**, **obojętnym** i **zasadowym**?'
    options:
      - text: '$\text{Na}_2\text{CO}_3$, $\text{KNO}_3$, $\text{NH}_4\text{Cl}$'
        feedback: 'Odwrócona kolejność: $\text{Na}_2\text{CO}_3$ ma odczyn zasadowy, a $\text{NH}_4\text{Cl}$ kwasowy.'
      - text: '$\text{NH}_4\text{Cl}$, $\text{Na}_2\text{SO}_4$, $\text{CH}_3\text{COONa}$'
        correct: true
      - text: '$\text{KCl}$, $\text{AlCl}_3$, $\text{K}_2\text{S}$'
        feedback: '$\text{KCl}$ jest obojętny, a $\text{AlCl}_3$ kwasowy.'
      - text: '$\text{CH}_3\text{COONa}$, $\text{NaCl}$, $\text{FeCl}_3$'
        feedback: '$\text{CH}_3\text{COONa}$ daje odczyn zasadowy, a $\text{FeCl}_3$ kwasowy.'
    explanation: '$\text{NH}_4\text{Cl}$ ulega hydrolizie kationowej ($\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 + \text{H}_3\text{O}^+$, odczyn kwasowy); $\text{Na}_2\text{SO}_4$ pochodzi od mocnego kwasu i mocnej zasady (odczyn obojętny); $\text{CH}_3\text{COONa}$ ulega hydrolizie anionowej (odczyn zasadowy).'
  - question: 'Wskaż zestaw zawierający wyłącznie **tlenki i wodorotlenki amfoteryczne**:'
    options:
      - text: '$\text{Al}_2\text{O}_3$, $\text{Zn}(\text{OH})_2$, $\text{Cr}_2\text{O}_3$'
        correct: true
      - text: '$\text{Al}_2\text{O}_3$, $\text{Mg}(\text{OH})_2$, $\text{ZnO}$'
        feedback: '$\text{Mg}(\text{OH})_2$ jest wodorotlenkiem wyłącznie zasadowym.'
      - text: '$\text{CO}$, $\text{Al}(\text{OH})_3$, $\text{CrO}_3$'
        feedback: '$\text{CO}$ jest tlenkiem obojętnym, a $\text{CrO}_3$ tlenkiem kwasowym.'
      - text: '$\text{SiO}_2$, $\text{ZnO}$, $\text{Cu}(\text{OH})_2$'
        feedback: '$\text{SiO}_2$ jest kwasowy, a $\text{Cu}(\text{OH})_2$ zasadowy.'
    explanation: '$\text{Al}_2\text{O}_3$, $\text{Zn}(\text{OH})_2$ oraz $\text{Cr}_2\text{O}_3$ reagują zarówno z mocnymi kwasami, jak i z mocnymi zasadami, tworząc rozpuszczalne hydroksokompleksy.'
  - question: 'Które z poniższych stwierdzeń dotyczących kwasów jest **FAŁSZYWE**?'
    options:
      - text: '$\text{HNO}_3$ jest kwasem tlenowym, mocnym i utleniającym.'
        feedback: 'To zdanie jest prawdziwe.'
      - text: 'Miedź roztwarza się w stężonym $\text{HNO}_3$ z wydzieleniem brunatnego $\text{NO}_2$, a nie wodoru.'
        feedback: 'To zdanie jest prawdziwe.'
      - text: 'Kwas $\text{HF}$ jest mocniejszym kwasem niż $\text{HCl}$, ponieważ fluor ma największą elektroujemność.'
        correct: true
      - text: 'Kwas $\text{H}_2\text{SiO}_3$ można otrzymać przez wypieranie z roztworu $\text{Na}_2\text{SiO}_3$ za pomocą $\text{CO}_2$ i wody.'
        feedback: 'To zdanie jest prawdziwe – $\text{H}_2\text{SiO}_3$ jest słabszy od kwasu węglowego i wytrąca się jako osad.'
    explanation: 'W grupie 17. moc kwasów beztlenowych ROŚNIE w dół grupy ($\text{HF} \ll \text{HCl} < \text{HBr} < \text{HI}$) wskutek osłabiania coraz dłuższego wiązania $\text{H}-\text{X}$. $\text{HF}$ jest kwasem słabym, a $\text{HCl}$ mocnym.'
  - question: 'W zbilansowanym równaniu jonowym $a\,\text{MnO}_4^- + b\,\text{SO}_3^{2-} + c\,\text{H}^+ \to d\,\text{Mn}^{2+} + e\,\text{SO}_4^{2-} + f\,\text{H}_2\text{O}$ suma współczynników po stronie substratów ($a + b + c$) wynosi:'
    options:
      - text: '$11$'
        feedback: 'Sprawdź liczbę jonów $\text{H}^+$: z dwóch równań $\text{MnO}_4^-$ ($16\text{H}^+$) trzeba odjąć $10\text{H}^+$ powstałe z pięciu $\text{SO}_3^{2-}$, zostaje $6\text{H}^+$!'
      - text: '$13$'
        correct: true
      - text: '$15$'
        feedback: 'Przelicz ponownie równania połówkowe: $2\text{MnO}_4^- + 5\text{SO}_3^{2-} + 6\text{H}^+ \to 2\text{Mn}^{2+} + 5\text{SO}_4^{2-} + 3\text{H}_2\text{O}$.'
      - text: '$8$'
        feedback: 'Przy $8$ nie zgadza się ani bilans elektronowy ($\text{NWW}(5, 2) = 10$), ani ładunek.'
    explanation: 'Równanie ma postać $2\text{MnO}_4^- + 5\text{SO}_3^{2-} + 6\text{H}^+ \to 2\text{Mn}^{2+} + 5\text{SO}_4^{2-} + 3\text{H}_2\text{O}$ (ładunek: $-2 - 10 + 6 = -6$ vs $+4 - 10 = -6$). Suma $a + b + c = 2 + 5 + 6 = 13$.'
  - question: 'Dane są potencjały: $E^\circ(\text{Mg}^{2+}/\text{Mg}) = -2{,}37\text{ V}$, $E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$, $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0{,}34\text{ V}$. Który z poniższych wniosków jest **POPRAWNY**?'
    options:
      - text: 'W ogniwie $(-)\ \text{Fe} \mid \text{Fe}^{2+} \parallel \text{Cu}^{2+} \mid \text{Cu}\ (+)$ wartość $\text{SEM}^\circ = 0{,}10\text{ V}$.'
        feedback: 'Błąd znaku! $\text{SEM}^\circ = 0{,}34 - (-0{,}44) = 0{,}78\text{ V}$.'
      - text: 'Zarysowana powłoka miedziana na żelazie chroni je przed korozją równie dobrze jak magnez.'
        feedback: 'Miedź ma wyższy potencjał niż żelazo (powłoka katodowa), więc po zarysowaniu dramatycznie **przyspiesza** rdzewienie stali!'
      - text: 'W ogniwie $(-)\ \text{Mg} \mid \text{Mg}^{2+} \parallel \text{Fe}^{2+} \mid \text{Fe}\ (+)$ wartość $\text{SEM}^\circ = 1{,}93\text{ V}$, a magnez może pełnić rolę protektora anodowego dla stali.'
        correct: true
      - text: 'Miedź wypiera jony żelaza(II) z wodnego roztworu $\text{FeSO}_4$.'
        feedback: '$\Delta E^\circ = -0{,}44 - 0{,}34 = -0{,}78\text{ V} < 0$ – to żelazo wypiera miedź, a nie odwrotnie.'
    explanation: 'Dla ogniwa $\text{Mg}-\text{Fe}$ mamy $\text{SEM}^\circ = -0{,}44\text{ V} - (-2{,}37\text{ V}) = +1{,}93\text{ V}$; niższy potencjał magnezu oznacza też, że chroni on stal jako anoda ofiarna (protektor).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Gotowość po klasie II – pięć filarów chemii rozszerzonej'
text: |
  - **Kinetyka i równowaga (dział IV):** rząd reakcji wyznaczasz wyłącznie z doświadczenia; katalizator obniża $E_a$ w obie strony, nie zmieniając $K_c$ ani wydajności; $K_c$ zależy wyłącznie od temperatury i nie zawiera faz stałych.
  - **Roztwory wodne i pH (dział VI):** przed użyciem uproszczonego prawa Ostwalda zawsze sprawdź warunek $c_0/K_a \ge 400$; odczyn po zobojętnianiu oceniaj z uwzględnieniem nadmiaru reagenta oraz hydrolizy powstałej soli (Brønsted-Lowry).
  - **Systematyka nieorganiczna (dział VII):** charakter tlenków i wodorków wynika z układu okresowego i stopnia utlenienia; amfoteryczność dowodzisz zawsze dwiema próbami (z kwasem i nadmiarem zasady $\to$ hydroksokompleks); kwasy utleniające roztwarzają $\text{Cu}$ i $\text{Ag}$ bez wydzielania $\text{H}_2$.
  - **Redoks i elektrochemia (działy VIII–IX):** bilans elektronowo-jonowy zawsze kontroluj bilansem ładunku i tlenu; potencjałów $E^\circ$ nigdy nie mnożysz przez współczynniki; w ogniwie i ochronie przeciwkorozyjnej niższy $E^\circ$ wyznacza anodę $(-)$ ulegającą utlenieniu, a wyższy $E^\circ$ – chronioną katodę $(+)$.
```
