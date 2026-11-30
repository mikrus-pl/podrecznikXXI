---
title: "Prawo Coulomba kontra grawitacja: dwie wielkie siły przyrody"
requirements: ["X.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego siła elektryczna jest o 36 rzędów wielkości silniejsza od grawitacji, a mimo to w skali planet i galaktyk rządzi grawitacja,
  - zastosujesz prawo Coulomba do obliczania siły oddziaływania dwóch ładunków punktowych z użyciem przedrostków (μC, nC, cm),
  - określisz, jak zmienia się siła elektrostatyczna przy zmianie wartości ładunków oraz odległości między nimi,
  - porównasz prawo Coulomba i prawo powszechnego ciążenia pod względem podobieństw oraz kluczowych różnic.
keywords: [prawo Coulomba, stała elektrostatyczna, ładunek punktowy, prawo odwrotnych kwadratów, prawo powszechnego ciążenia, przenikalność elektryczna, ekranowanie ładunków]
---

## Plastikowy grzebień pokonuje całą planetę Ziemię

Zbliż naelektryzowany plastikowy grzebień do leżącego na biurku skrawka papieru. Papier odrywa się od blatu i skacze w górę, prosto do grzebienia. Zatrzymaj się na sekundę i pomyśl, co właśnie zaszło.

W dół ciągnie ten skrawek **cała planeta Ziemia** – kula skał i żelaza o niewyobrażalnej masie $6 \cdot 10^{24}\text{ kg}$! A w górę ciągnie go garstka nadmiarowych elektronów na kawałku lekkiego plastiku, których łączna masa stanowi mniej niż jedną bilionową grama. I ten plastikowy grzebień bez wysiłku wygrywa z całą planetą!

To codzienne zjawisko zdradza oszałamiającą tajemnicę przyrody: **oddziaływanie elektrostatyczne jest niewyobrażalnie silniejsze od grawitacji**. Ale skoro tak jest, to natychmiast pojawia się genialne pytanie: dlaczego Księżyc krąży wokół Ziemi za sprawą słabiutkiej grawitacji, a nie gigantycznej siły elektrycznej?

## Prawo Coulomba – jak policzyć siłę między ładunkami?

Zanim poznasz wynik Coulomba, powtórz jego pomiar w scenie: przesuwaj mały ładunek i czytaj, jak siła zależy od odległości.

```scene
model: fizyka/pole-ladunku
title: 'Pomiar Coulomba: siła a odległość'
caption: 'Złap mały ładunek i przesuwaj go po stole. Odległość jest liczona w kratkach stołu, a siła w jednostkach umownych: 1 to siła w odległości jednej kratki. Wartości obu ładunków są w scenie stałe; strzałka pokazuje siłę działającą na mały ładunek.'
height: 480
controls:
  - id: zrodlo
    label: Duży ładunek
    type: choice
    value: plus
    options:
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - { id: pole, label: Siła w innych miejscach, type: toggle, value: false }
steps:
  - title: Dwa ładunki punktowe
    text: 'Duży ładunek $q_1$ stoi na środku stołu, mały dodatni ładunek $q_2$ leży obok. Nic ich nie łączy, a jednak na $q_2$ działa siła – żółta strzałka. Dwa plusy się odpychają, więc strzałka wskazuje **od** $q_1$, wzdłuż prostej łączącej oba ładunki.'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, probniki: false, linie: false, przestrzen: false }
  - title: 'Pomiar 1: odległość 1'
    text: 'Przeciągnij mały ładunek jak najbliżej dużego, aż etykieta pokaże **odległość 1,0**. Odczytaj siłę: **1,00**. To nasz punkt odniesienia, tak jak pierwszy pomiar na wadze skręceń.'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, probniki: false, linie: false, przestrzen: false }
  - title: 'Pomiar 2: dwa razy dalej'
    text: 'Odsuń mały ładunek na **odległość 2,0**. Gdyby siła malała jak $\frac{1}{r}$, etykieta pokazałaby 0,50. Co pokazuje naprawdę? Porównaj z $\frac{1}{2^2}$.'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, probniki: false, linie: false, przestrzen: false }
  - title: 'Pomiar 3: trzy razy dalej'
    text: 'Teraz **odległość 3,0**. Odczyt to około 0,11, czyli $\frac{1}{3^2} = \frac{1}{9}$ siły początkowej. Trzy pomiary układają się w jedną regułę: siła jest odwrotnie proporcjonalna do **kwadratu** odległości, $F \propto \frac{1}{r^2}$.'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, probniki: false, linie: false, przestrzen: false }
  - title: Skąd kwadrat?
    text: 'Strzałki pokazują teraz siłę, jaka zadziałałaby na mały ładunek w wielu miejscach – także nad stołem. Wpływ ładunku rozchodzi się we wszystkie strony jednakowo. Dwa razy dalej ten sam wpływ rozkłada się na sferze o polu $4\pi (2r)^2$, czyli cztery razy większym – na każdy jej kawałek przypada cztery razy mniej. Obróć model.'
    camera: [0, 5.4, 8.4]
    target: [0, 0.5, 0]
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: false, linie: false, przestrzen: true }
  - title: Zmieniamy znak ładunku
    text: 'Duży ładunek jest teraz ujemny. Postaw mały ładunek znów w odległości 1,0, potem 2,0: liczby są **te same**, odwrócił się tylko zwrot strzałki – ładunki się przyciągają. Dlatego we wzorze stoi $\lvert q_1 \cdot q_2 \rvert$: wzór daje wartość siły, a o zwrocie decydują znaki.'
    state: { zrodlo: minus, drugi: brak, probnik: true, pole: false, probniki: false, linie: false, przestrzen: false }
parts:
  - id: zrodlo
    name: 'Ładunek q₁'
    text: 'Pierwszy z dwóch ładunków punktowych. Dodatni jest różowy, ujemny – niebieski. Na niego też działa siła: o tej samej wartości co na mały ładunek i o przeciwnym zwrocie (III zasada dynamiki) – scena jej nie rysuje.'
  - id: probnik
    name: 'Ładunek q₂'
    text: 'Mały ładunek dodatni, który możesz przeciągać. Etykieta przy nim podaje odległość od $q_1$ i wartość siły.'
  - id: sila
    name: Siła elektrostatyczna
    text: 'Żółta strzałka leży zawsze na prostej łączącej ładunki (siła centralna). Jej wartość maleje z kwadratem odległości: 2 razy dalej – 4 razy mniejsza, 3 razy dalej – 9 razy mniejsza.'
  - id: pole
    name: Siła w innych miejscach
    text: 'Strzałki pokazują zwrot i (w złagodzonej skali) wartość siły, jaka zadziałałaby na mały ładunek w danym miejscu. Do dokładnych porównań służą liczby w etykiecie, nie długości strzałek.'
```

W 1785 roku francuski fizyk i inżynier **Charles-Augustin de Coulomb** zmierzył dokładnie siłę między dwiema małymi naelektryzowanymi kulkami za pomocą niezwykle czułej wagi skręceń (ang. *torsion balance*). Odkrył dwa proste, a zarazem głębokie fakty:

1. Siła jest wprost proporcjonalna do iloczynu wartości obu ładunków ($\lvert q_1 \rvert$ oraz $\lvert q_2 \rvert$). Jeśli podwoisz jeden ładunek, siła rośnie dwukrotnie; jeśli podwoisz oba – rośnie czterokrotnie.
2. Siła jest **odwrotnie proporcjonalna do kwadratu odległości** $r$ między ładunkami ($\propto \frac{1}{r^2}$). Jeśli rozsuniesz ładunki $2$ razy dalej, siła zmaleje $2^2 = 4$ razy; jeśli $3$ razy dalej – zmaleje aż $3^2 = 9$ razy!

Dlaczego właśnie przez kwadrat odległości ($r^2$), a nie po prostu przez $r$? Pomyśl geometrycznie: wpływ ładunku rozchodzi się równomiernie we wszystkich kierunkach w trójwymiarowej przestrzeni, podobnie jak światło żarówki. Gdy oddalisz się od źródła $2$ razy dalej, ta sama „porcja” wpływu musi się rozłożyć na powierzchni sfery o promieniu $2r$, a pole powierzchni sfery ($S = 4\pi r^2$) jest aż $4$ razy większe. Na każdy centymetr kwadratowy przypada więc $4$ razy słabsze działanie!

```callout
kind: definicja
title: 'Prawo Coulomba (Coulomb''s law)'
text: 'Wartość siły oddziaływania elektrostatycznego między dwoma spoczywającymi **ładunkami punktowymi** (lub kulami o symetrycznym rozkładzie ładunku) w próżni (i z bardzo dobrym przybliżeniem w powietrzu) jest wprost proporcjonalna do iloczynu wartości bezwzględnych obu ładunków i odwrotnie proporcjonalna do kwadratu odległości między nimi.'
```

Wzór prawa Coulomba zapisujemy jako:

$$
F = k \cdot \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}
$$

Rozłóżmy każdą literę na czynniki pierwsze, korzystając z angielskich i łacińskich korzeni symboli:

| symbol | nazwa po polsku | po angielsku (źródło symbolu) | jednostka SI |
|---|---|---|---|
| $F$ | wartość siły elektrostatycznej | *electrostatic force* (*Force*) | niuton ($\text{N}$) |
| $q_1, q_2$ | ładunki elektryczne ciał | *electric charges* (*quantity*) | kulomb ($\text{C}$) |
| $r$ | odległość między środkami ładunków | *distance / radius* (*Radius*) | metr ($\text{m}$) |
| $k$ | stała elektrostatyczna (stała Coulomba) | *Coulomb's constant* | $\frac{\text{N} \cdot \text{m}^2}{\text{C}^2}$ |

Wartość stałej $k$ w próżni (i praktycznie w powietrzu) wynosi:

$$
k \approx 8{,}99 \cdot 10^9\text{ }\frac{\text{N} \cdot \text{m}^2}{\text{C}^2}
$$

W obliczeniach szkolnych stosujemy wygodne zaokrąglenie $k \approx 9 \cdot 10^9\text{ }\frac{\text{N} \cdot \text{m}^2}{\text{C}^2}$.

Co oznacza ta astronomicznie wielka liczba $9 \cdot 10^9$? Że gdyby udało się umieścić dwa gigantyczne ładunki po $+1\text{ C}$ w odległości $1\text{ m}$ od siebie, odpychałyby się siłą aż $9$ miliardów niutonów – mniej więcej tyle, ile waży milion samochodów osobowych!

### Kierunek, zwrot i III zasada dynamiki Newtona

Prawo Coulomba daje **wartość** siły (dlatego we wzorze stoją kreski wartości bezwzględnej $\lvert q_1 \cdot q_2 \rvert$ – siła jako długość wektora jest dodatnia). O **zwrocie** decydują znaki ładunków:

- ładunki **różnoimienne** ($+$ i $-$) **przyciągają się** (ang. *attract*),
- ładunki **jednoimienne** ($+$ i $+$ albo $-$ i $-$) **odpychają się** (ang. *repel*).

Siły działają zawsze wzdłuż prostej łączącej oba ładunki (jest to **siła centralna**, ang. *central force*). Co niezwykle ważne, zgodnie z **III zasadą dynamiki Newtona**, oba ciała działają na siebie siłami o **dokładnie takich samych wartościach** i przeciwnych zwrotach:

$$
F_{12} = F_{21}
$$

```callout
kind: uwaga
title: 'Pułapka intuicji: czy większy ładunek ciągnie mocniej?'
text: 'Wyobraź sobie ładunek $q_1 = +100\text{ }\mu\text{C}$ oraz malutki ładunek $q_2 = +1\text{ }\mu\text{C}$. Który działa na drugi większą siłą? **Żaden – siły są dokładnie równe!** We wzorze $F = k\frac{\lvert q_1 q_2 \rvert}{r^2}$ oba ładunki występują symetrycznie w iloczynie. Mały ładunek po prostu mocniej przyspieszy, jeśli ma mniejszą masę ($a = F/m$), ale sama siła działająca na każdą z kulek ma identyczną wartość.'
```

### A co, jeśli zanurzymy ładunki w wodzie albo oleju?

W przeciwieństwie do grawitacji, **siła elektrostatyczna zależy od ośrodka**, w którym znajdują się ładunki! Jeśli zamiast powietrza umieścisz dwa ładunki w cieczy będącej dielektrykiem (np. w wodzie), jej spolaryzowane cząsteczki ustawią się wokół obu ładunków i częściowo je **osłonią (zekranują)**. Siła maleje wtedy $\varepsilon_r$ razy (gdzie $\varepsilon_r$ to względna przenikalność elektryczna ośrodka, ang. *relative permittivity*).

Dla wody $\varepsilon_r \approx 81$! Oznacza to, że woda osłabia przyciąganie między jonami aż $81$ razy. Właśnie dlatego kryształ soli kuchennej ($\text{Na}^+\text{Cl}^-$), niezwykle twardy w powietrzu, z taką łatwością rozpada się na swobodne jony i rozpuszcza w szklance wody!

## Głębokie „dlaczego?”: pojedynek tytanów (10³⁶ do 1!)

Sprawdźmy teraz rachunkiem, ile razy siła odpychania elektrostatycznego między dwoma protonami przewyższa ich wzajemne przyciąganie grawitacyjne:

```derivation
title: 'Pojedynek sił – siła elektrostatyczna kontra grawitacja dla dwóch protonów'
intro: 'Obliczmy stosunek siły odpychania elektrostatycznego $F_e$ do siły przyciągania grawitacyjnego $F_g$ dla dwóch protonów oddalonych o dowolną odległość $r$.'
steps:
  - label: 'Krok 1 – Zapisanie obu sił dla pary protonów'
    text: 'Każdy proton ma ładunek elementarny $e$ oraz masę $m_p$.'
    eq: 'F_e = k \cdot \frac{e^2}{r^2}, \qquad F_g = G \cdot \frac{m_p^2}{r^2}'
    op: 'Dzielimy stronami siłę elektrostatyczną $F_e$ przez siłę grawitacyjną $F_g$'
    why: 'Obie siły maleją jak $\frac{1}{r^2}$, więc przy dzieleniu kwadrat odległości całkowicie się skróci – ich stosunek w ogóle nie zależy od odległości $r$!'
  - label: 'Krok 2 – Skrócenie kwadratu odległości $r^2$'
    eq: '\frac{F_e}{F_g} = \frac{k \cdot e^2}{G \cdot m_p^2}'
    op: 'Obliczamy osobno licznik $k \cdot e^2$'
    why: 'Podstawiamy stałą Coulomba $k \approx 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$ oraz ładunek elementarny $e \approx 1{,}6 \cdot 10^{-19}\text{ C}$ (*elementary charge*).'
  - label: 'Krok 3 – Wartość licznika (część elektrostatyczna)'
    eq: 'k \cdot e^2 \approx 9 \cdot 10^9 \cdot (1{,}6 \cdot 10^{-19})^2\text{ N}\cdot\text{m}^2'
    op: 'Wykonujemy potęgowanie i mnożenie'
    why: 'Jednostki $\text{C}^2$ się skracają, a wykładnik wynosi $9 + 2 \cdot (-19) = -29$, co po przesunięciu przecinka daje $2{,}30 \cdot 10^{-28}$.'
  - eq: 'k \cdot e^2 \approx 2{,}30 \cdot 10^{-28}\text{ N}\cdot\text{m}^2'
    op: 'Obliczamy mianownik $G \cdot m_p^2$'
    why: 'Podstawiamy stałą grawitacji $G \approx 6{,}67 \cdot 10^{-11}\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$ (*gravitational constant*) oraz masę protonu $m_p \approx 1{,}67 \cdot 10^{-27}\text{ kg}$ (*mass of proton*).'
  - label: 'Krok 4 – Wartość mianownika (część grawitacyjna)'
    eq: 'G \cdot m_p^2 \approx 6{,}67 \cdot 10^{-11} \cdot (1{,}67 \cdot 10^{-27})^2\text{ N}\cdot\text{m}^2'
    op: 'Wykonujemy potęgowanie i mnożenie'
    why: 'Jednostki $\text{kg}^2$ skracają się, a wykładnik wynosi $-11 + 2 \cdot (-27) = -65$, co po zapisaniu w notacji naukowej daje $1{,}86 \cdot 10^{-64}$.'
  - eq: 'G \cdot m_p^2 \approx 1{,}86 \cdot 10^{-64}\text{ N}\cdot\text{m}^2'
    op: 'Dzielimy licznik przez mianownik'
    why: 'Jednostki $\text{N}\cdot\text{m}^2$ skracają się do liczby bezwymiarowej, a odejmowanie wykładników daje $-28 - (-64) = 36$.'
  - label: 'Krok 5 – Stosunek obu sił'
    eq: '\frac{F_e}{F_g} = \frac{2{,}30 \cdot 10^{-28}}{1{,}86 \cdot 10^{-64}} \approx 1{,}24 \cdot 10^{36}'
result: 'Między dwoma protonami siła elektrostatyczna jest około **$1{,}24 \cdot 10^{36}$ razy** (ponad jeden sekstylion razy!) silniejsza od przyciągania grawitacyjnego, niezależnie od odległości $r$.'
```

Ponad **jeden sekstylion** ($10^{36}$ – jedynka z trzydziestoma sześcioma zerami!) razy silniejsza! Zatem **dlaczego na co dzień o orbitach planet, spadaniu jabłek i kształcie galaktyk decyduje grawitacja, a nie prawo Coulomba?**

Odpowiedź zaczyna się w pojedynczym atomie – zobacz ją, zanim przeczytasz wyjaśnienie.

```scene
model: fizyka/po-czym-poznac-ladunek
title: Dlaczego atom nie ciągnie elektrycznie?
caption: 'Przesuwaj cząstki po stole; żółte strzałki to siły elektryczne w jednostkach umownych. Sił grawitacji scena nie rysuje – między cząstkami są około $10^{36}$ razy mniejsze.'
height: 460
controls:
  - id: zrodlo
    label: Duży ładunek
    type: choice
    value: plus
    options:
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - { id: atom, label: Złóż atom, type: toggle, value: false }
steps:
  - title: Proton i elektron osobno
    text: 'Proton ($+e$) i elektron ($-e$) leżą w tej samej odległości od dużego ładunku dodatniego. Prawo Coulomba daje obu siłę o **tej samej wartości**, bo $\lvert q \rvert$ jest u nich jednakowe. Różni się tylko zwrot: jednoimienne się odpychają, różnoimienne przyciągają.'
    state: { pokaz: 2, zrodlo: plus, atom: false, nazwy: znaki }
  - title: Neutron
    text: 'Dokładamy neutron. Jego ładunek to zero, więc $F = k \frac{\lvert Q \cdot 0 \rvert}{r^2} = 0$ – strzałki nie ma. Neutron ma jednak masę, więc grawitacja na niego działa. Tyle że jest tak słaba, że jej strzałki nie dałoby się tu narysować.'
    state: { pokaz: 3, zrodlo: plus, atom: false, nazwy: znaki }
  - title: Składamy atom
    text: 'Elektron otacza proton chmurą. Odpychanie protonu i przyciąganie elektronu mają równe wartości i przeciwne zwroty, więc etykieta pokazuje **siłę razem 0**. Potężna siła elektryczna nie zniknęła – dwie jej składowe dokładnie się znoszą.'
    state: { pokaz: 3, zrodlo: plus, atom: true, nazwy: znaki }
  - title: Zmień znak dużego ładunku
    text: 'Teraz duży ładunek jest ujemny. Obie składowe odwróciły zwroty, a ich suma to nadal zero. Obojętny atom nie jest elektrycznie ani przyciągany, ani odpychany przez żaden ładunek – niezależnie od jego znaku.'
    state: { pokaz: 3, zrodlo: minus, atom: true, nazwy: znaki }
  - title: Od atomu do planety
    text: 'Ziemia i Księżyc to ogromne zbiory takich obojętnych atomów, więc siły elektryczne między nimi znoszą się prawie do zera. Z masą jest inaczej: proton, neutron i elektron mają masy **tego samego znaku**. Każda cząstka dokłada swoje przyciąganie i nic się nie znosi.'
    state: { pokaz: 3, zrodlo: plus, atom: true, nazwy: znaki }
parts:
  - id: zrodlo
    name: Duży ładunek
    text: 'Naelektryzowane ciało, które działa na cząstki siłą Coulomba. Jego znak zmienisz pod sceną.'
  - id: proton
    name: Proton
    text: 'Ładunek $+e$, masa $m_p \approx 1{,}67 \cdot 10^{-27}\text{ kg}$. Dwa protony odpychają się elektrycznie około $10^{36}$ razy mocniej, niż przyciągają grawitacyjnie.'
  - id: elektron
    name: Elektron
    text: 'Ładunek $-e$, czyli tej samej wartości co u protonu. W tej samej odległości od dużego ładunku dostaje siłę o tej samej wartości i przeciwnym zwrocie.'
  - id: neutron
    name: Neutron
    text: 'Ładunek zero – prawo Coulomba daje dla niego siłę równą zeru. Ma masę, więc oddziałuje grawitacyjnie.'
  - id: sila
    name: Siła elektryczna
    text: 'Żółta strzałka pokazuje zwrot i wartość siły Coulomba działającej na cząstkę. Rośnie, gdy cząstka zbliża się do dużego ładunku.'
  - id: atom
    name: Obojętny atom
    text: 'Proton i elektron razem: $(+e) + (-e) = 0$. Siły elektryczne działające na obie cząstki znoszą się, dlatego duże ciała zbudowane z atomów praktycznie nie oddziałują elektrycznie.'
```

```steps
title: 'Dlaczego słabiutka grawitacja wygrywa w skali kosmicznej?'
steps:
  - title: 'Ładunki mają DWA znaki i wzajemnie się znoszą'
    text: 'W każdym gramie materii kryją się biliony bilionów dodatnich protonów i niemal dokładnie tyle samo ujemnych elektronów. Gdy spojrzysz na Ziemię albo Księżyc z daleka, przyciąganie protonów i odpychanie elektronów znoszą się niemal idealnie do zera. Nazywamy to **kompensacją (wzajemnym znoszeniem się) ładunków**.'
  - title: 'Gdyby pojawiła się nadwyżka ładunku, przyroda natychmiast ją usuwa'
    text: 'Ponieważ siła elektryczna jest tak potężna, jakakolwiek większa nadwyżka ładunku jednego znaku natychmiast przyciąga z otoczenia ładunki przeciwnego znaku (np. jony z przestrzeni lub atmosfery) i ciało znów staje się obojętne.'
  - title: 'Masa ma tylko JEDEN znak i zawsze się sumuje'
    text: 'W przyrodzie nie istnieje „ujemna masa”, która odpychałaby grawitacyjnie. Każdy kolejny kilogram skały dołożony do planety wyłącznie wzmacnia jej przyciąganie. Grawitacji nie da się zekranować żadną osłoną – dlatego w skali wielkich, elektrycznie obojętnych ciał niebieskich grawitacja nie ma żadnej konkurencji.'
done: 'W mikroświecie atomów i chemii rządzi elektrostatyka; w makroświecie planet i gwiazd rządzi grawitacja.'
```

## Wielkie porównanie: prawo Coulomba kontra prawo grawitacji

Zestawmy oba fundamentalne prawa w jednej przejrzystej tabeli.

| cecha porównania | prawo Coulomba (*Coulomb's law*) | prawo powszechnego ciążenia (*law of universal gravitation*) |
|---|---|---|
| wzór | $F_e = k \frac{\lvert q_1 q_2 \rvert}{r^2}$ | $F_g = G \frac{m_1 m_2}{r^2}$ |
| źródło oddziaływania | ładunki elektryczne $q_1, q_2$ (dwa znaki: $+$ i $-$) | masy $m_1, m_2$ (tylko jeden znak: dodatni) |
| zależność od odległości | odwrotnie proporcjonalna do $r^2$ (prawo $1/r^2$) | odwrotnie proporcjonalna do $r^2$ (prawo $1/r^2$) |
| charakter siły | centralna, **przyciąganie lub odpychanie** | centralna, **wyłącznie przyciąganie** |
| zależność od ośrodka | **tak** – dielektryk osłabia siłę $\varepsilon_r$ razy | **nie** – grawitacji nie można zekranować materią |
| stała w układzie SI | $k \approx 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$ (olbrzymia) | $G \approx 6{,}67 \cdot 10^{-11}\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$ (bardzo mała) |
| gdzie dominuje | atomy, wiązania chemiczne, tarcie, biologia komórki | ruch planet, gwiazd, galaktyk i pływów oceanicznych |

## Przedrostki w zadaniach z elektrostatyki

Zanim przejdziesz do obliczeń, miej pod ręką cztery najczęściej spotykane przedrostki (pamiętaj: do wzoru Coulomba zawsze wstawiaj kulomby $\text{C}$ i metry $\text{m}$!):

| przedrostek | nazwa | przelicznik na jednostkę SI | przykład |
|---|---|---|---|
| $\text{m}$ | mili (*milli*) | $10^{-3}$ | $1\text{ mC} = 10^{-3}\text{ C}$ |
| $\mu$ | mikro (*micro*) | $10^{-6}$ | $2\text{ }\mu\text{C} = 2 \cdot 10^{-6}\text{ C}$ |
| $\text{n}$ | nano (*nano*) | $10^{-9}$ | $5\text{ nC} = 5 \cdot 10^{-9}\text{ C}$ |
| $\text{c}$ | centy (*centi*) | $10^{-2}$ | $30\text{ cm} = 0{,}3\text{ m}$ (czyli $3 \cdot 10^{-1}\text{ m}$) |

## Przykłady rozwiązane krok po kroku

### Przykład 1. Obliczanie siły z przedrostkami μC i cm

```derivation
title: 'Przykład 1 – Obliczanie siły z przedrostkami μC i cm'
intro: 'Dwa małe ładunki punktowe $q_1 = +2\text{ }\mu\text{C}$ oraz $q_2 = -3\text{ }\mu\text{C}$ umieszczono w powietrzu w odległości $r = 30\text{ cm}$ od siebie. Oblicz wartość siły elektrostatycznej działającej między nimi i określ, czy ładunki się przyciągają, czy odpychają.'
steps:
  - label: 'Krok 1 – Przeliczenie danych na jednostki SI'
    text: 'Zapisujemy ładunki w kulombach ($\lvert q_1 \rvert = 2 \cdot 10^{-6}\text{ C}$, $\lvert q_2 \rvert = 3 \cdot 10^{-6}\text{ C}$), a odległość $r = 30\text{ cm}$ ($0{,}3\text{ m}$) podnosimy do kwadratu.'
    eq: 'r^2 = (0{,}3\text{ m})^2 = 9 \cdot 10^{-2}\text{ m}^2'
    op: 'Zapisujemy wzór prawa Coulomba'
    why: 'Wartość siły elektrostatycznej $F$ (*force*) wyznaczamy z wartości bezwzględnych ładunków ($q$ – *quantity*); ich znaki posłużą osobno do ustalenia, czy siła przyciąga, czy odpycha.'
  - label: 'Krok 2 – Podstawienie danych do wzoru'
    eq: 'F = k \cdot \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}'
    op: 'Wstawiamy wartości liczbowe wraz z jednostkami'
    why: 'Zapis $r^2 = 9 \cdot 10^{-2}\text{ m}^2$ pozwala natychmiast skrócić dziewiątkę ze stałej $k = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$.'
  - eq: 'F = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot \frac{2 \cdot 10^{-6}\text{ C} \cdot 3 \cdot 10^{-6}\text{ C}}{9 \cdot 10^{-2}\text{ m}^2}'
    op: 'Skracamy $9$ oraz łączymy potęgi dziesiątki w liczniku ($9 - 6 - 6 = -3$)'
    why: 'Jednostki $\text{m}^2$ i $\text{C}^2$ się skracają (zostają niutony $\text{N}$), a iloczyn $2 \cdot 3$ daje $6$.'
  - label: 'Krok 3 – Uproszczenie wykładników i wynik'
    eq: 'F = \frac{6 \cdot 10^{-3}}{10^{-2}}\text{ N}'
    op: 'Odejmujemy wykładniki potęg ($-3 - (-2) = -1$)'
    why: 'Dzielenie przez $10^{-2}$ odpowiada mnożeniu przez $10^2$ – uważaj na podwójny znak minus!'
  - eq: 'F = 6 \cdot 10^{-1}\text{ N} = 0{,}6\text{ N}'
    note: 'Ładunki mają przeciwne znaki ($+$ i $-$), więc wzajemnie się **przyciągają**.'
result: 'Ładunki **przyciągają się** siłami o wartości $F = 0{,}6\text{ N}$ każda.'
```

### Przykład 2. Wyznaczanie odległości między ładunkami

```derivation
title: 'Przykład 2 – Wyznaczanie odległości między ładunkami'
intro: 'Dwa ładunki $q_1 = +4\text{ nC}$ oraz $q_2 = +9\text{ nC}$ umieszczone w powietrzu odpychają się siłą $F = 9 \cdot 10^{-5}\text{ N}$. W jakiej odległości od siebie się znajdują?'
steps:
  - label: 'Krok 1 – Zapisanie danych i przekształcenie wzoru'
    text: 'Przeliczamy ładunki na kulomby: $q_1 = 4 \cdot 10^{-9}\text{ C}$ oraz $q_2 = 9 \cdot 10^{-9}\text{ C}$. Wychodzimy ze wzoru prawa Coulomba.'
    eq: 'F = k \cdot \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}'
    op: 'Mnożymy obie strony przez $r^2$ i dzielimy przez $F$'
    why: 'Szukana odległość $r$ (*radius*) stoi w mianowniku w drugiej potędze, więc najpierw wygodnie wyznaczamy $r^2$, a pierwiastek wyciągniemy na końcu.'
  - eq: 'r^2 = \frac{k \cdot \lvert q_1 \cdot q_2 \rvert}{F}'
    op: 'Podstawiamy dane liczbowe z jednostkami SI'
    why: 'Wszystkie wielkości są w układzie SI ($\text{C}$, $\text{N}$), dzięki czemu wynik wyjdzie w metrach kwadratowych ($\text{m}^2$).'
  - label: 'Krok 2 – Obliczenie $r^2$'
    eq: 'r^2 = \frac{9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot 4 \cdot 10^{-9}\text{ C} \cdot 9 \cdot 10^{-9}\text{ C}}{9 \cdot 10^{-5}\text{ N}}'
    op: 'Skracamy $9$ oraz łączymy potęgi w liczniku ($9 - 9 - 9 = -9$)'
    why: 'Jedna dziewiątka skraca się z mianownikiem, zostaje $4 \cdot 9 = 36$, a jednostki $\text{N}$ i $\text{C}^2$ się znoszą.'
  - eq: 'r^2 = \frac{36 \cdot 10^{-9}}{10^{-5}}\text{ m}^2'
    op: 'Odejmujemy wykładniki potęg ($-9 - (-5) = -4$)'
    why: 'Otrzymujemy parzysty wykładnik $-4$ oraz pełny kwadrat $36 = 6^2$, co ułatwi pierwiastkowanie.'
  - eq: 'r^2 = 36 \cdot 10^{-4}\text{ m}^2'
    op: 'Wyciągamy pierwiastek kwadratowy z obu stron'
    why: 'Odległość $r$ jest dodatnia; pierwiastkując potęgę $10^{-4}$, dzielimy wykładnik na pół ($\sqrt{10^{-4}} = 10^{-2}$).'
  - label: 'Krok 3 – Wyznaczenie odległości $r$'
    eq: 'r = \sqrt{36 \cdot 10^{-4}\text{ m}^2} = 6 \cdot 10^{-2}\text{ m}'
    note: 'W centymetrach to dokładnie $6\text{ cm}$.'
result: 'Ładunki znajdują się w odległości $r = 6\text{ cm}$ ($0{,}06\text{ m}$) od siebie.'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Siła odpychania w powietrzu'
prompt: 'Dwie niewielkie naelektryzowane kulki o ładunkach $q_1 = +5\text{ }\mu\text{C}$ i $q_2 = +8\text{ }\mu\text{C}$ znajdują się w powietrzu w odległości $r = 20\text{ cm}$. Oblicz wartość siły elektrostatycznej między nimi i określ charakter oddziaływania.'
hint: 'Zamień $20\text{ cm}$ na $0{,}2\text{ m}$ i podnieś do kwadratu: $r^2 = 0{,}04\text{ m}^2$ (czyli $4 \cdot 10^{-2}\text{ m}^2$). Nie zapomnij o zamianie $\mu\text{C}$ na $10^{-6}\text{ C}$.'
steps:
  - label: 'Krok 1 – Przeliczenie danych na jednostki SI'
    text: 'Zapisujemy ładunki jako $q_1 = 5 \cdot 10^{-6}\text{ C}$ i $q_2 = 8 \cdot 10^{-6}\text{ C}$, a odległość $r = 20\text{ cm}$ ($0{,}2\text{ m}$) podnosimy do kwadratu.'
    eq: 'r^2 = (0{,}2\text{ m})^2 = 4 \cdot 10^{-2}\text{ m}^2'
    op: 'Podstawiamy dane do prawa Coulomba $F = k \cdot \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}$'
    why: 'Użycie kulombów, metrów i stałej $k = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$ gwarantuje otrzymanie siły $F$ (*force*) bezpośrednio w niutonach ($\text{N}$).'
  - label: 'Krok 2 – Podstawienie i uproszczenie ułamka'
    eq: 'F = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot \frac{5 \cdot 10^{-6}\text{ C} \cdot 8 \cdot 10^{-6}\text{ C}}{4 \cdot 10^{-2}\text{ m}^2}'
    op: 'Mnożymy licznik ($5 \cdot 8 = 40$, $10^{-6} \cdot 10^{-6} = 10^{-12}$)'
    why: 'Wyodrębnienie czynnika $40$ w liczniku pozwoli błyskawicznie skrócić go z czwórką w mianowniku.'
  - eq: 'F = 9 \cdot 10^9 \cdot \frac{40 \cdot 10^{-12}}{4 \cdot 10^{-2}}\text{ N}'
    op: 'Dzielimy $40$ przez $4$ oraz odejmujemy wykładniki ($-12 - (-2) = -10$)'
    why: 'Otrzymujemy $10 \cdot 10^{-10} = 10^{-9}$, co idealnie zniesie się z $10^9$ w stałej elektrostatycznej $k$!'
  - label: 'Krok 3 – Wynik i charakter oddziaływania'
    eq: 'F = 9 \cdot 10^9 \cdot 10^{-9}\text{ N} = 9\text{ N}'
    note: 'Ponieważ oba ładunki są dodatnie (jednoimienne), kulki wzajemnie się **odpychają**.'
result: 'Kulki **odpychają się** siłą elektrostatyczną o wartości $F = 9\text{ N}$.'
```

```reveal
title: 'Zadanie 2: Jak zmieni się siła bez podstawiania stałej k?'
prompt: 'Dwa ładunki punktowe w pewnej odległości odpychają się siłą $F_1 = 16\text{ N}$. Następnie odległość między nimi zwiększono dwukrotnie, pierwszy ładunek zwiększono trzykrotnie, a drugi zmniejszono o połowę. Ile wynosi nowa siła $F_2$?'
hint: 'Nie musisz znać pierwotnych wartości $q_1$, $q_2$ ani $r$! Zapisz iloraz czynników: w liczniku iloczyn zmian ładunków, w mianowniku kwadrat zmiany odległości.'
steps:
  - label: 'Krok 1 – Zapisanie ilorazu czynników zmiany'
    text: 'Z prawa Coulomba $F \propto \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}$: pierwszy ładunek mnożymy przez $3$, drugi przez $\frac{1}{2}$, a odległość przez $2$.'
    eq: 'F_2 = F_1 \cdot \frac{3 \cdot \frac{1}{2}}{2^2}'
    op: 'Upraszczamy ułamek w czynniku skali'
    why: 'Dwukrotne oddalenie zmniejsza siłę aż $2^2 = 4$ razy (prawo odwrotnych kwadratów), a iloczyn ładunków zmienia się w stosunku $3 \cdot \frac{1}{2} = \frac{3}{2}$, więc $\frac{3/2}{4} = \frac{3}{8}$.'
  - label: 'Krok 2 – Podstawienie początkowej siły $F_1 = 16\text{ N}$'
    eq: 'F_2 = 16\text{ N} \cdot \frac{3}{8}'
    op: 'Skracamy $16$ przez $8$ i mnożymy przez $3$'
    why: 'Z $\frac{16}{8} = 2$ od razu dostajemy $2 \cdot 3 = 6$ bez konieczności wyznaczania początkowych ładunków i odległości.'
  - label: 'Krok 3 – Wynik końcowy'
    eq: 'F_2 = 6\text{ N}'
result: 'Nowa siła odpychania wynosi $F_2 = 6\text{ N}$ – mimo trzykrotnego wzrostu jednego ładunku podwojenie odległości i zmniejszenie drugiego ładunku o połowę obniżyły siłę do $6\text{ N}$.'
```

## Połącz cechy z właściwym oddziaływaniem

```match
title: 'Prawo Coulomba, grawitacja czy oba?'
pairs:
  - { left: 'Zależy od ośrodka (np. woda osłabia je ok. 81 razy)', right: 'tylko oddziaływanie elektrostatyczne' }
  - { left: 'Ma zawsze charakter wyłącznie przyciągający', right: 'tylko oddziaływanie grawitacyjne' }
  - { left: 'Spełnia prawo odwrotnych kwadratów odległości ($1/r^2$)', right: 'zarówno prawo Coulomba, jak i prawo grawitacji' }
  - { left: 'Między dwoma protonami jest silniejsze aż ok. $10^{36}$ razy', right: 'siła elektrostatyczna w porównaniu z grawitacyjną' }
  - { left: 'Dominuje w ruchu planet dzięki obojętności dużych ciał', right: 'grawitacja w skali astronomicznej' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się: prawo Coulomba i grawitacja'
questions:
  - question: 'Dlaczego w skali planet i gwiazd rządzi grawitacja, skoro na poziomie pojedynczych protonów siła elektryczna jest ok. $10^{36}$ razy silniejsza?'
    options:
      - text: 'Ładunki występują w dwóch przeciwnych znakach i w dużych ciałach niemal idealnie się kompensują (ekranują), natomiast masa zawsze tylko przyciąga i się sumuje.'
        correct: true
      - text: 'Siła elektrostatyczna znika całkowicie na odległościach większych niż jeden metr.'
        feedback: 'Obie siły mają nieskończony zasięg i słabną dokładnie tak samo, proporcjonalnie do $1/r^2$.'
      - text: 'W próżni kosmicznej nie obowiązuje prawo Coulomba.'
        feedback: 'Prawo Coulomba w próżni obowiązuje w pełni – wręcz osiąga tam maksymalną wartość (brak ekranującego ośrodka).'
  - question: 'Dwa ładunki punktowe w odległości $r$ przyciągają się siłą $36\text{ N}$. Ile wyniesie siła przyciągania, jeśli zwiększymy odległość między nimi trzykrotnie (do $3r$), bez zmiany ładunków?'
    options:
      - text: '$4\text{ N}$'
        correct: true
      - text: '$12\text{ N}$'
        feedback: 'Uważaj na kwadrat odległości w mianowniku! Trzykrotny wzrost odległości zmniejsza siłę $3^2 = 9$ razy, a nie $3$ razy.'
      - text: '$108\text{ N}$'
        feedback: 'Gdy oddalamy ładunki, siła maleje, nie rośnie.'
    explanation: |
      Zgodnie z prawem Coulomba siła jest odwrotnie proporcjonalna do kwadratu odległości ($F \propto \frac{1}{r^2}$). Zwiększenie odległości $r$ trzykrotnie zmniejsza więc siłę $3^2 = 9$ razy:

      $$
      F' = \frac{36\text{ N}}{9}
      $$

      Po wykonaniu dzielenia otrzymujemy:

      $$
      F' = 4\text{ N}
      $$
  - question: 'Ładunek $q_1 = +50\text{ nC}$ znajduje się w pobliżu ładunku $q_2 = -5\text{ nC}$. Które zdanie o siłach między nimi jest prawdziwe?'
    options:
      - text: 'Oba ładunki przyciągają się siłami o dokładnie równych wartościach i przeciwnych zwrotach.'
        correct: true
      - text: 'Ładunek $q_1$ przyciąga ładunek $q_2$ siłą dziesięć razy większą niż $q_2$ przyciąga $q_1$.'
        feedback: 'To niezgodne z III zasadą dynamiki Newtona i symetrią wzoru $F = k\frac{\lvert q_1 q_2 \rvert}{r^2}$: wartości sił zawsze są identyczne!'
      - text: 'Ładunki odpychają się, ponieważ pierwszy ładunek ma większą wartość.'
        feedback: 'Znaki ładunków są przeciwne ($+$ i $-$), więc ładunki zawsze się przyciągają.'
  - question: 'Które z poniższych cech odróżniają prawo Coulomba od prawa powszechnego ciążenia?'
    multiple: true
    options:
      - { text: 'Możliwość zarówno przyciągania, jak i odpychania', correct: true }
      - { text: 'Osłabianie siły przez ośrodek dielektryczny (np. wodę)', correct: true }
      - { text: 'Odwrotna proporcjonalność do kwadratu odległości' }
      - { text: 'Centralny charakter siły (działanie wzdłuż prostej łączącej ciała)' }
    explanation: 'Prawo odwrotnych kwadratów oraz centralny charakter siły to podobieństwa obu praw; różnicami są dwa znaki ładunku (przyciąganie i odpychanie) oraz zależność od ośrodka.'
```

## Podsumowanie

- **Prawo Coulomba** (*Coulomb's law*) opisuje siłę między dwoma spoczywającymi ładunkami punktowymi w próżni (powietrzu): $F = k \frac{\lvert q_1 q_2 \rvert}{r^2}$, gdzie $k \approx 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$.
- Siły oddziaływania między dwoma ładunkami zawsze mają **równe wartości** i przeciwne zwroty (III zasada dynamiki Newtona), niezależnie od tego, który ładunek jest większy.
- **Podobieństwa** prawa Coulomba i grawitacji: obie są siłami centralnymi, proporcjonalnymi do iloczynu wielkości źródłowych i słabnącymi z kwadratem odległości ($1/r^2$).
- **Różnice**: elektrostatyka ma dwa znaki ładunku (przyciąga i odpycha), zależy od ośrodka (woda osłabia ją ok. $81$ razy) i w mikroskali jest ok. $10^{36}$ razy silniejsza od grawitacji.
- W skali planet i gwiazd rządzi **grawitacja**, bo przeciwne ładunki w dużych ciałach niemal całkowicie się kompensują, a masa zawsze tylko się sumuje i przyciąga.
