---
title: "Trawienie, wchłanianie i bakterie jelitowe"
requirements: ["3.1", "3.p1.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego organizm musi trawić złożone składniki pokarmowe i jak działają enzymy trawienne,'
  - 'podasz proste produkty trawienia węglowodanów, białek i tłuszczów,'
  - 'wyjaśnisz, jak kosmki i mikrokosmki jelitowe ułatwiają wchłanianie składników odżywczych do krwi i limfy,'
  - 'omówisz rolę mikrobioty jelitowej (w tym wytwarzanie witaminy K i witamin z grupy B) oraz wskażesz, co jej szkodzi.'
keywords: [trawienie, enzymy trawienne, glukoza, aminokwasy, kwasy tłuszczowe, glicerol, wchłanianie, kosmki jelitowe, mikrokosmki, limfa, mikrobiota jelitowa, witamina K, antybiotyki]
---

## Szafa, która nie mieści się w drzwiach

Wyobraź sobie, że kupujesz wielką drewnianą szafę i chcesz ją wnieść do małego pokoju na piętrze. Cała szafa nie zmieści się w wąskich drzwiach – jedyny sposób to rozkręcić ją na pojedyncze deski, przenieść element po elemencie i złożyć w środku na nowo.

Dokładnie taki sam problem ma Twój organizm z obiadem! Cząsteczki skrobi z ziemniaków, białek z kurczaka czy tłuszczów z oliwy są ogromne – setki, a nawet tysiące razy za duże, żeby przeniknąć przez mikroskopijną ścianę jelita do krwi i dalej do wnętrza komórek. Dopóki nie zostaną „rozkręcone” na drobniutkie elementy, komórki nie potrafią z nich skorzystać.

## Trawienie – praca molekularnych nożyczek

**Trawienie** to rozkład dużych, złożonych cząsteczek pokarmowych na małe, proste cegiełki, które rozpuszczają się w wodzie i bez trudu przenikają przez **błony komórkowe**. Do tego „cięcia” organizm używa wyspecjalizowanych białek – **enzymów trawiennych**.

```callout
kind: definicja
title: Enzym trawienny
text: 'Wyspecjalizowane białko przyspieszające rozkład konkretnego składnika pokarmowego na mniejsze cząsteczki. Każdy **enzym** działa jak klucz pasujący tylko do jednego zamka – enzym tnący skrobię nie ruszy białka ani tłuszczu.'
```

```scene
model: biologia/podroz-kesa
title: Nożyczki enzymatyczne w akcji
caption: 'Po lewej mapa podróży kęsa, po prawej to, co jest w kęsie. Cząsteczki są umowne: sześciokąt to glukoza, koralik to aminokwas – naprawdę łańcuchy skrobi i białek są dużo dłuższe. Przycisk w scenie prowadzi kęs dalej i zatrzymuje podróż.'
height: 480
start: steps
params: { widok: nozyczki, etap: 0, odtwarzaj: false }
controls:
  - { id: etap, label: Przystanek, type: slider, min: 0, max: 7, step: 1, value: 0 }
steps:
  - title: Co jest w kęsie?
    text: 'Kęs to mieszanka dużych cząsteczek: **skrobia** (łańcuch połączonych glukoz), **białko** (łańcuch aminokwasów) i **tłuszcz** (kropla). Do tego błonnik oraz małe cząsteczki wody, soli mineralnych i witamin.'
    state: { etap: 0 }
  - title: Jama ustna – pierwsze cięcie
    text: 'Enzym ze śliny (limonkowe nożyczki) tnie skrobię na krótsze kawałki. Białka i tłuszczu nie rusza – pasuje tylko do jednego „zamka”.'
    state: { etap: 1 }
  - title: Żołądek – cięcie białek
    text: 'Kęs minął gardło i przełyk, gdzie nic się nie trawi. W żołądku sok żołądkowy tnie **białko** na krótsze kawałki.'
    state: { etap: 4 }
  - title: Dwunastnica – żółć i sok trzustkowy
    text: '**Żółć** rozbija dużą kroplę tłuszczu na drobne kropelki, ale niczego nie tnie – nie zawiera enzymów. Dzięki temu enzymy dotrą do tłuszczu ze wszystkich stron. **Sok trzustkowy** tnie dalej skrobię i białko, a także zaczyna rozkładać drobne kropelki tłuszczu.'
    state: { etap: 5 }
  - title: Jelito cienkie – małe cegiełki
    text: 'Zostają pojedyncze cegiełki: **glukoza**, **aminokwasy** oraz **kwasy tłuszczowe i glicerol**. Są tak małe, że przechodzą przez ścianę jelita – glukoza i aminokwasy do krwi, produkty trawienia tłuszczów do limfy.'
    state: { etap: 6 }
  - title: Jelito grube – błonnik i woda
    text: 'Błonnika ludzkie enzymy nie przecięły. Rozkładają go dopiero **bakterie jelitowe**, które przy tym wytwarzają witaminy K i B. Ściany jelita grubego odzyskują wodę.'
    state: { etap: 7 }
parts:
  - id: skrobia
    name: Skrobia
    text: 'Węglowodan złożony z ziemniaków, pieczywa czy kasz – długi łańcuch cząsteczek **glukozy**. Trawienie zaczyna się w jamie ustnej, kończy w jelicie cienkim.'
  - id: bialka
    name: Białko
    text: 'Łańcuch **aminokwasów**. Trawienie zaczyna się w żołądku, kończy w jelicie cienkim.'
  - id: tluszcze
    name: Tłuszcz
    text: 'Najpierw **żółć** rozbija go na drobne kropelki, potem enzymy w jelicie cienkim rozkładają go na **kwasy tłuszczowe i glicerol**.'
  - id: blonnik
    name: Błonnik
    text: 'Ludzkie enzymy go nie trawią. W jelicie grubym rozkładają go bakterie jelitowe.'
  - id: male-czasteczki
    name: Woda, sole mineralne, witaminy
    text: 'Ich cząsteczki od początku są bardzo małe – przechodzą do krwi bez trawienia.'
  - id: mapa
    name: Mapa podróży
    text: 'Pokazuje, w którym odcinku przewodu pokarmowego jest teraz kęs.'
```

Zobacz w tabeli, na jakie „deski i śrubki” enzymy rozkładają główne składniki posiłku:

| Składnik przed trawieniem | Gdzie zachodzi trawienie? | Proste cegiełki po trawieniu |
|---|---|---|
| Węglowodany złożone (np. skrobia) | początek: jama ustna; dokończenie: jelito cienkie | **glukoza** (cukry proste) |
| Białka | początek: żołądek; dokończenie: jelito cienkie | **aminokwasy** |
| Tłuszcze (najpierw rozbite przez żółć na kropelki) | jelito cienkie (dwunastnica i dalsze odcinki) | **kwasy tłuszczowe i glicerol** |

```callout
kind: zapamietaj
title: Czego organizm NIE musi trawić?
text: '**Woda**, **składniki mineralne** oraz **witaminy** składają się z cząsteczek, które od początku są bardzo małe. Przechodzą przez ścianę jelita bez udziału enzymów trawiennych – większość prosto do krwi, a witaminy A, D, E i K razem z tłuszczami do limfy. Z kolei **błonnik** w ogóle nie ulega trawieniu przez ludzkie enzymy.'
```

## Kosmki i mikrokosmki – mieszkanie zwinięte w rurkę

Kiedy jedzenie jest już pocięte na glukozę, aminokwasy, kwasy tłuszczowe i glicerol, trzeba je jak najsprawniej przenieść ze światła jelita do wnętrza organizmu. Ten proces nazywamy **wchłanianiem**.

Gdyby jelito cienkie było w środku gładkie jak plastikowy wąż ogrodowy, jego ściana miałaby powierzchnię mniejszą niż blat szkolnej ławki – spora część jedzenia przeleciałaby dalej i zmarnowałaby się! Natura rozwiązała to genialnym potrójnym pofałdowaniem – przypominającym trochę gruby ręcznik frotte, który dzięki tysiącom pętelek wchłania znacznie więcej wody niż gładka szmatka:

1. Wewnętrzna ściana jelita tworzy duże **fałdy okrężne**.
2. Całą powierzchnię fałdów pokrywają miliony maleńkich, palczastych wypustek – **kosmków jelitowych** (mają około $1\ \text{mm}$ wysokości).
3. Komórki nabłonka na każdym kosmku mają na szczycie jeszcze drobniejsze wypustki błony komórkowej – **mikrokosmki**, widoczne dopiero pod mikroskopem elektronowym.

Dzięki kosmkom i mikrokosmkom powierzchnia wchłaniania jelita cienkiego rośnie kilkusetkrotnie – do około **$30\text{–}40\ \text{m}^2$**, czyli tyle, ile wynosi powierzchnia małego mieszkania (kawalerki)!

```scene
model: biologia/podroz-kesa
title: Kosmek jelitowy w powiększeniu
caption: 'Jeden kosmek (naprawdę ma ok. 1 mm wysokości), proporcje umowne. Przycisk w scenie uruchamia i zatrzymuje przepływ, a wybór pod sceną pozwala śledzić jeden rodzaj cząsteczek.'
height: 480
start: steps
params: { widok: kosmek, ladunek: wszystko }
controls:
  - id: ladunek
    label: Śledź
    type: choice
    value: wszystko
    options:
      - { value: wszystko, label: wszystko }
      - { value: glukoza, label: glukoza }
      - { value: aminokwasy, label: aminokwasy }
      - { value: tluszcze, label: tłuszcze }
      - { value: male, label: 'woda, sole, witaminy' }
      - { value: blonnik, label: błonnik }
steps:
  - title: Palczasta wypustka
    text: 'To jeden **kosmek jelitowy** w ogromnym powiększeniu. Wokół niego, w świetle jelita, płyną produkty trawienia. Naciśnij w scenie **Start**.'
    state: { ladunek: wszystko }
  - title: Ściana z jednej warstwy komórek
    text: 'Kosmek pokrywa **nabłonek** z jednej warstwy komórek. Na ich powierzchni sterczą jeszcze drobniejsze **mikrokosmki** – jak pętelki ręcznika frotte.'
    focus: nablonek
    state: { ladunek: wszystko }
  - title: Glukoza – do krwi
    text: 'Glukoza przechodzi przez komórkę nabłonka do sieci **naczyń krwionośnych** (czerwonych). Krew zawiezie ją najpierw do wątroby.'
    state: { ladunek: glukoza }
  - title: Aminokwasy – tą samą drogą
    text: 'Aminokwasy także trafiają do naczyń krwionośnych i z krwią płyną do wątroby.'
    state: { ladunek: aminokwasy }
  - title: Tłuszcze – do limfy
    text: 'Kwasy tłuszczowe i glicerol w komórce nabłonka łączą się z powrotem w drobne kropelki tłuszczu, które trafiają do **naczynia limfatycznego** (miętowego).'
    state: { ladunek: tluszcze }
  - title: Woda, sole i witaminy
    text: 'Te małe cząsteczki nie wymagają trawienia – przechodzą od razu przez ścianę kosmka: większość prosto do krwi, a witaminy A, D, E i K razem z tłuszczami do limfy.'
    state: { ladunek: male }
  - title: Błonnik zostaje w jelicie
    text: 'Błonnik nie przechodzi przez ścianę jelita. Popłynie dalej, do jelita grubego, gdzie rozłożą go bakterie.'
    state: { ladunek: blonnik }
parts:
  - id: kosmek
    name: Kosmek jelitowy
    text: 'Palczasta wypustka ściany jelita cienkiego, ok. 1 mm wysokości. Miliony kosmków ogromnie zwiększają powierzchnię wchłaniania.'
  - id: nablonek
    name: Nabłonek kosmka
    text: 'Jedna warstwa komórek – dzięki temu cząsteczki mają do pokonania bardzo krótką drogę.'
  - id: mikrokosmki
    name: Mikrokosmki
    text: 'Drobne wypustki błony komórkowej na szczycie komórek nabłonka, widoczne dopiero pod mikroskopem elektronowym.'
  - id: naczynia-krwionosne
    name: Naczynia krwionośne
    text: 'Gęsta sieć cienkich naczyń. Przyjmują glukozę, aminokwasy, wodę, sole mineralne i witaminy rozpuszczalne w wodzie. Krew płynie z nimi najpierw do wątroby.'
  - id: naczynie-limfatyczne
    name: Naczynie limfatyczne
    text: 'Biegnie środkiem kosmka. Trafiają do niego głównie produkty trawienia tłuszczów – limfa dopiero później łączy się z krwią.'
  - id: swiatlo-jelita
    name: Światło jelita
    text: 'Wnętrze jelita cienkiego z produktami trawienia, wodą i niestrawionym błonnikiem.'
```

```steps
title: Jak składniki pokarmowe trafiają z kosmka do organizmu?
steps:
  - icon: 🧱
    title: Cienka jak bibułka ściana kosmka
    text: 'Każdy **kosmek jelitowy** pokrywa nabłonek grubości zaledwie **jednej warstwy komórek**. Dzięki temu drobne cząsteczki pokarmu mają do pokonania minimalną drogę.'
  - icon: 🩸
    title: Glukoza i aminokwasy → do krwi
    text: 'Wewnątrz kosmka biegnie gęsta sieć cienkich naczyń krwionośnych. Przenikają do nich **glukoza**, **aminokwasy**, woda, sole mineralne i witaminy rozpuszczalne w wodzie. Krew najpierw zawozi je do **wątroby**, która sprawdza skład krwi, unieszkodliwia ewentualne trucizny i magazynuje nadmiar glukozy na później.'
  - icon: 💧
    title: Produkty trawienia tłuszczów → głównie do limfy
    text: 'W środku kosmka leży też naczynie **limfatyczne**. **Kwasy tłuszczowe i glicerol** przechodzą do komórek nabłonka, tam łączą się ponownie w drobne cząsteczki tłuszczu i trafiają głównie do **limfy** (chłonki), która dopiero później łączy się z krwią.'
  - icon: 🏗️
    title: Co komórki robią z dostarczonymi cegiełkami?
    text: 'Gdy małe cegiełki dotrą z krwią do komórek całego ciała, zaczyna się ponowne „składanie szafy”: rybosomy łączą **aminokwasy** w ludzkie białka (np. mięśnie i enzymy), mitochondria spalają **glukozę**, aby uwolnić energię, a nadmiar glukozy wątroba i mięśnie odkładają na później jako zapas (glikogen).'
done: Rozumiem wchłanianie
```

```callout
kind: wskazowka
title: Probiotyki a prebiotyki – czym się różnią?
text: '**Probiotyki** to żywe, pożyteczne drobnoustroje (obecne np. w naturalnym jogurcie, kefirze, kiszonej kapuście czy kapsułkach z apteki), które wzmacniają mikrobiotę jelitową. **Prebiotyki** to ich „jedzenie” – przede wszystkim **błonnik** z warzyw, owoców, płatków owsianych i roślin strączkowych. Nawet najlepsze bakterie potrzebują regularnego pokarmu, żeby dobrze się rozwijać!'
```

## Mikrobiota jelitowa – Twoi niewidzialni sojusznicy

Wydawać by się mogło, że w jelicie grubym kończy się cała ciekawa biologia – zostaje tylko wchłanianie wody i usuwanie resztek. Nic bardziej mylnego! Jelito grube jest domem dla jednego z najbardziej zatłoczonych ekosystemów na Ziemi: mieszka tam kilkadziesiąt bilionów mikroorganizmów, głównie pożytecznych bakterii. Ten żywy zespół nazywamy **mikrobiotą jelitową** (dawniej florą bakteryjną).

Wszystkie te mikroskopijne bakterie razem mają w organizmie dorosłego człowieka masę około $200\ \text{g}$ – mniej więcej tyle, ile szklanka wody! Człowiek i jego mikrobiota żyją ze sobą w **symbiozie** – czyli układzie korzystnym dla obu stron. Bakterie dostają od nas ciepłe, bezpieczne schronienie i resztki pokarmowe (zwłaszcza błonnik), a w zamian wykonują aż cztery bezcenne usługi:

- **Rozkładają błonnik pokarmowy** – to, z czym nie poradziły sobie ludzkie enzymy, bakterie przekształcają w substancje odżywiające komórki ścian jelita grubego.
- **Produkują cenne witaminy** – wytwarzają przede wszystkim **witaminę K** (niezbędną do prawidłowego krzepnięcia krwi!) oraz **witaminy z grupy B** (wspierające pracę układu nerwowego i przemiany energii).
- **Chronią przed bakteriami chorobotwórczymi** – szczelnie zasiedlają ściany jelita i zabierają pożywienie groźnym drobnoustrojom, więc nieproszeni goście nie mają się gdzie osiedlić.
- **Trenują i wspierają układ odpornościowy** – przy ścianach jelit znajduje się ogromna część komórek odpornościowych człowieka; obecność przyjaznych bakterii uczy je odróżniać wrogów od nieszkodliwych substancji.

```callout
kind: uwaga
title: Co niszczy pożyteczne bakterie jelitowe?
text: 'Dwoma największymi wrogami mikrobioty są **uboga w błonnik dieta** (pełna słodyczy, białego pieczywa i żywności wysokoprzetworzonej, która „głodzi” dobre bakterie) oraz **antybiotyki**. **Antybiotyk** ratuje życie przy ciężkim zakażeniu bakteryjnym, ale nie odróżnia bakterii chorobotwórczych od pożytecznych lokatorów jelit. Dlatego antybiotyki przyjmuje się wyłącznie na polecenie lekarza (nigdy na wirusowe przeziębienie!), a w trakcie i po leczeniu warto wspierać mikrobiotę produktami bogatymi w błonnik, kiszonkami, jogurtami naturalnymi oraz – jeśli lekarz zaleci – probiotykami.'
```

## Poćwicz i sprawdź zrozumienie

```order
task: 'Ułóż etapy losu skrobi z pełnoziarnistego chleba – od pierwszego kęsa aż po wykorzystanie w komórce.'
items:
  - 'Wstępne trawienie skrobi przez enzym w ślinie w jamie ustnej.'
  - 'Dokończenie rozkładu skrobi na cząsteczki glukozy w jelicie cienkim.'
  - 'Wchłanianie glukozy przez kosmki i mikrokosmki jelitowe do naczyń krwionośnych.'
  - 'Transport glukozy krwią najpierw do wątroby, a potem do komórek całego ciała.'
  - 'Wykorzystanie glukozy przez komórki jako źródła energii.'
```

```match
title: Połącz pojęcie z właściwym opisem
pairs:
  - { left: 'produkt trawienia skrobi', right: 'glukoza' }
  - { left: 'produkt trawienia białek', right: 'aminokwasy' }
  - { left: 'produkty trawienia tłuszczów', right: 'kwasy tłuszczowe i glicerol' }
  - { left: 'kosmki i mikrokosmki', right: 'zwiększają powierzchnię wchłaniania w jelicie cienkim' }
  - { left: 'mikrobiota jelitowa', right: 'rozkłada błonnik i wytwarza witaminę K oraz witaminy z grupy B' }
```

```flashcards
title: Pięć kluczowych pojęć tej lekcji
cards:
  - { front: 'Trawienie', back: 'Rozkład dużych, złożonych cząsteczek pokarmowych (skrobi, białek, tłuszczów) na małe cegiełki, które mogą przejść przez ścianę jelita.' }
  - { front: 'Enzym trawienny', back: 'Białko przyspieszające rozkład ściśle określonego składnika pokarmowego (działa jak precyzyjne nożyczki lub klucz do jednego zamka).' }
  - { front: 'Kosmek jelitowy', back: 'Palczasta wypustka wewnętrznej ściany jelita cienkiego o grubości jednej warstwy komórek, z siecią naczyń krwionośnych i limfatycznych w środku.' }
  - { front: 'Wchłanianie', back: 'Przenikanie drobnych produktów trawienia (oraz wody, witamin i minerałów) ze światła jelita do krwi i limfy.' }
  - { front: 'Witamina K z jelit', back: 'Witamina wytwarzana m.in. przez pożyteczne bakterie jelitowe w jelicie grubym – niezbędna do prawidłowego krzepnięcia krwi.' }
```

```reveal
title: Zagadka medyczna – dlaczego po antybiotyku boli brzuch?
prompt: 'Po tygodniu przyjmowania antybiotyku na bakteryjną anginę u pacjenta pojawiła się biegunka i osłabienie jelit. Wyjaśnij, dlaczego tak się stało i co w codziennej diecie pomoże odbudować prawidłową pracę jelit.'
hint: 'Pomyśl, na jakie organizmy działają antybiotyki i czy potrafią wybierać tylko te szkodliwe.'
answer: 'Antybiotyk zwalczył bakterie wywołujące anginę, ale jednocześnie zniszczył znaczną część pożytecznej **mikrobioty jelitowej**. Bez niej ściany jelita są gorzej chronione, spada rozkład resztek pokarmowych i łatwiej namnażają się niepożądane drobnoustroje. W odbudowie pomagają produkty fermentowane z żywymi kulturami bakterii (jogurt naturalny, kefir, kiszona kapusta, ogórki kiszone), bogata w **błonnik** dieta (warzywa, owoce, płatki owsiane, kasze) oraz zalecony przez lekarza probiotyk.'
```

```reveal
title: Sprawdź logikę – dlaczego kosmek ma ścianę grubości jednej komórki?
prompt: 'Ściana żołądka jest gruba i silnie umięśniona, natomiast powierzchnia kosmka jelitowego w jelicie cienkim ma grubość tylko jednej warstwy komórek nabłonka. Jak ta różnica w budowie wiąże się z zadaniem obu narządów?'
hint: 'Porównaj mechaniczne mieszanie treści z szybkim przenikaniem małych cząsteczek do naczyń krwionośnych.'
answer: 'Żołądek musi silnie mieszać pokarm i chronić się przed kwasem solnym – dlatego ma grubą, mięśniową ścianę i warstwę śluzu. Zadaniem **kosmka jelitowego** jest jak najszybsze i najsprawniejsze **wchłanianie** glukozy, aminokwasów i innych składników do naczyń krwionośnych i limfatycznych. Im cieńsza bariera (jedna warstwa komórek), tym krótsza droga i sprawniejszy transport.'
```

## Sprawdź się

```quiz
title: Pięć pytań o trawienie, wchłanianie i mikrobiotę
questions:
  - question: 'Dlaczego organizm musi trawić skrobię, białka i tłuszcze przed ich wchłonięciem?'
    options:
      - { text: 'Ich cząsteczki są zbyt duże, aby przejść przez ścianę jelita i błony komórkowe do krwi.', correct: true }
      - { text: 'Bez trawienia jedzenie nie mogłoby przesuwać się przez przełyk.', feedback: 'Przez przełyk jedzenie przesuwa się po mechanicznym rozdrobnieniu zębami i nawilżeniu śliną.' }
      - { text: 'Enzymy muszą zamienić wszystkie składniki w wodę i witaminy.', feedback: 'Enzymy rozkładają złożone związki na glukozę, aminokwasy, kwasy tłuszczowe i glicerol – nie tworzą z nich witamin.' }
  - question: 'Wskaż poprawne zestawienie produktów trawienia białek i węglowodanów złożonych.'
    options:
      - { text: 'białka → aminokwasy; węglowodany złożone → glukoza', correct: true }
      - { text: 'białka → glukoza; węglowodany złożone → kwasy tłuszczowe', feedback: 'Odwrotnie dla cukrów, a kwasy tłuszczowe powstają z trawienia tłuszczów!' }
      - { text: 'białka → glicerol; węglowodany złożone → aminokwasy', feedback: 'Glicerol to produkt trawienia tłuszczów, a aminokwasy budują białka.' }
  - question: 'Jaką rolę pełnią kosmki i mikrokosmki w jelicie cienkim?'
    options:
      - { text: 'Ogromnie zwiększają powierzchnię wchłaniania składników odżywczych.', correct: true }
      - { text: 'Wytwarzają kwas solny zabijający bakterie.', feedback: 'Kwas solny powstaje w żołądku, nie w jelicie cienkim.' }
      - { text: 'Rozdrabniają mechanicznie duże kęsy pokarmu.', feedback: 'Rozdrabnianiem zajmują się zęby i mięśnie żołądka.' }
  - question: 'Jakie witaminy wytwarza pożyteczna mikrobiota w jelicie grubym?'
    options:
      - { text: 'witaminę K oraz witaminy z grupy B', correct: true }
      - { text: 'witaminę D i witaminę C', feedback: 'Witamina D powstaje w skórze pod wpływem słońca, a witaminę C dostarczamy głównie z warzyw i owoców.' }
      - { text: 'wyłącznie witaminę A', feedback: 'Bakterie jelitowe są szczególnie znane z produkcji witaminy K i witamin z grupy B.' }
  - question: 'Zaznacz wszystkie czynniki, które korzystnie wspierają mikrobiotę jelitową.'
    multiple: true
    options:
      - { text: 'codzienne jedzenie warzyw, owoców i pełnych ziaren bogatych w błonnik', correct: true }
      - { text: 'włączanie do diety kiszonek i naturalnych jogurtów', correct: true }
      - { text: 'przyjmowanie antybiotyków przy każdym zwykłym katarze', feedback: 'Antybiotyki nie działają na wirusy wywołujące katar, a niszczą pożyteczną mikrobiotę!' }
      - { text: 'zastąpienie warzyw słodyczami i słodkimi napojami', feedback: 'Dieta uboga w błonnik osłabia pożyteczne bakterie jelitowe.' }
```

## Podsumowanie

- **Trawienie** rozkłada wielkie cząsteczki pokarmowe na małe cegiełki zdolne przeniknąć do krwi: skrobię na **glukozę**, białka na **aminokwasy**, a tłuszcze na **kwasy tłuszczowe i glicerol**.
- Trawienie prowadzą wyspecjalizowane **enzymy trawienne**; woda, sole mineralne i witaminy nie wymagają trawienia.
- **Kosmki i mikrokosmki jelitowe** zwiększają powierzchnię wchłaniania jelita cienkiego do rozmiarów małego mieszkania (ok. $30\text{–}40\ \text{m}^2$).
- Glukoza i aminokwasy wchłaniają się do **krwi**, a produkty trawienia tłuszczów głównie do **limfy**.
- **Mikrobiota jelitowa** w jelicie grubym rozkłada błonnik, wytwarza **witaminę K oraz witaminy z grupy B**, chroni przed chorobotwórczymi drobnoustrojami i wspiera odporność.
- **Mikrobiota jelitowa** potrzebuje diety bogatej w **błonnik** i ochrony przed niepotrzebnym przyjmowaniem **antybiotyków**.
