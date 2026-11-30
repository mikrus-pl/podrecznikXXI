---
title: "Alkohole: metanol i etanol – budowa, palność i biopaliwa"
requirements: ["6.7", "6.8", "6.9"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz budowę alkoholi jako pochodnych węglowodorów z grupą hydroksylową –OH,'
  - 'zapiszesz wzory sumaryczne, narysujesz wzory strukturalne i opiszesz modele cząsteczek metanolu i etanolu,'
  - 'porównasz palność metanolu i etanolu oraz zbilansujesz równania ich spalania całkowitego i niecałkowitego,'
  - 'ocenisz zalety i wady środowiskowe stosowania metanolu i etanolu (bioetanolu) jako biopaliw.'
keywords: [alkohole, grupa hydroksylowa, grupa funkcyjna, metanol, etanol, spalanie alkoholi, palność, biopaliwa, bioetanol, E10, E85, biometanol, obieg węgla]
---

## Co oznacza napis „E10” na stacji benzynowej?

Podczas tankowania samochodu na stacji paliw obok symbolu benzyny 95 widnieje dziś zielony znaczek **E10**. Co kryje się pod literą „E”? To skrót od słowa **etanol** – a liczba 10 informuje, że w takim paliwie znajduje się do 10% bioetanolu wytworzonego z roślin.

Ten sam związek chemiczny znamy z płynów do dezynfekcji rąk, perfum oraz palników spirytusowych w szkolnym laboratorium. Z kolei jego mniejszy „krewny” – **metanol** – napędza motocykle żużlowe oraz coraz częściej nowoczesne statki kontenerowe, ale jednocześnie jest śmiertelną trucizną. Jak zbudowane są cząsteczki tych dwóch alkoholi, jak się palą i czy roślinne biopaliwa naprawdę są idealnym ratunkiem dla klimatu?

## Jak z alkanu powstaje alkohol? Grupa hydroksylowa –OH

W poprzedniej lekcji poznaliśmy najprostsze alkany: metan ($\text{CH}_4$) i etan ($\text{C}_2\text{H}_6$). Teraz wykonajmy jedną, drobną podmianę na modelu cząsteczki: **odepnij jeden atom wodoru ($\text{H}$) i w jego miejsce doczep dwuatomową grupę $-\text{OH}$** (atom tlenu połączony z atomem wodoru).

```scene
model: chemia/alkany-i-alkohole
title: 'Jeden atom H zamieniony na grupę –OH'
caption: 'Przełącz „Grupa –OH” i porównaj alkan z alkoholem. Model: kąty i długości wiązań jak w prawdziwych cząsteczkach, wielkość kulek umowna.'
height: 460
controls:
  - { id: n, label: Liczba atomów węgla, type: slider, min: 1, max: 2, step: 1, value: 1 }
  - { id: oh, label: Grupa –OH zamiast jednego H, type: toggle, value: false }
  - id: widok
    label: Zapis
    type: choice
    options: [{ value: wzor, label: wzór strukturalny }, { value: model, label: model kulkowo-pręcikowy }]
steps:
  - title: Zaczynamy od metanu
    text: 'Znany z poprzedniej lekcji metan $\text{CH}_4$: cztery atomy H wokół jednego atomu C.'
    state: { n: 1, oh: false, widok: wzor }
  - title: Zamiana H na –OH
    text: 'Odpinamy skrajny atom H i w jego miejsce doczepiamy grupę **–OH**. Powstaje **metanol** $\text{CH}_3\text{OH}$. Tlen ma 2 kreski: jedną do węgla, drugą do wodoru.'
    state: { n: 1, oh: true, widok: wzor }
    focus: grupa-oh
  - title: Z etanu – etanol
    text: 'Ta sama zamiana w etanie daje **etanol** $\text{C}_2\text{H}_5\text{OH}$. Licząc atomy H, pamiętaj o tym w grupie –OH: $5 + 1 = 6$.'
    state: { n: 2, oh: true, widok: wzor }
  - title: Czerwona kulka tlenu
    text: 'W modelu kulkowo-pręcikowym tlen to **czerwona kulka** z dwoma łącznikami ustawionymi pod kątem. Metanol: 1 czarna, 1 czerwona i 4 białe kulki oraz 5 łączników.'
    state: { n: 1, oh: true, widok: model }
  - title: Model etanolu
    text: 'Etanol: 2 czarne, 1 czerwona i 6 białych kulek oraz 8 łączników. Grupa –OH siedzi na końcu krótkiego łańcucha.'
    state: { n: 2, oh: true, widok: model }
  - title: Mała grupa – duża zmiana
    text: 'Etan jest w 20 °C gazem, a etanol – **cieczą**, która miesza się z wodą w każdym stosunku. Przełącz „Grupa –OH” i porównaj.'
    state: { n: 2, oh: true, widok: wzor }
    focus: wlasciwosci
parts:
  - id: grupa-oh
    name: Grupa hydroksylowa –OH
    text: 'Atom tlenu połączony z atomem wodoru. To **grupa funkcyjna** alkoholi – decyduje o ich właściwościach.'
  - id: atom-c
    name: Atomy węgla
    text: 'Zawsze 4 wiązania (czarne kulki z czterema otworami).'
  - id: atom-h
    name: Atomy wodoru
    text: 'Zawsze 1 wiązanie (białe kulki z jednym otworem).'
  - id: wiazania
    name: Wiązania
    text: 'Wszystkie wiązania w metanolu i etanolu są pojedyncze: C–C, C–H, C–O i O–H.'
  - id: wzor-sumaryczny
    name: Wzór sumaryczny
    text: 'Grupę –OH zapisujemy osobno na końcu wzoru: $\text{CH}_3\text{OH}$, $\text{C}_2\text{H}_5\text{OH}$.'
  - id: wzor-polstrukturalny
    name: Wzór półstrukturalny
    text: '$\text{CH}_3-\text{OH}$ i $\text{CH}_3-\text{CH}_2-\text{OH}$ – widać, do którego węgla przyłączona jest grupa –OH.'
  - id: licznik
    name: Liczba wiązań i kulek
    text: 'W modelu: ile kulek każdego koloru i ile łączników potrzeba do zbudowania cząsteczki.'
  - id: wlasciwosci
    name: Właściwości
    text: 'Metanol i etanol to bezbarwne, lotne, łatwopalne ciecze, które mieszają się z wodą w każdym stosunku.'
```

Tę dwuatomową grupę nazywamy **grupą hydroksylową**. Ponieważ to właśnie ona decyduje o charakterystycznych właściwościach całej rodziny związków, nazywamy ją **grupą funkcyjną alkoholi**.

```callout
kind: definicja
title: Alkohole i grupa hydroksylowa
text: '**Alkohole** to związki organiczne będące pochodnymi węglowodorów, w których co najmniej jeden atom wodoru został zastąpiony **grupą hydroksylową** ($-\text{OH}$). Zastępując jeden atom wodoru w metanie ($\text{CH}_4$), otrzymujemy **metanol** ($\text{CH}_3\text{OH}$), a w etanie ($\text{C}_2\text{H}_6$) – **etanol** ($\text{C}_2\text{H}_5\text{OH}$).'
```

Zobacz, jak ogromną zmianę wywołuje ta jedna mała grupa $-\text{OH}$! Metan i etan w temperaturze pokojowej są gazami i w ogóle nie rozpuszczają się w wodzie. Tymczasem metanol i etanol są **bezbarwnymi, lotnymi cieczami**, które **mieszają się z wodą w każdym stosunku**!

### Wzory sumaryczne, strukturalne i modele metanolu i etanolu

Nazwy prostych alkoholi tworzymy bardzo prosto: do nazwy odpowiedniego alkanu dodajemy końcówkę **-ol** (metan $\to$ **metanol**, etan $\to$ **etanol**). Pamiętaj o wartościowości wszystkich trzech pierwiastków:
- węgiel ($\text{C}$) – czterowartościowy (**4 kreski**),
- tlen ($\text{O}$) – dwuwartościowy (**2 kreski**),
- wodór ($\text{H}$) – jednowartościowy (**1 kreska**).

#### 1. Metanol – CH₃OH

Powstaje przez zastąpienie jednego atomu wodoru w metanie grupą $-\text{OH}$:

```text
    H
    |
H - C - O - H
    |
    H
```

#### 2. Etanol – C₂H₅OH

Powstaje przez zastąpienie jednego atomu wodoru w etanie grupą $-\text{OH}$:

```text
    H   H
    |   |
H - C - C - O - H
    |   |
    H   H
```

W **modelach kulkowo-pręcikowych** do czarnych kulek węgla ($\text{C}$, 4 otwory) i białych kulek wodoru ($\text{H}$, 1 otwór) dochodzi trzeci kolor: **czerwona kulka** z dwoma otworami ustawionymi pod kątem, która oznacza atom **tlenu ($\text{O}$)**. W cząsteczce metanolu ($\text{CH}_3\text{OH}$) użyjesz więc 1 czarnej, 1 czerwonej i 4 białych kulek (oraz 5 łączników), a w cząsteczce etanolu ($\text{C}_2\text{H}_5\text{OH}$) – 2 czarnych, 1 czerwonej i 6 białych kulek (oraz 8 łączników).

```callout
kind: uwaga
title: Wyglądają tak samo, ale metanol to śmiertelna trucizna!
text: 'Metanol i etanol to bezbarwne, przezroczyste ciecze o bardzo podobnym, ostrym zapachu – **nie da się ich odróżnić na oko ani węchem**. Tymczasem **metanol jest silnie toksyczny**: już kilka mililitrów może spowodować trwałą ślepotę, a kilkanaście mililitrów bywa śmiertelne (groźne jest także wdychanie jego par!). Szczegółowe działanie obu alkoholi na organizm zbadamy w następnej lekcji laboratoryjnej.'
```

## Badanie palności i spalanie metanolu oraz etanolu

Oba alkohole są bardzo **łatwopalne** – dlatego etanol służy jako czyste paliwo w szkolnych palnikach spirytusowych, a oba związki bada się jako paliwa silnikowe.

### Doświadczenie (pokaz pod wyciągiem): porównanie palności metanolu i etanolu

**Sprzęt i odczynniki:** dwie parownice porcelanowe, długie łuczywko i zapałki, małe próbki (po kilka mililitrów) metanolu ($\text{CH}_3\text{OH}$) i etanolu ($\text{C}_2\text{H}_5\text{OH}$), wyciąg laboratoryjny, okulary ochronne.

Do pierwszej parownicy wlewamy niewielką ilość metanolu, a do drugiej – etanolu. Odsłaniamy szybkę wyciągu tylko na bezpieczną wysokość, oddalamy butelki z alkoholami i ostrożnie podpalamy obie próbki długim łuczywkiem.

**Obserwacje:**
- Oba alkohole zapalają się **błyskawicznie**, już przy samym zbliżeniu płomienia łuczywka (nad cieczami unoszą się łatwopalne pary).
- **Metanol** spala się bardzo **bladym, niebieskawym płomieniem**, który w jasnym świetle dziennym jest niemal niewidoczny! Nie wydziela przy tym sadzy.
- **Etanol** spala się wyraźniejszym, **jasnoniebieskim płomieniem** (czasem z lekko żółtawymi końcówkami), także czysto i bez wyraźnego kopcenia.

**Wniosek:** Zarówno metanol, jak i etanol są substancjami łatwopalnymi. Dzięki temu, że każda ich cząsteczka zawiera już w sobie atom tlenu, spalają się czyściej (z mniejszą tendencją do kopcenia) niż wiele ciekłych frakcji ropy naftowej.

### Jak bezbłędnie bilansować równania spalania alkoholi?

Podobnie jak w przypadku alkanów, alkohole mogą ulegać **spalaniu całkowitemu** (dużo tlenu – powstają $\text{CO}_2$ i $\text{H}_2\text{O}$), **półspalaniu** (ograniczony dostęp tlenu – powstają $\text{CO}$ i $\text{H}_2\text{O}$) oraz **spalaniu niecałkowitemu kopcącemu** (bardzo mało tlenu – powstają $\text{C}$ i $\text{H}_2\text{O}$).

Jest tu jednak jedna bardzo ważna pułapka!

```callout
kind: wskazowka
title: Nie zapomnij o atomie tlenu WEWNĄTRZ cząsteczki alkoholu!
text: 'Kiedy bilansujesz spalanie $\text{CH}_3\text{OH}$ albo $\text{C}_2\text{H}_5\text{OH}$, pamiętaj: **jedna cząsteczka alkoholu wnosi po lewej stronie już 1 atom tlenu**! Gdy policzysz wszystkie atomy tlenu po prawej stronie, **najpierw odejmij tlen obecny w alkoholu**, a dopiero pozostałą liczbę podziel przez 2, aby dobrać współczynnik przed $\text{O}_2$. Uwaga też na wodór: w $\text{CH}_3\text{OH}$ są razem $3 + 1 = 4$ atomy H, a w $\text{C}_2\text{H}_5\text{OH}$ jest razem $5 + 1 = 6$ atomów H!'
```

Prześledźmy tę metodę krok po kroku na dwóch najważniejszych równaniach – spalaniu całkowitym metanolu i etanolu.

```derivation
title: 'Przykład 1 – Spalanie całkowite metanolu'
task: '\text{CH}_3\text{OH} + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}'
idea: 'Atomy nie znikają ani nie powstają – zmieniają tylko partnerów. Każdy atom C z metanolu trafia do $\text{CO}_2$, każdy atom H – do wody, więc po obu stronach musi być tyle samo atomów każdego pierwiastka. Bilansujemy w kolejności C → H → O, a przy tlenie pamiętamy, że jeden jego atom jest już w cząsteczce alkoholu (w grupie $-\text{OH}$).'
steps:
  - eq: '\text{CH}_3\text{OH} + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}'
    op: 'Uzgadniamy wodór: $2\,\text{H}_2\text{O}$'
    why: 'Węgiel już się zgadza: $1$ atom C po lewej i $1$ w $\text{CO}_2$. Wodoru w $\text{CH}_3\text{OH}$ jest $3 + 1 = 4$ (razem z H w grupie $-\text{OH}$), a każda cząsteczka wody zabiera $2$ atomy H – potrzeba $4 : 2 = 2$ cząsteczek wody. Współczynnik mnoży całą cząsteczkę, wzorów nie zmieniamy.'
  - eq: '\text{CH}_3\text{OH} + \text{O}_2 \longrightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}'
    op: 'Liczymy tlen: po prawej $2 + 2 \cdot 1 = 4$ atomy, $1$ wnosi metanol'
    why: 'Tlen w produktach pochodzi z dwóch źródeł: z grupy $-\text{OH}$ metanolu i z cząsteczek $\text{O}_2$. Z $\text{O}_2$ musi więc przyjść $4 - 1 = 3$ atomy, a każda cząsteczka $\text{O}_2$ ma ich $2$ – to $\frac{3}{2}$ cząsteczki.'
  - eq: '\text{CH}_3\text{OH} + \frac{3}{2}\,\text{O}_2 \longrightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}'
    op: 'Mnożymy wszystkie współczynniki przez $2$'
    why: 'Półtorej cząsteczki nie istnieje, więc w równaniu stosujemy najmniejsze liczby całkowite. Mnożymy wszystkie współczynniki, żeby nie zmienić proporcji: dwa razy więcej metanolu potrzebuje dwa razy więcej tlenu.'
final: '2\,\text{CH}_3\text{OH} + 3\,\text{O}_2 \longrightarrow 2\,\text{CO}_2 + 4\,\text{H}_2\text{O}'
result: 'Sprawdzenie bilansu: po obu stronach mamy $2\ \text{C}$, $8\ \text{H}$ oraz $8\ \text{O}$ ($2 + 6 = 8$ i $4 + 4 = 8$).'
```

```derivation
title: 'Przykład 2 – Spalanie całkowite etanolu'
task: '\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}'
idea: 'Ta sama metoda: atomy C z etanolu trafiają do $\text{CO}_2$, atomy H – do wody. Bilansujemy C → H → O i znowu odejmujemy atom tlenu, który etanol wnosi w grupie $-\text{OH}$.'
steps:
  - eq: '\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \longrightarrow \text{CO}_2 + \text{H}_2\text{O}'
    op: 'Uzgadniamy węgiel: $2\,\text{CO}_2$'
    why: 'Cząsteczka etanolu ma $2$ atomy C, a każdy z nich trafia do osobnej cząsteczki $\text{CO}_2$.'
  - eq: '\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \longrightarrow 2\,\text{CO}_2 + \text{H}_2\text{O}'
    op: 'Uzgadniamy wodór: $3\,\text{H}_2\text{O}$'
    why: 'W $\text{C}_2\text{H}_5\text{OH}$ jest $5 + 1 = 6$ atomów H, a każda cząsteczka wody zabiera $2$: $6 : 2 = 3$.'
  - eq: '\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \longrightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}'
    op: 'Liczymy tlen: po prawej $2 \cdot 2 + 3 \cdot 1 = 7$ atomów, $1$ wnosi etanol'
    why: 'Z cząsteczek $\text{O}_2$ musi przyjść $7 - 1 = 6$ atomów tlenu, czyli $6 : 2 = 3$ cząsteczki. Wychodzi liczba całkowita – tym razem nie trzeba mnożyć przez $2$.'
final: '\text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 \longrightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}'
result: 'Sprawdzenie bilansu: po obu stronach są $2\ \text{C}$, $6\ \text{H}$ oraz $7\ \text{O}$ ($1 + 6 = 7$ i $4 + 3 = 7$).'
```

### Wszystkie równania spalania metanolu i etanolu

Sprawdź bilans atomów C, H i O w każdym z sześciu równań – zauważ, że w etanolu w każdym typie spalania liczba potrzebnych atomów tlenu z $\text{O}_2$ wychodzi parzysta, więc nie trzeba mnożyć przez 2!

| Alkohol | Spalanie całkowite ($\to \text{CO}_2 + \text{H}_2\text{O}$) | Półspalanie ($\to \text{CO} + \text{H}_2\text{O}$) | Spalanie niecałkowite ($\to \text{C} + \text{H}_2\text{O}$) |
|---|---|---|---|
| **Metanol** ($\text{CH}_3\text{OH}$) | $\text{2 CH}_3\text{OH} + \text{3 O}_2 \to \text{2 CO}_2 + \text{4 H}_2\text{O}$ | $\text{CH}_3\text{OH} + \text{O}_2 \to \text{CO} + \text{2 H}_2\text{O}$ | $\text{2 CH}_3\text{OH} + \text{O}_2 \to \text{2 C} + \text{4 H}_2\text{O}$ |
| **Etanol** ($\text{C}_2\text{H}_5\text{OH}$) | $\text{C}_2\text{H}_5\text{OH} + \text{3 O}_2 \to \text{2 CO}_2 + \text{3 H}_2\text{O}$ | $\text{C}_2\text{H}_5\text{OH} + \text{2 O}_2 \to \text{2 CO} + \text{3 H}_2\text{O}$ | $\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \to \text{2 C} + \text{3 H}_2\text{O}$ |

## Metanol i etanol jako biopaliwa – szansa i wyzwania dla klimatu

Skoro przy spalaniu alkoholi powstaje $\text{CO}_2$, to dlaczego dodaje się bioetanol do benzyny (paliwo **E10** w Europie, paliwo **E85** zawierające do 85% etanolu w przystosowanych autach m.in. w Brazylii i USA), a w żegludze morskiej buduje się coraz więcej statków na **biometanol** i **e-metanol**?

Klucz tkwi w **pochodzeniu węgla**:
- **Bioetanol** wytwarza się z roślin (np. kukurydzy, trzciny cukrowej, buraków cukrowych, zbóż) w procesie fermentacji cukrów przez drożdże, a w nowoczesnych zakładach także z odpadów rolniczych (słomy, trocin).
- **Biometanol** powstaje z przetwarzania biomasy, biogazu z odpadów komunalnych i rolniczych, a tzw. **e-metanol** produkuje się chemicznie z wychwyconego $\text{CO}_2$ oraz wodoru uzyskanego z wykorzystaniem energii odnawialnej (OZE).

Rośliny, z których powstaje biopaliwo, najpierw **pobrały $\text{CO}_2$ z atmosfery** podczas fotosyntezy. Kiedy później spalamy bioetanol w silniku, ten sam węgiel wraca do atmosfery – obieg węgla jest w dużym stopniu **zamknięty** (inaczej niż w przypadku benzyny z ropy naftowej, która uwalnia węgiel uwięziony pod ziemią setki milionów lat temu).

Czy to oznacza, że biopaliwa są bez wad? Nie! Aby ocenić je uczciwie i naukowo, trzeba spojrzeć na obie strony bilansu.

| Zalety metanolu i etanolu jako biopaliw | Wady i wyzwania środowiskowe |
|---|---|
| **Częściowo zamknięty obieg węgla** – ograniczają uwalnianie dodatkowego węgla kopalnego z głębi Ziemi | **Konkurencja o ziemię uprawną** – pola pod kukurydzę lub trzcinę cukrową mogą wypierać uprawy żywności albo prowadzić do wycinki lasów |
| **Odnawialny surowiec** – zmniejszają uzależnienie transportu od ograniczonych złóż ropy naftowej | **Duże zużycie wody i nawozów sztucznych** na intensywnych plantacjach (nawozy mogą zanieczyszczać rzeki i wody gruntowe) |
| **Czystsze spalanie** – atom tlenu w cząsteczce alkoholu ogranicza powstawanie sadzy i $\text{CO}$ w spalinach | **Emisje przy produkcji** – traktory, transport i energochłonna destylacja bioetanolu często wciąż zużywają paliwa kopalne, więc bilans $\text{CO}_2$ nie jest zerowy |
| **Wszechstronne zastosowanie** – od dodatków E10/E85 w autach po biometanol w dużych statkach morskich i ogniwach paliwowych | **Spadek bioróżnorodności** na wielkich monokulturach roślin energetycznych oraz mniejsza ilość energii z 1 litra paliwa niż w czystej benzynie |

```callout
kind: ciekawostka
title: Dlaczego żużlowcy ścigają się na metanolu, a nie na benzynie?
text: 'W sporcie żużlowym stosuje się czysty metanol z dwóch ważnych powodów. Po pierwsze pozwala na bardzo wysoką moc małego silnika bez jego przegrzewania. Po drugie – w razie wypadku na torze pożar metanolu **można bezpiecznie gasić wodą**, bo metanol (w przeciwieństwie do benzyny!) doskonale miesza się z wodą i rozcieńczony natychmiast przestaje się palić.'
```

Największe nadzieje klimatyczne wiąże się dziś z tzw. **biopaliwami drugiej generacji** (wytwarzanymi ze słomy, zrębków drzewnych, bioodpadów komunalnych zamiast z jadalnego ziarna) oraz z **e-metanolem** produkowanym za pomocą prądu ze słońca i wiatru. Wtedy zyskujemy korzyści dla klimatu bez zabierania ziemi pod uprawy żywności.

## Poćwicz w praktyce

```match
title: Połącz pojęcie lub wzór z właściwym opisem
pairs:
  - { left: 'Grupa $-\text{OH}$', right: 'Grupa hydroksylowa – grupa funkcyjna decydująca o właściwościach alkoholi' }
  - { left: '$\text{CH}_3\text{OH}$', right: 'Metanol – silnie toksyczny alkohol palący się bladoniebieskim płomieniem' }
  - { left: '$\text{C}_2\text{H}_5\text{OH}$', right: 'Etanol – składnik paliw E10 i E85 oraz płynów dezynfekujących' }
  - { left: 'Biopaliwo II generacji', right: 'Biopaliwo wytwarzane z odpadów roślinnych (np. słomy), niekonkurujące z żywnością' }
```

```reveal
title: Zadanie 1 – Sprawdź bilans spalania niecałkowitego alkoholi
prompt: |
  Zapisz i sprawdź bilans atomów dla dwóch reakcji:
  1. półspalania (do $\text{CO}$) **etanolu** ($\text{C}_2\text{H}_5\text{OH}$),
  2. spalania niecałkowitego kopcącego (do $\text{C}$) **metanolu** ($\text{CH}_3\text{OH}$).
hint: 'Pamiętaj o odjęciu 1 atomu tlenu znajdującego się już w cząsteczce alkoholu, zanim podzielisz brakujące atomy tlenu przez 2!'
idea: 'Atomy nie znikają – zmienia się tylko to, z czym się łączą. Przy małej ilości tlenu węgiel z alkoholu trafia do $\text{CO}$ albo zostaje jako sadza ($\text{C}$), a wodór zawsze do wody. Bilansujemy C → H → O i odejmujemy atom tlenu z grupy $-\text{OH}$, zanim dobierzemy $\text{O}_2$.'
parts:
  - label: '1. Półspalanie etanolu'
    task: '\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \longrightarrow \text{CO} + \text{H}_2\text{O}'
    steps:
      - eq: '\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \longrightarrow \text{CO} + \text{H}_2\text{O}'
        op: 'Uzgadniamy węgiel: $2\,\text{CO}$'
        why: 'Etanol ma $2$ atomy C. Przy ograniczonym dostępie tlenu każdy z nich łączy się tylko z jednym atomem tlenu – powstają $2$ cząsteczki $\text{CO}$.'
      - eq: '\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \longrightarrow 2\,\text{CO} + \text{H}_2\text{O}'
        op: 'Uzgadniamy wodór: $3\,\text{H}_2\text{O}$'
        why: 'W $\text{C}_2\text{H}_5\text{OH}$ jest $5 + 1 = 6$ atomów H, czyli $6 : 2 = 3$ cząsteczki wody.'
      - eq: '\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \longrightarrow 2\,\text{CO} + 3\,\text{H}_2\text{O}'
        op: 'Liczymy tlen: po prawej $2 + 3 = 5$ atomów, $1$ wnosi etanol'
        why: 'Z cząsteczek $\text{O}_2$ potrzeba $5 - 1 = 4$ atomów tlenu, czyli dokładnie $4 : 2 = 2$ cząsteczki $\text{O}_2$.'
    final: '\text{C}_2\text{H}_5\text{OH} + 2\,\text{O}_2 \longrightarrow 2\,\text{CO} + 3\,\text{H}_2\text{O}'
  - label: '2. Spalanie metanolu do sadzy'
    task: '\text{CH}_3\text{OH} + \text{O}_2 \longrightarrow \text{C} + \text{H}_2\text{O}'
    steps:
      - eq: '\text{CH}_3\text{OH} + \text{O}_2 \longrightarrow \text{C} + \text{H}_2\text{O}'
        op: 'Uzgadniamy wodór: $2\,\text{H}_2\text{O}$'
        why: 'Węgiel już się zgadza – jedyny atom C zostaje jako sadza. Wodoru w $\text{CH}_3\text{OH}$ jest $3 + 1 = 4$, czyli $2$ cząsteczki wody.'
      - eq: '\text{CH}_3\text{OH} + \text{O}_2 \longrightarrow \text{C} + 2\,\text{H}_2\text{O}'
        op: 'Liczymy tlen: po prawej $2$ atomy, $1$ wnosi metanol'
        why: 'Z cząsteczek $\text{O}_2$ brakuje $2 - 1 = 1$ atomu tlenu, czyli pół cząsteczki.'
      - eq: '\text{CH}_3\text{OH} + \frac{1}{2}\,\text{O}_2 \longrightarrow \text{C} + 2\,\text{H}_2\text{O}'
        op: 'Mnożymy wszystkie współczynniki przez $2$'
        why: 'Pół cząsteczki nie istnieje – mnożymy wszystkie współczynniki, żeby były liczbami całkowitymi, a proporcje między substancjami się nie zmieniły.'
    final: '2\,\text{CH}_3\text{OH} + \text{O}_2 \longrightarrow 2\,\text{C} + 4\,\text{H}_2\text{O}'
result: 'Sprawdzenie. 1: $\text{C}$ ($2 = 2$), $\text{H}$ ($6 = 6$), $\text{O}$ ($1 + 4 = 5$ po lewej i $2 + 3 = 5$ po prawej). 2: $\text{C}$ ($2 = 2$), $\text{H}$ ($8 = 8$), $\text{O}$ ($2 + 2 = 4$ po lewej i $4$ po prawej).'
```

```reveal
title: Zadanie 2 – Krytyczna ocena argumentu o bioetanolu
prompt: 'Ktoś mówi: „Spalanie bioetanolu wytwarza przecież $\text{CO}_2$, tak samo jak spalanie benzyny, więc biopaliwa nie mają absolutnie żadnego sensu dla klimatu”. Napisz krótką, wyważoną odpowiedź naukową zawierającą jeden argument podważający tę tezę oraz jedno zastrzeżenie dotyczące wad biopaliw.'
hint: 'Pomyśl o różnicy między węglem kopalnym sprzed milionów lat a węglem pobranym niedawno z powietrza przez rośliny, a w zastrzeżeniu wspomnij o zasobach potrzebnych do uprawy roślin.'
answer: |
  **Argument podważający tezę:** Choć przy spalaniu bioetanolu rzeczywiście powstaje $\text{CO}_2$, jest to węgiel, który rośliny (np. kukurydza czy trzcina) niedawno **pobrały z atmosfery podczas fotosyntezy**. Obieg węgla jest więc częściowo zamknięty, podczas gdy spalanie benzyny z ropy naftowej uwalnia do powietrza dodatkowy węgiel uwięziony pod ziemią miliony lat temu.

  **Ważne zastrzeżenie:** Biopaliwa pierwszej generacji (z roślin uprawnych) nie są jednak idealne – ich produkcja zużywa dużo **ziemi uprawnej, wody i nawozów**, może konkurować z produkcją żywności oraz generuje emisje na etapie upraw i destylacji. Dlatego najlepsze dla klimatu są biopaliwa z odpadów roślinnych (II generacji) oraz oszczędzanie energii i elektryfikacja transportu.
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Jaka grupa atomów jest grupą funkcyjną charakterystyczną dla wszystkich alkoholi?
    options:
      - text: 'grupa hydroksylowa ($-\text{OH}$)'
        correct: true
      - text: 'grupa $-\text{CH}_3$'
        feedback: 'Grupa $-\text{CH}_3$ to fragment łańcucha węglowodorowego, nie grupa funkcyjna alkoholi.'
      - text: 'cząsteczka wody ($\text{H}_2\text{O}$)'
        feedback: 'Woda to osobna cząsteczka, a grupa funkcyjna alkoholi to jednowartościowa grupa $-\text{OH}$.'
      - text: 'tlenek węgla(IV) ($\text{CO}_2$)'
        feedback: '$\text{CO}_2$ to produkt spalania alkoholi, nie ich grupa funkcyjna.'
  - question: Ile łącznie atomów wodoru zawiera jedna cząsteczka etanolu ($\text{C}_2\text{H}_5\text{OH}$)?
    options:
      - text: '6'
        correct: true
      - text: '5'
        feedback: 'Nie zapomnij o szóstym atomie wodoru ukrytym w grupie hydroksylowej $-\text{OH}$ ($5 + 1 = 6$)!'
      - text: '4'
        feedback: '4 atomy wodoru zawiera cząsteczka metanolu ($\text{CH}_3\text{OH}$), nie etanolu.'
      - text: '2'
        feedback: '2 to liczba atomów węgla w cząsteczce etanolu.'
  - question: Które równanie jest poprawnie zbilansowanym zapisem spalania całkowitego metanolu ($\text{CH}_3\text{OH}$)?
    options:
      - text: '$\text{2 CH}_3\text{OH} + \text{3 O}_2 \to \text{2 CO}_2 + \text{4 H}_2\text{O}$'
        correct: true
      - text: '$\text{CH}_3\text{OH} + \text{2 O}_2 \to \text{CO}_2 + \text{2 H}_2\text{O}$'
        feedback: 'Policz atomy tlenu: po lewej jest $1 + 4 = 5$ (uwzględniając O w metanolu!), a po prawej tylko $2 + 2 = 4$.'
      - text: '$\text{2 CH}_3\text{OH} + \text{4 O}_2 \to \text{2 CO}_2 + \text{4 H}_2\text{O}$'
        feedback: 'Po lewej jest $2 + 8 = 10$ atomów O, a po prawej $4 + 4 = 8$. Zapomniano odjąć atomy tlenu z metanolu!'
      - text: '$\text{CH}_3\text{OH} + \text{O}_2 \to \text{CO} + \text{2 H}_2\text{O}$'
        feedback: 'To jest poprawnie zbilansowane półspalanie (do $\text{CO}$), a nie spalanie całkowite.'
  - question: Które równanie poprawnie przedstawia spalanie całkowite etanolu ($\text{C}_2\text{H}_5\text{OH}$)?
    options:
      - text: '$\text{C}_2\text{H}_5\text{OH} + \text{3 O}_2 \to \text{2 CO}_2 + \text{3 H}_2\text{O}$'
        correct: true
      - text: '$\text{C}_2\text{H}_5\text{OH} + \text{7 O}_2 \to \text{2 CO}_2 + \text{3 H}_2\text{O}$'
        feedback: 'W 7 cząsteczkach $\text{O}_2$ jest aż 14 atomów O (plus 1 z etanolu = 15), a po prawej potrzeba tylko 7 atomów O!'
      - text: '$\text{2 C}_2\text{H}_5\text{OH} + \text{7 O}_2 \to \text{4 CO}_2 + \text{6 H}_2\text{O}$'
        feedback: 'Po lewej jest $2 + 14 = 16$ atomów O, a po prawej $8 + 6 = 14$ – to błąd wynikający z pominięcia tlenu z grupy $-\text{OH}$.'
      - text: '$\text{C}_2\text{H}_5\text{OH} + \text{2 O}_2 \to \text{2 CO} + \text{3 H}_2\text{O}$'
        feedback: 'To jest półspalanie etanolu (do $\text{CO}$), a nie spalanie całkowite.'
  - question: Które zdania trafnie opisują wpływ biopaliw (bioetanolu i biometanolu) na środowisko i klimat? (Wybierz wszystkie poprawne.)
    multiple: true
    options:
      - text: 'Rośliny zużywane do produkcji bioetanolu najpierw pochłaniają $\text{CO}_2$ z atmosfery, co częściowo zamyka obieg węgla.'
        correct: true
      - text: 'Masowa produkcja biopaliw z roślin jadalnych może konkurować o ziemię uprawną z produkcją żywności oraz pochłaniać dużo wody i nawozów.'
        correct: true
      - text: 'Biopaliwa drugiej generacji (z odpadów roślinnych, np. słomy) pozwalają ograniczyć problem zajmowania pól uprawnych.'
        correct: true
      - text: 'Spalanie bioetanolu w ogóle nie wytwarza tlenku węgla(IV) ($\text{CO}_2$) w rurze wydechowej.'
        feedback: 'Podczas spalania etanolu zawsze powstaje $\text{CO}_2$ – korzyść klimatyczna wynika z tego, że rośliny wcześniej pobrały ten węgiel z powietrza.'
```

## Podsumowanie

- **Alkohole** to pochodne węglowodorów zawierające **grupę hydroksylową ($-\text{OH}$)**. Dwa najprostsze alkohole to bezbarwne, łatwopalne ciecze dobrze mieszające się z wodą: **metanol** ($\text{CH}_3\text{OH}$, silnie toksyczny!) oraz **etanol** ($\text{C}_2\text{H}_5\text{OH}$).
- W modelach cząsteczek alkoholi atom tlenu (czerwona kulka) tworzy zawsze **2 wiązania**, węgiel (czarna kulka) **4 wiązania**, a wodór (biała kulka) **1 wiązanie**.
- Metanol spala się bardzo bladym, niemal niewidocznym niebieskawym płomieniem, a etanol – wyraźniejszym jasnoniebieskim płomieniem.
- Bilansując spalanie alkoholi, zawsze uwzględniamy **atom tlenu zawarty w grupie $-\text{OH}$**: spalanie całkowite metanolu to $\text{2 CH}_3\text{OH} + \text{3 O}_2 \to \text{2 CO}_2 + \text{4 H}_2\text{O}$, a etanolu $\text{C}_2\text{H}_5\text{OH} + \text{3 O}_2 \to \text{2 CO}_2 + \text{3 H}_2\text{O}$.
- **Bioetanol** (paliwa E10, E85) oraz **biometanol / e-metanol** pomagają ograniczać spalanie ropy dzięki częściowo zamkniętemu obiegowi węgla, ale ich produkcja z upraw rolnych wiąże się z kosztami środowiskowymi (zużycie ziemi, wody i nawozów), dlatego kluczowy jest rozwój biopaliw z odpadów (II generacji).
