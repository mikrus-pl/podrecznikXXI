---
title: "Cukry złożone: sacharoza oraz różnice między skrobią a celulozą"
requirements: ["XX.1", "XX.5"]
minutes: 45
status: recenzja
goals:
  - 'wyjaśnisz budowę dwucukrów (na przykładzie sacharozy) oraz wielocukrów (skrobi i celulozy) jako produktów kondensacji cukrów prostych,'
  - 'porównasz budowę, właściwości fizyczne, rozpuszczalność i znaczenie biologiczne skrobi i celulozy,'
  - 'zaprojektujesz doświadczenie odróżniające skrobię od celulozy i innych substancji za pomocą próby jodowej.'
keywords: [cukry złożone, dwucukry, sacharoza, wielocukry, polisacharydy, skrobia, celuloza, próba jodowa, płyn Lugola]
---

## Dlaczego ziemniaka trawimy, bawełny nie, a obie substancje składają się z glukozy?

Cukry złożone otaczają Cię każdego dnia: biały cukier w cukiernicy, skrobia w ziemniakach, chlebie i makaronie oraz celuloza w papierze, bawełnianej koszulce i drewnie. Największą zagadką jest porównanie skrobi i celulozy, ponieważ oba te związki powstają z dokładnie takich samych cegiełek glukozy i mają identyczny wzór $(\text{C}_6\text{H}_{10}\text{O}_5)_n$. W tej lekcji zrozumiesz, dlaczego jedno z nich daje nam energię, a drugie buduje sztywne pnie drzew.

Poznasz sposób łączenia cukrów prostych w dwucukry i wielocukry oraz dowiesz się, dlaczego nie strawisz papieru, ale potrzebujesz celulozy w diecie jako błonnika. Nauczysz się także wykrywać skrobię w produktach spożywczych w kilka sekund za pomocą prostej próby jodowej.

```recap
title: Przypomnij przed lekcją
tabs:
  - label: Czym jest grupa funkcyjna –OH?
    text: |
      Grupa funkcyjna ($-\text{OH}$) to stały, aktywny fragment kilku atomów przyłączony do szkieletu węglowego, **nie osobna cząsteczka**. Liczne grupy $-\text{OH}$ pozwalają cukrom tworzyć silne wiązania wodorowe oraz łączyć się w długie łańcuchy.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
  - label: Cukry proste – glukoza i fruktoza
    text: |
      Glukoza i fruktoza to monosacharydy o wzorze $\text{C}_6\text{H}_{12}\text{O}_6$, które w roztworze wodnym tworzą struktury pierścieniowe z licznymi grupami $-\text{OH}$.
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/cukry-proste-wzory-fischera-i-wlasciwosci-redukujace
  - label: Jak powstają długie łańcuchy polimerów?
    text: |
      Polimery to makrocząsteczki złożone z wielu powtarzających się jednostek (merów). Wielocukry powstają przez połączenie setek lub tysięcy reszt cukrów prostych w reakcji kondensacji.
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/polimery-addycyjne-od-monomeru-do-plastiku
```

## Dwucukry (disacharydy) na przykładzie sacharozy

Gdy dwie cząsteczki cukrów prostych łączą się z odłączeniem jednej cząsteczki wody ($\text{H}_2\text{O}$), powstaje **dwucukier (disacharyd)** o wzorze $\text{C}_{12}\text{H}_{22}\text{O}_{11}$. Przedrostek *di-* oznacza „dwa”, więc disacharyd nie jest mieszaniną dwóch cukrów, lecz jedną trwałą cząsteczką. W tym połączeniu biorą udział grupy hydroksylowe ($-\text{OH}$), czyli aktywne fragmenty atomów umieszczone na pierścieniach cukrowych.

Najbardziej znanym dwucukrem jest **sacharoza** – zwykły biały cukier spożywczy pozyskiwany z buraków cukrowych i trzciny cukrowej. Jedna cząsteczka sacharozy powstaje z połączenia jednej reszty **glukozy** i jednej reszty **fruktozy** za pomocą mostka tlenowego (wiązania glikozydowego).

Zobacz ten proces krok po kroku i zwróć uwagę na bilans atomów: $2 \times \text{C}_6\text{H}_{12}\text{O}_6$ minus $\text{H}_2\text{O}$ daje dokładnie $\text{C}_{12}\text{H}_{22}\text{O}_{11}$!

```scene
model: chemia/sacharoza-z-glukozy-i-fruktozy
title: 'Jak z glukozy i fruktozy powstaje sacharoza?'
caption: 'Przejdź przez trzy etapy, aby zobaczyć odłączenie cząsteczki wody, powstanie mostka tlenowego między pierścieniami oraz bilans atomów.'
height: 490
controls:
  - id: etap
    label: Etap
    type: choice
    value: 0
    options:
      - { value: 0, label: 'Dwa cukry proste' }
      - { value: 1, label: 'Co odejdzie?' }
      - { value: 2, label: 'Sacharoza + H₂O' }
steps:
  - title: Glukoza i fruktoza obok siebie
    text: 'Pierścień sześcioczłonowy to glukoza, a pięcioczłonowy to fruktoza. Obie cząsteczki mają identyczny wzór $\text{C}_6\text{H}_{12}\text{O}_6$.'
    state: { etap: 0 }
    focus: glukoza
  - title: Odłączenie cząsteczki wody
    text: 'Z grupy $-\text{OH}$ glukozy oraz atomu $\text{H}$ grupy $-\text{OH}$ fruktozy utworzy się cząsteczka wody $\text{H}_2\text{O}$.'
    state: { etap: 1 }
    focus: oh-glukozy
  - title: Powstaje sacharoza (C₁₂H₂₂O₁₁)
    text: 'Oba pierścienie łączy teraz mostek tlenowy $-\text{O}-$. W liczniku na dole widać, dlaczego sacharoza ma o dwa atomy wodoru i jeden atom tlenu mniej niż suma obu monosacharydów.'
    state: { etap: 2 }
    focus: mostek
parts:
  - id: glukoza
    name: Pierścień glukozy
    text: 'Sześcioczłonowy pierścień glukozy ($\text{C}_6\text{H}_{12}\text{O}_6$).'
  - id: fruktoza
    name: Pierścień fruktozy
    text: 'Pięcioczłonowy pierścień fruktozy ($\text{C}_6\text{H}_{12}\text{O}_6$).'
  - id: oh-glukozy
    name: Odchodząca grupa –OH
    text: 'Fragment odłączany z cząsteczki glukozy.'
  - id: h-fruktozy
    name: Odchodzący atom H
    text: 'Atom wodoru odłączany z cząsteczki fruktozy.'
  - id: mostek
    name: Mostek tlenowy (wiązanie glikozydowe)
    text: 'Wiązanie łączące oba pierścienie w cząsteczce dwucukru.'
  - id: woda
    name: Cząsteczka wody
    text: 'Produkt uboczny kondensacji dwóch monosacharydów.'
  - id: licznik
    name: Bilans atomów
    text: 'Pokazuje różnicę między sumą dwóch monosacharydów a wzorem sacharozy.'
```

Sacharoza świetnie rozpuszcza się w wodzie (dzięki wielu grupom $-\text{OH}$), ale jest **cukrem nieredukującym**. Oznacza to, że nie oddaje elektronów jonom miedzi ani srebra, więc nie daje ceglastoczerwonego osadu w próbie Trommera ani lustra srebrowego w próbie Tollensa. Oba atomy węgla odpowiedzialne za otwieranie pierścieni zostały bowiem zablokowane w mostku łączącym glukozę z fruktozą.

Gdy jednak ogrzejemy roztwór sacharozy z niewielkim dodatkiem kwasu (na przykład $\text{HCl}$ lub soku z cytryny), zachodzi **hydroliza** – chemiczny rozkład wiązania pod wpływem wody, a nie zwykłe rozpuszczanie. Sacharoza rozpada się wtedy z powrotem na glukozę i fruktozę, więc mieszanina zaczyna już reagować w próbie Trommera!

```derivation
title: Hydroliza sacharozy i skrobi – zapis sumaryczny
intro: 'Hydroliza cukrów złożonych w obecności kwasu lub enzymów rozrywa mostki tlenowe i odtwarza cukry proste.'
parts:
  - label: '1. Hydroliza sacharozy (dwucukru)'
    task: '\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O} \xrightarrow{\text{H}^+\text{ lub enzym}} \text{?}'
    idea: 'Jedna cząsteczka wody rozrywa wiązanie między pierścieniami, dając cząsteczkę glukozy i cząsteczkę fruktozy.'
    steps:
      - eq: '\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O} \xrightarrow{\text{H}^+\text{, }T} \underbrace{\text{C}_6\text{H}_{12}\text{O}_6}_{\text{glukoza}} + \underbrace{\text{C}_6\text{H}_{12}\text{O}_6}_{\text{fruktoza}}'
        op: 'Rozpad sacharozy na równomolową mieszaninę glukozy i fruktozy'
        why: 'Sprawdź bilans atomów: $12\text{ C} = 6 + 6$, $22 + 2 = 24\text{ H} = 12 + 12$, $11 + 1 = 12\text{ O} = 6 + 6$.'
    final: '\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O} \xrightarrow{\text{H}^+\text{, }T} \text{C}_6\text{H}_{12}\text{O}_6 + \text{C}_6\text{H}_{12}\text{O}_6'
  - label: '2. Całkowita hydroliza skrobi (wielocukru)'
    task: '(\text{C}_6\text{H}_{10}\text{O}_5)_n + n\,\text{H}_2\text{O} \xrightarrow{\text{H}^+\text{ lub enzym}} \text{?}'
    idea: 'Długi łańcuch złożony z $n$ reszt glukozowych wymaga $n$ cząsteczek wody (z dokładnością do końców łańcucha), aby rozpaść się na $n$ cząsteczek glukozy.'
    steps:
      - eq: '(\text{C}_6\text{H}_{10}\text{O}_5)_n + n\,\text{H}_2\text{O} \xrightarrow{\text{H}^+\text{ lub enzymy}} n\,\text{C}_6\text{H}_{12}\text{O}_6'
        op: 'Zapis całkowitej hydrolizy skrobi do glukozy'
        why: 'Hydroliza skrobi rozpoczyna się już w jamie ustnej: enzym amylaza w ślinie zaczyna ciąć długie łańcuchy skrobi z chleba na krótsze, słodsze fragmenty.'
    final: '(\text{C}_6\text{H}_{10}\text{O}_5)_n + n\,\text{H}_2\text{O} \xrightarrow{\text{H}^+\text{ lub enzymy}} n\,\text{C}_6\text{H}_{12}\text{O}_6'
```

## Skrobia a celuloza – dwa wielocukry z tej samej glukozy

**Skrobia** i **celuloza** to najważniejsze naturalne **wielocukry (polisacharydy)** o wspólnym wzorze ogólnym $(\text{C}_6\text{H}_{10}\text{O}_5)_n$. Przedrostek *poli-* oznacza „wiele” – każda cząsteczka jest polimerem kondensacyjnym zbudowanym z setek lub tysięcy reszt glukozy. Choć budulec jest identyczny, reszty glukozowe są połączone pod innym kątem przestrzennym (w skrobi łączą się jednostki $\alpha$-glukozy, a w celulozie jednostki $\beta$-glukozy).

Ta pozornie drobna różnica geometryczna całkowicie zmienia kształt makrocząsteczek:

- **Łańcuchy skrobi** (zwłaszcza frakcji zwanej amylozą) skręcają się naturalnie w **helisę (spiralę)** z wolnym tunelem w środku; druga frakcja (amylopektyna) jest silnie rozgałęziona. Takie łańcuchy nie tworzą sztywnych włókien, więc gorąca woda rozluźnia je i tworzy gęsty, mętny **kleik skrobiowy**.
- **Łańcuchy celulozy** są **proste, sztywne i nierozgałęzione**. Układają się ściśle równolegle obok siebie jak deski w paczce i spinają tysiącami silnych **wiązań wodorowych**. Powstają w ten sposób niezwykle wytrzymałe włókna, których woda nie potrafi rozdzielić nawet podczas gotowania!

| Cecha | Skrobia $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ | Celuloza $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ |
| :--- | :--- | :--- |
| **Wygląd i smak** | biały, sypki proszek bez smaku | białe, włókniste ciało stałe bez smaku (bawełna, papier) |
| **Kształt łańcuchów** | spiralne (amyloza) i rozgałęzione (amylopektyna) | długie, proste, nierozgałęzione łańcuchy połączone we włókna |
| **Zachowanie w wodzie** | nierozpuszczalna w zimnej wodzie; w gorącej tworzy **kleik skrobiowy** | **nierozpuszczalna** ani w zimnej, ani w gorącej wodzie |
| **Właściwości redukujące** | nie daje próby Trommera ani Tollensa | nie daje próby Trommera ani Tollensa |
| **Reakcja z jodem (płynem Lugola)** | **granatowoczarne** zabarwienie (wynik dodatni) | brak zmiany barwy – plama pozostaje **żółtobrunatna** (wynik ujemny) |
| **Funkcja w roślinach** | materiał **zapasowy** (bulwy ziemniaka, ziarna zbóż, ryż) | materiał **budulcowy** (ściany komórkowe, drewno, włókna lnu i bawełny) |
| **Rola w diecie człowieka** | trawiona do glukozy – główne źródło energii | **nietrawiona** przez enzymy człowieka; jako **błonnik** usprawnia pracę jelit |

```scene
model: chemia/orientacja-glukozy
title: Jak te same jednostki glukozy tworzą różne łańcuchy?
experiment: Ustaw sześć jednostek. Który łańcuch łatwiej ułożyć tuż obok drugiego takiego samego na całej jego długości?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Układ
    type: choice
    value: 0
    options:
      - value: 0
        label: Osobno
      - value: 1
        label: Amyloza
      - value: 2
        label: Celuloza
  - id: dlugosc
    type: slider
    label: Liczba jednostek
    min: 2
    max: 6
    value: 3
    step: 1
steps:
  - state:
      wartosc: 0
    title: Wspólny budulec
    text: Zacznij od dwóch jednostek. Zwróć uwagę, po której stronie każdej z nich znajduje się znacznik.
  - state:
      wartosc: 1
    title: Powtarzaj połączenie α-1,4
    text: Zwiększaj liczbę jednostek. Każde następne połączenie zmienia nieco kierunek łańcucha. Amyloza może układać się w helisę. Na rysunku widzisz jedynie początek zakrzywienia.
  - state:
      wartosc: 2
    title: Zmień rodzaj połączenia
    text: W celulozie wiązania β-1,4 dają naprzemienną orientację. Sprawdź, czy dołożenie kolejnych reszt zmienia kierunek łańcucha tak jak w amylozie.
caption: Sześciokąt oznacza resztę glukozy. Złoty znacznik pozwala śledzić jej ustawienie. Obrys pokazuje tendencję łańcucha do zwijania się lub prostowania, bez rzeczywistych kątów wiązań.
```

## Próba jodowa – doświadczenie odróżniające skrobię od celulozy

Jak w kilka sekund odróżnić skrobię od celulozy, białka lub cukru? Wystarczy jedna kropla **płynu Lugola** (żółtobrunatnego wodnego roztworu jodu $\text{I}_2$ w jodku potasu $\text{KI}$).

W kontakcie ze **skrobią** kropla natychmiast ciemnieje do barwy **granatowoczarnej**. Drobne cząsteczki jodu wsuwają się dokładnie do wnętrza spiralnego tunelu skrobi i tworzą barwny kompleks. W **celulozie** łańcuchy są proste i ciasno zbite – nie ma tunelu, więc jod pozostaje na zewnątrz, a plama nie zmienia barwy.

Przetestuj w wirtualnym laboratorium sześć próbek z domu i porównaj obraz pod lupą dla ziemniaka, chleba, waty bawełnianej, cukru i wody!

```scene
model: chemia/proba-jodowa-skrobia
title: 'Laboratorium próby jodowej: skrobia a celuloza i inne produkty'
caption: 'Wybierz próbkę, a następnie kliknij „Dodaj płyn Lugola”. Zwróć uwagę na kształt łańcuchów w lupie: tylko spiralna skrobia zatrzymuje cząsteczki jodu w swoim wnętrzu.'
height: 500
params: { wniosek: true, etap: 0 }
controls:
  - id: probka
    label: Próbka
    type: choice
    value: ziemniak
    options:
      - { value: ziemniak, label: 'Ziemniak' }
      - { value: chleb, label: 'Chleb' }
      - { value: wata, label: 'Wata (celuloza)' }
      - { value: cukier, label: 'Cukier (sacharoza)' }
      - { value: jablko, label: 'Dojrzałe jabłko' }
      - { value: woda, label: 'Woda (kontrola)' }
steps:
  - title: Skrobia w plasterku ziemniaka
    text: 'Dodaj płyn Lugola do plasterka ziemniaka. Żółtobrunatna kropla zmienia barwę na granatowoczarną, bo cząsteczki jodu wnikają do wnętrza spiralnych łańcuchów skrobi.'
    state: { probka: ziemniak, etap: 1 }
    focus: skrobia
  - title: Celuloza w wacie bawełnianej
    text: 'Przełącz na watę bawełnianą (prawie czystą celulozę). Plama pozostaje żółtobrunatna! Proste, ściśle ułożone łańcuchy celulozy nie tworzą tunelu dla jodu.'
    state: { probka: wata, etap: 1 }
    focus: celuloza
  - title: Cukier spożywczy (sacharoza)
    text: 'Dwucukier sacharoza składa się ze zbyt małych cząsteczek, aby uwięzić jod w spirali. Barwa płynu Lugola nie zmienia się.'
    state: { probka: cukier, etap: 1 }
    focus: wynik
  - title: Próba kontrolna – czysta woda
    text: 'Woda służy jako próba kontrolna: potwierdza, że sam płyn Lugola ma barwę żółtobrunatną i nie ciemnieje bez obecności skrobi.'
    state: { probka: woda, etap: 1 }
    focus: plama
parts:
  - id: probka
    name: Badana próbka
    text: 'Produkt spożywczy, wata bawełniana lub woda umieszczone na spodeczku.'
  - id: zakraplacz
    name: Zakraplacz z płynem Lugola
    text: 'Roztwór jodu ($\text{I}_2$) w wodnym roztworze jodku potasu ($\text{KI}$) o barwie żółtobrunatnej.'
  - id: plama
    name: Barwa plamy po próbie
    text: 'Granatowoczarna oznacza obecność skrobi; żółtobrunatna oznacza brak skrobi.'
  - id: skrobia
    name: Spiralny łańcuch skrobi
    text: 'Tworzy tunel, do którego wsuwają się cząsteczki jodu.'
  - id: celuloza
    name: Proste łańcuchy celulozy
    text: 'Sztywne, gęsto upakowane włókna bez wolnego kanału w środku.'
  - id: jod
    name: Cząsteczki jodu (I₂)
    text: 'Barwią próbkę na granatowo dopiero po uwięzieniu we wnętrzu spirali skrobi.'
  - id: wynik
    name: Obserwacja i wniosek
    text: 'Porównanie barwy wyjściowej i końcowej oraz jednoznaczny wynik testu.'
```

```callout
kind: ciekawostka
title: Dlaczego żucie niesłodkiego chleba po chwili daje słodkawy smak?
text: 'Skrobia obecna w pieczywie sama w sobie nie jest słodka. Jednak w ludzkiej ślinie znajduje się enzym **amylaza ślinowa**, który natychmiast rozpoczyna hydrolizę długich łańcuchów skrobi na krótsze, słodkie w smaku cząsteczki dwucukru maltozy.'
```

## Przećwicz cukry złożone

```reveal
title: 'Zadanie 1: Jak odróżnić trzy białe proszki?'
prompt: 'Na stole stoją trzy nieopisane naczynia zawierające białe substancje: glukozę, sacharozę i skrobię. Zaproponuj dwa proste doświadczenia (z użyciem płynu Lugola i próby Trommera), które pozwolą jednoznacznie zidentyfikować każdą z tych substancji.'
hint: 'Najpierw wskaż wielocukier próbą jodową, a potem odróżnij cukier redukujący od nieredukującego.'
answer: |
  1. **Próba jodowa (płyn Lugola):** dodajemy po kropli płynu Lugola do wodnych próbek wszystkich trzech substancji. Tylko **skrobia** barwi się na **granatowoczarno** (dodatkowo nie rozpuszcza się w zimnej wodzie).
  2. **Próba Trommera (z pozostałymi dwiema substancjami):** do roztworów dodajemy świeżo strącony $\text{Cu(OH)}_2$ i ogrzewamy. Tylko **glukoza** daje ceglastoczerwony osad $\text{Cu}_2\text{O}$ (cukier redukujący). Roztwór **sacharozy** nie tworzy ceglastoczerwonego osadu po ogrzaniu (cukier nieredukujący).
```

```reveal
title: 'Zadanie 2: Związek budowy z funkcją'
prompt: 'Wyjaśnij, dlaczego celuloza sprawdza się jako materiał budulcowy pni drzew i surowiec do produkcji papieru, podczas gdy skrobia pełni funkcję magazynu energii.'
hint: 'Porównaj kształt łańcuchów, obecność wiązań wodorowych między łańcuchami oraz podatność na działanie enzymów i wody.'
answer: |
  **Celuloza** ma długie, proste i nierozgałęzione łańcuchy, które układają się ściśle obok siebie i łączą gęstą siecią wiązań wodorowych. Tworzą one wytrzymałe, nierozpuszczalne w wodzie włókna, które doskonale usztywniają ściany komórkowe roślin i budują trwały papier.

  **Skrobia** ma łańcuchy spiralne i rozgałęzione, łatwiej dostępne dla wody i enzymów roślinnych oraz zwierzęcych, dzięki czemu organizm może ją szybko rozłożyć (hydroliza) do glukozy i uwolnić zmagazynowaną energię.
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Z jakich dwóch monosacharydów powstaje cząsteczka sacharozy (C₁₂H₂₂O₁₁)?'
    options:
      - text: 'z jednej cząsteczki glukozy i jednej cząsteczki fruktozy'
        correct: true
      - text: 'z dwóch cząsteczek glukozy'
        feedback: 'Z dwóch cząsteczek glukozy powstaje maltoza, a nie sacharoza.'
      - text: 'z dwóch cząsteczek fruktozy'
        feedback: 'Sacharoza łączy jeden sześcioczłonowy pierścień glukozy i jeden pięcioczłonowy pierścień fruktozy.'
  - question: 'Jaką różnicę zaobserwujesz, gdy wsypiesz łyżeczkę skrobi i kawałek waty (celulozy) do osobnych zlewek z gorącą wodą i zamieszasz?'
    options:
      - text: 'Skrobia utworzy gęsty, mętny kleik skrobiowy, a celuloza pozostanie nierozpuszczona jako włókna.'
        correct: true
      - text: 'Obie substancje całkowicie rozpuszczą się, tworząc klarowne, słodkie roztwory.'
        feedback: 'Ani skrobia, ani celuloza nie tworzą klarownego roztworu właściwego i nie są słodkie.'
      - text: 'Celuloza utworzy kleik, a skrobia opadnie bez zmian na dno.'
        feedback: 'Jest dokładnie odwrotnie: w gorącej wodzie kleik tworzy skrobia, a celuloza jest całkowicie nierozpuszczalna.'
  - question: 'Dlaczego skrobia barwi się płynem Lugola na granatowoczarno, a celuloza nie?'
    options:
      - text: 'Ponieważ łańcuchy skrobi zwijają się w spiralę z tunelem, do którego wnikają cząsteczki jodu, a celuloza ma proste, ciasno zbite łańcuchy.'
        correct: true
      - text: 'Ponieważ celuloza ma zupełnie inny wzór ogólny i nie zawiera reszt glukozy.'
        feedback: 'Zarówno skrobia, jak i celuloza mają ten sam wzór ogólny $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ i są zbudowane z reszt glukozy.'
      - text: 'Ponieważ skrobia jest cukrem redukującym i reaguje z jodem jak aldehyd.'
        feedback: 'Skrobia nie jest cukrem redukującym; barwa wynika z wnikania cząsteczek jodu w głąb spiralnego łańcucha.'
  - question: 'Wybierz wszystkie prawdziwe stwierdzenia o cukrach złożonych.'
    multiple: true
    options:
      - { text: 'Sacharoza jest dwucukrem nieredukującym, ale po hydrolizie kwasowej jej produkty (glukoza i fruktoza) reagują w próbie Trommera.', correct: true }
      - { text: 'Człowiek nie trawi celulozy, lecz potrzebuje jej w diecie jako błonnika wspomagającego pracę jelit.', correct: true }
      - { text: 'Skrobia i celuloza należą do wielocukrów (polisacharydów) o wspólnym wzorze (C₆H₁₀O₅)ₙ.', correct: true }
      - { text: 'Próba jodowa pozwala wykryć sacharozę w soku owocowym.' }
    explanation: 'Próba jodowa wykrywa wyłącznie skrobię – sacharoza i cukry proste nie zmieniają żółtobrunatnej barwy płynu Lugola.'
```

## Podsumowanie

- **Dwucukry (disacharydy)**, takie jak **sacharoza** ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$), powstają przez kondensację dwóch cukrów prostych (glukozy i fruktozy) z odłączeniem cząsteczki wody. Sacharoza jest cukrem nieredukującym i ulega hydrolizie do glukozy i fruktozy.
- **Skrobia** i **celuloza** to **wielocukry (polisacharydy)** o wspólnym wzorze $(\text{C}_6\text{H}_{10}\text{O}_5)_n$, zbudowane z reszt glukozy, ale o zupełnie innej strukturze przestrzennej łańcuchów.
- **Skrobia** ma łańcuchy spiralne i rozgałęzione, tworzy **kleik** w gorącej wodzie, barwi się płynem Lugola na **granatowoczarno**, jest materiałem zapasowym roślin i źródłem energii dla człowieka.
- **Celuloza** ma proste, sztywne łańcuchy spięte wiązaniami wodorowymi, **nie rozpuszcza się** nawet w gorącej wodzie, **nie reaguje** z płynem Lugola, buduje ściany komórkowe roślin (drewno, bawełna, papier) i działa w diecie człowieka jako błonnik.
