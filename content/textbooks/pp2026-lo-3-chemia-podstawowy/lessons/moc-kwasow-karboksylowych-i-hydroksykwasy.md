---
title: "Jak porównać moc kwasów i jaką rolę pełnią hydroksykwasy?"
requirements: ["XVI.5", "XVI.6.b"]
minutes: 45
status: recenzja
goals:
  - 'zaprojektujesz doświadczenia pozwalające porównać moc kwasów o takim samym stężeniu,'
  - 'wyjaśnisz, dlaczego moc kwasów karboksylowych zależy od budowy ich cząsteczek i odróżnisz moc kwasu od jego stężenia,'
  - 'opiszesz budowę, występowanie i zastosowania najważniejszych hydroksykwasów: mlekowego, cytrynowego i salicylowego.'
keywords: [moc kwasów, porównanie mocy kwasów, wypieranie słabszego kwasu, hydroksykwasy, kwas mlekowy, kwas cytrynowy, kwas salicylowy]
---

## Dlaczego kwas mrówkowy parzy mocniej niż ocet, a cytryna odkamienia czajnik?

Różnice w mocy kwasów i właściwości hydroksykwasów towarzyszą Ci w kuchni, sporcie i domowej apteczce. Kwaśne mleko, sok z cytryny do odkamieniania czajnika, kiszone ogórki oraz kora wierzby znana z produkcji aspiryny zawierają kwasy o zaskakująco odmiennym działaniu. Dzięki tej lekcji zrozumiesz, dlaczego dwa kwasy o identycznym stężeniu reagują z zupełnie różną gwałtownością.

Nauczysz się doświadczalnie porównywać moc kwasów bez błędnego mylenia jej ze stężeniem. Poznasz także budowę pierwszych związków wielofunkcyjnych – hydroksykwasów – co ułatwi Ci zrozumienie aminokwasów, cukrów i bezpiecznego doboru domowych środków czystości w kolejnych rozdziałach.

```recap
title: Szybkie przypomnienie przed lekcją
tabs:
  - label: Czym jest grupa funkcyjna?
    text: |
      Grupa funkcyjna (jak $-\text{COOH}$ lub $-\text{OH}$) to stały, aktywny fragment kilku atomów przyłączony do szkieletu węglowego, **nie osobna cząsteczka**. Jedna cząsteczka może posiadać kilka takich grup naraz.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
  - label: Dysocjacja kwasów karboksylowych
    text: |
      Kwas octowy w wodzie rozpada się na jony tylko częściowo. Im większa część cząsteczek kwasu odłączyła kation $\text{H}^+$, tym wyższe jest stężenie jonów wodorowych w roztworze.
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/kwasy-karboksylowe-i-tluszczowe
  - label: Skala pH i wskaźniki
    text: |
      Im więcej jonów $\text{H}^+$ znajduje się w roztworze, tym niższą wartość ma jego $\text{pH}$. Roztwory kwasowe mają $\text{pH} < 7$ i barwią uniwersalny papierek wskaźnikowy na czerwono lub pomarańczowo.
    link: /lekcja/pp2026-sp-8-chemia/laboratorium-skala-ph-i-wskazniki
```

## Moc kwasu to nie jego stężenie

W języku potocznym często nazywamy $80\%$ esencję octową „mocnym kwasem”. W chemii te dwa pojęcia oznaczają zupełnie co innego. **Stężenie molowe** mówi, ile moli kwasu przypada na litr roztworu. **Moc kwasu** opisuje, jak łatwo kwas oddaje proton wodzie. Ułamek cząsteczek, które oddały proton, to **stopień dysocjacji**. Zależy on również od stężenia.

Kwas solny ($\text{HCl}$) nawet silnie rozcieńczony pozostaje **kwasem mocnym**, ponieważ w wodzie rozpada się na jony niemal w $100\%$. Kwas octowy ($\text{CH}_3\text{COOH}$) nawet w dużym stężeniu jest **kwasem słabym**, ponieważ zdecydowana większość jego cząsteczek pozostaje niezdysocjowana.

```scene
model: chemia/moc-stezenie
title: Czy więcej jonów zawsze oznacza mocniejszy kwas?
experiment: Ustaw równe żółte paski. Czy oba kwasy mają wtedy ten sam stopień dysocjacji α?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Stężenie kwasu B
    type: slider
    value: 10
    min: 5
    max: 50
    step: 1
steps:
  - state:
      wartosc: 10
    title: Tyle samo kwasu
    text: Na początek oba roztwory mają jednakowe stężenie. W próbce A dysocjuje 20% kwasu, w B tylko 10%. Przesuwaj suwak, aż żółte paski się zrównają.
  - state:
      wartosc: 38
    title: Tyle samo jonów
    text: Słabszy kwas B musiał mieć większe stężenie niż A, żeby dostarczyć tyle samo jonów H₃O⁺. Zobacz, jak mały odsetek jego cząsteczek uległ dysocjacji.
  - state:
      wartosc: 50
    title: Więcej jonów ze słabszego kwasu
    text: W próbce B jonów H₃O⁺ jest teraz więcej. Wzrosło stężenie kwasu B, a jego moc pozostała taka sama. Cofnij suwak do 10 i porównaj oba roztwory na równych warunkach.
caption: Niebieski pasek pokazuje stężenie początkowe kwasu, żółty stężenie jonów H₃O⁺. Porównuj paski tego samego koloru. Liczby są w umownych jednostkach. Temperatura jest stała.
```

## Jak doświadczalnie porównać moc dwóch kwasów?

Aby porównanie mocy kwasów było uczciwe, musisz użyć roztworów o **takim samym stężeniu molowym** (na przykład $0{,}1\text{ mol/dm}^3$) i w tej samej temperaturze. W pracowni szkolnej najlepiej sprawdzają się trzy proste metody.

```steps
title: Trzy sposoby doświadczalnego porównania mocy kwasów
steps:
  - icon: 🧪
    title: 'Metoda 1: Pomiar pH roztworów o jednakowym stężeniu'
    text: 'Zanurz pH-metr lub papierek wskaźnikowy w roztworach $\text{HCl}$, $\text{HCOOH}$ i $\text{CH}_3\text{COOH}$ o stężeniu $0{,}1\text{ mol/dm}^3$. Niższe $\text{pH}$ oznacza wyższe stężenie jonów $\text{H}^+$, czyli mocniejszy kwas: $\text{HCl}$ ($\text{pH} = 1{,}0$) jest mocniejszy niż $\text{HCOOH}$ ($\text{pH} \approx 2{,}4$), a ten jest mocniejszy niż $\text{CH}_3\text{COOH}$ ($\text{pH} \approx 2{,}9$).'
  - icon: 🫧
    title: 'Metoda 2: Szybkość reakcji z magnezem'
    text: 'Wrzuć jednakowe kawałki wstążki magnezu do probówek z badanymi kwasami o tym samym stężeniu. Im mocniejszy kwas, tym więcej jonów $\text{H}^+$ w roztworze i tym gwałtowniej wydzielają się pęcherzyki wodoru.'
  - icon: ⚖️
    title: 'Metoda 3: Wypieranie słabszego kwasu z jego soli'
    text: 'Dodaj roztwór kwasu solnego do roztworu octanu sodu ($\text{CH}_3\text{COONa}$). Natychmiast poczujesz ostry zapach octu, ponieważ mocniejszy $\text{HCl}$ wyparł słabszy kwas octowy. Z kolei dodanie kwasu octowego do węglanu sodu ($\text{Na}_2\text{CO}_3$) uwalnia pęcherzyki $\text{CO}_2$, co dowodzi, że kwas octowy jest mocniejszy od kwasu węglowego.'
done: 'Szereg malejącej mocy poznanych kwasów to: HCl > HCOOH > CH₃COOH > H₂CO₃.'
```

Zapiszmy równania obu reakcji wypierania słabszego kwasu z jego soli.

```derivation
title: Wypieranie słabszego kwasu z jego soli – zapis cząsteczkowy i jonowy
intro: 'Zasada jest prosta: mocniejszy kwas wypiera słabszy kwas z jego soli, tworząc własną sól i cząsteczki słabszego kwasu.'
parts:
  - label: '1. Kwas solny wypiera kwas octowy z octanu sodu'
    task: '\text{CH}_3\text{COONa} + \text{HCl} \longrightarrow \text{?}'
    idea: 'Mocny kwas solny dostarcza jonów $\text{H}^+$, które łączą się z anionami octanowymi w niezdysocjowane cząsteczki kwasu octowego.'
    steps:
      - eq: '\text{CH}_3\text{COONa} + \text{HCl} \longrightarrow \text{CH}_3\text{COOH} + \text{NaCl}'
        op: 'Równanie cząsteczkowe: pojawia się charakterystyczny zapach octu'
        why: 'Czysty octan sodu jest bezwonny. Dopiero uwolnienie lotnych cząsteczek $\text{CH}_3\text{COOH}$ wywołuje ostry zapach.'
      - eq: '\text{CH}_3\text{COO}^- + \text{H}^+ \longrightarrow \text{CH}_3\text{COOH}'
        op: 'Skrócone równanie jonowe (jony $\text{Na}^+$ i $\text{Cl}^-$ pozostają w roztworze)'
        why: 'Zapis jonowy pokazuje istotę przemiany: kationy $\text{H}^+$ z całkowicie zdysocjowanego $\text{HCl}$ łączą się z anionami octanowymi $\text{CH}_3\text{COO}^-$ w niezdysocjowane cząsteczki słabego kwasu octowego.'
    final: '\text{CH}_3\text{COONa} + \text{HCl} \longrightarrow \text{CH}_3\text{COOH} + \text{NaCl}'
  - label: '2. Kwas octowy wypiera kwas węglowy z węglanu sodu'
    task: '\text{Na}_2\text{CO}_3 + \text{CH}_3\text{COOH} \longrightarrow \text{?}'
    idea: 'Kwas octowy jest mocniejszy od kwasu węglowego $\text{H}_2\text{CO}_3$, który natychmiast rozkłada się na wodę i dwutlenek węgla.'
    steps:
      - eq: '\text{Na}_2\text{CO}_3 + 2\,\text{CH}_3\text{COOH} \longrightarrow 2\,\text{CH}_3\text{COONa} + \text{H}_2\text{O} + \text{CO}_2\uparrow'
        op: 'Wydziela się bezbarwny gaz $\text{CO}_2$ powodujący intensywne pienienie'
        why: 'Dwie cząsteczki kwasu octowego dostarczają dwa protony potrzebne do utworzenia jednej cząsteczki $\text{H}_2\text{CO}_3$, rozpadającej się na $\text{H}_2\text{O}$ i $\text{CO}_2$.'
    final: '\text{Na}_2\text{CO}_3 + 2\,\text{CH}_3\text{COOH} \longrightarrow 2\,\text{CH}_3\text{COONa} + \text{H}_2\text{O} + \text{CO}_2\uparrow'
```

## Co wpływa na moc kwasów karboksylowych?

Także w obrębie kwasów karboksylowych istnieją wyraźne różnice mocy. Najprostszy **kwas mrówkowy** ($\text{HCOOH}$) jest około dziesięć razy mocniejszy niż **kwas octowy** ($\text{CH}_3\text{COOH}$). Z kolei zastąpienie atomów wodoru w grupie metylowej silnie elektroujemnymi atomami chloru gwałtownie wzmacnia kwas!

Dzieje się tak dlatego, że grupy alkilowe (jak $-\text{CH}_3$ lub $-\text{C}_2\text{H}_5$) lekko popychają elektrony w stronę grupy $-\text{COOH}$, utrudniając oderwanie kationu $\text{H}^+$. Natomiast atomy chloru silnie odciągają elektrony od grupy $-\text{COOH}$, co osłabia wiązanie $\text{O}-\text{H}$ i ułatwia dysocjację. Sprawdź tę zależność na poniższym modelu.

```scene
model: chemia/kwasy-karboksylowe-efekt-indukcyjny
title: 'Jak budowa cząsteczki wpływa na moc kwasu karboksylowego?'
caption: 'Przełączaj kwasy i obserwuj, ile spośród 100 cząsteczek w roztworze 0,10 mol/dm³ oddaje proton H⁺ oraz jak zmienia się pH.'
height: 500
controls:
  - id: kwas
    label: Wybierz kwas
    type: choice
    value: octowy
    options:
      - { value: mrowkowy, label: 'HCOOH' }
      - { value: octowy, label: 'CH₃COOH' }
      - { value: propanowy, label: 'C₂H₅COOH' }
      - { value: chlorooctowy, label: 'CH₂ClCOOH' }
      - { value: trichlorooctowy, label: 'CCl₃COOH' }
steps:
  - title: Kwas octowy – punkt odniesienia
    text: 'W roztworze kwasu octowego o stężeniu $0{,}10\text{ mol/dm}^3$ zaledwie około $1$ cząsteczka na $100$ oddaje kation $\text{H}^+$. Roztwór ma $\text{pH} \approx 2{,}87$.'
    state: { kwas: octowy }
    focus: roztwor
  - title: Kwas mrówkowy jest wyraźnie mocniejszy
    text: 'Kwas mrówkowy nie ma grupy alkilowej przy $-\text{COOH}$. W tym samym stężeniu dysocjuje już ok. $4$ na $100$ cząsteczek, a $\text{pH}$ spada do $2{,}38$.'
    state: { kwas: mrowkowy }
    focus: liczby
  - title: Wydłużenie łańcucha lekko osłabia kwas
    text: 'W kwasie propanowym dłuższy fragment węglowodorowy jeszcze słabiej sprzyja odłączaniu protonu. Moc kwasu jest nieco mniejsza niż w kwasie octowym.'
    state: { kwas: propanowy }
    focus: przesuniecie
  - title: Atomy chloru dramatycznie zwiększają moc
    text: 'Wprowadzenie trzech elektroujemnych atomów chloru ($\text{CCl}_3\text{COOH}$) silnie odciąga elektrony od grupy $-\text{COOH}$. Dysocjuje aż ok. $72$ ze $100$ cząsteczek, a $\text{pH}$ spada do $1{,}14$!'
    state: { kwas: trichlorooctowy }
    focus: skala
parts:
  - id: czasteczka
    name: Wzór strukturalny
    text: 'Szkielet węglowy i podstawniki połączone z grupą karboksylową.'
  - id: grupa-karboksylowa
    name: Grupa karboksylowa –COOH
    text: 'Fragment cząsteczki oddający kation wodorowy $\text{H}^+$.'
  - id: podstawnik
    name: Podstawnik chlorowy
    text: 'Silnie elektroujemny atom chloru przyciąga gęstość elektronową wzdłuż wiązań.'
  - id: przesuniecie
    name: Przesunięcie elektronów
    text: 'Groty pokazują kierunek przyciągania lub odpychania elektronów w cząsteczce.'
  - id: roztwor
    name: 100 cząsteczek w wodzie
    text: 'Wypełnione kółka oznaczają cząsteczki, które odłączyły kation $\text{H}^+$.'
  - id: liczby
    name: Stopień dysocjacji i pH
    text: 'Im wyższy odsetek zdysocjowanych cząsteczek, tym mocniejszy kwas i niższe $\text{pH}$.'
  - id: skala
    name: Skala mocy kwasów
    text: 'Porównanie mocy kwasowej (wyrażonej tzw. stałą dysocjacji $K_a$: im większa wartość, tym łatwiej kwas odłącza jon $\text{H}^+$) względem kwasu octowego.'
```

## Hydroksykwasy – kwasy karboksylowe z dodatkową grupą –OH

Pamiętaj, że **grupa funkcyjna** nie jest osobną cząsteczką, lecz aktywnym fragmentem kilku atomów doczepionym do szkieletu węglowego. W przyrodzie wiele kwasów ma w jednej i tej samej cząsteczce dwa różne takie fragmenty: kwasową **grupę karboksylową ($-\text{COOH}$)** oraz **grupę hydroksylową ($-\text{OH}$)** znaną z alkoholi i fenoli.

Takie związki wielofunkcyjne nazywamy **hydroksykwasami** – przedrostek *hydroksy-* wskazuje na grupę $-\text{OH}$, a człon *-kwasy* na grupę $-\text{COOH}$. Hydroksykwas nie jest więc mieszaniną alkoholu i kwasu, lecz jedną cząsteczką łączącą cechy obu tych grup.

Obecność dodatkowej grupy $-\text{OH}$ zwiększa liczbę wiązań wodorowych z wodą, dlatego proste hydroksykwasy świetnie rozpuszczają się w wodzie. Ponadto elektroujemny atom tlenu w grupie $-\text{OH}$ przyciąga elektrony i dodatkowo wzmacnia właściwości kwasowe tych związków.

```callout
kind: definicja
title: Hydroksykwasy (kwasy hydroksykarboksylowe)
text: 'Hydroksykwasy to organiczne związki wielofunkcyjne, których cząsteczki zawierają jednocześnie co najmniej jedną grupę karboksylową ($-\text{COOH}$) oraz co najmniej jedną grupę hydroksylową ($-\text{OH}$).'
```

Poznaj trzy najważniejsze hydroksykwasy, z którymi spotykasz się w kuchni, sporcie i medycynie.

### 1. Kwas mlekowy (kwas 2-hydroksypropanowy)

Jego wzór półstrukturalny to $\text{CH}_3-\text{CH(OH)}-\text{COOH}$. Zawiera jedną grupę karboksylową i jedną grupę hydroksylową przy sąsiednim atomie węgla.

W przyrodzie kwas mlekowy powstaje podczas **fermentacji mlekowej** cukrów prowadzonej przez bakterie mlekowe. Nadaje kwaśny smak jogurtom, kefirom, maślance, kiszonym ogórkom i kapuście, a także chroni kiszonki przed rozwojem bakterii gnilnych.

Kwas mlekowy tworzy się również w mięśniach podczas bardzo intensywnego wysiłku fizycznego, gdy komórkom brakuje tlenu do pełnego spalania glukozy. W przemyśle służy jako konserwant żywności (E270), składnik kremów nawilżających oraz monomer do produkcji biodegradowalnego tworzywa **PLA** (stosowanego w druku 3D i niciach chirurgicznych).

### 2. Kwas cytrynowy (kwas 2-hydroksypropano-1,2,3-trikarboksylowy)

Jego cząsteczka zawiera aż **trzy grupy karboksylowe** i jedną grupę hydroksylową:

$$
\text{HOOC}-\text{CH}_2-\text{C(OH)(COOH)}-\text{CH}_2-\text{COOH}
$$

Dzięki czterem polarnym grupom funkcyjnym kwas cytrynowy tworzy białe, dobrze rozpuszczalne w wodzie kryształy. Występuje obficie w cytrynach, limonkach, pomarańczach i porzeczkach, a także jest kluczowym związkiem przemian energetycznych w komórkach wszystkich organizmów tlenowych.

W kuchni i przemyśle spożywczym służy jako naturalny regulator kwasowości (E330). W domu świetnie zastępuje ocet podczas **odkamieniania czajników i ekspresów**, ponieważ reaguje z węglanem wapnia bez pozostawiania ostrego zapachu. W połączeniu z sodą oczyszczoną odpowiada za efekt musowania w tabletkach witaminowych i kulach do kąpieli.

### 3. Kwas salicylowy (kwas 2-hydroksybenzoesowy)

To **aromatyczny hydroksykwas**, w którym grupa $-\text{COOH}$ i grupa $-\text{OH}$ przyłączone są do sąsiednich atomów węgla w pierścieniu benzenowym ($\text{C}_6\text{H}_4(\text{OH})\text{COOH}$). Tworzy białe, igiełkowate kryształy, słabo rozpuszczalne w zimnej wodzie, ale dobrze w etanolu.

Jego pochodne występują naturalnie w **korze wierzby** (stąd łacińska nazwa *Salix* – wierzba), z której już w starożytności przygotowywano napary obniżające gorączkę i łagodzące ból. Dziś kwas salicylowy stanowi surowiec do przemysłowej produkcji **kwasu acetylosalicylowego (aspiryny)**.

Ponadto kwas salicylowy działa przeciwbakteryjnie i delikatnie złuszcza martwy naskórek. Dlatego znajdziesz go w tonikach i maściach przeciwtrądzikowych, preparatach na odciski oraz w spirytusie salicylowym do odkażania skóry.

| Hydroksykwas | Wzór półstrukturalny | Grupy funkcyjne | Główne występowanie | Najważniejsze zastosowania |
| :--- | :--- | :--- | :--- | :--- |
| **Kwas mlekowy** | $\text{CH}_3-\text{CH(OH)}-\text{COOH}$ | $1 \times -\text{COOH}$, $1 \times -\text{OH}$ | kiszonki, jogurty, kefiry, mięśnie po wysiłku | konserwacja żywności, kosmetyki, tworzywo biodegradowalne PLA |
| **Kwas cytrynowy** | $\text{HOOC}-\text{CH}_2-\text{C(OH)(COOH)}-\text{CH}_2-\text{COOH}$ | $3 \times -\text{COOH}$, $1 \times -\text{OH}$ | owoce cytrusowe, porzeczki, komórki organizmów | zakwaszacz E330, odkamienianie bez zapachu, tabletki musujące |
| **Kwas salicylowy** | $\text{C}_6\text{H}_4(\text{OH})\text{COOH}$ | $1 \times -\text{COOH}$, $1 \times -\text{OH}$ (przy pierścieniu) | pochodne w korze wierzby i wiązówce błotnej | produkcja aspiryny, kosmetyki przeciwtrądzikowe, spirytus salicylowy |

## Przećwicz porównywanie mocy i hydroksykwasy

```reveal
title: 'Zadanie 1: Zagadka dwóch nieopisanych butelek'
prompt: 'W pracowni stoją dwie butelki z bezbarwnymi roztworami o takim samym stężeniu $0{,}1\text{ mol/dm}^3$: kwas solny ($\text{HCl}$) i kwas octowy ($\text{CH}_3\text{COOH}$). Zaproponuj jedno doświadczenie (bez wąchania cieczy!), które jednoznacznie wskaże, w której butelce znajduje się kwas mocniejszy. Podaj przewidywane obserwacje.'
hint: 'Możesz zmierzyć pH uniwersalnym papierkiem wskaźnikowym albo porównać szybkość reakcji z magnezem lub węglanem wapnia.'
answer: |
  **Propozycja 1 (pomiar pH):** Zanurz paski uniwersalnego papierka wskaźnikowego w obu roztworach. Roztwór o niższym $\text{pH}$ ($\text{pH} = 1$, barwa intensywnie czerwona) zawiera mocniejszy kwas solny, a roztwór o wyższym $\text{pH}$ ($\text{pH} \approx 2{,}9$, barwa pomarańczowoczerwona) zawiera słabszy kwas octowy.

  **Propozycja 2 (reakcja z magnezem):** Wrzuć identyczne paski wstążki magnezu do obu probówek. W probówce z mocniejszym kwasem solnym pęcherzyki wodoru będą wydzielać się znacznie szybciej i gwałtowniej niż w probówce z kwasem octowym.
```

```reveal
title: 'Zadanie 2: Rozpoznaj hydroksykwas po budowie i zastosowaniu'
prompt: 'Wskaż, który z poznanych hydroksykwasów: (a) ma trzy grupy karboksylowe w jednej cząsteczce, (b) jest pochodną benzenu i służy do produkcji aspiryny, (c) powstaje w procesie kiszenia ogórków.'
hint: 'Sprawdź w tabeli powyżej liczbę grup $-\text{COOH}$, obecność pierścienia aromatycznego i źródła naturalne.'
answer: |
  **(a)** Kwas cytrynowy – zawiera trzy grupy $-\text{COOH}$ i jedną grupę $-\text{OH}$.

  **(b)** Kwas salicylowy (kwas 2-hydroksybenzoesowy) – ma grupy $-\text{COOH}$ i $-\text{OH}$ przyłączone do pierścienia benzenowego.

  **(c)** Kwas mlekowy – powstaje z cukrów w wyniku fermentacji mlekowej prowadzonej przez bakterie.
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Do roztworu mrówczanu sodu (HCOONa) dolano kwas solny (HCl), a w drugiej probówce do roztworu węglanu sodu (Na₂CO₃) dolano kwas mrówkowy (HCOOH) i zaobserwowano pienienie. Jaki wniosek wynika z obu prób?'
    options:
      - text: 'Moc kwasów maleje w szeregu: HCl > HCOOH > H₂CO₃.'
        correct: true
      - text: 'Kwas węglowy jest mocniejszy od kwasu mrówkowego.'
        feedback: 'Wydzielanie $\text{CO}_2$ oznacza, że kwas mrówkowy wyparł słabszy kwas węglowy z jego soli.'
      - text: 'Wszystkie trzy kwasy mają identyczną moc.'
        feedback: 'Gdyby miały jednakową moc, jeden kwas nie wypierałby całkowicie drugiego z jego soli.'
  - question: 'Dlaczego kwas trichlorooctowy (CCl₃COOH) jest znacznie mocniejszy niż kwas octowy (CH₃COOH)?'
    options:
      - text: 'Ponieważ trzy silnie elektroujemne atomy chloru odciągają gęstość elektronową od grupy –COOH, co ułatwia oderwanie kationu H⁺.'
        correct: true
      - text: 'Ponieważ ma większą masę molową niż kwas octowy.'
        feedback: 'Sama masa molowa nie zwiększa mocy kwasu – dłuższe kwasy tłuszczowe są słabsze niż kwas mrówkowy.'
      - text: 'Ponieważ kwas octowy w ogóle nie dysocjuje w wodzie.'
        feedback: 'Kwas octowy dysocjuje w wodzie, ale w znacznie mniejszym stopniu niż kwas trichlorooctowy.'
  - question: 'Który związek NIE jest hydroksykwasem?'
    options:
      - text: 'kwas octowy ($\text{CH}_3\text{COOH}$)'
        correct: true
      - text: 'kwas mlekowy ($\text{CH}_3\text{CH(OH)COOH}$)'
        feedback: 'Kwas mlekowy ma grupę $-\text{COOH}$ oraz dodatkową grupę $-\text{OH}$, więc jest hydroksykwasem.'
      - text: 'kwas salicylowy ($\text{C}_6\text{H}_4(\text{OH})\text{COOH}$)'
        feedback: 'Kwas salicylowy zawiera grupę $-\text{COOH}$ i grupę $-\text{OH}$ przy pierścieniu aromatycznym.'
  - question: 'Wybierz wszystkie prawdziwe stwierdzenia o hydroksykwasach.'
    multiple: true
    options:
      - { text: 'Kwas cytrynowy służy do bezwonnego odkamieniania czajników oraz jako regulator kwasowości żywności.', correct: true }
      - { text: 'Kwas mlekowy powstaje w kiszonkach i jogurtach oraz stanowi surowiec do biodegradowalnego polimeru PLA.', correct: true }
      - { text: 'Kwas salicylowy stosuje się w kosmetykach złuszczających oraz do produkcji aspiryny.', correct: true }
      - { text: 'Hydroksykwasy zawierają w cząsteczce grupę aminową –NH₂ i grupę karboksylową –COOH.' }
    explanation: 'Związki z grupami $-\text{NH}_2$ i $-\text{COOH}$ to aminokwasy; hydroksykwasy łączą grupę karboksylową $-\text{COOH}$ z grupą hydroksylową $-\text{OH}$.'
```

## Podsumowanie

- **Moc kwasu** zależy od stopnia jego dysocjacji w wodzie, a nie od stężenia roztworu.
- Moc kwasów o takim samym stężeniu molowym można porównać doświadczalnie przez pomiar $\text{pH}$, ocenę szybkości reakcji z magnezem lub reakcję wypierania słabszego kwasu z jego soli ($\text{HCl} > \text{HCOOH} > \text{CH}_3\text{COOH} > \text{H}_2\text{CO}_3$).
- **Hydroksykwasy** zawierają w cząsteczce grupę karboksylową ($-\text{COOH}$) oraz grupę hydroksylową ($-\text{OH}$).
- Trzy najważniejsze hydroksykwasy to **kwas mlekowy** (kiszonki, nabiał, tworzywo PLA), **kwas cytrynowy** (owoce cytrusowe, odkamienianie, E330) oraz **kwas salicylowy** (pochodne w korze wierzby, synteza aspiryny, preparaty dermatologiczne).
