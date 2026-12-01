---
title: "Zielne, krzewinki, krzewy i drzewa. Nasze drzewa liściaste"
requirements: ["II.4.4.a", "II.4.4.f"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz roślinę zielną, krzewinkę, krzew i drzewo,'
  - 'rozpoznasz dąb, buk, brzozę, lipę, klon, olchę i jesion po liściach, owocach i korze,'
  - 'posłużysz się kluczem do oznaczania drzew liściastych,'
  - 'wyjaśnisz, dlaczego kasztanowiec nie jest drzewem rodzimym.'
keywords: [rośliny okrytonasienne, roślina zielna, krzewinka, krzew, drzewo, pień, korona, liść pojedynczy, liść złożony, dąb, buk, brzoza, lipa, klon, olcha, jesion, kasztanowiec]
---

## Mniszek, borówka, leszczyna i dąb

Na skraju lasu rosną obok siebie cztery rośliny okrytonasienne: mniszek, borówka czarna, leszczyna i dąb. Wszystkie mają kwiaty i owoce. A jednak wyglądają zupełnie inaczej.

Różni je przede wszystkim **pęd** – łodyga z liśćmi. U jednych roślin jest miękki i zielony. U innych z czasem twardnieje i zamienia się w drewno. Mówimy wtedy, że pęd **drewnieje**.

## Cztery formy roślin

```scene
model: biologia/drzewa-rodzime
title: 'Cztery formy roślin okrytonasiennych'
caption: 'Rysunki nie w skali – prawdziwą wysokość podano pod każdą rośliną. Kliknij roślinę, żeby przeczytać opis.'
height: 460
start: steps
params: { widok: formy, drewno: false }
controls:
  - { id: drewno, label: Pokaż zdrewniałe pędy, type: toggle, value: false }
steps:
  - title: Roślina zielna
    text: '**Mniszek** ma miękkie, zielone pędy, które nie drewnieją. Jesienią jego liście obumierają, a zimę przetrwa korzeń w ziemi. To **roślina zielna**.'
    focus: zielna
    state: { drewno: false }
  - title: Krzewinka
    text: '**Borówka czarna** sięga najwyżej do kolan. Jej pędy drewnieją i rozgałęziają się tuż przy ziemi. To **krzewinka**.'
    focus: krzewinka
    state: { drewno: false }
  - title: Krzew
    text: '**Leszczyna** ma kilka zdrewniałych pędów, które wyrastają prosto z ziemi. Nie ma jednego pnia. To **krzew**.'
    focus: krzew
    state: { drewno: false }
  - title: Drzewo
    text: '**Dąb** ma jeden gruby, zdrewniały **pień**. Wysoko nad ziemią gałęzie tworzą **koronę**. To **drzewo**.'
    focus: drzewo
    state: { drewno: false }
  - title: Co drewnieje?
    text: 'Zdrewniałe pędy są teraz podświetlone. Drewnieją pędy krzewinki, krzewu i drzewa. Tylko roślina zielna ma pędy miękkie przez całe życie.'
    state: { drewno: true }
parts:
  - id: zielna
    name: Roślina zielna
    text: 'Pędy miękkie i zielone, nie drewnieją. Np. mniszek, koniczyna, pszenica, pokrzywa.'
  - id: krzewinka
    name: Krzewinka
    text: 'Niska, do około pół metra. Pędy zdrewniałe, rozgałęzione przy ziemi. Np. borówka czarna, borówka brusznica, wrzos.'
  - id: krzew
    name: Krzew
    text: 'Kilka zdrewniałych pędów wyrasta od ziemi; brak jednego pnia. Np. leszczyna, dzika róża, bez czarny, kalina.'
  - id: drzewo
    name: Drzewo
    text: 'Jeden zdrewniały pień i korona. Np. dąb, lipa, brzoza, jabłoń.'
```

| forma | pęd | wysokość | przykłady |
|---|---|---|---|
| roślina zielna | miękki, zielony | zwykle do 1–2 m | mniszek, koniczyna, pszenica, pokrzywa |
| krzewinka | zdrewniały, rozgałęziony przy ziemi | do około 0,5 m | borówka czarna, borówka brusznica, wrzos |
| krzew | kilka zdrewniałych pędów od ziemi, bez pnia | zwykle 1–5 m | leszczyna, dzika róża, bez czarny, kalina |
| drzewo | jeden zdrewniały pień i korona | zwykle kilka–kilkadziesiąt metrów | dąb, lipa, brzoza, jabłoń |

```callout
kind: zapamietaj
title: 'Dwa pytania wystarczą'
text: 'Czy pęd drewnieje? Nie – **roślina zielna**. Tak – zapytaj, jak rośnie. Niska, rozgałęziona przy ziemi – **krzewinka**. Kilka pędów od ziemi – **krzew**. Jeden pień i korona – **drzewo**.'
```

## Liść – najlepsza wskazówka

Drzewa liściaste najłatwiej rozpoznać po liściach. Zanim sięgniesz po klucz, poznaj kilka słów, którymi opisuje się liść.

```steps
title: 'Jak opisać liść?'
steps:
  - title: 'Pojedynczy czy złożony?'
    text: 'Liść **pojedynczy** ma na ogonku jedną blaszkę, czyli płaską, zieloną część liścia. Liść **złożony** składa się z wielu listków na wspólnym ogonku.'
  - title: 'Dłoniasty czy pierzasty?'
    text: 'Listki liścia złożonego mogą wyrastać z jednego miejsca, jak palce dłoni – liść **dłoniasty**. Mogą też wyrastać parami wzdłuż wspólnego ogonka, jak w piórze – liść **pierzasty**.'
  - title: 'Klapy'
    text: 'Blaszka może być podzielona na **klapy** – duże wypustki z wcięciami między nimi. Klapy bywają zaokrąglone albo zakończone ostrymi ząbkami.'
  - title: 'Kształt i brzeg'
    text: 'Niepodzielona blaszka może być sercowata, trójkątna, jajowata albo okrągła. Jej brzeg bywa gładki albo ząbkowany.'
done: 'Rozumiem'
```

## Klucz do drzew liściastych

```scene
model: biologia/drzewa-rodzime
title: 'Klucz do drzew liściastych'
caption: 'Rysunki schematyczne, nie w skali: po lewej liść, po prawej owoc, pod nim pasek kory. Kasztanowiec jest w kluczu, bo rośnie w wielu miastach, choć nie jest drzewem rodzimym.'
height: 520
start: steps
markers: false
params: { widok: klucz, grupa: lisciaste, okaz: auto, sciezka: "" }
controls:
  - id: okaz
    label: Okaz
    type: choice
    value: auto
    options:
      - { value: auto, label: wszystkie }
      - { value: dab, label: dąb }
      - { value: klon, label: klon }
      - { value: lipa, label: lipa }
      - { value: brzoza, label: brzoza }
      - { value: buk, label: buk }
      - { value: olcha, label: olcha }
      - { value: jesion, label: jesion }
      - { value: kasztanowiec, label: kasztanowiec }
steps:
  - title: Osiem drzew
    text: 'Oto liście, owoce i kora ośmiu drzew. Klucz zaczyna od pytania o liść: pojedynczy czy złożony?'
    state: { okaz: auto, sciezka: "" }
  - title: Liście złożone
    text: 'Z wielu listków składają się liście kasztanowca i jesionu. Różni je ułożenie listków.'
    state: { okaz: auto, sciezka: "zlozony" }
  - title: Klapy
    text: 'Wśród liści pojedynczych klapy mają dąb i klon. Dąb ma klapy zaokrąglone, klon – zakończone ostrymi ząbkami.'
    state: { okaz: auto, sciezka: "pojedynczy/klapy" }
  - title: Kształt blaszki
    text: 'Zostały liście bez klap: lipy, brzozy, buka i olchy. Teraz decyduje kształt blaszki.'
    state: { okaz: auto, sciezka: "pojedynczy/cala" }
  - title: Twoja kolej
    text: 'Teraz rozpoznaj jedno drzewo. Odpowiadaj na pytania klucza samodzielnie, a na końcu porównaj owoc i korę z rysunkiem. Potem wybierz pod sceną inny okaz.'
    state: { okaz: olcha, sciezka: "" }
parts:
  - id: okaz
    name: Okazy
    text: 'Liść, owoc i kora każdego drzewa. Świeci cecha, o którą pyta klucz.'
  - id: pytanie
    name: Pytanie klucza
    text: 'Jedno pytanie o jedną cechę liścia.'
  - id: wynik
    name: Karta gatunku
    text: 'Nazwa drzewa i cechy liścia, owocu i kory.'
```

## Liść, owoc, kora

| drzewo | liść | owoc | kora |
|---|---|---|---|
| dąb szypułkowy | zaokrąglone klapy, bardzo krótki ogonek | żołędzie na długiej szypułce | gruba, głęboko spękana |
| klon zwyczajny | pięć klap z ostrymi ząbkami | dwa zrośnięte skrzydlaki (owoce ze skrzydełkami) | szara, drobno spękana |
| lipa drobnolistna | sercowaty, drobno ząbkowany | kuliste orzeszki pod jasnym skrzydełkiem | szara, płytko spękana |
| brzoza brodawkowata | trójkątny, podwójnie ząbkowany | drobne orzeszki ze skrzydełkami w kotkach | biała, u dołu czarno spękana |
| buk zwyczajny | jajowaty, brzeg gładki z rzęskami | trójkanciaste orzeszki w kolczastej okrywie | gładka, srebrzystoszara |
| olcha czarna | okrągły, na szczycie wcięty | drobne orzeszki w zdrewniałych „szyszeczkach” | ciemna, spękana w płytki |
| jesion wyniosły | pierzasty, z 7–13 listków | pojedyncze skrzydlaki w pękach | szara, spękana w siateczkę |

```callout
kind: ciekawostka
title: 'Kasztanowiec – obcy, ale znajomy'
text: 'Kasztanowiec pochodzi z Półwyspu Bałkańskiego. Do Polski przywieziono go kilkaset lat temu i dziś rośnie w wielu parkach i przy ulicach. Nie jest jednak drzewem **rodzimym** – takim, które rosło u nas samo, bez pomocy człowieka. Jego błyszczące nasiona to nie kasztany jadalne – są trujące dla ludzi.'
```

```reveal
title: 'Zadanie – jesienny spacer'
prompt: 'W parku Marek podniósł liść z pięcioma ostrymi klapami i parę połączonych skrzydlaków. Obok leżały żołędzie. Pod jakimi drzewami spacerował? Uzasadnij.'
hint: 'Przypomnij sobie, które drzewo ma liście z ostrymi klapami i skrzydlaki, a które – żołędzie.'
answer: 'Liść z pięcioma ostrymi klapami i para skrzydlaków to **klon zwyczajny**. Żołędzie to owoce **dębu**. Marek spacerował pod klonem i dębem.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o formy roślin i drzewa liściaste'
questions:
  - question: 'Borówka czarna jest niska, a jej pędy drewnieją i rozgałęziają się przy ziemi. Jaką formą rośliny jest?'
    options:
      - text: 'krzewinką'
        correct: true
      - text: 'rośliną zielną'
        feedback: 'Pędy rośliny zielnej nie drewnieją.'
      - text: 'drzewem'
        feedback: 'Drzewo ma jeden wysoki pień i koronę.'
  - question: 'Czym krzew różni się od drzewa?'
    options:
      - text: 'Krzew ma kilka zdrewniałych pędów od ziemi, a drzewo – jeden pień.'
        correct: true
      - text: 'Pędy krzewu nie drewnieją.'
        feedback: 'Pędy krzewu drewnieją, tak samo jak pień drzewa.'
      - text: 'Krzew nie ma kwiatów.'
        feedback: 'Wiele krzewów kwitnie, np. dzika róża i bez czarny.'
  - question: 'Liść jest złożony z siedmiu listków, które wyrastają z jednego miejsca jak palce dłoni. Jakie to drzewo?'
    options:
      - text: 'kasztanowiec'
        correct: true
      - text: 'jesion'
        feedback: 'Jesion też ma liść złożony, ale pierzasty – listki wyrastają parami wzdłuż wspólnego ogonka.'
      - text: 'klon'
        feedback: 'Liść klonu jest pojedynczy, tylko podzielony na klapy.'
  - question: 'Drzewo ma białą korę z czarnymi spękaniami u dołu pnia. Jakie to drzewo?'
    options:
      - text: 'brzoza'
        correct: true
      - text: 'buk'
        feedback: 'Buk ma gładką, srebrzystoszarą korę.'
      - text: 'olcha'
        feedback: 'Kora olchy jest ciemna, spękana w płytki.'
  - question: 'Zaznacz wszystkie drzewa rodzime.'
    multiple: true
    options:
      - text: 'dąb szypułkowy'
        correct: true
      - text: 'lipa drobnolistna'
        correct: true
      - text: 'olcha czarna'
        correct: true
      - text: 'kasztanowiec zwyczajny'
        feedback: 'Kasztanowiec przywieziono z Półwyspu Bałkańskiego – nie jest drzewem rodzimym.'
```

## Podsumowanie

- Rośliny okrytonasienne mają cztery formy: **rośliny zielne** (pędy nie drewnieją), **krzewinki** (niskie, zdrewniałe, rozgałęzione przy ziemi), **krzewy** (kilka zdrewniałych pędów od ziemi) i **drzewa** (jeden pień i korona).
- Drzewa liściaste najłatwiej rozpoznać po **liściach**: pojedynczych albo złożonych, z klapami albo bez, o różnym kształcie i brzegu.
- **Dąb** ma liście z zaokrąglonymi klapami i żołędzie, **klon** – ostre klapy i skrzydlaki, **lipa** – sercowate liście, **brzoza** – trójkątne liście i białą korę.
- **Buk** ma jajowate liście i gładką szarą korę, **olcha** – okrągłe liście z wcięciem i „szyszeczki”, **jesion** – liście pierzaste.
- **Kasztanowiec** często rośnie w miastach, ale nie jest drzewem rodzimym – pochodzi z Bałkanów.
