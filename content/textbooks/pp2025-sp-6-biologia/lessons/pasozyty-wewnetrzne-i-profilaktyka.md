---
title: "Pasożyty bez tajemnic: tasiemiec, owsik i glista ludzka"
requirements: ["II.6.2.c", "II.6.2.d", "II.6.3.c"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest pasożytnictwo i dlaczego wnętrze jelita to bardzo wymagające środowisko życia,'
  - 'opiszesz przystosowania tasiemca nieuzbrojonego, owsika i glisty ludzkiej do pasożytniczego trybu życia,'
  - 'wskażesz drogi zakażenia każdym z tych trzech pasożytów,'
  - 'zastosujesz proste i skuteczne zasady profilaktyki chroniące przed zakażeniami pasożytniczymi.'
keywords: [pasożyt wewnętrzny, żywiciel, tasiemiec nieuzbrojony, wągier, owsik ludzki, glista ludzka, płazińce, nicienie, oskórek, przyssawki, profilaktyka]
---

## Życie w najbardziej ekstremalnym miejscu na Ziemi

Wyobraź sobie środowisko pozbawione światła i tlenu, pełne silnych kwasów oraz enzymów zdolnych strawić kawałek mięsa w kilka godzin, w dodatku o ścianach, które nieustannie falują i wypychają wszystko na zewnątrz. Brzmi jak nieprzyjazna planeta z filmu science fiction? A to opis ludzkiego przewodu pokarmowego!

Mimo tak trudnych warunków istnieje grupa zwierząt, które przystosowały się do życia właśnie w cudzym organizmie – **pasożyty wewnętrzne**. Ludzie często czują przed nimi lęk albo wstyd, ale w biologii nie ma tu żadnej magii ani powodu do paniki. Gdy rozumiesz, jak te zwierzęta działają i jakimi drogami wnikają do organizmu, możesz się przed nimi chronić kilkoma prostymi, codziennymi nawykami.

## Kim jest pasożyt i jakich „supermocy” potrzebuje?

**Pasożyt** to organizm, który żyje na powierzchni ciała (**pasożyt zewnętrzny**, np. komar, kleszcz, wesz) albo w jego wnętrzu (**pasożyt wewnętrzny**, np. tasiemiec, owsik, glista) i czerpie pokarm kosztem innego organizmu – swojego **żywiciela**. Pasożyt szkodzi żywicielowi, osłabiając go, ale zwykle nie zabija go od razu, bo straciłby swój dom i źródło jedzenia.

Aby przetrwać wewnątrz jelita, pasożyty wykształciły w toku ewolucji cztery zadziwiające przystosowania:

- **Ochronna powłoka ciała (oskórek lub nabłonek).** Jest odporna na działanie kwasu żołądkowego i enzymów trawiennych – dzięki niej żywiciel nie trawi pasożyta.
- **Narządy czepne lub ciągły ruch.** Chronią przed usunięciem z jelita razem z przesuwającą się treścią pokarmową.
- **Oddychanie beztlenowe.** W jelicie niemal nie ma tlenu, więc pasożyty uwalniają energię z pokarmu bez jego udziału.
- **Ogromna płodność.** Tylko maleńki ułamek jaj zdoła trafić do kolejnego żywiciela, dlatego pasożyty produkują tysiące, a nawet miliony jaj!

```callout
kind: definicja
title: 'Żywiciel pośredni i żywiciel ostateczny'
text: 'Niektóre pasożyty (jak tasiemiec) potrzebują do zamknięcia cyklu życiowego dwóch różnych gatunków zwierząt. **Żywiciel ostateczny** to ten, w którym żyje dorosły pasożyt i rozmnaża się płciowo (dla tasiemca nieuzbrojonego – człowiek). **Żywiciel pośredni** to ten, w którym rozwijają się larwy pasożyta (dla tasiemca nieuzbrojonego – bydło, np. krowa).'
```

## Trzech nieproszonych gości pod lupą

Poznajmy trzy bezkręgowce pasożytujące w przewodzie pokarmowym człowieka: jednego **płazińca** (tasiemca nieuzbrojonego) oraz dwa **nicienie** (owsika i glistę ludzką).

```scene
model: biologia/cykl-pasozyta
title: 'Cykle życiowe trzech pasożytów'
caption: 'Schemat: strzałki pokazują drogę jaj i larw, różowe znaczki to stadia pasożyta (ogromnie powiększone). Naciśnij „Odtwórz cykl”, żeby zobaczyć cały obieg.'
height: 470
start: steps
params: { bariery: false }
controls:
  - id: pasozyt
    label: Pasożyt
    type: choice
    value: tasiemiec
    options:
      - { value: tasiemiec, label: tasiemiec }
      - { value: owsik, label: owsik }
      - { value: glista, label: glista }
steps:
  - title: 'Tasiemiec: dorosły w jelicie'
    text: 'Dorosły **tasiemiec nieuzbrojony** żyje w jelicie cienkim człowieka. Człowiek jest jego **żywicielem ostatecznym**.'
    state: { pasozyt: tasiemiec }
    focus: jelito
  - title: 'Człony z jajami'
    text: 'Dojrzałe **człony** pełne jaj odrywają się od końca ciała tasiemca i wydostają się z kałem na zewnątrz.'
    state: { pasozyt: tasiemiec }
    focus: jaja
  - title: 'Krowa – żywiciel pośredni'
    text: 'Krowa zjada trawę zanieczyszczoną jajami. W jej mięśniach rozwijają się pęcherzykowate larwy – **wągry**. Krowa jest **żywicielem pośrednim**.'
    state: { pasozyt: tasiemiec }
    focus: zywiciel-posredni
  - title: 'Cykl się zamyka'
    text: 'Człowiek zakaża się, jedząc **surową lub niedogotowaną wołowinę** z żywymi wągrami. Naciśnij „Odtwórz cykl”, żeby zobaczyć cały obieg.'
    state: { pasozyt: tasiemiec }
  - title: 'Owsik: bez żywiciela pośredniego'
    text: 'Owsik żyje w jelicie grubym. Nocą samica składa jaja na skórze, a jaja wracają do ust przez **ręce** albo przez **pościel i ręczniki** – często do tej samej osoby (**samozakażenie**).'
    state: { pasozyt: owsik }
  - title: 'Glista: jaja z gleby'
    text: 'Jaja glisty dojrzewają w **glebie** i trafiają do ust z niemytymi warzywami, brudną wodą albo rękami. Larwy wędrują z krwią do **płuc**, a po odkrztuszeniu i połknięciu dorastają w jelicie.'
    state: { pasozyt: glista }
parts:
  - id: jelito
    name: Żywiciel ostateczny
    text: 'Człowiek – w jego jelicie żyje dorosły pasożyt i składa jaja.'
  - id: jaja
    name: Jaja opuszczają organizm
    text: 'Pasożyty produkują ogromne ilości jaj – tylko maleńka część trafi do kolejnego żywiciela.'
  - id: srodowisko
    name: Jaja w otoczeniu
    text: 'Trawa pastwiska (tasiemiec), pościel i ręczniki (owsik), gleba (glista) – tu jaja czekają na kolejnego żywiciela.'
  - id: zywiciel-posredni
    name: Żywiciel pośredni
    text: 'Tylko u tasiemca: krowa, w której mięśniach rozwijają się larwy – wągry.'
  - id: droga
    name: Droga do ust
    text: 'Surowe mięso z wągrami, brudne ręce, niemyte warzywa, zanieczyszczona woda – tędy pasożyt wraca do człowieka.'
  - id: wedrowka
    name: Wędrówka larw glisty
    text: 'Larwy glisty płyną z krwią do płuc (może pojawić się kaszel), a po odkrztuszeniu i połknięciu wracają do jelita.'
```

### 1. Tasiemiec nieuzbrojony – mistrz oszczędności

Tasiemiec nieuzbrojony (*Taenia saginata*) należy do **płazińców** – jego ciało jest silnie spłaszczone i wygląda jak długa, biała wstążka złożona z maleńkiej główki, szyjki oraz setek płaskich **członów**. Dorosły osobnik żyje w jelicie cienkim człowieka i może dorastać nawet do kilku metrów długości!

- **Przystosowania:**
  - Na główce ma **cztery mocne przyssawki**, którymi przyczepia się do ściany jelita (nazywa się *nieuzbrojony*, ponieważ w przeciwieństwie do tasiemca uzbrojonego nie ma na główce wieńca haczyków).
  - **Całkowity brak układu pokarmowego!** Po co miałby trawić, skoro kąpie się w jelicie cienkim pełnym gotowych, strawionych przez człowieka składników odżywczych? Wchłania je **całą powierzchnią ciała**!
  - Jest **obojnakiem** (każdy dojrzały człon ma zarówno męskie, jak i żeńskie narządy rozrodcze) – nie musi więc szukać partnera, by wytwarzać miliony jaj. Dojrzałe człony wypełnione jajami odrywają się na końcu ciała i wydostają z kałem na zewnątrz.
- **Jak dochodzi do zakażenia?**
  Gdy krowa zje trawę zanieczyszczoną jajami tasiemca, w jej mięśniach rozwijają się pęcherzykowate larwy zwane **wągrami**. Człowiek zakaża się, jedząc **surowe lub niedogotowane mięso wołowe** pochodzące z nieprzebadanego źródła (np. surowego tatara albo niedosmażonego burgera), w którym znajdują się żywe wągry.

### 2. Owsik ludzki – mały, ruchliwy sąsiad z podwórka i szkoły

Owsik ludzki (*Enterobius vermicularis*) to malutki, biały, nitkowaty **nicień** (ma ok. 1 cm długości i obły, cylindryczny przekrój ciała). Żyje w jelicie grubym człowieka i jest jednym z najczęstszych pasożytów na świecie – szczególnie u dzieci w wieku przedszkolnym i szkolnym.

- **Przystosowania:**
  - Ciało pokryte grubym **oskórkiem** chroniącym przed enzymami trawiennymi.
  - **Prosty cykl życiowy bez żywiciela pośredniego.** Samica w nocy wypełza w okolice odbytu i składa na skórze tysiące mikroskopijnych, lepkich jaj, które już po kilku godzinach stają się zdolne do zakażenia.
  - Jaja są niezwykle lekkie – mogą unosić się z kurzem, osiadać na pościeli, bieliźnie, ręcznikach, zabawkach i klamkach.
- **Jak dochodzi do zakażenia?**
  Bardzo łatwo: przez **brudne ręce**, wspólne ręczniki, przedmioty codziennego użytku oraz **samozakażenie**. Składanie jaj przez samicę wywołuje silny świąd w nocy; osoba śpiąca odruchowo się drapie, jaja dostają się pod paznokcie, a potem na pościel lub z powrotem do ust.

### 3. Glista ludzka – wędrowny nicień z nieumytych warzyw

Glista ludzka (*Ascaris lumbricoides*) to również **nicień**, ale znacznie większy od owsika – dorasta do **15–35 cm** długości! Ma grube, obłe, zaostrzone na obu końcach ciało barwy żółtaworóżowej (czasem przypomina gładką, bladą dżdżownicę, ale **nie ma pierścieni**!).

- **Przystosowania:**
  - Gruby, sprężysty **oskórek** chroni przed strawieniem w jelicie cienkim.
  - W przeciwieństwie do tasiemca glista ma **drożny układ pokarmowy** (z otworem gębowym i odbytowym), którym pobiera treść pokarmową z jelita.
  - **Niezwykła płodność i odporność jaj.** Jedna samica składa nawet **200 tysięcy jaj dziennie**! Jaja otoczone są grubą osłonką, dzięki której potrafią przetrwać w wilgotnej glebie nawet kilka lat.
- **Jak dochodzi do zakażenia?**
  Glista również nie potrzebuje żywiciela pośredniego. Do zakażenia dochodzi przez połknięcie jaj obecnych na **niemytych warzywach i owocach** (zwłaszcza gdy pola nawożono nieoczyszczonymi odchodami), w **zanieczyszczonej wodzie** albo przeniesionych do ust **brudnymi rękami** po zabawie w ziemi lub piaskownicy. W organizmie człowieka młode larwy odbywają krótką wędrówkę przez krew i płuca (co może wywoływać kaszel), po czym po odkrztuszeniu i połknięciu wracają do jelita cienkiego, gdzie dorastają.

## Porównanie trzech pasożytów w jednej tabeli

| cecha | tasiemiec nieuzbrojony | owsik ludzki | glista ludzka |
|---|---|---|---|
| grupa zwierząt | płaziniec (ciało płaskie, z członów) | nicień (ciało obłe, małe – ok. 1 cm) | nicień (ciało obłe, duże – 15–35 cm) |
| kluczowe przystosowania | 4 przyssawki, **brak układu pokarmowego**, obojnactwo, powłoka ochronna | gruby oskórek, nocne składanie lepkich jaj, prosty cykl bez żywiciela pośredniego | gruby oskórek, drożny układ pokarmowy, niezwykle odporne jaja (ok. 200 tys./dobę) |
| żywiciel pośredni | **tak** – bydło (wągry w mięśniach) | brak (tylko człowiek) | brak (tylko człowiek) |
| główna droga zakażenia | surowe lub niedogotowane, nieprzebadane mięso wołowe | brudne ręce, przedmioty, pościel, samozakażenie | niemyte owoce i warzywa, zanieczyszczona woda, brudne ręce po kontakcie z ziemią |
| najważniejsza profilaktyka | jedzenie przebadanego i dokładnie ugotowanego/upieczonego mięsa | mycie rąk, krótkie paznokcie, pranie bielizny i pościeli w wysokiej temp. | dokładne mycie warzyw i owoców, picie czystej wody, mycie rąk po pracy w ziemi |

## Spokojna i skuteczna profilaktyka – pięć złotych zasad

Dobra wiadomość jest taka: przed wszystkimi trzema pasożytami chronią te same, proste nawyki higieniczne. Żaden z nich nie potrafi „przeskoczyć” przez czystą wodę z mydłem ani wysoką temperaturę gotowania!

```scene
model: biologia/cykl-pasozyta
title: 'Gdzie profilaktyka przerywa cykl'
caption: 'Włącz nawyk przyciskiem na dole – limonkowa blokada stanie w tym miejscu cyklu, w którym ten nawyk działa. Cykl jest przerwany dopiero wtedy, gdy zablokowane są wszystkie drogi.'
height: 470
start: steps
params: { bariery: true }
controls:
  - id: pasozyt
    label: Pasożyt
    type: choice
    value: tasiemiec
    options:
      - { value: tasiemiec, label: tasiemiec }
      - { value: owsik, label: owsik }
      - { value: glista, label: glista }
steps:
  - title: 'Tasiemiec: dobre gotowanie'
    text: 'Dokładne gotowanie, pieczenie i smażenie **zabija wągry** w mięsie. Wągier nie dociera do jelita – cykl jest przerwany.'
    state: { pasozyt: tasiemiec, ochrona: [gotowanie], koniec: true }
  - title: 'Tasiemiec: mięso przebadane'
    text: 'Kontrola weterynaryjna przerywa cykl jeszcze wcześniej: mięso z wągrami nie trafia do sprzedaży. Dlatego kupujemy mięso ze sprawdzonych źródeł.'
    state: { pasozyt: tasiemiec, ochrona: [kontrola], koniec: true }
  - title: 'Owsik: same czyste ręce to za mało'
    text: 'Mycie rąk i krótkie paznokcie zamykają jedną drogę. Lekkie jaja osiadają jednak także na pościeli i ręcznikach – i tamtędy cykl wciąż biegnie.'
    state: { pasozyt: owsik, ochrona: [mycie-rak], koniec: true }
  - title: 'Owsik: ręce i pościel'
    text: 'Dopiero razem z praniem pościeli i ręczników w wysokiej temperaturze jaja przestają trafiać do ust. Przy leczeniu owsicy leki przyjmuje **cała rodzina**.'
    state: { pasozyt: owsik, ochrona: [mycie-rak, pranie], koniec: true }
  - title: 'Glista: trzy drogi do ust'
    text: 'Bez ochrony jaja z gleby mają trzy drogi do ust: niemyte warzywa i owoce, zanieczyszczoną wodę i brudne ręce.'
    state: { pasozyt: glista, ochrona: [], koniec: true }
  - title: 'Glista: trzy nawyki'
    text: 'Mycie warzyw i owoców, picie czystej wody i mycie rąk po kontakcie z ziemią zamykają wszystkie trzy drogi.'
    state: { pasozyt: glista, ochrona: [warzywa, woda, rece-ziemia], koniec: true }
  - title: 'Twoja kolej'
    text: 'Wybierz pasożyta, włączaj i wyłączaj nawyki przyciskami na dole sceny i za każdym razem sprawdź, czy cykl się zamyka.'
    state: { pasozyt: tasiemiec, ochrona: [] }
parts:
  - id: ochrona
    name: Nawyki ochronne
    text: 'Przyciski z lekcji: każdy nawyk zatrzymuje jaja albo larwy w jednym miejscu cyklu.'
  - id: droga
    name: Droga do ust
    text: 'Tu działa większość nawyków: gotowanie mięsa, mycie rąk, mycie warzyw, czysta woda.'
  - id: jelito
    name: Żywiciel ostateczny
    text: 'Gdy jaja lub wągry tu nie docierają, nie powstaje nowy dorosły pasożyt.'
```

```steps
title: 'Pięć codziennych nawyków, które zatrzymują pasożyty'
steps:
  - icon: 🧼
    title: 'Myj ręce wodą z mydłem'
    text: 'Zawsze po wyjściu z toalety, po powrocie z dworu, po kontakcie ze zwierzętami lub ziemią i przed każdym posiłkiem. Trzymaj paznokcie krótko obcięte.'
  - icon: 🍓
    title: 'Dokładnie myj warzywa i owoce'
    text: 'Płucz je pod strumieniem bieżącej, czystej wody – szczególnie te rosnące nisko przy ziemi, jak truskawki, sałata, marchew czy zioła.'
  - icon: 🍳
    title: 'Jedz mięso przebadane i dobrze przyrządzone'
    text: 'Kupuj mięso ze sprawdzonych źródeł z kontrolą weterynaryjną. Dokładne gotowanie, pieczenie i smażenie zabija wągry tasiemca.'
  - icon: 💧
    title: 'Pij wyłącznie bezpieczną wodę'
    text: 'Unikaj picia nieprzegotowanej wody ze strumieni, jezior lub studni o niepewnym stanie sanitarnym.'
  - icon: 🛏️
    title: 'Dbaj o czystość bielizny i nie bój się lekarza'
    text: 'Regularnie pierz pościel i ręczniki w wysokiej temperaturze. Jeśli pojawi się podejrzenie zakażenia (np. uporczywy świąd w nocy lub bóle brzucha), powiedz o tym rodzicom i zgłoś się do lekarza.'
done: 'Zasady opanowane!'
```

```callout
kind: wskazowka
title: 'Zakażenie pasożytem to zwykła sprawa medyczna – zero wstydu!'
text: 'Choroby pasożytnicze (zwłaszcza owsica) mogą przydarzyć się każdemu – nawet osobie bardzo dbającej o higienę, bo jajami owsika łatwo zakazić się w szkole czy na obozie. Współczesna medycyna leczy je szybko i skutecznie tabletkami na receptę. W przypadku owsicy leki przyjmuje równocześnie cała rodzina, żeby przerwać krążenie jaj w domu.'
```

## Poćwicz rozpoznawanie i profilaktykę

```match
title: 'Połącz opis z właściwym pasożytem'
pairs:
  - { left: 'nie ma układu pokarmowego, wchłania pokarm całą powierzchnią ciała', right: 'tasiemiec nieuzbrojony' }
  - { left: 'zakażenie przez zjedzenie surowej, nieprzebadanej wołowiny z wągrami', right: 'tasiemiec nieuzbrojony' }
  - { left: 'drobny (ok. 1 cm) nicień wywołujący nocny świąd i łatwe samozakażenie', right: 'owsik ludzki' }
  - { left: 'duży (15–35 cm) nicień, którego jaja trafiają do nas z niemytych warzyw i ziemi', right: 'glista ludzka' }
```

```reveal
title: 'Analiza przypadku 1 – truskawki prosto z grządki'
prompt: 'Podczas wizyty w ogródku ktoś zrywa truskawki prosto z ziemi i zjada je bez mycia, mówiąc: „Są z własnego ogrodu, bez chemii, więc na pewno są czyste!”. Jakie zagrożenie pasożytnicze się z tym wiąże i co należy zrobić przed jedzeniem?'
hint: 'Który pasożyt wytwarza bardzo odporne jaja potrafiące przetrwać w glebie wiele miesięcy?'
answer: 'Na niemytych owocach rosnących przy ziemi (truskawkach, poziomkach) mogą znajdować się mikroskopijne jaja **glisty ludzkiej** (a także innych pasożytów przenoszonych ze zwierzęcych odchodów). Nawet owoce z własnego ogrodu trzeba zawsze dokładnie umyć pod bieżącą wodą!'
```

```reveal
title: 'Analiza przypadku 2 – dlaczego tasiemiec nie potrzebuje żołądka?'
prompt: 'Tasiemiec nieuzbrojony nie ma ani otworu gębowego, ani żołądka, ani jelita. Wyjaśnij w dwóch zdaniach, dlaczego brak układu pokarmowego nie jest dla niego wadą, lecz świetnym przystosowaniem.'
hint: 'Pomyśl, w jakiej postaci znajduje się pokarm w jelicie cienkim człowieka.'
answer: 'W jelicie cienkim człowieka pokarm jest już całkowicie strawiony na proste, rozpuszczalne składniki odżywcze. Tasiemiec wchłania je bezpośrednio całą powierzchnią płaskiego ciała, więc nie musi zużywać energii na budowę i utrzymanie własnego układu pokarmowego.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o pasożyty wewnętrzne i profilaktykę'
questions:
  - question: 'Która cecha jest charakterystyczna **wyłącznie** dla tasiemca nieuzbrojonego spośród trzech poznanych dziś pasożytów?'
    options:
      - text: 'Całkowity brak układu pokarmowego oraz ciało zbudowane z główki z przyssawkami i płaskich członów.'
        correct: true
      - text: 'Obecność ochronnej powłoki ciała chroniącej przed enzymami trawiennymi.'
        feedback: 'Ochronną powłokę mają wszystkie trzy pasożyty – inaczej zostałyby strawione.'
      - text: 'Wytwarzanie bardzo dużej liczby jaj.'
        feedback: 'Ogromna płodność jest wspólnym przystosowaniem tasiemca, owsika i glisty ludzkiej.'
      - text: 'Oddychanie beztlenowe.'
        feedback: 'Wszystkie trzy pasożyty żyją w środowisku jelita ubogim w tlen.'
  - question: 'W jaki sposób człowiek najczęściej zakaża się **tasiemcem nieuzbrojonym**?'
    options:
      - text: 'Jedząc surowe lub niedogotowane, nieprzebadane mięso wołowe zawierające wągry.'
        correct: true
      - text: 'Pijąc nieprzegotowane mleko prosto od krowy.'
        feedback: 'Wągry tasiemca nieuzbrojonego rozwijają się w mięśniach bydła, nie w mleku.'
      - text: 'Dotykając klamki w szkole i nie myjąc rąk.'
        feedback: 'To typowa droga przenoszenia owsika, nie tasiemca nieuzbrojonego.'
      - text: 'Zjadając niemyte jabłko z sadu.'
        feedback: 'Niemyte owoce i warzywa to główna droga zakażenia glistą ludzką.'
  - question: 'Dlaczego przy leczeniu **owsicy** zaleca się jednoczesne podanie leków wszystkim domownikom oraz wypranie pościeli i ręczników w wysokiej temperaturze?'
    options:
      - text: 'Ponieważ drobne, lepkie jaja owsika bardzo łatwo przenoszą się na przedmiotach, kurzu i dłoniach, co sprzyja nawrotom i samozakażeniu.'
        correct: true
      - text: 'Ponieważ owsiki przenoszą się z mięsa przechowywanego w domowej lodówce.'
        feedback: 'Owsik nie ma żywiciela pośredniego i nie przenosi się przez mięso.'
      - text: 'Ponieważ owsiki są przenoszone przez komary wlatujące do sypialni.'
        feedback: 'Komary nie przenoszą owsików – owsica jest chorobą brudnych rąk.'
  - question: 'Które działanie **najskuteczniej** chroni przed zakażeniem **glistą ludzką**?'
    options:
      - text: 'Dokładne mycie warzyw i owoców pod bieżącą wodą, mycie rąk po kontakcie z ziemią i picie czystej wody.'
        correct: true
      - text: 'Unikanie jedzenia surowego mięsa wołowego.'
        feedback: 'To kluczowa ochrona przed tasiemcem nieuzbrojonym; jaja glisty ludzkiej trafiają do nas z ziemi, wody i niemytych warzyw.'
      - text: 'Stosowanie preparatów odstraszających kleszcze w lesie.'
        feedback: 'Kleszcze nie przenoszą glisty ludzkiej.'
  - question: 'Zaznacz **wszystkie** prawdziwe informacje o przystosowaniach pasożytów wewnętrznych do życia w jelicie człowieka.'
    multiple: true
    options:
      - text: 'Mają powłokę ciała odporną na działanie enzymów trawiennych.'
        correct: true
      - text: 'Wytwarzają ogromne ilości jaj, co zwiększa szansę trafienia do kolejnego żywiciela.'
        correct: true
      - text: 'Potrafią oddychać beztlenowo.'
        correct: true
      - text: 'Mają świetnie rozwinięte oczy i skrzydła do szukania pokarmu.'
        feedback: 'W ciemnym wnętrzu jelita oczy i narządy ruchu na duże odległości są zbędne i u pasożytów nie występują.'
```

## Podsumowanie

- **Pasożyty wewnętrzne** (tasiemiec nieuzbrojony, owsik i glista ludzka) żyją kosztem żywiciela i mają wspólne przystosowania: powłokę odporną na trawienie, oddychanie beztlenowe i ogromną płodność.
- **Tasiemiec nieuzbrojony** (płaziniec) ma cztery przyssawki, obojnacze człony i **nie ma układu pokarmowego**; zakażenie następuje po zjedzeniu surowej lub niedogotowanej, nieprzebadanej wołowiny z **wągrami**.
- **Owsik ludzki** (drobny nicień) łatwo przenosi się przez brudne ręce, pościel i przedmioty (często dochodzi do samozakażenia).
- **Glista ludzka** (duży nicień) ma gruby oskórek i składa setki tysięcy odpornych jaj dziennie; zakażamy się głównie przez **niemyte warzywa i owoce**, brudne ręce oraz zanieczyszczoną wodę.
- Skuteczna profilaktyka jest prosta: **mycie rąk, mycie warzyw i owoców, jedzenie przebadanego i dobrze ugotowanego mięsa, picie czystej wody oraz dbanie o higienę pościeli i bielizny**.
