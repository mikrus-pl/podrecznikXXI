---
title: "Bakterie pożyteczne i chorobotwórcze"
requirements: ["II.3.4", "II.3.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, jaką pracę wykonują bakterie w przyrodzie,'
  - 'podasz przykłady wykorzystania bakterii przez człowieka,'
  - 'przedstawisz, jak można zarazić się gruźlicą, boreliozą, tężcem i salmonellozą,'
  - 'wymienisz sposoby zapobiegania tym chorobom.'
keywords: [rozkład szczątków, obieg materii, bakterie brodawkowe, sinice, bakterie mlekowe, kiszonki, oczyszczalnia ścieków, antybiotyk, gruźlica, borelioza, tężec, salmonelloza, kleszcz, szczepienie]
---

## Dokąd znikają liście?

Każdej jesieni w lesie opadają miliony liści. Rok po roku, przez tysiące lat. A jednak las nie tonie w liściach po czubki drzew.

Opadłe liście zjadają dżdżownice i inne drobne zwierzęta, ale ostatnią pracę wykonują **bakterie i grzyby**. Rozkładają szczątki na proste substancje – wodę, dwutlenek węgla i sole mineralne. Sole mineralne wracają do gleby, a rośliny pobierają je korzeniami.

Dzięki temu te same składniki krążą w przyrodzie: z gleby do rośliny, z rośliny do zwierzęcia, a ze szczątków z powrotem do gleby. To **obieg materii**.

## Bakterie w przyrodzie

```steps
title: 'Pięć ważnych zadań bakterii'
steps:
  - icon: 🍂
    title: 'Rozkładają szczątki'
    text: 'Bakterie rozkładające zamieniają martwe liście, drewno i ciała zwierząt w sole mineralne. Bez nich obieg materii by się zatrzymał.'
  - icon: 🌱
    title: 'Dostarczają roślinom azotu'
    text: 'Na korzeniach grochu, fasoli i koniczyny są małe zgrubienia – **brodawki**. Żyją w nich bakterie, które pobierają z powietrza azot – gaz, którego w powietrzu jest najwięcej. Zamieniają go w związki potrzebne roślinie do budowy białek.'
  - icon: 🫧
    title: 'Wytwarzają tlen'
    text: 'Sinice prowadzą fotosyntezę i wydzielają tlen. Miliardy lat temu to dzięki nim w powietrzu na Ziemi pojawił się tlen.'
  - icon: 🐄
    title: 'Pomagają trawić'
    text: 'Krowa sama nie strawi trawy. Robią to za nią bakterie, które żyją w jej żołądku i rozkładają twarde ściany komórkowe roślin.'
  - icon: 🦠
    title: 'Są pokarmem'
    text: 'Bakteriami żywią się pantofelki i wiele drobnych zwierząt w wodzie i w glebie. Te z kolei są pokarmem dla większych zwierząt.'
done: 'Rozumiem'
```

```callout
kind: ciekawostka
title: 'Koniczyna zamiast nawozu'
text: 'Rolnicy sieją czasem koniczynę albo łubin, a potem je przyorują, czyli wprowadzają pługiem do gleby. Bakterie z brodawek tych roślin wzbogacają glebę w związki azotu, więc następne rośliny rosną na niej lepiej.'
```

## Bakterie w służbie człowieka

Ludzie korzystają z pracy bakterii od tysięcy lat, choć długo nie wiedzieli, że to one.

| gdzie | co robią bakterie |
|---|---|
| jogurt, kefir, ser | bakterie kwasu mlekowego zamieniają cukier z mleka w kwas mlekowy; mleko gęstnieje i kwaśnieje |
| kiszona kapusta i ogórki | te same bakterie zakwaszają warzywa i chronią je przed zepsuciem |
| oczyszczalnia ścieków | rozkładają brud w ściekach; do rzeki wraca czystsza woda |
| kompostownik | z resztek roślin robią kompost – naturalny nawóz |
| fabryka leków | wytwarzają niektóre antybiotyki i insulinę dla osób chorych na cukrzycę |
| nasze jelita | pomagają trawić, wytwarzają witaminę K i nie dopuszczają do rozwoju szkodliwych drobnoustrojów |

## Bakterie, które szkodzą

Niektóre bakterie **psują jedzenie**. Mleko kwaśnieje, a mięso zaczyna brzydko pachnieć. W lodówce bakterie dzielą się dużo wolniej, a gotowanie zabija większość z nich.

Inne bakterie wywołują **choroby**. W organizmie mnożą się bardzo szybko. Niszczą komórki albo wydzielają substancje trujące – tak działa np. laseczka tężca.

Żeby się chronić przed chorobą, trzeba wiedzieć, którędy bakteria do nas trafia. Ta droga to **droga zakażenia**.

```scene
model: biologia/drogi-zakazenia
title: 'Trzy drogi bakterii'
caption: 'Schemat: rozmiary i odległości są umowne, drobnoustroje ogromnie powiększone. Klikaj sposoby ochrony pod rysunkiem i patrz, gdzie zatrzymują drobnoustroje. Każdy sposób bardzo zmniejsza ryzyko, ale żaden nie chroni w stu procentach – dlatego łączymy kilka.'
height: 480
start: steps
params: { droga: pokarmowa, ochrona: [] }
controls:
  - id: droga
    label: Droga zakażenia
    type: choice
    value: pokarmowa
    options:
      - { value: pokarmowa, label: pokarmowa }
      - { value: kontaktowa, label: przez ranę }
      - { value: wektorowa, label: przez kleszcza }
steps:
  - title: Salmonella w jedzeniu
    text: 'Pałeczki salmonelli bywają na surowym mięsie drobiowym i w jajach. Trafiają do ust z niedogotowanym jedzeniem. Na drugim torze wirus żółtaczki pokarmowej (WZW A) trafia do ust z brudnych rąk.'
    state: { droga: pokarmowa, ochrona: [] }
  - title: Gotowanie i mycie rąk
    text: 'Dokładne gotowanie i smażenie zabija salmonellę. Mycie rąk mydłem zatrzymuje wirusa żółtaczki.'
    state: { droga: pokarmowa, ochrona: [gotowanie, mycie-rak] }
  - title: Tężec przez ranę
    text: 'Laseczki tężca i ich przetrwalniki są w ziemi i w kurzu. Wnikają do ciała przez ranę – zwłaszcza głęboką i zabrudzoną ziemią. Drugi tor to mokra podłoga basenu – tam można się zarazić grzybicą stóp. Wywołuje ją grzyb, nie bakteria.'
    state: { droga: kontaktowa, ochrona: [] }
  - title: Szczepienie i czysta rana
    text: 'Ranę trzeba oczyścić i odkazić. Przed tężcem najlepiej chroni **szczepienie**. Przed grzybicą – klapki na basenie.'
    state: { droga: kontaktowa, ochrona: [odkazanie, szczepienie-tezec] }
  - title: Kleszcz
    text: 'Kleszcz może przenosić bakterie **boreliozy**. Może też przekazać wirusa kleszczowego zapalenia mózgu (KZM).'
    state: { droga: wektorowa, ochrona: [] }
  - title: Szybko usuń kleszcza
    text: 'Długie nogawki i środek odstraszający utrudniają kleszczowi dostęp do skóry. Bakterie boreliozy przechodzą do krwi zwykle dopiero po wielu godzinach. Dlatego po spacerze obejrzyj skórę, a znalezionego kleszcza szybko usuń.'
    state: { droga: wektorowa, ochrona: [repelent, nogawki, usuniecie] }
parts:
  - id: zrodlo
    name: Źródło zakażenia
    text: 'Skąd pochodzi bakteria: skażone jedzenie, ziemia albo zakażone zwierzę.'
  - id: przenoszenie
    name: Droga przenoszenia
    text: 'Którędy bakteria wędruje: z jedzeniem, z ziemią do rany albo w kleszczu.'
  - id: wrota
    name: Wrota zakażenia
    text: 'Miejsce, przez które bakteria wnika do ciała: usta, rana albo ukłucie kleszcza.'
  - id: ochrona
    name: Sposoby ochrony
    text: 'Każdy przerywa łańcuch zakażenia w innym miejscu.'
```

Czwarta groźna choroba bakteryjna – **gruźlica** – szerzy się drogą kropelkową, tak jak grypa. Chory kaszle, a bakterie gruźlicy (prątki) trafiają z kropelkami do płuc innej osoby.

| choroba | jak się zarażamy | jak się chronić |
|---|---|---|
| gruźlica | drogą kropelkową, od chorego, który kaszle | szczepienie noworodków, wietrzenie, unikanie kontaktu z chorym; chory musi się długo leczyć |
| borelioza | przez ukłucie kleszcza | długie rękawy i nogawki, środek odstraszający, oglądanie skóry po spacerze, szybkie usunięcie kleszcza |
| tężec | przez ranę zabrudzoną ziemią | szczepienie (dorośli powtarzają je co 10 lat), oczyszczenie i odkażenie rany |
| salmonelloza | z surowym lub niedogotowanym mięsem drobiowym i jajami, z brudnych rąk | mycie rąk, dokładne gotowanie i smażenie, przechowywanie jedzenia w lodówce |

```callout
kind: uwaga
title: 'Kiedy do lekarza?'
text: 'Gdy wokół miejsca ukłucia kleszcza pojawi się czerwona plama, która się powiększa, idź z dorosłym do lekarza. To może być objaw boreliozy. Tak samo, gdy rana jest głęboka i zabrudzona ziemią – lekarz sprawdzi, czy potrzebne jest szczepienie przeciw tężcowi.'
```

```callout
kind: zapamietaj
title: 'Antybiotyki – tylko na bakterie i tylko od lekarza'
text: 'Antybiotyki niszczą bakterie, ale nie działają na wirusy. Przepisuje je lekarz. Bierz antybiotyk dokładnie tak, jak zalecił lekarz – przez tyle dni, ile trzeba. Gdy antybiotyków używa się za często albo niewłaściwie, rozmnażają się bakterie, na które leki przestają działać.'
```

## Poćwicz

```match
title: 'Połącz bakterie z ich pracą'
pairs:
  - { left: 'bakterie w brodawkach korzeni koniczyny', right: 'pobierają azot z powietrza' }
  - { left: 'bakterie kwasu mlekowego', right: 'zamieniają mleko w jogurt' }
  - { left: 'bakterie rozkładające', right: 'zamieniają szczątki w sole mineralne' }
  - { left: 'sinice', right: 'wytwarzają tlen w fotosyntezie' }
  - { left: 'laseczka tężca', right: 'wnika przez zabrudzoną ranę' }
```

```reveal
title: 'Zadanie – wycieczka do lasu'
prompt: 'Klasa wybiera się na wycieczkę do lasu i na ognisko z kiełbaskami. Zaplanuj, jak uczniowie mogą się chronić przed boreliozą i salmonellozą.'
hint: 'Pomyśl, skąd biorą się bakterie obu chorób i którędy trafiają do organizmu.'
answer: 'Przed **boreliozą**: długie spodnie i rękawy, środek odstraszający kleszcze, a po powrocie dokładne obejrzenie skóry i szybkie usunięcie kleszcza. Przed **salmonellozą**: mycie rąk przed jedzeniem, dobrze upieczone mięso, żadnych surowych jaj i trzymanie jedzenia w chłodzie.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o znaczenie bakterii'
questions:
  - question: 'Co by się stało w lesie, gdyby zniknęły wszystkie bakterie i grzyby rozkładające szczątki?'
    options:
      - text: 'Martwe liście i drewno gromadziłyby się, a w glebie brakowałoby soli mineralnych.'
        correct: true
      - text: 'Rośliny rosłyby szybciej, bo nikt by im nie szkodził.'
        feedback: 'Rośliny potrzebują soli mineralnych, które bakterie uwalniają ze szczątków.'
      - text: 'Nic by się nie zmieniło.'
        feedback: 'Bakterie wykonują ostatnią pracę w obiegu materii – bez nich obieg by stanął.'
  - question: 'Zaznacz wszystkie przykłady pożytecznej pracy bakterii.'
    multiple: true
    options:
      - text: 'kiszenie ogórków'
        correct: true
      - text: 'oczyszczanie ścieków'
        correct: true
      - text: 'wytwarzanie insuliny dla chorych na cukrzycę'
        correct: true
      - text: 'wywoływanie tężca'
        feedback: 'Tężec to groźna choroba wywoływana przez bakterie.'
  - question: 'Jak najczęściej zarażamy się salmonellozą?'
    options:
      - text: 'Jedząc niedogotowane mięso drobiowe i surowe jaja albo biorąc jedzenie brudnymi rękami.'
        correct: true
      - text: 'Przez ukłucie kleszcza.'
        feedback: 'Kleszcze przenoszą boreliozę.'
      - text: 'Drogą kropelkową od osoby, która kaszle.'
        feedback: 'Tak szerzy się gruźlica.'
  - question: 'Co najlepiej chroni przed tężcem?'
    options:
      - text: 'szczepienie'
        correct: true
      - text: 'mycie owoców'
        feedback: 'Laseczki tężca wnikają przez rany, nie z jedzeniem.'
      - text: 'wietrzenie pokoju'
        feedback: 'Tężec nie szerzy się drogą kropelkową.'
  - question: 'Po spacerze w lesie Ania znalazła na nodze kleszcza. Co powinna zrobić?'
    options:
      - text: 'Jak najszybciej usunąć kleszcza (najlepiej z pomocą dorosłego) i obserwować skórę przez kolejne tygodnie.'
        correct: true
      - text: 'Zostawić go, aż sam odpadnie.'
        feedback: 'Im dłużej kleszcz jest w skórze, tym większe ryzyko, że przekaże bakterie boreliozy.'
      - text: 'Wziąć antybiotyk z domowej apteczki.'
        feedback: 'Antybiotyk przepisuje tylko lekarz – i tylko wtedy, gdy jest potrzebny.'
```

## Podsumowanie

- Bakterie **rozkładają szczątki** i zamieniają je w sole mineralne – dzięki temu działa **obieg materii**.
- Bakterie z **brodawek korzeni** dostarczają roślinom azotu, **sinice** wytwarzają tlen, a bakterie w przewodzie pokarmowym pomagają zwierzętom trawić.
- Człowiek wykorzystuje bakterie do wyrobu jogurtu, sera i kiszonek, do oczyszczania ścieków i do produkcji leków.
- Niektóre bakterie psują jedzenie i wywołują choroby: **gruźlicę** (droga kropelkowa), **boreliozę** (kleszcze), **tężec** (zabrudzone rany) i **salmonellozę** (skażone jedzenie).
- Chronią nas **szczepienia**, mycie rąk, dokładne gotowanie, oglądanie skóry po spacerze i odkażanie ran.
