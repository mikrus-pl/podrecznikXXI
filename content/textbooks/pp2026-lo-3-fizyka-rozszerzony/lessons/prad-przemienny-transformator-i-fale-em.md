---
title: 'Prąd przemienny, wartości skuteczne, transformator i powstanie fal elektromagnetycznych'
requirements: ["IX.10", "IX.12", "IX.13", "IX.14"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz zasadę działania prądnicy prądu przemiennego i odczytasz amplitudę, wartość skuteczną, częstotliwość oraz okres z wykresu lub równania sinusoidalnego,
  - uzasadnisz fizyczny sens wartości skutecznych napięcia i natężenia przez równoważność mocy cieplnej na oporniku oraz bezbłędnie przeliczysz je na wartości maksymalne,
  - wykonasz obliczenia dla modelu idealnego i rzeczywistego transformatora oraz wykażesz ilościowo, dlaczego przesył energii na wysokim napięciu drastycznie obniża straty cieplne,
  - opiszesz jakościowo mechanizm powstawania i rozchodzenia się fal elektromagnetycznych w próżni na podstawie wzajemnego sprzężenia zmiennych pól elektrycznego i magnetycznego.
keywords:
  - prądnica prądu przemiennego
  - napięcie sinusoidalne
  - wartość skuteczna napięcia i natężenia
  - średnia moc prądu przemiennego
  - transformator idealny
  - przekładnia transformatora
  - linie wysokiego napięcia
  - fale elektromagnetyczne i synteza Maxwella
---

## Dlaczego w domowym gniazdku 230 V napięcie sto razy na sekundę sięga aż 325 V?

Pod koniec XIX wieku rozegrała się słynna „wojna prądów” między Thomasem Edisonem, zwolennikiem prądu stałego (DC), a Nikolą Teslą i George'em Westinghouse'em, twórcami systemu prądu przemiennego (AC). Prąd stały wydaje się na pierwszy rzut oka prostszy – zasila przecież każdy smartfon, laptop i akumulator w samochodzie. Dlaczego więc w naszych gniazdkach płynie prąd przemienny o częstotliwości $50\ \text{Hz}$, który sto razy w ciągu sekundy zatrzymuje się i zawraca, a mimo że na tabliczce znamionowej widnieje $230\ \text{V}$, to w szczycie napięcie osiąga aż $325\ \text{V}$?

Odpowiedź kryje się w jednym urządzeniu, które bezbłędnie współpracuje wyłącznie z prądem zmiennym: w **transformatorze**. Z kolei odkrycie, że zmienne pole magnetyczne i zmienne pole elektryczne wzajemnie się napędzają, doprowadziło Jamesa Clerka Maxwella do przewidzenia istnienia **fal elektromagnetycznych** – a tym samym do zrozumienia natury światła, radia i łączności bezprzewodowej.

```recap
title: Zanim zaczniesz – odśwież indukcję, prądnicę i ruch harmoniczny
prompt: Jeśli któreś z wcześniejszych pojęć wymaga szybkiego przypomnienia, otwórz odpowiednią kartę.
tabs:
  - label: Prądnica i prąd przemienny (podstawy)
    text: 'Prądnica zamienia energię mechaniczną obrotu wirnika w energię elektryczną dzięki indukcji elektromagnetycznej. W Polsce napięcie sieciowe ma częstotliwość $50\ \text{Hz}$ (okres $0{,}02\ \text{s}$) i wartość skuteczną $230\ \text{V}$.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/pradnica-i-prad-przemienny
    linkLabel: Otwórz lekcję podstawową o prądnicy
  - label: Transformator i przesył (podstawy)
    text: 'Transformator podwyższa napięcie przy elektrowni, aby przesyłać energię przy małym natężeniu prądu i małych stratach cieplnych, a przed domami obniża je bezpiecznie do $230\ \text{V}$.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/transformator-i-przesyl-energii
    linkLabel: Otwórz lekcję podstawową o transformatorze
  - label: Strumień i prawo indukcji Faradaya
    text: 'Strumień pola magnetycznego przez płaską ramkę wynosi $\Phi = B S \cos\alpha$, a siła elektromotoryczna indukcji w zwojnicy o $N$ zwojach to $\mathcal{E}_{\text{ind}} = -N\frac{\Delta\Phi}{\Delta t}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/strumien-magnetyczny-indukcja-faradaya-i-regula-lenza
    linkLabel: Wróć do prawa indukcji Faradaya
  - label: Drgania sinusoidalne i częstość kołowa
    text: 'Wielkość zmieniająca się harmonicznie z okresem $T$ i częstotliwością $f = \frac{1}{T}$ opisuje funkcja $\sin(\omega t)$ lub $\cos(\omega t)$, gdzie częstość kołowa wynosi $\omega = \frac{2\pi}{T} = 2\pi f$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/sila-sprezystosci-i-rownania-ruchu-harmonicznego
    linkLabel: Wróć do równań ruchu harmonicznego
```

## Prądnica prądu przemiennego i przebieg sinusoidalny

Wyobraź sobie prostokątną ramkę o $N$ zwojach i polu powierzchni $S$, którą obracamy jednostajnie (z pomocą turbiny wodnej, parowej lub wiatrowej) w jednorodnym polu magnetycznym o indukcji $\vec{B}$ ze stałą prędkością kątową $\omega = 2\pi f = \frac{2\pi}{T}$. Jeśli w chwili $t = 0$ płaszczyzna ramki jest prostopadła do linii pola ($\alpha(0) = 0$), to w dowolnej chwili $t$ kąt między wektorem $\vec{B}$ a normalną do ramki wynosi $\alpha(t) = \omega t$. Strumień pola magnetycznego przez jeden zwój zmienia się więc zgodnie z funkcją cosinus:

$$
\Phi(t) = B S \cos(\omega t)
$$

Co się dzieje z szybkością zmian strumienia $-\frac{\Delta\Phi}{\Delta t}$? Gdy ramka stoi prostopadle do linii pola ($\alpha = 0^\circ$ lub $180^\circ$), strumień osiąga ekstremum ($\pm B S$), ale na ułamek sekundy niemal się nie zmienia – indukowana siła elektromotoryczna wynosi wtedy **zero**! Natomiast gdy ramka mija położenie równoległe do linii pola ($\alpha = 90^\circ$ lub $270^\circ$), strumień przechodzi przez zero, lecz jego zmiana w czasie jest **najszybsza** – tam właśnie indukuje się maksymalne napięcie!

Ścisła analiza pokazuje, że przy stałej prędkości kątowej $\omega$ indukowana siła elektromotoryczna (a przy zaniedbaniu oporu wewnętrznego prądnicy – napięcie na jej zaciskach $u(t)$) zmienia się dokładnie **sinusoidalnie**:

$$
u(t) = U_0 \sin(\omega t) = U_0 \sin(2\pi f t)
$$

gdzie amplituda (wartość maksymalna) napięcia wynosi $U_0 = N B S \omega$. Gdy do takiej prądnicy podłączymy czysty odbiornik oporowy o stałym oporze $R$ (na przykład grzałkę czajnika lub żarnik), natężenie prądu w każdej chwili wyznacza prawo Ohma $i(t) = \frac{u(t)}{R}$:

$$
i(t) = I_0 \sin(\omega t), \qquad I_0 = \frac{U_0}{R}
$$

W europejskiej sieci elektroenergetycznej częstotliwość napięcia wynosi $f = 50\ \text{Hz}$. Oznacza to, że pełny okres trwa:

$$
T = \frac{1}{f} = \frac{1}{50\ \text{Hz}} = 0{,}020\ \text{s} = 20\ \text{ms}
$$

a częstość kołowa wynosi $\omega = 2\pi f = 100\pi\ \text{rad/s} \approx 314\ \text{rad/s}$. Ponieważ w jednym okresie funkcja $\sin(\omega t)$ dwukrotnie zmienia znak (raz z dodatniego na ujemny, raz z ujemnego na dodatni), elektrony w przewodach drgają tam i z powrotem, zmieniając zwrot swojego ruchu aż **$100$ razy na sekundę**.

```recap
title: Narzędzie matematyczne – funkcja sinus, okres i częstość kołowa
prompt: Zanim przejdziesz do obliczeń wartości skutecznych i przykładów, sprawdź, jak odczytywać częstotliwość $f$ i okres $T$ z zapisu $\sin(\omega t)$.
tabs:
  - label: Związek ω, f oraz T
    text: 'We wzorze $u(t) = U_0 \sin(\omega t)$ liczba stojąca przed czasem $t$ (wyrażonym w sekundach) to częstość kołowa $\omega$ (w $\text{rad/s}$). Aby wyznaczyć częstotliwość $f$, dzielisz $\omega$ przez $2\pi$: $f = \frac{\omega}{2\pi}$, a okres obliczasz jako $T = \frac{1}{f} = \frac{2\pi}{\omega}$. Na przykład dla $\sin(100\pi t)$ mamy $\omega = 100\pi\ \text{rad/s}$, więc $f = 50\ \text{Hz}$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/sila-sprezystosci-i-rownania-ruchu-harmonicznego
    linkLabel: Wróć do częstości kołowej w ruchu harmonicznym
  - label: Wykres i okresowość sinusa
    text: 'Funkcja $\sin x$ przyjmuje wartości z przedziału $[-1,\ 1]$ i powtarza się co $2\pi$ radianów ($360^\circ$). Kwadrat sinusa $\sin^2 x$ przyjmuje wartości z przedziału $[0,\ 1]$ i jest symetryczny względem prostej $y = \frac{1}{2}$, co wynika z tożsamości $\sin^2 x = \frac{1 - \cos(2x)}{2}$.'
    link: /lekcja/pp2026-lo-3-matematyka-rozszerzony/wykresy-okresowosc-i-wzory-redukcyjne
    linkLabel: Otwórz lekcję o wykresach funkcji trygonometrycznych
```

## Wartości skuteczne – skąd 230 V, skoro szczyt to 325 V?

Spróbujmy opisać napięcie z gniazdka jedną liczbą, która powie nam, jak szybko zagotuje ono wodę w czajniku. Zwykła średnia arytmetyczna napięcia $u(t)$ w całym okresie jest całkowicie bezużyteczna – połówka dodatnia znosi się dokładnie z połówką ujemną, dając $0\ \text{V}$. A przecież woda w czajniku wrze!

Dlaczego? Ponieważ elektrony zderzają się z jonami sieci krystalicznej grzałki i wydzielają ciepło **niezależnie od tego, czy w danej chwili płyną w lewo, czy w prawo**. Chwilowa moc cieplna na oporniku $R$ zależy od **kwadratu** napięcia (lub kwadratu natężenia):

$$
P(t) = u(t)\cdot i(t) = \frac{u^2(t)}{R} = \frac{U_0^2}{R}\sin^2(\omega t) = I_0^2 R \sin^2(\omega t)
$$

Prześledź tę ideę na poniższym interaktywnym wykresie – przełącz widok z $u(t)$ na $u^2(t)$ i zobacz geometrycznie, dlaczego średnia moc wynosi dokładnie połowę mocy maksymalnej.

```scene
experiment: 'Porównaj napięcie i jego kwadrat w obu połowach okresu. Który wykres odpowiada mocy wydzielanej w grzałce?'
model: fizyka/pradnica-i-transformator
title: 'Skąd 230 V, skoro szczyt to 325 V?'
caption: 'Wykres pokazuje napięcie przemienne w gniazdku. Przełącz widok z $u$ na $u^2$. Dla grzałki o stałym oporze $R$ moc chwilowa wynosi $P = u^2/R$. Co dzieje się z mocą, gdy napięcie zmienia znak?'
height: 460
markers: false
params: { tryb: pradnica, kat: 720, poziomy: true }
controls:
  - { id: kwadrat, label: 'Pokaż u² zamiast u', type: toggle, value: false }
  - { id: poziomy, label: Poziomy na wykresie, type: toggle, value: true }
  - { id: kat, label: Kąt obrotu ramki, type: slider, min: 0, max: 720, step: 15, value: 720, unit: '°' }
steps:
  - title: Dwa poziomy na jednym wykresie
    text: 'Napięcie w gniazdku wędruje między $+325\text{ V}$ a $-325\text{ V}$. Żółta linia $230\text{ V}$ leży poniżej szczytów – przez część okresu napięcie jest od niej większe, przez resztę mniejsze.'
    state: { kat: 720, ruch: false, kwadrat: false, poziomy: true }
  - title: Zwykła średnia nic nie mówi
    text: 'Połówka dodatnia i ujemna mają ten sam kształt, więc średnia arytmetyczna napięcia w całym okresie wynosi $0\text{ V}$. Czajnik jednak grzeje – trzeba uśredniać coś innego.'
    state: { kat: 720, ruch: false, kwadrat: false, poziomy: true }
  - title: 'Moc zależy od u²'
    text: 'Moc chwilowa grzałki to $P(t) = \frac{u(t)^2}{R}$. Kwadrat jest dodatni także wtedy, gdy napięcie jest ujemne, więc wykres $u^2$ leży cały nad osią i ma dwa garby na każdy okres napięcia.'
    state: { kat: 720, ruch: false, kwadrat: true, poziomy: false }
  - title: Średnia leży w połowie
    text: 'Wykres $u^2$ faluje symetrycznie między $0$ a $U_{\max}^2$: garby nad żółtą linią dokładnie wypełniają doliny pod nią. Średnia wynosi więc $\frac{1}{2} U_{\max}^2$. Napięcie stałe o tej samej mocy grzania musi spełniać $U_{\text{sk}}^2 = \frac{1}{2} U_{\max}^2$.'
    focus: poziom-sk
    state: { kat: 720, ruch: false, kwadrat: true, poziomy: true }
  - title: Z powrotem do woltów
    text: 'Po spierwiastkowaniu: $U_{\text{sk}} = \frac{U_{\max}}{\sqrt{2}} \approx \frac{325\text{ V}}{1{,}414} \approx 230\text{ V}$. To właśnie żółta linia na wykresie napięcia i liczba z tabliczki czajnika.'
    state: { kat: 720, ruch: false, kwadrat: false, poziomy: true }
parts:
  - id: wykres
    name: Wykres
    text: 'Napięcie chwilowe $u(t)$ albo – po przełączeniu – jego kwadrat, od którego zależy moc grzania.'
  - id: poziom-sk
    name: Napięcie skuteczne
    text: 'Poziom $U_{\text{sk}} = \frac{U_{\max}}{\sqrt{2}}$: takie napięcie stałe grzałoby ten sam opornik z tą samą średnią mocą.'
```

Ponieważ średnia wartość funkcji $\sin^2(\omega t)$ w ciągu pełnego okresu jest równa dokładnie $\frac{1}{2}$, średnia moc cieplna wydzielana na oporniku $R$ wynosi dokładnie połowę mocy maksymalnej $P_{\max} = U_0 I_0$:

$$
P_{\text{śr}} = \frac{1}{2}\,U_0 I_0 = \frac{U_0}{\sqrt{2}}\cdot\frac{I_0}{\sqrt{2}} = \frac{U_0^2}{2 R} = \frac{1}{2} I_0^2 R
$$

Porównując ten wzór ze wzorem na moc prądu stałego ($P = U_{\text{stałe}} I_{\text{stałe}} = \frac{U_{\text{stałe}}^2}{R} = I_{\text{stałe}}^2 R$), otrzymujemy naturalną i niezwykle wygodną definicję wartości skutecznych.

```callout
kind: definicja
title: Wartości skuteczne napięcia i natężenia prądu przemiennego sinusoidalnego
text: |
  **Wartość skuteczna** prądu (lub napięcia) przemiennego to taka wartość prądu **stałego** (lub napięcia stałego), przy której w danym oporniku w tym samym czasie wydziela się dokładnie tyle samo ciepła, ile podczas przepływu prądu przemiennego.

  Dla przebiegu sinusoidalnego o amplitudach $U_0$ i $I_0$:

  $$
  U_{\text{sk}} = \frac{U_0}{\sqrt{2}} \approx 0{,}707\,U_0, \qquad I_{\text{sk}} = \frac{I_0}{\sqrt{2}} \approx 0{,}707\,I_0
  $$

  Dzięki wartościom skutecznym wszystkie wzory na średnią moc na odbiorniku czysto oporowym (rezystancyjnym, w którym napięcie i natężenie prądu są zgodne w fazie) zachowują dokładnie tę samą postać co dla prądu stałego:

  $$
  P_{\text{śr}} = U_{\text{sk}} I_{\text{sk}} = I_{\text{sk}}^2 R = \frac{U_{\text{sk}}^2}{R} = \frac{1}{2}\,P_{\max}
  $$
```

```callout
kind: uwaga
title: 'Pułapka maturalna: amplituda U₀ kontra wartość skuteczna we wzorach na moc'
text: |
  - Wszystkie zwykłe mierniki prądu przemiennego (multimetry w trybie AC) oraz dane znamionowe urządzeń (np. `230 V / 2000 W`) podają **wartości skuteczne** ($U_{\text{sk}}$, $I_{\text{sk}}$).
  - Natomiast w zapisie równania czasowego $u(t) = 325\sin(100\pi t)\ \text{V}$ albo na oscyloskopie odczytujesz **wartość maksymalną (amplitudę)** $U_0 = 325\ \text{V}$!
  - Jeśli do wzoru $P_{\text{śr}} = \frac{U^2}{R}$ omyłkowo wstawisz amplitudę $U_0$ zamiast $U_{\text{sk}}$, zawyżysz średnią moc dokładnie **dwa razy** (obliczysz moc szczytową $P_{\max}$ zamiast średniej $P_{\text{śr}}$)!
```

```recap
title: Narzędzie fizyczne i matematyczne – moc prądu oraz pierwiastek z 2
prompt: Jeśli potrzebujesz odświeżyć wzory na moc elektryczną lub działania na pierwiastkach, rozwiń kartę.
tabs:
  - label: 'Moc elektryczna i ciepło Joule''a-Lenza'
    text: 'Dla odbiornika czysto oporowego o oporze $R$ (spełniającego prawo Ohma $U = I R$) moc wydzielana w postaci ciepła może być zapisana na trzy równoważne sposoby: $P = U I = I^2 R = \frac{U^2}{R}$, a ciepło w czasie $t$ wynosi $Q = P t$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sem-opor-wewnetrzny-i-moc-obwodu
    linkLabel: 'Wróć do mocy i ciepła Joule''a-Lenza'
  - label: Działania z pierwiastkiem √2
    text: 'Pamiętaj o tożsamościach: $(\sqrt{2})^2 = 2$, $\frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} \approx 0{,}7071$ oraz $\sqrt{2} \approx 1{,}4142$. Stąd $U_0 = U_{\text{sk}}\sqrt{2} \approx 230\ \text{V} \cdot 1{,}4142 \approx 325\ \text{V}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
```

## Transformator i przesył energii na wysokim napięciu

**Transformator** to urządzenie zmieniające wartość napięcia (i natężenia) prądu przemiennego bez żadnych części ruchomych. Składa się z zamkniętego rdzenia wykonanego z miękkiego ferromagnetyka (złożonego ze sklejonych, odizolowanych od siebie blach stalowych, co ogranicza szkodliwe prądy wirowe w rdzeniu) oraz dwóch odizolowanych od siebie uzwojeń:
- **uzwojenia pierwotnego** o liczbie zwojów $N_1$, podłączonego do źródła napięcia przemiennego $U_1$,
- **uzwojenia wtórnego** o liczbie zwojów $N_2$, podłączonego do odbiornika o napięciu $U_2$.

Jak działa transformator? Zmienny prąd płynący w uzwojeniu pierwotnym wytwarza zmienny strumień magnetyczny $\Phi(t)$, który dzięki wysokiej przenikalności rdzenia ferromagnetycznego przepływa niemal w całości przez wszystkie zwoje uzwojenia pierwotnego i wtórnego. Zjawisko to nazywamy **indukcją wzajemną**.

Dlaczego transformator **nie działa na stały prąd (DC)**? Gdy do uzwojenia pierwotnego podłączysz baterię prądu stałego, po krótkiej chwili włączania prąd ustala się na stałej wartości. Strumień magnetyczny w rdzeniu staje się stały ($\Delta\Phi = 0$), więc w uzwojeniu wtórnym indukuje się dokładnie $U_2 = 0\ \text{V}$! (Co gorsza, brak siły elektromotorycznej samoindukcji w uzwojeniu pierwotnym o małym oporze drutu może doprowadzić do ogromnego prądu i spalenia uzwojenia.)

### Model transformatora idealnego

W **modelu idealnego transformatora** przyjmujemy trzy założenia: (1) cały strumień magnetyczny zamyka się w rdzeniu bez rozproszenia, (2) opór drutu obu uzwojeń jest pomijalnie mały, (3) straty energii w rdzeniu (prądy wirowe i przemagnesowanie) są równe zeru (sprawność $\eta = 100\%$).

Ponieważ ten sam zmienny strumień $\Phi(t)$ przenika każdy pojedynczy zwój obu uzwojeń, szybkość zmian strumienia $\frac{\Delta\Phi}{\Delta t}$ jest jednakowa w jednym zwoju uzwojenia pierwotnego i w jednym zwoju uzwojenia wtórnego:

$$
\left|\frac{\Delta\Phi}{\Delta t}\right| = \frac{U_1}{N_1} = \frac{U_2}{N_2} \implies \frac{U_2}{U_1} = \frac{N_2}{N_1}
$$

Stosunek liczby zwojów nazywamy przekładnią transformatora. Jeśli $N_2 > N_1$, mamy transformator **podwyższający napięcie** ($U_2 > U_1$); jeśli $N_2 < N_1$ – **obniżający napięcie** ($U_2 < U_1$).

Skoro w transformatorze idealnym nie ma strat energii, średnia moc pobierana ze źródła musi być równa średniej mocy oddawanej odbiornikowi ($P_1 = P_2$, czyli $U_1 I_1 = U_2 I_2$, gdzie $U$ i $I$ oznaczają wartości skuteczne dla obciążenia oporowego):

$$
U_1 I_1 = U_2 I_2 \implies \frac{I_1}{I_2} = \frac{U_2}{U_1} = \frac{N_2}{N_1}
$$

Transformator nie tworzy energii – jeśli podwyższa napięcie $10$ razy, to **zmniejsza natężenie prądu $10$ razy**! W **rzeczywistym transformatorze** część energii zamienia się w ciepło w uzwojeniach i rdzeniu, dlatego moc oddawana odbiornikowi $P_2$ jest nieco mniejsza od mocy pobieranej $P_1$ (dla nowoczesnych transformatorów energetycznych sprawność sięga $95\%\text{–}99\%$). Przy obciążeniu oporowym (bez przesunięcia fazowego między napięciem a natężeniem) opisuje ją **sprawność transformatora** $\eta$:

$$
\eta = \frac{P_2}{P_1} = \frac{U_2 I_2}{U_1 I_1}
$$

### Dlaczego linie przesyłowe pracują pod napięciem 110–400 kV?

Wyobraź sobie elektrownię wysyłającą ustaloną moc $P$ do miasta oddalonego o kilkadziesiąt kilometrów przewodami o łącznym oporze $R_{\text{linii}}$. Aby przesłać moc $P$ pod napięciem skutecznym $U$, w linii musi płynąć prąd o natężeniu:

$$
I = \frac{P}{U}
$$

Prąd płynący przez przewody ogrzewa je z mocą strat cieplnych (prawo Joule'a-Lenza):

$$
P_{\text{str}} = I^2 R_{\text{linii}} = \left(\frac{P}{U}\right)^2 R_{\text{linii}} = \frac{P^2 R_{\text{linii}}}{U^2}
$$

Zwróć uwagę na potęgę w mianowniku: straty mocy są **odwrotnie proporcjonalne do kwadratu napięcia przesyłu** ($P_{\text{str}} \propto \frac{1}{U^2}$)! Zwiększenie napięcia przesyłu $10$ razy zmniejsza natężenie prądu $10$ razy, a straty cieplne w kablach aż **$10^2 = 100$ razy**! Przetestuj tę zależność na interaktywnym modelu.

```scene
experiment: 'Prześlij tę samą moc przy większym napięciu. Jak zmiana prądu wpłynie na straty $I^2R$?'
model: fizyka/pradnica-i-transformator
title: 'Ta sama moc, różne napięcie przesyłu'
caption: 'Elektrownia wysyła do miasta stale $1\text{ MW}$ linią o oporze $2\ \Omega$. Wybierz napięcie przesyłu i zobacz, jaki prąd musi płynąć i ile mocy zamienia się w ciepło w przewodach. Rysunek jest schematem.'
height: 440
markers: false
params: { tryb: linia, moc: 1, opor: 2, baza: 2 }
controls:
  - id: napiecie
    label: Napięcie przesyłu
    type: choice
    value: 2
    options: [{ value: 2, label: 2 kV }, { value: 20, label: 20 kV }, { value: 200, label: 200 kV }, { value: 400, label: 400 kV }]
steps:
  - title: 'Wariant A: 2 kV'
    text: 'Żeby przy napięciu $2\text{ kV}$ przesłać $1\text{ MW}$, w linii musi płynąć prąd $I = \frac{P}{U} = 500\text{ A}$. Gruba zielona strzałka to ten prąd.'
    focus: linia
    state: { napiecie: 2 }
  - title: Połowa mocy grzeje druty
    text: 'Elektrony zderzają się z atomami metalu i oddają im energię. Moc tych strat to $I^2 R = (500\text{ A})^2 \cdot 2\ \Omega = 500\text{ kW}$ – połowa tego, co wysłała elektrownia. Pomarańczowa część paska nie dociera do miasta.'
    state: { napiecie: 2 }
  - title: 'Wariant B: 200 kV'
    text: 'Napięcie jest $100$ razy wyższe, więc tę samą moc przenosi prąd $100$ razy mniejszy: $5\text{ A}$. Straty zależą od **kwadratu** prądu: $(5\text{ A})^2 \cdot 2\ \Omega = 50\text{ W}$, czyli $10\,000$ razy mniej.'
    state: { napiecie: 200 }
  - title: Sprawdź regułę
    text: 'Ustaw $20\text{ kV}$. Napięcie jest $10$ razy wyższe niż w wariancie A. Zanim spojrzysz na liczby, przewidź: ile razy zmalał prąd i ile razy zmalały straty?'
    state: { napiecie: 20 }
  - title: Twoja kolej
    text: 'Wybierz $400\text{ kV}$ – tyle mają główne linie w Polsce. Policz prąd i straty w zeszycie, a potem porównaj z modelem.'
    state: { napiecie: 400 }
parts:
  - id: elektrownia
    name: Elektrownia
    text: 'Wysyła stałą moc $P = U \cdot I$. Im wyższe napięcie przesyłu, tym mniejszy prąd wystarcza.'
  - id: linia
    name: Linia przesyłowa
    text: 'Przewody o oporze $R$. Płynący prąd ogrzewa je z mocą $I^2 R$.'
  - id: miasto
    name: Odbiorcy
    text: 'Do miasta dociera moc pomniejszona o straty w linii.'
  - id: straty
    name: Bilans mocy
    text: 'Zielona część paska to moc, która dociera do miasta, pomarańczowa – ciepło oddane przez przewody do otoczenia.'
```

**Sprawdź na modelu.** Porównaj dwa napięcia przesyłu przy tej samej mocy. Ile razy zmalał prąd, a ile razy zmalały straty mocy?

To właśnie dlatego system prądu przemiennego wygrał historyczną „wojnę prądów”: przy elektrowni transformator podwyższa napięcie do $110\ \text{kV}$, $220\ \text{kV}$ lub $400\ \text{kV}$ (minimalizując straty w kablach i pozwalając stosować lżejsze, cieńsze przewody), a w stacjach transformatorowych przy osiedlach kolejne transformatory obniżają napięcie do bezpiecznego poziomu $230\ \text{V}$.

## Powstanie fal elektromagnetycznych – synteza Maxwella

Na koniec spójrzmy na jedno z najgłębszych odkryć w historii fizyki, które spina w całość wszystkie trzy rozdziały klasy III – elektrostatykę, prąd i magnetyzm.

Michael Faraday odkrył, że **zmienne w czasie pole magnetyczne $\vec{B}(t)$ wytwarza wirowe pole elektryczne $\vec{E}$** – i to nie tylko wewnątrz miedzianego drutu, lecz w samej przestrzeni (drut służy jedynie jako detektor, w którym to pole pcha elektrony!). W latach 60. XIX wieku szkocki fizyk James Clerk Maxwell zadał odważne pytanie o symetrię przyrody: skoro zmienne pole magnetyczne wzbudza pole elektryczne, to czy **zmienne w czasie pole elektryczne $\vec{E}(t)$** (na przykład między okładkami ładowanego kondensatora, gdzie nie płyną żadne elektrony!) również wzbudza **wirowe pole magnetyczne $\vec{B}$**?

Maxwell zapisał kompletny układ czterech równań elektromagnetyzmu z tym brakującym członem (tzw. prądem przesunięcia) i zobaczył niezwykły wniosek:
1. Jeżeli ładunek elektryczny porusza się z **przyspieszeniem** (na przykład elektrony drgają tam i z powrotem w antenie nadawczej), wytwarza wokół siebie zmienne w czasie pole elektryczne $\vec{E}(t)$.
2. Zmienne pole elektryczne wzbudza wokół siebie zmienne, wirowe pole magnetyczne $\vec{B}(t)$.
3. To zmienne pole magnetyczne wzbudza z kolei kolejne zmienne pole elektryczne $\vec{E}(t)$ nieco dalej od anteny – i proces ten **sam się podtrzymuje**, odrywając się od źródła i biegnąc w przestrzeń jako **fala elektromagnetyczna**!

Gdy Maxwell wyliczył ze swoich równań prędkość rozchodzenia się tej fali w próżni z dwóch czysto laboratoryjnych stałych elektrycznej i magnetycznej ($\varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \text{F/m}$ i $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$), otrzymał liczbę:

$$
c = \frac{1}{\sqrt{\varepsilon_0 \mu_0}} \approx 3{,}00 \cdot 10^8\ \text{m/s}
$$

Otrzymana prędkość fali elektromagnetycznej okazała się równa zmierzonej doświadczalnie prędkości światła! W jednej chwili stało się jasne, że **światło jest falą elektromagnetyczną** – takim samym sprzężonym drganiem pól $\vec{E}$ i $\vec{B}$ jak fale radiowe, mikrofale, podczerwień, ultrafiolet, promieniowanie rentgenowskie i promieniowanie gamma, różniącym się od nich wyłącznie częstotliwością $f$ oraz długością fali $\lambda$ powiązanymi fundamentalnym równaniem falowym:

$$
c = \lambda \cdot f \iff \lambda = \frac{c}{f}
$$

Przykładowo stacja radiowa UKF nadająca na częstotliwości $f = 100\ \text{MHz} = 1{,}00 \cdot 10^8\ \text{Hz}$ wysyła w przestrzeń falę elektromagnetyczną o długości $\lambda = \frac{3{,}00 \cdot 10^8\ \text{m/s}}{1{,}00 \cdot 10^8\ \text{Hz}} = 3{,}00\ \text{m}$, podczas gdy światło zielone ($f \approx 5{,}5 \cdot 10^{14}\ \text{Hz}$) ma długość fali zaledwie $\lambda \approx 545\ \text{nm}$. W 1887 roku Heinrich Hertz wytworzył i odebrał fale radiowe w laboratorium, potwierdzając teorię Maxwella doświadczalnie.

```callout
kind: zapamietaj
title: Kluczowe cechy fali elektromagnetycznej
text: |
  - **Źródło:** przyspieszane (najczęściej drgające) ładunki elektryczne (np. prąd zmienny w antenie lub przejścia elektronów w atomach).
  - **Mechanizm rozchodzenia się:** wzajemne sprzężenie zmiennych pól $\vec{E}$ i $\vec{B}$ – nie wymaga żadnego ośrodka materialnego, więc fala rozchodzi się także w **próżni** z prędkością $c \approx 3{,}00 \cdot 10^8\ \text{m/s}$.
  - **Charakter poprzeczny:** w fali płaskiej w próżni wektory $\vec{E}$ i $\vec{B}$ są wzajemnie prostopadłe ($\vec{E} \perp \vec{B}$), drgają w zgodnej fazie i oba są prostopadłe do kierunku rozchodzenia się fali $\vec{v}$.
```

## Przykłady rozwiązane krok po kroku

Prześledź trzy typowe przykłady obliczeniowe: odczyt parametrów przebiegu sinusoidalnego, pracę transformatora idealnego i rzeczywistego oraz bilans strat w linii przesyłowej.

```derivation
prediction:
  question: 'Średnie napięcie sinusoidalne za cały okres jest zerowe. Jak wyznaczyć napięcie stałe dające tyle samo ciepła?'
  choices:
    - label: 'Uśrednić $u^2$, potem spierwiastkować'
      spoken: 'Uśrednić kwadrat napięcia, potem spierwiastkować'
      correct: true
      feedback: 'W grzałce $P=u^2/R$. Obie połówki okresu grzeją. Średnia z $\sin^2$ wynosi $1/2$, więc $U_{\rm sk}=U_0/\sqrt{2}$.'
    - label: 'Uśrednić $\lvert u\rvert$'
      spoken: 'Uśrednić wartość bezwzględną napięcia'
      correct: false
      feedback: 'Wartość bezwzględna usuwa zmianę znaku, ale grzanie zależy od kwadratu napięcia. Zacznij od mocy chwilowej.'
  figure:
    model: fizyka/moc-sinusoidy
    alt: 'Chwilowe napięcie i moc grzałki w tym samym punkcie okresu.'
title: 'Przykład 1 – Odczyt wszystkich wielkości z równania napięcia sieciowego'
intro: 'Dane: do opornika grzejnego o stałym oporze $R = 50\ \Omega$ przyłożono napięcie przemienne opisane równaniem $u(t) = 325\sin(100\pi t)\ \text{V}$, gdzie czas $t$ wyrażono w sekundach. Wyznacz: a) amplitudę $U_0$, wartość skuteczną $U_{\text{sk}}$, częstotliwość $f$ i okres $T$, b) amplitudę natężenia $I_0$ oraz natężenie skuteczne $I_{\text{sk}}$, c) średnią moc cieplną $P_{\text{śr}}$ oraz maksymalną moc chwilową $P_{\max}$ wydzielaną na oporniku.'
idea: 'Porównujemy podane równanie ze wzorem ogólnym $u(t) = U_0 \sin(\omega t)$, aby odczytać $U_0$ i $\omega$, następnie przeliczamy wartości maksymalne na skuteczne (dzieląc przez $\sqrt{2}$), stosujemy prawo Ohma dla opornika i wyznaczamy moc średnią oraz maksymalną.'
parts:
  - label: 'a) Amplituda, wartość skuteczna, częstotliwość oraz okres napięcia'
    task: 'U_0 = \;?, \quad U_{\text{sk}} = \frac{U_0}{\sqrt{2}}, \quad f = \frac{\omega}{2\pi}, \quad T = \frac{1}{f}'
    steps:
      - text: 'Porównujemy dane równanie $u(t) = 325\sin(100\pi t)\ \text{V}$ z postacią ogólną $u(t) = U_0\sin(\omega t)$:'
        eq: 'U_0 = 325\ \text{V}, \qquad \omega = 100\pi\ \text{rad/s}'
        op: 'Obliczamy napięcie skuteczne $U_{\text{sk}} = \frac{U_0}{\sqrt{2}}$ oraz częstotliwość $f = \frac{\omega}{2\pi}$ i okres $T = \frac{1}{f}$'
        why: 'Dla przebiegu sinusoidalnego wartość skuteczna jest $\sqrt{2} \approx 1{,}4142$ razy mniejsza od amplitudy, a częstość kołowa spełnia $\omega = 2\pi f$.'
      - eq: '\begin{gathered} U_{\text{sk}} = \frac{325\ \text{V}}{\sqrt{2}} \approx \frac{325\ \text{V}}{1{,}4142} \approx 229{,}8\ \text{V} \\ f = \frac{100\pi\ \text{rad/s}}{2\pi} = 50\ \text{Hz} \\ T = \frac{1}{50\ \text{Hz}} = 0{,}020\ \text{s} \end{gathered}'
        op: 'Zaokrąglamy napięcie skuteczne do trzech cyfr znaczących (zgodnie z daną $325\ \text{V}$)'
        why: 'Wynik $230\ \text{V}$ i $50\ \text{Hz}$ odpowiada dokładnie standardowi europejskiej sieci domowej.'
    final: '\begin{gathered} U_0 = 325\ \text{V}, \quad U_{\text{sk}} \approx 230\ \text{V} \\ f = 50\ \text{Hz}, \quad T = 0{,}020\ \text{s} = 20\ \text{ms} \end{gathered}'
  - label: 'b) Amplituda i wartość skuteczna natężenia prądu'
    task: 'I_0 = \frac{U_0}{R}, \quad I_{\text{sk}} = \frac{I_0}{\sqrt{2}}'
    steps:
      - text: 'Dla odbiornika czysto oporowego ($R = 50\ \Omega$) prawo Ohma wiąże zarówno wartości maksymalne, jak i wartości skuteczne:'
        eq: 'I_0 = \frac{U_0}{R} = \frac{325\ \text{V}}{50\ \Omega} = 6{,}50\ \text{A}'
        op: 'Dzielimy $I_0$ przez $\sqrt{2}$, aby otrzymać natężenie skuteczne $I_{\text{sk}}$'
        why: 'Kontrola: dzieląc niezaokrąglone $U_{\text{sk}} = 229{,}8\ \text{V}$ przez $50\ \Omega$, otrzymujemy tę samą wartość $4{,}596\ \text{A}$.'
      - eq: '\begin{gathered} I_{\text{sk}} = \frac{6{,}50\ \text{A}}{\sqrt{2}} \\ \approx \frac{6{,}50\ \text{A}}{1{,}4142} \approx 4{,}596\ \text{A} \end{gathered}'
        op: 'Zaokrąglamy do trzech cyfr znaczących'
        why: 'Otrzymujemy szukane natężenie skuteczne.'
    final: 'I_0 = 6{,}50\ \text{A}, \quad I_{\text{sk}} \approx 4{,}60\ \text{A}'
  - label: 'c) Moc średnia i maksymalna moc chwilowa'
    task: 'P_{\text{śr}} = \frac{1}{2} U_0 I_0, \quad P_{\max} = U_0 I_0'
    steps:
      - text: 'Obliczamy maksymalną moc chwilową $P_{\max} = U_0 I_0$ (osiąganą w szczytach sinusoidy) oraz moc średnią $P_{\text{śr}} = \frac{1}{2} P_{\max} = U_{\text{sk}} I_{\text{sk}}$:'
        eq: '\begin{gathered} P_{\max} = U_0 \cdot I_0 = 325\ \text{V} \cdot 6{,}50\ \text{A} = 2112{,}5\ \text{W} \\ P_{\text{śr}} = \frac{1}{2} P_{\max} = \frac{2112{,}5\ \text{W}}{2} = 1056{,}25\ \text{W} \end{gathered}'
        op: 'Przeliczamy obie moce na kilowaty i zaokrąglamy do trzech cyfr znaczących'
        why: 'Sprawdzenie wzorem $P_{\text{śr}} = \frac{U_{\text{sk}}^2}{R}$: $\frac{(229{,}8\ \text{V})^2}{50\ \Omega} \approx 1056\ \text{W}$ – wynik identyczny (wstawienie amplitudy $U_0$ bez dzielenia przez $2$ dałoby błędnie $2112{,}5\ \text{W}$!).'
    final: 'P_{\text{śr}} \approx 1{,}06\ \text{kW}, \quad P_{\max} \approx 2{,}11\ \text{kW}'
result: 'Napięcie ma $U_{\text{sk}} \approx 230\ \text{V}$, $f = 50\ \text{Hz}$ ($T = 20\ \text{ms}$), w oporniku płynie prąd o $I_0 = 6{,}50\ \text{A}$ i $I_{\text{sk}} \approx 4{,}60\ \text{A}$, a moc średnia wynosi ok. $1{,}06\ \text{kW}$ (połowa mocy maksymalnej $2{,}11\ \text{kW}$).'
```

```derivation
title: 'Przykład 2 – Transformator idealny i rzeczywisty (sprawność 90%)'
intro: 'Dane: transformator zasila z sieci o napięciu skutecznym $U_1 = 230\ \text{V}$ oporowe urządzenie o parametrach znamionowych $U_2 = 12\ \text{V}$ oraz $P_2 = 36\ \text{W}$. Uzwojenie pierwotne liczy $N_1 = 1150$ zwojów. a) Zakładając model transformatora idealnego ($\eta = 100\%$), oblicz wymaganą liczbę zwojów uzwojenia wtórnego $N_2$, natężenie prądu wtórnego $I_2$ oraz natężenie prądu pierwotnego $I_1$. b) Oblicz rzeczywiste natężenie prądu pierwotnego $I_1''$, jeśli sprawność transformatora wynosi $\eta = 90\%$ przy tej samej mocy użytecznej $P_2 = 36\ \text{W}$ oddawanej odbiornikowi.'
idea: 'W punkcie a) korzystamy z przekładni $\frac{U_2}{U_1} = \frac{N_2}{N_1}$ oraz z równości mocy $P_1 = P_2$. W punkcie b) wyznaczamy większą moc pobieraną z sieci $P_1'' = \frac{P_2}{\eta}$, a stąd prąd $I_1'' = \frac{P_1''}{U_1}$.'
parts:
  - label: 'a) Transformator idealny – liczba zwojów wtórnych i natężenia prądów'
    task: 'N_2 = N_1\frac{U_2}{U_1}, \quad I_2 = \frac{P_2}{U_2}, \quad I_1 = \frac{P_1}{U_1}'
    steps:
      - text: 'Z równania przekładni napięciowej transformatora idealnego wyznaczamy liczbę zwojów uzwojenia wtórnego $N_2$:'
        eq: '\frac{N_2}{N_1} = \frac{U_2}{U_1} \implies N_2 = N_1\,\frac{U_2}{U_1}'
        op: 'Podstawiamy $N_1 = 1150$, $U_2 = 12\ \text{V}$ oraz $U_1 = 230\ \text{V}$'
        why: 'Wolty w liczniku i mianowniku skracają się, a iloraz $\frac{1150}{230} = 5$ daje dokładną liczbę całkowitą zwojów.'
      - eq: 'N_2 = 1150 \cdot \frac{12\ \text{V}}{230\ \text{V}} = 5 \cdot 12 = 60'
        op: 'Obliczamy natężenie prądu w uzwojeniu wtórnym $I_2 = \frac{P_2}{U_2}$'
        why: 'Urządzenie pobiera z uzwojenia wtórnego moc $P_2 = 36\ \text{W}$ przy napięciu $U_2 = 12\ \text{V}$.'
      - eq: 'I_2 = \frac{P_2}{U_2} = \frac{36\ \text{W}}{12\ \text{V}} = 3{,}0\ \text{A}'
        op: 'Dla transformatora idealnego $P_1 = P_2 = 36\ \text{W}$, więc obliczamy $I_1 = \frac{P_1}{U_1}$'
        why: 'Kontrola przez przekładnię prądową: $I_1 = I_2 \frac{N_2}{N_1} = 3{,}0\ \text{A} \cdot \frac{60}{1150} = \frac{180}{1150}\ \text{A} \approx 0{,}1565\ \text{A}$ – identyczny wynik!'
      - eq: 'I_1 = \frac{36\ \text{W}}{230\ \text{V}} \approx 0{,}1565\ \text{A}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących'
        why: 'Zwróć uwagę na skalę: w uzwojeniu niskiego napięcia płynie aż $3{,}0\ \text{A}$, a w sieci $230\ \text{V}$ zaledwie $0{,}16\ \text{A}$!'
    final: 'N_2 = 60, \quad I_2 = 3{,}0\ \text{A}, \quad I_1 \approx 0{,}16\ \text{A}'
  - label: 'b) Transformator rzeczywisty o sprawności 90%'
    task: 'P_1'' = \frac{P_2}{\eta}, \quad I_1'' = \frac{P_1''}{U_1}'
    steps:
      - text: 'Z definicji sprawności $\eta = \frac{P_2}{P_1''}$ wyznaczamy moc pobieraną ze źródła $P_1''$:'
        eq: '\eta = \frac{P_2}{P_1''} \implies P_1'' = \frac{P_2}{\eta}'
        op: 'Podstawiamy $P_2 = 36\ \text{W}$ oraz $\eta = 0{,}90$'
        why: 'Sprawność $90\%$ oznacza, że $90\%$ mocy pobranej trafia do odbiornika, a $10\%$ zamienia się w ciepło w transformatorze.'
      - eq: 'P_1'' = \frac{36\ \text{W}}{0{,}90} = 40\ \text{W}'
        op: 'Obliczamy rzeczywiste natężenie prądu pobieranego z sieci $I_1'' = \frac{P_1''}{U_1}$'
        why: 'Napięcie sieciowe nadal wynosi $U_1 = 230\ \text{V}$, więc większa moc pobrana wymaga proporcjonalnie większego prądu pierwotnego.'
      - eq: 'I_1'' = \frac{40\ \text{W}}{230\ \text{V}} \approx 0{,}1739\ \text{A}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących'
        why: 'Różnica mocy $40\ \text{W} - 36\ \text{W} = 4\ \text{W}$ ogrzewa rdzeń i drut uzwojeń transformatora.'
    final: 'P_1'' = 40\ \text{W}, \quad I_1'' \approx 0{,}17\ \text{A}'
result: 'Uzwojenie wtórne musi liczyć $60$ zwojów, a prąd wtórny wynosi $3{,}0\ \text{A}$. Transformator idealny pobierałby z sieci $0{,}16\ \text{A}$ ($36\ \text{W}$), natomiast transformator o sprawności $90\%$ pobiera ok. $0{,}17\ \text{A}$ ($40\ \text{W}$, tracąc $4\ \text{W}$ na ciepło).'
```

```derivation
title: 'Przykład 3 – Dlaczego 200 kV pokonuje 10 kV: 400-krotna redukcja strat'
intro: 'Dane: elektrownia przesyła moc $P = 10\ \text{MW}$ linią przesyłową o całkowitym oporze przewodów $R_{\text{linii}} = 5{,}0\ \Omega$. Porównaj natężenie prądu w linii oraz moc strat cieplnych w dwóch wariantach napięcia skutecznego przesyłu: wariancie A ($U_A = 10\ \text{kV}$) oraz wariancie B ($U_B = 200\ \text{kV}$).'
idea: 'Dla obu wariantów wyznaczamy prąd w linii z zależności $I = \frac{P}{U}$, a następnie straty cieplne z prawa Joule''a-Lenza $P_{\text{str}} = I^2 R_{\text{linii}}$ i obliczamy ich stosunek.'
parts:
  - label: 'a) Wariant A – napięcie przesyłu 10 kV'
    task: 'I_A = \frac{P}{U_A}, \quad P_{\text{str}, A} = I_A^2 R_{\text{linii}}'
    steps:
      - text: 'Przeliczamy dane na podstawowe jednostki SI ($P = 10\ \text{MW} = 1{,}0 \cdot 10^7\ \text{W}$, $U_A = 10\ \text{kV} = 1{,}0 \cdot 10^4\ \text{V}$) i obliczamy natężenie prądu $I_A$:'
        eq: '\begin{gathered} I_A = \frac{P}{U_A} = \frac{1{,}0 \cdot 10^7\ \text{W}}{1{,}0 \cdot 10^4\ \text{V}} \\ I_A = 1{,}0 \cdot 10^3\ \text{A} = 1000\ \text{A} \end{gathered}'
        op: 'Obliczamy moc strat cieplnych w przewodach $P_{\text{str}, A} = I_A^2 R_{\text{linii}}$'
        why: 'Kontrola jednostek: $\text{A}^2 \cdot \Omega = \text{W}$.'
      - eq: '\begin{gathered} P_{\text{str}, A} = (1{,}0 \cdot 10^3\ \text{A})^2 \cdot 5{,}0\ \Omega \\ P_{\text{str}, A} = 1{,}0 \cdot 10^6\ \text{A}^2 \cdot 5{,}0\ \Omega \end{gathered}'
        op: 'Wykonujemy mnożenie i wyrażamy straty jako procent mocy wysyłanej ($10\ \text{MW}$)'
        why: 'Przy napięciu $10\ \text{kV}$ aż połowa ($50\%$) produkowanej energii zamienia się w bezużyteczne ciepło grzejące powietrze wokół kabli!'
    final: 'I_A = 1000\ \text{A}, \quad P_{\text{str}, A} = 5{,}0\ \text{MW}\ (50\%)'
  - label: 'b) Wariant B – napięcie przesyłu 200 kV i porównanie strat'
    task: 'I_B = \frac{P}{U_B}, \quad P_{\text{str}, B} = I_B^2 R_{\text{linii}}, \quad \frac{P_{\text{str}, A}}{P_{\text{str}, B}} = \;?'
    steps:
      - text: 'Podnosimy napięcie $20$ razy ($U_B = 200\ \text{kV} = 2{,}0 \cdot 10^5\ \text{V}$) i obliczamy nowe natężenie prądu $I_B$:'
        eq: '\begin{gathered} I_B = \frac{P}{U_B} \\ I_B = \frac{1{,}0 \cdot 10^7\ \text{W}}{2{,}0 \cdot 10^5\ \text{V}} = 50\ \text{A} \end{gathered}'
        op: 'Obliczamy moc strat cieplnych w wariancie B'
        why: 'Prąd zmalał $20$-krotnie, więc jego kwadrat zmalał aż $20^2 = 400$-krotnie.'
      - eq: '\begin{gathered} P_{\text{str}, B} = (50\ \text{A})^2 \cdot 5{,}0\ \Omega \\ P_{\text{str}, B} = 2500\ \text{A}^2 \cdot 5{,}0\ \Omega = 12\,500\ \text{W} = 12{,}5\ \text{kW} \end{gathered}'
        op: 'Zapisujemy iloraz strat $\frac{P_{\text{str}, A}}{P_{\text{str}, B}}$ oraz udział strat $\frac{P_{\text{str}, B}}{P}$'
        why: 'Sprawdzamy zgodność z prawem skalowania $\frac{P_{\text{str}, A}}{P_{\text{str}, B}} = \left(\frac{U_B}{U_A}\right)^2 = 20^2 = 400$.'
      - eq: '\frac{P_{\text{str}, A}}{P_{\text{str}, B}} = \frac{5{,}0 \cdot 10^6\ \text{W}}{12{,}5 \cdot 10^3\ \text{W}}, \qquad \frac{P_{\text{str}, B}}{P} = \frac{12{,}5\ \text{kW}}{10\,000\ \text{kW}}'
        op: 'Wykonujemy dzielenie w obu ilorazach i wyrażamy udział strat w procentach'
        why: 'Podniesienie napięcia z $10\ \text{kV}$ do $200\ \text{kV}$ obniżyło straty z katastrofalnych $50\%$ do zaledwie $0{,}125\%$!'
    final: 'I_B = 50\ \text{A}, \quad P_{\text{str}, B} = 12{,}5\ \text{kW}\ (0{,}125\%), \quad \frac{P_{\text{str}, A}}{P_{\text{str}, B}} = 400'
result: 'Dwudziestokrotny wzrost napięcia przesyłu (z $10\ \text{kV}$ do $200\ \text{kV}$) obniżył prąd z $1000\ \text{A}$ do $50\ \text{A}$, a straty cieplne w linii aż $400$-krotnie: z $5{,}0\ \text{MW}$ ($50\%$) do zaledwie $12{,}5\ \text{kW}$ ($0{,}125\%$).'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, a następnie sprawdź rozwiązanie krok po kroku.

```reveal
title: 'Zadanie 1: Przebieg prądu w oporniku grzejnym (sieć 60 Hz)'
prompt: 'Przez opornik grzejny o stałym oporze $R = 40\ \Omega$ płynie prąd przemienny opisany równaniem $i(t) = 2{,}0\sqrt{2}\sin(120\pi t)\ \text{A}$ (gdzie czas $t$ podano w sekundach). Oblicz: a) amplitudę natężenia $I_0$, wartość skuteczną $I_{\text{sk}}$, częstotliwość $f$ i okres $T$, b) wartość skuteczną napięcia $U_{\text{sk}}$, amplitudę napięcia $U_0$ oraz średnią moc grzania $P_{\text{śr}}$.'
hint: 'Zapis $I_0 = 2{,}0\sqrt{2}\ \text{A}$ ułatwia rachunki: po podzieleniu przez $\sqrt{2}$ natychmiast otrzymujesz dokładną wartość $I_{\text{sk}} = 2{,}0\ \text{A}$! Częstotliwość wyznacz z $\omega = 2\pi f = 120\pi\ \text{rad/s}$.'
idea: 'Odczytujemy $I_0$ i $\omega$ ze wzoru $i(t) = I_0\sin(\omega t)$, przeliczamy je na $I_{\text{sk}}$, $f$ oraz $T$, a następnie z prawa Ohma i wzoru na moc średnią $P_{\text{śr}} = I_{\text{sk}}^2 R$ wyznaczamy napięcia i moc.'
parts:
  - label: 'a) Natężenie maksymalne i skuteczne oraz częstotliwość i okres'
    task: 'I_{\text{sk}} = \frac{I_0}{\sqrt{2}}, \quad f = \frac{\omega}{2\pi}, \quad T = \frac{1}{f}'
    steps:
      - text: 'Porównujemy dane równanie z postacią $i(t) = I_0\sin(\omega t)$:'
        eq: '\begin{gathered} I_0 = 2{,}0\sqrt{2}\ \text{A} \approx 2{,}83\ \text{A} \\ \omega = 120\pi\ \text{rad/s} \end{gathered}'
        op: 'Obliczamy $I_{\text{sk}} = \frac{I_0}{\sqrt{2}}$, częstotliwość $f = \frac{\omega}{2\pi}$ oraz okres $T = \frac{1}{f}$'
        why: 'Czynnik $\sqrt{2}$ skraca się dokładnie, a $120\pi / (2\pi) = 60\ \text{Hz}$ (standard sieciowy m.in. w Ameryce Północnej).'
      - eq: '\begin{gathered} I_{\text{sk}} = \frac{2{,}0\sqrt{2}\ \text{A}}{\sqrt{2}} = 2{,}0\ \text{A} \\ f = \frac{120\pi\ \text{rad/s}}{2\pi} = 60\ \text{Hz} \\ T = \frac{1}{60\ \text{Hz}} \approx 0{,}0167\ \text{s} \end{gathered}'
        op: 'Przeliczamy okres z sekund na milisekundy ($1\ \text{s} = 1000\ \text{ms}$)'
        why: 'Otrzymujemy czytelny komplet parametrów prądowych i czasowych przebiegu.'
    final: '\begin{gathered} I_0 \approx 2{,}83\ \text{A}, \quad I_{\text{sk}} = 2{,}0\ \text{A} \\ f = 60\ \text{Hz}, \quad T \approx 16{,}7\ \text{ms} \end{gathered}'
  - label: 'b) Napięcie skuteczne, amplituda napięcia i średnia moc grzania'
    task: 'U_{\text{sk}} = I_{\text{sk}} R, \quad U_0 = U_{\text{sk}}\sqrt{2}, \quad P_{\text{śr}} = I_{\text{sk}}^2 R'
    steps:
      - text: 'Dla czystego opornika $R = 40\ \Omega$ obliczamy napięcie skuteczne z prawa Ohma oraz amplitudę napięcia:'
        eq: '\begin{gathered} U_{\text{sk}} = I_{\text{sk}} \cdot R = 2{,}0\ \text{A} \cdot 40\ \Omega = 80\ \text{V} \\ U_0 = U_{\text{sk}}\sqrt{2} = 80\sqrt{2}\ \text{V} \approx 113\ \text{V} \end{gathered}'
        op: 'Obliczamy średnią moc cieplną $P_{\text{śr}} = I_{\text{sk}}^2 R$'
        why: 'Kontrola alternatywnym wzorem: $P_{\text{śr}} = U_{\text{sk}} I_{\text{sk}} = 80\ \text{V} \cdot 2{,}0\ \text{A} = 160\ \text{W}$ – wynik identyczny!'
      - eq: 'P_{\text{śr}} = (2{,}0\ \text{A})^2 \cdot 40\ \Omega = 4{,}0 \cdot 40\ \text{W}'
        op: 'Wykonujemy mnożenie'
        why: 'Otrzymujemy średnią moc wydzielaną w grzałce.'
    final: 'U_{\text{sk}} = 80\ \text{V}, \quad U_0 \approx 113\ \text{V}, \quad P_{\text{śr}} = 160\ \text{W}'
result: 'Natężenie ma $I_0 \approx 2{,}83\ \text{A}$ i $I_{\text{sk}} = 2{,}0\ \text{A}$ przy $f = 60\ \text{Hz}$ ($T \approx 16{,}7\ \text{ms}$), napięcie na oporniku wynosi $U_{\text{sk}} = 80\ \text{V}$ ($U_0 \approx 113\ \text{V}$), a średnia moc grzania to $160\ \text{W}$.'
```

```reveal
title: 'Zadanie 2: Transformator idealny obciążony opornikiem'
prompt: 'Idealny transformator ma w uzwojeniu pierwotnym $N_1 = 400$ zwojów, a w uzwojeniu wtórnym $N_2 = 100$ zwojów. Do uzwojenia pierwotnego podłączono napięcie przemienne o wartości skutecznej $U_1 = 240\ \text{V}$, a do zacisków uzwojenia wtórnego dołączono opornik $R = 15\ \Omega$. Oblicz wartość skuteczną napięcia wtórnego $U_2$, natężenia prądów $I_2$ i $I_1$ oraz średnią moc pobieraną ze źródła $P_1$. Jak zmieni się natężenie prądu $I_1$, jeśli opornik $15\ \Omega$ zastąpimy opornikiem $30\ \Omega$?'
hint: 'Z przekładni transformatora wyznacz najpierw $U_2$, potem z prawa Ohma prąd wtórny $I_2 = \frac{U_2}{R}$, a dopiero na końcu prąd pierwotny $I_1$ z równości $I_1 U_1 = I_2 U_2$! Pamiętaj: to odbiornik w uzwojeniu wtórnym „dyktuje”, ile prądu transformator pobierze z sieci.'
idea: 'Wyznaczamy $U_2$ z przekładni, $I_2$ z prawa Ohma w obwodzie wtórnym, a następnie $I_1$ i $P_1$ z zasady zachowania energii dla idealnego transformatora.'
steps:
  - text: 'Wyznaczamy napięcie skuteczne w uzwojeniu wtórnym z równania przekładni:'
    eq: '\begin{gathered} U_2 = U_1\,\frac{N_2}{N_1} \\ U_2 = 240\ \text{V} \cdot \frac{100}{400} = 60\ \text{V} \end{gathered}'
    op: 'Obliczamy natężenie prądu wtórnego płynącego przez opornik $R = 15\ \Omega$'
    why: 'Uzwojenie wtórne działa dla opornika $R$ jak źródło napięcia przemiennego o wartości skutecznej $60\ \text{V}$.'
  - eq: 'I_2 = \frac{U_2}{R} = \frac{60\ \text{V}}{15\ \Omega} = 4{,}0\ \text{A}'
    op: 'Wyznaczamy natężenie prądu pierwotnego $I_1$ z zależności $I_1 = I_2\,\frac{N_2}{N_1}$ (równoważnej $U_1 I_1 = U_2 I_2$)'
    why: 'Transformator obniża napięcie $4$ razy, więc natężenie prądu pierwotnego jest $4$ razy mniejsze niż wtórnego.'
  - eq: 'I_1 = 4{,}0\ \text{A} \cdot \frac{100}{400} = 1{,}0\ \text{A}'
    op: 'Obliczamy średnią moc pobieraną ze źródła $P_1 = U_1 I_1$'
    why: 'Kontrola po stronie wtórnej: $P_2 = U_2 I_2 = 60\ \text{V} \cdot 4{,}0\ \text{A} = 240\ \text{W} = P_1$.'
  - eq: 'P_1 = 240\ \text{V} \cdot 1{,}0\ \text{A} = 240\ \text{W}'
    op: 'Wyznaczamy nowy prąd wtórny $I_2'' = \frac{U_2}{R''}$ po zastąpieniu opornika $15\ \Omega$ opornikiem $R'' = 30\ \Omega$'
    why: 'Napięcie wtórne $U_2 = 60\ \text{V}$ jest narzucone przez napięcie sieci i przekładnię, więc podwojenie oporu obciążenia zmniejsza prąd wtórny dwukrotnie.'
  - eq: 'I_2'' = \frac{60\ \text{V}}{30\ \Omega} = 2{,}0\ \text{A}'
    op: 'Przeliczamy nowy prąd pierwotny $I_1'' = I_2''\,\frac{N_2}{N_1} = 2{,}0\ \text{A} \cdot \frac{100}{400}$'
    why: 'Dwukrotny spadek prądu wtórnego pociąga za sobą dokładnie dwukrotny spadek prądu pobieranego z sieci (z $1{,}0\ \text{A}$ do $0{,}50\ \text{A}$).'
final: '\begin{gathered} U_2 = 60\ \text{V}, \quad I_2 = 4{,}0\ \text{A}, \quad I_1 = 1{,}0\ \text{A}, \quad P_1 = 240\ \text{W} \\ \text{Dla } R'' = 30\ \Omega\text{: } I_1'' = 0{,}50\ \text{A}\ (\text{spadek dwukrotny}) \end{gathered}'
result: 'Na uzwojeniu wtórnym panuje napięcie $60\ \text{V}$, płynie tam prąd $4{,}0\ \text{A}$, transformator pobiera z sieci prąd $1{,}0\ \text{A}$ i moc $240\ \text{W}$. Podwojenie oporu obciążenia do $30\ \Omega$ zmniejsza prąd pierwotny o połowę, do $0{,}50\ \text{A}$.'
```

```reveal
title: 'Zadanie 3: Projektowanie napięcia linii przesyłowej dla zadanej granicy strat'
prompt: 'Farma wiatrowa wysyła moc $P = 2{,}0\ \text{MW}$ linią przesyłową o całkowitym oporze przewodów $R_{\text{linii}} = 4{,}0\ \Omega$. Jakie minimalne napięcie skuteczne przesyłu $U_{\min}$ należy zastosować na wyjściu transformatora przy farmie, aby straty cieplne w linii nie przekroczyły $2{,}0\%$ wysyłanej mocy?'
hint: 'Zapisz warunek $P_{\text{str}} = \frac{P^2 R_{\text{linii}}}{U^2} \le 0{,}020\,P$ (zauważ, że jedno $P$ skraca się z obu stron!), a następnie wyznacz $U_{\min}$ na literach przed podstawieniem liczb.'
idea: 'Wyrażamy straty cieplne przez napięcie przesyłu $U$, nakładamy dopuszczalny limit $2{,}0\%$ mocy $P$ i rozwiązujemy nierówność względem $U$.'
steps:
  - text: 'Dopuszczalna maksymalna moc strat wynosi $P_{\text{str, max}} = 0{,}020 \cdot P$. Zapisujemy warunek dla mocy strat $P_{\text{str}} = I^2 R_{\text{linii}} = \left(\frac{P}{U}\right)^2 R_{\text{linii}}$:'
    eq: '\frac{P^2 R_{\text{linii}}}{U^2} \le 0{,}020\,P'
    op: 'Dzielimy obie strony przez dodatnie $P$, mnożymy przez $U^2 > 0$ i dzielimy przez $0{,}020$'
    why: 'Wszystkie wielkości są dodatnie, więc zwrot nierówności pozostaje niezmieniony.'
  - eq: 'U^2 \ge \frac{P R_{\text{linii}}}{0{,}020}'
    op: 'Wyciągamy pierwiastek kwadratowy, aby otrzymać wzór na $U_{\min}$'
    why: 'Minimalne dopuszczalne napięcie odpowiada dokładnie równości (straty równe $2{,}0\%$).'
  - eq: 'U_{\min} = \sqrt{\frac{P R_{\text{linii}}}{0{,}020}}'
    op: 'Sprawdzamy jednostki SI i podstawiamy $P = 2{,}0 \cdot 10^6\ \text{W}$ oraz $R_{\text{linii}} = 4{,}0\ \Omega$'
    why: 'Kontrola jednostek: $\sqrt{\text{W}\cdot\Omega} = \sqrt{\frac{\text{V}^2}{\Omega}\cdot\Omega} = \text{V}$.'
  - eq: '\begin{gathered} U_{\min} = \sqrt{\frac{2{,}0 \cdot 10^6\ \text{W} \cdot 4{,}0\ \Omega}{0{,}020}} \\ U_{\min} = \sqrt{\frac{8{,}0 \cdot 10^6}{2{,}0 \cdot 10^{-2}}}\ \text{V} = \sqrt{4{,}0 \cdot 10^8}\ \text{V} \end{gathered}'
    op: 'Obliczamy pierwiastek ($\sqrt{4{,}0} = 2{,}0$, $\sqrt{10^8} = 10^4$)'
    why: 'Kontrola: przy $U = 20\ \text{kV}$ prąd wynosi $I = \frac{2{,}0\ \text{MW}}{20\ \text{kV}} = 100\ \text{A}$, a straty $I^2 R = 100^2 \cdot 4{,}0\ \text{W} = 40\ \text{kW}$, czyli dokładnie $2{,}0\%$ z $2{,}0\ \text{MW}$!'
final: 'U_{\min} = 2{,}0 \cdot 10^4\ \text{V} = 20\ \text{kV}'
result: 'Aby straty w linii przesyłowej nie przekroczyły $2{,}0\%$ mocy farmy wiatrowej, napięcie skuteczne przesyłu musi wynosić co najmniej $20\ \text{kV}$.'
```

## Sprawdź się

```quiz
title: 'Quiz: Prąd przemienny, transformator i fale elektromagnetyczne'
questions:
  - question: 'Przez opornik o oporze $R = 100\ \Omega$ płynie prąd przemienny sinusoidalny, którego napięcie maksymalne wynosi $U_0 = 100\sqrt{2}\ \text{V}$. Ile wynosi średnia moc cieplna $P_{\text{śr}}$ wydzielana na tym oporniku?'
    options:
      - text: '$200\ \text{W}$'
        feedback: 'Obliczono $\frac{U_0^2}{R} = 200\ \text{W}$ – to jest moc maksymalna (szczytowa), a nie średnia! Średnia moc wynosi dokładnie połowę mocy maksymalnej.'
      - text: '$100\ \text{W}$'
        correct: true
      - text: '$141\ \text{W}$'
        feedback: 'Błędnie podzielono moc szczytową $200\ \text{W}$ przez $\sqrt{2}$ zamiast przez $2$. Przez $\sqrt{2}$ dzielimy napięcie lub natężenie, co w kwadracie daje dzielenie mocy przez $2$.'
      - text: '$0\ \text{W}$'
        feedback: 'Średnie napięcie w okresie wynosi zero, ale moc $P(t) = \frac{u^2(t)}{R}$ jest nieujemna w obu połówkach okresu!'
    explanation: 'Wartość skuteczna napięcia wynosi $U_{\text{sk}} = \frac{U_0}{\sqrt{2}} = 100\ \text{V}$. Średnia moc to $P_{\text{śr}} = \frac{U_{\text{sk}}^2}{R} = \frac{(100\ \text{V})^2}{100\ \Omega} = 100\ \text{W}$.'
  - question: 'Do uzwojenia pierwotnego idealnego transformatora o przekładni $N_1 = 500$ i $N_2 = 1000$ podłączono akumulator prądu stałego (DC) o napięciu $12\ \text{V}$. Jakie napięcie ustali się na uzwojeniu wtórnym po chwili od włączenia?'
    options:
      - text: '$24\ \text{V}$'
        feedback: 'Wzór $\frac{U_2}{U_1} = \frac{N_2}{N_1}$ działa wyłącznie dla prądu zmiennego! Przy prądzie stałym strumień w rdzeniu się nie zmienia.'
      - text: '$6\ \text{V}$'
        feedback: 'Transformator nie obniża ani nie podwyższa stałego napięcia z akumulatora.'
      - text: '$12\ \text{V}$'
        feedback: 'Uzwojenia pierwotne i wtórne są od siebie elektrycznie odizolowane – prąd stały nie przechodzi przez rdzeń.'
      - text: '$0\ \text{V}$'
        correct: true
    explanation: 'Transformator działa na zasadzie indukcji wzajemnej ($\mathcal{E}_2 = -N_2 \frac{\Delta\Phi}{\Delta t}$). Ustalone napięcie stałe wywołuje stały strumień magnetyczny ($\Delta\Phi = 0$), więc napięcie wtórne wynosi dokładnie $0\ \text{V}$.'
  - question: 'Idealny transformator obniża napięcie przemienne $5$ razy ($N_1 : N_2 = 5 : 1$). Jak mają się do siebie natężenia prądów skutecznych $I_1$ (pierwotnego) i $I_2$ (wtórnego) przy obciążeniu oporowym?'
    options:
      - text: 'Natężenie $I_2$ jest $5$ razy większe od $I_1$.'
        correct: true
      - text: 'Natężenie $I_2$ jest $5$ razy mniejsze od $I_1$.'
        feedback: 'Gdyby jednocześnie napięcie i natężenie malały $5$ razy, moc $P_2 = U_2 I_2$ zmalałaby $25$ razy, co przeczy założeniu idealnego transformatora ($P_1 = P_2$).'
      - text: 'Oba natężenia są równe ($I_1 = I_2$).'
        feedback: 'Równe są moce ($U_1 I_1 = U_2 I_2$), a nie natężenia prądów.'
      - text: 'Natężenie $I_2$ jest $25$ razy większe od $I_1$.'
        feedback: 'W równaniu $U_1 I_1 = U_2 I_2$ zarówno napięcie, jak i natężenie występują w pierwszej potędze.'
    explanation: 'W idealnym transformatorze $U_1 I_1 = U_2 I_2$, skąd $\frac{I_2}{I_1} = \frac{U_1}{U_2} = \frac{N_1}{N_2} = 5$. Obniżenie napięcia $5$ razy wiąże się z $5$-krotnym wzrostem natężenia prądu.'
  - question: 'Elektrownia przesyła stałą moc $P$ linią przesyłową o stałym oporze $R_{\text{linii}}$. Jeżeli za pomocą transformatora podwyższymy napięcie skuteczne przesyłu $4$ razy, to jak zmienią się straty cieplne w przewodach linii?'
    options:
      - text: 'Zmaleją $4$ razy.'
        feedback: 'Cztery razy maleje natężenie prądu $I = \frac{P}{U}$, natomiast straty cieplne $P_{\text{str}} = I^2 R_{\text{linii}}$ zależą od kwadratu prądu!'
      - text: 'Wzrosną $16$ razy.'
        feedback: 'Wzór $\frac{U^2}{R}$ dotyczy opornika włączonego na pełne napięcie $U$, a nie linii przesyłowej, na której spada tylko niewielki ułamek napięcia przesyłu! W linii o stratach decyduje prąd $I = \frac{P}{U}$.'
      - text: 'Zmaleją $16$ razy.'
        correct: true
      - text: 'Nie zmienią się, ponieważ moc $P$ i opór $R_{\text{linii}}$ są stałe.'
        feedback: 'Straty zależą od kwadratu natężenia prądu płynącego przez linię, a to natężenie maleje przy wzroście napięcia.'
    explanation: 'Moc strat w linii wynosi $P_{\text{str}} = I^2 R_{\text{linii}} = \left(\frac{P}{U}\right)^2 R_{\text{linii}} \propto \frac{1}{U^2}$. Zwiększenie $U$ cztery razy zmniejsza straty $4^2 = 16$ razy.'
  - question: 'Które zestawienie poprawnie opisuje mechanizm powstawania i własności fali elektromagnetycznej w próżni według teorii Maxwella?'
    options:
      - text: 'Fala powstaje wokół nieruchomego ładunku i jest falą podłużną wymagającą powietrza do rozchodzenia się.'
        feedback: 'Nieruchomy ładunek wytwarza jedynie statyczne pole elektrostatyczne bez emisji fali, a fala elektromagnetyczna jest poprzeczna i biegnie w próżni.'
      - text: 'Zmienne pole $\vec{B}$ wzbudza wirowe $\vec{E}$, a zmienne $\vec{E}$ wzbudza wirowe $\vec{B}$; fala jest poprzeczna ($\vec{E} \perp \vec{B} \perp \vec{v}$) i rozchodzi się w próżni z prędkością $c$.'
        correct: true
      - text: 'Fala składa się wyłącznie ze zmiennego pola elektrycznego $\vec{E}$ drgającego wzdłuż kierunku biegu fali.'
        feedback: 'W fali elektromagnetycznej pola $\vec{E}$ i $\vec{B}$ zawsze współistnieją i drgają prostopadle do kierunku rozchodzenia się fali.'
      - text: 'Fala elektromagnetyczna powstaje podczas ruchu jednostajnego prostoliniowego ładunku i biegnie tym szybciej, im wyższa jest jej częstotliwość.'
        feedback: 'Ładunek poruszający się ruchem jednostajnym nie wypromieniowuje fali elektromagnetycznej (potrzebne jest przyspieszenie), a w próżni wszystkie fale elektromagnetyczne biegną z jednakową prędkością $c$.'
    explanation: 'Według teorii Maxwella fala elektromagnetyczna jest samopodtrzymującym się sprzężeniem zmiennych pól $\vec{E}$ i $\vec{B}$, wysyłanym przez przyspieszane ładunki; jest falą poprzeczną i rozchodzi się w próżni z prędkością $c \approx 3{,}00 \cdot 10^8\ \text{m/s}$.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - Obrót ramki z prędkością kątową $\omega = 2\pi f$ w jednorodnym polu $\vec{B}$ wytwarza napięcie sinusoidalne $u(t) = U_0 \sin(\omega t)$ (dla europejskiej sieci: $f = 50\ \text{Hz}$, $T = 0{,}020\ \text{s}$, $\omega = 100\pi\ \text{rad/s}$).
  - **Wartości skuteczne** prądu sinusoidalnego wynoszą $U_{\text{sk}} = \frac{U_0}{\sqrt{2}}$ oraz $I_{\text{sk}} = \frac{I_0}{\sqrt{2}}$ (stąd $230\ \text{V}$ skuteczne odpowiada amplitudzie $U_0 \approx 325\ \text{V}$). Średnia moc cieplna na oporniku wynosi $P_{\text{śr}} = U_{\text{sk}} I_{\text{sk}} = \frac{1}{2} U_0 I_0 = \frac{U_{\text{sk}}^2}{R}$.
  - **Transformator** działa wyłącznie dla prądu zmiennego (indukcja wzajemna w rdzeniu ferromagnetycznym). W modelu idealnym spełnia zależności $\frac{U_2}{U_1} = \frac{N_2}{N_1} = \frac{I_1}{I_2}$ i zachowuje moc ($P_1 = P_2$), a w rzeczywistym ma sprawność $\eta = \frac{P_2}{P_1}$.
  - Straty cieplne w linii przesyłowej spełniają zależność $P_{\text{str}} = I^2 R_{\text{linii}} = \left(\frac{P}{U}\right)^2 R_{\text{linii}}$, dlatego podniesienie napięcia przesyłu $k$ razy zmniejsza straty aż $k^2$ razy.
  - Sprzężenie zmiennego pola magnetycznego $\vec{B}(t)$ i zmiennego pola elektrycznego $\vec{E}(t)$ (synteza Maxwella) prowadzi do powstania poprzecznych **fal elektromagnetycznych**, które rozchodzą się także w próżni z prędkością światła $c \approx 3{,}00 \cdot 10^8\ \text{m/s}$.
```
