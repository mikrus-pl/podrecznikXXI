---
title: 'Wirusy: budowa, cykle infekcyjne, retrowirusy i profilaktyka'
requirements: ["XII.1", "XII.2", "XII.3", "XII.4", "XII.5", "XII.6", "XII.7"]
minutes: 50
status: recenzja
goals:
  - 'wyjaśnisz, dlaczego wirusy są bezkomórkowymi formami infekcyjnymi i dlaczego nie działają na nie antybiotyki,'
  - 'scharakteryzujesz różnorodność morfologiczną i genetyczną wirusów oraz związek ich budowy ze sposobem zakażania komórek,'
  - 'porównasz cykl lityczny i lizogeniczny oraz wyjaśnisz mechanizm odwrotnej transkrypcji u retrowirusów,'
  - 'omówisz drogi zakażenia, zasady profilaktyki głównych chorób wirusowych człowieka oraz rolę wirusów w przyrodzie i biotechnologii.'
keywords: [wirus, wirion, kapsyd, bakteriofag, cykl lityczny, cykl lizogeniczny, profag, retrowirus, odwrotna transkrypcja, HIV, HPV, WZW, profilaktyka]
---

## Dlaczego antybiotyk nie leczy grypy ani przeziębienia?

Podczas jesiennej infekcji pacjent ma gorączkę, kaszel i bóle mięśni. Lekarz rozpoznaje grypę, ale nie przepisuje antybiotyku, zalecając odpoczynek, leczenie objawowe lub specjalistyczny lek przeciwwirusowy.

Taka decyzja wynika bezpośrednio z odmiennej natury wirusów, które nie są żywymi komórkami i nie mają celów atakowanych przez antybiotyki. Poznanie budowy i cykli namnażania wirusów wyjaśni Ci, jak działają szczepionki, jak chronić się przed groźnymi zakażeniami oraz dlaczego wirusy wykorzystuje się w nowoczesnej terapii genowej i w lekcji o zmienności bakterii.

```recap
title: Zanim zaczniesz – przypomnij sobie kwasy nukleinowe i budowę komórki
prompt: Otwórz wybraną kartę, aby odświeżyć wiadomości potrzebne do zrozumienia wirusów.
tabs:
  - label: Różnice między DNA i RNA
    text: 'DNA to zwykle dwuniciowa helisa z deoksyrybozą i tyminą, natomiast RNA jest najczęściej jednoniciowe i zawiera rybozę oraz uracyl. Wirusy wykorzystują jako materiał genetyczny jeden z tych kwasów.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/weglowodany-lipidy-bialka-i-kwasy-nukleinowe
    linkLabel: 'Wróć do lekcji o kwasach nukleinowych'
  - label: Struktury komórki bakteryjnej
    text: 'Żywa komórka bakterii posiada sztywną ścianę komórkową, błonę oraz własne rybosomy 70S. To właśnie te struktury są celami działania antybiotyków.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organella-komorkowe-endosymbioza-i-porownanie-komorek
    linkLabel: 'Wróć do lekcji o porównaniu komórek'
  - label: Podstawy wiedzy o wirusach
    text: 'Wirus poza komórką gospodarza jest nieaktywną cząstką zbudowaną z kwasu nukleinowego i białkowej osłony. Nie odżywia się i nie dzieli samodzielnie.'
    link: /lekcja/pp2025-sp-5-biologia/wirusy
    linkLabel: 'Wróć do podstaw o wirusach'
```

## Budowa i różnorodność morfologiczna oraz genetyczna wirusów

Pojedynczą, kompletną cząstkę wirusa znajdującą się poza komórką gospodarza nazywamy **wirionem**. Wirion nie jest komórką – nie ma rybosomów, własnego metabolizmu ani zdolności do produkcji ATP, dlatego wirusy są **obligatoryjnymi (bezwzględnymi) pasożytami wewnątrzkomórkowymi**.

Każdy wirion składa się z dwóch podstawowych elementów:

- **Genomu wirusowego** – cząsteczki kwasu nukleinowego (**DNA albo RNA**, nigdy obu naraz), która może być jednoniciowa lub dwuniciowa, liniowa lub kolista.
- **Kapsydu** – białkowej osłony z powtarzalnych podjednostek zwanych **kapsomerami**, chroniącej kwas nukleinowy. Kapsyd nie jest ani błoną lipidową, ani ścianą komórkową z mureiny czy celulozy, dlatego antybiotyki go nie niszczą.

Wiele wirusów zwierzęcych (np. wirus grypy, HIV, koronawirusy) posiada ponadto zewnętrzną **osłonkę lipidowo-białkową**, pobraną z błony komórkowej poprzedniego gospodarza i naszpikowaną wirusowymi **glikoproteinami**.

Ze względu na kształt kapsydu wyróżniamy cztery główne typy morfologiczne wirusów:

- **Spiralne (helikalne):** kapsomery układają się śrubowo wokół kwasu nukleinowego, tworząc pałeczkę lub nitkę (np. wirus mozaiki tytoniu TMV, wirus eboli).
- **Bryłowe (dwudziestościenne):** kapsyd tworzy symetryczną bryłę zbliżoną do dwudziestościanu foremnego (np. adenowirusy, HPV).
- **Kuliste (zwykle osłonkowe):** kapsyd otacza błoniasta osłonka z wystającymi glikoproteinami (np. wirus grypy, HIV, wirus ospy).
- **Bryłowo-spiralne (złożone):** łączą bryłową główkę ze spiralnym ogonkiem i włóknami (np. **bakteriofagi** atakujące bakterie).

```scene
model: biologia/bakteria-a-wirus
title: Bakteria a wirus – budowa, skala i działanie antybiotyku
caption: 'Porównanie komórki bakterii (po lewej) z bezkomórkowym wirusem (po prawej). Sprawdź w krokach prawdziwą różnicę rozmiarów, działanie antybiotyku oraz uzależnienie wirusa od rybosomów komórki gospodarza.'
height: 480
start: steps
params: { widok: budowa, antybiotyk: false, gospodarz: false, skala: false }
steps:
  - title: Komórka kontra bezkomórkowa cząstka
    text: 'Bakteria posiada ścianę komórkową, błonę, cytozol, rybosomy i kolisty nukleoid. Wirion ma wyłącznie **genom** (DNA lub RNA) zamknięty w białkowym **kapsydzie**.'
    state: { widok: budowa, antybiotyk: false, gospodarz: false, skala: false }
    focus: kapsyd
  - title: Prawdziwa skala rozmiarów
    text: 'Większość wirusów ma średnicę od 20 do 300 nanometrów – są od kilkunastu do stu razy mniejsze od typowej bakterii. Dlatego nie zobaczysz ich pod zwykłym mikroskopem świetlnym.'
    state: { widok: budowa, antybiotyk: false, gospodarz: false, skala: true }
    focus: kapsyd
  - title: Dlaczego antybiotyk nie działa na wirusa?
    text: 'Cząsteczki antybiotyku atakują mureinową ścianę komórkową i bakteryjne rybosomy, zabijając bakterię. Wirus nie posiada tych struktur, więc cząsteczki leku odbijają się bez skutku.'
    state: { widok: budowa, antybiotyk: true, gospodarz: false, skala: false }
    focus: antybiotyk
  - title: Namnażanie wymaga przejęcia komórki gospodarza
    text: 'Bakteria dzieli się samodzielnie. Wirus dopiero po wniknięciu do **komórki gospodarza** przejmuje jej rybosomy, enzymy i ATP, zmuszając ją do produkcji nowych wirionów.'
    state: { widok: namnazanie, antybiotyk: false, gospodarz: true, skala: false }
    focus: gospodarz
parts:
  - id: sciana
    name: Ściana komórkowa bakterii
    text: 'Sztywna osłona z mureiny – częsty cel antybiotyków takich jak penicylina.'
  - id: blona
    name: Błona komórkowa bakterii
    text: 'Oddziela wnętrze komórki prokariotycznej od otoczenia i uczestniczy w metabolizmie.'
  - id: rybosomy
    name: Rybosomy bakterii
    text: 'Maszyny syntetyzujące białka (70S) – cel wielu antybiotyków; wirusy ich nie posiadają.'
  - id: nukleoid
    name: Nukleoid
    text: 'Kolista cząsteczka bakteryjnego DNA położona bezpośrednio w cytoplazmie.'
  - id: kapsyd
    name: Kapsyd wirusa
    text: 'Białkowa otoczka z kapsomerów chroniąca materiał genetyczny wirusa.'
  - id: genom
    name: Genom wirusa
    text: 'DNA lub RNA niosące instrukcję budowy białek wirusowych.'
  - id: antybiotyk
    name: Cząsteczki antybiotyku
    text: 'Niszczą komórki bakteryjne, lecz nie mają punktu uchwytu na wirionach.'
  - id: gospodarz
    name: Komórka gospodarza
    text: 'Żywa komórka, której maszynerię metaboliczną wirus przejmuje do namnażania.'
controls:
  - id: widok
    label: Tryb
    type: choice
    value: budowa
    options:
      - { value: budowa, label: 'Budowa i lek' }
      - { value: namnazanie, label: 'Namnażanie' }
  - { id: antybiotyk, label: Dodaj antybiotyk, type: toggle, value: false }
  - { id: gospodarz, label: Komórka gospodarza, type: toggle, value: false }
  - { id: skala, label: Prawdziwa skala, type: toggle, value: false }
```

```scene
model: biologia/oslonka-wirusa
title: Czy wirus bez osłonki ma odsłonięty genom?
experiment: Zdejmij zewnętrzną warstwę. Co wspólnego ma wirus osłonkowy z bezosłonkowym?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Warstwy
    value: 0
    options:
      - label: Genom
        value: 0
      - label: Kapsyd
        value: 1
      - label: Osłonka
        value: 2
steps:
  - title: Informacja
    text: Złota linia oznacza kwas nukleinowy. Dla przejrzystości pokazujemy na razie tylko wnętrze cząstki. Czego brakuje, żeby materiał genetyczny był osłonięty?
    state:
      wartosc: 0
  - title: Białkowa ochrona
    text: Fioletowe elementy to białka kapsydu. U wirusa bezosłonkowego właśnie kapsyd stanowi najbardziej zewnętrzną warstwę. Przypatrz się, gdzie kończą się fioletowe elementy.
    state:
      wartosc: 1
  - title: Jeszcze jedna granica
    text: Porównaj zewnętrzne granice. Po prawej wokół kapsydu widać dodatkową osłonkę lipidową z białkami. Sama nazwa „bezosłonkowy” nie oznacza braku ochrony genomu.
    state:
      wartosc: 2
```

## Związek budowy wirusa ze sposobem infekowania komórki

Sposób, w jaki wirus wnika do komórki gospodarza, wynika wprost z jego budowy zewnętrznej oraz z obecności lub braku ściany komórkowej u żywiciela.

- **Wirusy zwierzęce** rozpoznają swoiste receptory na błonie komórki gospodarza za pomocą glikoprotein osłonki albo białek kapsydu. To decyduje o **swoistości gatunkowej i tkankowej** (np. wirus HIV wiąże się z receptorem CD4 na limfocytach Th). Wirusy osłonkowe często zlewają swoją osłonkę z błoną komórki (fuzja), a wirusy bezosłonkowe wnikają na drodze endocytozy.
- **Bakteriofagi** napotykają twardą ścianę komórkową bakterii. Dlatego ich włókna ogonka przyczepiają się do powierzchni bakterii, kurczliwa pochwa ogonka przebija ścianę i błonę, a do wnętrza komórki zostaje wstrzyknięty **wyłącznie kwas nukleinowy** – pusty kapsyd pozostaje na zewnątrz.
- **Wirusy roślinne** (jak TMV) nie potrafią przebić grubej celulozowej ściany komórkowej. Wnikają przez mikroskopijne uszkodzenia mechaniczne (np. podczas żerowania mszyc), a potem przemieszczają się między komórkami rośliny przez **plazmodesmy**.

## Cykl lityczny i cykl lizogeniczny

Po wniknięciu do komórki wirus może zrealizować jedną z dwóch strategii namnażania, które najłatwiej porównać u bakteriofagów. **Cykl lityczny** prowadzi do szybkiej produkcji nowych wirionów i natychmiastowego zniszczenia (lizy) komórki gospodarza.

**Cykl lizogeniczny** nie zabija od razu zakażonej komórki. DNA wirusa wbudowuje się w chromosom gospodarza jako uśpiony **profag** i kopiuje się biernie przy kolejnych podziałach komórki, dopóki bodziec stresowy nie uruchomi cyklu litycznego.

| etap / cecha | cykl lityczny (wirus zjadliwy) | cykl lizogeniczny (wirus łagodny) |
|---|---|---|
| **adsorpcja i penetracja** | wirus rozpoznaje receptor i wprowadza swój genom do komórki | przebiega identycznie jak w cyklu litycznym |
| **los genomu wirusa** | genom wirusa przejmuje kontrolę i blokuje DNA gospodarza | DNA wirusa **wbudowuje się w genom gospodarza** jako **profag** (u zwierząt: prowirus) |
| **replikacja i biosynteza** | komórka natychmiast produkuje kopie genomu i białka wirusa | profag jest biernie kopiowany wraz z DNA gospodarza podczas kolejnych podziałów komórki |
| **składanie i uwolnienie** | składanie nowych wirionów i **liza** (rozerwanie) komórki gospodarza | brak natychmiastowej lizy; pod wpływem bodźca (np. promieniowania UV) profag wycina się i przechodzi w **cykl lityczny** |

## Retrowirusy i mechanizm odwrotnej transkrypcji

Szczególną grupę wirusów RNA stanowią **retrowirusy**, do których należy ludzki wirus niedoboru odporności (**HIV**). Standardowa transkrypcja w komórce przepisuje informację z DNA na RNA ($\text{DNA} \to \text{RNA}$).

Retrowirusy przeprowadzają proces odwrotny – **odwrotną transkrypcję**, czyli syntezę DNA na matrycy własnego RNA za pomocą enzymu **odwrotnej transkryptazy**. Nie jest to więc zwykłe odczytywanie genu przez komórkę, lecz cofnięcie kierunku przepływu informacji po to, aby wirus mógł wbudować się w ludzki chromosom jako **prowirus**.

```derivation
title: 'Przepływ informacji genetycznej w cyklu retrowirusa (HIV)'
intro: 'Śledzimy kolejne etapy przekształcania wirusowego genomu od chwili fuzji osłonki HIV z błoną limfocytu Th.'
task: '\text{ssRNA}_{\text{wirusa}} \longrightarrow \text{dsDNA (prowirus)} \longrightarrow \text{nowe wiriony HIV}'
idea: 'Kluczowy etap to odwrotna transkrypcja (synteza DNA na matrycy RNA), która pozwala wirusowi trwale wbudować się w ludzki chromosom.'
steps:
  - label: 'Etap 1 – Wniknięcie i uwolnienie genomu'
    eq: '\text{wirion HIV (2 kopie ssRNA + odwrotna transkryptaza + integraza)}'
    op: 'Odwrotna transkrypcja (polimeraza DNA zależna od RNA)'
    why: 'Odwrotna transkryptaza przepisuje wirusowy RNA na komplementarną nić DNA (cDNA), trawi wyjściowy RNA i dobudowuje drugą nić DNA.'
  - label: 'Etap 2 – Powstanie dwuniciowego DNA wirusa'
    eq: '\text{ssRNA} \xrightarrow{\text{odwrotna transkryptaza}} \text{hybryda RNA–DNA} \longrightarrow \text{dsDNA}'
    op: 'Integracja z genomem gospodarza (enzym integraza)'
    why: 'Wirusowy dsDNA wnika do jądra limfocytu i wbudowuje się w chromosom gospodarza jako prowirus.'
  - label: 'Etap 3 – Prowirus w genomie komórki'
    eq: '\text{DNA limfocytu} + \text{prowirus HIV}'
    op: 'Transkrypcja i translacja z udziałem maszynerii gospodarza'
    why: 'Komórkowa polimeraza RNA odczytuje prowirusa, wytwarzając zarówno wirusowe mRNA (do syntezy białek), jak i nowe nici genomowego ssRNA.'
  - label: 'Etap 4 – Składanie i pączkowanie wirionów'
    eq: '\text{nowe wiriony HIV opuszczają limfocyt (pobierając osłonkę z błony)}'
    note: 'Odwrotna transkryptaza nie ma sprawnej korekty błędów, co powoduje niezwykle szybkie mutowanie HIV i utrudnia opracowanie szczepionki.'
final: '\text{ssRNA} \xrightarrow{\text{odwr. transkrypcja}} \text{dsDNA (prowirus)} \xrightarrow{\text{transkrypcja}} \text{ssRNA + białka wirusa}'
result: 'Odwrotna transkrypcja umożliwia retrowirusom ukrycie się w DNA gospodarza na wiele lat oraz skuteczne namnażanie z użyciem enzymów komórki.'
```

## Choroby wirusowe człowieka – drogi zakażenia i profilaktyka

Skuteczna profilaktyka każdej choroby wirusowej zależy bezpośrednio od drogi przenoszenia wirusa oraz dostępności szczepień ochronnych.

| choroba wirusowa | główna droga zakażenia | najważniejsze zasady profilaktyki |
|---|---|---|
| **grypa, odra, ospa wietrzna, różyczka, świnka** | droga kropelkowa i powietrzna (kaszel, kichanie, kontakt z wydzieliną dróg oddechowych) | szczepienia ochronne (w tym obowiązkowe MMR przeciw odrze, śwince i różyczce oraz coroczne przeciw grypie), higiena rąk, izolacja chorych |
| **WZW typu A** (wirusowe zapalenie wątroby A) | droga pokarmowa – skażona woda, niemyte owoce i warzywa, brudne ręce | dokładne mycie rąk i żywności, picie bezpiecznej wody, szczepienie ochronne |
| **WZW typu B** i **WZW typu C** | droga krwiopochodna (niesterylne narzędzia medyczne, tatuaże, igły), kontakty płciowe, z matki na dziecko | sterylny sprzęt medyczny i kosmetyczny, bezpieczne kontakty seksualne, badania diagnostyczne; **przeciw WZW B istnieje skuteczna szczepionka** (przeciw WZW C szczepionki brak) |
| **AIDS (wirus HIV)** | krew (niesterylne igły, zakażona krew), kontakty seksualne bez zabezpieczenia, zakażenie wertykalne (ciąża, poród, karmienie) | stosowanie prezerwatyw, unikanie wspólnych igieł, sterylny sprzęt, testowanie w kierunku HIV; terapia antyretrowirusowa hamuje namnażanie wirusa (brak szczepionki) |
| **zakażenia HPV** (brodawczak ludzki – m.in. rak szyjki macicy) | kontakty seksualne i bezpośredni kontakt ze skórą lub błonami śluzowymi | **szczepienie przeciw HPV**, regularne badania cytologiczne i testy HPV, bezpieczne kontakty seksualne |
| **wścieklizna** | ślina zakażonego zwierzęcia wprowadzona do rany (pogryzienie, zadrapanie) | szczepienie psów, kotów i lisów (szczepionki doustne), unikanie kontaktu z dzikimi zwierzętami, **natychmiastowe szczepienie poekspozycyjne** po pogryzieniu |

## Znaczenie wirusów w przyrodzie i dla człowieka

Choć wirusy kojarzą się głównie z chorobami ludzi, zwierząt hodowlanych i roślin uprawnych, odgrywają istotną rolę w ekosystemach oraz w nowoczesnej nauce:

- **Regulacja liczebności populacji:** bakteriofagi w oceanach niszczą codziennie ogromną część biomasy bakterii, uwalniając związki węgla i azotu do obiegu materii.
- **Ewolucja i transfer genów:** wirusy przenoszą fragmenty DNA między bakteriami (**transdukcja**), zwiększając ich zmienność genetyczną.
- **Biotechnologia i medycyna:** zmodyfikowane, nieszkodliwe wirusy służą jako **wektory** wprowadzające prawidłowe geny w **terapii genowej** oraz w nowoczesnych szczepionkach wektorowych. Z kolei **terapia fagowa** wykorzystuje bakteriofagi do zwalczania zakażeń wywołanych przez bakterie oporne na antybiotyki.

```reveal
title: 'Zadanie problemowe: dlaczego zakażenie WZW B i HIV przenosi się podobnymi drogami, ale profilaktyka się różni?'
prompt: 'Pacjentka rozważa wykonanie tatuażu w przypadkowym studiu bez pewności co do sterylności igieł. Wskaż dwie choroby wirusowe, którymi można się zarazić tą drogą, oraz porównaj możliwości swoistej profilaktyki (szczepień) dla obu tych chorób.'
hint: 'Pomyśl o wirusach przenoszonych drogą krwiopochodną (WZW B, WZW C, HIV) i sprawdź, przeciw którym istnieją szczepionki.'
answer: 'Przez niesterylne igły można zakazić się m.in. **WZW typu B**, **WZW typu C** oraz **HIV**. Podstawową wspólną profilaktyką jest korzystanie wyłącznie z jednorazowego lub prawidłowo sterylizowanego sprzętu. Różnica dotyczy profilaktyki swoistej: przeciw **WZW typu B** istnieje skuteczne i obowiązkowe szczepienie ochronne, natomiast przeciw **HIV** (a także WZW typu C) dotychczas nie opracowano skutecznej szczepionki.'
```

## Sprawdź się

```quiz
title: Wirusy, retrowirusy i profilaktyka
questions:
  - question: 'Dlaczego wirusów nie zalicza się do organizmów komórkowych?'
    options:
      - text: 'Nie mają budowy komórkowej, własnych rybosomów ani samodzielnego metabolizmu i nie potrafią namnażać się poza komórką gospodarza.'
        correct: true
      - text: 'Nie zawierają żadnego kwasu nukleinowego ani białek.'
        feedback: 'Każdy wirion składa się właśnie z kwasu nukleinowego (DNA lub RNA) oraz białkowego kapsydu.'
      - text: 'Potrafią oddychać tlenowo tylko w temperaturze powyżej 40 °C.'
        feedback: 'Wirusy w ogóle nie przeprowadzają oddychania komórkowego ani żadnej innej przemiany materii.'
    explanation: 'Wirusy są bezkomórkowymi formami infekcyjnymi i bezwzględnymi pasożytami wewnątrzkomórkowymi – do powielania wymagają żywej komórki gospodarza.'
  - question: 'Która cecha odróżnia cykl lizogeniczny od cyklu litycznego bakteriofaga?'
    options:
      - text: 'W cyklu lizogenicznym DNA wirusa integruje się z genomem bakterii jako profag i jest powielany podczas podziałów komórki bez jej natychmiastowej lizy.'
        correct: true
      - text: 'W cyklu lizogenicznym komórka gospodarza ulega natychmiastowemu rozpadowi zaraz po wniknięciu wirusa.'
        feedback: 'Natychmiastowe namnożenie wirionów i rozpad (liza) komórki to cechy cyklu litycznego.'
      - text: 'Cykl lizogeniczny zachodzi wyłącznie bez udziału kwasu nukleinowego wirusa.'
        feedback: 'To właśnie kwas nukleinowy (DNA) faga wbudowuje się w chromosom bakteryjny jako profag.'
    explanation: 'Integracja genomu wirusa jako profaga pozwala mu namnażać się biernie wraz z potomstwem bakterii aż do momentu indukcji cyklu litycznego.'
  - question: 'Jaką rolę pełni odwrotna transkryptaza w cyklu infekcyjnym wirusa HIV?'
    options:
      - text: 'Katalizuje syntezę DNA na matrycy wirusowego RNA, umożliwiając późniejsze wbudowanie prowirusa do genomu gospodarza.'
        correct: true
      - text: 'Rozkłada ścianę komórkową limfocytów człowieka podczas wnikania wirusa.'
        feedback: 'Limfocyty to komórki zwierzęce i nie posiadają ściany komórkowej; HIV wnika przez fuzję osłonki z błoną.'
      - text: 'Syntetyzuje białka kapsydu bezpośrednio z glukozy w cytoplazmie gospodarza.'
        feedback: 'Białka kapsydu powstają na rybosomach komórki gospodarza w procesie translacji, a nie w wyniku działania odwrotnej transkryptazy.'
    explanation: 'Odwrotna transkryptaza jest polimerazą DNA zależną od RNA, która przepisuje genomowy RNA retrowirusa na dwuniciowy DNA.'
  - question: 'Która para chorób wirusowych przenosi się przede wszystkim drogą pokarmową (WZW A) oraz drogą płciową (HPV), i przeciw obu można się zaszczepić?'
    options:
      - text: 'WZW typu A oraz zakażenie wirusem HPV'
        correct: true
      - text: 'AIDS (HIV) oraz WZW typu C'
        feedback: 'Obie te choroby przenoszą się drogą krwiopochodną i płciową, a ponadto przeciw żadnej z nich nie ma jeszcze szczepionki.'
      - text: 'grypa oraz wścieklizna'
        feedback: 'Grypa przenosi się drogą kropelkową, a wścieklizna przez ślinę chorego zwierzęcia przy pogryzieniu.'
    explanation: 'WZW typu A to choroba brudnych rąk (droga pokarmowa), HPV przenosi się głównie drogą płciową i kontaktową, a przeciw obu chorobom dostępne są skuteczne szczepienia.'
```

## Podsumowanie

- **Wirusy** to bezkomórkowe formy infekcyjne złożone z kwasu nukleinowego (**DNA albo RNA**) oraz białkowego **kapsydu** (niekiedy z dodatkową osłonką lipidowo-białkową); antybiotyki na nie nie działają.
- Budowa wirusa warunkuje sposób wnikania do komórki: wirusy zwierzęce łączą się z receptorami błony (fuzja lub endocytoza), bakteriofagi wstrzykują DNA przez ścianę bakterii, a wirusy roślinne wnikają przez uszkodzenia ściany.
- W **cyklu litycznym** komórka gospodarza produkuje wiriony i ulega lizie; w **cyklu lizogenicznym** DNA wirusa wbudowuje się w genom gospodarza jako **profag** i powiela się wraz z nim.
- **Retrowirusy** (np. HIV) dzięki **odwrotnej transkryptazie** przepisują swój RNA na DNA, który integruje się z genomem gospodarza jako **prowirus**.
- Profilaktyka chorób wirusowych (grypa, odra, ospa, różyczka, świnka, WZW A/B/C, AIDS, HPV, wścieklizna) opiera się na szczepieniach ochronnych, higienie i przerwaniu właściwej drogi transmisji. W biotechnologii wirusy pełnią rolę wektorów genowych i narzędzi terapii fagowej.
