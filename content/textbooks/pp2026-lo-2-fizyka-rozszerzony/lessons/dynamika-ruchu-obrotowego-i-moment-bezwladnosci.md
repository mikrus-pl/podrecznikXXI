---
title: "Dynamika ruchu obrotowego: przyspieszenie kątowe, moment bezwładności i toczenie"
requirements: ["III.2", "III.4", "III.5", "III.8.b"]
minutes: 50
status: recenzja
goals:
  - zastosujesz równania kinematyki ruchu obrotowego ze stałym przyspieszeniem kątowym oraz powiążesz wielkości kątowe z liniowymi,
  - obliczysz moment bezwładności układu punktów materialnych i standardowych brył jednorodnych oraz zapiszesz II zasadę dynamiki dla ruchu obrotowego,
  - wyznaczysz przyspieszenie i siłę naciągu w układach z masywnym krążkiem lub walcem,
  - obliczysz całkowitą energię kinetyczną bryły toczącej się bez poślizgu i uzasadnisz wynik wyścigu brył na równi pochyłej.
keywords: [przyspieszenie kątowe, kinematyka ruchu obrotowego, moment bezwładności, II zasada dynamiki dla obrotu, energia kinetyczna ruchu obrotowego, toczenie bez poślizgu, równia pochyła]
---

## Która bryła wygra wyścig z równi pochyłej?

Ustaw na szczycie długiej deski trzy jednorodne przedmioty o **identycznej masie** i **identycznym promieniu**: pełną stalową kulę, pełny metalowy walec oraz cienkościenną pustą w środku rurę (obręcz). Gdyby wszystkie trzy mogły się ślizgać bez tarcia i bez obrotu, dotarłyby na dół równocześnie. Teraz jednak puszczasz je swobodnie, aby **stoczyły się bez poślizgu**.

Zwycięzca jest zaskakujący i niepodważalny: **zawsze wygrywa pełna kula**, jako drugi wpada na metę pełny walec, a wydrążona obręcz zostaje wyraźnie w tyle. Co więcej, w idealnym toczeniu bez poślizgu (przy pominięciu oporu powietrza oraz odkształceń brył i podłoża) wynik wyścigu w ogóle nie zależy od masy ani promienia brył – nawet mała pełna szklana kulka zawsze pokona wielki cienkościenny stalowy pierścień!

Dlaczego kształt i rozkład masy wewnątrz bryły decydują o tym, jak chętnie nabiera ona prędkości? W tej lekcji poznasz **moment bezwładności**, sformułujesz **II zasadę dynamiki dla ruchu obrotowego** i rozwikłasz zagadkę energii toczenia bez poślizgu.

```recap
title: Zanim zaczniesz – odśwież ruch po okręgu, moment siły i energię
prompt: Jeśli któreś z wcześniejszych pojęć wymaga szybkiego przypomnienia, otwórz wybraną kartę.
tabs:
  - label: Ruch po okręgu i prędkość kątowa
    text: 'Kąt zakreślony w radianach to $\varphi = \frac{s}{r}$, prędkość kątowa wynosi $\omega = \frac{\Delta\varphi}{\Delta t} = \frac{2\pi}{T} = 2\pi f\ [\text{rad/s}]$, a prędkość liniowa punktu w odległości $r$ od osi to $v = \omega r$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-po-okregu-jednostajny-i-niejednostajny
    linkLabel: Przypomnij ruch po okręgu
  - label: Moment siły i bryła sztywna
    text: 'Moment siły $\vec{F}$ względem osi obrotu wynosi $M = r F \sin\alpha\ [\text{N}\cdot\text{m}]$. Dla siły stycznej do okręgu o promieniu $r$ zachodzi $\alpha = 90^\circ$, więc $M = rF$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/srodek-masy-i-statyka-bryly-sztywnej
    linkLabel: Wróć do momentu siły
  - label: II zasada dynamiki Newtona
    text: 'W inercjalnym układzie odniesienia siła wypadkowa nadaje masie $m$ przyspieszenie liniowe zgodnie z równaniem $\vec{F}_{\text{wyp}} = m\vec{a}$. W układach z nicią zapisujemy osobne równanie dynamiki dla każdego ciała.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Przypomnij II zasadę Newtona
  - label: Zasada zachowania energii
    text: 'Jeżeli na ciało (lub układ ciał) poza siłą grawitacji nie działają żadne inne siły wykonujące pracę, suma energii kinetycznej i potencjalnej grawitacji pozostaje stała: $E_{k,1} + E_{p,1} = E_{k,2} + E_{p,2}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Przypomnij bilans energii mechanicznej
```

## Kinematyka ruchu obrotowego wokół stałej osi

Kiedy koło rowerowe rozpędza się wokół swojej osi, punkty na oponie poruszają się znacznie szybciej liniowo niż punkty na piaście w pobliżu środka. Wszystkie punkty bryły sztywnej obracają się jednak w tym samym czasie o **ten sam kąt $\varphi$** (wyrażony w radianach), mają **tę samą prędkość kątową $\omega$** oraz **to samo przyspieszenie kątowe $\varepsilon$**.

```callout
kind: definicja
title: Przyspieszenie kątowe i równania ruchu obrotowego jednostajnie zmiennego
text: |
  **Przyspieszenie kątowe** $\varepsilon$ (stałe w ruchu jednostajnie zmiennym lub chwilowe dla bardzo krótkiego przedziału czasu $\Delta t \to 0$) informuje, jak szybko zmienia się prędkość kątowa bryły w czasie:

  $$
  \varepsilon = \frac{\Delta\omega}{\Delta t} = \frac{\omega - \omega_0}{\Delta t} \qquad \left[\frac{\text{rad}}{\text{s}^2}\right]
  $$

  W ruchu obrotowym jednostajnie zmiennym ($\varepsilon = \text{const}$) prędkość kątowa $\omega(t)$ i kąt obrotu $\varphi(t)$ po czasie $t$ (przy początkowej prędkości kątowej $\omega_0$) spełniają równania w pełni analogiczne do ruchu prostoliniowego:

  $$
  \omega(t) = \omega_0 + \varepsilon t, \qquad \varphi(t) = \omega_0 t + \frac{1}{2}\varepsilon t^2, \qquad \omega^2 - \omega_0^2 = 2\varepsilon\varphi
  $$

  Dla każdego punktu bryły odległego o $r$ od osi obrotu (przy obrocie w jednym kierunku, $\omega \ge 0$, $\varphi \ge 0$) wielkości liniowe wiążą się z kątowymi przez mnożenie przez promień $r$:
  - droga po łuku: $s = \varphi r$,
  - wartość prędkości liniowej (stycznej): $v = \omega r$,
  - **przyspieszenie styczne** (zmieniające wartość prędkości): $a_s = \frac{\Delta v}{\Delta t} = \frac{\Delta(\omega r)}{\Delta t} = \varepsilon r$,
  - **przyspieszenie dośrodkowe** (zakrzywiające tor ku osi): $a_d = \frac{v^2}{r} = \omega^2 r$.
```

Zwróć szczególną uwagę na rozróżnienie dwóch składowych przyspieszenia każdego punktu obracającej się bryły:
- składowa **styczna** $a_s = \varepsilon r$ leży wzdłuż okręgu i odpowiada za rozpędzanie lub hamowanie obrotu (dla ruchu jednostajnego $\varepsilon = 0$, więc $a_s = 0$),
- składowa **dośrodkowa** $a_d = \frac{v^2}{r} = \omega^2 r$ jest skierowana zawsze ku osi obrotu i występuje nawet wtedy, gdy szybkość jest stała – bo zmienia się kierunek wektora prędkości $\vec{v}$.

Przypomnij sobie geometryczne pochodzenie przyspieszenia dośrodkowego na poniższym modelu interaktywnym.

```scene
experiment: 'Zmniejsz kąt z 60° do 10°. Porównaj długości obu strzałek prędkości i strzałki ich różnicy Δv. Jak może zmieniać się prędkość, skoro szybkość wciąż wynosi 20 m/s?'
model: fizyka/ruch-po-okregu-niejednostajny
title: 'Skąd się bierze przyspieszenie dośrodkowe?'
caption: 'Widok z góry: pociąg jedzie po łuku o promieniu 500 m ze stałą szybkością 20 m/s. Suwak ustawia kąt Δφ między dwoma położeniami. Obok – trójkąt prędkości: oba wektory przeniesione do wspólnego początku.'
height: 480
markers: false
params: { tryb: dv, r: 500, v: 20 }
controls:
  - { id: kat, label: 'Kąt Δφ między położeniami', type: slider, min: 5, max: 120, step: 5, value: 60, unit: '°' }
steps:
  - title: Ta sama szybkość, inny kierunek
    text: 'W dwóch chwilach pociąg ma prędkości $\vec{v}_1$ i $\vec{v}_2$ o tej samej wartości $20\ \text{m/s}$. Każda jest styczna do okręgu, więc są obrócone względem siebie o ten sam kąt $\Delta\varphi$, o jaki obrócił się promień.'
    state: { kat: 60 }
    focus: predkosci
  - title: Zmiana prędkości nie jest zerem
    text: 'Przenosimy oba wektory do wspólnego początku. Zmiana prędkości $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$ prowadzi od grota $\vec{v}_1$ do grota $\vec{v}_2$. Szybkość się nie zmieniła, a mimo to $\Delta\vec{v} \neq \vec{0}$ – więc jest przyspieszenie.'
    state: { kat: 60 }
  - title: Δv celuje w środek
    text: 'Różowa przerywana linia to promień w połowie łuku. Strzałka $\Delta\vec{v}$ jest do niej równoległa i skierowana do środka okręgu. Przy $\Delta\varphi = 60^\circ$: $\lvert \Delta\vec{v} \rvert = 20\ \text{m/s}$, $\Delta t = 26{,}2\ \text{s}$, więc średnio $\frac{\lvert \Delta\vec{v} \rvert}{\Delta t} \approx 0{,}764\ \text{m/s}^2$.'
    state: { kat: 60 }
  - title: Coraz bliższe chwile
    text: 'Przy $\Delta\varphi = 10^\circ$ strzałka $\Delta\vec{v}$ jest krótka ($3{,}49\ \text{m/s}$), ale czas też jest krótki ($4{,}36\ \text{s}$). Iloraz wynosi $0{,}799\ \text{m/s}^2$ – prawie dokładnie $\frac{v^2}{r} = \frac{20^2}{500}\ \text{m/s}^2 = 0{,}80\ \text{m/s}^2$. W granicy otrzymujemy przyspieszenie dośrodkowe.'
    state: { kat: 10 }
  - title: Twoja kolej
    text: 'Ustaw $\Delta\varphi = 90^\circ$ (ćwierć okrążenia). Ile wynosi wtedy $\lvert \Delta\vec{v} \rvert$? Policz z twierdzenia Pitagorasa, a potem sprawdź na rysunku.'
    state: { kat: 60 }
parts:
  - id: okrag
    name: Łuk i promienie
    text: 'Łuk przebyty między dwiema chwilami. Promienie do obu położeń tworzą kąt $\Delta\varphi$.'
  - id: srodek
    name: Środek okręgu
    text: 'Tu celuje zmiana prędkości $\Delta\vec{v}$, a więc i przyspieszenie dośrodkowe.'
  - id: predkosci
    name: Prędkości v₁ i v₂
    text: 'Styczne do okręgu, tej samej długości. Każda jest prostopadła do swojego promienia.'
  - id: trojkat
    name: Trójkąt prędkości
    text: 'Te same wektory $\vec{v}_1$ i $\vec{v}_2$ zaczepione we wspólnym punkcie. Kąt między nimi to $\Delta\varphi$.'
  - id: zmiana
    name: Zmiana prędkości Δv
    text: 'Od grota $\vec{v}_1$ do grota $\vec{v}_2$. Jej wartość to $2v\sin\frac{\Delta\varphi}{2}$, a dla małych kątów w przybliżeniu $v\,\Delta\varphi$.'
  - id: liczby
    name: Liczby
    text: 'Czas $\Delta t = \frac{r\,\Delta\varphi}{v}$ (kąt w radianach), wartość $\lvert\Delta\vec{v}\rvert$ i ich iloraz porównany z $\frac{v^2}{r}$.'
```

## Moment bezwładności i II zasada dynamiki dla obrotu

Chwyć długi lekki drążek w połowie długości i spróbuj szybko obracać go w dłoni tam i z powrotem. Następnie zamocuj na drążku dwa jednakowe ciężarki po $1\ \text{kg}$ – najpierw tuż obok dłoni, a potem na samych końcach drążka. Masa całego układu w obu przypadkach jest **dokładnie taka sama**, a jednak przy ciężarkach odsuniętych na końce rozkręcenie i zatrzymanie drążka wymaga wielokrotnie większego wysiłku!

Skąd bierze się ten ogromny wzrost oporu przeciwko zmianie ruchu obrotowego? Wyprowadźmy tę zależność bezpośrednio z II zasady dynamiki Newtona! Rozpatrz małą cząstkę o masie $m_i$ umocowaną w odległości $r_i$ od nieruchomej osi obrotu. Aby nadać bryle przyspieszenie kątowe $\varepsilon$, ta cząstka musi uzyskać przyspieszenie styczne $a_{s,i} = \varepsilon r_i$. Nadanie takiego przyspieszenia wymaga stycznej składowej siły wypadkowej o wartości:

$$
F_{s,i} = m_i a_{s,i} = m_i \varepsilon r_i
$$

Mnożymy obie strony tej równości przez promień $r_i$, aby przejść od siły stycznej $F_{s,i}$ do momentu siły $M_i = r_i F_{s,i}$:

$$
M_i = r_i F_{s,i} = (m_i r_i^2)\varepsilon
$$

Zauważ, że promień $r_i$ wszedł do wzoru **w kwadracie** ($r_i^2$): raz dlatego, że dalszy punkt musi nabrać większego przyspieszenia liniowego ($a_{s,i} = \varepsilon r_i$), i drugi raz dlatego, że siła działa na większym ramieniu ($M_i = r_i F_{s,i}$). Sumując momenty dla wszystkich cząstek tworzących sztywną bryłę (siły wewnętrzne między parami cząstek mają równe wartości, przeciwne zwroty i wspólną prostą działania, więc ich momenty znoszą się parami, a $\varepsilon$ jest wspólne dla całej bryły), otrzymujemy fundamentalne prawo dynamiki ruchu obrotowego!

```callout
kind: definicja
title: Moment bezwładności i II zasada dynamiki dla ruchu obrotowego
text: |
  **Moment bezwładności** $I$ układu mas punktowych względem wybranej osi obrotu definiujemy jako sumę iloczynów mas i kwadratów ich odległości prostopadłych $r_i$ od tej osi:

  $$
  I = \sum_{i=1}^{n} m_i r_i^2 = m_1 r_1^2 + m_2 r_2^2 + \dots + m_n r_n^2 \qquad [\text{kg}\cdot\text{m}^2]
  $$

  **II zasada dynamiki dla ruchu obrotowego bryły sztywnej** (o stałym momencie bezwładności $I$ względem ustalonej osi):

  $$
  M_{\text{wyp}} = I \varepsilon \iff \varepsilon = \frac{M_{\text{wyp}}}{I}
  $$

  Im dalej od osi obrotu rozłożona jest masa bryły, tym większy jest jej moment bezwładności $I$ i tym mniejsze przyspieszenie kątowe $\varepsilon$ wywoła ten sam moment siły $M_{\text{wyp}}$.
```

### Słownik analogii: ruch postępowy ↔ ruch obrotowy

Całą mechanikę ruchu obrotowego wokół stałej osi można zapamiętać błyskawicznie jako lustrzane odbicie znanych praw z klasy pierwszej:

| Wielkość lub prawo | Ruch postępowy | Ruch obrotowy wokół stałej osi | Jednostka SI (obrót) |
|---|---|---|---|
| Położenie / przemieszczenie | $x$, $\Delta x$ | kąt obrotu $\varphi$, $\Delta\varphi$ | $\text{rad}$ |
| Prędkość | $v = \frac{\Delta x}{\Delta t}$ | prędkość kątowa $\omega = \frac{\Delta\varphi}{\Delta t}$ | $\text{rad/s}$ |
| Przyspieszenie | $a = \frac{\Delta v}{\Delta t}$ | przyspieszenie kątowe $\varepsilon = \frac{\Delta\omega}{\Delta t}$ | $\text{rad/s}^2$ |
| Miara bezwładności | masa $m$ | moment bezwładności $I = \sum m_i r_i^2$ | $\text{kg}\cdot\text{m}^2$ |
| Przyczyna zmiany ruchu | siła wypadkowa $F_{\text{wyp}}$ | wypadkowy moment siły $M_{\text{wyp}}$ | $\text{N}\cdot\text{m}$ |
| II zasada dynamiki | $F_{\text{wyp}} = m a$ | $M_{\text{wyp}} = I \varepsilon$ | $\text{N}\cdot\text{m} = \text{kg}\cdot\text{m}^2/\text{s}^2$ |
| Energia kinetyczna | $E_k = \frac{1}{2}mv^2$ | $E_{k,\text{obr}} = \frac{1}{2}I\omega^2$ | $\text{J}$ |

### Momenty bezwładności jednorodnych brył

Dla brył ciągłych sumę $\sum m_i r_i^2$ wyznacza się za pomocą rachunku całkowego, otrzymując proste wzory (dostępne również w karcie wzorów maturalnych). Zauważ, jak pięknie zgadzają się one z intuicją rozkładu masy – im więcej materiału skupiono blisko osi, tym mniejszy współczynnik liczbowy przed $mr^2$:

| Jednorodna bryła sztywna o masie $m$ | Położenie osi obrotu | Moment bezwładności $I$ | Współczynnik kształtu $c$ |
|---|---|---|---|
| Cienka obręcz / wydrążony cienkościenny walec o promieniu $r$ | oś symetrii (cała masa w odległości $r$) | $I = m r^2$ | $c = 1$ |
| Cienka wydrążona sfera o promieniu $r$ | dowolna oś przez środek | $I = \frac{2}{3} m r^2$ | $c = \frac{2}{3} \approx 0{,}67$ |
| Pełny walec lub płaski krążek o promieniu $r$ | oś symetrii obrotowej | $I = \frac{1}{2} m r^2$ | $c = \frac{1}{2} = 0{,}50$ |
| Pełna kula o promieniu $r$ | dowolna oś przez środek | $I = \frac{2}{5} m r^2$ | $c = \frac{2}{5} = 0{,}40$ |
| Cienki pręt o długości $l$ | oś prostopadła przez **środek** pręta | $I = \frac{1}{12} m l^2$ | – |
| Cienki pręt o długości $l$ | oś prostopadła przez **koniec** pręta | $I = \frac{1}{3} m l^2$ | – |

```callout
kind: uwaga
title: Moment bezwładności zależy od wyboru osi obrotu!
text: |
  Masa $m$ jest stałą cechą ciała, lecz **moment bezwładności $I$ nie istnieje bez wskazania osi obrotu**. Porównaj dwa ostatnie wiersze tabeli: ten sam jednorodny pręt obracany wokół swojego końca ($I = \frac{1}{3}ml^2$) ma aż **cztery razy większy** moment bezwładności niż obracany wokół środka ($I = \frac{1}{12}ml^2$), ponieważ przy osi na końcu jego fragmenty leżą średnio znacznie dalej od osi!
```

```derivation
prediction:
  question: 'Odsuwasz tylko pierwszy ciężarek dwa razy dalej od osi. Jak zmieni się jego wkład do momentu bezwładności?'
  choices:
    - label: 'Podwoi się'
      correct: false
      feedback: 'Pierwsza potęga ramienia występuje w momencie siły. Tutaj podstaw $v=\omega r$ do energii kinetycznej i policz potęgi $r$.'
    - label: 'Wzrośnie czterokrotnie'
      correct: true
      feedback: 'Przy tej samej prędkości kątowej ciężarek porusza się dwa razy szybciej. W energii występuje kwadrat prędkości, stąd $m_1(2r_1)^2=4m_1r_1^2$. Drugi składnik się nie zmienia.'
title: 'Przykład 1 – Moment bezwładności układu mas i rozpędzanie ramienia'
intro: 'Dane: do nieważkiego sztywnego pręta obracającego się w płaszczyźnie poziomej bez tarcia wokół pionowej osi przechodzącej przez punkt $O$ zamocowano dwa małe ciężarki (punkty materialne): $m_1 = 2{,}0\ \text{kg}$ w odległości $r_1 = 0{,}40\ \text{m}$ od osi oraz $m_2 = 3{,}0\ \text{kg}$ po przeciwnej stronie osi w odległości $r_2 = 0{,}20\ \text{m}$. Do ciężarka $m_1$ przyłożono stałą co do wartości poziomą siłę $F = 22\ \text{N}$ skierowaną stale prostopadle do pręta. a) Oblicz moment bezwładności $I$ tego układu względem osi $O$. b) Wyznacz przyspieszenie kątowe $\varepsilon$, prędkość kątową $\omega$ oraz liczbę obrotów $N$ wykonanych ze spoczynku w czasie $t = 3{,}0\ \text{s}$.'
idea: 'Moment bezwładności dwóch mas punktowych obliczamy wprost z definicji $I = m_1 r_1^2 + m_2 r_2^2$. Przyspieszenie kątowe wyznaczamy z II zasady dynamiki dla obrotu $\varepsilon = \frac{M}{I}$, a następnie stosujemy równania kinematyki ruchu obrotowego jednostajnie przyspieszonego.'
parts:
  - label: 'a) moment bezwładności układu względem osi O'
    task: 'I = m_1 r_1^2 + m_2 r_2^2'
    steps:
      - text: 'Ponieważ oba ciężarki obracają się wokół tej samej osi $O$, ich momenty bezwładności po prostu się dodają (niezależnie od tego, że leżą po przeciwnych stronach osi, bo odległość $r_i$ podnosimy do kwadratu):'
        eq: 'I = m_1 r_1^2 + m_2 r_2^2'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Każdy składnik ma jednostkę $\text{kg}\cdot\text{m}^2$, czyli poprawną jednostkę SI momentu bezwładności.'
      - eq: '\begin{gathered} I = 2{,}0\ \text{kg} \cdot (0{,}40\ \text{m})^2 + 3{,}0\ \text{kg} \cdot (0{,}20\ \text{m})^2 \\ I = 2{,}0 \cdot 0{,}16\ \text{kg}\cdot\text{m}^2 + 3{,}0 \cdot 0{,}04\ \text{kg}\cdot\text{m}^2 \end{gathered}'
        op: 'Obliczamy oba iloczyny i dodajemy je do siebie'
        why: 'Zauważ: lżejszy ciężarek ($2{,}0\ \text{kg}$) daje prawie trzy razy większy wkład ($0{,}32\ \text{kg}\cdot\text{m}^2$) niż cięższy ($0{,}12\ \text{kg}\cdot\text{m}^2$), ponieważ leży dwa razy dalej od osi ($2^2 = 4$).'
    final: 'I = 0{,}32\ \text{kg}\cdot\text{m}^2 + 0{,}12\ \text{kg}\cdot\text{m}^2 = 0{,}44\ \text{kg}\cdot\text{m}^2'
  - label: 'b) przyspieszenie kątowe, prędkość kątowa i liczba obrotów'
    task: '\varepsilon = \frac{r_1 F}{I}'
    steps:
      - text: 'Siła $F$ działa prostopadle do pręta w odległości $r_1$ od osi ($\sin 90^\circ = 1$), więc wypadkowy moment siły wynosi $M = r_1 F$. Z II zasady dynamiki dla ruchu obrotowego:'
        eq: '\varepsilon = \frac{M}{I} = \frac{r_1 F}{I}'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Jednostka: $\frac{\text{N}\cdot\text{m}}{\text{kg}\cdot\text{m}^2} = \frac{\text{kg}\cdot\text{m/s}^2 \cdot \text{m}}{\text{kg}\cdot\text{m}^2} = \frac{1}{\text{s}^2} = \text{rad/s}^2$ (radian jest wielkością bezwymiarową).'
      - eq: '\begin{gathered} \varepsilon = \frac{0{,}40\ \text{m} \cdot 22\ \text{N}}{0{,}44\ \text{kg}\cdot\text{m}^2} = \frac{8{,}8\ \text{N}\cdot\text{m}}{0{,}44\ \text{kg}\cdot\text{m}^2} \\ \varepsilon = 20\ \text{rad/s}^2 \end{gathered}'
        op: 'Zapisujemy wzory na prędkość kątową $\omega$ i kąt obrotu $\varphi$ ze spoczynku ($\omega_0 = 0$) i podstawiamy $t = 3{,}0\ \text{s}$'
        why: 'Dla stałego przyspieszenia kątowego $\varepsilon = 20\ \text{rad/s}^2$ stosujemy bezpośrednio $\omega = \varepsilon t$ oraz $\varphi = \frac{1}{2}\varepsilon t^2$.'
      - eq: '\begin{gathered} \omega = \varepsilon t = 20\ \text{rad/s}^2 \cdot 3{,}0\ \text{s} = 60\ \text{rad/s} \\ \varphi = \frac{1}{2}\varepsilon t^2 = \frac{1}{2} \cdot 20\ \text{rad/s}^2 \cdot (3{,}0\ \text{s})^2 = 90\ \text{rad} \end{gathered}'
        op: 'Przeliczamy kąt w radianach na liczbę obrotów $N = \frac{\varphi}{2\pi}$'
        why: 'Jeden pełny obrót odpowiada kątowi $2\pi\ \text{rad} \approx 6{,}283\ \text{rad}$.'
    final: '\begin{gathered} \varepsilon = 20\ \text{rad/s}^2, \quad \omega = 60\ \text{rad/s} \\ N = \frac{90\ \text{rad}}{2\pi\ \text{rad}} \approx 14{,}3 \end{gathered}'
result: 'Moment bezwładności układu wynosi $I = 0{,}44\ \text{kg}\cdot\text{m}^2$. Układ uzyskuje przyspieszenie kątowe $\varepsilon = 20\ \text{rad/s}^2$, osiąga po $3{,}0\ \text{s}$ prędkość kątową $60\ \text{rad/s}$ i wykonuje w tym czasie ok. $14{,}3$ obrotu (czyli $14$ pełnych obrotów).'
```

```scene
experiment: 'Najpierw podwój masę, potem osobno promień. W $I=2mr^2$ ten sam mnożnik działa inaczej na każdy z tych parametrów.'
model: fizyka/rozklad-masy
title: 'Co trudniej rozkręcić?'
caption: 'Dwie jednakowe masy punktowe na lekkim pręcie. Suwak masy dotyczy każdej z nich. Moment siły jest stały, a oś przechodzi przez środek pręta.'
height: 434
start: steps
controls:
  - { id: 'promien', label: 'Odległość od osi', type: 'slider', min: 0.25, max: 1, step: 0.05, unit: 'm', value: 0.5 }
  - { id: 'masa', label: 'Jedna masa', type: 'slider', min: 1, max: 3, step: 1, unit: 'kg', value: 1 }
steps:
  - title: 'Punkt odniesienia'
    text: 'Dla dwóch mas po 1 kg odczytaj moment bezwładności i przyspieszenie kątowe. Co się stanie po podwojeniu promienia?'
    state: { promien: 0.5, masa: 1 }
  - title: 'Dwa razy dalej'
    text: 'Moment bezwładności wzrósł czterokrotnie. Ta sama para sił zewnętrznych wywołuje cztery razy mniejsze przyspieszenie kątowe.'
    state: { promien: 1, masa: 1 }
  - title: 'Dwa razy ciężej'
    text: 'Wróć do promienia z pierwszej próby i podwój każdą masę. Teraz moment bezwładności wzrósł tylko dwukrotnie.'
    state: { promien: 0.5, masa: 2 }
```

## Układy z masywnym krążkiem: kiedy naciąg nici napędza obrót

W klasie pierwszej zakładaliśmy, że bloczek jest nieważki, więc rozkręcenie go nie wymagało żadnego momentu siły. W rzeczywistości jednak kołowrót nad studnią, bęben wciągarki czy ciężki bloczek mają niezerową masę $M$ i moment bezwładności $I$. Wtedy spadający ciężarek musi jednocześnie rozpędzić **siebie samego w dół** oraz **rozkręcić masywny walec**.

Kluczem do rozwiązania każdego takiego układu są trzy równania:
1. II zasada dynamiki ruchu postępowego dla ciężarka: $mg - F_{\text{n}} = ma$.
2. II zasada dynamiki ruchu obrotowego dla walca (siła naciągu $F_{\text{n}}$ działa stycznie na ramieniu $R$): $F_{\text{n}} R = I\varepsilon$.
3. **Więź kinematyczna** (nić odwija się bez poślizgu z powierzchni walca): przyspieszenie liniowe opadającego ciężarka jest równe przyspieszeniu stycznemu punktu na obwodzie walca, czyli $a = \varepsilon R$.

```recap
title: Narzędzie przed układem z masywnym krążkiem – układy równań i ciała połączone nicią
prompt: Zaraz połączymy równanie ruchu postępowego ciężarka z równaniem ruchu obrotowego walca.
tabs:
  - label: Układy ciał połączonych nicią
    text: 'Dla nierozciągliwej nici każde ciało opisujemy osobnym równaniem dynamiki; w równaniu ciężarka naciąg nici $F_{\text{n}}$ hamuje jego spadek ($mg - F_{\text{n}} = ma$), a jednocześnie ta sama wartość siły $F_{\text{n}}$ ciągnie stycznie obwód walca.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Wróć do układów połączonych ciał
  - label: Eliminacja niewiadomej z układu równań
    text: 'Podstawiając wyrażenie na jedną niewiadomą (np. $F_{\text{n}}$ wyrażone przez $a$) do drugiego równania, redukujemy układ dwóch równań do jednego prostego równania liniowego na $a$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Przypomnij rozwiązywanie układów równań
```

```derivation
title: 'Przykład 2 – Ciężarek rozwijający nić z masywnego jednorodnego walca'
intro: 'Dane: na jednorodny pełny walec o masie $M = 4{,}0\ \text{kg}$ i promieniu $R = 0{,}20\ \text{m}$, mogący obracać się bez tarcia wokół nieruchomej poziomej osi symetrii, nawinięto nieważką i nierozciągliwą nić. Do wolnego końca nici przywiązano ciężarek o masie $m = 2{,}0\ \text{kg}$ i puszczono go swobodnie. Przyjmujemy $g = 10\ \text{m/s}^2$. Wyznacz przyspieszenie liniowe ciężarka $a$, przyspieszenie kątowe walca $\varepsilon$ oraz wartość siły naciągu nici $F_{\text{n}}$.'
idea: 'Zapisujemy II zasadę dynamiki dla spadającego ciężarka (oś pionowa w dół) oraz II zasadę dynamiki dla obracającego się walca ($I = \frac{1}{2}MR^2$), łącząc oba równania warunkiem odwijania nici bez poślizgu $a = \varepsilon R$.'
parts:
  - label: 'a) wyznaczenie przyspieszenia liniowego ciężarka a'
    task: 'a = \frac{mg}{m + \frac{1}{2}M}'
    steps:
      - text: 'Zapisujemy układ trzech równań: ruchu postępowego ciężarka, ruchu obrotowego walca oraz warunku braku poślizgu nici na walcu:'
        eq: '\begin{cases} mg - F_{\text{n}} = m a \\ F_{\text{n}} R = I \varepsilon \\ a = \varepsilon R \end{cases}'
        op: 'Podstawiamy do drugiego równania $I = \frac{1}{2} M R^2$ oraz $\varepsilon = \frac{a}{R}$'
        why: 'Jednorodny pełny walec obracający się wokół osi symetrii ma moment bezwładności $I = \frac{1}{2}MR^2$, a z warunku braku poślizgu $\varepsilon = \frac{a}{R}$.'
      - eq: 'F_{\text{n}} R = \left(\frac{1}{2} M R^2\right) \cdot \frac{a}{R}'
        op: 'Upraszczamy potęgi promienia $R$ po prawej stronie i dzielimy obie strony przez $R > 0$'
        why: 'Promień walca $R$ skraca się całkowicie! Zostaje bardzo prosty związek między siłą naciągu nici a przyspieszeniem: $F_{\text{n}} = \frac{1}{2}Ma$.'
      - eq: 'F_{\text{n}} = \frac{1}{2} M a'
        op: 'Wstawiamy $F_{\text{n}} = \frac{1}{2}Ma$ do pierwszego równania ($mg - F_{\text{n}} = ma$)'
        why: 'W ten sposób eliminujemy nieznany naciąg nici $F_{\text{n}}$ i otrzymujemy jedno równanie na przyspieszenie $a$.'
      - eq: 'mg - \frac{1}{2} M a = m a'
        op: 'Przenosimy $\frac{1}{2}Ma$ na prawą stronę i wyłączamy $a$ przed nawias'
        why: 'Masa walca wchodzi do całkowitej bezwładności układu dokładnie z czynnikiem $\frac{1}{2}$ (tzw. masą zastępczą $\frac{I}{R^2} = \frac{1}{2}M$).'
      - eq: 'mg = \left(m + \frac{1}{2} M\right) a \implies a = \frac{mg}{m + \frac{1}{2} M}'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'W ułamku masa w liczniku i suma mas w mianowniku skracają się, pozostawiając jednostkę $g$, czyli $\text{m/s}^2$.'
      - eq: '\begin{gathered} a = \frac{2{,}0\ \text{kg} \cdot 10\ \text{m/s}^2}{2{,}0\ \text{kg} + \frac{1}{2} \cdot 4{,}0\ \text{kg}} \\ a = \frac{20\ \text{N}}{4{,}0\ \text{kg}} \end{gathered}'
        op: 'Wykonujemy dzielenie'
        why: 'Otrzymujemy $a = 5{,}0\ \text{m/s}^2$ – ciężarek spada z połową przyspieszenia ziemskiego, ponieważ połowa jego ciężaru musi rozkręcać masywny walec.'
    final: 'a = 5{,}0\ \text{m/s}^2'
  - label: 'b) przyspieszenie kątowe walca oraz siła naciągu nici'
    task: '\varepsilon = \frac{a}{R}, \quad F_{\text{n}} = \frac{1}{2} M a'
    steps:
      - text: 'Przyspieszenie kątowe walca obliczamy wprost ze związku kinematycznego $\varepsilon = \frac{a}{R}$:'
        eq: '\varepsilon = \frac{a}{R} = \frac{5{,}0\ \text{m/s}^2}{0{,}20\ \text{m}} = 25\ \text{rad/s}^2'
        op: 'Obliczamy siłę naciągu nici z wyprowadzonego wzoru $F_{\text{n}} = \frac{1}{2} M a$'
        why: 'W jednostkach $\frac{\text{m/s}^2}{\text{m}} = \text{rad/s}^2$; dla siły naciągu iloczyn $\text{kg}\cdot\text{m/s}^2$ daje niutony.'
      - eq: 'F_{\text{n}} = \frac{1}{2} M a = \frac{1}{2} \cdot 4{,}0\ \text{kg} \cdot 5{,}0\ \text{m/s}^2 = 10\ \text{N}'
        op: 'Zestawiamy obie wyznaczone wielkości i sprawdzamy wynik w równaniu ciężarka ($mg - F_{\text{n}} = ma$)'
        why: 'Kontrola: $20\ \text{N} - 10\ \text{N} = 10\ \text{N}$, co zgadza się dokładnie z $ma = 2{,}0\ \text{kg} \cdot 5{,}0\ \text{m/s}^2 = 10\ \text{N}$.'
    final: '\varepsilon = 25\ \text{rad/s}^2, \quad F_{\text{n}} = 10\ \text{N}'
result: 'Ciężarek opada z przyspieszeniem $a = 5{,}0\ \text{m/s}^2$, walec rozkręca się z przyspieszeniem kątowym $\varepsilon = 25\ \text{rad/s}^2$, a siła naciągu nici wynosi $F_{\text{n}} = 10\ \text{N}$.'
```

## Energia kinetyczna ruchu obrotowego i toczenie bez poślizgu

Dlaczego obręcz przegrała wyścig z kulą na początku lekcji? Odpowiedź leży w bilansie energii! Kiedy bryła obraca się wokół stałej osi z prędkością kątową $\omega$, każda jej drobna cząstka o masie $m_i$ w odległości $r_i$ od osi ma prędkość liniową $v_i = \omega r_i$, więc posiada zwykłą energię kinetyczną $\frac{1}{2}m_i v_i^2$. Zsumujmy energię kinetyczną wszystkich cząstek bryły:

$$
E_{k,\text{obr}} = \sum_{i=1}^{n} \frac{1}{2} m_i v_i^2 = \sum_{i=1}^{n} \frac{1}{2} m_i (\omega r_i)^2 = \frac{1}{2}\left(\sum_{i=1}^{n} m_i r_i^2\right)\omega^2 = \frac{1}{2} I \omega^2
$$

Teraz popatrz na koło samochodu lub kulę **toczącą się bez poślizgu** po drodze lub równi pochyłej. Ten ruch jest złożeniem dwóch jednoczesnych ruchów:
- **ruchu postępowego** środka masy z prędkością $v_{\text{SM}}$,
- **ruchu obrotowego** wokół osi przechodzącej przez środek masy z prędkością kątową $\omega$.

Co dokładnie oznacza słowo **„bez poślizgu”**? Dolny punkt koła dotykający nieruchomego asfaltu musi mieć w chwili styku **zerową prędkość względem podłoża** (gdyby miał niezerową prędkość, opona ślizgałaby się z piskiem po asfalcie!). Ruch postępowy przesuwa ten punkt do przodu z prędkością $+v_{\text{SM}}$, a ruch obrotowy cofa go do tyłu z prędkością $-\omega r$. Warunek braku poślizgu ma więc postać:

$$
v_{\text{styk}} = v_{\text{SM}} - \omega r = 0 \iff v_{\text{SM}} = \omega r
$$

Zauważ niezwykle ważną konsekwencję tego faktu: skoro punkt styku z podłożem chwilowo **nie ślizga się** po podłożu, to między toczącą się bryłą a równią działa **tarcie statyczne** (a nie kinetyczne!). To właśnie tarcie statyczne dostarcza momentu siły $M = r T_s$, który rozkręca kulę czy walec na równi, a jednocześnie **nie wykonuje pracy rozpraszającej energię na ciepło** (bo przemieszczenie chwilowe punktu przyłożenia siły tarcia wynosi zero!). Dlatego przy idealnym toczeniu bez poślizgu (przy pominięciu oporu powietrza oraz odkształceń bryły i podłoża, czyli tzw. oporów toczenia) **całkowita energia mechaniczna bryły jest zachowana**!

```callout
kind: zapamietaj
title: Całkowita energia kinetyczna bryły toczącej się bez poślizgu
text: |
  Całkowita energia kinetyczna bryły toczącej się bez poślizgu jest sumą energii kinetycznej ruchu postępowego środka masy oraz energii kinetycznej ruchu obrotowego wokół osi przechodzącej przez środek masy:

  $$
  E_k = E_{k,\text{post}} + E_{k,\text{obr}} = \frac{1}{2} m v_{\text{SM}}^2 + \frac{1}{2} I_{\text{SM}} \omega^2
  $$

  Jeśli bryła ma symetrię obrotową i moment bezwładności postaci $I_{\text{SM}} = c\,m r^2$ (gdzie $c = \frac{2}{5}$ dla kuli, $c = \frac{1}{2}$ dla walca, $c = 1$ dla cienkiej obręczy), to po podstawieniu warunku braku poślizgu $\omega = \frac{v_{\text{SM}}}{r}$ promień $r$ znika ze wzoru:

  $$
  E_k = \frac{1}{2} m v_{\text{SM}}^2 + \frac{1}{2} (c\, m r^2)\left(\frac{v_{\text{SM}}}{r}\right)^2 = \frac{1}{2}(1 + c)\,m v_{\text{SM}}^2
  $$
```

```recap
title: Narzędzie przed wyścigiem na równi – energia potencjalna i geometria równi
prompt: Za chwilę rozwiążemy zagadkę wyścigu brył z równi pochyłej metodą bilansu energii.
tabs:
  - label: Równia pochyła a wysokość h
    text: 'Dla równi o długości zbocza $s$ i kącie nachylenia $\alpha$ wysokość początkowa wynosi $h = s\sin\alpha$. Zmiana energii potencjalnej grawitacji zależy wyłącznie od różnicy wysokości $\Delta h$, a nie od kształtu toru.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-na-rowni-pochylej-i-pomiar-tarcia
    linkLabel: Przypomnij ruch na równi pochyłej
  - label: Zasada zachowania energii mechanicznej
    text: 'Gdy siły niepotencjalne nie wykonują pracy (jak tarcie statyczne w toczeniu bez poślizgu), spadek energii potencjalnej $mgh$ przechodzi w całości w całkowitą energię kinetyczną $E_k$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Przypomnij zasadę zachowania energii
```

```derivation
title: 'Przykład 3 – Wyścig kuli, walca i obręczy z równi pochyłej'
intro: 'Dane: po równi pochyłej puszczono ze spoczynku trzy jednorodne bryły toczące się bez poślizgu na tej samej drodze wzdłuż zbocza, tak że środek masy każdej z nich obniża się o wysokość $h = 1{,}40\ \text{m}$: pełną kulę ($c = \frac{2}{5}$), pełny walec ($c = \frac{1}{2}$) oraz cienką obręcz ($c = 1$). Zaniedbujemy opory powietrza i opory toczenia, przyjmujemy $g = 10\ \text{m/s}^2$. a) Wyprowadź ogólny wzór na prędkość środka masy $v$ po obniżeniu o wysokość $h$ dla bryły o momencie bezwładności $I_{\text{SM}} = c\,m r^2$. b) Oblicz prędkości końcowe każdej z trzech brył i wyjaśnij fizycznie kolejność na mecie.'
idea: 'Korzystamy z zasady zachowania energii mechanicznej: początkowa energia potencjalna $mgh$ zamienia się u podnóża równi w sumę energii ruchu postępowego $\frac{1}{2}mv^2$ i obrotowego $\frac{1}{2}I_{\text{SM}}\omega^2$, przy czym $\omega = \frac{v}{r}$.'
parts:
  - label: 'a) ogólny wzór na prędkość u podnóża równi'
    task: 'v = \sqrt{\frac{2gh}{1 + c}}'
    steps:
      - text: 'Na szczycie równi bryła spoczywa ($E_{k,1} = 0$, $E_{p,1} = mgh$). U podnóża ($E_{p,2} = 0$) ma energię kinetyczną ruchu postępowego i obrotowego:'
        eq: 'm g h = \frac{1}{2} m v^2 + \frac{1}{2} I_{\text{SM}} \omega^2'
        op: 'Podstawiamy $I_{\text{SM}} = c\,m r^2$ oraz warunek toczenia bez poślizgu $\omega = \frac{v}{r}$'
        why: 'Wyrażamy energię obrotową przez prędkość liniową środka masy $v$, aby połączyć oba wyrazy po prawej stronie.'
      - eq: 'm g h = \frac{1}{2} m v^2 + \frac{1}{2} (c\,m r^2) \frac{v^2}{r^2}'
        op: 'Skracamy $r^2$ w drugim wyrazie i wyłączamy $\frac{1}{2}mv^2$ przed nawias'
        why: 'Promień bryły $r$ znika ze wzoru – prędkość końcowa nie zależy od tego, czy kula jest mała, czy ogromna!'
      - eq: 'm g h = \frac{1}{2} m v^2 (1 + c)'
        op: 'Dzielimy obie strony przez masę $m > 0$ i mnożymy przez $2$'
        why: 'Masa bryły $m$ również się skraca! O wyniku wyścigu decyduje wyłącznie bezwymiarowy współczynnik kształtu $c$.'
      - eq: '2 g h = (1 + c) v^2'
        op: 'Dzielimy przez $(1 + c)$ i wyciągamy pierwiastek kwadratowy (ponieważ $v > 0$)'
        why: 'Kontrola jednostek: $\sqrt{\text{m/s}^2 \cdot \text{m}} = \sqrt{\text{m}^2/\text{s}^2} = \text{m/s}$, a mianownik $(1 + c)$ jest bezwymiarowy.'
    final: 'v = \sqrt{\frac{2gh}{1 + c}}'
  - label: 'b) prędkości końcowe kuli, walca i obręczy z wysokości 1,40 m'
    task: 'v_{\text{kula}},\; v_{\text{walec}},\; v_{\text{obr}}'
    steps:
      - text: 'Obliczamy najpierw wspólny licznik $2gh$ dla $h = 1{,}40\ \text{m}$ oraz $g = 10\ \text{m/s}^2$:'
        eq: '2 g h = 2 \cdot 10\ \text{m/s}^2 \cdot 1{,}40\ \text{m} = 28{,}0\ \text{m}^2/\text{s}^2'
        op: 'Podstawiamy kolejno $c_{\text{kula}} = \frac{2}{5} = 0{,}4$, $c_{\text{walec}} = \frac{1}{2} = 0{,}5$ oraz $c_{\text{obr}} = 1$'
        why: 'Im mniejszy współczynnik $c$, tym mniejsza część energii potencjalnej $mgh$ zostaje „uwięziona” w ruchu obrotowym, a większa napędza ruch postępowy w dół równi.'
      - eq: '\begin{gathered} v_{\text{kula}} = \sqrt{\frac{28{,}0\ \text{m}^2/\text{s}^2}{1 + 0{,}4}} = \sqrt{20{,}0}\ \text{m/s} \approx 4{,}47\ \text{m/s} \\ v_{\text{walec}} = \sqrt{\frac{28{,}0\ \text{m}^2/\text{s}^2}{1 + 0{,}5}} = \sqrt{18{,}67}\ \text{m/s} \approx 4{,}32\ \text{m/s} \\ v_{\text{obr}} = \sqrt{\frac{28{,}0\ \text{m}^2/\text{s}^2}{1 + 1{,}0}} = \sqrt{14{,}0}\ \text{m/s} \approx 3{,}74\ \text{m/s} \end{gathered}'
        op: 'Zestawiamy udziały energii i wyciągamy wniosek fizyczny'
        why: 'W obręczy aż $50\%$ energii zamienia się w obrót, w walcu $\frac{1}{3}$ (ok. $33\%$), a w pełnej kuli tylko $\frac{2}{7}$ (ok. $29\%$). Dlatego kula ma największe przyspieszenie wzdłuż równi i zawsze przekracza metę pierwsza!'
    final: '\begin{gathered} v_{\text{kula}} \approx 4{,}47\ \text{m/s} > v_{\text{walec}} \approx 4{,}32\ \text{m/s} \\ > v_{\text{obr}} \approx 3{,}74\ \text{m/s} \end{gathered}'
result: 'U podnóża równi o wysokości $1{,}40\ \text{m}$ kula osiąga ok. $4{,}47\ \text{m/s}$, walec ok. $4{,}32\ \text{m/s}$, a obręcz tylko ok. $3{,}74\ \text{m/s}$. Kolejność na mecie zależy wyłącznie od rozkładu masy (współczynnika $c$), nigdy od masy ani promienia brył.'
```

```callout
kind: doswiadczenie
title: 'Doświadczenie: porównanie toczenia brył na równi oraz rozkręcanie krążka ciężarkiem'
text: |
  **Cel:** Doświadczalna weryfikacja wpływu rozkładu masy (momentu bezwładności) na ruch brył sztywnych w dwóch układach: podczas toczenia bez poślizgu po równi pochyłej oraz podczas rozkręcania krążka przez opadający ciężarek.

  **Przyrządy i rozdzielczość:**
  - równa deska z listwą startową o długości $s = 1{,}50\ \text{m}$ (linijka o rozdzielczości $1\ \text{mm}$), zestaw brył o wyraźnie różnym rozkładzie masy: pełna kula, pełny walec (np. puszka wypełniona jednorodnym gęstym produktem lub pełny wałek drewniany) oraz wydrążona obręcz (pusta rurka PVC o równej ściance);
  - statyw z łożyskowanym krążkiem o wyjmowanych ciężarkach (lub dwoma krążkami o tej samej masie, lecz innej budowie), cienka nierozciągliwa nić, odważnik $m = 50\ \text{g}$, stoper o rozdzielczości $0{,}01\ \text{s}$ (albo fotobramka / nagranie wideo $60\ \text{kl./s}$).

  **Zmienne w doświadczeniu:**
  - *zmienna niezależna:* rozkład masy wokół osi obrotu (moment bezwładności $I$ / współczynnik kształtu $c$ w części A; moment bezwładności krążka $I$ przy stałej masie w części B);
  - *zmienna zależna:* czas ruchu $t$ na ustalonej drodze;
  - *zmienne kontrolowane:* droga toczenia $s$, kąt nachylenia równi $\alpha$ i zerowa prędkość początkowa (część A); masa opadającego odważnika $m$, promień nawinięcia nici $R$ oraz wysokość spadku $h$ (część B).

  **Bezpieczeństwo (BHP):** Na końcu równi umieść miękką przeszkodę (np. zwinięty ręcznik lub piankę), aby ciężkie bryły nie spadły ze stołu na stopy. Pod spadającym ciężarkiem na nici połóż podkładkę amortyzującą i stój poza linią spadku.

  **Część A – Wyścig brył na równi pochyłej:**
  1. Ustaw kąt nachylenia równi w zakresie $10^\circ\text{–}15^\circ$ i sprawdź, czy bryły toczą się **bez poślizgu**. Na drodze $1{,}50\ \text{m}$ spodziewaj się czasów od około $1{,}3\ \text{s}$ dla kuli przy $15^\circ$ do $1{,}9\ \text{s}$ dla cienkiej obręczy przy $10^\circ$. Czas reakcji przy obsłudze stopera może więc zauważalnie wpłynąć na wynik.
  2. Ustaw jednocześnie za listwą startową parę brył (np. kulę i obręcz, a potem walec i obręcz, w tym celowo o **różnych masach i promieniach**) i unieś listwę jednym ruchem.
  3. Zmierz dla każdej bryły czas zjazdu $t$ co najmniej $5$ razy i oblicz średnią.
  4. **Opracowanie wyników:** Skoro z kinematyki $s = \frac{1}{2}at^2$, a z zasady zachowania energii $a = \frac{g\sin\alpha}{1 + c}$, to stosunek czasów zjazdu dwóch brył na tej samej drodze wynosi $\frac{t_2}{t_1} = \sqrt{\frac{1 + c_2}{1 + c_1}}$. Powinno wyjść: $\frac{t_{\text{obr}}}{t_{\text{kula}}} \approx \sqrt{\frac{2{,}0}{1{,}4}} \approx 1{,}20$ oraz $\frac{t_{\text{obr}}}{t_{\text{walec}}} \approx \sqrt{\frac{2{,}0}{1{,}5}} \approx 1{,}15$ – niezależnie od masy i promienia!

  **Część B – Rozkręcanie krążka przez spadający ciężarek:**
  1. Nawiń nić z ciężarkiem $m$ na bęben krążka o promieniu $R$ i momencie bezwładności $I_1$ (ciężarki zamocowane blisko osi) i zmierz czas opadania z ustalonej wysokości $h = 1{,}00\ \text{m}$.
  2. Przesuń tę samą masę ciężarków na obwód krążka (większy moment bezwładności $I_2 > I_1$) i powtórz pomiar z tej samej wysokości $h$ przy tym samym opadającym odważniku $m$ i tym samym promieniu nawinięcia $R$.
  3. **Wniosek:** Choć całkowita masa układu i napędzający ciężar $mg$ nie uległy zmianie, po odsunięciu masy od osi czas opadania wyraźnie rośnie (przyspieszenie $a = \frac{mg}{m + I/R^2}$ maleje). Obserwacja ta potwierdza bezpośrednio, że o dynamice obrotu decyduje nie sama masa, lecz **moment bezwładności $I$**.
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania samodzielnie, zapisując najpierw wzory ogólne na literach i sprawdzając jednostki, a dopiero potem odsłoń pełne rozwiązania.

```reveal
title: 'Zadanie 1: Hamowanie tarczy szlifierskiej przez moment tarcia'
prompt: 'Jednorodna tarcza szlifierska w kształcie płaskiego krążka o masie $M = 4{,}0\ \text{kg}$ i promieniu $R = 0{,}25\ \text{m}$ obraca się z częstotliwością $f_0 = 10\ \text{Hz}$. Po wyłączeniu silnika tarcza hamuje ruchem jednostajnie opóźnionym pod działaniem stałego momentu siły tarcia w łożyskach i zatrzymuje się całkowicie po czasie $t = 20\ \text{s}$. Oblicz: a) moment bezwładności tarczy $I$ oraz wartość przyspieszenia kątowego $|\varepsilon|$, b) wartość hamującego momentu siły $M_T$ oraz liczbę pełnych obrotów $N$ wykonanych podczas hamowania.'
hint: 'Najpierw przelicz częstotliwość początkową $f_0$ na prędkość kątową $\omega_0 = 2\pi f_0$. Dla ruchu jednostajnie opóźnionego do zera kąt obrotu najwygodniej policzyć ze średniej prędkości kątowej: $\varphi = \frac{\omega_0 + 0}{2}\,t$.'
intro: 'Dane: $M = 4{,}0\ \text{kg}$, $R = 0{,}25\ \text{m}$, $f_0 = 10\ \text{Hz}$, $\omega_k = 0$, $t = 20\ \text{s}$.'
idea: 'Korzystamy ze wzoru na moment bezwładności jednorodnego krążka $I = \frac{1}{2}MR^2$, z definicji przyspieszenia kątowego $\varepsilon = \frac{\Delta\omega}{\Delta t}$ oraz z II zasady dynamiki dla obrotu $M_T = I|\varepsilon|$.'
parts:
  - label: 'a) moment bezwładności i przyspieszenie kątowe'
    task: 'I = \frac{1}{2} M R^2, \quad \varepsilon = \frac{0 - 2\pi f_0}{t}'
    steps:
      - text: 'Obliczamy moment bezwładności jednorodnego krążka względem jego osi symetrii:'
        eq: '\begin{gathered} I = \frac{1}{2} M R^2 = \frac{1}{2} \cdot 4{,}0\ \text{kg} \cdot (0{,}25\ \text{m})^2 \\ I = 2{,}0\ \text{kg} \cdot 0{,}0625\ \text{m}^2 = 0{,}125\ \text{kg}\cdot\text{m}^2 \end{gathered}'
        op: 'Przeliczamy częstotliwość $f_0 = 10\ \text{Hz}$ na początkową prędkość kątową $\omega_0$'
        why: 'W równaniach kinematyki i dynamiki ruchu obrotowego zawsze używamy prędkości kątowej w radianach na sekundę ($\text{rad/s}$).'
      - eq: '\omega_0 = 2\pi f_0 = 2\pi \cdot 10\ \text{s}^{-1} = 20\pi\ \text{rad/s}'
        op: 'Obliczamy przyspieszenie kątowe $\varepsilon = \frac{\omega_k - \omega_0}{t}$'
        why: 'Znak minus potwierdza, że tarcza zwalnia (zwrot przyspieszenia kątowego jest przeciwny do obrotu).'
      - eq: '\begin{gathered} \varepsilon = \frac{0 - 20\pi\ \text{rad/s}}{20\ \text{s}} = -\pi\ \text{rad/s}^2 \\ \varepsilon \approx -3{,}14\ \text{rad/s}^2 \end{gathered}'
        op: 'Wyznaczamy wartość bezwzględną przyspieszenia kątowego $|\varepsilon|$ i zestawiamy wyniki'
        why: 'Pozostawienie dokładnego czynnika $\pi$ zapobiega błędom zaokrąglenia w kolejnym podpunkcie.'
    final: 'I = 0{,}125\ \text{kg}\cdot\text{m}^2, \quad |\varepsilon| = \pi\ \text{rad/s}^2 \approx 3{,}14\ \text{rad/s}^2'
  - label: 'b) hamujący moment siły oraz liczba obrotów do zatrzymania'
    task: 'M_T = I |\varepsilon|, \quad N = \frac{\varphi}{2\pi}'
    steps:
      - text: 'Z II zasady dynamiki dla ruchu obrotowego obliczamy wartość hamującego momentu siły tarcia:'
        eq: '\begin{gathered} M_T = I |\varepsilon| = 0{,}125\ \text{kg}\cdot\text{m}^2 \cdot \pi\ \text{rad/s}^2 \\ M_T = \frac{\pi}{8}\ \text{N}\cdot\text{m} \approx 0{,}393\ \text{N}\cdot\text{m} \end{gathered}'
        op: 'Wyznaczamy całkowity kąt obrotu $\varphi$ w czasie hamowania do spoczynku ze wzoru $\varphi = \frac{1}{2}\omega_0 t$'
        why: 'Dla jednostajnego hamowania do zera ($\omega_k = 0$) wzór $\varphi = \omega_0 t + \frac{1}{2}\varepsilon t^2$ upraszcza się do średniej prędkości kątowej pomnożonej przez czas: $\varphi = \frac{\omega_0 + 0}{2}\,t$.'
      - eq: '\varphi = \frac{1}{2}\omega_0 t = \frac{1}{2} \cdot 20\pi\ \text{rad/s} \cdot 20\ \text{s} = 200\pi\ \text{rad}'
        op: 'Dzielimy kąt $\varphi$ przez $2\pi\ \text{rad}$, aby uzyskać liczbę pełnych obrotów $N$'
        why: 'Czynnik $\pi$ skraca się całkowicie, dając dokładną liczbę całkowitą obrotów.'
    final: 'M_T \approx 0{,}393\ \text{N}\cdot\text{m}, \quad N = \frac{200\pi}{2\pi} = 100\ \text{obrotów}'
result: 'Moment bezwładności tarczy wynosi $0{,}125\ \text{kg}\cdot\text{m}^2$, wartość przyspieszenia kątowego ok. $3{,}14\ \text{rad/s}^2$, moment tarcia ok. $0{,}393\ \text{N}\cdot\text{m}$, a tarcza wykonuje przed zatrzymaniem dokładnie $100$ pełnych obrotów.'
```

```reveal
title: 'Zadanie 2: Walec wtaczający się na równię pochyłą'
prompt: 'Jednorodny pełny walec o masie $m = 3{,}0\ \text{kg}$ toczy się bez poślizgu po poziomej powierzchni z prędkością środka masy $v = 4{,}0\ \text{m/s}$, a następnie łagodnie (bez uderzenia) wtacza się bez poślizgu pod górę na chropowatą równię pochyłą. Zaniedbujemy opory powietrza i opory toczenia; przyjmujemy $g = 10\ \text{m/s}^2$. Oblicz: a) całkowitą energię kinetyczną walca na płaskim odcinku, b) maksymalną wysokość $h_{\max}$, o jaką wzniesie się środek masy walca (i porównaj ją z wysokością klocka ślizgającego się bez tarcia z tą samą prędkością początkową).'
hint: 'Pamiętaj o obu składnikach energii kinetycznej walca: $E_k = \frac{1}{2}mv^2 + \frac{1}{2}I_{\text{SM}}\omega^2$, gdzie $I_{\text{SM}} = \frac{1}{2}mr^2$ oraz $\omega = \frac{v}{r}$.'
intro: 'Dane: pełny walec ($c = \frac{1}{2}$), $m = 3{,}0\ \text{kg}$, $v = 4{,}0\ \text{m/s}$, $g = 10\ \text{m/s}^2$.'
idea: 'Wyrażamy całkowitą energię kinetyczną walca przez $m$ i $v$, a następnie z zasady zachowania energii przyrównujemy ją do maksymalnej energii potencjalnej $m g h_{\max}$ w najwyższym punkcie równi.'
parts:
  - label: 'a) całkowita energia kinetyczna toczącego się walca'
    task: 'E_k = \frac{1}{2}mv^2 + \frac{1}{2}I_{\text{SM}}\omega^2'
    steps:
      - text: 'Podstawiamy do wzoru na całkowitą energię kinetyczną moment bezwładności walca $I_{\text{SM}} = \frac{1}{2}mr^2$ oraz warunek braku poślizgu $\omega = \frac{v}{r}$:'
        eq: '\begin{gathered} E_k = \frac{1}{2} m v^2 + \frac{1}{2}\left(\frac{1}{2} m r^2\right)\left(\frac{v}{r}\right)^2 \\ E_k = \frac{1}{2} m v^2 + \frac{1}{4} m v^2 \end{gathered}'
        op: 'Dodajemy oba wyrazy o wspólnym czynniku $mv^2$'
        why: 'Energia ruchu obrotowego walca ($12\ \text{J}$) stanowi dokładnie połowę jego energii ruchu postępowego ($24\ \text{J}$).'
      - eq: 'E_k = \frac{3}{4} m v^2'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Jednostka: $\text{kg}\cdot\text{m}^2/\text{s}^2 = \text{J}$.'
      - eq: '\begin{gathered} E_k = \frac{3}{4} \cdot 3{,}0\ \text{kg} \cdot (4{,}0\ \text{m/s})^2 \\ E_k = \frac{3}{4} \cdot 48\ \text{J} \end{gathered}'
        op: 'Wykonujemy mnożenie'
        why: '$\frac{3}{4} \cdot 48\ \text{J} = 36\ \text{J}$ (z czego $24\ \text{J}$ przypada na ruch postępowy, a $12\ \text{J}$ na obrotowy).'
    final: 'E_k = 36\ \text{J}'
  - label: 'b) maksymalna wysokość wtoczenia na równię'
    task: 'h_{\max} = \frac{3v^2}{4g}'
    steps:
      - text: 'W najwyższym punkcie walec zatrzymuje się chwilowo całkowicie ($v = 0$ i $\omega = 0$), więc cała jego energia kinetyczna zamienia się w energię potencjalną grawitacji:'
        eq: 'm g h_{\max} = \frac{3}{4} m v^2'
        op: 'Dzielimy obie strony przez $m g > 0$'
        why: 'Masa walca ponownie się skraca; zauważ, że gdyby klocek tylko się ślizgał bez obrotu, dostałby $h_{\text{ślizg}} = \frac{v^2}{2g}$ – o jedną trzecią mniej!'
      - eq: 'h_{\max} = \frac{3 v^2}{4 g}'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'Jednostka: $\frac{\text{m}^2/\text{s}^2}{\text{m/s}^2} = \text{m}$.'
      - eq: '\begin{gathered} h_{\max} = \frac{3 \cdot (4{,}0\ \text{m/s})^2}{4 \cdot 10\ \text{m/s}^2} \\ h_{\max} = \frac{48\ \text{m}^2/\text{s}^2}{40\ \text{m/s}^2} \end{gathered}'
        op: 'Wykonujemy dzielenie'
        why: 'Walec wtoczy się aż na $1{,}2\ \text{m}$ – o $50\%$ wyżej niż ślizgający się klocek ($0{,}80\ \text{m}$), ponieważ przy wjeździe pod górę „oddaje” również energię zmagazynowaną w ruchu obrotowym!'
    final: 'h_{\max} = 1{,}2\ \text{m}'
result: 'Całkowita energia kinetyczna walca wynosi $E_k = 36\ \text{J}$, dzięki czemu wtacza się on na wysokość $h_{\max} = 1{,}2\ \text{m}$ (znacznie wyżej niż ciało ślizgające się z tą samą prędkością, które dotarłoby tylko na $0{,}80\ \text{m}$).'
```

```reveal
title: 'Zadanie 3: Dynamika toczenia walca i minimalne tarcie statyczne na równi'
prompt: 'Jednorodny pełny walec o masie $m$ i promieniu $r$ toczy się bez poślizgu w dół równi pochyłej o kącie nachylenia $\alpha = 30^\circ$. Przyjmujemy $g = 10\ \text{m/s}^2$. a) Zapisz równania II zasady dynamiki dla ruchu postępowego i obrotowego walca i wyznacz jego przyspieszenie liniowe $a$. b) Wyznacz minimalną wartość współczynnika tarcia statycznego $\mu_{s,\min}$ między walcem a równią, poniżej której walec zacznie wpadać w poślizg.'
hint: 'Wzdłuż równi w dół działa składowa ciężaru $mg\sin\alpha$, a w górę równi – tarcie statyczne $T_s$. Jedyną siłą mającą niezerowy moment względem środka masy walca jest właśnie tarcie statyczne ($M = T_s r$). Połącz równania warunkiem $a = \varepsilon r$.'
intro: 'Dane: pełny walec ($I_{\text{SM}} = \frac{1}{2}mr^2$), $\alpha = 30^\circ$, $g = 10\ \text{m/s}^2$.'
idea: 'Z równania obrotowego $T_s r = I_{\text{SM}}\varepsilon$ wyznaczamy $T_s = \frac{1}{2}ma$, wstawiamy do równania ruchu postępowego, znajdujemy $a$ oraz $T_s$, a następnie nakładamy warunek $T_s \le \mu_s mg\cos\alpha$.'
parts:
  - label: 'a) przyspieszenie środka masy walca z równań dynamiki'
    task: 'a = \frac{2}{3} g \sin\alpha'
    steps:
      - text: 'Zapisujemy równanie ruchu postępowego (oś $OX$ w dół równi), równanie ruchu obrotowego wokół środka masy (moment daje wyłącznie tarcie statyczne $T_s$ na ramieniu $r$) oraz warunek toczenia bez poślizgu:'
        eq: '\begin{cases} mg\sin\alpha - T_s = m a \\ T_s r = I_{\text{SM}} \varepsilon \\ a = \varepsilon r \end{cases}'
        op: 'Podstawiamy $I_{\text{SM}} = \frac{1}{2}mr^2$ i $\varepsilon = \frac{a}{r}$ do drugiego równania i skracamy $r$'
        why: 'Otrzymujemy bezpośrednią zależność wymaganej siły tarcia statycznego od przyspieszenia $a$.'
      - eq: 'T_s r = \frac{1}{2} m r^2 \cdot \frac{a}{r} \implies T_s = \frac{1}{2} m a'
        op: 'Podstawiamy $T_s = \frac{1}{2}ma$ do pierwszego równania i rozwiązujemy względem $a$'
        why: 'Siła tarcia statycznego nie zależy tu od $\mu_s$ – dopasowuje się dokładnie do wartości potrzebnej, aby rozkręcić walec synchronicznie z jego zjazdem.'
      - eq: '\begin{gathered} mg\sin\alpha - \frac{1}{2} m a = m a \\ \frac{3}{2} m a = mg\sin\alpha \implies a = \frac{2}{3} g \sin\alpha \end{gathered}'
        op: 'Podstawiamy $g = 10\ \text{m/s}^2$ i $\sin 30^\circ = 0{,}5$'
        why: 'Jednostka: $\text{m/s}^2$; zauważ, że ten sam wynik $a = \frac{g\sin\alpha}{1 + 1/2} = \frac{2}{3}g\sin\alpha$ wynika z równania energii!'
      - eq: 'a = \frac{2}{3} \cdot 10\ \text{m/s}^2 \cdot 0{,}5 = \frac{10}{3}\ \text{m/s}^2'
        op: 'Zapisujemy wartość dziesiętną z dokładnością do trzech cyfr znaczących'
        why: '$\frac{10}{3} \approx 3{,}33\ \text{m/s}^2$.'
    final: 'a = \frac{10}{3}\ \text{m/s}^2 \approx 3{,}33\ \text{m/s}^2'
  - label: 'b) minimalny współczynnik tarcia statycznego bez poślizgu'
    task: '\mu_{s,\min} = \frac{1}{3}\tan\alpha'
    steps:
      - text: 'Wyznaczamy najpierw wymaganą siłę tarcia statycznego $T_s$, wstawiając $a = \frac{2}{3}g\sin\alpha$ do $T_s = \frac{1}{2}ma$:'
        eq: 'T_s = \frac{1}{2} m \cdot \frac{2}{3} g \sin\alpha = \frac{1}{3} m g \sin\alpha'
        op: 'Nakładamy warunek nieprzekroczenia maksymalnego tarcia statycznego $T_s \le \mu_s N$'
        why: 'Na równi reakcja normalna podłoża wynosi $N = mg\cos\alpha$.'
      - eq: '\frac{1}{3} m g \sin\alpha \le \mu_s m g \cos\alpha'
        op: 'Dzielimy obie strony nierówności przez dodatnie $mg\cos\alpha > 0$'
        why: 'Masa $m$ i przyspieszenie $g$ skracają się, a iloraz $\frac{\sin\alpha}{\cos\alpha}$ daje $\tan\alpha$.'
      - eq: '\mu_s \ge \frac{1}{3}\tan\alpha \implies \mu_{s,\min} = \frac{1}{3}\tan\alpha'
        op: 'Podstawiamy $\alpha = 30^\circ$ oraz $\tan 30^\circ = \frac{\sqrt{3}}{3}$'
        why: 'Wzór $\mu_{s,\min} = \frac{1}{3}\tan\alpha$ jest bezwymiarowy – dokładnie tak jak współczynnik tarcia.'
      - eq: '\mu_{s,\min} = \frac{1}{3}\tan 30^\circ = \frac{1}{3}\cdot\frac{\sqrt{3}}{3}'
        op: 'Upraszczamy ułamek i obliczamy przybliżenie dziesiętne'
        why: '$\frac{1}{3} \cdot \frac{\sqrt{3}}{3} = \frac{\sqrt{3}}{9} \approx \frac{1{,}732}{9} \approx 0{,}192$.'
    final: '\mu_{s,\min} = \frac{\sqrt{3}}{9} \approx 0{,}192'
result: 'Walec zjeżdża z przyspieszeniem $a \approx 3{,}33\ \text{m/s}^2$, a do zachowania toczenia bez poślizgu przy kącie $30^\circ$ wystarczy współczynnik tarcia statycznego $\mu_{s,\min} = \frac{\sqrt{3}}{9} \approx 0{,}192$.'
```

## Sprawdź się

```quiz
title: 'Quiz: Dynamika ruchu obrotowego, moment bezwładności i toczenie'
questions:
  - question: 'Dwa punkty materialne o masie $m = 1{,}0\ \text{kg}$ każdy są zamocowane na nieważkim pręcie w odległości $r = 0{,}50\ \text{m}$ od osi obrotu. Jeśli przesuniemy oba punkty dwa razy dalej od osi (do odległości $2r = 1{,}0\ \text{m}$), to jak zmieni się moment bezwładności tego układu?'
    options:
      - text: 'Nie zmieni się, ponieważ całkowita masa układu jest stała.'
        feedback: 'Moment bezwładności zależy nie tylko od masy, lecz także od kwadratu jej odległości od osi obrotu: $I = \sum m_i r_i^2$.'
      - text: 'Wzrośnie dwa razy.'
        feedback: 'W definicji momentu bezwładności odległość $r_i$ występuje w kwadracie ($r_i^2$), więc dwukrotne zwiększenie odległości nie podwaja $I$, lecz zwiększa je $2^2 = 4$ razy.'
      - text: 'Wzrośnie cztery razy.'
        correct: true
      - text: 'Zmaleje cztery razy.'
        feedback: 'Oddalanie masy od osi obrotu zawsze zwiększa moment bezwładności, nigdy go nie zmniejsza.'
    explanation: 'Początkowo $I_1 = 2 m r^2$. Po odsunięciu mas na odległość $2r$ mamy $I_2 = 2 m (2r)^2 = 4 \cdot (2 m r^2) = 4 I_1$ – moment bezwładności wzrasta czterokrotnie.'
  - question: 'Jednorodne pełne koło o momencie bezwładności $I = 0{,}50\ \text{kg}\cdot\text{m}^2$, mogące obracać się wokół nieruchomej osi, początkowo spoczywa. Przez czas $t = 4{,}0\ \text{s}$ działa na nie stały wypadkowy moment siły $M = 2{,}0\ \text{N}\cdot\text{m}$. Jaką prędkość kątową osiągnie koło po tych $4{,}0\ \text{s}$?'
    options:
      - text: '$16\ \text{rad/s}$'
        correct: true
      - text: '$4{,}0\ \text{rad/s}$'
        feedback: '$4{,}0\ \text{rad/s}^2$ to wartość przyspieszenia kątowego $\varepsilon = \frac{M}{I}$, a pytanie dotyczy prędkości kątowej po czasie $t = 4{,}0\ \text{s}$ ($\omega = \varepsilon t$).'
      - text: '$8{,}0\ \text{rad/s}$'
        feedback: 'Pomnożenie $M \cdot t$ daje $8{,}0\ \text{N}\cdot\text{m}\cdot\text{s}$ – zapomniano tu podzielić przez moment bezwładności $I = 0{,}50\ \text{kg}\cdot\text{m}^2$!'
      - text: '$1{,}0\ \text{rad/s}$'
        feedback: 'Ten wynik powstaje po błędnym pomnożeniu $M \cdot I$ zamiast podzieleniu $\frac{M}{I}$.'
    explanation: 'Z II zasady dynamiki dla obrotu $\varepsilon = \frac{M}{I} = \frac{2{,}0\ \text{N}\cdot\text{m}}{0{,}50\ \text{kg}\cdot\text{m}^2} = 4{,}0\ \text{rad/s}^2$. Ze spoczynku po $4{,}0\ \text{s}$ otrzymujemy $\omega = \varepsilon t = 4{,}0 \cdot 4{,}0 = 16\ \text{rad/s}$.'
  - question: 'Na tej samej równi pochyłej puszczono równocześnie ze spoczynku (toczenie bez poślizgu, pomijamy opory powietrza i odkształcenia podłoża): dużą jednorodną pełną kulę o masie $5\ \text{kg}$, mały jednorodny pełny walec o masie $0{,}2\ \text{kg}$ oraz cienką jednorodną obręcz o masie $1\ \text{kg}$. W jakiej kolejności środki mas tych brył przebędą tę samą drogę wzdłuż równi?'
    options:
      - text: 'Wszystkie trzy dotrą równocześnie, ponieważ przyspieszenie na równi nie zależy od masy.'
        feedback: 'Przyspieszenie na równi nie zależy od masy ani promienia, ale zależy od współczynnika kształtu $c$ w momencie bezwładności: $a = \frac{g\sin\alpha}{1 + c}$!'
      - text: 'Najpierw najcięższa kula, potem obręcz ($1\ \text{kg}$), na końcu najlżejszy walec ($0{,}2\ \text{kg}$).'
        feedback: 'Masa brył skraca się całkowicie w równaniach ruchu – cięższa bryła nie ma żadnej przewagi nad lżejszą.'
      - text: 'Najpierw obręcz, potem walec, na końcu kula.'
        feedback: 'Obręcz ma największy współczynnik $c = 1$, więc aż połowę energii traci na rozkręcanie i jedzie najwolniej.'
      - text: 'Najpierw pełna kula, potem pełny walec, a na końcu cienka obręcz.'
        correct: true
    explanation: 'Prędkość i przyspieszenie wzdłuż równi rosną tym bardziej, im mniejszy jest współczynnik kształtu $c$: $c_{\text{kula}} = 0{,}4 < c_{\text{walec}} = 0{,}5 < c_{\text{obręcz}} = 1$. Masa i promień brył skracają się w równaniu całkowicie.'
  - question: 'Cienka jednorodna obręcz o masie $m = 2{,}0\ \text{kg}$ toczy się bez poślizgu po poziomej drodze z prędkością środka masy $v = 3{,}0\ \text{m/s}$. Ile wynosi całkowita energia kinetyczna tej obręczy?'
    options:
      - text: '$9{,}0\ \text{J}$'
        feedback: '$9{,}0\ \text{J} = \frac{1}{2}mv^2$ to wyłącznie energia ruchu postępowego. Zapomniano dodać energię ruchu obrotowego $\frac{1}{2}I\omega^2$, która dla obręczy wynosi kolejne $9{,}0\ \text{J}$!'
      - text: '$18\ \text{J}$'
        correct: true
      - text: '$13{,}5\ \text{J}$'
        feedback: '$13{,}5\ \text{J} = \frac{3}{4}mv^2$ to energia kinetyczna pełnego walca ($c = \frac{1}{2}$), a nie cienkiej obręczy ($c = 1$).'
      - text: 'Nie można obliczyć bez znajomości promienia obręczy $r$.'
        feedback: 'W wyrażeniu $\frac{1}{2}(mr^2)(\frac{v}{r})^2$ promień $r^2$ skraca się całkowicie, więc znajomość promienia nie jest potrzebna.'
    explanation: 'Dla cienkiej obręczy $I_{\text{SM}} = mr^2$ i $\omega = \frac{v}{r}$, więc $E_k = \frac{1}{2}mv^2 + \frac{1}{2}(mr^2)(\frac{v}{r})^2 = mv^2 = 2{,}0\ \text{kg} \cdot (3{,}0\ \text{m/s})^2 = 18\ \text{J}$.'
  - question: 'Jaką rolę pełni siła tarcia podczas idealnego toczenia się walca bez poślizgu w dół równi pochyłej?'
    options:
      - text: 'Jest to tarcie statyczne, które wytwarza moment siły rozkręcający walec, ale nie rozprasza energii mechanicznej na ciepło.'
        correct: true
      - text: 'Jest to tarcie kinetyczne, które stale zamienia część energii mechanicznej walca w ciepło.'
        feedback: 'Przy toczeniu bez poślizgu punkt styku walca z równią ma chwilową prędkość równą zeru – powierzchnie nie ślizgają się względem siebie, więc działa tarcie statyczne, a nie kinetyczne.'
      - text: 'Siła tarcia nie działa w ogóle, bo walec się nie ślizga.'
        feedback: 'Gdyby tarcie wynosiło zero, żaden moment siły nie działałby względem środka masy walca – walec zsuwałby się bez obrotu jak klocek lodu.'
      - text: 'Siła tarcia działa w dół równi i przyspiesza środek masy walca.'
        feedback: 'Aby rozkręcić walec zgodnie z kierunkiem zjazdu, tarcie statyczne przyłożone w dolnym punkcie styku musi być skierowane w górę równi.'
    explanation: 'Punkt styku walca z równią chwilowo spoczywa względem równi, więc działa tarcie statyczne skierowane w górę równi. Daje ono moment $M = T_s r$ rozkręcający walec, ale nie wykonuje pracy rozpraszającej, dzięki czemu energia mechaniczna jest zachowana.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - Wszystkie punkty bryły obracającej się wokół stałej osi mają wspólne $\varphi$, $\omega$ i $\varepsilon = \frac{\Delta\omega}{\Delta t}$, a wielkości liniowe w odległości $r$ wynoszą $v = \omega r$, $a_s = \varepsilon r$ oraz $a_d = \omega^2 r$.
  - **Moment bezwładności** $I = \sum m_i r_i^2\ [\text{kg}\cdot\text{m}^2]$ jest obrotowym odpowiednikiem masy – zależy nie tylko od masy, lecz przede wszystkim od jej rozkładu względem wybranej osi (dla obręczy $mr^2$, walca $\frac{1}{2}mr^2$, kuli $\frac{2}{5}mr^2$, pręta przez środek $\frac{1}{12}ml^2$ i przez koniec $\frac{1}{3}ml^2$).
  - **II zasada dynamiki dla ruchu obrotowego** ma postać $M_{\text{wyp}} = I\varepsilon$. W układach z masywnym krążkiem łączymy ją z ruchem ciężarka przez warunek braku poślizgu nici $a = \varepsilon R$.
  - Całkowita energia kinetyczna bryły toczącej się bez poślizgu ($v_{\text{SM}} = \omega r$) wynosi $E_k = \frac{1}{2}mv_{\text{SM}}^2 + \frac{1}{2}I_{\text{SM}}\omega^2 = \frac{1}{2}(1 + c)\,m v_{\text{SM}}^2$.
  - Podczas toczenia bez poślizgu na równi działa tarcie statyczne (bez strat ciepła), a prędkość u podnóża $v = \sqrt{\frac{2gh}{1 + c}}$ zależy wyłącznie od współczynnika kształtu $c$ – dlatego kula zawsze wygrywa z walcem i obręczą niezależnie od masy i promienia.
```
