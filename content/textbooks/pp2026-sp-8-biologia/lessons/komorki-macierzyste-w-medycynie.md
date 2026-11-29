---
title: "Komórki macierzyste: nadzieja w trudnych chorobach"
requirements: ["12.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym komórka macierzysta różni się od komórki wyspecjalizowanej,'
  - 'opiszesz znaczenie badań nad komórkami macierzystymi w chorobie Parkinsona, urazach rdzenia kręgowego, cukrzycy typu 1 i chorobach serca,'
  - 'odróżnisz terapie komórkami macierzystymi stosowane już dziś w praktyce od tych będących na etapie badań klinicznych,'
  - 'ocenisz krytycznie niesprawdzone obietnice „cudownych terapii” na podstawie wiedzy naukowej.'
keywords: [komórki macierzyste, różnicowanie komórek, medycyna regeneracyjna, choroba Parkinsona, dopamina, uraz rdzenia kręgowego, cukrzyca typu 1, zawał serca, komórki iPSC, badania kliniczne]
---

## Dlaczego skóra goi się bez śladu, a serce po zawale już nie?

Gdy zadrapiesz sobie dłoń, po tygodniu po ranie nie ma prawie żadnego śladu – w miejscu ubytku powstał świeży, zdrowy naskórek. Gdy złamiesz rękę, kość potrafi się zrosnąć. Nawet Twoja krew wymienia codziennie miliardy zużytych krwinek na nowe!

Jednak nie wszystkie części ciała mają taką supermoc. Jeśli u kogoś dojdzie do ciężkiego zawału serca, fragment mięśnia sercowego obumiera i organizm łata dziurę sztywną **blizną**, która nie potrafi się kurczyć. Podobnie przerwany rdzeń kręgowy albo obumarłe neurony w mózgu nie odrastają same.

Skąd ta różnica? Odpowiedź kryje się w wyjątkowej grupie komórek, które działają jak biologiczna „ekipa remontowa” – w **komórkach macierzystych**.

## Uniwersalny klocek organizmu – czym jest komórka macierzysta?

Większość komórek w ciele człowieka jest ściśle **wyspecjalizowana**: krwinka czerwona ma kształt spłaszczonego dysku do przenoszenia tlenu, neuron ma długie wypustki do przesyłania impulsów, a komórka mięśniowa zawiera białkowe włókna kurczliwe. Kiedy komórka wybierze już swój „zawód”, zazwyczaj nie potrafi go zmienić, a wiele z nich (np. większość neuronów czy komórek mięśnia sercowego) prawie w ogóle się nie dzieli.

**Komórka macierzysta** jest inna – przypomina „uniwersalny klocek” albo młodą osobę jeszcze przed wyborem zawodu.

```callout
kind: definicja
title: Komórka macierzysta
text: 'Niewyspecjalizowana komórka organizmu o dwóch wyjątkowych zdolnościach: potrafi **wielokrotnie się dzielić** (odnawiać własną pulę) oraz **różnicować się**, czyli przekształcać w wyspecjalizowane komórki różnych tkanek.'
```

Zobacz, w co może się zmienić komórka macierzysta – i czy każda potrafi to samo.

```scene
model: biologia/komorki-macierzyste-rozwoj
title: W co może się zmienić komórka macierzysta?
caption: 'Schemat bez zachowania skali, kształty komórek umowne. Zielona komórka jest niewyspecjalizowana (macierzysta), po prawej – komórki wyspecjalizowane z tej lekcji.'
height: 460
start: steps
params: { zrodlo: zarodkowa, cel: neuron, zastosowania: false }
steps:
  - title: Komórka bez „zawodu”
    text: 'Zielona komórka to **komórka macierzysta**: okrągła, z dużym jądrem, jeszcze bez specjalizacji. Ta pochodzi z **wczesnego zarodka**.'
    state: { zrodlo: zarodkowa, cel: neuron }
    focus: komorka-macierzysta
  - title: Różnicowanie
    text: 'Przy podziale jedna komórka zostaje macierzysta, a druga **różnicuje się** – tu w **komórkę nerwową**. Kliknij „Różnicuj”, żeby zobaczyć to jeszcze raz.'
    state: { zrodlo: zarodkowa, cel: neuron }
  - title: Prawie każdy „zawód”
    text: 'Komórka macierzysta z zarodka może stać się niemal każdą komórką ciała – także **kardiomiocytem**, czyli komórką mięśnia sercowego.'
    state: { zrodlo: zarodkowa, cel: kardiomiocyt }
    focus: kardiomiocyt
  - title: Dorosła – ze szpiku kostnego
    text: 'U dorosłych komórki macierzyste są m.in. w **szpiku kostnym**. Wytwarzają wszystkie rodzaje **komórek krwi**.'
    state: { zrodlo: dorosla, cel: krew }
    focus: komorki-krwi
  - title: Ale nie neuron
    text: 'Komórka macierzysta ze szpiku **nie zamieni się** samoistnie w neuron – zatrzymuje się w pół drogi. Dorosłe komórki macierzyste tworzą zwykle tylko kilka pokrewnych typów komórek.'
    state: { zrodlo: dorosla, cel: neuron }
    focus: wynik
  - title: iPSC – cofnięty zegar
    text: 'Zwykłą komórkę **skóry pacjenta** można w laboratorium przeprogramować w komórkę **iPSC**. Znów potrafi prawie wszystko – tu staje się **komórką beta trzustki**, która wydziela insulinę. I ma **to samo DNA** co pacjent.'
    state: { zrodlo: ipsc, cel: beta }
    focus: komorka-beta
  - title: Twoja kolej
    text: 'Wybierz źródło **dorosła (szpik)** i sprawdź po kolei wszystkie cele. Ile z pięciu komórek potrafi utworzyć? A komórka iPSC?'
    state: { zrodlo: dorosla, cel: naskorek }
parts:
  - id: zrodlo
    name: Skąd pochodzi komórka macierzysta
    text: 'Z wczesnego zarodka, z miejsc w dorosłym ciele (np. szpik kostny, głębsze warstwy skóry) albo z laboratorium – z przeprogramowanej komórki skóry pacjenta (iPSC).'
  - id: komorka-macierzysta
    name: Komórka macierzysta
    text: 'Niewyspecjalizowana komórka: potrafi **wielokrotnie się dzielić** i **różnicować się** w komórki wyspecjalizowane. Przy podziale jedna z komórek potomnych zostaje macierzysta.'
  - id: komorki-krwi
    name: Komórki krwi
    text: 'Krwinki czerwone, białe i płytki krwi. Powstają w szpiku kostnym z krwiotwórczych komórek macierzystych – codziennie miliardy nowych.'
  - id: naskorek
    name: Komórka naskórka
    text: 'Płaska komórka nabłonka skóry. Nowe komórki naskórka tworzą komórki macierzyste z głębszych warstw skóry – dlatego zadrapanie goi się bez śladu.'
  - id: neuron
    name: Komórka nerwowa
    text: 'Przewodzi impulsy. Dojrzałe neurony prawie się nie dzielą. W chorobie Parkinsona giną neurony wytwarzające dopaminę.'
  - id: kardiomiocyt
    name: Kardiomiocyt
    text: 'Komórka mięśnia sercowego: rozgałęziona, prążkowana, połączona z sąsiednimi. Po zawale obumarłe kardiomiocyty zastępuje niekurczliwa blizna.'
  - id: komorka-beta
    name: Komórka beta trzustki
    text: 'Wytwarza i wydziela **insulinę** (błękitne ziarenka). W cukrzycy typu 1 te komórki zostają zniszczone.'
  - id: wynik
    name: Czy to się uda?
    text: 'Komórki macierzyste z zarodka i komórki iPSC mogą dać niemal każdy typ komórki. Dorosłe komórki macierzyste tworzą zwykle tylko kilka pokrewnych typów.'
controls:
  - { id: zrodlo, label: Komórka macierzysta, type: choice, options: [{ value: zarodkowa, label: z zarodka }, { value: dorosla, label: dorosła (szpik) }, { value: skora, label: dorosła (skóra) }, { value: ipsc, label: iPSC }] }
  - { id: cel, label: Ma się stać, type: choice, options: [{ value: krew, label: komórki krwi }, { value: naskorek, label: naskórek }, { value: neuron, label: neuron }, { value: kardiomiocyt, label: kardiomiocyt }, { value: beta, label: komórka beta }] }
```

W dorosłym organizmie człowieka komórki macierzyste występują w wybranych miejscach – na przykład w **szpiku kostnym** (wytwarzają wszystkie rodzaje krwinek), w głębszych warstwach **skóry**, w nabłonku **jelita** oraz w **krwi pępowinowej** pobieranej przy narodzinach. Jednak dorosłe komórki macierzyste zazwyczaj potrafią tworzyć tylko kilka pokrewnych typów komórek (np. te ze szpiku tworzą komórki krwi, ale nie zamienią się samoistnie w neurony).

Ogromny przełom przyniosło odkrycie z 2006 roku (uhonorowane Nagrodą Nobla dla japońskiego badacza **Shinyi Yamanaki**): naukowcy nauczyli się „cofać zegar biologiczny” zwykłych, dorosłych komórek (np. pobranych ze skóry lub krwi pacjenta) i zamieniać je w **indukowane pluripotencjalne komórki macierzyste (iPSC)**, z których w laboratorium można wyhodować niemal dowolny typ komórki ciała!

```steps
title: Jak działa „cofanie zegara” komórki (komórki iPSC)?
steps:
  - icon: 🧫
    title: Pobranie zwykłych komórek
    text: 'Od pacjenta pobiera się niewielką, bezbolesną próbkę – na przykład kilka komórek skóry lub krwi.'
  - icon: ⏪
    title: Przeprogramowanie w laboratorium
    text: 'Naukowcy wprowadzają kilka specjalnych czynników genetycznych, które „resetują” wyspecjalizowaną komórkę do stanu bardzo wszechstronnej komórki macierzystej (iPSC).'
  - icon: 🎯
    title: Sterowane różnicowanie
    text: 'Podając ściśle dobrane sygnały chemiczne, badacze kierują te komórki na właściwy „zawód” – na przykład w stronę neuronów, komórek mięśnia sercowego albo komórek trzustki produkujących insulinę.'
  - icon: 🧩
    title: Podwójna zaleta tej metody
    text: 'Po pierwsze, nie wymaga ona niszczenia ludzkich zarodków (omija najpoważniejsze spory etyczne). Po drugie, nowe komórki mają **to samo DNA co pacjent**, co wyraźnie zmniejsza ryzyko odrzucenia przeszczepu!'
done: Tak pracuje nowoczesna medycyna regeneracyjna!
```

## Cztery wielkie wyzwania medycyny regeneracyjnej

**Medycyna regeneracyjna** to dział medycyny, który nie chce jedynie łagodzić objawów chorób, lecz naprawiać lub zastępować zniszczone komórki i tkanki. Szczególnie wielkie nadzieje wiąże się z badaniami nad komórkami macierzystymi w czterech trudnych grupach schorzeń.

### 1. Choroba Parkinsona – przywracanie neuronów z dopaminą

W chorobie Parkinsona stopniowo obumierają wyspecjalizowane neurony w głębokiej części mózgu (zwanej istotą czarną). Ich zadaniem jest wytwarzanie **dopaminy** – substancji przekazującej sygnały między neuronami, dzięki której nasze ruchy są płynne i precyzyjne. Gdy dopaminy brakuje, pojawia się drżenie dłoni, sztywność mięśni i trudność w rozpoczęciu ruchu.

- **Cel badań:** wyhodowanie w laboratorium zdrowych neuronów produkujących dopaminę z komórek macierzystych i precyzyjne wszczepienie ich w obszar mózgu, w którym ich zabrakło. W trwających już badaniach klinicznych u części pacjentów wszczepione komórki przeżyły i zaczęły wytwarzać dopaminę!

### 2. Urazy rdzenia kręgowego – odbudowa przerwanej „autostrady”

Rdzeń kręgowy biegnący wewnątrz kręgosłupa to główna „autostrada” przewodząca rozkazy z mózgu do mięśni oraz informacje z receptorów z powrotem do mózgu. Poważny wypadek (np. skok do płytkiej wody lub wypadek drogowy) może go uszkodzić, prowadząc do niedowładu albo paraliżu. Dorosłe neurony ośrodkowego układu nerwowego niemal nie odrastają, a w miejscu urazu szybko tworzy się blizna blokująca sygnały.

- **Cel badań:** zastosowanie komórek macierzystych do tworzenia biologicznych „mostków” wspierających regenerację połączeń nerwowych, odbudowywania osłonek izolujących włókna nerwowe oraz wydzielania substancji hamujących bliznowacenie i chroniących ocalałe neurony.

### 3. Cukrzyca typu 1 – nowe komórki produkujące insulinę

W cukrzycy typu 1 (często rozpoczynającej się już u dzieci i młodzieży) własny układ odpornościowy omyłkowo niszczy **komórki beta trzustki**, które produkują **insulinę**. Bez insuliny glukoza nie może wnikać z krwi do komórek ciała. Pacjent musi kontrolować poziom cukru i podawać sobie insulinę codziennie do końca życia.

- **Cel badań:** wyhodowanie z komórek macierzystych pełnowartościowych skupisk komórek trzustki reagujących na poziom glukozy i wydzielających dokładnie tyle insuliny, ile organizm w danej chwili potrzebuje. Badacze pracują także nad zamykaniem takich komórek w porowatych mikrokapsułkach: glukoza i insulina swobodnie przez nie przenikają, ale komórki układu odpornościowego nie mogą ich zniszczyć!

### 4. Choroby serca – naprawa mięśnia po zawale

Podczas zawału serca zablokowane zostaje naczynie doprowadzające tlen do fragmentu mięśnia sercowego. Pozbawione tlenu komórki mięśniowe obumierają, a na ich miejscu powstaje niekurczliwa blizna. Pozostała część serca musi pracować ciężej, co z czasem prowadzi do jego niewydolności.

- **Cel badań:** wyhodowanie w laboratorium bijących komórek mięśnia sercowego (kardiomiocytów) albo całych biologicznych „łat” tkankowych, które można nałożyć na uszkodzoną ścianę serca, by wzmocnić jego skurcze i pobudzić tworzenie nowych naczyń krwionośnych.

| Schorzenie | Jakie komórki lub tkanki ulegają uszkodzeniu? | Główny objaw / skutek | Jak mogą pomóc komórki macierzyste? |
| --- | --- | --- | --- |
| **Choroba Parkinsona** | neurony w mózgu produkujące dopaminę | drżenie, sztywność, spowolnienie ruchów | zastąpienie obumarłych neuronów nowymi komórkami wytwarzającymi dopaminę |
| **Urazy rdzenia kręgowego** | włókna nerwowe i osłonki w rdzeniu kręgowym | przerwanie przekazu impulsów, niedowład lub paraliż | wspieranie regeneracji połączeń nerwowych, odbudowa osłonek i ochrona ocalałych neuronów |
| **Cukrzyca typu 1** | komórki beta trzustki produkujące insulinę | brak własnej insuliny, konieczność podawania jej z zewnątrz | odtworzenie komórek trzustki zdolnych do wydzielania insuliny |
| **Choroby serca (np. po zawale)** | komórki mięśnia sercowego (kardiomiocyty) | powstanie niekurczliwej blizny, osłabienie pracy serca | naprawa mięśnia sercowego za pomocą nowych komórek lub biologicznej „łaty” tkankowej |

## Uczciwy obraz nauki – co już działa, a nad czym wciąż trwają badania?

W mediach często pojawiają się głośne nagłówki: „Przełom! Komórki macierzyste wyleczą wszystko!”. Rzetelna nauka wymaga jednak uczciwego rozróżnienia dwóch etapów.

```scene
model: biologia/komorki-macierzyste-rozwoj
title: Co już leczy, a co jest w badaniach?
caption: 'Pod każdą komórką – choroba, w której medycyna jej potrzebuje. Miętowy napis: leczenie stosowane już w szpitalach, żółty: badania kliniczne. Schemat bez zachowania skali.'
height: 460
start: steps
params: { zrodlo: dorosla, cel: krew, zastosowania: true }
steps:
  - title: Przeszczep szpiku – od dziesięcioleci
    text: 'Krwiotwórcze komórki macierzyste (ze szpiku, krwi obwodowej albo pępowinowej) odtwarzają **komórki krwi**. Ich przeszczepy ratują chorych na **białaczki** – to codzienna praktyka szpitali.'
    state: { zrodlo: dorosla, cel: krew, zastosowania: true }
    focus: komorki-krwi
  - title: Naskórek przy oparzeniach
    text: 'Komórki macierzyste ze skóry dają płaty **naskórka** wyhodowane w laboratorium. Pomagają przy **rozległych oparzeniach** – to też leczenie stosowane już dziś.'
    state: { zrodlo: skora, cel: naskorek, zastosowania: true }
    focus: naskorek
  - title: Parkinson i rdzeń kręgowy – badania
    text: 'Z komórek iPSC hoduje się **neurony wytwarzające dopaminę**. W badaniach klinicznych u części chorych na Parkinsona wszczepione komórki przeżyły i wytwarzały dopaminę. Badania dotyczą też urazów rdzenia kręgowego.'
    state: { zrodlo: ipsc, cel: neuron, zastosowania: true }
    focus: neuron
  - title: Serce po zawale – badania
    text: 'Badacze hodują bijące **kardiomiocyty** albo całe „łaty” tkankowe, które można by nałożyć na ścianę serca w miejscu blizny.'
    state: { zrodlo: ipsc, cel: kardiomiocyt, zastosowania: true }
    focus: kardiomiocyt
  - title: Cukrzyca typu 1 – badania
    text: 'Cel badań: **komórki beta**, które same wydzielają tyle insuliny, ile organizm w danej chwili potrzebuje.'
    state: { zrodlo: ipsc, cel: beta, zastosowania: true }
    focus: komorka-beta
  - title: Twoja kolej
    text: 'Policz: ile zastosowań na rysunku działa już w szpitalach, a ile jest w badaniach klinicznych? Czym różnią się te dwie grupy?'
    state: { zrodlo: zarodkowa, cel: neuron, zastosowania: true }
parts:
  - id: zrodlo
    name: Skąd pochodzi komórka macierzysta
    text: 'Z wczesnego zarodka, z miejsc w dorosłym ciele (np. szpik kostny, głębsze warstwy skóry) albo z laboratorium – z przeprogramowanej komórki skóry pacjenta (iPSC).'
  - id: komorka-macierzysta
    name: Komórka macierzysta
    text: 'Niewyspecjalizowana komórka: potrafi **wielokrotnie się dzielić** i **różnicować się** w komórki wyspecjalizowane. Przy podziale jedna z komórek potomnych zostaje macierzysta.'
  - id: komorki-krwi
    name: Komórki krwi
    text: 'Krwinki czerwone, białe i płytki krwi. Powstają w szpiku kostnym z krwiotwórczych komórek macierzystych – codziennie miliardy nowych.'
  - id: naskorek
    name: Komórka naskórka
    text: 'Płaska komórka nabłonka skóry. Nowe komórki naskórka tworzą komórki macierzyste z głębszych warstw skóry – dlatego zadrapanie goi się bez śladu.'
  - id: neuron
    name: Komórka nerwowa
    text: 'Przewodzi impulsy. Dojrzałe neurony prawie się nie dzielą. W chorobie Parkinsona giną neurony wytwarzające dopaminę.'
  - id: kardiomiocyt
    name: Kardiomiocyt
    text: 'Komórka mięśnia sercowego: rozgałęziona, prążkowana, połączona z sąsiednimi. Po zawale obumarłe kardiomiocyty zastępuje niekurczliwa blizna.'
  - id: komorka-beta
    name: Komórka beta trzustki
    text: 'Wytwarza i wydziela **insulinę** (błękitne ziarenka). W cukrzycy typu 1 te komórki zostają zniszczone.'
  - id: wynik
    name: Czy to się uda?
    text: 'Komórki macierzyste z zarodka i komórki iPSC mogą dać niemal każdy typ komórki. Dorosłe komórki macierzyste tworzą zwykle tylko kilka pokrewnych typów.'
controls:
  - { id: zrodlo, label: Komórka macierzysta, type: choice, options: [{ value: zarodkowa, label: z zarodka }, { value: dorosla, label: dorosła (szpik) }, { value: skora, label: dorosła (skóra) }, { value: ipsc, label: iPSC }] }
  - { id: cel, label: Ma się stać, type: choice, options: [{ value: krew, label: komórki krwi }, { value: naskorek, label: naskórek }, { value: neuron, label: neuron }, { value: kardiomiocyt, label: kardiomiocyt }, { value: beta, label: komórka beta }] }
  - { id: zastosowania, label: Zastosowania w medycynie, type: toggle, value: true }
```

**To już działa w codziennej praktyce szpitalnej:**
- **Przeszczepy krwiotwórczych komórek macierzystych** (ze szpiku kostnego, krwi obwodowej lub krwi pępowinowej) – od kilkudziesięciu lat ratują życie chorym na białaczki, chłoniaki i ciężkie niedokrwistości.
- **Regeneracja naskórka i nabłonka rogówki** – wyhodowane z komórek macierzystych płaty skóry pomagają przy rozległych oparzeniach, a przeszczepy komórek macierzystych rąbka rogówki leczą niektóre ciężkie oparzenia chemiczne oka.

**To jest obecnie na etapie intensywnych badań klinicznych:**
- Terapie komórkami macierzystymi w **chorobie Parkinsona**, **urazach rdzenia kręgowego**, **cukrzycy typu 1** oraz **po zawale serca**. Pierwsze wyniki u niewielkich grup pacjentów są bardzo obiecujące, ale naukowcy muszą jeszcze dopracować skuteczność, trwałość efektu oraz pełne bezpieczeństwo tych metod, zanim trafią do każdego szpitala.

```callout
kind: uwaga
title: Ostrożnie z „cudownymi klinikami” w internecie!
text: 'Zanim nowa terapia komórkowa zostanie zatwierdzona, musi przejść wieloletnie **badania kliniczne**. Dlaczego? Ponieważ nieprawidłowo przygotowane lub źle podane komórki macierzyste mogą nie tylko nie pomóc, lecz także wywołać groźny stan zapalny, a nawet dzielić się bez kontroli i tworzyć guzy. Jeśli jakaś reklama obiecuje odpłatne „cudowne wyleczenie” każdej choroby komórkami macierzystymi – to sygnał alarmowy wymagający sprawdzenia w wiarygodnych źródłach medycznych!'
```

```callout
kind: ciekawostka
title: Mini-narządy w laboratorium (organoidy)
text: 'Komórki macierzyste pomagają medycynie jeszcze w jeden sposób: naukowcy hodują z nich w szalkach mikroskopijne, trójwymiarowe „mini-narządy” zwane **organoidami** (np. mini-jelita, mini-serca czy fragmenty tkanki nerwowej). Pozwalają one sprawdzać działanie nowych leków na ludzkich komórkach szybciej i bez zbędnych badań na zwierzętach!'
```

## Poćwicz i pomyśl

```match
title: Połącz chorobę z celem badań nad komórkami macierzystymi
pairs:
  - { left: 'choroba Parkinsona', right: 'odbudowa neuronów w mózgu wytwarzających dopaminę' }
  - { left: 'uraz rdzenia kręgowego', right: 'wspieranie regeneracji przerwanych połączeń nerwowych' }
  - { left: 'cukrzyca typu 1', right: 'odtworzenie komórek trzustki produkujących insulinę' }
  - { left: 'stan po zawale serca', right: 'naprawa uszkodzonego mięśnia sercowego w miejscu blizny' }
  - { left: 'białaczka (już w praktyce!)', right: 'odtworzenie prawidłowego układu krwiotwórczego ze szpiku' }
```

```reveal
title: Podwójna zagadka w cukrzycy typu 1
prompt: 'Wyobraź sobie, że naukowcy wyhodowali z komórek iPSC pacjenta chorego na cukrzycę typu 1 idealne, nowe komórki trzustki produkujące insulinę. Dlaczego samo wstrzyknięcie tych komórek – mimo że mają DNA tego samego pacjenta – wciąż stanowi duże wyzwanie?'
hint: 'Przypomnij sobie, *co* pierwotnie zniszczyło własne komórki beta trzustki w cukrzycy typu 1.'
answer: 'Cukrzyca typu 1 jest chorobą autoimmunologiczną: układ odpornościowy pacjenta błędnie rozpoznaje i niszczy właśnie własne komórki beta trzustki. Gdyby po prostu podać nowe komórki tego typu bez dodatkowej ochrony, układ odpornościowy mógłby je ponownie zaatakować. Dlatego badacze pracują nad ochronnymi mikrokapsułkami albo modyfikacją komórek, która czyni je „niewidzialnymi” dla układu odpornościowego.'
```

```reveal
title: Sprawdź wiarygodność reklamy
prompt: 'W mediach społecznościowych pojawia się płatne ogłoszenie zagranicznej kliniki: „Jeden zastrzyk z komórek macierzystych w tydzień wyleczy chorobę Parkinsona, uraz kręgosłupa i choroby serca! 100% skuteczności, bez skutków ubocznych!”. Wymień **dwa argumenty**, dlaczego taka oferta jest niewiarygodna.'
hint: 'Pomyśl o obecnym stanie wiedzy naukowej (badania kliniczne vs rutynowe leczenie) oraz o bezpieczeństwie nieprzebadanych terapii.'
answer: '1. Terapie komórkami macierzystymi w chorobie Parkinsona, urazach rdzenia kręgowego i chorobach serca są nadal na etapie badań klinicznych – nie istnieje dziś jeden rutynowy zastrzyk leczący je wszystkie. 2. W rzetelnej medycynie żadna skuteczna terapia nie ma „100% skuteczności bez żadnych skutków ubocznych”, a nieprzebadane podanie komórek macierzystych grozi m.in. brakiem efektu, zapaleniem lub niekontrolowanym podziałem komórek (powstaniem guza).'
```

## Sprawdź się

```quiz
title: Sprawdź, co wiesz o komórkach macierzystych
questions:
  - question: 'Jakie dwie podstawowe cechy wyróżniają komórkę macierzystą na tle zwykłej, wyspecjalizowanej komórki (np. dojrzałego neuronu)?'
    options:
      - { text: 'Zdolność do wielokrotnych podziałów oraz do różnicowania się w wyspecjalizowane komórki różnych tkanek.', correct: true }
      - { text: 'Brak jądra komórkowego i brak DNA.', feedback: 'Komórki macierzyste mają jądro z pełnym zapisem DNA – właśnie dlatego mogą uruchamiać „instrukcje” różnych typów komórek.' }
      - { text: 'Umiejętność przeprowadzania fotosyntezy.', feedback: 'Fotosynteza zachodzi w komórkach roślinnych i niektórych bakterii, nie w komórkach macierzystych człowieka.' }
    explanation: 'Komórki macierzyste odnawiają swoją pulę przez podziały i potrafią przekształcać się w wyspecjalizowane komórki potrzebne organizmowi.'
  - question: 'Jakie komórki próbuje się odbudować za pomocą komórek macierzystych w leczeniu **choroby Parkinsona**?'
    options:
      - { text: 'Neurony w mózgu wytwarzające dopaminę.', correct: true }
      - { text: 'Komórki trzustki wytwarzające insulinę.', feedback: 'To cel terapii w cukrzycy typu 1, nie w chorobie Parkinsona.' }
      - { text: 'Krwinki czerwone transportujące tlen.', feedback: 'Krwinki czerwone powstają ze szpiku kostnego i ich niedobór oznacza anemię, a nie chorobę Parkinsona.' }
    explanation: 'W chorobie Parkinsona obumierają neurony produkujące dopaminę, co prowadzi do zaburzeń ruchu.'
  - question: 'Dlaczego serce po rozległym zawale często pracuje słabiej niż wcześniej?'
    options:
      - { text: 'Ponieważ obumarły fragment mięśnia sercowego zostaje zastąpiony niekurczliwą blizną, a dojrzałe komórki serca niemal nie odrastają.', correct: true }
      - { text: 'Ponieważ w sercu po zawale powstaje zbyt wiele nowych komórek macierzystych.', feedback: 'Właśnie odwrotnie – serce ma bardzo ograniczoną zdolność samodzielnej regeneracji mięśnia.' }
      - { text: 'Ponieważ blizna produkuje nadmiar insuliny.', feedback: 'Insulinę wytwarza trzustka, a nie mięsień sercowy.' }
    explanation: 'Tkanka bliznowata łata uszkodzenie, ale nie potrafi się kurczyć – dlatego medycyna regeneracyjna bada sposoby zastąpienia jej żywymi komórkami mięśnia sercowego.'
  - question: 'Które z poniższych zastosowań komórek macierzystych jest już **rutynowo stosowane w szpitalach** od dziesięcioleci?'
    options:
      - { text: 'Przeszczepianie krwiotwórczych komórek macierzystych szpiku w leczeniu białaczek.', correct: true }
      - { text: 'Powszechne odrastanie przerwanych rdzeni kręgowych po jednym zastrzyku.', feedback: 'Terapie w urazach rdzenia kręgowego są dopiero na etapie badań klinicznych.' }
      - { text: 'Rutynowe zastępowanie całego serca w każdym przypadku zawału.', feedback: 'Naprawa mięśnia sercowego komórkami macierzystymi jest nadal przedmiotem badań klinicznych.' }
    explanation: 'Przeszczepy komórek krwiotwórczych ze szpiku lub krwi pępowinowej to sprawdzona, ratująca życie metoda stosowana na co dzień w hematologii.'
  - question: 'Jaką ważną zaletę mają indukowane pluripotencjalne komórki macierzyste (iPSC) otrzymane ze skóry samego pacjenta?'
    options:
      - { text: 'Mają ten sam zapis DNA co pacjent (mniejsze ryzyko odrzucenia) i ich pozyskanie nie wymaga użycia zarodków.', correct: true }
      - { text: 'Nie potrzebują żadnych badań bezpieczeństwa przed podaniem człowiekowi.', feedback: 'Każda terapia komórkowa – również z iPSC – wymaga rygorystycznych badań bezpieczeństwa, m.in. aby uniknąć niekontrolowanych podziałów.' }
      - { text: 'Działają wyłącznie u roślin, a nie u ssaków.', feedback: 'Komórki iPSC opracowano właśnie dla komórek ssaków, w tym człowieka.' }
    explanation: 'Technologia iPSC omija główne kontrowersje etyczne i pozwala tworzyć komórki zgodne genetycznie z biorcą.'
```

## Podsumowanie

- **Komórki macierzyste** to niewyspecjalizowane komórki zdolne do wielokrotnych podziałów i przekształcania się (różnicowania) w wyspecjalizowane komórki różnych tkanek.
- Dzięki przeprogramowaniu zwykłych komórek pacjenta (technologia **iPSC**) naukowcy potrafią uzyskiwać w laboratorium bardzo wszechstronne komórki macierzyste zgodne genetycznie z pacjentem.
- Medycyna regeneracyjna prowadzi intensywne badania nad zastosowaniem komórek macierzystych w czterech trudnych obszarach: **chorobie Parkinsona** (neurony z dopaminą), **urazach rdzenia kręgowego** (wspieranie regeneracji połączeń nerwowych), **cukrzycy typu 1** (komórki trzustki z insuliną) oraz **chorobach serca** (naprawa mięśnia po zawale).
- W codziennej praktyce lekarskiej od lat działają już m.in. przeszczepy krwiotwórczych komórek macierzystych szpiku (w leczeniu białaczek) oraz hodowle naskórka i nabłonka rogówki; pozostałe terapie znajdują się na etapie **badań klinicznych**.
- Krytyczne podejście do niezweryfikowanych reklam „cudownych terapii” chroni zdrowie i życie pacjentów.
