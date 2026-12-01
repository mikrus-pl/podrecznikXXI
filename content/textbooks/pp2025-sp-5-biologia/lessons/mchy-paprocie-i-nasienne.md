---
title: "Od mchów i paproci do roślin nasiennych"
requirements: ["II.4.1.a", "II.4.2.a", "II.4.2.c", "II.4.3.a", "II.4.4.g"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz mchy i paprocie na podstawie ich cech budowy oraz wyjaśnisz ich rolę w środowisku i ochronie klimatu,'
  - 'porównasz budowę roślin nagonasiennych i okrytonasiennych,'
  - 'wyjaśnisz, dlaczego pojawienie się nasion i owoców było przełomem w życiu roślin na lądzie,'
  - 'przedstawisz znaczenie roślin nasiennych dla klimatu, obiegu wody i ochrony gleby.'
keywords: [mchy, chwytniki, torfowisko, paprocie, kłącze, zarodnie, zarodniki, rośliny nagonasienne, szyszka, rośliny okrytonasienne, kwiat, owoc, erozja gleby]
---

## Cztery piętra jednego lasu

Wyjdź w myślach na spacer do polskiego lasu po letnim deszczu. Pod stopami ugina się miękki, wilgotny, soczyście zielony dywan – to **mchy**. Obok z cienia drzew wyrastają wysokie do kolan, pierzaste pióropusze – to **paprocie**. Z ziemi podnosisz twardą, brązową szyszkę, która spadła ze strzelistej sosny – to **roślina nagonasienna**. A na skraju polany zrywasz słodką malinę albo przyglądasz się liściom dębu i żołędziom – to **rośliny okrytonasienne**.

Wszystkie cztery są roślinami, wszystkie przeprowadzają fotosyntezę, a jednak różnią się budową równie mocno jak rower, kajak i pociąg. Dlaczego mchy pozostają przy samej ziemi, podczas gdy sosny i dęby sięgają ponad 30 metrów w niebo? I jak te cztery grupy roślin wspólnie chronią nasz klimat?

```scene
model: biologia/rosliny-ladowe
title: 'Mech i paproć z bliska'
caption: 'Rośliny narysowano w jednej ramce, ale nie w skali – prawdziwy rozmiar jest podpisany. Przyciski u góry sceny zmieniają roślinę; sosnę i jabłoń poznasz dokładniej w dalszej części lekcji.'
height: 460
start: steps
params: { widok: grupy, grupa: mech, pokaz: budowa, koniec: false }
controls:
  - id: pokaz
    label: Pokaż
    type: choice
    value: budowa
    options:
      - { value: budowa, label: budowę }
      - { value: woda, label: drogę wody }
      - { value: rozmnazanie, label: rozmnażanie }
steps:
  - title: Mech z bliska
    text: 'Pęd mchu ma łodyżkę z drobnymi **listkami**. Pod ziemią nie ma korzeni – tylko nitkowate **chwytniki**, które trzymają roślinę przy podłożu.'
    state: { grupa: mech, pokaz: budowa, koniec: false }
  - title: Woda całą powierzchnią
    text: 'Mech nie ma „rur” do pompowania wody w górę. Chłonie ją **całą powierzchnią ciała** – dlatego nie urośnie wysoko.'
    state: { grupa: mech, pokaz: woda, koniec: false }
  - title: Zarodniki zamiast nasion
    text: 'Na szczycie trzonka siedzi **zarodnia**. Kliknij „Wysyp zarodniki”. Niebieskie krople przypominają: żeby powstała nowa zarodnia, do zapłodnienia potrzebna jest **kropla wody**.'
    state: { grupa: mech, pokaz: rozmnazanie, koniec: false }
  - title: Paproć – korzenie i kłącze
    text: 'Paproć ma już prawdziwe **korzenie** i podziemną łodygę – **kłącze**. Nad ziemię wyrastają duże, pierzaste liście; młody liść jest zwinięty jak pastorał.'
    state: { grupa: paproc, pokaz: budowa, koniec: false }
  - title: Woda płynie w górę
    text: 'Paproć ma **tkanki przewodzące**: woda pobrana przez korzenie płynie nimi aż do końców liści. Dzięki temu paproć może być dużo wyższa od mchu.'
    state: { grupa: paproc, pokaz: woda, koniec: false }
  - title: Zarodnie pod liśćmi
    text: 'Odwróć liść: brązowe kropki od spodu to skupienia **zarodni**. Kliknij „Wysyp zarodniki”. Paproć, tak jak mech, nie ma kwiatów ani nasion, a do zapłodnienia wciąż potrzebuje wody.'
    state: { grupa: paproc, pokaz: rozmnazanie, koniec: false }
parts:
  - id: ped
    name: Część nadziemna
    text: 'U mchu – łodyżka z drobnymi listkami. U paproci – duże, pierzaste liście. U sosny i jabłoni – pień i korona.'
  - id: podziemne
    name: Część podziemna
    text: 'Mech ma tylko chwytniki. Paproć – korzenie i kłącze. Rośliny nasienne – korzenie.'
  - id: rozsiewanie
    name: Miejsce powstawania zarodników albo nasion
    text: 'Zarodnia mchu, zarodnie pod liściem paproci, szyszka sosny, kwiat i owoc jabłoni.'
  - id: cechy
    name: Cztery cechy do porównania
    text: 'Te same pytania dla każdej rośliny: co ma pod ziemią, jak pobiera wodę, czym się rozmnaża i czy do zapłodnienia potrzebuje wody.'
```

## Mchy – żywe gąbki lasu i strażnicy węgla

Jeśli przyjrzysz się kępce mchu (na przykład **płonnika pospolitego** albo **torfowca**) z bardzo bliska, zobaczysz, że przypomina ona miniaturowy las złożony z setek drobnych pędów wysokich zwykle na kilka centymetrów.

Dlaczego mech nigdy nie urośnie tak wysoko jak drzewo?

- **Brak prawdziwych korzeni.** Zamiast nich mech ma delikatne, nitkowate **chwytniki**, które służą niemal wyłącznie do przyczepiania się do podłoża (gleby, kory drzewa, wilgotnej skały).
- **Brak dobrze rozwiniętych naczyń przewodzących wodę.** Roślina nie ma „rur”, którymi mogłaby pompować wodę na kilkanaście metrów w górę. Dlatego **chłonie wodę całą powierzchnią ciała** – przez drobniutkie listki i cienką łodyżkę.
- **Rozmnażanie przez zarodniki.** Mchy nie mają kwiatów ani nasion. Na szczycie łodyżki wyrasta czasem cienki trzonek zakończony pudełkowatą **zarodnią**, z której wysypują się mikroskopijne **zarodniki**. Aby powstała nowa zarodnia, do zapłodnienia potrzebna jest kropla wody (dlatego mchy najchętniej rosną w wilgotnych, cienistych miejscach).

Choć są maleńkie, mchy wykonują w przyrodzie pracę o gigantycznym znaczeniu dla ludzi i klimatu:

1. **Działają jak naturalna gąbka.** Drobne listki mchu torfowca mają specjalne puste komórki chłonące wodę – potrafi on wchłonąć nawet **20 razy więcej wody, niż sam waży**! Podczas ulewy mchy zatrzymują nadmiar deszczówki, zmniejszając ryzyko powodzi, a w czasie suszy powoli oddają wilgoć do lasu.
2. **Tworzą torfowiska – największe lądowe magazyny węgla.** Na podmokłych bagnach obumarłe mchy toną w wodzie pozbawionej tlenu. Nie rozkładają się tam całkowicie, lecz przez tysiące lat gromadzą się jako **torf**. Węgiel pobrany niegdyś z atmosferycznego $\text{CO}_2$ zostaje w nim uwięziony na wieki!
3. **Dają początek glebie.** Mchy potrafią zasiedlać nagie skały i ubogie podłoże; ich obumierające szczątki tworzą pierwszą cienką warstwę próchnicy, na której mogą wyrosnąć inne rośliny.

```callout
kind: ciekawostka
title: 'Torfowiska kontra lasy – zaskakujący rekord klimatyczny'
text: 'Torfowiska zajmują zaledwie około 3% powierzchni lądów na Ziemi, ale magazynują w swoim torfie **dwa razy więcej węgla niż wszystkie lasy świata razem wzięte**! Gdy ludzie osuszają bagna i torfowiska, dostęp tlenu uruchamia gwałtowny rozkład torfu i uwalnia do atmosfery ogromne ilości dwutlenku węgla.'
```

## Paprocie – pierzaste olbrzymy z przeszłości

Spójrz na **narecznicę samczą** albo **orlicę pospolitą**. W odróżnieniu od mchów paprocie mogą dorastać nawet do metra wysokości (a w tropikach istnieją paprocie drzewiaste!). Co im na to pozwoliło?

- **Prawdziwe korzenie i tkanki przewodzące.** Paprocie potrafią już sprawnie pobierać wodę z gleby i transportować ją w górę do dużych liści.
- **Podziemne kłącze.** Łodyga większości naszych paproci nie stoi pionowo w powietrzu, lecz rośnie pod ziemią jako grube **kłącze**. Magazynuje ono substancje zapasowe i pozwala roślinie przetrwać zimę.
- **Duże, pierzaste liście.** Młode liście wiosną są charakterystycznie zwinięte jak ślimak (przypominają pastorał) i powoli się rozwijają.
- **Zarodnie pod liśćmi.** Podobnie jak mchy, paprocie **nie wytwarzają kwiatów ani nasion** – należą do **roślin zarodnikowych**. Pod koniec lata na spodniej stronie liści widać regularne brązowe kropki lub kreski – to skupiska **zarodni**, z których wysypują się zarodniki.

```callout
kind: uwaga
title: 'Czy „kwiat paproci” naprawdę istnieje?'
text: 'Według słowiańskiej legendy w noc świętojańską zakwita w lesie magiczny kwiat paproci. Z biologicznego punktu widzenia szukać go można wiecznie – paprocie to rośliny zarodnikowe i **nigdy nie wytwarzają kwiatów ani nasion**!'
```

**Znaczenie paproci w środowisku i dla klimatu:**
Współcześnie gęste kępy paproci w runie leśnym dają schronienie owadom, płazom i drobnym ssakom, zacieniają glebę oraz chronią ją przed wysychaniem i wymywaniem. Jeszcze bardziej niezwykła jest rola ich przodków: ponad 300 milionów lat temu gigantyczne paprocie, skrzypy i widłaki tworzyły gorące, bagienne lasy. Z ich sprasowanych szczątków powstał **węgiel kamienny**. Spalając dziś węgiel w elektrowniach, uwalniamy z powrotem dwutlenek węgla, który tamte prastare rośliny związały w fotosyntezie przed milionami lat!

## Przełom w historii roślin: powstanie nasienia

Zarodnik mchu czy paproci jest malutką pojedynczą komórką bez zapasu jedzenia, a do zapłodnienia te rośliny wciąż potrzebują wody. Wszystko zmieniło się, gdy w toku ewolucji pojawiły się **rośliny nasienne**.

Czym właściwie jest **nasiono**? Wyobraź je sobie jako doskonale wyposażony plecak przetrwania dla młodej rośliny:

- w środku siedzi żywy **zarodek** (miniaturowa przyszła roślina),
- obok niego znajduje się solidny zapas substancji odżywczych na start,
- całość otacza twarda **łupina nasienna**, chroniąca przed wyschnięciem i mrozem.

Dzięki nasionom i zapylaniu przez wiatr lub zwierzęta rośliny nasienne mogły opanować suche stepy, góry, pustynie i miasta. Dzielimy je na dwie wielkie grupy: **nagonasienne** oraz **okrytonasienne**.

```scene
model: biologia/rosliny-ladowe
title: 'Sosna i jabłoń – gdzie są nasiona?'
caption: 'Schemat, nie w skali. Na jabłoni kwiaty i owoce pokazujemy po kolei: najpierw kwiat, potem – po zapyleniu i zapłodnieniu – owoc.'
height: 460
start: steps
params: { widok: grupy, grupa: sosna, pokaz: budowa, koniec: false }
controls:
  - id: pokaz
    label: Pokaż
    type: choice
    value: budowa
    options:
      - { value: budowa, label: budowę }
      - { value: woda, label: drogę wody }
      - { value: rozmnazanie, label: rozmnażanie }
steps:
  - title: Sosna – igły i szyszki
    text: 'Sosna ma mocne **korzenie**, zdrewniały pień, liście w kształcie **igieł** i **szyszki**.'
    state: { widok: grupy, grupa: sosna, pokaz: budowa, koniec: false }
  - title: Woda wysoko w górę
    text: 'Rośliny nasienne mają sprawne **tkanki przewodzące** – woda z korzeni dociera nimi do samego wierzchołka, nawet ponad 30 metrów nad ziemią.'
    state: { widok: grupy, grupa: sosna, pokaz: woda, koniec: false }
  - title: Nagie nasiona
    text: 'Kliknij „Wysyp nasiona”. Z otwartej szyszki wypadają **nagie nasiona** ze skrzydełkiem – nie okrywa ich żaden owoc. Pyłek sosny roznosi wiatr, więc do zapłodnienia nie trzeba wody.'
    state: { widok: grupy, grupa: sosna, pokaz: rozmnazanie, koniec: false }
  - title: Jabłoń – kwiaty
    text: 'Jabłoń ma szerokie liście i prawdziwe **kwiaty** z barwnymi płatkami, które wabią owady. Kliknij „Kwiat → owoc” i zobacz, co powstaje z kwiatu.'
    state: { widok: grupy, grupa: jablon, pokaz: rozmnazanie, koniec: false }
  - title: Owoc okrywa nasiona
    text: 'Z kwiatu powstał **owoc**. Nasiona siedzą ukryte w jego wnętrzu – stąd nazwa: rośliny **okryto**nasienne.'
    state: { widok: grupy, grupa: jablon, pokaz: rozmnazanie, koniec: true }
  - title: Najważniejsza różnica
    text: 'Dwa rysunki obok siebie: na łusce szyszki sosny nasiona leżą **odkryte**, w jabłku są **zamknięte** w owocu.'
    state: { widok: lupa, okaz: szkic }
parts:
  - id: ped
    name: Część nadziemna
    text: 'Sosna: pień i korona z igłami. Jabłoń: pień i korona z szerokimi liśćmi.'
  - id: podziemne
    name: Korzenie
    text: 'Pobierają wodę z gleby i mocno trzymają roślinę – a przy okazji chronią glebę przed erozją.'
  - id: rozsiewanie
    name: Miejsce powstawania nasion
    text: 'U sosny – szyszka z nagimi nasionami. U jabłoni – kwiat, z którego powstaje owoc okrywający nasiona.'
  - id: cechy
    name: Cztery cechy do porównania
    text: 'Te same pytania co przy mchu i paproci: co pod ziemią, jak z wodą, czym się rozmnaża i czy do zapłodnienia potrzeba wody.'
```

### Rośliny nagonasienne – igły i szyszki

W Polsce prawie wszystkie rodzime rośliny nagonasienne to drzewa i krzewy iglaste: **sosna zwyczajna, świerk pospolity, jodła, modrzew, cis, jałowiec**. Po czym je rozpoznać?

- **Liście w kształcie igieł lub łusek.** Są wąskie, pokryte grubą woskową skórką, co świetnie ogranicza parowanie wody – dlatego większość z nich pozostaje zielona przez całą zimę (wyjątkiem w Polsce jest **modrzew**, który na zimę zrzuca miękkie igły!).
- **Kwiaty niepozorne, rozdzielnopłciowe, wiatropylne.** Nie mają barwnych płatków ani nektaru – pyłek roznosi wiatr (w maju żółty pyłek sosny potrafi pokrywać kałuże i samochody!).
- **Nasiona są „nagie” – leżą odkryte na łuskach szyszki.** Rośliny nagonasienne **nie wytwarzają owoców**! Kiedy zdrewniała szyszka sosny czy świerka otwiera się w suchy dzień, wysypują się z niej nagie nasiona, często wyposażone w błoniaste skrzydełko ułatwiające lot z wiatrem.

### Rośliny okrytonasienne – królestwo kwiatów i owoców

To najmłodsza, ale zdecydowanie najliczniejsza i najbardziej różnorodna grupa roślin na Ziemi (ponad 300 tysięcy gatunków!). Należą tu drzewa liściaste (**dąb, jabłoń, klon, lipa, brzoza**), krzewy (**malina, róża**), a także **trawy, zboża, warzywa, maki, tulipany i mniszki**.

- **Prawdziwe kwiaty.** Często mają barwne, pachnące płatki i nektar, żeby przyciągać owady (pszczoły, motyle, trzmiele), choć u traw, zbóż czy brzóz kwiaty są drobne i zapylane przez wiatr. W środku kwiatu znajdują się **pręciki** (wytwarzają pyłek) oraz **słupek** (w jego dolnej części – zalążni – rozwijają się nasiona).
- **Nasiona są osłonięte owocem.** Po zapłodnieniu ze ściany zalążni powstaje **owoc**, który chroni ukryte w środku nasiona (stąd nazwa: *okryto*nasienne!). Owoc często pomaga też w podróży nasion: słodką czereśnię czy jagodę zjadają ptaki i roznoszą pestki daleko od drzewa, skrzydlak klonu wiruje jak śmigło na wietrze, a haczykowaty owoc łopianu (rzep) czepia się sierści zwierząt.
- **Szerokie, różnorodne liście** i ogromna rozmaitość form – od maleńkiej rzęsy wodnej po potężny dąb.

## Cztery grupy roślin w jednej tabeli

| cecha | mchy | paprocie | nagonasienne | okrytonasienne |
|---|---|---|---|---|
| organy podziemne | chwytniki (brak korzeni) | korzenie i podziemne kłącze | korzenie | korzenie |
| liście | bardzo drobne | duże, zwykle pierzaste | najczęściej igły lub łuski | bardzo różnorodne, zwykle szerokie blaszki |
| sposób rozmnażania | zarodniki (w zarodni) | zarodniki (w zarodniach pod liściem) | nasiona | nasiona |
| kwiaty i owoce | brak kwiatów, brak owoców | brak kwiatów, brak owoców | kwiaty niepozorne, **brak owoców** (szyszki) | **prawdziwe kwiaty i owoce** osłaniające nasiona |
| przykłady | płonnik, torfowiec | narecznica, orlica | sosna, świerk, jodła, modrzew, cis | jabłoń, dąb, klon, pszenica, tulipan |

## Dlaczego rośliny nasienne stabilizują klimat i chronią glebę?

Drzewa, krzewy i łąki utworzone przez rośliny nasienne są zielonym systemem podtrzymywania życia na lądach:

1. **Pochłaniają $\text{CO}_2$ i wytwarzają tlen.** Lasy iglaste i liściaste wiążą miliardy ton węgla w swoim drewnie i glebie, hamując tempo ocieplania się klimatu.
2. **Chronią glebę przed erozją.** Gęsta sieć korzeni trzyma cząstki ziemi jak zbrojenie w betonie. Bez roślin ulewne deszcze błyskawicznie zmywają żyzną glebę ze zboczy, a wiatr wywiewa ją podczas suszy.
3. **Chłodzą otoczenie i regulują obieg wody.** Korony drzew dają cień, a parowanie wody z liści działa jak naturalna klimatyzacja – w upalny dzień w zadrzewionym parku temperatura może być o kilka stopni niższa niż na zabetonowanym placu.
4. **Są bazą pokarmu i schronienia.** Większość żywności ludzi (zboża, owoce, warzywa, orzechy) pochodzi od roślin okrytonasiennych, a lasy i łąki tworzą siedliska dla tysięcy gatunków zwierząt i grzybów.

## Sprawdź swoje oko przyrodnika

```flashcards
title: 'Rozpoznaj grupę roślin po opisie'
cards:
  - { front: 'Rośnie przy samej ziemi, nie ma korzeni ani naczyń, ma chwytniki i chłonie wodę całą powierzchnią.', back: 'Mech (np. płonnik, torfowiec) – roślina zarodnikowa.' }
  - { front: 'Ma podziemne kłącze, duże pierzaste liście i brązowe zarodnie na spodniej stronie liści.', back: 'Paproć (np. narecznica samcza) – roślina zarodnikowa.' }
  - { front: 'Ma igły i zdrewniałe szyszki, na których łuskach leżą odkryte nasiona; nie tworzy owoców.', back: 'Roślina nagonasienna (np. sosna, świerk, modrzew).' }
  - { front: 'Tworzy barwne kwiaty zapylane przez pszczoły, a jej nasiona są schowane w soczystym jabłku.', back: 'Roślina okrytonasienna (np. jabłoń).' }
  - { front: 'Tworzy niepozorne, wiatropylne kwiaty, a z nich rozwijają się owoce – ziarniaki (zboże).', back: 'Roślina okrytonasienna (np. pszenica, żyto, kukurydza) – nie wszystkie okrytonasienne mają barwne płatki!' }
```

```reveal
title: 'Zagadka klimatyczna – dlaczego nie wolno osuszać bagien?'
prompt: 'Czasem ktoś proponuje: „Osuszmy to podmokłe torfowisko z mchami i posadźmy tam szybko rosnące drzewa, żeby pochłaniały dwutlenek węgla!”. Dlaczego z punktu widzenia ochrony klimatu to fatalny pomysł?'
hint: 'Przypomnij sobie, co dzieje się ze zgromadzonym torfem, kiedy znika woda i dociera do niego tlen z powietrza.'
answer: 'W podmokłym torfowisku obumarłe mchy przez tysiące lat uwięziły gigantyczne ilości węgla. Po osuszeniu do torfu dociera tlen, mikroorganizmy błyskawicznie go rozkładają i do atmosfery ucieka wielokrotnie więcej $\text{CO}_2$, niż młode drzewa zdążyłyby pochłonąć przez dziesięciolecia. Ochrona mokrych torfowisk jest jednym z najskuteczniejszych sposobów dbania o klimat!'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o różnorodność roślin'
questions:
  - question: 'Dlaczego mchy pozostają niewielkimi roślinami i rosną tuż przy podłożu?'
    options:
      - text: 'Nie mają prawdziwych korzeni ani sprawnych tkanek przewodzących wodę wysoko w górę.'
        correct: true
      - text: 'Nie potrafią przeprowadzać fotosyntezy.'
        feedback: 'Mchy są zielone i jak najbardziej przeprowadzają fotosyntezę!'
      - text: 'Zjadają je owady, gdy tylko urosną powyżej 5 cm.'
        feedback: 'Ograniczeniem jest brak wewnętrznego systemu transportu wody i podpory, a nie owady.'
  - question: 'Po czym najłatwiej odróżnić paproć od rośliny okrytonasiennej podczas letniego spaceru w lesie?'
    options:
      - text: 'Paproć nie tworzy kwiatów ani owoców, a pod jej pierzastymi liśćmi widać brązowe zarodnie.'
        correct: true
      - text: 'Paproć nie ma korzeni i przytwierdza się chwytnikami.'
        feedback: 'Chwytniki mają mchy. Paprocie mają już prawdziwe korzenie i podziemne kłącze.'
      - text: 'Paproć wytwarza zdrewniałe szyszki z nasionami.'
        feedback: 'Szyszki z nasionami są charakterystyczne dla roślin nagonasiennych, np. sosny i świerka.'
  - question: 'Która cecha jest **najważniejszą różnicą** między roślinami nagonasiennymi a okrytonasiennymi?'
    options:
      - text: 'U okrytonasiennych nasiona są osłonięte owocem, a u nagonasiennych leżą odkryte (np. na łuskach szyszki).'
        correct: true
      - text: 'Nagonasienne rozmnażają się przez zarodniki, a okrytonasienne przez nasiona.'
        feedback: 'Obie grupy są roślinami nasiennymi – rozmnażają się za pomocą nasion.'
      - text: 'Wszystkie okrytonasienne to drzewa, a nagonasienne to drobne rośliny zielne.'
        feedback: 'Jest raczej odwrotnie: rodzime nagonasienne to drzewa i krzewy, a okrytonasienne to zarówno drzewa, jak i trawy czy warzywa.'
  - question: 'Zaznacz **wszystkie** korzyści środowiskowe i klimatyczne wynikające z obecności lasów i mchów.'
    multiple: true
    options:
      - text: 'Zatrzymywanie wody opadowej i łagodzenie skutków suszy oraz powodzi.'
        correct: true
      - text: 'Pochłanianie dwutlenku węgla i magazynowanie węgla w drewnie oraz torfie.'
        correct: true
      - text: 'Ochrona gleby przed erozją wodną i wietrzną dzięki systemom korzeniowym.'
        correct: true
      - text: 'Zwiększanie stężenia dwutlenku węgla w powietrzu w słoneczne dni.'
        feedback: 'W słoneczne dni rośliny intensywnie pochłaniają dwutlenek węgla w fotosyntezie.'
  - question: 'Który z wymienionych gatunków należy do roślin **nagonasiennych**?'
    options:
      - text: 'Modrzew europejski.'
        correct: true
      - text: 'Dąb szypułkowy.'
        feedback: 'Dąb tworzy owoce – żołędzie – więc jest rośliną okrytonasienną.'
      - text: 'Klon zwyczajny.'
        feedback: 'Klon wytwarza kwiaty i owoce (skrzydlaki), należy do okrytonasiennych.'
      - text: 'Narecznica samcza.'
        feedback: 'Narecznica to paproć – roślina zarodnikowa.'
    explanation: 'Modrzew, mimo że zrzuca igły na zimę, wytwarza szyszki z nagimi nasionami – jest drzewem iglastym (nagonasiennym).'
```

## Podsumowanie

- **Mchy** nie mają prawdziwych korzeni ani naczyń – przytwierdzają się **chwytnikami**, chłoną wodę całą powierzchnią jak gąbka i tworzą **torfowiska**, które magazynują ogromne ilości węgla.
- **Paprocie** mają korzenie, podziemne **kłącze** i duże, zwykle pierzaste liście z **zarodniami** od spodu; podobnie jak mchy są roślinami zarodnikowymi (bez kwiatów i nasion).
- **Rośliny nagonasienne** (np. sosna, świerk, jodła, modrzew) mają zazwyczaj igły i niepozorne kwiaty, a ich **nagie nasiona** leżą na łuskach szyszek bez osłony owocu.
- **Rośliny okrytonasienne** (np. jabłoń, dąb, klon, zboża) wytwarzają prawdziwe **kwiaty** oraz **owoce**, które chronią nasiona i ułatwiają ich rozsiewanie.
- Rośliny nasienne, mchy i paprocie pochłaniają $\text{CO}_2$, produkują tlen, zatrzymują wodę, chłodzą otoczenie i chronią glebę przed erozją.
