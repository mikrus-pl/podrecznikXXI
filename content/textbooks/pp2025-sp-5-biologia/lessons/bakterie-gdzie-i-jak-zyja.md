---
title: "Bakterie – gdzie żyją i jak żyją?"
requirements: ["II.3.1", "II.3.2"]
minutes: 45
status: szkic
goals:
  - 'wymienisz miejsca, w których żyją bakterie,'
  - 'rozpoznasz podstawowe kształty bakterii,'
  - 'opiszesz, jak bakterie się odżywiają i oddychają,'
  - 'wyjaśnisz, jak bakterie się rozmnażają i po co tworzą przetrwalniki.'
keywords: [bakterie, ziarniaki, pałeczki, przecinkowce, krętki, samożywność, cudzożywność, oddychanie tlenowe, oddychanie beztlenowe, fermentacja, podział komórki, przetrwalnik]
---

## Niewidoczni sąsiedzi

Weź do ręki garść ziemi z ogrodu. Wygląda na martwą, a żyją w niej setki milionów bakterii – w każdym gramie. Bakterie są tak małe, że kilkaset ułożonych jedna za drugą zmieściłoby się na odcinku jednego milimetra.

Bakteria to **jedna komórka bez jądra**. Jej DNA leży wprost w cytoplazmie. Z zewnątrz komórkę chroni ściana komórkowa. To już znasz z lekcji o komórkach i królestwach.

## Gdzie żyją bakterie?

Krócej byłoby wymienić miejsca, w których ich nie ma.

```steps
title: 'Bakterie są prawie wszędzie'
steps:
  - icon: 🌱
    title: 'W glebie'
    text: 'Najwięcej bakterii żyje w żyznej glebie. Rozkładają tam opadłe liście i szczątki zwierząt.'
  - icon: 💧
    title: 'W wodzie'
    text: 'Żyją w jeziorach, rzekach, morzach, a nawet w kropli wody z kałuży.'
  - icon: 🌬️
    title: 'W powietrzu'
    text: 'Unoszą się razem z kurzem i kropelkami wody. Osiadają na meblach, klamkach i rękach.'
  - icon: 🧍
    title: 'Na nas i w nas'
    text: 'Żyją na skórze, w jamie ustnej i w jelitach. W jelicie grubym człowieka jest ich mniej więcej tyle, ile całe ciało ma własnych komórek – kilkadziesiąt bilionów.'
  - icon: 🧀
    title: 'W jedzeniu'
    text: 'Są w jogurcie, kefirze, serze i kiszonych ogórkach. Bywają też w jedzeniu, które się psuje.'
  - icon: 🌋
    title: 'W miejscach ekstremalnych'
    text: 'Niektóre żyją w gorących źródłach o temperaturze ponad 70 °C, w lodzie i na dnie oceanów, gdzie nie dociera światło.'
done: 'Rozumiem'
```

## Jak wyglądają bakterie?

Pod mikroskopem bakterie mają kilka typowych kształtów. Po kształcie naukowcy je rozpoznają i nazywają.

```scene
model: biologia/bakterie-podzial
title: 'Kształty bakterii'
caption: 'Bakterie ogromnie powiększone – w rzeczywistości mają zwykle od jednej do kilku tysięcznych części milimetra. Kliknij kształt, żeby przeczytać opis.'
height: 460
start: explore
params: { widok: ksztalty }
parts:
  - id: ziarniaki
    name: Ziarniaki
    text: 'Kuliste. Żyją pojedynczo, w parach, w łańcuszkach (paciorkowce) albo w gronach (gronkowce).'
  - id: paleczki
    name: Pałeczki
    text: 'Wydłużone, jak krótkie pałeczki. Należą tu np. pałeczki kwasu mlekowego z jogurtu i salmonella. Niektóre mają **wić** – długą nitkę, dzięki której się poruszają.'
  - id: przecinkowce
    name: Przecinkowce
    text: 'Wygięte jak przecinek. Często mają wić.'
  - id: kretki
    name: Krętki
    text: 'Długie i spiralne jak sprężyna. Krętkiem jest np. bakteria, która wywołuje boreliozę.'
```

## Jak bakterie się odżywiają?

Większość bakterii jest **cudzożywna** – pobiera gotowe substancje z otoczenia. Bakterie cudzożywne zdobywają pokarm na trzy sposoby.

- Jedne **rozkładają martwe szczątki**: liście, drewno, ciała zwierząt. Żyją z tego, co zostało po innych.
- Inne żyją **w żywym organizmie i mu szkodzą**. To bakterie chorobotwórcze.
- Jeszcze inne **współpracują** z organizmem, w którym żyją – z gospodarzem. Bakterie w naszych jelitach dostają od nas pokarm, a w zamian pomagają trawić i chronią przed szkodliwymi drobnoustrojami.

Niektóre bakterie są **samożywne**. Sinice mają zielony barwnik i prowadzą fotosyntezę, tak jak rośliny – choć nie mają chloroplastów.

## Jak bakterie oddychają?

Oddychanie to uwalnianie energii z pokarmu. Bakterie robią to na dwa sposoby.

**Bakterie tlenowe** potrzebują tlenu, tak jak my. Żyje ich mnóstwo w przewiewnej glebie i w wodzie.

**Bakterie beztlenowe** uwalniają energię bez tlenu. Dla wielu z nich tlen jest nawet trujący. Żyją w mule na dnie stawu, głęboko w ziemi albo w jelitach.

```callout
kind: ciekawostka
title: 'Bakterie w kiszonce'
text: 'W słoiku z kiszonymi ogórkami prawie nie ma tlenu. Bakterie kwasu mlekowego uwalniają tam energię z cukrów bez tlenu – to **fermentacja**. Powstaje kwas mlekowy, który nadaje ogórkom kwaśny smak i chroni je przed zepsuciem.'
```

## Jak bakterie się rozmnażają?

Bakteria rozmnaża się, **dzieląc się na dwie**. Najpierw rośnie, potem podwaja swoje DNA. Na koniec komórka przewęża się w połowie i rozdziela na dwie jednakowe komórki potomne.

```scene
model: biologia/bakterie-podzial
title: 'Co 20 minut – dwa razy więcej'
caption: 'Tak szybko dzieli się np. pałeczka okrężnicy w najlepszych warunkach: w cieple i z dużą ilością pokarmu. Kolory i rozmiary są umowne.'
height: 480
start: steps
params: { widok: podzial, minuty: 0 }
controls:
  - { id: minuty, label: Czas, type: slider, min: 0, max: 120, step: 1, value: 0, unit: " min" }
steps:
  - title: Jedna bakteria
    text: 'Na początku jest jedna bakteria. Różowa nitka to jej DNA.'
    focus: komorka
    state: { minuty: 0 }
  - title: Rośnie i podwaja DNA
    text: 'Bakteria pobiera pokarm i rośnie. Gdy jest dość duża, jej **DNA się podwaja**. Każda z dwóch przyszłych komórek dostanie jedną kopię.'
    focus: dna
    state: { minuty: 9 }
  - title: Przewężenie
    text: 'W połowie długości komórki tworzy się **przewężenie**. Ściana i błona wrastają do wnętrza.'
    focus: przewezenie
    state: { minuty: 15 }
  - title: Dwie komórki
    text: 'Po około 20 minutach z jednej bakterii powstają dwie. Każda może od razu rosnąć i znów się dzielić.'
    focus: licznik
    state: { minuty: 20 }
  - title: Godzina
    text: 'Po godzinie bakterie podzieliły się trzy razy: 1 → 2 → 4 → 8.'
    focus: licznik
    state: { minuty: 60 }
  - title: Twoja kolej
    text: 'Kliknij „Odtwarzaj” w scenie albo przesuwaj suwak czasu. Obserwuj, jak szybko przybywa bakterii z każdym podziałem.'
    state: { minuty: 60 }
parts:
  - id: komorka
    name: Komórka bakterii
    text: 'Jedna komórka bez jądra, ze ścianą komórkową.'
  - id: dna
    name: DNA
    text: 'Informacja o budowie i działaniu bakterii. Przed podziałem się podwaja.'
  - id: przewezenie
    name: Przewężenie
    text: 'Miejsce, w którym komórka rozdziela się na dwie.'
  - id: licznik
    name: Liczba bakterii
    text: 'Po każdym podziale bakterii jest dwa razy więcej.'
```

```reveal
title: 'Zadanie – ile bakterii po trzech godzinach?'
prompt: 'Bakteria w ciepłym mleku dzieli się co 20 minut. Ile bakterii powstanie z jednej w ciągu 3 godzin?'
hint: 'Najpierw policz, ile razy bakterie zdążą się podzielić. Potem podwajaj.'
idea: 'Trzy godziny to $180$ minut. Co $20$ minut bakterii jest dwa razy więcej – policz podziały, a potem tyle razy podwój.'
steps:
  - eq: '180 : 20 = 9'
    op: 'Dziewięć razy podwajamy'
  - eq: '1 \to 2 \to 4 \to 8 \to 16 \to 32 \to 64 \to 128 \to 256 \to 512'
final: '\text{po 3 godzinach: } 512 \text{ bakterii}'
```

Gdyby bakterie dzieliły się tak przez 10 godzin, z jednej powstałoby ponad miliard. Dlaczego więc nie zalały Ziemi? Bo szybko kończą się im pokarm i miejsce. Gromadzą się też ich własne odpady, które im szkodzą. Poza tym wiele bakterii zjadają pantofelki i inne organizmy.

## Przetrwalniki – sposób na trudne czasy

Co robi bakteria, gdy przychodzi susza albo mróz? Niektóre pałeczki, zwane **laseczkami**, tworzą wtedy **przetrwalnik**.

```scene
model: biologia/bakterie-podzial
title: 'Przetrwalnik'
caption: 'Schemat, kolory umowne. Przełączaj warunki pod sceną.'
height: 460
start: steps
params: { widok: przetrwalnik, warunki: dobre }
controls:
  - id: warunki
    label: Warunki
    type: choice
    value: dobre
    options:
      - { value: dobre, label: dobre }
      - { value: zle, label: złe }
steps:
  - title: Dobre warunki
    text: 'Jest woda, ciepło i pokarm. Laseczka żyje, rośnie i dzieli się.'
    focus: komorka
    state: { warunki: dobre }
  - title: Złe warunki
    text: 'Przychodzi susza, mróz albo brak pokarmu. W środku komórki powstaje **przetrwalnik** – kawałek cytoplazmy z DNA w bardzo grubej osłonie. Reszta komórki zanika.'
    focus: przetrwalnik
    state: { warunki: zle }
  - title: Czekanie
    text: 'Przetrwalnik nie odżywia się i prawie nie oddycha. Może przetrwać wiele lat. Niektóre wytrzymują nawet gotowanie.'
    focus: przetrwalnik
    state: { warunki: zle }
  - title: Powrót
    text: 'Gdy warunki się poprawią, z przetrwalnika wyrasta nowa bakteria. Przełącz warunki na „dobre” i zobacz.'
    state: { warunki: zle }
parts:
  - id: warunki
    name: Warunki
    text: 'Dobre: woda, ciepło, pokarm. Złe: susza, mróz, brak pokarmu.'
  - id: komorka
    name: Komórka bakterii
    text: 'Laseczka – pałeczkowata bakteria, która potrafi wytworzyć przetrwalnik.'
  - id: przetrwalnik
    name: Przetrwalnik
    text: 'Forma przetrwania z grubą osłoną. W środku jest DNA i trochę cytoplazmy.'
```

```callout
kind: zapamietaj
title: 'Przetrwalnik to nie rozmnażanie'
text: 'Z jednej bakterii powstaje **jeden** przetrwalnik, a z niego znów **jedna** bakteria. Bakterii nie przybywa. Przetrwalnik służy do przetrwania trudnych warunków, a bakterie rozmnażają się przez **podział**.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o życie bakterii'
questions:
  - question: 'Gdzie żyją bakterie?'
    options:
      - text: 'Prawie wszędzie: w glebie, wodzie, powietrzu, w organizmach i w jedzeniu.'
        correct: true
      - text: 'Tylko w brudnych miejscach.'
        feedback: 'Bakterie są także w czystej wodzie, w powietrzu, w jogurcie i w naszych jelitach.'
      - text: 'Tylko w ciałach chorych ludzi i zwierząt.'
        feedback: 'Większość bakterii nie wywołuje chorób. Najwięcej żyje w glebie.'
  - question: 'Bakteria ma kształt sprężyny. Jak nazywamy takie bakterie?'
    options:
      - text: 'krętki'
        correct: true
      - text: 'ziarniaki'
        feedback: 'Ziarniaki są kuliste.'
      - text: 'pałeczki'
        feedback: 'Pałeczki są wydłużone i proste.'
  - question: 'Jak rozmnażają się bakterie?'
    options:
      - text: 'Dzielą się na dwie komórki potomne.'
        correct: true
      - text: 'Tworzą przetrwalniki.'
        feedback: 'Z jednej bakterii powstaje jeden przetrwalnik – bakterii nie przybywa. To sposób na przetrwanie, nie na rozmnażanie.'
      - text: 'Składają jaja.'
        feedback: 'Bakteria to jedna komórka – dzieli się na dwie.'
  - question: 'Zaznacz wszystkie zdania prawdziwe o oddychaniu bakterii.'
    multiple: true
    options:
      - text: 'Niektóre bakterie potrzebują tlenu.'
        correct: true
      - text: 'Niektóre bakterie żyją bez tlenu.'
        correct: true
      - text: 'Bakterie kwasu mlekowego w kiszonce uwalniają energię bez tlenu.'
        correct: true
      - text: 'Wszystkie bakterie giną bez tlenu.'
        feedback: 'Bakterie beztlenowe żyją bez tlenu, a dla wielu z nich tlen jest wręcz trujący.'
  - question: 'Po co niektórym bakteriom przetrwalniki?'
    options:
      - text: 'Żeby przetrwać suszę, mróz i inne trudne warunki.'
        correct: true
      - text: 'Żeby szybciej się rozmnażać.'
        feedback: 'Z jednej bakterii powstaje tylko jeden przetrwalnik.'
      - text: 'Żeby prowadzić fotosyntezę.'
        feedback: 'Przetrwalnik prawie nic nie robi – czeka na lepsze warunki.'
```

## Podsumowanie

- Bakterie żyją **prawie wszędzie**: w glebie, wodzie, powietrzu, w jedzeniu, na skórze i w jelitach, a nawet w gorących źródłach i w lodzie.
- Bakterie mają różne kształty: **ziarniaki**, **pałeczki**, **przecinkowce** i **krętki**.
- Większość bakterii jest **cudzożywna**: rozkłada szczątki, wywołuje choroby albo współpracuje z gospodarzem. Niektóre, np. sinice, są **samożywne**.
- Bakterie **tlenowe** oddychają z udziałem tlenu, a **beztlenowe** uwalniają energię bez tlenu.
- Bakterie rozmnażają się przez **podział** komórki na dwie. W trudnych warunkach niektóre tworzą **przetrwalniki**.
