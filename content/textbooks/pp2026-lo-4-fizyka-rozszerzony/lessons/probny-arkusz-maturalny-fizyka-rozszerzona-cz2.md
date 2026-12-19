---
title: 'Próbny arkusz maturalny z fizyki (cz. 2): elektromagnetyzm, optyka, kwanty i fizyka jądrowa'
requirements: ["VII.9", "VIII.7", "IX.11", "X.6", "X.14", "X.16", "XI.6", "XII.8", "XII.12", "XII.19"]
minutes: 90
status: recenzja
goals:
  - sprawdzisz w warunkach egzaminacyjnych opanowanie elektrostatyki, obwodów prądu stałego, indukcji elektromagnetycznej, optyki geometrycznej i falowej, fizyki kwantowej oraz jądrowej,
  - przećwiczysz precyzyjną pracę ze znakami w regule Lenza, konwencją soczewek, odczytem wykresów U(I) oraz Uh(f), logarytmami w prawie rozpadu i bilansem pędu przy anihilacji par,
  - ocenisz samodzielnie drugą połowę próbnego arkusza (0–30 pkt) i połączysz ją z wynikiem części 1 w pełny wynik maturalny (0–60 pkt),
  - zweryfikujesz przekrojową wiedzę z całego czteroletniego kursu fizyki rozszerzonej w dziesięciopytaniowym teście finałowym.
keywords:
  - próbny arkusz maturalny fizyka rozszerzona
  - odchylenie elektronu w kondensatorze
  - siła elektromotoryczna i opór wewnętrzny
  - indukcja Faradaya i reguła Lenza
  - światłowód soczewka i siatka dyfrakcyjna
  - zjawisko fotoelektryczne i widmo wodoru
  - deficyt masy rozpad promieniotwórczy i anihilacja
---

## Zanim otworzysz drugą część arkusza: elektromagnetyzm, optyka i fizyka współczesna

Przed Tobą druga, finałowa połowa próbnego arkusza maturalnego z fizyki rozszerzonej – zaplanowana na **90 minut** samodzielnej pracy za **30 punktów** (łącznie z [częścią 1](/lekcja/pp2026-lo-4-fizyka-rozszerzony/probny-arkusz-maturalny-fizyka-rozszerzona-cz1) daje to dokładnie pełny, 60-punktowy, 180-minutowy egzamin maturalny). W tej części czeka na Ciebie sześć wielopodpunktowych zadań otwartych z elektrostatyki, obwodów prądu stałego, indukcji elektromagnetycznej, optyki, fizyki atomowej i kwantowej oraz fizyki jądrowej, a po nich – **dziesięciopytaniowy finałowy test maturalny** obejmujący cały czteroletni kurs liceum.

```callout
kind: wskazowka
title: 'Zasady pracy z drugą częścią arkusza i pełną skalą maturalną'
text: 'Przygotuj kartki, długopis, kalkulator naukowy z funkcjami trygonometrycznymi i logarytmem oraz **Wybrane wzory i stałe fizykochemiczne**. Nastaw minutnik na **90 minut** i rozwiąż zadania 1–6 bez rozwijania rozwiązań. Zwracaj szczególną uwagę na jednostki przedrostkowe ($\text{nm}, \text{pm}, \text{mV}, \text{mJ}, \text{MeV}$), znaki w równaniu soczewki i regule Lenza oraz warunek stałego $Q$ albo stałego $U$ w kondensatorze. Po sprawdzeniu zadań 1–6 przejdź do dziesięciopytaniowego testu finałowego.'
```

| Numer zadania | Dział fizyki | Zakres umiejętności sprawdzanych w zadaniu | Punktacja |
|---|---|---|---|
| Zadanie 1 | Elektrostatyka i kondensator | Ruch elektronu w jednorodnym polu kondensatora oraz wpływ dielektryka przy stałym ładunku $Q$ | $0\text{–}4\ \text{pkt}$ |
| Zadanie 2 | Prąd stały i obwody | Odczyt $\mathcal{E}$ i $r_w$ z prostej $U(I)$, analiza obwodu mieszanego, sprawność i maksymalna moc użyteczna | $0\text{–}5\ \text{pkt}$ |
| Zadanie 3 | Magnetyzm i indukcja | Prostokątna ramka wciągana ze stałą prędkością w pole $\vec{B}$, prawo Faradaya, reguła Lenza, wykres $I(t)$ i bilans mocy | $0\text{–}5\ \text{pkt}$ |
| Zadanie 4 | Optyka geometryczna i falowa | Światłowód i kąt graniczny, równanie soczewki cienkiej oraz siatka dyfrakcyjna ($d, \theta_1, n_{\max}$) | $0\text{–}5\ \text{pkt}$ |
| Zadanie 5 | Fizyka atomowa i kwantowa | Wykres $U_h(f)$ w zjawisku fotoelektrycznym, przejścia serii Balmera w atomie wodoru i fala de Broglie'a fotoelektronu | $0\text{–}5\ \text{pkt}$ |
| Zadanie 6 | Fizyka jądrowa i anihilacja | Deficyt masy w syntezie D–T, rozpad $\beta^+$ fluoru ${}^{18}\text{F}$ z logarytmem oraz bilans pędu i długość fali w anihilacji $e^- e^+$ | $0\text{–}6\ \text{pkt}$ |
| **Razem – arkusz** | **Elektromagnetyzm, optyka, fizyka współczesna** | **Druga połowa pełnego arkusza maturalnego** | **$30\ \text{pkt}$** |
| Test finałowy | Cały kurs LO (4 lata) | Dziesięć przekrojowych pytań zamkniętych (po $1\ \text{pkt}$) z wszystkich działów fizyki rozszerzonej | $10\ \text{pkt}$ |

```recap
title: 'Karta stałych fizyki współczesnej i szybki skrót do zadań 1–5'
prompt: 'Przed uruchomieniem minutnika możesz odświeżyć najważniejsze stałe fizyczne oraz kluczowe zależności z elektromagnetyzmu, optyki i fizyki kwantowej.'
tabs:
  - label: 'Stałe fizyczne'
    text: 'W arkuszu przyjmujemy: $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$, $1\ \text{MeV} = 1{,}602 \cdot 10^{-13}\ \text{J}$, $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$, $m_e c^2 = 0{,}511\ \text{MeV}$, poziomy wodoru $E_n = -\frac{13{,}6\ \text{eV}}{n^2}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/kondensator-plaski-energia-i-dielektryk
    linkLabel: 'Otwórz lekcję o kondensatorze płaskim i dielektryku'
  - label: 'Obwody i źródło z SEM'
    text: 'Napięcie na zaciskach obciążonego źródła spełnia liniową zależność $U(I) = \mathcal{E} - I r_w$: przecięcie z osią pionową to $\mathcal{E}$, nachylenie to $-r_w$, a prąd zwarcia to $I_{\text{zw}} = \frac{\mathcal{E}}{r_w}$. Sprawność wynosi $\eta = \frac{R_z}{R_z + r_w}$, a maksymalna moc na oporniku $R = r_w$ to $P_{\max} = \frac{\mathcal{E}^2}{4r_w}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sem-opor-wewnetrzny-i-moc-obwodu
    linkLabel: 'Otwórz lekcję o SEM, oporze wewnętrznym i mocy'
  - label: 'Indukcja i reguła Lenza'
    text: 'Siła elektromotoryczna indukcji zależy od szybkości ZMIANY strumienia: $|\mathcal{E}_{\text{ind}}| = \left|\frac{\Delta\Phi}{\Delta t}\right|$. Gdy cała ramka porusza się w jednorodnym polu magnetycznym, strumień jest stały i prąd nie płynie! Kierunek prądu wyznacza reguła Lenza: pole indukowane przeciwdziała zmianie strumienia.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/strumien-magnetyczny-indukcja-faradaya-i-regula-lenza
    linkLabel: 'Otwórz lekcję o indukcji Faradaya i regule Lenza'
  - label: 'Optyka geometryczna i siatka'
    text: 'W ośrodku o współczynniku załamania $n$: $v = \frac{c}{n}$ i $\lambda = \frac{\lambda_0}{n}$ (częstotliwość $f$ jest stała!). Kąt graniczny: $\sin\alpha_{\text{gr}} = \frac{n_2}{n_1}$ ($n_1 > n_2$). Równanie soczewki: $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$ ($Z = \frac{1}{f}$, obraz rzeczywisty $y > 0$). Siatka dyfrakcyjna: $d\sin\theta_n = n\lambda$, a liczba wszystkich prążków jasnych to $2n_{\max} + 1$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/siatka-dyfrakcyjna-i-polaryzacja-swiatla
    linkLabel: 'Otwórz lekcję o siatce dyfrakcyjnej i polaryzacji'
```

## Zadania arkuszowe 1–6 (30 pkt, czas pracy: 90 minut)

### Zadanie 1 (0–4 pkt) – Odchylenie wiązki elektronów w kondensatorze płaskim i wpływ dielektryka

Między dwiema równoległymi, poziomymi okładkami kondensatora płaskiego o długości $l = 4{,}0\ \text{cm}$ rozstawionymi na odległość $d = 2{,}0\ \text{cm}$ w próżni utrzymywane jest stałe napięcie $U = 120\ \text{V}$ (górna okładka ma potencjał dodatni, dolna ujemny). W połowie odległości między okładkami wpada równolegle do nich elektron z prędkością początkową $v_0 = 2{,}0 \cdot 10^7\ \text{m/s}$. W obliczeniach przyjmij $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$, pomiń grawitację, efekty brzegowe pola oraz efekty relatywistyczne.

```reveal
title: 'Zadanie 1 (0–4 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/odchylenie-wiazki
  alt: 'Tor elektronu wygina się ku górnej dodatniej okładce. Przy wylocie odchylenie wynosi około 2,1 mm.'
prompt: |
  **1.1 (2 pkt).** Oblicz wartość natężenia pola elektrycznego $E$ między okładkami (wskaż zwrot wektora $\vec{E}$ oraz zwrot siły elektrostatycznej działającej na elektron), a następnie wyznacz wartość pionowego przyspieszenia $a_y$ elektronu wewnątrz kondensatora.

  **1.2 (1 pkt).** Oblicz czas przelotu $t$ elektronu przez obszar kondensatora oraz pionowe odchylenie $y$ toru w chwili opuszczania kondensatora, a następnie rozstrzygnij, czy elektron uderzy w górną okładkę.

  **1.3 (1 pkt).** W osobnym doświadczeniu ten sam kondensator naładowano do napięcia $U_0 = 120\ \text{V}$, a następnie **odłączono od zasilacza** i w całości wypełniono płytką szklaną o względnej przenikalności elektrycznej $\varepsilon_r = 4{,}0$. Wyznacz, jak zmieniły się: pojemność $C$, ładunek $Q$, napięcie $U$ (podaj nową wartość w woltach) oraz energia elektrostatyczna $E_c$ kondensatora.
hint: 'Ruch elektronu prostopadle do jednorodnego pola elektrycznego jest pełną analogią rzutu poziomego: wzdłuż okładek ruch jednostajny, prostopadle do nich jednostajnie przyspieszony. W podpunkcie 1.3 pamiętaj, że po odłączeniu od baterii stały jest ładunek $Q = Q_0$, więc do analizy energii używaj wzoru $E_c = \frac{Q^2}{2C}$!'
parts:
  - label: '1.1 Pole elektryczne, zwroty wektorów i przyspieszenie elektronu'
    task: 'E,\; a_y'
    idea: 'W jednorodnym polu kondensatora płaskiego $E = \frac{U}{d}$. Wektor $\vec{E}$ skierowany jest od okładki dodatniej ku ujemnej, natomiast ujemny elektron doznaje siły skierowanej przeciwnie do $\vec{E}$.'
    steps:
      - eq: 'E = \frac{U}{d} = \frac{120\ \text{V}}{0{,}020\ \text{m}} = 6{,}0 \cdot 10^3\ \frac{\text{V}}{\text{m}}'
        op: 'Zapisujemy II zasadę Newtona dla kierunku pionowego ($F_e = eE = m_e a_y$)'
        why: 'Wektor $\vec{E}$ jest skierowany pionowo w dół (od okładki $+$ do $-$), więc na elektron o ładunku $q = -e$ działa siła $\vec{F}_e = -e\vec{E}$ skierowana pionowo w górę (ku okładce dodatniej).'
      - eq: 'a_y = \frac{eE}{m_e}'
        op: 'Kontrolujemy jednostki SI i wstawiamy dane liczbowe'
        why: 'Jednostka: $\frac{\text{C}\cdot(\text{V/m})}{\text{kg}} = \frac{\text{J}}{\text{kg}\cdot\text{m}} = \frac{\text{N}\cdot\text{m}}{\text{kg}\cdot\text{m}} = \frac{\text{m}}{\text{s}^2}$.'
      - eq: '\begin{gathered} a_y = \frac{1{,}602 \cdot 10^{-19}\ \text{C} \cdot 6{,}0 \cdot 10^3\ \text{V/m}}{9{,}11 \cdot 10^{-31}\ \text{kg}} \\ = \frac{9{,}612 \cdot 10^{-16}}{9{,}11 \cdot 10^{-31}}\ \frac{\text{m}}{\text{s}^2} \approx 1{,}055 \cdot 10^{15}\ \frac{\text{m}}{\text{s}^2} \end{gathered}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących'
        why: 'Odległość $d = 2{,}0\ \text{cm}$ ma dwie cyfry znaczące; w dalszych obliczeniach zachowamy $1{,}055 \cdot 10^{15}\ \text{m/s}^2$.'
    final: '\begin{gathered} E = 6{,}0\ \frac{\text{kV}}{\text{m}}\ (\text{w dół}) \\ a_y \approx 1{,}1 \cdot 10^{15}\ \frac{\text{m}}{\text{s}^2}\ (\text{w górę}) \end{gathered}'
  - label: '1.2 Czas przelotu i odchylenie pionowe elektronu'
    task: 't,\; y'
    idea: 'Składowa pozioma prędkości $v_0$ jest stała (brak sił poziomych), więc czas przelotu to po prostu $t = \frac{l}{v_0}$. W pionie elektron startuje z $v_{0y} = 0$, więc $y = \frac{1}{2}a_y t^2$.'
    steps:
      - eq: 't = \frac{l}{v_0} = \frac{0{,}040\ \text{m}}{2{,}0 \cdot 10^7\ \text{m/s}} = 2{,}0 \cdot 10^{-9}\ \text{s} = 2{,}0\ \text{ns}'
        op: 'Obliczamy pionowe odchylenie toru $y = \frac{1}{2}a_y t^2$'
        why: 'Ruch w pionie jest jednostajnie przyspieszony bez początkowej składowej pionowej prędkości.'
      - eq: '\begin{gathered} y = \frac{1}{2} \cdot 1{,}055 \cdot 10^{15}\ \frac{\text{m}}{\text{s}^2} \cdot (2{,}0 \cdot 10^{-9}\ \text{s})^2 \\ = 0{,}5 \cdot 1{,}055 \cdot 10^{15} \cdot 4{,}0 \cdot 10^{-18}\ \text{m} \end{gathered}'
        op: 'Wykonujemy mnożenie i porównujemy wynik z połową rozstawu okładek $\frac{d}{2} = 10\ \text{mm}$'
        why: 'Elektron wpadł w połowie odległości między okładkami, więc aby nie uderzyć w górną okładkę, musi spełniać warunek $y < \frac{d}{2}$.'
    final: 't = 2{,}0\ \text{ns},\qquad y \approx 2{,}1\ \text{mm} < 10\ \text{mm}'
  - label: '1.3 Wsunięcie dielektryka do odłączonego kondensatora'
    task: 'C,\; Q,\; U,\; E_c'
    idea: 'Po odłączeniu kondensatora od zasilacza ładunek nie ma drogi odpływu ($Q = Q_0 = \text{const}$). Pojemność rośnie wprost proporcjonalnie do $\varepsilon_r$, co wymusza spadek napięcia i energii.'
    steps:
      - eq: 'Q = Q_0 = \text{const},\qquad C = \varepsilon_r C_0 = 4{,}0\,C_0'
        op: 'Wyznaczamy nowe napięcie z definicji pojemności $U = \frac{Q}{C}$'
        why: 'Przy stałym ładunku czterokrotny wzrost pojemności zmniejsza napięcie czterokrotnie.'
      - eq: 'U = \frac{Q_0}{4{,}0\,C_0} = \frac{U_0}{4{,}0} = \frac{120\ \text{V}}{4{,}0} = 30\ \text{V}'
        op: 'Obliczamy nową energię elektrostatyczną ze wzoru $E_c = \frac{Q^2}{2C}$'
        why: 'Wybór wzoru ze stałym licznikiem $Q_0^2$ natychmiast pokazuje zmianę energii bez ryzyka pomyłki.'
      - eq: 'E_c = \frac{Q_0^2}{2 \cdot 4{,}0\,C_0} = \frac{1}{4}\cdot\frac{Q_0^2}{2C_0}'
        op: 'Podstawiamy $E_{c,0} = \frac{Q_0^2}{2C_0}$ i zestawiamy zmiany wszystkich czterech wielkości'
        why: 'Energia pola elektrycznego maleje czterokrotnie, ponieważ pole wykonuje dodatnią pracę, wciągając polaryzujący się dielektryk między okładki.'
    final: 'C = 4C_0,\qquad Q = Q_0,\qquad U = 30\ \text{V},\qquad E_c = \frac{1}{4}E_{c,0}'
result: 'Natężenie pola wynosi $E = 6{,}0\ \text{kV/m}$ (skierowane w dół), a elektron przyspiesza w górę z $a_y \approx 1{,}1 \cdot 10^{15}\ \text{m/s}^2$. Czas przelotu wynosi $t = 2{,}0\ \text{ns}$, a odchylenie $y \approx 2{,}1\ \text{mm} < 10\ \text{mm}$, więc elektron swobodnie wyleci z kondensatora. Po odłączeniu od źródła i wsunięciu szkła ($\varepsilon_r = 4{,}0$) ładunek $Q$ nie zmienia się, pojemność rośnie $4$-krotnie, napięcie spada $4$-krotnie do $30\ \text{V}$, a energia elektrostatyczna maleje $4$-krotnie.'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt (1.1a)** – poprawne obliczenie $E = 6{,}0 \cdot 10^3\ \text{V/m}$ wraz z poprawnym wskazaniem zwrotu $\vec{E}$ (w dół) i siły na elektron (w górę).
  - **1 pkt (1.1b)** – poprawne obliczenie $a_y \approx 1{,}1 \cdot 10^{15}\ \text{m/s}^2$ (akceptowane $1{,}06 \cdot 10^{15}\ \text{m/s}^2$).
  - **1 pkt (1.2)** – poprawne obliczenie $t = 2{,}0\ \text{ns}$, $y \approx 2{,}1\ \text{mm}$ oraz wniosek, że elektron nie uderzy w okładkę ($2{,}1\ \text{mm} < 10\ \text{mm}$).
  - **1 pkt (1.3)** – poprawne określenie zmian wszystkich czterech wielkości ($C$ rośnie $4\times$, $Q$ bez zmian, $U = 30\ \text{V}$, $E_c$ maleje $4\times$).
```

### Zadanie 2 (0–5 pkt) – Źródło z oporem wewnętrznym, wykres U(I) i obwód rozgałęziony

W celu wyznaczenia parametrów baterii ogniw zmierzono zależność napięcia $U$ na jej zaciskach od natężenia prądu $I$ płynącego w obwodzie zewnętrznym. Do punktów pomiarowych na wykresie $U(I)$ dopasowano prostą, która przechodzi dokładnie przez dwa odczytane punkty:

$$
(I_1 = 0{,}50\ \text{A},\; U_1 = 11{,}0\ \text{V}) \qquad \text{oraz} \qquad (I_2 = 2{,}50\ \text{A},\; U_2 = 7{,}0\ \text{V})
$$

Następnie do tej baterii podłączono obwód zewnętrzny złożony z opornika $R_1 = 4{,}0\ \Omega$ połączonego szeregowo z równoległą gałęzią zawierającą dwa oporniki: $R_2 = 6{,}0\ \Omega$ oraz $R_3 = 12{,}0\ \Omega$.

```reveal
title: 'Zadanie 2 (0–5 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/zaciski-zrodla
  alt: 'Napięcie zaciskowe maleje o 4 V przy wzroście prądu o 2 A. Opór wewnętrzny wynosi 2 Ω.'
prompt: |
  **2.1 (2 pkt).** Wyznacz siłę elektromotoryczną $\mathcal{E}$ baterii, jej opór wewnętrzny $r_w$ oraz natężenie prądu zwarcia $I_{\text{zw}}$.

  **2.2 (2 pkt).** Oblicz opór zastępczy opisanego obwodu zewnętrznego $R_z$, natężenie prądu głównego $I$ wypływającego z baterii oraz natężenia prądów $I_2$ i $I_3$ płynących przez oporniki $R_2$ i $R_3$.

  **2.3 (1 pkt).** Oblicz sprawność energetyczną baterii $\eta$ w tym obwodzie oraz wyznacz maksymalną moc użyteczną $P_{\max}$, jaką ta bateria mogłaby wydzielić na pojedynczym, odpowiednio dobranym oporniku zewnętrznym.
hint: 'W podpunkcie 2.1 podstaw współrzędne obu punktów do równania $U = \mathcal{E} - I r_w$ i odejmij równania stronami – siła elektromotoryczna $\mathcal{E}$ zniknie w jednym ruchu! W podpunkcie 2.3 pamiętaj o warunku dopasowania obciążenia $R = r_w$.'
parts:
  - label: '2.1 Wyznaczenie SEM, oporu wewnętrznego i prądu zwarcia'
    task: '\mathcal{E},\; r_w,\; I_{\text{zw}}'
    idea: 'Z prawa Ohma dla pełnego obwodu napięcie na zaciskach spada liniowo wraz z prądem: $U = \mathcal{E} - I r_w$. Dwa punkty na tej prostej wyznaczają układ dwóch równań liniowych.'
    steps:
      - eq: '\begin{cases} 11{,}0\ \text{V} = \mathcal{E} - 0{,}50\ \text{A} \cdot r_w \\ 7{,}0\ \text{V} = \mathcal{E} - 2{,}50\ \text{A} \cdot r_w \end{cases}'
        op: 'Odejmujemy drugie równanie stronami od pierwszego'
        why: 'Niewiadoma $\mathcal{E}$ znosi się, a po prawej stronie otrzymujemy $(-0{,}50 - (-2{,}50))\,r_w = +2{,}00\,r_w$.'
      - eq: '4{,}0\ \text{V} = 2{,}00\ \text{A} \cdot r_w \implies r_w = \frac{4{,}0\ \text{V}}{2{,}00\ \text{A}} = 2{,}0\ \Omega'
        op: 'Podstawiamy $r_w = 2{,}0\ \Omega$ do pierwszego równania'
        why: 'Wyznaczamy siłę elektromotoryczną (napięcie przy braku obciążenia, $I = 0$).'
      - eq: '\mathcal{E} = 11{,}0\ \text{V} + 0{,}50\ \text{A} \cdot 2{,}0\ \Omega = 12{,}0\ \text{V}'
        op: 'Obliczamy prąd zwarcia (dla $R_z = 0 \implies U = 0$)'
        why: 'Przy zwarciu zacisków jedynym oporem ograniczającym prąd jest opór wewnętrzny $r_w$.'
      - eq: 'I_{\text{zw}} = \frac{\mathcal{E}}{r_w} = \frac{12{,}0\ \text{V}}{2{,}0\ \Omega}'
        op: 'Wykonujemy dzielenie'
        why: 'Jednostka: $\frac{\text{V}}{\Omega} = \text{A}$.'
    final: '\mathcal{E} = 12{,}0\ \text{V},\qquad r_w = 2{,}0\ \Omega,\qquad I_{\text{zw}} = 6{,}0\ \text{A}'
  - label: '2.2 Opór zastępczy i prądy w gałęziach obwodu'
    task: 'R_z,\; I,\; I_2,\; I_3'
    idea: 'Zwijamy obwód od środka: najpierw obliczamy opór zastępczy pary równoległej $R_{23}$, potem dodajemy szeregowy opornik $R_1$, liczymy prąd główny $I$, napięcie na gałęzi równoległej $U_{23}$ i na końcu oba prądy gałęziowe.'
    steps:
      - eq: '\begin{gathered} R_{23} = \frac{R_2 R_3}{R_2 + R_3} = \frac{6{,}0\ \Omega \cdot 12{,}0\ \Omega}{6{,}0\ \Omega + 12{,}0\ \Omega} \\ = \frac{72{,}0}{18{,}0}\ \Omega = 4{,}0\ \Omega \end{gathered}'
        op: 'Dodajemy szeregowo opornik $R_1 = 4{,}0\ \Omega$'
        why: 'Otrzymujemy całkowity opór obwodu zewnętrznego $R_z$.'
      - eq: 'R_z = R_1 + R_{23} = 4{,}0\ \Omega + 4{,}0\ \Omega = 8{,}0\ \Omega'
        op: 'Obliczamy prąd główny z prawa Ohma dla całego obwodu $I = \frac{\mathcal{E}}{R_z + r_w}$'
        why: 'Uwzględniamy zarówno opór zewnętrzny $R_z$, jak i opór wewnętrzny baterii $r_w$.'
      - eq: 'I = \frac{12{,}0\ \text{V}}{8{,}0\ \Omega + 2{,}0\ \Omega} = \frac{12{,}0\ \text{V}}{10{,}0\ \Omega} = 1{,}2\ \text{A}'
        op: 'Wyznaczamy napięcie na gałęzi równoległej $U_{23} = I \cdot R_{23}$'
        why: 'Na obu opornikach połączonych równolegle panuje to samo napięcie $U_{23}$.'
      - eq: 'U_{23} = 1{,}2\ \text{A} \cdot 4{,}0\ \Omega = 4{,}8\ \text{V}'
        op: 'Obliczamy natężenia prądów $I_2 = \frac{U_{23}}{R_2}$ oraz $I_3 = \frac{U_{23}}{R_3}$'
        why: 'Kontrola z I prawa Kirchhoffa: suma prądów $I_2 + I_3$ musi dać prąd główny $1{,}2\ \text{A}$.'
      - eq: 'I_2 = \frac{4{,}8\ \text{V}}{6{,}0\ \Omega},\qquad I_3 = \frac{4{,}8\ \text{V}}{12{,}0\ \Omega}'
        op: 'Wykonujemy dzielenie, zestawiamy wyniki i sprawdzamy oba prawa Kirchhoffa'
        why: 'Kontrola: $0{,}80\ \text{A} + 0{,}40\ \text{A} = 1{,}20\ \text{A}$ (I prawo) oraz $1{,}2\cdot 2{,}0 + 1{,}2\cdot 4{,}0 + 4{,}8 = 2{,}4 + 4{,}8 + 4{,}8 = 12{,}0\ \text{V}$ (II prawo) – pełna zgodność.'
    final: 'R_z = 8{,}0\ \Omega,\qquad I = 1{,}2\ \text{A},\qquad I_2 = 0{,}80\ \text{A},\qquad I_3 = 0{,}40\ \text{A}'
  - label: '2.3 Sprawność baterii i maksymalna moc użyteczna'
    task: '\eta,\; P_{\max}'
    idea: 'Sprawność to stosunek mocy oddanej do obwodu zewnętrznego do mocy całkowitej źródła. Maksymalną moc użyteczną uzyskujemy przy dopasowaniu obciążenia $R = r_w$.'
    steps:
      - eq: '\eta = \frac{P_{\text{zewn}}}{P_{\text{całk}}} = \frac{I^2 R_z}{I^2(R_z + r_w)} = \frac{R_z}{R_z + r_w}'
        op: 'Podstawiamy $R_z = 8{,}0\ \Omega$ oraz $r_w = 2{,}0\ \Omega$'
        why: 'Wspólny czynnik $I^2$ skraca się całkowicie.'
      - eq: '\eta = \frac{8{,}0\ \Omega}{8{,}0\ \Omega + 2{,}0\ \Omega} = 0{,}80 = 80\%'
        op: 'Obliczamy maksymalną moc użyteczną dla warunku dopasowania $R = r_w$'
        why: 'Dla $R = r_w$ prąd wynosi $I = \frac{\mathcal{E}}{2r_w}$, więc moc na oporniku to $P_{\max} = I^2 r_w = \frac{\mathcal{E}^2}{4r_w}$.'
      - eq: 'P_{\max} = \frac{\mathcal{E}^2}{4r_w} = \frac{(12{,}0\ \text{V})^2}{4 \cdot 2{,}0\ \Omega} = \frac{144}{8{,}0}\ \text{W}'
        op: 'Wykonujemy dzielenie'
        why: 'Jednostka: $\frac{\text{V}^2}{\Omega} = \text{W}$.'
    final: '\eta = 80\%,\qquad P_{\max} = 18\ \text{W}'
result: 'Parametry baterii to $\mathcal{E} = 12{,}0\ \text{V}$, $r_w = 2{,}0\ \Omega$ oraz $I_{\text{zw}} = 6{,}0\ \text{A}$. W podłączonym obwodzie opór zastępczy wynosi $R_z = 8{,}0\ \Omega$, prąd główny $I = 1{,}2\ \text{A}$, a prądy w gałęziach równoległych $I_2 = 0{,}80\ \text{A}$ i $I_3 = 0{,}40\ \text{A}$. Sprawność baterii w tym obwodzie wynosi $80\%$, a maksymalna moc użyteczna (dla $R = r_w = 2{,}0\ \Omega$) to $P_{\max} = 18\ \text{W}$.'
answer: |
  **Schemat punktowania (0–5 pkt):**
  - **1 pkt (2.1a)** – poprawne wyznaczenie oporu wewnętrznego $r_w = 2{,}0\ \Omega$ z nachylenia prostej $U(I)$.
  - **1 pkt (2.1b)** – poprawne obliczenie $\mathcal{E} = 12{,}0\ \text{V}$ oraz prądu zwarcia $I_{\text{zw}} = 6{,}0\ \text{A}$.
  - **1 pkt (2.2a)** – poprawne obliczenie oporu zastępczego $R_z = 8{,}0\ \Omega$ i prądu głównego $I = 1{,}2\ \text{A}$.
  - **1 pkt (2.2b)** – poprawne wyznaczenie prądów gałęziowych $I_2 = 0{,}80\ \text{A}$ i $I_3 = 0{,}40\ \text{A}$.
  - **1 pkt (2.3)** – poprawne obliczenie sprawności $\eta = 80\%$ oraz maksymalnej mocy użytecznej $P_{\max} = 18\ \text{W}$.
```

### Zadanie 3 (0–5 pkt) – Indukcja elektromagnetyczna w prostokątnej ramce wciąganej w pole magnetyczne

Sztywna prostokątna ramka miedziana o szerokości $a = 0{,}20\ \text{m}$ (bok prostopadły do prędkości), długości $b = 0{,}30\ \text{m}$ (bok równoległy do prędkości) i całkowitym oporze elektrycznym $R = 0{,}40\ \Omega$ jest przesuwana ruchem jednostajnym w prawo ze stałą prędkością $v = 0{,}50\ \text{m/s}$. Ramka przechodzi przez obszar jednorodnego pola magnetycznego o szerokości $L = 0{,}50\ \text{m}$ ($L > b$) i wartości indukcji $B = 0{,}80\ \text{T}$, której wektor $\vec{B}$ jest skierowany prostopadle do płaszczyzny ramki, **za płaszczyznę rysunku** ($\otimes$). W chwili $t = 0$ przednia krawędź ramki przekracza lewą granicę obszaru pola.

```reveal
prediction:
  question: 'Przy wjeździe i wyjeździe prąd ma przeciwny zwrot. Jak zsumujesz wydzielone ciepło?'
  choices:
    - label: 'Odejmę wkłady impulsów'
      correct: false
      feedback: 'Tak znoszą się przeciwne ładunki przepływające przez przekrój. Porównaj zamiast tego pola pod wykresem mocy $I^2R$.'
    - label: 'Dodam wkłady obu impulsów'
      correct: true
      feedback: 'Każdy impuls daje $I^2R\Delta t$. Kwadrat usuwa znak. W środku przejazdu stały strumień oznacza zerową SEM i brak grzania w przyjętym modelu.'
title: 'Zadanie 3 (0–5 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/impulsy-pradu
  alt: 'Ruch ramki, moduł strumienia i prąd. Zwrot dodatni prądu odpowiada ruchowi przeciwnemu do wskazówek zegara. Zielony pasek pokazuje wydzielone ciepło.'
prompt: |
  **3.1 (2 pkt).** Wyprowadź i oblicz wartość siły elektromotorycznej indukcji $|\mathcal{E}_{\text{ind}}|$ oraz natężenia prądu indukcyjnego $I$ podczas wsuwania ramki w pole magnetyczne. Uzasadnij za pomocą reguły Lenza, czy prąd płynie wówczas zgodnie, czy przeciwnie do ruchu wskazówek zegara.

  **3.2 (2 pkt).** Wyznacz przedziały czasu dla trzech etapów ruchu ramki od $t = 0$ aż do jej całkowitego wyjścia z pola i podaj wartość oraz znak natężenia prądu $I(t)$ w każdym z tych przedziałów (przyjmij kierunek przeciwny do wskazówek zegara jako dodatni). Oblicz wartość siły zewnętrznej $F_{\text{zewn}}$, jaką trzeba ciągnąć ramkę w prawo podczas wsuwania, aby utrzymać stałą prędkość $v$.

  **3.3 (1 pkt).** Oblicz moc cieplną $P_{\text{ciepl}}$ wydzielaną w ramce podczas jej wsuwania, porównaj ją z mocą mechaniczną $P_{\text{mech}}$ siły zewnętrznej oraz oblicz całkowitą ilość ciepła $Q_{\text{całk}}$ wydzielonego w ramce podczas całego przejścia przez obszar pola.
hint: 'Zauważ, że szerokość obszaru pola ($L = 0{,}50\ \text{m}$) jest większa niż długość ramki ($b = 0{,}30\ \text{m}$), więc przez pewien czas cała ramka znajduje się wewnątrz jednorodnego pola! Ile wtedy wynosi zmiana strumienia $\Delta\Phi$?'
parts:
  - label: '3.1 SEM indukcji, natężenie prądu i reguła Lenza przy wsuwaniu'
    task: '|\mathcal{E}_{\text{ind}}|,\; I'
    idea: 'Podczas wsuwania rośnie pole powierzchni ramki objętej polem magnetycznym w tempie $\frac{\Delta S}{\Delta t} = a v$. Prawo indukcji Faradaya daje stąd stałą SEM, a reguła Lenza wskazuje zwrot pola przeciwdziałającego temu wzrostowi.'
    steps:
      - eq: '\Delta\Phi = B \cdot \Delta S = B \cdot a \cdot (v\Delta t)'
        op: 'Dzielimy obie strony przez $\Delta t$ i stosujemy prawo indukcji Faradaya'
        why: 'Kąt między wektorem $\vec{B}$ a normalną do ramki wynosi $0^\circ$ ($\cos 0^\circ = 1$).'
      - eq: '|\mathcal{E}_{\text{ind}}| = \left|\frac{\Delta\Phi}{\Delta t}\right| = Bav'
        op: 'Kontrolujemy jednostki SI i wstawiamy dane: $B = 0{,}80\ \text{T}$, $a = 0{,}20\ \text{m}$, $v = 0{,}50\ \text{m/s}$'
        why: 'Jednostka: $\text{T}\cdot\text{m}\cdot\frac{\text{m}}{\text{s}} = \frac{\text{N}}{\text{A}\cdot\text{m}}\cdot\frac{\text{m}^2}{\text{s}} = \frac{\text{J}}{\text{C}} = \text{V}$.'
      - eq: '|\mathcal{E}_{\text{ind}}| = 0{,}80\ \text{T} \cdot 0{,}20\ \text{m} \cdot 0{,}50\ \frac{\text{m}}{\text{s}} = 0{,}080\ \text{V} = 80\ \text{mV}'
        op: 'Obliczamy natężenie prądu indukcyjnego z prawa Ohma $I = \frac{|\mathcal{E}_{\text{ind}}|}{R}$'
        why: 'Ramka ma całkowity opór $R = 0{,}40\ \Omega$.'
      - eq: 'I = \frac{0{,}080\ \text{V}}{0{,}40\ \Omega} = 0{,}20\ \text{A}'
        op: 'Wyznaczamy kierunek prądu z reguły Lenza i reguły prawej dłoni'
        why: 'Strumień pola skierowanego za rysunek ($\otimes$) rośnie, więc prąd indukcyjny wytwarza pole własne przed rysunek ($\odot$). Kciuk prawej dłoni skierowany przed rysunek pokazuje palcami kierunek przeciwny do wskazówek zegara.'
    final: '\begin{gathered} |\mathcal{E}_{\text{ind}}| = 80\ \text{mV} \\ I = 0{,}20\ \text{A}\ (\text{przeciwnie do wskazówek zegara}) \end{gathered}'
  - label: '3.2 Przebieg I(t) w trzech etapach i siła zewnętrzna'
    task: 'I(t),\; F_{\text{zewn}}'
    idea: 'Wyznaczamy czasy graniczne z ruchu jednostajnego ($t = \frac{s}{v}$): koniec wsuwania po drodze $b$, początek wysuwania po drodze $L$, koniec wysuwania po drodze $L + b$. Siła zewnętrzna musi równoważyć hamującą siłę elektrodynamiczną.'
    steps:
      - eq: '\begin{gathered} t_1 = \frac{b}{v} = \frac{0{,}30\ \text{m}}{0{,}50\ \text{m/s}} = 0{,}60\ \text{s} \\ t_2 = \frac{L}{v} = \frac{0{,}50\ \text{m}}{0{,}50\ \text{m/s}} = 1{,}00\ \text{s} \\ t_3 = \frac{L + b}{v} = \frac{0{,}80\ \text{m}}{0{,}50\ \text{m/s}} = 1{,}60\ \text{s} \end{gathered}'
        op: 'Określamy natężenie prądu $I(t)$ w każdym z trzech przedziałów'
        why: 'W przedziale $(0{,}60;\; 1{,}00)\ \text{s}$ cała ramka jest w jednorodnym polu, więc $\Phi = Bab = \text{const}$ i $I = 0$. Przy wysuwaniu strumień maleje w tym samym tempie, więc prąd ma przeciwny zwrot (zgodnie ze wskazówkami zegara, znak minus).'
      - eq: 'I(t) = \begin{cases} +0{,}20\ \text{A} & \text{dla } 0 < t < 0{,}60\ \text{s} \\ 0\ \text{A} & \text{dla } 0{,}60\ \text{s} < t < 1{,}00\ \text{s} \\ -0{,}20\ \text{A} & \text{dla } 1{,}00\ \text{s} < t < 1{,}60\ \text{s} \end{cases}'
        op: 'Obliczamy hamującą siłę elektrodynamiczną $F_{\text{ed}} = BIa$ działającą na przedni bok ramki podczas wsuwania'
        why: 'W przednim boku (długości $a$) prąd płynie w górę w polu $\otimes$, więc z reguły lewej dłoni siła elektrodynamiczna działa w lewo (hamuje ruch). Aby $v = \text{const}$, siła zewnętrzna w prawo musi spełniać $F_{\text{zewn}} = F_{\text{ed}}$.'
      - eq: 'F_{\text{zewn}} = BIa = 0{,}80\ \text{T} \cdot 0{,}20\ \text{A} \cdot 0{,}20\ \text{m}'
        op: 'Wykonujemy mnożenie'
        why: 'Jednostka: $\text{T}\cdot\text{A}\cdot\text{m} = \frac{\text{N}}{\text{A}\cdot\text{m}}\cdot\text{A}\cdot\text{m} = \text{N}$.'
    final: 'F_{\text{zewn}} = 0{,}032\ \text{N} = 32\ \text{mN}'
  - label: '3.3 Bilans mocy i całkowite ciepło wydzielone w ramce'
    task: 'P_{\text{ciepl}},\; P_{\text{mech}},\; Q_{\text{całk}}'
    idea: 'Z zasady zachowania energii praca siły zewnętrznej przy stałej prędkości ramki (stałej energii kinetycznej) w całości zamienia się w ciepło Joule''a-Lenza.'
    steps:
      - eq: '\begin{gathered} P_{\text{ciepl}} = I^2 R = (0{,}20\ \text{A})^2 \cdot 0{,}40\ \Omega = 0{,}016\ \text{W} = 16\ \text{mW} \\ P_{\text{mech}} = F_{\text{zewn}} v = 0{,}032\ \text{N} \cdot 0{,}50\ \frac{\text{m}}{\text{s}} = 0{,}016\ \text{W} = 16\ \text{mW} \end{gathered}'
        op: 'Obliczamy łączny czas przepływu prądu $t_{\text{prąd}}$ podczas przejścia przez obszar pola'
        why: 'Prąd płynie przez $0{,}60\ \text{s}$ podczas wsuwania oraz $0{,}60\ \text{s}$ podczas wysuwania; w środku ($0{,}60\text{–}1{,}00\ \text{s}$) nie wydziela się żadne ciepło.'
      - eq: 't_{\text{prąd}} = 0{,}60\ \text{s} + 0{,}60\ \text{s} = 1{,}20\ \text{s}'
        op: 'Mnożymy moc cieplną przez łączny czas przepływu prądu'
        why: 'W obu etapach wartość $|I| = 0{,}20\ \text{A}$ jest taka sama, więc moc cieplna $I^2 R$ jest identyczna.'
      - eq: 'Q_{\text{całk}} = P_{\text{ciepl}} \cdot t_{\text{prąd}} = 0{,}016\ \text{W} \cdot 1{,}20\ \text{s} = 0{,}0192\ \text{J}'
        op: 'Zapisujemy wynik w milidżulach (dwie cyfry znaczące)'
        why: 'Dane $a, b, R, v, B$ podano z dwiema cyframi znaczącymi.'
    final: 'P_{\text{ciepl}} = P_{\text{mech}} = 16\ \text{mW},\qquad Q_{\text{całk}} = 19{,}2\ \text{mJ} \approx 19\ \text{mJ}'
result: 'Podczas wsuwania $|\mathcal{E}_{\text{ind}}| = 80\ \text{mV}$, $I = 0{,}20\ \text{A}$ (przeciwnie do wskazówek zegara). Natężenie prądu wynosi $+0{,}20\ \text{A}$ dla $t \in (0;\; 0{,}60\ \text{s})$, $0\ \text{A}$ dla $t \in (0{,}60\ \text{s};\; 1{,}00\ \text{s})$ oraz $-0{,}20\ \text{A}$ dla $t \in (1{,}00\ \text{s};\; 1{,}60\ \text{s})$. Siła utrzymująca stałą prędkość wynosi $F_{\text{zewn}} = 32\ \text{mN}$. Moc cieplna jest dokładnie równa mocy mechanicznej ($16\ \text{mW}$), a całkowite wydzielone ciepło to $Q_{\text{całk}} \approx 19\ \text{mJ}$.'
answer: |
  **Schemat punktowania (0–5 pkt):**
  - **1 pkt (3.1a)** – poprawne obliczenie $|\mathcal{E}_{\text{ind}}| = 80\ \text{mV}$ oraz $I = 0{,}20\ \text{A}$.
  - **1 pkt (3.1b)** – poprawne wskazanie kierunku prądu (przeciwnie do wskazówek zegara) z uzasadnieniem opartym na regule Lenza.
  - **1 pkt (3.2a)** – poprawne wyznaczenie wszystkich trzech przedziałów czasu ($0\text{–}0{,}60\ \text{s}$, $0{,}60\text{–}1{,}00\ \text{s}$, $1{,}00\text{–}1{,}60\ \text{s}$) i wartości prądu ($+0{,}20\ \text{A}$, $0$, $-0{,}20\ \text{A}$).
  - **1 pkt (3.2b)** – poprawne obliczenie siły zewnętrznej $F_{\text{zewn}} = 0{,}032\ \text{N}$.
  - **1 pkt (3.3)** – wykazanie równości $P_{\text{ciepl}} = P_{\text{mech}} = 16\ \text{mW}$ oraz obliczenie $Q_{\text{całk}} = 19{,}2\ \text{mJ}$ (akceptowane $19\ \text{mJ}$).
```

### Zadanie 4 (0–5 pkt) – Światłowód, cienka soczewka skupiająca i siatka dyfrakcyjna

Światło czerwonego lasera o długości fali w próżni $\lambda_0 = 630\ \text{nm}$ ($c = 3{,}00 \cdot 10^8\ \text{m/s}$) wykorzystano w trzech niezależnych układach optycznych:
- **Układ A (światłowód):** rdzeń światłowodu wykonano ze szkła o bezwzględnym współczynniku załamania $n_1 = 1{,}50$, a otaczający go płaszcz ze szkła o współczynniku $n_2 = 1{,}41$.
- **Układ B (soczewka cienka):** przed szklaną soczewką skupiającą ($n_{\text{szkła}} = 1{,}50$) o zdolności skupiającej $Z = +5{,}0\ \text{D}$ umieszczoną w powietrzu ustawiono pionowy przedmiot tak, że na ekranie powstał ostry obraz rzeczywisty dokładnie $2$-krotnie powiększony.
- **Układ C (siatka dyfrakcyjna):** wiązkę tego samego lasera ($\lambda_0 = 630\ \text{nm}$) skierowano prostopadle na siatkę dyfrakcyjną mającą $N = 500\ \text{rys/mm}$.

```reveal
title: 'Zadanie 4 (0–5 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/soczewka-na-ekranie
  alt: 'Obraz odwrócony, dwa razy większy. Przedmiot leży 30 cm przed soczewką, ekran 60 cm za nią.'
prompt: |
  **4.1 (2 pkt).** Dla układu A oblicz prędkość rozchodzenia się $v_1$ i długość fali $\lambda_1$ światła laserowego w rdzeniu światłowodu oraz kąt graniczny $\alpha_{\text{gr}}$ całkowitego wewnętrznego odbicia na granicy rdzeń–płaszcz.

  **4.2 (2 pkt).** Dla układu B oblicz ogniskową $f$ soczewki, odległość przedmiotu $x$ oraz odległość ekranu $y$ od soczewki. Określ także jakościowo (z krótkim uzasadnieniem), jak zmieniłaby się ogniskowa tej soczewki po całkowitym zanurzeniu jej w wodzie ($n_w = 1{,}33$).

  **4.3 (1 pkt).** Dla układu C oblicz stałą siatki $d$, kąt ugięcia $\theta_1$ prążka pierwszego rzędu, maksymalny rząd widma $n_{\max}$ oraz łączną liczbę wszystkich prążków jasnych widocznych w pełnym półokręgu za siatką.
hint: 'W podpunkcie 4.2 obraz na ekranie jest rzeczywisty ($y > 0$), więc powiększenie $p = \frac{y}{x} = 2$ daje od razu $y = 2x$. W podpunkcie 4.3 nie zapomnij o prążku zerowym i obu stronach symetrycznych: całkowita liczba prążków to $2n_{\max} + 1$!'
parts:
  - label: '4.1 Światłowód: prędkość, długość fali i kąt graniczny'
    task: 'v_1,\; \lambda_1,\; \alpha_{\text{gr}}'
    idea: 'Przy przejściu światła z próżni do szkła o współczynniku $n_1$ częstotliwość fali pozostaje niezmieniona, natomiast prędkość i długość fali maleją $n_1$-krotnie. Całkowite wewnętrzne odbicie wymaga $n_1 > n_2$ i kąta padania większego od $\alpha_{\text{gr}}$.'
    steps:
      - eq: 'v_1 = \frac{c}{n_1} = \frac{3{,}00 \cdot 10^8\ \text{m/s}}{1{,}50} = 2{,}00 \cdot 10^8\ \frac{\text{m}}{\text{s}}'
        op: 'Obliczamy długość fali w rdzeniu ze stałości częstotliwości ($f = \frac{c}{\lambda_0} = \frac{v_1}{\lambda_1}$)'
        why: 'Długość fali skraca się dokładnie w takim samym stosunku jak prędkość fazowa.'
      - eq: '\lambda_1 = \frac{\lambda_0}{n_1} = \frac{630\ \text{nm}}{1{,}50} = 420\ \text{nm}'
        op: 'Zapisujemy prawo Snelliusa dla kąta granicznego ($\beta = 90^\circ \implies \sin\beta = 1$)'
        why: 'Warunek istnienia kąta granicznego ($n_1 = 1{,}50 > n_2 = 1{,}41$) jest spełniony.'
      - eq: '\begin{gathered} n_1 \sin\alpha_{\text{gr}} = n_2 \sin 90^\circ \\ \sin\alpha_{\text{gr}} = \frac{n_2}{n_1} = \frac{1{,}41}{1{,}50} = 0{,}940 \end{gathered}'
        op: 'Odczytujemy kąt $\alpha_{\text{gr}} = \arcsin(0{,}940)$ za pomocą kalkulatora'
        why: 'Zaokrąglamy do dziesiątych części stopnia (trzy cyfry znaczące).'
    final: 'v_1 = 2{,}00 \cdot 10^8\ \frac{\text{m}}{\text{s}},\qquad \lambda_1 = 420\ \text{nm},\qquad \alpha_{\text{gr}} \approx 70{,}1^\circ'
  - label: '4.2 Soczewka skupiająca: ogniskowa, położenie przedmiotu i obrazu'
    task: 'f,\; x,\; y'
    idea: 'Z definicji zdolności skupiającej $f = \frac{1}{Z}$. Dla obrazu rzeczywistego $y > 0$, więc powiększenie $p = \frac{y}{x} = 2$ pozwala wyrazić równanie soczewki przez jedną niewiadomą $x$.'
    steps:
      - eq: 'f = \frac{1}{Z} = \frac{1}{+5{,}0\ \text{m}^{-1}} = 0{,}20\ \text{m} = 20\ \text{cm}'
        op: 'Wstawiamy $y = 2x$ do równania soczewki cienkiej $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$'
        why: 'Obraz jest rzeczywisty (powstaje na ekranie), więc $y > 0$.'
      - eq: '\frac{1}{f} = \frac{1}{x} + \frac{1}{2x} = \frac{3}{2x}'
        op: 'Wyznaczamy wzory na $x$ oraz $y = 2x$ i podstawiamy $f = 20\ \text{cm}$'
        why: 'Oba odcinki wyrażają się prosto przez ogniskową: $x = 1{,}5\,f$ oraz $y = 3\,f$.'
      - eq: 'x = \frac{3}{2}f = 1{,}5 \cdot 20\ \text{cm},\qquad y = 2x'
        op: 'Obliczamy $x$ i $y$, sprawdzamy równanie soczewki oraz określamy zmianę ogniskowej w wodzie'
        why: 'Kontrola: $\frac{1}{30} + \frac{1}{60} = \frac{3}{60} = \frac{1}{20}\ \text{cm}^{-1}$. W wodzie względny współczynnik załamania maleje z $1{,}50$ do $\frac{1{,}50}{1{,}33} \approx 1{,}13 > 1$, więc promienie załamują się słabiej – ogniskowa $f$ znacznie rośnie, a soczewka pozostaje skupiająca.'
    final: '\begin{gathered} f = 20\ \text{cm},\qquad x = 30\ \text{cm},\qquad y = 60\ \text{cm} \\ \text{w wodzie: } f_{\text{wody}} > f\ (\text{ogniskowa rośnie}) \end{gathered}'
  - label: '4.3 Siatka dyfrakcyjna: stała d, kąt pierwszego rzędu i liczba prążków'
    task: 'd,\; \theta_1,\; n_{\max},\; N_{\text{pr}}'
    idea: 'Stała siatki to odwrotność gęstości rys. Z równania $d\sin\theta_n = n\lambda_0$ wyznaczamy najpierw $\sin\theta_1$, a maksymalny rząd z nierówności $\sin\theta_n \le 1$.'
    steps:
      - eq: 'd = \frac{1\ \text{mm}}{500} = 2{,}0 \cdot 10^{-3}\ \text{mm} = 2{,}0 \cdot 10^{-6}\ \text{m} = 2000\ \text{nm}'
        op: 'Obliczamy $\sin\theta_1$ i kąt $\theta_1$ dla prążka pierwszego rzędu ($n = 1$)'
        why: 'Zapis obu długości w nanometrach daje natychmiast bezwymiarowy iloraz bez potęg dziesiątki.'
      - eq: '\sin\theta_1 = \frac{1 \cdot \lambda_0}{d} = \frac{630\ \text{nm}}{2000\ \text{nm}} = 0{,}315 \implies \theta_1 \approx 18{,}4^\circ'
        op: 'Wyznaczamy maksymalny rząd widma z warunku $\sin\theta_n = \frac{n\lambda_0}{d} \le 1$'
        why: 'Sinus kąta nie może przekroczyć jedności, więc $n$ jest największą liczbą całkowitą nieprzekraczającą $\frac{d}{\lambda_0}$.'
      - eq: 'n \le \frac{d}{\lambda_0} = \frac{2000\ \text{nm}}{630\ \text{nm}} \approx 3{,}17 \implies n_{\max} = 3'
        op: 'Obliczamy łączną liczbę wszystkich prążków jasnych'
        why: 'Po obu stronach prążka zerowego ($n = 0$) powstają symetrycznie rzędy $1, 2, 3$, czyli łącznie $2n_{\max} + 1$ prążków.'
      - eq: 'N_{\text{pr}} = 2n_{\max} + 1 = 2 \cdot 3 + 1'
        op: 'Wykonujemy działanie'
        why: 'W pełnym półokręgu za siatką zaobserwujemy dokładnie siedem prążków jasnych.'
    final: 'd = 2{,}0\ \mu\text{m},\qquad \theta_1 \approx 18{,}4^\circ,\qquad n_{\max} = 3,\qquad N_{\text{pr}} = 7'
result: 'W rdzeniu światłowodu $v_1 = 2{,}00 \cdot 10^8\ \text{m/s}$, $\lambda_1 = 420\ \text{nm}$, a kąt graniczny wynosi $\alpha_{\text{gr}} \approx 70{,}1^\circ$. Soczewka ma ogniskową $f = 20\ \text{cm}$, przedmiot należy ustawić w $x = 30\ \text{cm}$, a ekran w $y = 60\ \text{cm}$; po zanurzeniu w wodzie ogniskowa wyraźnie wzrośnie (względny współczynnik załamania maleje, lecz pozostaje większy od $1$). Dla siatki dyfrakcyjnej $d = 2{,}0\ \mu\text{m}$, $\theta_1 \approx 18{,}4^\circ$, maksymalny rząd $n_{\max} = 3$, co daje łącznie $7$ prążków jasnych.'
answer: |
  **Schemat punktowania (0–5 pkt):**
  - **1 pkt (4.1a)** – poprawne obliczenie prędkości $v_1 = 2{,}00 \cdot 10^8\ \text{m/s}$ oraz długości fali $\lambda_1 = 420\ \text{nm}$.
  - **1 pkt (4.1b)** – poprawne wyznaczenie kąta granicznego $\alpha_{\text{gr}} \approx 70{,}1^\circ$ (akceptowane $70^\circ$).
  - **1 pkt (4.2a)** – poprawne obliczenie $f = 20\ \text{cm}$, $x = 30\ \text{cm}$ oraz $y = 60\ \text{cm}$.
  - **1 pkt (4.2b)** – poprawny wniosek o wzroście ogniskowej w wodzie z odwołaniem do zmniejszenia względnego współczynnika załamania $\frac{n_{\text{szkła}}}{n_{\text{otocz}}}$.
  - **1 pkt (4.3)** – poprawne obliczenie $d = 2{,}0\ \mu\text{m}$, $\theta_1 \approx 18{,}4^\circ$, $n_{\max} = 3$ oraz łącznej liczby $7$ prążków.
```

### Zadanie 5 (0–5 pkt) – Zjawisko fotoelektryczne, widmo atomu wodoru i fala de Broglie'a

W pracowni fizycznej badano zjawisko fotoelektryczne zewnętrzne na metalowej fotokatodzie, wyznaczając napięcie hamowania $U_h$ dla różnych częstotliwości $f$ światła monochromatycznego. Prosta dopasowana do punktów pomiarowych na wykresie $U_h(f)$ przecina oś poziomą w punkcie częstotliwości granicznej $f_{\text{gr}} = 5{,}50 \cdot 10^{14}\ \text{Hz}$ i przechodzi przez punkt $(f_1 = 1{,}00 \cdot 10^{15}\ \text{Hz},\; U_{h,1} = 1{,}86\ \text{V})$. W obliczeniach przyjmij: $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$ oraz energie poziomów atomu wodoru $E_n = -\frac{13{,}6\ \text{eV}}{n^2}$.

```reveal
title: 'Zadanie 5 (0–5 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/prog-fotoemisji
  alt: 'Wykres napięcia hamowania rozpoczyna się przy częstotliwości progowej. Jego nachylenie jest równe h podzielonemu przez e.'
prompt: |
  **5.1 (2 pkt).** Przekształć równanie Einsteina-Millikana do liniowej postaci $U_h(f)$, oblicz z nachylenia opisanej prostej doświadczalną wartość ilorazu $\frac{h}{e}$ (oraz wynikającą stąd wartość stałej Plancka $h_{\text{dośw}}$), a także oblicz pracę wyjścia $W$ elektronu z tej fotokatody (w dżulach i w elektronowoltach, używając tablicowej wartości $h$).

  **5.2 (2 pkt).** Tę samą fotokatodę ($W = 2{,}28\ \text{eV}$) oświetlono promieniowaniem emitowanym przez wzbudzone atomy wodoru w dwóch przejściach serii Balmera: $n = 3 \to 2$ (linia $H_\alpha$) oraz $n = 4 \to 2$ (linia $H_\beta$). Oblicz energie obu fotonów w elektronowoltach, rozstrzygnij, które przejście wywoła zjawisko fotoelektryczne, i wyznacz napięcie hamowania $U_h$ dla tego przejścia.

  **5.3 (1 pkt).** Oblicz najkrótszą długość fali de Broglie'a $\lambda_{\min}$ fotoelektronów wybitych w podpunkcie 5.2 (wynik podaj w nanometrach).
hint: 'W podpunkcie 5.1 pamiętaj, że $U_h = 0$ dokładnie przy $f = f_{\text{gr}}$, więc masz dwa punkty na prostej: $(5{,}50 \cdot 10^{14}\ \text{Hz};\; 0\ \text{V})$ oraz $(1{,}00 \cdot 10^{15}\ \text{Hz};\; 1{,}86\ \text{V})$. W podpunkcie 5.3 najkrótszą falę de Broglie''a mają elektrony o największym pędzie, czyli największej energii kinetycznej $E_{k,\max} = eU_h$!'
parts:
  - label: '5.1 Równanie prostej Uh(f), stała Plancka i praca wyjścia'
    task: '\frac{h}{e},\; h_{\text{dośw}},\; W'
    idea: 'Z równania Einsteina-Millikana $hf = W + eU_h$ wyznaczamy $U_h$ jako funkcję liniową częstotliwości $f$. Jej nachylenie to $\frac{h}{e}$, a dla $f = f_{\text{gr}}$ energia fotonu jest dokładnie równa pracy wyjścia.'
    steps:
      - eq: 'hf = W + eU_h \implies U_h(f) = \frac{h}{e}\,f - \frac{W}{e}'
        op: 'Obliczamy nachylenie prostej z dwóch podanych punktów'
        why: 'Różnica częstotliwości wynosi $\Delta f = 1{,}00 \cdot 10^{15} - 0{,}550 \cdot 10^{15} = 4{,}50 \cdot 10^{14}\ \text{Hz}$.'
      - eq: '\begin{gathered} \frac{h_{\text{dośw}}}{e} = \frac{U_{h,1} - 0}{f_1 - f_{\text{gr}}} = \frac{1{,}86\ \text{V}}{4{,}50 \cdot 10^{14}\ \text{Hz}} \\ \approx 4{,}133 \cdot 10^{-15}\ \text{V}\cdot\text{s} \end{gathered}'
        op: 'Mnożymy przez ładunek elementarny $e = 1{,}602 \cdot 10^{-19}\ \text{C}$'
        why: 'Jednostka: $\text{V}\cdot\text{s}\cdot\text{C} = \text{J}\cdot\text{s}$.'
      - eq: '\begin{gathered} h_{\text{dośw}} = 4{,}133 \cdot 10^{-15}\ \text{V}\cdot\text{s} \cdot 1{,}602 \cdot 10^{-19}\ \text{C} \\ \approx 6{,}62 \cdot 10^{-34}\ \text{J}\cdot\text{s} \end{gathered}'
        op: 'Obliczamy pracę wyjścia $W = h f_{\text{gr}}$ (dla tablicowego $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$)'
        why: 'Przy częstotliwości granicznej energia fotonu wystarcza dokładnie na wyrwanie elektronu z $E_{k,\max} = 0$.'
      - eq: '\begin{gathered} W = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 5{,}50 \cdot 10^{14}\ \text{s}^{-1} \\ \approx 3{,}65 \cdot 10^{-19}\ \text{J} \end{gathered}'
        op: 'Przeliczamy pracę wyjścia na elektronowolty, dzieląc przez $1{,}602 \cdot 10^{-19}\ \text{J/eV}$'
        why: 'Wartość ok. $2{,}28\ \text{eV}$ odpowiada pracy wyjścia sodu.'
      - eq: 'W = \frac{3{,}6465 \cdot 10^{-19}\ \text{J}}{1{,}602 \cdot 10^{-19}\ \text{J/eV}}'
        op: 'Wykonujemy dzielenie i zestawiamy wszystkie wyniki z trzema cyframi znaczącymi'
        why: 'Doświadczalna wartość $h_{\text{dośw}} \approx 6{,}62 \cdot 10^{-34}\ \text{J}\cdot\text{s}$ zgadza się z tablicową na poziomie $0{,}15\%$.'
    final: '\begin{gathered} \frac{h_{\text{dośw}}}{e} \approx 4{,}13 \cdot 10^{-15}\ \text{V}\cdot\text{s},\qquad h_{\text{dośw}} \approx 6{,}62 \cdot 10^{-34}\ \text{J}\cdot\text{s} \\ W \approx 3{,}65 \cdot 10^{-19}\ \text{J} \approx 2{,}28\ \text{eV} \end{gathered}'
  - label: '5.2 Przejścia serii Balmera i napięcie hamowania'
    task: 'E_{32},\; E_{42},\; U_h'
    idea: 'Z warunku Bohra energia emitowanego fotonu wynosi $E_{m \to k} = E_m - E_k$. Fotoefekt zajdzie wyłącznie wtedy, gdy energia fotonu przekroczy pracę wyjścia $W = 2{,}28\ \text{eV}$.'
    steps:
      - eq: '\begin{gathered} E_2 = -\frac{13{,}6}{2^2}\ \text{eV} = -3{,}40\ \text{eV},\qquad E_3 = -\frac{13{,}6}{3^2}\ \text{eV} \approx -1{,}51\ \text{eV} \\ E_4 = -\frac{13{,}6}{4^2}\ \text{eV} = -0{,}85\ \text{eV} \end{gathered}'
        op: 'Obliczamy energie fotonów dla obu przejść'
        why: 'Odejmujemy energię poziomu końcowego ($n = 2$) od energii poziomu początkowego.'
      - eq: '\begin{gathered} E_{32} = E_3 - E_2 = -1{,}51 - (-3{,}40) = 1{,}89\ \text{eV} \\ E_{42} = E_4 - E_2 = -0{,}85 - (-3{,}40) = 2{,}55\ \text{eV} \end{gathered}'
        op: 'Porównujemy obie energie z pracą wyjścia $W = 2{,}28\ \text{eV}$'
        why: 'Foton $H_\alpha$ ma za małą energię ($1{,}89\ \text{eV} < 2{,}28\ \text{eV}$ – fotoefekt nie zajdzie), natomiast foton $H_\beta$ spełnia warunek $2{,}55\ \text{eV} > 2{,}28\ \text{eV}$.'
      - eq: 'E_{k,\max} = E_{42} - W = 2{,}55\ \text{eV} - 2{,}28\ \text{eV} = 0{,}27\ \text{eV}'
        op: 'Wyznaczamy napięcie hamowania z $eU_h = E_{k,\max}$'
        why: 'Gdy energia jest wyrażona w elektronowoltach, wartość napięcia hamowania w woltach jest liczbowo równa tej energii.'
    final: '\begin{gathered} E_{32} = 1{,}89\ \text{eV}\ (\text{brak efektu}) \\ E_{42} = 2{,}55\ \text{eV},\qquad U_h = 0{,}27\ \text{V} \end{gathered}'
  - label: '5.3 Najkrótsza długość fali de Broglie''a fotoelektronów'
    task: '\lambda_{\min}'
    idea: 'Ponieważ $E_{k,\max} = 0{,}27\ \text{eV} \ll m_e c^2 = 511\ \text{keV}$, ruch fotoelektronów jest w pełni nierelatywistyczny: $p_{\max} = \sqrt{2m_e E_{k,\max}}$ oraz $\lambda_{\min} = \frac{h}{p_{\max}}$.'
    steps:
      - eq: 'E_{k,\max} = 0{,}27\ \text{eV} \cdot 1{,}602 \cdot 10^{-19}\ \frac{\text{J}}{\text{eV}} \approx 4{,}325 \cdot 10^{-20}\ \text{J}'
        op: 'Zapisujemy wzór na długość fali de Broglie''a i kontrolujemy jednostki SI'
        why: 'Jednostka: $\frac{\text{J}\cdot\text{s}}{\sqrt{\text{kg}\cdot\text{J}}} = \frac{\text{kg}\cdot\text{m}^2/\text{s}}{\text{kg}\cdot\text{m/s}} = \text{m}$.'
      - eq: '\lambda_{\min} = \frac{h}{\sqrt{2m_e E_{k,\max}}}'
        op: 'Podstawiamy dane liczbowe'
        why: 'Najpierw obliczamy iloczyn pod pierwiastkiem, potem pierwiastkujemy (otrzymując pęd $p_{\max}$), a na końcu dzielimy $h$ przez $p_{\max}$.'
      - eq: '\begin{gathered} p_{\max} = \sqrt{2 \cdot 9{,}11 \cdot 10^{-31}\ \text{kg} \cdot 4{,}325 \cdot 10^{-20}\ \text{J}} \\ = \sqrt{7{,}881 \cdot 10^{-50}}\ \frac{\text{kg}\cdot\text{m}}{\text{s}} \approx 2{,}807 \cdot 10^{-25}\ \frac{\text{kg}\cdot\text{m}}{\text{s}} \end{gathered}'
        op: 'Dzielimy stałą Plancka przez $p_{\max}$'
        why: 'Otrzymujemy wynik w metrach, który przeliczamy na nanometry ($1\ \text{nm} = 10^{-9}\ \text{m}$).'
      - eq: '\lambda_{\min} = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}}{2{,}807 \cdot 10^{-25}\ \text{kg}\cdot\text{m/s}} \approx 2{,}36 \cdot 10^{-9}\ \text{m}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących (zgodnie z $0{,}27\ \text{eV}$)'
        why: 'Różnica $2{,}55 - 2{,}28 = 0{,}27\ \text{eV}$ ma dwie cyfry znaczące.'
    final: '\lambda_{\min} \approx 2{,}4\ \text{nm}'
result: 'Z nachylenia prostej $U_h(f)$ otrzymujemy $\frac{h_{\text{dośw}}}{e} \approx 4{,}13 \cdot 10^{-15}\ \text{V}\cdot\text{s}$, czyli $h_{\text{dośw}} \approx 6{,}62 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, a praca wyjścia wynosi $W \approx 3{,}65 \cdot 10^{-19}\ \text{J} \approx 2{,}28\ \text{eV}$. Z dwóch linii serii Balmera ($E_{32} = 1{,}89\ \text{eV}$ oraz $E_{42} = 2{,}55\ \text{eV}$) zjawisko fotoelektryczne wywoła wyłącznie linia $H_\beta$ ($n = 4 \to 2$), dając napięcie hamowania $U_h = 0{,}27\ \text{V}$ i najkrótszą falę de Broglie''a fotoelektronów $\lambda_{\min} \approx 2{,}4\ \text{nm}$.'
answer: |
  **Schemat punktowania (0–5 pkt):**
  - **1 pkt (5.1a)** – poprawne przekształcenie $U_h(f) = \frac{h}{e}f - \frac{W}{e}$ oraz wyznaczenie $\frac{h}{e} \approx 4{,}13 \cdot 10^{-15}\ \text{V}\cdot\text{s}$ i $h_{\text{dośw}} \approx 6{,}62 \cdot 10^{-34}\ \text{J}\cdot\text{s}$.
  - **1 pkt (5.1b)** – poprawne obliczenie pracy wyjścia $W \approx 3{,}65 \cdot 10^{-19}\ \text{J} \approx 2{,}28\ \text{eV}$.
  - **1 pkt (5.2a)** – poprawne obliczenie energii fotonów $E_{32} = 1{,}89\ \text{eV}$ oraz $E_{42} = 2{,}55\ \text{eV}$ i poprawne wskazanie przejścia $4 \to 2$.
  - **1 pkt (5.2b)** – poprawne wyznaczenie $E_{k,\max} = 0{,}27\ \text{eV}$ i napięcia hamowania $U_h = 0{,}27\ \text{V}$.
  - **1 pkt (5.3)** – poprawne obliczenie najkrótszej długości fali de Broglie'a $\lambda_{\min} \approx 2{,}4\ \text{nm}$ (akceptowane $2{,}36\ \text{nm}$).
```

```recap
title: 'Przypomnienie przed Zadaniem 6: deficyt masy, logarytmy w rozpadzie i anihilacja par'
prompt: 'Ostatnie zadanie arkusza łączy trzy kluczowe umiejętności z fizyki jądrowej – sprawdź przed startem najważniejsze wzory i prawa zachowania.'
tabs:
  - label: 'Deficyt masy i energia reakcji'
    text: 'Energia wydzielona w reakcji jądrowej wynosi $Q = (m_{\text{sub}} - m_{\text{prod}})c^2$, gdzie równoważnik energetyczny jednej jednostki masy atomowej to $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$. Gdy $Q > 0$, reakcja jest egzoenergetyczna (masa spoczynkowa produktów jest mniejsza od masy substratów).'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/jadro-atomowe-deficyt-masy-i-energia-wiazania
    linkLabel: 'Otwórz lekcję o deficycie masy i energii wiązania'
  - label: 'Rozpad β⁺ i czas połowiczny'
    text: 'W rozpadzie $\beta^+$ proton zamienia się w neutron, pozyton i neutrino elektronowe: ${}^{A}_{Z}\text{X} \to {}^{A}_{Z-1}\text{Y} + {}^{0}_{+1}\text{e} + \nu_e$. Aktywność próbki maleje wykładniczo: $A(t) = A_0\left(\frac{1}{2}\right)^{t/T}$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/rozpady-promieniotworcze-i-czas-polowicznego-rozpadu
    linkLabel: 'Otwórz lekcję o rozpadach promieniotwórczych'
  - label: 'Logarytm przy niecałkowitym t/T'
    text: 'Aby wyznaczyć wykładnik $x = \frac{t}{T}$ z równania $\left(\frac{1}{2}\right)^x = u$, logarytmujemy obie strony: $x\log(0{,}5) = \log u \implies x = \frac{\log u}{\log(0{,}5)}$ (można użyć logarytmu dziesiętnego $\log$ albo naturalnego $\ln$ – iloraz jest taki sam!).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
    linkLabel: 'Otwórz lekcję o prawach działań na logarytmach'
  - label: 'Anihilacja pary e⁻ e⁺'
    text: 'W anihilacji spoczywającej pary elektron–pozyton powstają co najmniej dwa fotony gamma o energiach $E_\gamma = m_e c^2 = 0{,}511\ \text{MeV}$ lecące w przeciwnych kierunkach, ponieważ pojedynczy foton ma niezerowy pęd $p = \frac{E}{c} \neq 0$ i nie mógłby zachować zerowego pędu początkowego.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/rozszczepienie-synteza-gwiazdy-i-anihilacja-par
    linkLabel: 'Otwórz lekcję o rozszczepieniu, syntezie i anihilacji par'
```

### Zadanie 6 (0–6 pkt) – Synteza termojądrowa, rozpad fluoru ¹⁸F i anihilacja par w diagnostyce PET

Współczesna fizyka jądrowa znajduje zastosowanie zarówno w badaniach nad energetyką termojądrową, jak i w medycznej diagnostyce obrazowej PET (pozytonowej tomografii emisyjnej). W eksperymentalnych reaktorach termojądrowych wykorzystuje się reakcję syntezy jąder deuteru i trytu:

$$
{}^{2}_{1}\text{H} + {}^{3}_{1}\text{H} \to {}^{4}_{2}\text{He} + {}^{1}_{0}\text{n}
$$

Z kolei w tomografii PET podaje się pacjentowi radiofarmaceutyk zawierający promieniotwórczy izotop fluoru ${}^{18}_{9}\text{F}$, który ulega rozpadowi $\beta^+$ z czasem połowicznego rozpadu $T = 110\ \text{min}$. Wyemitowany pozyton szybko wyhamowuje w tkance, po czym niemal w spoczynku anihiluje z napotkanym elektronem.

Dane tablicowe (masy jąder i stałe):
- $m({}^{2}_{1}\text{H}) = 2{,}01355\ \text{u}$, $m({}^{3}_{1}\text{H}) = 3{,}01550\ \text{u}$, $m({}^{4}_{2}\text{He}) = 4{,}00151\ \text{u}$, $m({}^{1}_{0}\text{n}) = 1{,}00866\ \text{u}$,
- $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$, $m_e c^2 = 0{,}511\ \text{MeV}$, $1\ \text{MeV} = 1{,}602 \cdot 10^{-13}\ \text{J}$,
- $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$.

```reveal
title: 'Zadanie 6 (0–6 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/aktywnosc-fluoru
  alt: 'Po około 191 minutach aktywność fluoru-18 spada do 30 procent wartości początkowej.'
prompt: |
  **6.1 (2 pkt).** Oblicz energię $Q$ wydzieloną w jednej reakcji syntezy deuteru z trytem (wyraź wynik w $\text{MeV}$ oraz w $\text{pJ}$).

  **6.2 (2 pkt).** Zapisz pełne równanie rozpadu $\beta^+$ jądra ${}^{18}_{9}\text{F}$ (z podaniem symbolu jądra potomnego oraz wszystkich emitowanych cząstek). Następnie oblicz, po jakim czasie $t$ (w minutach) aktywność próbki zawierającej izotop ${}^{18}_{9}\text{F}$ spadnie do $30\%$ jej wartości początkowej.

  **6.3 (2 pkt).** Wyjaśnij, odwołując się do zasady zachowania pędu, dlaczego w anihilacji spoczywającej pary elektron–pozyton ($e^- + e^+ \to 2\gamma$) nie może powstać pojedynczy foton gamma, lecz muszą powstać co najmniej dwa fotony lecące w przeciwnych kierunkach. Oblicz długość fali $\lambda_\gamma$ (w pikometrach) każdego z dwóch identycznych fotonów powstałych w tym procesie.
hint: 'W podpunkcie 6.1 zachowaj wszystkie cyfry znaczące podczas odejmowania mas w jednostkach $\text{u}$ (różnica jest rzędu $0{,}019\ \text{u}$, więc przedwczesne zaokrąglenie niszczy wynik!). W podpunkcie 6.2 sprawdź wynik intuicyjnie: $30\%$ leży między $50\%$ (po $1T = 110\ \text{min}$) a $25\%$ (po $2T = 220\ \text{min}$).'
parts:
  - label: '6.1 Bilans energetyczny syntezy deuteru z trytem'
    task: 'Q'
    idea: 'Obliczamy ubytek masy spoczynkowej $\Delta m = m_{\text{sub}} - m_{\text{prod}}$ w jednostkach masy atomowej $\text{u}$ i mnożymy go przez przelicznik $931{,}5\ \text{MeV/u}$.'
    steps:
      - eq: '\begin{gathered} m_{\text{sub}} = 2{,}01355\ \text{u} + 3{,}01550\ \text{u} = 5{,}02905\ \text{u} \\ m_{\text{prod}} = 4{,}00151\ \text{u} + 1{,}00866\ \text{u} = 5{,}01017\ \text{u} \end{gathered}'
        op: 'Obliczamy ubytek masy $\Delta m = m_{\text{sub}} - m_{\text{prod}}$'
        why: 'Suma mas produktów jest mniejsza od sumy mas substratów, więc reakcja jest egzoenergetyczna ($Q > 0$).'
      - eq: '\Delta m = 5{,}02905\ \text{u} - 5{,}01017\ \text{u} = 0{,}01888\ \text{u}'
        op: 'Przeliczamy ubytek masy na energię w megaelektronowoltach'
        why: 'Korzystamy z równoważnika $1\ \text{u}\cdot c^2 = 931{,}5\ \text{MeV}$.'
      - eq: 'Q = 0{,}01888\ \text{u} \cdot 931{,}5\ \frac{\text{MeV}}{\text{u}} \approx 17{,}587\ \text{MeV} \approx 17{,}59\ \text{MeV}'
        op: 'Przeliczamy energię $Q$ na dżule i pikodżule ($1\ \text{pJ} = 10^{-12}\ \text{J}$)'
        why: 'Mnożymy przez $1{,}602 \cdot 10^{-13}\ \text{J/MeV}$.'
      - eq: 'Q = 17{,}587 \cdot 1{,}602 \cdot 10^{-13}\ \text{J} \approx 2{,}817 \cdot 10^{-12}\ \text{J}'
        op: 'Przeliczamy wynik na pikodżule i zestawiamy obie jednostki'
        why: 'Różnica mas $\Delta m = 0{,}01888\ \text{u}$ oraz przeliczniki mają cztery cyfry znaczące, więc otrzymujemy $17{,}59\ \text{MeV}$ oraz $2{,}817\ \text{pJ} \approx 2{,}82\ \text{pJ}$.'
    final: 'Q \approx 17{,}59\ \text{MeV} \approx 2{,}82\ \text{pJ}'
  - label: '6.2 Równanie rozpadu β⁺ i czas spadku aktywności do 30%'
    task: 't'
    idea: 'W rozpadzie $\beta^+$ liczba masowa $A$ się nie zmienia, a liczba atomowa $Z$ maleje o $1$ ($9 \to 8$, czyli tlen). Czas $t$ wyznaczamy z prawa rozpadu za pomocą logarytmów.'
    steps:
      - eq: '{}^{18}_{9}\text{F} \to {}^{18}_{8}\text{O} + {}^{0}_{+1}\text{e} + \nu_e'
        op: 'Zapisujemy prawo rozpadu dla aktywności z warunkiem $\frac{A(t)}{A_0} = 0{,}30$'
        why: 'Kontrola zachowania liczb w równaniu rozpadu: $18 = 18 + 0 + 0$ (nukleony) oraz $9 = 8 + 1 + 0$ (ładunek).'
      - eq: '\left(\frac{1}{2}\right)^{t/T} = 0{,}30'
        op: 'Logarytmujemy obie strony równania logarytmem dziesiętnym'
        why: 'Własność $\log(a^x) = x\log a$ sprowadza niewiadomą z wykładnika na poziom czynnika.'
      - eq: '\frac{t}{T}\log(0{,}50) = \log(0{,}30)'
        op: 'Wyznaczamy $t$, mnożąc przez $T$ i dzieląc przez $\log(0{,}50) \neq 0$'
        why: 'Oba logarytmy są ujemne, więc ich iloraz jest liczbą dodatnią.'
      - eq: '\begin{gathered} t = T \cdot \frac{\log(0{,}30)}{\log(0{,}50)} = 110\ \text{min} \cdot \frac{-0{,}5229}{-0{,}3010} \\ \approx 110\ \text{min} \cdot 1{,}737 \end{gathered}'
        op: 'Wykonujemy mnożenie i weryfikujemy wynik intuicyjnie'
        why: 'Po $1T = 110\ \text{min}$ zostaje $50\%$, po $2T = 220\ \text{min}$ zostaje $25\%$, więc wynik ok. $191\ \text{min}$ dla $30\%$ leży dokładnie tam, gdzie powinien.'
    final: '{}^{18}_{9}\text{F} \to {}^{18}_{8}\text{O} + {}^{0}_{+1}\text{e} + \nu_e,\qquad t \approx 191\ \text{min}'
  - label: '6.3 Zachowanie pędu w anihilacji i długość fali fotonów gamma'
    task: '\lambda_\gamma'
    idea: 'Całkowita energia spoczynkowa pary $2m_e c^2$ dzieli się po równo na dwa fotony gamma o przeciwnych pędach, więc każdy foton ma energię $E_\gamma = m_e c^2 = 0{,}511\ \text{MeV}$.'
    steps:
      - eq: 'E_\gamma = m_e c^2 = 0{,}511\ \text{MeV}'
        op: 'Przeliczamy energię pojedynczego fotonu na dżule'
        why: 'Spoczywająca para ma pęd $\vec{p}_{\text{przed}} = \vec{0}$. Pojedynczy foton zawsze ma niezerowy pęd $p_\gamma = \frac{E_\gamma}{c} \neq 0$, więc złamałby zasadę zachowania pędu; dopiero dwa fotony o równych energiach i przeciwnych zwrotach spełniają $\vec{p}_1 + \vec{p}_2 = \vec{0}$.'
      - eq: 'E_\gamma = 0{,}511 \cdot 1{,}602 \cdot 10^{-13}\ \text{J} \approx 8{,}186 \cdot 10^{-14}\ \text{J}'
        op: 'Wyznaczamy długość fali $\lambda_\gamma$ ze wzoru $E_\gamma = \frac{hc}{\lambda_\gamma}$'
        why: 'Kontrola jednostek SI: $\frac{\text{J}\cdot\text{s}\cdot\text{m/s}}{\text{J}} = \text{m}$.'
      - eq: '\begin{gathered} \lambda_\gamma = \frac{hc}{E_\gamma} = \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 3{,}00 \cdot 10^8\ \text{m/s}}{8{,}186 \cdot 10^{-14}\ \text{J}} \\ = \frac{1{,}989 \cdot 10^{-25}}{8{,}186 \cdot 10^{-14}}\ \text{m} \approx 2{,}430 \cdot 10^{-12}\ \text{m} \end{gathered}'
        op: 'Zapisujemy wynik w pikometrach ($1\ \text{pm} = 10^{-12}\ \text{m}$)'
        why: 'Dane mają trzy cyfry znaczące.'
    final: '\lambda_\gamma \approx 2{,}43\ \text{pm}'
result: 'W jednej reakcji syntezy D–T wydziela się $Q \approx 17{,}59\ \text{MeV} \approx 2{,}82\ \text{pJ}$. Równanie rozpadu to ${}^{18}_{9}\text{F} \to {}^{18}_{8}\text{O} + {}^{0}_{+1}\text{e} + \nu_e$, a spadek aktywności do $30\%$ trwa $t \approx 191\ \text{min}$. W anihilacji spoczywającej pary $e^- e^+$ muszą powstać co najmniej dwa fotony o przeciwnych pędach, ponieważ pojedynczy foton ma niezerowy pęd $p = \frac{E}{c}$ i naruszyłby zasadę zachowania pędu; długość fali każdego z dwóch fotonów wynosi $\lambda_\gamma \approx 2{,}43\ \text{pm}$.'
answer: |
  **Schemat punktowania (0–6 pkt):**
  - **1 pkt (6.1a)** – poprawne obliczenie ubytku masy $\Delta m = 0{,}01888\ \text{u}$.
  - **1 pkt (6.1b)** – poprawne obliczenie energii $Q \approx 17{,}59\ \text{MeV}$ oraz przeliczenie na $2{,}82\ \text{pJ}$ (akceptowane $2{,}82 \cdot 10^{-12}\ \text{J}$).
  - **1 pkt (6.2a)** – zapisanie pełnego równania rozpadu ${}^{18}_{9}\text{F} \to {}^{18}_{8}\text{O} + {}^{0}_{+1}\text{e} + \nu_e$ (łącznie z neutrinem).
  - **1 pkt (6.2b)** – poprawne wyznaczenie czasu $t \approx 191\ \text{min}$ za pomocą logarytmu.
  - **1 pkt (6.3a)** – poprawne uzasadnienie powstania co najmniej dwóch fotonów lecących przeciwnie na podstawie zasady zachowania pędu.
  - **1 pkt (6.3b)** – poprawne obliczenie długości fali $\lambda_\gamma \approx 2{,}43\ \text{pm}$.
```

## Finałowy test maturalny: przekrój całego czteroletniego kursu (10 pkt)

Dziesięć poniższych pytań obejmuje cały program fizyki rozszerzonej – od mechaniki i bryły sztywnej, przez grawitację, termodynamikę i elektromagnetyzm, aż po optykę, kwanty i szczególną teorię względności. W każdym pytaniu dokładnie jedna odpowiedź jest poprawna.

```quiz
title: 'Finałowy test maturalny z całego kursu fizyki rozszerzonej (10 pytań)'
questions:
  - question: '1. Piłka o masie $0{,}20\ \text{kg}$ uderza prostopadle w pionową ścianę z prędkością $10\ \text{m/s}$ i odbija się sprężyście w przeciwną stronę z taką samą wartością prędkości. Czas zderzenia wynosi $0{,}040\ \text{s}$. Średnia wartość siły, jaką ściana działa na piłkę podczas odbicia, jest równa:'
    options:
      - text: '$0\ \text{N}$'
        feedback: 'To klasyczny błąd pominięcia zwrotu wektora: prędkość zmieniła się z $+10\ \text{m/s}$ na $-10\ \text{m/s}$, więc $|\Delta v_x| = 20\ \text{m/s}$, a nie $0$!'
      - text: '$50\ \text{N}$'
        feedback: 'Wartość $50\ \text{N} = \frac{0{,}20 \cdot 10}{0{,}040}$ odpowiada jedynie wyhamowaniu piłki do zera (zderzenie niesprężyste), bez ponownego rozpędzenia jej w stronę przeciwną.'
      - text: '$100\ \text{N}$'
        correct: true
      - text: '$200\ \text{N}$'
        feedback: 'Sprawdź rachunek: $|\Delta p_x| = 2mv = 2 \cdot 0{,}20 \cdot 10 = 4{,}0\ \text{kg}\cdot\text{m/s}$, a dzielenie $4{,}0 / 0{,}040$ daje $100\ \text{N}$, nie $200\ \text{N}$.'
    explanation: |
      Przy wyborze osi $Ox$ ku ścianie $v_{1x} = +10\ \text{m/s}$, $v_{2x} = -10\ \text{m/s}$, więc zmiana pędu wynosi:

      $$
      \Delta p_x = m(v_{2x} - v_{1x}) = 0{,}20 \cdot (-10 - 10)\ \frac{\text{kg}\cdot\text{m}}{\text{s}} = -4{,}0\ \frac{\text{kg}\cdot\text{m}}{\text{s}}
      $$

      Średnia wartość siły z II zasady dynamiki w postaci pędowej to $F_{\text{śr}} = \frac{|\Delta p_x|}{\Delta t} = \frac{4{,}0}{0{,}040}\ \text{N} = 100\ \text{N}$.
  - question: '2. Łyżwiarz podczas piruetu (pomijamy tarcie lodu i opór powietrza) przyciąga ręce do tułowia, zmniejszając swój moment bezwładności względem osi obrotu $2$-krotnie. W wyniku tego manewru:'
    options:
      - text: 'prędkość kątowa $\omega$ rośnie $2$-krotnie, a energia kinetyczna obrotu $E_k$ rośnie $2$-krotnie'
        correct: true
      - text: 'prędkość kątowa $\omega$ rośnie $2$-krotnie, a energia kinetyczna obrotu $E_k$ pozostaje stała'
        feedback: 'Moment pędu $L = I\omega$ jest stały, ale energia kinetyczna $E_k = \frac{L^2}{2I}$ rośnie kosztem pracy mięśni przyciągających ramiona ku osi!'
      - text: 'prędkość kątowa $\omega$ rośnie $4$-krotnie, a energia kinetyczna obrotu $E_k$ rośnie $2$-krotnie'
        feedback: 'Skoro $I_1\omega_1 = I_2\omega_2$ i $I_2 = \frac{1}{2}I_1$, to $\omega_2 = 2\omega_1$, a nie $4\omega_1$.'
      - text: 'prędkość kątowa $\omega$ rośnie $2$-krotnie, a energia kinetyczna obrotu $E_k$ rośnie $4$-krotnie'
        feedback: 'We wzorze $E_k = \frac{1}{2}I\omega^2$ rośnie wprawdzie $\omega^2$ ($4$-krotnie), ale jednocześnie $I$ maleje $2$-krotnie, więc cały iloczyn rośnie $2$-krotnie.'
    explanation: |
      Brak zewnętrznego momentu siły oznacza zachowanie momentu pędu $L = I\omega = \text{const}$. Przy $I_2 = \frac{1}{2}I_1$ dostajemy $\omega_2 = 2\omega_1$. Energia kinetyczna obrotu zapisana przez stały moment pędu wynosi $E_k = \frac{L^2}{2I}$, więc dwukrotne zmniejszenie $I$ powoduje dwukrotny wzrost $E_k$ (dzięki dodatniej pracy wewnętrznej mięśni łyżwiarza).
  - question: '3. Planeta krąży wokół Słońca po orbicie o półosi wielkiej równej $4\ \text{j.a.}$ (cztery razy większej od średniej odległości Ziemi od Słońca). Okres obiegu tej planety wokół Słońca wynosi:'
    options:
      - text: '$2\ \text{lata}$'
        feedback: 'Planeta dalsza od Słońca ma dłuższą drogę i mniejszą prędkość orbitalną, więc jej rok musi być znacznie dłuższy niż rok ziemski.'
      - text: '$4\ \text{lata}$'
        feedback: 'Okres obiegu nie jest wprost proporcjonalny do promienia orbity – z III prawa Keplera rośnie jak $a^{3/2}$.'
      - text: '$16\ \text{lat}$'
        feedback: 'To wynik pomylenia potęg w III prawie Keplera ($T \propto a^2$ zamiast $T^2 \propto a^3$).'
      - text: '$8\ \text{lat}$'
        correct: true
    explanation: |
      Z III prawa Keplera:

      $$
      \frac{T^2}{T_Z^2} = \left(\frac{a}{a_Z}\right)^3 = 4^3 = 64 \implies T = \sqrt{64}\ \text{lat} = 8\ \text{lat}
      $$
  - question: '4. Jednoatomowy gaz doskonały rozszerza się izobarycznie, wykonując pracę $W_{\text{gazu}} = 400\ \text{J}$. Ilość ciepła pobranego przez ten gaz w trakcie przemiany jest równa:'
    options:
      - text: '$400\ \text{J}$'
        feedback: 'Tyle ciepła wystarczyłoby w przemianie izotermicznej ($\Delta U = 0$). W izobarze rośnie także temperatura i energia wewnętrzna gazu!'
      - text: '$1000\ \text{J}$'
        correct: true
      - text: '$600\ \text{J}$'
        feedback: 'Wartość $600\ \text{J} = \frac{3}{2}p\Delta V$ to sam przyrost energii wewnętrznej $\Delta U$, bez uwzględnienia wykonanej przez gaz pracy $400\ \text{J}$.'
      - text: '$200\ \text{J}$'
        feedback: 'Aby gaz jednocześnie wykonał $400\ \text{J}$ pracy i ogrzał się ($\Delta U > 0$), musi pobrać znacznie więcej niż $400\ \text{J}$ ciepła.'
    explanation: |
      W przemianie izobarycznej $W_{\text{gazu}} = p\Delta V = 400\ \text{J}$ (praca sił zewnętrznych $W = -400\ \text{J}$). Dla gazu jednoatomowego $\Delta U = \frac{3}{2}p\Delta V = \frac{3}{2} \cdot 400\ \text{J} = 600\ \text{J}$. Z I zasady termodynamiki $Q = \Delta U - W = 600 - (-400) = 1000\ \text{J}$.
  - question: '5. Do płaskiego kondensatora powietrznego **stale podłączonego do baterii** o stałym napięciu $U$ wsunięto płytkę dielektryczną o względnej przenikalności $\varepsilon_r = 3$, wypełniając całą przestrzeń między okładkami. Energia elektrostatyczna kondensatora:'
    options:
      - text: 'zmalała $3$-krotnie'
        feedback: 'Trzykrotny spadek energii zachodzi wtedy, gdy kondensator jest ODŁĄCZONY od baterii ($Q = \text{const}$). Tutaj bateria utrzymuje stałe napięcie $U$ i dopompowuje dodatkowy ładunek!'
      - text: 'nie zmieniła się'
        feedback: 'Skoro pojemność wzrosła $3$-krotnie przy stałym napięciu $U$, energia $E_c = \frac{1}{2}CU^2$ nie może pozostać stała.'
      - text: 'wzrosła $3$-krotnie'
        correct: true
      - text: 'wzrosła $9$-krotnie'
        feedback: 'Napięcie $U$ jest stałe, a pojemność $C$ wchodzi do wzoru $E_c = \frac{1}{2}CU^2$ w pierwszej potędze, nie w kwadracie.'
    explanation: |
      Przy stałym napięciu baterii ($U = \text{const}$) pojemność rośnie $3$-krotnie ($C = 3C_0$), więc ze wzoru $E_c = \frac{1}{2}CU^2$ energia elektrostatyczna kondensatora rośnie również $3$-krotnie (bateria doprowadza dodatkowy ładunek $2Q_0$ i wykonuje pracę).
  - question: '6. Dwie żarówki o danych znamionowych `230 V / 40 W` oraz `230 V / 100 W` połączono **szeregowo** i włączono do sieci $230\ \text{V}$. Zakładając w uproszczeniu stały opór ich włókien, jaśniej (z większą mocą) będzie świeciła:'
    options:
      - text: 'żarówka `40 W`, ponieważ ma większy opór, a przy tym samym prądzie $P = I^2 R$'
        correct: true
      - text: 'żarówka `100 W`, ponieważ jej moc znamionowa jest większa'
        feedback: 'Moc znamionowa obowiązuje przy napięciu $230\ \text{V}$ na każdej żarówce (połączenie równoległe). W połączeniu szeregowym napięcie dzieli się proporcjonalnie do oporu!'
      - text: 'obie żarówki zaświecą z dokładnie taką samą mocą, bo płynie przez nie ten sam prąd'
        feedback: 'Ten sam prąd $I$ oznacza tę samą moc tylko przy równych oporach; tutaj $R_{40} = 2{,}5\,R_{100}$.'
      - text: 'żarówka `100 W`, ponieważ ma większy opór niż żarówka `40 W`'
        feedback: 'Ze wzoru $P = \frac{U^2}{R} \implies R = \frac{U^2}{P}$ żarówka o MNIEJSZEJ mocy znamionowej ma WIĘKSZY opór!'
    explanation: |
      Opór żarówki wynosi $R = \frac{U_{\text{zn}}^2}{P_{\text{zn}}}$, więc $R_{40} = \frac{230^2}{40}\ \Omega$ jest $2{,}5$ razy większy niż $R_{100} = \frac{230^2}{100}\ \Omega$. W połączeniu szeregowym przez obie żarówki płynie taki sam prąd $I$, zatem z wzoru $P = I^2 R$ aż $2{,}5$ razy większa moc wydziela się na żarówce `40 W`!
  - question: '7. Proton i elektron wpadają z tą samą prędkością początkową $\vec{v}$ prostopadle do linii jednorodnego pola magnetycznego $\vec{B}$. Które zdanie jest prawdziwe?'
    options:
      - text: 'Pole magnetyczne przyspiesza obie cząstki wzdłuż toru, zwiększając ich energię kinetyczną'
        feedback: 'Siła Lorentza $\vec{F}_L$ jest zawsze prostopadła do prędkości $\vec{v}$, więc wykonuje zerową pracę i nie zmienia wartości prędkości ani energii kinetycznej.'
      - text: 'Obie cząstki zataczają okręgi o takim samym promieniu, ponieważ mają taką samą wartość ładunku $|q| = e$'
        feedback: 'Promień okręgu $r = \frac{mv}{|q|B}$ jest wprost proporcjonalny do masy cząstki, a proton jest ok. $1836$ razy cięższy od elektronu!'
      - text: 'Obie cząstki zakrzywiają tor w tę samą stronę, ale elektron porusza się po większym okręgu'
        feedback: 'Proton i elektron mają ładunki przeciwnych znaków (zakrzywiają tory w przeciwne strony), a lżejszy elektron ma znacznie MNIEJSZY promień toru.'
      - text: 'Cząstki poruszają się po okręgach w przeciwnych kierunkach ze stałą wartością prędkości, a promień toru protonu jest ok. $1836$ razy większy niż elektronu'
        correct: true
    explanation: |
      Siła Lorentza pełni rolę siły dośrodkowej ($\vec{F}_L \perp \vec{v}$), więc nie zmienia $v$ ani $E_k$. Przeciwne znaki ładunków dają przeciwne zwroty zakrzywienia torów, a ze wzoru $r = \frac{mv}{eB}$ stosunek promieni jest równy stosunkowi mas: $\frac{r_p}{r_e} = \frac{m_p}{m_e} \approx 1836$.
  - question: '8. Wiązka światła niespolaryzowanego o natężeniu $I_0$ pada prostopadle na układ dwóch idealnych polaryzatorów, których kierunki polaryzacji tworzą kąt $60^\circ$ ($\cos 60^\circ = \frac{1}{2}$). Natężenie światła po przejściu przez drugi polaryzator wynosi:'
    options:
      - text: '$\frac{1}{4}I_0$'
        feedback: 'To wynik pominięcia straty połowy natężenia na pierwszym polaryzatorze! Światło niespolaryzowane po przejściu przez pierwszy filtr ma już tylko $I_1 = \frac{1}{2}I_0$.'
      - text: '$\frac{1}{8}I_0$'
        correct: true
      - text: '$\frac{1}{2}I_0$'
        feedback: 'Tyle zostaje już po pierwszym polaryzatorze; drugi filtr pod kątem $60^\circ$ redukuje natężenie dodatkowo o czynnik $\cos^2 60^\circ = \frac{1}{4}$.'
      - text: '$\frac{3}{8}I_0$'
        feedback: 'We wzorze Malusa występuje $\cos^2 60^\circ = \frac{1}{4}$, a nie $\sin^2 60^\circ = \frac{3}{4}$.'
    explanation: |
      Po przejściu światła niespolaryzowanego przez pierwszy polaryzator natężenie spada o połowę: $I_1 = \frac{1}{2}I_0$. Następnie prawo Malusa dla drugiego polaryzatora ustawionego pod kątem $60^\circ$ daje:

      $$
      I_2 = I_1 \cos^2 60^\circ = \frac{1}{2}I_0 \cdot \left(\frac{1}{2}\right)^2 = \frac{1}{8}I_0
      $$
  - question: '9. Fotokatodę oświetlono wiązką światła monochromatycznego o częstotliwości większej od granicznej ($f > f_{\text{gr}}$), obserwując fotoprąd. Następnie dwukrotnie zwiększono natężenie tej wiązki przy niezmienionej długości fali. Wskutek tej zmiany:'
    options:
      - text: 'napięcie hamowania $U_h$ wzrośnie dwukrotnie, a natężenie fotoprądu nasycenia nie zmieni się'
        feedback: 'To dokładnie odwrotnie niż mówi teoria fotonowa Einsteina: energia pojedynczego fotonu $hf$ (a więc $U_h$) zależy tylko od częstotliwości, nie od jasności wiązki.'
      - text: 'zarówno napięcie hamowania $U_h$, jak i fotoprąd nasycenia wzrosną dwukrotnie'
        feedback: 'Większe natężenie przy tej samej długości fali oznacza więcej fotonów o tej samej energii, więc najszybsze fotoelektrony nie zyskują większej energii kinetycznej.'
      - text: 'natężenie fotoprądu nasycenia wzrośnie dwukrotnie, a napięcie hamowania $U_h$ pozostanie bez zmian'
        correct: true
      - text: 'częstotliwość graniczna $f_{\text{gr}}$ zmaleje dwukrotnie'
        feedback: 'Częstotliwość graniczna $f_{\text{gr}} = \frac{W}{h}$ jest własnością materiału fotokatody i nie zależy od padającego światła.'
    explanation: |
      Dwukrotny wzrost natężenia światła przy stałej częstotliwości $f$ oznacza dwukrotnie większą liczbę fotonów padających w każdej sekundzie, co podwaja liczbę wybijanych fotoelektronów (podwaja fotoprąd nasycenia). Energia pojedynczego fotonu $E = hf$ się nie zmienia, więc maksymalna energia fotoelektronów $E_{k,\max} = hf - W$ oraz napięcie hamowania $U_h$ pozostają stałe.
  - question: '10. Cząstka o masie spoczynkowej $m$ porusza się w układzie laboratoryjnym z prędkością $v = 0{,}6\,c$. Jej relatywistyczna energia kinetyczna $E_k$ jest równa:'
    options:
      - text: '$0{,}18\,mc^2$'
        feedback: 'To wynik klasycznego wzoru $\frac{1}{2}mv^2 = 0{,}5 \cdot 0{,}36\,mc^2$, który przy prędkości $0{,}6\,c$ daje już wyraźny błąd (ok. $28\%$ zaniżenia)!'
      - text: '$0{,}25\,mc^2$'
        correct: true
      - text: '$1{,}25\,mc^2$'
        feedback: 'Wartość $\gamma mc^2 = 1{,}25\,mc^2$ to energia CAŁKOWITA cząstki; aby otrzymać energię kinetyczną, trzeba odjąć energię spoczynkową $E_0 = mc^2$.'
      - text: '$0{,}60\,mc^2$'
        feedback: 'Energia kinetyczna nie jest proporcjonalna do $v/c$, lecz wynosi $(\gamma - 1)mc^2$.'
    explanation: |
      Obliczamy czynnik Lorentza dla $v = 0{,}6\,c$:

      $$
      \gamma = \frac{1}{\sqrt{1 - (0{,}6)^2}} = \frac{1}{\sqrt{0{,}64}} = \frac{1}{0{,}8} = 1{,}25
      $$

      Relatywistyczna energia kinetyczna to różnica energii całkowitej i spoczynkowej:

      $$
      E_k = (\gamma - 1)mc^2 = (1{,}25 - 1)mc^2 = 0{,}25\,mc^2
      $$
```

```callout
kind: podsumowanie
title: 'Interpretacja pełnego wyniku maturalnego (Część 1 + Część 2 = 60 pkt)'
text: |
  Zsumuj punkty z części 1 arkusza (0–30 pkt) oraz części 2 arkusza (0–30 pkt), aby otrzymać pełny wynik w skali egzaminu maturalnego (0–60 pkt), a osobno sprawdź wynik testu finałowego (0–10 pkt):

  - **50–60 pkt (83%–100%):** bardzo wysoki wynik w tym zestawie zadań – kontrolujesz wzory, jednostki, znaki i założenia modeli w każdym dziale.
  - **39–49 pkt (65%–82%):** bardzo dobry wynik maturalny – przejrzyj dokładnie te podpunkty z obu części, w których uciekły punkty (często wystarczy dopilnować logarytmów, konwencji znaków lub jednostek).
  - **26–38 pkt (43%–63%):** dobry fundament, ale część działów wymaga szybkiego domknięcia – zajrzyj do [Powtórki maturalnej cz. 1](/lekcja/pp2026-lo-4-fizyka-rozszerzony/powtorka-matura-rozszerzona-cz1-mechanika-termo) lub [Powtórki maturalnej cz. 2](/lekcja/pp2026-lo-4-fizyka-rozszerzony/powtorka-matura-rozszerzona-cz2-elektromagnetyzm-optyka-kwanty) zgodnie z tym, która połowa arkusza wypadła słabiej.
  - **Poniżej 26 pkt:** nie zniechęcaj się – rozpisz z kart przypomnienia 3 konkretne działy, w których uciekło najwięcej punktów, przerób w nich przykłady krok po kroku i rozwiąż ten arkusz ponownie za tydzień.
```
