---
title: "Gatunki inwazyjne i problem plastiku"
requirements: ["10.p1.1", "10.p1.3"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz gatunek rodzimy, gatunek obcy (zawleczony) i gatunek inwazyjny,'
  - 'wyjaśnisz na przykładach z Polski, dlaczego gatunki inwazyjne zagrażają ekosystemom oraz jak im zapobiegać,'
  - 'opiszesz zagrożenia związane z plastikiem i mikroplastikiem w wodach, glebie i organizmach,'
  - 'zastosujesz hierarchię działań wobec plastiku: najpierw ograniczanie i wielorazowość, dopiero potem recykling.'
keywords: [gatunek rodzimy, gatunek obcy, gatunek zawleczony, gatunek inwazyjny, IGO, barszcz Sosnowskiego, nawłoć kanadyjska, rak pręgowany, norka amerykańska, żółw czerwonolicy, plastik, mikroplastik, recykling, wielorazowość]
---

## Ziemniak, nawłoć i plastikowy worek – co mają ze sobą wspólnego?

Ziemniak rośnie na polskich polach od kilku stuleci, a kasztanowiec kwitnie co maja niemal przy każdej szkole. Mało kto pamięta, że oba gatunki wcale nie pochodzą z Polski – ziemniak przybył z Ameryki Południowej, a kasztanowiec z Półwyspu Bałkańskiego. Żaden z nich nie niszczy jednak naszych lasów ani nie wypiera rodzimych drzew.

Zupełnie inaczej zachowuje się **nawłoć kanadyjska** z Ameryki Północnej: potrafi w kilka lat zamienić kolorową, pełną owadów łąkę w gęsty, żółty łan jednej rośliny. Podobnie działa wypuszczony przez człowieka z domowego akwarium **żółw czerwonolicy**, który odbiera pokarm i miejsca do wygrzewania naszemu rzadkiemu żółwiowi błotnemu.

W tych samych jeziorach i na tych samych łąkach naukowcy wykrywają dziś jeszcze jednego „nieproszonego gościa”: **plastik i mikroplastik**. Co łączy gatunki inwazyjne i tworzywa sztuczne? Oba trafiają do ekosystemów za sprawą człowieka, a lokalna przyroda przez miliony lat ewolucji nie zdążyła wykształcić mechanizmów, które potrafiłyby je bezpiecznie zatrzymać lub rozłożyć.

## Gatunek rodzimy, obcy (zawleczony) i inwazyjny – kluczowa różnica

W rozmowach o przyrodzie bardzo często wrzuca się wszystkie „przyjezdne” organizmy do jednego worka. Tymczasem w biologii rozróżniamy trzy precyzyjne pojęcia.

```callout
kind: definicja
title: Gatunek rodzimy, gatunek obcy (zawleczony) i gatunek inwazyjny
text: '**Gatunek rodzimy** występuje na danym obszarze naturalnie (bez udziału człowieka), np. sosna zwyczajna, bóbr europejski, rak szlachetny. **Gatunek obcy** (w tym **zawleczony** przypadkowo lub celowo sprowadzony) trafił na nowy teren dzięki działalności człowieka, np. ziemniak, pomidor, kasztanowiec zwyczajny – **nie musi jednak szkodzić przyrodzie**. **Gatunek inwazyjny** (inwazyjny gatunek obcy, w skrócie **IGO**) to taki gatunek obcy, który samodzielnie, bardzo szybko się rozmnaża i rozprzestrzenia, wypiera gatunki rodzime, niszczy ekosystemy, powoduje straty gospodarcze albo zagraża zdrowiu ludzi.'
```

```scene
model: biologia/gatunki-inwazyjne
title: Gatunek obcy wchodzi do ekosystemu
caption: 'Każde pole to kępa roślin albo kawałek dna rzeki. Zielone – gatunki rodzime, żółte – gatunek obcy. Wykres liczy pola z rysunku. Liczby i tempo są umowne: model pokazuje kierunek zmian, nie prawdziwe dane.'
height: 470
start: steps
params: { widok: inwazja, gatunek: nawloc, lata: 0 }
steps:
  - title: Łąka pełna gatunków
    text: 'Zielone kępy to rodzime rośliny łąkowe. Z lewej jest ogród – ktoś wyrzucił na skraj łąki odpady z nasionami nawłoci.'
    state: { gatunek: nawloc, lata: 0, odtwarzaj: false }
  - title: Kilka lat później
    text: 'Nawłoć kanadyjska z Ameryki Północnej zajmuje kolejne pola. Nie ma tu roślinożerców ani chorób, które by ją hamowały.'
    focus: obcy
    state: { gatunek: nawloc, lata: 7, odtwarzaj: false }
  - title: Łan jednej rośliny
    text: 'Po kilkunastu latach łąka to żółty łan nawłoci. Zniknęła większość rodzimych roślin, a z nimi pokarm dla zapylaczy. Zobacz zielony spadek na wykresie.'
    state: { gatunek: nawloc, lata: 20, odtwarzaj: false }
  - title: Obcy, ale nie inwazyjny
    text: 'Kasztanowiec też przybył z daleka, z Półwyspu Bałkańskiego. Rośnie w parku, gdzie go posadzono, i sam nie zajmuje łąki – linie na wykresie się nie zmieniają.'
    state: { gatunek: kasztanowiec, lata: 20, odtwarzaj: false }
  - title: Rak pręgowany w rzece
    text: 'Szare kontury to raki szlachetne zabite przez **dżumę raczą**. Choroba idzie przed rakiem pręgowanym – on sam jest na nią odporny.'
    state: { gatunek: rak, lata: 8, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Wybierz barszcz Sosnowskiego i kliknij **Odtwarzaj**. Porównaj jego wykres z nawłocią i z kasztanowcem.'
    state: { gatunek: barszcz, lata: 0, odtwarzaj: false }
parts:
  - id: rodzime
    name: Gatunki rodzime
    text: 'Występują tu naturalnie, bez udziału człowieka – rośliny łąkowe albo rak szlachetny w rzece.'
  - id: obcy
    name: Gatunek obcy
    text: 'Trafił tu z pomocą człowieka. Gdy sam szybko się rozprzestrzenia i wypiera gatunki rodzime, nazywamy go **inwazyjnym** (IGO).'
  - id: wejscie
    name: Skąd przyszedł
    text: 'Odpady z ogrodu, pobocze drogi, wypuszczone zwierzęta. Tu najłatwiej zatrzymać inwazję – zanim się zacznie.'
  - id: wykres
    name: Liczebność w czasie
    text: 'Zielona linia – pola z gatunkami rodzimymi, żółta – pola zajęte przez gatunek obcy.'
controls:
  - id: gatunek
    label: Gatunek
    type: choice
    value: nawloc
    options:
      - { value: nawloc, label: nawłoć kanadyjska }
      - { value: barszcz, label: barszcz Sosnowskiego }
      - { value: rak, label: rak pręgowany }
      - { value: kasztanowiec, label: kasztanowiec }
  - { id: lata, label: Lata, type: slider, min: 0, max: 20, step: 0.5, value: 0 }
```

Zwróć uwagę na ważną zależność: **każdy gatunek inwazyjny jest gatunkiem obcym, ale nie każdy gatunek obcy (zawleczony) jest inwazyjny!** Ziemniak i kasztanowiec są gatunkami obcymi, lecz poza ludzkimi uprawami i parkami nie zagłuszają dzikich siedlisk. Z kolei niewielka część przybyszów z innych kontynentów trafia w Polsce na idealne warunki – i nie ma tu swoich naturalnych drapieżników, roślinożerców ani pasożytów, które trzymałyby w ryzach ich liczebność.

### Pięć głośnych gatunków inwazyjnych w Polsce

| Gatunek inwazyjny | Skąd pochodzi i jak trafił do Polski? | Dlaczego jest groźny? |
|---|---|---|
| **Barszcz Sosnowskiego** (roślina) | Kaukaz; w XX wieku sprowadzony celowo jako roślina pastewna | Tworzy gęste łany (nawet do 3–4 m wysokości), zagłusza rodzime rośliny łąkowe; jego sok zawiera związki fotouczulające, które w słońcu wywołują **ciężkie oparzenia skóry** u ludzi i zwierząt. |
| **Nawłoć kanadyjska** (roślina) | Ameryka Północna; sprowadzona jako roślina ozdobna i miododajna | Jedna roślina produkuje dziesiątki tysięcy lekkich nasion i wydziela do gleby związki hamujące wzrost innych gatunków; zamienia bogate łąki w ubogie jednogatunkowe łany, co zmniejsza różnorodność zapylaczy i ptaków. |
| **Rak pręgowany** (skorupiak) | Ameryka Północna; wsiedlony do wód Europy pod koniec XIX wieku | Przenosi grzyba wywołującego **dżumę raczą** – sam jest na tę chorobę odporny, ale zaraża i masowo zabija naszego rodzimego raka szlachetnego. |
| **Norka amerykańska** (ssak) | Ameryka Północna; uciekinierzy z ferm futrzarskich | Sprawny, wszystkożerny drapieżnik wędrujący wzdłuż rzek i jezior; drastycznie zmniejsza liczebność ptaków wodno-błotnych (np. łysek, kaczek) i drobnych ssaków. |
| **Żółw czerwonolicy** (gad) | Ameryka Północna; popularne zwierzę akwariowe, porzucane w stawach i rzekach | Jest większy i bardziej agresywny od chronionego rodzimego **żółwia błotnego**; odbiera mu pokarm i słoneczne miejsca do wygrzewania, może przenosić pasożyty. |

### Jak zapobiegać rozprzestrzenianiu się gatunków inwazyjnych?

Kiedy gatunek inwazyjny opanuje już rzekę lub tysiące hektarów łąk, jego usunięcie jest niezwykle trudne i kosztowne. Dlatego najskuteczniejsza jest **profilaktyka** – a tu ogromne znaczenie mają codzienne decyzje zwykłych ludzi:

- **Nigdy nie wypuszczaj zwierząt z akwarium ani terrarium na wolność.** Jeśli żółw, rak, rybka albo roślina wodna urosły zbyt duże, oddaj je do ośrodka rehabilitacji, azylu dla zwierząt obcych lub innego odpowiedzialnego opiekuna.
- **Nie wyrzucaj odpadów ogrodowych do lasu, na łąki ani nad rzekę.** Wyrzucone kłącza, bulwy czy nasiona roślin ozdobnych (np. nawłoci, rdestowca, niecierpka gruczołowatego) natychmiast się ukorzeniają i zaczynają inwazję. Odpady zielone wrzucaj wyłącznie do kompostownika lub pojemnika na bioodpady.
- **Nie kupuj i nie sadź gatunków z listy IGO.** Wybieraj rodzime rośliny miododajne (np. lawendę, macierzankę, chabry, koniczynę, wrzosy) zamiast inwazyjnej nawłoci czy rdestowca.
- **Czyść buty, rowery i sprzęt wodny (kajaki, wędki)** po wizycie nad rzeką lub w lesie – na podeszwach i dnie łodzi często podróżują niewidoczne nasiona i larwy obcych gatunków.

```callout
kind: uwaga
title: Jeśli widzisz barszcz Sosnowskiego – nie dotykaj!
text: 'Barszczu Sosnowskiego nie wolno wyrywać ani kosić gołymi rękami. Nawet krótki kontakt skóry z sokiem rośliny w słoneczny dzień może wywołać bolesne pęcherze gojące się tygodniami. Stanowisko najlepiej sfotografować z bezpiecznej odległości i zgłosić do urzędu gminy lub straży miejskiej.'
```

## Plastik i mikroplastik – wygoda, która zostaje na stulecia

Tworzywa sztuczne (potocznie **plastik**) to niezwykły wynalazek chemiczny: są lekkie, szczelne, tanie i nie rdzewieją. W medycynie (sterylne strzykawki, worki na krew), ratownictwie czy lekkich elementach pojazdów plastik jest bardzo potrzebny. Problem polega na tym, że niemal połowę światowej produkcji plastiku stanowią **opakowania jednorazowe**, których używamy przez kilkanaście minut, a które w środowisku potrafią przetrwać setki lat. Co więcej, ponad 95% tworzyw produkuje się z **ropy naftowej i gazu ziemnego**, więc ich wytwarzanie i spalanie zwiększa emisję gazów cieplarnianych i przyspiesza zmianę klimatu.

### Makroplastik i mikroplastik w wodach, glebie i organizmach

```scene
model: biologia/gatunki-inwazyjne
title: Droga plastiku
caption: 'Różowe kropki to plastik – ich liczba i wielkość są umowne (prawdziwy mikroplastik jest dużo mniejszy). Kliknij Odtwarzaj albo wybierz etap pod sceną.'
height: 470
start: steps
params: { widok: plastik, etap: 0 }
steps:
  - title: Makroplastik
    text: 'Butelka i folia w wodzie. Zwierzęta zaplątują się w folie i sznurki albo połykają je, myląc z pokarmem – żółw morski bierze dryfującą folię za meduzę.'
    focus: makroplastik
    state: { etap: 0, odtwarzaj: false }
  - title: Rozpad
    text: 'Słońce, wiatr i fale kruszą plastik na coraz mniejsze kawałki. Nie znika – tylko się rozdrabnia.'
    focus: rozpad
    state: { etap: 1, odtwarzaj: false }
  - title: Mikroplastik
    text: 'Drobinki mniejsze niż 5 mm. Dopływają też ze ścierania opon na asfalcie i z prania ubrań z poliestru, akrylu i polaru.'
    state: { etap: 2, odtwarzaj: false }
  - title: Plankton
    text: 'Drobinki połykają organizmy planktonowe. Tak plastik wchodzi do sieci pokarmowej.'
    focus: plankton
    state: { etap: 3, odtwarzaj: false }
  - title: Dalej w sieci pokarmowej
    text: 'Plankton zjadają ryby i małże, ryby – ptaki. Z rybami, solą i wodą mikroplastik trafia też do organizmu człowieka.'
    state: { etap: 4, odtwarzaj: false }
parts:
  - id: makroplastik
    name: Makroplastik
    text: 'Widoczne odpady: reklamówki, butelki, sieci. Plączą zwierzęta i zapychają im żołądki.'
  - id: rozpad
    name: Rozpad
    text: 'Pod wpływem słońca, wiatru i fal plastik pęka i kruszy się, ale nie rozkłada się jak liście.'
  - id: mikroplastik
    name: Mikroplastik
    text: 'Drobinki mniejsze niż 5 mm. Na ich powierzchni przyczepiają się szkodliwe substancje z otoczenia.'
  - id: opony
    name: Ścieranie opon
    text: 'Pył z opon to jedno z największych źródeł mikroplastiku. Deszcz spłukuje go z ulic do rzek.'
  - id: pranie
    name: Pranie tkanin syntetycznych
    text: 'Podczas jednego prania poliestru do ścieków mogą trafić setki tysięcy włókien.'
  - id: plankton
    name: Plankton
    text: 'Drobne organizmy unoszące się w wodzie – pierwsze ogniwo, które połyka mikroplastik.'
  - id: ryby-malze
    name: Ryby i małże
    text: 'Zjadają plankton razem z drobinkami plastiku. Małże przefiltrowują przez siebie dużo wody.'
  - id: ptaki
    name: Ptaki
    text: 'Polują na ryby, a niektóre połykają też większe kawałki plastiku.'
  - id: czlowiek
    name: Człowiek
    text: 'Mikroplastik trafia do nas z żywnością, solą i wodą.'
controls:
  - id: etap
    label: Etap
    type: choice
    value: 0
    options:
      - { value: 0, label: odpady }
      - { value: 1, label: rozpad }
      - { value: 2, label: mikroplastik }
      - { value: 3, label: plankton }
      - { value: 4, label: sieć pokarmowa }
```

Plastik w przyrodzie szkodzi na dwa sposoby:

1. **Makroplastik (widoczne odpady)** – porzucone reklamówki, butelki, balony i zerwane sieci rybackie. Zwierzęta morskie i ptaki zaplątują się w sznurki i folie (co prowadzi do ran lub utonięcia) albo połykają plastik, myląc go z pokarmem (np. żółwie morskie mylą dryfujące folie z meduzami). Tworzywo wypełnia żołądek, ale nie daje energii – zwierzę słabnie i ginie z głodu.
2. **Mikroplastik (drobinki mniejsze niż 5 mm)** – powstaje na dwa sposoby: jako gotowe mikrogranulki (np. w części farb, ścierniw i dawnych kosmetyków) albo w wyniku ścierania i kruszenia większych przedmiotów pod wpływem słońca, wiatru i fal. Ogromnym źródłem mikroplastiku jest **ścieranie opon samochodowych** na asfalcie oraz **pranie ubrań z włókien syntetycznych** (poliester, akryl, polar) – podczas jednego prania do ścieków mogą trafić setki tysięcy mikroskopijnych włókien!

Mikroplastik trafia do rzek, oceanów i gleby (m.in. z deszczem i nawozami z osadów ściekowych). W glebie zaburza jej strukturę i szkodzi dżdżownicom oraz drobnoustrojom. W wodzie połykają go drobne organizmy planktonowe, a potem ryby, małże, ptaki – a w końcu wraz z żywnością, solą i wodą trafia także do organizmu człowieka. Dodatkowo drobinki plastiku działają jak małe gąbki: na ich powierzchni łatwo przyczepiają się szkodliwe substancje chemiczne z otoczenia.

```callout
kind: ciekawostka
title: Dlaczego na dnie oceanu nie ma „wielkiej plastikowej wyspy”, po której da się chodzić?
text: 'Słynne oceaniczne „plamy śmieci” (np. Wielka Pacyficzna Plama Śmieci) w rzeczywistości rzadko przypominają stały ląd z butelek. To raczej ogromna „plastikowa zupa” rozciągająca się na setki tysięcy kilometrów kwadratowych, pełna miliardów drobinek mikroplastiku unoszących się w toni wodnej – przez to ich wyłowienie siecią bez zabijania planktonu jest niemal niemożliwe.'
```

### Hierarchia działań: dlaczego sam recykling nie wystarczy?

Wiele osób uważa, że wrzucenie butelki do żółtego pojemnika całkowicie rozwiązuje problem plastiku. Segregacja i recykling są bardzo potrzebne, ale **same nie wystarczą**. Tylko część tworzyw nadaje się do ponownego przetworzenia, a przy każdym kolejnym cyklu recyklingu plastik traci jakość (z butelki po napoju nie robi się w nieskończoność nowych butelek – często powstają włókna lub doniczki, które po zużyciu i tak stają się odpadem).

Dlatego skuteczne ograniczanie plastiku opiera się na wyraźnej **hierarchii działań** – zaczynamy od tego, co ma największy sens:

1. **Ograniczanie (najważniejszy krok!)** – nie bierzemy jednorazowego plastiku tam, gdzie w ogóle nie jest potrzebny (np. pojedyncze banany w foliówce, plastikowa słomka do napoju, woda w jednorazowej butelce, gdy w kranie płynie bezpieczna woda zdatna do picia).
2. **Wielorazowość i dłuższe używanie** – zastępujemy jednorazówki trwałymi przedmiotami: własnym bidonem, materiałową torbą, wielorazowym woreczkiem na owoce i pudełkiem śniadaniowym; rzadziej kupujemy tanie syntetyczne ubrania i naprawiamy rzeczy, zamiast od razu wyrzucać.
3. **Recykling i właściwa segregacja** – odpady z tworzyw, których nie dało się uniknąć, zgniatamy i wrzucamy do żółtego pojemnika (albo oddajemy w systemie kaucyjnym), aby surowiec mógł wrócić do obiegu.

```order
task: Ułóż działania wobec plastiku w kolejności od NAJSKUTECZNIEJSZEGO (najwyżej w hierarchii) do OSTATECZNOŚCI.
items:
  - Rezygnacja ze zbędnego jednorazowego opakowania (np. ważenie owoców bez foliówki)
  - Korzystanie z wielorazowego bidonu i torby z materiału przez wiele lat
  - Oddanie pustej plastikowej butelki do punktu zbiórki lub żółtego pojemnika do recyklingu
  - Przekazanie niesegregowanego plastiku do spalarni w celu odzysku energii
  - Składowanie odpadu na wysypisku śmieci
```

```match
title: Połącz pojęcie lub przykład z właściwym opisem
pairs:
  - { left: 'ziemniak i kasztanowiec zwyczajny', right: 'gatunki obce, które nie są inwazyjne i nie wypierają rodzimej przyrody' }
  - { left: 'rak pręgowany', right: 'gatunek inwazyjny przenoszący dżumę raczą zabójczą dla rodzimego raka szlachetnego' }
  - { left: 'nawłoć kanadyjska', right: 'inwazyjna roślina wypierająca bioróżnorodność rodzimych łąk' }
  - { left: 'mikroplastik', right: 'drobinki tworzyw mniejsze niż 5 mm powstające m.in. z opon i prania poliestru' }
  - { left: 'system kaucyjny i żółty pojemnik', right: 'recykling – ważny krok, ale dopiero po ograniczeniu i wielorazowości' }
```

## Zadanie do przemyślenia

```reveal
title: Dwa trudne przypadki z codziennego życia
prompt: 'Zaproponuj konkretne, bezpieczne dla przyrody działanie w obu sytuacjach i uzasadnij swój wybór: a) Znajomy wyjeżdża na studia i nie może już zajmować się swoim dużym żółwiem czerwonolicym. Mówi: „Wypuszczę go do stawu w parku, będzie miał lepiej na wolności niż w akwarium”. Co odpowiesz? b) Twoja klasa organizuje całodniowy turniej sportowy dla 120 osób. Jak zorganizować wodę i przekąski, żeby nie wyprodukować trzech worków jednorazowych butelek i kubeczków?'
hint: 'W punkcie a) odwołaj się do losu rodzimego żółwia błotnego i listy IGO. W punkcie b) zacznij od dwóch najwyższych szczebli hierarchii działań wobec plastiku.'
answer: 'a) Wypuszczenie żółwia czerwonolicego do stawu jest szkodliwe dla przyrody i niezgodne z prawem. Ten gatunek jest w Polsce **inwazyjny**: wypiera chronionego rodzimego żółwia błotnego z miejsc wygrzewania i żerowisk oraz może przenosić choroby. Zamiast tego należy poszukać mu nowego opiekuna z odpowiednim pozwoleniem lub przekazać go do azylu dla gatunków inwazyjnych (informacje można uzyskać w gminie lub w RDOŚ). b) Zamiast kupować 200 małych plastikowych butelek, można poprosić uczestników o zabranie **własnych bidonów**, a na miejscu ustawić dystrybutor z wodą kranową (np. z miętą i cytryną) oraz owoce podane w skrzynkach bez foliowych opakowań. To ogranicza powstawanie odpadów u samego źródła.'
```

## Sprawdź się

```quiz
title: Sprawdź wiedzę o gatunkach inwazyjnych i plastiku
questions:
  - question: Które zdanie poprawnie wyjaśnia różnicę między gatunkiem obcym (zawleczonym) a inwazyjnym?
    options:
      - text: Każdy gatunek inwazyjny jest gatunkiem obcym, ale tylko część gatunków obcych staje się inwazyjna i zagraża rodzimym ekosystemom.
        correct: true
      - text: Gatunki obce to wyłącznie rośliny, a gatunki inwazyjne to wyłącznie zwierzęta.
        feedback: Zarówno wśród gatunków obcych nieinwazyjnych, jak i wśród inwazyjnych są rośliny, zwierzęta oraz grzyby.
      - text: Gatunek zawleczony jest zawsze groźniejszy od gatunku inwazyjnego.
        feedback: Jest odwrotnie – gatunek zawleczony może w ogóle nie szkodzić ekosystemowi, natomiast inwazyjny aktywnie go zaburza i wypiera gatunki rodzime.
      - text: Ziemniak i pomidor to przykłady najbardziej groźnych gatunków inwazyjnych w polskich lasach.
        feedback: Ziemniak i pomidor są gatunkami obcymi, ale nie są inwazyjne – nie wypierają dzikich gatunków z lasów ani łąk.
  - question: Dlaczego gatunki inwazyjne potrafią rozprzestrzeniać się w nowym miejscu tak szybko?
    options:
      - text: Często łatwo się rozmnażają i w nowym środowisku nie mają naturalnych wrogów ani chorób, które ograniczałyby ich liczebność.
        correct: true
      - text: Są zawsze większe fizycznie od wszystkich gatunków rodzimych.
        feedback: Wiele groźnych gatunków inwazyjnych jest bardzo małych (np. drobne owady, małże czy nasiona roślin).
      - text: Potrafią przeprowadzać fotosyntezę nawet w całkowitej ciemności.
        feedback: Rośliny inwazyjne przeprowadzają zwykłą fotosyntezę wymagającą światła – wygrywają z rodzimymi m.in. szybkim wzrostem i ogromną liczbą nasion.
      - text: Chroni je prawo o ochronie gatunkowej ścisłej.
        feedback: Gatunki inwazyjne nie są objęte ochroną – przeciwnie, prawo nakazuje ograniczać ich rozprzestrzenianie.
  - question: Który nawyk pomaga zapobiegać rozprzestrzenianiu się inwazyjnych roślin?
    options:
      - text: Wyrzucanie odpadów ogrodowych do kompostownika lub pojemnika na bioodpady zamiast wywożenia ich na skraj lasu.
        correct: true
      - text: Sadzenie w przydomowym ogrodzie nawłoci kanadyjskiej i barszczu Sosnowskiego.
        feedback: Obie rośliny są w Polsce groźnymi gatunkami inwazyjnymi – ich uprawa i rozprzestrzenianie szkodzą rodzimej przyrodzie.
      - text: Wypuszczanie roślin akwariowych do pobliskiego jeziora przed wakacjami.
        feedback: Rośliny akwariowe potrafią błyskawicznie zarosnąć lokalny zbiornik i wyprzeć rodzimą florę wodną.
      - text: Zostawianie nasion na błocie przyklejonym do kół roweru po wycieczce.
        feedback: Czyszczenie obuwia i sprzętu po wycieczce ogranicza przypadkowe przenoszenie nasion między siedliskami.
  - question: Skąd pochodzi znaczna część mikroplastiku wykrywanego w rzekach, oceanach i glebie?
    options:
      - text: Z kruszenia większych odpadów plastikowych, ścierania opon samochodowych oraz włókien uwalnianych podczas prania tkanin syntetycznych.
        correct: true
      - text: Z naturalnego rozkładu liści dębu i igieł sosnowych w lesie.
        feedback: Liście i igły składają się z naturalnych związków organicznych rozkładanych przez destruentów – nie tworzą plastiku.
      - text: Wyłącznie ze szkła i puszek aluminiowych wrzucanych do rzek.
        feedback: Szkło i aluminium nie są tworzywami sztucznymi – mikroplastik pochodzi wyłącznie z tworzyw sztucznych.
      - text: Z parowania słonej wody morskiej podczas letnich upałów.
        feedback: Parowanie wody nie tworzy plastiku – drobinki dostają się do środowiska w wyniku działalności człowieka.
  - question: Dlaczego w walce z zanieczyszczeniem plastikiem ograniczanie i wielorazowość stoją wyżej niż recykling?
    options:
      - text: Ponieważ zapobiegają powstaniu odpadu u źródła, a recykling nie obejmuje wszystkich tworzyw i obniża ich jakość w kolejnych cyklach.
        correct: true
      - text: Ponieważ plastikowych butelek w ogóle nie da się poddać recyklingowi.
        feedback: Wiele opakowań (np. butelki PET) można przetworzyć, dlatego recykling jest ważny – ale jeszcze lepsze jest ograniczenie zbędnych jednorazówek.
      - text: Ponieważ recykling nie wymaga żadnej segregacji odpadów.
        feedback: Skuteczny recykling wymaga starannej segregacji oraz energii do czyszczenia i ponownego przetopienia tworzywa.
      - text: Ponieważ przedmioty wielorazowe rozkładają się w glebie w jeden tydzień.
        feedback: Siła przedmiotów wielorazowych polega na tym, że jeden trwały przedmiot (np. stalowy bidon) zastępuje setki jednorazowych butelek.
```

## Podsumowanie

- **Gatunek obcy (zawleczony)** dotarł na nowy teren z udziałem człowieka, ale nie musi szkodzić (np. ziemniak, kasztanowiec). **Gatunek inwazyjny** (np. barszcz Sosnowskiego, nawłoć kanadyjska, rak pręgowany, norka amerykańska, żółw czerwonolicy) rozmnaża się bez kontroli i zagraża rodzimej przyrodzie, gospodarce lub zdrowiu.
- Najskuteczniejsza obrona przed gatunkami inwazyjnymi to profilaktyka: nie wypuszczać zwierząt z akwarium/terrarium, nie wyrzucać odpadów ogrodowych do lasu i nie sadzić gatunków z listy IGO.
- **Plastik i mikroplastik** zagrażają zwierzętom w wodzie i na lądzie, przenikają do gleby oraz sieci pokarmowych, a produkcja tworzyw z ropy napędza zmianę klimatu.
- W ograniczaniu plastiku działa prosta hierarchia: **najpierw ograniczanie** zbędnych jednorazówek, potem **wielorazowość**, a dopiero na trzecim miejscu **recykling**.
