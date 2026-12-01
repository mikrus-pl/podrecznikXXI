---
title: "Profilaktyka – zdrowie na lata"
requirements: ["III.1.3", "III.1.4", "III.1.5", "III.4.8", "III.11.7"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, na czym polega profilaktyka zdrowotna i dlaczego chroni zarówno jedną osobę, jak i całą społeczność,'
  - 'wytłumaczysz, w jaki sposób promieniowanie UV uszkadza DNA komórek skóry oraz jak skutecznie chronić skórę przed słońcem,'
  - 'zastosujesz zasadę ABCDE do wstępnej oceny znamion na skórze,'
  - 'zinterpretujesz dane o przeżywalności w chorobach nowotworowych i uzasadnisz ogromne znaczenie wczesnej diagnostyki.'
keywords: [profilaktyka, badania bilansowe, morfologia krwi, promieniowanie UV, foton, DNA, mutacja, melanina, SPF, zasada ABCDE, nowotwór, wczesna diagnostyka, badania przesiewowe]
---

## Przegląd roweru zanim pęknie hamulec

Przed dłuższą wycieczką rowerową sprawdzasz opony, smarujesz łańcuch i zaciskasz klamki hamulców. Nikt rozsądny nie czeka, aż hamulec pęknie dopiero na stromym zjeździe z górki. Kilka minut uwagi przed wyjazdem pozwala uniknąć poważnego wypadku.

Z ludzkim organizmem działa dokładnie ta sama zasada: **lepiej zapobiegać, niż leczyć**. W medycynie takie przemyślane dbanie o ciało, zanim pojawi się poważna choroba, nazywamy **profilaktyką**.

## Profilaktyka – tarcza dla Ciebie i dla innych

Kiedy myślimy o lekarzu, zwykle wyobrażamy sobie wizytę podczas gorączki albo złamania ręki. Tymczasem najważniejsze spotkania ze zdrowiem odbywają się wtedy, gdy czujesz się świetnie.

```callout
kind: definicja
title: Profilaktyka zdrowotna
text: 'Zespół świadomych działań, które **zapobiegają rozwojowi chorób** albo pozwalają **wykryć je na bardzo wczesnym etapie**, zanim wywołają poważne szkody w organizmie.'
```

Profilaktyka działa na dwóch poziomach. Po pierwsze chroni **zdrowie osobiste** – wzmacnia narządy i pozwala wcześnie wychwycić drobne nieprawidłowości (np. niedobór żelaza, próchnicę czy podwyższone ciśnienie tętnicze). Po drugie wspiera **zdrowie społeczne**: gdy szczepisz się przeciw chorobom zakaźnym, myjesz ręce i zostajesz w domu z infekcją, przerywasz łańcuch zakażeń i chronisz osoby bardziej wrażliwe – niemowlęta, seniorów oraz pacjentów w trakcie leczenia.

```scene
model: biologia/odpornosc-populacyjna
title: Szczepienie chroni także innych
caption: 'Model: 120 osób i jeden chory na odrę. To jedna z wielu możliwych historii – w prawdziwej epidemii decyduje też przypadek. Uproszczenie: szczepionka chroni w 100%.'
height: 460
start: steps
params: { choroba: odra, zaszczepieni: 0, krok: 0, prog: false, odtwarzaj: false }
steps:
  - title: 120 osób i jeden chory
    text: 'Każdy pionek to jedna osoba. Szare są **podatne** na zakażenie. Pięć osób z bursztynową obwódką **nie może być zaszczepionych** (np. niemowlę albo osoba w trakcie leczenia). W przerywanym kółku stoi pierwszy chory na odrę.'
    state: { choroba: odra, zaszczepieni: 0, krok: 0, prog: false, odtwarzaj: false }
  - title: Nikt nie jest zaszczepiony
    text: 'Jeden chory na odrę zakaża średnio ok. 15 osób, a każda z nich – kolejne. W końcu chorują wszyscy, także osoby, których nie można szczepić.'
    state: { choroba: odra, zaszczepieni: 0, krok: 14, prog: false, odtwarzaj: false }
  - title: 95% zaszczepionych
    text: 'Niebieskie pionki to osoby zaszczepione: nie chorują i nie przekazują wirusa dalej. Łańcuch zakażeń urywa się na starcie, choć pięć osób nie jest zaszczepionych – **chroni je otoczenie**.'
    state: { choroba: odra, zaszczepieni: 95, krok: 14, prog: true, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Zmieniaj odsetek zaszczepionych i włączaj **Odtwarzaj**. Policz chorych przy $50\%$, $85\%$ i $95\%$ zaszczepionych.'
    state: { choroba: odra, zaszczepieni: 50, krok: 0, prog: false, odtwarzaj: false }
parts:
  - id: podatni
    name: Osoby podatne
    text: Nie były szczepione i nie chorowały. Jeśli zetkną się z chorym, zakażą się i przekażą zarazek dalej.
  - id: zaszczepieni
    name: Osoby zaszczepione
    text: 'Ich układ odpornościowy zna już zarazek, więc nie chorują i nie przekazują go dalej. Każda zaszczepiona osoba przerywa łańcuch zakażeń.'
  - id: bez-szczepienia
    name: Osoby, których nie można szczepić
    text: Na przykład niemowlęta za młode na daną szczepionkę albo osoby w trakcie ciężkiego leczenia. Chroni je tylko to, że zarazek do nich nie dociera.
  - id: zakazeni
    name: Chorzy
    text: Pionek w przerywanym kółku to pierwszy chory. Pozostałe różowe pionki zachorowały w kolejnych krokach łańcucha.
  - id: licznik
    name: Licznik chorych
    text: Ile osób zachorowało i ile wśród nich jest osób, których nie można szczepić.
controls:
  - { id: zaszczepieni, label: Zaszczepieni, type: slider, min: 0, max: 95, step: 5, value: 0, unit: "%" }
  - { id: krok, label: Krok łańcucha zakażeń, type: slider, min: 0, max: 14, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

| działanie profilaktyczne | co sprawdza lub przed czym chroni? | komu pomaga? |
|---|---|---|
| **Bilans zdrowia ucznia** | ocenia wzrost, masę ciała, wzrok, słuch, postawę kręgosłupa i ciśnienie tętnicze | głównie Tobie – wykrywa wady postawy lub wzroku w czasie szybkiego wzrostu |
| **Morfologia krwi** | pokazuje liczbę krwinek czerwonych, białych i płytek krwi (wykrywa np. anemię lub stan zapalny) | Tobie – pozwala zacząć proste leczenie, zanim pojawi się silne osłabienie |
| **Wizyta u dentysty co 6 miesięcy** | wykrywa wczesną próchnicę i choroby dziąseł, zanim pojawi się ból zęba | Tobie – leczy mały ubytek szybko i chroni przed zakażeniami w organizmie |
| **Sen, ruch i zbilansowana dieta** | wzmacniają serce, kości, mięśnie, układ nerwowy i odporność | Tobie i bliskim – dajesz dobry przykład i utrzymujesz dobrą sprawność |
| **Szczepienia ochronne i higiena** | uczą układ odpornościowy rozpoznawać groźne drobnoustroje bez przechodzenia ciężkiej choroby | Tobie i całej społeczności – ograniczają epidemie i chronią osoby niezaszczepione z powodów medycznych |

```callout
kind: ciekawostka
title: Dlaczego ciśnienie krwi mierzy się już nastolatkom?
text: 'Podwyższone ciśnienie tętnicze przez długie lata nie daje żadnych wyraźnych objawów – dlatego nazywa się je czasem „cichym” zaburzeniem. Prosty, bezbolesny pomiar rękawem na ramieniu podczas bilansu zdrowia trwa minutę i pozwala w porę skorygować dietę, ilość soli lub aktywność fizyczną.'
```

## Niewidzialne fotony UV i ochrona skóry

Oto zagadka, którą dokładniej wyjaśni fizyka w klasie VIII: dlaczego przy gorącym kaloryferze jest bardzo ciepło, ale nigdy się nie opalisz, natomiast na letnim słońcu skóra potrafi zaczerwienić się w pół godziny?

```scene
model: biologia/skora-termostat
title: Fotony UV, melanina i krem z filtrem
caption: 'Naskórek w dużym powiększeniu (schemat). Strzałki to przykładowe fotony – ile promieniowania UV dociera do DNA, mówi liczba w prawym górnym rogu.'
height: 480
params: { tryb: uv }
controls:
  - id: zrodlo
    label: Źródło
    type: choice
    value: slonce
    options: [{ value: slonce, label: Słońce }, { value: kaloryfer, label: kaloryfer }]
  - id: melanina
    label: Skóra
    type: choice
    value: malo
    options: [{ value: malo, label: jasna }, { value: duzo, label: opalona }]
  - id: spf
    label: Krem z filtrem
    type: choice
    value: 0
    options: [{ value: 0, label: brak }, { value: 15, label: SPF 15 }, { value: 30, label: SPF 30 }, { value: 50, label: SPF 50 }]
steps:
  - title: Kaloryfer
    text: 'Kaloryfer wysyła **podczerwień**. Jej fotony niosą małą porcję energii: wnikają w skórę i tylko ją ogrzewają. DNA w jądrach komórek zostaje nietknięte.'
    focus: promienie
    state: { zrodlo: kaloryfer, melanina: malo, spf: 0 }
  - title: Słońce
    text: 'Słońce wysyła także niewidzialne **fotony UV**. Każdy niesie dużą porcję energii – wystarczy, by uszkodzić **DNA** w jądrze komórki (różowe znaczki). Jeśli komórka nie naprawi uszkodzenia, powstaje **mutacja**.'
    focus: dna
    state: { zrodlo: slonce, melanina: malo, spf: 0 }
  - title: Melanina – parasol nad jądrem
    text: 'Po kilku dniach na słońcu komórki barwnikowe wytwarzają więcej **melaniny**. Układa się ona nad jądrami jak parasol i pochłania część fotonów.'
    focus: melanina
    state: { zrodlo: slonce, melanina: duzo, spf: 0 }
  - title: Opalenizna to za mało
    text: 'Opalona skóra wciąż przepuszcza ok. $30\%$ promieniowania UV – tyle co słaby krem z filtrem SPF 3–4. Opalenizna to sygnał, że skóra się broni, a nie ochrona na cały dzień.'
    state: { zrodlo: slonce, melanina: duzo, spf: 0 }
  - title: Krem SPF 30
    text: 'Gruba, równa warstwa kremu z filtrem **SPF 30** przepuszcza ok. $\frac{1}{30}$ promieniowania UVB, czyli ok. $3\%$. Większość fotonów zatrzymuje się w kremie.'
    state: { zrodlo: slonce, melanina: malo, spf: 30 }
  - title: Twoja kolej
    text: 'Porównaj SPF 15, 30 i 50 na skórze jasnej i opalonej. Pamiętaj: krem chroni tylko wtedy, gdy nałożysz go dość dużo i powtórzysz smarowanie co ok. 2 godziny i po kąpieli.'
    state: { zrodlo: slonce, melanina: malo, spf: 50 }
parts:
  - id: promienie
    name: Fotony
    text: 'Porcje promieniowania. Fotony **UV** (krótka fala) niosą dużo energii i mogą uszkodzić DNA. Fotony **podczerwieni** (długa fala) niosą mało energii – tylko ogrzewają.'
  - id: dna
    name: Jądra komórek z DNA
    text: 'Żywe komórki naskórka mają jądra z DNA. Foton UV może uszkodzić DNA i wywołać **mutację** – różowy znaczek.'
  - id: melanina
    name: Melanina
    text: 'Brązowy barwnik z komórek barwnikowych (melanocytów). Gromadzi się nad jądrami jak parasol i pochłania część fotonów UV.'
  - id: warstwa-rogowa
    name: Warstwa rogowa
    text: 'Martwe, płaskie komórki bez jąder na wierzchu naskórka – nie ma w nich DNA do uszkodzenia.'
  - id: krem
    name: Krem z filtrem
    text: 'Pochłania lub odbija większość fotonów UV, zanim dotrą do skóry. SPF 30 przepuszcza ok. $\frac{1}{30}$ promieniowania UVB, SPF 50 – ok. $\frac{1}{50}$.'
  - id: dawka
    name: UV przy DNA
    text: 'Jaka część promieniowania UV dociera do jąder komórek – w porównaniu z jasną skórą bez żadnej ochrony (100%).'
```

Sekret kryje się w energii pojedynczych porcji promieniowania, czyli **fotonów**. Kaloryfer wysyła głównie podczerwień, której fotony mają stosunkowo małą energię – jedynie ogrzewają skórę. Słońce wysyła także niewidzialne dla oczu **promieniowanie nadfioletowe (UV)**. Pojedynczy foton UV niesie znacznie większą porcję energii – wystarczającą, aby rozerwać wiązania chemiczne w cząsteczce **DNA** wewnątrz komórek naskórka i wywołać **mutacje**.

```callout
kind: uwaga
title: Opalenizna to nie „zdrowy kolor”, lecz sygnał alarmowy!
text: 'Kiedy fotony UV docierają do naskórka, komórki skóry uruchamiają obronę: zwiększają produkcję ciemnego barwnika – **melaniny**. Melanina układa się nad jądrami komórkowymi niczym mały parasol, próbując pochłonąć kolejne fotony. Rumień i opalenizna oznaczają więc, że skóra właśnie broni się przed uszkodzeniem DNA.'
```

Ludzie różnią się naturalną ilością melaniny w skórze – nazywamy to **fototypem skóry**. Osoby o bardzo jasnej karnacji, piegach i rudych lub jasnych włosach mają mniej melaniny i ulegają bolesnemu poparzeniu słonecznemu już po 10–15 minutach na ostrym słońcu. Jednak **każdy fototyp** wymaga ochrony – fotony UV przenikają także do ciemniejszej skóry, przyspieszają jej starzenie i mogą prowadzić do groźnego nowotworu skóry, **czerniaka**.

Do wytworzenia potrzebnej ilości witaminy D w słoneczne dni latem wystarcza krótki spacer (ok. 15 minut bez doprowadzania do zaczerwienienia skóry). Dłuższe przebywanie na słońcu nie „doładuje” zapasów witaminy D na cały rok – zwiększa jedynie liczbę uszkodzeń DNA.

```steps
title: Pięć zasad mądrej ochrony przed promieniowaniem UV
steps:
  - icon: ☀️
    title: 1. Unikaj pełnego słońca w godzinach 11–15
    text: 'W środku dnia Słońce znajduje się najwyżej na niebie. Promieniowanie UV przebywa najkrótszą drogę przez atmosferę i jest wtedy najsilniejsze. Zaplanuj grę w piłkę lub plażowanie rano albo późnym popołudniem.'
  - icon: 🧴
    title: 2. Stosuj krem z filtrem SPF 30 lub SPF 50
    text: 'Symbol **SPF** (ang. *Sun Protection Factor*) mówi, o ile razy dłużej możesz przebywać na słońcu bez zaczerwienienia niż bez kremu – pod warunkiem nałożenia grubej, równomiernej warstwy. Krem nakładaj **15–20 minut przed wyjściem** i powtarzaj aplikację co **2 godziny** oraz zawsze po kąpieli lub wytarciu ręcznikiem.'
  - icon: 🧢
    title: 3. Zakładaj nakrycie głowy, okulary i przewiewne ubranie
    text: 'Czapka z daszkiem lub kapelusz chroni skórę głowy, uszy i kark (częste miejsca poparzeń!). Okulary przeciwsłoneczne powinny mieć certyfikowany **filtr UV400** – ciemne szkła bez filtra rozszerzają źrenicę i wpuszczają do oka jeszcze więcej promieniowania UV.'
  - icon: ☁️
    title: 4. Sprawdzaj Indeks UV – także w pochmurny dzień
    text: 'Cienkie chmury przepuszczają nawet większość promieniowania UV, a **woda, jasny piasek i zimowy śnieg** odbijają je jak lustro. Gdy Indeks UV w prognozie pogody wynosi **3 lub więcej**, skóra potrzebuje ochrony.'
  - icon: 🔍
    title: 5. Oglądaj znamiona według zasady ABCDE
    text: 'Raz na kilka miesięcy przyjrzyj się swoim pieprzykom. Niepokojące cechy tworzą łatwy skrót **ABCDE**: **A** – asymetria (połówki nie są równe), **B** – brzegi poszarpane lub rozmyte, **C** – kolor niejednolity (kilka odcieni brązu, czerni, czerwieni), **D** – duży rozmiar (powyżej 5–6 mm), **E** – ewolucja (znamię rośnie, ciemnieje, swędzi lub krwawi). Każda zmiana wymaga spokojnej oceny u lekarza dermatologa.'
done: Znam zasady ochrony skóry!
```

Przyjrzyj się zasadzie ABCDE z bliska – po kolei, litera po literze.

```scene
model: biologia/skora-termostat
title: Zasada ABCDE – jak oglądać znamiona
caption: 'Znamiona w powiększeniu, pod nimi linijka w milimetrach (schemat). Przejdź przewodnik albo klikaj litery na dole.'
height: 460
params: { tryb: znamie, cecha: wszystkie }
steps:
  - title: Typowe znamię
    text: 'Po lewej typowy pieprzyk: okrągły, z gładkim brzegiem, jednego koloru, mniejszy niż $5\ \text{mm}$ i od dawna taki sam. Po prawej zmieniamy po jednej cesze.'
    focus: znamie-typowe
    state: { cecha: A }
  - title: A – asymetria
    text: 'Poprowadź przez znamię dwie linie. Jasny kontur to lustrzane odbicie górnej połowy – nie pasuje do dolnej. Takie znamię jest **asymetryczne**.'
    state: { cecha: A }
  - title: B – brzegi
    text: 'Brzeg typowego znamienia jest gładki i wyraźny. Niepokoi brzeg **poszarpany** albo **rozmyty**, jakby barwnik rozlewał się w skórę.'
    state: { cecha: B }
  - title: C – kolor
    text: 'Typowe znamię ma jeden odcień brązu. Uwagę zwraca **kilka kolorów** naraz: jasny i ciemny brąz, czerń, czerwień.'
    state: { cecha: C }
  - title: D – duży rozmiar
    text: 'Zmierz średnicę na linijce. Znamię większe niż ok. $5\text{–}6\ \text{mm}$ warto pokazać lekarzowi.'
    state: { cecha: D }
  - title: E – ewolucja
    text: 'Bardzo ważna cecha: **zmiana w czasie**. Przerywana linia pokazuje, jak znamię wyglądało 3 miesiące temu. Znamię, które rośnie, ciemnieje, swędzi albo krwawi, wymaga oceny u dermatologa.'
    state: { cecha: E }
  - title: Spokojnie i regularnie
    text: 'Większość znamion jest niegroźna. Raz na kilka miesięcy obejrzyj swoją skórę, a gdy zauważysz którąś cechę ABCDE, spokojnie umów wizytę u lekarza. **Twoja kolej:** klikaj litery A–E na dole.'
    state: { cecha: wszystkie }
parts:
  - id: znamie-typowe
    name: Typowe znamię
    text: 'Symetryczne, z gładkim brzegiem, jednego koloru, mniejsze niż ok. $5\ \text{mm}$ i niezmienne od lat.'
  - id: znamie-niepokojace
    name: Znamię do pokazania lekarzowi
    text: 'Ma jedną lub kilka cech z listy ABCDE. To nie diagnoza – to powód, żeby obejrzał je dermatolog.'
  - id: asymetria
    name: A – asymetria
    text: 'Połówki znamienia nie są takie same.'
  - id: brzegi
    name: B – brzegi
    text: 'Brzeg poszarpany, postrzępiony albo rozmyty.'
  - id: kolor
    name: C – kolor
    text: 'Kilka odcieni w jednym znamieniu: brąz, czerń, czerwień.'
  - id: srednica
    name: D – duży rozmiar
    text: 'Średnica powyżej ok. $5\text{–}6\ \text{mm}$.'
  - id: ewolucja
    name: E – ewolucja
    text: 'Znamię się zmienia: rośnie, ciemnieje, swędzi albo krwawi.'
  - id: litery
    name: Litery A–E
    text: 'Kliknij literę, żeby zobaczyć jedną cechę. Drugie kliknięcie tej samej litery pokazuje wszystkie cechy naraz.'
```

## Wczesna diagnostyka nowotworów – dlaczego czas zmienia wszystko?

Komórki w naszym organizmie regularnie się dzielą i wymieniają stare na nowe. Nad każdym podziałem czuwają precyzyjne mechanizmy kontrolne zapisane w **DNA** – działają jak sygnalizacja świetlna, która mówi komórce, kiedy się podzielić, a kiedy zatrzymać.

**Nowotwór** powstaje wtedy, gdy w komórce zgromadzi się kilka mutacji i „hamulce” przestają działać. Komórka zaczyna dzielić się bez kontroli. Na początku zmiana jest bardzo mała i ograniczona do jednego miejsca. Jeśli jednak zostanie wykryta późno, komórki nowotworowe mogą rozprzestrzenić się po organizmie (tworząc przerzuty) – wtedy leczenie jest o wiele trudniejsze.

Spójrz na poniższe zestawienie poglądowe oparte na statystykach onkologicznych (np. Krajowego Rejestru Nowotworów oraz danych międzynarodowych). Liczby pokazują przybliżony odsetek pacjentów żyjących po 5 latach od rozpoznania choroby w zależności od momentu jej wykrycia:

| rodzaj nowotworu | wykrycie w stadium wczesnym (miejscowym) | wykrycie w stadium zaawansowanym (z przerzutami) | najważniejsze badanie lub działanie profilaktyczne |
|---|---|---|---|
| **Czerniak skóry** | ok. 98% | ok. 30% | ochrona przed UV, zasada ABCDE, badanie skóry dermatoskopem u dermatologa |
| **Rak piersi** | ok. 98% | ok. 30% | regularne samobadanie, USG piersi oraz **mammografia** (u kobiet po 45. roku życia) |
| **Rak szyjki macicy** | ok. 90% | ok. 20% | szczepienie przeciw wirusowi **HPV** w wieku nastoletnim, regularna **cytologia** i **test HPV** |
| **Rak jelita grubego** | ok. 90% | ok. 15% | dieta bogata w błonnik, ruch oraz **kolonoskopia** (pozwala usunąć łagodne polipy, zanim powstanie rak) |

Te liczby niosą bardzo ważną i optymistyczną wiadomość: **wczesne wykrycie nowotworu bardzo często oznacza pełne wyleczenie!** Badania wykonywane u osób, które nie mają jeszcze żadnych objawów, nazywamy **badaniami przesiewowymi**.

```callout
kind: zapamietaj
title: Czym jest szczepienie przeciw HPV?
text: 'Wirus brodawczaka ludzkiego (**HPV**) odpowiada za niemal wszystkie przypadki raka szyjki macicy oraz część innych nowotworów u kobiet i mężczyzn. W Polsce dostępny jest bezpłatny program szczepień przeciw HPV dla dziewcząt i chłopców w wieku szkolnym – to jeden z najskuteczniejszych przykładów profilaktyki nowotworowej na świecie.'
```

Warto też pamiętać o prostych nawykach, które wyrabia się już w młodości: **samobadaniu** (oglądaniu znamion na skórze, a w późniejszym wieku nastoletnim i dorosłym regularnym samobadaniu piersi u dziewcząt oraz jąder u chłopców) oraz o tym, żeby nie odkładać wizyty u lekarza, gdy na ciele pojawi się nowy, niepokojący guzek lub zmieniające się znamię.

## Przećwicz w praktyce

```reveal
title: Zadanie 1 – odczytaj i zinterpretuj dane z tabeli
prompt: 'Na podstawie tabeli z lekcji porównaj szanse na 5-letnie przeżycie w raku jelita grubego przy wykryciu wczesnym i zaawansowanym. Następnie wyjaśnij dwoma argumentami, dlaczego kolonoskopia jest szczególnie cennym badaniem profilaktycznym.'
hint: 'Zwróć uwagę nie tylko na różnicę w procentach, lecz także na to, co lekarz może zrobić już podczas samego badania.'
answer: 'Przy wczesnym wykryciu raka jelita grubego 5-letnie przeżycie wynosi ok. **90%**, natomiast przy wykryciu w stadium zaawansowanym spada do ok. **15%** – różnica wynosi aż **75 punktów procentowych**. Kolonoskopia jest niezwykle cenna, ponieważ: 1) pozwala wykryć chorobę na bardzo wczesnym etapie, zanim pojawią się jakiekolwiek dolegliwości; 2) umożliwia **usunięcie łagodnych polipów** podczas samego badania, dzięki czemu nowotwór w ogóle nie zdąży się rozwinąć.'
```

```reveal
title: Zadanie 2 – letni wyjazd w góry i nad jezioro
prompt: 'Podczas lipcowego obozu nad jeziorem jest lekko pochmurno i wieje chłodny wiatr. Kolega mówi: „Nie musimy się smarować kremem z filtrem, bo nie ma upału i Słońce jest za chmurami. Zresztą już się lekko opaliłem w zeszłym tygodniu, więc jestem bezpieczny”. Wskaż trzy błędy w tym rozumowaniu, odwołując się do wiedzy z fizyki i biologii.'
hint: 'Pomyśl o różnicy między ciepłem (podczerwienią) a promieniowaniem UV, o chmurach i wodzie oraz o tym, ile naprawdę chroni opalenizna.'
answer: '1) **Chłód nie oznacza braku UV:** uczucie gorąca daje podczerwień, a skórę uszkadzają wysokoenergetyczne **fotony UV**, których nie czujemy jako ciepła. 2) **Chmury i tafla wody:** cienkie chmury przepuszczają dużą część promieniowania UV, a powierzchnia wody dodatkowo je odbija, zwiększając dawkę docierającą do skóry. 3) **Opalenizna daje bardzo słabą ochronę:** przyciemniona skóra odpowiada zaledwie filtrowi ok. SPF 3–4, więc absolutnie nie zastępuje kremu z filtrem SPF 30–50 ani ochrony w godzinach 11–15.'
```

```match
title: Połącz badanie lub zasadę profilaktyczną z jej głównym zadaniem
pairs:
  - { left: 'morfologia krwi', right: 'ocena liczby krwinek i wczesne wykrywanie np. anemii' }
  - { left: 'krem z filtrem SPF 30–50', right: 'ochrona DNA komórek naskórka przed fotonami UV' }
  - { left: 'zasada ABCDE', right: 'wstępna samoocena niepokojących zmian w znamionach skóry' }
  - { left: 'cytologia i test HPV', right: 'wczesna diagnostyka zmian przednowotworowych szyjki macicy' }
  - { left: 'kolonoskopia', right: 'wykrywanie i usuwanie polipów jelita grubego' }
  - { left: 'szczepienia ochronne', right: 'ochrona jednostki i całej społeczności przed chorobami zakaźnymi' }
```

## Sprawdź się

```quiz
title: Sprawdź się – profilaktyka, UV i wczesna diagnostyka
questions:
  - question: Dlaczego szczepienia ochronne są przykładem profilaktyki ważnej nie tylko dla zdrowia osobistego, ale i społecznego?
    options:
      - text: 'Ograniczają rozprzestrzenianie się drobnoustrojów w populacji, dzięki czemu chronią także osoby, które z powodów medycznych nie mogą przyjąć szczepionki.'
        correct: true
      - text: 'Sprawiają, że nie trzeba już myć rąk ani chodzić na badania bilansowe.'
        feedback: 'Szczepienia chronią przed konkretnymi chorobami zakaźnymi, ale nie zastępują codziennej higieny i badań kontrolnych.'
      - text: 'Działają wyłącznie wtedy, gdy choroba jest już w zaawansowanym stadium.'
        feedback: 'Szczepionkę podaje się zapobiegawczo przed zakażeniem – na tym polega profilaktyka!'
  - question: Dlaczego promieniowanie UV ze Słońca może uszkadzać DNA komórek skóry, a ciepło z kaloryfera nie powoduje oparzeń słonecznych ani mutacji?
    options:
      - text: 'Pojedynczy foton promieniowania UV niesie znacznie większą porcję energii niż foton podczerwieni z kaloryfera.'
        correct: true
      - text: 'Promieniowanie UV porusza się w powietrzu dużo szybciej niż podczerwień.'
        feedback: 'Wszystkie fale elektromagnetyczne biegną z tą samą prędkością – różni je częstotliwość i energia pojedynczego fotonu.'
      - text: 'Kaloryfer nie wysyła żadnych fal elektromagnetycznych.'
        feedback: 'Każde ciepłe ciało wysyła fale elektromagnetyczne w zakresie podczerwieni.'
    explanation: 'Wysoka energia fotonu UV wystarcza do uszkodzenia wiązań chemicznych w cząsteczce DNA, co może wywołać mutacje.'
  - question: Co oznacza litera „E” w zasadzie ABCDE służącej do obserwacji znamion na skórze?
    options:
      - text: 'Ewolucję – czyli każdą zauważalną zmianę rozmiaru, kształtu, koloru lub pojawienie się świądu albo krwawienia.'
        correct: true
      - text: 'Elastyczność – czy znamię rozciąga się po naciśnięciu.'
        feedback: 'E oznacza ewolucję – najważniejszy sygnał, że znamię zmienia się w czasie i warto pokazać je lekarzowi.'
      - text: 'Energię – czy skóra wokół znamienia jest ciepła w dotyku.'
        feedback: 'W zasadzie ABCDE litera E oznacza ewolucję, czyli zmienność znamienia.'
  - question: Zaznacz WSZYSTKIE poprawne zasady ochrony skóry w słoneczny letni dzień.
    multiple: true
    options:
      - text: 'Unikanie pełnego nasłonecznienia między godziną 11 a 15.'
        correct: true
      - text: 'Nakładanie kremu z filtrem SPF 30–50 z wyprzedzeniem i powtarzanie smarowania co ok. 2 godziny oraz po wyjściu z wody.'
        correct: true
      - text: 'Noszenie czapki z daszkiem lub kapelusza oraz okularów przeciwsłonecznych z filtrem UV.'
        correct: true
      - text: 'Rezygnacja z kremu z filtrem, gdy na niebie są lekkie chmury lub skóra zdążyła się lekko opalić.'
        feedback: 'Cienkie chmury przepuszczają promieniowanie UV, a opalenizna nie zastępuje kremu z filtrem!'
  - question: Jaki jest najważniejszy wniosek z porównania danych o 5-letnim przeżyciu w nowotworach wykrytych wcześnie i późno?
    options:
      - text: 'Wczesna diagnostyka i badania przesiewowe dramatycznie zwiększają szanse na pełne wyleczenie.'
        correct: true
      - text: 'Na choroby nowotworowe nie ma żadnego wpływu moment postawienia diagnozy.'
        feedback: 'Spójrz na tabelę – różnica między wykryciem wczesnym a zaawansowanym sięga często 60–75 punktów procentowych!'
      - text: 'Badania przesiewowe należy robić dopiero wtedy, gdy pojawią się bardzo silne objawy bólowe.'
        feedback: 'Sens badań przesiewowych polega właśnie na wykrywaniu zmian, zanim jeszcze pojawią się jakiekolwiek objawy.'
```

## Podsumowanie

- **Profilaktyka** to działania zapobiegające chorobom i wykrywające je na wczesnym etapie – chroni jednocześnie **zdrowie osobiste** (bilans, morfologia, dentysta, ruch, sen) i **zdrowie społeczne** (szczepienia, higiena).
- Pojedyncze **fotony UV** niosą energię zdolną uszkodzić **DNA** komórek skóry i wywołać **mutacje**, a opalenizna to reakcja obronna skóry za pomocą barwnika – **melaniny**.
- Skuteczna ochrona przed UV obejmuje unikanie pełnego słońca w godz. **11–15**, stosowanie kremu z filtrem **SPF 30–50**, nakrycie głowy, okulary z filtrem UV oraz obserwację znamion według zasady **ABCDE**.
- **Wczesna diagnostyka nowotworów** (badania przesiewowe, takie jak cytologia/test HPV, mammografia, kolonoskopia, oraz regularne samobadanie) ogromnie zwiększa szansę na **pełne wyleczenie**.
- Dbanie o profilaktykę w wieku szkolnym buduje nawyki, które procentują przez całe dorosłe życie.
