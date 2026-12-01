---
title: "Laboratorium: spalanie węgla i siarki – jak powstają SO₂, CO i CO₂"
requirements: ["IV.1", "IV.2.a", "IV.3"]
minutes: 45
status: szkic
goals:
  - 'bezpiecznie zaplanujesz i omówisz doświadczenia spalania siarki oraz węgla w różnym dostępie tlenu,'
  - 'rozpoznasz obserwacje towarzyszące powstawaniu tlenku siarki(IV) oraz tlenku węgla(IV),'
  - 'zapiszesz i zbilansujesz równania reakcji powstawania SO₂, CO₂ oraz CO z pierwiastków,'
  - 'wyjaśnisz, skąd w domu bierze się czad (CO) i dlaczego czujnik czadu ratuje życie.'
keywords: [spalanie, siarka, węgiel, tlenek siarki(IV), tlenek węgla(IV), tlenek węgla(II), czad, woda wapienna, wyciąg laboratoryjny, bezpieczeństwo]
---

## Dwa oblicza tego samego węgla i żółty gość w piecu

Wyobraź sobie ognisko płonące na otwartej polanie. Powietrze swobodnie opływa rozżarzone polana, ogień jest jasny, a dym szybko znika w górze. A teraz wyobraź sobie stary piec w zamkniętym pokoju, w którym ktoś zbyt wcześnie przymknął dopływ powietrza albo zatkał się przewód kominowy. Pali się ten sam węgiel – ale z chemicznego punktu widzenia zachodzi zupełnie inna, niezwykle groźna reakcja!

Co więcej, wydobywany z ziemi węgiel kamienny i brunatny niemal nigdy nie jest czystym pierwiastkiem węglem ($\text{C}$). Zawiera także domieszki innych pierwiastków – przede wszystkim **siarki** ($\text{S}$). Kiedy węgiel płonie w piecu lub elektrowni, razem z nim spala się siarka.

W tej lekcji laboratoryjnej zbadamy, co dokładnie powstaje podczas spalania siarki i węgla oraz jak ilość dostępnego tlenu zmienia wynik reakcji.

## Zanim zapalisz palnik – zasady BHP pod wyciągiem

Spalanie to gwałtowna reakcja substancji z tlenem, której towarzyszy wydzielanie ciepła i światła. W pracowni chemicznej spalanie siarki i węgla należy do doświadczeń wymagających szczególnej ostrożności.

```callout
kind: uwaga
title: Obowiązkowy pokaz pod wyciągiem!
text: 'Doświadczenie spalania siarki (a także wszelkie pokazy spalania z wydzielaniem toksycznych gazów) przeprowadza nauczyciel **pod sprawnie działającym wyciągiem laboratoryjnym (dygestorium)**, w okularach ochronnych i z dala od twarzy. Powstający tlenek siarki(IV) ($\text{SO}_2$) jest gazem toksycznym i silnie drażniącym drogi oddechowe. Nigdy nie pochylamy się bezpośrednio nad kolbą z produktami spalania!'
```

## Doświadczenie 1: Spalanie siarki (powstawanie SO₂)

Siarka w temperaturze pokojowej jest kruchym, żółtym ciałem stałym, praktycznie bezwonnym. Sprawdźmy, co dzieje się z nią po podgrzaniu w obecności tlenu.

**Sprzęt i odczynniki:** łyżeczka do spalań, palnik laboratoryjny, zapałki, kolba (lub cylinder) napełniona czystym tlenem i przykryta płytką szklaną, niewielka szczypta sproszkowanej żółtej siarki ($\text{S}$), wyciąg laboratoryjny.

```scene
model: chemia/wieza-destylacyjna-i-spalanie
title: 'Spalanie siarki pod wyciągiem'
caption: 'Przesuwaj etapy doświadczenia. Pokaz wykonuje nauczyciel pod wyciągiem – powstający tlenek siarki(IV) jest toksyczny. Rysunek schematyczny; w modelu drobinowym kulki nie zachowują proporcji.'
height: 460
params: { widok: lab, proba: siarka }
controls:
  - { id: faza, label: Etap doświadczenia, type: slider, min: 1, max: 4, step: 1, value: 1 }
steps:
  - title: Najpierw bezpieczeństwo
    text: 'Pokaz odbywa się pod **wyciągiem** (dygestorium): wentylator odciąga gazy do góry, a opuszczona szyba osłania twarz.'
    state: { faza: 1 }
    focus: wyciag
  - title: Żółta siarka na łyżeczce
    text: 'Na łyżeczce do spalań leży szczypta **żółtej siarki** – kruchego ciała stałego. Obok stoi kolba z czystym tlenem przykryta płytką szklaną.'
    state: { faza: 1 }
  - title: Ogrzewanie w powietrzu
    text: 'W płomieniu palnika siarka **topi się** w brunatną ciecz, a po chwili zapala się małym, **bladoniebieskim** płomieniem.'
    state: { faza: 2 }
  - title: W czystym tlenie
    text: 'Łyżeczkę wsuwamy do kolby z tlenem. Płomień staje się **intensywnie niebieski** – w powietrzu jest tylko ok. 21% tlenu, a w kolbie prawie sam tlen.'
    state: { faza: 3 }
  - title: Produkt i wniosek
    text: 'W przykrytej kolbie zostaje bezbarwny gaz o ostrym, duszącym zapachu – **tlenek siarki(IV)**. Model: atom siarki łączy się z cząsteczką tlenu w jedną cząsteczkę $\text{SO}_2$.'
    state: { faza: 4 }
parts:
  - id: wyciag
    name: Wyciąg (dygestorium)
    text: 'Szafa z wentylatorem, który odciąga szkodliwe gazy na zewnątrz budynku. Szyba chroni twarz osoby prowadzącej pokaz.'
  - id: lyzeczka
    name: Łyżeczka do spalań
    text: 'Długi metalowy pręt z małą miseczką na końcu – pozwala wsunąć płonącą substancję do kolby z daleka od dłoni.'
  - id: palnik
    name: Palnik
    text: 'Służy do ogrzania siarki, aż się zapali.'
  - id: kolba
    name: Kolba z tlenem
    text: 'Wypełniona czystym tlenem i przykryta płytką szklaną, żeby tlen nie uciekł, a produkt nie wydostał się na zewnątrz.'
  - id: obserwacje
    name: Dziennik obserwacji
    text: 'To, co widać na każdym etapie doświadczenia – zapisujemy to przed wnioskiem.'
  - id: rownanie
    name: Wniosek i równanie
    text: '$\text{S} + \text{O}_2 \to \text{SO}_2$ – po obu stronach 1 atom S i 2 atomy O.'
  - id: model
    name: Model drobinowy
    text: 'Żółta kulka to atom siarki, czerwone – atomy tlenu. Cząsteczka $\text{SO}_2$ jest zgięta.'
  - id: zasada
    name: Zasada bezpieczeństwa
    text: 'Tlenek siarki(IV) jest toksyczny i silnie drażni drogi oddechowe – nigdy nie pochylamy się nad kolbą z produktami spalania.'
```

```steps
title: Przebieg doświadczenia – spalanie siarki
steps:
  - icon: 🥄
    title: Przygotowanie próbki
    text: 'Na czystą łyżeczkę do spalań nakładamy niewielką ilość żółtej siarki i ustawiamy wszystko pod włączonym wyciągiem.'
  - icon: 🔥
    title: Ogrzewanie w powietrzu
    text: 'Ogrzewamy łyżeczkę w płomieniu palnika. Najpierw żółta siarka topi się, tworząc pomarańczowobrunatną ciecz, a chwilę później zapala się małym, **bladoniebieskim płomieniem**.'
  - icon: 💙
    title: Wprowadzenie do tlenu
    text: 'Ostrożnie odsuwamy płytkę z kolby wypełnionej czystym tlenem i wsuwamy do środka łyżeczkę z płonącą siarką. Płomień staje się natychmiast **intensywnie niebieski** i znacznie jaśniejszy!'
  - icon: 💨
    title: Obserwacja produktu
    text: 'Po wypaleniu siarki w kolbie znajduje się bezbarwny gaz (widoczny czasem jako lekka biaława mgiełka) o niezwykle ostrym, gryzącym, duszącym zapachu. Kolbę natychmiast przykrywamy i odstawiamy pod wyciągiem.'
done: Doświadczenie omówione
```

**Obserwacje:** Siarka topi się, a następnie spala niebieskim płomieniem (w czystym tlenie znacznie intensywniejszym niż w powietrzu, bo powietrze zawiera tylko ok. 21% tlenu). Powstaje bezbarwny gaz o ostrym, duszącym zapachu.

**Wniosek:** Podczas spalania siarka reaguje z tlenem, tworząc **tlenek siarki(IV)** (dwutlenek siarki, $\text{SO}_2$).

**Schemat słowny:** siarka + tlen → tlenek siarki(IV)

**Równanie reakcji:**

$$
\text{S} + \text{O}_2 \to \text{SO}_2
$$

Sprawdźmy bilans atomów: po lewej stronie mamy 1 atom siarki ($\text{S}$) i 2 atomy tlenu ($\text{O}$); po prawej stronie w jednej cząsteczce $\text{SO}_2$ również jest 1 atom siarki i 2 atomy tlenu. Równanie jest już zbilansowane!

```callout
kind: ciekawostka
title: Zapach świeżo potartej zapałki
text: 'Kojarzysz ostry, lekko drażniący zapach, który unosi się przez ułamek sekundy po zapaleniu zapałki? Masa na główce zapałki zawiera niewielką ilość siarki. W momencie zapłonu tworzy się śladowa ilość tlenku siarki(IV) ($\text{SO}_2$) – dokładnie tego samego gazu, który powstaje w naszym doświadczeniu.'
```

## Doświadczenie 2: Spalanie węgla przy dużym dostępie tlenu (powstawanie CO₂)

Teraz badamy czarny kawałek węgla drzewnego (prawie czysty pierwiastek węgiel, $\text{C}$). Tym razem zapewniamy mu **duży dostęp tlenu** – wprowadzamy rozżarzony węgiel do kolby wypełnionej czystym tlenem. Jak jednak udowodnić, jaki gaz powstał, skoro jest bezbarwny i bezwonny? Użyjemy sprawdzonego chemicznego detektora – klarownej **wody wapiennej** (wodnego roztworu wodorotlenku wapnia).

**Sprzęt i odczynniki:** łyżeczka do spalań (lub szczypce metalowe), palnik laboratoryjny, kawałek węgla drzewnego ($\text{C}$), kolba z czystym tlenem przykryta płytką szklaną, klarowna woda wapienna.

```scene
model: chemia/wieza-destylacyjna-i-spalanie
title: 'Spalanie węgla w tlenie i próba z wodą wapienną'
caption: 'Przesuwaj etapy doświadczenia. Pokaz nauczyciela pod wyciągiem, w okularach ochronnych. Rysunek schematyczny; w modelu drobinowym kulki nie zachowują proporcji.'
height: 460
params: { widok: lab, proba: wegiel }
controls:
  - { id: faza, label: Etap doświadczenia, type: slider, min: 1, max: 4, step: 1, value: 1 }
steps:
  - title: Rozżarzenie węgla
    text: 'Kawałek węgla drzewnego na łyżeczce ogrzewamy w płomieniu palnika, aż zacznie się **żarzyć** czerwono-pomarańczowo.'
    state: { faza: 1 }
  - title: W kolbie z tlenem
    text: 'Żarzący się węgiel wsuwamy do kolby z czystym tlenem. Rozpala się **bardzo jasnym płomieniem** i sypie iskrami.'
    state: { faza: 2 }
  - title: Woda wapienna
    text: 'Gdy węgiel przestanie się palić, wyjmujemy łyżeczkę i wlewamy do kolby trochę **klarownej wody wapiennej**.'
    state: { faza: 3 }
    focus: woda-wapienna
  - title: Mętnieje – to CO₂
    text: 'Po wstrząśnięciu woda wapienna **mętnieje**. To dowód, że powstał tlenek węgla(IV): każdy atom węgla połączył się z dwoma atomami tlenu.'
    state: { faza: 4 }
parts:
  - id: wyciag
    name: Wyciąg (dygestorium)
    text: 'Odprowadza gazy powstające podczas spalania. Pokaz prowadzi nauczyciel.'
  - id: lyzeczka
    name: Łyżeczka do spalań
    text: 'Trzyma żarzący się węgiel z dala od dłoni.'
  - id: palnik
    name: Palnik
    text: 'Rozżarza węgiel, zanim wsuniemy go do tlenu.'
  - id: kolba
    name: Kolba z tlenem
    text: 'Czysty tlen zapewnia **duży dostęp tlenu** – węgiel spala się całkowicie.'
  - id: woda-wapienna
    name: Woda wapienna
    text: 'Klarowny roztwór wodorotlenku wapnia. Mętnieje w obecności tlenku węgla(IV) – powstaje biały osad węglanu wapnia.'
  - id: obserwacje
    name: Dziennik obserwacji
    text: 'Obserwacje z kolejnych etapów, zanim zapiszemy wniosek.'
  - id: rownanie
    name: Wniosek i równanie
    text: '$\text{C} + \text{O}_2 \to \text{CO}_2$ – po obu stronach 1 atom C i 2 atomy O.'
  - id: model
    name: Model drobinowy
    text: 'Grafitowa kulka to atom węgla, czerwone – atomy tlenu. Cząsteczka $\text{CO}_2$ jest liniowa.'
```

```steps
title: Przebieg doświadczenia – spalanie węgla w tlenie
steps:
  - icon: 🔥
    title: Rozżarzenie węgla
    text: 'Kawałek węgla drzewnego umieszczamy na łyżeczce do spalań i ogrzewamy w płomieniu palnika, aż zacznie się wyraźnie żarzyć czerwono-pomarańczowym blaskiem.'
  - icon: ✨
    title: Wprowadzenie do kolby z tlenem
    text: 'Wsuwamy żarzący się węgiel do kolby z czystym tlenem. Natychmiast rozpala się gwałtownie, bardzo jasnym płomieniem i sypie drobnymi iskrami.'
  - icon: 🧪
    title: Próba z wodą wapienną
    text: 'Gdy węgiel przestanie się palić, wyjmujemy łyżeczkę, wlewamy do kolby niewielką ilość klarownej, przezroczystej **wody wapiennej**, przykrywamy kolbę i ostrożnie wstrząsamy.'
  - icon: 🥛
    title: Wynik testu
    text: 'Klarowna woda wapienna błyskawicznie **mętnieje** – staje się biała jak rozcieńczone mleko. To jednoznaczny dowód obecności tlenku węgla(IV)!'
done: Produkt zidentyfikowany!
```

**Obserwacje:** Żarzący się węgiel spala się w czystym tlenie bardzo jasno, z iskrzeniem. W kolbie pozostaje bezbarwny, bezwonny gaz, pod wpływem którego klarowna woda wapienna mętnieje.

**Wniosek:** Przy dużym (nieograniczonym) dostępie tlenu węgiel spala się całkowicie, tworząc **tlenek węgla(IV)** (dwutlenek węgla, $\text{CO}_2$).

**Schemat słowny:** węgiel + tlen → tlenek węgla(IV)

**Równanie reakcji:**

$$
\text{C} + \text{O}_2 \to \text{CO}_2
$$

Bilans atomów: po lewej stronie 1 atom $\text{C}$ i 2 atomy $\text{O}$; po prawej stronie 1 atom $\text{C}$ i 2 atomy $\text{O}$.

```callout
kind: zapamietaj
title: Jak rozpoznać tlenek węgla(IV)?
text: 'Charakterystyczną reakcją pozwalającą wykryć **tlenek węgla(IV)** ($\text{CO}_2$) jest **zmętnienie klarownej wody wapiennej**. Dzieje się tak, ponieważ $\text{CO}_2$ reaguje z wodą wapienną, tworząc biały, nierozpuszczalny osad węglanu wapnia (substancji budującej kredę i wapień).'
```

## Gdy tlenu jest za mało – powstawanie śmiertelnie groźnego czadu (CO)

Wyobraź sobie teraz drugą sytuację: ten sam rozżarzony węgiel znajduje się w zamkniętym piecu z przymkniętym dopływem powietrza albo w szczelnej łazience ze źle wentylowanym piecykiem. Tlenu jest **za mało**, aby każdy atom węgla mógł połączyć się aż z dwoma atomami tlenu.

W warunkach **ograniczonego dostępu tlenu** zachodzi spalanie niecałkowite (półspalanie) węgla. Każdy atom węgla łączy się wówczas tylko z **jednym** atomem tlenu i powstaje **tlenek węgla(II)** ($\text{CO}$), powszechnie znany jako **czad**.

```scene
model: chemia/wieza-destylacyjna-i-spalanie
title: 'Ile tlenu dostaje każdy atom węgla?'
caption: 'Przełącz dostęp tlenu. Tego doświadczenia nie wykonuje się w pracowni – czad poznajemy na modelu drobinowym (kulki nie zachowują proporcji).'
height: 440
params: { widok: lab, proba: czad }
controls:
  - id: tlen
    label: Dostęp tlenu
    type: choice
    options: [{ value: duzo, label: dużo tlenu }, { value: malo, label: mało tlenu }]
steps:
  - title: Dużo tlenu
    text: 'Dwa atomy węgla i **dwie** cząsteczki tlenu. Każdy atom C dostaje dwa atomy O – powstają dwie cząsteczki $\text{CO}_2$.'
    state: { tlen: duzo }
  - title: Za mało tlenu
    text: 'Teraz na dwa atomy węgla przypada tylko **jedna** cząsteczka $\text{O}_2$. Po jej rozerwaniu każdy atom C dostaje tylko jeden atom O – powstają dwie cząsteczki $\text{CO}$.'
    state: { tlen: malo }
  - title: Skąd dwójki w równaniu?
    text: 'Policz atomy w modelu: po lewej 2 atomy C i 2 atomy O, po prawej też. Stąd zapis $\text{2 C} + \text{O}_2 \to \text{2 CO}$.'
    state: { tlen: malo }
    focus: model
  - title: Cichy zabójca
    text: 'Czad nie ma barwy ani zapachu, więc zmysły go nie wykryją. Ostrzega przed nim tylko **czujnik czadu**.'
    state: { tlen: malo }
    focus: czujnik
parts:
  - id: model
    name: Model drobinowy
    text: 'Grafitowe kulki to atomy węgla, czerwone – atomy tlenu. Liczba atomów każdego pierwiastka przed i po reakcji jest taka sama.'
  - id: rownanie
    name: Tlenek węgla(II)
    text: 'Bezbarwny, bezwonny gaz. Wiąże się z hemoglobiną ponad 200 razy silniej niż tlen i blokuje transport tlenu we krwi.'
  - id: czujnik
    name: Czujnik czadu
    text: 'Elektroniczny detektor, który włącza alarm, gdy w powietrzu pojawi się $\text{CO}$. Montuje się go w pobliżu pieca, kominka lub gazowego podgrzewacza wody.'
  - id: zasada
    name: Tylko model
    text: 'Ze względu na skrajną toksyczność czadu nie otrzymuje się go w szkolnej pracowni.'
```

**Schemat słowny:** węgiel + tlen → tlenek węgla(II)

**Równanie reakcji:**

$$
\text{2 C} + \text{O}_2 \to \text{2 CO}
$$

Przyjrzyj się uważnie współczynnikom w tym równaniu! Cząsteczka tlenu ($\text{O}_2$) składa się z 2 atomów tlenu, więc po jej rozerwaniu wystarcza tlenu dokładnie dla **dwóch** atomów węgla – powstają **dwie** cząsteczki $\text{CO}$. Sprawdźmy bilans:
- po lewej stronie: 2 atomy $\text{C}$ i 2 atomy $\text{O}$,
- po prawej stronie: 2 atomy $\text{C}$ i 2 atomy $\text{O}$.

Wszystko się zgadza! Ze względu na skrajną toksyczność tlenku węgla(II) nie otrzymuje się go w szkolnej pracowni w otwartych naczyniach – jego powstawanie i właściwości omawiamy teoretycznie, a tę wiedzę wykorzystujemy do ratowania zdrowia i życia.

## Porównanie trzech tlenków: SO₂, CO₂ i CO

| Cecha | Tlenek siarki(IV) ($\text{SO}_2$) | Tlenek węgla(IV) ($\text{CO}_2$) | Tlenek węgla(II) ($\text{CO}$, czad) |
|---|---|---|---|
| Równanie powstawania | $\text{S} + \text{O}_2 \to \text{SO}_2$ | $\text{C} + \text{O}_2 \to \text{CO}_2$ | $\text{2 C} + \text{O}_2 \to \text{2 CO}$ |
| Warunki powstania | spalanie siarki w tlenie / powietrzu | spalanie węgla przy **dużym** dostępie tlenu | spalanie węgla przy **ograniczonym** dostępie tlenu |
| Barwa i zapach | bezbarwny, **ostry i duszący zapach** | bezbarwny, **bezwonny** | bezbarwny, **bezwonny** |
| Wykrywanie | ostry zapach (ostrożnie, pod wyciągiem!), w roztworze daje odczyn kwasowy | powoduje **zmętnienie wody wapiennej** | wykrywany elektronicznym **czujnikiem czadu** |
| Wpływ na zdrowie i środowisko | toksyczny, drażni drogi oddechowe, powoduje kwaśne deszcze | w dużym stężeniu utrudnia oddychanie; główny gaz cieplarniany | **silna trucizna** – cichy zabójca, blokuje transport tlenu we krwi |

## Dlaczego czad nazywamy „cichym zabójcą”?

W filmach pożar zawsze kojarzy się z gęstym, gryzącym dymem. Tymczasem **czad ($\text{CO}$) nie ma ani barwy, ani zapachu, ani smaku**. Człowiek nie czuje szczypania w oczy ani kaszlu – pojawia się jedynie senność, ból głowy, zawroty głowy, a potem utrata przytomności.

Dlaczego $\text{CO}$ jest aż tak zabójczy? W naszych czerwonych krwinkach znajduje się **hemoglobina** – białko, które odbiera tlen z płuc i rozwozi go do mózgu, serca i mięśni. Cząsteczki czadu wiążą się z hemoglobiną ponad **200 razy silniej** niż cząsteczki tlenu! Gdy w pokoju znajduje się nawet niewielka ilość $\text{CO}$, hemoglobina zostaje „zablokowana” i komórki organizmu duszą się z braku tlenu, mimo że osoba cały czas oddycha.

```callout
kind: wskazowka
title: Cztery domowe zasady, które ratują życie przed czadem
text: |
  1. **Zamontuj czujnik czadu (detektor $\text{CO}$)** w pobliżu pieca, kominka lub gazowego podgrzewacza wody i regularnie sprawdzaj jego baterię.
  2. **Nigdy nie zaklejaj kratek wentylacyjnych** w łazience ani kuchni – świeże powietrze dostarcza tlenu do spalania i usuwa spaliny.
  3. **Zlecaj coroczny przegląd kominiarski** przewodów wentylacyjnych i dymowych oraz przegląd urządzeń grzewczych.
  4. Jeśli czujnik czadu włączy alarm: natychmiast otwórz szeroko okna, wyłącz urządzenie grzewcze (jeśli to bezpieczne), opuść budynek i wezwij służby ratunkowe (112).
```

## Poćwicz w praktyce

```order
title: Kolejność czynności w doświadczeniu spalania węgla
task: 'Ułóż etapy doświadczenia spalania węgla przy dużym dostępie tlenu i wykrywania produktu w prawidłowej kolejności.'
items:
  - 'Umieszczenie kawałka węgla na łyżeczce do spalań i rozżarzenie go w płomieniu palnika'
  - 'Wprowadzenie żarzącego się węgla do kolby wypełnionej czystym tlenem'
  - 'Wyjęcie łyżeczki po zakończeniu spalania i dolanie do kolby klarownej wody wapiennej'
  - 'Ostrożne wstrząśnięcie zawartością kolby i obserwacja zmętnienia wody wapiennej'
```

```reveal
title: Mit do obalenia i rachunek atomów
prompt: |
  Ktoś mówi: „W łazience mam gazowy podgrzewacz wody, ale nie potrzebuję czujnika czadu, bo gdyby coś się ulatniało, od razu poczuję zapach dymu i zobaczę mgłę”.

  1. Wyjaśnij za pomocą właściwości chemicznych i fizycznych tlenku węgla(II), dlaczego to rozumowanie jest śmiertelnie błędne.
  2. Zapisz równanie reakcji powstawania czadu z węgla i tlenu oraz wyjaśnij, dlaczego przed symbolem $\text{C}$ i przed wzorem $\text{CO}$ stoi współczynnik 2.
hint: 'Przypomnij sobie barwę i zapach $\text{CO}$ z tabeli porównawczej. W drugiej części policz atomy tlenu w cząsteczce $\text{O}_2$ oraz w cząsteczce $\text{CO}$.'
answer: |
  1. **Tlenek węgla(II) ($\text{CO}$, czad) jest gazem całkowicie bezbarwnym i bezwonnym.** Nie tworzy dymu ani mgły i nie ma żadnego zapachu, dlatego zmysły człowieka nie są w stanie wykryć jego obecności. Jedyną pewną ochroną jest sprawna wentylacja i elektroniczny czujnik czadu.

  2. Równanie reakcji: $\text{2 C} + \text{O}_2 \to \text{2 CO}$. Cząsteczka tlenu $\text{O}_2$ składa się z **dwóch** atomów tlenu, a każda cząsteczka $\text{CO}$ zawiera tylko **jeden** atom tlenu. Z jednej cząsteczki $\text{O}_2$ mogą więc powstać dwie cząsteczki $\text{CO}$, do czego potrzebne są dwa atomy węgla ($\text{2 C}$).
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Jaką barwą płomienia spala się siarka w tlenie i jaki gaz wówczas powstaje?
    options:
      - text: 'spala się niebieskim płomieniem i powstaje tlenek siarki(IV) ($\text{SO}_2$) o ostrym, duszącym zapachu'
        correct: true
      - text: 'spala się zielonym płomieniem i powstaje bezwonny tlenek węgla(IV) ($\text{CO}_2$)'
        feedback: 'Z siarki i tlenu nie może powstać związek węgla – płomień siarki jest niebieski, a produkt to $\text{SO}_2$.'
      - text: 'spala się czerwonym płomieniem i powstaje bezwonny tlenek siarki(IV)'
        feedback: 'Płomień siarki jest niebieski, a $\text{SO}_2$ ma bardzo ostry, drażniący zapach.'
      - text: 'siarka w ogóle się nie pali, tylko topi się w temperaturze pokojowej'
        feedback: 'Siarka topi się po podgrzaniu i łatwo zapala się w powietrzu oraz w tlenie.'
  - question: Który zapis jest poprawnie zbilansowanym równaniem reakcji spalania węgla przy ograniczonym dostępie tlenu?
    options:
      - text: '$\text{2 C} + \text{O}_2 \to \text{2 CO}$'
        correct: true
      - text: '$\text{C} + \text{O}_2 \to \text{CO}$'
        feedback: 'Policz atomy tlenu: po lewej stronie są 2 atomy O, a po prawej tylko 1. To równanie nie jest zbilansowane!'
      - text: '$\text{C} + \text{O}_2 \to \text{CO}_2$'
        feedback: 'To równanie opisuje spalanie przy dużym dostępie tlenu, w którym powstaje tlenek węgla(IV), a nie czad.'
      - text: '$\text{2 C} + \text{2 O}_2 \to \text{2 CO}_2$'
        feedback: 'Współczynniki da się skrócić przez 2, a produktem jest $\text{CO}_2$ (duży dostęp tlenu), nie $\text{CO}$.'
  - question: Jaką obserwację należy zapisać w dzienniku laboratoryjnym po wprowadzeniu tlenku węgla(IV) do kolby z klarowną wodą wapienną?
    options:
      - text: 'Klarowna woda wapienna mętnieje (staje się biała).'
        correct: true
      - text: 'Woda wapienna zabarwia się na intensywnie niebieski kolor.'
        feedback: 'Niebieski jest płomień siarki, natomiast woda wapienna pod wpływem $\text{CO}_2$ mętnieje na biało.'
      - text: 'Woda wapienna zaczyna wrzeć i zapala się jasnym płomieniem.'
        feedback: '$\text{CO}_2$ nie jest palny – wręcz przeciwnie, używa się go w gaśnicach!'
      - text: 'Nie zachodzą żadne widoczne zmiany.'
        feedback: 'Woda wapienna reaguje z $\text{CO}_2$, tworząc biały osad, więc zmętnienie jest dobrze widoczne.'
  - question: Dlaczego spalanie siarki w pracowni szkolnej wykonuje się pod wyciągiem laboratoryjnym?
    options:
      - text: 'Ponieważ powstający tlenek siarki(IV) ($\text{SO}_2$) jest toksyczny i silnie drażni drogi oddechowe.'
        correct: true
      - text: 'Ponieważ siarka w powietrzu pokojowym w ogóle nie chce się zapalić bez wyciągu.'
        feedback: 'Wyciąg nie ułatwia zapłonu – służy do bezpiecznego odprowadzania szkodliwych gazów.'
      - text: 'Ponieważ podczas spalania siarki powstaje wyłącznie nieszkodliwa para wodna.'
        feedback: 'Podczas spalania siarki powstaje toksyczny $\text{SO}_2$, nie para wodna.'
  - question: Które zdania o tlenku węgla(II) ($\text{CO}$, czadzie) są prawdziwe? (Wybierz wszystkie poprawne.)
    multiple: true
    options:
      - text: 'Powstaje podczas spalania węgla przy ograniczonym dostępie tlenu.'
        correct: true
      - text: 'Jest gazem całkowicie bezbarwnym i bezwonnym.'
        correct: true
      - text: 'Łączy się z hemoglobiną znacznie silniej niż tlen, blokując jego transport w organizmie.'
        correct: true
      - text: 'Łatwo go rozpoznać po gryzącym zapachu przypominającym zapach zapałki.'
        feedback: 'Gryzący zapach ma $\text{SO}_2$, natomiast czad ($\text{CO}$) jest całkowicie bezwonny!'
```

## Podsumowanie

- **Spalanie siarki** (wykonywane pod wyciągiem!) przebiega niebieskim płomieniem i prowadzi do powstania bezbarwnego, ostro pachnącego, toksycznego **tlenku siarki(IV)**: $\text{S} + \text{O}_2 \to \text{SO}_2$.
- **Spalanie węgla przy dużym dostępie tlenu** daje bezbarwny, bezwonny **tlenek węgla(IV)**: $\text{C} + \text{O}_2 \to \text{CO}_2$. Jego obecność potwierdzamy za pomocą **wody wapiennej**, która mętnieje.
- **Spalanie węgla przy ograniczonym dostępie tlenu** prowadzi do powstania **tlenku węgla(II)** (czadu): $\text{2 C} + \text{O}_2 \to \text{2 CO}$.
- **Czad ($\text{CO}$)** jest śmiertelnie groźnym, bezbarwnym i bezwonnym gazem, który blokuje transport tlenu przez hemoglobinę. Skuteczną ochroną w domu jest sprawna wentylacja, regularny przegląd kominów oraz **czujnik czadu**.
