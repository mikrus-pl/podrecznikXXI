---
title: "Projekt: stwórz grę planszową o budowie, nazwach i właściwościach związków organicznych"
requirements: ["S1.G1.1"]
minutes: 45
status: szkic
goals:
  - 'zaprojektujesz zespołowo edukacyjną grę planszową lub karcianą, w której zasady chemii organicznej stanowią rdzeń mechaniki rozgrywki,'
  - 'opracujesz bezbłędny merytorycznie zestaw kart obejmujący cztery rodzaje wzorów, nazewnictwo systematyczne i zwyczajowe, izomerię, właściwości oraz zastosowania związków organicznych,'
  - 'przeprowadzisz playtesting prototypu z innymi zespołami i wykorzystasz zebrane uwagi do ulepszenia zasad oraz balansu gry,'
  - 'zaprezentujesz gotową grę na forum klasy wraz z jasną, zwięzłą instrukcją i uzasadnieniem rozwiązań chemicznych.'
keywords: [gra planszowa, gra karciana, mechanika gry, playtesting, wzory organiczne, izomery, rozpuszczalność, projekt zespołowy]
---

## Dlaczego „rzuć kostką i odpowiedz na pytanie” to za mało?

Większość szkolnych gier edukacyjnych wygląda niestety identycznie: pusta ścieżka z trzydziestu kratek, kostka do gry i stos kartek z pytaniami jak na kartkówce. Po pięciu minutach nikt nie chce w to grać – bo chemia jest w takiej grze wyłącznie **przeszkodą**, która opóźnia kolejny rzut kostką.

Tymczasem twórcy najlepszych gier planszowych i karcianych na świecie wiedzą, że edukacja działa najlepiej wtedy, gdy **prawa nauki SĄ mechaniką gry**! Pomyśl o chemii organicznej jak o genialnym zestawie reguł do gry:

- **Czterowartościowość węgla** to gotowa zasada łączenia kart (nie wolno dołożyć piątego wiązania do węgla – za „pięciorękiego węgla” tracisz kolejkę!).
- **Izomeria konstytucyjna** to gotowa mechanika zaskoczenia (masz ten sam zestaw atomów $\text{C}_4\text{H}_{10}\text{O}$ co przeciwnik, ale układasz inny związek o zupełnie innej temperaturze wrzenia!).
- **Polarność i rozpuszczalność** to gotowa mapa z przeszkodami (karta z glukozą płynie szybkim nurtem „Rzeki Wodnej”, a karta z heksanem lub mentolem musi zjechać na „Autostradę Niepolarną”!).

W tym projekcie wcielisz się wraz ze swoim zespołem ($2$–$4$ osoby) w rolę studia projektowego gier planszowych. Waszym celem jest stworzenie gry, w którą klasa **naprawdę zechce zagrać** – i przy której mimochodem utrwali wzory, nazwy, właściwości oraz zastosowania związków organicznych.

## Trzy sprawdzone pomysły na mechanikę – wybierz lub zmiksuj!

Nie musisz zaczynać od białej kartki. Wybierzcie jedną z poniższych koncepcji bazowych albo połączcie ich najciekawsze elementy we własny projekt:

### Koncepcja 1: „Architekci Węgla” (gra karciana w budowanie cząsteczek)
Gracze dobierają na rękę karty klocków: fragmenty łańcuchów (`-CH3`, `-CH2-`, `>CH-`, `=CH-`), pierścień benzenowy oraz grupy funkcyjne (`-OH`, `-COOH`, `-COO-`, `-Cl`). W swojej turze budujesz przed sobą cząsteczkę, pilnując wartościowości każdego atomu. Aby „zamknąć” cząsteczkę i zdobyć punkty, musisz poprawnie podać jej **klasę**, **nazwę systematyczną lub zwyczajową** oraz **jedno zastosowanie z życia** (weryfikowane przez kartę kontrolną lub sędziego!). Premia punktowa przysługuje za zbudowanie cząsteczki będącej **izomerem** związku leżącego już na stole.

### Koncepcja 2: „Polowanie na Izomery i Cztery Wzory” (gra karciana typu kwartet / domino)
Talia składa się z zestawów po $4$ karty dla kilkunastu kluczowych związków (m.in. etanolu, etylenu, acetylenu, glicerolu, kwasów: mrówkowego, octowego, mlekowego, salicylowego, oraz par izomerów takich jak butan / 2-metylopropan czy propan-1-ol / propan-2-ol). Cztery karty w zestawie to: **(1) wzór sumaryczny**, **(2) wzór półstrukturalny**, **(3) wzór szkieletowy**, **(4) nazwa i zastosowanie**. Zwrot akcji: wzór sumaryczny pasuje do **obu izomerów**, więc gracze mogą podbierać sobie wzory sumaryczne, jeśli potrafią udowodnić, że mają w ręku inny izomer o tej samej liczbie atomów!

Zanim zaprojektujesz takie karty, przypomnij sobie w obrazie, ile różnych związków kryje jeden wzór sumaryczny.

```scene
model: chemia/wzory-i-izomery-wegla
title: 'Przypomnij sobie w obrazie: siedem związków z jednego wzoru'
caption: 'Wszystkie izomery konstytucyjne $\text{C}_4\text{H}_{10}\text{O}$: cztery alkohole i trzy etery. Kliknij miniaturę – to gotowy materiał na komplet kart (wzór sumaryczny, półstrukturalny, szkieletowy, nazwa).'
height: 480
params: { widok: izomery, wzor: C4H10O }
controls:
  - id: zapis
    label: Zapis
    type: choice
    value: szkieletowy
    options: [{ value: model, label: model 3D }, { value: strukturalny, label: strukturalny }, { value: polstrukturalny, label: półstrukturalny }, { value: szkieletowy, label: szkieletowy }]
  - { id: lancuch, label: Łańcuch główny i numery, type: toggle, value: false }
steps:
  - title: Jeden wzór sumaryczny
    text: 'Karta „$\text{C}_4\text{H}_{10}\text{O}$” pasuje do siedmiu różnych związków. Pierwszy z nich: łańcuch prosty z grupą $-\text{OH}$ na końcu.'
    state: { nr: 1, zapis: szkieletowy, lancuch: false }
  - title: Izomery położenia
    text: 'Ten sam łańcuch, grupa $-\text{OH}$ przy drugim atomie węgla. Zmienił się tylko lokant: butan-1-ol i butan-2-ol.'
    state: { nr: 2, zapis: szkieletowy, lancuch: true }
  - title: Izomery szkieletowe
    text: 'Łańcuch rozgałęziony: jeszcze dwa alkohole (miniatury 3 i 4). Razem cztery.'
    state: { nr: 3, zapis: szkieletowy, lancuch: true }
  - title: Inna klasa związków
    text: 'Tlen między atomami węgla – to już **eter**, nie alkohol. Karta sędziego: tak, $\text{C}_4\text{H}_{10}\text{O}$ może być eterem.'
    state: { nr: 5, zapis: polstrukturalny, lancuch: false }
  - title: Komplet czterech kart
    text: 'Dla każdego związku masz cztery zapisy: sumaryczny w panelu, półstrukturalny, szkieletowy i nazwę. Przełączaj je przyciskami pod rysunkiem.'
    state: { nr: 6, zapis: polstrukturalny, lancuch: false }
  - title: Twoja kolej
    text: 'Wybierz dwie miniatury, które dadzą najciekawszą parę kart „ten sam wzór sumaryczny, inna temperatura wrzenia”.'
    state: { nr: 4, zapis: model, lancuch: false }
parts:
  - id: izomery
    name: Pasek izomerów
    text: 'Każda miniatura to inny izomer konstytucyjny – ten sam wzór sumaryczny, inna kolejność połączeń. Kliknij miniaturę, żeby obejrzeć izomer w dużym polu.'
  - id: atom-c
    name: Atomy węgla
    text: 'Węgiel tworzy zawsze **4 wiązania**. W modelu to grafitowe kulki, we wzorze szkieletowym – każdy koniec kreski i każde załamanie.'
  - id: atom-o
    name: Atom tlenu
    text: 'Tlen tworzy **2 wiązania**. Jest heteroatomem, więc w każdym zapisie – także szkieletowym – wpisujemy go jawnie, razem z atomem H, jeśli jest z nim związany ($-\text{OH}$).'
  - id: wzor-sumaryczny
    name: Wzór sumaryczny
    text: 'Podaje tylko, ile jest atomów każdego pierwiastka. Nie mówi nic o tym, jak są połączone – dlatego ten sam wzór sumaryczny może mieć kilka izomerów.'
  - id: nazwa
    name: Nazwa i klasa związku
    text: 'Nazwa systematyczna jednoznacznie opisuje kolejność połączeń atomów. Dwa rysunki o tej samej nazwie to ta sama cząsteczka.'
  - id: lancuch-glowny
    name: Łańcuch główny i lokanty
    text: 'Najdłuższy ciągły łańcuch atomów węgla (limonkowe wiązania) i numery jego atomów – **lokanty**. Numerujemy od tego końca, który daje niższe numery.'
```

### Koncepcja 3: „Wyścig Rozpuszczalności” (gra planszowa z wyborem trasy)
Plansza ma dwa równoległe tory prowadzące od startu do mety – **„Rzekę Polarną ($\text{H}_2\text{O}$)”** oraz **„Szlak Niepolarny (Benzyna ekstrakcyjna)”** – połączone co kilka pól kładkami **„Most Etanolowy”**. Gracze zagrywają z ręki karty cząsteczek (np. glukoza, kwas cytrynowy, sacharoza, heksan, ksylen, mentol, kwas stearynowy, aspiryna, witamina C, limonen). Cząsteczka posuwa pionek naprzód **tylko na pasującym torze** (np. mentol na torze wodnym stoi w miejscu, ale na benzynie lub moście etanolowym pędzi $3$ pola do przodu!). Pola specjalne uruchamiają mini-wyzwania: *rozpoznaj grupę funkcyjną w leku*, *porównaj temperatury wrzenia* albo *rozszyfruj wzór szkieletowy*.

Oto przykłady, jak mogą wyglądać dobrze zaprojektowane, czytelne karty do takiej gry:

```text
+-----------------------------------+    +-----------------------------------+
| KARTA CZASTECZKI         [+3 PKT] |    | KARTA WYZWANIA: DETEKTYW          |
|-----------------------------------|    |-----------------------------------|
|             O                     |    | Nazwa zwyczajowa: KWAS MLEKOWY    |
|            //                     |    |                                   |
|  CH3 - CH - C - OH                |    | Wzor: CH3 - CH(OH) - COOH         |
|        |                          |    |                                   |
|        OH                         |    | Zadanie dla gracza:               |
|-----------------------------------|    | 1) Wskaz 2 grupy polarne.         |
| Klasa: hydroksykwas (kwas karb.)  |    | 2) Wybierz tor: WODA czy BENZYNA? |
| Tor: RZEKA POLARNA (H2O)          |    | 3) Podaj 1 miejsce wystepowania.  |
| Zastosowanie: jogurt, kiszonki    |    | (Odpowiedz na karcie klucza #14)  |
+-----------------------------------+    +-----------------------------------+
```

## Harmonogram projektu krok po kroku

```steps
title: Pięć etapów tworzenia świetnej gry chemicznej
steps:
  - icon: '🎯'
    title: 'Etap 1: Koncepcja, podział ról i zakres chemiczny (15 min)'
    text: 'Wybierzcie mechanikę, liczbę graczy ($2$–$4$) i docelowy czas partii (optymalnie $10$–$20$ minut, żeby dało się zagrać na jednej lekcji!). Podzielcie role w zespole: **architekt zasad**, **redaktor chemiczny** (odpowiada za $100\%$ poprawność wzorów i nazw), **projektant graficzny/kart** oraz **koordynator testów**.'
  - icon: '⚗️'
    title: 'Etap 2: Bank kart i kontrola jakości chemicznej (praca zespołowa)'
    text: 'Zaprojektujcie co najmniej $24$–$36$ kart lub pól (obejmujących: różne rodzaje wzorów, nazwy systematyczne i zwyczajowe, izomery, polarność/rozpuszczalność oraz zastosowania). **Redaktor chemiczny** sprawdza każdą kartę pod kątem czterowartościowości węgla, poprawności lokantów i zgodności z faktami.'
  - icon: '✂️'
    title: 'Etap 3: Brzydki prototyp „papier i nożyczki”'
    text: 'Złota zasada projektantów gier: **NIE rysujcie od razu pięknej, kolorowej planszy na brystolu!** Najpierw zróbcie szybki prototyp z pociętych kartek i pisaka – na pewno zmienicie w nim połowę zasad już po pierwszej próbnej rozgrywce!'
  - icon: '🎲'
    title: 'Etap 4: Playtesting z inną grupą z klasy'
    text: 'Oddajcie prototyp i napisaną instrukcję innemu zespołowi. **Ważna reguła testu:** podczas pierwszej rundy siedźcie cicho i TYLKO notujcie, gdzie testerzy się zacinają, jakich zasad nie rozumieją albo które karty są zbyt trudne lub zbyt łatwe.'
  - icon: '🏆'
    title: 'Etap 5: Poprawki, finalna oprawa i prezentacja'
    text: 'Uprośćcie zagmatwane reguły, poprawcie wyłapane usterki, wykonajcie czytelną, trwałą wersję końcową (z pudełkiem lub kopertą na karty oraz krótką instrukcją na 1 stronę A4) i zaprezentujcie grę klasie – najlepiej przez $5$-minutową pokazową rozgrywkę!'
done: 'Pamiętaj: najcenniejszym momentem całego projektu jest playtesting – to podczas niego gra zamienia się z pomysłu w naprawdę grywalny produkt!'
```

```callout
kind: wskazowka
title: Zasada jednej kartki A4 dla instrukcji
text: 'Jeśli instrukcja do szkolnej gry zajmuje pięć stron drobnym drukiem, nikt jej nie przeczyta. Dobra instrukcja mieści się na **jednej stronie A4** i ma cztery krótkie sekcje: **(1) Cel gry** (jedno zdanie – kto wygrywa?), **(2) Przygotowanie** (ile kart, gdzie stoją pionki?), **(3) Przebieg tury** (w $3$–$4$ punktach), **(4) Przykład jednego ruchu** (krótki obrazek lub opis pokazuje więcej niż akapit tekstu!).'
```

## BHP merytoryczne: jak wyłapać błędy chemiczne przed drukiem?

W grze edukacyjnej jeden błąd merytoryczny na karcie uczy graczy nieprawdy za każdym razem, gdy po nią sięgną. Zanim wydrukujecie lub przepiszecie karty na czysto, przejdźcie całą talię z poniższą listą kontrolną i tabelą kryteriów oceny:

| Kryterium oceny projektu | Poziom wzorowy (cel projektu) | Najczęstsza pułapka, której należy unikać |
| :--- | :--- | :--- |
| **Poprawność chemiczna** | Każdy atom $\text{C}$ ma $4$ wiązania, $\text{O}$ ma $2$, $\text{H}$ i halogeny po $1$; poprawne wzory szkieletowe, nazwy i rozpuszczalność | „Pięcioręki węgiel” w alkenach (np. $-\text{CH}_2=\text{CH}-$), mylenie mentolu z benzenem, błędy w numeracji lokantów |
| **Integracja chemii z mechaniką** | Wiedza chemiczna pomaga podejmować decyzje taktyczne w grze | Zwykła plansza z kostką, gdzie pytania można by podmienić na pytania z geografii i nic by się nie zmieniło |
| **Jasność instrukcji i tempo gry** | Nowy zespół potrafi zagrać po $3$ minutach czytania instrukcji; rozgrywka trwa $10$–$20$ min | Niejasne reguły rozstrzygania sporów, brak klucza odpowiedzi do weryfikacji, gra ciągnąca się bez końca |
| **Zakres merytoryczny** | Gra łączy budowę (różne wzory), nazewnictwo, właściwości (np. polarność/wrzenie) i zastosowania | Skupienie się wyłącznie na jednej wąskiej umiejętności (np. samych nazwach alkanów) |
| **Estetyka i czytelność** | Wyraźne wzory, duży kontrast czcionki, rozróżnialne kolory/ikony (także dla osób z zaburzeniami widzenia barw!) | Zbyt drobne, nieczytelne wzory szkieletowe albo ciemny tekst na ciemnym tle |

### Jak przeprowadzić świetny playtesting i 5-minutową prezentację w klasie?

Dobry **playtesting** (testowanie gry na żywych graczach) trwa ok. $10$–$15$ minut i pozwala wyłapać problemy, których autorzy nigdy nie zauważą, bo znają zasady na pamięć. Po zakończonej rundzie próbnej zadajcie testerom cztery konkretne pytania:

1. **Która zasada z instrukcji była niejasna i wymagała dopytywania?**
2. **Czy w którymś momencie gra zrobiła się nudna albo ktoś utknął bez sensownego ruchu?**
3. **Czy poziom trudności zadań chemicznych (wzorów, izomerów, rozpuszczalności) był dobrze wyważony?**
4. **Co było najbardziej satysfakcjonującym momentem rozgrywki – czyli co koniecznie trzeba zostawić?**

Podczas **prezentacji końcowej** (ok. $5$ minut na zespół) nie czytajcie całej instrukcji od deski do deski! Zamiast tego: (1) pokażcie w $30$ sekund cel gry i jak chemia napędza jej mechanikę; (2) rozłóżcie planszę lub $4$–$5$ przykładowych kart (w tym choć jedną ze wzorem szkieletowym i jedną z parą izomerów); (3) rozegrajcie na żywo **jedną błyskawiczną turę pokazową**; (4) opowiedzcie, co zmieniliście w grze po playtestingu!

```callout
kind: zapamietaj
title: Klucz odpowiedzi (karta sędziego) to obowiązkowy element gry!
text: 'Co się dzieje, gdy w środku rozgrywki dwie osoby spierają się, czy $\text{C}_4\text{H}_{10}\text{O}$ może być eterem albo czy kwas oleinowy ma $18$ atomów węgla? Dobra gra edukacyjna zawsze ma **ponumerowany klucz odpowiedzi (Kartę Sędziego)** albo kody QR/odwroty kart, które pozwalają rozstrzygnąć każdy spór chemiczny w $5$ sekund bez przerywania zabawy!'
```

```text
+-------------------------------------------------------------------+
|  PRZYKLADOWY KROK PO KROKU: 1 TURA W GRZE "WYSCIG ROZPUSZCZALNOSCI"|
|-------------------------------------------------------------------|
|  1. Gracz stoi na "Rzece Polarnej (H2O)", ma w reku 3 karty:      |
|     [Glukoza]  [Ksylen]  [Kwas stearynowy]                        |
|  2. Wybiera [Glukoze] (5 grup -OH -> polarna!) i plynie +3 pola.  |
|  3. Trafia na pole "SKRZYZOWANIE ETANOLOWE": moze przeskoczyc     |
|     na Szlak Niepolarny (Benzyna), zeby w kolejnej turze          |
|     wykorzystac mocne karty [Ksylen] i [Kwas stearynowy]!         |
+-------------------------------------------------------------------+
```

## Trening redaktora gry – znajdź błędy w prototypie!

Zanim zabierzesz się za własne karty, sprawdź swoje oko redaktora na dwóch sytuacjach z prawdziwego projektowania gier.

```reveal
title: 'Ćwiczenie 1: Wyłap trzy błędy chemiczne na karcie przeciwnika!'
prompt: 'Podczas playtestingu na stół trafiła poniższa prototypowa karta: *„Nazwa: 4-metylopentan-2-en | Wzór półstrukturalny: $\text{CH}_3-\text{CH}_2=\text{CH}-\text{CH(CH}_3)-\text{CH}_3$ | Rozpuszczalność: dobrze rozpuszcza się w wodzie dzięki wiązaniu podwójnemu”*. Wskaż i popraw wszystkie **trzy** błędy chemiczne na tej karcie!'
hint: 'Sprawdź kolejno: (1) poprawność nazwy alkenu (końcówka), (2) liczbę wiązań przy drugim atomie węgla, (3) polarność wiązania $\text{C}=\text{C}$.'
answer: '**Błąd 1 (wzór – wartościowość węgla!):** Drugi atom węgla w zapisie $-\text{CH}_2=\text{CH}-$ tworzy aż **$5$ wiązań** ($1$ z lewym węglem, $2$ z prawym i $2$ z wodorami)! Poprawny wzór półstrukturalny to **$\text{CH}_3-\text{CH}=\text{CH}-\text{CH(CH}_3)-\text{CH}_3$** (wzór sumaryczny $\text{C}_6\text{H}_{12}$). **Błąd 2 (nazwa systematyczna):** Dla alkenów w nazwie używamy końcówki **-en** bez sylab „an” przed lokantem – poprawna nazwa to **4-metylopent-2-en** (nie „pentan-2-en”). **Błąd 3 (rozpuszczalność):** Wiązanie podwójne $\text{C}=\text{C}$ ma $\Delta E = 0{,}00$, więc pozostaje **całkowicie niepolarne**! Ten węglowodór **nie rozpuszcza się w wodzie**, lecz świetnie w benzynie ekstrakcyjnej.'
```

```reveal
title: 'Ćwiczenie 2: Jak przerobić nudną kartę w ciekawą decyzję taktyczną?'
prompt: 'W pierwszej wersji gry „Wyścig Rozpuszczalności” karta **Mentol ($\text{C}_{10}\text{H}_{20}\text{O}$)** miała tylko tekst: *„Czy mentol rozpuszcza się w wodzie? Jeśli odpowiesz dobrze, przesuń pionek o 2 pola”*. Zaproponuj, jak przerobić tę kartę, żeby zmuszała gracza do prawdziwej decyzji strategicznej na planszy z trzema szlakami: Woda, Benzyna ekstrakcyjna i Most Etanolowy.'
hint: 'Wykorzystaj fakt, że mentol nie rozpuszcza się w wodzie, ale świetnie rozpuszcza się w benzynie oraz w etanolu – i daj graczowi wybór (np. zagranie na siebie albo jako pułapka na przeciwnika płynącego po Rzece Polarnej!).'
answer: 'Przykładowa świetna mechanika taktyczna: **Karta Mentol ($\text{C}_{10}\text{H}_{20}\text{O}$, $10\text{ C}$ i $1 \times -\text{OH}$)** ma dwie opcje użycia: **(A) Zagraj na swój pionek** na Szlaku Niepolarnym (Benzyna) lub na Moście Etanolowym → przesuń się o **$+3$ pola** (mentol świetnie się tu rozpuszcza!). **(B) Zagraj jako „Pułapkę Hydrofobową” na pionek przeciwnika** znajdujący się na Rzece Polarnej ($\text{H}_2\text{O}$) → przeciwnik zatrzymuje się na $1$ turę (krystalizacja nierozpuszczalnego mentolu w wodzie!), chyba że odrzuci kartę „Etanol – rozpuszczalnik pomostowy”. Taka karta uczy chemii przez akcję i emocje!'
```

```match
title: 'Połącz mechanikę gry z umiejętnością chemiczną, którą trenuje'
pairs:
  - { left: 'dokładanie kart fragmentów z kontrolą 4 wiązań przy każdym C', right: 'stosowanie założeń teorii strukturalnej i wartościowości atomów' }
  - { left: 'zbieranie kompletów 4 kart (sumaryczny, półstrukturalny, szkieletowy, nazwa)', right: 'sprawne przechodzenie między różnymi sposobami przedstawiania cząsteczek' }
  - { left: 'podbieranie przeciwnikowi karty wzoru sumarycznego innym związkiem', right: 'rozpoznawanie i budowanie izomerów konstytucyjnych' }
  - { left: 'wybór toru Rzeka Polarna (H₂O) lub Szlak Niepolarny (Benzyna)', right: 'przewidywanie rozpuszczalności z równowagi fragmentów polarnych i niepolarnych' }
  - { left: 'licytacja kart według temperatury wrzenia (etan, etanol, glicerol)', right: 'porównywanie siły wiązań wodorowych i sił van der Waalsa' }
```

## Sprawdź się

```quiz
title: Projektowanie gry chemicznej – quiz projektanta
questions:
  - question: 'Co odróżnia dobrze zaprojektowaną grę edukacyjną o chemii organicznej od zwykłego quizu przeniesionego na planszę z kostką?'
    options:
      - text: 'Reguły chemiczne (np. czterowartościowość węgla, izomeria, reguła „podobne rozpuszcza podobne”) bezpośrednio kształtują zasady gry i decyzje taktyczne graczy.'
        correct: true
      - text: 'Dobra gra edukacyjna musi mieć instrukcję dłuższą niż pięć stron i trwać co najmniej dwie godziny.'
        feedback: 'Zbyt długa instrukcja i wielogodzinna rozgrywka zniechęcają graczy i uniemożliwiają zagranie na lekcji. Najlepsze gry mają zwięzłe zasady i głębokie decyzje.'
      - text: 'W dobrej grze edukacyjnej nie wolno używać wzorów szkieletowych, bo są zbyt trudne.'
        feedback: 'Wręcz przeciwnie – wzory szkieletowe są super czytelne na małych kartach i świetnie nadają się do treningu ich odczytywania!'
    explanation: 'Integracja treści naukowych z mechaniką sprawia, że gracz nie traktuje chemii jak nudnej przeszkody, lecz jak narzędzie do wygranej.'
  - question: 'Dlaczego podczas pierwszego playtestingu prototypu z inną grupą twórcy gry powinni powstrzymać się od ustnego tłumaczenia zasad w trakcie rozgrywki?'
    options:
      - text: 'Aby sprawdzić, czy napisana instrukcja i opisy na kartach są naprawdę zrozumiałe same w sobie, oraz wyłapać ukryte luki i niejasności w zasadach.'
        correct: true
      - text: 'Ponieważ rozmawianie podczas gry planszowej jest niezgodne z regulaminem projektów szkolnych.'
        feedback: 'Chodzi o metodę badawczą testowania użyteczności: kiedy twórca dopowiada zasady z głowy, nigdy nie zauważy, czego brakuje w pisemnej instrukcji!'
      - text: 'Żeby testerzy szybciej się poddali i przyznali twórcom maksymalną ocenę.'
        feedback: 'Celem playtestingu jest znalezienie wszystkich wad prototypu ZANIM powstanie ostateczna wersja gry.'
    explanation: 'Cicha obserwacja podczas playtestingu bezlitośnie, ale niezwykle pomocnie pokazuje, które fragmenty instrukcji lub kart wymagają uproszczenia i doprecyzowania.'
  - question: 'W grze „Polowanie na Izomery” gracz zagrał kartę wzoru sumarycznego $\text{C}_4\text{H}_{10}$ i dołożył do niej dwie karty izomerów. Która para kart jest poprawna merytorycznie?'
    options:
      - text: 'butan ($\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_3$) oraz 2-metylopropan ($\text{CH}_3-\text{CH(CH}_3)-\text{CH}_3$)'
        correct: true
      - text: 'butan ($\text{C}_4\text{H}_{10}$) oraz but-1-en ($\text{C}_4\text{H}_8$)'
        feedback: 'But-1-en ma wzór $\text{C}_4\text{H}_8$, a nie $\text{C}_4\text{H}_{10}$ – nie są to izomery!'
      - text: 'butan oraz 2-metylobutan'
        feedback: '2-metylobutan ma aż $5$ atomów węgla ($\text{C}_5\text{H}_{12}$), więc nie pasuje do wzoru sumarycznego $\text{C}_4\text{H}_{10}$.'
    explanation: 'Izomery konstytucyjne muszą mieć dokładnie ten sam wzór sumaryczny ($\text{C}_4\text{H}_{10}$), ale inną kolejność połączenia atomów (łańcuch prosty vs rozgałęziony).'
  - question: 'Na karcie do gry umieszczono cząsteczkę o wzorze $\text{HOOC}-\text{COOH}$ z opisem „kwas mrówkowy, nierozpuszczalny w wodzie”. Co musi poprawić redaktor chemiczny?'
    options:
      - text: 'Obie informacje są błędne: $\text{HOOC}-\text{COOH}$ to **kwas szczawiowy** (kwas etanodiowy), a dzięki dwóm silnie polarnym grupom $-\text{COOH}$ na zaledwie $2$ atomy węgla dobrze rozpuszcza się w wodzie.'
        correct: true
      - text: 'Wzór jest poprawny dla kwasu mrówkowego, trzeba tylko poprawić rozpuszczalność na „dobrze rozpuszczalny w wodzie”.'
        feedback: 'Kwas mrówkowy ma tylko JEDEN atom węgla ($\text{HCOOH}$)! Związek z dwiema grupami karboksylowymi ($\text{HOOC}-\text{COOH}$) to kwas szczawiowy.'
      - text: 'Karta jest całkowicie poprawna i można ją oddać do druku.'
        feedback: 'Karta zawiera aż dwa poważne błędy – zarówno w nazwie zwyczajowej, jak i w rozpuszczalności.'
    explanation: 'Rzetelna kontrola merytoryczna kart (tzw. BHP merytoryczne) chroni grę przed utrwalaniem błędów.'
```

## Podsumowanie

- Najlepsze gry edukacyjne wplatają **prawa chemii wprost w mechanikę rozgrywki** (czterowartościowość węgla jako warunek dokładania kart, izomery jako zaskakujące zagrania, polarność jako wybór toru woda/benzyna).
- Kompletny projekt łączy wszystkie filary chemii organicznej: **cztery rodzaje wzorów**, **nazwy systematyczne i zwyczajowe**, **izomerię**, **właściwości fizyczne** oraz **zastosowania w codziennym życiu**.
- Zanim narysujecie finalną planszę, zróbcie **szybki papierowy prototyp** i przeprowadźcie **playtesting** z inną grupą – obserwując w ciszy, gdzie gracze napotykają trudności.
- Obowiązkowym etapem projektu jest **kontrola jakości chemicznej** każdej karty (wartościowość atomów, poprawność wzorów szkieletowych, lokantów i wniosków o polarności) oraz zwięzła instrukcja mieszcząca się na jednej stronie A4.
