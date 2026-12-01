---
title: "Bezkręgowce wokół nas: pierścienice, stawonogi i mięczaki"
requirements: ["II.6.4.b", "II.6.5.b", "II.6.6.b", "II.6.7"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym różnią się bezkręgowce od kręgowców,'
  - 'rozpoznasz na podstawie cech makroskopowych przedstawicieli pierścienic, skorupiaków, owadów, pajęczaków, ślimaków i małży,'
  - 'bezbłędnie odróżnisz owada od pajęczaka i skorupiaka oraz ślimaka od małża i pierścienicy,'
  - 'podasz przykłady gatunków z każdej z sześciu grup i krótko określisz ich rolę w przyrodzie.'
keywords: [bezkręgowce, pierścienice, stawonogi, skorupiaki, owady, pajęczaki, głowotułów, odwłok, mięczaki, ślimaki, małże, muszla]
---

## Zwierzęta, których jest najwięcej na świecie

Kiedy słyszysz słowo „zwierzę”, pewnie najpierw przychodzi do głowy pies, wilk, orzeł albo rekin. Tymczasem wszystkie ryby, płazy, gady, ptaki i ssaki razem wzięte to zaledwie niecałe **5%** wszystkich znanych gatunków zwierząt na Ziemi!

Pozostałe ponad **95%** to **bezkręgowce** – zwierzęta, które **nie mają kręgosłupa** ani wewnętrznego szkieletu kostnego. Spotykasz je codziennie: to dżdżownica na mokrym chodniku, biedronka na parapecie, pająk w rogu pokoju, rak w czystym strumieniu, ślimak na liściu kapusty i małż na dnie jeziora.

Na pierwszy rzut oka łatwo się w nich pogubić – wiele osób nazywa pająka „owadem”, a ślimaka bez muszli myli z dżdżownicą. Tymczasem wystarczy prosty, trzysekundowy test obserwatora: **sprawdź podział ciała, policz nogi i poszukaj muszli**.

```scene
model: biologia/klucz-zwierzat
title: 'Klucz do oznaczania bezkręgowców'
caption: 'Klucz zadaje jedno pytanie naraz – o cechę, która świeci na rysunkach. Kliknij odpowiedź, a zostaną tylko pasujące zwierzęta. Rysunki są schematyczne, nie w skali.'
height: 470
start: steps
params: { start: odnoza }
controls:
  - id: okaz
    label: Okaz
    type: choice
    value: auto
    options:
      - { value: auto, label: cały klucz }
      - { value: dzdzownica, label: dżdżownica }
      - { value: pszczola, label: pszczoła }
      - { value: pajak, label: pająk }
      - { value: rak, label: rak }
      - { value: winniczek, label: winniczek }
      - { value: szczezuja, label: szczeżuja }
steps:
  - title: 'Sześciu kandydatów'
    text: 'Wszystkie te zwierzęta to **bezkręgowce** – nie mają kręgosłupa. Klucz zaczyna od nóg: czy zwierzę ma **odnóża z odcinków połączonych stawami**? Na rysunkach świecą nogi.'
    state: { okaz: auto, sciezka: '' }
  - title: 'Stawonogi: policz pary nóg'
    text: 'Pszczoła, pająk i rak mają zginane, członowane odnóża i pancerz – to **stawonogi**. Teraz policz **pary** nóg na każdym rysunku.'
    state: { okaz: auto, sciezka: staw }
  - title: 'Owad: 3 pary nóg'
    text: '**3 pary nóg** (6), ciało z **trzech części** – głowy, tułowia i odwłoka – jedna para **czułków** i skrzydła. To **owad**.'
    state: { okaz: auto, sciezka: staw/3 }
  - title: 'Pajęczak: 4 pary nóg'
    text: '**4 pary nóg** (8), **głowotułów** i odwłok, **brak czułków** i skrzydeł – to **pajęczak**. Krótkie wyrostki z przodu to nogogłaszczki, a nie czułki.'
    state: { okaz: auto, sciezka: staw/4 }
  - title: 'Skorupiak: 5 par nóg'
    text: 'Rak ma **5 par** odnóży krocznych – pierwsza para to **szczypce** – i **2 pary czułków**: dłuższą i krótszą. To **skorupiak**.'
    state: { okaz: auto, sciezka: staw/5 }
  - title: 'Bez stawowych nóg: pierścienie?'
    text: 'Dżdżownica, ślimak i małż nie mają odnóży ze stawami. Następne pytanie: czy ciało składa się z **pierścieni**? Tak jest tylko u dżdżownicy – to **pierścienica**.'
    state: { okaz: auto, sciezka: bez-nog }
  - title: 'Mięczaki: jedna muszla czy dwie?'
    text: 'Miękkie, gładkie ciało mają **mięczaki**. Ślimak ma **jedną** skręconą muszlę i głowę z czułkami, małż – muszlę z **dwóch połówek** i **nie ma głowy**.'
    state: { okaz: auto, sciezka: bez-nog/gladkie }
  - title: 'Twoja kolej'
    text: 'Oznacz okaz samodzielnie: klikaj odpowiedzi od pierwszego pytania. Zła odpowiedź nie przesunie klucza – podpowie, żeby jeszcze raz spojrzeć na świecącą cechę. W menu **Okaz** wybierzesz inne zwierzę.'
    state: { okaz: pajak, sciezka: '' }
parts:
  - id: okaz
    name: Rysunki okazów
    text: 'Schematy zwierząt z lekcji. Świeci cecha, o którą właśnie pyta klucz; po każdej odpowiedzi zostają tylko pasujące zwierzęta.'
  - id: pytanie
    name: Pytanie klucza
    text: 'Jedno pytanie o jedną widoczną cechę. Odpowiedź prowadzi do następnego pytania albo do nazwy grupy. „Wstecz” cofa ostatnią odpowiedź.'
  - id: wynik
    name: Grupa
    text: 'Nazwa grupy, jej cechy rozpoznawcze i przykłady z lekcji.'
```

## Pierścienice – żywe „harmonijki” bez nóg

Zaczynamy od zwierząt o najbardziej przejrzystej budowie: **dżdżownicy ziemnej** oraz **pijawki lekarskiej** (w morzach żyje też kolorowa nereida).

Po czym od razu rozpoznasz pierścienicę?

- **Ciało złożone z pierścieni (segmentów).** Wygląda jak długa, miękka harmonijka albo kilkadziesiąt ułożonych jeden za drugim pierścieni.
- **Brak odnóży.** Nie mają żadnych nóg, skrzydeł ani muszli! Dżdżownica porusza się dzięki falowym skurczom mięśni i mikroskopijnym szczecinkom, które zaczepiają się o grudki ziemi; pijawka ma dwie przyssawki na końcach ciała.
- **Wilgotna, gładka skóra.** Pierścienice lądowe oddychają całą powierzchnią wilgotnej skóry – właśnie dlatego dżdżownice wychodzą na powierzchnię po deszczu, kiedy ich norki zalewa woda (a wysychają, gdy zostaną na rozgrzanym asfalcie).
- U dorosłej dżdżownicy widać wyraźne zgrubienie w przedniej części ciała – **siodełko**, które pomaga w rozmnażaniu.

Dżdżownice są nieocenionymi sprzymierzeńcami ogrodników i rolników: drążą korytarze napowietrzające glebę, mieszają ją i przerabiają opadłe liście na żyzną próchnicę.

## Stawonogi – pancerz, zginane nogi i trzy wielkie grupy

Nazwa **stawonogi** mówi wszystko o ich budowie: mają **odnóża zbudowane z odcinków połączonych ruchomymi stawami** (trochę jak palce zginane w stawach). Całe ciało okrywa twardy pancerz zewnętrzny (chitynowy oskórek), który chroni przed urazami i wysychaniem. Ponieważ pancerz nie rośnie razem ze zwierzęciem, stawonogi muszą go co jakiś czas zrzucać – czyli **linieć**.

Wśród stawonogów nauczymy się bezbłędnie odróżniać **trzy gromady**: owady, pajęczaki i skorupiaki. Tu najważniejsze jest liczenie nóg i części ciała!

### 1. Owady – szóstka nóg i podbój przestworzy

Przykłady: **biedronka, pszczoła, mrówka, motyl, ważka, komar, chrząszcz, konik polny**.

- **3 części ciała:** wyraźnie oddzielona **głowa**, **tułów** i **odwłok**.
- **3 pary odnóży** (łącznie **6 nóg**!), zawsze wyrastające z tułowia.
- **1 para czułków** na głowie (służą do wyczuwania zapachów i dotyku).
- **Skrzydła** (zwykle 1 lub 2 pary – czasem wtórnie zanikają, np. u pcheł czy robotnic mrówek). Owady są jedynymi bezkręgowcami potrafiącymi aktywnie latać!

### 2. Pajęczaki – ósemka nóg bez czułków i skrzydeł

Przykłady: **pająk krzyżak, kątnik domowy, kosarz, skorpion, kleszcz**.

- **2 części ciała:** **głowotułów** (głowa zrośnięta z tułowiem) oraz **odwłok** (u kleszcza i kosarza te dwie części zlewają się w jedną owalną całość).
- **4 pary odnóży krocznych** (łącznie **8 nóg**!).
- **Brak czułków i brak skrzydeł!** Z przodu głowotułowia mają natomiast parę **szczękoczułków** (u pająków służą do chwytania ofiary i wstrzykiwania jadu) oraz parę **nogogłaszczek** (u skorpionów przekształconych w szczypce).

```callout
kind: uwaga
title: 'Pająk i kleszcz to NIE owady!'
text: 'To jedna z najczęstszych pomyłek w codziennym języku. Policz nogi: mucha, komar i osa mają **6 nóg** i czułki (to owady). Pająk i dorosły kleszcz mają **8 nóg**, nie mają czułków ani skrzydeł – należą do **pajęczaków**!'
```

### 3. Skorupiaki – dziesięć nóg, dwie pary czułków i wodny pancerz

Przykłady: **rak szlachetny, krab, homar, krewetka, rozwielitka**, a na lądzie – znana spod kamieni i kory **stonoga murowa** (oraz prosionek!).

- U dużych skorupiaków (np. raka, kraba, krewetki) ciało dzieli się na **2 części**: **głowotułów** (pokryty grubym pancerzem wzmocnionym solami wapnia) oraz **odwłok**.
- **5 par odnóży krocznych** (razem **10 nóg**!) u raków i krabów – pierwsza para jest zwykle przekształcona w potężne **szczypce** do chwytania pokarmu i obrony.
- **2 pary czułków** (jedna dłuższa, jedna krótsza – świetna cecha odróżniająca je od owadów!).
- Większość żyje w wodzie i oddycha **skrzelami**; lądowe stonogi murowe wymagają wilgotnych kryjówek.

```callout
kind: ciekawostka
title: 'Stonoga murowa nie jest owadem ani wijem… lecz skorupiakiem!'
text: 'Szary, lekko spłaszczony „pancernik”, który po dotknięciu zwija się pod kamieniem w kulkę, jest dalekim kuzynem raka i krewetki. Ma aż 7 par nóg i oddycha wilgotnymi narządami podobnymi do skrzeli – dlatego nigdy nie spotkasz go na suchej pustyni.'
```

## Mięczaki – miękkie ciało i wapienny domek

**Mięczaki** mają **miękkie, niesegmentowane ciało** (bez pierścieni i bez stawowych nóg). Większość z nich nosi twardą, wapienną **muszlę**, wytwarzaną przez fałd skóry zwany **płaszczem**. Poznamy dwie najczęstsze w Polsce gromady mięczaków: ślimaki i małże.

### 1. Ślimaki – głowa z czułkami i jedna muszla (lub jej brak)

Przykłady: **winniczek, wstężyk gajowy, błotniarka stawowa**, a także ślimaki nagie – **pomrów i ślinik**.

- **Wyraźna głowa z czułkami** (u lądowych dwie pary: na końcach dłuższych siedzą oczy!). W otworze gębowym mają szorstką **tarkę** do zeskrobywania roślin.
- **Szeroka, umięśniona noga**, po której pełzają, wydzielając śluz ułatwiający ślizg.
- **Jednoczęściowa, najczęściej spiralnie skręcona muszla** – w razie zagrożenia ślimak chowa się do środka. U ślimaków nagich muszla zanikła (czasem pod skórą zostaje jej maleńki ślad), ale wciąż mają one wyraźną głowę z czułkami i gładkie, niepierścieniowane ciało!

### 2. Małże – dwuczęściowa muszla i brak głowy

Przykłady: **szczeżuja wielka, skójka, omułek, ostryga, sercówka**.

- **Dwuczęściowa muszla** – składa się z dwóch połówek (skorupek) połączonych elastycznym więzadłem i zamykanych silnymi mięśniami.
- **Całkowity brak głowy i brak czułków!** Małże nie polują ani nie skubią liści – są **filtratorami**. Wciągają wodę przez jeden otwór (syfon), wyłapują z niej mikroskopijny pokarm za pomocą skrzeli, a oczyszczoną wodę wypuszczają drugim otworem.
- **Noga przypominająca toporek lub klin** – służy do powolnego pełzania i zagrzebywania się w piasku lub mule na dnie.

Małże wykonują w przyrodzie bezcenną pracę: jedna dorosła szczeżuja potrafi przefiltrować i oczyścić w ciągu doby kilkadziesiąt litrów wody jeziornej lub rzecznej!

## Sześć grup bezkręgowców w jednej tabeli

| grupa | podział ciała | odnóża (nogi) | czułki | skrzydła / muszla | przykłady |
|---|---|---|---|---|---|
| **pierścienice** | wiele podobnych pierścieni | brak | brak | brak skrzydeł i muszli | dżdżownica, pijawka |
| **owady** | 3 części: głowa, tułów, odwłok | **3 pary (6 nóg)** | 1 para | zwykle 1–2 pary skrzydeł | pszczoła, biedronka, motyl, mrówka |
| **pajęczaki** | 2 części: głowotułów, odwłok | **4 pary (8 nóg)** | **brak** | brak skrzydeł i muszli | krzyżak, kątnik, kleszcz, skorpion |
| **skorupiaki** | zwykle 2 części: głowotułów, odwłok | u raków/krabów **5 par (10 nóg)**, 1. para to szczypce | **2 pary** | twardy pancerz, brak skrzydeł | rak, krab, krewetka, stonoga murowa |
| **ślimaki** | głowa, worek trzewiowy, noga | 1 szeroka noga do pełzania | 1 lub 2 pary | jednoczęściowa muszla (lub jej brak) | winniczek, wstężyk, pomrów |
| **małże** | worek trzewiowy, noga (**brak głowy!**) | 1 klinowata noga do zagrzebywania | **brak** | **dwuczęściowa muszla** | szczeżuja, skójka, omułek |

## Trening rozpoznawania – sprawdź swoje oko!

```match
title: 'Połącz grupę bezkręgowców z cechą, która ją zdradza'
pairs:
  - { left: 'pierścienice', right: 'wydłużone, pierścieniowane ciało bez nóg' }
  - { left: 'owady', right: '3 części ciała, 3 pary nóg, 1 para czułków' }
  - { left: 'pajęczaki', right: '4 pary nóg, brak czułków i brak skrzydeł' }
  - { left: 'skorupiaki', right: '2 pary czułków, twardy pancerz, u raków 5 par nóg krocznych' }
  - { left: 'ślimaki', right: 'głowa z czułkami, szeroka noga, zwykle spiralna muszla' }
  - { left: 'małże', right: 'dwuczęściowa muszla, brak głowy, filtrowanie wody' }
```

```flashcards
title: 'Kto to jest? Rozpoznaj bezkręgowca po opisie'
cards:
  - { front: 'Zwierzę ma 3 części ciała, 6 nóg, parę czułków i czarno-żółty odwłok z dwiema parami skrzydeł.', back: 'Owad (np. osa lub pszczoła).' }
  - { front: 'Malutkie zwierzę znalezione na skórze po spacerze w lesie: ma 8 nóg, nie ma czułków ani skrzydeł.', back: 'Pajęczak – kleszcz!' }
  - { front: 'Żyje w czystej rzece, ma twardy pancerz, 2 pary czułków i 10 odnóży krocznych, w tym wielkie szczypce.', back: 'Skorupiak – rak.' }
  - { front: 'Po deszczu pełza po ścieżce; ma gładkie, miękkie ciało bez pierścieni, głowę z dwiema parami czułków, ale brak muszli.', back: 'Ślimak nagi (np. pomrów lub ślinik) – wciąż mięczak!' }
  - { front: 'Leży na dnie stawu zamknięte w dwóch połówkach muszli; nie ma głowy ani oczu, za to filtruje wodę.', back: 'Małż (np. szczeżuja wielka).' }
  - { front: 'Wychodzi z ziemi po ulewie; ciało podzielone na dziesiątki pierścieni z grubszym siodełkiem, brak jakichkolwiek nóg.', back: 'Pierścienica – dżdżownica ziemna.' }
```

```reveal
title: 'Zagadka terenowa – ślimak nagi kontra dżdżownica'
prompt: 'Na wilgotnej ścieżce leśnej pełzają dwa podłużne, miękkie zwierzęta bez nóg i bez muszli. Jedno to dżdżownica, a drugie to ślimak nagi (pomrów). Wymień dwie widoczne cechy, po których odróżnisz je w sekundę bez dotykania!'
hint: 'Przyjrzyj się przedniemu końcowi ciała oraz temu, czy ciało składa się z wyraźnych pierścieni.'
answer: '1. **Czułki i głowa:** ślimak nagi ma wyraźną głowę z dwiema parami wysuwanych czułków (z oczami na dłuższych), a dżdżownica nie ma czułków ani wyraźnej głowy. 2. **Budowa ciała:** ciało dżdżownicy jest podzielone na liczne wyraźne pierścienie (segmenty) z siodełkiem, natomiast ciało ślimaka jest gładkie i niesegmentowane.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o bezkręgowce'
questions:
  - question: 'Na ramie okiennej siedzi zwierzę o dwóch częściach ciała (głowotułów i odwłok) oraz 8 długich odnóżach. Nie ma czułków ani skrzydeł. Do jakiej grupy należy?'
    options:
      - text: 'Do pajęczaków.'
        correct: true
      - text: 'Do owadów.'
        feedback: 'Owady mają 3 części ciała, 6 nóg i parę czułków.'
      - text: 'Do skorupiaków.'
        feedback: 'Skorupiaki mają 2 pary czułków, a raki i kraby – 10 nóg krocznych.'
      - text: 'Do pierścienic.'
        feedback: 'Pierścienice nie mają żadnych odnóży.'
  - question: 'Zaznacz **wszystkie** cechy charakterystyczne dla typowego owada (np. pszczoły lub chrząszcza).'
    multiple: true
    options:
      - text: 'Ciało podzielone na głowę, tułów i odwłok.'
        correct: true
      - text: '3 pary odnóży (6 nóg) wyrastające z tułowia.'
        correct: true
      - text: '1 para czułków na głowie.'
        correct: true
      - text: '4 pary odnóży (8 nóg).'
        feedback: '8 nóg mają pajęczaki, nie owady.'
      - text: 'Dwuczęściowa wapienna muszla.'
        feedback: 'To cecha małży.'
  - question: 'Czym na pierwszy rzut oka różni się małż (np. szczeżuja) od ślimaka (np. winniczka)?'
    options:
      - text: 'Małż ma dwuczęściową muszlę i nie ma głowy ani czułków, natomiast ślimak ma wyraźną głowę z czułkami i jednoczęściową muszlę (lub jej brak).'
        correct: true
      - text: 'Małż ma 10 nóg, a ślimak ma 6 nóg.'
        feedback: 'Żaden mięczak nie ma stawowych nóg – to cecha stawonogów!'
      - text: 'Małż oddycha przez skórę w ziemi, a ślimak ma skrzydła.'
        feedback: 'Ani małże, ani ślimaki nie mają skrzydeł; w ziemi przez skórę oddycha dżdżownica (pierścienica).'
  - question: 'Która cecha pozwala odróżnić raka (skorupiaka) od pająka (pajęczaka)?'
    options:
      - text: 'Rak ma 2 pary czułków i 5 par odnóży krocznych (w tym szczypce), a pająk nie ma czułków i ma 4 pary odnóży.'
        correct: true
      - text: 'Rak jest kręgowcem, a pająk bezkręgowcem.'
        feedback: 'Oba te zwierzęta są bezkręgowcami z typu stawonogów.'
      - text: 'Rak ma 3 pary nóg i skrzydła, a pająk ma 2 pary nóg.'
        feedback: 'Żadne z nich nie ma skrzydeł; 3 pary nóg to cecha owadów.'
  - question: 'Który zestaw zawiera **wyłącznie** nazwy stawonogów?'
    options:
      - text: 'Biedronka, kleszcz, krab, mrówka.'
        correct: true
      - text: 'Dżdżownica, pszczoła, winniczek, rak.'
        feedback: 'Dżdżownica to pierścienica, a winniczek to mięczak (ślimak).'
      - text: 'Pająk krzyżak, pijawka, szczeżuja, motyl.'
        feedback: 'Pijawka to pierścienica, a szczeżuja to mięczak (małż).'
      - text: 'Omułek, pomrów, skójka, winniczek.'
        feedback: 'Wszystkie wymienione w tej opcji zwierzęta to mięczaki.'
```

## Podsumowanie

- **Bezkręgowce** to zwierzęta pozbawione kręgosłupa – stanowią ponad 95% wszystkich gatunków zwierząt na Ziemi.
- **Pierścienice** (dżdżownica, pijawka) mają miękkie ciało złożone z pierścieni i **nie mają nóg**.
- **Stawonogi** mają chitynowy pancerz i członowane odnóża: **owady** mają 3 części ciała, 6 nóg i 1 parę czułków; **pajęczaki** – głowotułów, odwłok, 8 nóg, bez czułków i skrzydeł; **skorupiaki** (np. rak, krab) – 2 pary czułków i 10 nóg krocznych (pierwsza para to szczypce).
- **Mięczaki** mają miękkie, niesegmentowane ciało: **ślimaki** wyróżnia głowa z czułkami, szeroka noga i jedna muszla (lub jej brak), a **małże** – dwuczęściowa muszla, brak głowy i filtrowanie wody.
- Liczenie odnóży, sprawdzenie podziału ciała oraz obecności czułków i muszli pozwala rozpoznać wszystkie sześć grup podczas każdej obserwacji terenowej.
