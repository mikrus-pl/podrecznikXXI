---
title: "Wątroba – główne laboratorium organizmu: dieta, używki oraz profilaktyka stłuszczenia i WZW"
requirements: ["V.2.7", "V.2.3", "V.6.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz znaczenie żyły wrotnej oraz scharakteryzujesz najważniejsze funkcje metaboliczne, magazynowe i detoksykacyjne wątroby,
  - wytłumaczysz rolę żółci w emulgacji tłuszczów i uzasadnisz, dlaczego nie zawiera ona enzymów trawiennych,
  - opiszesz wpływ nadmiaru cukrów prostych (szczególnie fruktozy), alkoholu i nadużywania leków na funkcjonowanie komórek wątroby,
  - sformułujesz zasady profilaktyki stłuszczenia wątroby (MASLD/NAFLD) oraz wirusowego zapalenia wątroby typu A, B i C.
keywords: [wątroba, żyła wrotna, glikogen, cykl mocznikowy, żółć, detoksykacja, stłuszczenie wątroby, WZW]
---

## Dlaczego krew z jelit nie płynie prosto do serca?

Wyobraź sobie, że właśnie zjadasz solidny obiad i popijasz go słodkim napojem. Z jelita cienkiego do naczyń krwionośnych przenika prawdziwa lawina związków chemicznych: glukoza, fruktoza, aminokwasy, witaminy, ale czasem też śladowe toksyny z pożywienia, barwniki, leki lub alkohol. Gdyby ta krew popłynęła najkrótszą drogą do serca, a stamtąd prosto do mózgu, poziom cukru w krwiobiegu skakałby jak na kolejce górskiej, a nieprzefiltrowane toksyny błyskawicznie zagrażałyby neuronom.

Dlatego anatomia człowieka zawiera genialne zabezpieczenie. Cała krew żylna odpływająca z jelit, żołądka i śledziony zbiera się w jedno potężne naczynie – **żyłę wrotną** – i trafia najpierw do **wątroby** (największego gruczołu ciała, ważącego u dorosłego ok. $1{,}3\text{–}1{,}5\text{ kg}$). Ponieważ krew z żyły wrotnej jest już uboga w tlen, wątroba ma podwójne doprowadzenie krwi: **tętnica wątrobowa** dostarcza jej natlenowaną krew potrzebną do intensywnej pracy hepatocytów, a **żyła wrotna** przywozi świeżo wchłonięty ładunek z jelit. Dopiero po przejściu przez gęstą sieć drobnych naczyń między komórkami wątroby (**hepatocytami**) krew wraca **żyłami wątrobowymi** do żyły głównej dolnej i dalej do serca oraz dużego obiegu.

```scene
model: biologia/insulina-glukagon
title: Z jelita najpierw do wątroby
caption: 'Schemat bez skali: krew krąży w pętli jelito → wątroba → mięśnie → trzustka. Żółte romby to glukoza, sześciokąty – glikogen, fioletowe kropki – insulina, różowe – glukagon. Scena pokazuje tylko jedno z zadań wątroby: wyrównywanie stężenia glukozy. Krzywa jest modelem.'
height: 480
start: steps
params: { zdarzenie: posilek, od: 0, do: 0 }
steps:
  - title: Pierwsza stacja za jelitem
    text: 'Prześledź kierunek przepływu: krew, która zebrała składniki z **jelita**, płynie żyłą wrotną najpierw do **wątroby**. Dopiero potem trafia do reszty ciała.'
    focus: watroba
    state: { tryb: zdrowa, zdarzenie: posilek, od: 0, do: 0 }
  - title: Fala glukozy po posiłku
    text: 'Po posiłku z jelita napływa do krwi dużo glukozy. Stężenie rośnie ponad normę na czczo.'
    state: { zdarzenie: posilek, od: 0, do: 28 }
  - title: Wątroba wychwytuje nadmiar
    text: 'Trzustka wydziela **insulinę**. Pod jej wpływem wątroba łączy glukozę w **glikogen** (glikogeneza) – sześciokąty się zapełniają, a stężenie glukozy we krwi wraca do normy.'
    focus: watroba
    state: { zdarzenie: posilek, od: 28, do: 150 }
  - title: Noc bez jedzenia
    text: 'Między posiłkami glukozy ubywa. Teraz przeważa **glukagon**: wątroba rozkłada glikogen (glikogenoliza) i oddaje glukozę do krwi.'
    focus: watroba
    state: { zdarzenie: glod, od: 0, do: 240 }
  - title: Bufor
    text: 'Dzięki wątrobie stężenie glukozy we krwi waha się niewiele, choć jesz tylko kilka razy na dobę. Pozostałe „laboratoria” wątroby poznasz poniżej.'
    state: { zdarzenie: glod, od: 240, do: 240 }
parts:
  - id: jelito
    name: Jelito cienkie
    text: 'Po posiłku glukoza wchłania się tu do krwi. Krew z jelita płynie żyłą wrotną najpierw do wątroby.'
  - id: watroba
    name: Wątroba
    text: 'Magazyn glikogenu dla całego organizmu (ok. 80–100 g). Nadmiar glukozy łączy w glikogen, a między posiłkami rozkłada go i oddaje glukozę do krwi.'
  - id: miesnie
    name: Mięśnie
    text: 'Mają własny glikogen (ok. 300–400 g), ale zużywają go same – nie oddają z niego glukozy do krwi.'
  - id: trzustka
    name: Trzustka
    text: 'Mierzy stężenie glukozy we krwi i wydziela insulinę (gdy glukozy przybywa) albo glukagon (gdy jej ubywa).'
  - id: krew
    name: Krew
    text: 'Rozwozi glukozę (żółte romby) i hormony. Im więcej znaczków, tym większe stężenie.'
  - id: hormony
    name: Insulina i glukagon
    text: 'Insulina każe magazynować glukozę, glukagon – uwalniać ją z glikogenu wątroby.'
  - id: wykres
    name: Wykres glukozy
    text: 'Stężenie glukozy we krwi w ciągu 4 godzin. Pasmo to norma na czczo: 70–99 mg/dl. Krzywa jest modelem.' 
```

```text
   JELITO CIENKIE (wchlanianie po posilku: cukry, aminokwasy, leki, alkohol)
                                   |
                          [ zyla wrotna ]   (+ tlen z tetnicy watrobowej)
                                   v
   +-----------------------------------------------------------------------+
   |                  WATROBA - "CELNIK I LABORATORIUM"                    |
   |  1. Wyrownuje cukier (nadmiar -> glikogen; niedobor -> glukoza)       |
   |  2. Przerabia toksyczny amoniak (NH3) w mocznik                       |
   |  3. Rozklada alkohol, leki i toksyny (detoksykacja)                   |
   |  4. Produkuje zolc, bialka osocza i magazynuje witaminy + zelazo      |
   +-----------------------------------------------------------------------+
                                   |
                         [ zyly watrobowe ]
                                   v
   ZYLA GLOWNA DOLNA ---> SERCE ---> CALY ORGANIZM (stabilna, oczyszczona krew!)
```

## Pięć głównych laboratoriów wewnątrz wątroby

Hepatocyty prowadzą jednocześnie ponad pół tysiąca różnych procesów metabolicznych. Z punktu widzenia gospodarki materią i energią pięć zadań wątroby ma absolutnie kluczowe znaczenie:

1. **Stabilizator poziomu glukozy we krwi (glikemii).**
   Po obfitym posiłku (pod wpływem hormonu insuliny) wątroba wychwytuje nadmiar glukozy i łączy go w zapasowy **glikogen** (**glikogeneza**). Między posiłkami i w nocy (pod wpływem glukagonu) rozkłada glikogen i uwalnia glukozę z powrotem do krwi (**glikogenoliza**). Gdy zapas glikogenu się kończy, hepatocyty potrafią nawet zbudować nową glukozę z aminokwasów, mleczanu lub glicerolu (**glukoneogeneza**). Dzięki temu mózg otrzymuje stabilną dawkę paliwa przez całą dobę.
2. **Przemiany białek i cykl mocznikowy.**
   Nadmiar aminokwasów nie może być magazynowany w postaci białek zapasowych – wątroba odrywa od nich grupy aminowe, przez co powstaje silnie toksyczny dla układu nerwowego **amoniak** ($\text{NH}_3$). Wątroba natychmiast wiąże amoniak w **cyklu mocznikowym**, zamieniając go w znacznie mniej szkodliwy **mocznik**, który krew przenosi do nerek do wydalenia z moczem. Jednocześnie wątroba wytwarza większość **białek osocza krwi**, m.in. albuminy i białka niezbędne do **krzepnięcia krwi** (np. fibrynogen i protrombinę).
3. **Gospodarka tłuszczami i produkcja żółci.**
   Wątroba reguluje poziom cholesterolu, pakuje tłuszcze w lipoproteiny transportowane we krwi oraz stale produkuje **żółć** (ok. $0{,}5\text{–}1\text{ l}$ na dobę). Żółć gromadzi się i zagęszcza w pęcherzyku żółciowym, skąd trafia do dwunastnicy. Zawarte w niej **sole kwasów żółciowych** działają dokładnie jak płyn do mycia naczyń na tłustej patelni: rozbijają wielkie krople tłuszczu na miliony mikroskopijnych kuleczek (**emulgacja tłuszczów**). Dzięki temu enzymy trawiące tłuszcze (lipazy trzustkowe) zyskują tysiące razy większą powierzchnię do działania.
4. **Magazyn witamin i żelaza.**
   Wątroba przechowuje witaminy rozpuszczalne w tłuszczach (**A, D, E, K**), ogromny zapas witaminy **$\text{B}_{12}$** (wystarczający nawet na kilka lat!), a także **żelazo** (związane z białkiem ferrytyną) i miedź.
5. **Detoksykacja (odtruwanie) i wytwarzanie ciepła.**
   Enzymy hepatocytów (zwłaszcza w gładkiej siateczce śródplazmatycznej) przekształcają szkodliwe substancje – alkohol, leki, konserwanty, toksyny i zużyte hormony – w związki łatwiejsze do usunięcia przez nerki lub z żółcią. Tak intensywny metabolizm uwalnia też ogromną ilość ciepła: wątroba jest jednym z najważniejszych „pieców” utrzymujących stałą temperaturę ciała!

```callout
kind: uwaga
title: 'Najczęstsza pułapka: czy żółć trawi tłuszcze?'
text: '**Żółć NIE zawiera żadnych enzymów trawiennych!** Jej rola polega wyłącznie na fizykochemicznym rozbiciu dużych kropli tłuszczu na drobne kropelki (**emulgacji**) oraz zobojętnianiu kwaśnej treści z żołądka. Właściwe, chemiczne trawienie tłuszczów (rozrywanie wiązań estrowych) przeprowadzają dopiero **lipazy** wydzielane głównie przez trzustkę.'
```

## Dieta i używki: dlaczego słodki napój potrafi zniszczyć wątrobę podobnie jak alkohol?

Jeszcze kilkadziesiąt lat temu choroby wątroby kojarzono głównie z nadużywaniem alkoholu lub zakażeniami wirusowymi. Dziś jednym z najszybciej rosnących problemów zdrowotnych świata – także u nastolatków – jest **stłuszczenie wątroby związane z zaburzeniami metabolicznymi (MASLD)**, dawniej nazywane niealkoholowym stłuszczeniem wątroby (**NAFLD**). Skąd się bierze?

### Głębokie „dlaczego?” – pułapka nadmiaru fruktozy i syropu glukozowo-fruktozowego

Gdy zjadasz porcję skrobi lub glukozy, tę glukozę mogą pobrać i spalić niemal wszystkie komórki organizmu (mięśnie, mózg, serce). Z **fruktozą** jest zupełnie inaczej: w organizmie człowieka praktycznie **tylko wątroba posiada sprawne enzymy do jej metabolizowania**.

W całych, świeżych owocach fruktozy jest niewiele i towarzyszy jej dużo wody oraz błonnika, więc trafia do wątroby powoli. Jednak w **słodzonych napojach gazowanych, napojach energetycznych, słodyczach i sosach zawierających syrop glukozowo-fruktozowy** do żyły wrotnej wpływa nagle potężna, skoncentrowana fala fruktozy. Co gorsza, o ile przerób glukozy w komórkach ma ścisłe „hamulce” regulacyjne (gdy energii jest dużo, szlak zwalnia), o tyle fruktoza w wątrobie **omija główny punkt kontrolny glikolizy**. Hepatocyty nie potrzebują tyle energii naraz, więc przekierowują nadmiar fruktozy wprost na szlak **syntezy kwasów tłuszczowych (lipogeneza de novo)**. Tłuszcz zaczyna odkładać się w postaci kropelek **wewnątrz samych komórek wątroby**!

Gdy stłuszczenie utrzymuje się latami (często w parze z otyłością brzuszną, brakiem ruchu i nadmiarem tłuszczów nasyconych oraz cukrów prostych), może wywołać przewlekły stan zapalny, włóknienie, a nawet marskość wątroby.

### Alkohol i leki – podwójne obciążenie dla hepatocytów

- **Alkohol (etanol):** Dla wątroby etanol jest trucizną o najwyższym priorytecie – hepatocyty rzucają inne zadania (w tym spalanie tłuszczów), żeby jak najszybciej się go pozbyć. W pierwszym etapie rozkładu powstaje **aldehyd octowy** – związek silnie toksyczny i rakotwórczy, który uszkadza białka, błony i DNA komórek wątroby. Regularne picie alkoholu prowadzi kolejno do **alkoholowego stłuszczenia**, **zapalenia**, a wreszcie do nieodwracalnej **marskości wątroby**, w której żywe hepatocyty zostają zastąpione twardą tkanką łączną (blizną), blokującą przepływ krwi i funkcje narządu.
- **Leki przyjmowane bez kontroli:** Wiele leków przeciwbólowych (zwłaszcza **paracetamol**) oraz niektóre niesprawdzone „ziołowe suplementy odchudzające” są metabolizowane w wątrobie. Przekroczenie bezpiecznej dawki paracetamolu – szczególnie gdy ktoś nieświadomie łączy dwa różne preparaty na przeziębienie zawierające paracetamol albo łączy lek z alkoholem – prowadzi do gromadzenia toksycznego metabolitu niszczącego hepatocyty w ciągu godzin!

```callout
kind: ciekawostka
title: Dlaczego chora wątroba długo nie daje o sobie znać?
text: 'Miąższ wątroby **nie zawiera receptorów bólowych**, więc sama wątroba nie boli! Ból lub uczucie rozpierania pod prawym żebrem pojawia się dopiero wtedy, gdy bardzo powiększony, stłuszczony lub objęty zapaleniem narząd rozciąga otaczającą go błonę – torebkę włóknistą. Dlatego choroby wątroby często rozwijają się po cichu przez lata. Dobra wiadomość jest taka, że wątroba ma **niezwykłą zdolność regeneracji** – wczesne stłuszczenie można całkowicie cofnąć odpowiednią dietą, ruchem i rezygnacją z alkoholu.'
```

## Wirusowe zapalenie wątroby (WZW) – trzy różne wirusy, różne drogi ochrony

**Wirusowe zapalenie wątroby (WZW)** to choroba zakaźna, w której wirusy namnażają się w hepatocytach, a układ odpornościowy niszczy zakażone komórki, wywołując stan zapalny (często objawiający się m.in. osłabieniem, ciemnym moczem i zażółceniem białkówek oczu oraz skóry – **żółtaczką**, wynikającą ze wzrostu poziomu bilirubiny we krwi).

Choć WZW typu A, B i C noszą podobne nazwy, wywołują je **trzy różne wirusy** (HAV, HBV i HCV) o odmiennych drogach zakażenia i możliwościach profilaktyki:

| typ choroby | wirus | główne drogi zakażenia | przebieg i powikłania | czy istnieje szczepionka? | kluczowa profilaktyka |
|---|---|---|---|---|---|
| **WZW A** | HAV | **droga pokarmowa** („choroba brudnych rąk”): skażona woda, niemyte owoce i warzywa, brak higieny rąk | przebieg ostry; **nie przechodzi** w zakażenie przewlekłe | **tak** (zalecana m.in. przed podróżami do krajów o niższym standardzie sanitarnym) | mycie rąk po toalecie i przed jedzeniem, mycie owoców/warzyw, picie bezpiecznej wody, szczepienie |
| **WZW B** | HBV | **krew i płyny ustrojowe**: niesterylne narzędzia medyczne, tatuażowe i kosmetyczne, wspólne igły, kontakty seksualne bez zabezpieczenia, z matki na dziecko podczas porodu | może przejść w zakażenie **przewlekłe** prowadzące do marskości i raka wątroby | **tak** (w Polsce obowiązkowe szczepienie ochronne od pierwszych dni życia) | szczepienie przeciw HBV, wyłącznie jednorazowe igły i sterylne narzędzia w gabinetach i studiach tatuażu, bezpieczne zachowania seksualne |
| **WZW C** | HCV | **głównie kontakt z zakażoną krwią**: niesterylne narzędzia przy zabiegach medycznych, kosmetycznych (manicure), tatuażu, piercingu, wspólne igły lub przybory higieniczne (np. maszynki do golenia) | najczęściej rozwija się **bezobjawowo i przewlekle**; po latach grozi marskością i rakiem wątroby | **nie** (brak szczepionki, ale nowoczesne leki pozwalają wyleczyć ponad $95\%$ chorych!) | sterylne, jednorazowe narzędzia przy każdym naruszeniu ciągłości skóry, niepożyczanie maszynek/szczoteczek, okresowe badanie krwi na przeciwciała anty-HCV |

## Jak chronić wątrobę na co dzień? Plan w 5 krokach

```steps
title: Profilaktyka chorób wątroby krok po kroku
steps:
  - icon: 💧
    title: 1. Zamień słodkie napoje na wodę
    text: Ograniczenie napojów z cukrem i syropem glukozowo-fruktozowym, słodyczy oraz żywności wysokoprzetworzonej to najskuteczniejsza ochrona przed niealkoholowym stłuszczeniem wątroby (MASLD/NAFLD).
  - icon: 🏃
    title: '2. Ruch i prawidłowa masa ciała'
    text: 'Regularna aktywność fizyczna (co najmniej $150\text{ minut}$ tygodniowo) poprawia wrażliwość tkanek na insulinę i sprawia, że mięśnie spalają glukozę oraz kwasy tłuszczowe, odciążając wątrobę.'
  - icon: 🚫
    title: 3. Unikaj alkoholu i sprawdzaj składy leków
    text: Nie istnieje bezpieczna dla wątroby „zdrowa dawka” alkoholu. Przyjmując leki bez recepty, zawsze sprawdzaj substancję czynną na ulotce (by nie przedawkować np. paracetamolu) i nigdy nie łącz leków z alkoholem.
  - icon: 💉
    title: 4. Zadbaj o szczepienia (WZW B i w razie potrzeby WZW A)
    text: Szczepienie przeciw WZW B chroni przez lata przed jednym z najgroźniejszych wirusów onkogennych. Przed wyjazdem do regionów o gorszych warunkach sanitarnych warto zaszczepić się również przeciw WZW A.
  - icon: 🧼
    title: 5. Higiena i sterylność przy każdym naruszeniu skóry
    text: Myj ręce i żywność (ochrona przed WZW A). Jeśli kiedykolwiek decydujesz się na przekłucie uszu, tatuaż czy zabieg kosmetyczny, wybieraj wyłącznie sprawdzone miejsca, w których jednorazowe igły i sterylne pakiety z narzędziami są otwierane na Twoich oczach (ochrona przed WZW B i C).
done: Tarcza gotowa!
```

## Poćwicz w praktyce

```match
title: Połącz funkcję lub zagrożenie wątroby z jego właściwym opisem
pairs:
  - { left: 'cykl mocznikowy', right: 'zamiana toksycznego amoniaku (NH₃) w bezpieczniejszy mocznik wydalany przez nerki' }
  - { left: 'żółć', right: 'rozbija krople tłuszczu na drobne kuleczki (emulgacja) bez udziału enzymów trawiennych' }
  - { left: 'żyła wrotna', right: 'dostarcza krew bezpośrednio z jelit do wątroby przed wpuszczeniem jej do ogólnego krwiobiegu' }
  - { left: 'nadmiar syropu glukozowo-fruktozowego', right: 'napędza w wątrobie zamianę fruktozy w tłuszcz i sprzyja stłuszczeniu (MASLD)' }
  - { left: 'WZW typu C (HCV)', right: 'zakażenie głównie przez krew; brak szczepionki, kluczowe są sterylne narzędzia i badania krwi' }
```

```reveal
title: 'Zadanie 1: Trzy objawy niewydolnej wątroby'
prompt: 'U pacjenta z zaawansowanym uszkodzeniem wątroby lekarze obserwują jednocześnie: (a) wydłużony czas krwawienia po drobnym skaleczeniu, (b) dolegliwości po zjedzeniu tłustego posiłku oraz (c) narastające zaburzenia świadomości wywołane wysokim stężeniem amoniaku we krwi. Powiąż każdy z tych trzech objawów z konkretną upośledzoną funkcją wątroby.'
hint: 'Przypomnij sobie rolę wątroby w syntezie białek osocza, produkcji żółci i cyklu mocznikowym.'
answer: |
  - **(a) Zaburzenia krzepnięcia krwi:** uszkodzone hepatocyty wytwarzają za mało białek układu krzepnięcia (np. protrombiny i fibrynogenu) oraz słabiej magazynują witaminę K.
  - **(b) Problemy z trawieniem tłuszczów:** zaburzona produkcja lub odpływ **żółci** upośledza emulgację tłuszczów w dwunastnicy, przez co lipazy nie mogą ich wydajnie strawić.
  - **(c) Wysoki poziom amoniaku i zaburzenia pracy mózgu:** niewydolny **cykl mocznikowy** nie nadąża z przekształcaniem toksycznego amoniaku ($\text{NH}_3$) w mocznik, więc amoniak dociera z krwią do mózgu i uszkadza działanie neuronów.
```

```reveal
title: 'Zadanie 2: Wakacyjny tatuaż igłą i nieprzegotowana woda'
prompt: 'Dwóch kolegów wróciło z wyjazdu wakacyjnego. Pierwszy codziennie pił lokalną wodę prosto z kranu i jadł niemyte owoce na targu. Drugi zrobił sobie niewielki tatuaż w przypadkowym, prowizorycznym punkcie przy plaży, gdzie tatuażysta nie wyjął igły z zapieczętowanego opakowania. Którym typem WZW bardziej ryzykuje pierwszy, a którymi drugi z nich? Jakie środki profilaktyki mogły ich uchronić?'
hint: 'Rozróżnij zakażenie drogą pokarmową od zakażenia przez naruszenie ciągłości skóry i kontakt z krwią.'
answer: |
  - **Pierwszy kolega** ryzykuje zakażeniem **WZW typu A (HAV)** przenoszonym drogą pokarmową („choroba brudnych rąk”, skażona woda i niemyte owoce). Ochroniłoby go szczepienie przeciw WZW A, picie wyłącznie wody butelkowanej/przegotowanej oraz dokładne mycie rąk i owoców.
  - **Drugi kolega** ryzykuje zakażeniem **WZW typu B (HBV)** oraz **WZW typu C (HCV)** (a także innymi patogenami przenoszonymi przez krew, jak HIV) wskutek użycia niesterylnej igły. Przed WZW B chroni szczepienie, natomiast przeciw WZW C nie ma szczepionki – jedyną skuteczną ochroną jest unikanie zabiegów naruszających skórę w niesprawdzonych miejscach i bez sterylnych, jednorazowych narzędzi.
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego krew wchłaniająca składniki pokarmowe z jelit płynie najpierw żyłą wrotną do wątroby, a nie bezpośrednio do serca?'
    options:
      - text: 'Ponieważ w wątrobie krew pobiera tlen z powietrza atmosferycznego.'
        feedback: 'Wymiana gazowa z powietrzem zachodzi w płucach, nie w wątrobie.'
      - text: 'Aby wątroba mogła wyrównać stężenie glukozy (zmagazynować jej nadmiar jako glikogen), przerobić nadmiar aminokwasów oraz unieszkodliwić toksyny, zanim krew dotrze do mózgu i reszty ciała.'
        correct: true
      - text: 'Aby wątroba mogła dodać do krwi żółć trawiącą glukozę.'
        feedback: 'Żółć jest wydzielana przewodami żółciowymi do dwunastnicy (przewodu pokarmowego), a nie do krwi, i nie trawi glukozy.'
    explanation: 'Układ wrotny kieruje krew z jelit prosto do hepatocytów, dzięki czemu wątroba działa jako bufor metaboliczny i filtr detoksykacyjny chroniący pozostałe narządy.'
  - question: 'Które zdanie poprawnie opisuje rolę żółci produkowanej przez wątrobę?'
    options:
      - text: 'Żółć zawiera enzym lipazę wątrobową, która rozkłada tłuszcze do glukozy.'
        feedback: 'Żółć nie zawiera enzymów trawiennych, a tłuszcze nie rozkładają się do glukozy, lecz do glicerolu i kwasów tłuszczowych.'
      - text: 'Żółć nie zawiera enzymów trawiennych, lecz emulguje tłuszcze – rozbija ich duże krople na drobne kuleczki, ułatwiając pracę lipazom trzustkowym.'
        correct: true
      - text: 'Żółć służy wyłącznie do usuwania nadmiaru tlenu z krwi.'
        feedback: 'Żółć trafia do dwunastnicy i uczestniczy w trawieniu tłuszczów (emulgacji) oraz wydalaniu części metabolitów, np. bilirubiny.'
    explanation: 'Sole kwasów żółciowych działają jak naturalny detergent: zwiększają powierzchnię kropel tłuszczu, dzięki czemu enzymy trzustkowe (lipazy) działają wielokrotnie szybciej.'
  - question: 'Dlaczego częste picie napojów słodzonych syropem glukozowo-fruktozowym sprzyja rozwojowi niealkoholowego stłuszczenia wątroby (MASLD/NAFLD)?'
    options:
      - text: 'Ponieważ napoje te zawierają gotowy olej roślinny odkładający się w żyłach.'
        feedback: 'Napoje słodzone nie zawierają tłuszczu – tłuszcz w komórkach wątroby powstaje w wyniku przemiany nadmiaru cukru.'
      - text: 'Ponieważ fruktoza jest metabolizowana niemal wyłącznie w wątrobie, a jej nadmiar hepatocyty przekształcają bezpośrednio w kwasy tłuszczowe gromadzące się wewnątrz komórek wątroby.'
        correct: true
      - text: 'Ponieważ fruktoza wywołuje zakażenie wirusem WZW typu B.'
        feedback: 'WZW B to choroba zakaźna wywołana przez wirusa HBV, a stłuszczenie MASLD jest zaburzeniem metabolicznym.'
    explanation: 'Kiedy do wątroby dociera duża dawka fruktozy i nadmiar kalorii, hepatocyty uruchamiają lipogenezę i odkładają powstałe triglicerydy w swojej cytoplazmie.'
  - question: 'Które zestawienie prawidłowo łączy typy wirusowego zapalenia wątroby z możliwością szczepienia ochronnego?'
    options:
      - text: 'Szczepionki istnieją przeciw WZW A i WZW B, natomiast przeciw WZW C nie ma szczepionki.'
        correct: true
      - text: 'Szczepionka istnieje wyłącznie przeciw WZW C, a przeciw WZW A i B nie ma szczepień.'
        feedback: 'Jest dokładnie odwrotnie – przeciw WZW B szczepi się w Polsce obowiązkowo wszystkie niemowlęta, istnieje też szczepionka przeciw WZW A, a przeciw WZW C szczepionki nie ma.'
      - text: 'Wszystkie trzy typy (A, B i C) są wywoływane przez tego samego wirusa, więc jedna szczepionka chroni przed wszystkimi naraz.'
        feedback: 'HAV, HBV i HCV to trzy odmienne wirusy; każda dostępna szczepionka chroni przeciw konkretnemu wirusowi (choć istnieją szczepionki skojarzone przeciw A + B).'
    explanation: 'Przeciw WZW A i WZW B dysponujemy skutecznymi szczepionkami. W przypadku WZW C nie ma szczepionki, dlatego kluczowa jest sterylność narzędzi oraz badania diagnostyczne (chorobę można obecnie bardzo skutecznie leczyć).'
```

## Podsumowanie

- Krew z jelit płynie najpierw **żyłą wrotną do wątroby**, aby hepatocyty mogły ustabilizować glikemię i zneutralizować toksyny, zanim krew trafi do serca i mózgu.
- Kluczowe funkcje wątroby to: **regulacja glikemii** (glikogeneza, glikogenoliza, glukoneogeneza), **cykl mocznikowy** (zamiana amoniaku w mocznik) i synteza białek osocza, produkcja **żółci** (emulgacja tłuszczów – bez enzymów!), magazynowanie **witamin A, D, E, K, $\text{B}_{12}$ i żelaza** oraz **detoksykacja**.
- Nadmiar **fruktozy / syropu glukozowo-fruktozowego** i kalorii napędza w hepatocytach produkcję tłuszczu, prowadząc do **stłuszczenia wątroby (MASLD/NAFLD)**, a **alkohol** (przez toksyczny aldehyd octowy) i przedawkowane leki (np. paracetamol) uszkadzają komórki aż do marskości lub niewydolności.
- **WZW A** szerzy się drogą pokarmową (chroni higiena i szczepienie), **WZW B** przez krew i płyny ustrojowe (chroni obowiązkowe szczepienie i sterylność), a **WZW C** głównie przez krew (brak szczepionki – chronią sterylne narzędzia, a wykryte zakażenie jest dziś skutecznie uleczalne).
- Choć chora wątroba długo nie boli, wczesne stłuszczenie można cofnąć zdrową dietą, ruchem i unikaniem alkoholu dzięki wyjątkowej zdolności wątroby do regeneracji.
