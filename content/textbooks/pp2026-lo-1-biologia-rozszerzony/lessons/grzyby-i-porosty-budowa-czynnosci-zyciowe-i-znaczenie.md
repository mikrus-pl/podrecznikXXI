---
title: 'Grzyby i porosty: budowa, czynności życiowe i znaczenie'
requirements: ["VII.1", "VII.2", "VII.3", "VII.4", "VII.5"]
minutes: 45
status: recenzja
goals:
  - 'scharakteryzujesz różnorodność morfologiczną grzybów i specyfikę ich budowy komórkowej,'
  - 'opiszesz odżywianie, oddychanie i rozmnażanie grzybów oraz zaplanujesz doświadczenie potwierdzające fermentację alkoholową drożdży,'
  - 'wyjaśnisz symbiotyczną budowę porostów oraz ich rolę jako organizmów pionierskich i bioindykatorów,'
  - 'omówisz drogi zakażenia i zasady profilaktyki grzybic oraz znaczenie grzybów w przyrodzie i gospodarce.'
keywords: [grzyby, chityna, glikogen, strzępki, grzybnia, mikoryza, fermentacja alkoholowa, drożdże, porosty, skala porostowa, grzybica]
---

## Dlaczego grzyby są bliżej spokrewnione ze zwierzętami niż z roślinami?

Grzyby i porosty spotykasz niemal codziennie: drożdże spulchniają ciasto chlebowe, pleśń pojawia się na zapomnianych owocach, borowiki wyrastają z leśnej ściółki, a szaro-zielone porosty pokrywają korę drzew i stare mury.

Choć grzyby nie przemieszczają się z miejsca na miejsce, badania biochemiczne i analizy DNA pokazały, że są bliżej spokrewnione ze zwierzętami niż z roślinami. Ta lekcja wyjaśni Ci, jak grzyby utrzymują lasy przy życiu, dlaczego porosty mierzą czystość powietrza oraz jak bezpiecznie postępować z żywnością i zapobiegać grzybicom.

```recap
title: Zanim zaczniesz – przypomnij sobie polisacharydy, fermentację i filogenezę
prompt: Rozwiń wybraną kartę, aby odświeżyć pojęcia z wcześniejszych lekcji kursu.
tabs:
  - label: Chityna i glikogen
    text: 'Grzyby magazynują jako materiał zapasowy **glikogen** (jak zwierzęta, a nie skrobię jak rośliny), a ich ścianę komórkową buduje azotowy polisacharyd – **chityna**.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/weglowodany-lipidy-bialka-i-kwasy-nukleinowe
    linkLabel: 'Wróć do lekcji o węglowodanach'
  - label: Fermentacja alkoholowa drożdży
    text: 'W warunkach beztlenowych komórki drożdży rozkładają glukozę do etanolu i dwutlenku węgla, uzyskując 2 cząsteczki ATP bez udziału mitochondriów.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/fermentacja-bilans-energetyczny-glukoneogeneza-i-glikogenoliza
    linkLabel: 'Wróć do lekcji o fermentacji'
  - label: Kladogram i supergrupa Opisthokonta
    text: 'Współczesna systematyka opiera się na filogenezie: grzyby i zwierzęta mają wspólnego przodka i tworzą razem wielką supergrupę *Opisthokonta*.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/kladogramy-grupy-filogenetyczne-i-rangi-taksonomiczne
    linkLabel: 'Wróć do lekcji o kladogramach'
```

## Różnorodność morfologiczna grzybów

Grzyby to cudzożywne eukarionty pozbawione chloroplastów i niezdolne do fotosyntezy. W przeciwieństwie do roślin mają ścianę komórkową z **chityny** (a nie celulozy) i gromadzą **glikogen** (a nie skrobię). Nie wytwarzają też prawdziwych tkanek, lecz wykazują trzy główne formy budowy ciała:

- **Grzyby jednokomórkowe:** np. **drożdże**, tworzące owalne, pojedyncze komórki z chitynową ścianą, dużym jądrem i wakuolą.
- **Grzyby strzępkowe (plechowe) o strzępkach komórczakowych:** wielojądrowe, nitkowate komórki (**strzępki**) pozbawione poprzecznych ścian komórkowych, typowe m.in. dla pleśniaka białego (*Mucor*).
- **Grzyby o strzępkach podzielonych przegrodami (septami):** poprzeczne ściany dzielą strzępkę na odcinki jedno- lub dwujądrowe, a pory umożliwiają przepływ cytoplazmy. Rozległa sieć strzępek tworzy właściwe ciało grzyba (**grzybnię**), a gęsto splecione strzępki w **owocniku** budują **nibytkankę (plektenchymę)** – nie jest to prawdziwa tkanka roślinna ani zwierzęca.

```scene
model: biologia/budowa-grzybow
title: Budowa grzyba kapeluszowego i mikoryza
caption: 'Przekrój przez grzyba kapeluszowego w glebie. Zwróć uwagę na rozległą grzybnię ze strzępek, zarodniki opadające z blaszek oraz włącz przełącznik „Mikoryza”, aby zobaczyć współpracę strzępek z korzeniami drzewa.'
height: 480
start: steps
params: { widok: kapeluszowy, mikoryza: false, koniec: false }
steps:
  - title: Grzybnia w podłożu i owocnik nad ziemią
    text: 'Pod powierzchnią gleby rozciąga się właściwe ciało grzyba – **grzybnia** złożona z cienkich strzępek. Nad ziemię wyrasta **owocnik** (trzon i kapelusz), którego rolą jest rozsiewanie zarodników.'
    state: { widok: kapeluszowy, mikoryza: false, koniec: false }
    focus: grzybnia
  - title: Strzępki z przegrodami i uwalnianie zarodników
    text: 'W powiększeniu widać strzępki podzielone przegrodami (septami). Na spodzie kapelusza (na **blaszkach** lub w rurkach) powstają miliony drobnych **zarodników** przenoszonych przez wiatr.'
    state: { widok: kapeluszowy, mikoryza: false, koniec: true }
    focus: zarodniki
  - title: Mikoryza – obustronna korzyść z drzewem
    text: 'Strzępki grzybni oplatają **korzenie** drzewa. Grzyb wielokrotnie zwiększa powierzchnię chłonną i dostarcza roślinie wodę z solami mineralnymi, a w zamian otrzymuje produkty fotosyntezy (cukry).'
    state: { widok: kapeluszowy, mikoryza: true, koniec: false }
    focus: wymiana
parts:
  - id: kapelusz
    name: Kapelusz
    text: 'Górna część owocnika chroniąca warstwę zarodnikonośną przed deszczem.'
  - id: blaszki
    name: Blaszki (hymenofor)
    text: 'Zwiększają powierzchnię dolnej strony kapelusza, na której dojrzewają zarodniki.'
  - id: trzon
    name: Trzon
    text: 'Unosi kapelusz nad ściółkę, co ułatwia wywiewanie zarodników przez ruchy powietrza.'
  - id: grzybnia
    name: Grzybnia
    text: 'Rozległa sieć strzępek przerastająca glebę lub drewno; odpowiada za trawienie zewnętrzne i wchłanianie pokarmu.'
  - id: strzepki
    name: Strzępki pod mikroskopem
    text: 'Nitkowate elementy ciała grzyba otoczone chitynową ścianą komórkową.'
  - id: zarodniki
    name: Zarodniki
    text: 'Komórki służące do rozprzestrzeniania się grzyba i powstawania nowych grzybni.'
  - id: korzenie
    name: Korzenie drzewa
    text: 'Zyskują dzięki strzępkom znacznie lepszy dostęp do wody i jonów mineralnych (np. fosforanów).'
  - id: wymiana
    name: Wymiana mikoryzowa
    text: 'Dwukierunkowy transport: woda i sole mineralne płyną do drzewa, a cukry z fotosyntezy do grzyba.'
controls:
  - { id: mikoryza, label: Pokaż mikoryzę, type: toggle, value: false }
  - { id: koniec, label: Pokaż wysypane zarodniki, type: toggle, value: false }
```

## Czynności życiowe grzybów i doświadczenie z fermentacją drożdży

Wszystkie grzyby są **heterotrofami** prowadzącymi **trawienie zewnętrzne**. Ich strzępki wydzielają na zewnątrz enzymy trawienne (rozkładające m.in. celulozę i ligninę drewna), a potem wchłaniają proste związki organiczne całą powierzchnią.

Ze względu na źródło pokarmu wyróżniamy **saprobionty** (grzyby rozkładające martwą materię organiczną, a nie żywych gospodarzy), **pasożyty** oraz **symbionty**. Najważniejszą symbiozą grzybów z roślinami jest **mikoryza** – obustronnie korzystna współpraca strzępek grzybni z korzeniami drzew. Grzyb dostarcza wodę i sole mineralne w zamian za cukry z fotosyntezy, więc mikoryza nie jest pasożytnictwem grzyba na roślinie.

Większość grzybów oddycha **tlenowo**. Wyjątkową elastyczność wykazują **drożdże** (*Saccharomyces cerevisiae*), które w obecności tlenu oddychają tlenowo, a bez tlenu przeprowadzają **fermentację alkoholową**. Jest to beztlenowy rozkład glukozy w cytoplazmie do etanolu i $\text{CO}_2$, dający tylko 2 ATP zamiast wydajnego oddychania mitochondrialnego.

$$
\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 + \text{energia (2 ATP)}
$$

```reveal
title: 'Doświadczenie: wykazywanie fermentacji alkoholowej u drożdży'
prompt: 'Zaplanuj proste doświadczenie szkolne wykazujące, że żywe drożdże w warunkach beztlenowych przeprowadzają fermentację alkoholową z wydzielaniem dwutlenku węgla. Określ próbę badawczą, próbę kontrolną oraz przewidywany wynik i wniosek.'
hint: 'Zastanów się, jak wykluczyć wpływ samego cukru lub samej temperatury (próba kontrolna) oraz jak potwierdzić, że wydzielany gaz to właśnie $\text{CO}_2$.'
steps:
  - label: 'Zestawienie próby badawczej i próby kontrolnej'
    eq: '\text{Próba badawcza: żywe drożdże} + \text{roztwór glukozy (35 }^\circ\text{C)}'
    op: 'Dobór próby kontrolnej'
    why: 'Aby udowodnić, że gaz pochodzi z metabolizmu żywych drożdży, w próbie kontrolnej zmieniamy tylko jeden czynnik – używamy drożdży zabitych przez zagotowanie (albo nie dodajemy cukru).'
  - label: 'Próba kontrolna i izolacja tlenu'
    eq: '\text{Próba kontrolna: zagotowane (martwe) drożdże} + \text{roztwór glukozy (35 }^\circ\text{C)}'
    op: 'Wykrycie wydzielanego gazu'
    why: 'Obie kolby zamykamy korkiem z rurką odprowadzającą gaz do probówek z klarowną wodą wapienną ($\text{Ca(OH)}_2$) albo nakładamy na szyjki baloniki.'
  - label: 'Obserwacja i reakcja potwierdzająca CO₂'
    eq: '\text{Ca(OH)}_2 + \text{CO}_2 \longrightarrow \text{CaCO}_3\downarrow + \text{H}_2\text{O}'
    note: 'W próbie badawczej pojawia się piana, balonik napełnia się gazem, woda wapienna mętnieje od osadu $\text{CaCO}_3$, a w kolbie czuć zapach etanolu. W próbie kontrolnej brak zmian.'
final: '\text{Wniosek: żywe drożdże rozkładają cukier w fermentacji alkoholowej, wytwarzając etanol i CO}_2.'
result: 'Próba kontrolna z martwymi drożdżami dowodzi, że wydzielanie $\text{CO}_2$ i powstawanie alkoholu jest efektem procesów enzymatycznych żywych komórek, a nie reakcji chemicznej samej glukozy.'
```

Grzyby rozmnażają się **bezpłciowo** (pączkowanie u drożdży, fragmentacja grzybni, zarodniki bezpłciowe powstające mitotycznie) oraz **płciowo** (z wytworzeniem zarodników płciowych po mejozie, np. w workach u workowców lub na podstawkach u podstawczaków).

```scene
model: biologia/trawienie-grzyba
title: Co może przejść do wnętrza strzępki?
experiment: Ustaw cztery cięcia. Ile jednostek jest jeszcze połączonych? Ile uwolni się po ostatnim cięciu?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Cięcia od lewej
    min: 0
    max: 5
    step: 1
    value: 0
steps:
  - title: Za duża cząsteczka
    text: Na zewnątrz jest łańcuch sześciu jednostek. Przyjmijmy, że białka w błonie przenoszą tylko pojedyncze jednostki. Ile wiązań widzisz między nimi?
    state:
      wartosc: 0
  - title: Dwa cięcia
    text: Grzyb wydziela enzymy. W naszym przykładzie odcinają po jednej jednostce od lewego końca łańcucha. Każdą uwolnioną jednostkę od razu przenosimy przez błonę.
    state:
      wartosc: 2
  - title: Pięć cięć, sześć jednostek
    text: Ostatnie wiązanie łączyło dwie jednostki. Teraz obie mogą wejść do strzępki. Wszystkie cięcia odbyły się na zewnątrz, a pobranie produktów to osobny proces.
    state:
      wartosc: 5
```

## Porosty – organizmy symbiotyczne i bioindykatory powietrza

**Porosty** to złożone organizmy symbiotyczne, a nie rośliny (mchy) ani pasożyty drzew, na których korze rosną. Zależność między partnerami ma charakter mutualizmu lub kontrolowanego pasożytnictwa grzyba na glonie (helotyzmu). Ich ciało (plecha) składa się z dwóch komponentów:

- **Mykobiont (grzyb – najczęściej workowiec):** tworzy szkielet plechy ze strzępek, przytwierdza porost do podłoża chwytnikami, magazynuje wodę z solami mineralnymi i osłania partnera przed wysychaniem oraz nadmiarem promieniowania UV.
- **Fotobiont (jednokomórkowa zielenica lub sinica):** przeprowadza fotosyntezę i dostarcza grzybowi cukrów (a w przypadku sinic także związanych związków azotu).

Dzięki takiej współpracy porosty zasiedlają skrajnie ubogie siedliska (nagie skały, korę drzew, dachy, tundrę) jako **organizmy pionierskie**, zapoczątkowując powstawanie gleby. Są jednocześnie niezwykle wrażliwe na dwutlenek siarki ($\text{SO}_2$), ponieważ chłoną wodę i gazy całą powierzchnią plechy bez warstwy ochronnej. Wykorzystuje się je jako wskaźniki czystości powietrza w **skali porostowej**.

```scene
model: biologia/porosty-i-miasto
title: Skala porostowa – porosty jako bioindykatory stężenia SO₂
caption: 'Przesuwaj suwak stężenia dwutlenku siarki i obserwuj kolejność zanikania plech porostów o różnej budowie: krzaczkowatych, listkowatych i skorupiastych.'
height: 480
start: steps
params: { widok: porosty, so2: 10 }
steps:
  - title: Czyste powietrze – porosty krzaczkowate
    text: 'Przy minimalnym stężeniu $\text{SO}_2$ (strefy VI–VII) na korze i gałązkach rosną najbardziej wrażliwe **porosty krzaczkowate** (np. brodaczki), obok listkowatych i skorupiastych.'
    state: { widok: porosty, so2: 10 }
    focus: krzaczkowate
  - title: Umiarkowane zanieczyszczenie – tylko listkowate i skorupiaste
    text: 'Gdy stężenie $\text{SO}_2$ rośnie (strefy IV–V), plechy krzaczkowate o dużej powierzchni styku z powietrzem giną. Przetrwają mniej wrażliwe **porosty listkowate** i skorupiaste.'
    state: { widok: porosty, so2: 40 }
    focus: listkowate
  - title: Silne zanieczyszczenie – pustynia porostowa
    text: 'Przy bardzo wysokim stężeniu $\text{SO}_2$ (strefa I) giną nawet najbardziej odporne **porosty skorupiaste**. Na korze pozostaje jedynie zielony nalot wolno żyjących glonów.'
    state: { widok: porosty, so2: 92 }
    focus: skala
parts:
  - id: kora
    name: Kora drzewa
    text: 'Podłoże, do którego porosty przytwierdzają się chwytnikami (nie pobierają soków z drzewa – nie są jego pasożytami).'
  - id: glony
    name: Nalot wolnych glonów
    text: 'Pozostaje na korze w strefie I (pustyni porostowej), gdy porosty nie mogą już przetrwać.'
  - id: skorupiaste
    name: Porosty skorupiaste
    text: 'Ciasno przylegają do podłoża; są najbardziej odporne na zanieczyszczenia powietrza (strefy II–III).'
  - id: listkowate
    name: Porosty listkowate
    text: 'Mają postać spłaszczonych płatów; wskazują powietrze umiarkowanie zanieczyszczone lub dość czyste (strefy IV–V).'
  - id: krzaczkowate
    name: Porosty krzaczkowate
    text: 'Rozgałęzione lub zwisające plechy o największej powierzchni chłonnej; rosną wyłącznie w bardzo czystym powietrzu (strefy VI–VII).'
  - id: skala
    name: Skala porostowa
    text: 'Siedmiostopniowa skala bioindykacyjna łącząca obecność typów plech ze średnim stężeniem $\text{SO}_2$.'
controls:
  - { id: so2, label: 'Stężenie SO₂ (skala umowna)', type: slider, min: 0, max: 100, step: 2, value: 10 }
```

## Grzybice człowieka – drogi zakażenia i profilaktyka

Choć większość grzybów jest dla nas pożyteczna lub obojętna, niektóre gatunki wywołują uciążliwe, a czasem groźne zakażenia zwane **grzybicami (mikozami)**.

| rodzaj grzybicy | główna droga zakażenia i czynniki ryzyka | zasady profilaktyki |
|---|---|---|
| **grzybice skóry i paznokci** | kontakt bezpośredni ze skórą chorego lub pośredni przez wilgotne posadzki (baseny, prysznice, siłownie), wspólne ręczniki i obuwie | noszenie klapek na basenach, dokładne osuszanie przestrzeni między palcami, przewiewne obuwie, korzystanie wyłącznie z własnych ręczników i cążek |
| **grzybice narządów płciowych** (np. kandydoza) | namnożenie grzybów drożdżopodobnych (*Candida*) po antybiotykoterapii niszczącej naturalną mikrobiotę, kontakty płciowe, noszenie wilgotnej syntetycznej bielizny | stosowanie probiotyków podczas antybiotykoterapii, przewiewna bawełniana bielizna, właściwa higiena intymna, leczenie obojga partnerów |
| **grzybice płuc** (np. aspergiloza) | wdychanie zarodników grzybów pleśniowych (np. *Aspergillus*) z zawilgoconych, zagrzybionych budynków lub gnijącej materii organicznej (ryzyko szczególnie wysokie przy obniżonej odporności) | sprawna wentylacja i osuszanie pomieszczeń, usuwanie ognisk pleśni ze ścian, unikanie kontaktu ze spleśniałym sianem i żywnością |

## Znaczenie grzybów w przyrodzie i dla człowieka

Grzyby odgrywają w biosferze i gospodarce rolę trudną do przecenienia:

- **Obieg materii i mikoryza:** jako destruenci rozkładają odporne polimery roślinne (ligninę i celulozę), a dzięki mikoryzie wspierają wzrost około 90% gatunków roślin lądowych.
- **Przemysł spożywczy i farmaceutyczny:** drożdże umożliwiają wypiek pieczywa i produkcję napojów fermentowanych, a szlachetne pleśnie służą do wyrobu serów. Z pędzlaka (*Penicillium*) wyizolowano pierwszy antybiotyk – **penicylinę**, a inne grzyby dostarczają leków immunosupresyjnych stosowanych po przeszczepach.
- **Zagrożenia:** grzyby pasożytnicze niszczą uprawy rolne (rdze zbóż, głownie, sporysz), a śmiertelnie trujące gatunki leśne (np. muchomor sromotnikowy) mogą uszkodzić wątrobę. Pleśnie psują żywność i wydzielają silnie rakotwórcze **mykotoksyny** (np. aflatoksyny) – spleśniałego produktu nie wolno odkrawać, trzeba wyrzucić całość!

## Sprawdź się

```quiz
title: Grzyby i porosty
questions:
  - question: 'Który zestaw cech komórkowych jest charakterystyczny dla grzybów?'
    options:
      - text: 'ściana komórkowa z chityny, glikogen jako materiał zapasowy oraz brak chloroplastów'
        correct: true
      - text: 'ściana komórkowa z celulozy, skrobia jako materiał zapasowy oraz obecność chloroplastów'
        feedback: 'To zestaw cech komórek roślinnych, a nie grzybowych.'
      - text: 'ściana komórkowa z mureiny oraz brak jądra komórkowego'
        feedback: 'Ściana z mureiny i brak jądra to cechy bakterii; grzyby są eukariontami ze ścianą chitynową.'
    explanation: 'Komórki grzybów to komórki eukariotyczne o ścianie chitynowej, cudzożywne (bez chloroplastów) i magazynujące glikogen.'
  - question: 'Dlaczego w doświadczeniu badającym fermentację alkoholową drożdży niezbędna jest próba kontrolna (np. z zagotowanymi drożdżami i roztworem glukozy)?'
    options:
      - text: 'Pozwala potwierdzić, że wydzielanie CO₂ jest wynikiem aktywności metabolicznej żywych drożdży, a nie samorzutnego rozpadu glukozy w ciepłej wodzie.'
        correct: true
      - text: 'Służy do wytworzenia większej ilości etanolu w krótszym czasie.'
        feedback: 'Zagotowane drożdże są martwe i nie wytwarzają etanolu; ich rolą jest weryfikacja wpływu czynnika badanego.'
      - text: 'Umożliwia drożdżom przeprowadzenie fotosyntezy w ciemności.'
        feedback: 'Drożdże są grzybami cudzożywnymi i w ogóle nie przeprowadzają fotosyntezy.'
    explanation: 'Próba kontrolna różni się od badawczej wyłącznie brakiem aktywnego czynnika badanego (żywych komórek drożdży), co pozwala poprawnie wnioskować o przyczynie zjawiska.'
  - question: 'Jaką rolę pełni grzyb (mykobiont), a jaką glon lub sinica (fotobiont) w plesze porostu?'
    options:
      - text: 'Grzyb dostarcza wody z solami mineralnymi i chroni przed wysychaniem, a glon lub sinica wytwarza związki organiczne w fotosyntezie.'
        correct: true
      - text: 'Grzyb przeprowadza fotosyntezę, a glon wchłania związki mineralne z kory drzewa.'
        feedback: 'Grzyby nie mają chloroplastów i nie potrafią fotosyntetyzować – to zadanie fotobiontu (glonu lub sinicy).'
      - text: 'Oba komponenty pasożytują na łyku drzewa, pobierając z niego sacharozę.'
        feedback: 'Porosty wykorzystują korę wyłącznie jako podłoże do przyczepu i nie pobierają pokarmu z drzewa.'
    explanation: 'Symbioza w poroście łączy zdolność strzępek grzyba do chłonięcia wody i ochrony z autotrofizmem fotobiontu.'
  - question: 'Dlaczego w strefie silnego zanieczyszczenia powietrza dwutlenkiem siarki najpierw zanikają porosty krzaczkowate, a najdłużej utrzymują się skorupiaste?'
    options:
      - text: 'Porosty krzaczkowate mają największą powierzchnię styku z powietrzem w stosunku do objętości, więc najszybciej chłoną toksyczny SO₂.'
        correct: true
      - text: 'Porosty krzaczkowate nie zawierają fotobiontu, więc giną z braku światła.'
        feedback: 'Wszystkie typy plech porostów zawierają zarówno grzyba, jak i fotobiont.'
      - text: 'Porosty skorupiaste mają grube korzenie pobierające czystą wodę spod ziemi.'
        feedback: 'Porosty nie mają korzeni; wchłaniają wodę z deszczu i pary wodnej całą powierzchnią plechy.'
    explanation: 'Im bardziej rozbudowana i odstająca od podłoża plecha, tym intensywniej pochłania zanieczyszczenia gazowe z powietrza, co leży u podstaw skali porostowej.'
```

## Podsumowanie

- **Grzyby** to cudzożywne eukarionty bez prawdziwych tkanek, mające ścianę komórkową z **chityny** i magazynujące **glikogen**; występują jako formy jednokomórkowe (drożdże) lub strzępkowe (grzybnia ze strzępek komórczakowych lub podzielonych przegrodami).
- Grzyby prowadzą **trawienie zewnętrzne** (saprobionty, pasożyty, symbionty mikoryzowe); większość oddycha tlenowo, a drożdże potrafią przeprowadzać **fermentację alkoholową** z wydzielaniem $\text{CO}_2$ i etanolu.
- **Porosty** to symbiotyczne organizmy zbudowane ze strzępek grzyba (mykobiont) i komórek glonu lub sinicy (fotobiont); pełnią rolę organizmów pionierskich oraz bioindykatorów stężenia $\text{SO}_2$ w skali porostowej.
- Profilaktyka **grzybic** (skóry, narządów płciowych, płuc) opiera się na higienie, ograniczaniu wilgoci, ochronie naturalnej mikrobioty oraz wentylacji pomieszczeń; w gospodarce grzyby dają żywność i antybiotyki, lecz pleśnie wytwarzają też groźne mykotoksyny.
