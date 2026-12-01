---
title: "Grzyby – ani rośliny, ani zwierzęta"
requirements: ["II.5.1", "II.5.2", "II.5.3"]
minutes: 45
status: szkic
goals:
  - 'opiszesz budowę grzyba kapeluszowego: grzybnię, strzępki i owocnik,'
  - 'wymienisz cechy, po których rozpoznasz grzyba,'
  - 'porównasz grzyby jednokomórkowe i wielokomórkowe,'
  - 'wskażesz miejsca, w których żyją grzyby, także grzyby porostowe.'
keywords: [grzyby, strzępka, grzybnia, owocnik, kapelusz, trzon, blaszki, rurki, zarodniki, chityna, drożdże, pączkowanie, pleśń, porost, plecha]
---

## Co zbiera grzybiarz?

Jest wrzesień, po ciepłym deszczu. Grzybiarz znajduje pod sosną borowika i ostrożnie wykręca go z ziemi. Ma w koszyku całego grzyba – tak mu się wydaje.

W rzeczywistości w koszyku jest tylko mała część grzyba. Większość zostaje w ziemi i za rok znów wyda grzyby w tym samym miejscu.

## Budowa grzyba kapeluszowego

```scene
model: biologia/budowa-grzybow
title: 'Grzyb nad ziemią i pod ziemią'
caption: 'Schemat, nie w skali. Kółko pokazuje strzępki pod mikroskopem – powiększone kilkaset razy.'
height: 480
start: steps
params: { widok: kapeluszowy, mikoryza: false, koniec: false }
steps:
  - title: Owocnik
    text: 'Nad ziemią widać **owocnik**. To ta część, którą zbiera grzybiarz. Składa się z kapelusza i trzonu.'
    focus: kapelusz
    state: { widok: kapeluszowy, mikoryza: false, koniec: false }
  - title: Trzon
    text: '**Trzon** unosi kapelusz nad ziemię. Dzięki temu wiatr łatwiej porwie drobinki, które wysypią się spod kapelusza.'
    focus: trzon
    state: { widok: kapeluszowy, mikoryza: false, koniec: false }
  - title: Blaszki albo rurki
    text: 'Pod kapeluszem pieczarki i muchomora są cienkie **blaszki**. Borowik i maślak mają zamiast nich **rurki** – od spodu ich kapelusz wygląda jak gąbka.'
    focus: blaszki
    state: { widok: kapeluszowy, mikoryza: false, koniec: false }
  - title: Zarodniki
    text: 'W blaszkach i rurkach powstają miliony drobnych **zarodników**. Wiatr roznosi je daleko, a z zarodnika może wyrosnąć nowy grzyb. Kliknij „Wysyp zarodniki” i zobacz.'
    focus: zarodniki
    state: { widok: kapeluszowy, mikoryza: false, koniec: false }
  - title: Grzybnia
    text: 'Pod ziemią rozciąga się najważniejsza część grzyba – **grzybnia**. To splątane, cienkie, białe nitki. Grzybnia żyje w ziemi wiele lat.'
    focus: grzybnia
    state: { widok: kapeluszowy, mikoryza: false, koniec: false }
  - title: Strzępki
    text: 'Każda nitka grzybni to **strzępka**. Pod mikroskopem widać, że to rurka z komórek ułożonych jedna za drugą. Każda komórka ma jądro i ścianę komórkową.'
    focus: strzepki
    state: { widok: kapeluszowy, mikoryza: false, koniec: false }
parts:
  - id: kapelusz
    name: Kapelusz
    text: 'Górna część owocnika. Od spodu ma blaszki albo rurki.'
  - id: blaszki
    name: Blaszki
    text: 'Cienkie listewki pod kapeluszem. Powstają w nich zarodniki. U borowika zamiast blaszek są rurki.'
  - id: trzon
    name: Trzon
    text: 'Unosi kapelusz nad ziemię.'
  - id: zarodniki
    name: Zarodniki
    text: 'Drobne komórki, z których wyrasta nowy grzyb. Roznosi je wiatr.'
  - id: grzybnia
    name: Grzybnia
    text: 'Splątane strzępki w ziemi. To główna część ciała grzyba – pobiera pokarm i wodę.'
  - id: strzepki
    name: Strzępki
    text: 'Cienkie nitki z komórek ułożonych jedna za drugą. Ściana komórkowa zawiera chitynę.'
```

```callout
kind: definicja
title: 'Trzy słowa o budowie grzyba'
text: '**Strzępka** – cienka nitka z komórek ułożonych jedna za drugą. **Grzybnia** – splątane strzępki; główna część ciała grzyba. **Owocnik** – część grzyba nad ziemią, zbudowana ze ściśle splecionych strzępek; wytwarza zarodniki.'
```

```callout
kind: ciekawostka
title: 'Największy organizm na Ziemi?'
text: 'W jednym z lasów w Stanach Zjednoczonych grzybnia jednego grzyba – opieńki – zajmuje kilka kilometrów kwadratowych. Rośnie od tysięcy lat. Nad ziemią widać z niej tylko jesienne kępki niewielkich owocników.'
```

## Po czym poznać grzyba?

Grzyby długo zaliczano do roślin. Dziś wiemy, że to osobne królestwo. Oto cechy, po których je rozpoznasz.

```steps
title: 'Cechy grzybów'
steps:
  - title: 'Komórki z jądrem'
    text: 'Każda komórka grzyba ma jądro – tak jak komórki roślin i zwierząt.'
  - title: 'Ściana z chityną'
    text: 'Komórki mają ścianę komórkową, ale nie z celulozy, jak u roślin. Ściana zawiera **chitynę** – tę samą substancję, z której zbudowany jest pancerz owadów.'
  - title: 'Brak chloroplastów'
    text: 'Grzyby nie mają chloroplastów ani chlorofilu. Same nie wytwarzają pokarmu – są **cudzożywne**.'
  - title: 'Ciało ze strzępek'
    text: 'Grzyby wielokomórkowe nie mają korzeni, łodyg ani liści. Całe ich ciało jest zbudowane ze strzępek.'
  - title: 'Zarodniki'
    text: 'Grzyby rozmnażają się przez **zarodniki**. Nie mają kwiatów ani nasion.'
  - title: 'Zapas jak u zwierząt'
    text: 'Grzyby gromadzą zapas cukru w postaci **glikogenu** – tak samo jak zwierzęta. Rośliny gromadzą skrobię.'
done: 'Rozumiem'
```

```callout
kind: zapamietaj
title: 'Ani roślina, ani zwierzę'
text: 'Grzyb nie jest rośliną, bo nie ma chloroplastów, a ściana jego komórek zawiera chitynę. Nie jest też zwierzęciem, bo jego komórki mają ścianę, a pokarm wchłania całą powierzchnią strzępek – nie połyka go.'
```

## Jedna komórka czy wiele?

Grzyby różnią się budową. Są wśród nich grzyby **jednokomórkowe** i **wielokomórkowe**.

```scene
model: biologia/budowa-grzybow
title: 'Drożdże i pleśń'
caption: 'Schemat, kolory umowne. Komórki drożdży i strzępki pleśni są ogromnie powiększone – gołym okiem zobaczysz tylko kolonie pleśni na chlebie.'
height: 460
start: steps
params: { widok: drozdze, koniec: false }
controls:
  - id: widok
    label: Widok
    type: choice
    value: drozdze
    options:
      - { value: drozdze, label: drożdże }
      - { value: plesn, label: pleśń }
steps:
  - title: Drożdże – jedna komórka
    text: 'Każda drobinka drożdży to **jedna komórka**. Ma ścianę komórkową, jądro i wakuolę.'
    focus: sciana
    state: { widok: drozdze, koniec: false }
  - title: Pączkowanie
    text: 'Drożdże rozmnażają się przez **pączkowanie**. Kliknij „Pączkowanie”: z komórki wyrasta pączek, dostaje kopię jądra i odrywa się jako nowa komórka.'
    focus: paczek
    state: { widok: drozdze, koniec: false }
  - title: Pleśń na chlebie
    text: 'Szarozielone albo czarne plamy na starym chlebie to **pleśń** – grzyb wielokomórkowy. Każda plama to osobna kolonia, która wyrosła z jednego zarodnika.'
    focus: kolonia
    state: { widok: plesn }
  - title: Strzępki w chlebie
    text: 'Pod mikroskopem widać, że pleśń to cienka grzybnia. Strzępki wrastają w chleb i pobierają z niego pokarm.'
    focus: strzepki
    state: { widok: plesn }
  - title: Zarodnie
    text: 'Niektóre strzępki rosną w górę. U pleśniaka, częstego na chlebie, na ich końcach są kuliste **zarodnie** pełne zarodników. To zarodniki nadają pleśni kolor.'
    focus: zarodnie
    state: { widok: plesn }
parts:
  - id: sciana
    name: Ściana komórkowa drożdży
    text: 'Sztywna osłona komórki. Zawiera chitynę.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Kieruje pracą komórki. Przed oderwaniem się pączka dzieli się na dwa.'
  - id: wakuola
    name: Wakuola
    text: 'Pęcherzyk z płynem i zapasami.'
  - id: paczek
    name: Pączek
    text: 'Mała komórka, która wyrasta z komórki drożdży i odrywa się jako nowa komórka.'
  - id: kolonia
    name: Kolonie pleśni
    text: 'Plamy pleśni widoczne gołym okiem. Każda to gęsta grzybnia wyrosła z jednego zarodnika.'
  - id: strzepki
    name: Strzępki pleśni
    text: 'Cienkie nitki, które wrastają w chleb i wchłaniają z niego pokarm.'
  - id: zarodnie
    name: Zarodnie
    text: 'Kuliste główki na końcach strzępek. W środku powstają zarodniki.'
```

| grupa grzybów | budowa | przykłady |
|---|---|---|
| grzyby jednokomórkowe | pojedyncze komórki; rozmnażają się przez pączkowanie | drożdże piekarskie |
| pleśnie | wielokomórkowe; cienka grzybnia, bez owocników | pleśń na chlebie, pędzlak na owocach |
| grzyby kapeluszowe | wielokomórkowe; grzybnia w ziemi i owocnik nad ziemią | borowik, pieczarka, kurka, muchomor |

## Gdzie żyją grzyby?

```steps
title: 'Grzyby wokół nas'
steps:
  - icon: 🍂
    title: 'W glebie'
    text: 'W lasach i na łąkach. Grzybnie oplatają opadłe liście i igły.'
  - icon: 🪵
    title: 'Na drewnie'
    text: 'Na pniach, opadłych gałęziach i starych belkach. Na drzewach rosną twarde owocniki zwane hubami.'
  - icon: 🍓
    title: 'Na roślinach i w jedzeniu'
    text: 'Na liściach (biały nalot mączniaka), na owocach, na chlebie i w dżemie.'
  - icon: 🦶
    title: 'Na ludziach i zwierzętach'
    text: 'Niektóre grzyby żyją na skórze i paznokciach. Mogą wywołać grzybicę.'
  - title: 'Czego potrzebują?'
    text: 'Grzyby lubią **wilgoć** i **ciepło**, a większość potrzebuje też tlenu. Dlatego najwięcej grzybów w lesie wyrasta po ciepłym deszczu.'
done: 'Rozumiem'
```

## Grzyby porostowe

Na korze starych drzew, na kamieniach i dachówkach rosną szarozielone albo pomarańczowe płatki i krzaczki. To **porosty**. Wyglądają jak rośliny, ale to coś innego: **grzyb i glon, które żyją razem**.

```scene
model: biologia/budowa-grzybow
title: 'Porost – grzyb i glon razem'
caption: 'Na górze porost na korze, na dole jego przekrój pod mikroskopem. Proporcje i kolory umowne.'
height: 480
start: steps
params: { widok: porost }
steps:
  - title: Plecha
    text: 'Ciało porostu to **plecha**. Ten porost ma plechę z płatów przypominających listki.'
    focus: plecha
    state: { widok: porost }
  - title: Strzępki grzyba
    text: 'W przekroju widać, że plecha jest zbudowana głównie ze **strzępek grzyba**. Tworzą one rusztowanie.'
    focus: strzepki
    state: { widok: porost }
  - title: Komórki glonu
    text: 'Między strzępkami żyją zielone **komórki glonu** (u niektórych porostów – sinicy). Prowadzą fotosyntezę.'
    focus: glony
    state: { widok: porost }
  - title: Chwytniki
    text: 'Od spodu strzępki tworzą **chwytniki**, którymi porost trzyma się kory albo skały. Wodę pobiera nie z podłoża, tylko z deszczu i powietrza.'
    focus: chwytniki
    state: { widok: porost }
parts:
  - id: plecha
    name: Plecha porostu
    text: 'Ciało porostu. Bywa skorupiaste, listkowate albo krzaczkowate.'
  - id: strzepki
    name: Strzępki grzyba
    text: 'Tworzą rusztowanie plechy, chłoną wodę i chronią komórki glonu.'
  - id: glony
    name: Komórki glonu
    text: 'Prowadzą fotosyntezę i wytwarzają cukry.'
  - id: chwytniki
    name: Chwytniki
    text: 'Przytwierdzają porost do podłoża.'
```

Porosty rosną tam, gdzie mało który organizm da sobie radę: na nagich skałach, wysoko w górach, w mroźnej tundrze i na pustyniach. Potrafią całkiem wyschnąć i ożyć po deszczu.

## Sprawdź się

```quiz
title: 'Pięć pytań o budowę grzybów'
questions:
  - question: 'Co jest główną częścią ciała grzyba kapeluszowego?'
    options:
      - text: 'grzybnia w ziemi'
        correct: true
      - text: 'kapelusz'
        feedback: 'Kapelusz to część owocnika. Owocnik wyrasta tylko na pewien czas, a grzybnia żyje w ziemi wiele lat.'
      - text: 'trzon'
        feedback: 'Trzon to część owocnika – unosi kapelusz nad ziemię.'
  - question: 'Zaznacz wszystkie cechy grzybów.'
    multiple: true
    options:
      - text: 'Ich komórki mają jądro.'
        correct: true
      - text: 'Ściana komórkowa zawiera chitynę.'
        correct: true
      - text: 'Są cudzożywne.'
        correct: true
      - text: 'Mają chloroplasty.'
        feedback: 'Grzyby nie mają chloroplastów – dlatego są cudzożywne.'
  - question: 'Które grzyby są jednokomórkowe?'
    options:
      - text: 'drożdże'
        correct: true
      - text: 'pieczarki'
        feedback: 'Pieczarka ma grzybnię i owocnik – jest wielokomórkowa.'
      - text: 'pleśnie'
        feedback: 'Pleśń to grzybnia z wielu komórek.'
  - question: 'Jak rozmnażają się drożdże?'
    options:
      - text: 'przez pączkowanie'
        correct: true
      - text: 'przez nasiona'
        feedback: 'Nasiona mają tylko rośliny nasienne.'
      - text: 'przez podział na pół, jak bakterie'
        feedback: 'U drożdży nowa komórka wyrasta jako mały pączek, który dopiero potem się odrywa.'
  - question: 'Czym jest porost?'
    options:
      - text: 'Grzybem i glonem, które żyją razem.'
        correct: true
      - text: 'Rodzajem mchu.'
        feedback: 'Mech to roślina. Porost zbudowany jest głównie ze strzępek grzyba, między którymi żyją komórki glonu.'
      - text: 'Pleśnią na korze drzewa.'
        feedback: 'Pleśń to sam grzyb. W poroście żyją razem grzyb i glon.'
```

## Podsumowanie

- Ciało grzyba wielokomórkowego to **grzybnia** zbudowana ze **strzępek**. U grzybów kapeluszowych nad ziemię wyrasta **owocnik** z kapeluszem i trzonem.
- Grzyby mają komórki z jądrem i **ścianą z chityną**, nie mają chloroplastów – są **cudzożywne**. Rozmnażają się przez **zarodniki**.
- Są grzyby **jednokomórkowe** (drożdże – rozmnażają się przez pączkowanie) i **wielokomórkowe** (pleśnie i grzyby kapeluszowe).
- Grzyby żyją w glebie, na drewnie, na roślinach, w jedzeniu i na skórze – wszędzie tam, gdzie jest wilgotno i ciepło.
- **Porosty** to grzyby żyjące razem z glonami. Rosną na korze, skałach i dachach, nawet w górach i w tundrze.
