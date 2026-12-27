---
title: "Odporność wrodzona i nabyta: limfocyty, przeciwciała i odpowiedź pierwotna"
requirements: ["XI.2.2.a", "XI.2.2.b", "XI.2.2.c", "XI.2.2.d"]
minutes: 50
status: recenzja
goals:
  - rozróżnisz odporność wrodzoną (nieswoistą) i nabytą (swoistą) oraz odpowiedź komórkową i humoralną,
  - opiszesz budowę i funkcje narządów oraz komórek układu odpornościowego człowieka, w tym działanie przeciwciał,
  - wyjaśnisz rolę mediatorów immunologicznych (białek ostrej fazy i cytokin) w koordynacji obrony organizmu,
  - porównasz sposoby nabywania odporności swoistej (czynny i bierny) oraz przebieg odpowiedzi pierwotnej i wtórnej.
keywords: [odporność wrodzona, odporność nabyta, odporność komórkowa, odporność humoralna, limfocyty T, limfocyty B, przeciwciała, cytokiny, białka ostrej fazy, pamięć immunologiczna]
---

## Dlaczego na ospę wietrzną zwykle choruje się tylko raz w życiu?

Przy każdym skaleczeniu skóry i każdym kontakcie z osobą przeziębioną do naszego organizmu docierają bakterie, wirusy i zarodniki grzybów. Większość z nich ginie błyskawicznie bez objawów choroby, ale gdy agresywny wirus (np. ospy wietrznej) pokona pierwsze bariery, przez kilkanaście dni pojawiają się gorączka, powiększone węzły chłonne i podwyższony poziom białka CRP we krwi.

Zrozumienie, jak współpracują szybkie bariery **odporności wrodzonej** oraz precyzyjna pamięć **odporności nabytej**, wyjaśnia, dlaczego po przebyciu choroby lub szczepieniu kolejna infekcja przebiega bezobjawowo. Ta lekcja tworzy też niezbędne podstawy do następnego tematu o szczepieniach, konflikcie serologicznym, transplantologii, alergiach i chorobach autoimmunizacyjnych.

```recap
title: 'Zanim zaczniesz – przypomnienie patogenów, stanu zapalnego i układu limfatycznego'
prompt: 'W tej lekcji rozszerzamy wiedzę o układzie odpornościowym o szczegółowe klasy limfocytów, budowę przeciwciał i mediatory chemiczne.'
tabs:
  - label: Bakterie i ściana komórkowa
    text: 'Bakterie mają peptydoglikanową ścianę komórkową, którą rozkłada enzym lizozym obecny we łzach i ślinie.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/bakterie-i-archeowce-budowa-metabolizm-i-procesy-plciowe
    linkLabel: Bakterie i archeowce – budowa, metabolizm i procesy płciowe
  - label: Wirusy i infekcje
    text: 'Wirusy namnażają się wyłącznie wewnątrz żywych komórek gospodarza, dlatego wymagają obrony niszczącej zakażone komórki.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/wirusy-budowa-cykle-infekcyjne-retrowirusy-i-profilaktyka
    linkLabel: Wirusy – budowa, cykle infekcyjne, retrowirusy i profilaktyka
  - label: Stan zapalny
    text: 'Miejscowe zaczerwienienie, obrzęk, ocieplenie i ból są efektem rozszerzenia naczyń oraz napływu komórek żernych do rany.'
    link: /lekcja/pp2026-lo-2-biologia-podstawowy/stan-zapalny-mechanizm-i-objawy
    linkLabel: Stan zapalny – mechanizm i objawy
  - label: Układ limfatyczny i odporność
    text: 'Węzły chłonne filtrują limfę, a limfocyty rozpoznają obce cząsteczki zwane antygenami.'
    link: /lekcja/pp2025-sp-7-biologia/uklad-limfatyczny-i-odpornosc
    linkLabel: Układ limfatyczny i odporność
```

## Odporność wrodzona (nieswoista) – pierwsza linia obrony

**Odporność wrodzona (nieswoista)** to wbudowany od urodzenia zestaw mechanizmów obronnych działających natychmiast (w ciągu sekund lub minut) i jednakowo wobec każdego intruza. W przeciwieństwie do odporności nabytej nie rozpoznaje konkretnego gatunku patogenu i nie wytwarza pamięci immunologicznej.

Pierwszy poziom tej obrony stanowią **bariery ochronne**. Do barier mechanicznych należą zrogowaciały naskórek, śluz z rzęskami dróg oddechowych oraz odruchy kaszlu i kichania. Bariery chemiczne tworzą kwaśne pH skóry i żołądka oraz lizozym we łzach i ślinie, a barierę biologiczną – własna mikrobiota.

```scene
model: biologia/bariery-ochronne
title: Nieswoiste bariery ochronne i działanie nabłonka migawkowego
caption: 'Schemat rozmieszczenia głównych barier ochronnych. Przełącz na widok „tchawica z bliska” i przetestuj wpływ dymu tytoniowego na ruch rzęsek.'
height: 480
start: steps
params: { widok: mapa, dym: false, odtwarzaj: false }
controls:
  - id: widok
    label: Widok
    type: choice
    value: mapa
    options:
      - { value: mapa, label: mapa barier }
      - { value: tchawica, label: tchawica z bliska }
  - { id: dym, label: Dym tytoniowy, type: toggle, value: false }
  - { id: odtwarzaj, label: Odtwarzaj ruch, type: toggle, value: false }
steps:
  - title: Bariery na wszystkich drogach wnikania
    text: 'Skóra, oczy, drogi oddechowe i przewód pokarmowy są chronione barierami mechanicznymi (niebieski), chemicznymi (bursztynowy) oraz biologicznymi (zielony).'
    state: { widok: mapa, dym: false, odtwarzaj: false }
  - title: Skóra i sok żołądkowy
    text: 'Naskórek blokuje wnikanie fizycznie, a pot i łój obniżają pH powierzchni skóry do ok. 5. Połknięte drobnoustroje giną w kwaśnym soku żołądkowym o pH ok. 2.'
    focus: skora
    state: { widok: mapa, dym: false, odtwarzaj: false }
  - title: Transport śluzowo-rzęskowy w tchawicy
    text: 'W drogach oddechowych śluz wyłapuje pył i mikroby, a skoordynowany ruch rzęsek nabłonka przesuwa tę warstwę nieustannie w górę ku gardłu.'
    focus: rzeski
    state: { widok: tchawica, dym: false, odtwarzaj: true }
  - title: Paraliż rzęsek przez dym tytoniowy
    text: 'Substancje toksyczne z dymu unieruchamiają rzęski. Zanieczyszczony śluz zalega w oskrzelach, ułatwiając rozwój zakażeń bakteryjnych.'
    focus: dym
    state: { widok: tchawica, dym: true, odtwarzaj: true }
parts:
  - id: skora
    name: Skóra
    text: 'Wielowarstwowy, rogowaciejący naskórek oraz kwaśny płaszcz lipidowy chroniący przed rozwojem bakterii.'
  - id: lizozym
    name: Łzy i ślina z lizozymem
    text: 'Spłukują powierzchnię błon śluzowych i enzymatycznie niszczą ściany komórkowe bakterii.'
  - id: kaszel
    name: Kaszel i kichanie
    text: 'Gwałtowne odruchy mechanicznie usuwające ciała obce i śluz z dróg oddechowych.'
  - id: sluz
    name: Śluz dróg oddechowych
    text: 'Lepka wydzielina komórek kubkowych wiążąca pyły i patogeny.'
  - id: zoladek
    name: Sok żołądkowy
    text: 'Kwas solny niszczy większość drobnoustrojów wnikających z pokarmem.'
  - id: mikrobiota
    name: Mikrobiota jelitowa
    text: 'Pożyteczne bakterie zajmujące niszę ekologiczną jelita i blokujące dostęp patogenom.'
  - id: rzeski
    name: Rzęski nabłonka migawkowego
    text: 'Rytmicznie przesuwają warstwę śluzu wraz z patogenami w kierunku gardła.'
  - id: dym
    name: Dym tytoniowy
    text: 'Mieszanina toksyn hamujących ruch rzęsek i osłabiających odporność miejscową.'
```

Jeśli patogen przerwie barierę skóry lub śluzówki, uruchamia się drugi poziom odporności wrodzonej. **Mechanizmy komórkowe** obejmują fagocytozę (makrofagi, neutrofile) oraz niszczenie zakażonych komórek przez **komórki NK** (*Natural Killer*). **Mechanizmy humoralne** to białka dopełniacza, lizozym i białka ostrej fazy działające wraz ze **stanem zapalnym** i **gorączką**.

## Narządy i komórki układu odpornościowego

Narządy układu odpornościowego (limfatycznego) dzielimy na **centralne (pierwotne)**, w których powstają i dojrzewają limfocyty, oraz **obwodowe (wtórne)**, w których dojrzałe limfocyty spotykają obce antygeny i uruchamiają odpowiedź swoistą.

- **Narządy centralne:** **szpik kostny czerwony** (w nim powstają wszystkie krwinki białe oraz dojrzewają limfocyty B) i **grasica** (gruczoł za mostkiem, w którym dojrzewają i przechodzą selekcję limfocyty T – z wiekiem ulega zanikowi).
- **Narządy obwodowe:** **węzły chłonne** (filtrują limfę z tkanek), **śledziona** (filtruje krew i usuwa stare erytrocyty), **migdałki** oraz **grudki chłonne** w błonach śluzowych jelit i dróg oddechowych.

Wśród białych krwinek (**leukocytów**) każda wyspecjalizowana grupa pełni dokładnie określoną rolę:

- **Makrofagi i neutrofile:** pochłaniają i trawią drobnoustroje (fagocytoza). Makrofagi i **komórki dendrytyczne** są ponadto **komórkami prezentującymi antygen (APC)** – pokazują fragmenty obcego białka na swojej powierzchni limfocytom T, łącząc odporność wrodzoną z nabytą.
- **Limfocyty T pomocnicze ($\text{T}_h$):** główni koordynatorzy odporności swoistej. Po rozpoznaniu antygenu wydzielają cytokiny, które aktywują zarówno limfocyty B, jak i limfocyty T cytotoksyczne.
- **Limfocyty T cytotoksyczne ($\text{T}_c$):** rozpoznają i niszczą własne komórki organizmu zakażone wirusami oraz komórki nowotworowe (wywołują ich apoptozę za pomocą białek perforyn i granzymów).
- **Limfocyty T regulatorowe ($\text{T}_{reg}$):** wygaszają odpowiedź odpornościową po usunięciu patogenu i zapobiegają atakowi na własne tkanki.
- **Limfocyty B:** po aktywacji przekształcają się w **komórki plazmatyczne** (produkujące ogromne ilości swoistych przeciwciał) oraz w długowieczne **komórki pamięci B**.

## Mediatory reakcji odpornościowej: cytokiny i białka ostrej fazy

Komórki odpornościowe rozproszone po całym ciele muszą się ze sobą precyzyjnie komunikować. Służą im do tego rozpuszczalne białka sygnałowe i wspomagające – **mediatory układu odpornościowego**.

**Cytokiny** to niskocząsteczkowe białka wydzielane przez leukocyty i komórki zakażone, które regulują siłę i czas trwania odpowiedzi immunologicznej. Najważniejsze grupy cytokin to:

- **Interleukiny (np. IL-1, IL-2):** pobudzają podziały i dojrzewanie limfocytów T i B, wzywają makrofagi do miejsca infekcji oraz działają na podwzgórze, podnosząc temperaturę ciała (gorączka spowalnia namnażanie wielu patogenów).
- **Interferony (IFN):** wydzielają je komórki zakażone wirusami. Ostrzegają sąsiednie zdrowe komórki, aby zablokowały syntezę białek wirusowych, a także aktywują komórki NK i makrofagi.

**Białka ostrej fazy** (najbardziej znane to **białko C-reaktywne – CRP**) są syntetyzowane w wątrobie pod wpływem cytokin zapalnych. Ich stężenie we krwi rośnie wielokrotnie w ciągu kilku godzin od zakażenia bakteryjnego lub urazu. Białka te opłaszczają powierzchnię bakterii (**opsonizacja**), ułatwiając ich fagocytozę, oraz aktywują układ dopełniacza. W medycynie szybki pomiar poziomu CRP pozwala ocenić nasilenie stanu zapalnego.

## Odporność nabyta: odpowiedź komórkowa, humoralna i przeciwciała

**Odporność nabyta (swoista)** rozwija się dopiero po zetknięciu z konkretnym **antygenem** – obcą cząsteczką (zwykle białkiem lub polisacharydem na powierzchni patogenu) rozpoznawaną przez receptory limfocytów. Antygen nie jest więc substancją obronną ani lekiem, lecz molekularnym sygnałem obcości wywołującym reakcję. Odporność nabyta działa wolniej niż wrodzona przy pierwszym kontakcie, lecz cechuje się wysoką precyzją oraz wytwarzaniem **pamięci immunologicznej**.

Przebiega równolegle dwoma uzupełniającymi się torami:

1. **Odpowiedź komórkowa:** opiera się na bezpośrednim działaniu **limfocytów T cytotoksycznych ($\text{T}_c$)**, a nie na rozpuszczonych w osoczu przeciwciałach. Eliminuje własne komórki zakażone wirusami, komórki nowotworowe oraz komórki obcego przeszczepu.
2. **Odpowiedź humoralna:** opiera się na białkach rozpuszczonych w płynach ustrojowych – **przeciwciałach (immunoglobulinach, Ig)** produkowanych przez komórki plazmatyczne powstałe z **limfocytów B**. Przeciwciało jest wyspecjalizowanym białkiem obronnym pasującym do jednego antygenu, a nie obcym elementem patogenu; skutecznie zwalcza bakterie pozakomórkowe, toksyny i wolne wirusy.

Cząsteczka przeciwciała ma charakterystyczny kształt litery **Y** złożonej z dwóch łańcuchów ciężkich i dwóch łańcuchów lekkich. Na końcach ramion litery Y znajdują się **części zmienne**, których przestrzenny kształt pasuje wyłącznie do jednego, konkretnego fragmentu antygenu. Trzon stanowi **część stała**, decydująca o klasie przeciwciała (np. IgG, IgM, IgA, IgE) i wiążąca się z receptorami makrofagów.

Przeciwciała nie niszczą patogenu same bezpośrednio, lecz unieszkodliwiają go na trzy sposoby:

- **Neutralizacja:** oblepiają wirusy lub toksyny bakteryjne, blokując im możliwość wniknięcia do komórek.
- **Aglutynacja (zlepianie):** łączą wiele drobnoustrojów w większe grudki, co ułatwia ich wyłapanie.
- **Opsonizacja:** oznaczają patogen dla komórek żernych (makrofagów i neutrofilów), drastycznie przyspieszając jego pochłonięcie i strawienie.

## Odpowiedź pierwotna i wtórna oraz sposoby nabywania odporności

Przy pierwszym kontakcie z nowym antygenem w organizmie istnieje tylko garstka pasujących limfocytów naiwnych. Ich rozpoznanie, namnożenie i uruchomienie produkcji przeciwciał trwa zwykle od $7$ do $14$ dni – to **odpowiedź pierwotna**. W tym czasie patogen zdąży się namnożyć i wywołać objawy choroby, ale po wyzdrowieniu pozostają **komórki pamięci immunologicznej**.

Gdy ten sam antygen pojawi się po raz drugi, liczne komórki pamięci reagują w ciągu $1\text{–}3$ dni. Stężenie przeciwciał rośnie znacznie szybciej i osiąga wielokrotnie wyższy poziom – to **odpowiedź wtórna**, która eliminuje patogen zanim pojawią się objawy.

```scene
model: biologia/odpowiedz-immunologiczna
title: Odpowiedź pierwotna, wtórna, szczepionka i surowica w czasie
caption: 'Porównaj trzy scenariusze na osi 60 dni: przebycie zakażenia, podanie szczepionki (odporność czynna sztuczna) oraz podanie surowicy z gotowymi przeciwciałami (odporność bierna sztuczna).'
height: 500
start: steps
params: { scenariusz: zakazenie, kontakt: 40, dzien: 0, odtwarzaj: false }
controls:
  - id: scenariusz
    label: Scenariusz
    type: choice
    value: zakazenie
    options:
      - { value: zakazenie, label: dwa zakażenia }
      - { value: szczepionka, label: szczepionka }
      - { value: surowica, label: surowica }
  - { id: kontakt, label: Kontakt z patogenem (dzień), type: slider, min: 1, max: 50, step: 1, value: 40 }
  - { id: dzien, label: Dzień obserwacji, type: slider, min: 0, max: 60, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Odpowiedź pierwotna – powolny start
    text: 'W 8. dniu po pierwszym zakażeniu patogen przekroczył próg objawów, a przeciwciała dopiero zaczynają narastać. Organizm choruje, ale równolegle tworzy komórki pamięci.'
    focus: patogen
    state: { scenariusz: zakazenie, kontakt: 40, dzien: 8, odtwarzaj: false }
  - title: Odpowiedź wtórna – błyskawiczna obrona
    text: 'W 40. dniu dochodzi do ponownego zakażenia tym samym patogenem. Komórki pamięci natychmiast uruchamiają potężny wyrzut przeciwciał (szczyt wielokrotnie wyższy niż za pierwszym razem), a patogen nie osiąga progu objawów.'
    focus: przeciwciala
    state: { scenariusz: zakazenie, kontakt: 40, dzien: 50, odtwarzaj: false }
  - title: Szczepionka – odporność czynna sztuczna
    text: 'Szczepionka zawiera niegroźny antygen, który nie wywołuje choroby, ale pobudza limfocyty do utworzenia pamięci immunologicznej. Przy późniejszym kontakcie z prawdziwym patogenem od razu zachodzi odpowiedź wtórna.'
    focus: pamiec
    state: { scenariusz: szczepionka, kontakt: 40, dzien: 50, odtwarzaj: false }
  - title: Surowica – odporność bierna sztuczna
    text: 'Gotowe przeciwciała w surowicy chronią natychmiast, ale z czasem ulegają rozkładowi i nie tworzą komórek pamięci. W 40. dniu ochrona już wygasła i patogen wywołuje chorobę.'
    focus: preparat
    state: { scenariusz: surowica, kontakt: 40, dzien: 50, odtwarzaj: false }
parts:
  - id: krew
    name: Podgląd kropli krwi
    text: 'Pokazuje aktualną liczbę patogenów, krążących przeciwciał oraz komórek pamięci.'
  - id: patogen
    name: Krzywa patogenu
    text: 'Zmiana ilości namnażającego się drobnoustroju w organizmie w kolejnych dniach.'
  - id: przeciwciala
    name: Krzywa przeciwciał
    text: 'Stężenie swoistych przeciwciał we krwi – wyraźnie wyższe i szybsze w odpowiedzi wtórnej.'
  - id: pamiec
    name: Komórki pamięci
    text: 'Długowieczne limfocyty B i T gwarantujące szybką reakcję przy kolejnym kontakcie z antygenem.'
  - id: prog
    name: Próg objawów choroby
    text: 'Poziom namnożenia patogenu, powyżej którego pojawiają się objawy infekcji.'
  - id: preparat
    name: Podany preparat
    text: 'Antygen ze szczepionki (pobudza własne limfocyty) albo gotowe przeciwciała z surowicy.'
  - id: kontakt
    name: Dzień kontaktu z patogenem
    text: 'Moment ponownego wniknięcia żywego drobnoustroju do organizmu.'
```

Ze względu na udział własnych limfocytów wyróżniamy **odporność czynną** oraz **odporność bierną**. **Odporność czynna** powstaje wtedy, gdy własny układ odpornościowy rozpoznaje antygen, sam wytwarza przeciwciała i buduje trwałą pamięć immunologiczną (po chorobie lub szczepionce). **Odporność bierna** polega na otrzymaniu gotowych przeciwciał z zewnątrz (od matki lub w surowicy) – chroni natychmiast, lecz nie pobudza własnych limfocytów i nie tworzy pamięci:

| rodzaj odporności swoistej | droga nabycia | skąd pochodzą przeciwciała? | pamięć immunologiczna i czas ochrony |
|---|---|---|---|
| **czynna naturalna** | przebycie zakażenia | wytwarza własny układ odpornościowy | tak – wieloletnia lub dożywotnia |
| **czynna sztuczna** | podanie **szczepionki** (antygenu) | wytwarza własny układ odpornościowy | tak – wieloletnia (czasem wymaga dawek przypominających) |
| **bierna naturalna** | przejście przeciwciał IgG przez łożysko lub IgA z mlekiem matki | otrzymane gotowe od matki | brak – krótkotrwała (kilka miesięcy) |
| **bierna sztuczna** | podanie **surowicy** (gotowych przeciwciał) | otrzymane gotowe w preparacie | brak – natychmiastowa, lecz krótkotrwała (kilka tygodni) |

```scene
model: biologia/pamiec-odpornosci
title: Kiedy pamięć daje największą przewagę?
experiment: Przesuwaj pionową linię. Kiedy odległość między punktami jest największa? Czy w tej samej chwili żółta krzywa jest najwyżej?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Czas od kontaktu
    type: slider
    min: 0
    max: 100
    step: 1
    unit: "%"
    value: 0
steps:
  - title: Ten sam punkt startu
    text: Nałóż na siebie dwa przebiegi od chwili kontaktu z tym samym antygenem. Linie pokazują odpowiedź organizmu za pierwszym i kolejnym razem. To porównanie kształtu krzywych bez skali dni.
    state:
      wartosc: 0
  - title: Czas zyskany na starcie
    text: Po kolejnym kontakcie komórki pamięci ułatwiają szybsze uruchomienie produkcji przeciwciał. Zobacz, czy za pierwszym razem odpowiedź zdążyła się już rozwinąć.
    state:
      wartosc: 25
  - title: Porównuj w tej samej chwili
    text: Niebieska linia też już wzrosła. Sprawdź, jak przez to zmienił się odstęp między punktami. Wysokość jednej krzywej i różnica obu wysokości to dwie różne rzeczy.
    state:
      wartosc: 60
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Które narządy zaliczamy do centralnych (pierwotnych) narządów układu odpornościowego człowieka?'
    options:
      - text: 'Szpik kostny czerwony i grasicę.'
        correct: true
      - text: 'Węzły chłonne, śledzionę i migdałki.'
        feedback: 'Węzły chłonne, śledziona i migdałki to narządy obwodowe (wtórne), w których dojrzałe limfocyty kontaktują się z antygenami.'
      - text: 'Wątrobę i trzustkę.'
        feedback: 'Wątroba wytwarza białka ostrej fazy, ale nie jest centralnym narządem limfatycznym, w którym dojrzewają limfocyty.'
    explanation: 'W szpiku kostnym czerwonym powstają komórki krwi i dojrzewają limfocyty B, natomiast w grasicy dojrzewają limfocyty T.'
  - question: 'Jaka jest kluczowa rola interferonów wydzielanych podczas infekcji wirusowej?'
    options:
      - text: 'Rozkładają bezpośrednio ściany komórkowe bakterii w żołądku.'
        feedback: 'Ściany bakterii rozkłada lizozym w ślinie i łzach, a nie interferony.'
      - text: 'Ostrzegają sąsiednie zdrowe komórki, hamując w nich replikację wirusa, oraz aktywują komórki NK i makrofagi.'
        correct: true
      - text: 'Przekształcają erytrocyty w komórki plazmatyczne produkujące przeciwciała.'
        feedback: 'Erytrocyty nie mają jądra i nigdy nie zamieniają się w limfocyty ani komórki plazmatyczne.'
    explanation: 'Interferony to cytokiny sygnalizujące zakażenie wirusowe. Indukują stan przeciwwirusowy w sąsiednich komórkach i wzmacniają odpowiedź komórkową.'
  - question: 'Osobie zranionej zardzewiałym drutem, która nie była szczepiona przeciwko tężcowi, lekarz podaje surowicę przeciwtężcową. Jaki rodzaj odporności uzyskuje wtedy pacjent?'
    options:
      - text: 'Odporność czynną sztuczną trwającą przez całe życie.'
        feedback: 'Odporność czynną sztuczną zapewnia szczepionka zawierająca antygen, a nie surowica z gotowymi przeciwciałami.'
      - text: 'Odporność bierną sztuczną – natychmiastową, ale krótkotrwałą i bez wytworzenia pamięci immunologicznej.'
        correct: true
      - text: 'Odporność wrodzoną nieswoistą wynikającą z działania kwasu solnego.'
        feedback: 'Przeciwciała w surowicy są swoiste wobec konkretnej toksyny tężcowej, więc to odporność nabyta (swoista), a nie nieswoista.'
    explanation: 'Surowica dostarcza gotowych przeciwciał, które od razu neutralizują toksynę, ale po kilku tygodniach ulegają rozkładowi i nie aktywują tworzenia własnych komórek pamięci.'
  - question: 'Czym różni się odpowiedź immunologiczna wtórna od pierwotnej przy kontakcie z tym samym patogenem?'
    options:
      - text: 'Odpowiedź wtórna przebiega szybciej i osiąga wielokrotnie wyższe stężenie przeciwciał dzięki obecności komórek pamięci.'
        correct: true
      - text: 'W odpowiedzi wtórnej nie biorą udziału żadne przeciwciała ani limfocyty.'
        feedback: 'Przeciwnie – w odpowiedzi wtórnej limfocyty pamięci błyskawicznie dzielą się i produkują ogromne ilości przeciwciał.'
      - text: 'Odpowiedź wtórna wymaga więcej czasu niż pierwotna, ponieważ przeciwciała są większe.'
        feedback: 'Czas utajenia w odpowiedzi wtórnej skraca się z ok. 7–14 dni do zaledwie 1–3 dni.'
    explanation: 'Komórki pamięci B i T utworzone podczas pierwszego kontaktu z antygenem (lub po szczepieniu) startują z dużej puli i natychmiast uruchamiają masywną produkcję przeciwciał.'
```

## Podsumowanie

- **Odporność wrodzona (nieswoista)** działa natychmiast poprzez bariery mechaniczne, chemiczne i biologiczne, fagocytozę, komórki NK, układ dopełniacza i stan zapalny, lecz nie tworzy pamięci immunologicznej.
- **Odporność nabyta (swoista)** obejmuje **odpowiedź komórkową** (limfocyty $\text{T}_c$ niszczące zakażone i nowotworowe komórki) oraz **odpowiedź humoralną** (komórki plazmatyczne z limfocytów B wydzielające swoiste przeciwciała).
- Limfocyty powstają w **szpiku kostnym** (gdzie dojrzewają limfocyty B), a limfocyty T dojrzewają w **grasicy**; spotkanie z antygenem zachodzi w narządach obwodowych (węzłach chłonnych, śledzionie, migdałkach).
- Przebieg obrony koordynują **mediatory**: **cytokiny** (interleukiny, interferony) oraz **białka ostrej fazy** (np. CRP wspomagające opsonizację).
- **Odporność czynna** (choroba lub szczepionka) angażuje własne limfocyty i daje trwałą **pamięć immunologiczną** (szybką odpowiedź wtórną), natomiast **odporność bierna** (łożysko, mleko matki, surowica) chroni natychmiast, lecz krótkotrwale.
