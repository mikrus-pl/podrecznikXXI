---
title: "Od zapłodnienia do narodzin"
requirements: ["III.11.3", "III.11.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz rolę gamet w zapłodnieniu oraz znaczenie połączenia połowy zestawu chromosomów od każdego z rodziców,'
  - 'opiszesz rolę błon płodowych, płynu owodniowego, pępowiny i łożyska w czasie ciąży,'
  - 'odróżnisz czynniki wewnętrzne i zewnętrzne wpływające na rozwój dziecka oraz uzasadnisz konieczność profilaktyki i badań kontrolnych w ciąży.'
keywords: [gamety, zapłodnienie, zygota, zarodek, płód, ciąża, owodnia, płyn owodniowy, łożysko, pępowina, kwas foliowy, alkoholowy zespół płodowy, badania kontrolne w ciąży]
---

## Z jednej komórki – cały człowiek

Każdy człowiek na świecie – wysoki koszykarz, skrzypaczka, naukowiec i siedmioklasista – zaczynał życie w ten sam, zdumiewający sposób: jako **jedna jedyna komórka** o średnicy około $0{,}1\ \text{mm}$, czyli mniejsza niż kropka na końcu tego zdania.

W ciągu około dziewięciu miesięcy z tej pojedynczej komórki powstaje noworodek złożony z miliardów wyspecjalizowanych komórek tworzących serce, mózg, mięśnie i kości. Zobaczmy, jak ten proces się zaczyna, co chroni rozwijające się dziecko oraz jak dorośli mogą mądrze dbać o przebieg ciąży.

## Rola gamet i zapłodnienie

Zwykłe komórki ciała człowieka (np. komórki skóry czy mięśni) mają w swoim jądrze **46 chromosomów** – komplet instrukcji zapisanych w **DNA**. Co by się jednak stało, gdyby komórka jajowa i plemnik także miały po 46 chromosomów? Po ich połączeniu nowa komórka miałaby aż 92 chromosomy, a w kolejnym pokoleniu 184!

Sprawdź w modelu, jak przyroda rozwiązała ten problem.

```scene
model: biologia/gamety
title: Ile chromosomów ma zygota?
caption: 'Schemat: chromosomy narysowano jako pałeczki, a jądra – dużo większe niż w rzeczywistości. Różowe chromosomy pochodzą od matki, błękitne – od ojca.'
height: 460
start: steps
params: { widok: chromosomy, polowa: false, polacz: true, pokolenie: 1 }
steps:
  - title: Co by było, gdyby…
    text: 'Gdyby komórka jajowa i plemnik miały po **46** chromosomów, zygota miałaby $46 + 46 = 92$ – dwa razy za dużo.'
    state: { polowa: false, polacz: true, pokolenie: 1 }
  - title: … a w następnym pokoleniu?
    text: 'Gamety takiego dziecka miałyby po 92 chromosomy, a jego dziecko – $92 + 92 = 184$. Liczba podwajałaby się w każdym pokoleniu.'
    state: { polowa: false, polacz: true, pokolenie: 2 }
  - title: Gamety mają połowę
    text: 'Naprawdę każda gameta niesie **połowę zestawu – 23 chromosomy**: różowe w komórce jajowej, błękitne w plemniku.'
    state: { polowa: true, polacz: false, pokolenie: 1 }
  - title: Zapłodnienie – zygota
    text: 'Jądra łączą się: $23 + 23 = 46$. Zygota ma pełny zestaw – **23 pary**, w każdej jeden chromosom od matki i jeden od ojca.'
    state: { polowa: true, polacz: true, pokolenie: 1 }
    focus: zygota
parts:
  - id: gameta-zenska
    name: Komórka jajowa
    text: 'W jej jądrze są **23 chromosomy** – połowa zestawu (różowe: od matki).'
  - id: gameta-meska
    name: Plemnik
    text: 'W jądrze w główce też są **23 chromosomy** (błękitne: od ojca) – tyle samo co w komórce jajowej, choć plemnik jest wiele razy mniejszy.'
  - id: zygota
    name: Zygota
    text: 'Pierwsza komórka nowego organizmu. Ma **46 chromosomów** w 23 parach: w każdej parze jeden chromosom od matki i jeden od ojca.'
  - id: rachunek
    name: Liczba chromosomów w zygocie
    text: 'Gdy gamety mają połowę zestawu, w każdym pokoleniu wychodzi 46. Gdyby miały pełny zestaw, liczba podwajałaby się: 92, 184, 368…'
controls:
  - { id: polacz, label: Zapłodnienie, type: toggle, value: true }
  - { id: polowa, label: Gamety mają połowę zestawu, type: toggle, value: false }
  - { id: pokolenie, label: Pokolenie, type: slider, min: 1, max: 3, step: 1, value: 1 }
```

Natura rozwiązała to genialnie. Komórki rozrodcze, czyli **gamety**, powstają w specjalnym podziale, dzięki któremu każda gameta niesie dokładnie **połowę zestawu – po 23 chromosomy**. Ponadto obie gamety różnią się budową, bo pełnią uzupełniające się zadania:
- **komórka jajowa** jest duża, kulista i nieruchoma – gromadzi zapas substancji odżywczych potrzebnych na pierwsze dni życia nowego organizmu;
- **plemnik** jest maleńki, lekki i ruchliwy – ma główkę z jądrem komórkowym, wstawkę pełną mitochondriów (elektrowni dostarczających energii) oraz długą witkę napędzającą ruch.

```callout
kind: definicja
title: Zapłodnienie i zygota
text: '**Zapłodnienie** to połączenie się jądra plemnika z jądrem komórki jajowej, do którego dochodzi w **jajowodzie**. Powstała w ten sposób pierwsza komórka nowego organizmu to **zygota** – zawiera pełny zestaw **46 chromosomów** (23 od matki i 23 od ojca).'
```

Zobacz, jak przebiegają pierwsze tygodnie rozwoju:

```scene
model: biologia/uklad-rozrodczy
title: Pierwszy tydzień – od jajowodu do macicy
caption: 'Przekrój od przodu (schemat). Komórka jajowa i zarodek mają ok. 0,1 mm – na przekroju to tylko kropka, a ich wygląd pokazuje lupa w lewym dolnym rogu. Czasy są przybliżone.'
height: 460
start: steps
params: { uklad: zenski, etap: 1, odtwarzaj: false, hormony: false }
steps:
  - title: Owulacja
    text: 'Jajnik uwalnia **komórkę jajową**, a strzępki jajowodu ją wychwytują. Komórka jajowa może zostać zapłodniona tylko przez ok. 12–24 godziny.'
    state: { etap: 1, odtwarzaj: false }
  - title: Zapłodnienie w jajowodzie
    text: 'Plemniki płyną z pochwy przez macicę do jajowodu. Do wnętrza komórki jajowej wnika **tylko jeden** – jądra łączą się i powstaje **zygota** (23 + 23 = 46 chromosomów).'
    state: { etap: 2, odtwarzaj: false }
  - title: Pierwszy podział
    text: 'Zygota od razu zaczyna się dzielić: po ok. 30 godzinach ma **2 komórki**. Rzęski jajowodu powoli przesuwają ją w stronę macicy.'
    state: { etap: 3, odtwarzaj: false }
  - title: 4, potem 8 komórek
    text: 'Ok. 3. doby zarodek ma **8 komórek** i wciąż płynie jajowodem. Wszystkie jego komórki są jeszcze podobne – niewyspecjalizowane.'
    state: { etap: 5, odtwarzaj: false }
  - title: Zarodek w macicy
    text: 'Ok. 4. doby wielokomórkowy **zarodek** (16 i więcej komórek) wpływa do jamy macicy.'
    state: { etap: 6, odtwarzaj: false }
  - title: Zagnieżdżenie – początek ciąży
    text: 'Ok. 6.–7. doby po zapłodnieniu zarodek **zagnieżdża się** w grubej, bogato ukrwionej błonie śluzowej macicy. Od tej chwili mówimy o **ciąży**.'
    state: { etap: 7, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Włącz „Odtwarzaj” i obejrzyj cały pierwszy tydzień. Ile razy podwoiła się liczba komórek, zanim zarodek miał 16 komórek?'
    state: { etap: 1, odtwarzaj: false }
parts:
  - id: komorka
    name: Komórka jajowa i zarodek
    text: 'Biała kropka pokazuje, gdzie jest komórka. W lupie: komórka jajowa z osłonką, zygota, a potem zarodek z coraz większą liczbą komórek. W rzeczywistości ma ok. 0,1 mm średnicy.'
  - id: jajnik
    name: Jajnik
    text: 'Tu dojrzewa komórka jajowa. Podczas owulacji pęcherzyk pęka i ją uwalnia.'
  - id: jajowod
    name: Jajowód
    text: 'Miejsce zapłodnienia. Rzęski i skurcze ściany przez kilka dni przesuwają zarodek w stronę macicy.'
  - id: macica
    name: Macica
    text: 'Mięśniowy narząd, w którym przez ok. 9 miesięcy rozwija się dziecko.'
  - id: blona-sluzowa
    name: Błona śluzowa macicy
    text: 'Gruba i bogato ukrwiona w drugiej połowie cyklu – w niej zagnieżdża się zarodek.'
controls:
  - { id: etap, label: Etap, type: slider, min: 1, max: 7, step: 1, value: 1 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

```steps
title: Od spotkania gamet do rozwoju płodu
steps:
  - icon: 🎯
    title: '1. Zapłodnienie w jajowodzie'
    text: 'Spośród milionów plemników do komórki jajowej w jajowodzie dociera niewielka grupa, a do jej wnętrza wnika główka **tylko jednego** z nich. Osłonka komórki jajowej natychmiast się uszczelnia, nie wpuszczając kolejnych plemników. Jądra łączą się i powstaje **zygota**.'
  - icon: 🔁
    title: '2. Podziały w drodze do macicy'
    text: 'Zygota nie czeka – już w jajowodzie zaczyna dzielić się na 2, 4, 8, 16 i coraz więcej komórek. Powstaje wielokomórkowy **zarodek**, który przesuwa się w stronę macicy.'
  - icon: 🏡
    title: '3. Zagnieżdżenie (ok. 6–7 dni po zapłodnieniu)'
    text: 'Zarodek dociera do macicy i zagnieżdża się w jej grubej, bogato ukrwionej błonie śluzowej. Od tego momentu rozpoczyna się **ciąża**, która trwa około 9 miesięcy (ok. 38–40 tygodni).'
  - icon: 👶
    title: '4. Okres zarodkowy i okres płodowy'
    text: 'Przez pierwsze około 8 tygodni (okres zarodkowy) tworzą się zawiązki wszystkich najważniejszych narządów – już w 4. tygodniu zaczyna bić miniaturowe serce! Od około 9. tygodnia aż do porodu rozwijający się organizm nazywamy **płodem** – rośnie wtedy bardzo szybko i jego narządy doskonalą swoją pracę.'
done: Rozumiem etapy od zapłodnienia do narodzin
```

## Jak dziecko oddycha i odżywia się przed narodzinami?

Wewnątrz macicy płód jest otoczony płynem, więc nie może jeszcze nabrać powietrza do płuc ani zjeść posiłku. Wszystkie potrzebne substancje otrzymuje od organizmu matki dzięki specjalnemu zestawowi narządów i osłon, które powstają specjalnie na czas ciąży.

| Struktura | Jak jest zbudowana | Jakie zadanie spełnia? |
| --- | --- | --- |
| **Błony płodowe (m.in. owodnia)** | Cienki, wytrzymały worek otaczający rozwijające się dziecko | Tworzy szczelną osłonę wypełnioną płynem, chroniąc przed wysychaniem i drobnoustrojami |
| **Płyn owodniowy (wody płodowe)** | Przejrzysty płyn wewnątrz owodni | Amortyzuje wstrząsy i urazy, utrzymuje stałą temperaturę i pozwala płodowi swobodnie poruszać się oraz ćwiczyć mięśnie |
| **Łożysko** | Bogato ukrwiony narząd kształtem przypominający płaski dysk, przyrośnięty do ściany macicy (zbudowany z tkanek matki i dziecka) | Miejsce wymiany substancji: przekazuje dziecku **tlen, składniki odżywcze i przeciwciała**, a odbiera **dwutlenek węgla i zbędne produkty przemiany materii**; produkuje też hormony podtrzymujące ciążę |
| **Pępowina** | Elastyczny przewód łączący brzuch dziecka z łożyskiem; zawiera naczynia krwionośne | Transportuje krew dziecka do łożyska (po tlen i pokarm) i z powrotem do organizmu płodu |

Przyjrzyj się z bliska łożysku – miejscu, w którym krew matki i krew dziecka płyną tuż obok siebie.

```scene
model: biologia/ciaza-i-lozysko
title: Łożysko – co przechodzi do dziecka?
caption: 'Schemat bez zachowania skali: u góry naczynie z krwią matki, u dołu – z krwią dziecka (płodu). Znaczki to cząsteczki, nie ich prawdziwe rozmiary. Przełączniki pod schematem włączają kolejne substancje.'
height: 480
start: steps
params: { widok: lozysko, tlen: false, glukoza: false, igg: false, etanol: false, nikotyna: false, bakterie: false }
steps:
  - title: Dwie osobne krwi
    text: 'Górne naczynie to **krew matki**, dolne – **krew płodu**, która pępowiną płynie do dziecka. Krwinki płyną każde swoim naczyniem – przez cienką **barierę łożyskową** nie przechodzą.'
    state: { tlen: false, glukoza: false, igg: false, etanol: false, nikotyna: false, bakterie: false }
  - title: Tlen do dziecka, dwutlenek węgla do matki
    text: 'Płód nie oddycha jeszcze płucami. **Tlen** przechodzi z krwi matki do krwi dziecka, a **dwutlenek węgla** – w drugą stronę.'
    state: { tlen: true, glukoza: false, igg: false, etanol: false, nikotyna: false, bakterie: false }
  - title: Pokarm z krwi matki
    text: 'Tą samą drogą płód dostaje **składniki odżywcze**, np. glukozę – materiał do budowy ciała i źródło energii.'
    state: { tlen: false, glukoza: true, igg: false, etanol: false, nikotyna: false, bakterie: false }
  - title: Przeciwciała
    text: 'Przez barierę przechodzą też niektóre **przeciwciała** matki (na schemacie: IgG). Chronią dziecko w pierwszych miesiącach po urodzeniu.'
    state: { tlen: false, glukoza: false, igg: true, etanol: false, nikotyna: false, bakterie: false }
  - title: Większość bakterii zostaje
    text: 'Bariera zatrzymuje **większość bakterii** – zielone pałeczki nie przechodzą do krwi dziecka. Część wirusów jednak przez nią przenika.'
    state: { tlen: true, glukoza: false, igg: false, etanol: false, nikotyna: false, bakterie: true }
  - title: Alkohol przechodzi bez przeszkód
    text: '**Alkohol** (na schemacie: etanol) przenika przez barierę łatwo i szybko, prosto do krwi dziecka. Dlatego w ciąży nie ma bezpiecznej dawki alkoholu.'
    state: { tlen: true, glukoza: false, igg: false, etanol: true, nikotyna: false, bakterie: false }
  - title: Dym tytoniowy – mniej tlenu
    text: '**Nikotyna** też przenika do krwi dziecka, a dym tytoniowy **zwęża naczynia** łożyska. Węższym naczyniem płynie mniej krwi, więc dziecko dostaje mniej tlenu.'
    state: { tlen: true, glukoza: false, igg: false, etanol: false, nikotyna: true, bakterie: false }
parts:
  - id: krew-matki
    name: Krew matki
    text: Doprowadza do łożyska tlen i składniki odżywcze. Krwinki matki zostają w jej naczyniach.
  - id: bariera
    name: Bariera łożyskowa
    text: 'Cienka warstwa komórek między krwią matki a krwią dziecka. Przepuszcza tlen, pokarm i część przeciwciał – ale także alkohol i nikotynę. Krew się nie miesza.'
  - id: krew-plodu
    name: Krew dziecka (płodu)
    text: 'Płynie naczyniami pępowiny do dziecka i z powrotem. Dziecko może mieć inną grupę krwi niż matka.'
  - id: substancje
    name: Co przechodzi przez barierę
    text: 'Lista włączonych substancji: tlen, dwutlenek węgla, glukoza, przeciwciała – ale także alkohol (etanol) i nikotyna. Większość bakterii zostaje zatrzymana.'
controls:
  - { id: tlen, label: 'Tlen i CO₂', type: toggle, value: false }
  - { id: glukoza, label: Glukoza, type: toggle, value: false }
  - { id: igg, label: Przeciwciała, type: toggle, value: false }
  - { id: bakterie, label: Bakterie, type: toggle, value: false }
  - { id: etanol, label: Alkohol, type: toggle, value: false }
  - { id: nikotyna, label: Nikotyna, type: toggle, value: false }
```

```callout
kind: zapamietaj
title: Krew matki i krew dziecka NIE mieszają się!
text: 'W łożysku naczynia krwionośne matki i dziecka leżą tuż obok siebie, ale oddziela je cienka **bariera łożyskowa**. Przez tę barierę przenikają gazy, składniki odżywcze i część przeciwciał, jednak same krwinki nie mieszają się ze sobą. Właśnie dlatego matka i jej dziecko mogą mieć zupełnie różne grupy krwi! Niestety przez łożysko bez trudu przechodzą także substancje szkodliwe – m.in. alkohol, nikotyna, narkotyki, niektóre leki oraz część wirusów.'
```

```callout
kind: ciekawostka
title: Co już potrafi płód w brzuchu mamy?
text: 'Około połowy ciąży (ok. 20. tygodnia) płód ma już działający zmysł słuchu – słyszy bicie serca matki, szum krwi i jej głos! Ćwiczy również odruch ssania, potrafi chwytać dłonią pępowinę, a w ostatnich miesiącach odróżnia jasne światło od ciemności i miewa nawet czkawkę.'
```

## Czynniki wpływające na przebieg ciąży

Rozwój dziecka w okresie płodowym jest wyjątkowo wrażliwy. Wpływają na niego zarówno **czynniki wewnętrzne** (płynące z wnętrza organizmu dziecka i matki), jak i **czynniki zewnętrzne** (związane ze środowiskiem oraz stylem życia).

| Grupa czynników | Konkretne przykłady | Jak wpływają na przebieg ciąży i rozwój dziecka? |
| --- | --- | --- |
| **Czynniki wewnętrzne** | Materiał genetyczny (DNA), choroby przewlekłe matki (np. cukrzyca, choroby tarczycy, nadciśnienie), gospodarka hormonalna | Decydują o cechach dziedzicznych i ogólnym środowisku biochemicznym dla płodu; dobrze leczone choroby przewlekłe matki pozwalają na bezpieczny przebieg ciąży |
| **Alkohol** (czynnik zewnętrzny) | Każda ilość piwa, wina czy mocniejszego alkoholu | Przenika przez łożysko i uszkadza rozwijający się mózg oraz narządy płodu; może wywołać **alkoholowy zespół płodowy (FAS)** – trwałe zaburzenia rozwoju fizycznego i umysłowego. **Nie istnieje bezpieczna dawka alkoholu w ciąży!** |
| **Dym tytoniowy i e-papierosy** | Nikotyna, tlenek węgla i substancje smoliste (także przy biernym paleniu!) | Zwężają naczynia krwionośne łożyska i ograniczają dopływ tlenu do płodu; zwiększają ryzyko niskiej masy urodzeniowej i przedwczesnego porodu |
| **Leki, narkotyki i używki** | Część leków przeciwbólowych, antybiotyków czy substancji psychoaktywnych | Mogą zaburzać budowę rozwijających się narządów – kobieta w ciąży powinna konsultować z lekarzem nawet leki dostępne bez recepty |
| **Infekcje i środowisko** | Wirusy (np. różyczka, ospa wietrzna), pasożyty (np. toksoplazmoza), smog, promieniowanie rentgenowskie | Mogą uszkadzać płód lub wywoływać powikłania ciąży; chronią przed nimi szczepienia przed ciążą, mycie warzyw i owoców oraz unikanie surowego mięsa |
| **Sposób odżywiania** | Zbilansowana dieta, a szczególnie odpowiednia ilość **kwasu foliowego** (witaminy B9), żelaza, jodu i witaminy D | Niedobór **kwasu foliowego** w pierwszych tygodniach ciąży zwiększa ryzyko poważnych wad układu nerwowego zarodka |

```callout
kind: uwaga
title: Najwrażliwszy czas – pierwsze tygodnie
text: 'Kluczowe narządy (układ nerwowy, serce) zaczynają powstawać już w pierwszych tygodniach po zapłodnieniu – często zanim kobieta w ogóle zorientuje się, że jest w ciąży. Dlatego o zdrowe nawyki i przyjmowanie kwasu foliowego warto zadbać już wtedy, gdy para planuje dziecko.'
```

## Profilaktyka i badania kontrolne w ciąży

Dlaczego kobieta w ciąży, która świetnie się czuje i nie ma żadnych dolegliwości, powinna regularnie chodzić na wizyty lekarskie i wykonywać badania? Odpowiedź jest prosta: wiele groźnych dla matki i dziecka nieprawidłowości – takich jak **cukrzyca ciążowa, nadciśnienie tętnicze, anemia czy bezobjawowe infekcje** – początkowo nie daje żadnych odczuwalnych sygnałów! Wczesne wykrycie pozwala szybko wdrożyć bezpieczne leczenie i zapobiec powikłaniom.

Podstawowe zasady profilaktyki zdrowotnej w ciąży obejmują:
- **Regularne wizyty u ginekologa lub położnej** – podczas każdej wizyty mierzy się ciśnienie tętnicze, masę ciała oraz ocenia prawidłowy rozwój ciąży.
- **Badania krwi i moczu** – sprawdzają poziom krwinek (czy nie ma niedokrwistości), stężenie glukozy, pracę nerek, grupę krwi oraz obecność groźnych infekcji (m.in. WZW B, HIV, różyczki, toksoplazmozy).
- **Badania ultrasonograficzne (USG)** – całkowicie bezpieczne, bezbolesne badanie wykorzystujące fale ultradźwiękowe; pozwala zobaczyć płód na ekranie, sprawdzić bicie jego serca, pomiary wzrostu i budowę narządów.
- **Zdrowy styl życia** – zbilansowana dieta bogata w warzywa, białko, kwas foliowy i żelazo, odpowiednia dawka snu, bezpieczna aktywność fizyczna (np. spacery, joga dla kobiet w ciąży – po konsultacji z lekarzem) oraz **całkowita rezygnacja z alkoholu, tytoniu i e-papierosów**.

## Poćwicz i przeanalizuj

Ułóż wydarzenia od uwolnienia komórki jajowej aż po narodziny dziecka.

```order
task: Ułóż etapy rozwoju nowego organizmu we właściwej kolejności.
items:
  - 'Uwolnienie komórki jajowej z jajnika do jajowodu (owulacja)'
  - 'Połączenie jądra plemnika i komórki jajowej w jajowodzie – powstanie zygoty'
  - 'Wielokrotne podziały komórkowe w drodze do macicy'
  - 'Zagnieżdżenie się zarodka w błonie śluzowej macicy'
  - 'Rozwój płodu chronionego płynem owodniowym i odżywianego przez łożysko'
  - 'Poród – narodziny dziecka'
```

Dopasuj pojęcie do jego roli w czasie ciąży.

```match
title: Co za co odpowiada w czasie ciąży?
pairs:
  - { left: 'płyn owodniowy', right: 'amortyzuje wstrząsy i utrzymuje stałą temperaturę wokół płodu' }
  - { left: 'łożysko', right: 'wymienia tlen, składniki odżywcze i zbędne produkty między matką a dzieckiem' }
  - { left: 'pępowina', right: 'łączy płód z łożyskiem za pomocą naczyń krwionośnych' }
  - { left: 'kwas foliowy', right: 'witamina kluczowa dla prawidłowego rozwoju układu nerwowego zarodka' }
  - { left: 'badanie USG', right: 'bezpieczne obrazowanie płodu za pomocą fal ultradźwiękowych' }
```

```reveal
title: Zagadka genetyczno-anatomiczna – różne grupy krwi
prompt: 'Mama ma grupę krwi A, a jej nowo narodzony synek ma grupę krwi B. Jak to możliwe, że przez dziewięć miesięcy dziecko otrzymywało tlen i pokarm z krwi mamy, a mimo to nie doszło do groźnego konfliktu polegającego na zmieszaniu dwóch różnych grup krwi?'
hint: 'Przypomnij sobie budowę łożyska i to, co przenika przez barierę łożyskową.'
answer: 'W łożysku krew matki i krew dziecka **nie mieszają się ze sobą**. Rozdziela je cienka bariera łożyskowa. Przenikają przez nią małe cząsteczki – takie jak tlen, glukoza, aminokwasy czy dwutlenek węgla – ale krwinki matki i dziecka krążą w dwóch osobnych układach naczyń. (Gen odpowiadający za grupę krwi B dziecko odziedziczyło po ojcu.)'
```

```flashcards
title: Fiszki – kluczowe pojęcia z tej lekcji
cards:
  - { front: 'Zygota', back: 'Pierwsza komórka nowego organizmu powstała po połączeniu plemnika (23 chromosomy) z komórką jajową (23 chromosomy); ma pełny zestaw 46 chromosomów.' }
  - { front: 'Bariera łożyskowa', back: 'Cienka warstwa komórek w łożysku oddzielająca krew matki od krwi dziecka; przepuszcza tlen, pokarm i przeciwciała, ale niestety także alkohol i nikotynę.' }
  - { front: 'FAS (alkoholowy zespół płodowy)', back: 'Trwałe uszkodzenia rozwojowe dziecka spowodowane spożywaniem alkoholu w ciąży – można im w 100% zapobiec przez pełną abstynencję.' }
  - { front: 'Kwas foliowy (witamina B9)', back: 'Witamina niezbędna w pierwszych tygodniach ciąży do prawidłowego zamknięcia i rozwoju układu nerwowego zarodka.' }
```

## Sprawdź się

```quiz
title: Sprawdź wiedzę o zapłodnieniu i ciąży
questions:
  - question: Ile chromosomów wnosi każda z gamet (komórka jajowa i plemnik) do nowo powstałej zygoty człowieka?
    options:
      - { text: 'Po 23 chromosomy, dzięki czemu zygota ma pełny zestaw 46 chromosomów.', correct: true }
      - { text: 'Po 46 chromosomów, dzięki czemu zygota ma 92 chromosomy.', feedback: 'W zwykłej komórce ciała jest 46 chromosomów, więc gamety muszą mieć dokładnie połowę – po 23.' }
      - { text: 'Komórka jajowa wnosi 46, a plemnik nie zawiera chromosomów.', feedback: 'Oboje rodzice przekazują dziecku dokładnie po połowie materiału genetycznego (po 23 chromosomy).' }
  - question: Jaką funkcję pełni łożysko w czasie ciąży?
    options:
      - { text: 'Umożliwia wymianę tlenu, składników odżywczych i zbędnych produktów przemiany materii bez mieszania się krwi matki i dziecka.', correct: true }
      - { text: 'Bezpośrednio miesza krew matki z krwią płodu.', feedback: 'Krew matki i krew dziecka nigdy się w prawidłowym łożysku nie mieszają – oddziela je bariera łożyskowa.' }
      - { text: 'Służy wyłącznie jako twarda osłona przed urazami mechanicznymi.', feedback: 'Przed wstrząsami i urazami chroni przede wszystkim płyn owodniowy w owodni.' }
  - question: Co oznacza skrót FAS (alkoholowy zespół płodowy)?
    options:
      - { text: 'Zespół trwałych zaburzeń rozwoju fizycznego i umysłowego dziecka wywołany piciem alkoholu przez kobietę w ciąży.', correct: true }
      - { text: 'Naturalną reakcję organizmu matki na niedobór witaminy C.', feedback: 'FAS jest skutkiem działania alkoholu przenikającego przez łożysko do organizmu płodu.' }
      - { text: 'Badanie ultrasonograficzne wykonywane w trzecim miesiącu ciąży.', feedback: 'FAS to zespół zaburzeń rozwojowych spowodowany alkoholem, a nie nazwa badania.' }
  - question: Dlaczego tak ważny na początku ciąży (i przed nią) jest kwas foliowy?
    options:
      - { text: 'Wspiera prawidłowe kształtowanie się układu nerwowego zarodka i zmniejsza ryzyko jego poważnych wad.', correct: true }
      - { text: 'Zastępuje wszystkie inne witaminy i białko w diecie.', feedback: 'Kwas foliowy jest niezwykle ważny, ale nie zastępuje zbilansowanej diety.' }
      - { text: 'Hamuje skurcze serca płodu.', feedback: 'Kwas foliowy wspiera prawidłowe podziały komórek i rozwój układu nerwowego.' }
  - question: Dlaczego kobieta, która dobrze się czuje w ciąży, musi mimo to wykonywać regularne badania kontrolne (krew, mocz, ciśnienie, USG)?
    options:
      - { text: 'Ponieważ wiele groźnych zaburzeń (np. anemia, cukrzyca ciążowa, nadciśnienie) początkowo nie daje objawów, a wczesne wykrycie chroni matkę i dziecko.', correct: true }
      - { text: 'Tylko po to, aby poznać płeć dziecka.', feedback: 'Określenie płci to tylko dodatkowa informacja – najważniejsze jest monitorowanie zdrowia matki i prawidłowego rozwoju płodu.' }
      - { text: 'Badania są potrzebne dopiero na tydzień przed porodem.', feedback: 'Rozwój ciąży i stan zdrowia matki trzeba kontrolować regularnie od samego początku.' }
```

## Podsumowanie

- Podczas **zapłodnienia** w jajowodzie jądro plemnika (23 chromosomy) łączy się z jądrem komórki jajowej (23 chromosomy), tworząc **zygotę** z pełnym zestawem **46 chromosomów**.
- Po serii podziałów **zarodek** zagnieżdża się w błonie śluzowej macicy; od około 9. tygodnia ciąży rozwija się jako **płód**.
- **Płyn owodniowy** w owodni amortyzuje wstrząsy i utrzymuje stałą temperaturę, **pępowina** łączy dziecko z łożyskiem, a **łożysko** prowadzi wymianę tlenu i składników odżywczych **bez mieszania się krwi matki i dziecka**.
- Na rozwój dziecka wpływają czynniki **wewnętrzne** (geny, stan zdrowia matki) oraz **zewnętrzne** (alkohol grożący FAS, dym tytoniowy, niektóre leki, infekcje, zanieczyszczenia i dieta – w tym **kwas foliowy**).
- Regularne wizyty lekarskie, badania krwi, moczu i **USG** oraz całkowita rezygnacja z alkoholu i tytoniu to filary bezpiecznej ciąży.
