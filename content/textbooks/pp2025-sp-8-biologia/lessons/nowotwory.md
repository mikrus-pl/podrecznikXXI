---
title: Nowotwory – gdy komórki dzielą się bez kontroli
requirements: ["V.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, że nowotwór powstaje w wyniku niekontrolowanych podziałów komórek,'
  - 'opiszesz, jak z jednej zmienionej komórki powstaje guz i przerzuty,'
  - 'przedstawisz czynniki sprzyjające rozwojowi nowotworów i wyjaśnisz, jak działają,'
  - 'podasz zasady profilaktyki nowotworów i znaczenie badań.'
keywords: [nowotwór, guz, podziały komórkowe, mutacja, nowotwór łagodny, nowotwór złośliwy, przerzuty, czynniki rakotwórcze, dym tytoniowy, promieniowanie UV, promieniowanie X, HPV, profilaktyka, badania przesiewowe]
---

## Komórki, które przestają słuchać

W Twoim ciele co sekundę dzielą się miliony komórek. Naskórek złuszcza się i odrasta, wyściółka jelita wymienia się co kilka dni, a szpik stale wytwarza nowe krwinki. Każdy taki podział jest potrzebny i każdy jest kontrolowany.

Czasem jednak jedna komórka przestaje reagować na sygnały kontroli. Dzieli się wtedy, choć tkanka nie potrzebuje nowych komórek. Tak zaczyna się **nowotwór**.

## Podziały pod kontrolą

Przypomnij sobie: zanim komórka się podzieli, kopiuje swoje DNA, a potem rozdziela kopie do dwóch komórek potomnych. Skąd jednak komórka „wie”, **kiedy** ma się podzielić?

O tym decydują sygnały. Gdy w tkance brakuje komórek, np. przy gojeniu rany, sąsiednie komórki dostają sygnał „dziel się”. Gdy luka się zapełni, komórki stykają się ze sobą i dostają sygnał „stop”.

Komórka reaguje na te sygnały dzięki **genom kontrolującym podziały**. Jedne z nich przyspieszają podziały, gdy są potrzebne. Inne działają jak hamulec. Jeśli DNA komórki jest poważnie uszkodzone, te geny mogą nawet skłonić ją do samozniszczenia.

```callout
kind: zapamietaj
title: Zdrowa komórka
text: 'Zdrowa komórka dzieli się **tylko wtedy, gdy trzeba**. Przestaje się dzielić, gdy zetknie się z sąsiadkami. Gdy jej DNA jest poważnie uszkodzone – ginie. Pilnują tego geny kontrolujące podziały.'
```

## Jak powstaje nowotwór?

Co się stanie, gdy mutacja uszkodzi właśnie gen kontrolujący podziały? Zobacz to na fragmencie nabłonka.

```scene
model: biologia/guz-nowotworowy
title: Od jednej komórki do guza
caption: 'Przekrój nabłonka i tkanki pod nim (schemat). Liczby komórek i tempo są umowne – w rzeczywistości te zmiany trwają zwykle wiele lat.'
height: 480
start: steps
params: { etap: 0 }
steps:
  - title: Zdrowa tkanka
    text: 'Komórki nabłonka leżą w jednym rzędzie na **błonie podstawnej**. Jedna właśnie się dzieli – zastąpi komórkę, która obumarła. Inne czekają.'
    state: { etap: 0 }
    focus: zdrowe
  - title: Mutacja
    text: 'Czynnik z otoczenia, np. składnik dymu tytoniowego, uszkodził DNA jednej komórki. Mutacja trafiła w gen kontrolujący podziały. Z zewnątrz jeszcze nic nie widać.'
    state: { etap: 1 }
    focus: zmieniona
  - title: Podziały bez kontroli
    text: 'Zmieniona komórka nie reaguje na sygnał „stop”. Dzieli się raz po raz: z jednej powstają 2, potem 4, potem 8. Komórki potomne dziedziczą mutację i też dzielą się bez kontroli.'
    state: { etap: 2 }
  - title: Guz
    text: 'Po latach z jednej komórki powstaje skupisko milionów komórek – **guz**. Guz złośliwy niszczy błonę podstawną i wrasta w sąsiednią tkankę. Wysyła też sygnały, pod wpływem których wrastają do niego nowe naczynia krwionośne.'
    state: { etap: 3 }
    focus: guz
  - title: Przerzuty
    text: 'Komórki guza złośliwego mogą się odrywać i wnikać do naczyń krwionośnych lub limfatycznych. Krew albo limfa przenosi je do innych narządów, gdzie zakładają nowe guzy – **przerzuty**.'
    state: { etap: 4 }
    focus: przerzut
  - title: Twoja kolej
    text: 'Przesuwaj suwak **Etap**. Na którym etapie guz zaczyna niszczyć granicę między nabłonkiem a tkanką pod nim? Dlaczego wykrycie zmiany przed tym etapem tak bardzo ułatwia leczenie?'
    state: { etap: 0 }
parts:
  - id: zdrowe
    name: Zdrowe komórki
    text: 'Dzielą się tylko wtedy, gdy trzeba zastąpić komórkę, która obumarła. Gdy stykają się z sąsiadkami, przestają się dzielić.'
  - id: zmieniona
    name: Komórka z mutacją
    text: 'Komórka z uszkodzonym genem kontrolującym podziały. Zwykle do powstania nowotworu potrzeba kilku takich mutacji w różnych genach.'
  - id: guz
    name: Guz
    text: 'Skupisko komórek, które dzielą się bez kontroli. Guz wielkości 1 cm zawiera około miliarda komórek.'
  - id: blona-podstawna
    name: Błona podstawna
    text: 'Cienka warstwa, na której leży nabłonek. Oddziela go od tkanki pod spodem. Guz złośliwy ją przerywa.'
  - id: naczynie
    name: Naczynie krwionośne
    text: 'Dostarcza tkance tlen i substancje odżywcze. Rosnący guz potrzebuje ich dużo, więc wrastają do niego nowe naczynia.'
  - id: przerzut
    name: Przerzut
    text: 'Komórka, która oderwała się od guza i przedostała do krwi. W innym narządzie może założyć nowy guz – przerzut.'
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, step: 1, value: 0 }
```

```callout
kind: definicja
title: Nowotwór
text: '**Nowotwór** to choroba, w której komórki dzielą się w sposób niekontrolowany. Jej przyczyną są mutacje w genach kontrolujących podziały komórkowe. Skupisko takich komórek tworzy **guz**.'
```

Nie każdy guz jest jednakowo groźny. **Nowotwór łagodny** rośnie powoli, nie wrasta w sąsiednie tkanki i nie daje przerzutów. Zwykle można go całkowicie usunąć. **Nowotwór złośliwy** rośnie szybciej, wrasta w otaczające tkanki i może dawać przerzuty. Nowotwory złośliwe nabłonka nazywamy **rakami**.

Nowotwory nie są zakaźne. Nie można się nimi zarazić od chorej osoby.

## Dlaczego nowotwory pojawiają się zwykle po latach?

Jedna mutacja zazwyczaj nie wystarczy. Żeby komórka całkowicie wymknęła się spod kontroli, potrzeba kilku mutacji w różnych genach. Takie zmiany gromadzą się powoli, często przez dziesiątki lat.

Dlatego nowotwory występują najczęściej u osób starszych. Z tego samego powodu liczy się to, na co narażamy swoje DNA przez całe życie – także w młodości.

## Czynniki sprzyjające nowotworom

Mutacje mogą powstać samorzutnie, np. przy błędzie kopiowania DNA. Wiele z nich wywołują jednak czynniki z otoczenia i sposób życia. Na część tych czynników mamy wpływ.

| czynnik | jak działa | przykłady nowotworów |
|---|---|---|
| **składniki dymu tytoniowego** | dziesiątki substancji rakotwórczych uszkadzają DNA komórek dróg oddechowych i innych narządów | rak płuca, krtani, jamy ustnej, pęcherza moczowego |
| **promieniowanie UV** (słońce, solarium) | uszkadza DNA komórek skóry | czerniak i inne nowotwory skóry |
| **promieniowanie X** (rentgenowskie) i inne promieniowanie jonizujące | w dużych dawkach rozrywa nici DNA | m.in. białaczki |
| **niewłaściwa dieta** | dużo przetworzonego mięsa, soli i potraw wędzonych, mało błonnika, warzyw i owoców | rak jelita grubego, żołądka |
| **niewłaściwy tryb życia** – mało ruchu, otyłość, alkohol | nadmiar tkanki tłuszczowej i alkohol zaburzają pracę komórek i sprzyjają uszkodzeniom DNA | rak jelita grubego, piersi, wątroby |
| **zanieczyszczenia środowiska** | rakotwórcze pyły i substancje ze smogu i spalin oraz włókna azbestu trafiają do płuc | rak płuca |
| **wirus HPV** | wnika do komórek nabłonka i wyłącza w nich hamulce podziałów | rak szyjki macicy, gardła i inne |

```callout
kind: uwaga
title: Prześwietlenie u lekarza
text: 'Jedno zdjęcie rentgenowskie, np. zęba czy ręki, daje bardzo małą dawkę promieniowania. Lekarz zleca je wtedy, gdy korzyść z badania jest dużo większa niż ryzyko. Podczas zdjęcia osłania się części ciała, których się nie bada. Osoba, która wykonuje zdjęcie, wychodzi z pokoju, bo pracuje przy promieniowaniu codziennie.'
```

Nowotworom sprzyjają też czynniki, na które nie mamy wpływu: wiek i odziedziczone mutacje w niektórych genach. Osoby z rodzin, w których nowotwory występowały często, lekarz może skierować na wcześniejsze badania.

## Jak zmniejszyć ryzyko? Profilaktyka i badania

Zalecenia lekarzy, zebrane m.in. w **Europejskim kodeksie walki z rakiem**, wynikają wprost z tych czynników ryzyka.

```steps
title: Profilaktyka nowotworów
steps:
  - icon: 🚭
    title: Bez tytoniu
    text: 'Nie pal papierosów ani e-papierosów i unikaj dymu z cudzych papierosów. To najważniejsza zasada – dym odpowiada za dużą część wszystkich nowotworów.'
  - icon: 🧴
    title: Ochrona przed słońcem
    text: 'Unikaj oparzeń słonecznych, w południe szukaj cienia, używaj kremu z filtrem i nie korzystaj z solarium.'
  - icon: 🥦
    title: Jedzenie i ruch
    text: 'Jedz dużo warzyw, owoców i produktów pełnoziarnistych, mało przetworzonego mięsa i soli. Ruszaj się codziennie i dbaj o prawidłową masę ciała. Nie pij alkoholu.'
  - icon: 💉
    title: Szczepienia
    text: 'Szczepienie przeciw HPV chroni przed większością raków szyjki macicy i przed częścią innych nowotworów. Szczepienie przeciw WZW typu B chroni przed rakiem wątroby wywołanym przez ten wirus.'
  - icon: 🔍
    title: Badania i obserwacja ciała
    text: 'Dorośli w określonym wieku są zapraszani na bezpłatne badania przesiewowe, np. cytologię, mammografię, kolonoskopię. Każdy może obserwować swoją skórę i ciało.'
done: Rozumiem
```

**Badania przesiewowe** wykonuje się u osób, które nie mają żadnych objawów. Ich celem jest wykrycie nowotworu albo zmiany przedrakowej, zanim guz wrośnie w tkanki i da przerzuty. Wtedy leczenie jest najskuteczniejsze – wiele nowotworów wykrytych wcześnie udaje się całkowicie wyleczyć.

Do lekarza warto pójść, gdy zauważysz: nowy guzek pod skórą; znamię, które rośnie, zmienia kolor lub krwawi; ranę, która się nie goi; długotrwały kaszel albo chrypkę; niewyjaśnione chudnięcie. Zwykle takie objawy mają inną, niegroźną przyczynę, ale sprawdzić to może tylko lekarz.

Jak rozpoznawać niepokojące znamiona i jakie badania przesiewowe istnieją, przeczytasz w lekcji [Profilaktyka – zdrowie na lata](/lekcja/pp2025-sp-7-biologia/profilaktyka).

## Poćwicz

```match
title: Czynnik ryzyka i nowotwór
pairs:
  - { left: 'palenie papierosów', right: 'rak płuca' }
  - { left: 'oparzenia słoneczne i solarium', right: 'czerniak skóry' }
  - { left: 'zakażenie wirusem HPV', right: 'rak szyjki macicy' }
  - { left: 'dieta uboga w błonnik, bogata w przetworzone mięso', right: 'rak jelita grubego' }
```

```reveal
title: Zadanie 1 – dlaczego w starszym wieku?
prompt: 'Nowotwory występują najczęściej u osób po 60. roku życia. Wyjaśnij, dlaczego tak jest, używając pojęć: mutacja, gen kontrolujący podziały.'
hint: 'Ile mutacji zwykle potrzeba, żeby komórka zaczęła dzielić się bez kontroli? Jak szybko się one gromadzą?'
answer: 'Żeby komórka zaczęła dzielić się bez kontroli, zwykle potrzeba kilku mutacji w różnych genach kontrolujących podziały. Mutacje powstają rzadko i gromadzą się w komórkach powoli – przez całe życie. Im dłużej żyjemy, tym większe prawdopodobieństwo, że w jednej komórce zbierze się ich tyle, by powstał nowotwór.'
```

```reveal
title: Zadanie 2 – opalenizna z solarium
prompt: 'Julka chce przed wakacjami „przygotować skórę” w solarium, żeby potem nie poparzyć się na słońcu. Oceń ten pomysł z punktu widzenia biologii.'
hint: 'Jakie promieniowanie wytwarzają lampy w solarium i co robi z DNA komórek skóry?'
answer: 'To zły pomysł. Lampy w solarium wytwarzają promieniowanie UV, które uszkadza DNA komórek skóry. Opalenizna jest reakcją obronną skóry na to uszkodzenie, a nie ochroną przed nim. Każda wizyta w solarium zwiększa ryzyko czerniaka i innych nowotworów skóry. Skórę przed słońcem chronią cień, ubranie, nakrycie głowy i krem z filtrem.'
```

## Sprawdź się

```quiz
title: Nowotwory
questions:
  - question: Co jest bezpośrednią przyczyną powstania nowotworu?
    options:
      - { text: 'mutacje w genach kontrolujących podziały komórek', correct: true }
      - { text: 'zakażenie bakteriami od chorej osoby', feedback: 'Nowotwory nie są zakaźne. Powstają z własnych komórek organizmu, w których doszło do mutacji.' }
      - { text: 'zbyt wolne podziały komórek', feedback: 'Jest odwrotnie – komórki nowotworu dzielą się bez kontroli, gdy nie powinny.' }
  - question: Czym nowotwór złośliwy różni się od łagodnego?
    options:
      - { text: 'Wrasta w sąsiednie tkanki i może dawać przerzuty.', correct: true }
      - { text: 'Jego komórki w ogóle się nie dzielą.', feedback: 'W obu rodzajach nowotworów komórki dzielą się bez kontroli.' }
      - { text: 'Zawsze jest mniejszy od łagodnego.', feedback: 'O złośliwości decyduje wrastanie w tkanki i przerzuty, a nie wielkość.' }
  - question: 'Zaznacz wszystkie czynniki, które sprzyjają powstawaniu nowotworów.'
    multiple: true
    options:
      - { text: 'dym tytoniowy', correct: true }
      - { text: 'promieniowanie UV z solarium', correct: true }
      - { text: 'zakażenie wirusem HPV', correct: true }
      - { text: 'codzienna aktywność fizyczna', feedback: 'Ruch zmniejsza ryzyko niektórych nowotworów, np. raka jelita grubego.' }
  - question: Jak działa szczepienie przeciw HPV w profilaktyce nowotworów?
    options:
      - { text: 'Chroni przed zakażeniem wirusem, który może wyłączyć hamulce podziałów w komórkach nabłonka.', correct: true }
      - { text: 'Niszczy komórki nowotworowe, które już powstały.', feedback: 'Szczepionka nie leczy nowotworu. Chroni przed zakażeniem HPV, zanim do niego dojdzie.' }
      - { text: 'Chroni przed promieniowaniem UV.', feedback: 'Przed UV chronią cień, ubranie i krem z filtrem. Szczepionka chroni przed wirusem HPV.' }
  - question: Po co wykonuje się badania przesiewowe u osób bez objawów?
    options:
      - { text: 'Żeby wykryć nowotwór lub zmianę przedrakową wcześnie, gdy leczenie jest najskuteczniejsze.', correct: true }
      - { text: 'Żeby zarazić organizm słabą postacią nowotworu i uodpornić go.', feedback: 'Badania niczego nie wprowadzają do organizmu. Służą wczesnemu wykryciu zmian.' }
      - { text: 'Bo nowotwór zawsze od razu daje wyraźne objawy.', feedback: 'Jest odwrotnie – wiele nowotworów długo nie daje objawów. Dlatego bada się osoby, które czują się zdrowo.' }
```

## Podsumowanie

- Zdrowe komórki dzielą się tylko wtedy, gdy trzeba. Pilnują tego **geny kontrolujące podziały**.
- **Nowotwór** powstaje, gdy mutacje uszkodzą te geny i komórka zaczyna dzielić się bez kontroli. Z jednej zmienionej komórki powstaje **guz**.
- **Nowotwór złośliwy** wrasta w sąsiednie tkanki i może dawać **przerzuty** – jego komórki z krwią lub limfą przedostają się do innych narządów.
- Rozwojowi nowotworów sprzyjają m.in. dym tytoniowy, promieniowanie UV i X, niewłaściwa dieta, mało ruchu, otyłość, alkohol, zanieczyszczenia środowiska i wirus HPV.
- Profilaktyka to życie bez dymu tytoniowego, ochrona przed słońcem, zdrowa dieta i ruch, szczepienia (HPV, WZW B) oraz badania przesiewowe – nowotwór wykryty wcześnie często daje się wyleczyć.
