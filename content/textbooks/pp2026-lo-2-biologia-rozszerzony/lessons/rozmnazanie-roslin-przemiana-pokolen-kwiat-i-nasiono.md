---
title: "Rozmnażanie roślin: przemiana pokoleń, kwiat, nasiono i owoc"
kind: lekcja
requirements: ["IX.5.1", "IX.5.2", "IX.5.3", "IX.5.4", "IX.5.5", "IX.5.6"]
minutes: 55
status: recenzja
goals:
  - porównasz przemianę pokoleń mchów, widłakowych, skrzypowych, paprociowych, nagonasiennych i okrytonasiennych na podstawie schematów,
  - wymienisz sposoby rozmnażania bezpłciowego roślin oraz ocenisz ich znaczenie w przyrodzie i ogrodnictwie,
  - opiszesz budowę kwiatu roślin nasiennych oraz wykażesz związek budowy kwiatu okrytonasiennych ze sposobem zapylania,
  - wyjaśnisz mechanizm podwójnego zapłodnienia, powstawania nasion i owoców oraz związek budowy owocu ze sposobem rozprzestrzeniania się roślin.
keywords: [przemiana pokoleń, gametofit, sporofit, rozmnażanie wegetatywne, budowa kwiatu, owadopylność, wiatropylność, podwójne zapłodnienie, bielmo wtórne, owocnia, rozsiewanie nasion]
---

## Dlaczego w lesie nigdy nie zobaczysz kwiatów paproci, a sosna zrzuca chmury żółtego pyłku zamiast wabić pszczoły?

Wiosną żółty pyłek sosny osiada na szybach samochodów i kałużach, w sadach pszczoły oblatują kwitnące jabłonie, a latem z tych samych kwiatów zbierasz wiśnie, jabłka i ziarna zbóż. Tymczasem legendarnego kwiatu paproci nikt nigdy nie znajdzie, ponieważ paprocie należą do roślin zarodnikowych i w ogóle nie tworzą kwiatów ani nasion.

Zrozumienie rozmnażania roślin wyjaśnia, jak ewolucja uniezależniła zapłodnienie od kropli deszczu i dlaczego rośliny okrytonasienne zdominowały niemal wszystkie lądy. Wiedzę o budowie nasienia i bielma wykorzystasz od razu w kolejnej lekcji o kiełkowaniu i fitohormonach, a także w genetyce, rolnictwie i sadownictwie.

```recap
title: Zanim zaczniesz – odśwież mejozę, mitozę i grupy roślin lądowych
prompt: Aby bezbłędnie śledzić zmiany ploidalności (1n, 2n, 3n) w przemianie pokoleń i podwójnym zapłodnieniu, możesz odświeżyć wybraną lekcję.
tabs:
  - label: Mejoza i zmienność genetyczna
    text: 'Mejoza redukuje liczbę chromosomów z 2n do 1n i zwiększa zmienność genetyczną – u roślin tworzy haploidalne zarodniki (spory).'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/mejoza-crossing-over-i-zmiennosc-genetyczna
    linkLabel: Wróć do mejozy (LO klasa 1)
  - label: Mitoza i podziały komórek
    text: 'Mitoza zachowuje stałą liczbę chromosomów (1n → 1n lub 2n → 2n), dlatego u roślin to właśnie mitoza wytwarza gamety na gametoficie.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/cykl-komorkowy-mitoza-i-apoptoza
    linkLabel: Wróć do mitozy (LO klasa 1)
  - label: Przegląd grup roślin lądowych
    text: 'Ewolucja roślin biegła od uzależnionych od wilgoci mchów i paprotników aż po rośliny nagonasienne i okrytonasienne.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/rosliny-wodne-i-wyjscie-na-lad
    linkLabel: Wróć do wyjścia roślin na ląd
  - label: Rozprzestrzenianie nasion
    text: 'Owoce i nasiona korzystają z czterech głównych dróg podróży: wiatru, zwierząt, wody oraz mechanizmów samorzutnego wyrzucania.'
    link: /lekcja/pp2025-sp-5-biologia/rozprzestrzenianie-nasion
    linkLabel: Wróć do rozsiewania nasion (klasa V)
```

## Przemiana pokoleń: jedno wspólne prawo, cztery etapy ewolucji

W cyklu rozwojowym wszystkich roślin lądowych zachodzi **heteromorficzna przemiana pokoleń** – regularne następowanie po sobie dwóch różnych pokoleń tej samej rośliny. Nie jest to przeobrażenie jednego osobnika jak u owadów, lecz następstwo pokolenia płciowego i bezpłciowego:

- **Gametofit ($1n$)** to pokolenie haploidalne (płciowe) wytwarzające gamety (komórki jajowe i plemniki lub komórki plemnikowe) w drodze **mitozy**. W przeciwieństwie do zwierząt u roślin gamety nigdy nie powstają w mejozie.
- **Sporofit ($2n$)** to pokolenie diploidalne (bezpłciowe) rozwijające się z zygoty ($2n$), które nie jest osobnym gatunkiem, lecz drugą fazą cyklu tej samej rośliny. W jego zarodniach w drodze **mejozy** powstają haploidalne **zarodniki ($1n$)** dające początek kolejnemu gametofitowi.

```derivation
title: Ogólny schemat przemiany pokoleń i zmian ploidalności u roślin
task: '\text{Sporofit } (2n) \;\longrightarrow\; \text{Zarodniki } (1n) \;\longrightarrow\; \text{Gametofit } (1n) \;\longrightarrow\; \text{Gamety } (1n) \;\longrightarrow\; \text{Zygota } (2n)'
idea: 'U wszystkich roślin lądowych redukcja liczby chromosomów (mejoza) zachodzi podczas tworzenia zarodników, natomiast gamety powstają przez mitozę na haploidalnym gametoficie.'
steps:
  - eq: '\text{Sporofit } (2n) \xrightarrow{\text{mejoza w zarodniach}} \text{zarodniki } (1n)'
    op: 'Zarodniki kiełkują i dzielą się mitotycznie, tworząc pokolenie płciowe'
    why: 'Mejoza zmniejsza liczbę chromosomów z $2n$ do $1n$ i wprowadza zmienność genetyczną (crossing-over, losowa segregacja).'
  - eq: '\text{Zarodnik } (1n) \xrightarrow{\text{mitoza}} \text{Gametofit } (1n) \xrightarrow{\text{mitoza w gametangiach}} \text{gamety } (1n)'
    op: 'Komórki rozrodcze łączą się podczas zapłodnienia'
    why: 'Skoro gametofit jest już haploidalny ($1n$), może wytwarzać gamety ($1n$) wyłącznie przez mitozę.'
  - eq: '\text{Gameta męska } (1n) + \text{komórka jajowa } (1n) \xrightarrow{\text{zapłodnienie}} \text{zygota } (2n) \xrightarrow{\text{mitoza}} \text{Sporofit } (2n)'
    op: 'Zygota przywraca diploidalność i daje początek nowemu sporofitowi'
final: '\text{Mejoza } (2n \to 1n) \text{ tworzy zarodniki}; \quad \text{Mitoza } (1n \to 1n) \text{ tworzy gamety}'
result: 'Ten sam schemat obowiązuje od mchu po jabłoń – w toku ewolucji zmienia się tylko to, które pokolenie dominuje wielkością i samodzielnością.'
```

### Porównanie przemiany pokoleń w głównych grupach roślin

W toku podboju lądu zachodził wyraźny trend ewolucyjny: **stopniowa redukcja gametofitu oraz coraz silniejsza dominacja diploidalnego sporofitu**, połączona z uniezależnieniem zapłodnienia od wody.

| Grupa roślin | Pokolenie dominujące | Postać gametofitu ($1n$) | Postać sporofitu ($2n$) | Zapłodnienie i rozmnażanie |
|---|---|---|---|---|
| **Mchy** (np. płonnik) | **gametofit ($1n$)** | samodzielna, zielona ulistniona łodyżka z chwytnikami (z zarodnika wyrasta najpierw nitkowaty **splątek**) | niesamodzielny, wyrasta na gametoficie: **stopa, seta (trzonek) i puszka (zarodnia)** | **zależne od wody** (uwiciowe plemniki płyną do rodni); rozsiewane są zarodniki |
| **Paprociowe, widłakowe, skrzypowe** | **sporofit ($2n$)** | drobne, krótkotrwałe **przedrośle** (u paproci zielone i sercowate; u wielu widłaków podziemne, mikoryzowe) | samodzielna, duża roślina z korzeniami, łodygą (kłączem) i liśćmi; zarodnie pod liśćmi lub w kłosach | **zależne od wody** (uwiciowe plemniki); u większości jednakozarodnikowość (rzadziej różnozarodnikowość) |
| **Nagonasienne** (np. sosna) | **sporofit ($2n$)** | silnie zredukowany, niesamodzielny: męski – **ziarno pyłku** (z łagiewką); żeński – wielokomórkowy **woreczek zalążkowy (bielmo pierwotne $1n$)** z rodniami w odkrytym zalążku | okazałe drzewo lub krzew z kwiatami rozdzielnopłciowymi w szyszkach (różnozarodnikowe) | **niezależne od wody** (pyłek niesie wiatr, łagiewka dostarcza nieruchome komórki plemnikowe); pojedyncze zapłodnienie; **nagie nasiona** |
| **Okrytonasienne** (np. jabłoń) | **sporofit ($2n$)** | skrajnie zredukowany: męski – **3-komórkowe ziarno pyłku** (komórka wegetatywna + 2 plemnikowe); żeński – **7-komórkowy (8-jądrowy) woreczek zalążkowy** w zalążni | roślina zielna, krzew lub drzewo z kwiatami | **niezależne od wody** (łagiewka pyłkowa); **podwójne zapłodnienie**; nasiona ukryte w **owocu** |

## Rozmnażanie bezpłciowe roślin

Obok rozmnażania płciowego rośliny powszechnie wykorzystują **rozmnażanie bezpłciowe**, w którym nie dochodzi do łączenia gamet, a potomstwo jest genetycznie identyczne z rośliną macierzystą (**klony**).

- **Przez zarodniki (spory)**: występuje u mchów, widłakowych, skrzypowych i paprociowych – z pojedynczej zarodni uwalniają się tysiące lekkich zarodników roznoszonych przez wiatr.
- **Rozmnażanie wegetatywne** (z fragmentów organów wegetatywnych):
  - naturalne: przez **rozłogi** (truskawka), **kłącza** (perz, kosaciec), **bulwy pędowe** (ziemniak), **cebule przybyszowe** (tulipan, czosnek) czy rozmnóżki na brzegach liści (żyworódka);
  - sztuczne (w ogrodnictwie i sadownictwie): przez **sadzonki** pędowe lub liściowe, **odkłady**, **szczepienie** szlachetnych odmian drzew owocowych na odpornych podkładkach oraz **mikrorozmnażanie in vitro** z komórek merystematycznych.

Rozmnażanie wegetatywne pozwala szybko skolonizować sprzyjające siedlisko i zachować cenne cechy odmiany uprawnej. Jego wadą jest brak zmienności rekombinacyjnej, przez co jednolita genetycznie plantacja jest bardziej podatna na nagły atak patogenu.

## Budowa kwiatu i związek ze sposobem zapylania

U **nagonasiennych** kwiaty są zawsze **rozdzielnopłciowe**, pozbawione okwiatu (płatków i działek) i skupione w szyszkowate kwiatostany. U sosny zwyczajnej kwiatostany męskie produkują ogromne ilości pyłku z dwoma pęcherzykami powietrznymi ułatwiającymi lot, a w kwiatostanach żeńskich na łuskach nasiennych leżą odkryte zalążki.

U **okrytonasiennych** kwiat jest skróconym pędem rozrodczym osadzonym na **dnie kwiatowym**. Typowy kwiat obupłciowy tworzą cztery okółki zmodyfikowanych liści:

1. **Kielich** (zielone **działki kielicha** chroniące pąk kwiatowy przed wysychaniem i uszkodzeniami).
2. **Korona** (barwne **płatki korony** wabiące zapylacze; u części gatunków, np. tulipana, kielich i korona nie są rozróżnialne – tworzą jednolity okwiat).
3. **Pręcikowie** – męskie organy rozrodcze; każdy **pręcik** składa się z **nitki** i **główki** złożonej z pylników wytwarzających ziarna pyłku.
4. **Słupkowie** – żeńskie organy rozrodcze; **słupek** tworzą **znamię** (odbiera pyłek), **szyjka** oraz dolna, rozdęta **zalążnia** skrywająca jeden lub wiele **zalążków**.

Kwiaty mogą być **obupłciowe** (mają i pręciki, i słupek, np. jabłoń, tulipan) albo **rozdzielnopłciowe** (mają tylko pręciki albo tylko słupki). Jeśli kwiaty męskie i żeńskie rosną na jednym osobniku (np. kukurydza, leszczyna, dąb), gatunek nazywamy **jednopiennym** – słowo to nie oznacza więc jednej płci, lecz jeden „pień” dla obu rodzajów kwiatów. Gdy kwiaty męskie i żeńskie występują na osobnych osobnikach (np. wierzba, pokrzywa, cis), gatunek jest **dwupienny**.

Obejrzyj budowę kwiatu jabłoni oraz różnicę między nagim nasieniem sosny a nasionami ukrytymi w owocu jabłoni.

```scene
model: biologia/rosliny-ladowe
title: 'Kwiat okrytonasiennych oraz porównanie nasion nagich i okrytych'
caption: 'Przełączaj widok pod lupą między kwiatem jabłoni, przekrojem owocu, łuską sosny oraz szkicem porównawczym.'
height: 470
start: steps
params: { widok: lupa, okaz: kwiat }
controls:
  - id: okaz
    label: Okaz pod lupą
    type: choice
    value: kwiat
    options:
      - { value: kwiat, label: kwiat jabłoni }
      - { value: owoc, label: przekrój jabłka }
      - { value: luska, label: łuska szyszki sosny }
      - { value: szkic, label: porównanie nasion }
steps:
  - title: 'Okwiat – ochrona pąka i reklama dla owadów'
    text: 'Zielone **działki kielicha** osłaniają młody pąk, a jasne **płatki korony** jabłoni wabią pszczoły i trzmiele do wnętrza kwiatu.'
    focus: platki
    state: { widok: lupa, okaz: kwiat }
  - title: 'Pręciki i słupek – serce kwiatu'
    text: 'Liczne **pręciki** otaczają centralny **słupek**, w którego zalążni bezpiecznie leżą zalążki. Owad sięgający po nektar ociera się o pylniki i przenosi pyłek na znamię innego kwiatu.'
    focus: slupek
    state: { widok: lupa, okaz: kwiat }
  - title: 'Z zalążków powstają nasiona, a z zalążni i dna – owoc'
    text: 'W przekroju jabłka widać pięć komór gniazda nasiennego z ciemnobrązowymi nasionami, otoczonych soczystą **owocnią** (u jabłoni współtworzoną przez zrośnięte dno kwiatowe).'
    focus: owocnia
    state: { widok: lupa, okaz: owoc }
  - title: 'Zestawienie: nagie nasiono sosny kontra okryte nasiono jabłoni'
    text: 'U sosny nasiona leżą odkryte na zdrewniałej łusce szyszki i lecą na skrzydełku. U jabłoni są chronione przez soczysty owoc, który zachęca zwierzęta do ich rozsiewania.'
    focus: nasiono
    state: { widok: lupa, okaz: szkic }
parts:
  - id: platki
    name: Płatki korony
    text: 'Barwne elementy okwiatu sygnalizujące owadom obecność nektaru i pyłku.'
  - id: dzialki
    name: Działki kielicha
    text: 'Zewnętrzne, zielone elementy okwiatu osłaniające pąk kwiatowy.'
  - id: preciki
    name: Pręciki
    text: 'Męskie elementy kwiatu wytwarzające ziarna pyłku w pylnikach.'
  - id: slupek
    name: Słupek z zalążnią
    text: 'Żeński element kwiatu: znamię chwyta pyłek, a zalążnia chroni zalążki i tworzy po zapłodnieniu owocnię.'
  - id: owocnia
    name: Owocnia
    text: 'Ściana owocu chroniąca nasiona i ułatwiająca ich rozprzestrzenianie.'
  - id: gniazdo
    name: Gniazdo nasienne
    text: 'Wewnętrzna część owocu zawierająca komory z nasionami.'
  - id: luska
    name: Łuska nasienna szyszki
    text: 'Zdrewniała łuska nagonasiennych, na której leżą nieosłonięte (nagie) nasiona.'
  - id: nasiono
    name: Nasiono
    text: 'Zawiera diploidalny zarodek, tkankę zapasową (bielmo lub liścienie) i ochronną łupinę nasienną.'
```

### Kwiaty owadopylne kontra wiatropylne

Sposób przenoszenia pyłku (zapylania) odcisnął wyraźne piętno na budowie kwiatów roślin okrytonasiennych:

| Cecha kwiatu | Rośliny owadopylne (np. jabłoń, rzepak, szałwia) | Rośliny wiatropylne (np. brzoza, leszczyna, żyto, trawy) |
|---|---|---|
| **Okwiat** | duży, jaskrawo zabarwiony (często z wzorami widocznymi w UV) | silnie zredukowany, niepozorny, zielonkawy lub brak okwiatu |
| **Zapach i nektar** | wydzielają słodki nektar (w nektarnikach) i intensywny zapach | brak nektaru i brak zapachu |
| **Pyłek** | większy, lepki lub pokryty kolcami (łatwo przyczepia się do owadów), produkowany w umiarkowanej ilości | drobny, gładki, suchy i lekki, produkowany w **ogromnych ilościach** |
| **Pręciki i znamię słupka** | pręciki i znamię ukryte wewnątrz korony na drodze owada do nektaru | długie, zwisające nitki pręcików wystawione na wiatr; duże, **pierzaste znamiona** wyłapujące pyłek z powietrza |
| **Pora kwitnienia drzew** | często równocześnie z liśćmi lub po ich rozwinięciu | u drzew (leszczyna, olsza, brzoza) często **przed rozwojem liści**, aby liście nie blokowały wiatru |

## Podwójne zapłodnienie oraz powstawanie nasion i owoców

U roślin **okrytonasiennych** zachodzi wyjątkowe **podwójne zapłodnienie**, w którym dwie komórki plemnikowe z jednej łagiewki łączą się z dwoma różnymi elementami woreczka zalążkowego. Nie powstają w nim dwa bliźniacze zarodki, lecz jeden diploidalny zarodek oraz tkanka zapasowa zwana **bielmem** (magazyn skrobi, białek i tłuszczów dla zarodka, a nie część samego zarodka).

Gdy ziarno pyłku osiądzie na znamieniu słupka tego samego gatunku, jego komórka wegetatywna wyrasta w długą **łagiewkę pyłkową**. Łagiewka przerasta szyjkę słupka aż do okienka zalążka i wprowadza do woreczka zalążkowego **dwie haploidalne komórki plemnikowe ($1n$)**:

```steps
title: 'Podwójne zapłodnienie i losy części kwiatu po zapłodnieniu'
steps:
  - icon: 1️⃣
    title: '1. Pierwsze zapłodnienie: powstaje zarodek (2n)'
    text: 'Pierwsza komórka plemnikowa ($1n$) łączy się z komórką jajową ($1n$), tworząc **diploidalną zygotę ($2n$)**. Z zygoty rozwija się **zarodek** nowej rośliny (młody sporofit).'
  - icon: 2️⃣
    title: '2. Drugie zapłodnienie: powstaje bielmo wtórne (3n)'
    text: 'Druga komórka plemnikowa ($1n$) łączy się z diploidalnym wtórnym jądrem komórki centralnej ($2n$), tworząc **triploidalną komórkę ($3n$)**. Rozwija się z niej **bielmo wtórne ($3n$)** – bogata tkanka odżywcza dla rosnącego zarodka.'
  - icon: 🌰
    title: '3. Przekształcenie zalążka w nasiono'
    text: 'Osłonki zalążka twardnieją i przekształcają się w ochronną **łupinę nasienną ($2n$)**, zamykając w środku zarodek i zapasy pokarmowe (bielmo lub mięsiste liścienie).'
  - icon: 🍎
    title: '4. Przekształcenie zalążni w owoc'
    text: 'Ściana zalążni rozrasta się w **owocnię**, tworząc **owoc właściwy** (np. wiśnia, groch, pomidor). Gdy w budowie części jadalnej uczestniczy dodatkowo rozrośnięte dno kwiatowe (np. jabłko, truskawka), powstaje **owoc pozorny**.'
done: 'Porównaj z nagonasiennymi: u sosny zapłodnienie jest pojedyncze, bielmo pierwotne jest haploidalne ($1n$) i powstaje jeszcze przed zapłodnieniem, a owoc w ogóle nie występuje.'
```

```callout
kind: uwaga
title: Nie myl zapylenia z zapłodnieniem!
text: '**Zapylenie** to wyłącznie fizyczne przeniesienie ziarna pyłku z pylnika na znamię słupka (lub u nagonasiennych bezpośrednio na zalążek) przez wiatr, owada lub wodę. **Zapłodnienie** następuje później – dopiero po wyrośnięciu łagiewki pyłkowej i połączeniu się jądra komórki plemnikowej z jądrem komórki jajowej.'
```

```scene
model: biologia/dwa-zaplodnienia
title: Skąd biorą się 2n i 3n w jednym nasieniu?
experiment: Policz złote zestawy w obu produktach. Skąd bierze się różnica w końcowej liczbie zestawów?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Etap
    value: 0
    options:
      - label: Na starcie
        value: 0
      - label: Zygota
        value: 1
      - label: Bielmo
        value: 2
steps:
  - title: Dwie komórki plemnikowe
    text: Każde kółko oznacza zestaw chromosomów. Po lewej komórka jajowa, po prawej typowa komórka centralna z dwoma zestawami. Złote zestawy pochodzą z pyłku.
    state:
      wartosc: 0
  - title: Pierwsze połączenie
    text: Jeden zestaw od komórki plemnikowej dołącza do jednego od komórki jajowej. Z zygoty rozwinie się zarodek.
    state:
      wartosc: 1
  - title: Drugie połączenie
    text: Druga komórka plemnikowa łączy się z centralną. W typowym przypadku powstaje tkanka odżywcza z trzema zestawami.
    state:
      wartosc: 2
```

## Związek budowy owocu ze sposobem rozprzestrzeniania się roślin

Nasiono spadające wprost pod pień drzewa macierzystego przegrywa z nim walkę o światło i wodę. Dlatego owoce roślin okrytonasiennych wykształciły wyspecjalizowane struktury pomagające wysłać potomstwo na duże odległości. Zobacz cztery główne strategie na interaktywnym modelu.

```scene
model: biologia/nasiona-podroz-i-kielkowanie
title: 'Cztery strategie rozprzestrzeniania owoców i nasion'
caption: 'Przełączaj sposób rozsiewania i uruchamiaj animację przyciskiem w scenie, aby porównać budowę owocu z mechanizmem transportu.'
height: 490
start: steps
params: { widok: rozsiewanie, sposob: wiatr, koniec: false }
controls:
  - id: sposob
    label: Sposób rozsiewania
    type: choice
    value: wiatr
    options:
      - { value: wiatr, label: wiatr (anemochoria) }
      - { value: zwierzeta, label: zwierzęta (zoochoria) }
      - { value: woda, label: woda (hydrochoria) }
      - { value: samorzutnie, label: samosiewność (autochoria) }
steps:
  - title: 'Wiatrosiewność (anemochoria) – puch i skrzydełka'
    text: 'Lekkie niełupki mniszka mają **aparat lotny z puchu**, a skrzydlaki klonu czy brzozy cienkie błoniaste skrzydełka spowalniające opadanie, dzięki czemu wiatr unosi je daleko.'
    focus: przystosowanie
    state: { widok: rozsiewanie, sposob: wiatr, koniec: true }
  - title: 'Zwierzęcosiewność (zoochoria) – owoce mięsiste i haczyki'
    text: 'Ptaki zjadają barwne, soczyste owoce jarzębiny czy wiśni i wydalają niestrawione nasiona daleko od drzewa (**endozoochoria**). Z kolei owoce łopianu mają haczyki czepiające się sierści (**epizoochoria**).'
    focus: przystosowanie
    state: { widok: rozsiewanie, sposob: zwierzeta, koniec: true }
  - title: 'Wodosiewność (hydrochoria) – komory powietrzne'
    text: 'Owoce olchy, grzybienia czy orzechy kokosowe mają nieprzemakalną okrywę oraz tkankę pełną powietrza, dzięki czemu długo unoszą się na powierzchni strumieni i rzek.'
    focus: droga
    state: { widok: rozsiewanie, sposob: woda, koniec: true }
  - title: 'Samosiewność (autochoria) – mechaniczny wyrzut'
    text: 'Dojrzałe torebki niecierpka lub wysychające strąki grochu gwałtownie pękają pod wpływem naprężeń turgorowych albo wysychania ścian i wystrzeliwują nasiona na kilka metrów.'
    focus: nasiona
    state: { widok: rozsiewanie, sposob: samorzutnie, koniec: true }
parts:
  - id: roslina
    name: Roślina macierzysta
    text: 'Miejsce dojrzewania owoców przed ich oddzieleniem.'
  - id: przystosowanie
    name: Przystosowanie w budowie owocu
    text: 'Cecha anatomiczna (puch, soczysta owocnia, haczyki, komory powietrzne lub napięta ściana) dopasowana do czynnika transportującego.'
  - id: nasiona
    name: Owoce i nasiona w podróży
    text: 'Rozsiewanie zmniejsza konkurencję wewnątrzgatunkową między potomstwem a rośliną macierzystą.'
  - id: droga
    name: Czynnik rozsiewający
    text: 'Wiatr, zwierzęta, prąd wody lub siły sprężyste samej owocni.'
```

## Sprawdź się w zadaniach

```reveal
title: 'Zadanie 1: Dlaczego w nasieniu okrytonasiennych występują tkanki o trzech różnych stopniach ploidalności?'
prompt: 'Zbadano liczbę chromosomów w trzech częściach dojrzałego nasienia bielmowego pszenicy ($2n = 42$): w łupinie nasiennej, w zarodku oraz w bielmie wtórnym. Podaj liczbę chromosomów w każdej z tych trzech tkanek i wyjaśnij pochodzenie różnic.'
hint: 'Przypomnij sobie ploidalność osłonek zalążka rośliny macierzystej, zygoty oraz komórki powstałej z połączenia drugiej komórki plemnikowej z jądrem wtórnym komórki centralnej.'
answer: 'Skoro $2n = 42$, to podstawowa haploidalna liczba chromosomów wynosi $1n = 21$. **Łupina nasienna** powstaje z osłonek zalążka sporofitu macierzystego, więc jest diploidalna ($2n = 42$). **Zarodek** powstaje z zygoty ($1n + 1n$), więc jest również diploidalny ($2n = 42$), ale ma nową kombinację genów od obojga rodziców. **Bielmo wtórne** powstaje w podwójnym zapłodnieniu z połączenia komórki plemnikowej ($1n$) z diploidalnym wtórnym jądrem komórki centralnej ($2n$), dlatego jest **triploidalne ($3n = 63$)**.'
```

```reveal
title: 'Zadanie 2: Rozpoznawanie sposobu zapylania na podstawie opisu kwiatu'
prompt: 'Pewien rodzimy gatunek drzewa zakwita już w marcu, na długo przed pojawieniem się liści. Jego kwiaty są drobne, zielonkawe, nie pachną i nie produkują nektaru, lecz uwalniają chmury lekkiego pyłku, a ich słupki mają długie, puszyste znamiona. Określ sposób zapylania tego drzewa i uzasadnij, dlaczego kwitnienie przed rozwojem liści jest korzystne.'
hint: 'Porównaj cechy opisanych kwiatów z tabelą owadopylności i wiatropylności.'
answer: 'Opisane drzewo jest **wiatropylne** (np. leszczyna lub olsza), o czym świadczą brak barwnego okwiatu, zapachu i nektaru, ogromna ilość lekkiego pyłku oraz pierzaste znamiona. Zakwitanie **przed rozwojem liści** jest adaptacją, ponieważ nieobecność gęstej korony liści nie osłabia podmuchów wiatru i nie wyłapuje pyłku w locie, co znacznie zwiększa szansę trafienia ziaren pyłku na znamiona słupków.'
```

## Quiz podsumowujący

```quiz
title: 'Sprawdź się – przemiana pokoleń, kwiat, nasiono i owoc'
questions:
  - question: 'W którym procesie i na jakim pokoleniu powstają gamety u wszystkich roślin lądowych?'
    options:
      - text: 'W procesie mitozy na haploidalnym gametoficie (1n).'
        correct: true
      - text: 'W procesie mejozy na diploidalnym sporoficie (2n).'
        feedback: 'W drodze mejozy na sporoficie roślin powstają haploidalne zarodniki (spory), a nie gamety!'
      - text: 'W procesie mejozy na haploidalnym gametoficie (1n).'
        feedback: 'Komórka haploidalna (1n) nie może przejść mejozy redukującej liczbę chromosomów o połowę.'
      - text: 'W procesie mitozy na diploidalnym sporoficie (2n).'
        feedback: 'Mitoza na diploidalnym sporoficie dałaby komórki diploidalne (2n), a nie haploidalne gamety.'
    explanation: 'U roślin mejoza tworzy zarodniki (2n → 1n), natomiast haploidalny gametofit wytwarza gamety (1n → 1n) wyłącznie przez mitozę.'
  - question: 'U której grupy roślin dominującym, zielonym i samodzielnym pokoleniem jest haploidalny gametofit?'
    options:
      - text: 'U mchów.'
        correct: true
      - text: 'U paprociowych.'
        feedback: 'U paproci dominuje diploidalny sporofit, a gametofit to drobne, krótkotrwałe przedrośle.'
      - text: 'U skrzypowych i widłakowych.'
        feedback: 'U wszystkich paprotników (widłaków, skrzypów i paproci) dominuje już sporofit z korzeniami i wiązkami przewodzącymi.'
      - text: 'U roślin nagonasiennych.'
        feedback: 'U nagonasiennych dominuje potężny sporofit (drzewo), a gametofity są mikroskopijne.'
    explanation: 'Tylko mszaki (w tym mchy) zachowały dominację gametofitu w cyklu życiowym; u wszystkich pozostałych roślin lądowych dominuje sporofit.'
  - question: 'Co jest bezpośrednim produktem podwójnego zapłodnienia u roślin okrytonasiennych?'
    options:
      - text: 'Diploidalna zygota (2n) dająca zarodek oraz triploidalna komórka (3n) dająca bielmo wtórne.'
        correct: true
      - text: 'Dwa identyczne genetycznie diploidalne zarodki w jednym nasieniu.'
        feedback: 'Druga komórka plemnikowa nie zapładnia drugiej komórki jajowej, lecz wtórne jądro komórki centralnej, tworząc tkankę odżywczą.'
      - text: 'Haploidalny zarodek (1n) oraz diploidalna łupina nasienna (2n).'
        feedback: 'Zarodek jest zawsze diploidalny (2n), a łupina nasienna powstaje bez zapłodnienia z osłonek zalążka.'
      - text: 'Diploidalna zygota (2n) oraz haploidalne bielmo pierwotne (1n).'
        feedback: 'Haploidalne bielmo pierwotne (1n) występuje u nagonasiennych, gdzie nie ma podwójnego zapłodnienia.'
    explanation: 'Podwójne zapłodnienie gwarantuje, że roślina okrytonasienna inwestuje zasoby w budowę triploidalnego bielma wtórnego (3n) dopiero wtedy, gdy komórka jajowa zostanie skutecznie zapłodniona.'
  - question: 'Która cecha owocu jest wyraźnym przystosowaniem do rozprzestrzeniania nasion przez zwierzęta na drodze endozoochorii (przez układ pokarmowy)?'
    options:
      - text: 'Jaskrawa barwa, słodki i soczysty miąższ owocni oraz twarda łupina nasienna odporna na enzymy trawienne.'
        correct: true
      - text: 'Lekkie, błoniaste skrzydełka lub puch tworzący aparat lotny.'
        feedback: 'Skrzydełka i puch to przystosowania do wiatrosiewności (anemochorii).'
      - text: 'Sztywne, zagięte haczyki na suchej owocni.'
        feedback: 'Haczyki czepiają się sierści na zewnątrz ciała (epizoochoria), a nie służą do zjadania.'
      - text: 'Pękająca z trzaskiem, sprężysta ściana suchej torebki.'
        feedback: 'Gwałtowne pękanie owocu i wyrzut nasion to samosiewność (autochoria).'
    explanation: 'Słodka, barwna owocnia stanowi nagrodę dla ptaków i ssaków, a odporna łupina chroni zarodek podczas przejścia przez przewód pokarmowy.'
```

## Podsumowanie

- W **przemianie pokoleń** roślin **mejoza** tworzy na sporoficie zarodniki ($2n \to 1n$), a **gamety** powstają przez **mitozę** na gametoficie ($1n$). Ewolucja prowadziła od dominacji gametofitu u **mchów** do dominacji sporofitu u **paprotników i nasiennych** oraz uniezależnienia zapłodnienia od wody dzięki **łagiewce pyłkowej**.
- **Rozmnażanie bezpłciowe** (zarodniki, rozłogi, kłącza, bulwy, cebule, sadzonki i szczepienie) szybko powiela sprawdzone genotypy (klony), lecz nie zwiększa zmienności genetycznej.
- **Kwiaty okrytonasiennych** są ściśle dopasowane do sposobu zapylania: owadopylne wabią barwą, zapachem i nektarem oraz mają lepki pyłek, natomiast wiatropylne są niepozorne, produkują ogromne ilości lekkiego pyłku i mają pierzaste znamiona.
- W **podwójnym zapłodnieniu** okrytonasiennych powstaje **zygota ($2n$) $\to$ zarodek** oraz **komórka macierzysta bielma wtórnego ($3n$)**; osłonki zalążka tworzą **łupinę nasienną**, a ściana zalążni **owocnię** przystosowaną do rozsiewania przez wiatr, zwierzęta, wodę lub samosiewnie.
