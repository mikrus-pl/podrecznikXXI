---
title: 'Powtórka przed maturą rozszerzoną cz. 2: elektromagnetyzm, optyka, kwanty, relatywistyka i jądro'
requirements: ["VII.10", "VIII.12", "IX.4", "IX.11", "X.14", "X.16", "XI.4", "XI.6", "XII.2", "XII.8", "XII.12"]
minutes: 50
status: recenzja
goals:
  - połączysz w jeden przejrzysty system prawa elektrostatyki, prądu stałego, pola magnetycznego, indukcji elektromagnetycznej, optyki oraz fizyki atomowej, relatywistycznej i jądrowej,
  - unikniesz ośmiu najczęstszych pułapek maturalnych z drugiej połowy kursu, w tym błędów przy dielektryku w kondensatorze, regule Lenza, konwencji znaków soczewki i deficycie masy,
  - rozwiążesz pięć przekrojowych zadań otwartych krok po kroku z pełną kontrolą wektorów, znaków i jednostek SI,
  - ocenisz samodzielnie swój poziom przygotowania do matury z drugiej połowy kursu w ośmiopytaniowym sprawdzianie diagnostycznym.
keywords:
  - powtórka maturalna cz. 2
  - kondensator i prawa Kirchhoffa
  - indukcja elektromagnetyczna i reguła Lenza
  - siła Lorentza
  - równanie soczewki i siatka dyfrakcyjna
  - zjawisko fotoelektryczne i atom wodoru
  - energia relatywistyczna
  - reakcje jądrowe i czas połowicznego rozpadu
---

## Druga połowa matury rozszerzonej: jedna nić od ładunku do jądra atomowego

Druga połowa czteroletniego kursu fizyki rozszerzonej – obejmująca klasy III i IV – opisuje świat pól, fal i cząstek elementarnych. Choć na pierwszy rzut oka elektrostatyka, obwody prądu stałego, magnetyzm, optyka falowa, fotony, relatywistyka i fizyka jądrowa wydają się odrębnymi rozdziałami, na maturze rozszerzonej tworzą **jedną spójną sieć**. Elektron przyspieszany w kondensatorze wpada w jednorodne pole magnetyczne i zatacza okrąg, jego prędkość wyznacza długość fali de Broglie'a, a foton wyemitowany przez atom wodoru bada się siatką dyfrakcyjną lub fotokomórką.

Podobnie jak w pierwszej części powtórki, punkty na maturze uciekają najczęściej nie na trudnych przekształceniach, lecz na **ośmiu powtarzalnych pułapkach modelowych** – od pomylenia kondensatora odłączonego od baterii z podłączonym, przez zły znak w równaniu soczewki, aż po pomylenie liczby jąder pozostałych z liczbą jąder rozpadłych. Poniżej znajdziesz mapę ratunkową, zestawienie tych ośmiu pułapek, pięć przekrojowych zadań otwartych oraz ośmiopytaniowy sprawdzian diagnostyczny.

```recap
title: Mapa ratunkowa – elektromagnetyzm, optyka, kwanty, relatywistyka i jądro
prompt: Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć kluczowe wzory i zależności z drugiej połowy kursu fizyki rozszerzonej.
tabs:
  - label: Elektrostatyka i prąd stały
    text: 'Pole centralne $E = k_e\frac{|Q|}{r^2}$, praca w polu $W = qU$ ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$). Kondensator płaski: $C = \varepsilon_0 \varepsilon_r \frac{S}{d}$, $Q = CU$, $E_C = \frac{1}{2}CU^2 = \frac{Q^2}{2C}$. W obwodzie z ogniwem o SEM $\mathcal{E}$ i oporze wewnętrznym $r_w$: $I = \frac{\mathcal{E}}{R_{\text{zew}} + r_w}$, a napięcie na zaciskach wynosi $U = \mathcal{E} - I r_w$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sem-opor-wewnetrzny-i-moc-obwodu
    linkLabel: Otwórz lekcję o SEM i oporze wewnętrznym
  - label: Magnetyzm i indukcja Faradaya
    text: 'Siła elektrodynamiczna $F = BIl\sin\alpha$ i siła Lorentza $F_L = |q|vB\sin\alpha$ (prostopadła do $\vec{v}$, zakrzywia tor w okrąg o promieniu $R = \frac{mv}{|q|B}$, ale nie zmienia wartości $v$!). Prawo Faradaya: $|\mathcal{E}_{\text{ind}}| = \left|\frac{\Delta\Phi}{\Delta t}\right|$ (dla pręta na szynach $\mathcal{E}_{\text{ind}} = Blv$), a kierunek prądu indukcyjnego wyznacza reguła Lenza.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/strumien-magnetyczny-indukcja-faradaya-i-regula-lenza
    linkLabel: Otwórz lekcję o indukcji Faradaya i regule Lenza
  - label: Optyka geometryczna i falowa
    text: 'Prawo Snelliusa: $n_1\sin\alpha = n_2\sin\beta$, kąt graniczny $\sin\alpha_{\text{gr}} = \frac{n_2}{n_1}$ ($n_1 > n_2$). Równanie soczewki: $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$ ($Z = \frac{1}{f}$, $p = \frac{|y|}{x}$). Siatka dyfrakcyjna o stałej $d = \frac{1}{N}$: maksima $d\sin\theta_n = n\lambda$. Polaryzacja dowodzi poprzeczności fal elektromagnetycznych.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/siatka-dyfrakcyjna-i-polaryzacja-swiatla
    linkLabel: Otwórz lekcję o siatce dyfrakcyjnej i polaryzacji
  - label: Kwanty, relatywistyka i jądro
    text: 'Foton: $E = hf = \frac{hc}{\lambda}$, $p = \frac{h}{\lambda}$. Fotoefekt: $hf = W + eU_h$. Wodór: $E_n = -\frac{13{,}6\ \text{eV}}{n^2}$. Fala materii: $\lambda = \frac{h}{p}$. Relatywistyka: $\gamma = \frac{1}{\sqrt{1-v^2/c^2}}$, $E_k = (\gamma - 1)mc^2$. Jądro: $Q = (m_{\text{sub}} - m_{\text{prod}})c^2$ ($1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$), $N(t) = N_0\left(\frac{1}{2}\right)^{t/T}$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/jadro-atomowe-deficyt-masy-i-energia-wiazania
    linkLabel: Otwórz lekcję o deficycie masy i reakcjach jądrowych
```

## Osiem kluczowych pułapek maturalnych z elektromagnetyzmu, optyki i fizyki współczesnej

Zanim zaczniesz rozwiązywać zadania otwarte, sprawdź uważnie poniższą listę ośmiu pułapek egzaminacyjnych wraz z linkami do lekcji z klasy III i IV.

| Pułapka maturalna | Na czym polega błąd | Jak rozwiązać bezbłędnie |
|---|---|---|
| **1. Wsuwanie dielektryka do kondensatora bez sprawdzenia, czy jest podłączony do baterii** | W obu sytuacjach pojemność rośnie $\varepsilon_r$ razy ($C' = \varepsilon_r C$), ale energia zachowuje się dokładnie **odwrotnie**! Użycie złego wzoru ($\frac{1}{2}CU^2$ zamiast $\frac{Q^2}{2C}$ lub na odwrót) odwraca odpowiedź. | Najpierw ustal, która wielkość jest stała: dla kondensatora **odłączonego** stały jest ładunek $Q$ (używaj $E_C = \frac{Q^2}{2C} \implies$ energia **maleje** $\varepsilon_r$ razy); dla **podłączonego** stałe jest napięcie $U$ (używaj $E_C = \frac{1}{2}CU^2 \implies$ energia **rośnie** $\varepsilon_r$ razy). Powtórka: [Kondensator płaski, energia i dielektryk](/lekcja/pp2026-lo-3-fizyka-rozszerzony/kondensator-plaski-energia-i-dielektryk). |
| **2. Mylenie napięcia na zaciskach ogniwa $U$ z jego SEM $\mathcal{E}$** | Przy zamkniętym obwodzie woltomierz podłączony do ogniwa nie wskazuje $\mathcal{E}$, ponieważ część napięcia odkłada się na oporze wewnętrznym $r_w$. | Zawsze odróżniaj napięcie przy rozwartym obwodzie ($I = 0 \implies U = \mathcal{E}$) od napięcia pod obciążeniem ($U = \mathcal{E} - I r_w$). Na wykresie $U(I)$ punkt przecięcia z osią pionową to $\mathcal{E}$, a moduł nachylenia to $r_w$. Powtórka: [Prawa Kirchhoffa i obwody rozgałęzione](/lekcja/pp2026-lo-3-fizyka-rozszerzony/prawa-kirchhoffa-i-obwody-rozgalezione). |
| **3. Przypisywanie pracy sile Lorentza lub pominięcie minusa ładunku elektronu** | Siła Lorentza $\vec{F}_L$ jest w każdej chwili prostopadła do prędkości $\vec{v}$, więc **nie wykonuje pracy** i nie zmienia wartości prędkości ani energii kinetycznej cząstki. Dla ujemnego elektronu zwrot $\vec{F}_L$ jest przeciwny niż dla ładunku dodatniego! | Pamiętaj: prędkość elektronu zmienia wyłącznie pole **elektryczne** ($eU = \Delta E_k$), a jednorodne pole magnetyczne zmienia tylko kierunek ruchu (tor kołowy $R = \frac{mv}{|q|B}$). Regułę lewej dłoni stosuj do kierunku prądu umownego (dla elektronu palce skieruj przeciwnie do $\vec{v}$). Powtórka: [Siła Lorentza i tor cząstki w polu magnetycznym](/lekcja/pp2026-lo-3-fizyka-rozszerzony/sila-lorentza-i-tor-czastki-w-polu-magnetycznym). |
| **4. Mylenie kierunku pola $\vec{B}$ z kierunkiem zmiany strumienia $\Delta\Phi$ w regule Lenza** | Częsty błąd: „pole indukcyjne jest zawsze przeciwne do pola zewnętrznego $\vec{B}$”. To nieprawda! Gdy zewnętrzny strumień **maleje**, pole indukcyjne wspiera $\vec{B}$ (ma ten sam zwrot), aby podtrzymać strumień! | Zastosuj trzy kroki reguły Lenza: (1) określ zwrot zewnętrznego $\vec{B}$, (2) sprawdź, czy strumień $\Phi$ **rośnie** ($\vec{B}_{\text{ind}}$ przeciwnie do $\vec{B}$) czy **maleje** ($\vec{B}_{\text{ind}}$ zgodnie z $\vec{B}$), (3) regułą prawej dłoni wyznacz kierunek prądu indukcyjnego. Powtórka: [Strumień magnetyczny, indukcja i reguła Lenza](/lekcja/pp2026-lo-3-fizyka-rozszerzony/strumien-magnetyczny-indukcja-faradaya-i-regula-lenza). |
| **5. Złe znaki w równaniu soczewki lub zgubienie drugiego przypadku powiększenia** | Gdy w treści zadania obraz w soczewce skupiającej jest „powiększony $3$-krotnie”, bez określenia czy jest rzeczywisty, czy pozorny, pominięcie przypadku $y = -3x$ odbiera połowę punktów. | Pilnuj konwencji znaków: $f > 0$ (skupiająca), $f < 0$ (rozpraszająca), $y > 0$ (rzeczywisty), $y < 0$ (pozorny). Dla powiększenia $p = \frac{|y|}{x} > 1$ w soczewce skupiającej sprawdzaj **oba** przypadki ($y = +px$ oraz $y = -px$), chyba że w treści wskazano obraz na ekranie (tylko rzeczywisty!). Powtórka: [Soczewki cienkie i równanie soczewki](/lekcja/pp2026-lo-4-fizyka-rozszerzony/soczewki-rownanie-soczewki-i-konstrukcje-obrazow). |
| **6. Mylenie roli natężenia światła $I$ i częstotliwości $f$ w zjawisku fotoelektrycznym** | Intuicja falowa podpowiada błędnie, że mocniejsza (jaśniejsza) lampa wybije szybsze elektrony lub pokona próg fotoefektu poniżej częstotliwości granicznej $f_{\text{gr}}$. | Rozdziel twardo obie role: **częstotliwość $f$** wyznacza energię pojedynczego fotonu ($hf$), więc decyduje o tym, czy fotoefekt zajdzie oraz o $E_{k,\max}$ i $U_h$; **natężenie światła $I$** (przy stałym $f$) zmienia wyłącznie liczbę fotonów na sekundę, czyli natężenie fotoprądu nasycenia! Powtórka: [Fotony i zjawisko fotoelektryczne](/lekcja/pp2026-lo-4-fizyka-rozszerzony/promieniowanie-termiczne-fotony-i-zjawisko-fotoelektryczne). |
| **7. Użycie klasycznego $\frac{1}{2}mv^2$ dla dużych prędkości zamiast $E_k = (\gamma - 1)mc^2$** | Już przy $v = 0{,}6\,c$ wzór klasyczny zaniża energię kinetyczną dokładnie o $28\%$, a przy $v = 0{,}8\,c$ ponad dwukrotnie – i nie daje żadnego ograniczenia przy $v \to c$. | Gdy w zadaniu prędkość cząstki jest podana jako ułamek prędkości światła $c$ (lub $E_k$ jest porównywalne z $mc^2$), oblicz czynnik $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}$ i stosuj $E = \gamma mc^2$, $E_k = (\gamma - 1)mc^2$. Powtórka: [Szczególna teoria względności](/lekcja/pp2026-lo-4-fizyka-rozszerzony/szczegolna-teoria-wzglednosci-i-energia-relatywistyczna). |
| **8. Mylenie liczby jąder pozostałych $N(t)$ z rozpadłymi $\Delta N$ oraz bilansu reakcji z mas i z energii wiązania** | Wzór $N(t) = N_0\left(\frac{1}{2}\right)^{t/T}$ daje jądra **nierozpadłe**; w bilansie energii reakcji jądrowej znaki są przeciwne dla mas i dla energii wiązania! | Zapamiętaj oba znaki: dla mas $Q = (m_{\text{sub}} - m_{\text{prod}})c^2$, ale dla energii wiązania $Q = E_{w,\text{prod}} - E_{w,\text{sub}}$ (silniej związane produkty mają **mniejszą** masę!). W prawie rozpadu zawsze czytaj dwukrotnie, czy pytanie dotyczy $N(t)$, czy $\Delta N = N_0 - N(t)$. Powtórka: [Rozpady promieniotwórcze i czas połowicznego rozpadu](/lekcja/pp2026-lo-4-fizyka-rozszerzony/rozpady-promieniotworcze-i-czas-polowicznego-rozpadu). |

```scene
experiment: 'Ustaw 500 rys/mm i 450 nm. Zwiększ długość fali do 500 nm. Co stało się z wiązkami czwartego rzędu, gdy kąt osiągnął 90°?'
model: fizyka/siatka-dyfrakcyjna
title: 'Sprawdź graniczny rząd widma'
caption: 'Światło pada prostopadle. Strzałki podają kierunki głównych maksimów po przejściu przez siatkę, bez porównywania jasności. Liczymy wiązki przecinające nieograniczony ekran równoległy do siatki.'
height: 434
start: steps
controls:
  - { id: 'fala', label: 'Długość fali', type: 'slider', min: 400, max: 700, step: 10, unit: 'nm', value: 450 }
  - { id: 'rysy', label: 'Gęstość siatki', type: 'slider', min: 500, max: 1000, step: 50, unit: 'rys/mm', value: 500 }
steps:
  - title: 'Symetria'
    text: 'Znajdź wiązkę zerową, potem porównaj kąty dla dodatnich i ujemnych rzędów.'
    state: { fala: 450, rysy: 500 }
  - title: 'Rząd graniczny'
    text: 'Dla 500 nm i 500 rys/mm czwarty rząd wymaga kąta 90°. Taka wiązka nie trafi na równoległy ekran. Ile wiązek pozostaje?'
    state: { fala: 500, rysy: 500 }
  - title: 'Dłuższa fala'
    text: 'Gęstość nadal wynosi 500 rys/mm. Porównaj kąt pierwszego rzędu dla 650 nm z wynikiem dla 500 nm z poprzedniego kroku. Potem zostaw 650 nm i zwiększ gęstość do 1000 rys/mm. Jak zmieni się kąt?'
    state: { fala: 650, rysy: 500 }
```

## Pięć przekrojowych zadań otwartych do samodzielnej próby

Przed przystąpieniem do pięciu zadań otwartych możesz rozwinąć krótką zakładkę narzędzi matematycznych najczęściej używanych w drugiej części arkusza maturalnego.

```recap
title: Szybkie narzędzia matematyczne do części 2
prompt: Otwórz wybraną kartę, jeśli chcesz przypomnieć sobie równania wymierne z odwrotnościami, dopasowanie prostej w fotoefekcie, potęgi dwójki lub działania z notacją wykładniczą.
tabs:
  - label: Równania wymierne (opór równoległy i soczewka)
    text: 'Zarówno dla oporników równoległych ($\frac{1}{R_z} = \frac{1}{R_1} + \frac{1}{R_2}$), jak i w równaniu soczewki ($\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$) sprowadzasz ułamki do wspólnego mianownika, a na końcu **odwracasz** wynikowy ułamek! Najczęstszy błąd rachunkowy to pozostawienie wartości $\frac{1}{y}$ lub $\frac{1}{R_z}$ jako odpowiedzi końcowej.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych
  - label: Wykres liniowy napięcia hamowania od częstotliwości
    text: 'Równanie $e U_h = hf - W$ po podzieleniu przez $e$ daje funkcję liniową $U_h(f) = \frac{h}{e} f - \frac{W}{e}$. Jej współczynnik kierunkowy wynosi $a_{\text{pr}} = \frac{\Delta U_h}{\Delta f} = \frac{h}{e}$, więc stałą Plancka wyznaczamy jako $h = e \cdot a_{\text{pr}}$, a wyraz wolny na osi pionowej to $-\frac{W}{e}$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Otwórz lekcję o równaniu prostej
  - label: Funkcja wykładnicza i logarytmy w rozpadzie
    text: 'W prawie rozpadu $N(t) = N_0 \left(\frac{1}{2}\right)^{t/T}$ każda kolejna wielokrotność okresu $T$ zmniejsza liczbę pozostałych jąder o połowę ($\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{16}\dots$). Gdy szukasz niecałkowitego czasu $t$, zlogarytmuj równanie $2^{t/T} = \frac{N_0}{N(t)}$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/funkcja-wykladnicza
    linkLabel: Otwórz lekcję o funkcji wykładniczej
  - label: Notacja naukowa i przedrostki SI
    text: 'W drugiej połowie kursu operujesz skalą od $10^{-34}$ ($h$) do $10^{20}$ ($f_\gamma$): pamiętaj $1\ \mu\text{F} = 10^{-6}\ \text{F}$, $1\ \text{nm} = 10^{-9}\ \text{m}$, $1\ \text{pm} = 10^{-12}\ \text{m}$, $1\ \text{keV} = 10^3\ \text{eV}$, $1\ \text{MeV} = 10^6\ \text{eV}$. Wykładniki przy mnożeniu dodajesz, a przy dzieleniu odejmujesz.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach i szacowaniu
```

Rozwiąż każde z pięciu zadań na kartce przed odsłonięciem rozwiązania.

```reveal
prediction:
  question: 'Po zakończeniu ładowania, przy wciąż podłączonym ogniwie, które napięcie wstawisz do $Q=CU$?'
  choices:
    - label: 'Napięcie na gałęzi równoległej'
      correct: true
      feedback: 'Opór równoległy wynosi 4 Ω. Z pozostałymi oporami prąd całkowity wynosi 2 A. Kondensator łączy te same dwa węzły, zatem $U=2\cdot4=8$ V.'
    - label: 'Siłę elektromotoryczną 12 V'
      correct: false
      feedback: 'Przez kondensator prąd już nie płynie, ale przez rezystory tak. Uwzględnij spadki napięcia na oporze wewnętrznym i szeregowym.'
title: 'Zadanie 1: Obwód z SEM, oporem wewnętrznym i kondensatorem z dielektrykiem'
prompt: 'Ogniwo o sile elektromotorycznej $\mathcal{E} = 12\ \text{V}$ i oporze wewnętrznym $r_w = 1{,}0\ \Omega$ zasila obwód złożony z dwóch oporników $R_1 = 6{,}0\ \Omega$ i $R_2 = 12\ \Omega$ połączonych równolegle, a następnie połączonych szeregowo z opornikiem $R_3 = 1{,}0\ \Omega$. Równolegle do gałęzi z opornikami $R_1$ i $R_2$ podłączono powietrzny kondensator płaski o pojemności $C_0 = 5{,}0\ \mu\text{F}$. a) Po ustaleniu się prądu stałego oblicz natężenie prądu w gałęzi głównej $I$, napięcie na zaciskach ogniwa $U_{\text{zac}}$ oraz napięcie na okładkach kondensatora $U_C$. b) Oblicz ładunek $Q_0$ i energię $E_{C0}$ zgromadzoną w kondensatorze. Następnie oblicz nową energię $E_{C1}$ kondensatora po całkowitym wypełnieniu przestrzeni między okładkami dielektrykiem o $\varepsilon_r = 4{,}0$, jeśli przed wsunięciem dielektryka kondensator **odłączono** od obwodu (porównaj z przypadkiem $E_{C1}''$, gdyby kondensator pozostał podłączony do działającego obwodu).'
hint: 'W podpunkcie a) w stanie ustalonym prąd stały nie płynie przez gałąź z naładowanym kondensatorem! Oblicz opór zastępczy $R_{12}$ pary równoległej, dodaj $R_3$ i $r_w$, wyznacz $I = \frac{\mathcal{E}}{R_{\text{całk}}}$, a napięcie na kondensatorze jest równe spadkowi napięcia na równoległym bloku $R_{12}$: $U_C = I \cdot R_{12}$. W podpunkcie b) pamiętaj o pułapce nr 1: odłączony $\implies Q = \text{const}$; podłączony $\implies U_C = \text{const}$.'
idea: 'Zadanie łączy analizę mieszanego obwodu prądu stałego (prawo Ohma dla pełnego obwodu i prawa Kirchhoffa) z elektrostatyką kondensatora płaskiego i rolą stałości ładunku lub napięcia przy wprowadzaniu dielektryka.'
parts:
  - label: 'a) Prąd w gałęzi głównej, napięcie na zaciskach i napięcie na kondensatorze'
    task: 'I = \;?, \quad U_{\text{zac}} = \;?, \quad U_C = \;?'
    steps:
      - text: 'Po pełnym naładowaniu kondensatora prąd stały przez jego gałąź nie płynie ($I_C = 0$), więc rozkład prądów w obwodzie wyznaczają wyłącznie oporniki. Obliczamy opór zastępczy $R_{12}$ równoległego połączenia $R_1$ i $R_2$:'
        eq: '\begin{gathered} \frac{1}{R_{12}} = \frac{1}{R_1} + \frac{1}{R_2} = \frac{1}{6{,}0\ \Omega} + \frac{1}{12\ \Omega} = \frac{3}{12\ \Omega} \\ \implies R_{12} = 4{,}0\ \Omega \end{gathered}'
        op: 'Dodajemy szeregowy opornik $R_3$ oraz opór wewnętrzny ogniwa $r_w$, aby otrzymać całkowity opór obwodu, i stosujemy prawo Ohma dla całego obwodu'
        why: 'Prąd główny $I$ przepływa kolejno przez ogniwo ($r_w$), blok równoległy ($R_{12}$) oraz opornik $R_3$.'
      - eq: '\begin{gathered} R_{\text{całk}} = R_{12} + R_3 + r_w = 4{,}0 + 1{,}0 + 1{,}0 = 6{,}0\ \Omega \\ I = \frac{\mathcal{E}}{R_{\text{całk}}} = \frac{12\ \text{V}}{6{,}0\ \Omega} = 2{,}0\ \text{A} \end{gathered}'
        op: 'Obliczamy napięcie na zaciskach ogniwa $U_{\text{zac}} = \mathcal{E} - I r_w$ oraz napięcie $U_C$ równe spadkowi napięcia na równoległym bloku $R_{12}$'
        why: 'Kondensator jest wpięty równolegle do pary $(R_1, R_2)$, więc ma dokładnie takie samo napięcie jak ten blok ($U_C = I \cdot R_{12}$); można sprawdzić bilans: $U_C + I R_3 = 8{,}0 + 2{,}0 = 10\ \text{V} = U_{\text{zac}}$.'
      - eq: '\begin{gathered} U_{\text{zac}} = \mathcal{E} - I r_w = 12\ \text{V} - 2{,}0\ \text{A} \cdot 1{,}0\ \Omega \\ U_C = I \cdot R_{12} = 2{,}0\ \text{A} \cdot 4{,}0\ \Omega \end{gathered}'
        op: 'Obliczamy oba napięcia i weryfikujemy spójność z II prawem Kirchhoffa ($\mathcal{E} = I r_w + U_C + I R_3 = 2{,}0 + 8{,}0 + 2{,}0 = 12\ \text{V}$)'
        why: 'Sprawdzenie zamknięcia bilansu napięć w oczku daje $100\%$ pewności co do poprawności rachunków.'
    final: 'I = 2{,}0\ \text{A}, \quad U_{\text{zac}} = 10\ \text{V}, \quad U_C = 8{,}0\ \text{V}'
  - label: 'b) Ładunek i energia kondensatora przed i po wsunięciu dielektryka'
    task: 'Q_0 = \;?, \quad E_{C0} = \;?, \quad E_{C1} = \;?, \quad E_{C1}'' = \;?'
    steps:
      - text: 'Obliczamy początkowy ładunek $Q_0 = C_0 U_C$ oraz początkową energię elektrostatyczną $E_{C0} = \frac{1}{2} C_0 U_C^2$:'
        eq: '\begin{gathered} Q_0 = C_0 U_C = 5{,}0 \cdot 10^{-6}\ \text{F} \cdot 8{,}0\ \text{V} = 40 \cdot 10^{-6}\ \text{C} = 40\ \mu\text{C} \\ E_{C0} = \frac{1}{2} C_0 U_C^2 = \frac{1}{2} \cdot 5{,}0 \cdot 10^{-6}\ \text{F} \cdot (8{,}0\ \text{V})^2 = 160\ \mu\text{J} \end{gathered}'
        op: 'Wyznaczamy nową pojemność po wsunięciu dielektryka ($C_1 = \varepsilon_r C_0$) i obliczamy energię $E_{C1}$ dla kondensatora odłączonego ($Q = Q_0 = \text{const}$)'
        why: 'W izolowanym (odłączonym) kondensatorze ładunek nie ma dokąd odpłynąć, więc stosujemy wzór ze stałym $Q_0$: $E_{C1} = \frac{Q_0^2}{2 C_1}$.'
      - eq: '\begin{gathered} C_1 = \varepsilon_r C_0 = 4{,}0 \cdot 5{,}0\ \mu\text{F} = 20\ \mu\text{F} \\ E_{C1} = \frac{Q_0^2}{2 C_1} = \frac{Q_0^2}{2 \varepsilon_r C_0} \\ = \frac{E_{C0}}{\varepsilon_r} = \frac{160\ \mu\text{J}}{4{,}0} = 40\ \mu\text{J} \end{gathered}'
        op: 'Dla porównania obliczamy energię $E_{C1}''$, gdyby kondensator pozostał podłączony do obwodu ($U_C = 8{,}0\ \text{V} = \text{const}$)'
        why: 'Przy stałym napięciu $U_C$ obwód dopompowuje dodatkowy ładunek na okładki, więc energia $E_{C1}'' = \frac{1}{2} C_1 U_C^2$ rośnie $\varepsilon_r$ razy!'
      - eq: '\begin{gathered} E_{C1}'' = \frac{1}{2} C_1 U_C^2 = \varepsilon_r E_{C0} \\ = 4{,}0 \cdot 160\ \mu\text{J} \end{gathered}'
        op: 'Obliczamy $E_{C1}''$ i zestawiamy oba przypadki jako wynik końcowy'
        why: 'Różnica między $40\ \mu\text{J}$ (spadek $4$-krotny) a $640\ \mu\text{J}$ (wzrost $4$-krotny) stanowi czynnik aż $16$ – to pokazuje wagę kontroli warunku $Q = \text{const}$ vs $U = \text{const}$.'
    final: '\begin{gathered} Q_0 = 40\ \mu\text{C}, \quad E_{C0} = 160\ \mu\text{J} \\ E_{C1} = 40\ \mu\text{J}\ (\text{odłączony}), \quad E_{C1}'' = 640\ \mu\text{J}\ (\text{podłączony}) \end{gathered}'
result: 'W obwodzie płynie prąd $2{,}0\ \text{A}$, napięcie na zaciskach wynosi $10\ \text{V}$, a na kondensatorze $8{,}0\ \text{V}$ ($Q_0 = 40\ \mu\text{C}$, $E_{C0} = 160\ \mu\text{J}$). Wsunięcie dielektryka ($\varepsilon_r = 4{,}0$) do odłączonego kondensatora zmniejsza jego energię do $40\ \mu\text{J}$, a w kondensatorze podłączonym zwiększa ją do $640\ \mu\text{J}$.'
```

```reveal
title: 'Zadanie 2: Indukcja elektromagnetyczna na szynach – reguła Lenza, siła hamująca i bilans mocy'
prompt: 'Na dwóch równoległych, gładkich, poziomych szynach przewodzących odległych od siebie o $l = 0{,}50\ \text{m}$ i połączonych z lewej strony opornikiem $R = 2{,}0\ \Omega$ spoczywa prostopadły do nich metalowy pręt. Cały układ umieszczono w jednorodnym polu magnetycznym o indukcji $B = 0{,}80\ \text{T}$, której wektor jest skierowany pionowo w dół (za płaszczyznę rysunku, $\otimes$). Zewnętrzna siła przesuwa pręt w prawo ze stałą prędkością $v = 4{,}0\ \text{m/s}$ (pomijamy opór elektryczny szyn i pręta oraz tarcie). a) Oblicz wartość siły elektromotorycznej indukcji $\mathcal{E}_{\text{ind}}$, natężenie prądu indukcyjnego $I$ oraz określ kierunek prądu płynącego w pręcie, uzasadniając go regułą Lenza. b) Oblicz wartość zewnętrznej siły ciągnącej $F_{\text{zew}}$ potrzebnej do utrzymania stałej prędkości pręta oraz wykaż rachunkiem, że moc mechaniczna tej siły $P_{\text{mech}}$ jest dokładnie równa mocy cieplnej $P_R$ wydzielanej w oporniku.'
hint: 'W podpunkcie a) w czasie $\Delta t$ pole prostokątnej pętli rośnie o $\Delta S = l \cdot v \Delta t$, więc $\mathcal{E}_{\text{ind}} = \frac{\Delta\Phi}{\Delta t} = B l v$. Ponieważ strumień skierowany za płaszczyznę ($\otimes$) **rośnie**, pole indukcyjne $\vec{B}_{\text{ind}}$ musi być skierowane przed płaszczyznę ($\odot$). W podpunkcie b) na pręt z prądem $I$ w polu $B$ działa siła elektrodynamiczna $F_{\text{ed}} = B I l$ hamująca jego ruch (w lewo).'
idea: 'Pręt przesuwany na szynach w polu magnetycznym jest najprostszym modelem prądnicy elektrycznej – łączy prawo Faradaya, regułę Lenza, siłę elektrodynamiczną i zasadę zachowania energii (moc mechaniczna przechodzi w $100\%$ w moc cieplną prądu).'
parts:
  - label: 'a) SEM indukcji, natężenie i kierunek prądu indukcyjnego'
    task: '\mathcal{E}_{\text{ind}} = \;?, \quad I = \;?'
    steps:
      - text: 'Pręt przesuwający się w prawo z prędkością $v$ zwiększa pole powierzchni prostokątnej pętli zamkniętej przez opornik w tempie $\frac{\Delta S}{\Delta t} = l v$. Ponieważ linie pola $\vec{B}$ są prostopadłe do płaszczyzny pętli ($\cos 0^\circ = 1$), z prawa indukcji Faradaya otrzymujemy:'
        eq: '\begin{gathered} \mathcal{E}_{\text{ind}} = \frac{\Delta \Phi}{\Delta t} = \frac{B \Delta S}{\Delta t} = B l v \\ = 0{,}80\ \text{T} \cdot 0{,}50\ \text{m} \cdot 4{,}0\ \text{m/s} = 1{,}6\ \text{V} \end{gathered}'
        op: 'Obliczamy natężenie prądu indukcyjnego w pętli z prawa Ohma $I = \frac{\mathcal{E}_{\text{ind}}}{R}$'
        why: 'Opór szyn i pręta pomijamy, więc jedynym oporem w obwodzie jest opornik $R = 2{,}0\ \Omega$; sprawdzamy jednostki: $1\ \text{T}\cdot\text{m}\cdot(\text{m/s}) = 1\ \text{Wb/s} = 1\ \text{V}$.'
      - eq: 'I = \frac{\mathcal{E}_{\text{ind}}}{R} = \frac{1{,}6\ \text{V}}{2{,}0\ \Omega} = 0{,}80\ \text{A}'
        op: 'Wyznaczamy kierunek prądu indukcyjnego z reguły Lenza i reguły prawej dłoni'
        why: 'Strumień pola zewnętrznego ($\otimes$, za płaszczyznę) rośnie w miarę oddalania się pręta w prawo. Z reguły Lenza prąd indukcyjny musi wytworzyć wewnątrz pętli własne pole $\vec{B}_{\text{ind}}$ skierowane przed płaszczyznę ($\odot$), aby przeciwdziałać temu wzrostowi. Z reguły prawej dłoni (kciuk ku obserwatorowi $\odot$) palce wskazują obieg przeciwny do ruchu wskazówek zegara – czyli **w pręcie prąd płynie w górę**.'
    final: '\mathcal{E}_{\text{ind}} = 1{,}6\ \text{V}, \quad I = 0{,}80\ \text{A}\ \ (\text{w pręcie w górę})'
  - label: 'b) Siła ciągnąca i bilans mocy mechanicznej oraz cieplnej'
    task: 'F_{\text{zew}} = \;?, \quad P_{\text{mech}} = P_R = \;?'
    steps:
      - text: 'Na pręt długości $l$ z prądem $I$ płynącym w górę w polu magnetycznym $\vec{B}$ skierowanym za płaszczyznę ($\otimes$) działa siła elektrodynamiczna o wartości $F_{\text{ed}} = B I l \sin 90^\circ = B I l$. Z reguły lewej dłoni (linie $\vec{B}$ wchodzą w dłoń, palce w górę zgodnie z prądem) kciuk wskazuje **w lewo** – siła elektrodynamiczna hamuje pręt (w pełnej zgodzie z regułą Lenza!). Aby pręt poruszał się ze stałą prędkością ($a = 0$), siła zewnętrzna musi zrównoważyć siłę elektrodynamiczną:'
        eq: '\begin{gathered} F_{\text{zew}} = F_{\text{ed}} = B I l \\ = 0{,}80\ \text{T} \cdot 0{,}80\ \text{A} \cdot 0{,}50\ \text{m} = 0{,}32\ \text{N} \end{gathered}'
        op: 'Obliczamy moc mechaniczną siły zewnętrznej $P_{\text{mech}} = F_{\text{zew}} v$ oraz moc cieplną wydzielaną na oporniku $P_R = I^2 R$'
        why: 'Porównanie obu mocy bezpośrednio weryfikuje zasadę zachowania energii: praca mechaniczna wykonana przeciwko sile elektrodynamicznej w całości zasila prąd indukcyjny.'
      - eq: '\begin{gathered} P_{\text{mech}} = F_{\text{zew}} \cdot v = 0{,}32\ \text{N} \cdot 4{,}0\ \text{m/s} \\ P_R = I^2 R = (0{,}80\ \text{A})^2 \cdot 2{,}0\ \Omega \end{gathered}'
        op: 'Wykonujemy mnożenia i stwierdzamy dokładną równość obu mocy (zapis na literach: $F_{\text{zew}} v = \frac{B^2 l^2 v^2}{R} = \frac{\mathcal{E}_{\text{ind}}^2}{R} = I^2 R$)'
        why: 'Zasada zachowania energii potwierdza także regułę Lenza: gdyby prąd płynął w przeciwną stronę, siła elektrodynamiczna sama przyspieszałaby pręt, tworząc perpetuum mobile!'
    final: 'F_{\text{zew}} = 0{,}32\ \text{N}, \quad P_{\text{mech}} = P_R = 1{,}28\ \text{W}'
result: 'SEM indukcji wynosi $1{,}6\ \text{V}$, prąd $0{,}80\ \text{A}$ płynie w pręcie w górę (przeciwnie do wskazówek zegara w pętli), do utrzymania stałej prędkości potrzeba siły $0{,}32\ \text{N}$, a moc mechaniczna $1{,}28\ \text{W}$ równa się dokładnie mocy cieplnej na oporniku.'
```

```reveal
title: 'Zadanie 3: Dwa przypadki powiększenia w cienkiej soczewce oraz siatka dyfrakcyjna'
prompt: 'a) Przed cienką soczewką skupiającą o ogniskowej $f = 15\ \text{cm}$ ustawiono świecący przedmiot tak, aby uzyskać obraz dokładnie $3$-krotnie powiększony ($p = 3{,}0$). Wyznacz **obie** możliwe odległości przedmiotu od soczewki ($x_1$ dla obrazu rzeczywistego oraz $x_2$ dla obrazu pozornego) wraz z odpowiadającymi im odległościami obrazu $y_1$ i $y_2$. b) Na siatkę dyfrakcyjną o $N = 500\ \text{rys/mm}$ pada prostopadle wiązka światła monochromatycznego o długości fali $\lambda = 600\ \text{nm}$. Oblicz sinus kąta ugięcia dla prążka drugiego rzędu ($\sin\theta_2$), maksymalny rząd widma $n_{\max}$ oraz całkowitą liczbę jasnych prążków na płaskim ekranie.'
hint: 'W podpunkcie a) w równaniu $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$ dla obrazu rzeczywistego podstaw $y_1 = +3x_1$, a dla obrazu pozornego (działanie jak lupa!) podstaw $y_2 = -3x_2$ z wyraźnym znakiem minus! W podpunkcie b) wyznacz najpierw stałą siatki $d = \frac{1\ \text{mm}}{500} = 2000\ \text{nm}$ i sprawdź nierówność $\sin\theta_n = \frac{n\lambda}{d} < 1$.'
idea: 'Podpunkt a) trenuje kluczową maturalną konwencję znaków w równaniu soczewki cienkiej, a podpunkt b) – bezbłędne przeliczanie rys na milimetr na stałą siatki i zliczanie prążków obu stron widma razem z prążkiem zerowym.'
parts:
  - label: 'a) Obie odległości przedmiotu dające powiększenie p = 3,0'
    task: 'x_1, y_1 = \;?, \quad x_2, y_2 = \;?'
    steps:
      - text: 'Przypadek 1 – obraz rzeczywisty ($y_1 > 0$). Ze wzoru na powiększenie $p = \frac{|y_1|}{x_1} = 3$ mamy $y_1 = +3 x_1$. Podstawiamy do równania cienkiej soczewki $\frac{1}{f} = \frac{1}{x_1} + \frac{1}{y_1}$:'
        eq: '\begin{gathered} \frac{1}{f} = \frac{1}{x_1} + \frac{1}{3 x_1} = \frac{3 + 1}{3 x_1} = \frac{4}{3 x_1} \\ \implies x_1 = \frac{4}{3} f = \frac{4}{3} \cdot 15\ \text{cm} = 20\ \text{cm} \end{gathered}'
        op: 'Obliczamy $y_1 = +3x_1$ oraz rozpatrujemy przypadek 2 – obraz pozorny ($y_2 < 0$), dla którego $y_2 = -3 x_2$'
        why: 'Wartość $x_1 = 20\ \text{cm}$ leży w przedziale $f < x_1 < 2f$ ($15\ \text{cm} < 20\ \text{cm} < 30\ \text{cm}$), co zgadza się z konstrukcją obrazu rzeczywistego powiększonego!'
      - eq: '\begin{gathered} y_1 = +3 \cdot 20\ \text{cm} = +60\ \text{cm} \\ \frac{1}{f} = \frac{1}{x_2} + \frac{1}{-3 x_2} = \frac{3 - 1}{3 x_2} = \frac{2}{3 x_2} \end{gathered}'
        op: 'Wyznaczamy $x_2 = \frac{2}{3} f$ oraz odpowiadającą mu odległość obrazu pozornego $y_2 = -3 x_2$'
        why: 'Wartość $x_2 = 10\ \text{cm}$ spełnia warunek $x_2 < f$ ($10\ \text{cm} < 15\ \text{cm}$), czyli soczewka działa jako lupa i tworzy obraz pozorny po tej samej stronie co przedmiot.'
    final: '\begin{gathered} \text{Rzeczywisty: } x_1 = 20\ \text{cm}, \quad y_1 = +60\ \text{cm} \\ \text{Pozorny: } x_2 = 10\ \text{cm}, \quad y_2 = -30\ \text{cm} \end{gathered}'
  - label: 'b) Kąt ugięcia 2. rzędu, maksymalny rząd widma i liczba prążków na siatce'
    task: '\sin\theta_2 = \;?, \quad n_{\max} = \;?, \quad N_{\text{prążków}} = \;?'
    steps:
      - text: 'Wyznaczamy stałą siatki dyfrakcyjnej $d$ w metrach i nanometrach:'
        eq: 'd = \frac{1\ \text{mm}}{500} = \frac{10^{-3}\ \text{m}}{500} = 2{,}00 \cdot 10^{-6}\ \text{m} = 2000\ \text{nm}'
        op: 'Podstawiamy $n = 2$, $\lambda = 600\ \text{nm}$ i $d = 2000\ \text{nm}$ do równania siatki $d\sin\theta_n = n\lambda$'
        why: 'W ilorazie $\frac{n\lambda}{d}$ nanometry skracają się, więc nie trzeba ręcznie przepisywać potęg $10^{-9}$.'
      - eq: '\sin\theta_2 = \frac{2 \lambda}{d} = \frac{2 \cdot 600\ \text{nm}}{2000\ \text{nm}} = \frac{1200}{2000} = 0{,}60'
        op: 'Wyznaczamy maksymalny rząd widma z warunku $\sin\theta_n < 1$ dla płaskiego ekranu'
        why: 'Kąt ugięcia drugiego rzędu to $\theta_2 = \arcsin(0{,}60) \approx 36{,}9^\circ$. Sprawdzamy, dla jakiej największej liczby całkowitej $n$ zachodzi $n\lambda < d$.'
      - eq: '\begin{gathered} n < \frac{d}{\lambda} = \frac{2000\ \text{nm}}{600\ \text{nm}} \approx 3{,}33 \implies n_{\max} = 3 \\ N_{\text{prążków}} = 2 n_{\max} + 1 = 2 \cdot 3 + 1 \end{gathered}'
        op: 'Sprawdzamy jeszcze $\sin\theta_3 = \frac{3 \cdot 600}{2000} = 0{,}90 < 1$ i zliczamy wszystkie prążki'
        why: 'Ponieważ $\sin\theta_3 = 0{,}90 < 1$ ($\theta_3 \approx 64{,}2^\circ$), oba prążki trzeciego rzędu padają na płaski ekran – łącznie widzimy prążek zerowy oraz po $3$ prążki z każdej strony.'
    final: '\begin{gathered} \sin\theta_2 = 0{,}60\ (\theta_2 \approx 36{,}9^\circ) \\ n_{\max} = 3, \quad N_{\text{prążków}} = 7 \end{gathered}'
result: 'Obraz 3-krotnie powiększony powstaje dla $x_1 = 20\ \text{cm}$ (rzeczywisty, $y_1 = +60\ \text{cm}$) oraz dla $x_2 = 10\ \text{cm}$ (pozorny, $y_2 = -30\ \text{cm}$). Na siatce $500\ \text{rys/mm}$ światło $600\ \text{nm}$ daje $\sin\theta_2 = 0{,}60$, maksymalny rząd $n_{\max} = 3$ i łącznie $7$ jasnych prążków.'
```

```reveal
title: 'Zadanie 4: Wykres napięcia hamowania od częstotliwości i przejście w atomie wodoru'
prompt: 'W doświadczeniu badającym zjawisko fotoelektryczne na katodzie z pewnego metalu dopasowano prostą do wykresu zależności napięcia hamowania $U_h$ od częstotliwości światła $f$. Dwa szeroko rozstawione punkty leżące na tej prostej mają współrzędne: $P_1(f_1 = 6{,}0 \cdot 10^{14}\ \text{Hz};\; U_{h1} = 0{,}38\ \text{V})$ oraz $P_2(f_2 = 1{,}0 \cdot 10^{15}\ \text{Hz};\; U_{h2} = 2{,}04\ \text{V})$. Przyjmujemy ładunek elementarny $e = 1{,}602 \cdot 10^{-19}\ \text{C}$ oraz poziomy energetyczne atomu wodoru $E_n = -\frac{13{,}60\ \text{eV}}{n^2}$. a) Wyznacz z nachylenia prostej $U_h(f)$ doświadczalną wartość stałej Plancka $h_{\text{dośw}}$, a następnie oblicz pracę wyjścia elektronu z tego metalu $W$ (w elektronowoltach) oraz częstotliwość graniczną $f_{\text{gr}}$. b) Sprawdź obliczeniami, czy foton wyemitowany przez atom wodoru w przejściu serii Balmera ze stanu $n = 4$ do $n = 2$ wywoła na tej katodzie zjawisko fotoelektryczne, a jeśli tak – podaj maksymalną energię kinetyczną fotoelektronów.'
hint: 'W podpunkcie a) podziel równanie Einsteina–Millikana $e U_h = hf - W$ przez $e$: otrzymasz $U_h = \frac{h}{e} f - \frac{W}{e}$, więc nachylenie prostej wynosi $\frac{\Delta U_h}{\Delta f} = \frac{h_{\text{dośw}}}{e}$. Pracę wyjścia $W$ w elektronowoltach łatwo wyznaczyć wprost ze wzoru $W = \left(\frac{h_{\text{dośw}}}{e} f_2 - U_{h2}\right) \cdot e$. W podpunkcie b) policz $E_{\text{fot}} = E_4 - E_2$ i porównaj z $W$.'
idea: 'Zadanie odwzorowuje historyczne doświadczenie Millikana, które z jednego wykresu liniowego $U_h(f)$ wyznacza jednocześnie uniwersalną stałą Plancka $h$ i indywidualną pracę wyjścia badanego metalu $W$, a potem testuje ten próg na konkretnej linii widmowej wodoru.'
parts:
  - label: 'a) Wyznaczenie stałej Plancka, pracy wyjścia W i częstotliwości granicznej'
    task: 'h_{\text{dośw}} = \;?, \quad W = \;?, \quad f_{\text{gr}} = \;?'
    steps:
      - text: 'Przekształcamy równanie Einsteina–Millikana $hf = W + eU_h$ do postaci kierunkowej prostej $U_h(f)$:'
        eq: 'U_h(f) = \frac{h}{e} \cdot f - \frac{W}{e} \implies a_{\text{pr}} = \frac{\Delta U_h}{\Delta f} = \frac{h_{\text{dośw}}}{e}'
        op: 'Obliczamy współczynnik kierunkowy $a_{\text{pr}}$ z punktów $P_1$ i $P_2$ (pamiętając, że $1{,}0 \cdot 10^{15}\ \text{Hz} = 10{,}0 \cdot 10^{14}\ \text{Hz}$)'
        why: 'Sprowadzenie obu częstotliwości do tej samej potęgi $10^{14}$ chroni przed pomyłką przy odejmowaniu.'
      - eq: '\begin{gathered} a_{\text{pr}} = \frac{2{,}04\ \text{V} - 0{,}38\ \text{V}}{10{,}0 \cdot 10^{14}\ \text{Hz} - 6{,}0 \cdot 10^{14}\ \text{Hz}} \\ = \frac{1{,}66\ \text{V}}{4{,}0 \cdot 10^{14}\ \text{s}^{-1}} = 4{,}15 \cdot 10^{-15}\ \text{V}\cdot\text{s} \end{gathered}'
        op: 'Mnożymy nachylenie $a_{\text{pr}}$ przez ładunek elementarny $e$, aby wyznaczyć $h_{\text{dośw}}$'
        why: 'Kontrola jednostek: $\text{C}\cdot\text{V}\cdot\text{s} = \text{J}\cdot\text{s}$ – dokładna jednostka stałej Plancka (a wartość $6{,}65 \cdot 10^{-34}$ jest znakomicie zgodna z tablicową $6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$).'
      - eq: '\begin{gathered} h_{\text{dośw}} = e \cdot a_{\text{pr}} \\ = 1{,}602 \cdot 10^{-19}\ \text{C} \cdot 4{,}15 \cdot 10^{-15}\ \text{V}\cdot\text{s} \\ \approx 6{,}65 \cdot 10^{-34}\ \text{J}\cdot\text{s} \end{gathered}'
        op: 'Wyznaczamy pracę wyjścia $W$ w elektronowoltach (korzystając z $W/e = a_{\text{pr}} f_2 - U_{h2}$) oraz zapisujemy iloraz na częstotliwość graniczną $f_{\text{gr}} = \frac{W/e}{a_{\text{pr}}}$'
        why: 'Dla kontroli sprawdzamy punkt $P_1$: $4{,}15 \cdot 10^{-15} \cdot 6{,}0 \cdot 10^{14} - 0{,}38 = 2{,}49 - 0{,}38 = 2{,}11\ \text{V}$ – identyczny wynik (taka praca wyjścia $2{,}1\ \text{eV}$ odpowiada cezowi!).'
      - eq: '\begin{gathered} \frac{W}{e} = 4{,}15 \cdot 10^{-15}\ \text{V}\cdot\text{s} \cdot 1{,}0 \cdot 10^{15}\ \text{s}^{-1} - 2{,}04\ \text{V} = 2{,}11\ \text{V} \\ f_{\text{gr}} = \frac{2{,}11\ \text{V}}{4{,}15 \cdot 10^{-15}\ \text{V}\cdot\text{s}} \end{gathered}'
        op: 'Odczytujemy pracę wyjścia $W = 2{,}11\ \text{eV}$ i wykonujemy dzielenie na częstotliwość graniczną $f_{\text{gr}}$'
        why: 'Ze wzoru $\lambda_{\max} = c/f_{\text{gr}}$ dla $5{,}08 \cdot 10^{14}\ \text{Hz}$ otrzymujemy około $590\ \text{nm}$. To światło żółte, blisko granicy z pomarańczowym.'
    final: '\begin{gathered} h_{\text{dośw}} \approx 6{,}65 \cdot 10^{-34}\ \text{J}\cdot\text{s} \\ W = 2{,}11\ \text{eV}, \quad f_{\text{gr}} \approx 5{,}08 \cdot 10^{14}\ \text{Hz} \end{gathered}'
  - label: 'b) Test fotoefektu dla linii Balmera n = 4 → 2 atomu wodoru'
    task: 'E_{\text{fot}} \stackrel{?}{>} W, \quad E_{k,\max} = \;?'
    steps:
      - text: 'Obliczamy energie poziomów $n = 4$ oraz $n = 2$ atomu wodoru i energię wyemitowanego fotonu:'
        eq: '\begin{gathered} E_4 = -\frac{13{,}60\ \text{eV}}{4^2} = -0{,}85\ \text{eV}, \qquad E_2 = -\frac{13{,}60\ \text{eV}}{2^2} = -3{,}40\ \text{eV} \\ E_{\text{fot}} = E_4 - E_2 = -0{,}85\ \text{eV} - (-3{,}40\ \text{eV}) = 2{,}55\ \text{eV} \end{gathered}'
        op: 'Porównujemy energię fotonu $E_{\text{fot}} = 2{,}55\ \text{eV}$ z pracą wyjścia $W = 2{,}11\ \text{eV}$ i obliczamy $E_{k,\max} = E_{\text{fot}} - W$'
        why: 'Ponieważ $2{,}55\ \text{eV} > 2{,}11\ \text{eV}$, energia pojedynczego fotonu niebieskozielonej linii $H_\beta$ przekracza pracę wyjścia i fotoefekt zachodzi.'
    final: 'E_{\text{fot}} = 2{,}55\ \text{eV} > 2{,}11\ \text{eV}\ (\text{TAK}), \quad E_{k,\max} = 0{,}44\ \text{eV}'
result: 'Z wykresu otrzymujemy $h_{\text{dośw}} \approx 6{,}65 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $W = 2{,}11\ \text{eV}$ i $f_{\text{gr}} \approx 5{,}08 \cdot 10^{14}\ \text{Hz}$. Foton przejścia $n = 4 \to 2$ ($2{,}55\ \text{eV}$) wywoła na tej katodzie zjawisko fotoelektryczne, a maksymalna energia kinetyczna fotoelektronów wyniesie $0{,}44\ \text{eV}$.'
```

```reveal
title: 'Zadanie 5: Relatywistyczny proton, synteza deuteru i pułapka liczby jąder rozpadłych'
prompt: 'a) Proton o energii spoczynkowej $E_0 = m_p c^2 = 938{,}3\ \text{MeV}$ porusza się w akceleratorze z prędkością $v = 0{,}60\,c$. Oblicz jego czynnik Lorentza $\gamma$ oraz relatywistyczną energię kinetyczną $E_k$ w $\text{MeV}$. b) W jednej z reakcji syntezy termojądrowej deuteru ${}^{2}_{1}\text{H} + {}^{2}_{1}\text{H} \to {}^{3}_{2}\text{He} + {}^{1}_{0}\text{n}$ masy spoczynkowe cząstek wynoszą: $m_{\text{D}} = 2{,}01355\ \text{u}$, $m_{\text{He}} = 3{,}01493\ \text{u}$, $m_n = 1{,}00866\ \text{u}$ ($1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$). Oblicz energię wydzieloną $Q$ w pojedynczym akcie syntezy (w $\text{MeV}$). c) Próbka izotopu promieniotwórczego o czasie połowicznego rozpadu $T = 6{,}0\ \text{h}$ zawierała początkowo $N_0 = 1{,}6 \cdot 10^{12}$ jąder. Oblicz, ile jąder **rozpadło się** w ciągu pierwszych $t = 18\ \text{h}$.'
hint: 'W podpunkcie a) dla $v/c = 0{,}60$ wykorzystaj trójkę pitagorejską: $\sqrt{1 - 0{,}36} = 0{,}80$, więc $\gamma = 1{,}25$ i $E_k = 0{,}25 E_0$. W podpunkcie b) pamiętaj o podwojeniu masy deuteru ($2 m_{\text{D}}$) po stronie substratów! W podpunkcie c) uważaj na pułapkę nr 8: oblicz najpierw liczbę jąder pozostałych $N(18\ \text{h})$, a potem odejmij ją od $N_0$, aby dostać liczbę jąder **rozpadłych** $\Delta N$.'
idea: 'Trzy szybkie, niezależne testy z finałowego działu kursu – sprawdzają biegłość w obliczaniu czynnika Lorentza, dokładność rachunkową w bilansie masy reakcji jądrowej oraz uważne czytanie poleceń w prawie rozpadu promieniotwórczego.'
parts:
  - label: 'a) Czynnik Lorentza i relatywistyczna energia kinetyczna protonu'
    task: '\gamma = \;?, \quad E_k = \;?'
    steps:
      - text: 'Obliczamy czynnik Lorentza $\gamma$ dla prędkości $v = 0{,}60\,c$:'
        eq: '\begin{gathered} \gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}} = \frac{1}{\sqrt{1 - 0{,}60^2}} \\ = \frac{1}{\sqrt{0{,}64}} = \frac{1}{0{,}80} = 1{,}25 \end{gathered}'
        op: 'Obliczamy relatywistyczną energię kinetyczną $E_k = (\gamma - 1)E_0$'
        why: 'Przy prędkości $0{,}60\,c$ energia kinetyczna stanowi dokładnie jedną czwartą energii spoczynkowej protonu (wzór klasyczny dałby błędne $0{,}18 E_0 \approx 169\ \text{MeV}$).'
      - eq: '\begin{gathered} E_k = (\gamma - 1) E_0 = (1{,}25 - 1) \cdot 938{,}3\ \text{MeV} \\ = 0{,}25 \cdot 938{,}3\ \text{MeV} \end{gathered}'
        op: 'Wykonujemy mnożenie ($234{,}575\ \text{MeV}$) i zaokrąglamy wynik do czterech cyfr znaczących zgodnie z precyzją danej $E_0$'
        why: 'Wartość ok. $235\ \text{MeV}$ to typowa energia wiązki protonowej stosowanej w terapii protonowej nowotworów.'
    final: '\gamma = 1{,}25, \quad E_k \approx 234{,}6\ \text{MeV}'
  - label: 'b) Bilans energetyczny reakcji syntezy deuteru'
    task: 'Q = \;?'
    steps:
      - text: 'Obliczamy różnicę sumy mas substratów ($2 m_{\text{D}}$) i sumy mas produktów ($m_{\text{He}} + m_n$):'
        eq: '\begin{gathered} \Delta m = 2 m_{\text{D}} - (m_{\text{He}} + m_n) \\ = 2 \cdot 2{,}01355\ \text{u} - (3{,}01493\ \text{u} + 1{,}00866\ \text{u}) \end{gathered}'
        op: 'Obliczamy obie sumy ($4{,}02710\ \text{u}$ i $4{,}02359\ \text{u}$) i odejmujemy je'
        why: 'Dodatnia różnica $\Delta m > 0$ potwierdza, że synteza lekkich jąder deuteru w hel-3 jest reakcją egzoenergetyczną.'
      - eq: '\Delta m = 4{,}02710\ \text{u} - 4{,}02359\ \text{u} = 0{,}00351\ \text{u}'
        op: 'Mnożymy ubytek masy $\Delta m$ przez równoważnik $931{,}5\ \text{MeV/u}$'
        why: 'Jednostki $\text{u}$ skracają się, dając bezpośrednio energię wydzieloną $Q$ w megaelektronowoltach.'
      - eq: 'Q = \Delta m \cdot c^2 = 0{,}00351\ \text{u} \cdot 931{,}5\ \frac{\text{MeV}}{\text{u}}'
        op: 'Wykonujemy mnożenie ($3{,}2696\ \text{MeV}$) i zaokrąglamy wynik do trzech cyfr znaczących (tyle ma $\Delta m = 0{,}00351\ \text{u}$)'
        why: 'Wynik $3{,}27\ \text{MeV}$ zgadza się z tablicową wartością energii reakcji $\text{D–D}$.'
    final: 'Q \approx 3{,}27\ \text{MeV}'
  - label: 'c) Liczba jąder, które rozpadły się w ciągu 18 godzin'
    task: '\Delta N = \;?'
    steps:
      - text: 'Wyznaczamy liczbę okresów połowicznego rozpadu $k = \frac{t}{T} = \frac{18\ \text{h}}{6{,}0\ \text{h}} = 3$ oraz liczbę jąder **pozostałych** po $18\ \text{h}$:'
        eq: '\begin{gathered} N(18\ \text{h}) = N_0 \left(\frac{1}{2}\right)^3 \\ = 1{,}6 \cdot 10^{12} \cdot \frac{1}{8} = 0{,}20 \cdot 10^{12} = 2{,}0 \cdot 10^{11} \end{gathered}'
        op: 'Odejmujemy liczbę jąder pozostałych $N(18\ \text{h})$ od liczby początkowej $N_0$, aby obliczyć liczbę jąder **rozpadłych** $\Delta N$'
        why: 'Po $3$ okresach połowicznego rozpadu pozostaje $\frac{1}{8}$ jąder, więc rozpadowi uległo aż $\frac{7}{8} = 87{,}5\%$ próbki!'
      - eq: '\begin{gathered} \Delta N = N_0 - N(18\ \text{h}) \\ = 1{,}6 \cdot 10^{12} - 0{,}20 \cdot 10^{12} \end{gathered}'
        op: 'Wykonujemy odejmowanie przy wspólnym wykładniku $10^{12}$'
        why: 'Zapisanie obu liczb z tą samą potęgą $10^{12}$ wyklucza błąd rzędu wielkości przy odejmowaniu.'
    final: '\Delta N = 1{,}4 \cdot 10^{12}\ \text{jąder}'
result: 'Dla protonu przy $0{,}60\,c$ mamy $\gamma = 1{,}25$ i $E_k = 234{,}6\ \text{MeV}$. W syntezie $\text{D} + \text{D} \to {}^{3}\text{He} + \text{n}$ wydziela się $3{,}27\ \text{MeV}$. W ciągu $18\ \text{h}$ (trzy okresy połowicznego rozpadu) rozpadło się $1{,}4 \cdot 10^{12}$ jąder.'
```

## Sprawdzian diagnostyczny cz. 2 (8 pytań)

```quiz
title: 'Powtórka maturalna cz. 2 – elektromagnetyzm, optyka, kwanty, relatywistyka i jądro'
questions:
  - question: 'Płaski kondensator powietrzny naładowano do napięcia $U_0$, a następnie **odłączono od źródła napięcia**. Jak zmienią się pojemność $C$, napięcie między okładkami $U$ oraz energia $E_C$ kondensatora, jeśli całkowicie wypełnimy przestrzeń między okładkami dielektrykiem o względnej przenikalności elektrycznej $\varepsilon_r = 3$?'
    options:
      - text: '$C$ wzrośnie $3$ razy, $U$ nie zmieni się, a $E_C$ wzrośnie $3$ razy.'
        feedback: 'To jest odpowiedź dla kondensatora **podłączonego** do baterii ($U = \text{const}$), a nie odłączonego!'
      - text: '$C$ wzrośnie $3$ razy, $U$ zmaleje $3$ razy, a $E_C$ zmaleje $3$ razy.'
        correct: true
      - text: '$C$ zmaleje $3$ razy, $U$ wzrośnie $3$ razy, a $E_C$ wzrośnie $3$ razy.'
        feedback: 'Dielektryk zawsze **zwiększa** pojemność kondensatora ($C = \varepsilon_r C_0$), a nie zmniejsza!'
      - text: '$C$ wzrośnie $3$ razy, $U$ zmaleje $3$ razy, a $E_C$ pozostanie bez zmian.'
        feedback: 'Sprawdź wzór $E_C = \frac{Q^2}{2C}$: przy stałym $Q$ trzykrotny wzrost mianownika $C$ zmniejsza energię trzykrotnie (dielektryk zostaje wciągnięty między okładki przez siły pola!).'
    explanation: |
      Po odłączeniu od baterii ładunek na okładkach pozostaje stały ($Q = \text{const}$). Pojemność rośnie do $C' = 3 C_0$, więc napięcie spada do $U' = \frac{Q}{C'} = \frac{U_0}{3}$, a energia spada do $E_C' = \frac{Q^2}{2 C'} = \frac{E_{C0}}{3}$.
  - question: 'Do baterii o sile elektromotorycznej $\mathcal{E} = 9{,}0\ \text{V}$ i oporze wewnętrznym $r_w = 1{,}0\ \Omega$ podłączono opornik o oporze $R = 8{,}0\ \Omega$. Ile wynosi napięcie $U$ wskazane przez idealny woltomierz włączony równolegle do zacisków baterii?'
    options:
      - text: '$9{,}0\ \text{V}$'
        feedback: '$9{,}0\ \text{V}$ woltomierz wskazałby tylko przy rozwartym obwodzie ($I = 0$), gdy brak spadku napięcia na oporze wewnętrznym $r_w$.'
      - text: '$1{,}0\ \text{V}$'
        feedback: '$1{,}0\ \text{V} = I r_w$ to spadek napięcia **wewnątrz** baterii, a nie napięcie na jej zaciskach zewnętrznych!'
      - text: '$7{,}0\ \text{V}$'
        feedback: 'Policz poprawnie natężenie prądu: $I = \frac{9{,}0}{8{,}0 + 1{,}0} = 1{,}0\ \text{A}$, skąd spadek wewnętrzny to $1{,}0\ \text{V}$, a nie $2{,}0\ \text{V}$.'
      - text: '$8{,}0\ \text{V}$'
        correct: true
    explanation: |
      Natężenie prądu w obwodzie wynosi $I = \frac{\mathcal{E}}{R + r_w} = \frac{9{,}0\ \text{V}}{8{,}0\ \Omega + 1{,}0\ \Omega} = 1{,}0\ \text{A}$. Napięcie na zaciskach baterii to $U = \mathcal{E} - I r_w = 9{,}0\ \text{V} - 1{,}0\ \text{A} \cdot 1{,}0\ \Omega = 8{,}0\ \text{V}$ (co jest również równe $I R = 1{,}0 \cdot 8{,}0 = 8{,}0\ \text{V}$).
  - question: 'Proton wpada prostopadle do linii jednorodnego pola magnetycznego o indukcji $\vec{B}$ z prędkością o wartości $v_0$ i porusza się w tym polu po okręgu o promieniu $R$. Jak zmieniają się w trakcie tego ruchu energia kinetyczna protonu $E_k$ oraz promień toru $R$, jeśli podwoimy prędkość początkową protonu do $2 v_0$?'
    options:
      - text: 'Podczas ruchu w polu $E_k$ jest stała, a podwojenie prędkości do $2 v_0$ powiększa promień okręgu $2$ razy ($R'' = 2R$).'
        correct: true
      - text: 'Podczas ruchu w polu $E_k$ rośnie, a podwojenie prędkości powiększa promień okręgu $4$ razy.'
        feedback: 'Siła Lorentza jest zawsze prostopadła do prędkości, więc nie wykonuje pracy ($E_k = \text{const}$), a z $R = \frac{mv}{qB}$ promień jest proporcjonalny do pierwszej potęgi $v$, a nie do $v^2$!'
      - text: 'Podczas ruchu w polu $E_k$ jest stała, a podwojenie prędkości zmniejsza promień okręgu $2$ razy.'
        feedback: 'Szybszą cząstkę trudniej zakrzywić polem magnetycznym, więc jej tor ma większy promień ($R = \frac{mv}{qB}$).'
      - text: 'Podczas ruchu w polu $E_k$ jest stała, a promień okręgu nie zależy od prędkości $v_0$.'
        feedback: 'Od prędkości nie zależy **okres obiegu** $T = \frac{2\pi m}{qB}$, natomiast promień okręgu $R = \frac{mv}{qB}$ rośnie liniowo z $v$!'
    explanation: |
      Siła Lorentza działa zawsze prostopadle do wektora prędkości, więc nie wykonuje pracy – energia kinetyczna i wartość prędkości protonu są stałe. Z równania $qvB = \frac{mv^2}{R}$ wynika $R = \frac{mv}{qB}$, zatem dwukrotnie większa prędkość daje dwukrotnie większy promień okręgu.
  - question: 'Biegun północny ($N$) magnesu sztabkowego jest **oddalany** od nieruchomej, zamkniętej metalowej pętli (zwiniętego pierścienia z drutu). Jak oddziałuje pętla z oddalanym magnesem zgodnie z regułą Lenza?'
    options:
      - text: 'Odpycha magnes, ponieważ w pętli zawsze indukuje się taki sam biegun jak zbliżany biegun magnesu.'
        feedback: 'Biegun tego samego znaku (odpychanie) powstaje przy **zbliżaniu** magnesu, gdy strumień rośnie; tutaj magnes jest **oddalany** i strumień maleje!'
      - text: 'Nie oddziałuje z magnesem, bo prąd indukuje się tylko podczas zbliżania magnesu.'
        feedback: 'SEM indukcji powstaje przy **każdej** zmianie strumienia magnetycznego – zarówno przy jego wzroście, jak i przy spadku.'
      - text: 'Przyciąga magnes, ponieważ prąd indukcyjny przeciwdziała maleniu strumienia i tworzy od strony magnesu biegun południowy ($S$).'
        correct: true
      - text: 'Odpycha magnes z siłą proporcjonalną do kwadratu odległości.'
        feedback: 'Przeciwdziałanie oddalaniu magnesu oznacza powstanie siły **przyciągającej** (hamującej oddalanie), a nie odpychającej.'
    explanation: |
      Oddalanie bieguna $N$ powoduje **malenie** strumienia pola magnetycznego przenikającego pętlę. Z reguły Lenza prąd indukcyjny płynie tak, by przeciwdziałać tej zmianie – czyli wzmacnia słabnące pole i wytwarza od strony magnesu biegun południowy $S$, który **przyciąga** oddalany biegun $N$.
  - question: 'Światło białe przechodzi przez szklany pryzmat, a w drugim doświadczeniu pada prostopadle na siatkę dyfrakcyjną. Która barwa światła – czerwona ($\lambda \approx 680\ \text{nm}$) czy fioletowa ($\lambda \approx 400\ \text{nm}$) – ulega większemu odchyleniu od pierwotnego kierunku w pryzmacie, a która w pierwszym rzędzie widma siatki dyfrakcyjnej?'
    options:
      - text: 'W obu przyrządach silniej odchyla się światło fioletowe.'
        feedback: 'Na siatce dyfrakcyjnej $\sin\theta_1 = \frac{\lambda}{d}$, więc większa długość fali daje **większy** kąt ugięcia!'
      - text: 'W obu przyrządach silniej odchyla się światło czerwone.'
        feedback: 'W pryzmacie szkło ma większy współczynnik załamania $n$ dla krótszych fal (dyspersja normalna), więc silniej załamuje się światło fioletowe.'
      - text: 'W pryzmacie silniej odchyla się czerwone, a na siatce fioletowe.'
        feedback: 'Odwrotnie! W pryzmacie decyduje $n_{\text{fiol}} > n_{\text{czerw}}$, a na siatce $\lambda_{\text{czerw}} > \lambda_{\text{fiol}}$.'
      - text: 'W pryzmacie silniej odchyla się światło fioletowe, a na siatce dyfrakcyjnej silniej ugina się światło czerwone.'
        correct: true
    explanation: |
      W szkle współczynnik załamania rośnie ze spadkiem długości fali ($n_{\text{fiol}} > n_{\text{czerw}}$), więc w pryzmacie silniej załamuje się światło **fioletowe**. Natomiast na siatce dyfrakcyjnej kąt ugięcia spełnia warunek $\sin\theta_1 = \frac{\lambda}{d}$, więc większa długość fali oznacza większy kąt ugięcia – silniej ugina się światło **czerwone**.
  - question: 'Atom wodoru znajduje się w stanie wzbudzonym $n = 4$. Ile maksymalnie różnych długości fal (różnych linii widmowych) mogą wyemitować atomy wodoru z tego stanu podczas kaskadowych przejść do stanu podstawowego $n = 1$?'
    options:
      - text: '$3$'
        feedback: '$3$ to tylko liczba przejść bezpośrednich ze stanu $n = 4$ ($4 \to 3$, $4 \to 2$, $4 \to 1$) – pominięto przejścia wtórne ze stanów pośrednich $n = 3$ i $n = 2$!'
      - text: '$6$'
        correct: true
      - text: '$4$'
        feedback: 'Ze stanu $n = 4$ atom może przechodzić kolejno przez stany $3$, $2$ i $1$, tworząc wszystkie pary poziomów $\frac{n(n-1)}{2}$, a nie tylko $n$ przejść.'
      - text: '$12$'
        feedback: 'Policzono $n(n-1) = 12$ bez podzielenia przez $2$ (emisja następuje wyłącznie z poziomu wyższego na niższy, nie w obie strony).'
    explanation: |
      Każdej parze różnych poziomów spośród $\{1, 2, 3, 4\}$ odpowiada jedna możliwa linia emisyjna: $4 \to 3$, $4 \to 2$, $4 \to 1$, $3 \to 2$, $3 \to 1$ oraz $2 \to 1$. Ogólnie maksymalna liczba różnych fotonów wynosi $\frac{n(n-1)}{2} = \frac{4 \cdot 3}{2} = 6$.
  - question: 'Przy jakiej prędkości $v$ cząstki o niezerowej masie spoczynkowej $m$ jej relatywistyczna energia kinetyczna $E_k$ jest dokładnie równa jej energii spoczynkowej $E_0 = mc^2$?'
    options:
      - text: '$v = \frac{\sqrt{3}}{2}\,c \approx 0{,}866\,c$'
        correct: true
      - text: '$v = c$'
        feedback: 'Cząstka o niezerowej masie nie może osiągnąć prędkości $c$ – przy $v \to c$ jej energia kinetyczna dąży do nieskończoności!'
      - text: '$v = \frac{1}{\sqrt{2}}\,c \approx 0{,}707\,c$'
        feedback: 'Dla $v = \frac{1}{\sqrt{2}}c$ mamy $\gamma = \sqrt{2} \approx 1{,}41$, czyli $E_k = (\sqrt{2} - 1)E_0 \approx 0{,}41 E_0 < E_0$.'
      - text: '$v = 0{,}50\,c$'
        feedback: 'Dla $v = 0{,}50\,c$ czynnik Lorentza wynosi $\gamma = \frac{2}{\sqrt{3}} \approx 1{,}155$, więc $E_k \approx 0{,}155 E_0$.'
    explanation: |
      Warunek $E_k = E_0$ oznacza $(\gamma - 1)mc^2 = mc^2 \iff \gamma = 2$. Z definicji czynnika Lorentza:

      $$
      \frac{1}{\sqrt{1 - v^2/c^2}} = 2 \iff 1 - \frac{v^2}{c^2} = \frac{1}{4} \iff \frac{v^2}{c^2} = \frac{3}{4} \implies v = \frac{\sqrt{3}}{2}\,c \approx 0{,}866\,c
      $$
  - question: 'W reakcji jądrowej suma energii wiązania wszystkich jąder substratów wynosi $E_{w,\text{sub}} = 10{,}7\ \text{MeV}$, a suma energii wiązania produktów wynosi $E_{w,\text{prod}} = 28{,}3\ \text{MeV}$. Czy ta reakcja jest egzoenergetyczna, czy endoenergetyczna, i ile wynosi jej bilans energetyczny $Q$?'
    options:
      - text: 'Endoenergetyczna, trzeba dostarczyć $17{,}6\ \text{MeV}$.'
        feedback: 'Zastosowano znak jak dla **mas** zamiast jak dla **energii wiązania**! Większa energia wiązania produktów oznacza mniejszą masę produktów, czyli **wydzielenie** energii na zewnątrz!'
      - text: 'Egzoenergetyczna, wydziela się $39{,}0\ \text{MeV}$.'
        feedback: 'Dodano obie energie wiązania zamiast wyznaczyć ich różnicę $E_{w,\text{prod}} - E_{w,\text{sub}}$.'
      - text: 'Egzoenergetyczna, wydziela się $17{,}6\ \text{MeV}$.'
        correct: true
      - text: 'Endoenergetyczna, trzeba dostarczyć $39{,}0\ \text{MeV}$.'
        feedback: 'Produkty są znacznie silniej związane niż substraty ($28{,}3 > 10{,}7\ \text{MeV}$), więc reakcja uwalnia energię równą różnicy tych wartości.'
    explanation: |
      Większa energia wiązania jądra oznacza głębszy „dołek energetyczny” (większy deficyt masy, czyli mniejszą masę spoczynkową). Dlatego bilans energetyczny reakcji wyrażony przez energie wiązania wynosi:

      $$
      Q = E_{w,\text{prod}} - E_{w,\text{sub}} = 28{,}3\ \text{MeV} - 10{,}7\ \text{MeV} = +17{,}6\ \text{MeV} > 0
      $$

      Reakcja jest więc egzoenergetyczna (to dokładnie synteza deuteru z trytem w hel-4 i neutron!).
```

```callout
kind: podsumowanie
title: Podsumowanie części 2 i gotowość do próbnego arkusza maturalnego
text: |
  Policz liczbę poprawnych odpowiedzi uzyskanych przy pierwszej próbie (maksymalnie $8$ punktów):
  - **7–8 punktów:** świetne opanowanie drugiej połowy kursu – pewnie poruszasz się po elektromagnetyzmie, optyce i fizyce współczesnej. Czas sprawdzić się w warunkach egzaminacyjnych w [Próbnym arkuszu maturalnym cz. 1](/lekcja/pp2026-lo-4-fizyka-rozszerzony/probny-arkusz-maturalny-fizyka-rozszerzona-cz1) oraz [cz. 2](/lekcja/pp2026-lo-4-fizyka-rozszerzony/probny-arkusz-maturalny-fizyka-rozszerzona-cz2)!
  - **5–6 punktów:** bardzo dobry wynik, wymagający jedynie doszlifowania pojedynczych pułapek. Odszukaj w tabeli ośmiu pułapek lekcje odpowiadające pytaniom, które sprawiły trudność, i jeszcze raz prześledź kroki odpowiedniego zadania otwartego.
  - **0–4 punkty:** wróć na spokojnie do kluczowych fundamentów klas III i IV: [kondensatora i dielektryka](/lekcja/pp2026-lo-3-fizyka-rozszerzony/kondensator-plaski-energia-i-dielektryk), [SEM i obwodów](/lekcja/pp2026-lo-3-fizyka-rozszerzony/sem-opor-wewnetrzny-i-moc-obwodu), [indukcji Faradaya i reguły Lenza](/lekcja/pp2026-lo-3-fizyka-rozszerzony/strumien-magnetyczny-indukcja-faradaya-i-regula-lenza), [równania soczewki](/lekcja/pp2026-lo-4-fizyka-rozszerzony/soczewki-rownanie-soczewki-i-konstrukcje-obrazow), [zjawiska fotoelektrycznego](/lekcja/pp2026-lo-4-fizyka-rozszerzony/promieniowanie-termiczne-fotony-i-zjawisko-fotoelektryczne) oraz [deficytu masy i rozpadów](/lekcja/pp2026-lo-4-fizyka-rozszerzony/jadro-atomowe-deficyt-masy-i-energia-wiazania).
```
