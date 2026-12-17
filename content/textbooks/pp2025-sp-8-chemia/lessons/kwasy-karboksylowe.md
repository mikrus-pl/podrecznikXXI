---
title: "Kwasy karboksylowe: od mrówek do octu"
requirements: ["IX.4"]
minutes: 45
status: szkic
goals:
  - 'podasz przykłady kwasów organicznych występujących w przyrodzie – mrówkowego, szczawiowego i cytrynowego – i ich zastosowania,'
  - 'rozpoznasz we wzorze grupę karboksylową –COOH,'
  - 'narysujesz wzory strukturalne i półstrukturalne kwasów monokarboksylowych o łańcuchach do czterech atomów węgla,'
  - 'podasz nazwy systematyczne i zwyczajowe tych kwasów.'
keywords: [kwasy karboksylowe, kwasy organiczne, grupa karboksylowa, kwas metanowy, kwas mrówkowy, kwas etanowy, kwas octowy, kwas propanowy, kwas butanowy, kwas masłowy, kwas szczawiowy, kwas cytrynowy]
---

## Pokrzywa, mrówka i cytryna

Gdy dotkniesz pokrzywy, skóra piecze i pojawiają się bąble. Podobnie piecze ukąszenie mrówki. W obu przypadkach skórę podrażnia m.in. ten sam związek: **kwas mrówkowy**. Jego nazwa pochodzi od mrówek – to z nich po raz pierwszy go otrzymano.

Kwasy są też w kuchni. Szczaw i rabarbar są kwaśne dzięki **kwasowi szczawiowemu**, cytryna – dzięki **kwasowi cytrynowemu**, a ocet – dzięki **kwasowi octowemu**. Wszystkie to **kwasy organiczne**: związki węgla, które – jak kwasy z pierwszego działu – w wodzie oddają jony $\text{H}^+$.

## Kwasy organiczne w przyrodzie i w domu

| Kwas | Gdzie występuje | Do czego się go używa |
|---|---|---|
| mrówkowy | jad mrówek, włoski parzące pokrzywy | środek konserwujący (np. pasz), odkażanie, zwalczanie pasożytów w ulach pszczelich |
| szczawiowy | szczaw, rabarbar, szpinak | usuwanie plam rdzy, czyszczenie metali; w nadmiarze szkodzi – sprzyja powstawaniu kamieni nerkowych |
| cytrynowy | cytryny i inne owoce cytrusowe | regulator kwasowości w napojach i żywności (E330), odkamienianie czajników |
| octowy | ocet (powstaje z wina i soków owocowych) | przyprawa, konserwowanie warzyw (marynaty), środek czyszczący |

Wszystkie te kwasy mają w cząsteczce tę samą grupę atomów. To ona sprawia, że są kwasami.

## Grupa karboksylowa

```scene
model: chemia/kwasy-szereg
title: Co zmienia się w szeregu kwasów?
caption: Przeciągnij model, żeby go obrócić. Dotknij atomu **C** lub włącz numerację.
height: 444
controls:
  - { id: wegle, label: Atomy węgla, type: slider, min: 1, max: 4, step: 1, value: 2 }
  - id: widok
    label: Widok
    type: choice
    value: model
    options:
      - { value: model, label: Model 3D }
      - { value: wzor, label: Wzór }
  - { id: numeracja, label: Numeracja atomów C, type: toggle, value: false }
steps:
  - title: Odszukaj dwa atomy tlenu
    text: 'W kwasie octowym spójrz na czerwone atomy **O**. Jeden łączy się z węglem podwójnym wiązaniem, drugi ma przy sobie wodór. Przełącz na **Wzór** i porównaj kreski.'
    state: { wegle: 2, widok: model, numeracja: false }
  - title: Gdzie jest trzeci węgiel?
    text: 'We wzorze kwasu propanowego łatwo dostrzec dwa atomy C po lewej. A trzeci? Włącz numerację. Zaczynamy od węgla należącego do grupy **–COOH**.'
    state: { wegle: 3, widok: wzor, numeracja: false }
  - title: Co zostaje bez zmian?
    text: 'Skróć łańcuch do jednego atomu węgla. Nawet w najmniejszej cząsteczce, kwasie mrówkowym, znajdziesz całą grupę **–COOH**. Z drugiej strony przyłącza się do niej jeden atom wodoru.'
    state: { wegle: 1, widok: wzor, numeracja: true }
  - title: Zbuduj kwas octowy
    text: 'Zacznij od kwasu butanowego. Zmniejszaj liczbę atomów węgla, aż uzyskasz wzór **CH₃–COOH**. Ile razy trzeba odjąć grupę –CH₂–?'
    state: { wegle: 4, widok: model, numeracja: false }
```

```steps
title: Jak zbudowany jest kwas karboksylowy
steps:
  - title: Atom węgla z dwoma atomami tlenu
    text: 'W cząsteczce takiego kwasu jest grupa atomów: atom węgla połączony z jednym atomem tlenu wiązaniem podwójnym i z drugim atomem tlenu wiązaniem pojedynczym.'
  - title: Wodór przy tlenie
    text: 'Do pojedynczo związanego tlenu przyłączony jest atom wodoru. Cała grupa to $-\text{COOH}$ – **grupa karboksylowa**.'
  - title: Ten wodór się odrywa
    text: 'W wodzie od grupy $-\text{COOH}$ odrywa się jon $\text{H}^+$. Dlatego roztwory tych związków mają odczyn kwasowy. Atomy wodoru związane z węglem się nie odrywają.'
  - title: Czwarta kreska węgla
    text: 'Węgiel grupy karboksylowej ma jeszcze jedną wolną kreskę: łączy się nią z atomem wodoru albo z łańcuchem węglowym.'
  - title: Nazwa rodziny
    text: 'Związki z grupą $-\text{COOH}$ nazywamy **kwasami karboksylowymi**. Gdy grupa jest jedna – **monokarboksylowymi**.'
done: Zobacz, jak wyglądają najprostsze z nich.
```

Zapis ogólny tej rodziny to **R–C(=O)–OH**. Nawias pokazuje, że oba atomy tlenu są połączone z tym samym atomem węgla.

Litera R oznacza tu atom wodoru albo łańcuch węglowy. Wzór grupy karboksylowej zapisujemy w skrócie jako $-\text{COOH}$.

```callout
kind: definicja
title: Kwasy karboksylowe
text: '**Kwasy karboksylowe** to związki organiczne, które mają w cząsteczce **grupę karboksylową** $-\text{COOH}$. Kwasy z jedną grupą karboksylową to **kwasy monokarboksylowe**, np. kwas metanowy $\text{HCOOH}$ i kwas etanowy $\text{CH}_3\text{COOH}$.'
```

## Cztery pierwsze kwasy monokarboksylowe

Nazwę systematyczną tworzymy od nazwy alkanu o tej samej liczbie atomów węgla – **liczymy także atom węgla z grupy karboksylowej**. Do nazwy alkanu dodajemy końcówkę *-owy*: metan → kwas metan**owy**.

| Atomy C | Nazwa systematyczna | Nazwa zwyczajowa | Wzór półstrukturalny | Wzór sumaryczny |
|:---:|---|---|---|---|
| 1 | kwas metanowy | kwas mrówkowy | $\text{HCOOH}$ | $\text{CH}_2\text{O}_2$ |
| 2 | kwas etanowy | kwas octowy | $\text{CH}_3-\text{COOH}$ | $\text{C}_2\text{H}_4\text{O}_2$ |
| 3 | kwas propanowy | kwas propionowy | $\text{CH}_3-\text{CH}_2-\text{COOH}$ | $\text{C}_3\text{H}_6\text{O}_2$ |
| 4 | kwas butanowy | kwas masłowy | $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{COOH}$ | $\text{C}_4\text{H}_8\text{O}_2$ |

Przy każdym przejściu do następnego kwasu łańcuch wydłuża się o grupę $-\text{CH}_2-$. Wróć do modelu i wybierz **Wzór**, żeby porównać wszystkie cztery struktury.

```callout
kind: ciekawostka
title: Skąd takie nazwy zwyczajowe?
text: 'Kwas **mrówkowy** otrzymano kiedyś z mrówek. Kwas **masłowy** nadaje zapach zjełczałemu masłu. Kwas **propionowy** (dodatek E280) chroni chleb przed pleśnią. A kwas **octowy** to składnik octu – stąd polska nazwa jego soli: octany.'
```

Kwas szczawiowy i kwas cytrynowy mają więcej niż jedną grupę karboksylową. Cząsteczka kwasu szczawiowego to dwie połączone grupy $-\text{COOH}$: $\text{HOOC}-\text{COOH}$. Kwas cytrynowy ma trzy grupy karboksylowe. To nie są już kwasy monokarboksylowe.

## Poćwicz

```reveal
title: Zadanie 1 – od nazwy do wzoru
prompt: 'Zapisz wzór półstrukturalny i sumaryczny kwasu propanowego. Ile atomów węgla jest w łańcuchu, a ile w grupie karboksylowej?'
idea: 'Propan – $3$ atomy węgla razem z węglem grupy $-\text{COOH}$. Zostają więc $2$ atomy węgla w łańcuchu: $\text{CH}_3-\text{CH}_2-$.'
steps:
  - eq: '\text{CH}_3-\text{CH}_2-\text{COOH}'
    op: 'Liczymy atomy: C $1 + 1 + 1 = 3$, H $3 + 2 + 1 = 6$, O $2$'
  - eq: '\text{C}_3\text{H}_6\text{O}_2'
final: '\text{CH}_3-\text{CH}_2-\text{COOH} = \text{C}_3\text{H}_6\text{O}_2'
result: 'W łańcuchu są $2$ atomy węgla, a trzeci jest w grupie karboksylowej.'
```

```reveal
title: Zadanie 2 – od wzoru do nazwy
prompt: 'Podaj nazwę systematyczną i zwyczajową kwasów: a) $\text{C}_3\text{H}_7\text{COOH}$, b) $\text{HCOOH}$.'
hint: 'Policz wszystkie atomy węgla – razem z tym z grupy $-\text{COOH}$.'
answer: 'a) $3 + 1 = 4$ atomy węgla – kwas butanowy (masłowy). b) $1$ atom węgla – kwas metanowy (mrówkowy). Uwaga: w kwasie metanowym grupa karboksylowa łączy się z atomem wodoru, a nie z łańcuchem.'
```

```reveal
title: Zadanie 3 – znajdź błąd
prompt: 'Tomek narysował kwas etanowy tak: $\text{CH}_3-\text{CH}_2-\text{COOH}$ i nazwał go kwasem octowym. Co jest nie tak?'
hint: 'Ile atomów węgla ma kwas etanowy?'
answer: 'Tomek nie policzył atomu węgla z grupy karboksylowej. Narysował cząsteczkę z trzema atomami węgla – to kwas propanowy (propionowy). Kwas etanowy (octowy) ma dwa atomy węgla: $\text{CH}_3-\text{COOH}$.'
```

```match
title: Połącz nazwę systematyczną z nazwą zwyczajową
pairs:
  - { left: kwas metanowy, right: kwas mrówkowy }
  - { left: kwas etanowy, right: kwas octowy }
  - { left: kwas propanowy, right: kwas propionowy }
  - { left: kwas butanowy, right: kwas masłowy }
```

## Sprawdź się

```quiz
title: Kwasy karboksylowe
questions:
  - question: 'Która grupa atomów jest grupą karboksylową?'
    options:
      - text: '$-\text{COOH}$'
        correct: true
        feedback: 'Atom węgla, tlen związany podwójnie i grupa $-\text{OH}$ – razem $-\text{COOH}$.'
      - text: '$-\text{OH}$'
        feedback: 'To grupa hydroksylowa – charakterystyczna dla alkoholi.'
      - text: '$-\text{CH}_3$'
        feedback: 'To grupa metylowa – fragment łańcucha węglowego.'
  - question: 'Gdzie występuje kwas mrówkowy?'
    options:
      - text: 'w jadzie mrówek i we włoskach parzących pokrzywy'
        correct: true
        feedback: 'To on wywołuje pieczenie skóry po dotknięciu pokrzywy.'
      - text: 'w szczawiu i rabarbarze'
        feedback: 'W szczawiu i rabarbarze jest kwas szczawiowy.'
      - text: 'w cytrynach'
        feedback: 'W cytrynach jest kwas cytrynowy.'
  - question: 'Jak brzmi nazwa systematyczna kwasu $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{COOH}$?'
    options:
      - text: 'kwas butanowy'
        correct: true
        feedback: 'Cztery atomy węgla razem z węglem grupy $-\text{COOH}$ – butan, więc kwas butanowy (masłowy).'
      - text: 'kwas propanowy'
        feedback: 'Policz także atom węgla w grupie karboksylowej. Jest ich cztery.'
      - text: 'kwas pentanowy'
        feedback: 'Atomów węgla jest cztery, nie pięć.'
  - question: 'Który z tych kwasów nie jest monokarboksylowy?'
    options:
      - text: 'kwas szczawiowy'
        correct: true
        feedback: 'Ma dwie grupy karboksylowe: $\text{HOOC}-\text{COOH}$.'
      - text: 'kwas octowy'
        feedback: 'Kwas octowy ma jedną grupę karboksylową.'
      - text: 'kwas mrówkowy'
        feedback: 'Kwas mrówkowy ma jedną grupę karboksylową.'
  - question: 'Do czego używa się kwasu cytrynowego w domu?'
    options:
      - text: 'do usuwania kamienia z czajnika'
        correct: true
        feedback: 'Kwas cytrynowy reaguje z węglanem wapnia – głównym składnikiem kamienia.'
      - text: 'do zwalczania pasożytów w ulach'
        feedback: 'Do tego pszczelarze używają m.in. kwasu mrówkowego.'
      - text: 'jako paliwa do kuchenki'
        feedback: 'Kwas cytrynowy nie jest paliwem.'
```

## Podsumowanie

- W przyrodzie występuje wiele **kwasów organicznych**: mrówkowy (mrówki, pokrzywy), szczawiowy (szczaw, rabarbar), cytrynowy (cytrusy), octowy (ocet).
- Kwasy karboksylowe mają **grupę karboksylową** $-\text{COOH}$. W wodzie odrywa się od niej jon $\text{H}^+$ – stąd odczyn kwasowy.
- Nazwę systematyczną kwasu monokarboksylowego tworzymy z nazwy alkanu o tej samej liczbie atomów węgla (**licząc węgiel grupy –COOH**) i końcówki *-owy*: metanowy, etanowy, propanowy, butanowy.
- Nazwy zwyczajowe: kwas mrówkowy $\text{HCOOH}$, octowy $\text{CH}_3\text{COOH}$, propionowy $\text{C}_2\text{H}_5\text{COOH}$, masłowy $\text{C}_3\text{H}_7\text{COOH}$.
- Kwas szczawiowy (dwie grupy –COOH) i cytrynowy (trzy grupy) nie są monokarboksylowe.
