---
title: 'Okres drgań ciężarka na sprężynie i wahadła matematycznego oraz wyznaczanie przyspieszenia g'
requirements: ["V.2", "V.5", "V.8.a", "V.8.b", "V.8.c", "V.8.e"]
minutes: 50
status: recenzja
goals:
  - wyprowadzisz wzory na okres drgań ciężarka na sprężynie poziomej i pionowej oraz wahadła matematycznego dla małych wychyleń,
  - uzasadnisz, dlaczego okres wahadła nie zależy od masy i małej amplitudy oraz jak zmienia się w przyspieszającej windzie lub na innej planecie,
  - wyznaczysz zastępczy współczynnik sprężystości sprężyn połączonych równolegle i szeregowo,
  - zaplanujesz i opracujesz doświadczenia z wahadłem i sprężyną, w tym wyznaczenie przyspieszenia g metodą linearyzacji wykresu T²(l).
keywords:
  - okres drgań sprężyny
  - sprężyna pionowa
  - łączenie sprężyn
  - wahadło matematyczne
  - izochronizm wahadła
  - przybliżenie małych kątów
  - wyznaczanie przyspieszenia ziemskiego
  - linearyzacja wykresu
---

## Jak zmierzyć grawitację Ziemi wyłącznie za pomocą sznurka, nakrętki i stopera?

Gdyby trzeba było wyznaczyć lokalne przyspieszenie grawitacyjne $g$ w pracowni szkolnej za pomocą swobodnego spadku kulki ze stołu o wysokości $1\ \text{m}$, pomiar z ręcznym stoperem okazałby się niemal bezużyteczny: spadek trwa zaledwie $0{,}45\ \text{s}$, więc zwykły czas reakcji dłoni ($0{,}2\ \text{s}$) wprowadziłby błąd sięgający kilkudziesięciu procent! Tymczasem to samo przyspieszenie $g$ można zmierzyć zwykłym stoperem z dokładnością lepszą niż $1\%$ – wystarczy zawiesić mały ciężarek na długiej nici i zmierzyć czas dwudziestu pełnych wahnięć.

W tej lekcji pokażemy, dlaczego dwa zupełnie różne układy – ciężarek na sprężynie i wahadło na nici – prowadzą do identycznego równania ruchu harmonicznego $a_x = -\omega^2 x$. Wyprowadzimy bez żadnych skrótów wzory na ich okresy, udowodnimy, dlaczego ciężar na pionowej sprężynie nie zmienia jej okresu, oraz nauczymy się profesjonalnie planować i opracowywać oba klasyczne doświadczenia laboratoryjne.

```recap
title: Zanim zaczniesz – przypomnij sobie równanie ruchu harmonicznego, składowe sił i niepewności
prompt: Przed wyprowadzeniem wzorów na okresy drgań i analizą pomiarów warto odświeżyć warunek ruchu harmonicznego, rozkład wektorów oraz ocenę niepewności.
tabs:
  - label: Warunek ruchu harmonicznego
    text: 'Każde ciało, którego składowa przyspieszenia wzdłuż toru spełnia równanie $a_x = -\omega^2 x$ (ze stałym współczynnikiem $\omega^2 > 0$), wykonuje ruch harmoniczny o częstości kołowej $\omega$ i okresie $T = \frac{2\pi}{\omega}$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/sila-sprezystosci-i-rownania-ruchu-harmonicznego
    linkLabel: Otwórz poprzednią lekcję o równaniach drgań
  - label: 'Sprężyna i prawo Hooke''a'
    text: 'W granicach sprężystości siła sprężystości wynosi $F_{sx} = -kx$, gdzie $k\ [\text{N/m}]$ to współczynnik sprężystości. Im sztywniejsza sprężyna (większe $k$), tym większa siła zwracająca przy tym samym wydłużeniu.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/sila-sprezystosci-i-okres-drgan
    linkLabel: Otwórz lekcję podstawową o sprężynie
  - label: Rozkładanie wektorów na składowe
    text: 'Wektor ciężaru $\vec{Q} = m\vec{g}$ można rozłożyć na dwie wzajemnie prostopadłe składowe: wzdłuż nici ($Q_\parallel = mg\cos\theta$) oraz styczną do łuku toru ($Q_s = mg\sin\theta$), gdzie $\theta$ to kąt odchylenia nici od pionu.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o rozkładaniu wektorów
  - label: Niepewność pomiarowa i cyfry znaczące
    text: 'Dla pomiaru wielokrotnego $N$ powtarzalnych cykli (np. $N = 20$ okresów) niepewność pojedynczego okresu $\Delta T = \frac{\Delta t}{N}$ maleje $N$-krotnie względem niepewności odczytu stopera $\Delta t$. Wynik podajemy zgodnie z liczbą cyfr znaczących niepewności.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o niepewnościach pomiarowych
```

## Okres drgań ciężarka na sprężynie – poziomej i pionowej

Zacznijmy od oscylatora poziomego: klocek o masie $m$ porusza się bez tarcia po poziomym torze na lekkiej (nieważkiej) sprężynie o współczynniku sprężystości $k$. Jedyną siłą wzdłuż osi $Ox$ jest siła sprężystości $F_{sx} = -kx$. Zapiszmy drugą zasadę dynamiki Newtona i wyznaczmy okres drgań:

1. Z drugiej zasady dynamiki: $m a_x = -kx$, skąd po podzieleniu przez masę $m > 0$ otrzymujemy:

$$
a_x = -\frac{k}{m} x
$$

2. Porównujemy to równanie z ogólnym warunkiem kinematycznym ruchu harmonicznego $a_x = -\omega^2 x$. Współczynniki przy wychyleniu $x$ muszą być identyczne:

$$
\omega^2 = \frac{k}{m} \implies \omega = \sqrt{\frac{k}{m}}
$$

3. Ponieważ częstość kołowa wiąże się z okresem wzorem $\omega = \frac{2\pi}{T}$, otrzymujemy $T = \frac{2\pi}{\omega}$, czyli słynny wzór na **okres drgań oscylatora sprężynowego**:

$$
T = 2\pi\sqrt{\frac{m}{k}}
$$

Sprawdźmy jednostki SI pod pierwiastkiem: $\frac{[\text{kg}]}{[\text{N/m}]} = \frac{\text{kg} \cdot \text{m}}{\text{kg} \cdot \text{m}/\text{s}^2} = \text{s}^2$, więc po spierwiastkowaniu dostajemy dokładnie sekundy! Zwróć uwagę na sens fizyczny obu czynników:
- większa masa $m$ oznacza większą bezwładność klocka (trudniej go rozpędzić i zahamować), więc okres **rośnie** proporcjonalnie do $\sqrt{m}$,
- większa sztywność $k$ oznacza silniejsze ściąganie ku równowadze, więc okres **maleje** proporcjonalnie do $\frac{1}{\sqrt{k}}$,
- we wzorze **nie ma amplitudy $A$**! Większe rozciągnięcie daje proporcjonalnie większą siłę i większe przyspieszenie, dzięki czemu klocek pokonuje dłuższą drogę w **dokładnie tym samym czasie**.

### Dlaczego pionowa sprężyna z ciężarem ma ten sam okres?

W laboratorium szkolnym niemal zawsze zawieszamy ciężarek na sprężynie **pionowej**, a nie poziomej. Na ciężarek działają wtedy **dwie** siły: ciężar $mg$ w dół i siła sprężystości w górę. Czy grawitacja zmienia okres drgań? Rozstrzygnijmy ten problem ścisłym rachunkiem!

Skierujmy oś $Oy$ pionowo **w dół**. Gdy na sprężynie o naturalnej długości wisi spokojnie ciężarek o masie $m$, sprężyna rozciąga się o wydłużenie statyczne $x_0$ takie, że ciężar i siła sprężystości dokładnie się równoważą:

$$
m g - k x_0 = 0 \implies k x_0 = m g \implies x_0 = \frac{m g}{k}
$$

Przyjmijmy teraz, że współrzędną wychylenia $y$ mierzymy od tego **nowego, statycznego położenia równowagi** (czyli w dół od punktu równowagi $y > 0$, a w górę $y < 0$). Wówczas całkowite rozciągnięcie sprężyny względem jej długości naturalnej wynosi $x_0 + y$. Zapiszmy składową siły wypadkowej wzdłuż osi $Oy$ (ciężar w dół ma znak $+$, a siła sprężystości w górę ma znak $-$):

$$
F_{\text{wyp},y} = m g - k(x_0 + y) = m g - k x_0 - k y
$$

Ponieważ $mg - kx_0 = 0$, oba stałe składniki znoszą się **dokładnie do zera**! Zostaje wyłącznie:

$$
F_{\text{wyp},y} = -k y \implies m a_y = -k y \implies a_y = -\frac{k}{m} y
$$

Równanie ruchu jest co do znaku i współczynnika **identyczne** z równaniem sprężyny poziomej! Jednorodna grawitacja przesuwa wyłącznie środek drgań o odcinek $x_0 = \frac{mg}{k}$ w dół, nie zmieniając ani częstości $\omega = \sqrt{\frac{k}{m}}$, ani okresu $T = 2\pi\sqrt{\frac{m}{k}}$.

### Łączenie sprężyn – równoległe i szeregowe

W zadaniach często spotyka się układ dwóch lekkich sprężyn o współczynnikach $k_1$ i $k_2$ połączonych razem. Zamiast rozwiązywać układ równań, można zastąpić je jedną **sprężyną zastępczą** o współczynniku $k_z$:

- **Połączenie równoległe** (obie sprężyny przymocowane równolegle między sufitem a tym samym ciężarkiem): przy wychyleniu ciężarka o $x$ **obie sprężyny wydłużają się o ten sam odcinek $x$**, a ich siły się dodają: $F = F_1 + F_2 = k_1 x + k_2 x = (k_1 + k_2)x$. Układ staje się sztywniejszy:

$$
k_z = k_1 + k_2
$$

- **Połączenie szeregowe** (druga sprężyna zawieszona na dolnym końcu pierwszej): ponieważ dla nieważkiej sprężyny ($m_s \approx 0$) wypadkowa działających na nią sił wynosi zero ($m_s a = 0$), wzdłuż całego łańcucha sprężyn połączonych jedna za drugą działa **ta sama wartość siły naciągu $F$**, natomiast wydłużenia obu sprężyn się dodają: $x = x_1 + x_2 = \frac{F}{k_1} + \frac{F}{k_2} = F\left(\frac{1}{k_1} + \frac{1}{k_2}\right)$. Skoro $x = \frac{F}{k_z}$, układ staje się bardziej miękki:

$$
\frac{1}{k_z} = \frac{1}{k_1} + \frac{1}{k_2} \implies k_z = \frac{k_1 k_2}{k_1 + k_2}
$$

Przetestuj teraz w interaktywnym doświadczeniu, jak okres drgań ciężarka na sprężynie zmienia się przy dwukrotnym i czterokrotnym wzroście masy!

```scene
experiment: 'Porównaj sprężyny dla dwóch mas. Sprawdź, ile razy trzeba zwiększyć masę, aby podwoić okres.'
model: fizyka/sprezyna-i-ciezarek
title: Okres drgań a masa ciężarka
caption: 'Przycisk „zmierz 10 drgań” uruchamia oba ciężarki i stoper. Wynik trafia do tabeli. Model: sprężyna 10 N/m, masa sprężyny pominięta, wychylenie na rysunku umowne.'
height: 460
params: { tryb: okres }
controls:
  - { id: masa, label: Masa ciężarka, type: slider, min: 50, max: 400, step: 50, value: 100, unit: g }
  - { id: wzorzec, label: Wzorzec 100 g, type: toggle, value: true }
steps:
  - title: Dwa takie same ciężarki
    text: 'Badany ciężarek ma tyle samo co wzorzec: $100\ \text{g}$. Kliknij „zmierz 10 drgań”. Oba ciężarki poruszają się równo, a stoper pokazuje $6{,}28\ \text{s}$. Okres: $T = 6{,}28\ \text{s} : 10 \approx 0{,}63\ \text{s}$.'
    focus: stoper
    state: { tryb: okres, masa: 100, wzorzec: true, tabela: "" }
  - title: Dwa razy cięższy
    text: 'Zmieniamy tylko masę – na $200\ \text{g}$. Zmierz 10 drgań. Badany ciężarek zostaje w tyle za wzorcem: jego okres jest **dłuższy**.'
    focus: ciezarek
    state: { tryb: okres, masa: 200, wzorzec: true, tabela: "100" }
  - title: Cztery razy cięższy
    text: 'Teraz $400\ \text{g}$. Ciężarek drga wyraźnie wolniej niż wzorzec. Porównaj okres z tabeli z okresem dla $100\ \text{g}$.'
    focus: ciezarek
    state: { tryb: okres, masa: 400, wzorzec: true, tabela: "100,200" }
  - title: Lżejszy od wzorca
    text: 'Ciężarek $50\ \text{g}$ wyprzedza wzorzec – drga szybciej, bo ma mniejszą masę.'
    focus: wzorzec
    state: { tryb: okres, masa: 50, wzorzec: true, tabela: "100,200,400" }
  - title: Wyniki w tabeli
    text: 'Tabela zbiera wszystkie pomiary. Okres rośnie razem z masą, ale wolniej niż masa: przy masie **cztery razy większej** ($400\ \text{g}$ zamiast $100\ \text{g}$) okres jest tylko **dwa razy dłuższy**.'
    focus: tabela
    state: { tryb: okres, masa: 400, wzorzec: false, tabela: "50,100,200,400" }
parts:
  - id: statyw
    name: Statyw
    text: Uchwyt obu sprężyn. Obie sprężyny są takie same – różnią się tylko masą ciężarka.
  - id: sprezyna
    name: Sprężyna
    text: 'Współczynnik sprężystości $10\ \frac{\text{N}}{\text{m}}$. W równowadze ciężarek $100\ \text{g}$ wydłuża ją o $10\ \text{cm}$.'
  - id: ciezarek
    name: Badany ciężarek
    text: 'Jego masę zmieniasz suwakiem. To jedyna rzecz, którą zmieniamy w tym doświadczeniu.'
  - id: wzorzec
    name: Wzorzec
    text: 'Taka sama sprężyna z ciężarkiem $100\ \text{g}$. Startuje razem z badanym, więc od razu widać, który drga szybciej.'
  - id: stoper
    name: Stoper
    text: 'Mierzy czas 10 pełnych drgań badanego ciężarka. Okres to ten czas podzielony przez $10$.'
  - id: tabela
    name: Tabela wyników
    text: 'Masa, czas 10 drgań i okres. Ponowny pomiar tej samej masy zastępuje stary wiersz.'
```

```callout
kind: doswiadczenie
title: 'Doświadczenie 1: Badanie zależności okresu drgań ciężarka na sprężynie od masy m i sztywności k'
text: |
  - **Cel doświadczenia:** doświadczalne sprawdzenie zależności okresu drgań ciężarka na sprężynie od masy $m$ oraz współczynnika sprężystości $k$ (weryfikacja relacji $T \propto \sqrt{m}$ oraz $T \propto \frac{1}{\sqrt{k}}$).
  - **Układ pomiarowy i przyrządy:** statyw z uchwytem, dwie różne sprężyny śrubowe o znanych (lub wyznaczonych statycznie) współczynnikach $k_1$ i $k_2$, zestaw odważników o masach $50\ \text{g}, 100\ \text{g}, 200\ \text{g}, 400\ \text{g}$ (waga o rozdzielczości $1\ \text{g}$), przymiar liniowy (rozdzielczość $1\ \text{mm}$) do wyznaczenia $k = \frac{mg}{\Delta l_0}$, stoper cyfrowy (rozdzielczość $0{,}01\ \text{s}$; dominuje niepewność czasu reakcji $\Delta t \approx 0{,}2\ \text{s}$).
  - **Zmienne:** w pierwszej serii zmienną niezależną jest masa $m$ (przy stałej sprężynie $k_1$ i stałej małej amplitudzie); w drugiej serii zmienną niezależną jest współczynnik $k$ (zamiana sprężyny $k_1$ na $k_2$ lub połączenie dwóch jednakowych sprężyn równolegle i szeregowo przy tej samej masie $m$). Zmienna zależna: okres drgań $T = \frac{t_{20}}{20}$.
  - **Przebieg i BHP:** przed każdym pomiarem upewnij się, że ciężarek wisi stabilnie na haczyku, a maksymalne wydłużenie nie przekracza granicy sprężystości (nie rozciągaj sprężyny nadmiernie, aby nie uległa trwałemu odkształceniu i nie odskoczyła). Odciągnij ciężarek pionowo w dół (unikając kołysania na boki!) i zmierz stoperem czas $t_{20}$ dwudziestu pełnych drgań, uruchamiając i zatrzymując stoper przy przejściu ciężarka przez położenie równowagi (największa szybkość oznacza najmniejszy błąd oceny momentu).
  - **Opracowanie wyników:** dla każdej masy oblicz $T = \frac{t_{20}}{20}$ oraz $T^2$. Wykres zależności $T^2(m)$ układa się wzdłuż prostej przechodzącej przez początek układu współrzędnych o nachyleniu $a = \frac{4\pi^2}{k}$, co potwierdza wzór $T = 2\pi\sqrt{\frac{m}{k}}$ i pozwala wyznaczyć $k$ niezależnie od pomiaru statycznego!
```

## Wahadło matematyczne – skąd bierze się niezależność od masy i małej amplitudy?

Przejdźmy teraz do drugiego klasycznego oscylatora: **wahadła matematycznego**. Model idealnego wahadła matematycznego zakłada, że:
1. całe ciało o masie $m$ jest skupione w jednym punkcie (**punkt materialny** – rozmiary kulki są pomijalnie małe wobec długości nici $l$),
2. nić o długości $l$ jest **nieważka i nierozciągliwa**,
3. pomijamy **opory powietrza** oraz tarcie w punkcie zawieszenia,
4. kąt wychylenia nici od pionu $\theta$ jest **mały** ($\theta \lesssim 10^\circ$).

Gdy odchylimy kulkę o kąt $\theta$ od pionu (co odpowiada przesunięciu po łuku okręgu o długość $s = l\theta$, gdzie $\theta$ jest wyrażone w radianach), działają na nią dwie siły: ciężar $\vec{Q} = m\vec{g}$ pionowo w dół oraz siła naciągu nici $\vec{N}$ wzdłuż nici. Rozłóżmy ciężar $\vec{Q}$ na dwie składowe:
- składową wzdłuż nici $Q_\parallel = mg\cos\theta$, która wraz z naciągiem nici $\vec{N}$ dostarcza siły dośrodkowej zakrzywiającej tor po łuku okręgu,
- składową **styczną do łuku** $F_s = -mg\sin\theta$ (znak minus oznacza, że dla wychylenia w prawo $\theta > 0$ składowa styczna ciągnie kulkę w lewo – zawsze ku położeniu równowagi!).

Z drugiej zasady dynamiki w kierunku stycznym do toru otrzymujemy dokładne równanie przyspieszenia stycznego:

$$
m a_s = -m g \sin\theta \implies a_s = -g \sin\theta
$$

Zauważ pierwszą cudowną rzecz: **masa $m$ skróciła się już w tym momencie!** Dlaczego? Ponieważ dwa razy cięższa kulka ma dwa razy większy ciężar (dwa razy większą siłę zwracającą), ale równocześnie ma dwa razy większą bezwładność – oba czynniki znoszą się dokładnie.

Spójrz teraz na prawą stronę: mamy tam $-g\sin\theta$, a nie prostą proporcjonalność do wychylenia $s = l\theta$. Ściśle rzecz biorąc, wahadło przy **dużych** kątach NIE wykonuje ruchu idealnie harmonicznego! Jednak dla małych kątów wyrażonych w **radianach** zachodzi niezwykle dokładne przybliżenie matematyczne $\sin\theta \approx \theta$:

| Kąt w stopniach | Kąt $\theta$ w radianach | $\sin\theta$ | Błąd względny $\frac{\theta - \sin\theta}{\sin\theta}$ |
|---|---|---|---|
| $5^\circ$ | $0{,}0873$ | $0{,}0872$ | $0{,}13\%$ |
| $10^\circ$ | $0{,}1745$ | $0{,}1736$ | $0{,}51\%$ |
| $15^\circ$ | $0{,}2618$ | $0{,}2588$ | $1{,}15\%$ |
| $45^\circ$ | $0{,}7854$ | $0{,}7071$ | $11{,}1\%$ (model już zawodzi!) |

Wstawiając dla małych kątów ($\theta \lesssim 10^\circ$) przybliżenie $\sin\theta \approx \theta = \frac{s}{l}$ do równania przyspieszenia stycznego, dostajemy:

$$
a_s \approx -g \cdot \frac{s}{l} = -\frac{g}{l} s
$$

Porównujemy to równanie z warunkiem ruchu harmonicznego $a_s = -\omega^2 s$:

$$
\omega^2 = \frac{g}{l} \implies \omega = \sqrt{\frac{g}{l}} \implies T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{l}{g}}
$$

```callout
kind: definicja
title: Okres drgań ciężarka na sprężynie i wahadła matematycznego
text: |
  1. **Oscylator sprężynowy** (idealna nieważka sprężyna o współczynniku $k$, ciało o masie $m$, poziomo lub pionowo):

  $$
  T = 2\pi\sqrt{\frac{m}{k}}, \qquad \omega = \sqrt{\frac{k}{m}}
  $$

  2. **Wahadło matematyczne** (punkt materialny na nieważkiej, nierozciągliwej nici o długości $l$, małe kąty $\theta \lesssim 10^\circ$, lokalne przyspieszenie $g$):

  $$
  T = 2\pi\sqrt{\frac{l}{g}}, \qquad \omega = \sqrt{\frac{g}{l}}
  $$

  **Izochronizm wahadła:** dla małych wychyleń okres wahadła matematycznego **nie zależy ani od masy $m$, ani od amplitudy kątowej $\theta_{\max}$** – zależy wyłącznie od długości nici $l$ i przyspieszenia grawitacyjnego $g$.
```

Sprawdź wszystkie wnioski na żywo w laboratorium wahadła – zwróć uwagę zwłaszcza na krok ostatni, w którym duże wychylenie $45^\circ$ wykracza poza przybliżenie małych kątów i wydłuża okres!

```scene
experiment: 'Zacznij od małego kąta. Zmień tylko masę, potem tylko długość. Która zmiana powoduje rozminięcie się wahadeł?'
model: fizyka/wahadlo
title: Laboratorium wahadła
caption: Zmieniaj kolejno długość nici, masę ciężarka i wychylenie początkowe. Obserwuj stoper oraz wahadło wzorcowe w tle.
height: 480
controls:
  - { id: dlugosc, label: Długość nici, type: slider, min: 25, max: 140, step: 5, value: 100, unit: cm }
  - { id: masa, label: Masa ciężarka, type: slider, min: 20, max: 250, step: 10, value: 100, unit: g }
  - { id: wychylenie, label: Wychylenie (amplituda), type: slider, min: 5, max: 45, step: 5, value: 10, unit: "°" }
  - { id: wzorzec, label: Wahadło wzorcowe, type: toggle, value: true }
  - { id: tempo, label: Tempo, type: slider, min: 0.25, max: 2, step: 0.25, value: 1, unit: "×" }
steps:
  - title: Dwa identyczne wahadła
    text: 'Przed Tobą wisi badane wahadło o długości $100\text{ cm}$, a za nim półprzezroczyste **wahadło wzorcowe** o dokładnie takich samych parametrach. Oba poruszają się w idealnym rytmie, a okres każdego z nich wynosi około $2{,}01\text{ s}$.'
    state: { dlugosc: 100, masa: 100, wychylenie: 10, wzorzec: true, tempo: 1 }
  - title: Zmieniamy tylko masę
    text: 'Zwiększamy masę ciężarka ponad dwukrotnie, ze $100\text{ g}$ do $250\text{ g}$. Popatrz na oba wahadła: mimo dużo większej masy idą łeb w łeb. Okres wahadła **nie zależy od masy** ciężarka.'
    focus: ciezarek
    state: { dlugosc: 100, masa: 250, wychylenie: 10, wzorzec: true }
  - title: Skracamy nić czterokrotnie
    text: 'Wracamy do masy $100\text{ g}$, ale skracamy nić czterokrotnie, ze $100\text{ cm}$ do $25\text{ cm}$. Wahadło przyspiesza wyraźnie, a jego okres spada z około $2{,}01\text{ s}$ do około $1{,}00\text{ s}$, czyli dokładnie dwukrotnie.'
    focus: nic
    state: { dlugosc: 25, masa: 100, wychylenie: 10, wzorzec: true }
  - title: Małe i duże wychylenie
    text: 'Wracamy do długości $100\text{ cm}$ i zwiększamy wychylenie początkowe z $10^\circ$ do $45^\circ$. Przy małych kątach (poniżej $15^\circ$) okres praktycznie nie zależy od amplitudy, ale przy dużym kącie $45^\circ$ widać już, że badane wahadło zaczyna powoli zostawać w tyle za wzorcem.'
    focus: katomierz
    state: { dlugosc: 100, masa: 100, wychylenie: 45, wzorzec: true }
parts:
  - id: statyw
    name: Statyw
    text: Sztywna podstawa, na której zawieszone jest wahadło.
  - id: nic
    name: Nić
    text: Długość nici (od punktu zawieszenia do środka ciężarka) jest głównym czynnikiem decydującym o okresie drgań wahadła.
  - id: ciezarek
    name: Ciężarek
    text: Choć większa masa oznacza większą siłę grawitacji, jednocześnie trudniej ją rozpędzić (ma większą bezwładność). Oba efekty znoszą się nawzajem, więc okres nie zależy od masy.
  - id: katomierz
    name: Kątomierz
    text: Pokazuje kąt wychylenia od pionu. Największe wychylenie to amplituda drgań.
  - id: stoper
    name: Stoper
    text: Mierzy czas ruchu oraz wylicza średni okres na podstawie pełnych wahnięć.
  - id: wzorzec
    name: Wahadło wzorcowe
    text: Wahadło o stałych parametrach ($100\text{ cm}$, $100\text{ g}$, $10^\circ$). Ułatwia natychmiastowe zauważenie każdej zmiany okresu.
```

**Sprawdź na modelu.** Najpierw zmień tylko masę. Potem zwiększ długość nici i sprawdź, ile razy trzeba ją wydłużyć, żeby podwoić okres przy małych wychyleniach.

### Wahadło w przyspieszającej windzie – przyspieszenie efektywne

Co się stanie, gdy zawiesimy wahadło matematyczne w kabinie windy poruszającej się pionowo z przyspieszeniem $\vec{a}$? W nieinercjalnym układzie odniesienia związanym z kabiną oprócz ciężaru $m\vec{g}$ działa na kulkę siła bezwładności $\vec{F}_b = -m\vec{a}$, skierowana **przeciwnie do przyspieszenia windy**.

```recap
title: Kontekst z mechaniki – układy nieinercjalne i przyspieszenie efektywne
prompt: Aby bezbłędnie ustalić zwrot siły bezwładności w windzie i wartość przyspieszenia na innych planetach, zajrzyj w razie potrzeby do tych kart.
tabs:
  - label: Siła bezwładności w windzie
    text: 'W kabinie o przyspieszeniu $\vec{a}$ działa pozorna siła bezwładności $\vec{F}_b = -m\vec{a}$. Gdy wektor $\vec{a}$ wskazuje w górę (ruszanie w górę lub hamowanie w dół), $\vec{F}_b$ dociska w dół i przyspieszenie efektywne rośnie: $g_{\text{ef}} = g + a$. Gdy $\vec{a}$ wskazuje w dół (ruszanie w dół lub hamowanie w górę), $\vec{F}_b$ odciąża w górę: $g_{\text{ef}} = g - a$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/uklady-inercjalne-nieinercjalne-i-sila-bezwladnosci
    linkLabel: Otwórz lekcję o układach nieinercjalnych
  - label: Przyspieszenie g na planetach i nieważkość
    text: 'Na powierzchni planety o masie $M$ i promieniu $R$ przyspieszenie wynosi $g = \frac{GM}{R^2}$ (na Księżycu ok. $1{,}62\ \text{m/s}^2$, na Marsie ok. $3{,}7\ \text{m/s}^2$). W swobodnym spadku kabiny ($a = g$ w dół) $g_{\text{ef}} = 0$ – panuje nieważkość i wahadło w ogóle nie drga!'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/prawo-powszechnego-ciazenia-i-pole-grawitacyjne
    linkLabel: Otwórz lekcję o polu grawitacyjnym i nieważkości
```

Wstawiając $g_{\text{ef}}$ w miejsce $g$ do wzoru na okres wahadła, otrzymujemy:
- gdy przyspieszenie windy $\vec{a}$ skierowane jest **w górę** (przeciążenie): $T = 2\pi\sqrt{\frac{l}{g + a}} < T_0$ (wahadło kołysze się szybciej!),
- gdy przyspieszenie windy $\vec{a}$ skierowane jest **w dół** i $a < g$ (niedociążenie): $T = 2\pi\sqrt{\frac{l}{g - a}} > T_0$ (wahadło kołysze się wolniej!),
- gdy kabina spada swobodnie ($a = g$ w dół) albo krąży po orbicie (stacja ISS): $g_{\text{ef}} = 0$ – brak siły zwracającej, więc wahadło matematyczne nie wykonuje drgań (natomiast oscylator sprężynowy w nieważkości nadal drga ze swoim niezmienionym okresem $T = 2\pi\sqrt{\frac{m}{k}}$, bo siła sprężystości nie zależy od grawitacji!).

## Wyznaczanie przyspieszenia g metodą linearyzacji T²(l)

Jak najlepiej wykorzystać wahadło matematyczne w pracowni fizycznej, aby wyznaczyć $g$ z maksymalną wiarygodnością? Zamiast liczyć $g$ z jednego pomiaru jednej długości, wykonujemy serię pomiarów okresu $T$ dla kilku różnych długości nici $l$ i **linearyzujemy** wzór, podnosząc obie strony równości $T = 2\pi\sqrt{\frac{l}{g}}$ do kwadratu:

$$
T^2 = \frac{4\pi^2}{g} \cdot l
$$

Otrzymana zależność $T^2(l)$ ma postać równania prostej $y = a \cdot x$ przechodzącej przez początek układu współrzędnych $(0; 0)$, w której $y = T^2$, $x = l$, a **współczynnik kierunkowy (nachylenie prostej)** wynosi:

$$
a = \frac{\Delta(T^2)}{\Delta l} = \frac{4\pi^2}{g} \implies g = \frac{4\pi^2}{a}
$$

```recap
title: Narzędzie laboratoryjne i matematyczne – linearyzacja i nachylenie prostej
prompt: Dopasowanie prostej do zlinearyzowanych danych pozwala wyznaczyć stałą fizyczną z całego zestawu pomiarów naraz i od razu wykryć błąd systematyczny (przesunięcie zera).
tabs:
  - label: Linearyzacja wykresów w fizyce
    text: 'Gdy wielkość $y$ zależy nieliniowo od $x$ (tutaj $T \propto \sqrt{l}$), wprowadzamy nowe współrzędne ($T^2$ w funkcji $l$), w których wykres staje się prostą. Współczynnik kierunkowy prostej wyznaczamy z dwóch szeroko rozstawionych punktów leżących **na narysowanej prostej dopasowanej** (nie z dwóch przypadkowych punktów pomiarowych!).'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: Otwórz lekcję o wykresach i dopasowaniu prostej
  - label: Współczynnik kierunkowy prostej
    text: 'Dla prostej $y = ax + b$ przechodzącej przez punkty $(x_1, y_1)$ oraz $(x_2, y_2)$ współczynnik kierunkowy wynosi $a = \frac{y_2 - y_1}{x_2 - x_1}$. W fizyce $a$ ma jednostkę równą ilorazowi jednostki osi pionowej i osi poziomej (tutaj $\frac{\text{s}^2}{\text{m}}$).'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Otwórz lekcję matematyki o równaniu prostej
```

```callout
kind: doswiadczenie
title: 'Doświadczenie 2: Badanie okresu wahadła matematycznego i wyznaczanie przyspieszenia g'
text: |
  - **Cel doświadczenia:** (1) sprawdzenie niezależności okresu małych drgań wahadła od amplitudy kątowej ($\theta \le 10^\circ$) i masy ciężarka, (2) zbadanie zależności $T(l)$ oraz (3) wyznaczenie przyspieszenia ziemskiego $g$ metodą linearyzacji $T^2(l)$.
  - **Układ pomiarowy i przyrządy:** stabilny wysoki statyw z zaciskiem ograniczającym punkt zawieszenia do jednej krawędzi, cienka nierozciągliwa nić, mała gęsta kulka metalowa (np. stalowa lub mosiężna – duża gęstość minimalizuje opór powietrza) oraz druga kulka o wyraźnie innej masie, przymiar liniowy (rozdzielczość $1\ \text{mm}$), suwmiarka do pomiaru średnicy kulki $d$ (rozdzielczość $0{,}1\ \text{mm}$), kątomierz (rozdzielczość $1^\circ$), stoper cyfrowy (rozdzielczość $0{,}01\ \text{s}$; niepewność czasu reakcji dłoni $\Delta t \approx 0{,}2\ \text{s}$).
  - **Kluczowa zasada pomiaru długości:** długość wahadła $l$ mierzymy od punktu zawieszenia do **środka masy kulki**, czyli $l = l_{\text{nici}} + \frac{d}{2}$ (pominięcie promienia kulki wprowadza stały błąd systematyczny!).
  - **Zmienne:** w teście izochronizmu zmieniamy tylko kąt początkowy ($5^\circ$ vs $10^\circ$ przy stałym $l$ i $m$); w teście masy zmieniamy tylko kulkę; w pomiarze głównym zmienną niezależną jest długość $l$ (np. $0{,}40\ \text{m}, 0{,}60\ \text{m}, 0{,}80\ \text{m}, 1{,}00\ \text{m}$), zmienną zależną jest okres $T = \frac{t_{20}}{20}$, a zmiennymi kontrolowanymi są mały kąt wychylenia ($\theta \approx 8^\circ$) i brak podmuchów powietrza.
  - **Przebieg i BHP:** umocuj statyw stabilnie (w razie potrzeby dociąż podstawę), aby nie przewrócił się podczas ruchu ciężkiej kulki; sprawdzaj, czy wahadło drga w jednej płaszczyźnie (nie zatacza elipsy). Mierz stoperem czas $t_{20}$ dwudziestu pełnych okresów, włączając i wyłączając stoper na wyraźnym znaczniku w **położeniu równowagi** (przy tym samym kierunku przejścia!). Dzięki $N = 20$ błąd czasu reakcji $0{,}2\ \text{s}$ spada do $\Delta T = \frac{0{,}2\ \text{s}}{20} = 0{,}01\ \text{s}$.
  - **Opracowanie wyników:** z tabeli $(l, t_{20}, T, T^2)$ wykonaj wykres $T^2(l)$ ze słupkami niepewności, dopasuj prostą $T^2 = a \cdot l$, odczytaj nachylenie $a$ wraz z niepewnością $\Delta a$ (z maksymalnej i minimalnej dopuszczalnej prostej), a następnie oblicz $g = \frac{4\pi^2}{a}$ oraz $\Delta g = g \cdot \frac{\Delta a}{a}$.
```

## Przykłady rozwiązane krok po kroku

Przeanalizujmy trzy klasyczne przykłady: pełne opracowanie danych laboratoryjnych do wyznaczenia $g$, analizę zegara wahadłowego na Księżycu i w windzie oraz elegancki związek między wydłużeniem statycznym pionowej sprężyny a jej okresem drgań.

```derivation
prediction:
  question: 'Chcesz odczytać $g$ z nachylenia jednej prostej. Co naniesiesz na oś pionową, jeśli na poziomej jest długość wahadła?'
  choices:
    - label: 'Kwadrat okresu $T^2$'
      spoken: 'Kwadrat okresu, T do kwadratu'
      correct: true
      feedback: 'Podnieś obie strony wzoru na okres do kwadratu. W $T^2=(4\pi^2/g)l$ cały nawias jest nachyleniem $a$, więc $g=4\pi^2/a$.'
    - label: 'Okres $T$'
      spoken: 'Okres T'
      correct: false
      feedback: 'Cztery razy dłuższe wahadło ma tylko dwa razy dłuższy okres. Poszukaj wielkości, która przy tej zmianie wzrośnie czterokrotnie.'
  figure:
    model: fizyka/nachylenie-wahadla
    alt: 'Te same cztery pomiary okresu wahadła na dwóch wykresach. Porównaj nachylenia siecznych.'
title: 'Przykład 1: Wyznaczenie przyspieszenia g z wykresu T²(l) i ocena niepewności'
intro: 'Podczas doświadczenia z wahadłem matematycznym (małe kąty $\theta \approx 8^\circ$) zmierzono czasy $t_{20}$ dwudziestu pełnych okresów dla czterech długości nici $l$ (mierzonych do środka kulki): dla $l_1 = 0{,}400\ \text{m}$ uzyskano $t_{20} = 25{,}38\ \text{s}$, dla $l_2 = 0{,}600\ \text{m}$ było $31{,}08\ \text{s}$, dla $l_3 = 0{,}800\ \text{m}$ było $35{,}90\ \text{s}$, a dla $l_4 = 1{,}000\ \text{m}$ otrzymano $40{,}12\ \text{s}$. Prosta dopasowana do wszystkich punktów wykresu $T^2(l)$ przechodzi przez początek układu $(0; 0)$ oraz odczytany z niej punkt $(1{,}000\ \text{m}; 4{,}025\ \text{s}^2)$, a z prostych skrajnych oszacowano niepewność nachylenia $\Delta a = 0{,}04\ \text{s}^2/\text{m}$. Wyznacz przyspieszenie ziemskie $g$ wraz z niepewnością $\Delta g$.'
idea: 'Przeliczamy zmierzone czasy na pojedyncze okresy $T$ i ich kwadraty $T^2$, wyznaczamy nachylenie prostej $a = \frac{\Delta(T^2)}{\Delta l}$, a następnie wyliczamy $g = \frac{4\pi^2}{a}$ oraz niepewność bezwzględną $\Delta g$ metodą niepewności względnej.'
parts:
  - label: 'a) Zestawienie T oraz T² i nachylenie prostej dopasowanej'
    task: 'a = \frac{\Delta(T^2)}{\Delta l}'
    steps:
      - text: 'Dzielimy każdy czas $t_{20}$ przez $20$ i podnosimy wynik do kwadratu (sprawdźmy cztery pary punktów):'
        eq: '\begin{gathered} l_1 = 0{,}400\ \text{m}: \; T_1 = 1{,}269\ \text{s}, \; T_1^2 = 1{,}610\ \text{s}^2 \\ l_2 = 0{,}600\ \text{m}: \; T_2 = 1{,}554\ \text{s}, \; T_2^2 = 2{,}415\ \text{s}^2 \end{gathered}'
        op: 'Obliczamy pozostałe dwie pary pomiarowe dla $l_3$ i $l_4$'
        why: 'Zauważamy, że ilorazy $\frac{T^2}{l}$ są bardzo bliskie sobie ($4{,}025; 4{,}025; 4{,}028; 4{,}024\ \text{s}^2/\text{m}$), co potwierdza liniowość zależności $T^2(l)$.'
      - eq: '\begin{gathered} l_3 = 0{,}800\ \text{m}: \; T_3 = 1{,}795\ \text{s}, \; T_3^2 = 3{,}222\ \text{s}^2 \\ l_4 = 1{,}000\ \text{m}: \; T_4 = 2{,}006\ \text{s}, \; T_4^2 = 4{,}024\ \text{s}^2 \end{gathered}'
        op: 'Obliczamy nachylenie prostej dopasowanej z punktów $(0; 0)$ i $(1{,}000\ \text{m}; 4{,}025\ \text{s}^2)$ leżących na tej prostej'
        why: 'Odczytujemy współrzędne szeroko rozstawionych punktów z narysowanej prostej dopasowanej (a nie z pojedynczego punktu pomiarowego), co uśrednia rozrzut wszystkich czterech serii.'
      - eq: 'a = \frac{4{,}025\ \text{s}^2 - 0\ \text{s}^2}{1{,}000\ \text{m} - 0\ \text{m}}'
        op: 'Zapisujemy nachylenie prostej wraz z jednostką SI'
    final: 'a = 4{,}025\ \text{s}^2/\text{m}'
  - label: 'b) Wyznaczenie g i niepewności pomiarowej Δg'
    task: 'g \pm \Delta g = \;?'
    steps:
      - text: 'Porównujemy zlinearyzowany wzór wahadła $T^2 = \frac{4\pi^2}{g}l$ z równaniem prostej $T^2 = a \cdot l$:'
        eq: 'a = \frac{4\pi^2}{g}'
        op: 'Mnożymy przez $g$ i dzielimy przez $a > 0$, aby wyznaczyć wzór na $g$'
        why: 'Kontrolujemy jednostki: $[g] = \frac{1}{[\text{s}^2/\text{m}]} = \frac{\text{m}}{\text{s}^2}$ – dokładnie jednostka przyspieszenia!'
      - eq: 'g = \frac{4\pi^2}{a}'
        op: 'Podstawiamy $4\pi^2 \approx 39{,}478$ oraz $a = 4{,}025\ \text{s}^2/\text{m}$'
        why: 'Używamy pełnej dokładności $\pi \approx 3{,}1416$ w rachunkach pośrednich.'
      - eq: 'g = \frac{39{,}478}{4{,}025\ \text{s}^2/\text{m}} \approx 9{,}808\ \text{m/s}^2'
        op: 'Obliczamy niepewność względną $\frac{\Delta g}{g} = \frac{\Delta a}{a}$ i bezwzględną $\Delta g$'
        why: 'Ponieważ $g$ jest odwrotnie proporcjonalne do $a$ w pierwszej potędze (a $4\pi^2$ jest dokładną stałą matematyczną), niepewność względna $g$ równa się niepewności względnej nachylenia $a$.'
      - eq: '\begin{gathered} \frac{\Delta g}{g} = \frac{\Delta a}{a} = \frac{0{,}04\ \text{s}^2/\text{m}}{4{,}025\ \text{s}^2/\text{m}} \approx 0{,}00994 \approx 1{,}0\% \\ \Delta g = 9{,}808\ \text{m/s}^2 \cdot 0{,}00994 \approx 0{,}0975\ \text{m/s}^2 \approx 0{,}10\ \text{m/s}^2 \end{gathered}'
        op: 'Zaokrąglamy wynik $g$ do tego samego rzędu dziesiętnego co $\Delta g$'
    final: 'g = (9{,}81 \pm 0{,}10)\ \text{m/s}^2'
result: 'Wyznaczone doświadczalnie przyspieszenie ziemskie $g = (9{,}81 \pm 0{,}10)\ \text{m/s}^2$ z niepewnością względną $1{,}0\%$ jest w pełni zgodne z wartością tablicową $9{,}81\ \text{m/s}^2$.'
```

```derivation
title: 'Przykład 2: Zegar wahadłowy na Księżycu i w windzie ruszającej w górę'
intro: 'Zegar wahadłowy wyregulowany dokładnie na Ziemi (gdzie $g_Z = 9{,}81\ \text{m/s}^2$) przeniesiono kolejno: a) do bazy księżycowej ($g_K = 1{,}62\ \text{m/s}^2$), b) do windy na Ziemi ruszającej pionowo w górę z przyspieszeniem $a = 2{,}45\ \text{m/s}^2$. Oblicz stosunek nowego okresu do okresu ziemskiego w obu sytuacjach i rozstrzygnij, czy zegar będzie się spieszył, czy późnił.'
idea: 'Długość wahadła $l$ pozostaje niezmieniona, więc stosunek okresów zależy wyłącznie od pierwiastka z odwrotności stosunku przyspieszeń. Dłuższy okres oznacza wolniejsze tykanie (zegar się późni), a krótszy okres – szybsze tykanie (zegar się spieszy).'
parts:
  - label: 'a) Zegar w bazie na Księżycu'
    task: '\frac{T_K}{T_Z} = \;?'
    steps:
      - text: 'Zapisujemy wzory na okres wahadła na Księżycu i na Ziemi oraz dzielimy je stronami:'
        eq: '\frac{T_K}{T_Z} = \frac{2\pi\sqrt{\frac{l}{g_K}}}{2\pi\sqrt{\frac{l}{g_Z}}}'
        op: 'Skracamy czynnik $2\pi$ oraz długość $l$ i łączymy pierwiastki'
        why: 'Stosunek okresów jest bezwymiarowy i zależy tylko od stosunku przyspieszeń grawitacyjnych.'
      - eq: '\frac{T_K}{T_Z} = \sqrt{\frac{g_Z}{g_K}}'
        op: 'Podstawiamy $g_Z = 9{,}81\ \text{m/s}^2$ oraz $g_K = 1{,}62\ \text{m/s}^2$'
        why: 'Jednostki $\text{m/s}^2$ skracają się w liczniku i mianowniku.'
      - eq: '\frac{T_K}{T_Z} = \sqrt{\frac{9{,}81\ \text{m/s}^2}{1{,}62\ \text{m/s}^2}} = \sqrt{6{,}056}'
        op: 'Obliczamy pierwiastek i zaokrąglamy do trzech cyfr znaczących'
    final: '\frac{T_K}{T_Z} \approx 2{,}46 \quad (\text{zegar późni się})'
  - label: 'b) Zegar w windzie ruszającej w górę'
    task: '\frac{T_w}{T_Z} = \;?'
    steps:
      - text: 'Gdy winda przyspiesza w górę ($a = 2{,}45\ \text{m/s}^2$), siła bezwładności skierowana jest w dół, więc przyspieszenie efektywne wynosi $g_{\text{ef}} = g_Z + a$, a stosunek okresów przy stałej długości $l$ wyraża się wzorem:'
        eq: '\frac{T_w}{T_Z} = \sqrt{\frac{g_Z}{g_{\text{ef}}}} = \sqrt{\frac{g_Z}{g_Z + a}}'
        op: 'Obliczamy $g_{\text{ef}} = 9{,}81\ \text{m/s}^2 + 2{,}45\ \text{m/s}^2 = 12{,}26\ \text{m/s}^2$ i podstawiamy do wzoru'
        why: 'Analogicznie jak w podpunkcie a), czynniki $2\pi$ i $l$ oraz jednostki $\text{m/s}^2$ skracają się całkowicie.'
      - eq: '\frac{T_w}{T_Z} = \sqrt{\frac{9{,}81\ \text{m/s}^2}{12{,}26\ \text{m/s}^2}} = \sqrt{0{,}8002}'
        op: 'Obliczamy pierwiastek kwadratowy'
    final: '\frac{T_w}{T_Z} \approx 0{,}895 \quad (\text{zegar spieszy się})'
result: 'Na Księżycu okres wahadła wydłuża się ok. $2{,}46$ razy, więc zegar późni się dramatycznie (odmierza tylko ok. $24$ minuty w ciągu ziemskiej godziny). W windzie przyspieszającej w górę okres skraca się do ok. $89{,}5\%$ wartości spoczynkowej (o $10{,}5\%$), więc zegar spieszy się.'
```

```derivation
title: 'Przykład 3: Okres pionowej sprężyny z samego wydłużenia statycznego – bez znajomości m i k!'
intro: 'Po powieszeniu nieznanego ciężarka na pionowej sprężynie o nieznanym współczynniku sprężystości sprężyna wydłużyła się statycznie o $x_0 = 9{,}81\ \text{cm}$. Następnie ciężarek wprawiono w pionowe drgania harmoniczne. Przyjmując $g = 9{,}81\ \text{m/s}^2$, wyprowadź wzór na okres drgań $T$ wyrażony wyłącznie przez $x_0$ i $g$, a następnie oblicz $T$ oraz częstotliwość $f$.'
task: 'T = 2\pi\sqrt{\frac{x_0}{g}}'
idea: 'W statycznym położeniu równowagi ciężar równoważy siłę sprężystości ($mg = kx_0$), co pozwala zastąpić nieznany stosunek $\frac{m}{k}$ we wzorze na okres przez znany stosunek $\frac{x_0}{g}$!'
steps:
  - text: 'Z warunku równowagi statycznej ciężarka wiszącego spokojnie na pionowej sprężynie mamy:'
    eq: 'm g = k x_0'
    op: 'Dzielimy obie strony równania przez $k g > 0$, aby wyizolować iloraz $\frac{m}{k}$'
    why: 'Nie znamy osobno ani masy $m$, ani współczynnika $k$, lecz we wzorze na okres występuje wyłącznie ich iloraz $\frac{m}{k}$.'
  - eq: '\frac{m}{k} = \frac{x_0}{g}'
    op: 'Podstawiamy $\frac{m}{k} = \frac{x_0}{g}$ do wzoru na okres oscylatora sprężynowego $T = 2\pi\sqrt{\frac{m}{k}}$'
    why: 'Jak wykazaliśmy wcześniej, okres pionowej sprężyny nie zależy od grawitacji osobno, ale przez równowagę statyczną iloraz $\frac{m}{k}$ jest równy $\frac{x_0}{g}$.'
  - eq: 'T = 2\pi\sqrt{\frac{x_0}{g}}'
    op: 'Sprawdzamy jednostki SI i podstawiamy $x_0 = 9{,}81\ \text{cm} = 0{,}0981\ \text{m}$ oraz $g = 9{,}81\ \text{m/s}^2$'
    why: 'Jednostka pod pierwiastkiem to $\frac{\text{m}}{\text{m/s}^2} = \text{s}^2$, więc wynik ma jednostkę $\text{s}$.'
  - eq: '\begin{gathered} T = 2\pi\sqrt{\frac{0{,}0981\ \text{m}}{9{,}81\ \text{m/s}^2}} \\ = 2\pi\sqrt{0{,}0100\ \text{s}^2} = 2\pi \cdot 0{,}100\ \text{s} \end{gathered}'
    op: 'Obliczamy wartość przybliżoną okresu $T$ oraz częstotliwość $f = \frac{1}{T}$'
final: 'T = 0{,}200\pi\ \text{s} \approx 0{,}628\ \text{s}, \qquad f = \frac{1}{T} \approx 1{,}59\ \text{Hz}'
result: 'Pionowa sprężyna wydłużona statycznie o $x_0$ ma dokładnie taki sam okres drgań jak wahadło matematyczne o długości $l = x_0$! Tutaj $T \approx 0{,}628\ \text{s}$ i $f \approx 1{,}59\ \text{Hz}$ – bez ważenia ciężarka i bez pomiaru $k$.'
```

## Zadania do samodzielnej próby

```reveal
title: 'Zadanie 1: Zmiana masy i równoległe połączenie sprężyn'
prompt: 'Ciężarek o masie $m_1 = 0{,}20\ \text{kg}$ zawieszony na idealnej sprężynie o współczynniku $k = 80\ \text{N/m}$ wykonuje pionowe drgania harmoniczne. Oblicz: a) okres drgań $T_1$, b) jaką dodatkową masę $\Delta m$ należy dołożyć do ciężarka, aby okres drgań wzrósł dwukrotnie, c) jaki będzie okres drgań $T_r$ początkowego ciężarka ($m_1 = 0{,}20\ \text{kg}$), jeśli zawiesimy go równolegle na dwóch identycznych sprężynach po $k = 80\ \text{N/m}$ każda.'
hint: 'W podpunkcie b) pamiętaj, że $T \propto \sqrt{m}$ – aby okres wzrósł $2$ razy, całkowita masa musi wzrosnąć $4$ razy, a zadanie pyta o masę **dołożoną** $\Delta m = m_2 - m_1$! W podpunkcie c) dla połączenia równoległego $k_z = k + k = 2k$.'
idea: 'Korzystamy bezpośrednio ze wzoru $T = 2\pi\sqrt{\frac{m}{k}}$ oraz z prawa łączenia równoległego sprężyn $k_z = k_1 + k_2$.'
parts:
  - label: 'a) Początkowy okres drgań T₁'
    task: 'T_1 = \;?'
    steps:
      - text: 'Zapisujemy wzór na okres oscylatora sprężynowego i sprawdzamy jednostki:'
        eq: 'T_1 = 2\pi\sqrt{\frac{m_1}{k}}'
        op: 'Podstawiamy $m_1 = 0{,}20\ \text{kg}$ oraz $k = 80\ \text{N/m}$'
        why: 'Jednostka pod pierwiastkiem wynosi $\frac{\text{kg}}{\text{N/m}} = \text{s}^2$.'
      - eq: '\begin{gathered} T_1 = 2\pi\sqrt{\frac{0{,}20\ \text{kg}}{80\ \text{N/m}}} \\ = 2\pi\sqrt{0{,}0025\ \text{s}^2} = 2\pi \cdot 0{,}050\ \text{s} \end{gathered}'
        op: 'Wykonujemy mnożenie i przybliżamy $\pi \approx 3{,}14$'
    final: 'T_1 = 0{,}10\pi\ \text{s} \approx 0{,}314\ \text{s}'
  - label: 'b) Dodatkowa masa Δm podwajająca okres'
    task: '\Delta m = \;?'
    steps:
      - text: 'Żądamy, aby nowy okres spełniał warunek $T_2 = 2T_1$ przy niezmienionym $k$:'
        eq: '2\pi\sqrt{\frac{m_2}{k}} = 2 \cdot 2\pi\sqrt{\frac{m_1}{k}}'
        op: 'Dzielimy obie strony przez $2\pi$ i podnosimy do kwadratu'
        why: 'Obie strony są dodatnie, więc podniesienie do kwadratu jest przekształceniem równoważnym.'
      - eq: '\frac{m_2}{k} = 4 \cdot \frac{m_1}{k} \implies m_2 = 4 m_1'
        op: 'Obliczamy nową masę $m_2$ oraz masę dołożoną $\Delta m = m_2 - m_1$'
        why: 'Ciężarek $m_1$ już wisi na sprężynie, więc dokładamy wyłącznie różnicę $m_2 - m_1$.'
      - eq: '\begin{gathered} m_2 = 4 \cdot 0{,}20\ \text{kg} = 0{,}80\ \text{kg} \\ \Delta m = 0{,}80\ \text{kg} - 0{,}20\ \text{kg} \end{gathered}'
        op: 'Wykonujemy odejmowanie'
    final: '\Delta m = 0{,}60\ \text{kg}'
  - label: 'c) Okres na dwóch sprężynach połączonych równolegle'
    task: 'T_r = \;?'
    steps:
      - text: 'Dla dwóch jednakowych sprężyn połączonych równolegle zastępczy współczynnik sprężystości wynosi:'
        eq: 'k_z = k + k = 2k = 160\ \text{N/m}'
        op: 'Wstawiamy $k_z = 2k$ do wzoru na okres dla masy $m_1$'
        why: 'Dwukrotnie większa sztywność skraca okres $\sqrt{2}$-krotnie.'
      - eq: 'T_r = 2\pi\sqrt{\frac{m_1}{2k}} = \frac{T_1}{\sqrt{2}} \approx \frac{0{,}314\ \text{s}}{1{,}414}'
        op: 'Wykonujemy dzielenie i zaokrąglamy do trzech cyfr znaczących'
    final: 'T_r \approx 0{,}222\ \text{s}'
result: 'Okres początkowy wynosi $T_1 \approx 0{,}314\ \text{s}$; aby go podwoić, trzeba dołożyć $\Delta m = 0{,}60\ \text{kg}$ (do łącznej masy $0{,}80\ \text{kg}$), a zawieszenie masy $m_1$ na dwóch równoległych sprężynach skraca okres do $T_r \approx 0{,}222\ \text{s}$.'
```

```reveal
title: 'Zadanie 2: Wyznaczenie przyspieszenia grawitacyjnego na egzoplanecie'
prompt: 'Sonda badawcza wylądowała na nieznanej planecie skalistej i uruchomiła proste wahadło matematyczne o długości $l = 0{,}64\ \text{m}$. Przy małych kątach wychylenia wahadło wykonało dokładnie $N = 20$ pełnych drgań w czasie $t = 40{,}0\ \text{s}$. Oblicz: a) okres drgań $T$, b) przyspieszenie grawitacyjne $g_p$ na powierzchni tej planety.'
hint: 'Najpierw podziel całkowity czas $t$ przez liczbę pełnych drgań $N = 20$, a potem podnieś wzór $T = 2\pi\sqrt{\frac{l}{g_p}}$ do kwadratu, aby wyznaczyć $g_p$ na literach.'
idea: 'Z $N$ okresów wyznaczamy dokładny okres $T$, a ze wzoru na wahadło wyliczamy $g_p = \frac{4\pi^2 l}{T^2}$.'
parts:
  - label: 'a) Okres drgań wahadła'
    task: 'T = \;?'
    steps:
      - text: 'Okres to czas jednego pełnego drgania:'
        eq: 'T = \frac{t}{N} = \frac{40{,}0\ \text{s}}{20}'
        op: 'Wykonujemy dzielenie'
    final: 'T = 2{,}00\ \text{s}'
  - label: 'b) Przyspieszenie grawitacyjne na powierzchni planety'
    task: 'g_p = \;?'
    steps:
      - text: 'Zapisujemy wzór na okres wahadła matematycznego:'
        eq: 'T = 2\pi\sqrt{\frac{l}{g_p}}'
        op: 'Podnosimy obie strony do kwadratu'
        why: 'Pozbywamy się pierwiastka kwadratowego, aby wyizolować $g_p$ z mianownika.'
      - eq: 'T^2 = \frac{4\pi^2 l}{g_p}'
        op: 'Mnożymy przez $g_p$ i dzielimy przez $T^2 > 0$'
        why: 'Kontrola jednostek: $\frac{[\text{m}]}{[\text{s}^2]} = \text{m/s}^2$.'
      - eq: 'g_p = \frac{4\pi^2 l}{T^2}'
        op: 'Podstawiamy $l = 0{,}64\ \text{m}$ oraz $T = 2{,}00\ \text{s}$'
        why: 'Zauważamy, że $T^2 = 4{,}00\ \text{s}^2$ skraca się dokładnie z czwórką w liczniku!'
      - eq: '\begin{gathered} g_p = \frac{4\pi^2 \cdot 0{,}64\ \text{m}}{(2{,}00\ \text{s})^2} \\ = \frac{4\pi^2 \cdot 0{,}64\ \text{m}}{4{,}00\ \text{s}^2} = 0{,}64\pi^2\ \text{m/s}^2 \end{gathered}'
        op: 'Podstawiamy $\pi^2 \approx 9{,}870$ i zaokrąglamy do trzech cyfr znaczących'
    final: 'g_p \approx 6{,}32\ \text{m/s}^2'
result: 'Okres wahadła na badanej planecie wynosi $T = 2{,}00\ \text{s}$, co odpowiada lokalnemu przyspieszeniu grawitacyjnemu $g_p \approx 6{,}32\ \text{m/s}^2$ (ok. $64\%$ grawitacji ziemskiej).'
```

```reveal
title: 'Zadanie 3: Wahadło w hamującej windzie jadącej w dół'
prompt: 'W kabinie windy jadącej w dół i hamującej przed parterem ze stałą wartością opóźnienia $a = 2{,}00\ \text{m/s}^2$ zawieszono wahadło matematyczne o długości $l = 1{,}00\ \text{m}$. Przyjmij $g = 9{,}81\ \text{m/s}^2$. Wyznacz kierunek i zwrot przyspieszenia windy, oblicz okres drgań tego wahadła podczas hamowania oraz porównaj go z okresem w stojącej windzie ($T_0 \approx 2{,}01\ \text{s}$).'
hint: 'Uwaga na pułapkę zwrotu! Winda jedzie **w dół** i **hamuje** – w którą stronę musi być zwrócony pionowy wektor przyspieszenia $\vec{a}$, aby zmniejszać prędkość skierowaną w dół? W górę! Zatem pasażerowie i wahadło odczuwają przeciążenie ($g_{\text{ef}} = g + a$).'
idea: 'Ustalamy kierunek (pionowy) i zwrot (w górę) wektora przyspieszenia $\vec{a}$, wyznaczamy przyspieszenie efektywne $g_{\text{ef}} = g + a$ i podstawiamy je do wzoru na okres wahadła.'
steps:
  - text: 'Ponieważ prędkość windy ma kierunek pionowy i zwrot w dół, a jej wartość maleje (hamowanie), wektor przyspieszenia windy $\vec{a}$ ma **kierunek pionowy i zwrot w górę**. Zatem siła bezwładności $\vec{F}_b = -m\vec{a}$ działa pionowo **w dół** (zgodnie z ciężarem), co daje przyspieszenie efektywne:'
    eq: '\begin{gathered} g_{\text{ef}} = g + a \\ = 9{,}81\ \text{m/s}^2 + 2{,}00\ \text{m/s}^2 = 11{,}81\ \text{m/s}^2 \end{gathered}'
    op: 'Zapisujemy wzór na okres wahadła w nieinercjalnym układzie kabiny'
    why: 'W układzie windy wypadkowa ciężaru i siły bezwładności działa dokładnie tak jak silniejsze pole grawitacyjne $g_{\text{ef}}$.'
  - eq: 'T = 2\pi\sqrt{\frac{l}{g_{\text{ef}}}}'
    op: 'Podstawiamy $l = 1{,}00\ \text{m}$ oraz $g_{\text{ef}} = 11{,}81\ \text{m/s}^2$'
    why: 'Jednostka pod pierwiastkiem to $\frac{\text{m}}{\text{m/s}^2} = \text{s}^2$.'
  - eq: '\begin{gathered} T = 2\pi\sqrt{\frac{1{,}00\ \text{m}}{11{,}81\ \text{m/s}^2}} \\ = 2\pi\sqrt{0{,}08467\ \text{s}^2} \approx 2\pi \cdot 0{,}2910\ \text{s} \end{gathered}'
    op: 'Wykonujemy mnożenie i porównujemy wynik z okresem spoczynkowym $T_0 \approx 2{,}01\ \text{s}$'
final: 'T \approx 1{,}83\ \text{s} < T_0 \approx 2{,}01\ \text{s}'
result: 'Wektor przyspieszenia hamującej windy ma kierunek pionowy i zwrot w górę, więc w kabinie panuje przeciążenie ($g_{\text{ef}} = 11{,}81\ \text{m/s}^2$) i wahadło kołysze się szybciej – jego okres skraca się do ok. $1{,}83\ \text{s}$ (o $0{,}18\ \text{s}$ mniej niż w stojącej windzie).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: okres sprężyny, wahadło matematyczne i pomiar g'
questions:
  - question: 'Ciężarek o masie $m$ zawieszony na pionowej sprężynie o współczynniku $k$ przeniesiono z Ziemi na Księżyc (gdzie $g_K \approx \frac{1}{6}g_Z$). Co stanie się z jego wydłużeniem statycznym $x_0$ oraz z okresem pionowych drgań $T$?'
    options:
      - text: 'Zarówno wydłużenie statyczne $x_0$, jak i okres drgań $T$ zmaleją sześciokrotnie.'
        feedback: 'Wydłużenie statyczne rzeczywiście zmaleje sześciokrotnie, ale okres oscylatora sprężynowego $T = 2\pi\sqrt{\frac{m}{k}}$ nie zależy od $g$!'
      - text: 'Wydłużenie statyczne $x_0$ zmaleje sześciokrotnie, natomiast okres drgań $T$ pozostanie dokładnie taki sam jak na Ziemi.'
        correct: true
      - text: 'Wydłużenie statyczne $x_0$ pozostanie bez zmian, a okres $T$ wzrośnie $\sqrt{6}$ razy.'
        feedback: 'Okres rośnie $\sqrt{6}$ razy dla wahadła matematycznego, a nie dla sprężyny. Dodatkowo mniejszy ciężar na Księżycu oznacza mniejsze wydłużenie statyczne $x_0 = \frac{mg}{k}$.'
      - text: 'Wydłużenie statyczne $x_0$ zmaleje sześciokrotnie, a okres $T$ wzrośnie $\sqrt{6}$ razy.'
        feedback: 'Pomylono oscylator sprężynowy z wahadłem matematycznym! Dla pionowej sprężyny grawitacja tylko przesuwa położenie równowagi i nie wchodzi do wzoru na $T$.'
    explanation: |
      Wydłużenie statyczne wynosi $x_0 = \frac{mg}{k}$, więc przy sześciokrotnie mniejszym $g$ maleje ono sześciokrotnie. Natomiast okres drgań sprężyny $T = 2\pi\sqrt{\frac{m}{k}}$ zależy wyłącznie od masy ciężarka i sztywności sprężyny – na Księżycu (i nawet na orbicie w nieważkości!) jest identyczny jak na Ziemi.
  - question: 'Aby okres drgań wahadła matematycznego (przy małych kątach wychylenia) wzrósł **trzykrotnie**, należy:'
    options:
      - text: 'zwiększyć masę kulki dziewięciokrotnie przy tej samej długości nici.'
        feedback: 'Okres wahadła matematycznego w ogóle nie zależy od masy kulki!'
      - text: 'zwiększyć amplitudę kątową trzykrotnie.'
        feedback: 'Dla małych kątów okres wahadła nie zależy od amplitudy (izochronizm).'
      - text: 'wydłużyć nić trzykrotnie.'
        feedback: 'Długość $l$ stoi pod pierwiastkiem! Trzykrotne wydłużenie nici zwiększy okres tylko $\sqrt{3} \approx 1{,}73$ razy.'
      - text: 'wydłużyć nić dziewięciokrotnie.'
        correct: true
    explanation: |
      Ze wzoru $T = 2\pi\sqrt{\frac{l}{g}}$ wynika, że $T \propto \sqrt{l}$. Aby otrzymać $T' = 3T$, musimy mieć $\sqrt{\frac{l'}{l}} = 3$, czyli $l' = 9l$.
  - question: 'Dwie identyczne lekkie sprężyny o współczynniku sprężystości $k$ połączono najpierw równolegle, a potem szeregowo. Ile wynosi stosunek zastępczego współczynnika w połączeniu równoległym do zastępczego współczynnika w połączeniu szeregowym ($\frac{k_{\text{równ}}}{k_{\text{szer}}}$)?'
    options:
      - text: '$4$'
        correct: true
      - text: '$2$'
        feedback: 'W połączeniu równoległym sztywność rośnie do $2k$, ale w połączeniu szeregowym maleje do $\frac{k}{2}$ – podziel $2k$ przez $\frac{k}{2}$!'
      - text: '$1$'
        feedback: 'Połączenie równoległe usztywnia układ, a szeregowe go zmiękcza – współczynniki zastępcze są różne.'
      - text: '$\frac{1}{4}$'
        feedback: 'Odwrócono licznik z mianownikiem! Pytanie dotyczy stosunku większego $k_{\text{równ}} = 2k$ do mniejszego $k_{\text{szer}} = \frac{k}{2}$.'
    explanation: |
      Dla dwóch jednakowych sprężyn o współczynniku $k$: $k_{\text{równ}} = k + k = 2k$, natomiast $\frac{1}{k_{\text{szer}}} = \frac{1}{k} + \frac{1}{k} = \frac{2}{k} \implies k_{\text{szer}} = \frac{k}{2}$. Stąd $\frac{k_{\text{równ}}}{k_{\text{szer}}} = \frac{2k}{k/2} = 4$.
  - question: 'W doświadczeniu wyznaczania przyspieszenia ziemskiego $g$ za pomocą wahadła matematycznego sporządzono wykres zależności $T^2(l)$ i otrzymano prostą o współczynniku kierunkowym $a = 4{,}00\ \text{s}^2/\text{m}$. Jaką wartość przyspieszenia $g$ wyznaczono w tym doświadczeniu?'
    options:
      - text: '$g \approx 1{,}57\ \text{m/s}^2$'
        feedback: 'Użyto $2\pi$ zamiast $4\pi^2$ w liczniku wzoru! Pamiętaj o podniesieniu $2\pi$ do kwadratu.'
      - text: '$g \approx 2{,}47\ \text{m/s}^2$'
        feedback: 'Podzielono $\pi^2$ przez $4$ zamiast $4\pi^2$ przez $4{,}00$.'
      - text: '$g \approx 9{,}87\ \text{m/s}^2$'
        correct: true
      - text: '$g \approx 157{,}9\ \text{m/s}^2$'
        feedback: 'Pomnożono $4\pi^2$ przez $a$ zamiast podzielić! Z równania $T^2 = \frac{4\pi^2}{g}l$ mamy $a = \frac{4\pi^2}{g}$, czyli $g = \frac{4\pi^2}{a}$.'
    explanation: |
      Z zależności $T^2 = \frac{4\pi^2}{g}l$ wynika, że nachylenie prostej wynosi $a = \frac{4\pi^2}{g}$, a więc:

      $$
      g = \frac{4\pi^2}{a} = \frac{4\pi^2}{4{,}00\ \text{s}^2/\text{m}} = \pi^2\ \text{m/s}^2 \approx 9{,}87\ \text{m/s}^2
      $$
  - question: 'Dlaczego w doświadczeniu z wahadłem matematycznym mierzymy ręcznym stoperem czas $20$ pełnych okresów i uruchamiamy stoper przy przejściu kulki przez położenie równowagi?'
    options:
      - text: 'Ponieważ podczas pierwszych kilkunastu drgań wahadło dopiero nabiera właściwego okresu.'
        feedback: 'Okres małych drgań jest stały od pierwszego wahnięcia – mierzenie wielu okresów służy zmniejszeniu niepewności pomiarowej czasu!'
      - text: 'Ponieważ dzielenie przez $20$ zmniejsza dwudziestokrotnie wpływ niepewności czasu reakcji na pojedynczy okres, a w położeniu równowagi kulka ma największą szybkość, więc moment jej przejścia obok znacznika jest najlepiej określony.'
        correct: true
      - text: 'Ponieważ w skrajnym położeniu wahadło ma zbyt dużą szybkość, żeby zdążyć nacisnąć stoper.'
        feedback: 'Jest dokładnie odwrotnie: w skrajnym położeniu kulka ma zerową prędkość i przez dłuższą chwilę pozostaje niemal w tym samym miejscu, co utrudnia precyzyjne wskazanie momentu zwrotu.'
      - text: 'Ponieważ dopiero przy $20$ okresach przestaje mieć znaczenie długość nici $l$.'
        feedback: 'Długość nici $l$ zawsze decyduje o okresie wahadła – pomiar wielokrotny poprawia wyłącznie dokładność pomiaru czasu $T$.'
    explanation: |
      Ręczny stoper obarczony jest głównie czasem reakcji człowieka ($\Delta t \approx 0{,}2\ \text{s}$). Mierząc $N = 20$ okresów, dzielimy tę niepewność przez $20$ ($\Delta T = \frac{\Delta t}{20} \approx 0{,}01\ \text{s}$), a wyzwalanie stopera przy przejściu kulki przez położenie równowagi (gdzie $|v| = v_{\max}$) minimalizuje niepewność oceny położenia.
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z lekcji
text: |
  - **Oscylator sprężynowy:** $T = 2\pi\sqrt{\frac{m}{k}}$ i $\omega = \sqrt{\frac{k}{m}}$ – okres nie zależy od amplitudy ani od przyspieszenia $g$ (na pionowej sprężynie ciężar przesuwa tylko położenie równowagi o $x_0 = \frac{mg}{k}$, co daje elegancki związek $T = 2\pi\sqrt{\frac{x_0}{g}}$).
  - **Łączenie sprężyn:** równoległe usztywnia układ ($k_z = k_1 + k_2$), a szeregowe zmiękcza go ($\frac{1}{k_z} = \frac{1}{k_1} + \frac{1}{k_2}$).
  - **Wahadło matematyczne ($\theta \lesssim 10^\circ$):** przybliżenie $\sin\theta \approx \theta = \frac{s}{l}$ daje $a_s = -\frac{g}{l}s$, skąd $T = 2\pi\sqrt{\frac{l}{g}}$ – okres nie zależy od masy ani od małej amplitudy (izochronizm).
  - **Wahadło w windzie:** w układzie przyspieszającym podstawiamy $g_{\text{ef}} = g + a$ (przyspieszenie w górę) lub $g_{\text{ef}} = g - a$ (przyspieszenie w dół).
  - **Wyznaczanie $g$ w laboratorium:** pomiar $20$ okresów przy przejściu przez położenie równowagi i linearyzacja $T^2(l) = \frac{4\pi^2}{g}l$ pozwalają wyznaczyć $g = \frac{4\pi^2}{a}$ z niepewnością rzędu $1\%$.
```
