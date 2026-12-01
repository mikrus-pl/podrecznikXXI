---
title: "Projektowanie doświadczenia: czynniki istotne i nieistotne"
requirements: ["I.9", "I.14"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz czynniki istotne od nieistotnych w opisie wybranego zjawiska fizycznego,'
  - 'wskażesz zmienną niezależną, zmienną zależną oraz zmienne kontrolne w eksperymencie,'
  - 'zaplanujesz rzetelne doświadczenie, zmieniając naraz tylko jeden czynnik,'
  - 'dobierzesz odpowiednie przyrządy pomiarowe, w tym czujniki wbudowane w smartfon.'
keywords: [projektowanie doświadczenia, czynniki istotne, czynniki nieistotne, zmienna niezależna, zmienna zależna, zmienne kontrolne, czujniki smartfona]
---

## Dlaczego eksperyment z dwoma zmianami naraz niczego nie dowodzi?

Wyobraź sobie dwa szkolne zespoły badające, jak szybko stygnie gorąca herbata. Pierwszy zespół wlewa wrzątek do małej metalowej puszki i stawia ją na balkonie. Drugi wlewa tę samą wodę do dużego kubka ceramicznego, przykrywa go spodkiem i zostawia na ławce w ciepłej sali. Po dziesięciu minutach herbata z puszki jest już zimna, a ta z kubka nadal parzy.

Czy z tego porównania można uczciwie wywnioskować, że „metal gorzej trzyma ciepło niż ceramika”? Niestety nie! Zmieniono jednocześnie aż **cztery** rzeczy: materiał naczynia, jego wielkość, przykrycie oraz temperaturę otoczenia. Nie da się rozstrzygnąć, która z nich zadecydowała o wyniku.

Dobre doświadczenie fizyczne przypomina precyzyjne śledztwo. Zanim w ogóle dotkniemy stopera albo termometru, musimy ustalić, **co może wpływać na zjawisko**, oddzielić czynniki ważne od obojętnych i zapanować nad resztą.

## Czynniki istotne i nieistotne – nie wszystko ma znaczenie

Każde zjawisko w przyrodzie zachodzi w otoczeniu dziesiątek szczegółów: temperatury, oświetlenia, koloru przedmiotów, ich masy, kształtu czy pory dnia. Gdyby fizyka musiała uwzględniać wszystkie z nich jednocześnie, nie powstałby żaden użyteczny wzór. Sztuka polega na wyłowieniu **czynników istotnych** (takich, których zmiana wyraźnie wpływa na wynik) i odrzuceniu **czynników nieistotnych** (których wpływ jest zerowy albo pomijalnie mały w danych warunkach).

Najpierw sprawdź to samodzielnie na wahadle – zmieniaj jedną rzecz naraz:

```scene
model: fizyka/wahadlo
title: Które czynniki są istotne dla okresu wahadła?
caption: Zmieniaj suwakami długość, masę albo wychylenie i porównuj swoje wahadło z wzorcowym (100 cm, 100 g, 10°). Model liczy ruch z równania wahadła bez oporu powietrza.
height: 480
controls:
  - { id: dlugosc, label: Długość wahadła, type: slider, min: 20, max: 150, step: 5, value: 100, unit: cm }
  - { id: masa, label: Masa ciężarka, type: slider, min: 20, max: 500, step: 10, value: 100, unit: g }
  - { id: wychylenie, label: Wychylenie, type: slider, min: 5, max: 45, step: 1, value: 10, unit: "°" }
  - { id: wzorzec, label: Wahadło wzorcowe, type: toggle, value: true }
steps:
  - title: Pytanie badawcze
    text: 'Od czego zależy okres wahadła? Punkt odniesienia: 100 cm, 100 g, wychylenie 10°. Stoper liczy pełne wahnięcia i pokazuje okres – ok. $2{,}01\ \text{s}$.'
    focus: stoper
    state: { dlugosc: 100, masa: 100, wychylenie: 10, wzorzec: true }
  - title: Pułapka – dwie zmiany naraz
    text: 'Skracamy nić do 40 cm **i** zwiększamy masę do 200 g. Wahadło kołysze się dużo szybciej (ok. $1{,}27\ \text{s}$). Ale co to spowodowało – długość czy masa? Z tej próby nie da się tego rozstrzygnąć.'
    state: { dlugosc: 40, masa: 200, wychylenie: 10 }
  - title: Zmieniam tylko masę
    text: 'Długość wraca do 100 cm, masa rośnie do 400 g, wychylenie zostaje 10°. Wahadło kołysze się **razem** z wzorcowym – masa zwartego ciężarka jest czynnikiem **nieistotnym**.'
    focus: ciezarek
    state: { dlugosc: 100, masa: 400, wychylenie: 10 }
  - title: Zmieniam tylko długość
    text: 'Masa wraca do 100 g, długość maleje do 40 cm: okres ok. $1{,}27\ \text{s}$. Dla 70 cm wyszłoby ok. $1{,}68\ \text{s}$, dla 100 cm – $2{,}01\ \text{s}$. Długość jest czynnikiem **istotnym**.'
    focus: nic
    state: { dlugosc: 40, masa: 100, wychylenie: 10 }
  - title: Zmieniam tylko wychylenie
    text: 'Długość 100 cm, wychylenie 30°: okres rośnie z $2{,}01$ do ok. $2{,}04\ \text{s}$. Przy ręcznym stoperze (niepewność ok. $0{,}2\ \text{s}$) tej różnicy nie zauważysz – przy małych wychyleniach czynnik jest **pomijalny**.'
    focus: katomierz
    state: { dlugosc: 100, masa: 100, wychylenie: 30 }
  - title: Role w doświadczeniu
    text: 'Plan badania wpływu długości: **zmienna niezależna** – długość nici; **zmienna zależna** – okres; **zmienne kontrolne** – masa ciężarka i wychylenie (stałe). Kolor nici czy materiał statywu możemy pominąć.'
    focus: nic
    state: { dlugosc: 100, masa: 100, wychylenie: 10 }
  - title: Twoja kolej
    text: 'Przełącz się na „Odkrywaj” i zaplanuj sprawdzenie wpływu wychylenia (5°, 25°, 45°). Co jest teraz zmienną niezależną, a co zmiennymi kontrolnymi?'
    state: { dlugosc: 100, masa: 100, wychylenie: 10 }
parts:
  - id: statyw
    name: Statyw
    text: Trzyma nieruchomo punkt zawieszenia. Jego materiał nie wpływa na okres.
  - id: nic
    name: Nić – długość wahadła
    text: 'Długość mierzymy od punktu zawieszenia do środka ciężarka. To czynnik istotny: im dłuższe wahadło, tym dłuższy okres.'
  - id: ciezarek
    name: Ciężarek
    text: Jego masę zmieniasz drugim suwakiem. Masa zwartego ciężarka nie zmienia okresu (opór powietrza jest tu mały).
  - id: katomierz
    name: Kątomierz i wychylenie
    text: Zielony klin pokazuje wychylenie początkowe. Przy małych wychyleniach jego wpływ na okres jest pomijalny.
  - id: stoper
    name: Stoper
    text: 'Liczy pełne wahnięcia i czas. Okres: $T = \dfrac{\text{czas}}{\text{liczba wahnięć}}$ – to zmienna zależna.'
  - id: wzorzec
    name: Wahadło wzorcowe
    text: 'Zawsze 100 cm, 100 g, 10°. Porównanie z nim od razu pokazuje, czy zmiana jednego czynnika wpłynęła na okres.'
```

Spójrz na trzy klasyczne przykłady:

- **Wahadło proste**: chcesz zmierzyć czas jednego pełnego wahnięcia (okres drgań). **Istotna** jest długość nici oraz przyciąganie grawitacyjne (na Księżycu wahadło kołysze się wolniej niż na Ziemi). Zaskakująco **nieistotna** okazuje się masa ciężarka (pod warunkiem, że ciężarek jest zwarty i opór powietrza jest mały), a całkowicie nieistotny jest kolor nici czy materiał statywu.
- **Spadanie ciał**: upuść z wysokości $2\ \text{m}$ płaską kartkę papieru i dokładnie taką samą kartkę zgniecioną w ciasną kulkę. Kulka spadnie w ułamku sekundy, a płaska kartka będzie powoli szybować. W powietrzu **kształt i powierzchnia czołowa są bardzo istotne**, bo decydują o sile oporu powietrza. Ale uwaga – jeśli wypompujemy powietrze ze szklanej rury (uzyskamy **próżnię**), opór znika! W próżni kształt i masa przestają być istotne: piórko i metalowa kulka spadają ramię w ramię.
- **Stygnięcie gorącego napoju**: **istotne** są różnica temperatur między napojem a otoczeniem, przykrycie naczynia (ogranicza ucieczkę energii z parą), grubość i materiał izolacji oraz powierzchnia naczynia. **Nieistotne** są smak herbaty, kolor podstawki czy to, czy napój mieszano w prawo, czy w lewo.

| Zjawisko | Czynniki istotne | Czynniki nieistotne (lub pomijalne) |
| --- | --- | --- |
| Okres małych drgań wahadła | Długość nici, wartość przyspieszenia grawitacyjnego | Masa zwartego ciężarka, kolor nici, materiał uchwytu |
| Spadanie w powietrzu | Wysokość zrzutu, kształt i powierzchnia czołowa, masa (względem oporu powietrza) | Kolor obiektu, temperatura pokoju (w zwykłym zakresie) |
| Spadanie w próżni | Wysokość zrzutu, przyspieszenie grawitacyjne | Kształt, rozmiar, masa ciała |
| Szybkość stygnięcia wody w kubku | Temperatura początkowa i otoczenia, przykrycie, materiał i kształt naczynia, ruch powietrza | Kolor stołu, rodzaj rozpuszczonej herbaty (w małej ilości) |

Jak bardzo istotność czynnika zależy od warunków, widać na spadaniu tej samej kartki papieru:

```scene
model: fizyka/spadanie
title: Kształt kartki – istotny w powietrzu, nieistotny w próżni
caption: Wybierz ciała w obu rurach („zgnieciona” i „płaska” to ta sama kartka papieru, 5 g). Ruch jest zwolniony 4 razy, ale stopery pokazują prawdziwy czas spadania. Czasy liczy model z oporem powietrza rosnącym z kwadratem prędkości.
height: 500
controls:
  - id: lewe
    label: Lewa rura
    type: choice
    value: papier
    options:
      - { value: stal, label: stal }
      - { value: jablko, label: jabłko }
      - { value: papier, label: zgnieciona }
      - { value: kartka, label: płaska }
      - { value: piorko, label: piórko }
  - id: prawe
    label: Prawa rura
    type: choice
    value: kartka
    options:
      - { value: stal, label: stal }
      - { value: jablko, label: jabłko }
      - { value: papier, label: zgnieciona }
      - { value: kartka, label: płaska }
      - { value: piorko, label: piórko }
  - { id: powietrze, label: Powietrze w rurach, type: toggle, value: true }
steps:
  - title: Jedna kartka, dwa kształty
    text: 'Z wysokości 2 m puszczamy w tej samej chwili kartkę zgniecioną w kulkę i taką samą kartkę płaską. Masa obu – 5 g. Zmieniamy **tylko kształt**.'
    focus: zaczep
    state: { lewe: papier, prawe: kartka, powietrze: true, wysokosc: 2 }
  - title: Kształt jest istotny
    text: 'Kulka spada ok. $0{,}68\ \text{s}$, płaska kartka – ok. $1{,}6\ \text{s}$. Masa jest ta sama, więc różnicę robi kształt i powierzchnia czołowa, czyli to, jak mocno hamuje powietrze.'
    state: { lewe: papier, prawe: kartka, powietrze: true, wysokosc: 2 }
  - title: Zmieniamy warunki – próżnia
    text: 'Wypompowujemy powietrze. Obie kartki lądują jednocześnie, po ok. $0{,}64\ \text{s}$. Bez oporu powietrza kształt przestaje być czynnikiem istotnym.'
    focus: pompa
    camera: [1.9, 1.5, 3.8]
    target: [0.4, 0.95, 0]
    state: { lewe: papier, prawe: kartka, powietrze: false, wysokosc: 2 }
  - title: Masa w próżni
    text: 'Piórko jest ponad sto razy lżejsze od stalowej kulki, a w próżni spada tak samo: ok. $0{,}64\ \text{s}$. W próżni nieistotne są kształt, rozmiar i masa – zostaje wysokość i przyspieszenie grawitacyjne.'
    state: { lewe: stal, prawe: piorko, powietrze: false, wysokosc: 2 }
  - title: Kiedy powietrze można pominąć?
    text: 'Stalowa kulka i jabłko z wysokości 1 m **w powietrzu**: oba ok. $0{,}45\ \text{s}$ – tyle samo co w próżni. Dla zwartych, ciężkich ciał na małej wysokości opór powietrza jest pomijalny; dla kartki czy piórka – decydujący.'
    focus: miarka
    state: { lewe: stal, prawe: jablko, powietrze: true, wysokosc: 1 }
parts:
  - id: cialo-lewe
    name: Ciało w lewej rurze
    text: Wybierasz je pierwszym wyborem pod modelem. Masa jest podana nad rurą.
  - id: cialo-prawe
    name: Ciało w prawej rurze
    text: Wybierasz je drugim wyborem. Porównuj ciała parami, zmieniając jedną cechę naraz.
  - id: rury
    name: Szklane rury
    text: Identyczne rury – to zmienna kontrolna. W obu jest powietrze albo w obu próżnia.
  - id: powietrze
    name: Powietrze
    text: Drobiny powietrza, które spadające ciało musi rozpychać. To one dają opór powietrza.
  - id: pompa
    name: Pompa próżniowa
    text: Wypompowuje powietrze z rur. W próżni opór powietrza znika.
  - id: miarka
    name: Miarka
    text: Pokazuje wysokość w metrach. Wysokość zrzutu to czynnik istotny w powietrzu i w próżni.
  - id: zaczep
    name: Zaczepy
    text: Elektromagnesy puszczają oba ciała w tej samej chwili – ręka nie zrobiłaby tego równo.
```

```callout
kind: uwaga
title: Istotność czynnika zależy od warunków i dokładności
text: 'Ten sam czynnik może być nieistotny w jednym doświadczeniu i kluczowy w innym. Opór powietrza prawie nie przeszkadza przy zrzucie stalowej kulki z wysokości stołu ($1\ \text{m}$), ale przy skoku ze spadochronem z $4000\ \text{m}$ jest absolutnie decydujący! Zawsze warto zapytać: „jak duży jest wpływ tego czynnika w naszej skali pomiaru?”.'
```

## Złota zasada eksperymentu: kontrola zmiennych

Kiedy na zjawisko wpływa kilka istotnych czynników, badamy je **po jednym naraz**. W metodologii badań naukowych każdy czynnik otrzymuje swoją wyraźną rolę:

- **Zmienna niezależna** – jeden czynnik, który **celowo zmieniamy** w kolejnych próbach (to jest „pokrętło”, którym kręcimy).
- **Zmienna zależna** – wielkość, którą **mierzymy jako rezultat** (sprawdzamy, czy i jak reaguje na nasze pokrętło).
- **Zmienne kontrolne** – wszystkie pozostałe czynniki istotne, które **utrzymujemy sztywno na stałym poziomie**, aby nie zniekształcały wyniku.

Wróćmy do badania stygnięcia herbaty. Chcemy sprawdzić wyłącznie wpływ **materiału kubka** (metal, ceramika, pianka styropianowa). Wtedy:
- **zmienna niezależna**: rodzaj materiału kubka;
- **zmienna zależna**: spadek temperatury wody po $10\ \text{min}$;
- **zmienne kontrolne**: dokładnie taka sama objętość wody (np. $200\ \text{ml}$), ta sama temperatura początkowa (np. $80\ ^\circ\text{C}$), zbliżony kształt i średnica otworu kubków, brak przykrywek (albo identyczne przykrywki na wszystkich), to samo pomieszczenie bez przeciągu.

```callout
kind: zapamietaj
title: Jedna zmiana naraz
text: 'Jeśli w doświadczeniu zmienisz jednocześnie dwa czynniki istotne, nie dowiesz się, który z nich wywołał obserwowany skutek. Rzetelny eksperyment zmienia **jedną zmienną niezależną**, a wszystkie istotne zmienne kontrolne trzyma na stałym poziomie.'
```

## Dobór przyrządów i laboratorium w Twojej kieszeni

Nawet świetnie wymyślony plan zawiedzie, jeśli sięgniemy po złe narzędzie. Dobierając przyrząd pomiarowy, zwracamy uwagę na dwie sprawy: **zakres pomiarowy** (czy mierzy od za małych do wystarczająco dużych wartości) oraz **rozdzielczość / dokładność** (czy dostrzeże spodziewaną różnicę).

- Nie ważymy pojedynczego spinacza biurowego na domowej wadze łazienkowej (jej działka to $100\ \text{g}$, a spinacz waży poniżej $1\ \text{g}$). Zamiast tego używamy wagi kuchennej lub jubilerskiej – albo ważymy 100 identycznych spinaczy naraz i dzielimy wynik przez 100!
- Nie mierzymy ręcznym stoperem pojedynczego zrzutu kulki z wysokości $50\ \text{cm}$ (spadek trwa około $0{,}32\ \text{s}$, a ludzki czas reakcji to około $0{,}2\ \text{s}$!). W takiej sytuacji znacznie lepiej nagrać upadek smartfonem w trybie zwolnionego tempa (*slow motion*, $120$ lub $240$ klatek na sekundę) i policzyć klatki na tle przyłożonej miarki.

Współczesny smartfon to zresztą miniaturowe laboratorium fizyczne z zestawem precyzyjnych czujników (dostępnych m.in. w bezpłatnych aplikacjach edukacyjnych, takich jak Phyphox):

- **kamera slow motion** – dokładny pomiar krótkich czasów i toru ruchu,
- **akcelerometr** – badanie przyspieszenia w ruszającej windzie, autobusie albo na huśtawce,
- **mikrofon i analizator dźwięku** – pomiar częstotliwości dźwięków oraz czasu między dwoma klaśnięciami lub uderzeniami kulki o podłogę (stoper akustyczny!),
- **czujnik światła (luksomierz)** – sprawdzanie, jak natężenie światła maleje z odległością od żarówki,
- **barometr** (w wielu modelach) – pomiar zmiany ciśnienia przy wejściu z parteru na najwyższe piętro budynku.

```steps
title: Planowanie doświadczenia w zespole – krok po kroku
steps:
  - icon: 🎯
    title: Doprecyzuj pytanie badawcze
    text: 'Zamiast ogólnika „co wpływa na zjazd samochodziku?”, zapisz konkret: „jak kąt nachylenia równi wpływa na prędkość końcową wózka zjeżdżającego z tej samej długości toru?”.'
  - icon: 🎛️
    title: Wypisz czynniki i rozdziel zmienne
    text: 'Sporządź listę wszystkich czynników mogących wpływać na wynik. Wybierz **jedną zmienną niezależną**, wskaż **zmienną zależną**, a resztę istotnych wpisz na listę **zmiennych kontrolnych**.'
  - icon: 🧰
    title: Dobierz przyrządy i przygotuj próbę próbną
    text: 'Sprawdź, czy przyrząd ma odpowiedni zakres i dokładność (np. stoper akustyczny w telefonie zamiast ręcznego klikania). Wykonaj 1–2 próby testowe, żeby wychwycić usterki.'
  - icon: 📋
    title: Zaplanuj powtórzenia i tabelę wyników
    text: 'Każde ustawienie zmierz co najmniej 3–5 razy, żeby wykryć przypadkowe zakłócenia. Podziel role w zespole: jedna osoba uruchamia układ, druga obsługuje czujnik, trzecia zapisuje dane.'
done: Wiem, jak zaprojektować doświadczenie od zera
```

## Zaplanuj i sprawdź w praktyce

```match
title: Przyporządkuj elementy doświadczenia nad izolacją kubka z gorącą wodą
pairs:
  - { left: 'Grubość warstwy pianki owiniętej wokół kubka ($0\ \text{mm}$, $5\ \text{mm}$, $10\ \text{mm}$)', right: 'Zmienna niezależna' }
  - { left: 'Spadek temperatury wody po $10\ \text{min}$', right: 'Zmienna zależna' }
  - { left: 'Ta sama objętość wody ($250\ \text{ml}$) i temperatura startowa ($85\ ^\circ\text{C}$)', right: 'Zmienne kontrolne' }
  - { left: 'Kolor długopisu, którym zapisujemy wyniki w tabeli', right: 'Czynnik nieistotny' }
```

```reveal
title: 'Zadanie projektowe: Jak zbadać wpływ powierzchni na szybkość parowania wody?'
prompt: 'Zaprojektuj proste doświadczenie domowe sprawdzające hipotezę: „Im większa powierzchnia lustra wody, tym szybciej woda paruje”. Wskaż zmienną niezależną, zmienną zależną, co najmniej trzy zmienne kontrolne oraz sposób pomiaru.'
hint: 'Pomyśl o naczyniach o różnej średnicy (np. wąska szklanka, szeroka miska, płaski talerz) oraz o wadze kuchennej do pomiaru ubytku masy wody.'
answer: '**Zmienna niezależna**: pole powierzchni swobodnej wody (np. trzy naczynia o średnicach $6\ \text{cm}$, $12\ \text{cm}$ i $20\ \text{cm}$). **Zmienna zależna**: ubytek masy wody po określonym czasie (np. po $24\ \text{h}$), mierzony wagą kuchenną o dokładności $1\ \text{g}$. **Zmienne kontrolne**: taka sama początkowa masa wody w każdym naczyniu (np. po $150\ \text{g}$), to samo miejsce w pokoju (ta sama temperatura, wilgotność powietrza i nasłonecznienie, brak przeciągu), ten sam czas trwania pomiaru. **Wskazówka**: ważymy każde naczynie razem z wodą na początku i na końcu – różnica mas to dokładnie masa wody, która wyparowała.'
```

```reveal
title: 'Zagadka z Księżyca: Młotek i piórko w misji Apollo 15'
prompt: 'W 1971 roku astronauta David Scott stanął na powierzchni Księżyca i upuścił jednocześnie geologiczny młotek oraz sokole piórko z tej samej wysokości. Oba przedmioty uderzyły o grunt w dokładnie tej samej chwili. Dlaczego w szkolnej sali ten sam eksperyment kończy się zupełnie inaczej?'
hint: 'Porównaj otoczenie na Ziemi i na Księżycu – jaki czynnik fizyczny jest obecny w klasie, a nieobecny na Księżycu?'
answer: 'Na Księżycu praktycznie nie ma atmosfery (panuje próżnia), więc nie działa **opór powietrza**. W próżni wszystkie ciała spadają z takim samym przyspieszeniem grawitacyjnym – masa, kształt i powierzchnia są czynnikami nieistotnymi. W klasie powietrze stawia bardzo duży opór w porównaniu z niewielkim ciężarem piórka, dlatego kształt i powierzchnia stają się kluczowymi czynnikami istotnymi i spowalniają piórko.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Zespół chce sprawdzić, czy okres drgań wahadła zależy od długości nici. Który zestaw prób jest zaplanowany poprawnie?'
    options:
      - text: 'Długości nici $40\ \text{cm}$, $70\ \text{cm}$, $100\ \text{cm}$; za każdym razem ten sam ciężarek i takie samo niewielkie wychylenie $10^\circ$.'
        correct: true
      - text: 'Nić $40\ \text{cm}$ z ciężarkiem $50\ \text{g}$, nić $70\ \text{cm}$ z ciężarkiem $100\ \text{g}$, nić $100\ \text{cm}$ z ciężarkiem $200\ \text{g}$.'
        feedback: 'Zmieniono jednocześnie długość nici i masę ciężarka – nie przestrzegano zasady kontroli zmiennych.'
      - text: 'Ta sama długość nici $70\ \text{cm}$, ale zmienne wychylenia $10^\circ$, $30^\circ$ i $60^\circ$.'
        feedback: 'Ten układ bada wpływ kąta wychylenia, a nie długości nici.'
      - text: 'Jednorazowy pomiar wahadła o długości $100\ \text{cm}$.'
        feedback: 'Bez zmiany długości nici nie da się zbadać jej wpływu na okres drgań.'
  - question: 'W doświadczeniu badamy, jak kolor kartki (biała, szara, czarna) wpływa na przyrost jej temperatury pod lampą biurkową po $5\ \text{min}$. Co jest w tym doświadczeniu zmienną zależną?'
    options:
      - text: 'Przyrost temperatury kartki po $5\ \text{min}$.'
        correct: true
      - text: 'Kolor kartki.'
        feedback: 'Kolor kartki celowo wybieramy, więc jest zmienną niezależną.'
      - text: 'Odległość lampy od kartki.'
        feedback: 'Odległość lampy trzeba utrzymywać stałą – to zmienna kontrolna.'
      - text: 'Moc żarówki w lampie.'
        feedback: 'Moc żarówki musi być stała dla wszystkich prób – to zmienna kontrolna.'
  - question: 'Który czynnik jest nieistotny podczas pomiaru czasu spadania stalowej kulki w próżni z wysokości $1{,}5\ \text{m}$?'
    options:
      - text: 'Masa kulki i jej kształt.'
        correct: true
      - text: 'Wysokość, z której kulka zostaje puszczona.'
        feedback: 'Wysokość decyduje bezpośrednio o czasie spadania – jest czynnikiem istotnym.'
      - text: 'Wartość przyspieszenia grawitacyjnego planety.'
        feedback: 'Na Księżycu ta sama kulka spada znacznie wolniej niż na Ziemi – grawitacja jest istotna.'
      - text: 'Czy kulkę puszczono z bezruchu, czy rzucono w dół.'
        feedback: 'Prędkość początkowa wyraźnie zmienia czas lotu, więc jest czynnikiem istotnym.'
  - question: 'Masz zmierzyć grubość jednej kartki w zeszycie za pomocą zwykłej linijki z podziałką co $1\ \text{mm}$. Który sposób pomiaru jest najbardziej rzetelny?'
    options:
      - text: 'Zmierzyć grubość ściśniętego stosu 100 kartek i podzielić wynik przez 100.'
        correct: true
      - text: 'Przyłożyć linijkę do pojedynczej kartki i ocenić „na oko”, jaką część milimetra zajmuje.'
        feedback: 'Pojedyncza kartka jest około dziesięciokrotnie cieńsza od najmniejszej działki linijki – taki pomiar jest bardzo niedokładny.'
      - text: 'Zważyć cały zeszyt na wadze łazienkowej.'
        feedback: 'Masa zeszytu nie daje wprost grubości kartki bez znajomości gęstości papieru i masy okładki.'
      - text: 'Użyć taśmy mierniczej o długości $5\ \text{m}$.'
        feedback: 'Taśma miernicza ma taką samą lub gorszą rozdzielczość niż linijka.'
  - question: 'Które narzędzie w smartfonie najlepiej nadaje się do precyzyjnego wyznaczenia krótkiego czasu spadania kulki z wysokości $1\ \text{m}$ (około $0{,}45\ \text{s}$)?'
    options:
      - text: 'Stoper akustyczny w aplikacji pomiarowej lub nagranie wideo w trybie slow motion.'
        correct: true
      - text: 'Zwykły stoper uruchamiany i zatrzymywany ręcznie kciukiem.'
        feedback: 'Ludzki czas reakcji ($0{,}15\text{–}0{,}25\ \text{s}$) stanowi prawie połowę mierzonego czasu spadania!'
      - text: 'Kompas cyfrowy (magnetometr).'
        feedback: 'Kompas mierzy kierunek pola magnetycznego, a nie czas spadania.'
      - text: 'Czujnik natężenia światła (luksomierz).'
        feedback: 'Sam luksomierz bez specjalnej bramki świetlnej nie zastąpi stopera akustycznego ani nagrania klatkowego.'
```

## Podsumowanie

- Projektowanie doświadczenia zaczyna się od wypisania wszystkich potencjalnych czynników i rozdzielenia ich na **istotne** oraz **nieistotne** w danych warunkach.
- Czy dany czynnik jest istotny, zależy od warunków eksperymentu – opór powietrza decyduje o spadaniu kartki w klasie, lecz w próżni znika całkowicie.
- W rzetelnym doświadczeniu zmieniamy **jedną zmienną niezależną naraz**, mierzymy **zmienną zależną**, a wszystkie pozostałe istotne czynniki utrzymujemy stałe jako **zmienne kontrolne**.
- Przyrządy dobieramy do skali zjawiska; gdy pojedyncza wielkość jest bardzo mała (grubość kartki, czas jednego wahnięcia), mierzymy wielokrotność i dzielimy wynik.
- Smartfon z kamerą *slow motion*, mikrofonem, akcelerometrem i czujnikiem światła pozwala prowadzić zaskakująco precyzyjne pomiary poza profesjonalnym laboratorium.
