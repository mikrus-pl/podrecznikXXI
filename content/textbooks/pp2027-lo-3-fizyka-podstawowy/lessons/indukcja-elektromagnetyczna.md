---
title: "Indukcja elektromagnetyczna: jak ruch magnesu rodzi prąd?"
requirements: ["X.10"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego sam nieruchomy magnes nie wytwarza prądu, a decydująca jest zmiana strumienia magnetycznego w czasie,
  - opiszesz jakościowo i ilościowo prawo indukcji elektromagnetycznej Faradaya oraz źródła liter we wzorach,
  - zastosujesz regułę Lenza jako konsekwencję zasady zachowania energii do przewidywania kierunku prądu indukcyjnego,
  - wyjaśnisz zjawisko prądów wirowych i wskażesz ich działanie w rurce miedzianej, hamulcach wiroprądowych, kuchence indukcyjnej i ładowarce bezprzewodowej.
keywords: [indukcja elektromagnetyczna, strumień magnetyczny, prawo Faradaya, siła elektromotoryczna, reguła Lenza, prądy wirowe, kuchenka indukcyjna, ładowanie bezprzewodowe]
---

## Zagadka, nad którą Michael Faraday głowił się przez dziesięć lat

W 1820 roku duński fizyk Hans Christian Oersted dokonał sensacyjnego odkrycia: kiedy przez drut płynie prąd elektryczny, stojąca obok igła kompasu nagle się wychyla. Oznaczało to, że **elektryczność wytwarza magnetyzm**. W świecie nauki natychmiast pojawiło się pytanie o symetrię przyrody: skoro prąd tworzy pole magnetyczne, to czy **magnes potrafi stworzyć prąd elektryczny**?

Angielski badacz Michael Faraday uznał, że tak być musi. Przez dziesięć lat nosił w kieszeni miedzianą zwojnicę i mały magnes sztabkowy, co jakiś czas wracając do doświadczeń. Brał coraz mocniejsze magnesy, wsuwał je w środek zwojnicy podłączonej do czułego miernika prądu i… patrzył na wskazówkę. Nic. Zero. Martwa cisza.

Przełom nastąpił dopiero w 1831 roku, kiedy Faraday przyjrzał się dokładnie temu, co dzieje się nie po włożeniu magnesu, lecz **w samej chwili wkładania i wyjmowania**. Wskazówka miernika drgała w prawo podczas wsuwania magnesu, natychmiast opadała do zera, gdy magnes się zatrzymywał, i wychylała się w lewo podczas wysuwania!

Przyroda nie zamienia po prostu „magnetyzmu” w prąd. Zamienia w prąd **ZMIANĘ pola magnetycznego**. Ten niepozorny ruch wskazówki z 1831 roku uruchomił całą współczesną cywilizację: od elektrowni i ładowarek bezprzewodowych po kuchenki indukcyjne i gitary elektryczne.

## Na chłopski rozum: strumień magnetyczny Φ i dlaczego liczy się tylko zmiana

Żeby precyzyjnie opisać to, co odkrył Faraday, musimy najpierw zrozumieć pojęcie **strumienia magnetycznego** (ang. *magnetic flux*), oznaczanego grecką literą $\Phi$ (czyt. *fi*).

Wyobraź sobie, że stoisz na deszczu i trzymasz w ręku pustą prostokątną ramkę od obrazu. Ile kropel deszczu przeleci w każdej sekundzie przez środek tej ramki? Zależy to dokładnie od trzech rzeczy:

1. **Jak gęsto pada deszcz** – w fizyce odpowiednikiem gęstości linii pola jest **indukcja magnetyczna** $B$ (ang. *magnetic flux density* lub *magnetic field*). Im silniejszy magnes, tym gęściej upakowane są linie pola.
2. **Jak duże jest okno ramki** – czyli pole powierzchni $S$ (ang. *surface area*). Przez większą pętlę z drutu przechodzi więcej linii pola.
3. **Pod jakim kątem ustawiasz ramkę do deszczu** – jeżeli trzymasz ją płasko (prostopadle do spadających kropel), łapiesz ich najwięcej. Jeśli ustawisz ją pionowo (równolegle do kierunku deszczu), przez środek ramki nie wpadnie ani jedna kropla! W fizyce mierzymy kąt $\alpha$ między liniami pola a prostą prostopadłą do powierzchni ramki (tzw. normalną):
   - gdy linie pola przechodzą prostopadle przez ramkę, $\alpha = 0^\circ$ oraz $\cos 0^\circ = 1$, więc strumień jest maksymalny: $\Phi = B \cdot S$,
   - gdy ramka jest ustawiona bokiem do linii pola, $\alpha = 90^\circ$ oraz $\cos 90^\circ = 0$, więc strumień wynosi $\Phi = 0$.

W ogólnej sytuacji strumień jednorodnego pola magnetycznego przez płaską powierzchnię zapisujemy wzorem:

$$
\Phi = B \cdot S \cdot \cos\alpha
$$

Jednostką strumienia magnetycznego w układzie SI jest **weber** ($\text{Wb}$): $1\text{ Wb} = 1\text{ T} \cdot \text{m}^2$.

### Skąd biorą się litery we wzorach? Słowniczek polsko-angielski

W fizyce litery we wzorach nie są przypadkowe – niemal każda pochodzi od angielskiej, łacińskiej lub greckiej nazwy danej wielkości. Zestawienie poniżej pomoże Ci natychmiast kojarzyć symbole bez wkuwania na pamięć.

| Pojęcie (polski) | Odpowiednik angielski | Symbol | Skąd symbol i jaka jednostka? |
| :--- | :--- | :---: | :--- |
| Indukcja magnetyczna | *magnetic flux density* / *magnetic field* | $B$ | Oznaczenie wprowadzone przez Maxwella; jednostka tesla ($\text{T}$) |
| Pole powierzchni | *surface area* | $S$ (lub $A$) | Ang. *surface* / *area*; jednostka $\text{m}^2$ |
| Strumień magnetyczny | *magnetic flux* | $\Phi$ | Grecka litera *Phi* (łac. *fluxus* = przepływ); jednostka weber ($\text{Wb}$) |
| Napięcie indukcyjne / siła elektromotoryczna (SEM) | *induced voltage* / *electromotive force (EMF)* | $U_{\text{ind}}$ lub $\mathcal{E}$ | Ang. *EMF* (siła napędzająca ładunki); jednostka wolt ($\text{V}$) |
| Liczba zwojów cewki | *number of turns* | $N$ (lub $n$) | Ang. *number*; wielkość bezwymiarowa |
| Szybkość zmiany strumienia | *rate of change of flux* | $\frac{\Delta \Phi}{\Delta t}$ | Greckie $\Delta$ = różnica/zmiana, $t$ od ang. *time*; $\frac{\text{Wb}}{\text{s}} = \text{V}$ |

Uwaga na historyczną nazwę **siła elektromotoryczna (SEM / EMF)**: wbrew słowu „siła” nie jest to siła mechaniczna mierzona w niutonach! To **napięcie elektryczne** (praca na jednostkę ładunku) wytwarzane przez źródło i mierzone w woltach ($\text{V}$).

Teraz możemy zapisać serce odkrycia Faradaya. Jeśli przez zwojnicę o $N$ zwojach przechodzi strumień magnetyczny, to napięcie na jej końcach pojawia się **wyłącznie wtedy, gdy strumień się zmienia** ($\Delta \Phi \neq 0$). Co więcej, napięcie jest tym większe, im szybciej ta zmiana zachodzi!

```callout
kind: definicja
title: 'Prawo indukcji elektromagnetycznej Faradaya (Faraday''s law)'
text: |
  Zjawisko powstawania napięcia elektrycznego (siły elektromotorycznej) w przewodniku lub obwodzie na skutek **zmiany strumienia magnetycznego** nazywamy **indukcją elektromagnetyczną** (ang. *electromagnetic induction*).

  Wartość średniego napięcia indukowanego w zwojnicy o $N$ zwojach jest proporcjonalna do liczby zwojów oraz szybkości zmiany strumienia magnetycznego: $\lvert U_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t}$.

  Jeśli obwód jest zamknięty, to pod wpływem tego napięcia płynie w nim **prąd indukcyjny** (ang. *induced current*).
```

Zapiszmy pełny wzór na wartość napięcia indukcyjnego w zwojnicy:

$$
\lvert U_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t}
$$

Rozłóżmy ten wzór na czynniki pierwsze – dokładnie trzy pokrętła decydują o tym, jak duże napięcie uzyskasz:
- **Więcej zwojów ($N$)** – każdy pojedynczy zwój działa jak malutka bateria wytwarzająca to samo napięcie; zwoje są połączone szeregowo, więc ich napięcia po prostu się dodają. Zwojnica o $100$ zwojach da $100$ razy większe napięcie niż jedna pętla drutu.
- **Większa zmiana strumienia ($\lvert \Delta \Phi \rvert$)** – silniejszy magnes albo większe pole powierzchni pętli daje większy skok liczby linii pola.
- **Krótszy czas zmiany ($\Delta t$)** – im gwałtowniej wsuwasz magnes, tym mniejszy jest mianownik $\Delta t$, a więc ułamek $\frac{\lvert \Delta \Phi \rvert}{\Delta t}$ staje się większy. Powolny ruch daje słabiutki impuls; szybkie szarpnięcie potrafi wytworzyć kilkukrotnie wyższe napięcie!

Zwróć też uwagę na sam wzór $\Phi = B \cdot S \cdot \cos\alpha$: strumień można zmienić na **trzy sposoby** – zmieniając wartość pola $B$ (np. zbliżając magnes lub włączając elektromagnes), zmieniając pole powierzchni $S$ (np. ściskając pętlę z drutu) albo zmieniając kąt $\alpha$ (np. obracając ramkę w stałym polu – tak działają prądnice!).

## Głębokie „dlaczego?”: co czują elektrony w drucie?

Dobrze, wzór działa, ale zapytajmy głębiej: **co TAK NAPRAWDĘ popycha elektrony swobodne wewnątrz miedzianego drutu?** Miedź to przecież sieć jonów z morzem swobodnych elektronów. Same z siebie nie ruszają się w jednym kierunku bez przyczyny – musi na nie zadziałać siła!

Zacznij od obrazu: cewka stoi nieruchomo, baterii nie ma, a elektrony w drucie i tak ruszają.

```scene
model: fizyka/magnes-i-cewka
title: Co popycha elektrony w nieruchomej cewce?
caption: 'Cewka jest połączona z żaróweczką i wskaźnikiem prądu – bez baterii. Żółte strzałki to wirowe pole elektryczne wokół środkowego zwoju. Elektrony są w modelu ogromne i szybkie, a opór i samoindukcję cewki pominięto.'
height: 440
controls:
  - { id: pokaz-pole, label: Wirowe pole elektryczne, type: toggle, value: false }
  - { id: ruch, label: Magnes sam się rusza, type: toggle, value: false }
  - { id: tempo, label: Tempo ruchu, type: slider, min: 0.2, max: 2, step: 0.1, value: 1 }
steps:
  - title: Drut stoi, magnes stoi
    text: 'Magnes leży nieruchomo w cewce. Elektrony w zwojach nie płyną w żadną stronę: w obwodzie nie ma baterii i nic nie działa na nie siłą wzdłuż drutu. Wskazówka stoi na zerze, choć pole magnetyczne w cewce jest teraz najsilniejsze.'
    focus: elektrony
    state: { scenka: w-srodku, ruch: false, biegun: n, pokaz-pole: false }
  - title: Magnes rusza, drut dalej stoi
    text: 'Magnes wyjeżdża z cewki. Drut nadal się nie porusza – a elektrony w całym obwodzie ruszają jednocześnie w jedną stronę i żaróweczka błyska. Coś musi działać na nie siłą wzdłuż drutu.'
    state: { scenka: wysun, ruch: false, biegun: n, pokaz-pole: false }
  - title: Wirowe pole elektryczne
    text: 'Włączamy żółte strzałki. Pole magnetyczne w cewce się zmienia i to wystarcza, żeby wokół powstało **pole elektryczne** o liniach zamkniętych w pętlę – takich jak zwoje. Elektrony są ujemne, więc suną **przeciwnie** do strzałek.'
    camera: [4.5, 2.2, 3.5]
    target: [0.15, 0.8, 0.15]
    state: { scenka: wysun, ruch: false, biegun: n, pokaz-pole: true }
  - title: 'Strumień rośnie, strumień maleje'
    text: 'Magnes jeździ tam i z powrotem. Gdy się zbliża, strumień w cewce rośnie i strzałki krążą w jedną stronę; gdy się oddala, strumień maleje i strzałki zawracają. W chwili zawracania magnesu, kiedy przez moment stoi, strzałki znikają.'
    camera: [4.5, 2.2, 3.5]
    target: [0.15, 0.8, 0.15]
    state: { scenka: tam-i-z-powrotem, ruch: false, tempo: 0.8, biegun: n, pokaz-pole: true }
  - title: Twoja kolej
    text: 'Złap magnes i przesuwaj go samodzielnie. Zatrzymaj go w dowolnym miejscu: pole magnetyczne w cewce jest wtedy stałe i żółte strzałki gasną. Wirowe pole elektryczne istnieje tylko wtedy, gdy pole magnetyczne **zmienia się w czasie**.'
    state: { scenka: swobodnie, ruch: false, biegun: n, pokaz-pole: true }
parts:
  - id: cewka
    name: Cewka
    text: 'Kilkanaście zwojów miedzianego drutu połączonych szeregowo. Stoi nieruchomo – elektrony nie jadą razem z drutem przez pole magnetyczne, więc nie wprawia ich w ruch siła Lorentza.'
  - id: magnes
    name: Magnes
    text: 'Magnes sztabkowy; fioletowe linie to jego pole magnetyczne, które jedzie razem z nim. Możesz go przeciągać wzdłuż prowadnicy.'
  - id: elektrony
    name: Elektrony
    text: 'Swobodne elektrony w drucie. Płyną tylko wtedy, gdy działa na nie pole elektryczne – tutaj jedynym jego źródłem jest zmiana pola magnetycznego.'
  - id: pole-e
    name: Wirowe pole elektryczne
    text: 'Powstaje wokół zmieniającego się strumienia magnetycznego. Jego linie są zamkniętymi pętlami – inaczej niż linie pola elektrostatycznego, które zaczynają się i kończą na ładunkach.'
  - id: zarowka
    name: Żaróweczka
    text: 'Świeci tym jaśniej, im większy prąd indukcyjny płynie w obwodzie.'
  - id: wskaznik
    name: Wskaźnik prądu
    text: 'Miernik z zerem pośrodku skali: pokazuje wartość i kierunek prądu indukcyjnego.'
```

Okazuje się, że w zależności od tego, co się porusza, widzimy dwa piękne oblicza tej samej fizyki:

1. **Gdy poruszasz drutem w stałym polu magnetycznym (np. przesuwasz metalowy pręt między biegunami magnesu):**
   Elektrony swobodne jadą razem z prętem, są więc **ładunkami elektrycznymi poruszającymi się w polu magnetycznym**. Działa na nie dobrze znana **siła Lorentza** (ang. *Lorentz force*)! Skierowana jest wzdłuż pręta, więc zgarnia elektrony ku jednemu z jego końców. Na jednym końcu gromadzi się nadmiar elektronów (biegun ujemny), a na drugim ich brakuje (biegun dodatni) – i właśnie tak powstaje napięcie na końcach pręta. Jeśli zamkniesz obwód, elektrony ruszą dalej i popłynie prąd.
2. **Gdy drut stoi nieruchomo na stole, a wsuwasz do niego magnes (lub zmieniasz prąd w sąsiednim elektromagnesie):**
   Na samym początku elektrony w nieruchomym drucie nie przesuwają się razem z drutem – więc klasyczna siła Lorentza nie mogłaby ich ruszyć z miejsca! Dlaczego zatem ruszają? Tutaj przyroda odsłania jedną ze swoich najgłębszych tajemnic, opisaną później przez Jamesa Clerka Maxwella: **zmieniające się w czasie pole magnetyczne samo wytwarza wokół siebie wirowe pole elektryczne** (ang. *induced electric field*). W przeciwieństwie do pola elektrostatycznego wokół ładunków, linie wirowego pola elektrycznego nie mają początku ani końca – tworzą zamknięte kręgi wokół zmieniającego się strumienia magnetycznego! To właśnie to pole chwyta stojące w drucie elektrony i popycha je wzdłuż zwojów.

```callout
kind: ciekawostka
title: Jedna fizyka, dwa punkty widzenia
text: 'Co ciekawe, jeśli usiądziesz w wyobraźni na poruszającym się magnesie, to z Twojego punktu widzenia magnes stoi w miejscu, a porusza się cewka (i działa siła Lorentza). Gdy patrzysz z laboratorium, cewka stoi, a zmieniające się pole magnesu tworzy wirowe pole elektryczne. Wynik pomiaru na mierniku jest **identyczny**! Właśnie ta zdumiewająca symetria indukcji elektromagnetycznej stała się w 1905 roku punktem wyjścia Alberta Einsteina do stworzenia szczególnej teorii względności.'
```

## Laboratorium: magnes, zwojnica i galwanometr

Prześledźmy klasyczne doświadczenie Faradaya, które można wykonać w szkolnej pracowni fizycznej. Zwojnicę łączymy przewodami z **galwanometrem** (ang. *galvanometer*) – bardzo czułym miernikiem prądu z zerem dokładnie pośrodku skali. Dzięki temu od razu widać nie tylko jak duży prąd płynie, ale też **w którą stronę** (wskazówka wychyla się raz w prawo, raz w lewo).

```text
         ruch (v)                      zwojnica (N zwojow)
     ================>                /\/\/\/\/\/\/\/\/\/\
   +--------+--------+               |  () () () () () () |
   |   S    |    N   |  ---------->  |  () () () () () () |
   +--------+--------+               |  () () () () () () |
      magnes sztabkowy                \/\/\/\/\/\/\/\/\/\/
                                        |              |
                                        +-----( G )----+
                                          galwanometr
                                       (zero na srodku!)
```

Najpierw wykonaj to doświadczenie w scenie, a potem porównaj swoje obserwacje z opisem pięciu prób.

```scene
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

```steps
title: Pięć prób z magnesem i zwojnicą
steps:
  - icon: 🐢
    title: 'Próba 1: Powolne wsuwanie bieguna N'
    text: 'Powoli wsuwasz biegun północny (N) magnesu do wnętrza zwojnicy. Wskazówka galwanometru wychyla się lekko w jedną stronę (załóżmy, że w prawo). Strumień magnetyczny wewnątrz cewki rośnie, więc pojawia się prąd indukcyjny.'
  - icon: 🛑
    title: 'Próba 2: Magnes zatrzymany w środku'
    text: 'Zatrzymujesz magnes całkowicie wewnątrz zwojnicy. Pole magnetyczne w środku jest teraz najsilniejsze, ale wskazówka natychmiast wraca na **zero**! Strumień jest duży, lecz się nie zmienia ($\Delta \Phi = 0$), więc napięcie indukcyjne znika.'
  - icon: ⚡
    title: 'Próba 3: Szybkie wsuwanie bieguna N'
    text: 'Wyjmujesz magnes i wsuwasz go ponownie tym samym biegunem N, ale tym razem bardzo szybko. Wskazówka wychyla się w tę samą stronę (w prawo), lecz znacznie mocniej! Czas $\Delta t$ zmalał, więc tempo zmiany $\frac{\Delta \Phi}{\Delta t}$ wzrosło.'
  - icon: ↩️
    title: 'Próba 4: Wysuwanie bieguna N'
    text: 'Wysuwasz magnes ze zwojnicy. Wskazówka wychyla się w **przeciwną stronę** (w lewo)! Kierunek prądu się odwrócił, ponieważ strumień magnetyczny teraz maleje zamiast rosnąć.'
  - icon: 🔄
    title: 'Próba 5: Odwrócenie magnesu (wsuwanie bieguna S)'
    text: 'Obracasz magnes i wsuwasz biegun południowy (S). Wskazówka wychyla się w lewo – dokładnie odwrotnie niż podczas wsuwania bieguna N. Zmiana zwrotu pola magnetycznego odwraca kierunek indukowanego prądu.'
done: Rozumiem wszystkie pięć obserwacji laboratoryjnych
```

## Reguła Lenza na chłopski rozum: strażnik zasady zachowania energii

Wiemy już, jak duże napięcie powstaje. Ale skąd przyroda „wie”, w którą stronę ma popłynąć prąd indukcyjny? Odpowiedź podał w 1834 roku Heinrich Lenz – a zrozumiesz ją natychmiast dzięki prostemu eksperymentowi myślowemu.

Kiedy wsuwasz biegun północny **N** magnesu do zamkniętej zwojnicy, zaczyna w niej płynąć prąd indukcyjny. Pamiętasz jednak z poprzedniego rozdziału, że **zwojnica z prądem sama staje się elektromagnesem** – ma własny biegun N po jednej stronie i biegun S po drugiej!

Zadajmy sobie kluczowe pytanie: jaki biegun pojawia się na końcu zwojnicy skierowanym w stronę wsuwanego bieguna N? Są tylko dwie możliwości:

- **Możliwość 1 (gdyby przyroda była „pomocna”):** cewka ustawia naprzeciwko bieguna N swój biegun **S**. Co się wtedy dzieje? Różnoimienne bieguny się przyciągają, więc cewka **sama zaczyna wciągać magnes** coraz szybciej! Szybszy ruch magnesu oznacza większy prąd indukcyjny, co robi jeszcze silniejszy biegun S, co jeszcze mocniej przyspiesza magnes… W efekcie dostajesz jednocześnie rozpędzający się magnes (energię kinetyczną) ORAZ ogromny prąd grzejący żarówkę (energię elektryczną) – **zupełnie za darmo, bez wykonywania żadnej pracy!** Powstałoby *perpetuum mobile*, co brutalnie łamie **zasadę zachowania energii** (ang. *law of conservation of energy*).
- **Możliwość 2 (jak działa prawdziwy Wszechświat):** cewka ustawia naprzeciwko zbliżającego się bieguna N swój biegun **N**! Jednoimienne bieguny się **odpychają**, więc przy wsuwaniu magnesu czujesz **opór**. Aby wepchnąć magnes do środka, musisz wykonać pracę mechaniczną przeciwko tej sile odpychania – i dokładnie ta praca zamienia się w energię elektryczną prądu indukcyjnego!

A kiedy próbujesz magnes **wysunąć** ze zwojnicy? Zwojnica natychmiast odwraca kierunek prądu i ustawia naprzeciwko uciekającego bieguna N biegun **S**, żeby go **przytrzymać**! Znów musisz wykonać pracę, ciągnąc magnes wbrew przyciąganiu – i znów ta praca zasila prąd!

```text
  WSUWANIE MAGNESU (strumien rosnie)       WYSUWANIE MAGNESU (strumien maleje)

      ruch ====>                                    <==== ruch
  +-----+-----+  F_oporu                  +-----+-----+  F_przyciag.
  |  S  |  N  |  <----  N  [cewka]  S     |  S  |  N  |  ---->  S  [cewka]  N
  +-----+-----+                           +-----+-----+
  Cewka broni sie przed wzrostem          Cewka broni sie przed spadkiem
  pola: stawia opor wsuwaniu.             pola: probuje zatrzymac magnes.
```

```callout
kind: definicja
title: 'Reguła Lenza (Lenz''s law)'
text: |
  Prąd indukcyjny płynie zawsze w takim kierunku, że wytworzone przez niego pole magnetyczne **przeciwdziała zmianie strumienia magnetycznego**, która ten prąd wywołała.

  Reguła Lenza jest bezpośrednim skutkiem **zasady zachowania energii**: energia elektryczna w obwodzie nie powstaje znikąd, lecz kosztem pracy mechanicznej wykonanej przy pokonywaniu magnetycznego oporu.
```

Właśnie regułę Lenza zapisuje się jako pozornie skromny znak minus w pełnym wzorze prawa Faradaya–Lenza:

$$
\mathcal{E} = -N \cdot \frac{\Delta \Phi}{\Delta t}
$$

Ten minus to nie zwykła ujemna liczba – to matematyczny zapis zdania: „przyroda zawsze przeciwstawia się zmianie strumienia”.

## Prądy wirowe: magia spadającego magnesu w miedzianej rurce

Jedno z najbardziej efektownych doświadczeń fizyki szkolnej wymaga zaledwie dwóch rzeczy: pionowej **miedzianej** (lub aluminiowej) rurki oraz silnego, niewielkiego magnesu neodymowego.

Najpierw przykładasz magnes do zewnętrznej ścianki miedzianej rurki – **nie przyciąga się w ogóle**, ponieważ miedź nie jest ferromagnetykiem. Zwykły niemagnetyczny ciężarek z mosiądzu o tej samej masie wrzucony do tej rurki przelatuje przez nią w ułamku sekundy (ok. $0{,}45\text{ s}$ dla metrowej rurki). Teraz wrzucasz do środka magnes neodymowy. Zamiast spaść od razu, magnes zwalnia i płynie w dół w tempie gęstego miodu – spadek przez metr potrafi trwać **$3$ do $5$ sekund**!

**Dlaczego tak się dzieje?** Miedzianą rurkę możesz wyobrazić sobie jako stos tysięcy ciasno ułożonych zamkniętych pierścieni przewodzących. Gdy magnes spada w środku:
- **Poniżej magnesu** pole magnetyczne narasta – w ściance rurki indukują się zamknięte pętle prądu zwane **prądami wirowymi** (ang. *eddy currents*). Zgodnie z regułą Lenza wytwarzają one pole, które **odpycha** spadający magnes ku górze.
- **Powyżej magnesu** pole magnetyczne słabnie – powstają tam prądy wirowe o przeciwnym kierunku, których pole **przyciąga** magnes ku górze.

Magnes jest jednocześnie wypychany od dołu i trzymany od góry! Siła hamująca rośnie wraz z prędkością spadania, aż bardzo szybko zrównuje się z ciężarem magnesu – od tej chwili magnes opada ruchem jednostajnym w zwolnionym tempie. A dokąd podziała się jego energia potencjalna grawitacji? Zamieniła się w **ciepło** wydzielane przez prądy wirowe płynące przez opór elektryczny miedzi!

### Gdzie spotykasz indukcję i prądy wirowe na co dzień?

- **Hamulce wiroprądowe** (ang. *eddy-current brakes*) – stosuje się je w wagonikach kolejek górskich (*roller coasters*) oraz w pociągach dużych prędkości (np. TGV, ICE). Między magnesami przesuwa się metalowa płyta (lub odwrotnie). Powstające prądy wirowe hamują pojazd płynnie, bez dotykania i bez żadnego zużywania klocków hamulcowych – a jeśli pole wytwarzają magnesy trwałe (jak w kolejkach górskich), działają nawet podczas awarii zasilania!
- **Kuchenka indukcyjna** (ang. *induction cooktop*) – pod gładką płytą szklano-ceramiczną ukryta jest płaska miedziana cewka. Płynie przez nią szybko zmienny prąd (o częstotliwości kilkudziesięciu tysięcy herców), wytwarzający silne, szybko zmienne pole magnetyczne. Przenika ono bez przeszkód przez szklaną płytę (szkło jest izolatorem, więc samo nie ma w sobie prądów wirowych i pozostaje chłodne!), a następnie wnika w **stalowe dno garnka**. Tam indukuje potężne prądy wirowe, które błyskawicznie rozgrzewają sam garnek od środka! Dlatego kuchenka indukcyjna jest tak szybka i oszczędna – i dlatego wymaga garnków z ferromagnetycznym dnem (szkło jest izolatorem, a czyste aluminium ma zbyt mały opór i nie jest ferromagnetyczne, więc elektronika kuchenki nie załącza pod nim grzania).
- **Ładowarka bezprzewodowa** (ang. *wireless charger*, standard Qi) i płatności zbliżeniowe (NFC) – w podstawce ładowarki siedzi cewka nadawcza ze zmiennym prądem. Jej zmienne pole magnetyczne przenika przez plastikową lub szklaną obudowę smartfona i trafia w cienką cewkę odbiorczą pod tylną klapką telefonu, indukując w niej napięcie ładujące baterię. Bez żadnego kabla i bez gniazda!
- **Gitara elektryczna** – pod każdą struną znajduje się cewka nawinięta na mały magnes (*pickup*). Gdy szarpiesz stalową strunę, drga ona tuż nad magnesem, co cyklicznie zmienia strumień magnetyczny przechodzący przez cewkę. Powstaje słaby sygnał elektryczny o dokładnie takiej samej częstotliwości jak drgania struny – wzmacniacz powiększa go i wysyła na głośnik!

## Przykład rozwiązany krok po kroku

```derivation
title: 'Przykład – Obliczanie napięcia indukcyjnego w zwojnicy'
intro: 'Przez płaską zwojnicę o $N = 200$ zwojach i polu powierzchni przekroju $S = 20\text{ cm}^2$ przechodzi jednorodne pole magnetyczne prostopadłe do płaszczyzny zwojów ($\alpha = 0^\circ$). Indukcja pola magnetycznego rośnie jednostajnie od $B_1 = 0{,}1\text{ T}$ do $B_2 = 0{,}6\text{ T}$ w czasie $\Delta t = 0{,}05\text{ s}$. Oblicz wartość indukowanego napięcia $U_{\text{ind}}$ na końcach zwojnicy.'
steps:
  - label: 'Krok 1 – Zamiana pola powierzchni na układ SI'
    text: 'Pole powierzchni podano w centymetrach kwadratowych ($S = 20\text{ cm}^2$). Przeliczamy je na metry kwadratowe, pamiętając, że $1\text{ cm}^2 = 10^{-4}\text{ m}^2$:'
    eq: 'S = 20 \cdot 10^{-4}\text{ m}^2'
    op: 'Zapisujemy pole powierzchni w postaci dziesiętnej'
    why: 'Symbol $S$ pochodzi od ang. *surface area*. Ponieważ $1\text{ Wb} = 1\text{ T} \cdot \text{m}^2$, brak zamiany $\text{cm}^2$ na $\text{m}^2$ zawyżyłby wynik aż $10\,000$ razy.'
  - eq: 'S = 0{,}002\text{ m}^2'
    note: 'Pozostałe dane są już w układzie SI: $N = 200$, $\Delta t = 0{,}05\text{ s}$ oraz $\cos 0^\circ = 1$.'
    op: 'Obliczamy przyrost indukcji magnetycznej $\Delta B = B_2 - B_1$'
    why: 'Pole powierzchni $S$ i kąt $\alpha = 0^\circ$ pozostają stałe, więc zmiana strumienia wynika wyłącznie ze wzrostu indukcji $B$ (w teslach, $\text{T}$).'
  - label: 'Krok 2 – Zmiana indukcji magnetycznej'
    eq: '\Delta B = 0{,}6\text{ T} - 0{,}1\text{ T}'
    op: 'Wykonujemy odejmowanie'
    why: 'Otrzymujemy całkowity przyrost wartości pola magnetycznego w czasie $\Delta t$.'
  - eq: '\Delta B = 0{,}5\text{ T}'
    op: 'Obliczamy zmianę strumienia magnetycznego ze wzoru $\Delta \Phi = \Delta B \cdot S \cdot \cos 0^\circ$'
    why: 'Skoro $\Phi = B \cdot S \cdot \cos\alpha$, a zmienia się tylko $B$, to przyrost strumienia magnetycznego $\Delta \Phi$ jest proporcjonalny do $\Delta B$.'
  - label: 'Krok 3 – Zmiana strumienia magnetycznego'
    eq: '\Delta \Phi = 0{,}5\text{ T} \cdot 0{,}002\text{ m}^2 \cdot 1'
    op: 'Wykonujemy mnożenie w weberach ($1\text{ Wb} = 1\text{ T} \cdot \text{m}^2$)'
    why: 'Iloczyn tesli i metra kwadratowego daje dokładnie jednostkę strumienia – weber ($\text{Wb}$).'
  - eq: '\Delta \Phi = 0{,}001\text{ Wb}'
    op: 'Zapisujemy prawo indukcji elektromagnetycznej Faradaya'
    why: 'Wartość średniego napięcia indukcyjnego zależy od liczby zwojów $N$ (ang. *number of turns*) i szybkości zmiany strumienia w czasie $\Delta t$ (*time*).'
  - label: 'Krok 4 – Zastosowanie prawa Faradaya'
    eq: '\lvert U_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t}'
    op: 'Podstawiamy dane liczbowe z jednostkami'
    why: 'Iloraz webera i sekundy daje dokładnie wolt ($\frac{\text{Wb}}{\text{s}} = \text{V}$).'
  - eq: '\lvert U_{\text{ind}} \rvert = 200 \cdot \frac{0{,}001\text{ Wb}}{0{,}05\text{ s}}'
    op: 'Mnożymy w liczniku ($200 \cdot 0{,}001 = 0{,}2$)'
    why: 'Najpierw upraszczamy iloczyn $200 \cdot 0{,}001$, co ułatwia końcowe dzielenie przez ułamek dziesiętny.'
  - eq: '\lvert U_{\text{ind}} \rvert = \frac{0{,}2}{0{,}05}\text{ V}'
    op: 'Wykonujemy dzielenie'
    why: 'Dzielenie przez $0{,}05$ odpowiada mnożeniu przez $20$ (ponieważ $0{,}05 = \frac{1}{20}$).'
  - eq: '\lvert U_{\text{ind}} \rvert = 4\text{ V}'
result: 'Na końcach zwojnicy wyindukuje się napięcie o wartości **$4\text{ V}$**.'
```

```callout
kind: wskazowka
title: 'Pułapka z centymetrami kwadratowymi'
text: |
  Pamiętaj, że $1\text{ cm} = 10^{-2}\text{ m}$, więc dla pola powierzchni podnosimy przelicznik do kwadratu:

  $$
  1\text{ cm}^2 = (10^{-2}\text{ m})^2
  $$

  $$
  1\text{ cm}^2 = 10^{-4}\text{ m}^2
  $$

  W zapisie dziesiętnym $1\text{ cm}^2$ to $0{,}0001\text{ m}^2$. Pomylenie $10^{-2}$ z $10^{-4}$ zawyża wynik napięcia aż stukrotnie!
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Napięcie w zwojnicy przy zanikaniu pola'
prompt: 'Przez cewkę liczącą $N = 500$ zwojów przechodzi strumień magnetyczny, który w czasie $\Delta t = 0{,}15\text{ s}$ maleje jednostajnie z $\Phi_1 = 0{,}008\text{ Wb}$ do $\Phi_2 = 0{,}002\text{ Wb}$. Oblicz wartość średniego napięcia wyindukowanego w tej cewce.'
hint: 'Oblicz najpierw wartość bezwzględną zmiany strumienia $\lvert \Delta \Phi \rvert = \lvert \Phi_2 - \Phi_1 \rvert$, a potem podstaw wszystkie dane do prawa Faradaya $\lvert U_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t}$.'
steps:
  - label: 'Krok 1 – Wartość bezwzględna zmiany strumienia'
    eq: '\lvert \Delta \Phi \rvert = \lvert \Phi_2 - \Phi_1 \rvert'
    op: 'Podstawiamy wartości strumienia $\Phi_1 = 0{,}008\text{ Wb}$ i $\Phi_2 = 0{,}002\text{ Wb}$'
    why: 'Pytanie dotyczy wartości (modułu) napięcia, więc bierzemy wartość bezwzględną zmiany strumienia $\lvert \Delta \Phi \rvert$. Znak minus przy zanikaniu pola określałby jedynie kierunek prądu.'
  - eq: '\lvert \Delta \Phi \rvert = \lvert 0{,}002\text{ Wb} - 0{,}008\text{ Wb} \rvert'
    op: 'Obliczamy różnicę i bierzemy jej wartość bezwzględną'
    why: 'Wartość bezwzględna z $-0{,}006\text{ Wb}$ wynosi dokładnie $0{,}006\text{ Wb}$.'
  - eq: '\lvert \Delta \Phi \rvert = 0{,}006\text{ Wb}'
    op: 'Zapisujemy prawo indukcji Faradaya'
    why: 'Napięcie indukowane rośnie proporcjonalnie do liczby zwojów $N$ (ang. *number of turns*) i szybkości zmiany strumienia w czasie $\Delta t$ (*time*).'
  - label: 'Krok 2 – Obliczenie napięcia indukcyjnego'
    eq: '\lvert U_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t}'
    op: 'Podstawiamy dane liczbowe z jednostkami'
    why: 'Wszystkie wielkości są w układzie SI, więc $\frac{\text{Wb}}{\text{s}}$ da wynik w woltach ($\text{V}$).'
  - eq: '\lvert U_{\text{ind}} \rvert = 500 \cdot \frac{0{,}006\text{ Wb}}{0{,}15\text{ s}}'
    op: 'Mnożymy $500 \cdot 0{,}006$ w liczniku'
    why: 'Ponieważ $500 \cdot 0{,}006 = 3$, pozbywamy się małego ułamka w liczniku.'
  - eq: '\lvert U_{\text{ind}} \rvert = \frac{3}{0{,}15}\text{ V}'
    op: 'Wykonujemy dzielenie'
    why: 'Rozszerzenie ułamka przez $100$ daje proste dzielenie $\frac{300}{15} = 20$.'
  - eq: '\lvert U_{\text{ind}} \rvert = 20\text{ V}'
result: 'Wartość średniego napięcia wyindukowanego w cewce wynosi **$20\text{ V}$**.'
```

```reveal
title: 'Zadanie 2: Tajemnica przeciętej rurki miedzianej'
prompt: 'Wyobraź sobie, że bierzesz identyczną miedzianą rurkę jak w doświadczeniu z powoli spadającym magnesem, ale przecinasz jej ściankę wzdłuż od samej góry aż do samego dołu wąską szczeliną o szerokości $1\text{ mm}$. Czy magnes neodymowy nadal będzie spadał w niej powoli jak w miodzie? Wyjaśnij dlaczego.'
hint: 'Zastanów się, po jakich torach krążą prądy wirowe w pełnej rurce i co zmienia wąska podłużna przerwa w przewodniku.'
answer: 'Nie! Magnes spadnie niemal tak szybko jak w powietrzu. W pełnej rurce prądy wirowe krążą dookoła jej obwodu w zamkniętych pierścieniach, tworząc silne pole hamujące. Podłużna szczelina **przerywa obwód** wokół rurki – duże prądy obwodowe nie mogą popłynąć (powstają jedynie bardzo słabe, lokalne wiry wewnątrz ścianki), więc hamowanie magnetyczne niemal całkowicie zanika.'
```

## Poćwicz pojęcia i symbole (polski – angielski)

```flashcards
title: Słowniczek indukcji elektromagnetycznej
cards:
  - { front: 'Indukcja elektromagnetyczna (ang. i sens)', back: '*Electromagnetic induction* – powstawanie napięcia elektrycznego w obwodzie pod wpływem zmiany strumienia magnetycznego.' }
  - { front: 'Strumień magnetyczny ($\Phi$)', back: 'Ang. *magnetic flux*; $\Phi = B \cdot S \cdot \cos\alpha$, jednostka: weber ($1\text{ Wb} = 1\text{ T} \cdot \text{m}^2$).' }
  - { front: 'Prawo Faradaya (wzór i sens)', back: 'Ang. *Faraday''s law*; $\lvert U_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t}$ – im szybsza zmiana strumienia i więcej zwojów, tym większe napięcie.' }
  - { front: 'Siła elektromotoryczna ($\mathcal{E}$, SEM)', back: 'Ang. *electromotive force (EMF)* – napięcie wytwarzane przez źródło (np. cewkę w zmiennym polu), mierzone w woltach ($\text{V}$).' }
  - { front: 'Reguła Lenza', back: 'Ang. *Lenz''s law* – prąd indukcyjny zawsze wytwarza pole przeciwdziałające zmianie strumienia, która go wywołała (skutek zasady zachowania energii).' }
  - { front: 'Prądy wirowe', back: 'Ang. *eddy currents* – zamknięte pętle prądu indukujące się w litych przewodnikach (np. w miedzianej rurce, w dnie garnka na indukcji lub w hamulcu kolejki górskiej).' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Bardzo silny magnes neodymowy leży całkowicie nieruchomo dokładnie wewnątrz zamkniętej miedzianej zwojnicy podłączonej do czułego galwanometru. Co wskazuje galwanometr?'
    explanation: 'Prawo Faradaya mówi, że napięcie indukcyjne zależy od szybkości ZMIANY strumienia magnetycznego w czasie. Gdy magnes nie porusza się i pole jest stałe, $\Delta \Phi = 0$, więc $U_{\text{ind}} = 0\text{ V}$.'
    options:
      - text: 'Wskazuje dokładnie zero, ponieważ strumień magnetyczny w zwojnicy jest duży, ale się nie zmienia.'
        correct: true
      - text: 'Wskazuje duży, stały prąd proporcjonalny do siły magnesu.'
        feedback: 'Sam silny magnes bez zmiany pola w czasie nie wytwarza żadnego prądu – właśnie na tym przez 10 lat potykały się pierwsze próby Faradaya.'
      - text: 'Wskazuje słaby prąd płynący na przemian w prawo i w lewo.'
        feedback: 'Bez zmiany pola magnetycznego w czasie nie ma żadnej przyczyny, która wprawiałaby elektrony w uporządkowany ruch.'
  - question: 'Wsuwasz biegun północny (N) magnesu do zamkniętej zwojnicy. Dlaczego zgodnie z regułą Lenza zwojnica stawia wyczuwalny opór (odpycha magnes)?'
    explanation: 'Gdyby zwojnica przyciągała magnes, rozpędzałaby go bez żadnej pracy z zewnątrz, generując jednocześnie prąd elektryczny – czyli tworzyłaby energię z niczego.'
    options:
      - text: 'Ponieważ energia elektryczna prądu indukcyjnego musi powstać kosztem pracy mechanicznej wykonanej przeciwko temu oporowi – wymaga tego zasada zachowania energii.'
        correct: true
      - text: 'Ponieważ miedziany drut jest ferromagnetykiem i zawsze odpycha biegun północny magnesu.'
        feedback: 'Miedź nie jest ferromagnetykiem. Zwojnica odpycha biegun N tylko dlatego, że płynie w niej prąd indukcyjny tworzący elektromagnes.'
      - text: 'Ponieważ siła grawitacji Ziemi przyciąga magnes zawsze w stronę przeciwną do zwojnicy.'
        feedback: 'Zjawisko zachodzi identycznie niezależnie od ustawienia zwojnicy względem Ziemi – za opór odpowiada pole magnetyczne prądu indukcyjnego.'
  - question: 'W pierwszym doświadczeniu wsuwasz magnes do zwojnicy w czasie $0{,}2\text{ s}$. W drugim doświadczeniu używasz zwojnicy mającej **dwa razy więcej zwojów** i wsuwasz ten sam magnes **dwa razy szybciej** (w czasie $0{,}1\text{ s}$). Jak zmieni się indukowane napięcie?'
    explanation: |
      Z prawa indukcji Faradaya:

      $$
      \lvert U_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t}
      $$

      Podwojenie liczby zwojów ($2N$) mnoży napięcie przez $2$, a dwukrotne skrócenie czasu ($\frac{\Delta t}{2}$ w mianowniku) mnoży wynik przez kolejne $2$:

      $$
      \lvert U_{\text{ind}}' \rvert = 2N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t / 2}
      $$

      $$
      \lvert U_{\text{ind}}' \rvert = 4 \cdot \lvert U_{\text{ind}} \rvert
      $$

      Łącznie indukowane napięcie wzrasta czterokrotnie.
    options:
      - text: 'Wzrośnie czterokrotnie.'
        correct: true
      - text: 'Wzrośnie dwukrotnie.'
        feedback: 'Dwukrotny wzrost daje samo podwojenie liczby zwojów albo samo przyspieszenie ruchu. Tutaj zachodzą oba czynniki jednocześnie!'
      - text: 'Nie zmieni się, bo dwa efekty wzajemnie się zniosą.'
        feedback: 'Oba czynniki działają w tę samą stronę – zwiększają napięcie, bo $N$ stoi w liczniku, a malejące $\Delta t$ w mianowniku.'
  - question: 'Dlaczego szklana płyta kuchenki indukcyjnej pozostaje stosunkowo chłodna, podczas gdy woda w stalowym garnku błyskawicznie się gotuje?'
    explanation: 'Szybko zmienne pole magnetyczne z cewki pod płytą swobodnie przenika przez izolujące szkło i indukuje silne prądy wirowe bezpośrednio w przewodzącym, ferromagnetycznym dnie garnka.'
    options:
      - text: 'Zmienne pole magnetyczne przechodzi przez izolujące szkło i indukuje grzejące prądy wirowe bezpośrednio w metalowym dnie garnka.'
        correct: true
      - text: 'Kuchenka wysyła promieniowanie podczerwone, które omija szkło i grzeje tylko wodę.'
        feedback: 'Kuchenka indukcyjna nie grzeje podczerwienią ani mikrofalami – źródłem ciepła są prądy wirowe indukowane w dnie garnka.'
      - text: 'Płyta jest chłodzona ciekłym azotem, a prąd przepływa bezpośrednio ze szkła do garnka.'
        feedback: 'Szkło jest izolatorem elektrycznym – między kuchenką a garnkiem nie przepływa żaden prąd przewodzenia, energia przekazywana jest wyłącznie przez pole magnetyczne.'
```

## Podsumowanie

- **Indukcja elektromagnetyczna** to powstawanie napięcia elektrycznego w obwodzie wywołane **zmianą strumienia magnetycznego** $\Phi = B \cdot S \cdot \cos\alpha$. Nieruchomy magnes w nieruchomej cewce daje dokładnie $0\text{ V}$.
- Według **prawa Faradaya** $\lvert U_{\text{ind}} \rvert = N \cdot \frac{\lvert \Delta \Phi \rvert}{\Delta t}$ napięcie jest tym większe, im więcej zwojów ma cewka oraz im szybciej zmienia się strumień magnetyczny.
- Na poziomie mikroskopowym elektrony w drucie wprawia w ruch albo **siła Lorentza** (gdy porusza się przewodnik), albo **wirowe pole elektryczne** wytworzone przez zmieniające się pole magnetyczne.
- **Reguła Lenza** jest strażnikiem zasady zachowania energii: prąd indukcyjny zawsze wytwarza pole magnetyczne przeciwdziałające zmianie strumienia, stąd wyczuwalny opór przy wsuwaniu i wysuwaniu magnesu.
- W litych przewodnikach zmienne pole wywołuje **prądy wirowe** (*eddy currents*) – to one hamują magnes w miedzianej rurce i wagonik kolejki górskiej, a także rozgrzewają dno garnka na kuchence indukcyjnej.
