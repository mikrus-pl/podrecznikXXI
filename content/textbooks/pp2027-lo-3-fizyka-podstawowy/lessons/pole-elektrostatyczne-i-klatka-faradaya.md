---
title: "Pole elektrostatyczne, linie pola i klatka Faradaya w czasie burzy"
requirements: ["X.3", "X.4"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest pole elektrostatyczne oraz obliczysz jego natężenie ze wzoru E = F/q₀,
  - odczytasz z mapy linii pola kierunek i względną wartość natężenia pola oraz uzasadnisz, dlaczego linie pola nigdy się nie przecinają,
  - wytłumaczysz na poziomie swobodnych elektronów, jak działa klatka Faradaya i dlaczego wewnątrz metalowej powłoki pole elektryczne wynosi zero,
  - uzasadnisz fizycznie zasady bezpieczeństwa podczas burzy (w samochodzie, w górach, na otwartej przestrzeni i nad wodą).
keywords: [pole elektrostatyczne, natężenie pola, ładunek próbny, linie pola elektrycznego, pole jednorodne, klatka Faradaya, napięcie krokowe, bezpieczeństwo w czasie burzy]
---

## Piorun uderza w samochód – dlaczego pasażerowie wychodzą bez szwanku?

Jedziesz samochodem podczas gwałtownej letniej burzy. Nagle w metalowy dach tuż nad Twoją głową uderza piorun – potężny impuls prądu o natężeniu kilkudziesięciu tysięcy amperów! Błysk oślepia, huk ogłusza, ale osoby siedzące w środku nie doznają nawet lekkiego porażenia.

Gdy zapytasz przechodniów, dlaczego auto ochroniło pasażerów, niemal każdy odpowie bez wahania: „Bo samochód stoi na gumowych oponach, a guma jest izolatorem!”. **Zatrzymaj się na chwilę i sprawdź tę teorię zdrowym rozsądkiem.** Ten piorun właśnie przeskoczył przez **dwa kilometry** powietrza – doskonałego izolatora! Czy naprawdę wierzysz, że po pokonaniu $2\,000$ metrów powietrza piorun nagle przestraszy się $15$ centymetrów mokrej gumy? Zdecydowanie nie – prąd bez trudu przeskakuje z podwozia po mokrej powierzchni opon do asfaltu!

Prawdziwa odpowiedź kryje się w jednym z najpiękniejszych pojęć fizyki: w **polu elektrostatycznym** i w zachowaniu swobodnych elektronów wewnątrz metalu, czyli w tzw. **klatce Faradaya**.

## Głębokie „dlaczego?”: jak ładunki „wiedzą o sobie” przez pustkę?

Zanim wejdziemy do metalowego auta, rozwiążmy jeszcze głębszą zagadkę. Wyobraź sobie dwa ładunki elektryczne zawieszone w idealnej próżni, w odległości jednego metra od siebie. Między nimi nie ma żadnego sznurka, żadnego patyka, nawet jednej cząsteczki powietrza. A mimo to ładunek A popycha ładunek B!

**Jak ładunek B „wie”, że ładunek A w ogóle istnieje?**

Pomoże porównanie z czymś, co znasz z własnego pokoju – z temperaturą.

```scene
model: fizyka/temperatura-a-pole
title: 'Pole jak temperatura: wielkość określona w każdym punkcie'
caption: 'Przeciągaj próbnik po podłodze. Model jest uproszczony: pokazuje tylko temperaturę powietrza (w próżni kaloryfer nadal grzałby termometr promieniowaniem), a siła jest podana w jednostkach umownych.'
height: 470
controls:
  - id: widok
    label: Widok
    type: choice
    value: pokoj
    options:
      - { value: pokoj, label: pokój z kaloryferem }
      - { value: pole, label: ładunek Q }
  - { id: powietrze, label: Powietrze w pokoju, type: toggle, value: true }
steps:
  - title: Temperatura jest wszędzie
    text: 'Kaloryfer grzeje, okno chłodzi. Kolor podłogi pokazuje temperaturę powietrza **w każdym punkcie** pokoju – także tam, gdzie nie stoi żaden termometr. Taką wielkość, określoną w każdym punkcie przestrzeni, fizycy nazywają polem.'
    focus: temperatura
    state: { widok: pokoj, powietrze: true }
  - title: Termometr czyta to, co jest w jego miejscu
    text: 'Przeciągnij termometr. Odczyt zależy tylko od miejsca, w którym stoi. Termometr nie „rozmawia” z odległym kaloryferem – mierzy powietrze dokładnie tam, gdzie jest.'
    focus: termometr
    distance: 4.6
    state: { widok: pokoj, powietrze: true }
  - title: Ładunek Q zamiast kaloryfera
    text: 'W miejscu kaloryfera stoi ładunek źródłowy $Q$. Żółte strzałki pokazują, że w każdym punkcie wokół niego czeka gotowe pchnięcie – ma wartość i kierunek. To jest **pole elektrostatyczne**: stan przestrzeni zmieniony przez ładunek.'
    focus: ladunek
    distance: 5.5
    state: { widok: pole, powietrze: true }
  - title: Ładunek B czuje pole u siebie
    text: 'Próbnik jest teraz drugim ładunkiem – ładunkiem B z naszej zagadki. Przeciągnij go: siła zmienia się z miejscem. Ładunek B nie musi nic „wiedzieć” o odległym ładunku $Q$. Reaguje na pole **w punkcie, w którym sam stoi**.'
    state: { widok: pole, powietrze: true }
  - title: Wypompowujemy powietrze
    text: 'Zagadka mówiła o idealnej próżni. Zabieramy więc powietrze z pokoju. Temperatura powietrza znika razem z nim – była ruchem jego cząsteczek, a cząsteczek już nie ma.'
    state: { widok: pokoj, powietrze: false }
  - title: Pole zostaje
    text: 'Wokół ładunku też jest teraz próżnia, a strzałki i odczyt siły są takie same jak przedtem. Pole elektrostatyczne nie potrzebuje żadnego ośrodka – nie jest „zrobione” z powietrza. W tym miejscu porównanie z temperaturą się kończy.'
    state: { widok: pole, powietrze: false }
parts:
  - id: kaloryfer
    name: Kaloryfer
    text: 'Źródło „pola temperatury”: najcieplej jest tuż przy nim, dalej coraz chłodniej.'
  - id: okno
    name: Okno
    text: 'Zimna szyba chłodzi powietrze w pobliżu – drugie źródło, o przeciwnym działaniu.'
  - id: temperatura
    name: Mapa temperatury
    text: 'Kolor podłogi podaje temperaturę powietrza w każdym punkcie. To przykład pola skalarnego: w punkcie jest sama liczba, bez kierunku.'
  - id: powietrze
    name: Cząsteczki powietrza
    text: 'Temperatura powietrza to miara energii ruchu jego cząsteczek. Bez cząsteczek nie ma czego mierzyć.'
  - id: termometr
    name: Termometr
    text: 'Odczytuje temperaturę w miejscu, w którym stoi. Możesz go przeciągać.'
  - id: ladunek
    name: 'Ładunek źródłowy Q'
    text: 'Wytwarza wokół siebie pole elektrostatyczne – także w próżni.'
  - id: pole
    name: Pole elektrostatyczne
    text: 'Żółte strzałki: w każdym punkcie pole ma wartość i kierunek (jest polem wektorowym). Bliżej ładunku $Q$ pole jest silniejsze.'
  - id: probnik
    name: Ładunek w polu
    text: 'Mały ładunek dodatni. Siła, która na niego działa, zależy od pola w miejscu, w którym się znajduje. Możesz go przeciągać.'
```

W XIX wieku angielski samouk i genialny eksperymentator **Michael Faraday** zaproponował rewolucyjną odpowiedź, która zmieniła całą fizykę. Uznał, że ładunki nie działają na siebie „magicznie na odległość” (*action at a distance*). Zamiast tego **każdy ładunek zmienia stan samej przestrzeni wokół siebie** – wytwarza wokół siebie **pole elektrostatyczne** (ang. *electric field*).

Pomyśl o tym tak:
- Ładunek źródłowy $Q$ rozpościera w przestrzeni wokół siebie niewidzialną „mapę napięć” – pole elektrostatyczne.
- Gdy w jakimś punkcie tej przestrzeni umieścisz drugi ładunek, **nie rozmawia on bezpośrednio z dalekim ładunkiem $Q$**, lecz czuje pole w tym konkretnym punkcie, w którym sam się znajduje!
- Pole jest zupełnie realnym bytem fizycznym: przenosi energię, a gdy nagle szarpniesz ładunek $Q$, zmiana pola nie dotrze do drugiego ładunku natychmiast, lecz pobiegnie przez przestrzeń z prędkością światła $c$ (jako fala elektromagnetyczna!).

## Natężenie pola elektrostatycznego – jak zmierzyć niewidzialne?

Zmierz to pole w scenie – małym ładunkiem, punkt po punkcie.

```scene
model: fizyka/pole-ladunku
title: 'Ładunek próbny: pomiar natężenia pola'
caption: 'Złap mały ładunek próbny i przesuwaj go po stole. Jednostki są umowne: odległość w kratkach stołu, ładunek próbny równy 1, więc liczba „siła” w etykiecie jest zarazem wartością natężenia pola w tym punkcie.'
height: 480
controls:
  - id: zrodlo
    label: Ładunek źródłowy Q
    type: choice
    value: plus
    options:
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - { id: probnik, label: Ładunek próbny, type: toggle, value: true }
  - { id: pole, label: Mapa natężenia, type: toggle, value: false }
steps:
  - title: Ładunek źródłowy Q
    text: 'Na stole stoi sam ładunek źródłowy $Q$, dodatni. Wokół niego nic nie widać. Czy w punkcie obok jest pole? Żeby to sprawdzić, trzeba tam coś położyć.'
    focus: zrodlo
    distance: 6
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: false, probniki: false, linie: false, przestrzen: false }
  - title: Kładziemy ładunek próbny
    text: 'Mały dodatni **ładunek próbny** $q_0$ od razu dostaje siłę $\vec{F}$ – żółta strzałka. Natężenie pola w tym punkcie to siła przypadająca na jednostkę ładunku: $E = \frac{F}{q_0}$. Tutaj $q_0 = 1$ (w jednostkach sceny), więc odczyt „siła” to od razu wartość $E$.'
    camera: [0.5, 4.2, 5.6]
    target: [0.6, 0, 0.4]
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, probniki: false, linie: false, przestrzen: false }
  - title: Natężenie zależy od miejsca
    text: 'Przeciągaj ładunek próbny. W odległości 1,0 odczyt to 1,00, w odległości 2,0 – 0,25. Tak działa wzór $E = k \frac{\lvert Q \rvert}{r^2}$: dwa razy dalej od ładunku źródłowego pole jest cztery razy słabsze.'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, probniki: false, linie: false, przestrzen: false }
  - title: Pomiar w wielu punktach
    text: 'Rozstawiamy ładunki próbne po całym stole. Każdy pokazuje wektor $\vec{E}$ w swoim punkcie: zwrot od ładunku $Q$, wartość tym większa, im bliżej. (Długości strzałek są złagodzone, żeby było widać także słabe pole z daleka.)'
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: true, linie: false, przestrzen: false }
  - title: Zabieramy ładunki próbne
    text: 'Ładunki próbne znikają, a strzałki zostają. Natężenie $\vec{E}$ opisuje **punkt przestrzeni**, a nie ładunek, którym je mierzymy – pole jest tam także wtedy, gdy nic go nie „czuje”.'
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: false, linie: false, przestrzen: false }
  - title: Ujemny ładunek źródłowy
    text: 'Zmieniamy znak $Q$ na ujemny. Wszystkie wektory $\vec{E}$ zwracają się teraz **do** ładunku, bo $\vec{E}$ pokazuje siłę działającą na dodatni ładunek próbny. Elektron postawiony w tym samym punkcie dostałby siłę o zwrocie przeciwnym do $\vec{E}$.'
    state: { zrodlo: minus, drugi: brak, probnik: true, pole: true, probniki: false, linie: false, przestrzen: false }
parts:
  - id: zrodlo
    name: 'Ładunek źródłowy Q'
    text: 'Wytwarza pole elektrostatyczne. Dodatni jest różowy, ujemny – niebieski; znak zmienisz pod sceną.'
  - id: probnik
    name: 'Ładunek próbny q₀'
    text: 'Mały ładunek dodatni, którym badamy pole – tak mały, żeby sam nie zmieniał tego, co mierzy. Możesz go przeciągać.'
  - id: sila
    name: 'Siła F'
    text: 'Siła działająca na ładunek próbny. Po podzieleniu przez $q_0$ daje natężenie pola w tym punkcie: $E = \frac{F}{q_0}$.'
  - id: pole
    name: Mapa natężenia
    text: 'Wektory $\vec{E}$ w wielu punktach stołu. Dłuższa i jaśniejsza strzałka oznacza silniejsze pole.'
```

Jak zmierzyć, czy pole w danym punkcie pokoju jest silne, czy słabe i w którą stronę pcha ładunki? Wprowadzamy mały dodatni **ładunek próbny** $q_0$ (ang. *test charge*) – na tyle niewielki, aby sam nie poprzestawiał ładunków, które badamy. Mierzymy siłę $\vec{F}$, jaka działa na niego w tym punkcie, i dzielimy tę siłę przez wartość ładunku próbnego:

```callout
kind: definicja
title: 'Natężenie pola elektrostatycznego (Electric field strength)'
text: '**Natężenie pola elektrostatycznego** $\vec{E}$ w danym punkcie przestrzeni to wielkość wektorowa równa stosunkowi siły elektrostatycznej $\vec{F}$ działającej na dodatni ładunek próbny $q_0$ umieszczony w tym punkcie do wartości tego ładunku.'
```

$$
\vec{E} = \frac{\vec{F}}{q_0}, \qquad E = \frac{F}{q_0}
$$

Sprawdźmy pochodzenie liter i jednostek w zestawieniu polsko-angielskim:

| wielkość po polsku | po angielsku (źródło symbolu) | symbol | jednostka w układzie SI |
|---|---|---|---|
| natężenie pola elektrycznego | *electric field strength* (*Electric*) | $\vec{E}$ | $\frac{\text{N}}{\text{C}}$ (równoważnie $\frac{\text{V}}{\text{m}}$) |
| siła elektrostatyczna | *electrostatic force* (*Force*) | $\vec{F}$ | niuton ($\text{N}$) |
| ładunek źródłowy | *source charge* (*Quantity*) | $Q$ | kulomb ($\text{C}$) |
| ładunek próbny | *test charge* | $q_0$ | kulomb ($\text{C}$) |

Zwróć uwagę na bardzo ważną własność: **natężenie $E$ NIE zależy od ładunku próbnego $q_0$!** Jeśli włożysz w to samo miejsce dwa razy większy ładunek próbny, to zadziała na niego dwa razy większa siła $F$, więc iloraz $F / q_0$ pozostanie identyczny. Dla pojedynczego ładunku punktowego $Q$ w próżni otrzymujemy wzór na natężenie pola wprost z prawa Coulomba:

```derivation
title: 'Wyprowadzenie wzoru na natężenie pola ładunku punktowego'
intro: 'Sprawdźmy, skąd wynika, że natężenie pola $E$ w odległości $r$ od ładunku źródłowego $Q$ w próżni nie zależy od ładunku próbnego $q_0$.'
steps:
  - label: 'Krok 1 – Definicja natężenia pola'
    eq: 'E = \frac{F}{q_0}'
    op: 'Podstawiamy siłę z prawa Coulomba $F = k \cdot \frac{\lvert Q \rvert \cdot q_0}{r^2}$'
    why: 'Na dodatni ładunek próbny $q_0$ (ang. *test charge*) w odległości $r$ (*radius*) od ładunku źródłowego $Q$ (*source charge*) działa siła elektrostatyczna $F$ (*force*) opisana prawem Coulomba.'
  - label: 'Krok 2 – Podstawienie siły Coulomba'
    eq: 'E = \frac{k \cdot \frac{\lvert Q \rvert \cdot q_0}{r^2}}{q_0}'
    op: 'Skracamy ładunek próbny $q_0$ w liczniku i mianowniku'
    why: 'Ładunek próbny $q_0 > 0$ pojawia się jednocześnie w liczniku (we wzorze na siłę $F$) i w mianowniku definicji natężenia $E$ (*electric field*), więc całkowicie znika ze wzoru.'
  - label: 'Krok 3 – Wzór końcowy'
    eq: 'E = k \cdot \frac{\lvert Q \rvert}{r^2}'
result: 'Natężenie pola ładunku punktowego $E$ zależy wyłącznie od ładunku źródłowego $Q$ oraz kwadratu odległości $r$, a nie od ładunku próbnego $q_0$.'
```

A jeśli w znanym polu $\vec{E}$ umieścisz dowolny ładunek $q$, siłę na niego obliczasz natychmiast jako $F = \lvert q \rvert \cdot E$. Zapamiętaj kierunek tej siły:
- na ładunek **dodatni** ($q > 0$) siła działa **zgodnie** ze zwrotem wektora $\vec{E}$,
- na ładunek **ujemny** ($q < 0$, np. elektron) siła działa **przeciwnie** do zwrotu wektora $\vec{E}$!

## Linie pola elektrostatycznego – mapa niewidzialnych sił

Skoro pola nie widać gołym okiem, Faraday wymyślił genialny sposób jego rysowania: **linie pola elektrycznego** (ang. *electric field lines*). W szkolnym laboratorium możesz je nawet zobaczyć na własne oczy – wystarczy wsypać drobinki kaszy manny do płaskiego naczynia z olejem rycynowym i zanurzyć naelektryzowane elektrody. Drobinki kaszy polaryzują się i ustawiają w wyraźne łańcuszki dokładnie wzdłuż linii pola!

Te same linie możesz narysować w scenie – dla jednego ładunku i dla dwóch.

```scene
model: fizyka/pole-ladunku
title: Linie pola elektrostatycznego
caption: 'Włączaj linie pola i zmieniaj ładunki. Stół pokazuje jeden płaski przekrój pola; ładunki mają jednakowe wartości. Pola jednorodnego (między dwiema płytami) ta scena nie pokazuje.'
height: 500
controls:
  - id: zrodlo
    label: Pierwszy ładunek
    type: choice
    value: plus
    options:
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - id: drugi
    label: Drugi ładunek
    type: choice
    value: brak
    options:
      - { value: brak, label: brak }
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - { id: probnik, label: Ładunek próbny, type: toggle, value: false }
  - { id: pole, label: Wektory natężenia, type: toggle, value: true }
  - { id: linie, label: Linie pola, type: toggle, value: false }
steps:
  - title: Od wektorów do linii
    text: 'Znasz już mapę wektorów $\vec{E}$ wokół ładunku dodatniego. Teraz łączymy je w ciągłe ścieżki: idziemy zawsze w tę stronę, którą wskazuje wektor. Powstają **linie pola** – proste promienie wychodzące z ładunku $+$.'
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: false, linie: true, przestrzen: false }
  - title: Gęsto znaczy silnie
    text: 'Zostawiamy same linie. Przy ładunku biegną gęsto, dalej się rozchodzą. Przeciągnij ładunek próbny: tam, gdzie linie są gęste, odczyt siły jest duży, a tam, gdzie rzadkie – mały. Strzałka siły leży wzdłuż linii.'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, probniki: false, linie: true, przestrzen: false }
  - title: Ładunek ujemny
    text: 'Zmieniamy znak ładunku. Kształt linii jest ten sam, ale zwrot przeciwny: linie **wchodzą** do ładunku ujemnego, bo dodatni ładunek próbny byłby do niego przyciągany.'
    state: { zrodlo: minus, drugi: brak, probnik: true, pole: false, probniki: false, linie: true, przestrzen: false }
  - title: 'Dipol: plus i minus'
    text: 'Obok ładunku dodatniego stawiamy ujemny. W każdym punkcie oba pola dodają się wektorowo w jedno natężenie wypadkowe. Linie wychodzą z plusa i łukami wchodzą do minusa. Przeciągnij ładunek próbny po jednym z łuków – strzałka siły jest w każdym punkcie **styczna** do linii.'
    state: { zrodlo: plus, drugi: minus, probnik: true, pole: false, probniki: false, linie: true, przestrzen: false }
  - title: Dwa ładunki dodatnie
    text: 'Zamieniamy minus na plus. Linie obu ładunków odginają się od siebie i nigdzie się nie spotykają. Postaw ładunek próbny dokładnie w połowie odległości między ładunkami: dwa jednakowe odpychania mają tam przeciwne zwroty. Co pokazuje odczyt siły?'
    state: { zrodlo: plus, drugi: plus, probnik: true, pole: false, probniki: false, linie: true, przestrzen: false }
  - title: Sprawdź jeszcze raz
    text: 'W połowie drogi między jednakowymi ładunkami odczyt spada prawie do zera – dokładnie w środku natężenie wypadkowe wynosi zero. Włącz „Wektory natężenia” i porównaj oba rysunki tego samego pola: w każdym punkcie jest dokładnie jeden wektor $\vec{E}$ i przechodzi przez niego co najwyżej jedna linia.'
    state: { zrodlo: plus, drugi: plus, probnik: true, pole: true, probniki: false, linie: true, przestrzen: false }
parts:
  - id: zrodlo
    name: Pierwszy ładunek
    text: 'Źródło pola. Z ładunku dodatniego linie wychodzą, do ujemnego wchodzą.'
  - id: drugi
    name: Drugi ładunek
    text: 'Ma taką samą wartość jak pierwszy. Pola obu ładunków dodają się wektorowo w każdym punkcie.'
  - id: probnik
    name: Ładunek próbny
    text: 'Mały ładunek dodatni. Siła, która na niego działa, jest styczna do linii pola przechodzącej przez jego położenie.'
  - id: sila
    name: Siła
    text: 'Siła działająca na ładunek próbny: ma zwrot wektora $\vec{E}$ w tym punkcie.'
  - id: pole
    name: Wektory natężenia
    text: 'Wektor $\vec{E}$ w wielu punktach stołu. W każdym punkcie jest dokładnie jeden.'
  - id: linie
    name: Linie pola
    text: 'Ścieżki, do których wektory $\vec{E}$ są wszędzie styczne. Ich gęstość mówi o wartości natężenia: gęsto – pole silne, rzadko – słabe.'
```

Każdą mapę linii pola elektrostatycznego czytasz według czterech żelaznych reguł:

1. **Skąd i dokąd biegną:** linie pola zawsze **wychodzą z ładunków dodatnich ($+$)** i **wchodzą do ładunków ujemnych ($-$)** (albo biegną do nieskończoności). Dlaczego? Bo pokazują drogę, w którą popchnięty zostałby **dodatni** ładunek próbny – ucieka on od plusów i dąży do minusów!
2. **Styczność:** w każdym punkcie wektor natężenia pola $\vec{E}$ jest **styczny** (ang. *tangent*) do linii pola i ma zgodny z nią grot.
3. **Gęstość linii = siła pola:** tam, gdzie linie biegną **gęsto**, pole jest **silne** (duże $E$); tam, gdzie linie rozchodzą się **rzadko**, pole jest **słabe**. Jeśli linie są równoległe i jednakowo oddalone, pole ma wszędzie taką samą wartość i zwrot – nazywamy je **polem jednorodnym** (ang. *uniform electric field*).
4. **Linie pola NIGDY się nie przecinają!** **Dlaczego?** Wyobraź sobie, że dwie linie pola przecięłyby się w jednym punkcie $P$. Gdybyśmy postawili tam dodatni ładunek próbny, musiałby on jednocześnie doznać wypadkowej siły w dwóch różnych kierunkach – a to fizyczna sprzeczność, bo w jednym punkcie siła wypadkowa może mieć tylko jeden ściśle określony kierunek!

Zobacz, jak wyglądają najważniejsze konfiguracje linii pola:

```text
1) Pojedynczy ładunek (+)    2) Pojedynczy ładunek (-)    3) Pole jednorodne (okładki)

        ^                            |                     + | --------------> | -
      \ | /                        \ v /                   + | --------------> | -
    <--(+)-->                    -->(-)<--                 + | --------------> | -
      / | \                        / ^ \                   + | --------------> | -
        v                            |                     + | --------------> | -
  (linie wychodzą z +)        (linie wchodzą do -)          (linie równoległe, E = const)

4) Dipol elektryczny (+ i -): linie wychodzą z + i łukami wchodzą do -
               .------->-------.
             .'   .---->----.   '.
            /   .'           '.   \
       <--(+)--------->---------(-)<--
            \   '.           .'   /
             '.   '---->----'   .'
               '------->-------'
```

## Głębokie „dlaczego?”: jak naprawdę działa klatka Faradaya?

Teraz wracamy do pioruna i metalowego samochodu! Wyobraź sobie pustą w środku metalową skrzynkę, puszkę albo nawet drucianą siatkę – to właśnie **klatka Faradaya** (ang. *Faraday cage*). Wstawiamy ją w potężne zewnętrzne pole elektryczne (na przykład między chmurą burzową a ziemią). Co wydarzy się w jej wnętrzu?

```steps
title: 'Co robią elektrony w klatce Faradaya? Krok po kroku'
steps:
  - title: '1. Pojawia się zewnętrzne pole elektryczne'
    text: 'Zewnętrzne pole $\vec{E}_{\text{zewn}}$ (np. skierowane w prawo) zaczyna działać na wszystkie ładunki znajdujące się w metalowych ściankach obudowy.'
  - title: '2. Swobodne elektrony błyskawicznie się przesuwają'
    text: 'W metalu swobodne elektrony mogą się swobodnie poruszać. Ponieważ mają ładunek ujemny, zewnętrzne pole popycha je w stronę przeciwną (w lewo). W ciągu ułamka nanosekundy gromadzą się na lewej ściance, a na prawej zostaje niedobór elektronów, czyli ładunek dodatni.'
  - title: '3. Powstaje własne „kontrpole” metalu'
    text: 'Rozsunięte ładunki na ściankach klatki ($+$ po prawej, $-$ po lewej) wytwarzają własne, wewnętrzne pole indukcyjne $\vec{E}_{\text{ind}}$, skierowane dokładnie **przeciwnie** (w lewo) do pola zewnętrznego!'
  - title: '4. Idealna równowaga: zero w środku!'
    text: 'Elektrony przesuwają się dokładnie do momentu, aż pole wewnętrzne w całości zniesie pole zewnętrzne ($\vec{E}_{\text{ind}} = -\vec{E}_{\text{zewn}}$). Wewnątrz pustej przestrzeni klatki wypadkowe natężenie pola wynosi **dokładnie zero**: $\vec{E}_{\text{wewn}} = \vec{0}$!'
done: 'Metalowa powłoka automatycznie „kasuje” zewnętrzne pole elektryczne we własnym wnętrzu.'
```

```text
Zewnętrzne pole E_zewn (---->)      Klatka Faradaya (metal)
                                      +-----------------+
   ------------------------>       -  |                 |  +       ------------------------>
   ------------------------>       -  |   E_wewn = 0    |  +       ------------------------>
   ------------------------>       -  |  (bezpiecznie!) |  +       ------------------------>
                                      +-----------------+
                             (elektrony)    <-- E_ind    (jony +)
```

A co się dzieje, gdy w taką metalową obudowę uderzy piorun, dostarczając jej ogromny ładunek? Ponieważ jednoimienne ładunki silnie się odpychają, uciekają od siebie jak najdalej – czyli **wyłącznie na zewnętrzną powierzchnię metalu** (wewnątrz samej metalowej ścianki i w pustej przestrzeni kabiny pole elektryczne pozostaje równe zeru), po której prąd pioruna spływa ku ziemi. Wnętrze kabiny pozostaje wolne od pola elektrycznego i porażenia!

```callout
kind: ciekawostka
title: 'Klatki Faradaya wokół Ciebie – od samolotu po mikrofalówkę'
text: 'Każdy samolot pasażerski dostaje trafienie piorunem średnio raz lub dwa razy w roku i leci spokojnie dalej, bo metalowy (lub pokryty przewodzącą siatką) kadłub działa jak latająca klatka Faradaya. Metalowa siatka w drzwiczkach kuchenki mikrofalowej też jest klatką Faradaya: jej oczka są znacznie mniejsze niż długość mikrofal ($12\text{ cm}$), więc nie wypuszcza mikrofal na zewnątrz, ale bez przeszkód przepuszcza setki tysięcy razy krótsze fale światła widzialnego – dlatego widzisz grzejący się posiłek! Z kolei winda o metalowych ścianach osłabia zasięg telefonu komórkowego.'
```

## Bezpieczeństwo podczas burzy – fizyka, która ratuje życie

Zrozumienie pola elektrycznego i klatki Faradaya pozwala zastąpić mity skutecznymi zasadami postępowania w czasie burzy:

1. **Samochód z metalowym dachem – bezpieczna klatka Faradaya.** Zamknij wszystkie okna i nie dotykaj metalowych elementów nadwozia połączonych z karoserią. Uwaga: kabriolet z brezentowym dachem, rower ani motocykl **nie są** klatką Faradaya!
2. **Dlaczego piorun uderza w wysokie i ostro zakończone obiekty?** Nad ostrymi wierzchołkami (maszty, samotne drzewa, szczyty górskie, głowa człowieka na płaskiej łące) linie pola elektrycznego niezwykle silnie się zagęszczają. Natężenie pola przekracza tam granicę wytrzymałości powietrza (ok. $3 \cdot 10^6\text{ N/C}$), powietrze jonizuje się i otwiera kanał dla wyładowania. Na tej zasadzie działa **piorunochron** (ang. *lightning rod*) wynaleziony przez Benjamina Franklina – specjalnie „przechwytuje” uderzenie i bezpiecznym, grubym przewodem odprowadza prąd prosto do ziemi.
3. **Na otwartym terenie i w górach:** natychmiast zejdź z grani i szczytów, oddal się od samotnych drzew, słupów i metalowych ogrodzeń. Jeśli burza zaskoczy Cię na pustym polu, **kucnij nisko ze złączonymi stopami** (nie kładź się na ziemi!). **Dlaczego stopy muszą być złączone?** Gdy piorun uderzy w ziemię kilkanaście metrów obok, prąd rozpływa się po gruncie i tworzy tzw. **napięcie krokowe** (ang. *step voltage*) – dużą różnicę potencjałów między punktami oddalonymi choćby o jeden krok. Jeśli stoisz szeroko lub leżysz, prąd może popłynąć przez Twoje nogi i ciało. Złączone stopy minimalizują tę różnicę!
4. **W wodzie i na łódce:** wyjdź z wody natychmiast, zanim burza dotrze nad akwen! Woda dobrze przewodzi prąd, a głowa pływaka stanowi najwyższy punkt nad płaską taflą.
5. **W budynku:** pozostań wewnątrz, z dala od otwartych okien; w starszych budynkach bez sprawnej instalacji odgromowej unikaj kąpieli (rury mogą przewodzić wyładowanie) oraz odłącz wrażliwą elektronikę od sieci.

## Przykłady rozwiązane krok po kroku

### Przykład 1. Natężenie pola i siła działająca na elektron

```derivation
title: 'Przykład 1 – Natężenie pola i siła działająca na elektron'
intro: |
  W pewnym punkcie pola elektrostatycznego na dodatni ładunek próbny $q_0 = +2\text{ nC}$ działa siła $F = 6 \cdot 10^{-5}\text{ N}$ skierowana pionowo w górę.
  a) Oblicz wartość i określ kierunek natężenia pola $\vec{E}$ w tym punkcie.
  b) Jaką siłą i w którą stronę to samo pole zadziała na pojedynczy elektron umieszczony w tym punkcie?
steps:
  - label: 'Krok 1 – Zamiana jednostki ładunku próbnego na SI'
    text: 'Przedrostek nano ($\text{n}$) oznacza $10^{-9}$, więc ładunek $q_0 = 2\text{ nC}$ zapisujemy w kulombach.'
    eq: 'q_0 = 2 \cdot 10^{-9}\text{ C}'
    op: 'Zapisujemy definicję natężenia pola $E = \frac{F}{q_0}$ dla podpunktu a)'
    why: 'Natężenie pola $E$ (od *electric field*) to stosunek siły $F$ (*force*, w niutonach $\text{N}$) do wartości dodatniego ładunku próbnego $q_0$ (*test charge*, w kulombach $\text{C}$).'
  - label: 'Krok 2 – Podstawienie danych liczbowych (podpunkt a)'
    eq: 'E = \frac{6 \cdot 10^{-5}\text{ N}}{2 \cdot 10^{-9}\text{ C}}'
    op: 'Dzielimy liczby i odejmujemy wykładniki potęg dziesiątki ($-5 - (-9) = 4$)'
    why: 'Podczas dzielenia potęg o tej samej podstawie odejmujemy wykładniki – uważaj na podwójny znak minus przy wykładniku $-9$ w mianowniku.'
  - eq: 'E = 3 \cdot 10^4\text{ }\frac{\text{N}}{\text{C}}'
    note: 'To dokładnie $30\,000\text{ N/C}$. Ponieważ ładunek próbny $q_0$ jest dodatni, wektor $\vec{E}$ ma ten sam zwrot co siła $\vec{F}$ – **pionowo w górę**.'
    op: 'Przechodzimy do podpunktu b): wzór na siłę działającą na elektron $F_e = e \cdot E$'
    why: 'Wartość siły w znanym polu wynosi $F = \lvert q \rvert \cdot E$, a wartość ładunku elektronu to ładunek elementarny $\lvert q_e \rvert = e$ (gdzie $e = 1{,}6 \cdot 10^{-19}\text{ C}$).'
  - label: 'Krok 3 – Siła działająca na elektron (podpunkt b)'
    eq: 'F_e = 1{,}6 \cdot 10^{-19}\text{ C} \cdot 3 \cdot 10^4\text{ }\frac{\text{N}}{\text{C}}'
    op: 'Mnożymy współczynniki i dodajemy wykładniki potęg ($-19 + 4 = -15$)'
    why: 'Kulomby ($\text{C}$) w liczniku i mianowniku się skracają, więc otrzymujemy wynik bezpośrednio w niutonach ($\text{N}$).'
  - eq: 'F_e = 4{,}8 \cdot 10^{-15}\text{ N}'
    note: 'Ponieważ elektron ma ładunek **ujemny**, siła $\vec{F}_e$ działa **przeciwnie** do wektora $\vec{E}$, czyli **pionowo w dół**.'
result: 'a) Natężenie pola wynosi $E = 3 \cdot 10^4\text{ N/C}$ ($30\,000\text{ N/C}$) i jest skierowane pionowo w górę; b) na elektron działa siła $F_e = 4{,}8 \cdot 10^{-15}\text{ N}$ skierowana pionowo w dół.'
```

### Przykład 2. Kiedy powietrze przestaje być izolatorem?

```derivation
title: 'Przykład 2 – Kiedy powietrze przestaje być izolatorem?'
intro: 'W suchym powietrzu dochodzi do przeskoku iskry elektrycznej (przebicia powietrza), gdy natężenie pola osiągnie ok. $E = 3 \cdot 10^6\text{ N/C}$. Jaki ładunek punktowy $Q$ wytwarza tak silne pole w odległości $r = 30\text{ cm}$ od siebie?'
steps:
  - label: 'Krok 1 – Przeliczenie odległości na metry i obliczenie $r^2$'
    text: 'Zamieniamy odległość $r = 30\text{ cm}$ na metry ($r = 0{,}3\text{ m}$) i podnosimy do kwadratu.'
    eq: 'r^2 = (0{,}3\text{ m})^2 = 0{,}09\text{ m}^2'
    note: 'W notacji wykładniczej zapisujemy to jako $r^2 = 9 \cdot 10^{-2}\text{ m}^2$.'
    op: 'Zapisujemy wzór na natężenie pola ładunku punktowego'
    why: 'Dla ładunku punktowego w powietrzu natężenie $E$ (*electric field*) zależy od stałej elektrostatycznej $k \approx 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$, wartości ładunku źródłowego $\lvert Q \rvert$ (*quantity*) i kwadratu odległości $r$ (*radius*).'
  - label: 'Krok 2 – Przekształcenie wzoru względem $\lvert Q \rvert$'
    eq: 'E = k \cdot \frac{\lvert Q \rvert}{r^2}'
    op: 'Mnożymy obie strony przez $r^2$ i dzielimy przez stałą $k$'
    why: 'Najpierw przekształcamy wzór na symbolach, aby wyizolować szukany ładunek $\lvert Q \rvert$ i uniknąć przedwczesnego zaokrąglania.'
  - eq: '\lvert Q \rvert = \frac{E \cdot r^2}{k}'
    op: 'Podstawiamy dane liczbowe z jednostkami układu SI'
    why: 'Zapis $r^2 = 9 \cdot 10^{-2}\text{ m}^2$ pozwala od razu skrócić czynnik $9$ ze stałą $k = 9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$.'
  - label: 'Krok 3 – Obliczenie wartości ładunku'
    eq: '\lvert Q \rvert = \frac{3 \cdot 10^6\text{ }\frac{\text{N}}{\text{C}} \cdot 9 \cdot 10^{-2}\text{ m}^2}{9 \cdot 10^9\text{ }\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}}'
    op: 'Skracamy $9$ oraz łączymy potęgi dziesiątki ($6 - 2 - 9 = -5$)'
    why: 'Jednostki $\text{N}$ i $\text{m}^2$ skracają się, a $\frac{1/\text{C}}{1/\text{C}^2} = \text{C}$, więc wynik ma jednostkę kulomba ($\text{C}$).'
  - eq: '\lvert Q \rvert = 3 \cdot 10^{-5}\text{ C}'
    note: 'Ponieważ $1\text{ }\mu\text{C} = 10^{-6}\text{ C}$, odpowiada to wartości $30\text{ }\mu\text{C}$.'
result: 'Wystarczy zaledwie $\lvert Q \rvert = 3 \cdot 10^{-5}\text{ C}$ ($30\text{ }\mu\text{C}$) skupione w jednym punkcie, by w promieniu $30\text{ cm}$ powietrze zaczęło się jonizować!'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Ładunek ujemny w polu jednorodnym'
prompt: 'Między dwiema równoległymi metalowymi płytami panuje jednorodne pole elektrostatyczne o natężeniu $E = 4\,000\text{ N/C}$, skierowane poziomo w prawo. W polu tym umieszczono małą kulkę o ładunku $q = -5\text{ }\mu\text{C}$. Oblicz wartość siły działającej na kulkę oraz podaj jej zwrot.'
hint: 'Skorzystaj ze wzoru $F = \lvert q \rvert \cdot E$. Pamiętaj o zamianie $\mu\text{C}$ na $10^{-6}\text{ C}$ oraz o tym, jak znak minus wpływa na zwrot siły.'
steps:
  - label: 'Krok 1 – Zapisanie danych w jednostkach SI'
    text: 'Przedrostek mikro ($\mu$) oznacza $10^{-6}$, a natężenie pola zapisujemy jako $E = 4 \cdot 10^3\text{ N/C}$.'
    eq: '\lvert q \rvert = 5 \cdot 10^{-6}\text{ C}'
    op: 'Stosujemy wzór na wartość siły w polu elektrostatycznym'
    why: 'Z definicji natężenia $E = \frac{F}{\lvert q \rvert}$ po pomnożeniu przez $\lvert q \rvert$ otrzymujemy $F = \lvert q \rvert \cdot E$ ($F$ – *force*, $q$ – *charge*, $E$ – *electric field*). Znak ładunku pomijamy w wartości bezwzględnej, a wykorzystamy go przy wyznaczaniu zwrotu.'
  - label: 'Krok 2 – Podstawienie danych do wzoru'
    eq: 'F = \lvert q \rvert \cdot E'
    op: 'Wstawiamy $\lvert q \rvert$ w kulombach oraz $E$ w $\text{N/C}$'
    why: 'Jednostki $\text{C}$ skracają się w iloczynie, co daje siłę bezpośrednio w niutonach ($\text{N}$).'
  - eq: 'F = 5 \cdot 10^{-6}\text{ C} \cdot 4 \cdot 10^3\text{ }\frac{\text{N}}{\text{C}}'
    op: 'Mnożymy liczby ($5 \cdot 4 = 20$) i dodajemy wykładniki ($-6 + 3 = -3$)'
    why: 'Otrzymujemy $20 \cdot 10^{-3}\text{ N}$, czyli dokładnie $0{,}02\text{ N}$.'
  - label: 'Krok 3 – Wynik i zwrot siły'
    eq: 'F = 0{,}02\text{ N}'
    note: 'Ponieważ ładunek kulki jest **ujemny** ($q < 0$), siła działa **przeciwnie** do wektora natężenia pola $\vec{E}$, czyli poziomo w **lewo**.'
result: 'Na kulkę działa siła elektrostatyczna o wartości $F = 0{,}02\text{ N}$ skierowana poziomo w **lewo**.'
```

```reveal
title: 'Zadanie 2: Telefon w folii aluminiowej a telefon w aucie'
prompt: 'Jeśli szczelnie owiniesz smartfon folią aluminiową i spróbujesz na niego zadzwonić z innego aparatu, połączenie nie dotrze – telefon straci zasięg. Dlaczego jednak bez problemu rozmawiasz przez telefon w samochodzie, skoro metalowe nadwozie auta też jest klatką Faradaya?'
hint: 'Zastanów się, z czego zrobione są okna samochodu i jak ich rozmiar ma się do długości fal telefonii komórkowej (kilkanaście centymetrów).'
answer: 'Szczelna folia aluminiowa tworzy zamkniętą klatkę Faradaya, która blokuje fale elektromagnetyczne sieci komórkowej (prądy wyindukowane w folii znoszą pole fali w środku). Samochód ma jednak duże szklane okna – są one wielokrotnie większe od długości fal telefonii komórkowej (rzędu $10$–$30\text{ cm}$), więc sygnał bez trudu wnika przez szyby. Mimo to ciągła metalowa rama i dach nadal skutecznie pełnią rolę klatki Faradaya wobec wyładowania piorunowego, odprowadzając prąd po zewnętrznej powierzchni karoserii.'
```

## Dopasuj sytuację w czasie burzy do fizycznego wyjaśnienia

```match
title: 'Fizyka bezpieczeństwa w czasie burzy'
pairs:
  - { left: 'Pozostanie w zamkniętym aucie z metalowym dachem', right: 'nadwozie działa jak klatka Faradaya – prąd płynie po zewnątrz, $E_{\text{wewn}} = 0$' }
  - { left: 'Kucnięcie na otwartym polu ze złączonymi stopami', right: 'obniżenie sylwetki i uniknięcie groźnego napięcia krokowego w gruncie' }
  - { left: 'Zejście ze szczytu góry i oddalenie się od samotnego drzewa', right: 'nad wysokimi, ostrymi obiektami linie pola zagęszczają się najsilniej' }
  - { left: 'Natychmiastowe wyjście z jeziora na brzeg', right: 'woda dobrze przewodzi prąd, a głowa pływaka jest najwyższym punktem na tafli' }
  - { left: 'Zamontowanie piorunochronu na dachu budynku', right: 'przechwycenie wyładowania i bezpieczne odprowadzenie ładunku do ziemi' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się: pole elektrostatyczne i klatka Faradaya'
questions:
  - question: 'Dlaczego dwie linie pola elektrostatycznego NIGDY nie mogą się ze sobą przeciąć?'
    options:
      - text: 'Gdyby się przecięły, w punkcie przecięcia wektor siły wypadkowej na ładunek próbny musiałby wskazywać jednocześnie dwa różne kierunki, co jest fizycznie niemożliwe.'
        correct: true
      - text: 'Bo linie pola są materialnymi nitkami, które się odpychają.'
        feedback: 'Linie pola nie są materialnymi nitkami – to graficzny sposób przedstawiania kierunku wektora $\vec{E}$ w przestrzeni.'
      - text: 'Mogą się przecinać, ale tylko wtedy, gdy pole jest bardzo silne.'
        feedback: 'Nawet w najsilniejszym polu wektor natężenia w każdym punkcie ma dokładnie jeden zwrot, więc linie nigdy się nie krzyżują.'
  - question: 'Co jest prawdziwą przyczyną bezpieczeństwa pasażerów w samochodzie z metalowym dachem podczas uderzenia pioruna?'
    options:
      - text: 'Efekt klatki Faradaya: metalowe nadwozie ekranuje wnętrze, a prąd spływa po zewnętrznej powierzchni karoserii do ziemi.'
        correct: true
      - text: 'Gumowe opony całkowicie zatrzymują ładunek i nie pozwalają piorunowi uderzyć w auto.'
        feedback: 'Piorun pokonał wcześniej kilometry powietrza – kilkanaście centymetrów mokrej gumy nie stanowi dla niego przeszkody.'
      - text: 'Powietrze w kabinie jest nieruchome, więc nie ma w nim ładunków elektrycznych.'
        feedback: 'Kluczowe nie jest powietrze, lecz przewodząca metalowa obudowa otaczająca kabinę.'
  - question: 'W pewnym punkcie pola elektrostatycznego o natężeniu $E = 2\,500\text{ N/C}$ umieszczono ładunek próbny $q_0 = +4\text{ }\mu\text{C}$. Jaką wartość ma siła działająca na ten ładunek?'
    options:
      - text: '$0{,}01\text{ N}$'
        correct: true
      - text: '$10\text{ N}$'
        feedback: 'Pamiętaj o zamianie mikrokulombów na kulomby: $4\text{ }\mu\text{C} = 4 \cdot 10^{-6}\text{ C}$.'
      - text: '$625\text{ N}$'
        feedback: 'Siłę obliczamy mnożąc $F = q_0 \cdot E$, a nie dzieląc $E$ przez $q_0$.'
    explanation: |
      Przekształcamy definicję natężenia pola $E = \frac{F}{q_0}$ względem siły:

      $$
      F = q_0 \cdot E
      $$

      Po zamianie $4\text{ }\mu\text{C}$ na $4 \cdot 10^{-6}\text{ C}$ podstawiamy dane z jednostkami:

      $$
      F = 4 \cdot 10^{-6}\text{ C} \cdot 2{,}5 \cdot 10^3\text{ }\frac{\text{N}}{\text{C}}
      $$

      Po wykonaniu mnożenia otrzymujemy:

      $$
      F = 0{,}01\text{ N}
      $$
  - question: 'Jak zmienia się natężenie pola elektrostatycznego $E$ w danym punkcie, jeśli włożymy tam ładunek próbny o wartości trzy razy większej?'
    options:
      - text: 'Nie zmienia się – natężenie pola jest własnością przestrzeni wytworzoną przez ładunki źródłowe, a nie przez ładunek próbny.'
        correct: true
      - text: 'Rośnie trzykrotnie.'
        feedback: 'Trzykrotnie rośnie siła $F$, ale w ilorazie $E = F/q_0$ trójki się skracają!'
      - text: 'Maleje trzykrotnie.'
        feedback: 'Gdy rośnie $q_0$, proporcjonalnie rośnie także siła $F$, więc iloraz $F/q_0$ pozostaje stały.'
```

## Podsumowanie

- **Pole elektrostatyczne** (*electric field*) to realna właściwość przestrzeni wokół każdego ładunku; jego siłę w danym punkcie mierzy **natężenie** $\vec{E} = \frac{\vec{F}}{q_0}$ (w $\text{N/C}$), które nie zależy od ładunku próbnego $q_0$.
- **Linie pola** wychodzą z ładunków dodatnich ($+$), wchodzą do ujemnych ($-$), nigdy się nie przecinają, a ich zagęszczenie informuje o wartości natężenia $E$. Równoległe, równo rozmieszczone linie oznaczają **pole jednorodne**.
- W **klatce Faradaya** swobodne elektrony w metalowej powłoce przesuwają się natychmiast tak, że ich własne pole dokładnie znosi pole zewnętrzne wewnątrz klatki ($E_{\text{wewn}} = 0$).
- Podczas burzy samochód z metalowym dachem chroni **dzięki klatce Faradaya, a nie gumowym oponom**. Na otwartej przestrzeni należy unikać samotnych obiektów, wyjść z wody i w razie konieczności kucnąć ze **złączonymi stopami** (ochrona przed napięciem krokowym).
