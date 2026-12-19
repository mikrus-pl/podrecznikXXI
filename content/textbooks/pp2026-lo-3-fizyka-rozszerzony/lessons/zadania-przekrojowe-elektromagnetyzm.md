---
title: 'Warsztat zadań maturalnych: elektrostatyka, obwody Kirchhoffa i indukcja elektromagnetyczna'
requirements: ["VII.4", "VII.7", "VII.10", "VIII.7", "VIII.12", "IX.4", "IX.7", "IX.11", "IX.13"]
minutes: 50
status: recenzja
goals:
  - połączysz równania statyki i dynamiki z prawami elektrostatyki oraz kondensatora płaskiego w analizie wahadła elektrostatycznego,
  - wyprowadzisz prędkość graniczną pręta zsuwającego się między szynami w polu magnetycznym i zweryfikujesz bilans energetyczny takiego układu,
  - przeanalizujesz dwuoczkowy obwód z dwoma źródłami, zamykanym wyłącznikiem i rzeczywistym woltomierzem na podstawie praw Kirchhoffa,
  - rozwiążesz wieloetapowe zadania z selektorem prędkości, spektrometrem masowym oraz układem przesyłu energii przez dwa transformatory.
keywords:
  - zadania maturalne elektromagnetyzm
  - wahadło elektrostatyczne w kondensatorze
  - prędkość graniczna pręta w polu magnetycznym
  - obwód z dwoma źródłami i rzeczywistym woltomierzem
  - selektor prędkości i spektrometr masowy
  - układ przesyłu energii z transformatorami
---

## Jak myśleć w zadaniach maturalnych łączących dwa lub trzy działy naraz?

Na maturze rozszerzonej z fizyki najcenniejsze i najbardziej satysfakcjonujące zadania prawie nigdy nie należą do jednej szufladki. Naładowana kulka w kondensatorze sprawdza jednocześnie rozkład sił z mechaniki i dwa tryby pracy kondensatora ($Q = \text{const}$ oraz $U = \text{const}$). Pręt spadający między pionowymi szynami spina II zasadę Newtona, prawo indukcji Faradaya, siłę elektrodynamiczną i prawo Joule'a-Lenza. A spektrometr masowy łączy przyspieszanie w polu elektrycznym z ruchem po okręgu pod wpływem siły Lorentza.

W tym warsztacie przećwiczysz **pięć klasycznych zadań przekrojowych** – najpierw dwa wzorcowe przykłady rozpisane z pełnym komentarzem strategicznym, a potem trzy wieloetapowe zadania do samodzielnego rozwiązania. Zastosujemy wszędzie ten sam czterostopniowy schemat pracy: (1) zidentyfikuj model i stałe warunki, (2) zapisz równania na literach, (3) skontroluj jednostki SI, (4) podstaw liczby i zinterpretuj fizycznie wynik.

```recap
title: Zanim zaczniesz warsztat – szybka skrzynka narzędziowa klasy III
prompt: Rozwiń kartę, jeśli chcesz błyskawicznie przypomnieć kluczowe wzory z jednego z działów elektromagnetyzmu.
tabs:
  - label: Pole elektrostatyczne i kondensator
    text: 'W jednorodnym polu między okładkami kondensatora płaskiego: $E = \frac{U}{d} = \frac{Q}{\varepsilon_0 \varepsilon_r S}$, siła na ładunek $q$ wynosi $\vec{F}_e = q\vec{E}$, a pojemność $C = \varepsilon_0 \varepsilon_r \frac{S}{d}$. Przy odłączonym źródle $Q = \text{const}$, przy podłączonym $U = \text{const}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/kondensator-plaski-energia-i-dielektryk
    linkLabel: Wróć do lekcji o kondensatorze płaskim
  - label: Prawa Kirchhoffa i rzeczywiste źródła
    text: 'I prawo Kirchhoffa: $\sum I_{\text{wpł}} = \sum I_{\text{wypł}}$ w węźle. II prawo Kirchhoffa: suma wzrostów i spadków potencjału wokół oczka wynosi zero ($\sum \mathcal{E}_i = \sum I_j R_j$). Dla źródła rozładowywanego $U = \mathcal{E} - I r_w$, a dla ładowanego $U = \mathcal{E} + I r_w$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/prawa-kirchhoffa-i-obwody-rozgalezione
    linkLabel: Wróć do praw Kirchhoffa
  - label: Siła Lorentza i spektrometr masowy
    text: 'W skrzyżowanych polach $\vec{E} \perp \vec{B}_1$ warunek prostoliniowego przelotu daje $q E = q v B_1 \implies v = \frac{E}{B_1}$. W jednorodnym polu $\vec{B}_2 \perp \vec{v}$ cząstka porusza się po okręgu o promieniu $R = \frac{m v}{|q| B_2}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sila-lorentza-i-tor-czastki-w-polu-magnetycznym
    linkLabel: Wróć do siły Lorentza i spektrometru
  - label: Indukcja Faradaya i transformator
    text: 'W pręcie o długości $l$ poruszającym się prostopadle do $\vec{B}$ z prędkością $v$ indukuje się $|\mathcal{E}| = B l v$, co wywołuje prąd $I = \frac{Blv}{R}$ i siłę hamującą $F_{\text{ham}} = BIl = \frac{B^2 l^2 v}{R}$. Idealny transformator spełnia $\frac{U_2}{U_1} = \frac{N_2}{N_1} = \frac{I_1}{I_2}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/strumien-magnetyczny-indukcja-faradaya-i-regula-lenza
    linkLabel: Wróć do prawa Faradaya i pręta na szynach
```

## Dwa zadania wzorcowe rozwiązane krok po kroku

Zacznijmy od dwóch absolutnych klasyków maturalnych, które łączą mechanikę klasy I z elektrostatyką oraz indukcją elektromagnetyczną.

```recap
title: Narzędzie z klasy I – równowaga wektorów sił i II zasada Newtona
prompt: Oba poniższe przykłady korzystają z rozkładania sił na składowe i z warunku równowagi ($a = 0$).
tabs:
  - label: Równowaga trzech sił na nici
    text: 'Gdy kulka na nici odchylonej o kąt $\alpha$ od pionu pozostaje w spoczynku pod działaniem siły poziomej $F_e$ i ciężaru $mg$, składowe naciągu $F_n$ spełniają $F_n\sin\alpha = F_e$ oraz $F_n\cos\alpha = mg$. Podzielenie równań stronami eliminuje naciąg: $\tan\alpha = \frac{F_e}{mg}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Wróć do rozkładu wektorów sił
  - label: Prędkość graniczna z II zasady Newtona
    text: 'Gdy siła hamująca rośnie wraz z prędkością ($F_{\text{ham}} \propto v$), wypadkowa siła $m g - F_{\text{ham}}(v)$ stopniowo maleje do zera. Przyspieszenie spada do $a = 0$ i ciało osiąga stałą prędkość graniczną $v_{\text{gr}}$, wyznaczoną z warunku równowagi $F_{\text{ham}}(v_{\text{gr}}) = m g$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Wróć do II zasady dynamiki Newtona
```

```derivation
prediction:
  question: 'Naciąg nici występuje w obu równaniach równowagi. Jak go usunąć jednym działaniem?'
  choices:
    - label: 'Odjąć równania'
      correct: false
      feedback: 'Współczynniki przy $F_n$ są różne. Po odjęciu zostanie $F_n(\sin\alpha-\cos\alpha)$. Użyj wspólnego czynnika w liczniku i mianowniku.'
    - label: 'Podzielić równania stronami'
      correct: true
      feedback: 'Dla kąta od pionu podziel $F_n\sin\alpha = \lvert q\rvert E$ przez $F_n\cos\alpha = mg$. Wtedy $\tan\alpha = \lvert q\rvert E/(mg)$ i można od razu wyznaczyć ładunek.'
title: 'Wzorzec 1 – Wahadło elektrostatyczne w kondensatorze płaskim i rozsuwanie okładek'
intro: 'Dane: między pionowymi, równoległymi okładkami kondensatora płaskiego (w powietrzu, $\varepsilon_r \approx 1$), odległymi od siebie o $d = 4{,}0\ \text{cm}$ i podłączonymi do źródła napięcia stałego $U = 800\ \text{V}$, wisi na lekkiej, nierozciągliwej nici izolacyjnej mała kulka o masie $m = 2{,}0\ \text{g}$ i ładunku $q = +1{,}0\ \mu\text{C}$ (długość nici jest dobrana tak, że wychylona kulka nie dotyka okładek). Przyjmujemy $g = 10\ \text{m/s}^2$, a pole między okładkami traktujemy jako jednorodne (pomijamy efekty brzegowe kondensatora oraz wpływ ładunku kulki na rozkład ładunków na okładkach). a) Wyprowadź wzór na $\tan\alpha$, gdzie $\alpha$ to kąt odchylenia nici od pionu w stanie równowagi, oblicz $\alpha$ oraz wartość siły naciągu nici $F_n$. b) Oblicz nowy kąt odchylenia nici, jeśli odległość między okładkami zwiększymy dwukrotnie (do $2d = 8{,}0\ \text{cm}$) w dwóch przypadkach: (i) przy kondensatorze cały czas podłączonym do źródła ($U = \text{const}$), (ii) po uprzednim odłączeniu kondensatora od źródła ($Q_{\text{kond}} = \text{const}$).'
idea: 'Zapisujemy warunki równowagi dla składowych poziomych i pionowych sił działających na kulkę, dzielimy je stronami, otrzymując $\tan\alpha = \frac{qU}{mgd}$. Następnie w części b) badamy, jak zmienia się natężenie pola $E$ w obu trybach pracy kondensatora.'
parts:
  - label: 'a) Wzór na tangens kąta odchylenia, wartość kąta i naciąg nici'
    task: '\tan\alpha = \frac{q U}{m g d}, \quad \alpha = \;?, \quad F_n = \;?'
    steps:
      - text: 'Na kulkę w stanie równowagi ($a = 0$) działają trzy siły: pionowy ciężar $m\vec{g}$ w dół, pozioma siła elektrostatyczna $\vec{F}_e$ o wartości $F_e = q E = q\frac{U}{d}$ oraz naciąg nici $\vec{F}_n$ tworzący kąt $\alpha$ z pionem. Zapisujemy równowagę w poziomie i w pionie:'
        eq: '\begin{cases} F_n \sin\alpha = q\,\frac{U}{d} \\ F_n \cos\alpha = m g \end{cases}'
        op: 'Dzielimy pierwsze równanie stronami przez drugie równanie'
        why: 'Nieznany naciąg nici $F_n > 0$ skraca się całkowicie, a $\frac{\sin\alpha}{\cos\alpha} = \tan\alpha$.'
      - eq: '\tan\alpha = \frac{q U}{m g d}'
        op: 'Przeliczamy dane na jednostki SI ($q = 1{,}0 \cdot 10^{-6}\ \text{C}$, $m = 2{,}0 \cdot 10^{-3}\ \text{kg}$, $d = 0{,}040\ \text{m}$), sprawdzamy wymiar i podstawiamy liczby'
        why: 'Kontrola jednostek: $\frac{\text{C}\cdot\text{V}}{\text{kg}\cdot(\text{m/s}^2)\cdot\text{m}} = \frac{\text{J}}{\text{N}\cdot\text{m}} = \frac{\text{J}}{\text{J}} = 1$ (wielkość bezwymiarowa!).'
      - eq: '\begin{gathered} \tan\alpha = \frac{1{,}0 \cdot 10^{-6}\ \text{C} \cdot 800\ \text{V}}{2{,}0 \cdot 10^{-3}\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 0{,}040\ \text{m}} \\ \tan\alpha = \frac{8{,}0 \cdot 10^{-4}\ \text{J}}{8{,}0 \cdot 10^{-4}\ \text{J}} = 1{,}00 \end{gathered}'
        op: 'Odczytujemy kąt $\alpha$ z $\tan\alpha = 1{,}00$ i obliczamy naciąg nici z równania pionowego $F_n = \frac{mg}{\cos\alpha}$'
        why: 'Dla kąta ostrego $\tan\alpha = 1{,}00$ odpowiada dokładnie $\alpha = 45^\circ$ ($\cos 45^\circ = \frac{\sqrt{2}}{2}$).'
      - eq: '\begin{gathered} \alpha = 45^\circ \\ F_n = \frac{m g}{\cos 45^\circ} = \frac{2{,}0 \cdot 10^{-3}\ \text{kg} \cdot 10\ \text{m/s}^2}{\sqrt{2}/2} = 0{,}020\sqrt{2}\ \text{N} \end{gathered}'
        op: 'Obliczamy przybliżenie dziesiętne ($\sqrt{2} \approx 1{,}414$) i wyrażamy naciąg w miliniutonach'
        why: 'Kontrola z twierdzenia Pitagorasa: $F_e = 0{,}020\ \text{N}$ i $mg = 0{,}020\ \text{N}$, więc $F_n = \sqrt{F_e^2 + (mg)^2} = 0{,}020\sqrt{2}\ \text{N} \approx 28\ \text{mN}$.'
    final: '\alpha = 45^\circ, \quad F_n \approx 0{,}028\ \text{N} = 28\ \text{mN}'
  - label: 'b) Dwukrotne rozsunięcie okładek przy stałym napięciu oraz przy stałym ładunku'
    task: '\alpha_1 = \;?, \quad \alpha_2 = \;?'
    steps:
      - text: 'W przypadku (i) kondensator pozostaje podłączony do źródła ($U = \text{const}$). Dwukrotne zwiększenie odstępu do $d'' = 2d$ zmniejsza dwukrotnie natężenie pola $E'' = \frac{U}{2d} = \frac{1}{2}E$:'
        eq: '\tan\alpha_1 = \frac{q E''}{m g} = \frac{1}{2}\tan\alpha = 0{,}50'
        op: 'Odczytujemy kąt $\alpha_1 = \arctan(0{,}50)$ i wyznaczamy natężenie pola $E''''$ dla odłączonego źródła ($Q_{\text{kond}} = \text{const}$)'
        why: 'W modelu kondensatora płaskiego bez efektów brzegowych natężenie pola wyrażone przez ładunek wynosi $E = \frac{Q_{\text{kond}}}{\varepsilon_0 S}$ i **nie zależy od odstępu okładek $d$**!'
      - eq: '\begin{gathered} \alpha_1 \approx 26{,}6^\circ \\ \text{Dla } Q_{\text{kond}} = \text{const}\text{: } E'''' = \frac{Q_{\text{kond}}}{\varepsilon_0 S} = E \implies \tan\alpha_2 = 1{,}00 \end{gathered}'
        op: 'Wyznaczamy kąt $\alpha_2$ z warunku $\tan\alpha_2 = 1{,}00$'
        why: 'Przy odłączonym źródle napięcie na okładkach rośnie dwukrotnie ($U'''' = 2U$), dokładnie kompensując dwukrotny wzrost $d$, więc $E = U/d$ i siła $qE$ pozostają bez zmian!'
    final: '\begin{gathered} \text{(i) } U = \text{const}\text{: } \alpha_1 \approx 26{,}6^\circ \\ \text{(ii) } Q_{\text{kond}} = \text{const}\text{: } \alpha_2 = 45^\circ\ (\text{bez zmian}) \end{gathered}'
result: 'Początkowo nić odchyla się o $\alpha = 45^\circ$ przy naciągu $28\ \text{mN}$. Po dwukrotnym rozsunięciu okładek przy podłączonym źródle kąt maleje do ok. $26{,}6^\circ$, natomiast przy odłączonym źródle kąt pozostaje dokładnie równy $45^\circ$!'
```

```derivation
title: 'Wzorzec 2 – Pręt spadający po pionowych szynach w polu magnetycznym: prędkość graniczna'
intro: 'Dane: dwie długie, równoległe, pionowe szyny przewodzące o pomijalnym oporze rozstawione na odległość $l = 0{,}50\ \text{m}$ połączono u góry opornikiem $R = 2{,}0\ \Omega$. Po szynach może zsuwać się pionowo w dół bez tarcia poziomy pręt metalowy o masie $m = 50\ \text{g}$ (opór pręta, opór powietrza oraz indukcyjność własną pętli pomijamy). Cały układ umieszczono w jednorodnym, poziomym polu magnetycznym o indukcji $B = 1{,}0\ \text{T}$, prostopadłym do płaszczyzny szyn (przyjmujemy $g = 10\ \text{m/s}^2$). a) Wyjaśnij, dlaczego pręt dąży do stałej prędkości granicznej $v_{\text{gr}}$, wyprowadź wzór symboliczny na $v_{\text{gr}}$ i oblicz jej wartość. b) Oblicz natężenie prądu $I_{\text{gr}}$ i moc cieplną $P_{\text{gr}}$ w ruchu ustalonym oraz porównaj ją z szybkością ubywania energii potencjalnej grawitacji pręta.'
idea: 'Zapisujemy II zasadę Newtona dla pręta z siłą ciężkości w dół i magnetyczną siłą hamującą $F_{\text{ham}} = \frac{B^2 l^2 v}{R}$ w górę. Przyrównanie przyspieszenia do zera daje wzór na prędkość graniczną $v_{\text{gr}} = \frac{mgR}{B^2 l^2}$, po czym sprawdzamy pełny bilans mocy.'
parts:
  - label: 'a) Wyprowadzenie wzoru na prędkość graniczną i obliczenie jej wartości'
    task: 'v_{\text{gr}} = \frac{m g R}{B^2 l^2}'
    steps:
      - text: 'Gdy pręt spada w dół z chwilową prędkością $v$, indukuje się w nim SEM $|\mathcal{E}| = B l v$, wymuszająca prąd $I = \frac{B l v}{R}$. Zgodnie z regułą Lenza siła elektrodynamiczna $\vec{F}_{\text{ham}}$ działa **pionowo w górę** (przeciwdziałając ruchowi), a jej wartość rośnie liniowo z prędkością:'
        eq: '\begin{gathered} F_{\text{ham}}(v) = B I l = B \cdot \frac{B l v}{R} \cdot l = \frac{B^2 l^2 v}{R} \\ m a = m g - \frac{B^2 l^2 v}{R} \end{gathered}'
        op: 'Nakładamy warunek ruchu ustalonego z prędkością graniczną ($a = 0$, czyli $F_{\text{ham}} = m g$)'
        why: 'Początkowo ($v = 0$) pręt przyspiesza z $a = g$. W miarę wzrostu $v$ rośnie siła hamująca $F_{\text{ham}}$, aż zrówna się z ciężarem $mg$ – od tej chwili $a = 0$ i prędkość pozostaje stała.'
      - eq: '\frac{B^2 l^2 v_{\text{gr}}}{R} = m g'
        op: 'Mnożymy obie strony przez $R$ i dzielimy przez $B^2 l^2$'
        why: 'Otrzymujemy szukany wzór symboliczny na prędkość graniczną pręta.'
      - eq: 'v_{\text{gr}} = \frac{m g R}{B^2 l^2}'
        op: 'Sprawdzamy wymiar wyniku w układzie SI i podstawiamy $m = 0{,}050\ \text{kg}$, $g = 10\ \text{m/s}^2$, $R = 2{,}0\ \Omega$, $B = 1{,}0\ \text{T}$, $l = 0{,}50\ \text{m}$'
        why: 'Kontrola jednostek: $\frac{\text{N}\cdot(\text{V/A})}{(\text{N}/(\text{A}\cdot\text{m}))^2\cdot\text{m}^2} = \frac{\text{V}\cdot\text{A}}{\text{N}} = \frac{\text{J/s}}{\text{N}} = \frac{\text{N}\cdot\text{m/s}}{\text{N}} = \text{m/s}$.'
      - eq: '\begin{gathered} v_{\text{gr}} = \frac{0{,}050\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 2{,}0\ \Omega}{(1{,}0\ \text{T})^2 \cdot (0{,}50\ \text{m})^2} \\ v_{\text{gr}} = \frac{1{,}0}{0{,}25}\ \text{m/s} \end{gathered}'
        op: 'Wykonujemy dzielenie'
        why: 'Zwróć uwagę na zależność fizyczną: dwukrotnie silniejsze pole $B$ zmniejszyłoby prędkość graniczną aż $4$ razy, a większy opór $R$ pozwala prętowi spadać szybciej (bo prąd hamujący jest słabszy).'
    final: 'v_{\text{gr}} = 4{,}0\ \text{m/s}'
  - label: 'b) Natężenie prądu i porównanie mocy w ruchu ustalonym'
    task: 'I_{\text{gr}} = \;?, \quad P_{\text{ciepl}} \text{ vs } P_{\text{graw}}'
    steps:
      - text: 'W ruchu ustalonym ($v = v_{\text{gr}} = 4{,}0\ \text{m/s}$) obliczamy natężenie prądu ze wzoru $I_{\text{gr}} = \frac{B l v_{\text{gr}}}{R}$:'
        eq: '\begin{gathered} I_{\text{gr}} = \frac{B l v_{\text{gr}}}{R} \\ = \frac{1{,}0\ \text{T} \cdot 0{,}50\ \text{m} \cdot 4{,}0\ \text{m/s}}{2{,}0\ \Omega} = 1{,}0\ \text{A} \end{gathered}'
        op: 'Podstawiamy dane do wzorów na moc cieplną $P_{\text{ciepl}} = I_{\text{gr}}^2 R$ oraz szybkość ubywania energii potencjalnej grawitacji $P_{\text{graw}} = m g v_{\text{gr}}$'
        why: 'Kontrola natężenia z równowagi sił $B I_{\text{gr}} l = m g$: $I_{\text{gr}} = \frac{0{,}50\ \text{N}}{1{,}0\ \text{T} \cdot 0{,}50\ \text{m}} = 1{,}0\ \text{A}$ – wynik identyczny!'
      - eq: '\begin{gathered} P_{\text{ciepl}} = (1{,}0\ \text{A})^2 \cdot 2{,}0\ \Omega \\ P_{\text{graw}} = 0{,}050\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 4{,}0\ \text{m/s} \end{gathered}'
        op: 'Wykonujemy mnożenie w obu wierszach i porównujemy otrzymane moce'
        why: 'W ruchu jednostajnym energia kinetyczna pręta już nie rośnie ($\Delta E_k = 0$), więc $100\%$ ubywającej energii potencjalnej grawitacji zamienia się bezpośrednio w ciepło Joule''a-Lenza w oporniku!'
    final: 'I_{\text{gr}} = 1{,}0\ \text{A}, \quad P_{\text{ciepl}} = P_{\text{graw}} = 2{,}0\ \text{W}'
result: 'Pręt osiąga stałą prędkość graniczną $v_{\text{gr}} = 4{,}0\ \text{m/s}$, w obwodzie płynie wówczas prąd $1{,}0\ \text{A}$, a ubywająca energia potencjalna grawitacji z mocą $2{,}0\ \text{W}$ w całości wydziela się jako ciepło w oporniku.'
```

```scene
experiment: 'Zwiększ odległość okładek przy podłączonym źródle, potem powtórz po odłączeniu. Kiedy zmieni się nachylenie nici?'
model: fizyka/wahadlo-elektryczne
title: 'Rozsuń płyty i przewidź położenie kulki'
caption: 'Dane z pierwszego przykładu. Zaczynamy od 4 cm i 800 V. Żółta strzałka to siła elektryczna, błękitna to ciężar, zielona to naciąg. Porównuj stany równowagi.'
height: 434
start: steps
controls:
  - { id: 'odstep', label: 'Odstęp płyt', type: 'slider', min: 4, max: 8, step: 0.5, unit: 'cm', value: 4 }
  - id: zrodlo
    type: choice
    label: 'Połączenie'
    value: 1
    options: [{ value: 1, label: 'stałe U' }, { value: 0, label: 'stałe Q' }]
steps:
  - title: 'Równe siły składowe'
    text: 'Siła elektryczna i ciężar mają po 0,020 N. Dlaczego nić tworzy z pionem kąt 45°?'
    state: { odstep: 4, zrodlo: 1 }
  - title: 'Stałe napięcie'
    text: 'Po podwojeniu odstępu pole jest dwa razy słabsze. Sprawdź, czy kąt również zmalał o połowę.'
    state: { odstep: 8, zrodlo: 1 }
  - title: 'Stały ładunek'
    text: 'Odłącz źródło przed rozsunięciem płyt. Przy pominięciu efektów brzegowych pole jest stałe, a rośnie napięcie.'
    state: { odstep: 8, zrodlo: 0 }
```

## Trzy wieloetapowe zadania maturalne do samodzielnej próby

Przed rozwiązaniem poniższych trzech zadań sprawdź jeszcze jedną krótką ściągę matematyczno-fizyczną: układy równań w obwodach i ruch po okręgu w polu magnetycznym.

```recap
title: Narzędzie do zadań 1–3 – układy równań i ruch po okręgu
prompt: Rozwiń kartę, jeśli podczas rozwiązywania zadań z obwodów lub spektrometru potrzebujesz wsparcia algebraicznego.
tabs:
  - label: Układy równań liniowych w obwodach
    text: 'W obwodzie dwuoczkowym najpierw z I prawa Kirchhoffa wyraź jeden prąd przez dwa pozostałe (np. $I_1 = I_2 + I_V$), a potem podstaw to wyrażenie do obu równań z II prawa Kirchhoffa. Zostanie prosty układ dwóch równań z dwiema niewiadomymi.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o układach równań
  - label: Ruch jednostajny po okręgu
    text: 'Gdy jedyną siłą działającą na cząstkę prostopadle do prędkości jest siła Lorentza, pełni ona rolę siły dośrodkowej: $\frac{m v^2}{R} = |q| v B \implies R = \frac{m v}{|q| B}$. Średnica półokręgu w spektrometrze masowym to $2R$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-po-okregu-jednostajny-i-niejednostajny
    linkLabel: Wróć do dynamiki ruchu po okręgu
```

Rozwiąż każde z trzech zadań na kartce (najpierw wzory na literach!), a dopiero potem porównaj z pełnym rozwiązaniem krok po kroku.

```reveal
title: 'Zadanie 1: Obwód z dwoma źródłami, zamykanym wyłącznikiem i rzeczywistym woltomierzem'
prompt: 'W obwodzie połączono trzy gałęzie między wspólnymi węzłami A i B: w gałęzi 1 (z wyłącznikiem $W$) znajduje się źródło o SEM $\mathcal{E}_1 = 15\ \text{V}$ i oporze wewnętrznym $r_1 = 0{,}50\ \Omega$ połączone szeregowo z opornikiem $R = 2{,}0\ \Omega$; w gałęzi 2 znajduje się drugie źródło o SEM $\mathcal{E}_2 = 6{,}0\ \text{V}$ i oporze wewnętrznym $r_2 = 2{,}0\ \Omega$ (bieguny dodatnie obu źródeł są skierowane do węzła A); w gałęzi 3 do węzłów A i B podłączono **rzeczywisty woltomierz** o oporze wewnętrznym $R_V = 10\ \Omega$. a) Oblicz wskazanie woltomierza $U_{V,\text{otw}}$, gdy wyłącznik $W$ jest otwarty. b) Zamknięto wyłącznik $W$. Stosując prawa Kirchhoffa, oblicz nowe wskazanie woltomierza $U_{V,\text{zam}}$ oraz natężenia i kierunki prądów $I_1$ i $I_2$ płynących przez oba źródła. Wskaż, które źródło jest wtedy ładowane.'
hint: 'Przy otwartym wyłączniku $W$ gałąź 1 jest odłączona, więc prąd płynie tylko w jednym oczku ($\mathcal{E}_2, r_2, R_V$). Po zamknięciu $W$ załóż, że prąd $I_1$ wypływa ze źródła $\mathcal{E}_1$ do węzła A i rozdziela się na $I_V$ (przez woltomierz) oraz $I_2$ (wpływający do bieguna $+$ źródła $\mathcal{E}_2$): $I_1 = I_2 + I_V$.'
idea: 'W podpunkcie a) stosujemy prawo Ohma dla jednego zamkniętego oczka z rzeczywistym woltomierzem. W podpunkcie b) zapisujemy I prawo Kirchhoffa dla węzła A oraz II prawo Kirchhoffa dla dwóch niezależnych oczek i rozwiązujemy układ równań.'
parts:
  - label: 'a) Wskazanie woltomierza przy otwartym wyłączniku'
    task: 'U_{V,\text{otw}} = I_{V,\text{otw}} R_V'
    steps:
      - text: 'Gdy wyłącznik $W$ jest otwarty, gałąź 1 nie przewodzi prądu. Źródło $\mathcal{E}_2$ zamyka się wyłącznie przez rzeczywisty woltomierz $R_V = 10\ \Omega$:'
        eq: '\begin{gathered} I_{V,\text{otw}} = \frac{\mathcal{E}_2}{r_2 + R_V} \\ I_{V,\text{otw}} = \frac{6{,}0\ \text{V}}{2{,}0\ \Omega + 10\ \Omega} = \frac{6{,}0\ \text{V}}{12\ \Omega} = 0{,}50\ \text{A} \end{gathered}'
        op: 'Obliczamy napięcie na zaciskach woltomierza $U_{V,\text{otw}} = I_{V,\text{otw}} R_V$'
        why: 'Rzeczywisty woltomierz ma skończony opór, więc pobiera prąd i wskazuje napięcie niższe niż SEM ogniwa ($\mathcal{E}_2 = 6{,}0\ \text{V}$).'
      - eq: 'U_{V,\text{otw}} = 0{,}50\ \text{A} \cdot 10\ \Omega'
        op: 'Wykonujemy mnożenie'
        why: 'Kontrola przez spadek wewnętrzny: $\mathcal{E}_2 - I_{V,\text{otw}} r_2 = 6{,}0\ \text{V} - 0{,}50\ \text{A} \cdot 2{,}0\ \Omega = 5{,}0\ \text{V}$.'
    final: 'U_{V,\text{otw}} = 5{,}0\ \text{V}'
  - label: 'b) Układ równań Kirchhoffa po zamknięciu wyłącznika'
    task: 'U_{V,\text{zam}} = \;?, \quad I_1 = \;?, \quad I_2 = \;?'
    steps:
      - text: 'Oznaczmy łączny opór gałęzi 1 jako $R_1 = r_1 + R = 0{,}50\ \Omega + 2{,}0\ \Omega = 2{,}5\ \Omega$. Przyjmujemy zwroty: $I_1$ wpływa do węzła A (z bieguna $+$ źródła $\mathcal{E}_1$), a $I_V$ (przez woltomierz) oraz $I_2$ (do bieguna $+$ źródła $\mathcal{E}_2$) wypływają z węzła A. Zapisujemy I prawo Kirchhoffa dla węzła A i II prawo Kirchhoffa dla dwóch oczek (oczko lewe: gałąź 1 i woltomierz; oczko prawe: woltomierz i gałąź 2):'
        eq: '\begin{cases} I_1 = I_2 + I_V \\ \mathcal{E}_1 - I_1 R_1 - I_V R_V = 0 \\ I_V R_V - \mathcal{E}_2 - I_2 r_2 = 0 \end{cases}'
        op: 'Z drugiego równania wyznaczamy $I_1$, a z trzeciego $I_2$ jako funkcje napięcia na woltomierzu $U_V = I_V R_V$'
        why: 'Wyrażenie obu prądów przez jedną wspólną niewiadomą $U_V$ błyskawicznie redukuje cały układ trzech równań do jednego równania liniowego!'
      - eq: '\begin{gathered} I_1 = \frac{\mathcal{E}_1 - U_V}{R_1}, \qquad I_2 = \frac{U_V - \mathcal{E}_2}{r_2}, \qquad I_V = \frac{U_V}{R_V} \end{gathered}'
        op: 'Podstawiamy te trzy wyrażenia do I prawa Kirchhoffa ($I_1 = I_2 + I_V$) i wstawiamy wartości liczbowe'
        why: 'Znak dodatni w $I_2 = \frac{U_V - \mathcal{E}_2}{r_2}$ potwierdzi (jeśli wyjdzie $> 0$), że prąd rzeczywiście wpływa do bieguna dodatniego źródła $\mathcal{E}_2$.'
      - eq: '\begin{gathered} \frac{15\ \text{V} - U_V}{2{,}5\ \Omega} = \frac{U_V - 6{,}0\ \text{V}}{2{,}0\ \Omega} + \frac{U_V}{10\ \Omega} \\ 6{,}0\ \text{A} - 0{,}40\,\frac{U_V}{\Omega} = 0{,}50\,\frac{U_V}{\Omega} - 3{,}0\ \text{A} + 0{,}10\,\frac{U_V}{\Omega} \end{gathered}'
        op: 'Przenosimy wyrazy z $U_V$ na prawą stronę, a wyrazy wolne na lewą stronę'
        why: 'Suma współczynników przy $U_V$ wynosi $0{,}40 + 0{,}50 + 0{,}10 = 1{,}00\ \Omega^{-1}$!'
      - eq: '\begin{gathered} 6{,}0\ \text{A} + 3{,}0\ \text{A} = (0{,}40 + 0{,}50 + 0{,}10)\,\frac{U_V}{\Omega} \\ 9{,}0\ \text{A} = 1{,}00\,\frac{U_V}{\Omega} \implies U_{V,\text{zam}} = 9{,}0\ \text{V} \end{gathered}'
        op: 'Podstawiamy $U_{V,\text{zam}} = 9{,}0\ \text{V}$ do wzorów na $I_1$, $I_2$ i $I_V$'
        why: 'Sprawdzimy od razu wszystkie znaki i zgodność z I prawem Kirchhoffa.'
      - eq: '\begin{gathered} I_1 = \frac{15\ \text{V} - 9{,}0\ \text{V}}{2{,}5\ \Omega} = 2{,}4\ \text{A} \\ I_2 = \frac{9{,}0\ \text{V} - 6{,}0\ \text{V}}{2{,}0\ \Omega} = 1{,}5\ \text{A} \\ I_V = \frac{9{,}0\ \text{V}}{10\ \Omega} = 0{,}90\ \text{A} \end{gathered}'
        op: 'Weryfikujemy bilans w węźle A ($1{,}5\ \text{A} + 0{,}90\ \text{A} = 2{,}4\ \text{A}$) i interpretujemy znak $I_2$'
        why: 'Dodatnia wartość $I_2 = +1{,}5\ \text{A}$ oznacza, że prąd płynie od bieguna $+$ do $-$ wewnątrz źródła $\mathcal{E}_2$, czyli źródło $\mathcal{E}_2$ jest **ładowane** ($U_V = \mathcal{E}_2 + I_2 r_2 = 9{,}0\ \text{V} > \mathcal{E}_2$!).'
    final: '\begin{gathered} U_{V,\text{zam}} = 9{,}0\ \text{V} \\ I_1 = 2{,}4\ \text{A}\ (\text{rozładowywane}), \quad I_2 = 1{,}5\ \text{A}\ (\text{ładowane}) \end{gathered}'
result: 'Przy otwartym wyłączniku woltomierz wskazuje $5{,}0\ \text{V}$ (poniżej $\mathcal{E}_2 = 6{,}0\ \text{V}$). Po zamknięciu wyłącznika wskazanie rośnie do $9{,}0\ \text{V}$: prąd $I_1 = 2{,}4\ \text{A}$ wypływa z bieguna dodatniego źródła $\mathcal{E}_1$ do węzła A (rozładowywanie), przez woltomierz od A do B płynie $0{,}90\ \text{A}$, a prąd $I_2 = 1{,}5\ \text{A}$ wpływa z węzła A do bieguna dodatniego źródła $\mathcal{E}_2$ (źródło $\mathcal{E}_2$ jest ładowane).'
```

```reveal
title: 'Zadanie 2: Selektor prędkości i spektrometr masowy rozdzielający izotopy węgla'
prompt: 'Wiązka jednokrotnie zjonizowanych izotopów węgla $^{12}\text{C}^+$ i $^{14}\text{C}^+$ (ładunek każdego jonu wynosi $q = +e = 1{,}602 \cdot 10^{-19}\ \text{C}$, a ich masy to odpowiednio $m_1 = 12\ \text{u}$ i $m_2 = 14\ \text{u}$, gdzie $1\ \text{u} = 1{,}66 \cdot 10^{-27}\ \text{kg}$) wpada do **selektora prędkości** o wzajemnie prostopadłych jednorodnych polach $\vec{E} \perp \vec{B}_1$. Okładki kondensatora selektora są oddalone o $d = 2{,}0\ \text{cm}$ i podłączone do napięcia $U = 400\ \text{V}$, a indukcja magnetyczna w selektorze wynosi $B_1 = 0{,}10\ \text{T}$. a) Oblicz wartość natężenia pola elektrycznego $E$ oraz wartość prędkości $v$ jonów przechodzących przez selektor bez odchylenia (uzasadnij, dlaczego ta prędkość jest identyczna dla obu izotopów). b) Po opuszczeniu selektora jony wpadają prostopadle do komory spektrometru masowego z jednorodnym polem $B_2 = 0{,}50\ \text{T}$ i po zatoczeniu półokręgów uderzają w płaski detektor. Oblicz promienie torów $R_1$ i $R_2$ oraz odległość $\Delta x$ między śladami obu izotopów na detektorze.'
hint: 'W selektorze siła elektrostatyczna $qE$ równoważy siłę Lorentza $q v B_1$, skąd $v = \frac{E}{B_1}$ (ładunek $q$ i masa $m$ nie występują we wzorze!). W spektrometrze jony zataczają **półokręgi**, więc trafiają w detektor w odległości równej średnicy $2R$ od szczeliny wejściowej – szukana odległość między śladami to $\Delta x = 2(R_2 - R_1)$!'
idea: 'Wyznaczamy wspólną prędkość przelotu $v = \frac{U}{d B_1}$ z równowagi sił w selektorze, a następnie obliczamy promienie okręgów z warunku siły dośrodkowej $R = \frac{m v}{e B_2}$ oraz odległość między śladami jako podwojoną różnicę promieni.'
parts:
  - label: 'a) Natężenie pola elektrycznego i prędkość przelotu w selektorze'
    task: 'E = \frac{U}{d}, \quad v = \frac{E}{B_1}'
    steps:
      - text: 'Obliczamy wartość jednorodnego pola elektrycznego między okładkami selektora ($d = 2{,}0\ \text{cm} = 0{,}020\ \text{m}$):'
        eq: 'E = \frac{U}{d} = \frac{400\ \text{V}}{0{,}020\ \text{m}} = 2{,}0 \cdot 10^4\ \text{V/m}'
        op: 'Zapisujemy warunek prostoliniowego przelotu (równowaga przeciwnie skierowanych sił elektrostatycznej i Lorentza)'
        why: 'Jeśli siły $q E$ i $q v B_1$ mają przeciwne zwroty i równe wartości, wypadkowa siła wynosi zero i jon leci prosto przez szczelinę wyjściową.'
      - eq: 'q E = q v B_1 \implies v = \frac{E}{B_1}'
        op: 'Sprawdzamy jednostki i podstawiamy $E = 2{,}0 \cdot 10^4\ \text{V/m}$ oraz $B_1 = 0{,}10\ \text{T}$'
        why: 'Zauważ, że ładunek $q$ skraca się, a masa $m$ w ogóle nie pojawia się w równaniu – dlatego oba izotopy opuszczają selektor z dokładnie taką samą prędkością! Jednostki: $\frac{\text{V/m}}{\text{T}} = \frac{\text{N/C}}{\text{N/(A}\cdot\text{m)}} = \frac{\text{A}\cdot\text{m}}{\text{A}\cdot\text{s}} = \text{m/s}$.'
      - eq: 'v = \frac{2{,}0 \cdot 10^4\ \text{V/m}}{0{,}10\ \text{T}}'
        op: 'Wykonujemy dzielenie'
        why: 'Otrzymujemy prędkość jonów wpadających do komory spektrometru.'
    final: 'E = 2{,}0 \cdot 10^4\ \text{V/m}, \quad v = 2{,}0 \cdot 10^5\ \text{m/s}'
  - label: 'b) Promienie torów obu izotopów i odległość śladów na detektorze'
    task: 'R = \frac{m v}{e B_2}, \quad \Delta x = 2(R_2 - R_1)'
    steps:
      - text: 'W jednorodnym polu $\vec{B}_2 \perp \vec{v}$ siła Lorentza pełni rolę siły dośrodkowej, więc promień toru jonu o masie $m$ i ładunku $e$ spełnia zależność:'
        eq: '\frac{m v^2}{R} = e v B_2 \implies R = \frac{m v}{e B_2}'
        op: 'Obliczamy najpierw wygodny czynnik pomocniczy $R_{\text{1u}} = \frac{1\ \text{u} \cdot v}{e B_2}$ (promień przypadający na jedną jednostkę masy atomowej)'
        why: 'Ponieważ $R \propto m$, policzenie promienia dla $1\ \text{u}$ pozwala natychmiast otrzymać $R_1 = 12\,R_{\text{1u}}$, $R_2 = 14\,R_{\text{1u}}$ i $\Delta x = 2(14 - 12)\,R_{\text{1u}} = 4\,R_{\text{1u}}$ bez powtarzania dzielenia!'
      - eq: '\begin{gathered} R_{\text{1u}} = \frac{1{,}66 \cdot 10^{-27}\ \text{kg} \cdot 2{,}0 \cdot 10^5\ \text{m/s}}{1{,}602 \cdot 10^{-19}\ \text{C} \cdot 0{,}50\ \text{T}} \\ R_{\text{1u}} = \frac{3{,}32 \cdot 10^{-22}}{8{,}01 \cdot 10^{-20}}\ \text{m} \approx 4{,}145 \cdot 10^{-3}\ \text{m} \end{gathered}'
        op: 'Mnożymy $R_{\text{1u}}$ przez $12$, przez $14$ oraz przez $4$, aby wyznaczyć $R_1$, $R_2$ i $\Delta x = 2(R_2 - R_1)$ w metrach'
        why: 'Kontrola jednostek: $\frac{\text{kg}\cdot\text{m/s}}{\text{A}\cdot\text{s}\cdot\text{kg}/(\text{A}\cdot\text{s}^2)} = \text{m}$. Pamiętamy o czynniku $2$ w $\Delta x$, bo na detektorze mierzymy różnicę **średnic** półokręgów!'
      - eq: '\begin{gathered} R_1 = 12 \cdot 4{,}145 \cdot 10^{-3}\ \text{m} \approx 4{,}974 \cdot 10^{-2}\ \text{m} \\ R_2 = 14 \cdot 4{,}145 \cdot 10^{-3}\ \text{m} \approx 5{,}803 \cdot 10^{-2}\ \text{m} \\ \Delta x = 2(R_2 - R_1) = 4 \cdot 4{,}145 \cdot 10^{-3}\ \text{m} \approx 1{,}658 \cdot 10^{-2}\ \text{m} \end{gathered}'
        op: 'Przeliczamy metry na centymetry i zaokrąglamy wyniki do trzech cyfr znaczących'
        why: 'Odległość $1{,}66\ \text{cm}$ jest wystarczająco duża, aby detektor wyraźnie rozdzielił oba izotopy węgla (podstawa datowania radiowęglowego metodą AMS!).'
    final: 'R_1 \approx 4{,}97\ \text{cm}, \quad R_2 \approx 5{,}80\ \text{cm}, \quad \Delta x \approx 1{,}66\ \text{cm}'
result: 'Jony obu izotopów opuszczają selektor z jednakową prędkością $2{,}0 \cdot 10^5\ \text{m/s}$, zataczają półokręgi o promieniach $4{,}97\ \text{cm}$ ($^{12}\text{C}^+$) i $5{,}80\ \text{cm}$ ($^{14}\text{C}^+$) i zostawiają na detektorze dwa wyraźne ślady odległe o $1{,}66\ \text{cm}$.'
```

```reveal
title: 'Zadanie 3: System przesyłu energii z dwoma transformatorami i linią oporową'
prompt: 'Mała elektrownia wodna generuje napięcie przemienne o wartości skutecznej $U_0 = 2{,}0\ \text{kV}$ i wysyła moc $P_0 = 400\ \text{kW}$ (zakładamy obciążenie czysto oporowe w całym układzie). Na wyjściu elektrowni idealny transformator podwyższający o stosunku liczby zwojów $\frac{N_2}{N_1} = 20$ zasila linię przesyłową o całkowitym oporze przewodów $R_{\text{linii}} = 10\ \Omega$. Na drugim końcu linii idealny transformator obniżający zmniejsza napięcie do sieciowego $U_{\text{odb}} = 230\ \text{V}$. Oblicz: a) napięcie skuteczne $U_{\text{linii}}$ na początku linii, natężenie prądu w linii $I_{\text{linii}}$, spadek napięcia na oporze linii $\Delta U_{\text{linii}}$ oraz moc strat cieplnych $P_{\text{str}}$, b) napięcie skuteczne $U_p$ docierające do uzwojenia pierwotnego transformatora obniżającego, moc użyteczną $P_{\text{odb}}$ dostarczoną odbiorcom oraz łączne natężenie prądu $I_{\text{odb}}$ po stronie odbiorców.'
hint: 'W części a) pamiętaj, że $U_{\text{linii}} = U_0\frac{N_2}{N_1}$, prąd w linii to $I_{\text{linii}} = \frac{P_0}{U_{\text{linii}}}$, a spadek napięcia w samych przewodach linii wynosi $\Delta U_{\text{linii}} = I_{\text{linii}} R_{\text{linii}}$. W części b) do drugiego transformatora dociera napięcie pomniejszone o spadek w linii: $U_p = U_{\text{linii}} - \Delta U_{\text{linii}}$.'
idea: 'Śledzimy przepływ mocy od elektrowni przez pierwszy transformator, linię oporową i drugi transformator aż do odbiorców, kontrolując spójność bilansu napięć i mocy na każdym etapie.'
parts:
  - label: 'a) Napięcie, prąd, spadek napięcia i straty mocy w linii przesyłowej'
    task: 'U_{\text{linii}} = \;?, \quad I_{\text{linii}} = \;?, \quad \Delta U_{\text{linii}} = \;?, \quad P_{\text{str}} = \;?'
    steps:
      - text: 'Idealny transformator podwyższający zwiększa napięcie $20$-krotnie, zachowując moc $P_0 = 400\ \text{kW} = 4{,}0 \cdot 10^5\ \text{W}$:'
        eq: '\begin{gathered} U_{\text{linii}} = U_0\,\frac{N_2}{N_1} = 2{,}0\ \text{kV} \cdot 20 = 40\ \text{kV} = 4{,}0 \cdot 10^4\ \text{V} \\ I_{\text{linii}} = \frac{P_0}{U_{\text{linii}}} = \frac{4{,}0 \cdot 10^5\ \text{W}}{4{,}0 \cdot 10^4\ \text{V}} = 10\ \text{A} \end{gathered}'
        op: 'Obliczamy spadek napięcia w przewodach linii $\Delta U_{\text{linii}} = I_{\text{linii}} R_{\text{linii}}$'
        why: 'Przewody linii są włączone szeregowo z uzwojeniem pierwotnym drugiego transformatora, więc prąd $10\ \text{A}$ wywołuje na nich spadek napięcia.'
      - eq: '\Delta U_{\text{linii}} = 10\ \text{A} \cdot 10\ \Omega = 100\ \text{V}'
        op: 'Obliczamy moc strat cieplnych $P_{\text{str}} = I_{\text{linii}}^2 R_{\text{linii}} = (10\ \text{A})^2 \cdot 10\ \Omega$'
        why: 'Straty wynoszą $1000\ \text{W} = 1{,}0\ \text{kW}$, czyli zaledwie $\frac{1{,}0\ \text{kW}}{400\ \text{kW}} = 0{,}25\%$ przesyłanej mocy!'
    final: '\begin{gathered} U_{\text{linii}} = 40\ \text{kV}, \quad I_{\text{linii}} = 10\ \text{A} \\ \Delta U_{\text{linii}} = 100\ \text{V}, \quad P_{\text{str}} = 1{,}0\ \text{kW} \end{gathered}'
  - label: 'b) Napięcie na końcu linii, moc dostarczona i prąd po stronie odbiorców'
    task: 'U_p = U_{\text{linii}} - \Delta U_{\text{linii}}, \quad P_{\text{odb}} = P_0 - P_{\text{str}}, \quad I_{\text{odb}} = \;?'
    steps:
      - text: 'Napięcie docierające do uzwojenia pierwotnego transformatora obniżającego jest mniejsze od $U_{\text{linii}}$ o spadek $\Delta U_{\text{linii}}$, a moc docierająca jest mniejsza od $P_0$ o straty $P_{\text{str}}$:'
        eq: '\begin{gathered} U_p = 40\,000\ \text{V} - 100\ \text{V} = 39\,900\ \text{V} = 39{,}9\ \text{kV} \\ P_{\text{odb}} = 400\ \text{kW} - 1{,}0\ \text{kW} = 399\ \text{kW} \end{gathered}'
        op: 'Kontrolujemy spójność ($U_p \cdot I_{\text{linii}} = 39{,}9\ \text{kV} \cdot 10\ \text{A} = 399\ \text{kW}$) i obliczamy łączny prąd odbiorców przy $U_{\text{odb}} = 230\ \text{V}$'
        why: 'Idealny transformator obniżający przekazuje całą docierającą moc $399\ \text{kW}$ na stronę niskiego napięcia $230\ \text{V}$.'
      - eq: '\begin{gathered} I_{\text{odb}} = \frac{P_{\text{odb}}}{U_{\text{odb}}} \\ = \frac{399\,000\ \text{W}}{230\ \text{V}} \approx 1734{,}8\ \text{A} \end{gathered}'
        op: 'Wyrażamy natężenie prądu po stronie odbiorców w kiloamperach i zaokrąglamy do trzech cyfr znaczących'
        why: 'Zauważ, jak ogromny prąd ($1{,}7348\ \text{kA} \approx 1{,}73\ \text{kA}$) musiałby płynąć przez linię przesyłową bez transformatorów – wywołałby on straty $I^2 R$ większe niż sama moc elektrowni!'
    final: 'U_p = 39{,}9\ \text{kV}, \quad P_{\text{odb}} = 399\ \text{kW}, \quad I_{\text{odb}} \approx 1{,}73\ \text{kA}'
result: 'W linii pod napięciem $40\ \text{kV}$ płynie prąd zaledwie $10\ \text{A}$, powodujący spadek $100\ \text{V}$ i straty $1{,}0\ \text{kW}$ ($0{,}25\%$). Do odbiorców dociera moc $399\ \text{kW}$ przy łącznym prądzie ok. $1{,}73\ \text{kA}$ pod napięciem $230\ \text{V}$.'
```

## Sprawdź się

```quiz
title: 'Quiz: Warsztat zadań przekrojowych z elektromagnetyzmu'
questions:
  - question: 'Naładowana kulka wisi na nici między pionowymi okładkami naładowanego i **odłączonego od źródła** kondensatora płaskiego (nić odchyla się o kąt $\alpha$). Jak zmieni się kąt odchylenia nici $\alpha$, gdy okładki kondensatora rozsuniemy dwukrotnie (pomijając efekty brzegowe)?'
    options:
      - text: 'Nie zmieni się, ponieważ przy stałym ładunku $Q$ natężenie pola $E = \frac{Q}{\varepsilon_0 S}$ nie zależy od odstępu okładek $d$.'
        correct: true
      - text: 'Zmaleje, ponieważ $E = \frac{U}{d}$ maleje dwukrotnie przy dwukrotnym wzroście $d$.'
        feedback: 'To zdanie zakładałoby $U = \text{const}$ (podłączone źródło)! Przy odłączonym źródle $U$ rośnie dwukrotnie wraz z $d$, więc iloraz $\frac{U}{d}$ pozostaje stały.'
      - text: 'Wzrośnie, ponieważ wzrośnie energia zgromadzona w kondensatorze.'
        feedback: 'Energia kondensatora rzeczywiście rośnie dwukrotnie (bo pole obejmuje dwukrotnie większą objętość), ale gęstość energii i natężenie pola $E$ nie ulegają zmianie!'
      - text: 'Spadnie do zera, ponieważ po odłączeniu baterii pole znika.'
        feedback: 'Odłączenie baterii nie rozładowuje kondensatora – ładunek zostaje uwięziony na okładkach.'
    explanation: 'Dla kondensatora odłączonego od źródła ładunek $Q$ jest stały, więc natężenie jednorodnego pola $E = \frac{Q}{\varepsilon_0 S}$ nie zależy od odległości $d$. Siła $qE$ i kąt $\alpha$ pozostają niezmienione.'
  - question: 'Pręt o masie $m$ zsuwa się bez tarcia po pionowych szynach w jednorodnym polu $\vec{B}$, zamkniętych u góry opornikiem $R$, osiągając prędkość graniczną $v_{\text{gr}} = \frac{m g R}{B^2 l^2}$. Jak zmieni się prędkość graniczna, jeśli zastąpimy opornik $R$ opornikiem o oporze $2R$ oraz jednocześnie podwoimy indukcję pola magnetycznego (do $2B$)?'
    options:
      - text: 'Nie zmieni się.'
        feedback: 'Zwróć uwagę na potęgę w mianowniku: $R$ stoi w pierwszej potędze, natomiast $B$ stoi w **kwadracie**!'
      - text: 'Wzrośnie $2$ razy.'
        feedback: 'Wzrost $B$ w mianowniku dominuje nad wzrostem $R$ w liczniku.'
      - text: 'Zmaleje $2$ razy (do $\frac{1}{2}v_{\text{gr}}$).'
        correct: true
      - text: 'Zmaleje $4$ razy (do $\frac{1}{4}v_{\text{gr}}$).'
        feedback: 'Zmaleje $4$ razy przy samym podwojeniu $B$, ale jednoczesne podwojenie $R$ w liczniku częściowo to kompensuje: $\frac{2}{2^2} = \frac{1}{2}$.'
    explanation: 'Ze wzoru $v_{\text{gr}} = \frac{m g R}{B^2 l^2}$ mamy $\frac{v_{\text{gr}}''}{v_{\text{gr}}} = \frac{2R / (2B)^2}{R / B^2} = \frac{2}{4} = \frac{1}{2}$. Prędkość graniczna zmaleje dwukrotnie.'
  - question: 'Do akumulatora o SEM $\mathcal{E} = 12\ \text{V}$ i oporze wewnętrznym $r_w = 0{,}50\ \Omega$ podłączono prostownik ładujący go prądem o natężeniu $I = 4{,}0\ \text{A}$. Jakie napięcie $U$ wskaże idealny woltomierz podłączony do zacisków tego akumulatora podczas ładowania?'
    options:
      - text: '$10\ \text{V}$'
        feedback: 'Wzór $U = \mathcal{E} - I r_w = 10\ \text{V}$ obowiązuje podczas **rozładowywania** akumulatora (gdy prąd wypływa z bieguna $+$), a tutaj akumulator jest ładowany!'
      - text: '$12\ \text{V}$'
        feedback: '$12\ \text{V}$ to napięcie przy otwartym obwodzie ($I = 0$). Podczas ładowania napięcie zewnętrzne musi pokonać zarówno SEM, jak i opór wewnętrzny $r_w$.'
      - text: '$2{,}0\ \text{V}$'
        feedback: '$I r_w = 2{,}0\ \text{V}$ to wyłącznie spadek napięcia na samym oporze wewnętrznym, który dodaje się do SEM.'
      - text: '$14\ \text{V}$'
        correct: true
    explanation: 'Podczas ładowania prąd wpływa do bieguna dodatniego akumulatora, więc napięcie na jego zaciskach przewyższa SEM: $U = \mathcal{E} + I r_w = 12\ \text{V} + 4{,}0\ \text{A} \cdot 0{,}50\ \Omega = 14\ \text{V}$.'
  - question: 'Przez selektor prędkości ze skrzyżowanymi polami $\vec{E} \perp \vec{B}_1$ przelatują bez odchylenia protony ($m_p, +e$) oraz cząstki $\alpha$ (przyjmując $m_\alpha \approx 4m_p$, ładunek $+2e$), a następnie wpadają prostopadle do tej samej komory spektrometru masowego z polem $\vec{B}_2$. Jaki jest stosunek promienia toru cząstki $\alpha$ do promienia toru protonu ($\frac{R_\alpha}{R_p}$)?'
    options:
      - text: '$4$'
        feedback: 'Uwzględniono $4$-krotnie większą masę cząstki $\alpha$, ale zapomniano, że jej ładunek jest jednocześnie $2$-krotnie większy ($+2e$ zamiast $+e$)!'
      - text: '$2$'
        correct: true
      - text: '$1$'
        feedback: 'Promień toru przy tej samej prędkości $v = E/B_1$ jest proporcjonalny do stosunku masy do ładunku $\frac{m}{|q|}$, a dla cząstki $\alpha$ ten stosunek jest $2\times$ większy niż dla protonu.'
      - text: '$\sqrt{2}$'
        feedback: 'Stosunek $\sqrt{2}$ pojawiłby się przy przyspieszaniu obu cząstek jednakowym napięciem $U$ (bo wtedy $v \propto \sqrt{q/m}$), natomiast po selektorze prędkości obie cząstki mają identyczną prędkość $v$!'
    explanation: 'Po selektorze prędkości obie cząstki mają tę samą prędkość $v = \frac{E}{B_1}$. W spektrometrze $R = \frac{mv}{|q|B_2} \propto \frac{m}{|q|}$, zatem $\frac{R_\alpha}{R_p} = \frac{4m_p / (2e)}{m_p / e} = 2$.'
  - question: 'Idealny transformator podwyższający o przekładni $N_2 / N_1 = 10$ zasila linię przesyłową o oporze $R_{\text{linii}}$ (przy obciążeniu czysto oporowym). Jeżeli przy tej samej mocy elektrowni $P_0$ spadek napięcia w samej linii wynosił $\Delta U$ przy przekładni $10$, to jaki będzie spadek napięcia $\Delta U''$ w tej samej linii po zastąpieniu transformatora modelem o przekładni $N_2'' / N_1 = 20$?'
    options:
      - text: '$\Delta U'' = \frac{1}{2}\Delta U$'
        correct: true
      - text: '$\Delta U'' = \frac{1}{4}\Delta U$'
        feedback: 'Czterokrotnie maleją **straty mocy** $P_{\text{str}} = I^2 R_{\text{linii}}$, natomiast sam spadek napięcia $\Delta U = I R_{\text{linii}}$ jest liniowo proporcjonalny do prądu $I$!'
      - text: '$\Delta U'' = 2\Delta U$'
        feedback: 'Dwukrotnie rośnie napięcie na początku linii, przez co prąd w linii maleje $2\times$, a więc spadek napięcia $I R_{\text{linii}}$ również maleje $2\times$.'
      - text: '$\Delta U'' = \Delta U$'
        feedback: 'Spadek napięcia w linii zależy od prądu w linii, który maleje wraz ze wzrostem napięcia przesyłu.'
    explanation: 'Podwojenie przekładni podwaja napięcie przesyłu, co zmniejsza natężenie prądu w linii $2$ razy ($I'' = \frac{1}{2}I$). Zatem spadek napięcia na stałym oporze przewodów $\Delta U'' = I'' R_{\text{linii}}$ również maleje $2$ razy.'
```

```callout
kind: podsumowanie
title: Podsumowanie warsztatu maturalnego
text: |
  - W zadaniach łączących **mechanikę z elektrostatyką** (wahadło w kondensatorze) zawsze rozpisuj równowagę składowych sił osobno w poziomie i w pionie, a przed analizą przesuwania okładek sprawdzaj, czy układ ma stałe napięcie ($U = \text{const}$), czy stały ładunek ($Q = \text{const}$).
  - W zadaniach z **prętem spadającym między szynami w polu magnetycznym** pręt dąży do stałej prędkości granicznej $v_{\text{gr}} = \frac{m g R}{B^2 l^2}$, przy której siła hamująca równoważy ciężar, a $100\%$ ubywającej energii potencjalnej zamienia się w ciepło w oporniku.
  - W **obwodach z wieloma źródłami** znak prądu z układu równań Kirchhoffa rozstrzyga, czy ogniwo oddaje energię ($U = \mathcal{E} - I r_w$), czy jest ładowane przez silniejsze źródło ($U = \mathcal{E} + I r_w$).
  - W **selektorze prędkości** przelatują cząstki o jednakowej prędkości $v = \frac{E}{B_1}$ (niezależnie od $m$ i $q$), a w **spektrometrze masowym** odległość między śladami po przebyciu półokręgów wynosi $\Delta x = 2(R_2 - R_1)$.
  - W pełnym **torze przesyłowym z transformatorami** należy odróżniać napięcie początkowe linii $U_{\text{linii}}$ od spadku napięcia w przewodach $\Delta U_{\text{linii}} = I_{\text{linii}} R_{\text{linii}}$ – do stacji odbiorczej dociera napięcie $U_p = U_{\text{linii}} - \Delta U_{\text{linii}}$.
```
