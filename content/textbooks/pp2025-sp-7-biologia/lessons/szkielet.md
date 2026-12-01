---
title: "Szkielet – rusztowanie ciała"
requirements: ["III.2.1", "III.2.2"]
minutes: 45
status: szkic
goals:
  - 'wymienisz pięć głównych funkcji szkieletu i wyjaśnisz, dlaczego stanowi on bierną część układu ruchu,'
  - 'wskażesz elementy szkieletu osiowego oraz szkieletu kończyn i obręczy, a także wyjaśnisz rolę krzywizn kręgosłupa,'
  - 'rozpoznasz kształty kości i opiszesz budowę kości długiej,'
  - 'wyjaśnisz wyniki doświadczeń z octem i ogniem, powiążesz skład chemiczny kości z jej właściwościami oraz wskażesz, jak dbać o rosnące kości.'
keywords: [szkielet, układ ruchu, szkielet osiowy, kręgosłup, klatka piersiowa, obręcz barkowa, obręcz miedniczna, kość długa, okostna, szpik kostny, kolagen, sole mineralne, chrząstka nasadowa]
---

## Co się stanie z namiotem bez stelaża?

Wyobraź sobie namiot rozłożony na łące, z którego ktoś nagle wyciąga wszystkie pałąki. Płótno natychmiast opada na ziemię w bezkształtną płachtę. Dokładnie tak zachowałoby się ludzkie ciało bez **szkieletu**: miękkie tkanki zapadłyby się pod własnym ciężarem, delikatny mózg i serce nie miałyby żadnej osłony, a mięśnie nie miałyby się o co zaprzeć, żeby wykonać choćby jeden krok.

Szkielet kojarzy się czasem ze szkolnym modelem z białego plastiku – sztywnym i martwym. Nic bardziej mylnego! Kości człowieka są **żywą, ukrwioną i unerwioną tkanką**, która rośnie razem z Tobą, potrafi się zrastać po złamaniu i przez całe życie powoli się przebudowuje.

## Funkcje szkieletu – bierna część układu ruchu

Układ ruchu składa się z dwóch współpracujących części: **biernej** (szkieletu, który sam się nie kurczy) oraz **czynnej** (mięśni, które wprawiają kości w ruch). Choć szkielet jest częścią bierną, wykonuje aż pięć kluczowych zadań dla całego organizmu:

1. **Daje rusztowanie i kształt** – utrzymuje ciało w pionowej postawie i stanowi podporę dla narządów.
2. **Chroni wrażliwe narządy** – czaszka osłania mózg jak twardy kask, kręgosłup ochrania rdzeń kręgowy, klatka piersiowa osłania serce i płuca, a miednica chroni narządy dolnej części brzucha.
3. **Stanowi miejsce przyczepu mięśni** – kości działają jak sztywne dźwignie, do których przyczepiają się mięśnie.
4. **Wytwarza elementy krwi** – w **czerwonym szpiku kostnym** (znajdującym się m.in. we wnętrzu żeber, mostka, kręgów, miednicy i końców kości długich) bez przerwy powstają krwinki czerwone, krwinki białe oraz płytki krwi.
5. **Magazynuje składniki mineralne** – kości są głównym magazynem **wapnia** i **fosforu**, po które organizm sięga, gdy ich potrzebuje (np. do pracy mięśni i układu nerwowego).

```callout
kind: definicja
title: 'Bierna część układu ruchu'
text: '**Szkielet** to zespół około **206 kości** (u dorosłego człowieka) oraz chrząstek i więzadeł, tworzący **bierną część układu ruchu**. U noworodka kości jest ponad 270 – w dzieciństwie wiele z nich zrasta się w większe, mocniejsze struktury (np. kości czaszki i miednicy).'
```

## Mapa szkieletu: oś ciała i kończyny

Cały szkielet człowieka dzielimy na dwie duże części: **szkielet osiowy** (tworzący główną oś ciała) oraz **szkielet kończyn wraz z obręczami**, które łączą kończyny z osią ciała.

```scene
model: biologia/kosc-laboratorium
title: Mapa szkieletu
caption: 'Szkielet dorosłego człowieka od przodu – schemat, proporcje uproszczone. Włącz podział, żeby zobaczyć dwie wielkie części szkieletu.'
height: 470
start: steps
params: { widok: szkielet, podzial: false, profil: false, prosty: false }
controls:
  - { id: podzial, label: Pokaż podział szkieletu, type: toggle, value: false }
steps:
  - title: Rusztowanie ciała
    text: 'Tak wygląda szkielet od przodu. Zaczniemy od kości, które leżą na środkowej osi ciała, a potem przejdziemy do rąk i nóg.'
    state: { podzial: false }
  - title: Czaszka
    text: '**Czaszka** osłania mózg jak twardy kask i chroni narządy zmysłów. Jedyną ruchomą kością czaszki jest **żuchwa**.'
    focus: czaszka
    state: { podzial: false }
  - title: Kręgosłup
    text: '**Kręgosłup** to słup z 33–34 kręgów – główna podpora ciała i osłona rdzenia kręgowego. Od przodu widać go na szyi i nad miednicą – resztę zasłaniają żebra i mostek.'
    focus: kregoslup
    state: { podzial: false }
  - title: Klatka piersiowa
    text: '**Klatkę piersiową** tworzy 12 par żeber, mostek i kręgi piersiowe. Chroni serce i płuca i porusza się przy każdym oddechu.'
    focus: klatka-piersiowa
    state: { podzial: false }
  - title: Szkielet osiowy
    text: 'Czaszka, kręgosłup i klatka piersiowa to razem **szkielet osiowy** (na rysunku limonkowy) – oś ciała.'
    state: { podzial: true }
  - title: Obręcze i kończyny
    text: '**Obręcz barkowa** (łopatki i obojczyki) przyczepia do osi ciała kończyny górne, a **obręcz miedniczna** – kończyny dolne. To druga część szkieletu (niebieska).'
    state: { podzial: true }
parts:
  - id: czaszka
    name: Czaszka
    text: 'Mózgoczaszka chroni mózg, trzewioczaszka – oczy i początek dróg oddechowych i pokarmowych. Jedyna ruchoma kość to żuchwa.'
  - id: kregoslup
    name: Kręgosłup
    text: '33–34 kręgi w pięciu odcinkach. Podpiera ciało, osłania rdzeń kręgowy i amortyzuje wstrząsy. Na dole kręgi krzyżowe zrastają się w kość krzyżową.'
  - id: klatka-piersiowa
    name: Klatka piersiowa
    text: '12 par żeber, mostek i kręgi piersiowe. Osłania serce i płuca, bierze udział w ruchach oddechowych.'
  - id: obrecz-barkowa
    name: Obręcz barkowa
    text: 'Dwie łopatki i dwa obojczyki. Łączą kończyny górne ze szkieletem osiowym.'
  - id: konczyny-gorne
    name: Kończyny górne
    text: 'Kość ramienna, kość promieniowa i łokciowa oraz kości ręki. Duży zakres i precyzja ruchów – chwytanie, pisanie.'
  - id: obrecz-miedniczna
    name: Obręcz miedniczna
    text: 'Kości miedniczne połączone z kością krzyżową. Dźwigają ciężar ciała i chronią narządy dolnej części brzucha.'
  - id: konczyny-dolne
    name: Kończyny dolne
    text: 'Kość udowa (najdłuższa w ciele), rzepka, kość piszczelowa i strzałkowa oraz kości stopy. Dźwigają ciało przy chodzeniu, bieganiu i skakaniu.'
```

| część szkieletu | główne elementy | najważniejsze zadania |
|---|---|---|
| **szkielet osiowy: czaszka** | mózgoczaszka i trzewioczaszka (z jedyną ruchomą kością – żuchwą) | ochrona mózgu i narządów zmysłów (oczu, uszu), udział w gryzieniu i mowie |
| **szkielet osiowy: kręgosłup** | 33–34 kręgi (odcinki: szyjny, piersiowy, lędźwiowy, krzyżowy, guziczny) i krążki międzykręgowe | główna podpora ciała, osłona rdzenia kręgowego, amortyzacja wstrząsów |
| **szkielet osiowy: klatka piersiowa** | 12 par żeber, mostek i kręgi piersiowe | ochrona serca i płuc, ruchy oddechowe podczas wdechu i wydechu |
| **obręcz barkowa i kończyny górne** | łopatki, obojczyki; kość ramienna, promieniowa, łokciowa, kości ręki | duży zakres i precyzja ruchów (chwytanie, pisanie, sięganie) |
| **obręcz miedniczna i kończyny dolne** | kości miedniczne (połączone z kością krzyżową); kość udowa, rzepka, piszczelowa, strzałkowa, kości stopy | dźwiganie masy ciała, chodzenie, bieganie i skakanie |

### Dlaczego kręgosłup ma kształt podwójnej litery S?

```scene
model: biologia/kosc-laboratorium
title: Kręgosłup z boku – podwójne S
caption: 'Po prawej ten sam kręgosłup widziany z boku (przód w prawo); krążki międzykręgowe są jasnoniebieskie. Ruch przy skoku jest umowny – pokazuje zasadę amortyzacji, a nie prawdziwe siły.'
height: 470
start: steps
params: { widok: szkielet, profil: true, prosty: false, podzial: false }
controls:
  - { id: prosty, label: Prosty kręgosłup (dla porównania), type: toggle, value: false }
steps:
  - title: Ten sam kręgosłup z boku
    text: 'Od przodu kręgosłup wydaje się prosty. Z boku widać, że ma **cztery łagodne wygięcia**.'
    state: { prosty: false }
  - title: Pięć odcinków
    text: 'Od góry: odcinek **szyjny** (7 kręgów), **piersiowy** (12), **lędźwiowy** (5), a na dole zrośnięte kręgi odcinka **krzyżowego** i **guzicznego**.'
    state: { prosty: false }
  - title: Dwa do przodu, dwa do tyłu
    text: 'Odcinek szyjny i lędźwiowy wyginają się **do przodu**, a piersiowy i krzyżowy – **do tyłu**. Razem tworzą **podwójną literę S**.'
    focus: profil-kregoslupa
    state: { prosty: false }
  - title: Krążki międzykręgowe
    text: 'Między kręgami leżą sprężyste **krążki międzykręgowe** (dyski) z chrząstki – jak małe poduszki.'
    focus: krazki
    state: { prosty: false }
  - title: Skok z murku
    text: 'Naciśnij w scenie **„Skok z murku”**. Przy lądowaniu krzywizny na chwilę się pogłębiają, a krążki uginają – kręgosłup działa jak **sprężyna** i do głowy dociera łagodny wstrząs.'
    state: { prosty: false }
  - title: A gdyby był prosty?
    text: 'Teraz kręgosłup jest prostym, sztywnym słupem. Skocz jeszcze raz: nie ma się czym ugiąć, więc cały wstrząs idzie prosto do głowy.'
    state: { prosty: true }
parts:
  - id: profil-kregoslupa
    name: Krzywizny kręgosłupa
    text: 'Szyjna i lędźwiowa – do przodu, piersiowa i krzyżowa – do tyłu. Podwójne S amortyzuje wstrząsy przy chodzeniu i skakaniu.'
  - id: krazki
    name: Krążki międzykręgowe
    text: 'Sprężyste krążki z chrząstki między kręgami. Razem z krzywiznami działają jak sprężyna.'
  - id: kregoslup
    name: Kręgosłup od przodu
    text: 'Od przodu krzywizn nie widać – kręgosłup wygląda na prosty słup.'
```

Spójrz kiedyś na profil szkieletu człowieka z boku – zdrowy kręgosłup wcale nie jest prosty jak kij od szczotki! Ma cztery łagodne, naturalne wygięcia (dwa do przodu i dwa do tyłu), przypominające **podwójną literę S**.

Po co taka budowa? Wyobraź sobie skok z niewielkiego murku. Gdyby kręgosłup był idealnie prostym, sztywnym słupem, całe uderzenie od pięt przeszłoby prosto na głowę i wstrząsnęło mózgiem. Naturalne krzywizny w kształcie litery S – razem ze sprężystymi **krążkami międzykręgowymi** (dyskami) pomiędzy kręgami – działają jak **sprężyna amortyzująca** każdy krok i skok!

## Kształty kości i budowa kości długiej

Kości mają różne kształty – każdy jest dopasowany do zadania, jakie kość wykonuje:

- **Kości długie** (np. udowa, ramienna, piszczelowa) – ich długość wyraźnie przewyższa szerokość; działają jak dźwignie umożliwiające długie kroki i szerokie zamachy rąk.
- **Kości płaskie** (np. łopatka, mostek, kości sklepienia czaszki) – tworzą tarcze ochronne i szerokie powierzchnie do przyczepu dużych mięśni.
- **Kości krótkie** (np. kości nadgarstka i stępu w stopie) – mają zbliżone wymiary we wszystkich kierunkach; świetnie znoszą ściskanie i dają nadgarstkom oraz stopom dużą zwinność.
- **Kości różnokształtne** (np. kręgi, żuchwa) – mają skomplikowany, nieregularny kształt dopasowany do specjalnych funkcji.

Przyjrzyj się bliżej budowie **kości długiej** (takiej jak kość udowa – najdłuższa i najmocniejsza kość w ciele człowieka). Inżynierowie od dawna wiedzą, że pusta w środku rurka wytrzymuje zginanie prawie tak samo dobrze jak pełny pręt, ale waży znacznie mniej. Natura odkryła to miliony lat wcześniej!

```scene
model: biologia/kosc-laboratorium
title: Kość długa w przekroju
caption: 'Schemat kości długiej (np. udowej) przeciętej wzdłuż, u dorosłego. Kolory umowne: istota kostna kremowa, czerwony szpik ciemnoczerwony, żółty szpik złoty, chrząstka jasnoniebieska, okostna różowa. Wyłącz podpisy i sprawdź, czy rozpoznajesz części.'
height: 480
start: steps
params: { widok: kosc, etap: dorosly, rosnij: false, podpisy: true }
controls:
  - { id: podpisy, label: Podpisy, type: toggle, value: true }
steps:
  - title: Trzon i nasady
    text: 'Środkowa, długa część kości to **trzon**, a poszerzone końce to **nasady**.'
    focus: trzon
  - title: Istota zbita
    text: 'Grube ściany trzonu są z bardzo gęstej, twardej **tkanki kostnej zbitej**.'
    focus: istota-zbita
  - title: Pusta rura – jama szpikowa
    text: 'W środku trzonu jest **jama szpikowa**, u dorosłych wypełniona **żółtym szpikiem** – magazynem tłuszczu. Pusta rura wytrzymuje zginanie prawie tak jak pełny pręt, a waży znacznie mniej.'
    focus: jama-szpikowa
  - title: Istota gąbczasta
    text: 'Nasady wypełnia ażurowa **tkanka kostna gąbczasta**. Jej beleczki biegną wzdłuż kierunków największych obciążeń – jak kratownica w moście.'
    focus: istota-gabczasta
  - title: Czerwony szpik
    text: 'Przestrzenie między beleczkami wypełnia **czerwony szpik kostny** – tu powstają krwinki czerwone, białe i płytki krwi.'
    focus: szpik-czerwony
  - title: Chrząstka stawowa
    text: 'Powierzchnie nasad pokrywa gładka **chrząstka stawowa** – po niej kości ślizgają się w stawie.'
    focus: chrzastka-stawowa
  - title: Okostna
    text: 'Z zewnątrz kość okrywa **okostna** – ukrwiona i unerwiona błona (czerwona linia to naczynie krwionośne). Odżywia kość, pozwala jej grubieć i pomaga zrosnąć się po złamaniu.'
    focus: okostna
parts:
  - id: trzon
    name: Trzon
    text: 'Środkowa, rurkowata część kości długiej.'
  - id: nasada
    name: Nasada
    text: 'Poszerzony koniec kości długiej – tu kość tworzy staw z sąsiednią kością.'
  - id: istota-zbita
    name: Tkanka kostna zbita
    text: 'Bardzo gęsta tkanka w ścianach trzonu (i cienka warstwa wokół nasad). Daje kości wytrzymałość.'
  - id: jama-szpikowa
    name: Jama szpikowa
    text: 'Pusta przestrzeń w trzonie. U dorosłych wypełnia ją żółty szpik – magazyn tłuszczu.'
  - id: istota-gabczasta
    name: Tkanka kostna gąbczasta
    text: 'Ażurowe beleczki kostne ułożone wzdłuż kierunków obciążeń – mocno i lekko.'
  - id: szpik-czerwony
    name: Czerwony szpik kostny
    text: 'Wypełnia przestrzenie między beleczkami w nasadach. Wytwarza krwinki czerwone, białe i płytki krwi.'
  - id: chrzastka-stawowa
    name: Chrząstka stawowa
    text: 'Gładka, śliska warstwa na powierzchniach stawowych. Zmniejsza tarcie i amortyzuje wstrząsy.'
  - id: okostna
    name: Okostna
    text: 'Mocna, ukrwiona i unerwiona błona na zewnątrz kości. Odżywia ją, umożliwia przyrost na grubość i zrastanie po złamaniu.'
```

- **Trzon** (środkowa, podłużna część) ma grube ściany z bardzo gęstej **tkanki kostnej zbitej**, a w środku znajduje się pusta **jama szpikowa** (u dorosłych wypełniona żółtym szpikiem – magazynem tłuszczu).
- **Nasady** (poszerzone końce kości) wypełnia ażurowa **tkanka kostna gąbczasta**. Jej drobne beleczki kostne nie leżą przypadkowo – układają się dokładnie wzdłuż kierunków największych obciążeń (jak kratownica w moście!), a przestrzenie między nimi wypełnia krwiotwórczy **czerwony szpik kostny**. Powierzchnie nasad pokrywa gładka **chrząstka stawowa**.
- **Okostna** to mocna, bogato ukrwiona i unerwiona błona ściśle przylegająca do kości od zewnątrz. Odżywia kość, sprawia, że kość może przyrastać na grubość, a po złamaniu pomaga ją zrosnąć.

## Z czego zbudowana jest kość? Doświadczenie z octem i ogniem

Jak to możliwe, że kość udowa potrafi utrzymać ciężar całego ciała i wytrzymać skok z wysokości, a jednocześnie nie pęka przy każdym uderzeniu jak porcelanowy talerz? Sekret tkwi w jej składzie chemicznym – kość działa jak **żelbeton**, w którym twardy beton jest wzmocniony sprężystymi stalowymi prętami:

- **Składniki mineralne** (głównie sole **wapnia** i **fosforu**, ok. 60–70% suchej masy kości) nadają kości **twardość i sztywność**.
- **Składniki organiczne** (przede wszystkim włókna białka zwanego **kolagenem**, ok. 30–40%) nadają kości **sprężystość i odporność na złamanie**.

Tę niezwykłą współpracę dwóch składników można udowodnić w klasycznym doświadczeniu biologicznym na trzech czystych kościach z kurczaka (np. z ugotowanego podudzia):

```scene
model: biologia/kosc-laboratorium
title: Zegnij trzy kości
caption: 'Trzy jednakowe kości kurczaka po różnych próbach. Suwak naciska na wszystkie trzy tak samo. Słupki pokazują skład: sole mineralne ok. 60–70%, kolagen ok. 30–40%. Wygięcie jest umowne – pokazuje różnicę między kośćmi, a nie prawdziwą siłę.'
height: 480
start: steps
params: { widok: test, nacisk: 0 }
controls:
  - { id: nacisk, label: Nacisk palców, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Trzy jednakowe kości
    text: 'Pierwsza kość leżała w **wodzie** (próba kontrolna), druga kilka dni w **occie**, trzecią **wyprażono** nad palnikiem – to pokaz nauczyciela.'
    state: { nacisk: 0 }
  - title: Co zostało w każdej kości?
    text: 'Słupki z prawej pokazują skład. Ocet – kwas – rozpuścił **sole mineralne** (wapń i fosfor), a kolagen został. Ogień spalił **kolagen**, a sole zostały.'
    focus: sklad
    state: { nacisk: 0 }
  - title: Kość kontrolna
    text: 'Naciskamy lekko. Kość z wody prawie się nie ugina – jest **twarda i lekko sprężysta**.'
    focus: proba-kontrolna
    state: { nacisk: 30 }
  - title: Kość po occie
    text: 'Ten sam nacisk, a kość bez soli mineralnych gnie się jak guma. Przesuń suwak do końca – zwija się w łuk, a cienką kość można nawet zawiązać na supeł.'
    focus: proba-ocet
    state: { nacisk: 30 }
  - title: Kość wyprażona
    text: 'Kość bez kolagenu nie ugina się wcale – przy niewielkim nacisku **pęka i kruszy się** jak kreda.'
    focus: proba-ogien
    state: { nacisk: 30 }
  - title: Kość jak żelbeton
    text: 'Porównaj trzy rzędy. **Sole mineralne** dają kości twardość, a **kolagen** – sprężystość. Dopiero razem tworzą kość twardą i odporną na złamanie.'
    state: { nacisk: 60 }
parts:
  - id: proba-kontrolna
    name: Próba kontrolna – woda
    text: 'Kość ma i sole mineralne, i kolagen: jest twarda i lekko sprężysta.'
  - id: proba-ocet
    name: Próba badawcza 1 – ocet
    text: 'Kwas rozpuścił sole mineralne. Został kolagen, więc kość jest giętka jak guma.'
  - id: proba-ogien
    name: Próba badawcza 2 – ogień
    text: 'Wysoka temperatura spaliła kolagen. Zostały sole mineralne, więc kość jest krucha jak kreda.'
  - id: sklad
    name: Skład kości
    text: 'Sole mineralne (głównie wapnia i fosforu) – ok. 60–70% suchej masy kości, kolagen – ok. 30–40%. Przekreślony, pusty słupek to składnik usunięty w próbie.'
```

1. **Próba badawcza 1 – kość w occie:** zanurzamy kość w słoiku z octem (roztworem kwasu octowego) na 3–5 dni. Kwas rozpuszcza **sole mineralne (wapń)**, ale zostawia białko – kolagen. Po wyjęciu kość traci twardość: staje się elastyczna jak guma, daje się wyginać, a cieńszą kość można wręcz **zawiązać na supeł**!
2. **Próba badawcza 2 – kość wyprażona nad ogniem:** w pracowni (wyłącznie pod opieką nauczyciela!) kość praży się nad palnikiem. Wysoka temperatura spala **składniki organiczne (kolagen)**, a zostawia same sole mineralne. Kość zachowuje swój kształt, ale staje się biała i **krucha jak kreda** – przy lekkim ściśnięciu pęka i kruszy się w proszek!
3. **Próba kontrolna:** trzecia identyczna kość, zanurzona w zwykłej wodzie (bez octu i bez prażenia), pozostaje **jednocześnie twarda i lekko sprężysta** – nie daje się ani zawiązać, ani pokruszyć w palcach.

```steps
title: 'Bezpieczne doświadczenie do wykonania w domu (część z octem)'
steps:
  - icon: 1️⃣
    title: 'Przygotuj dwie podobne kości'
    text: 'Weź dwie czyste, oczyszczone z mięsa kości z ugotowanego kurczaka (np. cienkie kości ze skrzydełek lub podudzi) i dwa zakręcane słoiki.'
  - icon: 2️⃣
    title: 'Przygotuj próbę badawczą i kontrolną'
    text: 'Pierwszą kość włóż do słoika z **octem spirytusowym 10%** (próba badawcza), a drugą do słoika ze **zwykłą wodą** (próba kontrolna). Podpisz słoiki i zakręć.'
  - icon: 3️⃣
    title: 'Obserwuj przez 3–5 dni'
    text: 'Zauważysz drobne pęcherzyki gazu w słoiku z octem – to kwas reaguje ze związkami wapnia w kości. Po 2 dniach warto wymienić ocet na świeży.'
  - icon: 4️⃣
    title: 'Porównaj właściwości obu kości'
    text: 'Po 4–5 dniach wyjmij obie kości, opłucz je dokładnie pod bieżącą wodą i spróbuj delikatnie wygiąć. Kość z wody pozostaje sztywna, a kość z octu łatwo się zgina!'
done: 'Wniosek zapisz w zeszycie!'
```

```callout
kind: uwaga
title: 'Zasada bezpieczeństwa przy doświadczeniu z ogniem'
text: 'Drugą część badania – **prażenie kości nad płomieniem** – wykonuje się wyłącznie w pracowni szkolnej jako pokaz nauczyciela z zachowaniem przepisów BHP. Nigdy nie praż kości samodzielnie w domu nad kuchenką!'
```

## Jak rosną kości i jak o nie dbać?

```scene
model: biologia/kosc-laboratorium
title: Kość rośnie na obu końcach
caption: 'Ta sama kość długa u dziecka i u dorosłego, w przekroju. Długość kości rośnie tu w tej samej proporcji co wzrost z przykładu (1,2 m → 1,8 m) – to uproszczenie.'
height: 480
start: steps
params: { widok: kosc, etap: dziecko, rosnij: true }
controls:
  - id: etap
    label: Kość
    type: choice
    options: [{ value: dziecko, label: dziecka }, { value: dorosly, label: dorosłego }]
steps:
  - title: Kość dziecka
    text: 'Kość długa dziecka, które ma ok. 1,2 m wzrostu. Między trzonem a nasadami widać jasnoniebieskie paski – to **chrząstki nasadowe**.'
    focus: chrzastka-nasadowa
    state: { etap: dziecko }
  - title: Tu kość się wydłuża
    text: 'Komórki chrząstki nasadowej ciągle się dzielą, a starsze warstwy zamieniają się w twardą tkankę kostną. Dlatego kość wydłuża się **na obu końcach** (strzałki).'
    state: { etap: dziecko }
  - title: Rośnij!
    text: 'Naciśnij w scenie **„Rośnij”**. Kość się wydłuża, a **okostna** dobudowuje ją na grubość. Szpik w jamie szpikowej zmienia się z czerwonego w żółty.'
    state: { etap: dziecko }
  - title: Koniec wzrostu
    text: 'Około 20.–25. roku życia chrząstki nasadowe kostnieją i znikają. Kość nie może już rosnąć na długość – człowiek przestaje rosnąć wzwyż.'
    state: { etap: dorosly }
parts:
  - id: chrzastka-nasadowa
    name: Chrząstka nasadowa
    text: 'Warstwa chrząstki między trzonem a nasadą. Jej komórki się dzielą i kość rośnie na długość – do ok. 20.–25. roku życia.'
  - id: okostna
    name: Okostna
    text: 'Dzięki niej kość przyrasta na grubość.'
  - id: jama-szpikowa
    name: Jama szpikowa
    text: 'U dziecka wypełnia ją czerwony szpik, u dorosłego – żółty.'
  - id: trzon
    name: Trzon
    text: 'Wydłuża się, gdy na granicy z chrząstką nasadową przybywa tkanki kostnej.'
```

Skoro kość jest twarda, w jaki sposób dziecko mierzące $1{,}2\ \text{m}$ wyrasta na dorosłego o wzroście $1{,}8\ \text{m}$? Między trzonem a nasadami kości długich u dzieci i młodzieży znajdują się miękkie warstwy tkanki chrzęstnej – **chrząstki nasadowe** (zwane też płytkami wzrostu). Ich komórki cały czas się dzielą, a starsze warstwy stopniowo przekształcają się w twardą tkankę kostną. Dzięki temu kość wydłuża się na obu końcach, a **okostna** sprawia, że jednocześnie powiększa swoją grubość.

Ten proces nie trwa jednak wiecznie. Około **20.–25. roku życia** chrząstki nasadowe całkowicie kostnieją i znikają – od tego momentu człowiek przestaje rosnąć wzwyż. Lata szkolne to więc najważniejszy okres w życiu na zbudowanie mocnych, gęstych kości, które posłużą przez kolejne kilkadziesiąt lat!

Co możesz robić każdego dnia, aby Twoje kości rozwijały się prawidłowo?

- **Dostarczaj wapnia w codziennej diecie:** dobrym źródłem są produkty mleczne (jogurt naturalny, kefir, ser biały i żółty, mleko), ale również zielone warzywa (brokuły, jarmuż, natka pietruszki), sezam, migdały, sardynki z ościami oraz napoje roślinne i tofu wzbogacane w wapń.
- **Dbaj o witaminę D i światło słoneczne:** bez witaminy D jelito nie potrafi skutecznie wchłonąć wapnia z pokarmu! Wiosną i latem skóra sama wytwarza witaminę D pod wpływem promieni słonecznych (wystarczy kilkanaście minut na dworze bez przesadnego opalania), a w Polsce od jesieni do wiosny warto jeść tłuste ryby morskie i jaja oraz skonsultować suplementację z lekarzem.
- **Ruszaj się regularnie:** żywa kość reaguje na obciążenie! Bieganie, skakanie, gra w piłkę czy taniec dają komórkom kostnym sygnał, by wzmacniały beleczki kostne. Brak ruchu sprawia, że kości stają się słabsze i bardziej podatne na złamania.
- **Pilnuj prostej postawy i mądrze noś plecak:** plecak noś zawsze **na obu ramionach** (nie przerzucaj ciężaru stale na jedno ramię!), dopasuj szelki i nie noś zbędnego obciążenia. Podczas siedzenia przy biurku stopy opieraj o podłogę, a plecy o oparcie krzesła.

```callout
kind: ciekawostka
title: 'Dlaczego astronauci muszą ćwiczyć 2 godziny dziennie?'
text: 'Na Międzynarodowej Stacji Kosmicznej nie działa ciążenie tak jak na Ziemi – ciało unosi się w stanie nieważkości, więc kości nóg i kręgosłupa nie muszą dźwigać żadnego ciężaru. Pozbawione bodźca kości w kosmosie bardzo szybko tracą wapń i stają się kruche. Dlatego astronauci codziennie przypinają się elastycznymi pasami do bieżni i urządzeń oporowych, żeby „przypomnieć” swoim kościom, że nadal są potrzebne!'
```

## Ćwiczenia

```match
title: 'Połącz strukturę lub składnik szkieletu z jego rolą'
pairs:
  - { left: 'czerwony szpik kostny', right: 'wytwarzanie krwinek czerwonych, białych i płytek krwi' }
  - { left: 'okostna', right: 'odżywianie kości, przyrost na grubość i zrastanie po złamaniu' }
  - { left: 'sole mineralne (wapń i fosfor)', right: 'nadawanie kościom twardości i sztywności' }
  - { left: 'kolagen (składnik organiczny)', right: 'nadawanie kościom sprężystości i odporności na pękanie' }
  - { left: 'krzywizny kręgosłupa w kształcie litery S', right: 'amortyzowanie wstrząsów podczas chodzenia i skakania' }
  - { left: 'chrząstka nasadowa', right: 'umożliwianie wzrostu kości długich na długość do ok. 20.–25. r.ż.' }
```

```reveal
title: 'Zadanie 1 – wyjaśnij wyniki badania kości'
prompt: 'Podczas pokazu na lekcji biologii dwie jednakowe kości poddano różnym działaniom: kość A po kilku dniach moczenia w occie dała się zgiąć w łuk, a kość B po wyprażeniu nad palnikiem pokruszyła się w palcach jak kreda. Wyjaśnij, jaki składnik zniknął z kości A, a jaki z kości B, i jaki wniosek o budowie zdrowej kości z tego wynika.'
hint: 'Pamiętaj o parze: twarde sole mineralne (wapń) + sprężysty kolagen (białko).'
answer: 'Z **kości A** ocet rozpuścił **sole mineralne** (związki wapnia i fosforu), przez co straciła twardość, a pozostały w niej kolagen sprawił, że stała się elastyczna. Z **kości B** ogień spalił **składniki organiczne (kolagen)**, przez co straciła sprężystość, a pozostałe same sole mineralne okazały się bardzo kruche. **Wniosek:** Zdrowa kość zawdzięcza swoją niezwykłą wytrzymałość połączeniu obu składników – twardych soli mineralnych i sprężystego kolagenu.'
```

```reveal
title: 'Zadanie 2 – plecak na jednym ramieniu i kask z kości'
prompt: 'a) Dlaczego u nastolatków długotrwałe noszenie ciężkiej torby stale na jednym ramieniu jest bardziej niebezpieczne niż u osób dorosłych? b) Wymień dwa narządy chronione przez szkielet osiowy i podaj części szkieletu, które je osłaniają.'
answer: 'a) Szkielet nastolatków wciąż intensywnie rośnie (chrząstki nasadowe są aktywne aż do ok. 20.–25. roku życia), dlatego kości i kręgosłup są bardziej podatne na utrwalenie nieprawidłowego wygięcia – np. bocznego skrzywienia kręgosłupa (**skoliozy**). b) Przykłady: **mózg** chroniony przez czaszkę (mózgoczaszkę), **rdzeń kręgowy** chroniony przez kręgosłup, **serce i płuca** chronione przez klatkę piersiową (żebra, mostek i odcinek piersiowy kręgosłupa).'
```

## Sprawdź się

```quiz
title: 'Quiz: szkielet i budowa kości'
questions:
  - question: 'Które z poniższych elementów należą WYŁĄCZNIE do szkieletu osiowego?'
    options:
      - text: 'czaszka, kręgosłup, klatka piersiowa (żebra i mostek)'
        correct: true
      - text: 'czaszka, obojczyk, łopatka, kość ramienna'
        feedback: 'Obojczyk, łopatka i kość ramienna należą do obręczy barkowej i kończyny górnej.'
      - text: 'kręgosłup, miednica, kość udowa'
        feedback: 'Miednica i kość udowa należą do szkieletu obręczy miednicznej i kończyn dolnych.'
    explanation: 'Szkielet osiowy tworzy środkową oś ciała: czaszka, kręgosłup i klatka piersiowa.'
  - question: 'Co stanie się z kością kurczaka moczoną przez kilka dni w occie i dlaczego?'
    options:
      - text: 'Stanie się miękka i elastyczna, ponieważ kwas rozpuści sole mineralne (wapń), a pozostanie sprężysty kolagen.'
        correct: true
      - text: 'Rozsypie się jak kreda, ponieważ ocet spali białko kolagenowe.'
        feedback: 'Krucha jak kreda staje się kość po wyprażeniu nad ogniem, a nie po moczeniu w occie!'
      - text: 'Stanie się jeszcze twardsza, ponieważ wchłonie dodatkowe sole mineralne z octu.'
        feedback: 'Ocet jest kwasem – wypłukuje twarde sole wapnia z kości.'
  - question: 'Dlaczego w diecie wspierającej rozwój kości oprócz wapnia potrzebna jest witamina D?'
    options:
      - text: 'Bez witaminy D organizm nie potrafi skutecznie wchłaniać wapnia z pokarmu w jelitach i wbudowywać go w kości.'
        correct: true
      - text: 'Witamina D zastępuje kolagen w budowie kości długich.'
        feedback: 'Kolagen jest białkiem – witamina D reguluje gospodarkę wapniowo-fosforanową i umożliwia wchłanianie wapnia.'
      - text: 'Witamina D rozpuszcza nadmiar chrząstek w stawach.'
        feedback: 'Chrząstka stawowa jest potrzebna do płynnego ruchu – witamina D wspomaga mineralizację kości, a nie niszczenie stawów.'
  - question: 'Która część kości długiej odpowiada za jej przyrost na długość u dzieci i młodzieży?'
    options:
      - text: 'chrząstka nasadowa'
        correct: true
      - text: 'okostna'
        feedback: 'Okostna odpowiada za odżywianie, przyrost na grubość i zrastanie złamań, natomiast za wzrost na długość odpowiadają chrząstki nasadowe.'
      - text: 'jama szpikowa ze szpikiem żółtym'
        feedback: 'Szpik żółty magazynuje tłuszcz – nie wydłuża kości.'
  - question: 'Zaznacz WSZYSTKIE prawdziwe zdania o funkcjach szkieletu człowieka.'
    multiple: true
    options:
      - text: 'W czerwonym szpiku kostnym powstają krwinki czerwone, krwinki białe i płytki krwi.'
        correct: true
      - text: 'Kości stanowią magazyn wapnia i fosforu dla całego organizmu.'
        correct: true
      - text: 'Naturalne krzywizny kręgosłupa w kształcie litery S amortyzują wstrząsy.'
        correct: true
      - text: 'Kości samodzielnie kurczą się i rozciągają, aby poruszać rękami i nogami.'
        feedback: 'Szkielet to bierna część układu ruchu – kurczą się wyłącznie mięśnie!'
```

## Podsumowanie

- **Szkielet** to **bierna część układu ruchu**: nadaje kształt, chroni narządy, stanowi przyczep dla mięśni, magazynuje wapń i fosfor, a w **czerwonym szpiku kostnym** wytwarza krwinki.
- Szkielet dzielimy na **osiowy** (czaszka, kręgosłup o amortyzujących krzywiznach w kształcie litery S, klatka piersiowa) oraz **szkielet kończyn i obręczy** (barkowej i miednicznej).
- **Kość długa** ma trzon z tkanki zbitej (z jamą szpikową), nasady z tkanki gąbczastej pokryte chrząstką stawową oraz odżywiającą ją **okostną**.
- Doświadczenie z octem i ogniem pokazuje, że **sole mineralne** dają kości twardość, a **kolagen** – sprężystość.
- Kości rosną na długość dzięki **chrząstkom nasadowym** aż do ok. **20.–25. roku życia** – dla ich prawidłowego rozwoju kluczowe są wapń, witamina D, regularny ruch i prawidłowa postawa.
