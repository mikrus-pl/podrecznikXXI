---
title: Gdy odporność zawodzi – alergia i AIDS
requirements: ["III.5.5", "III.5.6"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, że alergia to nadwrażliwość układu odpornościowego na substancję zwykle nieszkodliwą,'
  - 'opiszesz, jak przebiega reakcja alergiczna i jak można sobie radzić z alergią,'
  - 'wyjaśnisz, że AIDS to zaburzenie odporności wywołane przez wirus HIV,'
  - 'podasz drogi zakażenia HIV, sytuacje bez ryzyka zakażenia i zasady profilaktyki.'
keywords: [alergia, alergen, nadwrażliwość, histamina, katar sienny, wstrząs anafilaktyczny, HIV, AIDS, niedobór odporności, limfocyty, profilaktyka]
---

## Dwa sposoby, w jakie obrona może zawieść

Maja co roku w kwietniu ma katar, kicha i trze oczy. Nie ma gorączki i nie zaraża nikogo w klasie. Kiedy kwitną brzozy, jej układ odpornościowy reaguje tak, jakby pyłek był groźnym wrogiem.

Zdarza się też sytuacja odwrotna: obrona organizmu słabnie tak bardzo, że zwykle niegroźne zakażenia stają się niebezpieczne. Na tej lekcji poznasz oba przypadki: **alergię**, w której odporność reaguje za mocno, i **AIDS**, w którym odporność jest za słaba.

## Alergia – alarm z niewłaściwego powodu

Układ odpornościowy ma rozpoznawać i niszczyć to, co groźne: bakterie, wirusy, pasożyty. Czasem jednak uznaje za wroga coś, co dla większości ludzi jest zupełnie nieszkodliwe – na przykład pyłek brzozy.

Taką substancję nazywamy **alergenem**. Nadmierną reakcję układu odpornościowego na alergen nazywamy **alergią**.

Porównaj w scenie dwie historie: obronę przed prawdziwym patogenem i reakcję na pyłek.

```scene
model: biologia/alergia-i-autoagresja
title: 'Ten sam alarm, inny cel: bakteria i pyłek'
caption: 'Schemat – rozmiary i liczby cząsteczek są umowne, kolejność zdarzeń jest prawdziwa. Przełącz „Cel” i przesuwaj „Etap”.'
height: 480
start: steps
params: { widok: komorki, cel: patogen, etap: 0, odtwarzaj: false }
steps:
  - title: Prawdziwy wróg
    text: 'Do tkanki wnika patogen (różowy). To prawdziwe zagrożenie – na to układ odpornościowy ma reagować.'
    state: { cel: patogen, etap: 0, odtwarzaj: false }
    focus: patogen
  - title: Słuszna obrona
    text: '**Limfocyt** rozpoznaje patogen i wytwarza **przeciwciała**. Przeciwciała oblepiają patogen i organizm go niszczy. Własne komórki pozostają nietknięte.'
    state: { cel: patogen, etap: 3, odtwarzaj: false }
  - title: Pyłek brzozy
    text: 'Teraz do nosa Mai trafia pyłek brzozy. Sam w sobie nie szkodzi – nie namnaża się i nie niszczy komórek.'
    state: { cel: alergen, etap: 0, odtwarzaj: false }
    focus: alergen
  - title: 'Pierwszy kontakt: uczulenie'
    text: 'U Mai limfocyt uznał białko pyłku za wroga i wytworzył przeciwciała. Osiadły one na **komórkach tucznych** w błonie śluzowej. Na razie nie ma żadnych objawów.'
    state: { cel: alergen, etap: 1, odtwarzaj: false }
    focus: tuczna
  - title: Kolejny kontakt
    text: 'Przy następnym spotkaniu pyłek łączy się z przeciwciałami, które czekają na komórce tucznej.'
    state: { cel: alergen, etap: 2, odtwarzaj: false }
  - title: Histamina i objawy
    text: 'Komórka tuczna wyrzuca **histaminę**. Ta substancja rozszerza naczynia krwionośne i pobudza wydzielanie śluzu. Stąd katar, łzawienie i swędzenie. Wróg był pozorny, ale objawy są prawdziwe.'
    state: { cel: alergen, etap: 3, odtwarzaj: false }
    focus: histamina
  - title: Twoja kolej
    text: 'Przełączaj **Cel** i przesuwaj **Etap**. Co w obu historiach jest takie samo? Czym różnią się ich skutki dla własnych komórek?'
    state: { cel: alergen, etap: 0, odtwarzaj: false }
parts:
  - id: limfocyt
    name: Limfocyt
    text: 'Biała krwinka, która rozpoznaje konkretną substancję i wytwarza dopasowane do niej przeciwciała.'
  - id: przeciwciala
    name: Przeciwciała
    text: 'Białka w kształcie litery Y. W alergii powstaje ich szczególny rodzaj, który przyczepia się do komórek tucznych.'
  - id: patogen
    name: Patogen
    text: 'Prawdziwy intruz – bakteria albo wirus. Przeciwciała go unieszkodliwiają.'
  - id: alergen
    name: Alergen
    text: 'Ziarno pyłku – substancja z otoczenia, dla większości ludzi nieszkodliwa. U osoby z alergią uruchamia alarm.'
  - id: tuczna
    name: Komórka tuczna
    text: 'Komórka pełna ziarnistości z histaminą. Leży m.in. w błonie śluzowej nosa, oskrzeli i w skórze.'
  - id: histamina
    name: Histamina
    text: 'Substancja wyrzucana przez komórki tuczne. Rozszerza naczynia krwionośne, nasila wydzielanie śluzu i kurczy mięśnie oskrzeli.'
  - id: tkanka
    name: Własne komórki
    text: 'Komórki tkanki, w której toczy się reakcja. W alergii drażni je histamina – stąd obrzęk i zaczerwienienie.'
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

```callout
kind: definicja
title: Alergia
text: '**Alergia** to nadwrażliwość układu odpornościowego na określony czynnik – **alergen**. Alergen jest dla większości ludzi nieszkodliwy, ale u osoby uczulonej wywołuje reakcję obronną, która daje przykre objawy.'
```

Zauważ, że przy pierwszym kontakcie z alergenem nic się nie dzieje. Organizm dopiero się „uczula”. Objawy pojawiają się przy kolejnych kontaktach – czasem już po kilku minutach.

## Najczęstsze alergeny i objawy

Alergeny mogą trafić do organizmu z powietrzem, z pokarmem albo przez skórę. Od tej drogi zależy, gdzie pojawiają się objawy.

| jak trafia alergen | przykłady alergenów | typowe objawy |
|---|---|---|
| z wdychanym powietrzem | pyłki drzew i traw, roztocza kurzu domowego, zarodniki pleśni, białka z naskórka i śliny kota | katar, kichanie, łzawienie i swędzenie oczu, kaszel, duszność (astma) |
| z pokarmem | orzeszki ziemne, mleko krowie, jaja, ryby, orzechy | swędzenie ust, wysypka, ból brzucha, biegunka |
| przez skórę | nikiel w biżuterii i sprzączkach, niektóre kosmetyki, jad osy lub pszczoły | zaczerwienienie, swędząca wysypka, obrzęk w miejscu kontaktu |

Alergolog ustala, co uczula, np. za pomocą **testów skórnych**. Nakłada na skórę przedramienia kropelki z różnymi alergenami i lekko nakłuwa skórę. Po kilkunastu minutach sprawdza, wokół której kropli pojawił się swędzący bąbel.

## Jak żyć z alergią?

Alergia zwykle nie mija sama, ale można nad nią panować. Leczenie dobiera lekarz.

- **Unikaj alergenu**, jeśli to możliwe. Osoba uczulona na roztocza często pierze pościel w wysokiej temperaturze. Osoba uczulona na pyłki sprawdza kalendarz pylenia i w dni dużego pylenia ogranicza wietrzenie w ciągu dnia.
- **Czytaj składy produktów.** W spisie składników najczęstsze alergeny pokarmowe muszą być wyróżnione, np. pogrubieniem.
- **Przyjmuj leki przeciwhistaminowe**, jeśli przepisze je lekarz. Blokują działanie histaminy, więc łagodzą objawy.
- **Odczulanie** to leczenie u alergologa. Pacjent przez kilka lat dostaje stopniowo rosnące dawki alergenu. Układ odpornościowy uczy się go tolerować.

```callout
kind: uwaga
title: Wstrząs anafilaktyczny
text: 'U niewielkiej części osób, np. uczulonych na orzeszki ziemne albo jad osy, reakcja obejmuje cały organizm. Puchnie gardło, pojawia się duszność, a ciśnienie krwi gwałtownie spada. To **wstrząs anafilaktyczny** – stan zagrożenia życia. Takie osoby noszą przy sobie **autostrzykawkę z adrenaliną** i wiedzą, jak jej użyć. Zawsze trzeba też od razu zadzwonić pod numer **112**.'
```

## HIV i AIDS – gdy wirus atakuje obrońców

Teraz przypadek odwrotny. Zamiast zbyt silnej reakcji – obrona, która powoli słabnie.

Przyczyną jest wirus **HIV** (ludzki wirus niedoboru odporności). Jak każdy wirus, namnaża się tylko wewnątrz komórek. Atakuje jednak szczególne komórki – **limfocyty**, które kierują całą obroną organizmu.

```steps
title: Od zakażenia HIV do AIDS
steps:
  - icon: 🦠
    title: Zakażenie
    text: 'HIV dostaje się do krwi. Wnika do limfocytów, które kierują obroną, i namnaża się w nich. Zakażone limfocyty giną.'
  - icon: ⏳
    title: Lata bez objawów
    text: 'Organizm przez długi czas wytwarza nowe limfocyty. Osoba zakażona może przez wiele lat czuć się zdrowo – a mimo to zakażać innych. Bez badania krwi może nie wiedzieć, że jest zakażona.'
  - icon: 📉
    title: Limfocytów ubywa
    text: 'Wirus niszczy limfocyty szybciej, niż organizm je odtwarza. Bez nich odporność nabyta przestaje działać sprawnie.'
  - icon: ⚠️
    title: AIDS
    text: 'Pojawiają się ciężkie choroby wywołane przez drobnoustroje, z którymi zdrowy organizm zwykle sobie radzi, np. zapalenia płuc, grzybice, gruźlica. Ten stan to **AIDS** – zespół nabytego niedoboru odporności.'
done: Rozumiem
```

```callout
kind: definicja
title: HIV i AIDS
text: '**HIV** to wirus, który niszczy limfocyty kierujące obroną organizmu. **AIDS** (zespół nabytego niedoboru odporności) to zaburzenie mechanizmów odporności, które rozwija się po latach nieleczonego zakażenia HIV. Organizm traci wtedy zdolność obrony przed wieloma drobnoustrojami.'
```

Zakażenie HIV to jeszcze nie AIDS. Dziś są leki, które hamują namnażanie wirusa. Nie usuwają go z organizmu, ale osoba zakażona, która regularnie je przyjmuje, może żyć długo i nie zachorować na AIDS. Szczepionki przeciw HIV wciąż nie ma.

## Jak przenosi się HIV, a jak nie?

Poza organizmem HIV jest mało odporny – szybko ginie na powietrzu. Przenosi się tylko wtedy, gdy zakażona krew albo inne płyny ustrojowe dostaną się do krwi lub na błony śluzowe drugiej osoby.

| HIV może się przenieść | HIV się nie przenosi |
|---|---|
| przez zakażoną krew – wspólne igły i strzykawki, niesterylne narzędzia do tatuażu, kolczykowania lub zabiegów | przez podanie ręki, przytulenie, siedzenie w jednej ławce |
| przez kontakty seksualne bez zabezpieczenia | przez kaszel, kichanie, wspólne naczynia i sztućce |
| z mamy na dziecko w czasie ciąży, porodu lub karmienia piersią | na basenie, w toalecie, przez ukąszenie komara |

Profilaktyka wynika wprost z tych dróg:

- U lekarza, w salonie tatuażu i u kosmetyczki narzędzia muszą być jednorazowe albo wyjałowione.
- Nie pożyczaj maszynki do golenia ani szczoteczki do zębów.
- Gdy opatrujesz czyjąś krwawiącą ranę, załóż rękawiczki jednorazowe.
- W dorosłym życiu chroni wierność jednemu partnerowi i prezerwatywa.
- Kobiecie w ciąży lekarz zleca test na HIV. Jeśli wynik jest dodatni, leki niemal całkowicie chronią dziecko przed zakażeniem.
- Test na HIV to proste badanie krwi. W Polsce można je wykonać bezpłatnie i anonimowo w punktach konsultacyjno-diagnostycznych.

```callout
kind: zapamietaj
title: Wiedza zamiast lęku
text: 'Z osobą zakażoną HIV można bezpiecznie siedzieć w jednej ławce, grać w piłkę i jeść przy jednym stole. Wirus nie przenosi się przez codzienne kontakty. Odrzucanie takich osób nie chroni nikogo przed zakażeniem – chroni wiedza o tym, jak HIV naprawdę się przenosi.'
```

## Poćwicz

```match
title: Nadwrażliwość czy niedobór?
pairs:
  - { left: 'katar sienny w czasie kwitnienia traw', right: 'alergia – za silna reakcja na alergen' }
  - { left: 'ciężkie zapalenie płuc wywołane przez grzyb, który zwykle nie szkodzi', right: 'AIDS – zbyt słaba odporność' }
  - { left: 'swędzący bąbel w teście skórnym', right: 'uczulenie wykryte u alergologa' }
  - { left: 'leki hamujące namnażanie wirusa', right: 'leczenie zakażenia HIV' }
```

```reveal
title: Zadanie 1 – dlaczego dopiero za drugim razem?
prompt: 'Kamil pierwszy raz w życiu zjadł krewetki i nic mu nie było. Po kilku tygodniach zjadł je znowu i po kilkunastu minutach na skórze pojawiła się swędząca wysypka. Wyjaśnij, dlaczego objawy pojawiły się dopiero za drugim razem.'
hint: 'Co powstało w organizmie Kamila po pierwszym kontakcie z białkiem krewetek?'
answer: 'Przy pierwszym kontakcie układ odpornościowy Kamila uznał białko krewetek za wroga i wytworzył przeciwciała, które osiadły na komórkach tucznych. To było uczulenie – bez objawów. Przy drugim kontakcie alergen połączył się z tymi przeciwciałami, a komórki tuczne wyrzuciły histaminę. To ona wywołała wysypkę i swędzenie.'
```

```reveal
title: Zadanie 2 – plotka na korytarzu
prompt: 'Ktoś w szkole mówi: „Nie podawaj ręki Adamowi, bo jego tata ma HIV i możesz się zarazić”. Odpowiedz rzeczowo, używając wiedzy z lekcji.'
hint: 'Którymi drogami przenosi się HIV? Czy któraś z nich dotyczy podania ręki?'
answer: 'HIV przenosi się tylko przez zakażoną krew, przez kontakty seksualne oraz z mamy na dziecko w czasie ciąży, porodu i karmienia. Nie przenosi się przez dotyk, uścisk dłoni ani siedzenie w jednej ławce, a poza organizmem szybko ginie. Podanie ręki Adamowi jest całkowicie bezpieczne – nawet gdyby to on sam był zakażony.'
```

## Sprawdź się

```quiz
title: Alergia i AIDS
questions:
  - question: Czym jest alergia?
    options:
      - { text: 'Nadwrażliwością układu odpornościowego na substancję, która dla większości ludzi jest nieszkodliwa.', correct: true }
      - { text: 'Chorobą zakaźną, którą można się zarazić od osoby kichającej.', feedback: 'Alergią nie można się zarazić. To reakcja własnego układu odpornościowego na alergen.' }
      - { text: 'Brakiem przeciwciał we krwi.', feedback: 'W alergii przeciwciała są – układ odpornościowy reaguje za mocno, a nie za słabo.' }
  - question: Co bezpośrednio wywołuje katar i łzawienie w czasie reakcji alergicznej?
    options:
      - { text: 'histamina wyrzucana przez komórki tuczne', correct: true }
      - { text: 'pyłek, który niszczy komórki nosa', feedback: 'Pyłek sam nie niszczy komórek. Objawy wywołuje histamina, którą wyrzucają komórki tuczne.' }
      - { text: 'bakterie namnażające się w nosie', feedback: 'W alergii nie ma zakażenia bakteryjnego. Objawy wywołuje histamina.' }
  - question: Dlaczego osoba chora na AIDS ciężko przechodzi zakażenia, z którymi zdrowy organizm łatwo sobie radzi?
    options:
      - { text: 'Wirus HIV zniszczył dużą część limfocytów kierujących obroną.', correct: true }
      - { text: 'HIV wywołuje silną alergię na bakterie.', feedback: 'AIDS to niedobór odporności, a nie nadwrażliwość.' }
      - { text: 'Organizm wytwarza zbyt dużo histaminy.', feedback: 'Histamina to substancja związana z alergią. W AIDS brakuje limfocytów.' }
  - question: 'Zaznacz wszystkie sytuacje, w których może dojść do zakażenia HIV.'
    multiple: true
    options:
      - { text: 'używanie wspólnych igieł i strzykawek', correct: true }
      - { text: 'zrobienie tatuażu niesterylną igłą', correct: true }
      - { text: 'przytulenie osoby zakażonej', feedback: 'Dotyk i przytulenie są bezpieczne – HIV nie przenosi się przez skórę bez ran.' }
      - { text: 'ukąszenie komara', feedback: 'Komary nie przenoszą HIV.' }
  - question: Które zdanie o zakażeniu HIV jest prawdziwe?
    options:
      - { text: 'Osoba zakażona może przez wiele lat nie mieć objawów i nie wiedzieć o zakażeniu.', correct: true }
      - { text: 'Każda osoba zakażona HIV od razu choruje na AIDS.', feedback: 'Między zakażeniem a AIDS mijają zwykle lata. Leki mogą nie dopuścić do rozwoju AIDS.' }
      - { text: 'Przeciw HIV istnieje skuteczna szczepionka.', feedback: 'Szczepionki przeciw HIV wciąż nie ma. Chronią zasady profilaktyki.' }
```

## Podsumowanie

- **Alergia** to nadwrażliwość układu odpornościowego na **alergen** – substancję zwykle nieszkodliwą, np. pyłek, roztocza, orzeszki ziemne.
- Przy pierwszym kontakcie organizm się uczula. Przy kolejnym komórki tuczne wyrzucają **histaminę**, która wywołuje objawy: katar, łzawienie, wysypkę, duszność.
- W alergii pomagają: unikanie alergenu, leki zalecone przez lekarza i odczulanie. Wstrząs anafilaktyczny wymaga adrenaliny i wezwania pomocy (112).
- **AIDS** to zaburzenie odporności wywołane przez wirus **HIV**, który niszczy limfocyty kierujące obroną. Organizm przestaje radzić sobie z wieloma zakażeniami.
- HIV przenosi się przez krew, kontakty seksualne i z mamy na dziecko – nie przez codzienne kontakty. Chronią sterylne narzędzia i rękawiczki przy opatrywaniu ran. Test na HIV pozwala wcześnie rozpocząć leczenie.
