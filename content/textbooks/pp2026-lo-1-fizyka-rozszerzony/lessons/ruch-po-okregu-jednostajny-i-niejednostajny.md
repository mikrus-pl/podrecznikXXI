---
title: 'Ruch jednostajny i niejednostajny po okręgu: prędkość kątowa i przyspieszenie dośrodkowe'
requirements: ["II.8", "II.9", "II.10", "II.11", "II.26.c"]
minutes: 50
status: recenzja
goals:
  - zdefiniujesz przemieszczenie kątowe w radianach oraz prędkość kątową i wyprowadzisz związki między okresem, częstotliwością, promieniem, prędkością liniową i przyspieszeniem dośrodkowym,
  - wyjaśnisz wektorowo pochodzenie przyspieszenia dośrodkowego przy stałej wartości prędkości oraz zidentyfikujesz konkretne siły fizyczne pełniące rolę siły dośrodkowej na zakręcie i w pionowej pętli,
  - zaprojektujesz bezpieczne doświadczenie badające jakościowo zależność siły dośrodkowej od masy, prędkości liniowej i promienia okręgu,
  - rozłożysz wektor przyspieszenia w ruchu niejednostajnym po okręgu na prostopadłe składowe dośrodkową i styczną oraz wyznaczysz przyspieszenie całkowite.
keywords: [ruch po okręgu, radian, przemieszczenie kątowe, prędkość kątowa, prędkość liniowa, przyspieszenie dośrodkowe, siła dośrodkowa, zakręt, pionowa pętla, ruch niejednostajny po okręgu, przyspieszenie styczne]
---

## Karuzela, pękająca linka i wagonik do góry kołami

Wyobraź sobie dwie osoby o jednakowej masie na równo obracającej się karuzeli tarczowej: pierwsza siedzi blisko środka, w odległości $1\ \text{m}$ od osi, a druga na samym brzegu, $2{,}5\ \text{m}$ od osi. Obie wykonują pełny obrót w tym samym czasie, ale osoba na brzegu porusza się $2{,}5$ razy szybciej i musi trzymać się poręczy $2{,}5$ razy mocniej!

Jeszcze ciekawsze pytanie pojawia się w chwili, gdy miotacz młotem wypuszcza linkę albo gdy samochód wjeżdża za szybko na oblodzony zakręt. W potocznych opowieściach słyszy się czasem, że „coś wyrzuca ciało prosto na zewnątrz okręgu”. Fizyka w układzie inercjalnym pokazuje jednak coś zupełnie innego: po puszczeniu linki młot wcale nie odlatuje wzdłuż promienia na zewnątrz, lecz mknie prosto **po stycznej** do okręgu. Aby ciało w ogóle mogło zakręcać, jakaś realna siła fizyczna musi stale ciągnąć je **do środka okręgu**.

W tej lekcji połączysz precyzyjny opis kątowy ruchu po okręgu z II zasadą dynamiki Newtona, rozbroisz mit „siły wypychającej na zewnątrz” w układzie inercjalnym i rozszerzysz cały model na ruch niejednostajny po okręgu, w którym ciało jednocześnie zakręca i przyspiesza albo hamuje.

```recap
title: Zanim zaczniesz – przypomnij sobie ruch po okręgu, siłę dośrodkową, wektory i okrąg
prompt: Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć okres, częstotliwość, podstawy siły dośrodkowej albo własności stycznej do okręgu.
tabs:
  - label: Okres, częstotliwość i prędkość liniowa
    text: 'Okres $T$ to czas jednego pełnego obiegu okręgu ($[\text{s}]$), a częstotliwość $f = \frac{1}{T}$ to liczba obiegów w ciągu jednej sekundy ($[\text{Hz} = \text{s}^{-1}]$). W jednym pełnym obiegu ciało pokonuje obwód $2\pi r$, więc $v = \frac{2\pi r}{T} = 2\pi f r$.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/ruch-jednostajny-po-okregu
    linkLabel: Otwórz lekcję o ruchu jednostajnym po okręgu
  - label: Siła dośrodkowa – pierwsze spojrzenie
    text: 'Wektor prędkości w ruchu po okręgu stale zmienia kierunek, dlatego na ciało musi działać wypadkowa siła skierowana ku środkowi okręgu o wartości $F_{\text{d}} = \frac{m v^2}{r}$.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/sila-dosrodkowa
    linkLabel: Otwórz lekcję o sile dośrodkowej
  - label: Wektory i twierdzenie Pitagorasa
    text: 'Dwa wzajemnie prostopadłe wektory składowe (na przykład przyspieszenie dośrodkowe $\vec{a}_{\text{d}}$ i przyspieszenie styczne $\vec{a}_{\text{s}}$) składamy w wektor wypadkowy o wartości $a = \sqrt{a_{\text{d}}^2 + a_{\text{s}}^2}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o wektorach i składowych
  - label: Styczna i łuki okręgu
    text: 'Styczna do okręgu w dowolnym punkcie jest zawsze prostopadła do promienia poprowadzonego do punktu styczności. Długość łuku okręgu o promieniu $r$ jest wprost proporcjonalna do kąta środkowego.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-4
    linkLabel: Otwórz lekcję o okręgu, stycznych i łukach
```

## Miara łukowa kąta, przemieszczenie kątowe i prędkość kątowa

Opisując obrót sztywnego koła, płyty winylowej czy karuzeli, zauważamy natychmiast niewygodę prędkości liniowej $v$: każdy punkt leżący w innej odległości $r$ od osi obrotu ma inną szybkość $v$. Wszystkie te punkty łączy jednak jedna wspólna wielkość – **kąt**, o jaki obraca się ich promień wodzący w tym samym czasie $\Delta t$.

W fizyce kąty mierzymy naturalnie w **miarze łukowej (w radianach)**. Gdy ciało na okręgu o promieniu $r$ przebywa łuk o długości $\Delta s$, jego promień wodzący zakreśla **przemieszczenie kątowe** $\Delta\varphi$:

$$
\Delta\varphi = \frac{\Delta s}{r} \qquad [\text{rad}]
$$

Jeden radian ($1\ \text{rad}$) to taki kąt środkowy, który opiera się na łuku o długości dokładnie równej promieniowi okręgu ($\Delta s = r$, czyli około $57{,}3^\circ$). Cały okrąg ma obwód $2\pi r$, więc pełny obrót ($360^\circ$) odpowiada przemieszczeniu kątowemu $\frac{2\pi r}{r} = 2\pi\ \text{rad}$ (pół obrotu to $\pi\ \text{rad}$, a kąt prosty to $\frac{\pi}{2}\ \text{rad}$). Z definicji radian jest ilorazem dwóch długości ($\frac{\text{m}}{\text{m}} = 1$), czyli jednostką bezwymiarową, lecz zapis $\text{rad}$ jednoznacznie przypomina, że mamy do czynienia z miarą kątową.

```callout
kind: definicja
title: Prędkość kątowa i jej związek z prędkością liniową
text: |
  **Prędkość kątowa $\omega$** (czyt. „omega”) w ruchu jednostajnym po okręgu to iloraz przemieszczenia kątowego $\Delta\varphi$ i czasu $\Delta t$, w którym to przemieszczenie nastąpiło:

  $$
  \omega = \frac{\Delta\varphi}{\Delta t} = \frac{2\pi}{T} = 2\pi f \qquad \left[\frac{\text{rad}}{\text{s}} = \text{s}^{-1}\right]
  $$

  Z definicji radiana wynika bezpośrednio $\Delta s = r \cdot \Delta\varphi$. Dzieląc obie strony tej równości przez przedział czasu $\Delta t > 0$, otrzymujemy fundamentalny związek między wartością prędkości liniowej $v = \frac{\Delta s}{\Delta t}$ a prędkością kątową $\omega$:

  $$
  v = \omega r
  $$

  Dwie osoby siedzące na tej samej karuzeli w różnych odległościach $r_1$ i $r_2$ od osi mają **identyczną prędkość kątową $\omega$**, lecz ich prędkości liniowe różnią się dokładnie w takim stosunku jak ich promienie: $\frac{v_2}{v_1} = \frac{r_2}{r_1}$.
```

## Przyspieszenie dośrodkowe i prawdziwa rola siły dośrodkowej

W ruchu jednostajnym po okręgu wartość prędkości liniowej jest stała ($v = \text{const}$). Dlaczego więc ciało poruszające się ruchem jednostajnym po okręgu **ma niezerowe przyspieszenie**?

Porównaj wektory prędkości w dwóch chwilach ruchu i zobacz, czym się różnią.

```scene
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

Odpowiedź kryje się w wektorowej definicji przyspieszenia $\vec{a} = \frac{\Delta\vec{v}}{\Delta t}$. Prędkość $\vec{v}$ jest wektorem – ma nie tylko wartość, lecz także kierunek i zwrot (jest zawsze styczna do okręgu). Podczas ruchu po okręgu kierunek wektora $\vec{v}$ zmienia się w każdej chwili! Jeśli weźmiemy dwie bliskie chwile, w których promień obrócił się o mały kąt $\Delta\varphi$, wektory $\vec{v}_1$ i $\vec{v}_2$ mają tę samą długość $v$, lecz są odchylone od siebie dokładnie o ten sam kąt $\Delta\varphi$ (bo każdy z nich jest prostopadły do odpowiedniego promienia).

Z podobieństwa dwóch trójkątów równoramiennych (mają ten sam kąt $\Delta\varphi$ przy wierzchołku, bo wektory prędkości $\vec{v}_1,\; \vec{v}_2$ są odpowiednio prostopadłe do promieni okręgu) – trójkąta położeń o ramionach $r$ i podstawie równej cięciwie (dążącej przy $\Delta t \to 0$ do długości łuku $\Delta s = v \Delta t$) oraz trójkąta prędkości o ramionach $v$ i podstawie $|\Delta\vec{v}|$ – dostajemy w granicy $\Delta t \to 0$:

$$
\frac{|\Delta\vec{v}|}{v} = \frac{v \Delta t}{r} \implies a_{\text{d}} = \frac{|\Delta\vec{v}|}{\Delta t} = \frac{v^2}{r}
$$

Wektor zmiany prędkości $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$ (a wraz z nim wektor **przyspieszenia dośrodkowego** $\vec{a}_{\text{d}}$) jest zawsze skierowany **wzdłuż promienia do środka okręgu**, czyli prostopadle do wektora prędkości $\vec{v}$. Po podstawieniu $v = \omega r$ uzyskujemy dwie równoważne, niezwykle wygodne postaci wzoru:

$$
a_{\text{d}} = \frac{v^2}{r} = \omega^2 r = \frac{4\pi^2 r}{T^2}
$$

Sprawdźmy jednostki obu postaci w układzie SI: $\frac{(\text{m/s})^2}{\text{m}} = \frac{\text{m}^2/\text{s}^2}{\text{m}} = \text{m/s}^2$ oraz $(\text{s}^{-1})^2 \cdot \text{m} = \text{m/s}^2$ – pełna zgodność!

Z II zasady dynamiki Newtona ($\vec{F}_{\text{wyp}} = m \vec{a}$) wynika natychmiast, że w układzie inercjalnym na ciało o masie $m$ poruszające się ruchem jednostajnym po okręgu musi działać wypadkowa siła skierowana ku środkowi okręgu. Nazywamy ją **siłą dośrodkową** $\vec{F}_{\text{d}}$:

$$
F_{\text{d}} = m a_{\text{d}} = \frac{m v^2}{r} = m \omega^2 r
$$

Obejrzyj w poniższej scenie interaktywnej zależność siły dośrodkowej od szybkości i promienia oraz sprawdź, co dzieje się w ułamku sekundy po przecięciu linki!

```scene
model: fizyka/zakret-i-sila-dosrodkowa
title: 'Siła dośrodkowa ciężarka na lince'
caption: 'Widok z góry na gładki stół; ciężarek ma masę 0,5 kg. Różowa strzałka to naciąg linki – jedyna pozioma siła. Jej długość jest proporcjonalna do wartości siły. Film jest zwolniony 3 razy.'
height: 460
markers: false
params: { obiekt: ciezarek, m: 0.5, pokaz: sily }
controls:
  - { id: v, label: Szybkość ciężarka, type: slider, min: 1, max: 6, step: 0.5, value: 4, unit: 'm/s' }
  - { id: r, label: Długość linki, type: slider, min: 0.4, max: 1.2, step: 0.1, value: 0.8, unit: m }
  - { id: przecieta, label: Przetnij linkę po 1¼ okrążenia, type: toggle, value: false }
steps:
  - title: Kto pełni rolę siły dośrodkowej?
    text: 'Linka ciągnie ciężarek do kołka. Naciąg linki pełni tu rolę siły dośrodkowej: $F_{\text{d}} = \frac{m v^2}{r} = \frac{0{,}5 \cdot 4^2}{0{,}8} = 10\ \text{N}$.'
    state: { v: 4, r: 0.8, przecieta: false }
  - title: Zawsze do środka, zawsze w poprzek
    text: 'Zatrzymaj film w dowolnej chwili: różowa strzałka siły celuje w środek, niebieska strzałka prędkości jest styczna – między nimi jest kąt prosty. Siła prostopadła do prędkości nie zmienia szybkości, tylko zagina tor.'
    state: { v: 4, r: 0.8, przecieta: false }
  - title: Dwa razy wolniej
    text: 'Przy $2\ \text{m/s}$ wystarcza $F_{\text{d}} = \frac{0{,}5 \cdot 2^2}{0{,}8} = 2{,}5\ \text{N}$ – **cztery** razy mniej, nie dwa. Strzałka siły skróciła się czterokrotnie.'
    state: { v: 2, r: 0.8, przecieta: false }
  - title: Dwa razy krótsza linka
    text: 'Wracamy do $4\ \text{m/s}$, ale linka ma $0{,}4\ \text{m}$. Ciaśniejszy okrąg wymaga ostrzejszego zaginania toru: $F_{\text{d}} = \frac{0{,}5 \cdot 16}{0{,}4} = 20\ \text{N}$ – dwa razy więcej.'
    state: { v: 4, r: 0.4, przecieta: false }
  - title: Linka pęka
    text: 'Po przecięciu naciąg znika – siła dośrodkowa wynosi zero. Żadna siła nie wypycha ciężarka „na zewnątrz”: po prostu nic już nie zagina toru i ciężarek leci **po stycznej**, ze stałą prędkością (I zasada dynamiki).'
    state: { v: 4, r: 0.8, przecieta: true }
  - title: Twoja kolej
    text: 'Ustaw taką szybkość i długość linki, żeby naciąg wynosił dokładnie $5\ \text{N}$. Czy jest tylko jeden sposób?'
    state: { v: 4, r: 0.8, przecieta: false }
parts:
  - id: cialo
    name: Ciężarek
    text: 'Masa $0{,}5\ \text{kg}$. Ślizga się bez tarcia po stole.'
  - id: predkosc
    name: Wektor prędkości
    text: 'Styczny do okręgu, prostopadły do siły dośrodkowej.'
  - id: sila-dosrodkowa
    name: Siła dośrodkowa
    text: 'Tutaj: naciąg linki. Celuje w środek okręgu i ma wartość $\frac{m v^2}{r}$.'
  - id: promien
    name: Linka
    text: 'Jej długość to promień okręgu $r$.'
  - id: srodek
    name: Kołek
    text: 'Środek okręgu. Linka ciągnie ciężarek właśnie tutaj.'
  - id: styczna
    name: Styczna
    text: 'Tor ciężarka po zniknięciu siły dośrodkowej.'
  - id: bilans
    name: Rachunek
    text: 'Siła dośrodkowa policzona ze wzoru $F_{\text{d}} = \frac{m v^2}{r}$ dla ustawionych liczb.'
```

```callout
kind: uwaga
title: Siła dośrodkowa to ROLA realnych sił – nie dorysowuj jej obok nich!
text: |
  Siła dośrodkowa nie jest osobnym, „piątym” oddziaływaniem przyrody. Na diagramie sił w układzie inercjalnym rysujemy wyłącznie **realne siły fizyczne** (pochodzące od konkretnych ciał: ziemi, linki, asfaltu, szyn), a siła dośrodkowa jest ich **wypadkową** (skierowaną ku środkowi okręgu):

  - **Ciężarek na gładkim stole:** rolę siły dośrodkowej pełni siła naciągu linki $\vec{F}_{\text{n}}$.
  - **Samochód na płaskim, poziomym zakręcie:** rolę siły dośrodkowej pełni boczna siła tarcia statycznego opon o nawierzchnię $\vec{T}_{\text{s}}$.
  - **Samochód na wyprofilowanym (pochylonym) zakręcie:** rolę siły dośrodkowej pełni pozioma składowa siły reakcji jezdni (ewentualnie wspomagana przez poziomą składową siły tarcia statycznego).
  - **Wagonik w najwyższym punkcie pionowej pętli:** rolę siły dośrodkowej pełni suma siły ciężkości $m\vec{g}$ i reakcji szyn $\vec{N}$ (obie działają pionowo w dół – ku środkowi pętli!).
  - **Satelita na orbicie kołowej:** rolę siły dośrodkowej pełni siła przyciągania grawitacyjnego Ziemi.

  W układzie inercjalnym **nie istnieje też żadna „siła odśrodkowa”** wypychająca ciało na zewnątrz (siła odśrodkowa bezwładności jest siłą pozorną wprowadzaną wyłącznie w układzie nieinercjalnym obracającym się razem z ciałem). Wrażenie dociskania do drzwi auta na zakręcie to po prostu bezwładność pasażera, który zgodnie z I zasadą dynamiki dąży do ruchu po linii prostej (po stycznej), podczas gdy fotel i drzwi wymuszają zmianę jego toru!
```

Jak sprawdzić doświadczalnie w szkolnej pracowni lub w domu, że siła dośrodkowa naprawdę rośnie z masą $m$, kwadratem prędkości $v^2$ i odwrotnością promienia $\frac{1}{r}$? Zaprojektujmy bezpieczne, klasyczne doświadczenie z rurką i odważnikami.

```callout
kind: doswiadczenie
title: 'Doświadczenie: jakościowe i półilościowe badanie siły dośrodkowej'
text: |
  **Cel:** zbadanie, jak wartość siły dośrodkowej $F_{\text{d}}$ zależy osobno od prędkości liniowej $v$, masy wirującego ciała $m$ oraz promienia okręgu $r$.

  **Przyrządy:** gładka, krótka rurka (np. plastikowy korpus długopisu bez ostrych krawędzi), mocna cienka linka o długości ok. $1{,}2\ \text{m}$, miękki gumowy korek o znanej masie $m$ (oraz drugi identyczny korek do podwojenia masy), zestaw odważników o łącznej masie $M$ zawieszanych na dolnym końcu linki, mały znacznik z taśmy na lince tuż pod rurką, stoper i linijka.

  **Zasady bezpieczeństwa:** załóż okulary ochronne, zachowaj co najmniej $2\ \text{m}$ wolnej przestrzeni od innych osób i przedmiotów, używaj wyłącznie lekkiego, miękkiego korka na wirującym końcu (nigdy metalowego ciężarka!) i sprawdź węzły przed każdym rozkręceniem.

  **Przebieg (zasada zmiany tylko JEDNEGO czynnika naraz):**
  Przewlecz linkę przez rurkę. Trzymając rurkę pionowo w dłoni, wpraw górny korek w poziomy ruch po okręgu tak, aby znacznik na lince utrzymywał się nieruchomo tuż pod dolnym końcem rurki. Gdy ciężar wiszących odważników znacznie przewyższa ciężar korka ($M \gg m$), odchylenie linki od poziomu jest niewielkie i (przy pominięciu tarcia w rurce) naciąg linki wyznacza siłę dośrodkową $F_{\text{d}} \approx M g$. Mierz czas $10$ pełnych obrotów ($t_{10}$), aby zmniejszyć błąd czasu reakcji: $T = \frac{t_{10}}{10}$ i $v = \frac{2\pi r}{T}$.

  1. **Zależność $F_{\text{d}}$ od szybkości $v$ (stałe $m$ i $r$):** zwiększ ciężar dolnych odważników $M g$ czterokrotnie, utrzymując ten sam promień $r$ (znacznik w tym samym miejscu). Zauważysz, że aby równowaga została zachowana, trzeba kręcić dokładnie dwa razy szybciej (czas $t_{10}$ spada dwukrotnie, czyli $v$ rośnie $2\times$ $\implies$ czterokrotny wzrost $F_{\text{d}}$ przy dwukrotnym wzroście $v$, zgodnie z $F_{\text{d}} \propto v^2$).
  2. **Zależność $F_{\text{d}}$ od masy $m$ (stałe $r$ i $v$):** dowiąż drugi identyczny korek (podwajając $m$) i wiruj w takim samym tempie (ten sam czas $t_{10}$ i ten sam promień $r$). Do utrzymania znacznika na miejscu potrzebujesz dwukrotnie większego obciążenia $M g$ (zgodnie z $F_{\text{d}} \propto m$).
  3. **Zależność $F_{\text{d}}$ od promienia $r$ (stałe $m$ i $v$):** przesuń znacznik, skracając promień $r$ dwukrotnie, i utrzymaj tę samą prędkość liniową $v$ (co wymaga dwukrotnie krótszego okresu $T$, czyli dwukrotnie krótszego $t_{10}$). Potrzebna siła $M g$ wzrośnie dwukrotnie (zgodnie z $F_{\text{d}} \propto \frac{1}{r}$).

  **Źródła niepewności:** tarcie linki o krawędź rurki (dlatego przed pomiarem warto delikatnie wyczuć zakres równowagi góra–dół) oraz fakt, że wirująca linka tworzy lekki stożek pod wpływem ciężaru korka (promień okręgu jest minimalnie mniejszy od długości górnego odcinka linki).
```

## Zakręt i pionowa pętla – dynamika ruchu jednostajnego po okręgu

W zadaniach z dynamiki ruchu po okręgu często spotykamy **nierówności** (na przykład warunek jazdy bez poślizgu $F_{\text{d}} \le T_{\text{s},\max}$ albo warunek nieodrywania się wagonika od toru $N \ge 0$), z których wyznaczamy graniczną prędkość przez pierwiastkowanie. Jeśli chcesz szybko odświeżyć zasady przekształcania takich nierówności, otwórz zakładkę przypomnienia.

```recap
title: Nierówności z dodatnimi wielkościami i pierwiastek kwadratowy
prompt: Otwórz wybraną kartę przed rozwiązaniem przykładów z płaskim zakrętem i pionową pętlą kolejki górskiej.
tabs:
  - label: Mnożenie i dzielenie nierówności przez wielkości dodatnie
    text: 'Masa $m > 0$ i promień okręgu $r > 0$ są w fizyce zawsze ściśle dodatnie. Dlatego w nierówności typu $\frac{m v^2}{r} \le \mu_{\text{s}} m g$ wolno podzielić obie strony przez $m$ i pomnożyć przez $r$ bez zmiany zwrotu nierówności.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o nierównościach i równaniach
  - label: Pierwiastkowanie nierówności dla liczb nieujemnych
    text: 'Ponieważ wartość prędkości $v$ jest dodatnia ($v > 0$), z nierówności $v^2 \le \mu_{\text{s}} g r$ wynika równoważnie $v \le \sqrt{\mu_{\text{s}} g r}$. Z kolei dla $v^2 \ge g r$ otrzymujemy minimalną prędkość $v \ge \sqrt{g r}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
```

Rozwiążmy teraz dwa flagowe przykłady dynamiki ruchu jednostajnego po okręgu: płaski zakręt drogowy oraz najwyższy punkt pionowej pętli kolejki górskiej. W pierwszym przykładzie pokażemy też wyraźnie, dlaczego masa samochodu skraca się z równania!

```derivation
title: 'Przykład 1 – maksymalna bezpieczna prędkość samochodu na płaskim zakręcie'
intro: 'Samochód o masie $m$ pokonuje płaski, poziomy zakręt o promieniu $r = 50\ \text{m}$. Współczynnik tarcia statycznego opon o suchy asfalt wynosi $\mu_{\text{s}} = 0{,}80$. Przyjmujemy model punktu materialnego, brak poślizgu bocznego oraz $g = 9{,}81\ \text{m/s}^2$. Wyprowadź wzór na maksymalną bezpieczną prędkość $v_{\max}$ na literach, sprawdź jego jednostki i oblicz wartość liczbową $v_{\max}$ w $\text{m/s}$ oraz w $\text{km/h}$ (wynik podaj z dokładnością do trzech cyfr znaczących).'
task: '\begin{gathered} r = 50\ \text{m},\quad \mu_{\text{s}} = 0{,}80, \\ g = 9{,}81\ \text{m/s}^2,\quad v_{\max} = \,? \end{gathered}'
idea: 'W pionie ciężar samochodu równoważy siła reakcji podłoża $N = m g$. W poziomie jedyną siłą mogącą zakrzywiać tor do środka zakrętu jest siła tarcia statycznego $T_{\text{s}}$, która nie może przekroczyć $T_{\text{s},\max} = \mu_{\text{s}} N$. Warunek braku poślizgu zapisujemy jako $F_{\text{d}} \le T_{\text{s},\max}$.'
steps:
  - text: 'W kierunku pionowym samochód nie ma przyspieszenia ($a_y = 0$), więc siła reakcji asfaltu równoważy ciężar:'
    eq: '\begin{gathered} N = m g \\ \implies T_{\text{s},\max} = \mu_{\text{s}} N = \mu_{\text{s}} m g \end{gathered}'
    op: 'Zapisujemy warunek przejazdu bez poślizgu: wymagana siła dośrodkowa nie może przekroczyć maksymalnego tarcia statycznego'
    why: 'Tarcie statyczne dostosowuje się do potrzebnej siły dośrodkowej (od $0$ aż do granicy $\mu_{\text{s}} N$). Gdy $\frac{m v^2}{r} > \mu_{\text{s}} m g$, opony tracą przyczepność i samochód wypada z zakrętu.'
  - eq: '\frac{m v^2}{r} \le \mu_{\text{s}} m g'
    op: 'Dzielimy obie strony nierówności przez dodatnią masę $m > 0$'
    why: 'Zarówno potrzebna siła dośrodkowa, jak i maksymalne tarcie statyczne rosną proporcjonalnie do masy $m$, więc masa całkowicie znika z równania!'
  - eq: '\frac{v^2}{r} \le \mu_{\text{s}} g'
    op: 'Mnożymy obie strony przez dodatni promień $r > 0$ i wyciągamy pierwiastek kwadratowy ($v > 0$)'
    why: 'Otrzymujemy górną granicę bezpiecznej szybkości na zakręcie.'
  - eq: '\begin{gathered} v \le \sqrt{\mu_{\text{s}} g r} \\ \implies v_{\max} = \sqrt{\mu_{\text{s}} g r} \end{gathered}'
    op: 'Sprawdzamy jednostkę otrzymanego wzoru w układzie SI'
    why: 'Współczynnik tarcia $\mu_{\text{s}}$ jest bezwymiarowy ($1$), więc pod pierwiastkiem dostajemy $(\text{m/s}^2)\cdot\text{m} = \text{m}^2/\text{s}^2$.'
  - eq: '\begin{gathered} [v_{\max}] = \sqrt{1 \cdot \frac{\text{m}}{\text{s}^2} \cdot \text{m}} \\ = \sqrt{\frac{\text{m}^2}{\text{s}^2}} = \text{m/s} \end{gathered}'
    op: 'Podstawiamy dane liczbowe: $\mu_{\text{s}} = 0{,}80$, $g = 9{,}81\ \text{m/s}^2$, $r = 50\ \text{m}$'
    why: 'Najpierw zauważamy, że $0{,}80 \cdot 50 = 40$, co ułatwia mnożenie: $40 \cdot 9{,}81 = 392{,}4$.'
  - eq: '\begin{gathered} v_{\max} = \sqrt{0{,}80 \cdot 9{,}81\ \text{m/s}^2 \cdot 50\ \text{m}} \\ = \sqrt{392{,}4\ \text{m}^2/\text{s}^2} \approx 19{,}81\ \text{m/s} \end{gathered}'
    op: 'Przeliczamy otrzymaną prędkość z $\text{m/s}$ na $\text{km/h}$ (mnożąc przez $3{,}6$)'
    why: 'Aby dokładnie przeliczyć bez narastania błędu zaokrągleń, mnożymy wartość z jedną cyfrą zapasu ($19{,}81$), a dopiero oba wyniki końcowe zaokrąglamy do trzech cyfr znaczących.'
  - eq: '\begin{gathered} v_{\max} \approx 19{,}81 \cdot 3{,}6\ \text{km/h} \\ \approx 71{,}3\ \text{km/h} \end{gathered}'
    op: 'Zestawiamy prędkość maksymalną w $\text{m/s}$ i w $\text{km/h}$'
final: 'v_{\max} \approx 19{,}8\ \text{m/s} \approx 71{,}3\ \text{km/h}'
result: 'Spójrz na skutki oblodzenia: gdy na tym samym zakręcie współczynnik tarcia spadnie czterokrotnie (do $\mu_{\text{s}} = 0{,}20$), maksymalna bezpieczna prędkość maleje dwukrotnie – do zaledwie ok. $9{,}90\ \text{m/s} \approx 35{,}7\ \text{km/h}$!'
```

W drugim przykładzie analizujemy najwyższy punkt pionowej pętli kolejki górskiej – sytuację, w której aż dwie realne siły (ciężar i reakcja toru) działają w tę samą stronę i razem tworzą siłę dośrodkową.

```derivation
title: 'Przykład 2 – wagonik w najwyższym punkcie pionowej pętli kolejki górskiej'
intro: 'Wagonik kolejki górskiej o łącznej masie $m = 300\ \text{kg}$ przejeżdża przez najwyższy punkt pionowej pętli kołowej o promieniu $r = 10{,}0\ \text{m}$ (pasażerowie znajdują się głowami w dół). Przyjmujemy model punktu materialnego bez dodatkowych kół blokujących od spodu szyny oraz $g = 10\ \text{m/s}^2$. Oblicz: a) minimalną prędkość $v_{\min}$, przy której wagonik nie oderwie się od toru, b) wartość siły nacisku $N$ wagonika na szyny w najwyższym punkcie, gdy jego prędkość wynosi $v = 15\ \text{m/s}$.'
idea: 'W najwyższym punkcie pętli zarówno siła ciężkości $m\vec{g}$, jak i siła reakcji toru $\vec{N}$ działająca na wagonik są skierowane pionowo w dół – czyli ku środkowi pętli. Z II zasady dynamiki ich suma jest równa sile dośrodkowej: $N + m g = \frac{m v^2}{r}$.'
parts:
  - label: 'a) Minimalna prędkość bez oderwania się od toru'
    task: 'v_{\min} = \,?'
    steps:
      - text: 'Zapisujemy II zasadę dynamiki dla składowej skierowanej ku środkowi okręgu (pionowo w dół):'
        eq: 'N + m g = \frac{m v^2}{r}'
        op: 'Wyznaczamy wartość siły reakcji toru $N$ (równą co do wartości sile nacisku wagonika na tor na mocy III zasady dynamiki)'
        why: 'Szyna może wyłącznie popychać wagonik w dół (nie przykleja go do siebie), więc warunek pozostawania na torze brzmi $N \ge 0$.'
      - eq: 'N = \frac{m v^2}{r} - m g \ge 0'
        op: 'Dodajemy $m g$ do obu stron i dzielimy przez dodatnią masę $m > 0$'
        why: 'W stanie granicznym ($N = 0$, czyli stan chwilowej nieważkości na szczycie pętli!) całą rolę siły dośrodkowej przejmuje sam ciężar $m g$.'
      - eq: '\frac{v^2}{r} \ge g \implies v^2 \ge g r'
        op: 'Wyciągamy pierwiastek ($v > 0$), sprawdzamy jednostkę i podstawiamy $g = 10\ \text{m/s}^2$, $r = 10{,}0\ \text{m}$'
        why: 'Zwróć uwagę, że minimalna prędkość $v_{\min} = \sqrt{g r}$ również nie zależy od masy wagonika!'
      - eq: '\begin{gathered} [v_{\min}] = \sqrt{(\text{m/s}^2)\cdot\text{m}} = \sqrt{\text{m}^2/\text{s}^2} = \text{m/s} \\ v_{\min} = \sqrt{10\ \text{m/s}^2 \cdot 10{,}0\ \text{m}} = \sqrt{100\ \text{m}^2/\text{s}^2} \end{gathered}'
        op: 'Obliczamy pierwiastek $\sqrt{100} = 10$ i przeliczamy wynik pomocniczo na $\text{km/h}$'
    final: 'v_{\min} = 10\ \text{m/s}\ (36\ \text{km/h})'
  - label: 'b) Siła nacisku na szyny dla v = 15 m/s'
    task: 'N = \,?'
    steps:
      - text: 'Korzystamy z wyprowadzonego na literach wzoru $N = \frac{m v^2}{r} - m g$ i wyłączamy masę $m$ przed nawias:'
        eq: 'N = m \left(\frac{v^2}{r} - g\right)'
        op: 'Sprawdzamy jednostkę ($\text{kg}\cdot\text{m/s}^2 = \text{N}$) i podstawiamy $m = 300\ \text{kg}$, $v = 15\ \text{m/s}$, $r = 10{,}0\ \text{m}$, $g = 10\ \text{m/s}^2$'
        why: 'Ponieważ $v = 15\ \text{m/s} > v_{\min} = 10\ \text{m/s}$, różnica w nawiasie jest dodatnia, co oznacza silny docisk wagonika do górnych szyn.'
      - eq: '\begin{gathered} N = 300\ \text{kg} \cdot \left(\frac{(15\ \text{m/s})^2}{10{,}0\ \text{m}} - 10\ \text{m/s}^2\right) \\ = 300\ \text{kg} \cdot \left(22{,}5\ \text{m/s}^2 - 10\ \text{m/s}^2\right) \end{gathered}'
        op: 'Odejmujemy w nawiasie ($22{,}5 - 10 = 12{,}5\ \text{m/s}^2$) i mnożymy przez $300\ \text{kg}$'
        why: 'Sam ciężar wagonika wynosi $m g = 3000\ \text{N}$, a wymagana siła dośrodkowa aż $F_{\text{d}} = 6750\ \text{N}$ – brakujące $3750\ \text{N}$ dokładają szyny.'
      - eq: 'N = 300\ \text{kg} \cdot 12{,}5\ \text{m/s}^2 = 3750\ \text{N}'
        op: 'Zapisujemy wynik w niutonach i kiloniutonach'
    final: 'N = 3750\ \text{N} = 3{,}75\ \text{kN}'
result: 'Przy prędkości $15\ \text{m/s}$ na szczycie pętli pasażerowie są dociskani do foteli siłą większą od ich własnego ciężaru ($1{,}25\,m g$), więc nawet bez pasów bezpieczeństwa nie wypadliby z wagonika – choć w prawdziwych kolejkach zawsze stosuje się dodatkowo pasy i podwójne koła bezpieczeństwa.'
```

## Ruch niejednostajny po okręgu: przyspieszenie dośrodkowe i styczne

A co się dzieje wtedy, gdy ciało porusza się po okręgu i jednocześnie **zmienia wartość swojej prędkości** – na przykład pociąg rozpędza się na łuku toru, samochód hamuje na rondzie albo ciężarek huśta się na wahadle po łuku okręgu? Taki ruch nazywamy **ruchem niejednostajnym po okręgu**.

Zobacz to na przykładzie pociągu, który rozpędza się na łuku toru.

```scene
model: fizyka/ruch-po-okregu-niejednostajny
title: 'Pociąg na łuku: przyspieszenie styczne i dośrodkowe'
caption: 'Widok z góry na łuk toru o promieniu 500 m. Pociąg zmienia szybkość równomiernie między 8 a 20 m/s w ciągu 20 s; przebyty łuk jest na rysunku wydłużony. Strzałki przyspieszeń mają wspólną skalę, prędkość – własną. Blade strzałki to wektor przyspieszenia co 4 s. Przycisk „jedź” uruchamia i zatrzymuje ruch.'
height: 480
markers: false
params: { tryb: niejednostajny, r: 500, v1: 8, v2: 20, czas: 20 }
controls:
  - id: ruch
    label: Ruch pociągu
    type: choice
    value: przyspiesza
    options: [{ value: przyspiesza, label: przyspiesza }, { value: jednostajny, label: jednostajny }, { value: hamuje, label: hamuje }]
  - { id: slady, label: Ślady wektora a co 4 s, type: toggle, value: true }
steps:
  - title: Pociąg rusza do przodu
    text: 'Na początku pociąg jedzie $8{,}0\ \text{m/s}$ i zwiększa szybkość o $0{,}60\ \text{m/s}$ na sekundę. Żółta strzałka to przyspieszenie styczne $a_{\text{s}} = 0{,}60\ \text{m/s}^2$ (zwrot zgodny z prędkością). Różowa to dośrodkowe: $a_{\text{d}} = \frac{8^2}{500}\ \text{m/s}^2 \approx 0{,}13\ \text{m/s}^2$.'
    state: { ruch: przyspiesza, do: 0.01 }
  - title: Przyspieszenie całkowite
    text: 'Zielona strzałka $\vec{a}$ to suma wektorowa obu składowych, przekątna prostokąta: $a = \sqrt{a_{\text{d}}^2 + a_{\text{s}}^2} \approx 0{,}61\ \text{m/s}^2$. Prawie całe działa wzdłuż toru – z promieniem tworzy kąt $\beta \approx 78^\circ$.'
    state: { ruch: przyspiesza, do: 0.01 }
  - title: Dośrodkowe rośnie z kwadratem szybkości
    text: 'Po $10\ \text{s}$ pociąg jedzie $14\ \text{m/s}$. Składowa styczna się nie zmieniła, a dośrodkowa urosła do $\frac{14^2}{500}\ \text{m/s}^2 \approx 0{,}39\ \text{m/s}^2$. Blade ślady co $4\ \text{s}$ pokazują, jak wektor $\vec{a}$ obraca się w stronę środka łuku.'
    state: { ruch: przyspiesza, do: 10 }
  - title: Koniec rozpędzania
    text: 'Po $20\ \text{s}$: $v = 20\ \text{m/s}$, $a_{\text{d}} = \frac{20^2}{500}\ \text{m/s}^2 = 0{,}80\ \text{m/s}^2$, $a_{\text{s}} = 0{,}60\ \text{m/s}^2$, więc $a = 1{,}0\ \text{m/s}^2$ i $\beta \approx 36{,}9^\circ$ – te same liczby policzymy w przykładzie 3.'
    state: { ruch: przyspiesza }
  - title: Hamowanie na łuku
    text: 'Teraz pociąg hamuje od $20$ do $8\ \text{m/s}$. Żółta strzałka $\vec{a}_{\text{s}}$ celuje do tyłu, przeciwnie do prędkości, więc wektor $\vec{a}$ odchyla się od promienia do tyłu. Pod koniec szybkość jest mała i $a_{\text{d}}$ prawie znika.'
    state: { ruch: hamuje }
  - title: Twoja kolej
    text: 'Wybierz ruch jednostajny ze stałą szybkością $20\ \text{m/s}$. Jaki kąt tworzy wtedy wektor $\vec{a}$ z promieniem i ile wynosi $a$? Przewiduj, a potem sprawdź przyciskiem pod rysunkiem.'
    state: { ruch: przyspiesza }
parts:
  - id: okrag
    name: Łuk toru
    text: 'Fragment okręgu o promieniu $500\ \text{m}$ (widok z góry).'
  - id: srodek
    name: Środek łuku
    text: 'Tu celuje przyspieszenie dośrodkowe.'
  - id: pociag
    name: Pociąg
    text: 'Model punktu materialnego: pociąg traktujemy jak punkt na łuku.'
  - id: predkosc
    name: Prędkość
    text: 'Styczna do łuku. Narysowana tuż obok pociągu, żeby nie zasłaniała przyspieszenia stycznego.'
  - id: styczne
    name: Przyspieszenie styczne
    text: 'Zmienia tylko szybkość. Przy przyspieszaniu ma zwrot prędkości, przy hamowaniu – przeciwny: $a_{\text{s}} = \frac{\Delta v}{\Delta t}$.'
  - id: dosrodkowe
    name: Przyspieszenie dośrodkowe
    text: 'Zmienia tylko kierunek prędkości. Celuje w środek łuku: $a_{\text{d}} = \frac{v^2}{r}$ – rośnie z kwadratem chwilowej szybkości.'
  - id: calkowite
    name: Przyspieszenie całkowite
    text: 'Suma wektorowa składowych: $a = \sqrt{a_{\text{d}}^2 + a_{\text{s}}^2}$.'
  - id: kat-beta
    name: Kąt β
    text: 'Kąt między wektorem $\vec{a}$ a promieniem skierowanym do środka: $\tan\beta = \frac{\lvert a_{\text{s}} \rvert}{a_{\text{d}}}$.'
  - id: slady
    name: Ślady co 4 s
    text: 'Wektor przyspieszenia całkowitego we wcześniejszych chwilach – widać, jak obraca się w stronę środka.'
  - id: liczby
    name: Liczby
    text: 'Szybkość i przyspieszenia policzone z modelu w bieżącej chwili.'
```

W ruchu niejednostajnym wektor prędkości $\vec{v}$ zmienia jednocześnie swój **kierunek** i swoją **długość (wartość $v$)**. Dlatego wektor przyspieszenia całkowitego $\vec{a}$ nie wskazuje już dokładnie środka okręgu – rozkładamy go wygodnie na dwie wzajemnie prostopadłe składowe:

```callout
kind: definicja
title: Składowe przyspieszenia w ruchu niejednostajnym po okręgu
text: |
  W każdej chwili ruchu po okręgu o promieniu $r$ wektor przyspieszenia całkowitego $\vec{a}$ jest sumą wektorową dwóch prostopadłych składowych ($\vec{a} = \vec{a}_{\text{d}} + \vec{a}_{\text{s}}$, gdzie $\vec{a}_{\text{d}} \perp \vec{a}_{\text{s}}$):

  1. **Przyspieszenie dośrodkowe (normalne) $\vec{a}_{\text{d}}$:** skierowane wzdłuż promienia ku środkowi okręgu; odpowiada wyłącznie za **zmianę kierunku** wektora prędkości $\vec{v}$. Jego chwilowa wartość zależy od bieżącej szybkości $v$ w danej chwili:

  $$
  a_{\text{d}} = \frac{v^2}{r} = \omega^2 r
  $$

  2. **Przyspieszenie styczne $\vec{a}_{\text{s}}$:** styczne do okręgu (wzdłuż kierunku wektora $\vec{v}$); odpowiada wyłącznie za **zmianę wartości (szybkości)** prędkości $v$. Gdy szybkość zmienia się równomiernie, jego składowa wzdłuż kierunku ruchu wynosi $a_{\text{s}} = \frac{\Delta v}{\Delta t}$ (dodatnia przy przyspieszaniu, ujemna przy hamowaniu), a wartość to:

  $$
  |a_{\text{s}}| = \frac{|\Delta v|}{\Delta t}
  $$

  Jeśli ciało **przyspiesza**, wektor $\vec{a}_{\text{s}}$ ma zwrot **zgodny** z $\vec{v}$; jeśli ciało **hamuje**, wektor $\vec{a}_{\text{s}}$ ma zwrot **przeciwny** do $\vec{v}$.

  Ponieważ obie składowe tworzą kąt prosty, **wartość** przyspieszenia całkowitego $a$ oraz kąt ostry $\beta$ między wektorem $\vec{a}$ a promieniem (kierunkiem do środka okręgu) wynoszą:

  $$
  a = \sqrt{a_{\text{d}}^2 + a_{\text{s}}^2}, \qquad \tan\beta = \frac{|a_{\text{s}}|}{a_{\text{d}}}
  $$
```

Zauważ piękną spójność obu przypadków: ruch jednostajny po okręgu jest po prostu szczególnym przypadkiem ruchu niejednostajnego, w którym wartość prędkości się nie zmienia, więc $a_{\text{s}} = 0$, kąt $\beta = 0^\circ$, a całe przyspieszenie redukuje się do $a = a_{\text{d}}$.

Przećwiczmy obliczanie obu składowych przyspieszenia oraz przyspieszenia całkowitego na przykładzie pociągu rozpędzającego się na łuku toru.

```recap
title: Zmiana szybkości i tangens kąta w trójkącie przyspieszeń
prompt: Rozwiń kartę, jeśli chcesz szybko przypomnieć obliczanie przyspieszenia liniowego z różnicy szybkości albo wyznaczanie kąta z tangensa.
tabs:
  - label: Składowa styczna jako przyspieszenie liniowe
    text: 'Gdy szybkość na łuku zmienia się równomiernie od $v_1$ do $v_2$ w czasie $\Delta t$, składowa styczna wynosi $a_{\text{s}} = \frac{v_2 - v_1}{\Delta t}$ – dokładnie tak jak w ruchu prostoliniowym jednostajnie zmiennym.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/ruch-jednostajnie-zmienny-i-przyspieszenie
    linkLabel: Otwórz lekcję o ruchu jednostajnie zmiennym
  - label: Kąt nachylenia wektora wypadkowego
    text: 'W trójkącie prostokątnym utworzonym przez prostopadłe składowe $\vec{a}_{\text{d}}$ i $\vec{a}_{\text{s}}$ tangens kąta $\beta$ przy składowej $\vec{a}_{\text{d}}$ jest równy stosunkowi $\frac{|a_{\text{s}}|}{a_{\text{d}}}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o sinusie, cosinusie i tangensie
```

```derivation
title: 'Przykład 3 – pociąg rozpędzający się na łuku toru (przyspieszenie styczne i dośrodkowe)'
intro: 'Pociąg jedzie po poziomym łuku kołowym o promieniu $r = 500\ \text{m}$ i równomiernie zwiększa swoją szybkość ze stałym przyspieszeniem stycznym. W ciągu $\Delta t = 20{,}0\ \text{s}$ szybkość pociągu rośnie od $v_1 = 8{,}0\ \text{m/s}$ do $v_2 = 20{,}0\ \text{m/s}$. Oblicz w chwili końcowej (gdy $v = 20{,}0\ \text{m/s}$): a) wartość przyspieszenia stycznego $a_{\text{s}}$ i przyspieszenia dośrodkowego $a_{\text{d}}$, b) wartość przyspieszenia całkowitego $a$ oraz kąt $\beta$ między wektorem $\vec{a}$ a promieniem skierowanym ku środkowi łuku.'
idea: 'Przyspieszenie styczne obliczamy ze zmiany szybkości $\Delta v$ w czasie $\Delta t$. Chwilowe przyspieszenie dośrodkowe zależy od chwilowej szybkości $v_2$ na końcu etapu. Na koniec składamy oba prostopadłe wektory twierdzeniem Pitagorasa i wyznaczamy kąt $\beta$ z tangensa.'
parts:
  - label: 'a) Przyspieszenie styczne i chwilowe przyspieszenie dośrodkowe'
    task: 'a_{\text{s}} = \,?,\qquad a_{\text{d}} = \,?'
    steps:
      - text: 'Szybkość rośnie równomiernie, więc stała wartość przyspieszenia stycznego wynosi:'
        eq: 'a_{\text{s}} = \frac{v_2 - v_1}{\Delta t}'
        op: 'Podstawiamy $v_1 = 8{,}0\ \text{m/s}$, $v_2 = 20{,}0\ \text{m/s}$ oraz $\Delta t = 20{,}0\ \text{s}$'
        why: 'Ponieważ pociąg zwiększa szybkość, wektor $\vec{a}_{\text{s}}$ ma zwrot zgodny z wektorem prędkości $\vec{v}$ (do przodu, stycznie do toru).'
      - eq: '\begin{gathered} a_{\text{s}} = \frac{20{,}0\ \text{m/s} - 8{,}0\ \text{m/s}}{20{,}0\ \text{s}} \\ = \frac{12{,}0\ \text{m/s}}{20{,}0\ \text{s}} = 0{,}60\ \text{m/s}^2 \end{gathered}'
        op: 'Obliczamy chwilowe przyspieszenie dośrodkowe $a_{\text{d}}$ w chwili końcowej, czyli dla $v = v_2 = 20{,}0\ \text{m/s}$'
        why: 'W ruchu niejednostajnym $a_{\text{d}} = \frac{v^2}{r}$ rośnie wraz ze wzrostem szybkości $v$, dlatego zawsze wstawiamy szybkość chwilową z dokładnie wskazanego momentu.'
      - eq: '\begin{gathered} a_{\text{d}} = \frac{v_2^2}{r} = \frac{(20{,}0\ \text{m/s})^2}{500\ \text{m}} \\ = \frac{400\ \text{m}^2/\text{s}^2}{500\ \text{m}} = 0{,}80\ \text{m/s}^2 \end{gathered}'
        op: 'Zestawiamy obie składowe przyspieszenia'
    final: '\begin{gathered} a_{\text{s}} = 0{,}60\ \text{m/s}^2, \\ a_{\text{d}} = 0{,}80\ \text{m/s}^2 \end{gathered}'
  - label: 'b) Przyspieszenie całkowite i kąt względem promienia'
    task: 'a = \,?,\qquad \beta = \,?'
    steps:
      - text: 'Ponieważ wektor $\vec{a}_{\text{d}}$ (wzdłuż promienia) i wektor $\vec{a}_{\text{s}}$ (po stycznej) są prostopadłe, stosujemy twierdzenie Pitagorasa:'
        eq: 'a = \sqrt{a_{\text{d}}^2 + a_{\text{s}}^2}'
        op: 'Podstawiamy $a_{\text{d}} = 0{,}80\ \text{m/s}^2$ oraz $a_{\text{s}} = 0{,}60\ \text{m/s}^2$'
        why: 'Obie składowe mają tę samą jednostkę $\text{m/s}^2$ i tworzą znaną trójkę pitagorejską ($0{,}60$ – $0{,}80$ – $1{,}0$); dwie cyfry znaczące składowych wyznaczają wynik $1{,}0\ \text{m/s}^2$.'
      - eq: '\begin{gathered} a = \sqrt{(0{,}80\ \text{m/s}^2)^2 + (0{,}60\ \text{m/s}^2)^2} \\ = \sqrt{0{,}64 + 0{,}36}\ \text{m/s}^2 = 1{,}0\ \text{m/s}^2 \end{gathered}'
        op: 'Wyznaczamy tangens kąta $\beta$ między wektorem $\vec{a}$ a kierunkiem do środka łuku'
        why: 'W trójkącie prostokątnym przyspieszeń bok przyległy do kąta $\beta$ to $a_{\text{d}}$, a bok przeciwległy to $a_{\text{s}}$.'
      - eq: '\begin{gathered} \tan\beta = \frac{a_{\text{s}}}{a_{\text{d}}} = \frac{0{,}60\ \text{m/s}^2}{0{,}80\ \text{m/s}^2} = 0{,}75 \\ \implies \beta \approx 36{,}9^\circ \end{gathered}'
        op: 'Zapisujemy wynik wraz z kierunkiem odchylenia wektora $\vec{a}$'
    final: '\begin{gathered} a = 1{,}0\ \text{m/s}^2 \\ \beta \approx 36{,}9^\circ\ \text{(od promienia do przodu)} \end{gathered}'
result: 'Na początku etapu (dla $v_1 = 8{,}0\ \text{m/s}$) przyspieszenie dośrodkowe wynosiło zaledwie $a_{\text{d}1} = \frac{64}{500} = 0{,}128\ \text{m/s}^2$ (ok. $0{,}13\ \text{m/s}^2$), więc wektor $\vec{a}$ wskazywał niemal wyłącznie do przodu. W miarę rozpędzania $a_{\text{d}}$ rośnie z kwadratem prędkości i wektor przyspieszenia całkowitego stopniowo obraca się w stronę środka łuku!'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, pamiętając o wyprowadzeniach na literach, kontroli jednostek i rozróżnieniu wielkości kątowych od liniowych, a następnie sprawdź swoje rachunki z rozwiązaniem krok po kroku.

```reveal
title: 'Zadanie 1 – dwoje pasażerów na tej samej karuzeli'
prompt: 'Tarcza karuzeli obraca się ruchem jednostajnym, wykonując dokładnie $15$ pełnych obrotów w czasie $1{,}0\ \text{min}$ ($60\ \text{s}$). Pierwszy pasażer siedzi w odległości $r_1 = 1{,}2\ \text{m}$ od osi obrotu, a drugi w odległości $r_2 = 3{,}0\ \text{m}$ od osi. Oblicz: a) częstotliwość $f$, okres $T$ i prędkość kątową $\omega$ karuzeli, b) wartości prędkości liniowych $v_1$, $v_2$ oraz przyspieszeń dośrodkowych $a_{\text{d}1}$, $a_{\text{d}2}$ obojga pasażerów.'
hint: 'Najpierw policz $f = \frac{N}{t}$ (w hercach, czyli obrotach na sekundę), $T = \frac{1}{f}$ i $\omega = 2\pi f$. Następnie dla obu pasażerów użyj tej samej wartości $\omega$ we wzorach $v = \omega r$ i $a_{\text{d}} = \omega^2 r$.'
idea: 'Wszystkie punkty sztywnej tarczy mają wspólne $f$, $T$ i $\omega$, natomiast $v$ oraz $a_{\text{d}}$ rosną liniowo wraz z odległością $r$ od osi obrotu.'
parts:
  - label: 'a) Częstotliwość, okres i prędkość kątowa'
    task: 'f = \,?,\quad T = \,?,\quad \omega = \,?'
    steps:
      - text: 'Obliczamy częstotliwość $f$ jako liczbę obrotów $N = 15$ podzieloną przez czas $t = 60\ \text{s}$:'
        eq: 'f = \frac{N}{t} = \frac{15}{60\ \text{s}} = 0{,}25\ \text{Hz}'
        op: 'Wyznaczamy okres obrotu jako odwrotność częstotliwości ($T = \frac{1}{f}$)'
        why: 'Jeden pełny obrót trwa $4{,}0\ \text{s}$, bo w $60\ \text{s}$ mieści się $15$ obrotów.'
      - eq: 'T = \frac{1}{f} = \frac{1}{0{,}25\ \text{s}^{-1}} = 4{,}0\ \text{s}'
        op: 'Obliczamy prędkość kątową ze wzoru $\omega = \frac{2\pi}{T} = 2\pi f$'
        why: 'Pełny obrót to kąt $2\pi\ \text{rad}$, wykonywany w czasie jednego okresu $T = 4{,}0\ \text{s}$.'
      - eq: '\begin{gathered} \omega = \frac{2\pi\ \text{rad}}{4{,}0\ \text{s}} \\ = \frac{\pi}{2}\ \text{rad/s} \approx 1{,}6\ \text{rad/s} \end{gathered}'
        op: 'Zestawiamy $f$, $T$ i $\omega$ (zachowując dokładną postać z $\pi$ oraz dwie cyfry znaczące)'
    final: '\begin{gathered} f = 0{,}25\ \text{Hz},\qquad T = 4{,}0\ \text{s}, \\ \omega = \frac{\pi}{2}\ \text{rad/s} \approx 1{,}6\ \text{rad/s} \end{gathered}'
  - label: 'b) Prędkości liniowe i przyspieszenia dośrodkowe'
    task: 'v_1, v_2 = \,?,\qquad a_{\text{d}1}, a_{\text{d}2} = \,?'
    steps:
      - text: 'Dla obu pasażerów stosujemy wzór $v = \omega r$ z tą samą prędkością kątową $\omega = \frac{\pi}{2}\ \text{rad/s}$:'
        eq: '\begin{gathered} v_1 = \frac{\pi}{2}\ \text{s}^{-1} \cdot 1{,}2\ \text{m} = 0{,}60\pi\ \text{m/s} \approx 1{,}9\ \text{m/s} \\ v_2 = \frac{\pi}{2}\ \text{s}^{-1} \cdot 3{,}0\ \text{m} = 1{,}5\pi\ \text{m/s} \approx 4{,}7\ \text{m/s} \end{gathered}'
        op: 'Obliczamy przyspieszenia dośrodkowe ze wzoru $a_{\text{d}} = \omega^2 r$'
        why: 'Gdy $\omega$ jest ustalone, wzór $a_{\text{d}} = \omega^2 r$ jest wygodniejszy niż $\frac{v^2}{r}$ i od razu pokazuje, że $a_{\text{d}}$ rośnie wprost proporcjonalnie do promienia $r$.'
      - eq: '\begin{gathered} a_{\text{d}1} = \left(\frac{\pi}{2}\ \text{s}^{-1}\right)^2 \cdot 1{,}2\ \text{m} \\ = 0{,}30\pi^2\ \text{m/s}^2 \approx 3{,}0\ \text{m/s}^2 \\ a_{\text{d}2} = \left(\frac{\pi}{2}\ \text{s}^{-1}\right)^2 \cdot 3{,}0\ \text{m} \\ = 0{,}75\pi^2\ \text{m/s}^2 \approx 7{,}4\ \text{m/s}^2 \end{gathered}'
        op: 'Zestawiamy postaci dokładne i zaokrąglenia do dwóch cyfr znaczących'
        why: 'Wszystkie dane ($1{,}0\ \text{min}$, $1{,}2\ \text{m}$, $3{,}0\ \text{m}$) mają dwie cyfry znaczące (wartości z trzema cyframi to ok. $1{,}88\ \text{m/s}$, $4{,}71\ \text{m/s}$, $2{,}96\ \text{m/s}^2$ i $7{,}40\ \text{m/s}^2$).'
    final: '\begin{gathered} v_1 = 0{,}60\pi\ \text{m/s} \approx 1{,}9\ \text{m/s}, \\ v_2 = 1{,}5\pi\ \text{m/s} \approx 4{,}7\ \text{m/s}, \\ a_{\text{d}1} = 0{,}30\pi^2\ \text{m/s}^2 \approx 3{,}0\ \text{m/s}^2, \\ a_{\text{d}2} = 0{,}75\pi^2\ \text{m/s}^2 \approx 7{,}4\ \text{m/s}^2 \end{gathered}'
result: 'Drugi pasażer siedzi $\frac{3{,}0\ \text{m}}{1{,}2\ \text{m}} = 2{,}5$ razy dalej od osi niż pierwszy – dlatego zarówno jego prędkość liniowa, jak i jego przyspieszenie dośrodkowe są dokładnie $2{,}5$ razy większe.'
```

```reveal
title: 'Zadanie 2 – maksymalna prędkość i częstotliwość obrotów ciężarka na lince'
prompt: 'Na idealnie gładkim, poziomym stole (zaniedbujemy tarcie) ciężarek o masie $m = 0{,}40\ \text{kg}$ wiruje ruchem jednostajnym po okręgu o promieniu $r = 0{,}80\ \text{m}$, przywiązany do nieważkiej, nierozciągliwej linki. Linka wytrzymuje maksymalną siłę naciągu $F_{\max} = 18\ \text{N}$, powyżej której pęka. Oblicz: a) maksymalną dopuszczalną prędkość liniową $v_{\max}$ ciężarka, b) maksymalną dopuszczalną częstotliwość obrotów $f_{\max}$ (w hercach oraz w obrotach na minutę).'
hint: 'W poziomie jedyną siłą działającą na ciężarek jest naciąg linki, który pełni rolę siły dośrodkowej: $F_{\text{n}} = \frac{m v^2}{r} \le F_{\max}$. Wyznacz najpierw $v_{\max}$ na literach, a w podpunkcie b) skorzystaj ze związku $v_{\max} = 2\pi r f_{\max}$.'
idea: 'Warunek niezerwania linki $F_{\text{d}} \le F_{\max}$ pozwala wyznaczyć graniczną szybkość $v_{\max}$, a podział $v_{\max}$ przez obwód okręgu $2\pi r$ daje maksymalną liczbę obrotów na sekundę.'
parts:
  - label: 'a) Maksymalna prędkość liniowa'
    task: 'v_{\max} = \,?'
    steps:
      - text: 'Naciąg linki jest siłą dośrodkową i nie może przekroczyć wytrzymałości $F_{\max}$:'
        eq: '\frac{m v^2}{r} \le F_{\max}'
        op: 'Mnożymy obie strony przez $r > 0$, dzielimy przez $m > 0$ i pierwiastkujemy ($v > 0$)'
        why: 'Przekształcamy nierówność najpierw na symbolach, aby skontrolować sens i jednostki wyniku.'
      - eq: '\begin{gathered} v \le \sqrt{\frac{F_{\max} r}{m}} \\ \implies v_{\max} = \sqrt{\frac{F_{\max} r}{m}} \end{gathered}'
        op: 'Sprawdzamy jednostkę w układzie SI (pamiętając, że $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$)'
        why: 'Kilogramy w liczniku i mianowniku skracają się, zostawiając $\sqrt{\text{m}^2/\text{s}^2} = \text{m/s}$.'
      - eq: '\begin{gathered} [v_{\max}] = \sqrt{\frac{(\text{kg}\cdot\text{m/s}^2)\cdot\text{m}}{\text{kg}}} \\ = \sqrt{\frac{\text{m}^2}{\text{s}^2}} = \text{m/s} \end{gathered}'
        op: 'Podstawiamy $F_{\max} = 18\ \text{N}$, $r = 0{,}80\ \text{m}$ oraz $m = 0{,}40\ \text{kg}$'
        why: 'Zauważamy, że iloraz $\frac{0{,}80}{0{,}40} = 2{,}0$, więc pod pierwiastkiem dostajemy dokładnie $18 \cdot 2{,}0 = 36$.'
      - eq: '\begin{gathered} v_{\max} = \sqrt{\frac{18\ \text{N} \cdot 0{,}80\ \text{m}}{0{,}40\ \text{kg}}} \\ = \sqrt{36\ \text{m}^2/\text{s}^2} \end{gathered}'
        op: 'Wyciągamy pierwiastek $\sqrt{36} = 6{,}0$'
    final: 'v_{\max} = 6{,}0\ \text{m/s}'
  - label: 'b) Maksymalna częstotliwość obrotów'
    task: 'f_{\max} = \,?'
    steps:
      - text: 'Ze związku $v_{\max} = 2\pi r f_{\max}$ wyznaczamy $f_{\max}$:'
        eq: 'f_{\max} = \frac{v_{\max}}{2\pi r}'
        op: 'Sprawdzamy jednostkę ($\frac{\text{m/s}}{\text{m}} = \text{s}^{-1} = \text{Hz}$) i podstawiamy dane'
        why: 'W ciągu jednej sekundy ciężarek pokonuje maksymalnie $6{,}0\ \text{m}$, a jedno okrążenie ma obwód $2\pi \cdot 0{,}80\ \text{m} \approx 5{,}03\ \text{m}$.'
      - eq: '\begin{gathered} f_{\max} = \frac{6{,}0\ \text{m/s}}{2\pi \cdot 0{,}80\ \text{m}} \\ = \frac{15}{4\pi}\ \text{Hz} \approx 1{,}2\ \text{Hz} \end{gathered}'
        op: 'Przeliczamy częstotliwość z obrotów na sekundę ($\text{Hz}$) na obroty na minutę (mnożąc przez $60$)'
        why: 'Mnożymy z zachowaniem cyfr zapasu ($1{,}194\ \text{Hz} \cdot 60 \approx 71{,}6\ \text{obr./min}$), a wynik zaokrąglamy do dwóch cyfr znaczących jak dane ($0{,}40\ \text{kg}$, $0{,}80\ \text{m}$, $18\ \text{N}$): ok. $72\ \text{obr./min}$.'
    final: '\begin{gathered} f_{\max} = \frac{15}{4\pi}\ \text{Hz} \approx 1{,}2\ \text{Hz} \\ (\text{ok. } 72\ \text{obr./min}) \end{gathered}'
```

```reveal
title: 'Zadanie 3 – samochód hamujący na rondzie (ruch niejednostajny po okręgu)'
prompt: 'Samochód porusza się po poziomym rondzie o promieniu $r = 25\ \text{m}$ i równomiernie hamuje ze stałą wartością przyspieszenia stycznego $|a_{\text{s}}| = 3{,}0\ \text{m/s}^2$. W chwili, gdy jego chwilowa prędkość wynosi $v = 10\ \text{m/s}$ ($36\ \text{km/h}$), oblicz: a) wartość przyspieszenia dośrodkowego $a_{\text{d}}$ oraz wartość przyspieszenia całkowitego $a$, b) kąt $\beta$, jaki wektor przyspieszenia całkowitego $\vec{a}$ tworzy z kierunkiem do środka ronda, oraz określ, czy $\vec{a}$ jest odchylony do przodu, czy do tyłu względem kierunku jazdy.'
hint: 'Wartość $a_{\text{d}}$ oblicz ze wzoru $\frac{v^2}{r}$ dla chwilowej prędkości $v = 10\ \text{m/s}$. Ponieważ samochód hamuje, wektor przyspieszenia stycznego $\vec{a}_{\text{s}}$ jest skierowany przeciwnie do wektora prędkości $\vec{v}$! Złóż $a_{\text{d}}$ i $|a_{\text{s}}|$ z twierdzenia Pitagorasa.'
idea: 'W ruchu niejednostajnym po okręgu składowa dośrodkowa $a_{\text{d}} = \frac{v^2}{r}$ i składowa styczna $a_{\text{s}}$ są prostopadłe; ich złożenie daje całkowite przyspieszenie $a$, które muszą zapewnić opony samochodu.'
parts:
  - label: 'a) Przyspieszenie dośrodkowe i przyspieszenie całkowite'
    task: 'a_{\text{d}} = \,?,\qquad a = \,?'
    steps:
      - text: 'Obliczamy chwilowe przyspieszenie dośrodkowe dla $v = 10\ \text{m/s}$ i $r = 25\ \text{m}$:'
        eq: '\begin{gathered} a_{\text{d}} = \frac{v^2}{r} = \frac{(10\ \text{m/s})^2}{25\ \text{m}} \\ = \frac{100\ \text{m}^2/\text{s}^2}{25\ \text{m}} = 4{,}0\ \text{m/s}^2 \end{gathered}'
        op: 'Składamy prostopadłe składowe $a_{\text{d}} = 4{,}0\ \text{m/s}^2$ i $|a_{\text{s}}| = 3{,}0\ \text{m/s}^2$ z twierdzenia Pitagorasa'
        why: 'Wektor $\vec{a}_{\text{d}}$ leży wzdłuż promienia, a $\vec{a}_{\text{s}}$ wzdłuż stycznej, więc tworzą kąt $90^\circ$ (trójka pitagorejska $3\text{–}4\text{–}5$).'
      - eq: '\begin{gathered} a = \sqrt{a_{\text{d}}^2 + a_{\text{s}}^2} \\ = \sqrt{(4{,}0\ \text{m/s}^2)^2 + (3{,}0\ \text{m/s}^2)^2} \\ = \sqrt{16 + 9}\ \text{m/s}^2 = \sqrt{25}\ \text{m/s}^2 \end{gathered}'
        op: 'Obliczamy pierwiastek $\sqrt{25} = 5{,}0$'
    final: 'a_{\text{d}} = 4{,}0\ \text{m/s}^2, \qquad a = 5{,}0\ \text{m/s}^2'
  - label: 'b) Kąt odchylenia wektora przyspieszenia od promienia'
    task: '\beta = \,?'
    steps:
      - text: 'Obliczamy tangens kąta ostrego $\beta$ między wektorem $\vec{a}$ a promieniem skierowanym do środka ronda:'
        eq: '\begin{gathered} \tan\beta = \frac{|a_{\text{s}}|}{a_{\text{d}}} \\ = \frac{3{,}0\ \text{m/s}^2}{4{,}0\ \text{m/s}^2} = 0{,}75 \end{gathered}'
        op: 'Odczytujemy kąt $\beta$ z tablic lub kalkulatora i ustalamy zwrot odchylenia'
        why: 'Samochód hamuje, więc składowa styczna $\vec{a}_{\text{s}}$ ma zwrot przeciwny do wektora prędkości $\vec{v}$ – w rezultacie suma $\vec{a} = \vec{a}_{\text{d}} + \vec{a}_{\text{s}}$ jest skierowana ku wnętrzu ronda, ale odchylona o $\beta$ do tyłu.'
    final: '\begin{gathered} \beta \approx 36{,}9^\circ \\ (\text{od promienia do tyłu względem kierunku jazdy}) \end{gathered}'
result: 'Ten wynik wyjaśnia kluczową zasadę bezpiecznej jazdy: na płaskim rondzie opony muszą wytworzyć siłę tarcia zapewniającą całe przyspieszenie $a = \sqrt{a_{\text{d}}^2 + a_{\text{s}}^2} = 5{,}0\ \text{m/s}^2$, a nie samo $a_{\text{d}} = 4{,}0\ \text{m/s}^2$. Dlatego gwałtowne hamowanie w środku zakrętu zwiększa ryzyko poślizgu – prędkość bezpieczniej wytracać jeszcze przed wejściem w łuk.'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – ruch jednostajny i niejednostajny po okręgu'
questions:
  - question: 'Na obracającej się ze stałą prędkością kątową płycie leżą dwie monety: moneta A w odległości $r_A = 4\ \text{cm}$ od środka i moneta B w odległości $r_B = 12\ \text{cm}$ od środka (nie ślizgają się). Jak mają się do siebie ich prędkości kątowe ($\omega$), prędkości liniowe ($v$) i przyspieszenia dośrodkowe ($a_{\text{d}}$)?'
    options:
      - text: '$\omega_B = 3\omega_A$, $v_B = 3 v_A$, $a_{\text{d}B} = 9 a_{\text{d}A}$.'
        feedback: 'Wszystkie punkty sztywnej płyty wykonują pełny obrót w tym samym czasie $T$, więc mają jednakową prędkość kątową $\omega_B = \omega_A$.'
      - text: '$\omega_B = \omega_A$, $v_B = v_A$, $a_{\text{d}B} = \frac{1}{3} a_{\text{d}A}$.'
        feedback: 'Moneta B pokonuje trzy razy dłuższy okrąg w tym samym czasie, więc jej prędkość liniowa nie jest równa $v_A$, lecz $3 v_A$.'
      - text: '$\omega_B = \omega_A$, $v_B = 3 v_A$, $a_{\text{d}B} = 9 a_{\text{d}A}$.'
        feedback: 'Sprawdź wzór $a_{\text{d}} = \omega^2 r$: przy tym samym $\omega$ promień $r$ stoi w pierwszej potędze! (Można też sprawdzić przez $\frac{v^2}{r}$: $\frac{(3 v_A)^2}{3 r_A} = \frac{9}{3} \frac{v_A^2}{r_A} = 3 a_{\text{d}A}$.)'
      - text: '$\omega_B = \omega_A$, $v_B = 3 v_A$, $a_{\text{d}B} = 3 a_{\text{d}A}$.'
        correct: true
    explanation: 'Obie monety mają tę samą prędkość kątową $\omega_B = \omega_A$. Ponieważ $r_B = 3 r_A$, ze wzoru $v = \omega r$ wynika $v_B = 3 v_A$, a ze wzoru $a_{\text{d}} = \omega^2 r$ wynika $a_{\text{d}B} = 3 a_{\text{d}A}$.'
  - question: 'Dlaczego w ruchu jednostajnym po okręgu ciało ma niezerowe przyspieszenie, mimo że jego prędkościomierz pokazuje przez cały czas tę samą wartość $v$?'
    options:
      - text: 'Ponieważ podczas ruchu po okręgu rośnie masa bezwładna ciała.'
        feedback: 'Masa ciała w mechanice klasycznej jest stała i nie zależy od zakrzywienia toru.'
      - text: 'Ponieważ prędkość jest wektorem i stale zmienia się jej kierunek, co oznacza niezerową zmianę wektora prędkości $\Delta\vec{v} \neq \vec{0}$.'
        correct: true
      - text: 'Ponieważ w ruchu po okręgu na ciało musi działać niezerowe przyspieszenie styczne.'
        feedback: 'W ruchu jednostajnym wartość prędkości się nie zmienia, więc przyspieszenie styczne wynosi dokładnie zero ($a_{\text{s}} = 0$).'
      - text: 'Ponieważ w każdym ruchu krzywoliniowym przyspieszenie jest równe przyspieszeniu ziemskiemu $g$.'
        feedback: 'Przyspieszenie dośrodkowe wynosi $a_{\text{d}} = \frac{v^2}{r}$ i może być dowolnie mniejsze albo większe od $g$.'
    explanation: 'Przyspieszenie $\vec{a} = \frac{\Delta\vec{v}}{\Delta t}$ opisuje zmianę wektora prędkości. Nawet przy stałej długości wektora $\vec{v}$ ciągła zmiana jego kierunku powoduje $\Delta\vec{v} \neq \vec{0}$ skierowane ku środkowi okręgu.'
  - question: 'Ciężarek ślizga się po gładkim, poziomym stole (bez tarcia), wirując na lince przywiązanej do kołka w środku stołu. W pewnej chwili linka pęka. Po jakim torze (widzianym z góry) będzie poruszał się ciężarek tuż po pęknięciu linki?'
    options:
      - text: 'Po linii prostej stycznej do okręgu w punkcie, w którym pękła linka, ze stałą prędkością.'
        correct: true
      - text: 'Po linii prostej wzdłuż przedłużenia promienia dokładnie od środka na zewnątrz.'
        feedback: 'W układzie inercjalnym żadna siła nie wypycha ciężarka na zewnątrz wzdłuż promienia! W chwili pęknięcia wektor prędkości był styczny do okręgu.'
      - text: 'Po spirali stopniowo oddalającej się od kołka.'
        feedback: 'Do zakrzywiania toru (nawet po spirali) potrzebna jest niezerowa siła poprzeczna, a po pęknięciu linki na ciężarek nie działa w poziomie żadna siła.'
      - text: 'Natychmiast zatrzyma się w miejscu, ponieważ zniknęła siła napędzająca ruch.'
        feedback: 'Zgodnie z I zasadą dynamiki przy braku siły wypadkowej ciało zachowuje dotychczasowy wektor prędkości, a nie zatrzymuje się.'
    explanation: 'Po pęknięciu linki wypadkowa sił poziomych działających na ciężarek wynosi zero. Na mocy I zasady dynamiki ciężarek porusza się dalej ruchem jednostajnym prostoliniowym w kierunku wektora prędkości z chwili pęknięcia, czyli po stycznej do okręgu.'
  - question: 'Dwa samochody mają identyczne opony (ten sam współczynnik tarcia statycznego $\mu_{\text{s}}$) i wjeżdżają na ten sam płaski, poziomy zakręt o promieniu $r$. Drugi samochód z bagażem ma dwa razy większą masę całkowitą niż pierwszy ($m_2 = 2 m_1$). Jak maksymalna bezpieczna prędkość drugiego samochodu ($v_{\max 2}$) ma się do maksymalnej bezpiecznej prędkości pierwszego ($v_{\max 1}$)?'
    options:
      - text: '$v_{\max 2} = \frac{1}{2} v_{\max 1}$, bo cięższe auto potrzebuje dwa razy większej siły dośrodkowej.'
        feedback: 'Większa masa podwaja potrzebną siłę dośrodkową, ale dokładnie tak samo podwaja nacisk na asfalt i maksymalną siłę tarcia statycznego $T_{\text{s},\max} = \mu_{\text{s}} m g$!'
      - text: '$v_{\max 2} = \sqrt{2}\,v_{\max 1}$, bo większy ciężar lepiej dociska opony do jezdni.'
        feedback: 'Większy nacisk zwiększa tarcie dwukrotnie, ale dokładnie tyle samo razy rośnie bezwładność i potrzebna siła dośrodkowa $\frac{m v^2}{r}$ – oba czynniki $m$ się skracają.'
      - text: '$v_{\max 2} = v_{\max 1}$ – maksymalna bezpieczna prędkość na płaskim zakręcie nie zależy od masy.'
        correct: true
      - text: '$v_{\max 2} = \frac{1}{\sqrt{2}} v_{\max 1}$, bo pod pierwiastkiem w mianowniku stoi masa.'
        feedback: 'W warunku $\frac{m v^2}{r} \le \mu_{\text{s}} m g$ masa występuje po obu stronach w pierwszej potędze i całkowicie się redukuje.'
    explanation: 'Z warunku $\frac{m v^2}{r} \le \mu_{\text{s}} m g$ po skróceniu masy $m$ dostajemy $v_{\max} = \sqrt{\mu_{\text{s}} g r}$. W modelu idealnego tarcia statycznego graniczna prędkość zależy wyłącznie od $\mu_{\text{s}}$, $g$ i $r$.'
  - question: 'Które zdanie poprawnie opisuje składowe przyspieszenia w ruchu niejednostajnym po okręgu?'
    options:
      - text: 'Przyspieszenie styczne $a_{\text{s}}$ odpowiada za zakrzywianie toru, a przyspieszenie dośrodkowe $a_{\text{d}}$ za zmianę szybkości.'
        feedback: 'Odwrócono role obu składowych: tor zakrzywia składowa dośrodkowa (prostopadła do $\vec{v}$), a szybkość zmienia składowa styczna (równoległa do $\vec{v}$).'
      - text: 'Wartość przyspieszenia całkowitego jest zawsze równa sumie algebraicznej $a = a_{\text{d}} + a_{\text{s}}$.'
        feedback: 'Wektory $\vec{a}_{\text{d}}$ i $\vec{a}_{\text{s}}$ są do siebie prostopadłe, więc ich sumę wektorową obliczamy z twierdzenia Pitagorasa, a nie przez zwykłe dodawanie liczb.'
      - text: 'Podczas hamowania na zakręcie wektor przyspieszenia całkowitego wskazuje dokładnie kierunek styczny do okręgu.'
        feedback: 'Dopóki samochód jedzie po okręgu z niezerową szybkością $v > 0$, zachodzi $a_{\text{d}} = \frac{v^2}{r} > 0$, więc wektor $\vec{a}$ ma niezerową składową skierowaną do środka okręgu.'
      - text: 'Składowa dośrodkowa $a_{\text{d}} = \frac{v^2}{r}$ zmienia kierunek prędkości, składowa styczna $a_{\text{s}}$ (przy równomiernej zmianie szybkości $a_{\text{s}} = \frac{\Delta v}{\Delta t}$) zmienia wartość prędkości, a wartość przyspieszenia całkowitego wynosi $a = \sqrt{a_{\text{d}}^2 + a_{\text{s}}^2}$.'
        correct: true
    explanation: 'W ruchu niejednostajnym po okręgu $\vec{a} = \vec{a}_{\text{d}} + \vec{a}_{\text{s}}$ ($\vec{a}_{\text{d}} \perp \vec{a}_{\text{s}}$). Składowa dośrodkowa zawsze zagina tor ku środkowi okręgu, składowa styczna zwiększa lub zmniejsza wartość prędkości, a długość wektora wypadkowego daje twierdzenie Pitagorasa.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Opis kątowy ruchu po okręgu:** przemieszczenie kątowe mierzymy w radianach ($\Delta\varphi = \frac{\Delta s}{r}$, pełny obrót to $2\pi\ \text{rad}$), a prędkość kątowa wynosi $\omega = \frac{\Delta\varphi}{\Delta t} = \frac{2\pi}{T} = 2\pi f$. Prędkość liniowa i przyspieszenie dośrodkowe wiążą się z nią wzorami $v = \omega r$ oraz $a_{\text{d}} = \frac{v^2}{r} = \omega^2 r$.
  - **Siła dośrodkowa to ROLA siły wypadkowej:** $F_{\text{d}} = \frac{m v^2}{r} = m \omega^2 r$. Na płaskim zakręcie rolę tę pełni tarcie statyczne ($v_{\max} = \sqrt{\mu_{\text{s}} g r}$ – niezależnie od masy!), a na szczycie pionowej pętli suma ciężaru i reakcji szyn ($N + m g = \frac{m v^2}{r}$, stąd $v_{\min} = \sqrt{g r}$).
  - **Brak siły odśrodkowej w układzie inercjalnym:** po zniknięciu siły dośrodkowej ciało leci po **stycznej** ruchem jednostajnym prostoliniowym (I zasada dynamiki), a nie wzdłuż promienia na zewnątrz.
  - **Ruch niejednostajny po okręgu:** przyspieszenie całkowite rozkłada się na prostopadłe składowe – dośrodkową $a_{\text{d}} = \frac{v^2}{r}$ (zmiana kierunku $\vec{v}$) i styczną $a_{\text{s}}$ (zmiana wartości $v$; przy równomiernej zmianie szybkości $a_{\text{s}} = \frac{\Delta v}{\Delta t}$), dając wartość przyspieszenia całkowitego $a = \sqrt{a_{\text{d}}^2 + a_{\text{s}}^2}$ oraz $\tan\beta = \frac{|a_{\text{s}}|}{a_{\text{d}}}$.
```
