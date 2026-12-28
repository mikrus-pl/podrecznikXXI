---
title: "Powtórka i sprawdzian: wzory, izomery, nazewnictwo i rozpuszczalność związków organicznych"
requirements: ["III.4", "XII.1", "XII.2", "XII.3", "XII.4"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz klasy związków organicznych, ich grupy funkcyjne, cztery sposoby zapisu wzorów oraz zasady nazewnictwa systematycznego i wszystkie 11 kluczowych nazw zwyczajowych,'
  - 'sprawnie przejdziesz między wzorem szkieletowym, półstrukturalnym, sumarycznym i nazwą systematyczną związku,'
  - 'narysujesz izomery konstytucyjne o tym samym wzorze sumarycznym i rozpoznasz grupy funkcyjne w cząsteczce leku,'
  - 'przewidzisz rozpuszczalność w wodzie i benzynie ekstrakcyjnej oraz porównasz temperatury wrzenia związków na podstawie ich budowy.'
keywords: [powtórka, wzór szkieletowy, grupy funkcyjne, nazwy zwyczajowe, izomery konstytucyjne, polarność, rozpuszczalność, wiązania wodorowe]
---

## Mapa całej chemii organicznej na jednym ekranie

Wszystkie paliwa, tworzywa, aromaty owocowe, witaminy i leki z apteczki podlegają tym samym kilku zasadom budowy cząsteczek węgla. Zrozumienie tych podstaw pozwala czytać dowolny wzór organiczny bez uczenia się go na pamięć oraz od razu przewidywać, czy substancja rozpuści się w wodzie, czy w tłuszczu i jak łatwo wyparuje.

W tej powtórce połączysz w jedną całość **czterowartościowość węgla**, **cztery rodzaje wzorów**, **grupy funkcyjne**, **nazewnictwo IUPAC**, **izomerię konstytucyjną** oraz **wiązania wodorowe**. Opanowanie tego działu przygotuje Cię pewnie zarówno do sprawdzianu, jak i do kolejnego rozdziału o reakcjach związków organicznych.

```recap
title: Szybki powrót do kluczowych lekcji działu
prompt: Jeśli w trakcie powtórki któryś temat wymaga dokładniejszego wyjaśnienia, otwórz odpowiednią lekcję.
tabs:
  - label: Teoria strukturalna i cztery wzory
    text: 'Węgiel tworzy $4$ wiązania, tlen $2$, a wodór i halogeny po $1$. Wzór szkieletowy ukrywa litery $\text{C}$ oraz wodory przy węglach, ale zawsze pokazuje heteroatomy.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/teoria-strukturalna-i-wzory-organiczne
    linkLabel: Wróć do teorii strukturalnej i wzorów
  - label: Nazewnictwo IUPAC i 11 nazw zwyczajowych
    text: 'Nazwa systematyczna składa się z podstawników, rdzenia ($1\text{–}8$ atomów $\text{C}$), typu wiązania i końcówki grupy funkcyjnej. Warto też znać $11$ nazw zwyczajowych.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/nazewnictwo-systematyczne-i-zwyczajowe
    linkLabel: Wróć do nazewnictwa IUPAC
  - label: Izomeria konstytucyjna
    text: 'Izomery konstytucyjne mają ten sam wzór sumaryczny, ale inną kolejność połączenia atomów (izomeria szkieletowa, położenia i grup funkcyjnych).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/izomeria-konstytucyjna
    linkLabel: Wróć do izomerii konstytucyjnej
  - label: Wiązania wodorowe i właściwości fizyczne
    text: 'Mostki wodorowe podnoszą temperaturę wrzenia i lepkość (etanol, kwasy, glicerol), a siły van der Waalsa rosną z długością łańcucha (metan – heksan – parafina).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/wiazania-wodorowe-i-wlasciwosci-fizyczne
    linkLabel: Wróć do wiązań wodorowych i właściwości
```

### Syntetyczna mapa klas związków i grup funkcyjnych

| Klasa związku | Znak rozpoznawczy / grupa funkcyjna | Zapis w nazwie systematycznej | Przykład (wzór i nazwa) | Polarność i zachowanie wobec wody |
| :--- | :---: | :--- | :--- | :--- |
| **Alkany** | same wiązania pojedyncze $\text{C}-\text{C}$ | końcówka **-an** | $\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_3$ (butan) | Całkowicie niepolarne (rozpuszczalne w benzynie) |
| **Alkeny** | wiązanie podwójne $\text{C}=\text{C}$ | końcówka **-en** | $\text{CH}_2=\text{CH}-\text{CH}_3$ (propen) | Całkowicie niepolarne ($\Delta E(\text{C}=\text{C}) = 0$) |
| **Alkiny** | wiązanie potrójne $\text{C}\equiv\text{C}$ | końcówka **-yn / -in** | $\text{CH}\equiv\text{CH}$ (etyn / acetylen) | Niepolarne |
| **Węglowodory aromatyczne** | pierścień benzenowy ($6\text{ C}$, zdelokalizowana chmura $6$ elektronów; w zapisie Kekulégo $3$ naprzemienne wiązania podwójne) | pochodne benzenu | $\text{C}_6\text{H}_4(\text{CH}_3)_2$ (ksylen) | Niepolarne (mieszają się z benzyną) |
| **Halogenopochodne** | podstawniki $-\text{F}, -\text{Cl}, -\text{Br}, -\text{I}$ | przedrostki **fluoro-, chloro-, bromo-, jodo-** | $\text{CH}_3-\text{CHCl}-\text{CH}_3$ (2-chloropropan) | Zwykle bardzo słabo rozpuszczalne w wodzie (brak wiązań wodorowych) |
| **Alkohole** | grupa hydroksylowa **$-\text{OH}$** | końcówka **-ol** | $\text{CH}_3\text{CH}_2\text{OH}$ (etanol) | Polarna główka + niepolarny ogon; krótkie i alkohole z kilkoma $-\text{OH}$ (poliole, np. glicerol) mieszają się z wodą, długie (heksan-1-ol, mentol) nie |
| **Kwasy karboksylowe** | grupa karboksylowa **$-\text{COOH}$** | **kwas …-owy** | $\text{CH}_3\text{COOH}$ (kwas etanowy / octowy) | Bardzo silna polarna główka (pary cząsteczek – dimery wodorowe); do $4\text{ C}$ mieszają się z wodą, wyższe (stearynowy) nie |
| **Estry** | grupa estrowa **$-\text{COO}-$** | **…-ian (…-an) …-ylu** | $\text{CH}_3\text{COOCH}_2\text{CH}_3$ (etanian / octan etylu) | Brak wiązań wodorowych między własnymi cząsteczkami → lotne, pachnące, na ogół słabo rozpuszczalne w wodzie |

```callout
kind: zapamietaj
title: Złote zasady szybkiego sprawdzenia przed oddaniem kartki
text: '**1. Policz wiązania!** Każdy węgiel musi mieć dokładnie $4$ kreski (nigdy $3$, nigdy $5$!). **2. Numeruj od ważniejszego końca!** Najniższy numer (lokant) dostaje główna grupa funkcyjna ($-\text{COOH}$ zawsze ma numer $1$; $-\text{OH}$ ma pierwszeństwo przed wiązaniami wielokrotnymi i podstawnikami alkilowymi!). **3. Patrz na całą cząsteczkę, nie tylko na jedną grupę!** Jedna grupa $-\text{OH}$ nie zrobi z $10$-węglowego mentolu ani z $18$-węglowego kwasu stearynowego substancji rozpuszczalnej w wodzie!'
```

### Cztery sposoby zapisu jednej cząsteczki – szybkie przypomnienie

Spójrz na **propan-1-ol** zapisany wszystkimi czterema sposobami, których wymagają zadania sprawdzianowe:

```text
  1) Wzor sumaryczny:       C3H8O  (lub C3H7OH)   -> tylko liczby atomow, NIE widac izomerow!

  2) Wzor strukturalny:       H   H   H
                              |   |   |
                            H-C - C - C - O - H   -> widac KAZDE wiazanie kowalencyjne
                              |   |   |
                              H   H   H

  3) Wzor polstrukturalny:  CH3 - CH2 - CH2 - OH  -> zgrupowane wodory przy weglach

  4) Wzor szkieletowy:        /\    OH            -> kazdy wierzcholek i wolny koniec
                             /  \  /                 to atom C z domyslnymi wodorami;
                            /    \/                  tlen i wodor przy tlenie PISZEMY!
```

Sprawdź się najpierw na rysunku: w każdej parze kroków pierwszy zadaje pytanie, a drugi pokazuje odpowiedź.

```scene
model: chemia/wzory-i-izomery-wegla
title: 'Przypomnij i sprawdź: jeden związek, cztery zapisy'
caption: 'Odpowiedz w myślach, zanim klikniesz „Dalej”. Czerwony symbol to tlen.'
height: 470
params: { widok: wzory, czasteczka: propan-1-ol, sumaryczny: false, nazwy: false }
controls:
  - id: zapis
    label: Zapis
    type: choice
    value: szkieletowy
    options: [{ value: model, label: model 3D }, { value: strukturalny, label: strukturalny }, { value: polstrukturalny, label: półstrukturalny }, { value: szkieletowy, label: szkieletowy }]
  - { id: obrot, label: Obróć model, type: slider, min: 0, max: 360, step: 15, value: 0, unit: '°' }
steps:
  - title: 'Przypomnij: ile tu atomów węgla?'
    text: 'Wzór szkieletowy alkoholu. Ile atomów węgla i ile atomów wodoru ma ta cząsteczka?'
    state: { zapis: szkieletowy, ukryte: false, sumaryczny: false, nazwy: false, lancuch: false, obrot: 0 }
  - title: Sprawdź
    text: 'Lewy koniec i dwa załamania to 3 atomy węgla; koniec przy $\text{OH}$ węglem **nie jest**. Wodory: $3 + 2 + 2$ przy węglach i 1 przy tlenie – razem 8. Wzór sumaryczny: $\text{C}_3\text{H}_8\text{O}$.'
    state: { zapis: szkieletowy, ukryte: true, sumaryczny: true, nazwy: false, lancuch: false, obrot: 0 }
  - title: 'Przypomnij: wzór półstrukturalny'
    text: 'Jakie grupy zapiszesz po kolei, od lewej do prawej?'
    state: { zapis: szkieletowy, ukryte: false, sumaryczny: true, nazwy: false, lancuch: false, obrot: 0 }
  - title: Sprawdź
    text: '$\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$: wodory zwinięte do swoich węgli, widać tylko wiązania szkieletu.'
    state: { zapis: polstrukturalny, ukryte: false, sumaryczny: true, nazwy: false, lancuch: false, obrot: 0 }
  - title: 'Przypomnij: ile kresek?'
    text: 'Ile wiązań (kresek) będzie we wzorze strukturalnym tej cząsteczki?'
    state: { zapis: polstrukturalny, ukryte: false, sumaryczny: true, nazwy: false, lancuch: false, obrot: 0 }
  - title: Sprawdź
    text: 'Jest ich **11**: 2 wiązania $\text{C}-\text{C}$, 7 wiązań $\text{C}-\text{H}$, 1 wiązanie $\text{C}-\text{O}$ i 1 wiązanie $\text{O}-\text{H}$. Przy każdym węglu 4 kreski, przy tlenie 2.'
    state: { zapis: strukturalny, ukryte: false, sumaryczny: true, nazwy: false, lancuch: false, obrot: 0 }
  - title: 'Przypomnij: nazwa systematyczna'
    text: 'Od którego końca numerujesz łańcuch i jak nazywa się ten związek?'
    state: { zapis: model, ukryte: false, sumaryczny: true, nazwy: false, lancuch: false, obrot: 0 }
  - title: Sprawdź
    text: 'Numer 1 dostaje węgiel związany z grupą $-\text{OH}$. Łańcuch 3 atomów węgla, końcówka `-ol`: **propan-1-ol**.'
    state: { zapis: model, ukryte: false, sumaryczny: true, nazwy: true, lancuch: true, obrot: 0 }
parts:
  - id: atom-c
    name: Atomy węgla
    text: 'Węgiel tworzy zawsze **4 wiązania**. W modelu to grafitowe kulki, we wzorze szkieletowym – każdy koniec kreski i każde załamanie.'
  - id: atom-h
    name: Atomy wodoru
    text: 'Wodór tworzy **1 wiązanie**. We wzorze półstrukturalnym jest zwinięty w grupy $\text{CH}_3$, $\text{CH}_2$, $\text{CH}$, a we wzorze szkieletowym przy węglu nie rysuje się go wcale.'
  - id: atom-o
    name: Atom tlenu
    text: 'Tlen tworzy **2 wiązania**. Jest heteroatomem, więc w każdym zapisie – także szkieletowym – wpisujemy go jawnie, razem z atomem H, jeśli jest z nim związany ($-\text{OH}$).'
  - id: wiazania
    name: Wiązania
    text: 'Każda kreska to jedna wspólna para elektronów. W modelu kąt między dowolnymi dwoma wiązaniami przy tym samym atomie węgla wynosi ok. $109{,}5^\circ$.'
  - id: wzor-sumaryczny
    name: Wzór sumaryczny
    text: 'Podaje tylko, ile jest atomów każdego pierwiastka. Nie mówi nic o tym, jak są połączone – dlatego ten sam wzór sumaryczny może mieć kilka izomerów.'
  - id: nazwa
    name: Nazwa i klasa związku
    text: 'Nazwa systematyczna jednoznacznie opisuje kolejność połączeń atomów. Dwa rysunki o tej samej nazwie to ta sama cząsteczka.'
```

### Trzy rodzaje izomerii konstytucyjnej w pigułce

**Izomery konstytucyjne** mają **ten sam wzór sumaryczny**, ale różnią się kolejnością połączenia atomów (i mają inne temperatury wrzenia oraz właściwości!):

- **Izomeria szkieletowa:** różny kształt łańcucha węglowego (np. prosty **butan** kontra rozgałęziony **2-metylopropan**, oba $\text{C}_4\text{H}_{10}$).
- **Izomeria położenia** (wiązania wielokrotnego, podstawnika lub grupy funkcyjnej): ten sam szkielet, inne miejsce grupy (np. **butan-1-ol** kontra **butan-2-ol**, albo **but-1-en** kontra **but-2-en**).
- **Izomeria grup funkcyjnych:** te same atomy tworzą różne klasy związków, na przykład **etanol** ($\text{C}_2\text{H}_5\text{OH}$, $+78^\circ\text{C}$) kontra **eter dimetylowy** ($\text{CH}_3-\text{O}-\text{CH}_3$, $-24^\circ\text{C}$), albo **kwas butanowy** kontra **octan etylu** ($\text{C}_4\text{H}_8\text{O}_2$).

Przypomnij sobie w obrazie, skąd biorą się te różnice temperatur wrzenia.

```scene
model: chemia/wiazania-wodorowe-i-wrzenie
title: 'Przypomnij i sprawdź: kto trzyma się mocniej?'
caption: 'Rysunek jest płaski i umowny: atomów wodoru przy węglu nie rysujemy, cząsteczek jest tylko kilka, a w gazie byłyby od siebie dużo dalej.'
height: 460
params: { substancja: etan, temperatura: 20 }
controls:
  - id: substancja
    label: Substancja
    type: choice
    value: etan
    options: [{ value: etan, label: etan }, { value: eter, label: eter dimetylowy }, { value: etanol, label: etanol }, { value: kwas, label: kwas octowy }]
  - { id: temperatura, label: Temperatura, type: slider, min: -100, max: 300, step: 2, value: 20, unit: '°C' }
steps:
  - title: 'Przypomnij: etan w 20 °C'
    text: 'Cząsteczki etanu są rozrzucone po całym naczyniu – to gaz. Czego brakuje tym cząsteczkom, żeby mogły tworzyć wiązania wodorowe?'
    state: { substancja: etan, temperatura: 20 }
  - title: Sprawdź
    text: 'Nie ma w nich ani atomu tlenu, ani wodoru związanego z tlenem. Dopiero w $-89^\circ\text{C}$ słabe siły dyspersyjne utrzymują je razem.'
    state: { substancja: etan, temperatura: -96 }
  - title: 'Przypomnij: etanol w 20 °C'
    text: 'Zanim klikniesz „Dalej”: jak ułożą się cząsteczki etanolu w tej samej temperaturze i co je połączy?'
    state: { substancja: etan, temperatura: 20 }
  - title: Sprawdź
    text: 'Ciecz. Wodór $\delta^+$ z grupy $-\text{OH}$ jednej cząsteczki przyciąga tlen $\delta^-$ sąsiedniej – kropkowane linie to **wiązania wodorowe**.'
    state: { substancja: etanol, temperatura: 20 }
    focus: wiazanie-wodorowe
  - title: 'Przypomnij: kwas octowy'
    text: 'Grupa $-\text{COOH}$ ma i wodór przy tlenie, i drugi atom tlenu. Jak dwie cząsteczki kwasu mogą to wykorzystać?'
    state: { substancja: etanol, temperatura: 20 }
  - title: Sprawdź
    text: 'Łączą się w pary (**dimery**) spięte dwoma mostkami naraz. Dlatego kwas octowy wrze dopiero w $+118^\circ\text{C}$.'
    state: { substancja: kwas, temperatura: 20 }
  - title: Co zostaje po odparowaniu?
    text: 'Ogrzej etanol powyżej $78^\circ\text{C}$. Znikają tylko kropkowane linie – każda cząsteczka jest nadal cała.'
    state: { substancja: etanol, temperatura: 90 }
parts:
  - id: czasteczka
    name: Cząsteczka
    text: 'Szara kulka to atom węgla razem ze swoimi atomami wodoru (nie są narysowane), czerwona – tlen, mała jasna – atom wodoru związany z tlenem. Pełne kreski to wiązania kowalencyjne: nie zrywają się ani podczas parowania, ani wrzenia.'
  - id: grupa-oh
    name: Grupa O–H
    text: 'Tlen mocno ściąga wspólną parę elektronów ($\Delta E = 1{,}24$): przy tlenie jest $\delta^-$, przy wodorze $\delta^+$. Tylko taki „odsłonięty” wodór może utworzyć mostek.'
  - id: wiazanie-wodorowe
    name: Wiązanie wodorowe
    text: 'Kropkowana linia: przyciąganie między wodorem $\delta^+$ z grupy $\text{O}-\text{H}$ a wolną parą elektronową tlenu $\delta^-$ **sąsiedniej** cząsteczki. Dużo słabsze od wiązania kowalencyjnego, ale ok. 10 razy silniejsze od zwykłych oddziaływań między cząsteczkami niepolarnymi.'
  - id: termometr
    name: Temperatura i punkt wrzenia
    text: 'Limonkowa kreska to temperatura wrzenia wybranej substancji. Im mocniej cząsteczki trzymają się nawzajem, tym dalej w prawo leży.'
  - id: odczyty
    name: Odczyty
    text: 'Masa cząsteczkowa policzona z atomów, liczba wiązań $\text{O}-\text{H}$ w jednej cząsteczce i liczba mostków wodorowych widocznych na rysunku.'
```

## Wszystkie 11 kluczowych nazw zwyczajowych – trenuj na fiszkach!

Przeklikaj wszystkie jedenaście fiszek – upewnij się, że potrafisz płynnie przejść w obie strony: od nazwy zwyczajowej do wzoru i klasy związku oraz odwrotnie.

```flashcards
title: '11 nazw zwyczajowych, które warto znać na pamięć'
cards:
  - { front: 'etylen', back: 'Nazwa systematyczna: **eten** | Wzór: $\text{CH}_2=\text{CH}_2$ ($\text{C}_2\text{H}_4$) | Najprostszy alken; surowiec do produkcji polietylenu (PE) i naturalny hormon dojrzewania owoców.' }
  - { front: 'acetylen', back: 'Nazwa systematyczna: **etyn** | Wzór: $\text{CH}\equiv\text{CH}$ ($\text{C}_2\text{H}_2$) | Najprostszy alkin; bezbarwny gaz stosowany w palnikach acetylenowo-tlenowych do cięcia i spawania metali.' }
  - { front: 'glicerol', back: 'Nazwa systematyczna: **propano-1,2,3-triol** | Wzór: $\text{HOCH}_2-\text{CH(OH)}-\text{CH}_2\text{OH}$ ($\text{C}_3\text{H}_8\text{O}_3$) | Alkohol z $3$ grupami $-\text{OH}$; gęsta, lepka, higroskopijna (chłonąca wilgoć) ciecz wrząca w $+290^\circ\text{C}$, składnik tłuszczów i kremów.' }
  - { front: 'kwas mrówkowy', back: 'Nazwa systematyczna: **kwas metanowy** | Wzór: $\text{HCOOH}$ | Najprostszy kwas karboksylowy ($1$ atom $\text{C}$); występuje w jadzie mrówek i włoskach parzących pokrzywy; miesza się z wodą.' }
  - { front: 'kwas octowy', back: 'Nazwa systematyczna: **kwas etanowy** | Wzór: $\text{CH}_3\text{COOH}$ | $2$ atomy $\text{C}$; główny składnik octu spożywczego ($6$–$10\%$); miesza się z wodą bez ograniczeń, wrze w $+118^\circ\text{C}$.' }
  - { front: 'kwas szczawiowy', back: 'Nazwa systematyczna: **kwas etanodiowy** | Wzór: $\text{HOOC}-\text{COOH}$ ($\text{C}_2\text{H}_2\text{O}_4$) | Kwas dikarboksylowy (ma $2$ grupy $-\text{COOH}$); występuje w szczawiu i rabarbarze; ciało stałe dobrze rozpuszczalne w wodzie.' }
  - { front: 'kwas palmitynowy', back: 'Nazwa systematyczna: **kwas heksadekanowy** | Wzór: $\text{C}_{15}\text{H}_{31}\text{COOH}$ ($16$ atomów $\text{C}$) | Nasycony wyższy kwas tłuszczowy (długi łańcuch z samymi wiązaniami $\text{C}-\text{C}$); białe ciało stałe nierozpuszczalne w wodzie, składnik tłuszczów i mydeł.' }
  - { front: 'kwas stearynowy', back: 'Nazwa systematyczna: **kwas oktadekanowy** | Wzór: $\text{C}_{17}\text{H}_{35}\text{COOH}$ ($18$ atomów $\text{C}$) | Nasycony wyższy kwas tłuszczowy; białe woskowate ciało stałe nierozpuszczalne w wodzie (świece, mydła, kremy).' }
  - { front: 'kwas oleinowy', back: 'Nazwa systematyczna: **kwas oktadek-9-enowy** | Wzór: $\text{C}_{17}\text{H}_{33}\text{COOH}$ ($18$ atomów $\text{C}$) | Nienasycony wyższy kwas tłuszczowy ($1$ wiązanie $\text{C}=\text{C}$); oleista ciecz nierozpuszczalna w wodzie, główny składnik oliwy z oliwek.' }
  - { front: 'kwas mlekowy', back: 'Nazwa systematyczna: **kwas 2-hydroksypropanowy** | Wzór: $\text{CH}_3-\text{CH(OH)}-\text{COOH}$ | Hydroksykwas (ma jednocześnie grupę $-\text{OH}$ i $-\text{COOH}$); powstaje w fermentacji mlekowej (jogurty, kiszonki) oraz w mięśniach; dobrze rozpuszcza się w wodzie.' }
  - { front: 'kwas salicylowy', back: 'Nazwa systematyczna: **kwas 2-hydroksybenzoesowy** | Wzór: $\text{C}_6\text{H}_4(\text{OH})\text{COOH}$ ($\text{C}_7\text{H}_6\text{O}_3$) | Pierścień benzenowy + grupa $-\text{COOH}$ + grupa $-\text{OH}$; związek z kory wierzby, z którego otrzymuje się aspirynę.' }
```

## Cztery zadania wieloetapowe – próba generalna przed sprawdzianem

Rozwiąż każde zadanie najpierw samodzielnie w zeszycie, zanim odsłonisz odpowiedź!

### Zadanie 1: Odszyfruj wzór szkieletowy

Przyjrzyj się uważnie poniższemu wzorowi szkieletowemu związku organicznego:

```text
     OH       |
     |        |
    / \      / \
   /   \    /   \
  /     \  /     \
         \/
```

```reveal
title: 'Zadanie 1: Od wzoru szkieletowego do nazwy systematycznej'
prompt: 'Na podstawie powyższego wzoru szkieletowego: **(a)** zapisz wzór półstrukturalny tego związku; **(b)** podaj jego wzór sumaryczny; **(c)** podaj poprawną nazwę systematyczną oraz określ klasę związku; **(d)** wskaż, czy rozpuści się lepiej w wodzie, czy w benzynie ekstrakcyjnej.'
hint: 'Policz załamania i końce łańcucha głównego ($5$ atomów $\text{C}$). Pamiętaj, że wolny koniec pionowej kreski po prawej stronie to grupa metylowa ($-\text{CH}_3$), a numerację łańcucha zaczynamy od strony bliższej grupie $-\text{OH}$!'
parts:
  - label: '(a) wzór półstrukturalny'
    steps:
      - text: 'Każde załamanie i każdy wolny koniec zygzaka to atom węgla: $5$ w łańcuchu głównym, przy drugim – grupa $-\text{OH}$, przy czwartym – pionowa kreska, czyli jeszcze jeden węgiel:'
        eq: '\text{C}-\text{C}(\text{OH})-\text{C}-\text{C}(\text{C})-\text{C}'
        op: 'Dopełniamy każdy węgiel wodorami do $4$ wiązań'
        why: 'Węgiel jest czterowartościowy, a we wzorze szkieletowym wodorów przy węglu się nie rysuje. Węgiel na końcu (jedno wiązanie z sąsiadem) dostaje $3$ atomy H, w środku łańcucha (dwa wiązania) – $2$, a ten z trzema sąsiadami (węgle albo $-\text{OH}$) – $1$.'
    final: '\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2-\text{CH}(\text{CH}_3)-\text{CH}_3'
  - label: '(b) wzór sumaryczny'
    steps:
      - text: 'Atomy węgla: $5$ w łańcuchu głównym i $1$ w podstawniku metylowym:'
        eq: 'N_{\text{C}} = 5 + 1 = 6'
        op: 'Liczymy wodory grupa po grupie'
        why: 'Idziemy od lewej: $\text{CH}_3$, $\text{CH}$, $\text{OH}$, $\text{CH}_2$, $\text{CH}$, odgałęzienie $\text{CH}_3$ i końcowe $\text{CH}_3$. Tak nie pominiemy wodoru w grupie $-\text{OH}$.'
      - eq: 'N_{\text{H}} = 3 + 1 + 1 + 2 + 1 + 3 + 3 = 14'
        op: 'Dopisujemy jeden atom tlenu, kolejność: $\text{C}$, $\text{H}$, $\text{O}$'
        why: 'Jedyny tlen jest w grupie $-\text{OH}$. We wzorze sumarycznym związku organicznego piszemy najpierw węgiel, potem wodór, a dalej pozostałe pierwiastki.'
    final: '\text{C}_6\text{H}_{14}\text{O}'
  - label: '(c) nazwa systematyczna i klasa'
    steps:
      - text: 'Numerujemy łańcuch główny od końca bliższego grupie $-\text{OH}$:'
        eq: '\overset{1}{\text{C}}\text{H}_3-\overset{2}{\text{C}}\text{H}(\text{OH})-\overset{3}{\text{C}}\text{H}_2-\overset{4}{\text{C}}\text{H}(\text{CH}_3)-\overset{5}{\text{C}}\text{H}_3'
        op: 'Składamy nazwę: podstawnik, łańcuch, grupa $-\text{OH}$'
        why: 'Grupa funkcyjna ma pierwszeństwo przed podstawnikiem alkilowym, więc to ona dostaje mały lokant: $-\text{OH}$ przy $\text{C}2$, metyl przy $\text{C}4$. Numeracja od drugiej strony dałaby błędne „2-metylopentan-4-ol”. Łańcuch $5$ węgli to pentan, a końcówka -ol z lokantem mówi, gdzie jest grupa $-\text{OH}$.'
    final: '\text{4-metylopentan-2-ol (alkohol)}'
  - label: '(d) woda czy benzyna?'
    steps:
      - eq: '\frac{1\text{ grupa } (-\text{OH})}{6\text{ atomów C}}'
        op: 'Oceniamy, która część przeważa'
        why: 'Dipole wody mogą się chwycić tylko jednej grupy $-\text{OH}$, a rozgałęziony szkielet z $6$ atomów węgla nie ma biegunów. Niepolarna benzyna przyjmuje taki szkielet bez oporu – podobne rozpuszcza się w podobnym.'
    final: '\text{lepiej w benzynie ekstrakcyjnej}'
```

### Zadanie 2: Wszystkie izomery konstytucyjne C₄H₁₀O

```reveal
title: 'Zadanie 2: Polowanie na izomery konstytucyjne C₄H₁₀O'
prompt: 'Dla wzoru sumarycznego $\text{C}_4\text{H}_{10}\text{O}$: **(a)** narysuj wzory półstrukturalne i podaj nazwy systematyczne wszystkich **czterech izomerów należących do klasy alkoholi**; **(b)** wskaż wśród nich przykład pary izomerów **położenia grupy funkcyjnej** oraz pary izomerów **szkieletowych**; **(c)** zapisz wzór jednego izomeru $\text{C}_4\text{H}_{10}\text{O}$ należącego do INNEJ klasy związków (eteru) i wyjaśnij, dlaczego będzie on wrzał w znacznie niższej temperaturze niż każdy z czterech alkoholi.'
hint: 'Zacznij od prostego łańcucha $4$-węglowego i przesuwaj grupę $-\text{OH}$ (pozycja $1$ i $2$), a potem skróć łańcuch główny do $3$ atomów węgla z podstawnikiem metylowym i znów umieść $-\text{OH}$ na dwa różne sposoby.'
idea: 'Izomery konstytucyjne mają ten sam wzór sumaryczny, ale inną budowę: inny szkielet węglowy, inne miejsce grupy funkcyjnej albo inną grupę funkcyjną. Żeby żadnego nie pominąć, szukamy systematycznie: najpierw wszystkie miejsca $-\text{OH}$ na prostym łańcuchu, potem na rozgałęzionym.'
parts:
  - label: '(a) cztery alkohole'
    steps:
      - text: 'Prosty łańcuch $4$ atomów węgla, grupa $-\text{OH}$ na końcu:'
        eq: '\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH} \quad (\text{butan-1-ol})'
        op: 'Przesuwamy $-\text{OH}$ na drugi atom węgla'
        why: 'Na prostym łańcuchu są tylko dwa różne miejsca: skrajny węgiel i wewnętrzny. Pozycje $3$ i $4$ dają te same cząsteczki obrócone tyłem – numerowalibyśmy je od drugiego końca.'
      - eq: '\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2-\text{CH}_3 \quad (\text{butan-2-ol})'
        op: 'Zmieniamy szkielet: łańcuch $3$ węgli z rozgałęzieniem metylowym'
        why: 'Cztery atomy węgla można też ułożyć w kształt litery T (szkielet 2-metylopropanu). Najpierw dajemy $-\text{OH}$ na jeden z trzech jednakowych końców.'
      - eq: '\text{CH}_3-\text{CH}(\text{CH}_3)-\text{CH}_2-\text{OH} \quad (\text{2-metylopropan-1-ol})'
        op: 'Przenosimy $-\text{OH}$ na środkowy atom węgla'
        why: 'Środkowy węgiel jest połączony z trzema grupami metylowymi – czwarte wiązanie może utworzyć z $-\text{OH}$. Innych miejsc już nie ma.'
      - eq: '(\text{CH}_3)_3\text{C}-\text{OH} \quad (\text{2-metylopropan-2-ol})'
    final: '4 \text{ alkohole } \text{C}_4\text{H}_{10}\text{O}'
  - label: '(b) para izomerów położenia'
    steps:
      - eq: '\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH} \quad \text{i} \quad \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2-\text{CH}_3'
        op: 'Ten sam szkielet, inne miejsce grupy $-\text{OH}$'
        why: 'Łańcuch węglowy jest identyczny (prosty, $4$ atomy C), różni się tylko lokant grupy funkcyjnej: $1$ albo $2$.'
    final: '\text{butan-1-ol i butan-2-ol}'
  - label: '(b) para izomerów szkieletowych'
    steps:
      - eq: '\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH} \quad \text{i} \quad \text{CH}_3-\text{CH}(\text{CH}_3)-\text{CH}_2-\text{OH}'
        op: 'Ta sama pozycja $-\text{OH}$, inny szkielet'
        why: 'W obu cząsteczkach $-\text{OH}$ stoi przy skrajnym węglu, za to łańcuch jest raz prosty, raz rozgałęziony – różni je kształt szkieletu węglowego.'
    final: '\text{butan-1-ol i 2-metylopropan-1-ol}'
  - label: '(c) eter i jego temperatura wrzenia'
    steps:
      - text: 'Wstawiamy atom tlenu między dwa atomy węgla – wzór sumaryczny się nie zmienia:'
        eq: '\text{CH}_3-\text{CH}_2-\text{O}-\text{CH}_2-\text{CH}_3 \quad (\text{eter dietylowy})'
        op: 'Porównujemy temperatury wrzenia'
        why: 'W eterze tlen jest „schowany” między dwoma węglami – nie ma wiązania $\text{O}-\text{H}$, więc nie ma silnie dodatniego wodoru, który przyciągałby tlen sąsiedniej cząsteczki. Cząsteczki eteru nie tworzą między sobą wiązań wodorowych i łatwo się rozdzielają przy ogrzewaniu.'
    final: 'T_{\text{wrz}}:\ 35^\circ\text{C (eter)} \ll 118^\circ\text{C (butan-1-ol)}'
```

### Zadanie 3: Detektyw w apteczce – salicylan metylu

**Salicylan metylu** to główny składnik rozgrzewających maści dla sportowców, nadający im charakterystyczny, intensywny zapach. Oto jego wzór strukturalno-półstrukturalny:

```text
               O
              //
      CH == C - C - O - CH3
     /       \
   CH         C - OH
     \\     //
      CH - CH
```

```reveal
title: 'Zadanie 3: Rozpoznaj elementy budowy i oblicz wzór sumaryczny leku'
prompt: 'Przeanalizuj powyższy wzór **salicylanu metylu**: **(a)** wypisz wszystkie pierścienie i grupy funkcyjne widoczne we wzorze; **(b)** wyjaśnij, czym pod względem grup funkcyjnych różni się salicylan metylu od kwasu salicylowego; **(c)** wyznacz jego wzór sumaryczny.'
hint: 'Uważaj na pułapkę w prawym górnym rogu: przy tlenie w grupie $-\text{C}(=\text{O})-\text{O}-$ NIE ma wodoru, lecz grupa metylowa $-\text{CH}_3$!'
parts:
  - label: '(a) pierścień i grupy funkcyjne'
    steps:
      - text: 'Sześciokąt z trzema naprzemiennymi wiązaniami podwójnymi to **pierścień benzenowy**. Przyłączone są do niego dwie grupy: $-\text{OH}$ oraz $-\text{C}(=\text{O})-\text{O}-$ zakończona grupą $-\text{CH}_3$.'
        op: 'Nazywamy grupy funkcyjne'
        why: '$-\text{OH}$ przy pierścieniu to grupa hydroksylowa. W drugiej grupie przy tlenie nie ma wodoru, tylko węgiel grupy metylowej – to więc nie $-\text{COOH}$, lecz grupa estrowa.'
    final: '\text{pierścień benzenowy},\ \ -\text{OH},\ \ -\text{C}(=\text{O})-\text{O}-'
  - label: '(b) różnica względem kwasu salicylowego'
    steps:
      - text: 'Kwas salicylowy ma przy pierścieniu grupę $-\text{COOH}$ i grupę $-\text{OH}$.'
        op: 'Sprawdzamy, która grupa się zmieniła'
        why: 'Grupa $-\text{OH}$ została bez zmian. W grupie $-\text{COOH}$ wodór przy tlenie zastąpiła grupa $-\text{CH}_3$ – powstała grupa estrowa. Ubyło przy tym wiązanie $\text{O}-\text{H}$, przez które cząsteczki mogą się wiązać wodorowo – dlatego salicylan metylu jest lotną, silnie pachnącą cieczą.'
    final: '-\text{COOH} \text{ zastąpiona grupą estrową } -\text{COO}-\text{CH}_3'
  - label: '(c) wzór sumaryczny'
    steps:
      - text: 'Atomy węgla: $6$ w pierścieniu, $1$ w grupie estrowej i $1$ w grupie metylowej:'
        eq: 'N_{\text{C}} = 6 + 1 + 1 = 8'
        op: 'Liczymy wodory'
        why: 'Pierścień ma $6$ wierzchołków, ale dwa zajmują podstawniki – wodór zostaje tylko przy pozostałych $4$. Do tego $1$ wodór z grupy $-\text{OH}$ i $3$ z grupy $-\text{CH}_3$.'
      - eq: 'N_{\text{H}} = 4 + 1 + 3 = 8'
        op: 'Liczymy tlen'
        why: 'Dwa atomy tlenu są w grupie estrowej ($\text{C}=\text{O}$ i $-\text{O}-$), jeden – w grupie hydroksylowej.'
      - eq: 'N_{\text{O}} = 2 + 1 = 3'
        op: 'Zapisujemy w kolejności $\text{C}$, $\text{H}$, $\text{O}$'
    final: '\text{C}_8\text{H}_8\text{O}_3'
```

### Zadanie 4: Laboratorium rozpuszczalności i temperatur wrzenia w głowie

```reveal
title: 'Zadanie 4: Cztery substancje, dwa rozpuszczalniki'
prompt: 'Masz cztery nieopisane próbki: **heksan** ($\text{C}_6\text{H}_{14}$), **glicerol** ($\text{C}_3\text{H}_5(\text{OH})_3$), **kwas szczawiowy** ($\text{HOOC}-\text{COOH}$) oraz **kwas stearynowy** ($\text{C}_{17}\text{H}_{35}\text{COOH}$). **(a)** Przyporządkuj każdą substancję do rozpuszczalnika, w którym dobrze się rozpuszcza: **woda** czy **benzyna ekstrakcyjna**, i krótko uzasadnij wybór na podstawie budowy. **(b)** Wyjaśnij, dlaczego glicerol ma znacznie wyższą temperaturę wrzenia ($+290^\circ\text{C}$) niż heksan ($+69^\circ\text{C}$), mimo że ich masy cząsteczkowe są bardzo podobne ($92\text{ u}$ kontra $86\text{ u}$).'
hint: 'Policz w każdym związku stosunek grup polarnych ($-\text{OH}$, $-\text{COOH}$) do długości łańcucha węglowodorowego, a w punkcie (b) porównaj wiązania wodorowe z siłami van der Waalsa.'
idea: 'Podobne rozpuszcza się w podobnym: woda (dipol) wciąga cząsteczki z wieloma grupami polarnymi, a niepolarna benzyna – cząsteczki, w których przeważa łańcuch węglowodorowy. Porównujemy liczbę grup $-\text{OH}$ lub $-\text{COOH}$ z liczbą atomów węgla.'
parts:
  - label: '(a) glicerol'
    steps:
      - eq: '\text{C}_3\text{H}_5(\text{OH})_3: \quad \frac{3\text{ grupy } (-\text{OH})}{3\text{ atomy C}}'
        op: 'Każdy węgiel ma swój „zaczep” dla wody'
        why: 'Na każdy atom węgla przypada grupa $-\text{OH}$ – dipole wody chwytają cząsteczkę ze wszystkich stron. Substancja jest silnie hydrofilowa.'
    final: '\text{glicerol – woda}'
  - label: '(a) kwas szczawiowy'
    steps:
      - eq: '\text{HOOC}-\text{COOH}: \quad \frac{2\text{ grupy } (-\text{COOH})}{2\text{ atomy C}}'
        op: 'Każdy węgiel ma swój „zaczep” dla wody'
        why: 'Oba atomy węgla należą do silnie polarnych grup karboksylowych – w cząsteczce nie ma ani kawałka niepolarnego łańcucha.'
    final: '\text{kwas szczawiowy – woda}'
  - label: '(a) heksan'
    steps:
      - eq: '\text{C}_6\text{H}_{14}: \quad 0\text{ grup polarnych}'
        op: 'Brak „zaczepów” dla wody'
        why: 'Same wiązania $\text{C}-\text{C}$ i $\text{C}-\text{H}$ – cząsteczka nie ma biegunów, więc woda nie ma się czego chwycić. Z niepolarną benzyną heksan miesza się bez oporu.'
    final: '\text{heksan – benzyna ekstrakcyjna}'
  - label: '(a) kwas stearynowy'
    steps:
      - eq: '\text{C}_{17}\text{H}_{35}\text{COOH}: \quad \frac{1\text{ grupa } (-\text{COOH})}{18\text{ atomów C}}'
        op: 'Przeważa łańcuch węglowodorowy'
        why: 'Jedna grupa $-\text{COOH}$ nie zrównoważy $17$-węglowego ogona bez biegunów – dla wody cząsteczka jest prawie w całości niepolarna.'
    final: '\text{kwas stearynowy – benzyna ekstrakcyjna}'
  - label: '(b) glicerol wrze dużo wyżej niż heksan'
    steps:
      - text: 'Masy cząsteczkowe są prawie równe ($92\text{ u}$ i $86\text{ u}$), a temperatury wrzenia bardzo różne:'
        eq: '\Delta T_{\text{wrz}} = 290^\circ\text{C} - 69^\circ\text{C} = 221^\circ\text{C}'
        op: 'Szukamy przyczyny w przyciąganiu między cząsteczkami'
        why: 'Wrzenie to odrywanie cząsteczek od siebie. Cząsteczki heksanu trzymają się tylko słabymi siłami van der Waalsa. Każda cząsteczka glicerolu ma $3$ grupy $-\text{OH}$: wodór $\delta^+$ jednej cząsteczki przyciąga tlen $\delta^-$ sąsiedniej – powstaje gęsta sieć wiązań wodorowych, którą trzeba rozerwać.'
    final: '\text{wiązania wodorowe (glicerol)} \gg \text{siły van der Waalsa (heksan)}'
```

## Sprawdź się – mini-sprawdzian podsumowujący

Na rozgrzewkę połącz pojęcie lub parę związków z właściwym opisem, a potem rozwiąż cztery zadania testowe:

```match
title: 'Błyskawiczna rozgrzewka: pojęcia, izomery i właściwości'
pairs:
  - { left: 'butan i 2-metylopropan (C₄H₁₀)', right: 'izomery szkieletowe – ten sam wzór sumaryczny, inny kształt łańcucha' }
  - { left: 'etanol i eter dimetylowy (C₂H₆O)', right: 'izomery grup funkcyjnych – różnica temperatury wrzenia ponad 100 °C' }
  - { left: 'kwas oleinowy (C₁₇H₃₃COOH)', right: 'nienasycony kwas tłuszczowy z 1 wiązaniem C=C, nierozpuszczalny w wodzie' }
  - { left: 'glicerol (propano-1,2,3-triol)', right: '3 grupy –OH tworzące gęstą sieć wiązań wodorowych (lepki, +290 °C)' }
  - { left: 'salicylan metylu (C₈H₈O₃)', right: 'pierścień benzenowy + grupa –OH + grupa estrowa (brak grupy –COOH)' }
```

```quiz
title: Sprawdzian z chemii organicznej – 4 kluczowe pytania
questions:
  - question: 'Który zestaw zawiera WYŁĄCZNIE poprawnie dobrane pary: nazwa zwyczajowa – wzór?'
    options:
      - text: 'acetylen: $\text{C}_2\text{H}_2$; kwas mrówkowy: $\text{HCOOH}$; kwas oleinowy: $\text{C}_{17}\text{H}_{33}\text{COOH}$'
        correct: true
      - text: 'etylen: $\text{C}_2\text{H}_2$; kwas octowy: $\text{CH}_3\text{COOH}$; glicerol: $\text{C}_3\text{H}_5(\text{OH})_3$'
        feedback: 'Etylen (eten) ma wzór $\text{C}_2\text{H}_4$, a $\text{C}_2\text{H}_2$ to acetylen (etyn)!'
      - text: 'kwas szczawiowy: $\text{HCOOH}$; kwas stearynowy: $\text{C}_{17}\text{H}_{35}\text{COOH}$; kwas palmitynowy: $\text{C}_{15}\text{H}_{31}\text{COOH}$'
        feedback: '$\text{HCOOH}$ to kwas mrówkowy, a kwas szczawiowy ma dwie grupy karboksylowe: $\text{HOOC}-\text{COOH}$.'
      - text: 'kwas mlekowy: $\text{CH}_3\text{COOH}$; kwas salicylowy: $\text{C}_6\text{H}_4(\text{OH})\text{COOH}$'
        feedback: '$\text{CH}_3\text{COOH}$ to kwas octowy! Kwas mlekowy ma dodatkową grupę hydroksylową: $\text{CH}_3-\text{CH(OH)}-\text{COOH}$.'
    explanation: 'Acetylen to $\text{C}_2\text{H}_2$, kwas mrówkowy to $\text{HCOOH}$, a nienasycony kwas oleinowy (o dwa wodory mniej niż stearynowy $\text{C}_{17}\text{H}_{35}\text{COOH}$) ma wzór $\text{C}_{17}\text{H}_{33}\text{COOH}$.'
  - question: 'Ile istnieje różnych izomerów konstytucyjnych o wzorze sumarycznym $\text{C}_5\text{H}_{12}$ (alkanów) i jak brzmią ich nazwy systematyczne?'
    options:
      - text: '$3$ izomery: pentan, 2-metylobutan oraz 2,2-dimetylopropan'
        correct: true
      - text: '$2$ izomery: pentan oraz 2-metylobutan'
        feedback: 'Pominięto najbardziej rozgałęziony izomer z centralnym atomem węgla otoczonym czterema grupami metylowymi: 2,2-dimetylopropan!'
      - text: '$4$ izomery: pentan, 2-metylobutan, 3-metylobutan oraz 2,2-dimetylopropan'
        feedback: '„3-metylobutan” to dokładnie ta sama cząsteczka co 2-metylobutan, tylko ponumerowana od złego końca!'
    explanation: 'Dla alkanu $\text{C}_5\text{H}_{12}$ istnieją dokładnie $3$ izomery szkieletowe: prosty pentan oraz rozgałęzione 2-metylobutan i 2,2-dimetylopropan.'
  - question: 'Wskaż grupę funkcyjną i pierścień występujące w **aspirynie (kwasie acetylosalicylowym)**, ale NIEobecne w **mentolu**.'
    options:
      - text: 'pierścień benzenowy, grupa karboksylowa ($-\text{COOH}$) oraz grupa estrowa ($-\text{COO}-$)'
        correct: true
      - text: 'grupa hydroksylowa ($-\text{OH}$) oraz pierścień cykloheksanowy'
        feedback: 'Dokładnie odwrotnie! To mentol ma grupę $-\text{OH}$ i nasycony pierścień cykloheksanowy, a aspiryna nie ma wolnej grupy $-\text{OH}$ (została zamieniona w ester) i ma pierścień benzenowy.'
      - text: 'wiązanie potrójne $\text{C}\equiv\text{C}$ oraz podstawnik chlorowy $-\text{Cl}$'
        feedback: 'Ani aspiryna, ani mentol nie zawierają wiązań potrójnych ani halogenów.'
    explanation: 'Aspiryna zawiera pierścień benzenowy, grupę $-\text{COOH}$ i grupę estrową; mentol ma nasycony pierścień cykloheksanowy i pojedynczą grupę $-\text{OH}$.'
  - question: 'Która z poniższych substancji **rozpuści się w benzynie ekstrakcyjnej**, ale **praktycznie NIE rozpuści się w wodzie**?'
    options:
      - text: 'mentol ($\text{C}_{10}\text{H}_{20}\text{O}$)'
        correct: true
      - text: 'kwas cytrynowy ($\text{C}_6\text{H}_8\text{O}_7$)'
        feedback: 'Kwas cytrynowy ma aż $3$ grupy $-\text{COOH}$ i $1$ grupę $-\text{OH}$ na $6$ atomów $\text{C}$ – świetnie rozpuszcza się w wodzie, a nie w benzynie.'
      - text: 'glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$)'
        feedback: 'Glukoza ma $5$ grup $-\text{OH}$, więc jest silnie polarna (rozpuszcza się w wodzie, nie w benzynie).'
      - text: 'kwas mlekowy ($\text{CH}_3-\text{CH(OH)}-\text{COOH}$)'
        feedback: 'Kwas mlekowy ma aż dwie silne grupy polarne ($-\text{OH}$ i $-\text{COOH}$) na zaledwie $3$ atomy węgla – bardzo dobrze rozpuszcza się w wodzie.'
    explanation: 'W mentolu na $10$-węglowy niepolarny szkielet przypada tylko jedna grupa $-\text{OH}$, więc dominuje charakter hydrofobowy – rozpuszcza się w niepolarnej benzynie ekstrakcyjnej, a nie w wodzie.'
```

## Podsumowanie – lista kontrolna przed sprawdzianem

Zaznacz w myślach każdy punkt, który już masz w małym palcu:

- **Teoria strukturalna i 4 wzory:** pilnuję czterowartościowości węgla ($4$), dwuwartościowości tlenu ($2$), jednowartościowości wodoru i halogenów ($1$) oraz sprawnie zamieniam wzór szkieletowy na półstrukturalny i sumaryczny.
- **Grupy funkcyjne i klasy związków:** bez wahania wskazuję w małych i dużych cząsteczkach (np. w aspirynie, ibuprofenie, witaminie C, mentolu i limonenie) wiązania $\text{C}=\text{C}$ i $\text{C}\equiv\text{C}$, pierścień benzenowy, halogeny oraz grupy $-\text{OH}$, $-\text{COOH}$ i estrową.
- **Nazewnictwo:** nazywam systematycznie związki do $8$ atomów $\text{C}$ (wybierając najdłuższy łańcuch z główną grupą funkcyjną i najniższe lokanty) oraz znam z pamięci wszystkie **$11$ nazw zwyczajowych**.
- **Izomeria konstytucyjna:** potrafię narysować wszystkie izomery szkieletowe, położenia i grup funkcyjnych (np. dla $\text{C}_5\text{H}_{12}$ i $\text{C}_4\text{H}_{10}\text{O}$) bez powtarzania tej samej cząsteczki odwróconej tyłem.
- **Polarność, wiązania wodorowe i rozpuszczalność:** oceniam przeciąganie liny między grupami $-\text{OH}$/$-\text{COOH}$ a łańcuchem węglowodorowym, tłumaczę regułę „podobne rozpuszcza podobne” (woda vs benzyna ekstrakcyjna) oraz skoki temperatur wrzenia (etan vs etanol vs glicerol).
