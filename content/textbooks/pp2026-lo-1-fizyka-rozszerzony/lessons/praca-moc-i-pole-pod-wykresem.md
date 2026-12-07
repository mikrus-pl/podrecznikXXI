---
title: 'Praca siły stałej i zmiennej, moc chwilowa i średnia oraz pole pod wykresem'
requirements: ["II.20", "II.21", "II.22"]
minutes: 45
status: recenzja
goals:
  - zastosujesz ogólny wzór $W = F s \cos\alpha$ i zinterpretujesz fizyczny sens pracy dodatniej, zerowej oraz ujemnej dla różnych sił działających na ciało,
  - obliczysz pracę siły zmiennej (w tym siły rozciągającej sprężynę) jako pole pod wykresem $F_x(x)$ oraz pracę urządzenia jako pole pod wykresem mocy $P(t)$,
  - wyprowadzisz i zastosujesz wzór na moc chwilową $P = F v \cos\alpha$ w zadaniach z dźwigiem lub pojazdem jadącym ze stałą prędkością,
  - zdefiniujesz sprawność urządzenia mechanicznego $\eta$, obliczysz sprawność układu połączonego szeregowo $\eta = \eta_1 \cdot \eta_2$ i wyjaśnisz, dlaczego w rzeczywistych maszynach zawsze $\eta < 100\%$.
keywords: [praca mechaniczna, znak pracy, praca siły zmiennej, sprężyna, pole pod wykresem, moc średnia, moc chwilowa, sprawność mechaniczna, dżul, wat]
---

## Dlaczego trzymanie ciężkiego plecaka męczy, choć praca mechaniczna wynosi zero?

W języku potocznym „pracą” nazywamy każdy wysiłek – noszenie zakupów po płaskim chodniku, trzymanie sztangi nad głową albo wielogodzinne siedzenie nad zadaniami. W fizyce słowo **praca** ma jednak znacznie bardziej precyzyjne i bezlitosne znaczenie: jest miarą **ilości energii mechanicznej przekazywanej ciału przez działającą na nie siłę**. Jeśli plecak stoi nieruchomo w powietrzu albo jedzie równym tempem po poziomym chodniku, jego energia mechaniczna wcale się nie zmienia – więc praca mechaniczna siły ręki nad plecakiem wynosi dokładnie **zero**!

Na poziomie rozszerzonym spotykasz także sytuacje wykraczające poza najprostszy wzór $W = F \cdot s$: siła może działać pod kątem ostrym albo rozwartym (wtedy praca może być ujemna!), wartość siły może zmieniać się wzdłuż drogi (jak przy rozciąganiu sprężyny), a urządzenia techniczne mają zmienną moc w czasie i nigdy nie zamieniają $100\%$ dostarczonej energii w użyteczną pracę. W tej lekcji opanujesz cały zestaw tych narzędzi krok po kroku.

```recap
title: Zanim zaczniesz – odśwież podstawy pracy, mocy, składowych wektorów i cosinusa
prompt: Wybierz kartę, jeśli chcesz przypomnieć sobie definicję pracy i mocy z kursu podstawowego, rozkład siły na składowe albo wartości funkcji cosinus.
tabs:
  - label: Praca i moc – fundamenty
    text: 'Gdy stała siła $F$ działa dokładnie wzdłuż kierunku i zgodnie ze zwrotem przemieszczenia $s$, wykonuje pracę $W = F \cdot s$ (jednostka: $1\ \text{J} = 1\ \text{N}\cdot\text{m}$). Moc średnia to szybkość wykonywania pracy: $P_{\text{śr}} = \frac{W}{\Delta t}$ (jednostka: $1\ \text{W} = 1\ \text{J/s}$).'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o pracy i mocy w fizyce
  - label: Rozkład wektora siły na składowe
    text: 'Wektor siły $\vec{F}$ nachylony pod kątem $\alpha$ do kierunku ruchu rozkładamy na dwie prostopadłe składowe: równoległą do przesunięcia $F_{\parallel} = F\cos\alpha$ oraz prostopadłą do przesunięcia $F_{\perp} = F\sin\alpha$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o wektorach i rozkładzie na składowe
  - label: Cosinus kąta ostrego
    text: 'Dla kątów ostrych najczęściej używanych w zadaniach z mechaniki warto pamiętać dokładne wartości: $\cos 0^\circ = 1$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$, $\cos 45^\circ = \frac{\sqrt{2}}{2}$, $\cos 60^\circ = \frac{1}{2}$ oraz $\cos 90^\circ = 0$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o trygonometrii kąta ostrego
  - label: Cosinus kąta rozwartego
    text: 'Dla kąta rozwartego $90^\circ < \alpha \le 180^\circ$ funkcja cosinus przyjmuje wartości **ujemne** i spełnia wzór $\cos(180^\circ - \beta) = -\cos\beta$, np. $\cos 120^\circ = -\frac{1}{2}$ oraz $\cos 180^\circ = -1$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Otwórz lekcję o trygonometrii kąta rozwartego
```

## Praca stałej siły pod kątem i trzy znaki pracy

Wyobraź sobie dziecko ciągnące sanki po poziomym śniegu za sznurek nachylony pod kątem $\alpha$ do poziomu. Całą siłę naciągu sznurka $\vec{F}$ możemy rozłożyć na dwie składowe:
- składową poziomą $F_{\parallel} = F \cos\alpha$, równoległą do wektora przemieszczenia $\Delta\vec{r}$ (to ona ciągnie sanki naprzód!),
- składową pionową $F_{\perp} = F \sin\alpha$, prostopadłą do przemieszczenia (ona jedynie nieco odciąża płozy ze śniegu, ale wcale nie przesuwa sanek w górę).

Praca mechaniczna zależy wyłącznie od tej składowej siły, która działa **wzdłuż przemieszczenia**.

```callout
kind: definicja
title: Praca stałej siły i jednostka dżul w układzie SI
text: |
  **Pracą mechaniczną** $W$ stałej siły $\vec{F}$ działającej na ciało podczas prostoliniowego przemieszczenia $\Delta\vec{r}$ o wartości $s = |\Delta\vec{r}|$ nazywamy wielkość skalarną równą:

  $$
  W = F \cdot s \cdot \cos\alpha
  $$

  gdzie $F = |\vec{F}|$ to wartość siły, $s$ to wartość przemieszczenia punktu przyłożenia siły, a $\alpha \in [0^\circ,\, 180^\circ]$ to kąt zawarty między wektorami $\vec{F}$ i $\Delta\vec{r}$.

  Jednostką pracy w układzie SI jest **dżul** ($\text{J}$):

  $$
  [W] = 1\ \text{J} = 1\ \text{N}\cdot\text{m} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}\cdot\text{m} = 1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^2}
  $$
```

Praca jest **skalarem ze znakiem** (nie ma kierunku ani zwrotu jak wektor, ale może być dodatnia, zerowa albo ujemna). Znak pracy wynika wprost ze znaku $\cos\alpha$ i ma głęboki sens energetyczny:

- **Praca dodatnia ($W > 0$, gdy $0^\circ \le \alpha < 90^\circ$):** składowa siły wzdłuż ruchu jest zgodna ze zwrotem przemieszczenia ($\cos\alpha > 0$). Siła **wspomaga ruch i przekazuje energię** ciału (zwiększa jego energię kinetyczną, jeśli nie równoważą jej inne siły; np. siła ciągu silnika podczas rozpędzania, siła ciężkości podczas swobodnego spadania).
- **Praca zerowa ($W = 0$, gdy $\alpha = 90^\circ$ lub $s = 0$ lub $F = 0$):** siła działa prostopadle do przemieszczenia ($\cos 90^\circ = 0$) albo ciało w ogóle się nie przesuwa ($s = 0$). Siła **nie przekazuje ani nie odbiera energii kinetycznej** ciału. Typowe przykłady sił niewykonujących pracy to:
  * **siła dośrodkowa** w ruchu jednostajnym po okręgu (zawsze prostopadła do prędkości chwilowej!),
  * **siła reakcji podłoża $\vec{N}$** działająca na ciało przesuwające się po płaskim stole albo wzdłuż sztywnej równi pochyłej,
  * **siła ręki** trzymającej ciężką torbę na stałej wysokości podczas stania lub równego marszu po poziomym chodniku.
- **Praca ujemna ($W < 0$, gdy $90^\circ < \alpha \le 180^\circ$):** składowa siły wzdłuż ruchu ma zwrot przeciwny do przemieszczenia ($\cos\alpha < 0$). Siła **przeciwdziała ruchowi** – zmniejsza energię kinetyczną ciała lub (jak tarcie kinetyczne, opór powietrza, siła hamulców czy siła ręki przy powolnym opuszczaniu ciężaru) odbiera energię układowi. Pracę ujemną wykonuje także siła ciężkości podczas podnoszenia albo rzutu ciała pionowo w górę ($\alpha = 180^\circ$), przekazując energię do energii potencjalnej grawitacji.

Przetestuj wszystkie cztery sytuacje z plecakiem w poniższej symulacji – zwróć szczególną uwagę na różnicę między zmianą energii samego plecaka (praca mechaniczna) a ciepłem wydzielanym w mięśniach człowieka.

```scene
model: fizyka/praca-i-moc
title: Kiedy siła wykonuje pracę?
caption: 'Plecak ma masę 10 kg, więc jego ciężar to ok. 100 N ($g = 10\ \text{m/s}^2$). Żółta strzałka to siła ręki, jasna – przesunięcie plecaka. Pasek „ciepło w mięśniach” nie ma skali: pokazuje tylko, że ciepła przybywa.'
height: 460
params: { tryb: praca }
controls:
  - id: sytuacja
    label: Co robisz z plecakiem?
    type: choice
    value: podnoszenie
    options:
      - { value: podnoszenie, label: podnoszę }
      - { value: trzymanie, label: trzymam }
      - { value: niesienie, label: niosę }
      - { value: opuszczanie, label: opuszczam }
  - { id: masa, label: Masa plecaka, type: slider, min: 5, max: 15, step: 1, value: 10, unit: kg }
  - { id: start, label: Start, type: toggle, value: false }
steps:
  - title: Siła ręki
    text: 'Plecak stoi na podłodze. Łapiesz za uchwyt i ciągniesz w górę siłą równą jego ciężarowi: **100 N** (żółta strzałka). Plecak jeszcze się nie przesunął, więc $s = 0$ i praca też wynosi zero.'
    state: { sytuacja: podnoszenie, masa: 10, start: false }
  - title: 'Podnoszenie: siła zgodna z ruchem'
    text: 'Plecak jedzie w górę o **1 m**. Siła działa w tę samą stronę co ruch, więc wykonuje pracę $W = F \cdot s = 100\ \text{N} \cdot 1\ \text{m} = 100\ \text{J}$. Dokładnie o tyle rośnie energia plecaka – fioletowy pasek.'
    state: { sytuacja: podnoszenie, masa: 10, start: true }
  - title: 'Trzymanie: siła jest, drogi nie ma'
    text: 'Stoisz z plecakiem dziesięć minut. Siła wciąż wynosi 100 N, ale plecak nie przesuwa się ani o milimetr: $W = 100\ \text{N} \cdot 0\ \text{m} = 0\ \text{J}$. Energia plecaka się nie zmienia.'
    state: { sytuacja: trzymanie, masa: 10, start: true }
  - title: 'Niesienie: siła prostopadła do ruchu'
    text: 'Idziesz równym krokiem po poziomym chodniku. Siła ręki działa **w górę**, a plecak przesuwa się **w bok** – pod kątem prostym. Plecak nie zyskuje ani wysokości, ani prędkości, więc praca znów wynosi $0\ \text{J}$.'
    state: { sytuacja: niesienie, masa: 10, start: true }
  - title: To dlaczego ręka się męczy?
    text: 'Spójrz na pomarańczowy pasek: rośnie w każdej sytuacji. Żeby utrzymać napięcie, mięśnie zużywają energię chemiczną i zamieniają ją w ciepło w Twoim ciele. Plecak nic z tej energii nie dostaje.'
    focus: cieplo-miesni
    state: { sytuacja: trzymanie, masa: 10, start: true }
  - title: 'Opuszczanie: siła przeciwna do ruchu'
    text: 'Powoli odstawiasz plecak na podłogę. Ręka nadal ciągnie w górę, a plecak jedzie w dół. Siła przeciwna do ruchu **odbiera** ciału energię: $W = -100\ \text{J}$. Tak samo działają tarcie i hamulce. Teraz Ty: zmień masę plecaka.'
    state: { sytuacja: opuszczanie, masa: 10, start: true }
parts:
  - id: plecak
    name: Plecak
    text: 'Ma masę 10 kg, więc Ziemia przyciąga go siłą ok. 100 N. To jego energię śledzimy: rośnie tylko wtedy, gdy siła ręki przesuwa go w górę.'
  - id: sila
    name: Siła ręki
    text: 'Żółta strzałka. Jest skierowana pionowo w górę i równoważy ciężar plecaka (plecak porusza się ruchem jednostajnym albo stoi). Im cięższy plecak, tym dłuższa strzałka.'
  - id: przesuniecie
    name: Przesunięcie
    text: 'Jasna strzałka: droga $s$, o którą przesunął się plecak. Do pracy liczy się tylko przesunięcie wzdłuż kierunku działania siły.'
  - id: wzor-pracy
    name: Praca
    text: 'Siła zgodna z ruchem: $W = F \cdot s$. Brak przesunięcia albo siła prostopadła do ruchu: $W = 0$. Siła przeciwna do ruchu: $W = -F \cdot s$.'
  - id: energia-plecaka
    name: Zmiana energii plecaka
    text: 'Praca to przekaz energii: $W = \Delta E$. Pasek w prawo – plecak zyskał energię potencjalną. Pasek w lewo – stracił ją. Pusty pasek – energia plecaka się nie zmieniła.'
  - id: cieplo-miesni
    name: Ciepło w mięśniach
    text: 'Włókna napiętego mięśnia bez przerwy kurczą się i rozluźniają. Zużywają energię chemiczną z pożywienia i zamieniają ją w ciepło – także wtedy, gdy praca mechaniczna nad plecakiem jest równa zero.'
```

Zanim policzymy pierwszy rozbudowany przykład z siłami działającymi pod różnymi kątami ($60^\circ$, $90^\circ$, $120^\circ$, $180^\circ$), przypomnij sobie regułę znaków funkcji cosinus.

```recap
title: Jak szybko i bezbłędnie wyznaczać cosinus kąta rozwartego?
prompt: Przy obliczaniu pracy sił hamujących działających pod kątem (np. $120^\circ$, $135^\circ$, $150^\circ$, $180^\circ$) zawsze pojawia się cosinus kąta rozwartego. Rozwiń kartę, jeśli chcesz odświeżyć wzór redukcyjny.
tabs:
  - label: Wzór na cosinus kąta rozwartego
    text: 'Dla każdego kąta rozwartego $\alpha \in (90^\circ,\, 180^\circ]$ zachodzi $\cos\alpha = -\cos(180^\circ - \alpha)$. Stąd: $\cos 120^\circ = -\cos 60^\circ = -\frac{1}{2}$, $\cos 135^\circ = -\cos 45^\circ = -\frac{\sqrt{2}}{2}$, $\cos 150^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$ oraz $\cos 180^\circ = -\cos 0^\circ = -1$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Otwórz lekcję o trygonometrii kąta rozwartego
```

### Przykład 1: Praca każdej siły działającej na sanki i praca siły wypadkowej

Gdy na ciało działa jednocześnie kilka stałych sił ($\vec{F}_1, \vec{F}_2, \dots$), całkowitą pracę (pracę siły wypadkowej $\vec{F}_{\text{wyp}}$) możemy policzyć na dwa równoważne sposoby:
1. obliczyć pracę każdej siły z osobna (ze znakiem!) i dodać otrzymane liczby: $W_{\text{wyp}} = W_1 + W_2 + \dots$,
2. najpierw wyznaczyć wektor siły wypadkowej $\vec{F}_{\text{wyp}}$, a potem obliczyć jedną pracę $W_{\text{wyp}} = F_{\text{wyp}}\cdot s \cdot \cos\alpha_{\text{wyp}}$.

Sprawdźmy w poniższym przykładzie, że oba sposoby dają dokładnie ten sam wynik!

```derivation
title: 'Przykład 1: Bilans prac wszystkich sił działających na ciągnięte sanki'
intro: 'Sanki o masie $m = 10\ \text{kg}$ są ciągnięte po poziomym śniegu na drodze $s = 20\ \text{m}$ za sznurek stałą siłą o wartości $F = 40\ \text{N}$ skierowaną pod kątem $\alpha = 60^\circ$ nad poziom. Podczas ruchu na sanki działa stała siła tarcia kinetycznego o wartości $T = 12\ \text{N}$. Przyjmujemy $g = 10\ \text{m/s}^2$. Oblicz: a) pracę każdej z czterech sił działających na sanki oraz ich sumę, b) pracę siły wypadkowej wyznaczonej bezpośrednio.'
parts:
  - label: 'a) Praca każdej siły z osobna i suma prac'
    task: '\begin{gathered}m = 10\ \text{kg},\; s = 20\ \text{m},\; F = 40\ \text{N}\;(\alpha = 60^\circ), \\ T = 12\ \text{N},\; g = 10\ \text{m/s}^2 \implies W_F,\; W_T,\; W_Q,\; W_N =\;?\end{gathered}'
    idea: 'Na sanki działają cztery siły: siła ciągu sznurka $\vec{F}$ (kąt $60^\circ$), tarcie kinetyczne $\vec{T}$ (kąt $180^\circ$), ciężar $\vec{Q}$ (kąt $90^\circ$) oraz reakcja śniegu $\vec{N}$ (kąt $90^\circ$). Najpierw upewniamy się, że sanki nie odrywają się od podłoża ($F\sin 60^\circ \approx 34{,}6\ \text{N} < mg = 100\ \text{N}$, więc $N > 0$), a potem liczymy każdą pracę ze wzoru $W = F_i s \cos\alpha_i$ i sumujemy je ze znakami.'
    steps:
      - label: 'Wzory na pracę każdej z czterech sił'
        eq: '\begin{gathered}W_F = F \cdot s \cdot \cos 60^\circ \\ W_T = T \cdot s \cdot \cos 180^\circ \\ W_Q = m g \cdot s \cdot \cos 90^\circ \\ W_N = N \cdot s \cdot \cos 90^\circ\end{gathered}'
        op: 'Podstawiamy dane ($F = 40\ \text{N}$, $T = 12\ \text{N}$, $s = 20\ \text{m}$) i wartości cosinusów ($\cos 60^\circ = 0{,}50$, $\cos 180^\circ = -1$, $\cos 90^\circ = 0$)'
        why: 'Kontrola jednostek: $\text{N}\cdot\text{m} = \text{J}$. Kąt $60^\circ$ jest ostry ($W_F > 0$), tarcie działa przeciwnie do ruchu pod kątem $180^\circ$ ($W_T < 0$), a siły pionowe $\vec{Q}$ i $\vec{N}$ są prostopadłe do poziomego toru ($W_Q = W_N = 0$).'
      - eq: '\begin{gathered}W_F = 40\ \text{N} \cdot 20\ \text{m} \cdot 0{,}50 = +400\ \text{J} \\ W_T = 12\ \text{N} \cdot 20\ \text{m} \cdot (-1) = -240\ \text{J} \\ W_Q = 0\ \text{J}, \quad W_N = 0\ \text{J}\end{gathered}'
        op: 'Dodajemy prace wszystkich czterech sił z zachowaniem ich znaków'
        why: 'Praca całkowita jest algebraiczną sumą prac poszczególnych sił.'
      - eq: '\begin{gathered}W_{\text{suma}} = W_F + W_T + W_Q + W_N \\ = 400\ \text{J} - 240\ \text{J} + 0 + 0\end{gathered}'
        op: 'Wykonujemy odejmowanie $400 - 240 = +160\ \text{J}$'
        why: 'Siła ciągu dostarczyła sankom $400\ \text{J}$, ale tarcie odebrało $240\ \text{J}$ (zamieniając je w ciepło pod płozami), więc bilans netto wynosi $+160\ \text{J}$.'
    final: '\begin{gathered}W_F = +400\ \text{J},\; W_T = -240\ \text{J}, \\ W_Q = W_N = 0\ \text{J},\; W_{\text{suma}} = +160\ \text{J}\end{gathered}'
  - label: 'b) Sprawdzenie: praca siły wypadkowej'
    task: '\begin{gathered}F_{\text{wyp}, x} = F\cos 60^\circ - T \\ \implies W_{\text{wyp}} = F_{\text{wyp}, x} \cdot s\end{gathered}'
    idea: 'W pionie siły równoważą się ($F_{\text{wyp}, y} = 0$), więc cała siła wypadkowa leży wzdłuż osi poziomej $OX$: obliczamy $F_{\text{wyp}, x} = F\cos 60^\circ - T$ i mnożymy przez $s$.'
    steps:
      - eq: 'F_{\text{wyp}, x} = F\cos 60^\circ - T'
        op: 'Podstawiamy $F = 40\ \text{N}$, $\cos 60^\circ = 0{,}50$ oraz $T = 12\ \text{N}$'
        why: 'Pozioma składowa naciągu sznurka ciągnie sanki w prawo, a tarcie hamuje je w lewo.'
      - eq: '\begin{gathered}F_{\text{wyp}, x} = 40\ \text{N} \cdot 0{,}50 - 12\ \text{N} \\ = 20\ \text{N} - 12\ \text{N} = +8{,}0\ \text{N}\end{gathered}'
        op: 'Obliczamy pracę siły wypadkowej $W_{\text{wyp}} = F_{\text{wyp}, x} \cdot s$ (kąt $0^\circ$, bo $F_{\text{wyp}, x} > 0$)'
        why: 'Siła wypadkowa o wartości $8{,}0\ \text{N}$ jest skierowana zgodnie z kierunkiem ruchu sanek.'
      - eq: '\begin{gathered}W_{\text{wyp}} = F_{\text{wyp}, x} \cdot s \\ = 8{,}0\ \text{N} \cdot 20\ \text{m}\end{gathered}'
        op: 'Mnożymy $8{,}0 \cdot 20 = 160$ i zapisujemy jednostkę $\text{N}\cdot\text{m} = \text{J}$'
        why: 'Otrzymujemy dokładnie ten sam wynik co z sumowania czterech osobnych prac.'
    final: 'W_{\text{wyp}} = +160\ \text{J} = W_{\text{suma}}'
result: 'Obie metody dają identyczną pracę netto $+160\ \text{J}$. Zwróć uwagę: dodatnia praca siły wypadkowej oznacza, że sanki przyspieszają i ich energia kinetyczna rośnie dokładnie o $160\ \text{J}$ (zajmiemy się tym twierdzeniem dokładnie w kolejnej lekcji!).'
```

## Praca siły zmiennej jako pole pod wykresem zależności siły od położenia

Wzór $W = F s \cos\alpha$ obowiązuje wyłącznie wtedy, gdy siła $F$ ma **stałą wartość** na całej drodze $s$. A co zrobić, gdy siła się zmienia w trakcie ruchu – na przykład kiedy rozciągasz sprężynę, napinasz cięciwę łuku albo uruchamiasz silnik o zmiennej sile ciągu?

```scene
model: fizyka/energia-mechaniczna-praca-sily-zmiennej
title: Praca – pole pod wykresem siły
caption: 'Ciało nad wykresem stoi zawsze nad bieżącym $x$ – osie są wspólne. Limonkowe pole to praca. Przycisk przesuwa ciało (albo rozciąga sprężynę) od początku do końca drogi. Wszystkie liczby liczone z modelu.'
height: 470
markers: false
params: { wykres: stala, F: 30, s: 12, k: 500, x1: 0, x2: 6, paski: 0 }
controls:
  - id: wykres
    label: Siła
    type: choice
    options: [{ value: stala, label: stała }, { value: trapez, label: zmienna }, { value: sprezyna, label: sprężyna }]
  - { id: paski, label: Liczba pasków, type: slider, min: 0, max: 40, step: 1, value: 0 }
  - { id: k, label: Współczynnik sprężystości k, type: slider, min: 100, max: 1000, step: 100, value: 500, unit: 'N/m' }
  - { id: x1, label: Wydłużenie początkowe x₁, type: slider, min: 0, max: 8, step: 1, value: 0, unit: cm }
  - { id: x2, label: Wydłużenie końcowe x₂, type: slider, min: 1, max: 10, step: 1, value: 6, unit: cm }
steps:
  - title: Siła stała – prostokąt
    text: 'Siła 30 N przesuwa skrzynię o 12 m. Wykres $F(x)$ to pozioma linia, a figura pod nim – prostokąt o polu $30\ \text{N} \cdot 12\ \text{m} = 360\ \text{J}$. To dokładnie praca $W = F \cdot s$.'
    state: { wykres: stala, paski: 0, rozklad: false, blad: false }
  - title: Siła zmienna – wąskie paski
    text: 'Teraz siła rośnie od zera, przez chwilę jest stała, potem maleje. Dzielimy drogę na 6 pasków po 2 m i w każdym udajemy, że siła jest stała. Suma pól prostokątów (250 J) przybliża pracę.'
    state: { wykres: trapez, paski: 6, rozklad: false, blad: false }
    focus: paski
  - title: Coraz węższe paski
    text: 'Przy 40 paskach prostokąty prawie dokładnie wypełniają figurę pod wykresem. Im węższe paski, tym mniej siła zmienia się w obrębie jednego paska – suma dąży do pola figury.'
    state: { wykres: trapez, paski: 40, rozklad: false, blad: false }
    focus: paski
  - title: Praca to pole figury
    text: 'Pole liczymy z geometrii: trójkąt (60 J) + prostokąt (150 J) + trójkąt (45 J) = **255 J** – jak w przykładzie 2a. To mniej niż 360 J przy stałej sile 30 N, bo na początku i na końcu siła była mniejsza.'
    state: { wykres: trapez, paski: 0, rozklad: false, blad: false }
    focus: pole
  - title: Sprężyna od zera – trójkąt
    text: 'Ręka powoli rozciąga sprężynę $k = 500\ \text{N/m}$. Siła rośnie liniowo: $F = kx$. Od 0 do 6 cm pole pod wykresem to trójkąt: $W = \frac{1}{2}kx^2 = \frac{1}{2} \cdot 500 \cdot 0{,}06^2\ \text{J} = 0{,}9\ \text{J}$.'
    state: { wykres: sprezyna, k: 500, x1: 0, x2: 6, paski: 0, rozklad: false, blad: false }
  - title: Dalsze rozciąganie – trapez
    text: 'Sprężyna jest już wydłużona o 2 cm (siła 10 N). Rozciągamy ją do 6 cm (30 N). Figura pod wykresem to trapez: prostokąt 0,4 J (siła 10 N już na starcie) i trójkąt 0,4 J – razem **0,8 J**.'
    state: { wykres: sprezyna, k: 500, x1: 2, x2: 6, paski: 0, rozklad: true, blad: false }
  - title: Pułapka – zgubiony prostokąt
    text: 'Wzór $\frac{1}{2}k(x_2 - x_1)^2$ daje 0,4 J – to tylko różowy trójkąt. Gubi prostokąt pod spodem, czyli pracę potrzebną dlatego, że sprężyna od początku była napięta.'
    state: { wykres: sprezyna, k: 500, x1: 2, x2: 6, paski: 0, rozklad: false, blad: true }
  - title: Twoja kolej
    text: 'Ustaw rozciąganie od 4 cm do 8 cm przy $k = 500\ \text{N/m}$. Zanim naciśniesz „rozciągnij”, policz pole trapezu, a potem porównaj z rachunkiem nad rysunkiem.'
    state: { wykres: sprezyna, k: 500, x1: 0, x2: 4, paski: 0, rozklad: true, blad: false }
parts:
  - id: cialo
    name: Ciało
    text: 'Skrzynia albo koniec sprężyny. Stoi nad tym miejscem osi $x$, w którym właśnie jest.'
  - id: sila
    name: Siła
    text: 'Żółta strzałka: siła w bieżącym położeniu. Ta sama wartość to wysokość wykresu nad osią $x$.'
  - id: wykres
    name: Wykres F(x)
    text: 'Siła w zależności od położenia. Pole między wykresem a osią $x$ ma jednostkę $\text{N} \cdot \text{m} = \text{J}$.'
  - id: pole
    name: Pole pod wykresem
    text: 'Praca siły na danej drodze. Przy sprężynie rozciąganej od $x_1$ do $x_2$ to trapez: $W = \frac{1}{2}k(x_2^2 - x_1^2)$.'
  - id: paski
    name: Paski
    text: 'Na wąskim pasku siła prawie się nie zmienia, więc jego pole to praca na tym kawałku drogi. Suma pasków przybliża pole.'
  - id: rachunek
    name: Rachunek
    text: 'Siły i praca liczone z bieżących ustawień.'
```

Rozumowanie jest dokładnie takie samo jak przy wyznaczaniu drogi z pola pod wykresem $v(t)$ w kinematyce i popędu z pola pod wykresem $F(t)$ w dynamice:
1. Dzielimy całe przemieszczenie od $x_1$ do $x_2$ na bardzo wiele wąskich odcinków $\Delta x_i$.
2. Na każdym tak wąskim odcinku składowa siły $F_x(x_i)$ prawie się nie zmienia, więc wykonana cząstkowa praca $\Delta W_i \approx F_x(x_i)\,\Delta x_i$ jest równa **polu wąskiego prostokąta** o szerokości $\Delta x_i$ i wysokości $|F_x(x_i)|$ (ze znakiem zgodnym ze znakiem $F_x(x_i)$).
3. Sumując wszystkie wąskie paski, otrzymujemy prostą i uniwersalną regułę geometryczną: **praca zmiennej siły wzdłuż osi $OX$ jest równa polu figury między wykresem $F_x(x)$ a osią $x$** (ze znakiem: pole nad osią $x$ liczymy z plusem, a pole pod osią $x$ – z minusem!).

Najważniejszym zastosowaniem tej reguły jest **rozciąganie lub ściskanie idealnej sprężyny** spełniającej prawo Hooke'a: aby utrzymać sprężynę o współczynniku sprężystości $k\ [\text{N/m}]$ wydłużoną o $x$ względem stanu swobodnego ($x = 0$), trzeba działać zewnętrzną siłą rosnącą liniowo z wydłużeniem:

$$
F(x) = k x
$$

Wykresem zależności $F(x)$ od $x = 0$ do $x$ jest odcinek prostej wychodzący z początku układu współrzędnych. Figura pod tym wykresem to **trójkąt prostokątny** o podstawie $x$ i wysokości $F(x) = kx$, więc praca potrzebna na powolne rozciągnięcie sprężyny od $0$ do $x$ wynosi:

$$
W_{0 \to x} = \frac{1}{2} \cdot x \cdot (kx) = \frac{1}{2} k x^2
$$

Dokładnie tyle energii potencjalnej sprężystości gromadzi się w rozciągniętej sprężynie: $E_{p,\text{spr}} = \frac{1}{2} k x^2$.

```callout
kind: uwaga
title: Pułapka sprężyny – rozciąganie od x₁ do x₂ to pole TRAPEZU!
text: |
  Jeżeli sprężyna jest już rozciągnięta o $x_1 > 0$ i rozciągasz ją dalej do $x_2 > x_1$, to figura pod wykresem $F(x) = kx$ między $x_1$ a $x_2$ **nie jest trójkątem**, lecz **trapezem** o równoległych bokach (siłach) $F_1 = kx_1$ i $F_2 = kx_2$ oraz wysokości (przyroście wydłużenia) $h = x_2 - x_1$:

  $$
  \begin{gathered}
  W_{x_1 \to x_2} = \frac{F_1 + F_2}{2}\,(x_2 - x_1) \\
  = \frac{kx_1 + kx_2}{2}\,(x_2 - x_1) = \frac{1}{2} k \left(x_2^2 - x_1^2\right)
  \end{gathered}
  $$

  **Nigdy nie pisz $\frac{1}{2}k(x_2 - x_1)^2$!** Rozciągnięcie sprężyny od $2\ \text{cm}$ do $6\ \text{cm}$ wymaga znacznie większej pracy niż rozciągnięcie tej samej sprężyny o $4\ \text{cm}$ od zera, ponieważ na odcinku od $2\ \text{cm}$ do $6\ \text{cm}$ sprężyna jest już napięta i stawia dużo większy opór od samego początku!
```

```recap
title: Dwa przypomnienia przed wykresem F(x) i pracą sprężyny
prompt: W poniższym przykładzie łączymy obliczanie pola pod wykresem (znane już z kinematyki) z różnicą kwadratów $x_2^2 - x_1^2$. Rozwiń kartę, jeśli chcesz utrwalić jedno z tych narzędzi.
tabs:
  - label: Różnica kwadratów a kwadrat różnicy
    text: 'Dla dowolnych liczb $x_2 > x_1 > 0$ wyrażenie $x_2^2 - x_1^2 = (x_2 - x_1)(x_2 + x_1)$ jest zawsze **większe** niż $(x_2 - x_1)^2 = (x_2 - x_1)(x_2 - x_1)$. Na przykład dla $x_1 = 2$ i $x_2 = 6$: $6^2 - 2^2 = 36 - 4 = 32$, podczas gdy $(6 - 2)^2 = 16$ (dwa razy mniej!).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Pole pod wykresem jako suma fizyczna
    text: 'Już na wykresie $v(t)$ w ruchu prostoliniowym pole figury pod krzywą dawało przemieszczenie (jednostka $\text{m/s}\cdot\text{s} = \text{m}$). Tu działa dokładnie ta sama geometria: pole pod wykresem $F_x(x)$ ma jednostkę $\text{N}\cdot\text{m} = \text{J}$, czyli daje pracę!'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/ruch-jednostajny-prostoliniowy
    linkLabel: Otwórz lekcję o polu pod wykresem v(t)
```

### Przykład 2: Praca z wykresu trapezowego F(x) i rozciąganie napiętej sprężyny

```derivation
title: 'Przykład 2: Obliczanie pracy siły zmiennej z wykresu oraz dla rozciąganej sprężyny'
intro: 'Rozwiąż dwa zadania z pracą siły zmiennej, pilnując zamiany centymetrów na metry i rozróżnienia pola trapezu od pola trójkąta.'
parts:
  - label: 'a) Praca siły zmiennej z trapezowego wykresu $F_x(x)$'
    task: '\begin{gathered}F_x(x):\; 0 \to 30\ \text{N}\text{ dla } x \in [0;\, 4{,}0\ \text{m}], \\ 30\ \text{N}\text{ dla } x \in [4{,}0;\, 9{,}0\ \text{m}], \\ 30\ \text{N} \to 0\text{ dla } x \in [9{,}0;\, 12{,}0\ \text{m}] \implies W =\;?\end{gathered}'
    idea: 'Wykres siły $F_x(x)$ tworzy nad osią $x$ jeden duży trapez o dolnej podstawie $a = 12{,}0\ \text{m}$, górnej podstawie $b = 9{,}0\ \text{m} - 4{,}0\ \text{m} = 5{,}0\ \text{m}$ i wysokości $F_{\max} = 30\ \text{N}$. Obliczamy jego pole (i dla pewności sprawdzamy podziałem na trójkąt, prostokąt i trójkąt).'
    steps:
      - label: 'Pole trapezu pod wykresem $F_x(x)$'
        eq: 'W = \frac{a + b}{2} \cdot F_{\max}'
        op: 'Wyznaczamy długości obu podstaw trapezu: $a = 12{,}0\ \text{m}$ oraz $b = 9{,}0\ \text{m} - 4{,}0\ \text{m} = 5{,}0\ \text{m}$'
        why: 'Górna podstawa odpowiada odcinkowi, na którym siła była stała ($30\ \text{N}$), a dolna podstawa całemu przemieszczeniu od $0$ do $12{,}0\ \text{m}$.'
      - eq: 'W = \frac{12{,}0\ \text{m} + 5{,}0\ \text{m}}{2} \cdot 30\ \text{N}'
        op: 'Dodajemy podstawy ($12{,}0 + 5{,}0 = 17{,}0\ \text{m}$) i dzielimy wysokość $30\ \text{N}$ przez $2$ ($15\ \text{N}$)'
        why: 'Kontrola jednostek: $\text{m}\cdot\text{N} = \text{J}$.'
      - eq: 'W = 17{,}0\ \text{m} \cdot 15\ \text{N}'
        op: 'Wykonujemy mnożenie $17{,}0 \cdot 15 = 17 \cdot 10 + 17 \cdot 5 = 170 + 85 = 255$'
        why: 'Szybkie sprawdzenie z podziału na trzy figury: trójkąt I ($\frac{1}{2}\cdot 4{,}0\cdot 30 = 60\ \text{J}$) + prostokąt ($5{,}0\cdot 30 = 150\ \text{J}$) + trójkąt II ($\frac{1}{2}\cdot 3{,}0\cdot 30 = 45\ \text{J}$) = $255\ \text{J}$!'
    final: 'W = 255\ \text{J}'
  - label: 'b) Praca przy dalszym rozciąganiu sprężyny od x₁ = 2,0 cm do x₂ = 6,0 cm'
    task: '\begin{gathered}k = 500\ \text{N/m},\; x_1 = 2{,}0\ \text{cm}, \\ x_2 = 6{,}0\ \text{cm} \implies W_{x_1 \to x_2} =\;?\end{gathered}'
    idea: 'Najpierw zamieniamy centymetry na metry (aby zgadzały się z jednostką $k$ w $\text{N/m}$), a następnie stosujemy wzór na pole trapezu pod wykresem $F(x) = kx$: $W_{x_1 \to x_2} = \frac{1}{2}k(x_2^2 - x_1^2)$.'
    steps:
      - label: 'Zamiana jednostek na układ SI i zapis wzoru ogólnego'
        eq: '\begin{gathered}x_1 = 2{,}0\ \text{cm} = 0{,}020\ \text{m} \\ x_2 = 6{,}0\ \text{cm} = 0{,}060\ \text{m} \\ W_{x_1 \to x_2} = \frac{1}{2} k \left(x_2^2 - x_1^2\right)\end{gathered}'
        op: 'Sprawdzamy jednostki i podstawiamy $k = 500\ \text{N/m}$, $x_1 = 0{,}020\ \text{m}$ oraz $x_2 = 0{,}060\ \text{m}$'
        why: 'Jednostka wyrażenia: $\frac{\text{N}}{\text{m}} \cdot \text{m}^2 = \text{N}\cdot\text{m} = \text{J}$.'
      - eq: '\begin{gathered}W_{x_1 \to x_2} = \frac{1}{2} \cdot 500\ \text{N/m} \\ \cdot \left[(0{,}060\ \text{m})^2 - (0{,}020\ \text{m})^2\right]\end{gathered}'
        op: 'Obliczamy iloczyn $\frac{1}{2} \cdot 500 = 250\ \text{N/m}$ oraz kwadraty w nawiasie: $0{,}060^2 = 0{,}0036\ \text{m}^2$ i $0{,}020^2 = 0{,}0004\ \text{m}^2$'
        why: 'Pamiętaj, że $0{,}06 = 6 \cdot 10^{-2}$, więc $(6\cdot 10^{-2})^2 = 36 \cdot 10^{-4} = 0{,}0036$.'
      - eq: '\begin{gathered}W_{x_1 \to x_2} = 250\ \text{N/m} \\ \cdot \left(0{,}0036\ \text{m}^2 - 0{,}0004\ \text{m}^2\right)\end{gathered}'
        op: 'Odejmujemy w nawiasie ($0{,}0036 - 0{,}0004 = 0{,}0032\ \text{m}^2$) i mnożymy przez $250\ \text{N/m}$'
        why: 'Mamy $250 \cdot 0{,}0032 = \frac{1000}{4} \cdot 0{,}0032 = \frac{3{,}2}{4} = 0{,}80$. Sprawdzenie bezpośrednio z trapezu: $F_1 = 10\ \text{N}$, $F_2 = 30\ \text{N}$, więc $\frac{10 + 30}{2}\cdot 0{,}040 = 20 \cdot 0{,}040 = 0{,}80\ \text{J}$!'
    final: 'W_{x_1 \to x_2} = 0{,}80\ \text{J}'
result: 'Gdyby w podpunkcie b) użyć błędnego wzoru $\frac{1}{2}k(x_2 - x_1)^2$, wynik wyniósłby $\frac{1}{2}\cdot 500 \cdot 0{,}040^2 = 0{,}40\ \text{J}$ – dokładnie dwa razy za mało! Różnica kwadratów $x_2^2 - x_1^2$ chroni przed tym klasycznym błędem.'
```

## Moc średnia, moc chwilowa P = Fv cos α i praca z pola pod wykresem P(t)

Dwa dźwigi mogą podnieść tę samą płytę betonową na wysokość $15\ \text{m}$ – oba wykonają **dokładnie taką samą pracę użyteczną** $W = mgh$. Jeśli jednak pierwszy dźwig zrobi to w $30\ \text{s}$, a drugi w $15\ \text{s}$, to drugi dźwig ma dwukrotnie większą **moc**.

```callout
kind: definicja
title: Moc średnia, moc chwilowa i praca z pola pod wykresem P(t)
text: |
  1. **Moc średnia** w przedziale czasu $\Delta t$ to iloraz wykonanej pracy $W$ i czasu $\Delta t$:

  $$
  P_{\text{śr}} = \frac{W}{\Delta t}, \qquad [P] = 1\ \text{W} = 1\ \text{J/s} = 1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^3}
  $$

  2. **Moc chwilowa** stałej lub chwilowej siły $\vec{F}$ działającej na ciało poruszające się z prędkością chwilową $\vec{v}$ (kąt $\alpha$ między $\vec{F}$ i $\vec{v}$): w bardzo krótkim czasie $\Delta t$ przemieszczenie wynosi $\Delta s = v\,\Delta t$, a praca $\Delta W = F\,\Delta s \cos\alpha$. Dzieląc przez $\Delta t$, dostajemy:

  $$
  P = \frac{\Delta W}{\Delta t} = \frac{F \cdot \Delta s \cdot \cos\alpha}{\Delta t} = F v \cos\alpha
  $$

  Gdy siła działa zgodnie z kierunkiem i zwrotem prędkości ($\alpha = 0^\circ$, $\cos 0^\circ = 1$), wzór upraszcza się do niezwykle ważnej postaci:

  $$
  P = F \cdot v
  $$

  3. **Praca jako pole pod wykresem $P(t)$:** jeśli moc urządzenia zmienia się w czasie, to na każdym wąskim przedziale czasu $\Delta t_i$ wykonana praca wynosi $\Delta W_i \approx P(t_i)\,\Delta t_i$. Sumując wszystkie paski, otrzymujemy: **praca wykonana w przedziale czasu od $t_1$ do $t_2$ jest równa polu figury pod wykresem mocy $P(t)$** (jednostka: $\text{W}\cdot\text{s} = \text{J}$).
```

Z wzoru $P = Fv$ wynika praktyczna zagadka znana każdemu kierowcy i rowerzyście: dlaczego podczas wjazdu pod stromą górę redukujemy bieg na niższy? Silnik lub nogi rowerzysty mają określoną maksymalną moc $P_{\max}$. Aby pokonać większy opór grawitacji na podjeździe, potrzebujemy **większej siły napędowej $F$** na kołach – a z równania $F = \frac{P_{\max}}{v}$ wynika, że przy stałej mocy można zwiększyć siłę $F$ wyłącznie kosztem **zmniejszenia prędkości $v$**!

## Sprawność urządzeń mechanicznych i łączenie maszyn szeregowo

W rzeczywistym dźwigu elektrycznym, silniku spalinowym czy przekładni zębatej część dostarczonej energii zawsze zamienia się w niepożądane ciepło (tarcie w łożyskach i kołach zębatych, opór elektryczny uzwojeń, opór powietrza). Dlatego praca użyteczna $W_{\text{uż}}$ (ta, na której nam zależy – na przykład podniesienie ładunku) jest zawsze mniejsza od całkowitej dostarczonej pracy lub energii $W_{\text{całk}}$.

```callout
kind: definicja
title: Sprawność urządzenia mechanicznego i układów szeregowych
text: |
  **Sprawnością** $\eta$ (czyt. *eta*) urządzenia nazywamy stosunek pracy użytecznej $W_{\text{uż}}$ do całkowitej pracy (energii) dostarczonej $W_{\text{całk}}$ – albo równoważnie stosunek mocy użytecznej $P_{\text{uż}}$ do mocy całkowitej (pobieranej) $P_{\text{całk}}$:

  $$
  \eta = \frac{W_{\text{uż}}}{W_{\text{całk}}} = \frac{P_{\text{uż}}}{P_{\text{całk}}} \qquad \left(\text{w procentach: } \eta = \frac{W_{\text{uż}}}{W_{\text{całk}}} \cdot 100\%\right)
  $$

  Sprawność jest liczbą **bezwymiarową** (ułamkiem z przedziału $0 < \eta < 1$, czyli poniżej $100\%$, ponieważ w każdym realnym urządzeniu występują straty na ciepło wskutek tarcia i oporów).

  **Urządzenia połączone szeregowo:** jeśli urządzenie 1 o sprawności $\eta_1$ napędza urządzenie 2 o sprawności $\eta_2$ (np. silnik elektryczny napędza przekładnię dźwigu), to na wyjściu pierwszego urządzenia dostajemy $W_1 = \eta_1 W_{\text{całk}}$, a na wyjściu drugiego $W_{\text{uż}} = \eta_2 W_1 = \eta_2 \eta_1 W_{\text{całk}}$. Sprawność całkowita jest więc **iloczynem sprawności** (nigdy ich średnią ani sumą!):

  $$
  \eta = \eta_1 \cdot \eta_2
  $$
```

### Przykład 3: Dźwig o zadanej mocy pobieranej i sprawności podnoszący ładunek ze stałą prędkością

```derivation
title: 'Przykład 3: Moc użyteczna, prędkość podnoszenia i zużycie energii dźwigu'
intro: 'Dźwig budowlany pobiera z sieci elektrycznej moc całkowitą $P_{\text{całk}} = 15\ \text{kW}$ i pracuje ze sprawnością $\eta = 80\%$. Dźwig podnosi pionowo w górę betonową belkę o masie $m = 2{,}4\ \text{t}$ ze **stałą prędkością** $v$. Przyjmujemy $g = 10\ \text{m/s}^2$ i zaniedbujemy opór powietrza. Oblicz: a) moc użyteczną $P_{\text{uż}}$ dźwigu, b) stałą prędkość podnoszenia $v$, c) czas podnoszenia na wysokość $h = 15\ \text{m}$ oraz całkowitą energię elektryczną $W_{\text{całk}}$ pobraną przez silnik.'
parts:
  - label: 'a) Moc użyteczna dźwigu'
    task: '\begin{gathered}P_{\text{całk}} = 15\ \text{kW}, \\ \eta = 80\% = 0{,}80 \implies P_{\text{uż}} =\;?\end{gathered}'
    idea: 'Przekształcamy definicję sprawności $\eta = \frac{P_{\text{uż}}}{P_{\text{całk}}}$ względem $P_{\text{uż}}$ i zamieniamy kilowaty na waty.'
    steps:
      - eq: '\eta = \frac{P_{\text{uż}}}{P_{\text{całk}}}'
        op: 'Mnożymy obie strony przez $P_{\text{całk}}$'
        why: 'Wyznaczamy szukaną moc użyteczną na literach.'
      - eq: 'P_{\text{uż}} = \eta \cdot P_{\text{całk}}'
        op: 'Podstawiamy $\eta = 0{,}80$ oraz $P_{\text{całk}} = 15\ \text{kW} = 15\,000\ \text{W}$'
        why: 'Sprawność w rachunkach zapisujemy zawsze jako ułamek dziesiętny ($80\% = 0{,}80$), aby nie popełnić błędu o czynnik $100$.'
      - eq: 'P_{\text{uż}} = 0{,}80 \cdot 15\,000\ \text{W}'
        op: 'Wykonujemy mnożenie $0{,}80 \cdot 15\,000 = 12\,000\ \text{W}$'
        why: 'Z każdych $15\ \text{kW}$ pobieranych z sieci dokładnie $12\ \text{kW}$ idzie na podnoszenie belki, a pozostałe $3\ \text{kW}$ zamienia się w ciepło w silniku i przekładni.'
    final: 'P_{\text{uż}} = 12\,000\ \text{W} = 12\ \text{kW}'
  - label: 'b) Stała prędkość podnoszenia belki'
    task: '\begin{gathered}P_{\text{uż}} = 12\,000\ \text{W}, \\ m = 2400\ \text{kg},\; g = 10\ \text{m/s}^2 \implies v =\;?\end{gathered}'
    idea: 'Ponieważ belka jedzie w górę ze stałą prędkością, z I zasady dynamiki siła naciągu liny równoważy ciężar ($F = mg$). Z wzoru na moc chwilową $P_{\text{uż}} = Fv = mgv$ wyznaczamy $v$.'
    steps:
      - eq: 'P_{\text{uż}} = F \cdot v = m g v'
        op: 'Dzielimy obie strony przez ciężar belki $mg > 0$'
        why: 'Kąt między skierowaną w górę siłą liny a skierowaną w górę prędkością wynosi $0^\circ$ ($\cos 0^\circ = 1$). Ruch jest jednostajny, więc $F = mg$.'
      - eq: 'v = \frac{P_{\text{uż}}}{m g}'
        op: 'Zamieniamy masę na kilogramy ($m = 2{,}4\ \text{t} = 2400\ \text{kg}$), sprawdzamy jednostki i podstawiamy dane'
        why: 'Kontrola jednostek: $\frac{\text{W}}{\text{kg}\cdot\text{m/s}^2} = \frac{\text{J/s}}{\text{N}} = \frac{\text{N}\cdot\text{m/s}}{\text{N}} = \text{m/s}$.'
      - eq: '\begin{gathered}v = \frac{12\,000\ \text{W}}{2400\ \text{kg} \cdot 10\ \text{m/s}^2} \\ = \frac{12\,000\ \text{W}}{24\,000\ \text{N}}\end{gathered}'
        op: 'Skracamy ułamek $\frac{12\,000}{24\,000} = \frac{1}{2} = 0{,}50$'
        why: 'Otrzymujemy realistyczną, bezpieczną prędkość pracy dużego dźwigu budowlanego.'
    final: 'v = 0{,}50\ \text{m/s}'
  - label: 'c) Czas podnoszenia na 15 m i całkowita energia pobrana z sieci'
    task: '\begin{gathered}h = 15\ \text{m},\; v = 0{,}50\ \text{m/s}, \\ P_{\text{całk}} = 15\,000\ \text{W} \implies \Delta t,\; W_{\text{całk}} =\;?\end{gathered}'
    idea: 'W ruchu jednostajnym czas obliczamy z $\Delta t = \frac{h}{v}$, a całkowitą energię pobraną z sieci ze wzoru $W_{\text{całk}} = P_{\text{całk}}\cdot \Delta t$.'
    steps:
      - eq: '\begin{gathered}\Delta t = \frac{h}{v} \\ = \frac{15\ \text{m}}{0{,}50\ \text{m/s}} = 30\ \text{s}\end{gathered}'
        op: 'Obliczamy całkowitą energię elektryczną ze wzoru $W_{\text{całk}} = P_{\text{całk}} \cdot \Delta t$'
        why: 'Mnożenie mocy pobieranej (w watach) przez czas (w sekundach) daje całkowitą dostarczoną energię w dżulach.'
      - eq: '\begin{gathered}W_{\text{całk}} = P_{\text{całk}} \cdot \Delta t \\ = 15\,000\ \text{W} \cdot 30\ \text{s}\end{gathered}'
        op: 'Wykonujemy mnożenie $15\,000 \cdot 30 = 450\,000\ \text{J} = 450\ \text{kJ}$'
        why: 'Sprawdzenie przez sprawność: użyteczny wzrost energii potencjalnej wynosi $W_{\text{uż}} = mgh = 2400 \cdot 10 \cdot 15 = 360\,000\ \text{J} = 360\ \text{kJ}$, a $\frac{360\ \text{kJ}}{450\ \text{kJ}} = 0{,}80 = 80\%$!'
    final: '\Delta t = 30\ \text{s}, \quad W_{\text{całk}} = 450\ \text{kJ}'
result: 'Dźwig o mocy użytecznej $12\ \text{kW}$ podnosi belkę $2{,}4\ \text{t}$ ze stałą prędkością $0{,}50\ \text{m/s}$, więc na wysokość $15\ \text{m}$ wciąga ją w $30\ \text{s}$, pobierając $450\ \text{kJ}$ energii elektrycznej ($360\ \text{kJ}$ trafia w energię potencjalną belki, a $90\ \text{kJ}$ rozprasza się jako ciepło).'
```

## Zadania do samodzielnej próby

Rozwiąż trzy zadania samodzielnie – pamiętaj o zapisywaniu wzorów najpierw na literach, pilnowaniu znaku cosinusa oraz zamianie wszystkich jednostek do układu SI przed podstawieniem liczb.

```reveal
title: 'Zadanie 1: Praca ujemna – holownik wyhamowujący barkę pod kątem rozwartym'
prompt: 'Holownik wyhamowuje dryfującą naprzód barkę, ciągnąc linę stałą siłą o wartości $F = 600\ \text{N}$ skierowaną pod kątem rozwartym $\alpha = 120^\circ$ względem wektora przemieszczenia barki. Barka przesunęła się naprzód o $s = 50\ \text{m}$. Oblicz pracę $W$ wykonaną przez siłę liny nad barką i zinterpretuj jej znak.'
hint: 'Użyj wzoru $W = F s \cos\alpha$. Pamiętaj, że $\cos 120^\circ = -\cos(180^\circ - 120^\circ) = -\cos 60^\circ = -0{,}50$.'
idea: 'Podstawiamy dane do ogólnego wzoru na pracę stałej siły $W = F s \cos\alpha$, wyznaczając najpierw ujemną wartość $\cos 120^\circ$.'
steps:
  - eq: 'W = F \cdot s \cdot \cos\alpha'
    op: 'Wyznaczamy wartość $\cos 120^\circ = -\cos(180^\circ - 120^\circ) = -\cos 60^\circ = -0{,}50$ i podstawiamy dane z jednostkami'
    why: 'Kąt $120^\circ$ leży w drugiej ćwiartce ($90^\circ < 120^\circ \le 180^\circ$), więc składowa siły wzdłuż kierunku ruchu barki jest ujemna (skierowana wstecz).'
  - eq: 'W = 600\ \text{N} \cdot 50\ \text{m} \cdot \left(-0{,}50\right)'
    op: 'Mnożymy $600 \cdot 50 = 30\,000\ \text{N}\cdot\text{m} = 30\,000\ \text{J}$'
    why: 'Zapisujemy jednostkę $\text{N}\cdot\text{m}$ jako dżule ($\text{J}$).'
  - eq: 'W = 30\,000\ \text{J} \cdot \left(-0{,}50\right)'
    op: 'Bierzemy połowę ze znakiem minus: $-15\,000\ \text{J} = -15\ \text{kJ}$'
    why: 'Znak minus potwierdza, że siła holownika hamuje barkę.'
final: 'W = -15\,000\ \text{J} = -15\ \text{kJ}'
result: 'Siła liny wykonała pracę ujemną równą $-15\ \text{kJ}$, co oznacza, że odebrała dryfującej barce dokładnie $15\ \text{kJ}$ energii kinetycznej.'
```

```reveal
title: 'Zadanie 2: Praca z wykresu zależności mocy od czasu P(t) oraz moc średnia'
prompt: 'Wyciągarka elektryczna pracuje przez $20\ \text{s}$. Jej moc użyteczna $P(t)$ rośnie liniowo od $0$ do $4{,}0\ \text{kW}$ w czasie od $t = 0$ do $t = 6{,}0\ \text{s}$, utrzymuje stałą wartość $4{,}0\ \text{kW}$ od $t = 6{,}0\ \text{s}$ do $t = 16\ \text{s}$, a następnie maleje liniowo od $4{,}0\ \text{kW}$ do $0$ od $t = 16\ \text{s}$ do $t = 20\ \text{s}$. Oblicz: a) całkowitą pracę użyteczną $W$ wykonaną przez wyciągarkę w ciągu tych $20\ \text{s}$, b) średnią moc użyteczną $P_{\text{śr}}$ wyciągarki w całym tym przedziale czasu.'
hint: 'Praca to pole figury pod wykresem $P(t)$! Wykres tworzy trapez o dolnej podstawie $20\ \text{s}$, górnej podstawie $16\ \text{s} - 6{,}0\ \text{s} = 10\ \text{s}$ i wysokości $4000\ \text{W}$.'
parts:
  - label: 'a) Całkowita praca użyteczna jako pole pod wykresem P(t)'
    task: '\begin{gathered}a = 20\ \text{s},\; b = 10\ \text{s}, \\ P_{\max} = 4000\ \text{W} \implies W =\;?\end{gathered}'
    idea: 'Obliczamy pole trapezu ograniczonego wykresem $P(t)$ i osią czasu $t$, zamieniając wcześniej kilowaty na waty.'
    steps:
      - eq: 'W = \frac{a + b}{2} \cdot P_{\max}'
        op: 'Podstawiamy $a = 20\ \text{s}$, $b = 16\ \text{s} - 6{,}0\ \text{s} = 10\ \text{s}$ oraz $P_{\max} = 4{,}0\ \text{kW} = 4000\ \text{W}$'
        why: 'Kontrola jednostek: $\text{s}\cdot\text{W} = \text{s}\cdot\frac{\text{J}}{\text{s}} = \text{J}$.'
      - eq: 'W = \frac{20\ \text{s} + 10\ \text{s}}{2} \cdot 4000\ \text{W}'
        op: 'Obliczamy średnią długość podstaw $\frac{20\ \text{s} + 10\ \text{s}}{2} = 15\ \text{s}$'
        why: 'Sprawdzenie przez podział na trzy figury: trójkąt I ($\frac{1}{2}\cdot 6{,}0\cdot 4000 = 12\ \text{kJ}$) + prostokąt ($10\cdot 4000 = 40\ \text{kJ}$) + trójkąt II ($\frac{1}{2}\cdot 4{,}0\cdot 4000 = 8\ \text{kJ}$) = $60\ \text{kJ}$.'
      - eq: 'W = 15\ \text{s} \cdot 4000\ \text{W}'
        op: 'Wykonujemy mnożenie $15 \cdot 4000 = 60\,000\ \text{J} = 60\ \text{kJ}$'
        why: 'Otrzymujemy całkowitą pracę użyteczną wyciągarki.'
    final: 'W = 60\,000\ \text{J} = 60\ \text{kJ}'
  - label: 'b) Średnia moc użyteczna w całym czasie 20 s'
    task: '\begin{gathered}W = 60\,000\ \text{J}, \\ \Delta t = 20\ \text{s} \implies P_{\text{śr}} =\;?\end{gathered}'
    idea: 'Dzielimy całkowitą wykonaną pracę $W$ przez całkowity czas pracy $\Delta t = 20\ \text{s}$.'
    steps:
      - eq: 'P_{\text{śr}} = \frac{W}{\Delta t}'
        op: 'Podstawiamy $W = 60\,000\ \text{J}$ oraz $\Delta t = 20\ \text{s}$'
        why: 'Jednostka $\frac{\text{J}}{\text{s}} = \text{W}$.'
      - eq: 'P_{\text{śr}} = \frac{60\,000\ \text{J}}{20\ \text{s}}'
        op: 'Dzielimy $60\,000$ przez $20$'
        why: 'Średnia moc ($3{,}0\ \text{kW}$) jest mniejsza od maksymalnej ($4{,}0\ \text{kW}$), ponieważ przez połowę czasu ($6{,}0\ \text{s} + 4{,}0\ \text{s} = 10\ \text{s}$ z $20\ \text{s}$) urządzenie pracowało z mocą mniejszą od maksymalnej.'
    final: 'P_{\text{śr}} = 3000\ \text{W} = 3{,}0\ \text{kW}'
result: 'Wyciągarka wykonała $60\ \text{kJ}$ pracy użytecznej ze średnią mocą $3{,}0\ \text{kW}$.'
```

```reveal
title: 'Zadanie 3: Samochód jadący ze stałą prędkością – moc chwilowa i sprawność szeregowa'
prompt: 'Samochód osobowy jedzie po płaskiej drodze ze stałą prędkością $v = 72\ \text{km/h}$, pokonując łączną siłę oporów ruchu (opór powietrza i tarcie toczne) równą $F_{\text{op}} = 900\ \text{N}$. Silnik spalinowy ma sprawność $\eta_1 = 30\%$, a układ napędowy (skrzynia biegów i półosie) przekazuje moc na koła ze sprawnością $\eta_2 = 80\%$. Oblicz: a) moc użyteczną $P_{\text{uż}}$ potrzebną na kołach, b) sprawność całkowitą $\eta$ samochodu oraz całkowitą moc cieplną $P_{\text{całk}}$ pobieraną ze spalania paliwa.'
hint: 'Zamień najpierw $72\ \text{km/h}$ na $\text{m/s}$ (dzieląc przez $3{,}6$). Przy stałej prędkości siła napędowa na kołach równa się sile oporów ($F = F_{\text{op}}$), więc $P_{\text{uż}} = F_{\text{op}} v$. Sprawność całkowita urządzeń szeregowych to iloczyn $\eta = \eta_1 \cdot \eta_2$!'
parts:
  - label: 'a) Moc użyteczna na kołach'
    task: '\begin{gathered}v = 72\ \text{km/h}, \\ F_{\text{op}} = 900\ \text{N} \implies P_{\text{uż}} =\;?\end{gathered}'
    idea: 'Zamieniamy prędkość na $\text{m/s}$, korzystamy z I zasady dynamiki ($F_{\text{ciągu}} = F_{\text{op}}$) i obliczamy moc chwilową $P_{\text{uż}} = F_{\text{op}} \cdot v$.'
    steps:
      - eq: 'v = 72\ \text{km/h} = \frac{72}{3{,}6}\ \text{m/s} = 20\ \text{m/s}'
        op: 'Stosujemy wzór na moc chwilową przy sile napędowej zgodnej z ruchem: $P_{\text{uż}} = F_{\text{op}} \cdot v$'
        why: 'Ponieważ prędkość jest stała, wypadkowa siła pozioma wynosi zero, więc siła napędowa ma wartość dokładnie równą sile oporów $900\ \text{N}$.'
      - eq: 'P_{\text{uż}} = 900\ \text{N} \cdot 20\ \text{m/s}'
        op: 'Mnożymy $900 \cdot 20 = 18\,000$ i zamieniamy $\text{N}\cdot\text{m/s} = \text{J/s} = \text{W}$'
        why: 'Do utrzymania prędkości $72\ \text{km/h}$ na płaskiej drodze wystarcza na kołach zaledwie $18\ \text{kW}$ (ok. $24{,}5\ \text{KM}$).'
    final: 'P_{\text{uż}} = 18\,000\ \text{W} = 18\ \text{kW}'
  - label: 'b) Sprawność całkowita i moc pobierana z paliwa'
    task: '\begin{gathered}\eta_1 = 0{,}30,\; \eta_2 = 0{,}80, \\ P_{\text{uż}} = 18\,000\ \text{W} \implies \eta,\; P_{\text{całk}} =\;?\end{gathered}'
    idea: 'Mnożymy sprawności połączonych szeregowo podzespołów ($\eta = \eta_1 \cdot \eta_2$), a następnie z definicji $\eta = \frac{P_{\text{uż}}}{P_{\text{całk}}}$ wyznaczamy $P_{\text{całk}}$.'
    steps:
      - eq: '\eta = \eta_1 \cdot \eta_2 = 0{,}30 \cdot 0{,}80 = 0{,}24 = 24\%'
        op: 'Przekształcamy wzór $\eta = \frac{P_{\text{uż}}}{P_{\text{całk}}}$ względem $P_{\text{całk}}$'
        why: 'Ponieważ silnik i skrzynia biegów pracują kolejno po sobie, ich sprawności mnożą się – sprawność całego samochodu ($24\%$) jest niższa od sprawności każdego z podzespołów z osobna.'
      - eq: 'P_{\text{całk}} = \frac{P_{\text{uż}}}{\eta}'
        op: 'Podstawiamy $P_{\text{uż}} = 18\,000\ \text{W}$ oraz $\eta = 0{,}24$'
        why: 'Sprawność jest bezwymiarowa, więc wynik otrzymujemy w watach.'
      - eq: '\begin{gathered}P_{\text{całk}} = \frac{18\,000\ \text{W}}{0{,}24} \\ = \frac{1\,800\,000\ \text{W}}{24}\end{gathered}'
        op: 'Skracamy ułamek przez $6$ ($\frac{300\,000}{4}$) i dzielimy przez $4$'
        why: 'Sprawdzenie: $0{,}24 \cdot 75\,000\ \text{W} = 18\,000\ \text{W} = P_{\text{uż}}$.'
    final: '\eta = 24\%, \quad P_{\text{całk}} = 75\,000\ \text{W} = 75\ \text{kW}'
result: 'Aby na koła trafiło $18\ \text{kW}$ mocy użytecznej, paliwo musi dostarczać aż $75\ \text{kW}$ mocy cieplnej – pozostałe $57\ \text{kW}$ ($76\%$) ogrzewa chłodnicę, spaliny i skrzynię biegów!'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie obliczasz pracę, moc i sprawność
questions:
  - question: 'Która z poniższych sił wykonuje podczas opisanego ruchu pracę równą dokładnie **zero**?'
    options:
      - text: 'Siła ciężkości działająca na kamień spadający pionowo w dół'
        feedback: 'Siła ciężkości działa w dół i przemieszczenie jest skierowane w dół ($\alpha = 0^\circ$), więc ciężar wykonuje pracę dodatnią.'
      - text: 'Siła tarcia kinetycznego działająca na hamujący na jezdni samochód'
        feedback: 'Tarcie kinetyczne działa przeciwnie do kierunku ruchu ($\alpha = 180^\circ$), więc wykonuje pracę ujemną, a nie zerową.'
      - text: 'Siła naciągu sznurka ciągnącego sanki pod kątem $60^\circ$ nad poziomym śniegiem'
        feedback: 'Dla $\alpha = 60^\circ$ mamy $\cos 60^\circ = 0{,}50 > 0$, więc siła ciągu wykonuje pracę dodatnią.'
      - text: 'Siła dośrodkowa utrzymująca satelitę na kołowej orbicie wokół Ziemi'
        correct: true
    explanation: 'W ruchu po okręgu siła dośrodkowa jest w każdej chwili skierowana do środka okręgu, czyli pod kątem prostym ($\alpha = 90^\circ$) do wektora prędkości chwilowej (przesunięcia). Ponieważ $\cos 90^\circ = 0$, jej praca wynosi dokładnie zero.'
  - question: 'Sprężynę o współczynniku sprężystości $k = 200\ \text{N/m}$ rozciągnięto najpierw od $0$ do $0{,}10\ \text{m}$ (praca $W_1$), a następnie dalej od $0{,}10\ \text{m}$ do $0{,}20\ \text{m}$ (praca $W_2$). Jaki jest stosunek $\frac{W_2}{W_1}$?'
    options:
      - text: '$1$ (obie prace są równe, bo przyrost długości wynosi $0{,}10\ \text{m}$)'
        feedback: 'W drugim etapie sprężyna jest już napięta i siła rośnie od $20\ \text{N}$ do $40\ \text{N}$, a nie od $0$ do $20\ \text{N}$ – pole trapezu jest znacznie większe niż pole pierwszego trójkąta!'
      - text: '$3$ ($W_2$ jest trzy razy większa niż $W_1$)'
        correct: true
      - text: '$2$ ($W_2$ jest dwa razy większa niż $W_1$)'
        feedback: 'Policz dokładnie: $W_1 = \frac{1}{2}k(0{,}10)^2 = 1{,}0\ \text{J}$, a $W_2 = \frac{1}{2}k(0{,}20^2 - 0{,}10^2) = 100 \cdot (0{,}04 - 0{,}01) = 3{,}0\ \text{J}$.'
      - text: '$4$ ($W_2$ jest cztery razy większa niż $W_1$)'
        feedback: 'Cztery razy większa od $W_1$ jest praca **łączna** $W_{0 \to 0{,}20} = 4{,}0\ \text{J}$, natomiast sam drugi etap to $W_2 = 4{,}0\ \text{J} - 1{,}0\ \text{J} = 3{,}0\ \text{J}$.'
    explanation: 'Ponieważ $W_1 = \frac{1}{2}k(0{,}10)^2 = 1{,}0\ \text{J}$ oraz $W_2 = \frac{1}{2}k(0{,}20^2 - 0{,}10^2) = 3{,}0\ \text{J}$, stosunek $\frac{W_2}{W_1} = 3$. Geometrycznie trapez od $x$ do $2x$ składa się z trzech trójkątów identycznych z pierwszym!'
  - question: 'Co reprezentuje pole powierzchni figury zawartej między wykresem zależności mocy $P(t)$ a osią czasu $t$?'
    options:
      - text: 'Całkowitą pracę wykonaną (lub energię przekazaną) w danym przedziale czasu'
        correct: true
      - text: 'Popęd siły działającej na ciało w tym przedziale czasu'
        feedback: 'Popęd siły to pole pod wykresem zależności **siły** od czasu $F(t)$, a nie mocy od czasu $P(t)$.'
      - text: 'Średnią siłę działającą na urządzenie'
        feedback: 'Pole pod wykresem $P(t)$ ma jednostkę $\text{W}\cdot\text{s} = \text{J}$ (dżul), a nie niuton.'
      - text: 'Przyspieszenie urządzenia w czasie'
        feedback: 'Sprawdź jednostki: $\text{W}\cdot\text{s} = \frac{\text{J}}{\text{s}}\cdot\text{s} = \text{J}$, czyli jednostka pracy i energii.'
    explanation: 'Z definicji mocy $P = \frac{\Delta W}{\Delta t}$ wynika $\Delta W = P\,\Delta t$, więc suma pól wąskich prostokątów pod wykresem $P(t)$ jest równa całkowitej wykonanej pracy $W$ (w dżulach).'
  - question: 'Rowerzysta jedzie pod górę ze stałą prędkością $v = 4{,}0\ \text{m/s}$, rozwijając moc użyteczną $P = 240\ \text{W}$. Jaką wartość ma siła napędowa $F$ (zgodna z kierunkiem ruchu), z jaką asfalt działa na tylne koło roweru?'
    options:
      - text: '$960\ \text{N}$'
        feedback: 'Sprawdź przekształcenie wzoru $P = Fv$: aby wyznaczyć $F$, dzielimy moc przez prędkość ($F = \frac{P}{v}$), a nie mnożymy.'
      - text: '$15\ \text{N}$'
        feedback: 'Policz jeszcze raz: $\frac{240}{4{,}0} = 60$, a nie $15$.'
      - text: '$60\ \text{N}$'
        correct: true
      - text: '$30\ \text{N}$'
        feedback: 'Wzór na moc chwilową to $P = Fv$ (bez czynnika $\frac{1}{2}$!), więc $F = \frac{240\ \text{W}}{4{,}0\ \text{m/s}} = 60\ \text{N}$.'
    explanation: 'Ze wzoru na moc chwilową $P = Fv$ (dla $\alpha = 0^\circ$) otrzymujemy $F = \frac{P}{v} = \frac{240\ \text{W}}{4{,}0\ \text{m/s}} = 60\ \text{N}$.'
  - question: 'Pompa wodna składa się z silnika elektrycznego o sprawności $\eta_1 = 90\%$ oraz wirnika pompującego wodę ze sprawnością $\eta_2 = 50\%$. Ile wynosi sprawność całkowita $\eta$ całej pompy?'
    options:
      - text: '$70\%$ (średnia arytmetyczna obu sprawności)'
        feedback: 'Sprawności urządzeń działających kolejno po sobie nie uśredniają się – drugie urządzenie traci część energii już uszczuplonej przez pierwsze!'
      - text: '$140\%$ (suma obu sprawności)'
        feedback: 'Sprawność rzeczywistego urządzenia nigdy nie może przekroczyć $100\%$, ponieważ oznaczałoby to tworzenie energii z niczego.'
      - text: '$50\%$ (decyduje wyłącznie słabszy element)'
        feedback: 'Pierwszy element też traci $10\%$ energii, więc całkowita sprawność musi być jeszcze niższa niż $50\%$.'
      - text: '$45\%$ (iloczyn obu sprawności: $0{,}90 \cdot 0{,}50 = 0{,}45$)'
        correct: true
    explanation: 'Dla urządzeń połączonych szeregowo sprawność całkowita wynosi $\eta = \eta_1 \cdot \eta_2 = 0{,}90 \cdot 0{,}50 = 0{,}45 = 45\%$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – praca, moc, wykresy i sprawność
text: |
  - **Praca stałej siły:** $W = F s \cos\alpha\ [\text{J} = \text{N}\cdot\text{m}]$ jest skalarem ze znakiem. Dla $0^\circ \le \alpha < 90^\circ$ mamy $W > 0$ (dopływ energii), dla $\alpha = 90^\circ$ lub $s = 0$ mamy $W = 0$ (siła dośrodkowa, reakcja podłoża, trzymanie ciężaru), a dla $90^\circ < \alpha \le 180^\circ$ mamy $W < 0$ (tarcie, opory ruchu).
  - **Praca z pola pod wykresem:** dla zmiennej siły praca jest polem pod wykresem $F_x(x)$ ze znakiem; dla rozciągania sprężyny od $0$ do $x$ wynosi $W = \frac{1}{2}kx^2$, a od $x_1$ do $x_2$ to pole trapezu $W = \frac{1}{2}k(x_2^2 - x_1^2)$. Analogicznie pole pod wykresem mocy $P(t)$ daje wykonaną pracę $W$.
  - **Moc średnia i chwilowa:** $P_{\text{śr}} = \frac{W}{\Delta t}$ oraz $P = F v \cos\alpha$ (jednostka $1\ \text{W} = 1\ \text{J/s}$). Dla siły zgodnej z prędkością $P = Fv$.
  - **Sprawność mechaniczna:** $\eta = \frac{W_{\text{uż}}}{W_{\text{całk}}} = \frac{P_{\text{uż}}}{P_{\text{całk}}} < 100\%$ w rzeczywistych urządzeniach; sprawność układu urządzeń połączonych szeregowo wynosi $\eta = \eta_1 \cdot \eta_2$.
```
