---
title: "Serce i naczynia krwionośne"
requirements: ["III.4.1", "III.4.2"]
minutes: 45
status: szkic
goals:
  - 'opiszesz budowę serca (przedsionki, komory, przegroda, zastawki) i wyjaśnisz, jak zapobiega ono cofaniu się krwi,'
  - 'porównasz budowę i zadania tętnic, żył oraz naczyń włosowatych,'
  - 'prześledzisz drogę krwi w małym (płucnym) i dużym (ustrojowym) obiegu krwi,'
  - 'wyjaśnisz, dlaczego krew w żyłach naprawdę nie jest niebieska.'
keywords: [układ krwionośny, serce, przedsionek, komora, zastawki, przegroda serca, tętnice, żyły, naczynia włosowate, aorta, mały obieg krwi, duży obieg krwi]
---

## Pięść, która nie śpi ani przez minutę

Zaciśnij dłoń w pięść i popatrz na nią – mniej więcej takiej wielkości jest Twoje **serce**. Przyłóż teraz opuszki dwóch palców (wskazującego i środkowego, nie kciuka) do boku szyi albo do wewnętrznej strony nadgarstka. Czujesz rytmiczne stuknięcia? To tętno.

Ten jeden mięśniowy narząd bije w spoczynku około **70–80 razy na minutę**, ponad **100 tysięcy razy na dobę**, przez całe życie bez jednej minuty przerwy! W ciągu jednej minuty przepompowuje przez całe ciało około 5 litrów krwi – niemal całą jej objętość. Jak to możliwe, że krew zawsze płynie we właściwą stronę i nigdy nie miesza się krew „świeża” (z tlenem) ze „zużytą” (ubogą w tlen)?

## Serce – podwójna czterojamowa pompa

Serce leży w klatce piersiowej, za mostkiem, lekko przesunięte w lewo. Jego ściany tworzy wytrzymała **tkanka mięśniowa serca**, której komórki są wypełnione mitochondriami (potrzebują mnóstwa energii do nieprzerwanej pracy!).

```scene
model: biologia/serce-pompa
title: Serce – podwójna pompa z zastawkami
caption: 'Przekrój serca widzianego od przodu – jak u osoby, która stoi naprzeciwko Ciebie. Dlatego **prawa połowa serca** (PP – prawy przedsionek, PK – prawa komora) jest **po lewej stronie rysunku**, a lewa połowa (LP, LK) – po prawej. Krew ubogą w tlen rysujemy umownie na niebiesko; przełącz kolory na prawdziwe. Ruch jest zwolniony 5 razy. Model zakłada, że jedno uderzenie wyrzuca z komory ok. 70 ml krwi.'
height: 480
start: steps
params: { tetno: 75, faza: 80, kolory: podrecznikowe, obieg: oba }
controls:
  - { id: tetno, label: Tętno, type: slider, min: 50, max: 180, step: 5, value: 75, unit: /min }
  - { id: faza, label: Chwila cyklu, type: slider, min: 0, max: 100, step: 1, value: 80, unit: '%' }
  - id: kolory
    label: Kolory krwi
    type: choice
    value: podrecznikowe
    options:
      - { value: podrecznikowe, label: podręcznikowe }
      - { value: prawdziwe, label: prawdziwe }
steps:
  - title: Cztery jamy
    text: 'Patrzysz na serce od przodu, jak na osobę stojącą naprzeciwko. Dlatego **prawa połowa** serca jest po lewej stronie rysunku. U góry są dwa **przedsionki** (PP, LP), na dole dwie **komory** (PK, LK).'
    state: { tetno: 75, faza: 80, kolory: podrecznikowe, obieg: oba }
  - title: Przegroda
    text: 'Gruba **przegroda** dzieli serce na dwie pompy. Prawą połową płynie krew uboga w tlen (z ciała), lewą – bogata w tlen (z płuc). Te dwie krwie nigdy się nie mieszają.'
    focus: przegroda
    state: { tetno: 75, faza: 80, kolory: podrecznikowe, obieg: oba }
  - title: Skurcz przedsionków
    text: 'Każde uderzenie zaczyna **skurcz przedsionków**: dopychają krew do komór przez otwarte zastawki przedsionkowo-komorowe. Zastawki na wyjściu do tętnic są zamknięte.'
    state: { tetno: 75, faza: 6, kolory: podrecznikowe, obieg: oba }
  - title: Skurcz komór – „łub”
    text: 'Komory się kurczą. Ciśnienie krwi **zatrzaskuje zastawki** prowadzące z powrotem do przedsionków – to pierwszy dźwięk, **„łub”** – i otwiera zastawki tętnicze. Krew wypływa do tętnicy płucnej i do aorty.'
    state: { tetno: 75, faza: 22, kolory: podrecznikowe, obieg: oba }
  - title: Rozkurcz – „dub”
    text: 'Komory się rozkurczają. Zastawki tętnicze się zamykają – drugi dźwięk, **„dub”** – więc krew nie cofa się z tętnic. Zastawki przedsionkowo-komorowe się otwierają i krew spływa z przedsionków do komór.'
    state: { tetno: 75, faza: 60, kolory: podrecznikowe, obieg: oba }
  - title: Prawa komora – obieg mały
    text: 'Prawa komora wysyła krew **do płuc** tętnicą płucną. Z płuc krew wraca **żyłami płucnymi** do lewego przedsionka. Tak zaczyna się i kończy **obieg mały**.'
    state: { tetno: 75, faza: 30, kolory: podrecznikowe, obieg: maly }
  - title: Lewa komora – obieg duży
    text: 'Lewa komora – ma najgrubszą ścianę – tłoczy krew do **aorty**, czyli do całego ciała. Z ciała krew wraca **żyłami głównymi** do prawego przedsionka. To **obieg duży**.'
    state: { tetno: 75, faza: 30, kolory: podrecznikowe, obieg: duzy }
  - title: Prawdziwe kolory i tętno
    text: 'Krew nie bywa niebieska: uboga w tlen jest **ciemnoczerwona**, bogata – **jasnoczerwona**. Naciśnij **▶ Uruchom serce** i przesuń suwak tętna. Przy 75 uderzeniach na minutę serce pompuje ok. 5 l krwi na minutę i bije ponad 100 tysięcy razy na dobę.'
    state: { tetno: 75, faza: 30, kolory: prawdziwe, obieg: oba }
parts:
  - id: prawy-przedsionek
    name: Prawy przedsionek (PP)
    text: 'Cienkościenna jama odbiorcza. Wpływa do niej żyłami głównymi krew uboga w tlen z całego ciała.'
  - id: prawa-komora
    name: Prawa komora (PK)
    text: 'Wypycha krew ubogą w tlen do tętnicy płucnej – w stronę płuc. Ma cieńszą ścianę niż lewa, bo płuca są blisko.'
  - id: lewy-przedsionek
    name: Lewy przedsionek (LP)
    text: 'Przyjmuje krew bogatą w tlen, która wraca z płuc żyłami płucnymi.'
  - id: lewa-komora
    name: Lewa komora (LK)
    text: 'Ma najgrubszą ścianę mięśniową – tłoczy krew do aorty pod dużym ciśnieniem, aż do czubka głowy i palców stóp.'
  - id: przegroda
    name: Przegroda
    text: 'Gruba ściana z mięśnia, która oddziela prawą połowę serca od lewej – krew uboga w tlen nie miesza się z bogatą.'
  - id: miesien-sercowy
    name: Mięsień sercowy
    text: 'Ściany serca z tkanki mięśniowej serca. Jaśnieje tam, gdzie właśnie się kurczy: najpierw przedsionki, potem komory.'
  - id: zastawki-przedsionkowo-komorowe
    name: Zastawki przedsionkowo-komorowe
    text: 'Płatki między przedsionkami a komorami. Otwierają się tylko w stronę komór; przy skurczu komór zatrzaskują się – „łub”.'
  - id: zastawki-tetnicze
    name: Zastawki tętnicze
    text: 'Na wyjściu z komór do tętnicy płucnej i aorty. Otwierają się tylko w stronę tętnic; gdy komory się rozkurczają, zamykają się – „dub”.'
  - id: zyly-glowne
    name: Żyły główne
    text: 'Przyprowadzają do prawego przedsionka krew ubogą w tlen z całego ciała (koniec obiegu dużego).'
  - id: tetnica-plucna
    name: Tętnica płucna
    text: 'Wyprowadza z prawej komory krew ubogą w tlen do płuc. To tętnica, bo prowadzi krew Z serca.'
  - id: zyly-plucne
    name: Żyły płucne
    text: 'Przyprowadzają z płuc do lewego przedsionka krew bogatą w tlen. To żyły, bo prowadzą krew DO serca.'
  - id: aorta
    name: Aorta
    text: 'Największa tętnica ciała – zaczyna obieg duży. Od niej odchodzą tętnice do wszystkich narządów.'
  - id: fazy
    name: Fazy pracy serca
    text: 'Skurcz przedsionków, skurcz komór, rozkurcz. Przy szybkim tętnie najbardziej skraca się rozkurcz.'
  - id: odczyty
    name: Ile pracuje serce?
    text: 'Krew na minutę = tętno × ok. 70 ml. Uderzenia na dobę = tętno × 1440 minut.'
```

W środku serce działa jak **dwie pompy złączone bokiem**. Dzieli je na dwie zupełnie oddzielne połowy – prawą i lewą – gruba mięśniowa **przegroda**. Dzięki przegrodzie krew bogata w tlen (po lewej stronie) **nigdy nie miesza się** z krwią ubogą w tlen (po prawej stronie).

Każda połowa ma dwie jamy:
- u góry **przedsionek** (prawy i lewy) – cienkościenna komora odbiorcza, do której napływa krew z żył,
- u dołu **komorę** (prawą i lewą) – silnie umięśnioną część, która z dużą siłą wypycha krew z serca do tętnic.

Skąd krew wie, że ma płynąć tylko naprzód, a nie wracać do przedsionka? Pilnują tego **zastawki serca** – błoniaste „drzwi wahadłowe otwierane wyłącznie w jedną stronę”. Znajdują się między przedsionkami a komorami oraz przy wyjściu z komór do wielkich tętnic. Gdy komora się kurczy, ciśnienie krwi zatrzaskuje zastawkę prowadzącą z powrotem do przedsionka i otwiera wyjście do tętnicy. Charakterystyczne „łub-dub”, które lekarz słyszy przez stetoskop, to właśnie dźwięk zamykających się zastawek!

```callout
kind: wskazowka
title: Dlaczego na rysunkach „lewa” strona serca jest po prawej?
text: 'Na wszystkich schematach w podręcznikach patrzymy na serce osoby stojącej **naprzeciwko nas** (jak na odbicie). Dlatego **prawa połowa serca** znajduje się po lewej stronie rysunku, a **lewa połowa** – po prawej. Łatwo też poznać lewą komorę po budowie: jej mięśniowa ściana jest znacznie **grubsza** niż ściana prawej komory, bo musi wypchnąć krew pod dużym ciśnieniem aż do palców stóp i czubka głowy (podczas gdy prawa komora pompuje krew tylko kawałek dalej – do sąsiednich płuc).'
```

## Tętnice, żyły i naczynia włosowate – trzy typy dróg

Gdyby rozłożyć w jednej linii wszystkie naczynia krwionośne dorosłego człowieka, miałyby długość około **100 tysięcy kilometrów** – mogłyby ponad dwa razy opasać Ziemię na równiku! Składają się na nie trzy rodzaje naczyń o budowie idealnie dopasowanej do ich zadań.

Możesz je sobie wyobrazić jak sieć dróg w kraju:
- **Tętnice** to szerokie autostrady wyprowadzające ruch z głównego węzła pod ogromnym ciśnieniem.
- **Naczynia włosowate** to gęsta sieć wąskich uliczek osiedlowych – tylko tutaj kurier faktycznie zatrzymuje się i oddaje paczki wprost do drzwi każdego domu (komórki!).
- **Żyły** to spokojne drogi powrotne, które zbierają krew z powrotem do serca.

| Cecha | Tętnice | Żyły | Naczynia włosowate |
|---|---|---|---|
| Kierunek przepływu krwi | zawsze **z serca** | zawsze **do serca** | między tętnicami a żyłami, w tkankach |
| Budowa ściany | **grube**, bardzo sprężyste i umięśnione | **cieńsze**, mniej sprężyste niż w tętnicach | najcieńsze – grubość zaledwie **jednej warstwy komórek** |
| Ciśnienie krwi | **wysokie** (wyczuwalne jako tętno) | **niskie** | niskie, krew płynie bardzo powoli |
| Zastawki w środku | brak (poza wyjściem z serca) | **obecne** (szczególnie w nogach) – zapobiegają cofaniu krwi | brak |
| Główne zadanie | szybki transport krwi pod ciśnieniem od serca | powrót krwi do serca | **wymiana substancji** (tlenu, glukozy, $\text{CO}_2$) między krwią a komórkami |

Dlaczego **żyły w nogach** potrzebują **zastawek**? Krew z palców stóp musi wspinać się do serca w górę, wbrew grawitacji, i to pod niskim ciśnieniem! Kiedy chodzisz, pracujące mięśnie łydek uciskają żyły i wypychają krew do góry, a **zastawki żylne** natychmiast się zamykają, nie pozwalając jej spłynąć z powrotem w dół. Właśnie dlatego podczas wielogodzinnej podróży autobusem albo samolotem warto regularnie poruszać stopami lub wstać i rozprostować nogi.

```callout
kind: uwaga
title: Obalmy mit – czy krew w żyłach jest niebieska?
text: '**Nie!** Krew człowieka nigdy nie jest niebieska. Krew bogata w tlen ma barwę **jasnoczerwoną** (szkarłatną), a krew uboga w tlen jest **ciemnoczerwona** (bordowa). Na rysunkach biologicznych maluje się tętnice i żyły na czerwono i niebiesko wyłącznie dla wygody – żeby łatwo odróżnić krew natlenowaną od odtlenowanej. A dlaczego żyły pod skórą na nadgarstku wydają się niebieskawe? To złudzenie optyczne wynikające ze sposobu, w jaki skóra i tkanka podskórna pochłaniają światło czerwone, a odbijają ku naszym oczom barwę niebieską!'
```

## Dwa obiegi krwi: „po tlen” i „dostawa do całego ciała”

Ponieważ serce jest podwójną pompą, krew w człowieku krąży w **dwóch zamkniętych pętlach** – **obiegu małym (płucnym)** i **obiegu dużym (ustrojowym)**. Prześledźmy drogę jednej krwinki czerwonej przez oba obiegi!

```scene
model: biologia/transport-we-krwi
title: Dwa obiegi krwi – schemat
caption: 'Schemat, nie mapa ciała. Serce widać od przodu, więc jego prawa połowa (PP, PK) jest po lewej stronie rysunku. Krew ubogą w tlen rysujemy umownie na niebiesko. Czerwone krążki to krwinki czerwone – jaśnieją, gdy niosą tlen. Fioletowe kropki to dwutlenek węgla (we krwi płynie głównie w osoczu – stąd zapis HCO₃⁻). Zielona droga to limfa.'
height: 480
start: steps
params: { wysilek: 0, ladunek: tlen, odtwarzaj: false }
controls:
  - id: ladunek
    label: Ładunek
    type: choice
    value: tlen
    options:
      - { value: tlen, label: tlen }
      - { value: co2, label: CO₂ }
      - { value: wszystko, label: wszystkie }
  - { id: odtwarzaj, label: Odtwarzaj przepływ, type: toggle, value: false }
steps:
  - title: Start w prawej komorze
    text: 'Krwinka wyrusza z **prawej komory** (PK) tętnicą płucną w stronę płuc. Niesie mało tlenu, więc jest ciemna.'
    focus: prawa-polowa
    state: { ladunek: tlen, odtwarzaj: false }
  - title: Płuca – tankowanie tlenu
    text: 'W naczyniach włosowatych płuc krwinka zabiera tlen i jaśnieje, a krew oddaje dwutlenek węgla. Patrz, jak zmienia się kolor krwinek.'
    focus: pluca
    state: { ladunek: tlen, odtwarzaj: true }
  - title: Koniec obiegu małego
    text: '**Żyłami płucnymi** krew bogata w tlen wraca do **lewego przedsionka** (LP), a stamtąd spływa do lewej komory.'
    focus: obieg-plucny
    state: { ladunek: tlen, odtwarzaj: true }
  - title: Lewa komora i aorta
    text: 'Lewa komora (LK) – ta o najgrubszej ścianie – tłoczy krew do **aorty**. Tak zaczyna się **obieg duży**.'
    focus: lewa-polowa
    state: { ladunek: tlen, odtwarzaj: true }
  - title: Dostawa do komórek
    text: 'W naczyniach włosowatych mięśni krwinki oddają tlen komórkom i ciemnieją. Krew zabiera stąd dwutlenek węgla – fioletowe kropki.'
    focus: miesnie
    state: { ladunek: co2, odtwarzaj: true }
  - title: Powrót żyłami głównymi
    text: 'Krew uboga w tlen wraca **żyłami głównymi** do **prawego przedsionka** (PP), a stamtąd do prawej komory. Pętla się zamyka.'
    focus: obieg-ustrojowy
    state: { ladunek: tlen, odtwarzaj: true }
parts:
  - id: prawa-polowa
    name: Prawa połowa serca
    text: 'Prawy przedsionek przyjmuje krew ubogą w tlen z żył głównych, prawa komora tłoczy ją do płuc.'
  - id: lewa-polowa
    name: Lewa połowa serca
    text: 'Lewy przedsionek przyjmuje krew bogatą w tlen z płuc, lewa komora – o najgrubszej ścianie – tłoczy ją do całego ciała.'
  - id: obieg-plucny
    name: Obieg mały (płucny)
    text: 'Prawa komora → tętnica płucna → płuca → żyły płucne → lewy przedsionek. Tętnica płucna niesie krew ubogą w tlen!'
  - id: obieg-ustrojowy
    name: Obieg duży (ustrojowy)
    text: 'Lewa komora → aorta → tętnice → naczynia włosowate narządów → żyły główne → prawy przedsionek.'
  - id: pluca
    name: Płuca
    text: 'W naczyniach włosowatych oplatających pęcherzyki płucne krew zabiera tlen i oddaje dwutlenek węgla.'
  - id: miesnie
    name: Naczynia włosowate mięśni
    text: 'Tu krew oddaje tlen i glukozę komórkom, a zabiera dwutlenek węgla.'
  - id: jelito
    name: Naczynia włosowate jelita
    text: 'Tu do krwi wchłania się glukoza z trawienia pokarmu.'
```

```steps
title: Podróż krwinki przez dwa obiegi krwi
steps:
  - icon: 🫁
    title: Obieg mały (płucny) – start w prawej komorze
    text: 'Krew uboga w tlen (za to pełna $\text{CO}_2$) wyrusza z **prawej komory** serca **tętnicą płucną** w stronę płuc. Uwaga: to tętnica, bo wyprowadza krew Z serca, mimo że niesie krew ubogą w tlen!'
  - icon: 🫧
    title: Tankowanie tlenu w płucach
    text: 'W **naczyniach włosowatych pęcherzyków płucnych** zachodzi wymiana gazowa: krew oddaje dwutlenek węgla i ładuje świeży **tlen**. Staje się jasnoczerwona.'
  - icon: ↩️
    title: Koniec obiegu małego – lewy przedsionek
    text: 'Bogata w tlen krew wraca z płuc **żyłami płucnymi** do **lewego przedsionka** serca (to żyły, bo prowadzą krew DO serca, mimo że niosą krew natlenowaną!). Następnie przechodzi przez zastawkę do lewej komory.'
  - icon: 🚀
    title: Obieg duży (ustrojowy) – start w lewej komorze
    text: 'Silna **lewa komora** wypycha natlenowaną krew do największej tętnicy ciała – **aorty**. Od aorty odchodzą mniejsze tętnice biegnące do mózgu, mięśni, jelit, nerek i wszystkich innych narządów.'
  - icon: 📦
    title: Dostawa do komórek ciała
    text: 'W **naczyniach włosowatych narządów** krew zwalnia. Przez jednowarstwową ścianę **tlen i substancje odżywcze** przenikają do komórek, a komórki oddają do krwi **dwutlenek węgla** i zbędne produkty przemiany materii.'
  - icon: 🔄
    title: Powrót do prawego przedsionka – pętla się zamyka
    text: 'Ciemnoczerwona krew uboga w tlen zbiera się w coraz większe żyły i wraca **żyłami głównymi** do **prawego przedsionka**, a stamtąd do prawej komory. Cały cykl zaczyna się od nowa!'
done: Oba obiegi opanowane!
```

```callout
kind: zapamietaj
title: 'Złota reguła: jak nigdy nie pomylić tętnicy z żyłą'
text: 'Nazwa naczynia zależy WYŁĄCZNIE od **kierunku płynięcia krwi względem serca**, a nie od ilości tlenu! **Tętnica** zawsze wyprowadza krew **Z serca**, a **żyła** zawsze doprowadza krew **DO serca**.'
```

```callout
kind: ciekawostka
title: Skąd samo serce bierze tlen i pokarm?
text: 'Przez jamy serca przepływa codziennie ponad 7 tysięcy litrów krwi, a jednak mięsień sercowy jest zbyt gruby, żeby czerpać tlen bezpośrednio ze swojego wnętrza. Dlatego serce oplata własna sieć naczyń – **naczynia wieńcowe**, odchodzące od samego początku aorty. Gdy naczynie wieńcowe zostanie zablokowane, fragment mięśnia sercowego przestaje dostawać tlen – tak dochodzi do zawału serca. Zdrowa dieta, ruch i niepalenie chronią naczynia wieńcowe przed zwężeniem.'
```

## Poćwicz i zmierz własne tętno

```flashcards
title: Cztery jamy serca i oba obiegi – szybka powtórka
cards:
  - { front: 'Prawy przedsionek i prawa komora', back: 'Przepływa przez nie krew **uboga w tlen** wracająca z całego ciała; prawa komora wysyła ją tętnicą płucną do płuc (początek obiegu małego).' }
  - { front: 'Lewy przedsionek i lewa komora', back: 'Przepływa przez nie krew **bogata w tlen** wracająca z płuc; lewa komora ma najgrubszą ścianę i wysyła ją aortą do całego ciała (początek obiegu dużego).' }
  - { front: 'Zastawki serca', back: 'Jednokierunkowe klapki między przedsionkami a komorami oraz na wyjściu do tętnic – pilnują, żeby krew nigdy się nie cofała.' }
  - { front: 'Naczynia włosowate', back: 'Mikroskopijne naczynia o ścianie grubości jednej komórki – jedyne miejsce, w którym tlen i składniki odżywcze przenikają do tkanek.' }
```

```order
task: 'Ułóż etapy obiegu małego (płucnego) w poprawnej kolejności – od wyjścia z serca aż do powrotu.'
items:
  - 'prawa komora serca'
  - 'tętnica płucna'
  - 'naczynia włosowate pęcherzyków płucnych (pobranie tlenu, oddanie dwutlenku węgla)'
  - 'żyły płucne'
  - 'lewy przedsionek serca'
```

```match
title: Dopasuj element układu krwionośnego do jego cechy lub zadania
pairs:
  - { left: 'lewa komora serca', right: 'ma najgrubszą ścianę mięśniową, bo tłoczy krew do całego ciała' }
  - { left: 'przegroda serca', right: 'oddziela krew natlenowaną od odtlenowanej w sercu' }
  - { left: 'zastawki w sercu i żyłach', right: 'zapobiegają cofaniu się krwi' }
  - { left: 'tętnice', right: 'wyprowadzają krew z serca pod wysokim ciśnieniem, mają grube sprężyste ściany' }
  - { left: 'naczynia włosowate', right: 'mają ścianę grubości jednej komórki – tu zachodzi wymiana substancji' }
  - { left: 'aorta', right: 'największa tętnica rozpoczynająca duży obieg krwi' }
```

```reveal
title: Zagadka anatomiczna – pułapka z tętnicą płucną
prompt: 'W wielu tekstach można spotkać nieprawdziwe zdanie: „Wszystkimi tętnicami płynie krew bogata w tlen, a wszystkimi żyłami – krew uboga w tlen”. Wskaż wyjątek, który obala to zdanie, i podaj poprawną definicję tętnicy oraz żyły.'
hint: 'Przypomnij sobie naczynia łączące serce z płucami w obiegu małym.'
answer: 'Wyjątkiem są naczynia **małego (płucnego) obiegu krwi**: **tętnica płucna** wyprowadza z prawej komory do płuc krew **ubogą w tlen**, natomiast **żyły płucne** przyprowadzają z płuc do lewego przedsionka krew **bogatą w tlen**. Poprawna zasada brzmi: **tętnice** zawsze prowadzą krew **z serca**, a **żyły** zawsze prowadzą krew **do serca**.'
```

```reveal
title: Mini-doświadczenie – policz swoje tętno spoczynkowe
prompt: 'Usiądź spokojnie przez minutę. Przyłóż dwa palce (wskazujący i środkowy) do wewnętrznej strony drugiego nadgarstka (po stronie kciuka) lub z boku szyi. Policzenie uderzeń przez 15 sekund ze stoperem i pomnożenie wyniku przez 4 daje tętno na minutę. Sprawdź swój wynik – jaki zakres jest typowy dla nastolatka w spoczynku i co dokładnie wyczuwasz pod palcami?'
hint: 'Pamiętaj, że tętno czujemy na tętnicy, nie na żyle!'
answer: 'W spoczynku tętno nastolatka wynosi zazwyczaj **65–90 uderzeń na minutę** (u regularnie trenujących osób bywa niższe). Pod palcami wyczuwasz **rytmiczne rozciąganie sprężystej ściany tętnicy** wywołane falą krwi wyrzucanej przez lewą komorę serca przy każdym skurczu.'
```

## Sprawdź się

```quiz
title: Pięć pytań o serce i naczynia krwionośne
questions:
  - question: 'Dlaczego ściana lewej komory serca jest znacznie grubsza niż ściana prawej komory?'
    options:
      - { text: 'Lewa komora musi wypchnąć krew pod dużym ciśnieniem do całego ciała, a prawa tylko do pobliskich płuc.', correct: true }
      - { text: 'Lewa komora pompuje dwukrotnie większą objętość krwi niż prawa.', feedback: 'Obie komory pompują w tym samym czasie tyle samo krwi – różni się potrzebne ciśnienie i długość trasy.' }
      - { text: 'W lewej komorze nie ma zastawek, więc ściana musi być grubsza.', feedback: 'Obie strony serca mają zastawki zapobiegające cofaniu krwi.' }
  - question: 'Przez ściany których naczyń krwionośnych tlen i glukoza przechodzą z krwi do komórek ciała?'
    options:
      - { text: 'naczyń włosowatych', correct: true }
      - { text: 'tętnic', feedback: 'Ściany tętnic są zbyt grube i umięśnione – tętnice służą wyłącznie do szybkiego transportu krwi.' }
      - { text: 'żył', feedback: 'Żyły odprowadzają krew do serca – wymiana substancji zachodzi tylko w cienkościennych naczyniach włosowatych.' }
  - question: 'Jaką funkcję pełnią zastawki w żyłach kończyn dolnych (nóg)?'
    options:
      - { text: 'Uniemożliwiają cofanie się krwi w dół pod wpływem grawitacji.', correct: true }
      - { text: 'Wytwarzają bardzo wysokie ciśnienie krwi w żyłach.', feedback: 'Ciśnienie w żyłach jest niskie – zastawki działają biernie jak jednokierunkowe klapki.' }
      - { text: 'Zmieniają kolor krwi z niebieskiego na czerwony.', feedback: 'Krew nigdy nie jest niebieska, a barwa zależy wyłącznie od wysycenia tlenem.' }
  - question: 'Jaki jest główny cel małego (płucnego) obiegu krwi?'
    options:
      - { text: 'Dostarczenie krwi do płuc w celu oddania dwutlenku węgla i pobrania tlenu.', correct: true }
      - { text: 'Rozwiezienie glukozy z jelita cienkiego do wszystkich mięśni.', feedback: 'Rozwożeniem tlenu i składników odżywczych po całym ciele zajmuje się obieg duży (ustrojowy).' }
      - { text: 'Wytworzenie nowych krwinek czerwonych w aorcie.', feedback: 'Aorta rozpoczyna obieg duży, a krwinki powstają w szpiku kostnym.' }
  - question: 'Które zdanie o barwie ludzkiej krwi jest PRAWDZIWE?'
    options:
      - { text: 'Krew bogata w tlen jest jasnoczerwona, a uboga w tlen – ciemnoczerwona; krew nigdy nie jest niebieska.', correct: true }
      - { text: 'Krew w żyłach jest niebieska, a czerwienieje dopiero w zetknięciu z powietrzem.', feedback: 'To popularny mit! Nawet w szczelnej probówce pobrana krew żylna jest ciemnoczerwona (bordowa).' }
      - { text: 'Kolor krwi zależy od tego, czy płynie w tętnicy, czy w naczyniu włosowatym.', feedback: 'Odcień czerwieni zależy od ilości tlenu związanego z hemoglobiną.' }
```

## Podsumowanie

- **Serce** to czterojamowa podwójna pompa (dwa **przedsionki** i dwie **komory**), w której **przegroda** oddziela krew natlenowaną od odtlenowanej, a **zastawki** wymuszają jednokierunkowy przepływ.
- **Tętnice** wyprowadzają krew **z serca** pod wysokim ciśnieniem (mają grube, sprężyste ściany), **żyły** doprowadzają ją **do serca** (mają cieńsze ściany i zastawki), a **naczynia włosowate** (grubości jednej komórki) są jedynym miejscem wymiany substancji z tkankami.
- **Obieg mały (płucny)** biegnie z prawej komory przez płuca do lewego przedsionka – służy do oddania $\text{CO}_2$ i pobrania tlenu.
- **Obieg duży (ustrojowy)** biegnie z lewej komory przez aortę i całe ciało do prawego przedsionka – dostarcza tlen i pokarm wszystkim komórkom.
- Krew człowieka jest **jasnoczerwona** (z tlenem) lub **ciemnoczerwona** (uboga w tlen) – niebieski kolor na rysunkach jest wyłącznie umowny.
