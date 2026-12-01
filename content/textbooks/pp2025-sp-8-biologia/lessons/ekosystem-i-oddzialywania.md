---
title: "Sąsiedzi w ekosystemie: walka i współpraca"
requirements: ["VII.1", "VII.3", "VII.4"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz pojęcia od najmniejszego do największego: osobnik, gatunek, populacja, biocenoza, biotop i ekosystem,'
  - 'rozpoznasz oddziaływania antagonistyczne (roślinożerność, pasożytnictwo, drapieżnictwo, konkurencja) oraz nieantagonistyczne (mutualizm, komensalizm),'
  - 'określisz bilans korzyści i strat (+/–, –/–, +/+, +/0) na konkretnych przykładach z lasu, łąki i oceanu,'
  - 'odróżnisz drapieżnictwo od pasożytnictwa oraz konkurencję wewnątrzgatunkową od międzygatunkowej.'
keywords: [ekologia, gatunek, populacja, biocenoza, biotop, ekosystem, roślinożerność, pasożytnictwo, drapieżnictwo, konkurencja, mutualizm, komensalizm]
---

## Stary dąb – blok mieszkalny pełen sąsiadów

Wyobraź sobie jeden stary dąb na skraju lasu. Na pierwszy rzut oka to po prostu samotne drzewo. Kiedy jednak przyjrzysz mu się uważniej, odkryjesz zatłoczony blok mieszkalny. Na jego pniu rosną szarozielone porosty, w korze ukrywają się korniki, na które poluje dzięcioł, w koronie wiewiórka zajada żołędzie, a wysoko na gałęzi zieleni się kula jemioły. Pod ziemią cienkie korzenie dębu splatają się ze strzępkami borowika, a kilka metrów dalej młody buk wyciąga gałęzie do tego samego skrawka słońca.

Żaden organizm na Ziemi nie żyje w pustym pokoju. Każdy wchodzi w dziesiątki relacji z sąsiadami – jedni sobie pomagają, inni walczą o ten sam pokarm albo wręcz zjadają się nawzajem. Nauką, która bada ten wspólny „dom” przyrody, jest **ekologia** (od greckiego słowa *oikos*, czyli dom).

## Drabina ekologii: od jednego dębu do całego lasu

Żeby precyzyjnie rozmawiać o przyrodzie, biolodzy porządkują świat ożywiony jak pudełka włożone jedno w drugie – od pojedynczego organizmu aż po cały las czy jezioro. Zobacz każdy szczebel tej drabiny po kolei.

```steps
title: 'Pięć szczebli porządku w ekologii'
steps:
  - icon: 🌳
    title: 'Osobnik i gatunek'
    text: 'Jeden konkretny dąb szypułkowy to **osobnik**. Wszystkie dęby szypułkowe na świecie – mające wspólną budowę, pochodzenie i zdolne do krzyżowania się oraz wydawania płodnego potomstwa – tworzą jeden **gatunek**.'
  - icon: 🌳🌳
    title: 'Populacja'
    text: 'Wszystkie dęby szypułkowe rosnące **w tym samym czasie na jednym określonym obszarze** (na przykład w tym konkretnym lesie) to **populacja**. Osobniki jednej populacji kontaktują się ze sobą, konkurują o zasoby i mogą się rozmnażać.'
  - icon: 🦊
    title: 'Biocenoza'
    text: 'W lesie nie rosną same dęby. Żyją tam także populacje buków, borowików, mrówek, wiewiórek, saren, wilków i milionów bakterii glebowych. Wszystkie populacje różnych gatunków żyjące razem na tym samym terenie i powiązane zależnościami tworzą **biocenozę** (część ożywioną).'
  - icon: 🪨
    title: 'Biotop'
    text: 'Każda biocenoza potrzebuje fizycznej przestrzeni do życia. Gleba, woda, powietrze, skały, światło słoneczne i temperatura panujące na tym terenie tworzą **biotop** – czyli nieożywioną część środowiska.'
  - icon: 🌍
    title: 'Ekosystem'
    text: 'Gdy połączysz żywych mieszkańców z ich nieożywionym domem, otrzymujesz **ekosystem**. Ekosystemem może być puszcza, jezioro, łąka, rafa koralowa, a nawet niewielki staw w parku.'
done: 'Drabina ekologii opanowana!'
```

```callout
kind: definicja
title: 'Najprostszy wzór ekologii'
text: '**Ekosystem = biocenoza (elementy żywe) + biotop (elementy nieożywione).** Obie części stale na siebie wpływają: korzenie drzew kruszą skały i zmieniają wilgotność gleby, a ilość światła i wody decyduje, jakie gatunki zdołają w tym miejscu przetrwać.'
```

```callout
kind: uwaga
title: 'Gatunek to nie to samo co populacja!'
text: 'Dęby rosnące w Puszczy Białowieskiej i dęby w lesie pod Wrocławiem należą do tego samego **gatunku**, ale tworzą **dwie różne populacje**. Dzieli je kilkaset kilometrów, więc nie wymieniają się pyłkiem ani nie konkurują ze sobą o wodę i światło.'
```

```order
title: 'Ułóż drabinę ekologiczną'
task: 'Uporządkuj pojęcia od najmniejszej jednostki do największej.'
items:
  - 'osobnik (jedna sarna w lesie)'
  - 'populacja (wszystkie sarny żyjące obecnie w tym lesie)'
  - 'biocenoza (wszystkie rośliny, zwierzęta, grzyby i bakterie w tym lesie)'
  - 'ekosystem (cały las wraz z glebą, wodą, powietrzem i światłem)'
```

## Oddziaływania antagonistyczne: ktoś tu zawsze traci

W biocenozie organizmy nieustannie na siebie wpływają. Biolodzy dzielą te relacje na dwie wielkie grupy – wystarczy sprawdzić, kto zyskuje (znak `+`), kto traci (znak `–`), a dla kogo relacja jest obojętna (znak `0`).

Zacznij od czterech par, w których ktoś traci.

```scene
model: biologia/oddzialywania-miedzygatunkowe
title: Kto zyskuje, kto traci?
caption: 'Przyciski u góry zmieniają parę organizmów. Znak w kółku to bilans dla danego organizmu, strzałka – to, co przechodzi od jednego do drugiego. Wykres wilków i jeleni to uproszczony model Lotki–Volterry: tylko dwa gatunki, liczby umowne.'
height: 480
start: steps
params: { para: roslinozernosc, pary: 'roslinozernosc,drapieznictwo,pasozytnictwo,konkurencja', ukryj: false, czas: 30, odtwarzaj: false }
steps:
  - title: Plus, minus, zero
    text: 'Każda karta to jeden organizm z pary. Znak w kółku mówi, co daje mu to oddziaływanie: **+** zysk, **–** stratę, **0** ani zysku, ani straty. Gąsienica bielinka zyskuje pokarm, a kapusta traci liście: **roślinożerność (+/–)**.'
    state: { para: roslinozernosc, ukryj: false, odtwarzaj: false }
  - title: Wilk i jeleń
    text: 'Wilk poluje na jelenia, zabija go i zjada. Wilk zyskuje pokarm (+), jeleń ginie (–). To **drapieżnictwo (+/–)**.'
    state: { para: drapieznictwo, ukryj: false, czas: 30, odtwarzaj: false }
  - title: Liczebność w czasie
    text: 'Gdy jeleni jest dużo, wilki mają co jeść i ich przybywa. Więcej wilków – szybciej ubywa jeleni. Potem wilki głodują i ich też ubywa, a jelenie znów się mnożą. Szczyt liczby wilków przychodzi ok. 2 lata **po** szczycie jeleni.'
    focus: wykres
    state: { para: drapieznictwo, ukryj: false, czas: 0, odtwarzaj: true }
  - title: Kleszcz i pies
    text: 'Też **+/–**, ale to **pasożytnictwo**: kleszcz pije krew psa, lecz go nie zabija – żywy żywiciel to dla pasożyta stołówka na długo. Pies traci krew i może zachorować.'
    state: { para: pasozytnictwo, ukryj: false, czas: 30, odtwarzaj: false }
  - title: Lis i myszołów
    text: 'Oba polują na te same norniki. Każdy nornik zjedzony przez lisa to jeden mniej dla myszołowa – i odwrotnie. Tracą oba: **konkurencja (–/–)**, tu międzygatunkowa.'
    state: { para: konkurencja, ukryj: false, czas: 30, odtwarzaj: false }
  - title: Zawsze jest minus
    text: 'Wszystkie cztery pary mają w bilansie co najmniej jeden minus. Takie oddziaływania nazywamy **antagonistycznymi**.'
    focus: grupy
    state: { para: konkurencja, ukryj: false, czas: 30, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Bilans jest zakryty. Wybierz parę przyciskiem u góry, powiedz na głos oba znaki i nazwę oddziaływania, a potem kliknij **Pokaż bilans**.'
    state: { para: pasozytnictwo, ukryj: true, czas: 30, odtwarzaj: false }
parts:
  - id: organizm-a
    name: Pierwszy organizm
    text: Ten, który w każdej z tych par zyskuje albo – w konkurencji – też traci.
  - id: organizm-b
    name: Drugi organizm
    text: Partner z pary. Pod nazwą krótko, co zyskuje lub traci.
  - id: znaki
    name: Bilans
    text: '**+** zysk, **–** strata, **0** ani zysk, ani strata. Zapisujemy go jak w lekcji: najpierw pierwszy organizm, potem drugi, np. +/–.'
  - id: przeplyw
    name: Co przechodzi
    text: 'Strzałka pokazuje, co przechodzi od jednego organizmu do drugiego: pokarm, krew. W konkurencji oba sięgają po ten sam zasób.'
  - id: grupy
    name: Zasada znaku minus
    text: Jest choć jeden minus – oddziaływanie antagonistyczne. Nie ma żadnego – nieantagonistyczne.
  - id: wykres
    name: Wilki i jelenie w czasie
    text: 'Uproszczony model: liczebność jeleni (żółta linia, lewa skala) i wilków (fioletowa, prawa skala) przez 30 lat. Cykl powtarza się mniej więcej co 10 lat.'
controls:
  - id: para
    label: Para
    type: choice
    value: roslinozernosc
    options:
      - { value: roslinozernosc, label: gąsienica i kapusta }
      - { value: drapieznictwo, label: wilk i jeleń }
      - { value: pasozytnictwo, label: kleszcz i pies }
      - { value: konkurencja, label: lis i myszołów }
  - { id: ukryj, label: Zakryj bilans, type: toggle, value: false }
  - { id: czas, label: Lata (wykres wilków i jeleni), type: slider, min: 0, max: 30, step: 0.5, value: 30 }
```

**Oddziaływania antagonistyczne** to takie, w których **przynajmniej jedna strona ponosi stratę** (w bilansie pojawia się minus `–`). Należą do nich cztery dobrze znane zależności:

1. **Roślinożerność (`+/–`)** – zwierzę zjada całe rośliny lub ich części (liście, pędy, nasiona, owoce). Roślinożerca zyskuje pokarm (`+`), a roślina traci cenne organy (`–`). Przykład: sarna obgryzająca młode pędy drzew, gąsienica bielinka zjadająca liście kapusty, ślimak na sałacie. Ponieważ roślina nie może uciec, broni się kolcami (róża), cierniami (tarnina), parzącymi włoskami (pokrzywa) albo gorzkimi i trującymi substancjami w liściach.
2. **Drapieżnictwo (`+/–`)** – jeden organizm (drapieżnik) poluje na inny (ofiarę), zabija go i zjada. Przykład: **wilk i jeleń**, biedronka i mszyca, pająk i mucha, szczupak i płotka. Choć pojedyncza ofiara ginie (`–`), to dla całej populacji ofiar drapieżniki pełnią ważną rolę „sanitariuszy” – najczęściej łapią osobniki słabe, chore lub stare, zapobiegając szerzeniu się chorób i nadmiernemu zagęszczeniu.
3. **Pasożytnictwo (`+/–`)** – jeden organizm (pasożyt) żyje kosztem innego (żywiciela), pobierając od niego pokarm, wodę lub soki z tkanek, często także traktując jego ciało jak mieszkanie. Przykład: **kleszcz** wysysający krew ssaków (pasożyt zewnętrzny) lub tasiemiec żyjący w jelicie człowieka (pasożyt wewnętrzny). Pasożyty występują też wśród roślin – na przykład **jemioła** to **półpasożyt**: ma zielone liście i sama wytwarza cukry w fotosyntezie, ale zapuszcza ssawki w gałąź drzewa, kradnąc mu wodę i sole mineralne.
4. **Konkurencja (`–/–`)** – rywalizacja o te same **ograniczone zasoby**: światło, wodę, pokarm, kryjówkę albo partnera do rozrodu. Dlaczego obie strony dostają minus? Bo nawet zwycięzca marnuje cenną energię na walkę, a w tłoku rośnie wolniej niż bez rywala.
   - **Konkurencja wewnątrzgatunkowa** zachodzi między osobnikami tego samego gatunku (np. gęsto rosnące młode sosny walczące o światło; samce jeleni rywalizujące podczas rykowiska).
   - **Konkurencja międzygatunkowa** zachodzi między różnymi gatunkami o podobnych wymaganiach (np. buk i dąb konkurujące o słońce i wodę w lesie; lis i myszołów polujące na te same norniki).

```callout
kind: wskazowka
title: 'Jak łatwo odróżnić drapieżnika od pasożyta?'
text: 'Oba oddziaływania mają zapis **+/–**, ale działają zupełnie inaczej. **Drapieżnik** zazwyczaj szybko zabija ofiarę i w ciągu życia zjada wiele ofiar. **Pasożyt** zwykle **nie** zabija żywiciela od razu – zależy mu, żeby żywiciel żył jak najdłużej, bo śmierć żywiciela oznacza dla pasożyta utratę stołówki i mieszkania.'
```

## Oddziaływania nieantagonistyczne: współpraca i ciche sąsiedztwo

Teraz dwie pary, w których nikt nie traci.

```scene
model: biologia/oddzialywania-miedzygatunkowe
title: Współpraca i ciche sąsiedztwo
caption: 'Przyciski u góry zmieniają parę organizmów – są tu wszystkie sześć par z lekcji. Znak w kółku to bilans dla danego organizmu, strzałka – to, co przechodzi od jednego do drugiego.'
height: 480
start: steps
params: { para: mutualizm, pary: '', ukryj: false, czas: 30, odtwarzaj: false }
steps:
  - title: Pszczoła i kwiat jabłoni
    text: 'Pszczoła dostaje nektar i pyłek, a kwiat – zapylenie, dzięki któremu powstaną nasiona. Zyskują obie strony: **mutualizm (+/+)**. Zobacz dwie strzałki – każda w inną stronę.'
    state: { para: mutualizm, ukryj: false }
  - title: Remora i rekin
    text: 'Remora przyczepia się przyssawką do rekina: ma darmowy transport i resztki jego posiłków. Lekki pasażer nie szkodzi rekinowi ani mu nie pomaga: **komensalizm (+/0)**.'
    state: { para: komensalizm, ukryj: false }
  - title: Bez minusa
    text: 'W obu parach nie ma żadnego minusa. To oddziaływania **nieantagonistyczne**. Ramka na dole przeskakuje między grupami, gdy zmieniasz parę.'
    focus: grupy
    state: { para: komensalizm, ukryj: false }
  - title: Wszystkie sześć par
    text: 'Bilans jest zakryty. Wybierz parę przyciskiem u góry, powiedz na głos oba znaki, nazwę oddziaływania i grupę, a potem kliknij **Pokaż bilans**. Przełącznikiem pod sceną zakryjesz go znowu.'
    state: { para: konkurencja, ukryj: true }
parts:
  - id: organizm-a
    name: Pierwszy organizm
    text: Ten, który w każdej z par zyskuje (a w konkurencji – też traci).
  - id: organizm-b
    name: Drugi organizm
    text: Partner z pary. Pod nazwą krótko, co zyskuje lub traci.
  - id: znaki
    name: Bilans
    text: '**+** zysk, **–** strata, **0** ani zysk, ani strata.'
  - id: przeplyw
    name: Co przechodzi
    text: W mutualizmie strzałki biegną w obie strony – każdy coś daje i coś dostaje. W komensalizmie korzyść płynie tylko do jednej strony.
  - id: grupy
    name: Zasada znaku minus
    text: Jest choć jeden minus – oddziaływanie antagonistyczne. Nie ma żadnego – nieantagonistyczne.
  - id: wykres
    name: Wilki i jelenie w czasie
    text: Pojawia się przy parze wilk i jeleń – uproszczony model liczebności drapieżnika i ofiary.
controls:
  - id: para
    label: Para
    type: choice
    value: mutualizm
    options:
      - { value: roslinozernosc, label: gąsienica i kapusta }
      - { value: drapieznictwo, label: wilk i jeleń }
      - { value: pasozytnictwo, label: kleszcz i pies }
      - { value: konkurencja, label: lis i myszołów }
      - { value: mutualizm, label: pszczoła i kwiat jabłoni }
      - { value: komensalizm, label: remora i rekin }
  - { id: ukryj, label: Zakryj bilans, type: toggle, value: false }
```

Przyroda to nie tylko walka. W **oddziaływaniach nieantagonistycznych** żadna ze stron nie ponosi straty – w zapisie nie ma żadnego minusa! Wyróżniamy tu dwie główne relacje:

1. **Mutualizm (`+/+`)** – obopólna współpraca, w której zyskują oba organizmy.
   - **Pszczoła i kwiat**: owad zbiera słodki nektar i bogaty w białko pyłek, a przy okazji przenosi ziarna pyłku z kwiatu na kwiat, umożliwiając roślinie zapylenie i wydanie nasion.
   - **Mikoryza** (współżycie grzybów z korzeniami roślin, np. borowika z dębem albo koźlarza z brzozą): rozległa sieć cienkich strzępek grzyba chłonie z gleby wodę i sole mineralne znacznie sprawniej niż same korzenie drzewa, a drzewo w zamian przekazuje grzybowi cukry wytworzone w fotosyntezie.
   - Czasem współpraca jest luźna i organizmy potrafią przeżyć osobno (taki wariant mutualizmu nazywa się **protokooperacją**, np. ptak bąkojad wyjadający kleszcze ze skóry bawołu). Kiedy indziej zależność jest tak ścisła, że bez partnera nie da się żyć (tzw. **symbioza** lub mutualizm ścisły – np. grzyb i glon tworzące razem porost).
2. **Komensalizm (`+/0`)** – jedna strona korzysta (`+`), a drugiej nie przynosi to ani szkody, ani pożytku (`0`).
   - **Remora (podnawka) i rekin**: niewielka ryba remora ma na głowie przyssawkę, którą przyczepia się do skóry rekina. Zyskuje darmowy transport bez wysiłku, ochronę przed wrogami i resztki z posiłków rekina. Dla wielkiego drapieżnika obecność lekkiego pasażera nie ma większego znaczenia.
   - **Szakal podążający za lwem**: zjada resztki pozostawione przez stado lwów.
   - **Storczyki rosnące na pniach drzew w lesie tropikalnym** (tzw. epifity): używają wysokiej gałęzi wyłącznie jako „półki” bliżej światła, nie wrastając w głąb drzewa i nie zabierając mu wody – w przeciwieństwie do pasożytniczej jemioły.

```callout
kind: ciekawostka
title: 'Podziemny „internet” w lesie'
text: 'Ponad 80% gatunków roślin lądowych tworzy mikoryzę z grzybami. W naturalnym lesie strzępki grzybów splatają ze sobą korzenie dziesiątek drzew – pod jednym krokiem w ściółce leśnej mogą ciągnąć się całe kilometry mikroskopijnych nici grzybni dostarczających drzewom wodę i minerały!'
```

## Bilans wszystkich sześciu relacji

Wszystkie poznane oddziaływania mieszczą się w jednej przejrzystej tabeli.

| Oddziaływanie | Grupa | Bilans | Co się dzieje | Przykłady |
|---|---|---|---|---|
| Roślinożerność | antagonistyczne | +/– | zwierzę zjada roślinę lub jej części | sarna i pędy drzewa, gąsienica i liść |
| Drapieżnictwo | antagonistyczne | +/– | drapieżnik poluje i zabija ofiarę | wilk i jeleń, biedronka i mszyca |
| Pasożytnictwo | antagonistyczne | +/– | pasożyt czerpie korzyści kosztem żywego żywiciela | kleszcz i pies, tasiemiec i człowiek, jemioła i topola |
| Konkurencja | antagonistyczne | –/– | rywalizacja o ograniczone zasoby | dąb i buk o światło, jelenie o partnerki |
| Mutualizm | nieantagonistyczne | +/+ | oba organizmy odnoszą korzyść | pszczoła i kwiat, mikoryza drzewa i grzyba |
| Komensalizm | nieantagonistyczne | +/0 | jeden korzysta, drugiemu to obojętne | remora i rekin, hiena dojadająca resztki po lwie |

```callout
kind: zapamietaj
title: 'Zasada znaku minus'
text: 'Jeśli w bilansie relacji pojawia się **choć jeden minus** (`+/–` lub `–/–`), to oddziaływanie jest **antagonistyczne**. Jeśli nie ma żadnego minusa (`+/+` lub `+/0`), relacja jest **nieantagonistyczna**.'
```

## Ćwiczenia: tropimy sąsiedzkie relacje

```match
title: 'Połącz parę organizmów z rodzajem oddziaływania'
pairs:
  - { left: 'pszczoła zapylająca kwiat jabłoni', right: 'mutualizm (+/+)' }
  - { left: 'remora płynąca przyczepiona do rekina', right: 'komensalizm (+/0)' }
  - { left: 'kleszcz pijący krew sarny', right: 'pasożytnictwo (+/–)' }
  - { left: 'wilk polujący na jelenia', right: 'drapieżnictwo (+/–)' }
  - { left: 'dwa dęby walczące koroną o słońce', right: 'konkurencja wewnątrzgatunkowa (–/–)' }
  - { left: 'gąsienica ogryzająca liście kapusty', right: 'roślinożerność (+/–)' }
```

```reveal
title: 'Zadanie detektywistyczne: cztery sceny na jednym dębie'
prompt: 'Wróć do starego dębu z początku lekcji. Rozpoznaj rodzaj oddziaływania i zapisz jego bilans (+/–, –/–, +/+ lub +/0) dla każdej pary: 1) borowik i korzenie dębu, 2) dzięcioł i korniki pod korą, 3) jemioła i gałąź dębu, 4) młody buk rosnący tuż obok dębu i sięgający do światła.'
hint: 'Zastanów się najpierw, czy w danej parze ktoś traci. Pamiętaj, że jemioła pobiera wodę i sole mineralne z drzewa, a borowik wymienia się z dębem surowcami.'
answer: '1) **Borowik i dąb** – **mutualizm (+/+)**: to mikoryza; grzyb dostarcza wodę i sole mineralne, a dąb daje cukry z fotosyntezy. 2) **Dzięcioł i korniki** – **drapieżnictwo (+/–)**: ptak poluje na owady i je zjada. 3) **Jemioła i dąb** – **pasożytnictwo (+/–)** (dokładniej półpasożytnictwo): jemioła pobiera wodę i minerały kosztem drzewa. 4) **Młody buk i dąb** – **konkurencja międzygatunkowa (–/–)**: oba drzewa rywalizują o ten sam ograniczony zasób, czyli światło i wodę.'
```

```reveal
title: 'Minidoświadczenie w terenie: 10 minut w parku'
prompt: 'Podczas spaceru do szkoły lub po parku spróbuj znaleźć co najmniej trzy przykłady oddziaływań ekologicznych bez zrywania roślin i płoszenia zwierząt. Na co warto zwrócić uwagę?'
hint: 'Popatrz na liście krzewów (czy mają wygryzione dziurki?), na kwiaty w słoneczny dzień, na kule na gałęziach topól i lip oraz na miejsca, gdzie trawa rośnie gęsto pod dużym drzewem.'
answer: 'W najbliższej okolicy łatwo zaobserwować: **roślinożerność** (wygryzione brzegi liści przez chrząszcze lub ślimaki), **mutualizm** (pszczoły i trzmiele odwiedzające kwiaty koniczyny lub mniszka), **pasożytnictwo** (jemioła na gałęziach lip, topól i brzóz) oraz **konkurencję** (gęste siewki klonów lub trawa rywalizująca o światło pod koroną dużego drzewa).'
```

## Sprawdź się

```quiz
title: 'Sprawdź, czy dobrze znasz sąsiadów w ekosystemie'
questions:
  - question: 'Wszystkie sosny zwyczajne rosnące obecnie w jednym borze to:'
    options:
      - { text: 'populacja', correct: true }
      - { text: 'biocenoza', feedback: 'Biocenoza obejmuje wszystkie różne gatunki w lesie, a nie tylko sosny.' }
      - { text: 'ekosystem', feedback: 'Ekosystem to wszystkie organizmy razem z nieożywionym biotopem.' }
      - { text: 'biotop', feedback: 'Biotop to wyłącznie nieożywiona część środowiska (gleba, woda, powietrze).' }
    explanation: 'Populacja to zbiór osobników jednego gatunku żyjących w tym samym czasie na jednym obszarze.'
  - question: 'Dlaczego konkurencję zapisujemy jako **–/–**, a nie **+/–**?'
    options:
      - { text: 'Ponieważ obie strony tracą energię i mają mniejszy dostęp do zasobów niż wtedy, gdy rywala nie ma.', correct: true }
      - { text: 'Ponieważ oba gatunki zawsze giną podczas walki.', feedback: 'Zwykle żaden nie ginie natychmiast, ale nawet silniejszy ponosi koszty rywalizacji.' }
      - { text: 'Ponieważ konkurencja jest oddziaływaniem nieantagonistycznym.', feedback: 'Obecność minusów oznacza właśnie oddziaływanie antagonistyczne.' }
    explanation: 'W konkurencji tracą wszyscy uczestnicy – muszą wydatkować energię na zdobycie tego samego ograniczonego zasobu.'
  - question: 'Tropikalny storczyk rośnie wysoko na gałęzi drzewa, żeby mieć więcej światła, ale nie wrasta w jego tkanki i nie zabiera mu wody. Jakie to oddziaływanie?'
    options:
      - { text: 'komensalizm (+/0)', correct: true }
      - { text: 'pasożytnictwo (+/–)', feedback: 'Pasożyt (jak jemioła) pobiera z drzewa wodę lub pokarm. Storczyk używa gałęzi tylko jak podpory.' }
      - { text: 'mutualizm (+/+)', feedback: 'Drzewo nie odnosi z obecności storczyka żadnej wyraźnej korzyści.' }
      - { text: 'konkurencja (–/–)', feedback: 'Storczyk nie odbiera wielkiemu drzewu potrzebnych zasobów.' }
    explanation: 'Storczyk zyskuje dostęp do światła (+), a drzewo nie ponosi szkody ani nie ma zysku (0) – to klasyczny komensalizm.'
  - question: 'Które z poniższych par ilustrują **oddziaływania nieantagonistyczne**? Zaznacz wszystkie poprawne odpowiedzi.'
    multiple: true
    options:
      - { text: 'borowik i korzenie dębu (mikoryza)', correct: true }
      - { text: 'remora i rekin', correct: true }
      - { text: 'wilk i jeleń', feedback: 'Drapieżnictwo (+/–) to oddziaływanie antagonistyczne.' }
      - { text: 'pszczoła i kwiat jabłoni', correct: true }
      - { text: 'jemioła i topola', feedback: 'Jemioła to półpasożyt (+/–) – pobiera wodę i sole mineralne kosztem drzewa.' }
    explanation: 'Oddziaływania nieantagonistyczne to mutualizm (+/+, np. mikoryza, pszczoła i kwiat) oraz komensalizm (+/0, np. remora i rekin).'
  - question: 'Czym w praktyce różni się **ekosystem** od **biocenozy**?'
    options:
      - { text: 'Ekosystem obejmuje biocenozę razem z nieożywionym biotopem (glebą, wodą, powietrzem, światłem).', correct: true }
      - { text: 'Biocenoza jest większa od ekosystemu.', feedback: 'Jest odwrotnie – biocenoza jest żywą częścią ekosystemu.' }
      - { text: 'Biocenoza dotyczy tylko roślin, a ekosystem także zwierząt.', feedback: 'Biocenoza obejmuje wszystkie organizmy żywe: rośliny, zwierzęta, grzyby i bakterie.' }
    explanation: 'Biocenoza to sami mieszkańcy, a ekosystem to mieszkańcy (biocenoza) plus ich nieożywione otoczenie (biotop).'
```

## Podsumowanie

- Poziomy organizacji w ekologii układają się w drabinę: **osobnik → populacja → biocenoza → ekosystem** (gdzie **ekosystem = biocenoza + biotop**).
- **Gatunek** obejmuje wszystkie zdolne do krzyżowania osobniki na Ziemi, natomiast **populacja** to osobniki jednego gatunku żyjące razem na tym samym terenie i w tym samym czasie.
- **Oddziaływania antagonistyczne** przynoszą stratę przynajmniej jednej stronie: **roślinożerność (+/–)**, **drapieżnictwo (+/–)**, **pasożytnictwo (+/–)** oraz **konkurencja (–/–)** (wewnątrz- i międzygatunkowa).
- **Oddziaływania nieantagonistyczne** nikomu nie szkodzą: **mutualizm (+/+)** daje korzyści obu stronom (np. pszczoła i kwiat, mikoryza), a **komensalizm (+/0)** pomaga jednej stronie bez szkody dla drugiej (np. remora i rekin).
- Drapieżnik zwykle szybko zabija ofiarę, natomiast pasożyt stara się nie zabijać żywiciela od razu, aby nie stracić źródła pokarmu i schronienia.
