---
title: "Alergie i choroby autoimmunologiczne"
requirements: ["V.8", "V.9"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz mechanizm alergii jako nadwrażliwości układu odpornościowego i wykorzystasz wykaz 14 głównych alergenów na etykietach żywności,'
  - 'wytłumaczysz, czym są choroby autoimmunologiczne, oraz scharakteryzujesz łuszczycę, chorobę Hashimoto, cukrzycę typu 1A i RZS,'
  - 'wskażesz potrzeby fizyczne, psychiczne i społeczne osób żyjących z chorobami przewlekłymi i autoimmunologicznymi,'
  - 'zaproponujesz konkretne, empatyczne sposoby wsparcia rówieśników oraz właściwe zachowanie w stanach nagłych (hipoglikemia, anafilaksja).'
keywords: [alergia, alergen, histamina, wstrząs anafilaktyczny, tolerancja immunologiczna, choroba autoimmunologiczna, łuszczyca, Hashimoto, cukrzyca typu 1A, RZS]
---

## Kiedy system alarmowy popełnia błąd

Wyobraź sobie nowoczesny budynek z bardzo czułym systemem przeciwpożarowym i ochroną. W prawidłowych warunkach alarm uruchamia się tylko wtedy, gdy rzeczywiście pojawi się ogień albo włamywacz. Co jednak się stanie, gdy system zacznie popełniać dwa rodzaje groźnych pomyłek?

W pierwszej sytuacji włącza syreny i zraszacze za każdym razem, gdy przez okno wpadnie pyłek brzozy albo ktoś otworzy paczkę orzeszków. W drugiej – jeszcze poważniejszej – strażnicy tracą zdolność rozpoznawania własnych mieszkańców i zaczynają atakować wyposażenie oraz ściany budynku. W ludzkim organizmie pierwszą pomyłką jest **alergia**, a drugą – **choroba autoimmunologiczna**.

## Alergia: fałszywy alarm układu odpornościowego

**Alergia** to nadmierna, nieprawidłowa reakcja (nadwrażliwość) układu odpornościowego na **alergen** – substancję z otoczenia, która dla większości ludzi jest zupełnie nieszkodliwa. Najczęstsze alergeny to:
- **wziewne**: pyłki traw, drzew (np. brzozy) i chwastów, roztocza kurzu domowego, zarodniki pleśni, białka ze śliny i naskórka zwierząt,
- **pokarmowe**: orzeszki ziemne, orzechy drzewne, białka mleka krowiego, jaja, ryby, soja, gluten,
- **kontaktowe i wstrzykiwane**: nikiel w biżuterii, lateks, niektóre leki oraz jad owadów błonkoskrzydłych (pszczół, os, szerszeni).

```scene
model: biologia/alergia-i-autoagresja
title: 'Ten sam alarm, inny cel: patogen i pyłek'
caption: Schemat – rozmiary i liczby cząsteczek są umowne, kolejność zdarzeń jest prawdziwa.
height: 480
start: steps
params: { widok: komorki, cel: patogen, etap: 0, odtwarzaj: false }
steps:
  - title: Słuszny alarm
    text: 'Do tkanki wniknął patogen (różowy). To prawdziwe zagrożenie – właśnie na to układ odpornościowy ma reagować.'
    state: { cel: patogen, etap: 0, odtwarzaj: false }
  - title: Rozpoznanie i atak
    text: 'Limfocyt B rozpoznał antygen i wytworzył **przeciwciała**. Oblepiają one patogen i oznaczają go do zniszczenia.'
    state: { cel: patogen, etap: 2, odtwarzaj: false }
  - title: Zagrożenie usunięte
    text: 'Patogen jest zniszczony, a własne komórki pozostały nietknięte. Tak działa sprawna odporność.'
    state: { cel: patogen, etap: 3, odtwarzaj: false }
  - title: 'Fałszywy alarm: pyłek'
    text: 'Teraz do organizmu trafia pyłek brzozy. Dla większości ludzi jest zupełnie nieszkodliwy.'
    state: { cel: alergen, etap: 0, odtwarzaj: false }
  - title: 'Pierwszy kontakt: jeszcze bez objawów'
    text: 'U osoby ze skłonnością do alergii układ odpornościowy uznaje białko pyłku za wroga. Limfocyt B wytwarza przeciwciała **IgE**, które osiadają na **komórce tucznej**. Na razie nic nie czuć.'
    state: { cel: alergen, etap: 1, odtwarzaj: false }
  - title: Kolejny kontakt
    text: 'Przy następnym spotkaniu pyłek łączy się z przeciwciałami IgE, które czekają na powierzchni komórki tucznej.'
    state: { cel: alergen, etap: 2, odtwarzaj: false }
  - title: Histamina
    text: 'Komórka tuczna natychmiast uwalnia **histaminę**. Rozszerza ona naczynia krwionośne, nasila wydzielanie śluzu i kurczy mięśnie oskrzeli – stąd katar, łzawienie, pokrzywka, a czasem duszność. Wróg był zmyślony, objawy są prawdziwe.'
    state: { cel: alergen, etap: 3, odtwarzaj: false }
  - title: Porównaj obie historie
    text: 'Przełączaj **cel** i przesuwaj **etap** (albo włącz **Odtwarzaj**). Co w obu historiach jest takie samo, a co inne?'
    state: { cel: alergen, etap: 0, odtwarzaj: false }
parts:
  - id: limfocyt
    name: Limfocyt B
    text: Krwinka biała, która rozpoznaje antygen i wytwarza pasujące do niego przeciwciała.
  - id: przeciwciala
    name: Przeciwciała
    text: 'Białka w kształcie litery Y. W alergii powstaje ich szczególna klasa – **IgE** – która przyczepia się do komórek tucznych.'
  - id: patogen
    name: Patogen
    text: Prawdziwy intruz – wirus albo bakteria. Przeciwciała unieszkodliwiają go i oznaczają do zniszczenia.
  - id: alergen
    name: Alergen
    text: 'Ziarno pyłku: substancja z otoczenia, dla większości ludzi nieszkodliwa. U osoby z alergią uruchamia fałszywy alarm.'
  - id: tuczna
    name: Komórka tuczna
    text: Komórka pełna ziarnistości z histaminą. Na jej powierzchni czekają przeciwciała IgE.
  - id: histamina
    name: Histamina
    text: 'Substancja zapalna uwalniana przez komórki tuczne. Rozszerza naczynia krwionośne, zwiększa wydzielanie śluzu i kurczy mięśnie gładkie oskrzeli.'
  - id: tkanka
    name: Własne komórki
    text: Komórki tkanki, w której toczy się reakcja. Po prawidłowej obronie zostają całe; w alergii drażni je histamina (różowa obwódka).
controls:
  - id: cel
    label: Cel
    type: choice
    value: patogen
    options:
      - { value: patogen, label: patogen }
      - { value: alergen, label: alergen (pyłek) }
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

Jak przebiega ten fałszywy alarm? Przy pierwszym kontakcie z alergenem układ odpornościowy osoby predysponowanej popełnia błąd: uznaje nieszkodliwe białko za groźnego wroga i wytwarza przeciwciała klasy **IgE**, które przyczepiają się do specjalnych komórek zwanych komórkami tucznymi. Podczas kolejnego spotkania alergen łączy się z tymi przeciwciałami, a komórki tuczne natychmiast uwalniają substancje zapalne – przede wszystkim **histaminę**.

Histamina rozszerza naczynia krwionośne, zwiększa wydzielanie śluzu i kurczy mięśnie gładkie oskrzeli. W efekcie pojawiają się objawy: katar sienny, kichanie, łzawienie i swędzenie oczu, pokrzywka na skórze, bóle brzucha, a w cięższych przypadkach świszczący oddech i duszność.

```callout
kind: uwaga
title: Wstrząs anafilaktyczny – stan bezpośredniego zagrożenia życia
text: 'U części osób (np. z ciężką alergią na orzeszki ziemne lub jad osy) masywne wyrzucenie histaminy do całego organizmu wywołuje **wstrząs anafilaktyczny**: gwałtowny spadek ciśnienia krwi, obrzęk gardła i języka, duszność, a nawet utratę przytomności. Lekiem ratującym życie jest **adrenalina** podana natychmiast domięśniowo w boczną część uda za pomocą autostrzykawki (pena), którą osoby zagrożone noszą przy sobie – po jej użyciu zawsze trzeba wezwać pogotowie (**112** lub **999**).'
```

### Jak czytać etykiety i korzystać z prognoz pylenia?

Dla osoby z alergią pokarmową dokładne sprawdzanie składu jedzenia to nie kaprys, lecz warunek bezpieczeństwa. Przepisy w Unii Europejskiej wymagają, aby **14 głównych alergenów** było w spisie składników wyraźnie wyróżnionych graficznie (najczęściej **pogrubieniem**, podkreśleniem albo WIELKIMI LITERAMI).

Te 14 grup alergenów to: zboża zawierające **gluten**, **skorupiaki**, **jaja**, **ryby**, **orzeszki ziemne**, **soja**, **mleko**, **orzechy** (np. laskowe, włoskie, nerkowce), **seler**, **gorczyca**, **nasiona sezamu**, **dwutlenek siarki i siarczyny**, **łubin** oraz **mięczaki**. W restauracjach i stołówkach wykaz alergenów również musi być dostępny dla każdego gościa. Z kolei przy alergiach wziewnych pomagają **kalendarze pylenia** i aplikacje meteorologiczno-alergologiczne – podpowiadają, kiedy stężenie pyłków jest najwyższe, aby wietrzyć pokój po deszczu, zmieniać ubranie po powrocie ze dworu i regularnie przyjmować leki przeciwhistaminowe zalecone przez lekarza.

```reveal
title: 'Ćwiczenie praktyczne: Czy ten batonik jest bezpieczny?'
prompt: 'Na wycieczce klasowej ktoś chce poczęstować kolegę z ciężką alergią na orzeszki ziemne batonikiem owsianym. W składzie nie ma orzeszków ziemnych, ale pod listą składników widnieje mały napis: „Produkt może zawierać śladowe ilości: **orzeszków ziemnych**, **mleka** i **soi**”. Czy bezpiecznie jest podać ten batonik koledze? Uzasadnij odpowiedź.'
hint: 'Zastanów się, skąd na linii produkcyjnej biorą się „śladowe ilości” alergenu i ile białka wystarcza, aby uruchomić wstrząs anafilaktyczny.'
answer: 'Nie – tego batonika nie wolno podać osobie z ciężką alergią na orzeszki ziemne. Ostrzeżenie o „śladowych ilościach” oznacza, że w tej samej fabryce lub na tej samej linii produkcyjnej przetwarzane są orzeszki i w produkcie mogą znaleźć się ich mikroskopijne zanieczyszczenia. Przy ciężkiej alergii nawet ułamek miligrama białka alergenu potrafi wywołać groźną reakcję anafilaktyczną.'
```

```callout
kind: ciekawostka
title: 'Alergia krzyżowa – dlaczego brzoza „udaje” jabłko?'
text: 'Część osób uczulonych na pyłek brzozy odczuwa wiosną lekkie swędzenie warg lub podniebienia po zjedzeniu surowego jabłka, marchwi czy orzecha laskowego. To tzw. **alergia krzyżowa**: białka w tych owocach mają bardzo podobną budowę przestrzenną do białek pyłku brzozy, więc przeciwciała IgE mylą je ze sobą. Co ciekawe, po ugotowaniu lub upieczeniu jabłka białko zmienia kształt i zwykle przestaje wywoływać objawy.'
```

## Choroby autoimmunologiczne: gdy obrona atakuje własne tkanki

```scene
model: biologia/alergia-i-autoagresja
title: Gdy celem stają się własne komórki
caption: Schemat – rozmiary i liczby cząsteczek są umowne. Na sylwetce zaznaczono tkanki atakowane w czterech chorobach z tej lekcji.
height: 480
start: steps
params: { widok: komorki, cel: wlasne, etap: 0, odtwarzaj: false, tkanka: własne komórki }
steps:
  - title: Zdrowa tkanka
    text: 'Nie ma tu patogenu ani alergenu – tylko zdrowe komórki. Limfocyty je mijają: to **tolerancja immunologiczna**. Limfocyty, które reagowałyby na własne białka, są zwykle usuwane albo wyciszane, zanim dojrzeją.'
    state: { widok: komorki, etap: 0, odtwarzaj: false }
  - title: Błąd rozpoznania
    text: 'W chorobie autoimmunologicznej ta kontrola zawodzi. Limfocyt uznaje białko własnych komórek za obce i wytwarza przeciwciała – **autoprzeciwciała**.'
    state: { widok: komorki, etap: 1, odtwarzaj: false }
  - title: Atak na swoich
    text: 'Autoprzeciwciała i limfocyty T kierują się na własne komórki. Odpowiedź jest taka sama jak wobec patogenu – tylko cel jest błędny.'
    state: { widok: komorki, etap: 2, odtwarzaj: false }
  - title: Skutek
    text: 'Zaatakowane komórki są uszkadzane, a w tkance utrzymuje się stan zapalny. To, **która tkanka** jest celem, decyduje o tym, jaka to choroba.'
    state: { widok: komorki, etap: 3, odtwarzaj: false }
  - title: Łuszczyca
    text: 'Celem jest skóra. Przewlekły stan zapalny przyspiesza odnowę naskórka – powstają zaczerwienione ogniska pokryte srebrzystą łuską, często na łokciach, kolanach i skórze głowy.'
    focus: luszczyca
    state: { widok: cialo, odtwarzaj: false }
  - title: Choroba Hashimoto
    text: 'Celem są komórki tarczycy. Gruczoł jest stopniowo niszczony i wytwarza za mało hormonów – stąd zmęczenie, senność i uczucie zimna.'
    focus: hashimoto
    state: { widok: cialo, odtwarzaj: false }
  - title: Cukrzyca typu 1A
    text: 'Celem są komórki beta trzustki, które wytwarzają insulinę. Bez insuliny glukoza nie wnika z krwi do komórek, dlatego trzeba ją podawać z zewnątrz.'
    focus: cukrzyca
    state: { widok: cialo, odtwarzaj: false }
  - title: RZS
    text: 'W reumatoidalnym zapaleniu stawów celem jest błona maziowa wyściełająca stawy – najczęściej drobne stawy dłoni i stóp. Żadną z tych czterech chorób **nie można się zarazić**.'
    focus: rzs
    state: { widok: cialo, odtwarzaj: false }
parts:
  - id: limfocyt
    name: Limfocyty B i T
    text: 'Krwinki białe odpowiedzi swoistej. Limfocyt B wytwarza przeciwciała, limfocyty T potrafią niszczyć komórki bezpośrednio. Zdrowe limfocyty nie reagują na własne tkanki.'
  - id: przeciwciala
    name: Autoprzeciwciała
    text: Przeciwciała skierowane przeciwko białkom własnego organizmu. Zbudowane są tak samo jak te, które zwalczają patogeny.
  - id: tkanka
    name: Własne komórki
    text: Zdrowe komórki, które stały się celem. Różowa obwódka oznacza atak, przerywana – uszkodzenie.
  - id: luszczyca
    name: Łuszczyca
    text: 'Przewlekła, **niezakaźna** choroba zapalna skóry (czasem także stawów) z okresami zaostrzeń i wyciszenia. Leczenie: leki miejscowe, fototerapia, leki ogólne i biologiczne.'
  - id: hashimoto
    name: Choroba Hashimoto
    text: 'Stopniowe niszczenie tarczycy prowadzi do jej niedoczynności. Leczenie: regularne przyjmowanie hormonu tarczycy (lewotyroksyny) i okresowe badania krwi.'
  - id: cukrzyca
    name: Cukrzyca typu 1A
    text: 'Zniszczenie komórek beta wysp trzustkowych. Choroba nie bierze się ze „zjedzenia za dużej ilości słodyczy”. Leczenie: insulina podawana penem albo pompą i stała kontrola glikemii.'
  - id: rzs
    name: Reumatoidalne zapalenie stawów
    text: 'Ból, obrzęk i sztywność poranna stawów, przewlekłe zmęczenie. Wcześnie wdrożone leki modyfikujące przebieg choroby i fizjoterapia pozwalają zachować sprawność.'
controls:
  - id: widok
    label: Widok
    type: choice
    value: komorki
    options:
      - { value: komorki, label: tkanka z bliska }
      - { value: cialo, label: cztery choroby }
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

Zdrowy układ odpornościowy wykazuje **tolerancję immunologiczną** – podczas dojrzewania limfocytów w szpiku kostnym i grasicy komórki reagujące przeciwko własnym białkom organizmu są usuwane albo wyciszane. W **chorobach autoimmunologicznych** ten mechanizm kontroli zawodzi. Na skutek połączenia predyspozycji genetycznych i czynników środowiskowych (np. przebytych infekcji, przewlekłego stresu, palenia tytoniu) układ odpornościowy zaczyna wytwarzać przeciwciała (autoprzeciwciała) i limfocyty atakujące własne, zupełnie zdrowe tkanki.

```callout
kind: zapamietaj
title: 'Najważniejszy fakt: choroby autoimmunologiczne NIE są zakaźne'
text: 'Żadną chorobą autoimmunologiczną **nie można się zarazić** przez dotyk, wspólny ręcznik, ławkę szkolną ani korzystanie z tego samego basenu. Wynikają one wyłącznie z zaburzonej pracy własnego układu odpornościowego danej osoby.'
```

Poznaj cztery częste choroby autoimmunologiczne, z którymi możesz spotkać się w swoim otoczeniu:

| choroba | atakowana tkanka / narząd | główne objawy i konsekwencje | kluczowe elementy leczenia i codzienności |
|---|---|---|---|
| **łuszczyca** | skóra (a czasem także stawy) | przewlekły stan zapalny przyspiesza odnowę naskórka; powstają zaczerwienione ogniska pokryte srebrzystą łuską (często na łokciach, kolanach, skórze głowy); ma okresy zaostrzeń i wyciszenia (remisji) | leki miejscowe, fototerapia, nowoczesne leki ogólne i biologiczne; **całkowicie niezakaźna**, choć zmiany bywają źródłem niesprawiedliwego wstydu |
| **choroba Hashimoto** | komórki gruczołu tarczowego (tarczycy) | stopniowe niszczenie tarczycy prowadzi do jej niedoczynności (zbyt mało hormonów tarczycy); pojawiają się przewlekłe zmęczenie, senność, uczucie zimna, trudności z koncentracją, suchość skóry i wahania masy ciała | regularne przyjmowanie doustnego hormonu tarczycy (lewotyroksyny) oraz okresowe badania krwi (np. TSH) pod opieką endokrynologa |
| **cukrzyca typu 1A** | komórki beta wysp trzustkowych produkujące insulinę | bez **insuliny** glukoza nie może wnikać z krwi do komórek; bez leczenia poziom cukru gwałtownie rośnie, a komórki głodują; choroba **nie wynika** ze „zjedzenia za dużej ilości słodyczy” | codzienne podawanie insuliny (penem lub pompą insulinową), liczenie węglowodanów w posiłkach i stała kontrola glikemii (glukometrem lub sensorem CGM na ramieniu) |
| **reumatoidalne zapalenie stawów (RZS)** | błona maziowa wyściełająca stawy | ból, obrzęk i charakterystyczna **sztywność poranna** stawów (szczególnie drobnych stawów dłoni i stóp), przewlekłe zmęczenie; nieleczone stopniowo uszkadza chrząstkę i kości | szybkie wdrożenie leków modyfikujących przebieg choroby (w tym nowoczesnych leków biologicznych) i fizjoterapii pozwala wyciszać zapalenie i zachować sprawność |

```match
title: Połącz schorzenie z jego kluczową cechą biologiczną
pairs:
  - { left: 'Łuszczyca', right: 'Niezakaźne zapalenie skóry powodujące przyspieszone złuszczanie naskórka' }
  - { left: 'Choroba Hashimoto', right: 'Atak na tarczycę prowadzący do niedoboru jej hormonów i przewlekłego zmęczenia' }
  - { left: 'Cukrzyca typu 1A', right: 'Zniszczenie komórek beta trzustki wymagające podawania insuliny z zewnątrz' }
  - { left: 'Reumatoidalne zapalenie stawów (RZS)', right: 'Przewlekłe zapalenie stawów objawiające się bólem, obrzękiem i sztywnością poranną' }
  - { left: 'Alergia wziewna', right: 'Uwalnianie histaminy po kontakcie z nieszkodliwym pyłkiem roślin' }
```

## Życie z chorobą przewlekłą: potrzeby fizyczne, psychiczne i empatyczne wsparcie

Choroba przewlekła albo autoimmunologiczna nie kończy się na zażyciu tabletki rano. Dotyka trzech powiązanych obszarów życia:
1. **Potrzeby fizyczne** – regularne przyjmowanie leków, pomiary glikemii, dostęp do odpowiedniego posiłku lub wody, dostosowanie wysiłku w dni zaostrzenia bólu czy zmęczenia, bezpieczne otoczenie bez alergenów.
2. **Potrzeby psychiczne** – ciągłe pilnowanie leczenia bywa wyczerpujące emocjonalnie; wiele chorób autoimmunologicznych to tzw. **choroby niewidoczne** (osoba z Hashimoto, RZS czy cukrzycą typu 1A „wygląda zdrowo”, więc otoczenie potrafi niesprawiedliwie posądzać ją o lenistwo lub wymyślanie objawów).
3. **Potrzeby społeczne** – poczucie normalnej przynależności do grupy, brak wykluczenia i brak krępujących komentarzy (np. wytykania zmian skórnych w łuszczycy albo dziwienia się, że ktoś wyciąga telefon, by sprawdzić poziom cukru z sensora CGM).

```steps
title: Jak mądrze wspierać rówieśników na co dzień?
steps:
  - icon: 🤝
    title: 1. Normalizuj dbanie o zdrowie i reaguj na stygmatyzację
    text: Jeśli ktoś z łuszczycą przebiera się na WF lub idzie na basen, traktuj to zupełnie naturalnie i reaguj na głupie żarty – łuszczyca nie jest zakaźna. Z kolei korzystanie z glukometru, pena z insuliną albo aplikacji sensora cukru w klasie to codzienna konieczność medyczna, a nie „wyjątkowy przywilej”.
  - icon: 🧃
    title: 2. Rozpoznaj hipoglikemię (zbyt niski cukier) i działaj spokojnie
    text: U osoby z cukrzycą typu 1A poziom glukozy może czasem gwałtownie spaść (np. po intensywnym WF-ie). Objawy to drżenie rąk, zimne poty, bladość, osłabienie, trudność w skupieniu lub drażliwość. Jeśli osoba jest przytomna, natychmiast potrzebuje szybko przyswajalnego cukru (słodkiego soku, glukozy w tabletkach lub żelu) i chwili odpoczynku. Jeśli traci przytomność – nie wlewaj nic do ust, wezwij 112 i powiadom nauczyciela!
  - icon: 🩺
    title: 3. Szanuj zmienne możliwości w gorszy dzień
    text: 'Przy RZS lub Hashimoto samopoczucie faluje – jednego dnia osoba świetnie biega, a innego odczuwa silne zmęczenie albo sztywność stawów. Zamiast mówić „nie przesadzaj, wczoraj nic Ci nie było”, po prostu zapytaj: „Jakie tempo dziś będzie dla Ciebie dobre?”.'
  - icon: 🚑
    title: 4. Pamiętaj o alergenach i planie awaryjnym
    text: 'Organizując wspólne wyjście, ognisko lub klasowy poczęstunek, warto zapytać o alergie pokarmowe i zachować oryginalne opakowania z listą składników. W przypadku ciężkiej alergii dobrze wiedzieć, gdzie osoba ma swoją autostrzykawkę z adrenaliną, aby w razie anafilaksji móc błyskawicznie pomóc.'
done: Zrozumiane!
```

```flashcards
title: 'Najważniejsze pojęcia do zapamiętania'
cards:
  - { front: 'Alergen', back: 'Zwykle nieszkodliwa substancja z otoczenia (np. pyłek, białko orzeszków, roztocza), która u osoby z alergią uruchamia fałszywy alarm odpornościowy.' }
  - { front: 'Histamina', back: 'Główna substancja uwalniana przez komórki tuczne w reakcji alergicznej – odpowiada za katar, pokrzywkę, świąd, obrzęk i skurcz oskrzeli.' }
  - { front: 'Wstrząs anafilaktyczny', back: 'Gwałtowna, zagrażająca życiu ogólnoustrojowa reakcja alergiczna wymagająca natychmiastowego podania adrenaliny w udo i wezwania 112.' }
  - { front: 'Tolerancja immunologiczna', back: 'Zdolność zdrowego układu odpornościowego do rozpoznawania i nieatakowania własnych komórek oraz tkanek organizmu.' }
  - { front: 'Hipoglikemia w cukrzycy typu 1A', back: 'Nagły spadek poziomu glukozy we krwi (drżenie, poty, osłabienie); przytomnej osobie trzeba od razu podać szybko przyswajalny cukier (np. sok lub glukozę).' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Na czym polega biologiczny mechanizm alergii?
    options:
      - text: Układ odpornościowy nadmiernie reaguje na nieszkodliwą substancję (alergen), wytwarza przeciwciała IgE i uwalnia m.in. histaminę wywołującą objawy zapalne.
        correct: true
      - text: Układ odpornościowy przestaje działać całkowicie, przez co pyłki roślin wnikają do jądra komórkowego.
        feedback: Alergia nie polega na braku odporności, lecz na jej nadmiernej, błędnie skierowanej reakcji (nadwrażliwości).
      - text: Bakterie z jedzenia bezpośrednio zamieniają się w histaminę w żołądku.
        feedback: Histaminę uwalniają własne komórki organizmu (komórki tuczne) pod wpływem reakcji alergicznej, a nie bakterie.
  - question: Co jest kluczowym elementem pierwszej pomocy przy podejrzeniu wstrząsu anafilaktycznego?
    options:
      - text: Natychmiastowe podanie adrenaliny domięśniowo (z autostrzykawki osoby chorej) i wezwanie pogotowia ratunkowego (112/999).
        correct: true
      - text: Podanie szklanki zimnej wody i poczekanie godzinę, aż obrzęk gardła sam ustąpi.
        feedback: Wstrząs anafilaktyczny rozwija się bardzo szybko i zagraża życiu – zwlekanie może doprowadzić do uduszenia lub zatrzymania krążenia.
      - text: Zastosowanie maści przeciwświądowej na skórę bez wzywania pomocy.
        feedback: Miejscowa maść nie zatrzyma gwałtownego spadku ciśnienia krwi ani obrzęku dróg oddechowych.
  - question: Która z wymienionych chorób autoimmunologicznych polega na niszczeniu komórek beta trzustki odpowiedzialnych za produkcję insuliny?
    options:
      - text: Cukrzyca typu 1A.
        correct: true
      - text: Choroba Hashimoto.
        feedback: Choroba Hashimoto dotyczy tarczycy (prowadzi do jej niedoczynności), a nie trzustki.
      - text: Reumatoidalne zapalenie stawów (RZS).
        feedback: W RZS proces autoimmunologiczny atakuje przede wszystkim błonę maziową stawów.
  - question: Które stwierdzenie na temat łuszczycy jest prawdziwe?
    options:
      - text: Jest przewlekłą, niezakaźną chorobą zapalną o podłożu autoimmunologicznym, którą nie można się zarazić przez kontakt ze skórą ani na basenie.
        correct: true
      - text: Jest zakaźną chorobą bakteryjną przenoszoną przez wspólne przybory szkolne.
        feedback: Łuszczycy nie wywołują bakterie ani wirusy – nie da się nią zarazić.
      - text: Dotyczy wyłącznie osób starszych i znika całkowicie po jednej kuracji antybiotykiem.
        feedback: Łuszczyca występuje w każdym wieku (także u nastolatków) i jako choroba autoimmunologiczna nie jest leczona antybiotykami.
  - question: Które zachowania wobec rówieśników z chorobami przewlekłymi są empatyczne i właściwe?
    multiple: true
    options:
      - { text: czytanie pogrubionych alergenów na etykietach przy organizacji klasowego poczęstunku, correct: true }
      - { text: naturalne traktowanie pomiaru glukozy z sensora CGM i szybka pomoc sokiem lub glukozą, gdy przytomna osoba z cukrzycą ma objawy hipoglikemii, correct: true }
      - { text: komentowanie, że osoba z Hashimoto lub RZS „udaje zmęczenie, bo wygląda normalnie” }
      - { text: reagowanie na nieprawdziwe plotki o zakaźności łuszczycy, correct: true }
    explanation: Rzetelna wiedza biologiczna, uważność na realne potrzeby zdrowotne i brak stygmatyzacji realnie poprawiają bezpieczeństwo oraz komfort życia osób z chorobami przewlekłymi.
```

## Podsumowanie

- **Alergia** to nadwrażliwość układu odpornościowego na nieszkodliwe substancje (**alergeny**); uwalnianie **histaminy** powoduje objawy od kataru i pokrzywki aż po zagrażający życiu **wstrząs anafilaktyczny** (wymagający podania adrenaliny i wezwania 112).
- Na opakowaniach żywności w UE **14 głównych alergenów** jest wyraźnie wyróżnionych (np. pogrubieniem) – umiejętność czytania etykiet i kalendarzy pylenia zwiększa bezpieczeństwo na co dzień.
- **Choroby autoimmunologiczne** wynikają z utraty tolerancji immunologicznej i ataku na własne tkanki; **żadna z nich nie jest zakaźna**.
- Do ważnych chorób autoimmunologicznych należą **łuszczyca** (skóra), **choroba Hashimoto** (tarczyca), **cukrzyca typu 1A** (komórki beta trzustki) oraz **RZS** (stawy).
- Osoby żyjące z chorobami przewlekłymi potrzebują nie tylko leczenia medycznego, lecz także zrozumienia, braku stygmatyzacji i prostej gotowości otoczenia do pomocy (np. przy hipoglikemii czy anafilaksji).
