---
title: "Prawo Coulomba kontra grawitacja: dwie wielkie siły przyrody"
requirements: ["VI.2"]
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
title: 'Pojedynek sił: elektryczność kontra grawitacja dla dwóch protonów'
intro: 'Dane: ładunek protonu $e \approx 1{,}6 \cdot 10^{-19}\text{ C}$, masa protonu $m_p \approx 1{,}67 \cdot 10^{-27}\text{ kg}$, $k \approx 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$, $G \approx 6{,}67 \cdot 10^{-11}\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$, odległość $r$ – dowolna. Szukane: ile razy odpychanie elektryczne $F_e$ jest silniejsze od przyciągania grawitacyjnego $F_g$.'
task: 'F_e = k \cdot \frac{e^2}{r^2}, \qquad F_g = G \cdot \frac{m_p^2}{r^2}'
idea: 'Prawo Coulomba jest zbudowane jak prawo powszechnego ciążenia: stała razy iloczyn ładunków (tam – mas) podzielony przez kwadrat odległości. Oba protony mają ten sam ładunek $e$ i tę samą masę $m_p$, stąd $e^2$ i $m_p^2$. Pytanie „ile razy silniejsza” to iloraz: dzielimy jedną siłę przez drugą.'
steps:
  - label: 'Iloraz sił'
    eq: '\frac{F_e}{F_g} = \frac{k \cdot \frac{e^2}{r^2}}{G \cdot \frac{m_p^2}{r^2}}'
    op: 'Skracamy $r^2$'
    why: 'Obie siły maleją z odległością tak samo – jak $\frac{1}{r^2}$. Czynnik $r^2$ stoi więc w mianowniku i siły elektrycznej, i grawitacyjnej, i w ilorazie się skraca: stosunek sił nie zależy od odległości.'
  - eq: '\frac{F_e}{F_g} = \frac{k \cdot e^2}{G \cdot m_p^2}'
    op: 'Liczymy osobno licznik: podstawiamy $k$ i $e$'
  - label: 'Licznik'
    eq: 'k \cdot e^2 \approx 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot (1{,}6 \cdot 10^{-19}\text{ C})^2'
    op: 'Podnosimy do kwadratu i skracamy $\text{C}^2$'
    why: 'Kwadrat iloczynu to iloczyn kwadratów: $1{,}6^2 = 2{,}56$, a $(10^{-19})^2 = 10^{-38}$ – potęgę podnosimy do potęgi, mnożąc wykładniki. Jednostka $\text{C}^2$ z ładunku skraca się z $\text{C}^2$ w stałej $k$.'
  - eq: 'k \cdot e^2 \approx 9 \cdot 2{,}56 \cdot 10^{9} \cdot 10^{-38}\text{ N}\cdot\text{m}^2'
    op: 'Mnożymy liczby, dodajemy wykładniki: $9 + (-38) = -29$'
    why: 'Wynik $9 \cdot 2{,}56 = 23{,}04$ zapisujemy jako $2{,}304 \cdot 10$, żeby przed potęgą stała liczba od $1$ do $10$. Ta dodatkowa dziesiątka podnosi wykładnik: $10 \cdot 10^{-29} = 10^{-28}$.'
  - eq: 'k \cdot e^2 \approx 23{,}04 \cdot 10^{-29}\text{ N}\cdot\text{m}^2 \approx 2{,}30 \cdot 10^{-28}\text{ N}\cdot\text{m}^2'
    op: 'Tak samo liczymy mianownik: podstawiamy $G$ i $m_p$'
  - label: 'Mianownik'
    eq: 'G \cdot m_p^2 \approx 6{,}67 \cdot 10^{-11}\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{kg}^2} \cdot (1{,}67 \cdot 10^{-27}\text{ kg})^2'
    op: 'Podnosimy do kwadratu i skracamy $\text{kg}^2$'
    why: '$1{,}67^2 \approx 2{,}79$, a $(10^{-27})^2 = 10^{-54}$. Tym razem skracają się kilogramy – i znów zostaje $\text{N}\cdot\text{m}^2$, tak jak w liczniku.'
  - eq: 'G \cdot m_p^2 \approx 6{,}67 \cdot 2{,}79 \cdot 10^{-11} \cdot 10^{-54}\text{ N}\cdot\text{m}^2'
    op: 'Mnożymy liczby, dodajemy wykładniki: $-11 + (-54) = -65$'
  - eq: 'G \cdot m_p^2 \approx 18{,}6 \cdot 10^{-65}\text{ N}\cdot\text{m}^2 \approx 1{,}86 \cdot 10^{-64}\text{ N}\cdot\text{m}^2'
    op: 'Dzielimy licznik przez mianownik'
    why: 'Jednostki $\text{N}\cdot\text{m}^2$ się skracają – wynik to sama liczba, czyli odpowiedź na pytanie „ile razy”. Liczby dzielimy osobno ($2{,}30 : 1{,}86 \approx 1{,}24$), a wykładniki odejmujemy: $-28 - (-64) = 36$.'
  - label: 'Stosunek sił'
    eq: '\frac{F_e}{F_g} \approx \frac{2{,}30 \cdot 10^{-28}\text{ N}\cdot\text{m}^2}{1{,}86 \cdot 10^{-64}\text{ N}\cdot\text{m}^2}'
final: '\frac{F_e}{F_g} \approx 1{,}24 \cdot 10^{36}'
result: 'Między dwoma protonami siła elektrostatyczna jest około **$1{,}24 \cdot 10^{36}$ razy** (ponad jeden sekstylion razy!) silniejsza od przyciągania grawitacyjnego – w każdej odległości $r$.'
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
title: 'Przykład 1: Siła między ładunkami w mikrokulombach'
intro: 'Dwa małe ładunki punktowe są w powietrzu. Dane: $q_1 = +2\text{ }\mu\text{C}$, $q_2 = -3\text{ }\mu\text{C}$, $r = 30\text{ cm}$, $k = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$. Szukane: wartość siły $F$ oraz to, czy ładunki się przyciągają, czy odpychają.'
task: 'F = k \cdot \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}'
idea: 'Prawo Coulomba: siła rośnie z iloczynem ładunków i maleje z kwadratem odległości – jak w grawitacji. Stała $k$ jest podana w niutonach, metrach i kulombach, więc najpierw zamieniamy mikrokulomby na kulomby, a centymetry na metry. Znaki ładunków nie wchodzą do wartości siły – mówią tylko, czy siła przyciąga, czy odpycha.'
steps:
  - eq: 'q_1 = 2 \cdot 10^{-6}\text{ C}, \quad \lvert q_2 \rvert = 3 \cdot 10^{-6}\text{ C}, \quad r = 0{,}3\text{ m}'
    op: 'Podnosimy odległość do kwadratu'
    why: 'Mikro to milionowa część: $1\text{ }\mu\text{C} = 10^{-6}\text{ C}$, a $30\text{ cm} = 0{,}3\text{ m}$. Tylko w jednostkach SI jednostki skrócą się ze stałą $k$ i zostaną niutony.'
  - eq: 'r^2 = (0{,}3\text{ m})^2 = 0{,}09\text{ m}^2 = 9 \cdot 10^{-2}\text{ m}^2'
    op: 'Podstawiamy dane do prawa Coulomba'
    why: 'Zapis $9 \cdot 10^{-2}$ to ta sama liczba co $0{,}09$, ale od razu widać dziewiątkę, która skróci się z dziewiątką ze stałej $k$.'
  - eq: 'F = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot \frac{2 \cdot 10^{-6}\text{ C} \cdot 3 \cdot 10^{-6}\text{ C}}{9 \cdot 10^{-2}\text{ m}^2}'
    op: 'Skracamy jednostki'
    why: '$\text{C} \cdot \text{C} = \text{C}^2$ skraca się z $\text{C}^2$ w stałej $k$, a $\text{m}^2$ z $\text{m}^2$ w mianowniku. Zostaje niuton – jednostka siły.'
  - eq: 'F = 9 \cdot 10^9 \cdot \frac{2 \cdot 10^{-6} \cdot 3 \cdot 10^{-6}}{9 \cdot 10^{-2}}\text{ N}'
    op: 'Skracamy $9$ z $9$, mnożymy $2 \cdot 3 = 6$ i dodajemy wykładniki w liczniku: $9 - 6 - 6 = -3$'
    why: 'Przy mnożeniu potęg dziesięciu wykładniki dodajemy – czynniki $10$ po prostu się zliczają.'
  - eq: 'F = \frac{6 \cdot 10^{-3}}{10^{-2}}\text{ N}'
    op: 'Odejmujemy wykładniki: $-3 - (-2) = -1$'
    why: 'Dzielenie przez $10^{-2}$ to mnożenie przez $10^{2}$ – uważaj na podwójny minus.'
final: 'F = 6 \cdot 10^{-1}\text{ N} = 0{,}6\text{ N}'
result: 'Ładunki mają przeciwne znaki ($+$ i $-$), więc **przyciągają się** – siłami o wartości $F = 0{,}6\text{ N}$ każda.'
```

### Przykład 2. Wyznaczanie odległości między ładunkami

```derivation
title: 'Przykład 2: W jakiej odległości są ładunki?'
intro: 'Dwa ładunki w powietrzu odpychają się. Dane: $q_1 = +4\text{ nC}$, $q_2 = +9\text{ nC}$, $F = 9 \cdot 10^{-5}\text{ N}$, $k = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$. Szukane: odległość $r$.'
task: 'F = k \cdot \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}'
idea: 'Szukana odległość siedzi w mianowniku i to w kwadracie. Przekształcamy wzór jak równanie na wadze szalkowej – to samo działanie po obu stronach: najpierw wyciągamy $r^2$ z mianownika, potem zostawiamy je samo, a na końcu pierwiastkujemy.'
steps:
  - label: 'Przekształcenie wzoru'
    eq: 'F = k \cdot \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}'
    op: 'Mnożymy obie strony przez $r^2$'
    why: 'Mnożenie przez $r^2$ znosi dzielenie przez $r^2$ po prawej stronie. Robimy to po obu stronach, więc równość zostaje zachowana.'
  - eq: 'F \cdot r^2 = k \cdot \lvert q_1 \cdot q_2 \rvert'
    op: 'Dzielimy obie strony przez $F$'
  - eq: 'r^2 = \frac{k \cdot \lvert q_1 \cdot q_2 \rvert}{F}'
    op: 'Podstawiamy dane w kulombach i niutonach'
    why: 'Nano to miliardowa część: $1\text{ nC} = 10^{-9}\text{ C}$, więc $q_1 = 4 \cdot 10^{-9}\text{ C}$, a $q_2 = 9 \cdot 10^{-9}\text{ C}$. W jednostkach SI wynik wyjdzie w $\text{m}^2$.'
  - label: 'Podstawienie'
    eq: 'r^2 = \frac{9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot 4 \cdot 10^{-9}\text{ C} \cdot 9 \cdot 10^{-9}\text{ C}}{9 \cdot 10^{-5}\text{ N}}'
    op: 'Skracamy jednostki'
    why: '$\text{C} \cdot \text{C}$ skraca się z $\text{C}^2$ w stałej $k$, a niuton w liczniku – z niutonem w mianowniku. Zostaje $\text{m}^2$: tak ma być, bo liczymy kwadrat odległości.'
  - eq: 'r^2 = \frac{9 \cdot 10^9 \cdot 4 \cdot 10^{-9} \cdot 9 \cdot 10^{-9}}{9 \cdot 10^{-5}}\text{ m}^2'
    op: 'Skracamy $9$ z $9$, mnożymy $4 \cdot 9 = 36$ i dodajemy wykładniki w liczniku: $9 - 9 - 9 = -9$'
  - eq: 'r^2 = \frac{36 \cdot 10^{-9}}{10^{-5}}\text{ m}^2'
    op: 'Odejmujemy wykładniki: $-9 - (-5) = -4$'
  - eq: 'r^2 = 36 \cdot 10^{-4}\text{ m}^2'
    op: 'Pierwiastkujemy obie strony'
    why: 'Odległość jest dodatnia, więc bierzemy dodatni pierwiastek. Pierwiastek z iloczynu to iloczyn pierwiastków: $\sqrt{36} = 6$, a $\sqrt{10^{-4}} = 10^{-2}$, bo $10^{-2} \cdot 10^{-2} = 10^{-4}$.'
  - label: 'Pierwiastkowanie'
    eq: 'r = \sqrt{36 \cdot 10^{-4}\text{ m}^2} = 6 \cdot 10^{-2}\text{ m}'
final: 'r = 0{,}06\text{ m} = 6\text{ cm}'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Siła odpychania w powietrzu'
prompt: 'Dwie niewielkie naelektryzowane kulki o ładunkach $q_1 = +5\text{ }\mu\text{C}$ i $q_2 = +8\text{ }\mu\text{C}$ znajdują się w powietrzu w odległości $r = 20\text{ cm}$. Oblicz wartość siły elektrostatycznej między nimi i określ charakter oddziaływania.'
hint: 'Zamień $20\text{ cm}$ na $0{,}2\text{ m}$ i podnieś do kwadratu: $r^2 = 0{,}04\text{ m}^2$ (czyli $4 \cdot 10^{-2}\text{ m}^2$). Nie zapomnij o zamianie $\mu\text{C}$ na $10^{-6}\text{ C}$.'
intro: 'Dane: $q_1 = +5\text{ }\mu\text{C}$, $q_2 = +8\text{ }\mu\text{C}$, $r = 20\text{ cm}$, $k = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$. Szukane: wartość siły $F$ i charakter oddziaływania.'
idea: 'Prawo Coulomba $F = k \cdot \frac{\lvert q_1 \cdot q_2 \rvert}{r^2}$ – jak w grawitacji: iloczyn ładunków przez kwadrat odległości. Wstawiamy dane w kulombach i metrach, bo w tych jednostkach jest podana stała $k$. Charakter oddziaływania odczytujemy ze znaków ładunków.'
steps:
  - eq: 'q_1 = 5 \cdot 10^{-6}\text{ C}, \quad q_2 = 8 \cdot 10^{-6}\text{ C}, \quad r = 0{,}2\text{ m}'
    op: 'Podnosimy odległość do kwadratu'
    why: 'Mikro to milionowa część: $1\text{ }\mu\text{C} = 10^{-6}\text{ C}$, a $20\text{ cm} = 0{,}2\text{ m}$.'
  - eq: 'r^2 = (0{,}2\text{ m})^2 = 0{,}04\text{ m}^2 = 4 \cdot 10^{-2}\text{ m}^2'
    op: 'Podstawiamy dane do prawa Coulomba'
  - eq: 'F = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot \frac{5 \cdot 10^{-6}\text{ C} \cdot 8 \cdot 10^{-6}\text{ C}}{4 \cdot 10^{-2}\text{ m}^2}'
    op: 'Skracamy jednostki i mnożymy licznik: $5 \cdot 8 = 40$, $10^{-6} \cdot 10^{-6} = 10^{-12}$'
    why: '$\text{C}^2$ i $\text{m}^2$ skracają się z jednostką stałej $k$ – zostaje niuton. Potęgi dziesięciu mnożymy, dodając wykładniki.'
  - eq: 'F = 9 \cdot 10^9 \cdot \frac{40 \cdot 10^{-12}}{4 \cdot 10^{-2}}\text{ N}'
    op: 'Dzielimy $40 : 4 = 10$ i odejmujemy wykładniki: $-12 - (-2) = -10$'
    why: 'Zostaje $10 \cdot 10^{-10} = 10^{-9}$ – dokładnie odwrotność $10^9$ ze stałej $k$, więc te potęgi się zniosą.'
  - eq: 'F = 9 \cdot 10^9 \cdot 10^{-9}\text{ N}'
    op: 'Mnożymy potęgi: $10^{9} \cdot 10^{-9} = 10^{0} = 1$'
final: 'F = 9\text{ N}'
result: 'Oba ładunki są dodatnie (jednoimienne), więc kulki się **odpychają** – siłą o wartości $F = 9\text{ N}$.'
```

```reveal
title: 'Zadanie 2: Jak zmieni się siła bez podstawiania stałej k?'
prompt: 'Dwa ładunki punktowe w pewnej odległości odpychają się siłą $F_1 = 16\text{ N}$. Następnie odległość między nimi zwiększono dwukrotnie, pierwszy ładunek zwiększono trzykrotnie, a drugi zmniejszono o połowę. Ile wynosi nowa siła $F_2$?'
hint: 'Nie musisz znać pierwotnych wartości $q_1$, $q_2$ ani $r$! Zapisz iloraz czynników: w liczniku iloczyn zmian ładunków, w mianowniku kwadrat zmiany odległości.'
intro: 'Dane: $F_1 = 16\text{ N}$; ładunek $q_1$ rośnie $3$ razy, ładunek $q_2$ maleje $2$ razy, odległość $r$ rośnie $2$ razy. Szukane: nowa siła $F_2$.'
idea: 'Prawo Coulomba mówi, jak siła zależy od każdej wielkości: rośnie tyle razy, ile razy rośnie każdy z ładunków, i maleje z kwadratem odległości. Nie potrzebujemy więc wartości $q_1$, $q_2$, $r$ ani stałej $k$ – wystarczy pomnożyć starą siłę przez czynniki zmian.'
steps:
  - eq: 'F_2 = k \cdot \frac{3q_1 \cdot \frac{1}{2}q_2}{(2r)^2}'
    op: 'Zbieramy liczby w jeden czynnik przed ułamkiem'
    why: 'Mnożenie jest przemienne, więc liczby $3$ i $\frac{1}{2}$ możemy wyciągnąć przed ułamek. Kwadrat iloczynu to iloczyn kwadratów: $(2r)^2 = 2^2 \cdot r^2$ – dlatego dwa razy większa odległość daje aż cztery razy słabszą siłę.'
  - eq: 'F_2 = \frac{3 \cdot \frac{1}{2}}{2^2} \cdot k \cdot \frac{q_1 \cdot q_2}{r^2}'
    op: 'Rozpoznajemy starą siłę $F_1 = k \cdot \frac{q_1 \cdot q_2}{r^2}$'
    why: 'To, co zostało za czynnikiem liczbowym, to dokładnie wzór na siłę przed zmianami – możemy go zastąpić przez $F_1$.'
  - eq: 'F_2 = F_1 \cdot \frac{3 \cdot \frac{1}{2}}{2^2}'
    op: 'Liczymy czynnik zmiany'
    why: 'Licznik: $3 \cdot \frac{1}{2} = \frac{3}{2}$ – iloczyn ładunków wzrósł półtora raza. Mianownik: $2^2 = 4$. Razem $\frac{3}{2} : 4 = \frac{3}{8}$.'
  - eq: 'F_2 = F_1 \cdot \frac{3}{8} = 16\text{ N} \cdot \frac{3}{8}'
    op: 'Skracamy $16 : 8 = 2$ i mnożymy przez $3$'
final: 'F_2 = 6\text{ N}'
result: 'Siła zmalała z $16\text{ N}$ do **$6\text{ N}$**: iloczyn ładunków wzrósł tylko półtora raza, a podwojenie odległości osłabiło siłę aż czterokrotnie.'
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
