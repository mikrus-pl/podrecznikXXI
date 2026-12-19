---
title: 'Powtórka i sprawdzian klasy III: elektrostatyka, prąd elektryczny, magnetyzm i indukcja'
requirements: ["VII.2", "VII.8", "VII.10", "VIII.5", "VIII.7", "VIII.12", "IX.2", "IX.4", "IX.11", "IX.12", "IX.13"]
minutes: 50
status: recenzja
goals:
  - rozpoznasz bez podpowiedzi w tytule zadania, które prawo elektromagnetyzmu (elektrostatyka, prawa Kirchhoffa, siła Lorentza, indukcja Faradaya czy transformator) stanowi klucz do rozwiązania problemu,
  - ominiesz siedem najczęstszych pułapek klasy III, w których najczęściej uciekają punkty na sprawdzianie i maturze rozszerzonej,
  - rozwiążesz pięć przekrojowych zadań otwartych z pełną kontrolą wektorów, znaków i jednostek układu SI,
  - zweryfikujesz swoją gotowość w ośmiopytaniowym sprawdzianie diagnostycznym z pełnymi omówieniami.
keywords:
  - powtórka klasy III fizyka rozszerzona
  - sprawdzian elektromagnetyzm
  - superpozycja pola elektrycznego i potencjału
  - kondensator przy stałym Q i stałym U
  - charakterystyka I(U) żarówki
  - prawa Kirchhoffa i moc maksymalna źródła
  - siła Lorentza i ruch po okręgu
  - prawo Faradaya, wartości skuteczne i transformator
---

## Zanim rozwiążesz sprawdzian: połącz elektrostatykę, prąd i magnetyzm w jeden system

Na sprawdzianie działowym tytuł kartkówki od razu podpowiada właściwy wzór. Na sprawdzianie rocznym z klasy III i na maturze rozszerzonej zadania z elektrostatyki, kondensatorów, obwodów Kirchhoffa, magnetyzmu, indukcji i prądu przemiennego występują obok siebie – a jedno polecenie często łączy przyspieszanie cząstki w polu elektrycznym z jej ruchem po okręgu w polu magnetycznym albo siłę elektrodynamiczną z prawem indukcji Faradaya. Najwięcej punktów nie ucieka na trudnej algebrze, lecz na **jednym zgubionym założeniu modelu**: na skalarnym dodaniu wektorów $\vec{E}$, na pomyleniu trybu $Q = \text{const}$ z $U = \text{const}$ w kondensatorze, na wstawieniu kąta płaszczyzny zamiast kąta normalnej do strumienia $\Phi$ albo amplitudy $U_0$ zamiast napięcia skutecznego $U_{\text{sk}}$ do wzoru na moc.

Ta lekcja pełni rolę kompletnej mapy kontrolnej całego kursu klasy III. Najpierw masz pod ręką mapę ratunkową z podstaw matematyki i fizyki oraz tabelę siedmiu najczęstszych pułapek elektromagnetyzmu, potem ściągę po wszystkich trzech rozdziałach i pięć przekrojowych zadań otwartych, a na końcu ośmiopytaniowy sprawdzian diagnostyczny.

```recap
title: Mapa ratunkowa – fundamenty matematyczne i fizyczne potrzebne w klasie III
prompt: Jeśli w zadaniach z elektromagnetyzmu zatrzymują Cię wektory, trygonometria, układy równań albo przedrostki układu SI, odśwież właściwy fundament.
tabs:
  - label: Wektory i trygonometria
    text: 'Wielkości wektorowe ($\vec{E}, \vec{F}, \vec{B}, \vec{v}$) dodajemy geometrycznie (składowymi lub z twierdzenia Pitagorasa), a wielkości skalarne ($V, \Phi, E_p, P$) algebraicznie ze znakiem. Pamiętaj: $\cos 0^\circ = 1$, $\cos 60^\circ = 0{,}5$, $\cos 90^\circ = 0$, $\cos 180^\circ = -1$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Wróć do wektorów i rozkładania na składowe
  - label: Układy równań i potęgi
    text: 'W obwodach rozgałęzionych z I prawa Kirchhoffa eliminujesz jeden prąd i rozwiązujesz układ liniowy z II prawa Kirchhoffa. W obliczeniach z ładunkiem elementarnym ($10^{-19}\ \text{C}$) i masą atomową ($10^{-27}\ \text{kg}$) oddzielaj mnożenie liczb od dodawania wykładników potęg dziesięciu.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o układach równań
  - label: Jednostki i przedrostki SI
    text: 'Przed wstawieniem liczb do wzorów przelicz przedrostki: $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$, $1\ \text{mm} = 10^{-3}\ \text{m}$, $1\ \mu\text{C} = 10^{-6}\ \text{C}$, $1\ \text{nF} = 10^{-9}\ \text{F}$, $1\ \text{pF} = 10^{-12}\ \text{F}$, $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Wróć do jednostek i przedrostków SI
  - label: Praca, energia i ruch po okręgu
    text: 'Praca pola elektrycznego nad cząstką przyspiesza ją zgodnie z $|q|U = \Delta E_k = \frac{1}{2}mv^2$. W polu magnetycznym prostopadłym do prędkości siła Lorentza nie wykonuje pracy ($W = 0$) i pełni rolę siły dośrodkowej $\frac{mv^2}{R} = |q|vB$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-po-okregu-jednostajny-i-niejednostajny
    linkLabel: Wróć do ruchu po okręgu z klasy I
```

## Siedem najczęstszych pułapek elektromagnetyzmu klasy III

Przejrzyj tę tabelę przed rozpoczęciem zadań. Przy każdej pułapce znajdziesz dokładny link do lekcji klasy III, w której dany mechanizm jest wyprowadzony od podstaw.

| Pułapka | Dlaczego prowadzi do błędu | Jak zrobić poprawnie |
|---|---|---|
| **1. Dodawanie natężeń pola elektrycznego $\vec{E}$ skalarnie zamiast wektorowo** | Natężenie $\vec{E}$ jest **wektorem** (w przeciwieństwie do potencjału $V$, który jest skalarem!). W połowie drogi między ładunkami $+q$ i $-q$ oba wektory $\vec{E}_1$ i $\vec{E}_2$ mają ten sam zwrot (więc się dodają: $E_{\text{wyp}} = E_1 + E_2 \neq 0$), podczas gdy potencjały znoszą się ($V = 0$). | Dla każdego ładunku najpierw narysuj kierunek i zwrot wektora $\vec{E}_i$ (od plusa, do minusa!), potem dodaj wektory (wzdłuż prostej ze znakami, a na płaszczyźnie składowymi). Natomiast potencjał (przy $V = 0$ w nieskończoności) sumuj czysto algebraicznie ze znakiem ładunku: $V = \sum k_e\frac{q_i}{r_i}$. Powtórka: [Prawo Coulomba i natężenie pola](/lekcja/pp2026-lo-3-fizyka-rozszerzony/prawo-coulomba-i-natezenie-pola-elektrycznego). |
| **2. Mylenie trybu $Q = \text{const}$ z trybem $U = \text{const}$ przy zmianie kondensatora** | Wsunięcie dielektryka o $\varepsilon_r > 1$ zwiększa pojemność $C$ zawsze $\varepsilon_r$ razy, ale energia kondensatora przy odłączonym źródle **maleje** $\varepsilon_r$ razy, a przy podłączonym **rośnie** $\varepsilon_r$ razy! Wstawienie złego wzoru daje wynik odwrotny do fizycznego. | Zawsze przeczytaj pierwsze zdanie o zasilaniu: (A) kondensator **odłączony** $\implies Q = \text{const}$, używaj $E_c = \frac{Q^2}{2C}$ oraz $E = \frac{Q}{\varepsilon_0\varepsilon_r S}$; (B) kondensator **podłączony** $\implies U = \text{const}$, używaj $E_c = \frac{1}{2}CU^2$ oraz $E = \frac{U}{d}$. Powtórka: [Kondensator płaski, energia i dielektryk](/lekcja/pp2026-lo-3-fizyka-rozszerzony/kondensator-plaski-energia-i-dielektryk). |
| **3. Liczenie oporu żarówki lub diody z nachylenia stycznej do wykresu $I(U)$** | Na zakrzywionej charakterystyce $I(U)$ elementu nieomowego nachylenie stycznej $\frac{\Delta I}{\Delta U}$ opisuje opór dynamiczny, a nie opór statyczny $R$ w danym punkcie pracy (np. dla gorącej żarówki daje wynik znacznie zawyżony!). | Opór statyczny w punkcie $(U_0, I_0)$ na **każdej** charakterystyce $I(U)$ obliczaj zawsze bezpośrednio z definicji jako iloraz współrzędnych tego punktu: $R = \frac{U_0}{I_0}$. Powtórka: [Prawo Ohma, charakterystyki I(U) i dioda](/lekcja/pp2026-lo-3-fizyka-rozszerzony/prawo-ohma-charakterystyki-iu-i-dioda). |
| **4. Pominięcie oporu wewnętrznego $r_w$ lub błąd znaku w II prawie Kirchhoffa** | Utożsamienie napięcia na zaciskach $U$ z SEM $\mathcal{E}$ psuje bilans całego obwodu. Ponadto w obwodzie z dwoma źródłami słabsze źródło bywa ładowane ($U = \mathcal{E} + I r_w > \mathcal{E}$), a nie rozładowywane ($U = \mathcal{E} - I r_w < \mathcal{E}$). | Traktuj każde rzeczywiste źródło jak idealną SEM $\mathcal{E}$ połączoną szeregowo z opornikiem $r_w$. Obchodząc oczko zgodnie z przyjętym kierunkiem: przez opornik z prądem wpisujesz $-IR$ (pod prąd $+IR$), przez ogniwo od $-$ do $+$ wpisujesz $+\mathcal{E}$ (od $+$ do $-$ wpisujesz $-\mathcal{E}$). Powtórka: [Prawa Kirchhoffa i obwody rozgałęzione](/lekcja/pp2026-lo-3-fizyka-rozszerzony/prawa-kirchhoffa-i-obwody-rozgalezione). |
| **5. Użycie reguły lewej dłoni jak dla ładunku dodatniego w przypadku elektronu** | W sile Lorentza cztery palce lewej dłoni wskazują kierunek umownego prądu, czyli wektor prędkości $\vec{v}$ ładunku **dodatniego**. Dla elektronu ($q < 0$) siła Lorentza ma zwrot dokładnie **przeciwny** – bez odwrócenia palców tor zakrzywia się w złą stronę! | Dla cząstki o ładunku ujemnym ustaw cztery palce lewej dłoni **przeciwnie do wektora prędkości $\vec{v}$** (albo użyj prawej dłoni zgodnie z $\vec{v}$). Pamiętaj też, że siła Lorentza zawsze działa prostopadle do $\vec{v}$, więc $W = 0$ i wartość prędkości $v$ nie zmienia się. Powtórka: [Siła Lorentza i tor cząstki w polu B](/lekcja/pp2026-lo-3-fizyka-rozszerzony/sila-lorentza-i-tor-czastki-w-polu-magnetycznym). |
| **6. Mylenie kąta normalnej $\alpha$ z kątem płaszczyzny ramki w $\Phi = BS\cos\alpha$** | Jeśli linie pola tworzą kąt $\beta = 30^\circ$ z płaszczyzną ramki, to wstawienie $\cos 30^\circ$ zamiast $\cos 60^\circ = \sin 30^\circ$ zawyża strumień o $73\%$! Równie częste jest przyjęcie $|\Delta\Phi| = BS$ zamiast $2BS$ przy obrocie ramki o $180^\circ$. | Sprawdź testem granicznym: ramka prostopadła do linii $\vec{B} \implies \alpha = 0^\circ$ i $\Phi = BS$; ramka pod kątem $\beta$ do linii $\implies \alpha = 90^\circ - \beta$. Przy obrocie o $180^\circ$ strumień przechodzi z $+BS$ na $-BS$, więc $|\Delta\Phi| = 2BS$. Powtórka: [Strumień magnetyczny, prawo Faradaya i reguła Lenza](/lekcja/pp2026-lo-3-fizyka-rozszerzony/strumien-magnetyczny-indukcja-faradaya-i-regula-lenza). |
| **7. Wstawienie amplitudy $U_0$ zamiast $U_{\text{sk}}$ do wzoru na średnią moc AC** | W równaniu $u(t) = U_0\sin(\omega t)$ stoi **amplituda** $U_0$. Wstawienie $U_0$ do wzoru $\frac{U^2}{R}$ daje moc maksymalną $P_{\max}$ – dokładnie **dwa razy większą** niż średnia moc grzania $P_{\text{śr}}$! | Najpierw przelicz wartości maksymalne na skuteczne ($U_{\text{sk}} = \frac{U_0}{\sqrt{2}}$, $I_{\text{sk}} = \frac{I_0}{\sqrt{2}}$), dopiero potem licz $P_{\text{śr}} = U_{\text{sk}} I_{\text{sk}} = \frac{U_{\text{sk}}^2}{R} = \frac{1}{2} U_0 I_0$. Pamiętaj też, że transformator nie działa dla prądu stałego (DC)! Powtórka: [Prąd przemienny, transformator i fale EM](/lekcja/pp2026-lo-3-fizyka-rozszerzony/prad-przemienny-transformator-i-fale-em). |

```scene
experiment: 'Porównaj energię przed i po wypełnieniu szczeliny. Skąd może dopłynąć dodatkowy ładunek, jeśli napięcie się nie zmienia?'
model: fizyka/dielektryk
title: 'Test dwóch warunków brzegowych'
caption: 'Za każdym razem zaczynasz od 1 nF i 12 V. Dielektryk całkowicie wypełnia szczelinę. Znaki na płytach odpowiadają swobodnym ładunkom, długość żółtych strzałek pokazuje natężenie pola.'
height: 434
start: steps
controls:
  - { id: 'przenikalnosc', label: 'Względna przenikalność', type: 'slider', min: 1, max: 4, step: 1, value: 1 }
  - id: zrodlo
    type: choice
    label: 'Połączenie'
    value: 1
    options: [{ value: 1, label: 'stałe U' }, { value: 0, label: 'stałe Q' }]
steps:
  - title: 'Stan początkowy'
    text: 'Między płytami jest próżnia. Zapamiętaj ładunek jednej okładki i energię kondensatora.'
    state: { przenikalnosc: 1, zrodlo: 1 }
  - title: 'Źródło podłączone'
    text: 'Przy trzykrotnie większej pojemności źródło dostarcza dodatkowy ładunek. Sprawdź, o ile wzrosła energia.'
    state: { przenikalnosc: 3, zrodlo: 1 }
  - title: 'Najpierw odłącz źródło'
    text: 'Powtórz próbę od stanu początkowego, tym razem po odłączeniu baterii. Napięcie i energia maleją, ładunek się nie zmienia.'
    state: { przenikalnosc: 3, zrodlo: 0 }
```

## Ściąga po trzech rozdziałach i pięć zadań otwartych

Zanim weźmiesz kartkę i kalkulator, możesz rozwinąć krótką ściągę po wszystkich działach klasy III.

```recap
title: Szybka ściąga po rozdziałach klasy III
prompt: Wybierz dział, aby przypomnieć komplet kluczowych równań przed rozwiązaniem pięciu zadań otwartych.
tabs:
  - label: Elektrostatyka i kondensatory
    text: '1) Prawo Coulomba: $F = k_e\frac{|q_1 q_2|}{r^2}$ ($k_e \approx 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$). 2) Natężenie i potencjał pola centralnego: $E = k_e\frac{|Q|}{r^2}$, $V = k_e\frac{Q}{r}$. 3) Pole jednorodne i przyspieszanie: $U = E d$, $|q|U = \Delta E_k$. 4) Kondensator płaski: $C = \varepsilon_0 \varepsilon_r \frac{S}{d}$, $E_c = \frac{1}{2}QU = \frac{1}{2}CU^2 = \frac{Q^2}{2C}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Wróć do potencjału, napięcia i elektronowolta
  - label: Prąd elektryczny i obwody
    text: '1) Opór właściwy: $R = \rho\frac{l}{S}$. 2) Prawo Ohma dla pełnego obwodu: $I = \frac{\mathcal{E}}{R_z + r_w}$, $U = \mathcal{E} - I r_w$. 3) Moc i sprawność: $P_u = I^2 R_z = U I$, $\eta = \frac{R_z}{R_z + r_w}$, moc maksymalna dla $R_z = r_w$ wynosi $P_{\max} = \frac{\mathcal{E}^2}{4r_w}$ ($\eta = 50\%$). 4) Prawa Kirchhoffa: $\sum I_{\text{wpł}} = \sum I_{\text{wypł}}$ oraz $\sum \mathcal{E}_i = \sum I_j R_j$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sem-opor-wewnetrzny-i-moc-obwodu
    linkLabel: Wróć do SEM, oporu wewnętrznego i mocy
  - label: Pole magnetyczne i siły
    text: '1) Indukcja: prosty przewód $B = \frac{\mu_0 I}{2\pi r}$, długi solenoid $B = \mu_0\mu_r\frac{NI}{l}$ ($\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$). 2) Siła elektrodynamiczna: $F = B I l \sin\alpha$, między dwoma przewodami $F = \frac{\mu_0 I_1 I_2 l}{2\pi d}$. 3) Siła Lorentza: $F_L = |q| v B \sin\alpha$; dla $\vec{v} \perp \vec{B}$: $R = \frac{mv}{|q|B}$, $T = \frac{2\pi m}{|q|B}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/pole-magnetyczne-przewodnika-zwojnicy-i-ferromagnetyki
    linkLabel: Wróć do źródeł pola magnetycznego
  - label: Indukcja, prąd przemienny i transformator
    text: '1) Strumień i Faraday: $\Phi = BS\cos\alpha$, $\mathcal{E}_{\text{ind}} = -N\frac{\Delta\Phi}{\Delta t}$, $\Delta q = \frac{N|\Delta\Phi|}{R}$, dla pręta $|\mathcal{E}| = Blv$. 2) Prąd sinusoidalny: $U_{\text{sk}} = \frac{U_0}{\sqrt{2}}$, $I_{\text{sk}} = \frac{I_0}{\sqrt{2}}$, $P_{\text{śr}} = U_{\text{sk}} I_{\text{sk}} = \frac{1}{2} U_0 I_0$. 3) Transformator idealny: $\frac{U_2}{U_1} = \frac{N_2}{N_1} = \frac{I_1}{I_2}$, straty w linii $P_{\text{str}} = \left(\frac{P}{U}\right)^2 R_{\text{linii}}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/zadania-przekrojowe-elektromagnetyzm
    linkLabel: Wróć do warsztatu zadań maturalnych
```

Rozwiąż poniższe pięć przekrojowych zadań na kartce, a następnie porównaj każdy krok swojego rozumowania z rozwiązaniem wzorcowym.

```reveal
title: 'Zadanie 1: Pole i potencjał między dwoma ładunkami oraz przyspieszanie elektronu'
prompt: 'a) Dwa ładunki punktowe $q_1 = +4{,}0\ \mu\text{C}$ oraz $q_2 = -4{,}0\ \mu\text{C}$ umieszczono w próżni w odległości $2a = 0{,}60\ \text{m}$ od siebie (przyjmujemy $k_e = 9{,}0 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$ oraz potencjał równy zeru w nieskończoności). Oblicz wartość wypadkowego natężenia pola elektrycznego $E_{\text{wyp}}$ oraz wypadkowy potencjał elektrostatyczny $V_{\text{wyp}}$ w punkcie $M$ leżącym dokładnie w połowie odcinka łączącego oba ładunki. b) Z punktu $M$ ($V_M = 0\ \text{V}$) elektron ($q_e = -1{,}602 \cdot 10^{-19}\ \text{C}$, $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$) rusza ze spoczynku wyłącznie pod działaniem sił pola elektrostatycznego do punktu $N$ o potencjale $V_N = +500\ \text{V}$. Oblicz energię kinetyczną elektronu w punkcie $N$ (w $\text{eV}$ i $\text{J}$) oraz wartość jego prędkości $v$ w tym punkcie.'
hint: 'W podpunkcie a) narysuj zwroty obu wektorów $\vec{E}_1$ i $\vec{E}_2$ w punkcie $M$ – oba wskazują w stronę ładunku ujemnego $q_2$, więc ich wartości się **dodają**, podczas gdy potencjały $V_1$ i $V_2$ mają przeciwne znaki i znoszą się do zera! W podpunkcie b) praca pola nad elektronem wynosi $W_{\text{pola}} = q_e(V_M - V_N) = +e\cdot 500\ \text{V} = 500\ \text{eV}$.'
idea: 'Kontrastujemy wektorową superpozycję natężeń pola $\vec{E}$ ze skalarną superpozycją potencjałów $V$, a następnie wiążemy różnicę potencjałów z przyrostem energii kinetycznej i prędkością elektronu.'
parts:
  - label: 'a) Wypadkowe natężenie pola i potencjał w punkcie M'
    task: 'E_{\text{wyp}} = \;?, \quad V_{\text{wyp}} = \;?'
    steps:
      - text: 'Odległość punktu $M$ od każdego ładunku wynosi $a = 0{,}30\ \text{m}$. Wartości obu składowych natężenia są równe, a oba wektory $\vec{E}_1$ (od $+q_1$) oraz $\vec{E}_2$ (ku $-q_2$) mają **ten sam zwrot** (od ładunku dodatniego ku ujemnemu):'
        eq: '\begin{gathered} E_1 = E_2 = k_e\,\frac{|q|}{a^2} \\ = 9{,}0 \cdot 10^9\ \frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot \frac{4{,}0 \cdot 10^{-6}\ \text{C}}{(0{,}30\ \text{m})^2} = 4{,}0 \cdot 10^5\ \text{N/C} \end{gathered}'
        op: 'Dodajemy wektory o zgodnych zwrotach ($E_{\text{wyp}} = E_1 + E_2$)'
        why: 'Oba wektory wskazują tę samą stronę wzdłuż prostej łączącej ładunki, więc ich długości sumują się.'
      - eq: 'E_{\text{wyp}} = 4{,}0 \cdot 10^5\ \text{N/C} + 4{,}0 \cdot 10^5\ \text{N/C} = 8{,}0 \cdot 10^5\ \text{N/C}'
        op: 'Obliczamy skalarny potencjał wypadkowy $V_{\text{wyp}} = k_e\,\frac{q_1}{a} + k_e\,\frac{q_2}{a}$'
        why: 'Potencjał jest skalarem dodawanym ze znakami ładunków ($+4{,}0\ \mu\text{C}$ oraz $-4{,}0\ \mu\text{C}$), dlatego przy równych odległościach oba składniki znoszą się do zera mimo silnego pola elektrycznego!'
    final: 'E_{\text{wyp}} = 8{,}0 \cdot 10^5\ \text{N/C}, \quad V_{\text{wyp}} = 0\ \text{V}'
  - label: 'b) Energia kinetyczna i prędkość elektronu w punkcie N'
    task: 'E_k = \;?, \quad v = \;?'
    steps:
      - text: 'Elektron o ładunku ujemnym $q_e = -e$ jest przyspieszany w stronę wyższego potencjału ($V_N = +500\ \text{V} > V_M = 0\ \text{V}$). Z twierdzenia o pracy i energii kinetycznej ($E_{k,0} = 0$):'
        eq: '\begin{gathered} E_k = W_{\text{pola}} = q_e (V_M - V_N) = (-e)(0 - 500\ \text{V}) = 500\ \text{eV} \\ E_k = 500 \cdot 1{,}602 \cdot 10^{-19}\ \text{J} = 8{,}01 \cdot 10^{-17}\ \text{J} \end{gathered}'
        op: 'Wyznaczamy prędkość $v$ ze wzoru $E_k = \frac{1}{2} m_e v^2$'
        why: 'Ponieważ energia $500\ \text{eV}$ jest znacznie mniejsza od energii spoczynkowej elektronu ($511\ \text{keV}$), stosujemy bezpiecznie wzór klasyczny.'
      - eq: '\begin{gathered} v = \sqrt{\frac{2 E_k}{m_e}} = \sqrt{\frac{2 \cdot 8{,}01 \cdot 10^{-17}\ \text{J}}{9{,}11 \cdot 10^{-31}\ \text{kg}}} \\ v = \sqrt{1{,}7585 \cdot 10^{14}\ \text{m}^2/\text{s}^2} \approx 1{,}326 \cdot 10^7\ \text{m/s} \end{gathered}'
        op: 'Zaokrąglamy prędkość do trzech cyfr znaczących'
        why: 'Kontrola jednostek: $\sqrt{\frac{\text{J}}{\text{kg}}} = \sqrt{\frac{\text{kg}\cdot\text{m}^2/\text{s}^2}{\text{kg}}} = \text{m/s}$, a $v \approx 4{,}4\%\,c$.'
    final: 'E_k = 500\ \text{eV} \approx 8{,}01 \cdot 10^{-17}\ \text{J}, \quad v \approx 1{,}33 \cdot 10^7\ \text{m/s}'
result: 'W punkcie $M$ natężenie pola wynosi $8{,}0 \cdot 10^5\ \text{N/C}$ przy zerowym potencjale $V_{\text{wyp}} = 0\ \text{V}$. Elektron przyspieszony do $V_N = +500\ \text{V}$ zyskuje energię $500\ \text{eV}$ ($8{,}01 \cdot 10^{-17}\ \text{J}$) i prędkość ok. $1{,}33 \cdot 10^7\ \text{m/s}$.'
```

```reveal
title: 'Zadanie 2: Kondensator płaski z dielektrykiem – porównanie obu trybów zasilania'
prompt: 'Powietrzny kondensator płaski ($\varepsilon_r \approx 1$) składa się z okładek o polu powierzchni $S = 200\ \text{cm}^2$ oddalonych o $d = 0{,}885\ \text{mm}$ (przyjmujemy $\varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \text{F/m}$). Kondensator naładowano do napięcia $U_0 = 100\ \text{V}$. a) Oblicz pojemność początkową $C_0$, ładunek $Q_0$ oraz energię początkową $E_{c,0}$. b) Następnie całą przestrzeń między okładkami wypełniono płytką szklaną o względnej przenikalności elektrycznej $\varepsilon_r = 4{,}0$. Oblicz nową pojemność $C_1$ oraz nową energię kondensatora w dwóch przypadkach: (i) gdy płytkę wsunięto po uprzednim **odłączeniu** źródła ($Q = \text{const}$), (ii) gdy źródło pozostało cały czas **podłączone** ($U = \text{const}$).'
hint: 'W podpunkcie a) przelicz $S = 2{,}0 \cdot 10^{-2}\ \text{m}^2$ i $d = 8{,}85 \cdot 10^{-4}\ \text{m}$ – liczba $8{,}85$ skróci się idealnie z $\varepsilon_0$! W podpunkcie b) użyj $E_{c,1} = \frac{Q_0^2}{2 C_1}$ dla stałego ładunku i $E_{c,2} = \frac{1}{2} C_1 U_0^2$ dla stałego napięcia.'
idea: 'Wyznaczamy parametry początkowe kondensatora, a następnie stosujemy właściwy wzór na energię w każdym z dwóch trybów modyfikacji kondensatora.'
parts:
  - label: 'a) Pojemność początkowa, ładunek i energia kondensatora'
    task: 'C_0 = \varepsilon_0\frac{S}{d}, \quad Q_0 = C_0 U_0, \quad E_{c,0} = \frac{1}{2} C_0 U_0^2'
    steps:
      - text: 'Przeliczamy dane geometryczne na metry ($S = 200\ \text{cm}^2 = 2{,}0 \cdot 10^{-2}\ \text{m}^2$, $d = 0{,}885\ \text{mm} = 8{,}85 \cdot 10^{-4}\ \text{m}$) i obliczamy $C_0$:'
        eq: '\begin{gathered} C_0 = \varepsilon_0\,\frac{S}{d} = 8{,}85 \cdot 10^{-12}\ \text{F/m} \cdot \frac{2{,}0 \cdot 10^{-2}\ \text{m}^2}{8{,}85 \cdot 10^{-4}\ \text{m}} \\ C_0 = 2{,}0 \cdot 10^{-10}\ \text{F} = 200\ \text{pF} \end{gathered}'
        op: 'Obliczamy ładunek $Q_0 = C_0 U_0$ oraz energię początkową $E_{c,0} = \frac{1}{2} C_0 U_0^2$ przy $U_0 = 100\ \text{V}$'
        why: 'Kontrola jednostek: $\text{F}\cdot\text{V} = \text{C}$ oraz $\text{F}\cdot\text{V}^2 = \text{C}\cdot\text{V} = \text{J}$.'
      - eq: '\begin{gathered} Q_0 = 2{,}0 \cdot 10^{-10}\ \text{F} \cdot 100\ \text{V} = 2{,}0 \cdot 10^{-8}\ \text{C} \\ E_{c,0} = \frac{1}{2} \cdot 2{,}0 \cdot 10^{-10}\ \text{F} \cdot (100\ \text{V})^2 = 1{,}0 \cdot 10^{-6}\ \text{J} \end{gathered}'
        op: 'Zapisujemy ładunek w nanokulombach ($10^{-9}\ \text{C}$) i energię w mikrodżulach ($10^{-6}\ \text{J}$)'
        why: 'Otrzymaliśmy punkt odniesienia ($E_{c,0} = 1{,}0\ \mu\text{J}$) do porównania obu wariantów wsunięcia szkła.'
    final: 'C_0 = 200\ \text{pF}, \quad Q_0 = 20\ \text{nC}, \quad E_{c,0} = 1{,}0\ \mu\text{J}'
  - label: 'b) Nowa pojemność i energia po wsunięciu płytki szklanej w obu trybach'
    task: 'C_1 = \varepsilon_r C_0, \quad E_{c,1} = \frac{Q_0^2}{2 C_1}, \quad E_{c,2} = \frac{1}{2} C_1 U_0^2'
    steps:
      - text: 'Wypełnienie kondensatora dielektrykiem zwiększa jego pojemność $\varepsilon_r = 4{,}0$ razy niezależnie od tego, czy źródło jest podłączone:'
        eq: '\begin{gathered} C_1 = \varepsilon_r C_0 = 4{,}0 \cdot 200\ \text{pF} \\ = 800\ \text{pF} = 8{,}0 \cdot 10^{-10}\ \text{F} \end{gathered}'
        op: 'Obliczamy energię $E_{c,1} = \frac{Q_0^2}{2 C_1}$ dla przypadku (i) z odłączonym źródłem ($Q = Q_0 = \text{const}$)'
        why: 'Przy stałym ładunku energia jest odwrotnie proporcjonalna do $C$, więc maleje $4$-krotnie.'
      - eq: '\begin{gathered} E_{c,1} = \frac{(2{,}0 \cdot 10^{-8}\ \text{C})^2}{2 \cdot 8{,}0 \cdot 10^{-10}\ \text{F}} \\ = \frac{4{,}0 \cdot 10^{-16}}{1{,}6 \cdot 10^{-9}}\ \text{J} = 2{,}5 \cdot 10^{-7}\ \text{J} = 0{,}25\ \mu\text{J} \end{gathered}'
        op: 'Obliczamy energię $E_{c,2} = \frac{1}{2} C_1 U_0^2 = \frac{1}{2} \cdot 8{,}0 \cdot 10^{-10}\ \text{F} \cdot (100\ \text{V})^2$ dla przypadku (ii) z podłączonym źródłem ($U = U_0 = \text{const}$)'
        why: 'W wariancie (i) energia zmalała o $0{,}75\ \mu\text{J}$ (pole wciąga dielektryk, wykonując pracę), natomiast w wariancie (ii) rośnie $4$-krotnie do $4{,}0\ \mu\text{J}$ kosztem pracy źródła dopompowującego ładunek.'
    final: 'C_1 = 800\ \text{pF}; \quad \text{(i) } E_{c,1} = 0{,}25\ \mu\text{J}; \quad \text{(ii) } E_{c,2} = 4{,}0\ \mu\text{J}'
result: 'Początkowo kondensator ma pojemność $200\ \text{pF}$, ładunek $20\ \text{nC}$ i energię $1{,}0\ \mu\text{J}$. Po wsunięciu szkła pojemność wzrasta do $800\ \text{pF}$, energia przy odłączonym źródle spada do $0{,}25\ \mu\text{J}$, a przy podłączonym rośnie do $4{,}0\ \mu\text{J}$.'
```

```reveal
title: 'Zadanie 3: Obwód mieszany ze źródłem rzeczywistym – prądy gałęziowe i sprawność'
prompt: 'Do źródła o sile elektromotorycznej $\mathcal{E} = 18\ \text{V}$ i oporze wewnętrznym $r_w = 1{,}0\ \Omega$ podłączono obwód zewnętrzny złożony z oporników $R_1 = 6{,}0\ \Omega$ i $R_2 = 3{,}0\ \Omega$ połączonych równolegle oraz połączonego z nimi szeregowo opornika $R_3 = 3{,}0\ \Omega$. Oblicz: a) opór zastępczy obwodu zewnętrznego $R_z$, natężenie prądu głównego $I$ oraz napięcie $U$ na zaciskach źródła, b) natężenia prądów $I_1$ i $I_2$ płynących odpowiednio przez oporniki $R_1$ i $R_2$, c) moc użyteczną $P_u$ wydzielaną w obwodzie zewnętrznym oraz sprawność źródła $\eta$.'
hint: 'Zwijaj obwód od środka: najpierw opór zastępczy gałęzi równoległej $R_{12} = \frac{R_1 R_2}{R_1 + R_2}$, potem dodaj szeregowo $R_3$, a na końcu pamiętaj o dodaniu oporu wewnętrznego $r_w$ w mianowniku prawa Ohma dla pełnego obwodu!'
idea: 'Wyznaczamy opór zastępczy $R_z$, z prawa Ohma dla pełnego obwodu obliczamy prąd główny $I$ i napięcie na zaciskach $U$, po czym rozpisujemy napięcie na gałęzi równoległej $U_{12} = I R_{12}$, aby znaleźć $I_1$, $I_2$, moc i sprawność.'
parts:
  - label: 'a) Opór zastępczy, prąd główny i napięcie na zaciskach źródła'
    task: 'R_z = \frac{R_1 R_2}{R_1 + R_2} + R_3, \quad I = \frac{\mathcal{E}}{R_z + r_w}, \quad U = \mathcal{E} - I r_w'
    steps:
      - text: 'Obliczamy opór zastępczy gałęzi równoległej $R_{12}$ oraz całego obwodu zewnętrznego $R_z$:'
        eq: '\begin{gathered} R_{12} = \frac{R_1 R_2}{R_1 + R_2} = \frac{6{,}0\ \Omega \cdot 3{,}0\ \Omega}{6{,}0\ \Omega + 3{,}0\ \Omega} = 2{,}0\ \Omega \\ R_z = R_{12} + R_3 = 2{,}0\ \Omega + 3{,}0\ \Omega = 5{,}0\ \Omega \end{gathered}'
        op: 'Obliczamy natężenie prądu głównego $I$ z prawa Ohma dla całego obwodu (z uwzględnieniem $r_w = 1{,}0\ \Omega$)'
        why: 'Opór wewnętrzny $r_w$ jest połączony szeregowo z całym obwodem zewnętrznym $R_z$.'
      - eq: '\begin{gathered} I = \frac{\mathcal{E}}{R_z + r_w} = \frac{18\ \text{V}}{5{,}0\ \Omega + 1{,}0\ \Omega} \\ = \frac{18\ \text{V}}{6{,}0\ \Omega} = 3{,}0\ \text{A} \end{gathered}'
        op: 'Podstawiamy dane do wzoru na napięcie na zaciskach obciążonego źródła $U = \mathcal{E} - I r_w$'
        why: 'Kontrola: $U = I R_z = 3{,}0\ \text{A} \cdot 5{,}0\ \Omega = 15\ \text{V}$ – identyczny wynik!'
      - eq: 'U = 18\ \text{V} - 3{,}0\ \text{A} \cdot 1{,}0\ \Omega'
        op: 'Wykonujemy odejmowanie ($18\ \text{V} - 3{,}0\ \text{V}$)'
        why: 'Wszystkie trzy obliczone wielkości są ze sobą spójne.'
    final: 'R_z = 5{,}0\ \Omega, \quad I = 3{,}0\ \text{A}, \quad U = 15\ \text{V}'
  - label: 'b) Prądy w obu gałęziach równoległych'
    task: 'U_{12} = I R_{12}, \quad I_1 = \frac{U_{12}}{R_1}, \quad I_2 = \frac{U_{12}}{R_2}'
    steps:
      - text: 'Wyznaczamy wspólne napięcie $U_{12}$ panujące na obu równoległych opornikach $R_1$ i $R_2$:'
        eq: 'U_{12} = I \cdot R_{12} = 3{,}0\ \text{A} \cdot 2{,}0\ \Omega = 6{,}0\ \text{V}'
        op: 'Zapisujemy ilorazy $I_1 = \frac{U_{12}}{R_1}$ oraz $I_2 = \frac{U_{12}}{R_2}$'
        why: 'Kontrola z II prawa Kirchhoffa: $U_{12} + I R_3 = 6{,}0\ \text{V} + 3{,}0\ \text{A} \cdot 3{,}0\ \Omega = 15\ \text{V} = U$.'
      - eq: 'I_1 = \frac{6{,}0\ \text{V}}{6{,}0\ \Omega}, \qquad I_2 = \frac{6{,}0\ \text{V}}{3{,}0\ \Omega}'
        op: 'Wykonujemy dzielenie i sprawdzamy I prawo Kirchhoffa ($I_1 + I_2 = I$)'
        why: 'Dwukrotnie mniejszy opór $R_2$ przyjmuje dokładnie dwukrotnie większy prąd $I_2$, a $1{,}0\ \text{A} + 2{,}0\ \text{A} = 3{,}0\ \text{A}$.'
    final: 'I_1 = 1{,}0\ \text{A}, \quad I_2 = 2{,}0\ \text{A}'
  - label: 'c) Moc użyteczna oraz sprawność źródła'
    task: 'P_u = U I, \quad \eta = \frac{R_z}{R_z + r_w}'
    steps:
      - text: 'Obliczamy moc użyteczną $P_u = U I = I^2 R_z$ oraz sprawność źródła $\eta = \frac{P_u}{P_{\text{całk}}} = \frac{U I}{\mathcal{E} I} = \frac{R_z}{R_z + r_w}$:'
        eq: '\begin{gathered} P_u = U \cdot I = 15\ \text{V} \cdot 3{,}0\ \text{A} = 45\ \text{W} \\ \eta = \frac{R_z}{R_z + r_w} = \frac{5{,}0\ \Omega}{5{,}0\ \Omega + 1{,}0\ \Omega} = \frac{5}{6} \approx 0{,}833 \end{gathered}'
        op: 'Wyrażamy sprawność w procentach'
        why: 'Kontrola bilansu mocy: $P_{\text{całk}} = \mathcal{E} I = 54\ \text{W}$, moc strat wewnątrz źródła $I^2 r_w = 9{,}0\ \text{W}$, a $45\ \text{W} + 9{,}0\ \text{W} = 54\ \text{W}$.'
    final: 'P_u = 45\ \text{W}, \quad \eta \approx 83{,}3\%'
result: 'Opór zewnętrzny wynosi $5{,}0\ \Omega$, prąd główny $3{,}0\ \text{A}$, napięcie na zaciskach $15\ \text{V}$, prądy gałęziowe to $I_1 = 1{,}0\ \text{A}$ i $I_2 = 2{,}0\ \text{A}$, moc użyteczna wynosi $45\ \text{W}$, a sprawność źródła ok. $83{,}3\%$.'
```

```reveal
prediction:
  question: 'Proton przelatuje kolejno przez pola elektryczne i magnetyczne. Gdzie ustalisz wartość jego prędkości?'
  choices:
    - label: 'Dopiero po półokręgu w polu magnetycznym'
      correct: false
      feedback: 'Pole magnetyczne zakrzywia tor, ale nie wykonuje pracy. Poszukaj miejsca, w którym energia elektryczna przechodzi w kinetyczną.'
    - label: 'Po przyspieszeniu napięciem'
      correct: true
      feedback: 'Najpierw $qU=mv^2/2$. Dalej siła magnetyczna jest prostopadła do ruchu, więc tę samą szybkość wstawiasz do $r=mv/(qB)$.'
title: 'Zadanie 4: Przyspieszanie protonu i jego ruch po okręgu w polu magnetycznym'
prompt: 'Proton (masa $m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$, ładunek $q = +e = 1{,}602 \cdot 10^{-19}\ \text{C}$) zostaje przyspieszony ze spoczynku w próżni napięciem $U = 2{,}0\ \text{kV}$, a następnie wpada prostopadle do jednorodnego pola magnetycznego o indukcji $B = 0{,}20\ \text{T}$. Oblicz: a) wartość prędkości $v$ protonu po opuszczeniu pola elektrycznego, b) promień okręgu $R$ oraz okres obiegu $T$ protonu w polu magnetycznym.'
hint: 'W podpunkcie a) przyrównaj energię kinetyczną do pracy pola elektrycznego: $\frac{1}{2} m_p v^2 = e U$. W podpunkcie b) siła Lorentza pełni rolę siły dośrodkowej ($\frac{m_p v^2}{R} = e v B$), a okres to $T = \frac{2\pi R}{v} = \frac{2\pi m_p}{e B}$.'
idea: 'Łączymy elektrostatykę (przyspieszanie napięciem $U$) z magnetyzmem (ruch po okręgu pod wpływem siły Lorentza), najpierw wyprowadzając wzory symboliczne i kontrolując jednostki.'
parts:
  - label: 'a) Prędkość protonu po przyspieszeniu w polu elektrycznym'
    task: 'v = \sqrt{\frac{2 e U}{m_p}}'
    steps:
      - text: 'Z zasady zachowania energii (start ze spoczynku) praca pola elektrycznego zamienia się w energię kinetyczną protonu:'
        eq: '\frac{1}{2} m_p v^2 = e U \implies v = \sqrt{\frac{2 e U}{m_p}}'
        op: 'Podstawiamy $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $U = 2{,}0 \cdot 10^3\ \text{V}$ oraz $m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$'
        why: 'Kontrola jednostek: $\sqrt{\frac{\text{C}\cdot\text{V}}{\text{kg}}} = \sqrt{\frac{\text{J}}{\text{kg}}} = \text{m/s}$.'
      - eq: '\begin{gathered} v = \sqrt{\frac{2 \cdot 1{,}602 \cdot 10^{-19}\ \text{C} \cdot 2{,}0 \cdot 10^3\ \text{V}}{1{,}67 \cdot 10^{-27}\ \text{kg}}} \\ v = \sqrt{\frac{6{,}408 \cdot 10^{-16}}{1{,}67 \cdot 10^{-27}}}\ \text{m/s} = \sqrt{38{,}37 \cdot 10^{10}}\ \text{m/s} \end{gathered}'
        op: 'Wyciągamy pierwiastek ($\sqrt{38{,}37} \approx 6{,}194$, $\sqrt{10^{10}} = 10^5$)'
        why: 'Zachowujemy cztery cyfry znaczące ($6{,}194 \cdot 10^5\ \text{m/s}$) do dalszych obliczeń, a końcowy wynik zaokrąglamy do dwóch cyfr (zgodnie z danymi $2{,}0\ \text{kV}$ i $0{,}20\ \text{T}$).'
    final: 'v \approx 6{,}19 \cdot 10^5\ \text{m/s} \approx 6{,}2 \cdot 10^5\ \text{m/s}'
  - label: 'b) Promień toru i okres obiegu w polu magnetycznym'
    task: 'R = \frac{m_p v}{e B}, \quad T = \frac{2\pi m_p}{e B}'
    steps:
      - text: 'W polu magnetycznym prostopadłym do $\vec{v}$ siła Lorentza nie zmienia wartości prędkości $v$ i zakrzywia tor w okrąg o promieniu $R$:'
        eq: '\frac{m_p v^2}{R} = e v B \implies R = \frac{m_p v}{e B}'
        op: 'Podstawiamy dane liczbowe do wzoru na promień okręgu $R$'
        why: 'Korzystamy z niezaokrąglonej wartości pośredniej $v \approx 6{,}194 \cdot 10^5\ \text{m/s}$, aby uniknąć błędu podwójnego zaokrąglenia.'
      - eq: '\begin{gathered} R = \frac{1{,}67 \cdot 10^{-27}\ \text{kg} \cdot 6{,}194 \cdot 10^5\ \text{m/s}}{1{,}602 \cdot 10^{-19}\ \text{C} \cdot 0{,}20\ \text{T}} \\ = \frac{1{,}0344 \cdot 10^{-21}}{3{,}204 \cdot 10^{-20}}\ \text{m} \approx 0{,}0323\ \text{m} \end{gathered}'
        op: 'Obliczamy okres obiegu ze wzoru $T = \frac{2\pi m_p}{e B}$'
        why: 'Warto zapamiętać, że okres obiegu $T = \frac{2\pi R}{v} = \frac{2\pi m_p}{e B}$ w ogóle nie zależy od napięcia przyspieszającego $U$!'
      - eq: '\begin{gathered} T = \frac{2\pi \cdot 1{,}67 \cdot 10^{-27}\ \text{kg}}{1{,}602 \cdot 10^{-19}\ \text{C} \cdot 0{,}20\ \text{T}} \\ = \frac{1{,}0493 \cdot 10^{-26}}{3{,}204 \cdot 10^{-20}}\ \text{s} \approx 3{,}27 \cdot 10^{-7}\ \text{s} \end{gathered}'
        op: 'Zaokrąglamy oba wyniki do dwóch cyfr znaczących i wyrażamy w centymetrach oraz mikrosekundach'
        why: 'Kontrola spójności: $\frac{2\pi R}{v} = \frac{2\pi \cdot 0{,}03229}{6{,}194 \cdot 10^5}\ \text{s} \approx 3{,}275 \cdot 10^{-7}\ \text{s} \approx 0{,}33\ \mu\text{s}$ – idealna zgodność!'
    final: 'R \approx 3{,}2\ \text{cm}, \quad T \approx 0{,}33\ \mu\text{s}'
result: 'Proton osiąga prędkość ok. $6{,}2 \cdot 10^5\ \text{m/s}$, a w polu magnetycznym zatacza okrąg o promieniu ok. $3{,}2\ \text{cm}$ z okresem obiegu ok. $0{,}33\ \mu\text{s}$.'
```

```reveal
title: 'Zadanie 5: Indukcja Faradaya z nachyloną cewką oraz transformator w sieci AC'
prompt: 'a) Płaska cewka licząca $N = 150$ zwojów o polu powierzchni pojedynczego zwoju $S = 20\ \text{cm}^2$ znajduje się w jednorodnym polu magnetycznym, którego linie tworzą z **płaszczyzną** cewki kąt $\beta = 30^\circ$. W czasie $\Delta t = 0{,}10\ \text{s}$ indukcja pola wzrosła jednostajnie z $B_1 = 0{,}20\ \text{T}$ do $B_2 = 1{,}00\ \text{T}$. Oblicz wartość siły elektromotorycznej indukcji $|\mathcal{E}_{\text{ind}}|$. b) Do uzwojenia pierwotnego idealnego transformatora ($N_1 = 1000$, $N_2 = 200$) przyłożono napięcie przemienne opisane równaniem $u_1(t) = 200\sqrt{2}\sin(100\pi t)\ \text{V}$, a do uzwojenia wtórnego podłączono opornik $R = 8{,}0\ \Omega$. Oblicz napięcie skuteczne wtórne $U_{2,\text{sk}}$, natężenie skuteczne w uzwojeniu pierwotnym $I_{1,\text{sk}}$ oraz średnią moc cieplną $P_{\text{śr}}$ wydzielaną w oporniku.'
hint: 'W podpunkcie a) pamiętaj, że kąt z normalną wynosi $\alpha = 90^\circ - 30^\circ = 60^\circ$ ($\cos 60^\circ = 0{,}50$). W podpunkcie b) ze wzoru $u_1(t)$ odczytaj najpierw amplitudę $U_{1,0} = 200\sqrt{2}\ \text{V}$ i podziel przez $\sqrt{2}$, aby przejść od razu na $U_{1,\text{sk}} = 200\ \text{V}$!'
idea: 'Łączymy dwie kluczowe umiejętności działu indukcji: poprawny wybór kąta w prawie Faradaya oraz obliczenia na wartościach skutecznych w idealnym transformatorze.'
parts:
  - label: 'a) Siła elektromotoryczna indukcji w nachylonej cewce'
    task: '|\mathcal{E}_{\text{ind}}| = N\,\frac{(B_2 - B_1) S \cos\alpha}{\Delta t}'
    steps:
      - text: 'Wyznaczamy pole w metrach kwadratowych ($S = 20\ \text{cm}^2 = 2{,}0 \cdot 10^{-3}\ \text{m}^2$) oraz kąt między wektorem $\vec{B}$ a normalną ($\alpha = 90^\circ - 30^\circ = 60^\circ$, skąd $\cos 60^\circ = 0{,}50$):'
        eq: '\begin{gathered} \Delta\Phi = (B_2 - B_1) S \cos 60^\circ \\ \Delta\Phi = (1{,}00\ \text{T} - 0{,}20\ \text{T}) \cdot 2{,}0 \cdot 10^{-3}\ \text{m}^2 \cdot 0{,}50 = 8{,}0 \cdot 10^{-4}\ \text{Wb} \end{gathered}'
        op: 'Podstawiamy $N = 150$, $\Delta\Phi = 8{,}0 \cdot 10^{-4}\ \text{Wb}$ i $\Delta t = 0{,}10\ \text{s}$ do prawa Faradaya'
        why: 'Kontrola jednostek: $\frac{\text{Wb}}{\text{s}} = \text{V}$.'
      - eq: '\begin{gathered} |\mathcal{E}_{\text{ind}}| = 150 \cdot \frac{8{,}0 \cdot 10^{-4}\ \text{Wb}}{0{,}10\ \text{s}} \\ = 150 \cdot 8{,}0 \cdot 10^{-3}\ \text{V} \end{gathered}'
        op: 'Wykonujemy mnożenie'
        why: 'Otrzymujemy dokładną wartość SEM indukcji.'
    final: '|\mathcal{E}_{\text{ind}}| = 1{,}2\ \text{V}'
  - label: 'b) Transformator idealny w sieci prądu przemiennego'
    task: 'U_{2,\text{sk}} = \;?, \quad I_{1,\text{sk}} = \;?, \quad P_{\text{śr}} = \;?'
    steps:
      - text: 'Z równania $u_1(t) = 200\sqrt{2}\sin(100\pi t)\ \text{V}$ odczytujemy amplitudę $U_{1,0} = 200\sqrt{2}\ \text{V}$ i przechodzimy od razu na wartość skuteczną $U_{1,\text{sk}}$:'
        eq: '\begin{gathered} U_{1,\text{sk}} = \frac{200\sqrt{2}\ \text{V}}{\sqrt{2}} = 200\ \text{V} \\ U_{2,\text{sk}} = U_{1,\text{sk}}\,\frac{N_2}{N_1} = 200\ \text{V} \cdot \frac{200}{1000} = 40\ \text{V} \end{gathered}'
        op: 'Obliczamy natężenie wtórne $I_{2,\text{sk}} = \frac{U_{2,\text{sk}}}{R}$ oraz natężenie pierwotne $I_{1,\text{sk}} = I_{2,\text{sk}}\,\frac{N_2}{N_1}$'
        why: 'W idealnym transformatorze przekładnia prądowa jest odwrotna do napięciowej ($U_{1,\text{sk}} I_{1,\text{sk}} = U_{2,\text{sk}} I_{2,\text{sk}}$).'
      - eq: '\begin{gathered} I_{2,\text{sk}} = \frac{40\ \text{V}}{8{,}0\ \Omega} = 5{,}0\ \text{A} \\ I_{1,\text{sk}} = 5{,}0\ \text{A} \cdot \frac{200}{1000} = 1{,}0\ \text{A} \end{gathered}'
        op: 'Obliczamy średnią moc cieplną wydzielaną w oporniku $P_{\text{śr}} = U_{2,\text{sk}} I_{2,\text{sk}} = 40\ \text{V} \cdot 5{,}0\ \text{A}$'
        why: 'Kontrola po stronie pierwotnej: $P_1 = U_{1,\text{sk}} I_{1,\text{sk}} = 200\ \text{V} \cdot 1{,}0\ \text{A} = 200\ \text{W}$ – pełna zgodność po obu stronach transformatora.'
    final: 'U_{2,\text{sk}} = 40\ \text{V}, \quad I_{1,\text{sk}} = 1{,}0\ \text{A}, \quad P_{\text{śr}} = 200\ \text{W}'
result: 'W nachylonej cewce indukuje się SEM o wartości $1{,}2\ \text{V}$. Transformator daje napięcie skuteczne $40\ \text{V}$, pobiera z sieci prąd skuteczny $1{,}0\ \text{A}$, a w oporniku wydziela się średnia moc $200\ \text{W}$.'
```

## Sprawdzian diagnostyczny klasy III

Zanim rozwiążesz ośmiopytaniowy sprawdzian, możesz jeszcze rzucić okiem na szybką listę kontrolną reguł dłoni i znaków w magnetyzmie.

```recap
title: Ostatnie sprawdzenie przed testem – reguły dłoni w 30 sekund
prompt: Jeśli mylą Ci się reguła prawej i lewej dłoni, rozwiń tę kartę przed kliknięciem odpowiedzi w sprawdzianie.
tabs:
  - label: Reguła prawej dłoni (źródło pola B)
    text: 'Służy do wyznaczania kierunku linii pola magnetycznego $\vec{B}$ od prądu (oraz kierunku prądu indukcyjnego w regule Lenza): dla **prostego przewodu** kciuk wzdłuż prądu $I$, zgięte palce to linie $\vec{B}$; dla **pętli/zwojnicy** zgięte palce wzdłuż prądu $I$, kciuk wskazuje biegun N i zwrot $\vec{B}$ wewnątrz.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/pole-magnetyczne-przewodnika-zwojnicy-i-ferromagnetyki
    linkLabel: Wróć do reguły prawej dłoni
  - label: Reguła lewej dłoni (siła od pola B)
    text: 'Służy do wyznaczania zwrotu **siły** elektrodynamicznej lub siły Lorentza: linie $\vec{B}$ wbijają się w otwarte wnętrze lewej dłoni, cztery palce wskazują umowny kierunek prądu (dla cząstki dodatniej zgodnie z $\vec{v}$, dla **elektronu przeciwnie do $\vec{v}$**!), a odchylony kciuk wskazuje zwrot siły $\vec{F}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sila-elektrodynamiczna-oddzialywanie-przewodnikow-i-silnik
    linkLabel: Wróć do reguły lewej dłoni
```

```quiz
title: 'Sprawdzian końcowy klasy III: elektrostatyka, prąd elektryczny, magnetyzm i indukcja'
questions:
  - question: 'Dwie identyczne, małe metalowe kule o ładunkach $q_1 = +6q$ i $q_2 = -2q$ przyciągają się w próżni z odległości $r$ siłą Coulomba o wartości $F$. Kule zetknięto ze sobą i ponownie rozsunięto na tę samą odległość $r$. Jak teraz oddziałują te kule i jaką wartość ma nowa siła $F''$?'
    options:
      - text: 'Przyciągają się siłą $F'' = \frac{1}{3}F$.'
        feedback: 'Po zetknięciu obu identycznych kul ładunek dzieli się po równo: obie kule mają teraz ten sam znak ($+2q$), więc **odpychają się**, a nie przyciągają!'
      - text: 'Odpychają się siłą $F'' = \frac{1}{3}F$.'
        correct: true
      - text: 'Odpychają się siłą $F'' = \frac{4}{3}F$.'
        feedback: 'Prawdopodobnie policzono sumę wartości bezwzględnych $(6+2)/2 = 4$ zamiast sumy algebraicznej $(+6 - 2)/2 = +2$!'
      - text: 'Nie oddziałują ze sobą ($F'' = 0$).'
        feedback: 'Ładunki zniosłyby się do zera wyłącznie wtedy, gdyby początkowo miały równe wartości i przeciwne znaki ($+6q$ i $-6q$).'
    explanation: 'Z zasady zachowania ładunku po zetknięciu każda z identycznych kul ma ładunek $q'' = \frac{+6q + (-2q)}{2} = +2q$ (ten sam znak $\implies$ odpychanie). Ponieważ $F \propto |(+6)(-2)| = 12$, a $F'' \propto (+2)(+2) = 4$, otrzymujemy $F'' = \frac{4}{12}F = \frac{1}{3}F$.'
  - question: 'W dwóch wierzchołkach odcinka umieszczono dwa identyczne ładunki dodatnie $+q$ oraz $+q$. Co można powiedzieć o wartości natężenia pola elektrycznego $E$ oraz o potencjale $V$ dokładnie w połowie odległości między nimi (przyjmując $V = 0$ w nieskończoności)?'
    options:
      - text: 'Zarówno $E = 0$, jak i $V = 0$.'
        feedback: 'Potencjały obu dodatnich ładunków są dodatnie i jako skalary się dodają – nie mogą dać zera!'
      - text: '$E \neq 0$, natomiast $V = 0$.'
        feedback: 'Taka sytuacja zachodzi dla ładunków różnoimiennych $+q$ i $-q$, a nie dla dwóch ładunków dodatnich!'
      - text: 'Zarówno $E \neq 0$, jak i $V \neq 0$.'
        feedback: 'W połowie odcinka wektory natężenia $\vec{E}_1$ i $\vec{E}_2$ od dwóch jednakowych ładunków mają równe wartości i przeciwne zwroty, więc ich suma wektorowa wynosi zero!'
      - text: '$E = 0$, natomiast $V > 0$ ($V \neq 0$).'
        correct: true
    explanation: 'Wektory natężenia od obu dodatnich ładunków mają w środku odcinka równe długości i przeciwne zwroty, więc $\vec{E}_{\text{wyp}} = \vec{0}$. Potencjały skalarne są oba dodatnie, więc dodają się: $V = 2 k_e\frac{q}{a} > 0$.'
  - question: 'Kondensator płaski jest **cały czas podłączony** do baterii o stałym napięciu $U$. Przestrzeń między jego okładkami wypełniono całkowicie dielektrykiem o względnej przenikalności $\varepsilon_r = 3$. Jak zmieniła się energia zgromadzona w tym kondensatorze?'
    options:
      - text: 'Wzrosła $3$ razy.'
        correct: true
      - text: 'Zmalała $3$ razy.'
        feedback: 'Energia zmalałaby $3$ razy, gdyby kondensator był **odłączony** od baterii ($Q = \text{const}$). Przy podłączonej baterii napięcie $U$ pozostaje stałe!'
      - text: 'Wzrosła $9$ razy.'
        feedback: 'We wzorze $E_c = \frac{1}{2}CU^2$ pojemność $C$ stoi w pierwszej potędze, a napięcie $U$ nie ulega zmianie.'
      - text: 'Nie zmieniła się.'
        feedback: 'Pojemność wzrosła $3\times$ przy stałym $U$, więc bateria dopompowała $3\times$ większy ładunek, zwiększając energię.'
    explanation: 'Przy podłączonej baterii $U = \text{const}$, a pojemność rośnie $3$ razy ($C'' = 3C$). Ze wzoru $E_c = \frac{1}{2}CU^2$ energia rośnie dokładnie $3$ razy.'
  - question: 'Na zakrzywionej charakterystyce $I(U)$ pewnej żarówki odczytano punkt pracy $(U_0 = 4{,}0\ \text{V};\; I_0 = 0{,}25\ \text{A})$. Styczna poprowadzona do wykresu w tym punkcie ma nachylenie $\frac{\Delta I}{\Delta U} = 0{,}040\ \text{A/V}$. Ile wynosi opór elektryczny żarówki $R$ przy napięciu $4{,}0\ \text{V}$?'
    options:
      - text: '$25\ \Omega$'
        feedback: 'Policzone $\frac{1}{0{,}040} = 25\ \Omega$ to odwrotność nachylenia stycznej (opór dynamiczny), a nie rzeczywisty opór statyczny żarówki w tym punkcie!'
      - text: '$1{,}0\ \Omega$'
        feedback: 'Pomnożono $U_0 \cdot I_0 = 1{,}0\ \text{W}$ – to jest moc żarówki w watach, a nie jej opór!'
      - text: '$16\ \Omega$'
        correct: true
      - text: '$0{,}0625\ \Omega$'
        feedback: 'Podzielono $I_0$ przez $U_0$ zamiast $U_0$ przez $I_0$.'
    explanation: 'Opór statyczny w punkcie pracy obliczamy zawsze z definicji jako iloraz napięcia i natężenia w tym punkcie: $R = \frac{U_0}{I_0} = \frac{4{,}0\ \text{V}}{0{,}25\ \text{A}} = 16\ \Omega$.'
  - question: 'Do źródła o sile elektromotorycznej $\mathcal{E} = 12\ \text{V}$ i oporze wewnętrznym $r_w = 2{,}0\ \Omega$ podłączamy zmienny opornik zewnętrzny $R$. Dla jakiej wartości oporu $R$ moc użyteczna wydzielana w tym oporniku osiągnie maksimum i ile wynosi ta maksymalna moc $P_{\max}$?'
    options:
      - text: 'Dla $R = 0\ \Omega$ (zwarcie), $P_{\max} = 72\ \text{W}$.'
        feedback: 'Przy zwarciu ($R = 0$) prąd jest maksymalny, ale cała moc $72\ \text{W}$ wydziela się wewnątrz źródła jako ciepło, a moc użyteczna na oporniku wynosi $0\ \text{W}$!'
      - text: 'Dla $R = 2{,}0\ \Omega$, $P_{\max} = 18\ \text{W}$ (przy sprawności $\eta = 50\%$).'
        correct: true
      - text: 'Dla $R = 2{,}0\ \Omega$, $P_{\max} = 36\ \text{W}$ (przy sprawności $\eta = 100\%$).'
        feedback: '$36\ \text{W}$ to całkowita moc źródła $\mathcal{E}I = 12\ \text{V} \cdot 3{,}0\ \text{A}$; połowa ($18\ \text{W}$) tracona jest na oporze wewnętrznym $r_w$, a tylko druga połowa trafia do opornika $R$!'
      - text: 'Dla $R = 4{,}0\ \Omega$, $P_{\max} = 16\ \text{W}$.'
        feedback: 'Z twierdzenia o dopasowaniu obciążenia maksimum mocy występuje dokładnie dla $R = r_w = 2{,}0\ \Omega$, a nie dla $2r_w$.'
    explanation: 'Maksymalna moc użyteczna na oporniku zewnętrznym występuje przy dopasowaniu $R = r_w = 2{,}0\ \Omega$ i wynosi $P_{\max} = \frac{\mathcal{E}^2}{4 r_w} = \frac{(12\ \text{V})^2}{4 \cdot 2{,}0\ \Omega} = \frac{144}{8{,}0}\ \text{W} = 18\ \text{W}$ (przy sprawności $50\%$).'
  - question: 'Elektron wpada prostopadle do jednorodnego pola magnetycznego o indukcji $\vec{B}$ z nierelatywistyczną prędkością $v$. W drugiej próbie ten sam elektron wpada w to samo pole prostopadle, ale z prędkością $2v$ ($2v \ll c$). Jak zmienią się promień toru $R$, okres obiegu $T$ oraz praca wykonana przez siłę Lorentza podczas jednego okrążenia?'
    options:
      - text: 'Promień $R$ wzrośnie $2$ razy, okres $T$ pozostanie bez zmian, a praca siły Lorentza w obu próbach wyniesie zero.'
        correct: true
      - text: 'Zarówno promień $R$, jak i okres $T$ wzrosną $2$ razy, a praca wzrośnie $4$ razy.'
        feedback: 'Siła Lorentza jest zawsze prostopadła do prędkości, więc jej praca wynosi zawsze zero, a dłuższy $2\times$ okrąg elektron pokonuje z $2\times$ większą prędkością – okres $T$ się nie zmienia!'
      - text: 'Promień $R$ wzrośnie $2$ razy, a okres $T$ zmaleje $2$ razy.'
        feedback: 'Skoro $T = \frac{2\pi R}{v} = \frac{2\pi m_e}{e B}$, prędkość $v$ skraca się całkowicie i okres nie maleje.'
      - text: 'Promień $R$ wzrośnie $4$ razy, a okres $T$ pozostanie bez zmian.'
        feedback: 'W formule $R = \frac{m_e v}{e B}$ prędkość $v$ występuje w pierwszej potędze (nie w kwadracie!).'
    explanation: 'Promień okręgu $R = \frac{m_e v}{e B}$ jest proporcjonalny do $v$ (rośnie $2\times$), okres $T = \frac{2\pi m_e}{e B}$ nie zależy od $v$, a siła Lorentza ($\vec{F}_L \perp \vec{v}$) nie wykonuje pracy ($W = 0$).'
  - question: 'Zamknięta płaska cewka o $N$ zwojach, polu $S$ i oporze $R$ leży prostopadle do linii jednorodnego pola o indukcji $B$. Cewkę szybko obrócono o $180^\circ$. Jaki całkowity ładunek $\Delta q$ przepłynął przez przekrój przewodu cewki podczas tego obrotu?'
    options:
      - text: '$\Delta q = 0$, ponieważ po obrocie cewka znów jest prostopadła do pola.'
        feedback: 'Po obrocie o $180^\circ$ linie pola przebijają cewkę w **przeciwną stronę**: strumień zmienił się z $+BS$ na $-BS$, więc $\Delta\Phi = -2BS \neq 0$!'
      - text: '$\Delta q = \frac{N B S}{R}$'
        feedback: 'Zgubiono czynnik $2$: wartość $\frac{NBS}{R}$ odpowiada obrotowi o $90^\circ$ (spadek strumienia do zera), a nie odwróceniu o $180^\circ$!'
      - text: '$\Delta q = \frac{2 N B S}{R \Delta t}$'
        feedback: 'Wzór z czasem $\Delta t$ w mianowniku opisuje średnie natężenie prądu $I_{\text{śr}}$, a nie całkowity ładunek $\Delta q = I_{\text{śr}}\Delta t$!'
      - text: '$\Delta q = \frac{2 N B S}{R}$'
        correct: true
    explanation: 'Zmiana strumienia przy obrocie od $\alpha_1 = 0^\circ$ do $\alpha_2 = 180^\circ$ wynosi $|\Delta\Phi| = |-BS - BS| = 2BS$. Zatem całkowity ładunek $\Delta q = \frac{N|\Delta\Phi|}{R} = \frac{2 N B S}{R}$ (niezależnie od czasu obrotu).'
  - question: 'Do uzwojenia pierwotnego idealnego transformatora o przekładni $N_1 : N_2 = 2 : 1$ podłączono źródło napięcia przemiennego $u_1(t) = 100\sqrt{2}\sin(100\pi t)\ \text{V}$. Do uzwojenia wtórnego podłączono opornik $R = 25\ \Omega$. Ile wynosi średnia moc cieplna $P_{\text{śr}}$ wydzielana w tym oporniku?'
    options:
      - text: '$200\ \text{W}$'
        feedback: 'Do wzoru na moc wstawiono napięcie maksymalne $U_{2,0} = 50\sqrt{2}\ \text{V}$ zamiast wartości skutecznej $U_{2,\text{sk}} = 50\ \text{V}$, co zawyżyło moc dokładnie $2$ razy!'
      - text: '$400\ \text{W}$'
        feedback: 'Pominięto obniżenie napięcia w transformatorze ($U_{2,\text{sk}} = 50\ \text{V}$, a nie $100\ \text{V}$).'
      - text: '$100\ \text{W}$'
        correct: true
      - text: '$50\ \text{W}$'
        feedback: 'Sprawdź obliczenie: dla $U_{2,\text{sk}} = 50\ \text{V}$ i $R = 25\ \Omega$ otrzymujemy $\frac{50^2}{25} = \frac{2500}{25} = 100\ \text{W}$.'
    explanation: 'Napięcie skuteczne pierwotne wynosi $U_{1,\text{sk}} = \frac{100\sqrt{2}\ \text{V}}{\sqrt{2}} = 100\ \text{V}$. Transformator obniża napięcie $2$ razy do $U_{2,\text{sk}} = 50\ \text{V}$, więc średnia moc na oporniku wynosi $P_{\text{śr}} = \frac{U_{2,\text{sk}}^2}{R} = \frac{(50\ \text{V})^2}{25\ \Omega} = 100\ \text{W}$.'
```

```callout
kind: podsumowanie
title: Podsumowanie kursu fizyki rozszerzonej klasy III
text: |
  - **Elektrostatyka i kondensatory:** rozróżniaj zawsze wektorowe natężenie pola $\vec{E}$ od skalarnego potencjału $V$, przeliczaj energie przez elektronowolt ($1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$), a w zadaniach z kondensatorem zaczynaj od sprawdzenia, czy stały jest ładunek ($Q = \text{const}$), czy napięcie ($U = \text{const}$).
  - **Prąd elektryczny i obwody:** opór z nieliniowej charakterystyki $I(U)$ czytaj zawsze jako $R = \frac{U_0}{I_0}$, pamiętaj o oporze wewnętrznym $r_w$ w prawie Ohma dla pełnego obwodu i stosuj konsekwentną konwencję znaków w obu prawach Kirchhoffa.
  - **Magnetyzm i ruch cząstek:** pamiętaj, że siła Lorentza nie wykonuje pracy ($W = 0$), odwracaj kierunek palców lewej dłoni dla ładunków ujemnych (elektronów) i wykorzystuj niezależność okresu $T = \frac{2\pi m}{|q|B}$ od prędkości cząstki.
  - **Indukcja, prąd przemienny i fale EM:** w strumieniu $\Phi = BS\cos\alpha$ bierz kąt z normalną, kierunek prądu indukcyjnego wyznaczaj czterokrokową regułą Lenza, w mocy prądu przemiennego pracuj na wartościach skutecznych ($U_{\text{sk}} = \frac{U_0}{\sqrt{2}}$), a w transformatorze idealnym pamiętaj o jednoczesnej zamianie napięcia i prądu ($\frac{U_2}{U_1} = \frac{N_2}{N_1} = \frac{I_1}{I_2}$).
```
