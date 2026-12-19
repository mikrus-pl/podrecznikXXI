---
title: 'Strumień magnetyczny, prawo indukcji Faradaya, reguła Lenza i pręt w ruchu'
requirements: ["IX.9", "IX.10", "IX.11", "IX.15.b"]
minutes: 50
status: recenzja
goals:
  - obliczysz strumień pola magnetycznego przenikający płaską powierzchnię z poprawnym użyciem kąta między wektorem indukcji a normalną do powierzchni,
  - wyznaczysz wartość siły elektromotorycznej indukcji, natężenie prądu oraz całkowity ładunek w obwodzie z prawa indukcji Faradaya,
  - wyznaczysz kierunek prądu indukcyjnego za pomocą czterokrokowej procedury reguły Lenza i uzasadnisz jej związek z zasadą zachowania energii,
  - wyprowadzisz wzór na siłę elektromotoryczną w pręcie poruszającym się w polu magnetycznym oraz sprawdzisz bilans mocy mechanicznej i cieplnej w takim obwodzie.
keywords:
  - strumień pola magnetycznego
  - weber
  - prawo indukcji Faradaya
  - siła elektromotoryczna indukcji
  - reguła Lenza
  - pręt na szynach w polu magnetycznym
  - prądy wirowe
  - zasada zachowania energii w indukcji
---

## Dlaczego magnes spada przez miedzianą rurkę jak w zwolnionym tempie?

Upuść zwykły kamyk przez pionową rurkę z miedzi – wypadnie dołem po ułamku sekundy, niemal tak samo szybko jak w powietrzu. Miedź nie jest ferromagnetykiem i nie przyciąga magnesów. Mimo to, gdy przez tę samą miedzianą rurkę upuścisz silny magnes neodymowy, wydarzy się coś zdumiewającego: magnes zacznie opadać powoli i płynnie, jakby rurka była wypełniona gęstym miodem! Podobnie działa płyta indukcyjna w kuchni: jej szklana powierzchnia pozostaje chłodna w dotyku, a stalowy garnek ustawiony na niej zagotowuje wodę w minutę.

Oba zjawiska – oraz niemal cała produkcja energii elektrycznej w elektrowniach na Ziemi – opierają się na **indukcji elektromagnetycznej**, odkrytej w 1831 roku przez Michaela Faradaya. Przez dziesięć lat Faraday kładł silne magnesy obok zwojnic i obserwował… idealne zero na galwanometrze. Przełom nastąpił dopiero wtedy, gdy dostrzegł, że wskazówka miernika wychyla się wyłącznie **w chwili zmiany** pola magnetycznego wewnątrz zwojnicy. W tej lekcji poznasz dokładny opis ilościowy tego zjawiska, unikniesz najczęstszej pułapki z kątem w strumieniu magnetycznym i nauczysz się bezbłędnie wyznaczać kierunek prądu indukcyjnego.

```recap
title: Zanim zaczniesz – odśwież fundamenty z magnetyzmu i obwodów
prompt: Rozwiń odpowiednią kartę, jeśli chcesz szybko przypomnieć podstawowe pojęcia, na których zbudujemy prawo indukcji Faradaya.
tabs:
  - label: Indukcja na poziomie podstawowym
    text: 'Prąd indukcyjny w zamkniętej zwojnicy powstaje wtedy, gdy zmienia się pole magnetyczne przenikające jej wnętrze (np. podczas wsuwania lub wysuwania magnesu albo włączania i wyłączania elektromagnesu). Gdy magnes spoczywa względem zwojnicy, prąd indukcyjny nie płynie.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/indukcja-elektromagnetyczna
    linkLabel: Otwórz lekcję podstawową o indukcji elektromagnetycznej
  - label: Siła elektrodynamiczna
    text: 'Na prostoliniowy przewodnik o długości $l$ z prądem o natężeniu $I$ umieszczony w jednorodnym polu magnetycznym o indukcji $\vec{B}$ działa siła elektrodynamiczna o wartości $F = B I l \sin\theta$, gdzie $\theta$ to kąt między przewodnikiem a $\vec{B}$. Zwrot wyznaczamy regułą lewej dłoni.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sila-elektrodynamiczna-oddzialywanie-przewodnikow-i-silnik
    linkLabel: Wróć do siły elektrodynamicznej
  - label: Siła Lorentza
    text: 'Na pojedynczy ładunek $q$ poruszający się z prędkością $\vec{v}$ prostopadle do jednorodnego pola $\vec{B}$ działa siła magnetyczna (siła Lorentza) o wartości $F_L = |q| v B$, skierowana prostopadle zarówno do $\vec{v}$, jak i do $\vec{B}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sila-lorentza-i-tor-czastki-w-polu-magnetycznym
    linkLabel: Wróć do siły Lorentza
  - label: 'Moc elektryczna i ciepło Joule''a-Lenza'
    text: 'W obwodzie o oporze $R$, przez który płynie prąd o natężeniu $I$ wywołany napięciem $U$, energia elektryczna zamienia się w ciepło z mocą $P = U I = I^2 R = \frac{U^2}{R}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/sem-opor-wewnetrzny-i-moc-obwodu
    linkLabel: 'Wróć do mocy prądu i ciepła Joule''a-Lenza'
```

## Strumień pola magnetycznego Φ – jak zmierzyć „ilość pola” przebijającego ramkę?

Wyobraź sobie ulewny deszcz padający pionowo w dół oraz płaską ramkę (na przykład ramkę siatki na motyle), którą trzymasz w ręku. Ile kropel deszczu przeleci przez wnętrze ramki w ciągu jednej sekundy? Zależy to od dokładnie trzech czynników:
1. **Gęstości deszczu** – w magnetyzmie odpowiada temu wartość indukcji magnetycznej $B$ (im gęstsze linie pola $\vec{B}$, tym silniejsze pole).
2. **Pola powierzchni ramki $S$** – przez ramkę dwukrotnie większą przejdzie dwukrotnie więcej linii pola.
3. **Ustawienia ramki względem kierunku linii** – gdy ramka leży poziomo (prostopadle do pionowo padającego deszczu), łapie maksymalną liczbę kropel; gdy obrócisz ją pionowo (równolegle do torów kropel), przez wnętrze ramki nie przeleci ani jedna kropla!

Aby opisać orientację płaskiej powierzchni w przestrzeni jednym jednoznacznym kierunkiem, fizycy wprowadzają **wektor normalny** $\vec{n}$ – kierunek prostopadły do płaszczyzny ramki (jak uchwyt wystający prosto z jej środka). Jeśli kąt między wektorem indukcji magnetycznej $\vec{B}$ a normalną $\vec{n}$ oznaczymy przez $\alpha$, to rzut wektora $\vec{B}$ na normalną wynosi $B\cos\alpha$.

```callout
kind: definicja
title: Strumień pola magnetycznego przez płaską powierzchnię
text: |
  **Strumień pola magnetycznego** $\Phi$ (czyt. „fi”) przez płaską powierzchnię o polu $S$ umieszczoną w jednorodnym polu magnetycznym o indukcji $\vec{B}$ definiujemy jako iloczyn:

  $$
  \Phi = B \cdot S \cdot \cos\alpha
  $$

  gdzie:
  - $B$ to wartość indukcji magnetycznej (w teslach, $\text{T}$),
  - $S$ to pole powierzchni ograniczonej ramką (w metrach kwadratowych, $\text{m}^2$),
  - $\alpha$ to kąt między wektorem indukcji magnetycznej $\vec{B}$ a **normalną** $\vec{n}$ (prostą prostopadłą do powierzchni ramki).

  Strumień magnetyczny jest wielkością **skalarną** (może mieć znak dodatni lub ujemny, zależnie od tego, w którą stronę linie pola przebijają wybraną powierzchnię). Jednostką strumienia w układzie SI jest **weber** ($\text{Wb}$):

  $$
  1\ \text{Wb} = 1\ \text{T}\cdot\text{m}^2 = 1\ \text{V}\cdot\text{s}
  $$
```

```callout
kind: uwaga
title: 'Najczęstsza pułapka maturalna: kąt z normalną kontra kąt z płaszczyzną ramki'
text: |
  W treściach zadań maturalnych autorzy bardzo często podają kąt $\beta$ między liniami pola $\vec{B}$ a **płaszczyzną** ramki, a nie między $\vec{B}$ a normalną $\vec{n}$! Zanim wstawisz kąt do wzoru $\Phi = BS\cos\alpha$, zawsze wykonaj test graniczny:
  - Gdy **płaszczyzna ramki jest prostopadła do linii pola $\vec{B}$**, normalna $\vec{n}$ jest równoległa do $\vec{B}$, więc $\alpha = 0^\circ$, $\cos 0^\circ = 1$ i strumień jest **maksymalny**: $\Phi = BS$.
  - Gdy **płaszczyzna ramki jest równoległa do linii pola $\vec{B}$**, normalna $\vec{n}$ jest prostopadła do $\vec{B}$, więc $\alpha = 90^\circ$, $\cos 90^\circ = 0$ i strumień wynosi **zero**: $\Phi = 0$.
  - Gdy linie pola $\vec{B}$ tworzą z **płaszczyzną** ramki kąt $\beta$, kąt z normalną wynosi $\alpha = 90^\circ - \beta$, a zatem $\cos\alpha = \cos(90^\circ - \beta) = \sin\beta$.
  - Gdy ramka obróci się o $180^\circ$ od położenia $\alpha_1 = 0^\circ$ do $\alpha_2 = 180^\circ$, strumień zmienia się od $+BS$ do $-BS$ ($\cos 180^\circ = -1$), więc jego zmiana wynosi $|\Delta\Phi| = 2BS$, a nie $BS$!
```

```recap
title: Narzędzie matematyczne – cosinus kąta ostrego, prostego i rozwartego
prompt: W zadaniach ze strumieniem magnetycznym kluczowy jest znak i wartość funkcji $\cos\alpha$ w całym przedziale od $0^\circ$ do $180^\circ$.
tabs:
  - label: Typowe wartości cosinusa
    text: '$\cos 0^\circ = 1$, $\cos 30^\circ = \frac{\sqrt{3}}{2} \approx 0{,}866$, $\cos 45^\circ = \frac{\sqrt{2}}{2} \approx 0{,}707$, $\cos 60^\circ = \frac{1}{2} = 0{,}5$, $\cos 90^\circ = 0$. Pamiętaj o wzorze redukcyjnym: $\cos(90^\circ - \beta) = \sin\beta$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o trygonometrii kąta ostrego
  - label: Kąty rozwarte (obrót o 180°)
    text: 'Dla kątów z przedziału $(90^\circ, 180^\circ]$ cosinus przyjmuje wartości **ujemne**: $\cos(180^\circ - \alpha) = -\cos\alpha$, a w szczególności $\cos 180^\circ = -1$. Dlatego odwrócenie ramki na drugą stronę zmienia znak strumienia z $+BS$ na $-BS$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Otwórz lekcję o trygonometrii kąta rozwartego
```

## Doświadczenia Faradaya i prawo indukcji elektromagnetycznej

Prześledź na interaktywnym modelu historyczne doświadczenie Michaela Faradaya. Zwróć szczególną uwagę na dwie rzeczy: kiedy wskazówka galwanometru **w ogóle się wychyla**, oraz od czego zależy **kierunek i wielkość** tego wychylenia.

```scene
experiment: 'Zmień biegun i powtórz ten sam ruch. Jak zmiana znaku strumienia wpłynie na zwrot prądu?'
model: fizyka/magnes-i-cewka
title: 'Doświadczenie Faradaya: magnes, zwojnica, galwanometr'
caption: 'Zwojnica jest połączona ze wskaźnikiem o zerze pośrodku skali (galwanometrem) i z żaróweczką – baterii w obwodzie nie ma. Magnes przesuwasz wzdłuż prowadnicy palcem albo myszą. Wychylenie wskazówki jest liczone z rzeczywistej szybkości zmian strumienia.'
height: 440
controls:
  - id: biegun
    label: Biegun zwrócony do zwojnicy
    type: choice
    value: n
    options:
      - { value: n, label: N }
      - { value: s, label: S }
  - { id: ruch, label: Magnes sam się rusza, type: toggle, value: false }
  - { id: tempo, label: Tempo ruchu, type: slider, min: 0.2, max: 2, step: 0.1, value: 1 }
steps:
  - title: Magnes obok zwojnicy
    text: 'Magnes leży tuż przed zwojnicą, biegunem N w jej stronę. Jego pole przenika zwoje, więc strumień $\Phi$ przez zwojnicę nie jest zerem. Mimo to wskazówka stoi na zerze, a żaróweczka jest ciemna – tak wyglądało dziesięć lat prób Faradaya.'
    state: { scenka: obok, ruch: false, biegun: n, pokaz-pole: false }
  - title: Wsuwamy biegun N
    text: 'Magnes wjeżdża do zwojnicy. Strumień rośnie i **w czasie ruchu** wskazówka się wychyla, a żaróweczka błyska. Zapamiętaj, w którą stronę poszła wskazówka. Gdy magnes staje, wskazówka wraca – pokaz powtarza się co kilka sekund.'
    state: { scenka: wsun, ruch: false, biegun: n, pokaz-pole: false }
  - title: Wysuwamy biegun N
    text: 'Teraz magnes wyjeżdża. Strumień maleje, więc $\Delta\Phi$ ma przeciwny znak niż przy wsuwaniu. Porównaj kierunek wychylenia wskazówki z poprzednim krokiem.'
    state: { scenka: wysun, ruch: false, biegun: n, pokaz-pole: false }
  - title: Powoli
    text: 'Magnes jeździ tam i z powrotem w wolnym tempie. Ta sama zmiana strumienia $\lvert \Delta\Phi \rvert$ rozkłada się na długi czas $\Delta t$, więc ułamek $\frac{\lvert \Delta\Phi \rvert}{\Delta t}$ jest mały: wskazówka wychyla się słabo, a żaróweczka ledwie świeci.'
    state: { scenka: tam-i-z-powrotem, ruch: false, tempo: 0.4, biegun: n, pokaz-pole: false }
  - title: Szybko
    text: 'Ten sam ruch, ale w pięć razy krótszym czasie. Zmiana strumienia jest taka sama, $\Delta t$ pięć razy mniejsze – napięcie indukcyjne jest pięć razy większe. Wskazówka wychyla się znacznie mocniej, a żaróweczka świeci wyraźnie jaśniej.'
    state: { scenka: tam-i-z-powrotem, ruch: false, tempo: 2, biegun: n, pokaz-pole: false }
  - title: Odwracamy magnes
    text: 'Do zwojnicy wjeżdża biegun **S**. Linie pola przechodzą teraz przez zwoje w przeciwną stronę, więc ten sam ruch daje zmianę strumienia o przeciwnym znaku. Porównaj wychylenie wskazówki z krokiem „Wsuwamy biegun N”.'
    state: { scenka: wsun, ruch: false, biegun: s, pokaz-pole: false }
  - title: Twoja kolej
    text: 'Przesuwaj magnes samodzielnie: raz powoli, raz gwałtownie, potem zatrzymaj go w środku zwojnicy. Sprawdź każdą z pięciu prób opisanych niżej – i to, kiedy wskazówka stoi na zerze, choć magnes jest tuż przy zwojach.'
    state: { scenka: swobodnie, ruch: false, biegun: n, pokaz-pole: false }
parts:
  - id: cewka
    name: Zwojnica
    text: 'Kilkanaście zwojów połączonych szeregowo. W każdym indukuje się napięcie, a napięcia zwojów się dodają – stąd czynnik $N$ w prawie Faradaya.'
  - id: magnes
    name: Magnes sztabkowy
    text: 'Źródło strumienia magnetycznego przez zwojnicę. Fioletowe linie to jego pole; im bliżej zwojów, tym więcej linii je przenika.'
  - id: wskaznik
    name: Galwanometr
    text: 'Czuły wskaźnik prądu z zerem pośrodku. Wychylenie jest proporcjonalne do napięcia indukcyjnego, a jego strona mówi o kierunku prądu.'
  - id: zarowka
    name: Żaróweczka
    text: 'Jej jasność rośnie z kwadratem napięcia indukcyjnego. Energia światła pochodzi z pracy wykonanej przy przesuwaniu magnesu.'
  - id: elektrony
    name: Elektrony w obwodzie
    text: 'Gdy strumień się zmienia, ruszają jednocześnie w całym obwodzie; przy odwrotnej zmianie strumienia płyną w przeciwną stronę.'
```

W laboratorium szkolnym zjawisko indukcji demonstruje się w dwóch uzupełniających się wariantach, które pokazują, że do wzbudzenia prądu nie potrzeba nawet ruchu mechanicznego – wystarczy sama zmiana pola magnetycznego w czasie.

```callout
kind: doswiadczenie
title: 'Doświadczenie: dwa pokazy indukcji Faradaya – ruch magnesu oraz włączanie elektromagnesu'
text: |
  **Cel doświadczenia:** zbadanie warunków powstawania prądu indukcyjnego w zamkniętej zwojnicy oraz ustalenie, od jakich czynników zależą jego wartość i kierunek.

  **Układ pomiarowy i rozdzielczość przyrządów:**
  - Zwojnica robocza ($N_2 = 600$ zwojów) podłączona do czułego galwanometru (lub mikroamperomierza analogowego z zerem pośrodku skali, o działce elementarnej np. $10\ \mu\text{A}$ – dzięki zeru pośrodku natychmiast widać zmianę kierunku prądu).
  - Silny magnes sztabkowy z oznaczonymi biegunami N i S.
  - W części II: druga zwojnica (elektromagnes o $N_1 = 300$ zwojach z rdzeniem z miękkiego żelaza) wsunięta współosiowo obok lub do wnętrza zwojnicy roboczej i zasilana ze szkolnego zasilacza napięcia stałego $6\ \text{V}$ przez wyłącznik i opornik suwakowy (reostat).

  **Zmienne badane w dwóch próbach:**
  - *Próba A (ruch magnesu):* zmieniamy prędkość przesuwania magnesu (powoli / szybko), kierunek ruchu (wsuwanie / wysuwanie) oraz biegun skierowany ku zwojnicy (N / S), a także sprawdzamy położenie spoczynkowe magnesu wewnątrz zwojnicy. Mierzymy maksymalne wychylenie wskazówki galwanometru i jego znak ($+$ lub $-$).
  - *Próba B (zmiana pola bez ruchu):* obie zwojnice pozostają nieruchome. Zamykamy wyłącznik w obwodzie elektromagnesu, utrzymujemy stały prąd przez kilka sekund, zmieniamy prąd suwakiem reostatu, a następnie otwieramy wyłącznik. Obserwujemy wskazania galwanometru w zwojnicy roboczej.

  **Zasady bezpieczeństwa (BHP):** stosujemy bezpieczne napięcie zasilacza (nie wyższe niż $12\ \text{V}$), unikamy gwałtownego zderzania magnesów neodymowych (ryzyko przytrzaśnięcia palców lub odprysku kruchej powłoki) oraz nie przekraczamy dopuszczalnego prądu uzwojeń elektromagnesu.

  **Opracowanie obserwacji i wnioski:**
  1. Gdy magnes spoczywa wewnątrz zwojnicy lub gdy przez nieruchomy elektromagnes płynie stały prąd, galwanometr wskazuje **dokładnie zero** – samo istnienie pola magnetycznego nie wzbudza prądu.
  2. Wskazówka wychyla się wyłącznie wtedy, gdy zmienia się strumień magnetyczny $\Phi$ przez zwojnicę (ruch magnesu, włączenie/wyłączenie prądu w elektromagnesie lub przesuwanie suwaka reostatu).
  3. Większa szybkość ruchu magnesu (krótszy czas $\Delta t$ tej samej zmiany $\Delta\Phi$) daje wyraźnie większe wychylenie wskazówki.
  4. Zmiana kierunku ruchu (wysuwanie zamiast wsuwania), odwrócenie bieguna magnesu albo wyłączenie prądu zamiast włączenia odwraca znak wychylenia wskazówki, czyli **odwraca kierunek prądu indukcyjnego**.
```

Wszystkie te obserwacje zamyka jedno z najważniejszych praw fizyki – **prawo indukcji elektromagnetycznej Faradaya**. Jeśli przez zamkniętą pętlę (lub zwojnicę o $N$ jednakowych zwojach połączonych szeregowo) zmienia się strumień magnetyczny o $\Delta\Phi$ w czasie $\Delta t$, to w pętli indukuje się siła elektromotoryczna $\mathcal{E}_{\text{ind}}$:

$$
\mathcal{E}_{\text{ind}} = -N\,\frac{\Delta\Phi}{\Delta t}
$$

(W przypadku gdy szybkość zmian strumienia nie jest stała, iloraz $\frac{\Delta\Phi}{\Delta t}$ wyznacza **średnią** siłę elektromotoryczną indukcji w przedziale czasu $\Delta t$, a dla małych $\Delta t$ – wartość chwilową jako nachylenie stycznej do wykresu $\Phi(t)$.)

Sprawdźmy jednostki SI we wzorze Faradaya, aby upewnić się, że prawa strona rzeczywiście ma wymiar wolta ($\text{V}$):

$$
\begin{gathered}
\left[\frac{\Delta\Phi}{\Delta t}\right] = \frac{\text{Wb}}{\text{s}} = \frac{\text{T}\cdot\text{m}^2}{\text{s}} = \frac{\text{N}}{\text{A}\cdot\text{m}}\cdot\frac{\text{m}^2}{\text{s}} \\
= \frac{\text{N}\cdot\text{m}}{\text{A}\cdot\text{s}} = \frac{\text{J}}{\text{C}} = \text{V}
\end{gathered}
$$

Zauważ, jak pięknie wzór $\Phi = B S \cos\alpha$ pokazuje dokładnie **trzy sposoby** wywołania siły elektromotorycznej indukcji w obwodzie:
1. **Zmiana wartości indukcji $B(t)$** przy stałych $S$ i $\alpha$ (np. wsuwanie magnesu, włączanie elektromagnesu, działanie transformatora): $\Delta\Phi = \Delta B \cdot S \cos\alpha$.
2. **Zmiana pola powierzchni $S(t)$** przy stałych $B$ i $\alpha$ (np. przesuwanie metalowego pręta po szynach lub ściskanie giętkiej pętli): $\Delta\Phi = B \cdot \Delta S \cdot \cos\alpha$.
3. **Zmiana kąta $\alpha(t)$** przy stałych $B$ i $S$ (np. obracanie ramki w prądnicy prądu przemiennego!): $\Delta\Phi = B S (\cos\alpha_2 - \cos\alpha_1)$.

Jeżeli zwojnica tworzy zamknięty obwód o całkowitym oporze elektrycznym $R$ (obejmującym opór drutu zwojnicy i dołączonego odbiornika, przy zaniedbaniu indukcyjności własnej obwodu), to na mocy prawa Ohma popłynie w niej prąd indukcyjny o średnim natężeniu:

$$
I_{\text{śr}} = \frac{|\mathcal{E}_{\text{ind}}|}{R} = \frac{N}{R}\,\frac{|\Delta\Phi|}{\Delta t}
$$

Z powyższego wzoru na średnie natężenie prądu indukcyjnego wynika zaskakująco prosta zależność na **całkowity ładunek elektryczny $\Delta q$**, jaki przepłynie przez przekrój przewodu podczas zmiany strumienia o $\Delta\Phi$:

$$
\Delta q = I_{\text{śr}} \cdot \Delta t = \frac{N\,|\Delta\Phi|}{R\,\Delta t}\cdot\Delta t = \frac{N\,|\Delta\Phi|}{R}
$$

Czas $\Delta t$ skraca się całkowicie! Oznacza to, że całkowity ładunek przepływający przez obwód podczas wysunięcia magnesu albo obrócenia ramki **nie zależy od tego, jak szybko wykonasz ten ruch** – zależy wyłącznie od liczby zwojów $N$, całkowitej zmiany strumienia $|\Delta\Phi|$ i oporu $R$. Szybszy ruch wywoła większy prąd płynący przez krótszy czas, a wolniejszy ruch – mniejszy prąd płynący przez dłuższy czas, lecz iloczyn $I_{\text{śr}}\Delta t$ pozostanie taki sam!

```recap
title: Narzędzie matematyczne – nachylenie wykresu jako szybkość zmian
prompt: Gdy w zadaniu maturalnym podano wykres zależności $B(t)$ lub $\Phi(t)$, siłę elektromotoryczną indukcji odczytujesz bezpośrednio z nachylenia odcinków wykresu.
tabs:
  - label: Nachylenie prostej a szybkość zmian
    text: 'Na wykresie funkcji liniowej $B(t)$ nachylenie prostej to iloraz $\frac{\Delta B}{\Delta t} = \frac{B_2 - B_1}{t_2 - t_1}$. Im bardziej stromy odcinek wykresu $\Phi(t)$, tym większa wartość $|\mathcal{E}_{\text{ind}}|$; na odcinku poziomym ($\Delta\Phi = 0$) siła elektromotoryczna wynosi dokładnie zero!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: Wróć do analizy nachylenia wykresów
  - label: Jednostki i przedrostki SI
    text: 'Pamiętaj o przeliczeniu pól powierzchni przed wstawieniem do $\Phi = BS\cos\alpha$: $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$, $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$, a przedrostek mili oznacza $1\ \text{mWb} = 10^{-3}\ \text{Wb}$ oraz $1\ \text{mT} = 10^{-3}\ \text{T}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Wróć do jednostek i przedrostków SI
```

## Reguła Lenza – skąd minus we wzorze Faradaya i jak bezbłędnie wyznaczyć kierunek prądu?

Dlaczego w prawie Faradaya $\mathcal{E}_{\text{ind}} = -N\frac{\Delta\Phi}{\Delta t}$ stoi znak **minus**? Wyobraźmy sobie na chwilę świat, w którym obowiązywałby znak **plus**. Gdyby zbliżyć biegun N magnesu do zwojnicy, a prąd indukcyjny płynąłby w stronę *wspomagającą* wzrost strumienia, to zwojnica od strony magnesu wytworzyłaby biegun S. Ten biegun S przyciągnąłby magnes jeszcze mocniej do środka, przez co magnes przyspieszałby sam z siebie, strumień rósłby coraz szybciej, a w przewodzie wydzielałoby się coraz więcej ciepła Joule'a-Lenza! Otrzymalibyśmy darmową energię kinetyczną i darmowe ciepło z niczego – jawne złamanie **zasady zachowania energii**.

W rzeczywistym świecie znak minus wyraża **regułę Lenza** (sformułowaną przez Heinricha Lenza w 1834 roku): **prąd indukcyjny płynie zawsze w takim kierunku, że wytwarzane przez niego własne pole magnetyczne $\vec{B}_{\text{ind}}$ przeciwdziała przyczynie, która ten prąd wywołała – czyli przeciwdziała ZMIANIE strumienia magnetycznego $\Delta\Phi$**.

Zwróć uwagę na słowo kluczowe: prąd indukcyjny przeciwdziała **zmianie** strumienia, a nie samemu strumieniowi! Gdy strumień zewnętrzny rośnie, pole indukcyjne osłabia go; gdy strumień zewnętrzny maleje, pole indukcyjne podtrzymuje go, broniąc przed spadkiem.

```callout
kind: zapamietaj
title: 'Czterokrokowy niezawodny przepis na kierunek prądu indukcyjnego (reguła Lenza)'
text: |
  Aby nigdy nie pomylić kierunku prądu indukcyjnego w pętli lub zwojnicy, wykonuj zawsze te cztery kroki po kolei:

  1. **Ustal zwrot zewnętrznego pola $\vec{B}_{\text{zewn}}$** przechodzącego przez wnętrze ramki (np. „przed kartkę – ku obserwatorowi $\odot$” albo „za kartkę – w głąb $\otimes$”).
  2. **Sprawdź, czy strumień $\Phi$ tego pola rośnie, czy maleje** (np. magnes zbliża się $\implies \Phi$ rośnie; magnes oddala się albo prąd w elektromagnesie słabnie $\implies \Phi$ maleje).
  3. **Wyznacz zwrot własnego pola indukcyjnego $\vec{B}_{\text{ind}}$** wewnątrz ramki:
     - jeżeli strumień $\Phi$ **rośnie**, wektor $\vec{B}_{\text{ind}}$ ma zwrot **przeciwny** do $\vec{B}_{\text{zewn}}$ (hamuje wzrost),
     - jeżeli strumień $\Phi$ **maleje**, wektor $\vec{B}_{\text{ind}}$ ma zwrot **zgodny** z $\vec{B}_{\text{zewn}}$ (podtrzymuje zanikające pole).
  4. **Zastosuj regułę prawej dłoni dla pętli z prądem:** ustaw kciuk prawej dłoni zgodnie ze zwrotem wyznaczonego wektora $\vec{B}_{\text{ind}}$; zgięte cztery palce wskażą dokładny kierunek przepływu prądu indukcyjnego $I_{\text{ind}}$ w ramce!
```

Teraz możemy precyzyjnie wyjaśnić zagadkę ze wstępu lekcji! Gdy magnes spada przez ścianki miedzianej rurki, poniżej niego strumień pola magnetycznego rośnie, a powyżej niego maleje. W grubej ściance miedzi indukują się zamknięte pętle prądu, zwane **prądami wirowymi**. Zgodnie z regułą Lenza prądy wirowe poniżej magnesu wytwarzają pole odpychające opadający magnes do góry, a prądy wirowe powyżej magnesu – pole przyciągające go w górę. Obie siły magnetyczne hamują spadek magnesu, a utracona w ruchu ustalonym energia potencjalna grawitacji zamienia się w ciepło ogrzewające miedzianą rurkę. Ten sam mechanizm wykorzystuje się w bezstykowych hamulcach elektrodynamicznych w pociągach dużych prędkości i kolejkach górskich oraz w kuchenkach indukcyjnych (gdzie szybkozmienne pole cewki pod szkłem wzbudza prądy wirowe bezpośrednio w dnie stalowego garnka).

## Pręt przesuwany po szynach w polu magnetycznym – dwa wyprowadzenia i bilans energii

Rozważmy jeden z najważniejszych modeli fizyki rozszerzonej. Na dwóch poziomych, równoległych szynach przewodzących (o pomijalnym oporze), rozstawionych na odległość $l$ i zamkniętych na lewym końcu opornikiem o oporze $R$, leży poprzecznie metalowy pręt przewodzący (bez tarcia, o pomijalnym oporze elektrycznym; pomijamy również indukcyjność własną pętli utworzonej przez szyny i pręt). Cały układ znajduje się w jednorodnym, pionowym polu magnetycznym o indukcji $\vec{B}$ prostopadłej do płaszczyzny szyn ($\alpha = 0^\circ$). Przesuwamy pręt w prawo ze stałą prędkością $\vec{v}$ (prostopadłą do pręta i do $\vec{B}$).

Wyprowadźmy wzór na siłę elektromotoryczną indukcji $\mathcal{E}_{\text{ind}}$ na **dwa niezależne sposoby**, aby zobaczyć głęboką jedność praw magnetyzmu.

### Sposób 1: Z prawa indukcji Faradaya

W czasie $\Delta t$ pręt przesuwa się w prawo o odcinek $\Delta x = v \Delta t$. Pole powierzchni prostokątnej pętli utworzonej przez szyny, opornik i pręt zwiększa się o:

$$
\Delta S = l \cdot \Delta x = l v \Delta t
$$

Ponieważ pole $\vec{B}$ jest jednorodne i prostopadłe do płaszczyzny pętli ($\cos 0^\circ = 1$), przyrost strumienia magnetycznego wynosi $\Delta\Phi = B \cdot \Delta S = B l v \Delta t$. Podstawiając tę zmianę do prawa Faradaya (dla pojedynczej pętli $N = 1$):

$$
|\mathcal{E}_{\text{ind}}| = \frac{|\Delta\Phi|}{\Delta t} = \frac{B l v \Delta t}{\Delta t} = B l v
$$

### Sposób 2: Z siły Lorentza działającej na elektrony swobodne w otwartym pręcie

Wyobraź sobie ten sam metalowy pręt o długości $l$ poruszający się z prędkością $\vec{v}$ prostopadle do $\vec{B}$, ale tym razem **odłączony od szyn** (obwód otwarty). Wraz z prętem poruszają się zawarte w nim swobodne elektrony (każdy o ładunku $q = -e$). Na każdy elektron działa magnetyczna siła Lorentza skierowana wzdłuż pręta, o wartości:

$$
F_L = e v B
$$

Siła Lorentza spycha elektrony ku jednemu końcowi pręta, pozostawiając nadmiar ładunku dodatniego na drugim końcu. Wewnątrz pręta powstaje więc jednorodne pole elektrostatyczne o natężeniu $E$, które działa na elektrony siłą elektrostatyczną $F_e = e E$ skierowaną przeciwnie do $F_L$. Przesuwanie ładunków ustaje w chwili równowagi obu sił:

$$
e E = e v B \implies E = v B
$$

Ponieważ pole elektrostatyczne w pręcie jest jednorodne, różnica potencjałów (napięcie, a zarazem siła elektromotoryczna otwartego pręta) między jego końcami wynosi:

$$
U = E \cdot l = B l v
$$

Oba niezależne wyprowadzenia dają dokładnie ten sam wynik: $\mathcal{E}_{\text{ind}} = B l v$! (Gdyby pręt poruszał się pod kątem $\gamma$ do kierunku pola $\vec{B}$ lub skośnie, w ogólnym wzorze pojawia się odpowiedni sinus kąta między $\vec{v}$ a $\vec{B}$ oraz składowa długości prostopadła do ruchu.)

### Dowód zasady zachowania energii w pręcie na szynach

Zamknijmy ponownie obwód przez opornik $R$. Przez pręt i opornik płynie prąd indukcyjny o natężeniu:

$$
I = \frac{|\mathcal{E}_{\text{ind}}|}{R} = \frac{B l v}{R}
$$

Ale uwaga! Pręt znajduje się w polu magnetycznym $\vec{B}$ i płynie w nim teraz prąd $I$ – natychmiast pojawia się więc **siła elektrodynamiczna** $\vec{F}_{\text{ham}}$ działająca na pręt! Zgodnie z regułą Lenza (i po sprawdzeniu regułą lewej dłoni) siła ta skierowana jest **przeciwnie do prędkości $\vec{v}$** – hamuje pręt. Jej wartość wynosi:

$$
F_{\text{ham}} = B I l = B \cdot \frac{B l v}{R} \cdot l = \frac{B^2 l^2 v}{R}
$$

Aby pręt poruszał się ze **stałą prędkością** $v$ ($a = 0$), siła zewnętrzna ciągnąca pręt musi dokładnie równoważyć magnetyczną siłę hamującą: $F_{\text{zewn}} = F_{\text{ham}} = \frac{B^2 l^2 v}{R}$. Policzmy teraz moc mechaniczną dostarczaną przez siłę zewnętrzną oraz moc cieplną wydzielaną w oporniku $R$:

$$
P_{\text{mech}} = F_{\text{zewn}} \cdot v = \frac{B^2 l^2 v}{R} \cdot v = \frac{B^2 l^2 v^2}{R}
$$

$$
P_{\text{ciepl}} = I^2 R = \left(\frac{B l v}{R}\right)^2 \cdot R = \frac{B^2 l^2 v^2}{R}
$$

Otrzymaliśmy ścisłą równość $P_{\text{mech}} = P_{\text{ciepl}}$! Pole magnetyczne nie jest więc źródłem energii – działa jedynie jako przetwornik, który zamienia pracę mechaniczną wykonaną przy ciągnięciu pręta w energię prądu elektrycznego i ciepło wydzielane w oporniku.

```scene
experiment: 'Prześledź wjazd, środek i wyjazd. Znajdź odcinek, na którym strumień jest największy, ale prąd nie płynie.'
model: fizyka/ramka-w-polu
title: 'Pole jest stałe. Kiedy popłynie prąd?'
caption: 'Ramka 30 cm × 20 cm jedzie w prawo z szybkością 0,50 m/s. Pas pola 0,80 T ma szerokość 50 cm. Pionowa kreska łączy prawy bok ramki z chwilą na wykresach modułu strumienia i prądu. Dodatni zwrot obiegu jest przeciwny do ruchu wskazówek zegara. Na idealnie ostrych granicach pochodna strumienia nie istnieje.'
height: 434
start: steps
controls:
  - { id: 'polozenie', playbackSeconds: 4, label: 'Prawy bok', type: 'slider', min: 0, max: 80, step: 1, unit: 'cm', value: 18 }
steps:
  - title: 'Wjazd'
    text: 'Rośnie część powierzchni w polu. Prąd płynie przeciwnie do ruchu wskazówek zegara i wytwarza pole skierowane do nas.'
    state: { polozenie: 18 }
  - title: 'Cała ramka w polu'
    text: 'Strumień ma największą wartość bezwzględną, lecz pozostaje stały. Dlatego siła elektromotoryczna wynosi zero.'
    state: { polozenie: 40 }
  - title: 'Wyjazd'
    text: 'Pole obejmuje coraz mniejszą część ramki. Zobacz, jak zmienił się zwrot prądu w górnym boku.'
    state: { polozenie: 62 }
```

## Przykłady rozwiązane krok po kroku

Przeanalizuj trzy klasyczne zadania rachunkowe obejmujące wszystkie trzy sposoby zmiany strumienia magnetycznego: zmianę pola $B(t)$, zmianę powierzchni $S(t)$ przez ruch pręta oraz obrót ramki o kąt $\alpha$.

```derivation
title: 'Przykład 1 – Zwojnica w liniowo rosnącym polu magnetycznym i kierunek prądu'
intro: 'Dane: płaska zwojnica licząca $N = 200$ zwojów o polu powierzchni pojedynczego zwoju $S = 25\ \text{cm}^2$ i całkowitym oporze obwodu $R = 4{,}0\ \Omega$ leży w płaszczyźnie rysunku. Linie jednorodnego pola magnetycznego $\vec{B}$ są skierowane prostopadle za płaszczyznę rysunku ($\otimes$), czyli kąt z normalną wynosi $\alpha = 0^\circ$. W przedziale czasu $\Delta t = 0{,}20\ \text{s}$ wartość indukcji rośnie jednostajnie od $B_1 = 0{,}10\ \text{T}$ do $B_2 = 0{,}50\ \text{T}$. Oblicz: a) zmianę strumienia magnetycznego $\Delta\Phi$ przez jeden zwój, b) wartość siły elektromotorycznej indukcji $|\mathcal{E}_{\text{ind}}|$ oraz natężenie prądu $I$, c) określ kierunek przepływu prądu indukcyjnego (zgodnie czy przeciwnie do ruchu wskazówek zegara).'
idea: 'Przeliczamy pole $S$ na metry kwadratowe, obliczamy przyrost strumienia $\Delta\Phi = (B_2 - B_1) S \cos 0^\circ$, następnie wyznaczamy SEM z prawa Faradaya i prąd z prawa Ohma. Na koniec stosujemy czterokrokową procedurę reguły Lenza.'
parts:
  - label: 'a) Zmiana strumienia magnetycznego przez jeden zwój'
    task: '\Delta\Phi = (B_2 - B_1) S \cos\alpha'
    steps:
      - text: 'Przeliczamy pole powierzchni zwoju $S = 25\ \text{cm}^2$ na jednostkę podstawową układu SI ($\text{m}^2$):'
        eq: 'S = 25\ \text{cm}^2 = 25 \cdot 10^{-4}\ \text{m}^2 = 2{,}5 \cdot 10^{-3}\ \text{m}^2'
        op: 'Zapisujemy przyrost strumienia $\Delta\Phi = \Phi_2 - \Phi_1$ przy stałym polu $S$ i kącie $\alpha = 0^\circ$'
        why: 'Płaszczyzna zwoju jest prostopadła do linii pola $\vec{B}$, więc normalna $\vec{n}$ jest równoległa do $\vec{B}$ i $\cos 0^\circ = 1$.'
      - eq: '\begin{gathered} \Delta\Phi = B_2 S \cos 0^\circ - B_1 S \cos 0^\circ \\ \Delta\Phi = (B_2 - B_1) S \end{gathered}'
        op: 'Podstawiamy $B_1 = 0{,}10\ \text{T}$, $B_2 = 0{,}50\ \text{T}$ oraz $S = 2{,}5 \cdot 10^{-3}\ \text{m}^2$'
        why: 'Kontrola jednostek: $\text{T}\cdot\text{m}^2 = \text{Wb}$ (weber).'
      - eq: '\begin{gathered} \Delta\Phi = (0{,}50\ \text{T} - 0{,}10\ \text{T}) \cdot 2{,}5 \cdot 10^{-3}\ \text{m}^2 \\ \Delta\Phi = 0{,}40\ \text{T} \cdot 2{,}5 \cdot 10^{-3}\ \text{m}^2 \end{gathered}'
        op: 'Wykonujemy mnożenie ($0{,}40 \cdot 2{,}5 = 1{,}0$)'
        why: 'Otrzymujemy dodatnią zmianę strumienia, co potwierdza jego wzrost.'
    final: '\Delta\Phi = 1{,}0 \cdot 10^{-3}\ \text{Wb} = 1{,}0\ \text{mWb}'
  - label: 'b) Siła elektromotoryczna indukcji i natężenie prądu'
    task: '|\mathcal{E}_{\text{ind}}| = N\frac{|\Delta\Phi|}{\Delta t}, \quad I = \frac{|\mathcal{E}_{\text{ind}}|}{R}'
    steps:
      - text: 'Ponieważ indukcja rośnie jednostajnie w czasie, szybkość zmian strumienia jest stała, a wartość SEM indukcji w zwojnicy o $N$ zwojach wyznaczamy z prawa Faradaya:'
        eq: '|\mathcal{E}_{\text{ind}}| = N\,\frac{|\Delta\Phi|}{\Delta t}'
        op: 'Podstawiamy $N = 200$, $|\Delta\Phi| = 1{,}0 \cdot 10^{-3}\ \text{Wb}$ oraz $\Delta t = 0{,}20\ \text{s}$'
        why: 'Kontrola jednostek: $\frac{\text{Wb}}{\text{s}} = \text{V}$ (wolt).'
      - eq: '\begin{gathered} |\mathcal{E}_{\text{ind}}| = 200 \cdot \frac{1{,}0 \cdot 10^{-3}\ \text{Wb}}{0{,}20\ \text{s}} \\ |\mathcal{E}_{\text{ind}}| = 200 \cdot 5{,}0 \cdot 10^{-3}\ \text{V} = 1{,}0\ \text{V} \end{gathered}'
        op: 'Obliczamy natężenie prądu indukcyjnego z prawa Ohma $I = \frac{|\mathcal{E}_{\text{ind}}|}{R}$'
        why: 'Zamknięta zwojnica o oporze $R = 4{,}0\ \Omega$ zachowuje się jak obwód ze źródłem o SEM równej $1{,}0\ \text{V}$.'
      - eq: 'I = \frac{1{,}0\ \text{V}}{4{,}0\ \Omega}'
        op: 'Wykonujemy dzielenie ($\frac{\text{V}}{\Omega} = \text{A}$)'
        why: 'Otrzymujemy stałe natężenie prądu płynącego przez cały czas narastania pola.'
    final: '|\mathcal{E}_{\text{ind}}| = 1{,}0\ \text{V}, \quad I = 0{,}25\ \text{A}'
  - label: 'c) Kierunek prądu indukcyjnego z reguły Lenza'
    task: '\vec{B}_{\text{zewn}}\ (\otimes)\ \text{rośnie} \implies \vec{B}_{\text{ind}}\ (\odot)'
    steps:
      - text: 'Stosujemy kolejno cztery kroki reguły Lenza: (1) zewnętrzne pole $\vec{B}_{\text{zewn}}$ skierowane jest za płaszczyznę rysunku ($\otimes$), (2) wartość $B$ rośnie, więc strumień $\Phi$ rośnie.'
        eq: '\begin{gathered} \vec{B}_{\text{zewn}}\ (\otimes)\ \text{rośnie} \\ \implies \vec{B}_{\text{ind}} \text{ skierowane przed płaszczyznę } (\odot) \end{gathered}'
        op: 'Stosujemy regułę prawej dłoni dla pętli z prądem: kciuk kierujemy w stronę obserwatora ($\odot$)'
        why: 'Zgięte cztery palce prawej dłoni owijają się wokół zwojnicy w kierunku przeciwnym do ruchu wskazówek zegara.'
    final: '\text{Prąd płynie przeciwnie do ruchu wskazówek zegara}'
result: 'Zmiana strumienia przez jeden zwój wynosi $1{,}0\ \text{mWb}$, siła elektromotoryczna indukcji ma wartość $1{,}0\ \text{V}$, a w zwojnicy płynie prąd o natężeniu $0{,}25\ \text{A}$ w kierunku przeciwnym do ruchu wskazówek zegara.'
```

```derivation
prediction:
  question: 'Pręt porusza się dwa razy szybciej przy stałym oporze obwodu i stałym polu. Jak zmieni się moc grzania?'
  choices:
    - label: 'Podwoi się'
      correct: false
      feedback: 'Podwoi się napięcie indukowane. W iloczynie mocy $UI$ wzrośnie też drugi czynnik.'
    - label: 'Wzrośnie czterokrotnie'
      correct: true
      feedback: 'Dwukrotna szybkość daje dwa razy większą SEM $Blv$, zatem dwa razy większy prąd. W $P=I^2R$ prąd występuje w kwadracie.'
title: 'Przykład 2 – Pręt ciągnięty po szynach: SEM, siła hamująca i bilans mocy'
intro: 'Dane: metalowy pręt ślizga się bez tarcia po dwóch równoległych poziomych szynach odległych od siebie o $l = 0{,}50\ \text{m}$, połączonych na jednym końcu opornikiem $R = 2{,}5\ \Omega$ (opór pręta i szyn pomijamy). Cały układ umieszczono w jednorodnym, pionowym polu magnetycznym o indukcji $B = 0{,}80\ \text{T}$. Pręt jest ciągnięty poziomo ze stałą prędkością $v = 5{,}0\ \text{m/s}$. Oblicz: a) wartość SEM indukcji i natężenie prądu w obwodzie, b) wartość siły zewnętrznej $F_{\text{zewn}}$ potrzebnej do utrzymania stałej prędkości, c) moc mechaniczną siły zewnętrznej oraz moc cieplną wydzielaną na oporniku.'
idea: 'Korzystamy kolejno ze wzoru na SEM poruszającego się pręta $\mathcal{E} = Blv$, prawa Ohma $I = \frac{\mathcal{E}}{R}$, wzoru na siłę elektrodynamiczną $F_{\text{ham}} = BIl$ oraz bilansu mocy $P_{\text{mech}} = F_{\text{zewn}} v$ i $P_{\text{ciepl}} = I^2 R$.'
parts:
  - label: 'a) Siła elektromotoryczna indukcji i natężenie prądu'
    task: '|\mathcal{E}_{\text{ind}}| = B l v, \quad I = \frac{|\mathcal{E}_{\text{ind}}|}{R}'
    steps:
      - text: 'Pręt o długości $l$ porusza się prostopadle do jednorodnego pola $\vec{B}$ z prędkością $v$, więc wzór na wartość siły elektromotorycznej ma postać:'
        eq: '|\mathcal{E}_{\text{ind}}| = B l v'
        op: 'Sprawdzamy jednostki SI i podstawiamy $B = 0{,}80\ \text{T}$, $l = 0{,}50\ \text{m}$, $v = 5{,}0\ \text{m/s}$'
        why: 'Jednostki: $\text{T}\cdot\text{m}\cdot\frac{\text{m}}{\text{s}} = \frac{\text{T}\cdot\text{m}^2}{\text{s}} = \frac{\text{Wb}}{\text{s}} = \text{V}$.'
      - eq: '\begin{gathered} |\mathcal{E}_{\text{ind}}| = 0{,}80\ \text{T} \cdot 0{,}50\ \text{m} \cdot 5{,}0\ \text{m/s} \\ |\mathcal{E}_{\text{ind}}| = 0{,}40 \cdot 5{,}0\ \text{V} = 2{,}0\ \text{V} \end{gathered}'
        op: 'Obliczamy natężenie prądu z prawa Ohma dla opornika $R = 2{,}5\ \Omega$'
        why: 'Pomijamy opór pręta i szyn, więc cały spadek napięcia przypada na opornik $R$.'
      - eq: 'I = \frac{|\mathcal{E}_{\text{ind}}|}{R} = \frac{2{,}0\ \text{V}}{2{,}5\ \Omega}'
        op: 'Wykonujemy dzielenie'
        why: 'Otrzymujemy natężenie prądu płynącego w zamkniętej pętli.'
    final: '|\mathcal{E}_{\text{ind}}| = 2{,}0\ \text{V}, \quad I = 0{,}80\ \text{A}'
  - label: 'b) Siła zewnętrzna równoważąca siłę hamującą'
    task: 'F_{\text{zewn}} = F_{\text{ham}} = B I l'
    steps:
      - text: 'Skoro pręt porusza się ruchem jednostajnym ($a = 0$) i brak tarcia, siła zewnętrzna musi równoważyć magnetyczną siłę elektrodynamiczną hamującą pręt:'
        eq: 'F_{\text{zewn}} = F_{\text{ham}} = B I l'
        op: 'Sprawdzamy jednostki i podstawiamy $B = 0{,}80\ \text{T}$, $I = 0{,}80\ \text{A}$, $l = 0{,}50\ \text{m}$'
        why: 'Jednostki: $\text{T}\cdot\text{A}\cdot\text{m} = \frac{\text{N}}{\text{A}\cdot\text{m}}\cdot\text{A}\cdot\text{m} = \text{N}$.'
      - eq: '\begin{gathered} F_{\text{zewn}} = 0{,}80\ \text{T} \cdot 0{,}80\ \text{A} \cdot 0{,}50\ \text{m} \\ F_{\text{zewn}} = 0{,}64 \cdot 0{,}50\ \text{N} \end{gathered}'
        op: 'Wykonujemy mnożenie'
        why: 'Wartość $0{,}32\ \text{N}$ można też skontrolować ze wzoru $F = \frac{B^2 l^2 v}{R} = \frac{0{,}64 \cdot 0{,}25 \cdot 5{,}0}{2{,}5}\ \text{N} = 0{,}32\ \text{N}$.'
    final: 'F_{\text{zewn}} = 0{,}32\ \text{N}'
  - label: 'c) Weryfikacja bilansu mocy mechanicznej i cieplnej'
    task: 'P_{\text{mech}} = F_{\text{zewn}} v, \quad P_{\text{ciepl}} = I^2 R'
    steps:
      - text: 'Zapisujemy wzory na moc mechaniczną siły zewnętrznej ciągnącej pręt oraz na moc cieplną wydzielaną w oporniku:'
        eq: 'P_{\text{mech}} = F_{\text{zewn}} \cdot v, \qquad P_{\text{ciepl}} = I^2 R'
        op: 'Podstawiamy $F_{\text{zewn}} = 0{,}32\ \text{N}$, $v = 5{,}0\ \text{m/s}$, $I = 0{,}80\ \text{A}$ oraz $R = 2{,}5\ \Omega$'
        why: 'Kontrola jednostek: $\text{N}\cdot\text{m/s} = \text{J/s} = \text{W}$ oraz $\text{A}^2\cdot\Omega = \text{W}$.'
      - eq: '\begin{gathered} P_{\text{mech}} = 0{,}32\ \text{N} \cdot 5{,}0\ \text{m/s} \\ P_{\text{ciepl}} = (0{,}80\ \text{A})^2 \cdot 2{,}5\ \Omega = 0{,}64\ \text{A}^2 \cdot 2{,}5\ \Omega \end{gathered}'
        op: 'Wykonujemy mnożenie w obu wierszach i porównujemy otrzymane wartości mocy'
        why: 'Dokładna równość $0{,}32 \cdot 5{,}0 = 1{,}6$ oraz $0{,}64 \cdot 2{,}5 = 1{,}6$ potwierdza zachowanie energii w układzie bez tarcia.'
    final: 'P_{\text{mech}} = P_{\text{ciepl}} = 1{,}6\ \text{W}'
result: 'W pręcie indukuje się SEM o wartości $2{,}0\ \text{V}$, płynie prąd $0{,}80\ \text{A}$, utrzymanie stałej prędkości wymaga siły zewnętrznej $0{,}32\ \text{N}$, a cała dostarczana moc mechaniczna ($1{,}6\ \text{W}$) zamienia się w ciepło w oporniku.'
```

```derivation
title: 'Przykład 3 – Obrót ramki o 90°: średnia SEM i całkowity ładunek'
intro: 'Dane: płaska cewka o $N = 50$ zwojach, polu powierzchni jednego zwoju $S = 40\ \text{cm}^2$ i oporze całkowitym $R = 6{,}0\ \Omega$ znajduje się w jednorodnym polu magnetycznym o indukcji $B = 0{,}60\ \text{T}$. Początkowo płaszczyzna cewki jest prostopadła do linii pola ($\alpha_1 = 0^\circ$). W czasie $\Delta t = 0{,}040\ \text{s}$ cewkę obrócono o $90^\circ$, tak że jej płaszczyzna ustawiła się równolegle do linii pola ($\alpha_2 = 90^\circ$). Oblicz średnią wartość SEM indukcji $|\mathcal{E}_{\text{śr}}|$ oraz całkowity ładunek $\Delta q$, który przepłynął przez przekrój przewodu podczas tego obrotu.'
idea: 'Wyznaczamy strumień początkowy $\Phi_1$ i końcowy $\Phi_2$, obliczamy średnią SEM z prawa Faradaya, a następnie całkowity ładunek ze wzoru $\Delta q = \frac{N|\Delta\Phi|}{R}$, pokazując, że nie zależy on od czasu obrotu.'
parts:
  - label: 'a) Średnia wartość siły elektromotorycznej indukcji'
    task: '|\mathcal{E}_{\text{śr}}| = N\,\frac{|\Phi_2 - \Phi_1|}{\Delta t}'
    steps:
      - text: 'Przeliczamy pole zwoju na metry kwadratowe ($S = 40\ \text{cm}^2 = 4{,}0 \cdot 10^{-3}\ \text{m}^2$) i obliczamy strumień przed obrotem ($\alpha_1 = 0^\circ$) oraz po obrocie ($\alpha_2 = 90^\circ$):'
        eq: '\begin{gathered} \Phi_1 = B S \cos 0^\circ = 0{,}60\ \text{T} \cdot 4{,}0 \cdot 10^{-3}\ \text{m}^2 \cdot 1 = 2{,}4 \cdot 10^{-3}\ \text{Wb} \\ \Phi_2 = B S \cos 90^\circ = 0\ \text{Wb} \end{gathered}'
        op: 'Wyznaczamy wartość bezwzględną zmiany strumienia $|\Delta\Phi| = |\Phi_2 - \Phi_1|$'
        why: 'Strumień zmalał od $2{,}4\ \text{mWb}$ do zera, więc $|\Delta\Phi| = 2{,}4 \cdot 10^{-3}\ \text{Wb}$.'
      - eq: '|\Delta\Phi| = |0 - 2{,}4 \cdot 10^{-3}\ \text{Wb}| = 2{,}4 \cdot 10^{-3}\ \text{Wb}'
        op: 'Podstawiamy $N = 50$, $|\Delta\Phi| = 2{,}4 \cdot 10^{-3}\ \text{Wb}$ oraz $\Delta t = 0{,}040\ \text{s}$ do prawa Faradaya'
        why: 'Jednostka: $\frac{\text{Wb}}{\text{s}} = \text{V}$.'
      - eq: '\begin{gathered} |\mathcal{E}_{\text{śr}}| = 50 \cdot \frac{2{,}4 \cdot 10^{-3}\ \text{Wb}}{0{,}040\ \text{s}} \\ |\mathcal{E}_{\text{śr}}| = 50 \cdot 0{,}060\ \text{V} \end{gathered}'
        op: 'Wykonujemy mnożenie'
        why: 'Otrzymujemy średnią siłę elektromotoryczną podczas ćwierćobrotu.'
    final: '|\mathcal{E}_{\text{śr}}| = 3{,}0\ \text{V}'
  - label: 'b) Całkowity ładunek przepływający przez obwód'
    task: '\Delta q = \frac{N|\Delta\Phi|}{R}'
    steps:
      - text: 'Wyprowadzamy wzór na całkowity ładunek $\Delta q$ na literach, łącząc definicję natężenia średniego z prawem Ohma i prawem Faradaya:'
        eq: '\begin{gathered} \Delta q = I_{\text{śr}} \cdot \Delta t = \frac{|\mathcal{E}_{\text{śr}}|}{R} \cdot \Delta t \\ \Delta q = \frac{N\,|\Delta\Phi|}{R\,\Delta t} \cdot \Delta t = \frac{N\,|\Delta\Phi|}{R} \end{gathered}'
        op: 'Sprawdzamy jednostki i podstawiamy $N = 50$, $|\Delta\Phi| = 2{,}4 \cdot 10^{-3}\ \text{Wb}$, $R = 6{,}0\ \Omega$'
        why: 'Jednostki: $\frac{\text{Wb}}{\Omega} = \frac{\text{V}\cdot\text{s}}{\text{V/A}} = \text{A}\cdot\text{s} = \text{C}$. Czas $\Delta t$ skrócił się całkowicie!'
      - eq: '\begin{gathered} \Delta q = \frac{50 \cdot 2{,}4 \cdot 10^{-3}\ \text{Wb}}{6{,}0\ \Omega} \\ \Delta q = \frac{0{,}12\ \text{Wb}}{6{,}0\ \Omega} \end{gathered}'
        op: 'Wykonujemy dzielenie'
        why: 'Ten sam wynik otrzymamy bezpośrednio jako $I_{\text{śr}}\Delta t = \frac{3{,}0\ \text{V}}{6{,}0\ \Omega} \cdot 0{,}040\ \text{s} = 0{,}50\ \text{A} \cdot 0{,}040\ \text{s} = 0{,}020\ \text{C}$.'
    final: '\Delta q = 0{,}020\ \text{C} = 20\ \text{mC}'
result: 'Podczas obrotu cewki średnia siła elektromotoryczna indukcji wynosi $3{,}0\ \text{V}$, a przez przekrój przewodu przepływa ładunek $20\ \text{mC}$ – dokładnie taki sam nawet wtedy, gdyby obrót odbył się dziesięć razy wolniej!'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie na kartce, a dopiero potem rozwiń pełne rozwiązania krok po kroku.

```reveal
title: 'Zadanie 1: Pułapka z kątem – ramka nachylona względem linii pola magnetycznego'
prompt: 'Prostokątna zwojnica licząca $N = 100$ zwojów o bokach $a = 20\ \text{cm}$ i $b = 15\ \text{cm}$ oraz całkowitym oporze $R = 5{,}0\ \Omega$ znajduje się w jednorodnym polu magnetycznym, którego linie tworzą z **płaszczyzną** zwojnicy kąt $\beta = 30^\circ$. W czasie $\Delta t = 0{,}30\ \text{s}$ wartość indukcji magnetycznej zmalała jednostajnie z $B_1 = 0{,}80\ \text{T}$ do $B_2 = 0{,}20\ \text{T}$. Oblicz początkowy i końcowy strumień magnetyczny przez jeden zwój ($\Phi_1, \Phi_2$), wartość siły elektromotorycznej indukcji $|\mathcal{E}_{\text{ind}}|$ oraz natężenie prądu indukcyjnego $I$.'
hint: 'Uważaj na definicję kąta w strumieniu $\Phi = B S \cos\alpha$! W treści podano kąt $\beta = 30^\circ$ między liniami $\vec{B}$ a płaszczyzną ramki, więc kąt między $\vec{B}$ a normalną wynosi $\alpha = 90^\circ - 30^\circ = 60^\circ$ ($\cos 60^\circ = 0{,}50$).'
idea: 'Najpierw przeliczamy wymiary na metry, wyznaczamy kąt z normalną $\alpha = 90^\circ - \beta = 60^\circ$, obliczamy strumienie $\Phi_1$ i $\Phi_2$, a następnie SEM z prawa Faradaya i natężenie prądu z prawa Ohma.'
parts:
  - label: 'a) Pole powierzchni, kąt z normalną oraz strumienie początkowy i końcowy'
    task: '\Phi_1 = B_1 S \cos\alpha, \quad \Phi_2 = B_2 S \cos\alpha'
    steps:
      - text: 'Obliczamy pole powierzchni prostokątnego zwoju w metrach kwadratowych oraz kąt $\alpha$ między wektorem $\vec{B}$ a normalną do płaszczyzny zwojnicy:'
        eq: '\begin{gathered} S = a \cdot b = 0{,}20\ \text{m} \cdot 0{,}15\ \text{m} = 0{,}030\ \text{m}^2 \\ \alpha = 90^\circ - \beta = 90^\circ - 30^\circ = 60^\circ \end{gathered}'
        op: 'Podstawiamy $S = 0{,}030\ \text{m}^2$, $\cos 60^\circ = 0{,}50$ oraz $B_1 = 0{,}80\ \text{T}$, $B_2 = 0{,}20\ \text{T}$ do wzoru $\Phi = B S \cos\alpha$'
        why: 'Kontrola testem granicznym: gdyby $\beta = 0^\circ$ (pole równoległe do płaszczyzny ramki), otrzymalibyśmy $\alpha = 90^\circ$ i $\Phi = 0$ – zgadza się.'
      - eq: '\begin{gathered} \Phi_1 = 0{,}80\ \text{T} \cdot 0{,}030\ \text{m}^2 \cdot 0{,}50 \\ \Phi_2 = 0{,}20\ \text{T} \cdot 0{,}030\ \text{m}^2 \cdot 0{,}50 \end{gathered}'
        op: 'Wykonujemy mnożenie ($\text{T}\cdot\text{m}^2 = \text{Wb}$)'
        why: 'Otrzymujemy wartości strumienia przed i po osłabieniu pola.'
    final: '\Phi_1 = 0{,}012\ \text{Wb} = 12\ \text{mWb}, \quad \Phi_2 = 0{,}0030\ \text{Wb} = 3{,}0\ \text{mWb}'
  - label: 'b) Siła elektromotoryczna indukcji i natężenie prądu'
    task: '|\mathcal{E}_{\text{ind}}| = N\frac{|\Phi_2 - \Phi_1|}{\Delta t}, \quad I = \frac{|\mathcal{E}_{\text{ind}}|}{R}'
    steps:
      - text: 'Obliczamy wartość bezwzględną zmiany strumienia przez jeden zwój:'
        eq: '|\Delta\Phi| = |0{,}0030\ \text{Wb} - 0{,}012\ \text{Wb}| = 0{,}0090\ \text{Wb}'
        op: 'Podstawiamy $N = 100$, $|\Delta\Phi| = 0{,}0090\ \text{Wb}$ oraz $\Delta t = 0{,}30\ \text{s}$ do prawa Faradaya'
        why: 'Jednostka: $\frac{\text{Wb}}{\text{s}} = \text{V}$.'
      - eq: '\begin{gathered} |\mathcal{E}_{\text{ind}}| = 100 \cdot \frac{0{,}0090\ \text{Wb}}{0{,}30\ \text{s}} \\ |\mathcal{E}_{\text{ind}}| = 100 \cdot 0{,}030\ \text{V} = 3{,}0\ \text{V} \end{gathered}'
        op: 'Wyznaczamy natężenie prądu indukcyjnego z prawa Ohma dla $R = 5{,}0\ \Omega$'
        why: 'Jednostka: $\frac{\text{V}}{\Omega} = \text{A}$.'
      - eq: 'I = \frac{3{,}0\ \text{V}}{5{,}0\ \Omega}'
        op: 'Wykonujemy dzielenie'
        why: 'Otrzymujemy szukane natężenie prądu.'
    final: '|\mathcal{E}_{\text{ind}}| = 3{,}0\ \text{V}, \quad I = 0{,}60\ \text{A}'
result: 'Strumień maleje z $12\ \text{mWb}$ do $3{,}0\ \text{mWb}$, w zwojnicy indukuje się SEM o wartości $3{,}0\ \text{V}$, a natężenie prądu wynosi $0{,}60\ \text{A}$.'
```

```reveal
title: 'Zadanie 2: Jaka prędkość pręta na szynach daje zadaną moc cieplną?'
prompt: 'Przewodzący pręt o długości $l = 0{,}40\ \text{m}$ ślizga się bez tarcia po dwóch równoległych szynach zamkniętych opornikiem $R = 2{,}0\ \Omega$ w jednorodnym polu magnetycznym o indukcji $B = 0{,}50\ \text{T}$, prostopadłym do płaszczyzny szyn (opór pręta i szyn pomijamy). Jaką stałą wartość prędkości $v$ należy utrzymywać, aby w oporniku wydzielała się moc cieplna $P = 0{,}50\ \text{W}$? Oblicz również natężenie płynącego prądu $I$ oraz wartość siły zewnętrznej $F_{\text{zewn}}$ ciągnącej pręt.'
hint: 'Połącz wzory $|\mathcal{E}| = B l v$ oraz $P = \frac{\mathcal{E}^2}{R}$, aby otrzymać $P = \frac{B^2 l^2 v^2}{R}$, i wyznacz stąd prędkość $v$ na literach przed podstawieniem liczb.'
idea: 'Wyprowadzamy symbolicznie związek między mocą $P$ a prędkością $v$, wyznaczamy $v$, a następnie obliczamy natężenie prądu $I$ i siłę ciągnącą $F_{\text{zewn}} = B I l$.'
steps:
  - text: 'Wyrażamy moc wydzielaną w oporniku przez SEM indukcji $|\mathcal{E}| = B l v$:'
    eq: 'P = \frac{\mathcal{E}^2}{R} = \frac{B^2 l^2 v^2}{R}'
    op: 'Mnożymy obie strony przez $R$ i dzielimy przez $B^2 l^2$'
    why: 'Izolujemy kwadrat szukanej prędkości $v^2$ po jednej stronie równania.'
  - eq: 'v^2 = \frac{P R}{B^2 l^2}'
    op: 'Wyciągamy pierwiastek kwadratowy ($v > 0$, $B > 0$, $l > 0$)'
    why: 'Otrzymujemy wzór symboliczny na wartość prędkości pręta.'
  - eq: 'v = \frac{\sqrt{P R}}{B l}'
    op: 'Sprawdzamy jednostki i podstawiamy $P = 0{,}50\ \text{W}$, $R = 2{,}0\ \Omega$, $B = 0{,}50\ \text{T}$, $l = 0{,}40\ \text{m}$'
    why: 'Kontrola jednostek: $\sqrt{\text{W}\cdot\Omega} = \sqrt{\frac{\text{V}^2}{\Omega}\cdot\Omega} = \text{V}$, a $\frac{\text{V}}{\text{T}\cdot\text{m}} = \frac{\text{Wb/s}}{\text{Wb/m}} = \text{m/s}$.'
  - eq: '\begin{gathered} v = \frac{\sqrt{0{,}50\ \text{W} \cdot 2{,}0\ \Omega}}{0{,}50\ \text{T} \cdot 0{,}40\ \text{m}} \\ v = \frac{\sqrt{1{,}0}\ \text{V}}{0{,}20\ \text{T}\cdot\text{m}} = 5{,}0\ \text{m/s} \end{gathered}'
    op: 'Obliczamy natężenie prądu indukcyjnego $I = \frac{B l v}{R}$'
    why: 'SEM indukcji wynosi $|\mathcal{E}| = B l v = 1{,}0\ \text{V}$, a cały spadek napięcia przypada na opornik $R = 2{,}0\ \Omega$.'
  - eq: 'I = \frac{0{,}50\ \text{T} \cdot 0{,}40\ \text{m} \cdot 5{,}0\ \text{m/s}}{2{,}0\ \Omega} = \frac{1{,}0\ \text{V}}{2{,}0\ \Omega} = 0{,}50\ \text{A}'
    op: 'Obliczamy wartość siły zewnętrznej $F_{\text{zewn}} = B I l = 0{,}50\ \text{T} \cdot 0{,}50\ \text{A} \cdot 0{,}40\ \text{m}$'
    why: 'W ruchu jednostajnym bez tarcia siła ciągnąca równoważy magnetyczną siłę hamującą $B I l = 0{,}10\ \text{N}$ (kontrola bilansu mocy: $F_{\text{zewn}} v = 0{,}10\ \text{N} \cdot 5{,}0\ \text{m/s} = 0{,}50\ \text{W}$).'
final: 'v = 5{,}0\ \text{m/s}, \quad I = 0{,}50\ \text{A}, \quad F_{\text{zewn}} = 0{,}10\ \text{N}'
result: 'Aby uzyskać moc cieplną $0{,}50\ \text{W}$, pręt trzeba ciągnąć ze stałą prędkością $5{,}0\ \text{m/s}$ siłą zewnętrzną $0{,}10\ \text{N}$; w obwodzie płynie wówczas prąd $0{,}50\ \text{A}$.'
```

```reveal
title: 'Zadanie 3: Pomiar indukcji pola magnetycznego przez odwrócenie cewki o 180°'
prompt: 'Płaska cewka pomiarowa licząca $N = 80$ zwojów, o polu powierzchni pojedynczego zwoju $S = 5{,}0\ \text{cm}^2$, połączona z miernikiem ładunku (całkowity opór obwodu wynosi $R = 16\ \Omega$), została ustawiona prostopadle do linii jednorodnego pola magnetycznego ($\alpha_1 = 0^\circ$). Po szybkim obróceniu cewki o $180^\circ$ ($\alpha_2 = 180^\circ$) miernik zarejestrował przepływ całkowitego ładunku $\Delta q = 2{,}5\ \text{mC}$. Wyznacz wartość indukcji magnetycznej $B$ tego pola.'
hint: 'Uważaj na zmianę strumienia przy obrocie o $180^\circ$: skoro $\Phi_1 = +B S$ oraz $\Phi_2 = B S \cos 180^\circ = -B S$, to $|\Delta\Phi| = |\Phi_2 - \Phi_1| = 2 B S$! Następnie wstaw ten wynik do wzoru $\Delta q = \frac{N|\Delta\Phi|}{R}$.'
idea: 'Wyznaczamy zmianę strumienia dla obrotu o pełne $180^\circ$ ($|\Delta\Phi| = 2 B S$), wiążemy ją z całkowitym ładunkiem $\Delta q = \frac{2 N B S}{R}$ i wyznaczamy nieznaną indukcję $B$ bez znajomości czasu obrotu.'
steps:
  - text: 'Obliczamy zmianę strumienia przez pojedynczy zwój przy zmianie kąta z normalną od $\alpha_1 = 0^\circ$ do $\alpha_2 = 180^\circ$:'
    eq: '\begin{gathered} \Phi_1 = B S \cos 0^\circ = B S, \quad \Phi_2 = B S \cos 180^\circ = -B S \\ |\Delta\Phi| = |\Phi_2 - \Phi_1| = |-B S - B S| = 2 B S \end{gathered}'
    op: 'Podstawiamy $|\Delta\Phi| = 2 B S$ do wzoru na całkowity ładunek $\Delta q = \frac{N|\Delta\Phi|}{R}$'
    why: 'Czynnik $2$ jest kluczowy: przy obrocie o $180^\circ$ strumień nie spada jedynie do zera, lecz odwraca swój znak na przeciwny.'
  - eq: '\Delta q = \frac{2 N B S}{R}'
    op: 'Mnożymy obie strony przez $R$ i dzielimy przez $2 N S$, aby wyznaczyć $B$'
    why: 'Izolujemy szukaną indukcję $B$ na literach przed podstawieniem liczb.'
  - eq: 'B = \frac{\Delta q \cdot R}{2 N S}'
    op: 'Przeliczamy dane na jednostki SI ($\Delta q = 2{,}5 \cdot 10^{-3}\ \text{C}$, $S = 5{,}0 \cdot 10^{-4}\ \text{m}^2$) i sprawdzamy wymiar wyniku'
    why: 'Kontrola jednostek: $\frac{\text{C}\cdot\Omega}{\text{m}^2} = \frac{\text{A}\cdot\text{s}\cdot\text{V/A}}{\text{m}^2} = \frac{\text{V}\cdot\text{s}}{\text{m}^2} = \frac{\text{Wb}}{\text{m}^2} = \text{T}$.'
  - eq: '\begin{gathered} B = \frac{2{,}5 \cdot 10^{-3}\ \text{C} \cdot 16\ \Omega}{2 \cdot 80 \cdot 5{,}0 \cdot 10^{-4}\ \text{m}^2} \\ B = \frac{4{,}0 \cdot 10^{-2}\ \text{Wb}}{8{,}0 \cdot 10^{-2}\ \text{m}^2} \end{gathered}'
    op: 'Wykonujemy dzielenie'
    why: 'Potęgi $10^{-2}$ skracają się w liczniku i mianowniku.'
final: 'B = 0{,}50\ \text{T}'
result: 'Wartość indukcji badanego pola magnetycznego wynosi $B = 0{,}50\ \text{T}$. Zauważ, że wynik w ogóle nie wymagał pomiaru czasu trwania obrotu cewki!'
```

## Sprawdź się

```quiz
title: 'Quiz: Strumień magnetyczny, prawo Faradaya, reguła Lenza i pręt w ruchu'
questions:
  - question: 'Płaska ramka o polu powierzchni $S = 0{,}20\ \text{m}^2$ znajduje się w jednorodnym polu magnetycznym o indukcji $B = 0{,}50\ \text{T}$. Linie pola magnetycznego tworzą z **płaszczyzną** ramki kąt $30^\circ$. Ile wynosi strumień pola magnetycznego $\Phi$ przenikający tę ramkę?'
    options:
      - text: '$0{,}10\ \text{Wb}$'
        feedback: 'Wartość $B \cdot S = 0{,}10\ \text{Wb}$ to maksymalny strumień – występuje wtedy, gdy linie pola są prostopadłe do płaszczyzny ramki (kąt $90^\circ$ z płaszczyzną).'
      - text: '$0{,}087\ \text{Wb}$'
        feedback: 'Do wzoru $\Phi = B S \cos\alpha$ wstawiono błędnie $\cos 30^\circ \approx 0{,}866$. Kąt $30^\circ$ jest kątem z płaszczyzną ramki, a nie z normalną!'
      - text: '$0{,}050\ \text{Wb}$'
        correct: true
      - text: '$0{,}00\ \text{Wb}$'
        feedback: 'Strumień wynosi zero wyłącznie wtedy, gdy linie pola są równoległe do płaszczyzny ramki (kąt $0^\circ$ z płaszczyzną).'
    explanation: 'Kąt między wektorem $\vec{B}$ a normalną do powierzchni wynosi $\alpha = 90^\circ - 30^\circ = 60^\circ$. Zatem $\Phi = B S \cos 60^\circ = 0{,}50\ \text{T} \cdot 0{,}20\ \text{m}^2 \cdot 0{,}50 = 0{,}050\ \text{Wb}$.'
  - question: 'Silny magnes sztabkowy leży całkowicie nieruchomo dokładnie w środku zamkniętej zwojnicy z miedzi. Które stwierdzenie poprawnie opisuje strumień magnetyczny $\Phi$ oraz natężenie prądu indukcyjnego $I_{\text{ind}}$ w zwojnicy?'
    options:
      - text: 'Strumień $\Phi$ jest duży i niezerowy, ale natężenie prądu indukcyjnego wynosi $I_{\text{ind}} = 0$.'
        correct: true
      - text: 'Zarówno strumień $\Phi$, jak i prąd indukcyjny $I_{\text{ind}}$ są duże i stałe w czasie.'
        feedback: 'Stały, niezmieniający się w czasie strumień daje $\Delta\Phi = 0$, więc siła elektromotoryczna indukcji wynosi zero.'
      - text: 'Zarówno strumień $\Phi$, jak i prąd indukcyjny $I_{\text{ind}}$ wynoszą zero.'
        feedback: 'Linie pola nieruchomego magnesu przenikają zwoje, więc strumień $\Phi \neq 0$; zerowa jest jedynie jego zmiana $\Delta\Phi$.'
      - text: 'Prąd indukcyjny płynie tylko wtedy, gdy magnes dotyka bezpośrednio drutu zwojnicy.'
        feedback: 'Indukcja elektromagnetyczna zachodzi przez zmienne pole magnetyczne bez fizycznego dotyku magnesu i drutu.'
    explanation: 'Zgodnie z prawem Faradaya $\mathcal{E}_{\text{ind}} = -N\frac{\Delta\Phi}{\Delta t}$ SEM indukcji zależy od szybkości zmian strumienia, a nie od samej jego wartości. Przy nieruchomym magnesie $\Phi = \text{const} \neq 0$, więc $\Delta\Phi = 0$ i $I_{\text{ind}} = 0$.'
  - question: 'Kołowa pętla z drutu leży w płaszczyźnie ekranu. Linie jednorodnego pola magnetycznego $\vec{B}_{\text{zewn}}$ skierowane są prostopadle do ekranu **ku obserwatorowi** ($\odot$), a wartość indukcji $B$ **maleje** w czasie. W którym kierunku płynie prąd indukcyjny w pętli?'
    options:
      - text: 'Zgodnie z ruchem wskazówek zegara, ponieważ pole indukcyjne zawsze ma zwrot przeciwny do zewnętrznego.'
        feedback: 'Pole indukcyjne przeciwdziała ZMIANIE strumienia, a nie samemu polu! Gdy pole maleje, $\vec{B}_{\text{ind}}$ wspiera je (ma ten sam zwrot).'
      - text: 'W pętli nie płynie prąd, ponieważ pole magnetyczne słabnie zamiast rosnąć.'
        feedback: 'Każda zmiana strumienia – zarówno wzrost, jak i spadek – wzbudza siłę elektromotoryczną indukcji.'
      - text: 'Zgodnie z ruchem wskazówek zegara, ponieważ wektor $\vec{B}_{\text{ind}}$ kieruje się w głąb ekranu ($\otimes$).'
        feedback: 'Gdyby $\vec{B}_{\text{ind}}$ było skierowane w głąb ekranu, dodatkowo osłabiałoby malejący strumień, co łamałoby regułę Lenza.'
      - text: 'Przeciwnie do ruchu wskazówek zegara, ponieważ $\vec{B}_{\text{ind}}$ kieruje się ku obserwatorowi ($\odot$), podtrzymując malejący strumień.'
        correct: true
    explanation: 'Zewnętrzne pole $\vec{B}_{\text{zewn}}$ jest skierowane ku obserwatorowi ($\odot$) i słabnie. Zgodnie z regułą Lenza pole indukcyjne $\vec{B}_{\text{ind}}$ ma taki sam zwrot ($\odot$), aby przeciwdziałać spadkowi strumienia. Kciuk prawej dłoni skierowany ku obserwatorowi oznacza palce zgięte przeciwnie do ruchu wskazówek zegara.'
  - question: 'Pręt przewodzący ślizga się po szynach zamkniętych opornikiem $R$ w jednorodnym polu $\vec{B}$ ze stałą prędkością $v$. Jak zmieni się moc cieplna $P$ wydzielana w oporniku, jeśli prędkość ciągnięcia pręta zwiększymy **dwukrotnie** (do $2v$) przy tym samym polu $B$ i oporze $R$?'
    options:
      - text: 'Wzrośnie $2$ razy, ponieważ SEM rośnie liniowo z prędkością.'
        feedback: 'Dwukrotny wzrost prędkości zwiększa $2\times$ zarówno SEM (i natężenie prądu $I$), jak i siłę hamującą $F_{\text{ham}} = BIl$, a moc to $P = I^2 R = F_{\text{ham}} v$!'
      - text: 'Wzrośnie $4$ razy, ponieważ $P = \frac{B^2 l^2 v^2}{R} \propto v^2$.'
        correct: true
      - text: 'Nie zmieni się, ponieważ opór $R$ pozostaje stały.'
        feedback: 'Przy stałym oporze $R$ większa SEM wymusza większy prąd $I$, więc moc $I^2 R$ wyraźnie rośnie.'
      - text: 'Wzrośnie $8$ razy.'
        feedback: 'We wzorze $P = \frac{B^2 l^2 v^2}{R}$ prędkość $v$ występuje w drugiej potędze, a nie w trzeciej.'
    explanation: 'SEM indukcji wynosi $|\mathcal{E}| = B l v$, a moc cieplna $P = \frac{\mathcal{E}^2}{R} = \frac{B^2 l^2 v^2}{R}$. Przy wzroście prędkości $2\times$ moc rośnie $2^2 = 4$ razy.'
  - question: 'Zamkniętą zwojnicę wyciągnięto całkowicie z obszaru jednorodnego pola magnetycznego w dwóch próbach: w próbie 1 trwało to $0{,}1\ \text{s}$, a w próbie 2 wykonano dokładnie ten sam ruch wolniej – w czasie $0{,}5\ \text{s}$. Jak mają się do siebie średnia SEM indukcji oraz całkowity ładunek $\Delta q$, który przepłynął przez obwód w obu próbach?'
    options:
      - text: 'W próbie 1 zarówno średnia SEM, jak i ładunek $\Delta q$ są $5$ razy większe niż w próbie 2.'
        feedback: 'W próbie 1 prąd jest rzeczywiście $5\times$ większy, ale płynie $5\times$ krócej, więc iloczyn $I_{\text{śr}}\Delta t$ pozostaje bez zmian!'
      - text: 'W obu próbach średnia SEM jest taka sama, a ładunek $\Delta q$ w próbie 2 jest $5$ razy większy.'
        feedback: 'Średnia SEM jest odwrotnie proporcjonalna do czasu $\Delta t$, więc w szybszej próbie 1 jest większa, a nie równa.'
      - text: 'W próbie 1 średnia SEM jest $5$ razy większa, natomiast całkowity ładunek $\Delta q$ jest w obu próbach dokładnie taki sam.'
        correct: true
      - text: 'W obu próbach zarówno średnia SEM, jak i ładunek $\Delta q$ są jednakowe.'
        feedback: 'Średnia SEM zależy od szybkości zmiany strumienia $\frac{|\Delta\Phi|}{\Delta t}$, więc w krótszym czasie przyjmuje większą wartość.'
    explanation: 'Średnia SEM wynosi $|\mathcal{E}_{\text{śr}}| = N\frac{|\Delta\Phi|}{\Delta t}$, więc w czasie $5\times$ krótszym jest $5\times$ większa. Natomiast całkowity ładunek $\Delta q = \frac{N|\Delta\Phi|}{R}$ nie zależy od czasu $\Delta t$, więc w obu próbach jest identyczny.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Strumień pola magnetycznego** przez płaską powierzchnię wynosi $\Phi = B S \cos\alpha\ [\text{Wb} = \text{T}\cdot\text{m}^2]$, gdzie $\alpha$ to kąt między wektorem $\vec{B}$ a **normalną** do powierzchni (dla ramki prostopadłej do pola $\alpha = 0^\circ$ i $\Phi = B S$; dla równoległej $\alpha = 90^\circ$ i $\Phi = 0$).
  - **Prawo indukcji Faradaya** wiąże siłę elektromotoryczną indukcji z szybkością zmian strumienia: $\mathcal{E}_{\text{ind}} = -N\frac{\Delta\Phi}{\Delta t}$. Strumień można zmieniać na trzy sposoby: zmieniając $B$, pole powierzchni $S$ lub kąt $\alpha$.
  - Całkowity ładunek przepływający przez zamknięty obwód o oporze $R$ podczas zmiany strumienia o $\Delta\Phi$ wynosi $\Delta q = \frac{N|\Delta\Phi|}{R}$ i **nie zależy od czasu trwania tej zmiany**.
  - **Reguła Lenza** jest wyrazem zasady zachowania energii: prąd indukcyjny wytwarza własne pole $\vec{B}_{\text{ind}}$ przeciwdziałające **zmianie** strumienia (osłabia strumień rosnący, podtrzymuje malejący).
  - W pręcie o długości $l$ poruszającym się prostopadle do pola $\vec{B}$ z prędkością $v$ indukuje się $|\mathcal{E}_{\text{ind}}| = B l v$, a w zamkniętym obwodzie z opornikiem $R$ cała moc mechaniczna wkładana w pokonanie siły hamującej ($P_{\text{mech}} = \frac{B^2 l^2 v^2}{R}$) zamienia się w ciepło Joule'a-Lenza ($P_{\text{ciepl}} = I^2 R$).
```
