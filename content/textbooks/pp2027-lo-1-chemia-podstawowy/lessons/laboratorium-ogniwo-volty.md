---
title: "Laboratorium: budujemy ogniwo Volty – jak chemia daje prąd"
requirements: ["III.1", "III.7"]
minutes: 45
status: szkic
goals:
  - 'zbudujesz i zbadasz pod kierunkiem nauczyciela proste ogniwo Volty oraz odczytasz jego napięcie na woltomierzu,'
  - 'wykonasz i opiszesz schematyczny rysunek ogniwa galwanicznego z wyraźnym oznaczeniem anody, katody i elektrolitu,'
  - 'określisz kierunek przepływu elektronów w obwodzie zewnętrznym oraz kierunek wędrówki kationów i anionów w elektrolicie,'
  - 'zapiszesz równania reakcji elektrodowych (utleniania na anodzie i redukcji na katodzie) oraz równanie sumaryczne w formie jonowej skróconej.'
keywords: [ogniwo galwaniczne, ogniwo Volty, anoda, katoda, elektrolit, przepływ elektronów, przepływ jonów, reakcje elektrodowe, polaryzacja elektrody]
---

## Jak złapać uciekające elektrony do pracy?

W poprzednim laboratorium cynk roztwarzał się w kwasie zgodnie z równaniem $\text{Zn} + 2\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$. Probówka zrobiła się ciepła, a uwolniona energia chemiczna bezpowrotnie rozproszyła się w powietrzu. Dlaczego nie udało się z niej zasilić nawet małej diody LED?

Ponieważ w probówce jony $\text{H}^+$ stykały się **bezpośrednio** z blaszką cynkową – elektrony przeskakiwały wprost z atomu cynku na sąsiedni jon wodorowy, na dystansie ułamka nanometra!

W 1800 roku włoski fizyk **Alessandro Volta** wpadł na genialny pomysł: a gdyby **rozdzielić miejsce oddawania elektronów i miejsce ich przyjmowania w przestrzeni**? Wystarczy zanurzyć w jednym naczyniu z elektrolitem dwie różne blaszki metalowe – **cynkową ($\text{Zn}$)** oraz **miedzianą ($\text{Cu}$)** – i połączyć je na zewnątrz drutem. Wtedy elektrony uwolnione przez cynk muszą przejść całą drogę przez przewód (a po drodze przez woltomierz, silniczek lub diodę LED!), zanim dotrą do miedzi i spotkają tam jony $\text{H}^+$. Tak narodziło się pierwsze w historii **ogniwo galwaniczne** – czyli chemiczne źródło prądu!

```callout
kind: definicja
title: Ogniwo galwaniczne (elektrochemiczne)
text: '**Ogniwo galwaniczne** to układ dwóch różnych elektrod (zwykle metali o różnej aktywności w szeregu elektrochemicznym) połączonych elektrolitem oraz zewnętrznym przewodnikiem, w którym energia samorzutnej reakcji utleniania-redukcji zamienia się bezpośrednio na energię elektryczną.'
```

## Budowa ogniwa Volty i schemat jego działania

```scene
model: chemia/ogniwo-volty-i-daniella
title: Ogniwo Volty – elektrony w drucie, jony w roztworze
caption: 'Model ogniwa budowanego w pracowni pod kierunkiem nauczyciela (rozcieńczony $\text{H}_2\text{SO}_4$ jest żrący – okulary i rękawiczki). Liczba drobin i tempo są umowne. O ile napięcie spada przy polaryzacji, zależy od ogniwa – model pokazuje tylko, że spada.'
height: 480
params: { ogniwo: volta, napiecie: 0.85 }
controls:
  - id: ogniwo
    label: Ogniwo
    type: choice
    options: [{ value: volta, label: Volty }, { value: daniell, label: Daniella }]
    value: volta
  - { id: jony, label: Ruch jonów, type: toggle, value: true }
steps:
  - title: Dwie blaszki w jednym kwasie
    text: 'Blaszka cynkowa i miedziana stoją w rozcieńczonym kwasie i **nie dotykają się**. Wyłącznik jest otwarty – elektrony nie mają drogi. Woltomierz dołączony do blaszek już pokazuje napięcie: w tym modelu 0,85 V (świeże ogniwo daje zwykle ok. 0,8–1,0 V).'
    state: { ogniwo: volta, etap: start, jony: false }
  - title: Zamknij obwód
    text: 'Kliknij **Zamknij obwód**. Niebieskie kulki to elektrony: płyną drutem **od cynku do miedzi** i po drodze zasilają odbiornik. Przyciskiem możesz zatrzymać film.'
    state: { ogniwo: volta, etap: start, jony: false }
  - title: 'Anoda: cynk się utlenia'
    text: 'Na blaszce cynkowej zachodzi $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$. Kationy $\text{Zn}^{2+}$ odchodzą do roztworu, a elektrony – w drut. Dlatego anoda ma znak **minus** i z czasem robi się cieńsza.'
    state: { ogniwo: volta, etap: praca, jony: false }
    focus: anoda
  - title: 'Katoda: wodór na miedzi'
    text: 'Elektrony dopływają do miedzi i tam spotykają kationy $\text{H}^+$: $2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$. Pęcherzyki pojawiają się **na miedzi**, choć miedź wcale się nie roztwarza – jest tylko „platformą” dla elektronów.'
    state: { ogniwo: volta, etap: praca, jony: false }
    focus: katoda
  - title: W roztworze płyną jony
    text: 'W elektrolicie nie ma swobodnych elektronów. Obwód zamykają jony: **kationy** ($\text{H}^+$, $\text{Zn}^{2+}$) wędrują ku katodzie, **aniony** ($\text{SO}_4^{2-}$) ku anodzie, gdzie równoważą nowe kationy cynku.'
    state: { ogniwo: volta, etap: praca, jony: true }
    focus: elektrolit
  - title: Po dłuższej pracy – polaryzacja
    text: 'Pęcherzyki $\text{H}_2$ oblepiły katodę. Gaz jest izolatorem, więc jonom $\text{H}^+$ coraz trudniej dotrzeć do miedzi: napięcie spada, elektrony płyną wolniej, odbiornik przygasa.'
    state: { ogniwo: volta, etap: koniec, jony: false }
  - title: Pomysł Daniella
    text: 'Każda blaszka stoi w roztworze własnej soli, a zlewki łączy klucz elektrolityczny. Na katodzie zamiast gazu osadza się miedź: $\text{Cu}^{2+} + 2\text{e}^- \to \text{Cu}$. Napięcie ok. 1,1 V trzyma się stabilnie. Kliknij **Zamknij obwód** i porównaj oba ogniwa.'
    state: { ogniwo: daniell, etap: start, jony: true }
parts:
  - id: anoda
    name: 'Anoda (−): blaszka cynkowa'
    text: 'Bardziej aktywny metal. Zachodzi tu **utlenianie**: $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$. Kationy cynku przechodzą do roztworu (blaszka robi się cieńsza), a elektrony odpływają drutem – stąd znak minus.'
  - id: katoda
    name: 'Katoda (+): blaszka miedziana'
    text: 'Mniej aktywny metal. Zachodzi tu **redukcja** – elektrony, które dopłynęły drutem, są przyjmowane przez kationy z roztworu: w ogniwie Volty przez $\text{H}^+$ (powstaje $\text{H}_2$), w ogniwie Daniella przez $\text{Cu}^{2+}$ (osadza się miedź). Sama blaszka miedziana się nie roztwarza.'
  - id: elektrolit
    name: Elektrolit
    text: 'Roztwór z jonami. Nie ma w nim swobodnych elektronów – ładunek przenoszą jony: kationy wędrują ku katodzie, aniony ku anodzie. W ogniwie Volty to rozcieńczony kwas, w ogniwie Daniella dwa osobne roztwory: $\text{ZnSO}_4$ i niebieski $\text{CuSO}_4$.'
  - id: klucz
    name: Klucz elektrolityczny
    text: 'Rurka z żelem solnym łącząca dwie zlewki ogniwa Daniella. Przepuszcza jony (zamyka obwód wewnętrzny), ale nie pozwala roztworom się zmieszać. Elektrony przez niego nie płyną.'
  - id: woltomierz
    name: Woltomierz
    text: 'Dołączony do obu blaszek mierzy napięcie ogniwa: świeże ogniwo Volty daje zwykle ok. 0,8–1,0 V, ogniwo Daniella ok. 1,1 V.'
  - id: przewod
    name: Przewód z wyłącznikiem i odbiornikiem
    text: 'Obwód zewnętrzny. Po zamknięciu wyłącznika płyną nim **elektrony** – zawsze od anody (Zn) do katody (Cu) – i po drodze wykonują pracę w odbiorniku.'
  - id: rownania
    name: Równania elektrodowe
    text: 'Po lewej utlenianie na anodzie, po prawej redukcja na katodzie. Licznik pośrodku pokazuje, ile elektronów przeszło drutem – każda para elektronów to jeden atom cynku mniej na anodzie.'
```

Przyjrzyj się uważnie schematowi klasycznego ogniwa Volty zbudowanego z elektrody cynkowej ($\text{Zn}$) i miedzianej ($\text{Cu}$), zanurzonych w rozcieńczonym kwasie siarkowym(VI) $\text{H}_2\text{SO}_4\text{(aq)}$ (jako elektrolitu można też użyć rozcieńczonego $\text{HCl}$, roztworu soli z octem lub nawet soku z cytryny):

```text
                      elektrony (e-)
                   ------------------>
              +-----------( V )-----------+
              |         woltomierz        |
              |                           |
          +---+---+                   +---+---+
          |  (-)  |                   |  (+)  |
          | ANODA |                   |KATODA |
     +----|  Zn   |-------------------|  Cu   |----+
     |    |       |                   |       |    |
     |    |       |  kationy (H+,Zn2+)|   o   |    |  o = pecherzyki
     |    |       |  ===============> |  o o  |    |      gazu H2
     |    |       |                   |   o   |    |
     |    |       |  <=============== |       |    |
     |    |       |  aniony (SO4 2-)  |       |    |
     |    +-------+                   +-------+    |
     |  Zn -> Zn2+ + 2e-          2H+ + 2e- -> H2  |
     |    (utlenianie)               (redukcja)    |
     |         elektrolit: H2SO4(aq)               |
     +---------------------------------------------+
```

Zobacz, jak elegancko łączą się w tym schemacie dwa zupełnie różne światy transportu ładunku:
1. **W obwodzie zewnętrznym (przewód metaliczny + woltomierz):** nośnikami prądu są wyłącznie **swobodne elektrony ($\text{e}^-$)**. Wypływają z bardziej aktywnego metalu – **cynku (anoda `-`)** – i płyną przewodem do mniej aktywnej **miedzi (katoda `+`)**.
2. **W obwodzie wewnętrznym (elektrolit w zlewce):** w wodnym roztworze nie ma swobodnych elektronów! Prąd przenoszą tam **jony**. Aby roztwór pozostał elektrycznie obojętny, a obwód był zamknięty:
   - dodatnie **kationy** ($\text{H}^+$ oraz powstające $\text{Zn}^{2+}$) wędrują w stronę **katody (`+`)**, gdzie jony $\text{H}^+$ pobierają napływające elektrony,
   - ujemne **aniony** ($\text{SO}_4^{2-}$ lub $\text{Cl}^-$) wędrują w stronę **anody (`-`)**, równoważąc nadmiar dodatniego ładunku nowych kationów $\text{Zn}^{2+}$.

**Dlaczego kationy płyną do katody (`+`), skoro jednakowe ładunki się odpychają?** Znaki `+` i `-` opisują bieguny ogniwa od strony przewodu, a w samym roztworze sytuacja wygląda inaczej. Przy anodzie wciąż przybywa nowych jonów $\text{Zn}^{2+}$, więc roztwór obok niej staje się lekko dodatni. Przy katodzie jony $\text{H}^+$ zamieniają się w wodór, więc zostaje tam przewaga ujemnych jonów $\text{SO}_4^{2-}$. Kationy są zatem odpychane od okolic anody i przyciągane w okolice katody, a aniony wędrują odwrotnie.

```callout
kind: zapamietaj
title: Złota reguła elektrod w ogniwie galwanicznym
text: |
  - **Anoda** – elektroda, na której ZAWSZE zachodzi **utlenianie** (oddawanie elektronów). W ogniwie galwanicznym tworzy ją bardziej aktywny metal (tutaj $\text{Zn}$) i ma ona znak **ujemny (`-`)**, bo stąd wypływają elektrony w drut!
  - **Katoda** – elektroda, na której ZAWSZE zachodzi **redukcja** (przyjmowanie elektronów). W ogniwie galwanicznym tworzy ją mniej aktywny metal (tutaj $\text{Cu}$) i ma ona znak **dodatni (`+`)**, bo tu elektrony dopływają z drutu!

  Proste skojarzenie: **A**noda = oddaw**A**nie elektronów (utlenianie); **K**atoda = przyjmowanie / redu**K**cja!
```

## Równania reakcji elektrodowych i równanie sumaryczne

Zapiszmy dokładnie, co dzieje się na każdej z dwóch elektrod klasycznego ogniwa Volty z rozcieńczonym kwasem:

- **Anoda (`-`, elektroda cynkowa) – proces utleniania:**
  $$\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$$
  Atomy cynku ze stopnia utlenienia $0$ utleniają się do jonów $\text{Zn}^{2+}$ (stopień utlenienia $+\text{II}$) i przechodzą do roztworu. Z czasem blaszka cynkowa staje się coraz cieńsza (ubywa jej masy). Cynk pełni rolę **reduktora**.

- **Katoda (`+`, elektroda miedziana) – proces redukcji:**
  $$2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$$
  Elektrony dopływające drutem na powierzchnię miedzi są wychwytywane przez kationy $\text{H}^+$ z elektrolitu. Stopień utlenienia wodoru maleje z $+\text{I}$ do $0$ i na powierzchni blaszki miedzianej pojawiają się pęcherzyki gazowego wodoru $\text{H}_2$! Kationy $\text{H}^+$ są **utleniaczem**, a sama miedź **nie roztwarza się** – pełni rolę przewodzącej „platformy”, na której elektrony spotykają jony $\text{H}^+$.

- **Sumaryczne równanie reakcji (zapis jonowy skrócony):**
  Dodajemy stronami oba równania elektrodowe i skracamy $2\text{e}^-$ występujące po obu stronach:
  $$\text{Zn} + 2\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$$

Porównaj to równanie z reakcją cynku w probówce z poprzedniej lekcji: **sumaryczny zapis chemiczny jest dokładnie taki sam!** Różnica tkwi w inżynierii układu: w probówce energia poszła w ciepło, a w ogniwie Volty ta sama przemiana napędza przepływ prądu elektrycznego.

## Laboratorium krok po kroku: konstruujemy i badamy ogniwo

**Odczynniki i sprzęt:** zlewka $100\ \text{cm}^3$, blaszka cynkowa ($\text{Zn}$) i blaszka miedziana ($\text{Cu}$), papier ścierny, rozcieńczony roztwór kwasu siarkowego(VI) $\text{H}_2\text{SO}_4\text{(aq)}$ ok. $5\%$ (w wariancie domowym lub uproszczonym: świeży sok z cytryny albo roztwór soli kuchennej z octem), 2 przewody z krokodylkami, woltomierz cyfrowy (zakres $2\ \text{V}$), opcjonalnie druga i trzecia zlewka oraz czerwona dioda LED.

```callout
kind: uwaga
title: BHP i częsty błąd montażowy
text: 'Pracuj w **okularach ochronnych** i **rękawiczkach** – rozcieńczony $\text{H}_2\text{SO}_4$ jest substancją żrącą. Podczas zanurzania blaszek w zlewce pilnuj, aby **blaszki $\text{Zn}$ i $\text{Cu}$ NIE dotykały się nawzajem wewnątrz roztworu**! Jeśli się zetkną, powstanie zwarcie wewnętrzne: elektrony popłyną bezpośrednio z cynku na miedź i woltomierz pokaże $0\ \text{V}$.'
```

```steps
title: Instrukcja wykonania i badania ogniwa Volty
steps:
  - icon: 1
    title: Oczyść obie elektrody
    text: 'Przeszlifuj dokładnie blaszkę cynkową ($\text{Zn}$) i miedzianą ($\text{Cu}$) papierem ściernym, aby usunąć warstwę tlenków. Czysty metal zapewnia dobry kontakt z elektrolitem i wyższe, stabilniejsze napięcie.'
  - icon: 2
    title: Zanurz elektrody w elektrolicie (bez podłączania przewodów!)
    text: 'Wlej do zlewki ok. $60\ \text{cm}^3$ rozcieńczonego $\text{H}_2\text{SO}_4\text{(aq)}$. Zanurz osobno blaszkę $\text{Zn}$ i blaszkę $\text{Cu}$ naprzeciw siebie (bez stykania!). Obserwuj obie blaszki: na czystym cynku widać tylko bardzo słabe bąbelki, a na miedzi **nie dzieje się nic**.'
  - icon: 3
    title: Zamknij obwód przez woltomierz
    text: 'Podłącz przewód z czarnego gniazda COM woltomierza do cynku (`-`), a z czerwonego gniazda V do miedzi (`+`). Odczytaj napięcie – dla świeżego ogniwa Volty wynosi ono zwykle około **0,8–1,0 V** (dodatni znak odczytu potwierdza, że $\text{Cu}$ ma potencjał dodatni, a $\text{Zn}$ ujemny!).'
  - icon: 4
    title: Obserwuj elektrodę miedzianą po zamknięciu obwodu
    text: 'Połącz obie blaszki przez niewielki odbiornik, np. mały opornik lub żaróweczkę (amperomierz wpinaj tylko szeregowo z odbiornikiem, nigdy bezpośrednio między blaszki), i spójrz na blaszkę **miedzianą**. Zaskakująca obserwacja: pęcherzyki wodoru $\text{H}_2$ zaczynają wydzielać się właśnie **na miedzi**! Nie dlatego, że miedź roztwarza się w kwasie, lecz dlatego, że dopływają tam elektrony z cynku.'
  - icon: 5
    title: 'Obserwuj napięcie po 1–2 minutach (zjawisko polaryzacji)'
    text: 'Sprawdź wskazanie woltomierza po minucie pracy pod obciążeniem i przyjrzyj się powierzchni blaszki miedzianej. Zauważysz, że napięcie wyraźnie **spada**, a miedź jest pokryta gęstym płaszczem przylegających pęcherzyków gazu.'
done: Ogniwo zbudowane i zbadane!
```

## Pięta achillesowa ogniwa Volty – zjawisko polaryzacji

Jeśli ogniwo Volty połączysz z małym odbiornikiem (na przykład kilkoma ogniwami w szeregu zasilisz czerwoną diodę LED), zauważysz po chwili, że dioda przygasa, a napięcie spada. Winne jest zjawisko **polaryzacji elektrody miedzianej**.

Pęcherzyki gazowego wodoru ($\text{H}_2$) powstające na katodzie nie odrywają się natychmiast – oblepiają blaszkę miedzianą cienką warstwą gazu. Gazowy wodór jest **izolatorem elektrycznym**: blokuje powierzchnię miedzi, utrudnia nowym jonom $\text{H}^+$ dostęp do elektronów i gwałtownie zwiększa opór wewnętrzny ogniwa. W efekcie ogniwo Volty potrafi dostarczać prąd tylko przez krótki czas!

```callout
kind: ciekawostka
title: Jak rozwiązano problem bąbelków wodoru?
text: 'W 1836 roku angielski chemik **John Frederic Daniell** rozwiązał problem polaryzacji jednym genialnym ruchem: zamiast pozwalać na redukcję jonów $\text{H}^+$ do gazu $\text{H}_2$, zanurzył elektrodę miedzianą w roztworze soli miedzi(II) ($\text{CuSO}_4$). Wtedy na katodzie zachodzi reakcja $\text{Cu}^{2+} + 2\text{e}^- \to \text{Cu}$ – zamiast izolujących bąbelków gazu na miedzi osadza się świeża, przewodząca warstwa czystej miedzi! O ogniwie Daniella i innych historycznych konstrukcjach dowiesz się szczegółowo w kolejnej lekcji projektowej.'
```

## Ćwiczenia i zadania

```match
title: Rozszyfruj elementy ogniwa Volty
task: Połącz każdy element ogniwa $\text{Zn}$/$\text{Cu}$ w rozcieńczonym kwasie z jego rolą.
pairs:
  - { left: 'Blaszka cynkowa ($\text{Zn}$)', right: 'Anoda (`-`), na której zachodzi utlenianie $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$' }
  - { left: 'Blaszka miedziana ($\text{Cu}$)', right: 'Katoda (`+`), na której jony $\text{H}^+$ przyjmują elektrony' }
  - { left: 'Przewód miedziany łączący elektrody', right: 'Droga przepływu elektronów od anody (`-`) do katody (`+`)' }
  - { left: 'Roztwór $\text{H}_2\text{SO}_4\text{(aq)}$', right: 'Elektrolit – źródło jonów $\text{H}^+$ oraz ośrodek wędrówki kationów i anionów' }
  - { left: 'Pęcherzyki $\text{H}_2$ oblepiające katodę', right: 'Przyczyna polaryzacji elektrody i spadku napięcia ogniwa' }
```

```reveal
title: 'Zadanie 1: Dlaczego dioda LED potrzebuje kilku ogniw Volty?'
prompt: 'Jedno ogniwo Volty (z elektrodami $\text{Zn}$ i $\text{Cu}$ w rozcieńczonym kwasie lub soku z cytryny) daje w warunkach szkolnych napięcie około $0{,}85\ \text{V}$. Czerwona dioda LED zaczyna świecić dopiero przy napięciu co najmniej $1{,}8\ \text{V}$. Ile takich ogniw trzeba połączyć i w jaki sposób (szeregowo czy równolegle), aby dioda zaświeciła?'
hint: 'Przy połączeniu szeregowym (`+` pierwszego ogniwa do `-` drugiego) napięcia ogniw sumują się.'
answer: 'Należy połączyć **szeregowo co najmniej 3 ogniwa** (elektrodę $\text{Cu}$ pierwszego ogniwa z elektrodą $\text{Zn}$ drugiego, a $\text{Cu}$ drugiego z $\text{Zn}$ trzeciego). Łączne napięcie wyniesie wtedy $3 \cdot 0{,}85\ \text{V} = 2{,}55\ \text{V}$, co wystarczy do wyraźnego zaświecenia czerwonej diody LED (dla 2 ogniw byłoby to tylko $1{,}7\ \text{V}$ – za mało!).'
```

```reveal
title: 'Zadanie 2: Zamiana elektrody cynkowej na magnezową albo miedzianą'
prompt: 'W ogniwie Volty z elektrodą miedzianą ($\text{Cu}$) w rozcieńczonym kwasie siarkowym(VI) rozważ dwa warianty zmiany drugiej elektrody: (a) zamiast cynku ($\text{Zn}$) wkładamy blaszkę magnezową ($\text{Mg}$); (b) zamiast cynku wkładamy blaszkę miedzianą (dwie jednakowe blaszki $\text{Cu}$). Przewidź, jak zmieni się napięcie w obu przypadkach i uzasadnij odpowiedź na podstawie szeregu elektrochemicznego.'
hint: 'Im większa różnica aktywności między dwoma metalami w szeregu elektrochemicznym, tym wyższe napięcie daje ogniwo.'
answer: '**(a) Para $\text{Mg}$–$\text{Cu}$:** Magnez leży w szeregu elektrochemicznym znacznie dalej na lewo od cynku (jest aktywniejszy, jeszcze łatwiej oddaje elektrony). Dlatego napięcie ogniwa wyraźnie **wzrośnie** (do ponad $1{,}5\ \text{V}$), a anodą (`-`) będzie $\text{Mg}$ ($\text{Mg} \to \text{Mg}^{2+} + 2\text{e}^-$). **(b) Para $\text{Cu}$–$\text{Cu}$:** Obie elektrody są identyczne – brak różnicy aktywności metali, więc brak siły napędzającej przepływ elektronów. Woltomierz wskaże **$0\ \text{V}$**.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: budowa i działanie ogniwa Volty'
questions:
  - question: 'W którym kierunku płyną elektrony w przewodzie zewnętrznym ogniwa Volty zbudowanego z elektrod $\text{Zn}$ i $\text{Cu}$?'
    options:
      - text: 'Od elektrody cynkowej (anody `-`) do elektrody miedzianej (katody `+`).'
        correct: true
      - text: 'Od elektrody miedzianej (katody `+`) do elektrody cynkowej (anody `-`).'
        feedback: 'Od `+` do `-` przyjmuje się w fizyce umowny kierunek prądu, ale rzeczywiste elektrony w drucie płyną od anody (`-`, $\text{Zn}$) do katody (`+`, $\text{Cu}$).'
      - text: 'Bezpośrednio przez roztwór elektrolitu od $\text{Zn}$ do $\text{Cu}$.'
        feedback: 'W roztworze wodnym prąd przenoszą jony, a nie swobodne elektrony.'
  - question: 'Jaką reakcję opisuje równanie zachodzące na anodzie (`-`) w ogniwie Volty?'
    options:
      - text: '$\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$ (utlenianie cynku)'
        correct: true
      - text: '$2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$ (redukcja jonów wodorowych)'
        feedback: 'To reakcja zachodząca na **katodzie (`+`)**, czyli na powierzchni miedzi.'
      - text: '$\text{Cu} \to \text{Cu}^{2+} + 2\text{e}^-$ (utlenianie miedzi)'
        feedback: 'Miedź jest mniej aktywna niż cynk i leży za wodorem – nie ulega utlenianiu w ogniwie Volty.'
      - text: '$\text{Zn}^{2+} + 2\text{e}^- \to \text{Zn}$ (redukcja jonów cynku)'
        feedback: 'Cynk oddaje elektrony (utlenia się), a nie je przyjmuje.'
  - question: 'Co płynie w roztworze elektrolitu wewnątrz pracującego ogniwa Volty i w jakim kierunku?'
    options:
      - text: 'Jony: kationy ($\text{H}^+, \text{Zn}^{2+}$) wędrują ku katodzie (`+`), a aniony ($\text{SO}_4^{2-}$) ku anodzie (`-`).'
        correct: true
      - text: 'Swobodne elektrony płyną od katody do anody.'
        feedback: 'Elektrony płyną wyłącznie przez metalowe przewody i elektrody, nigdy swobodnie przez wodny elektrolit.'
      - text: 'Jony nie przemieszczają się w elektrolicie – cały prąd płynie tylko drutem.'
        feedback: 'Bez migracji jonów w elektrolicie obwód byłby otwarty i przepływ prądu natychmiast by ustał.'
  - question: 'Dlaczego po zamknięciu obwodu ogniwa Volty pęcherzyki gazu pojawiają się obficie na blaszce miedzianej?'
    options:
      - text: 'Elektrony dopływające drutem z cynku trafiają na miedź, gdzie redukują jony $\text{H}^+$ z roztworu do gazowego wodoru $\text{H}_2$.'
        correct: true
      - text: 'Miedź zaczyna wtedy roztwarzać się w rozcieńczonym kwasie.'
        feedback: 'Miedź nie reaguje z rozcieńczonym kwasem i jej masa podczas pracy ogniwa Volty się nie zmniejsza.'
      - text: 'Woda wrze na skutek podgrzewania miedzi.'
        feedback: 'To nie para wodna, lecz gazowy wodór powstający w reakcji $2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$.'
  - question: 'Co jest główną przyczyną szybkiego spadku napięcia (polaryzacji) w klasycznym ogniwie Volty?'
    options:
      - text: 'Oblepianie powierzchni katody miedzianej przez izolujące pęcherzyki gazowego wodoru $\text{H}_2$.'
        correct: true
      - text: 'Natychmiastowe całkowite roztworzenie całej blaszki cynkowej w pierwszej sekundzie.'
        feedback: 'Blaszka cynkowa wystarcza na długi czas pracy – napięcie spada dużo wcześniej z powodu warstwy gazu blokującej katodę.'
      - text: 'Zamiana elektrolitu w czysty metal.'
        feedback: 'Elektrolit pozostaje roztworem jonowym; problemem jest bariera z pęcherzyków $\text{H}_2$ na katodzie.'
```

## Podsumowanie

- **Ogniwo galwaniczne** rozdziela w przestrzeni utlenianie i redukcję, dzięki czemu samorzutna reakcja redoks wymusza przepływ prądu elektrycznego w obwodzie zewnętrznym.
- W ogniwie Volty ($\text{Zn}$/$\text{Cu}$ w rozcieńczonym kwasie):
  - na **anodzie (`-`, $\text{Zn}$)** zachodzi **utlenianie**: $\text{Zn} \to \text{Zn}^{2+} + 2\text{e}^-$,
  - na **katodzie (`+`, $\text{Cu}$)** zachodzi **redukcja**: $2\text{H}^+ + 2\text{e}^- \to \text{H}_2\uparrow$,
  - równanie sumaryczne (jonowe skrócone): $\text{Zn} + 2\text{H}^+ \to \text{Zn}^{2+} + \text{H}_2\uparrow$.
- W przewodach zewnętrznych płyną **elektrony** (od anody `-` do katody `+`), natomiast w elektrolicie prąd przenoszą **jony** (kationy zmierzają ku katodzie `+`, a aniony ku anodzie `-`).
- Ograniczeniem ogniwa Volty jest **polaryzacja katody** pęcherzykami $\text{H}_2$, co stało się impulsem do wynalezienia stabilniejszego ogniwa Daniella.
