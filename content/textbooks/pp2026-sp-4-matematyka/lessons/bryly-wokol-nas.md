---
title: "Bryły wokół nas"
requirements: ["kl4-6.4.18"]
minutes: 45
status: szkic
goals:
  - odróżnisz figury płaskie od figur przestrzennych (brył),
  - rozpoznasz prostopadłościan, sześcian, graniastosłup, ostrosłup, walec, stożek i kulę,
  - wskażesz przedmioty codziennego użytku o kształcie poznanych brył.
keywords: [bryła, figura przestrzenna, prostopadłościan, sześcian, graniastosłup, ostrosłup, walec, stożek, kula]
---

## Zakupy na kuchennym stole

Maja i Kacper wrócili ze sklepu i wyłożyli wszystko na kuchenny stół. Obok siebie stanęły: pudełko płatków śniadaniowych, kostka cukru, puszka groszku, rożek do lodów, pomarańcza oraz mała pamiątkowa piramidka z wycieczki.

Każdy z tych przedmiotów ma inny kształt, ale łączy je jedna ważna cecha: wszystkie da się wziąć do ręki, obrócić i postawić na stole. Nie są płaskim rysunkiem na kartce, tylko zajmują miejsce w przestrzeni.

Takie kształty w matematyce nazywamy **figurami przestrzennymi**, a krócej po prostu **bryłami**.

```callout
kind: definicja
title: Figura płaska a bryła
text: '**Figura płaska** (na przykład kwadrat, prostokąt, trójkąt czy koło) mieści się w całości na płaskiej kartce. Ma tylko długość i szerokość. **Bryła** (figura przestrzenna) ma także wysokość albo grubość – zajmuje miejsce w przestrzeni i można ją obejrzeć ze wszystkich stron.'
```

## Dwie wielkie rodziny brył

Kacper próbował lekko popchnąć każdy przedmiot na stole. Część od razu się potoczyła, a część tylko przesunęła z cichym szuraniem. Właśnie to proste doświadczenie dzieli bryły na dwie wielkie rodziny!

```scene
model: matematyka/rodziny-bryl
title: Siedem brył na stole
caption: Włącz „Popchnij” i zobacz, które bryły się toczą. Model możesz obracać. Kolory i proporcje są umowne.
height: 440
controls:
  - { id: pchnij, label: Popchnij, type: toggle, value: false }
  - id: wyroznij
    label: Wyróżnij
    type: choice
    value: nic
    options:
      - { value: nic, label: nic }
      - { value: rodziny, label: dwie rodziny }
      - { value: podstawy, label: podstawy }
steps:
  - title: Bryły na stole
    text: Siedem brył stoi na stole. Każdą można obejść dookoła i obejrzeć z każdej strony – tym różnią się od figur narysowanych na kartce.
    state: { pchnij: false, wyroznij: nic }
  - title: Popchnij!
    text: Wszystkie bryły dostają lekkie pchnięcie. Cztery tylko się przesuwają i stają. Trzy się toczą – walec po prostej, stożek po łuku wokół własnego czubka, kula tam, dokąd ją popchnięto.
    state: { pchnij: true, wyroznij: nic }
  - title: Dwie rodziny
    text: Niebieskie bryły mają tylko **płaskie ściany** i się nie toczą. Żółte mają **powierzchnię zakrzywioną** – to bryły okrągłe.
    state: { pchnij: false, wyroznij: rodziny }
  - title: Podstawy
    text: Zielone ściany to **podstawy**. Graniastosłup ma dwie jednakowe, a ostrosłup jedną i czubek. Tak samo jest wśród brył okrągłych – walec ma dwie podstawy, stożek jedną i czubek, a kula żadnej.
    state: { pchnij: false, wyroznij: podstawy }
  - title: Twoja kolej
    text: Przełącz na „Odkrywaj” i kliknij każdą bryłę. Do każdej wymyśl jeden przedmiot z domu, który ma taki kształt.
    state: { pchnij: false, wyroznij: nic }
parts:
  - id: prostopadloscian
    name: Prostopadłościan
    text: Sześć ścian, wszystkie są prostokątami. Tak wygląda pudełko płatków, cegła albo książka.
  - id: szescian
    name: Sześcian
    text: Sześć jednakowych kwadratowych ścian. Kostka cukru, kostka do gry.
  - id: graniastoslup
    name: Graniastosłup
    text: Dwie jednakowe podstawy (tu trójkąty) i ściany boczne, które są prostokątami. Prostopadłościan i sześcian też są graniastosłupami.
  - id: ostroslup
    name: Ostrosłup
    text: Jedna podstawa (tu kwadrat) i trójkątne ściany boczne, które spotykają się w jednym czubku. Piramida.
  - id: walec
    name: Walec
    text: Dwie okrągłe podstawy i zakrzywiona powierzchnia boczna. Postawiony – stoi. Położony na boku – toczy się po prostej. Puszka.
  - id: stozek
    name: Stożek
    text: Jedna okrągła podstawa i czubek. Położony na boku toczy się po łuku. Rożek do lodów, pachołek.
  - id: kula
    name: Kula
    text: Nie ma żadnej płaskiej ściany ani czubka. Toczy się w każdą stronę. Piłka, pomarańcza.
```

```steps
title: Przegląd brył na kuchennym stole
steps:
  - icon: 📦
    title: Prostopadłościan i sześcian
    text: 'Pudełko płatków to **prostopadłościan** – jego ściany są prostokątami. Kostka cukru to **sześcian** – każda z jej ścian jest takim samym kwadratem. Oba te kształty stoją stabilnie i nie toczą się.'
  - icon: 🍫
    title: Graniastosłupy
    text: 'Prostopadłościan i sześcian należą do większej rodziny: to **graniastosłupy**. Graniastosłup ma dwie jednakowe, równoległe **podstawy** (na przykład dwa trójkąty, jak w trójkątnym pudełku czekolady, albo dwa sześciokąty, jak w kredce ołówkowej) oraz ściany boczne w kształcie prostokątów.'
  - icon: 🔺
    title: Ostrosłup
    text: 'Pamiątkowa piramidka to **ostrosłup**. Ma tylko **jedną podstawę** (na przykład kwadrat albo trójkąt), a wszystkie jego ściany boczne to trójkąty, które zbiegają się w jednym ostrym czubku.'
  - icon: 🥫
    title: Walec
    text: 'Puszka groszku to **walec**. Gdy stoi na jednej ze swoich dwóch płaskich okrągłych podstaw, nie ruszy się z miejsca. Gdy położysz ją na boku, potoczy się po linii prostej!'
  - icon: 🍦
    title: Stożek
    text: 'Rożek do lodów (albo pachołek drogowy) to **stożek**. Ma jedną płaską okrągłą podstawę i jeden czubek. Położony na boku toczy się po łuku, zataczając koło.'
  - icon: 🍊
    title: Kula
    text: 'Pomarańcza i piłka to **kule**. Kula nie ma żadnej płaskiej ściany ani żadnego ostrego rogu. Popchnięta potoczy się w każdą stronę.'
done: Rozumiem!
```

## Bryły o płaskich ścianach i bryły okrągłe

Przyjrzyj się uważnie, czym różnią się poznane bryły. Możemy je zebrać w jednej przejrzystej tabeli.

| Nazwa bryły | Jak wygląda jej powierzchnia? | Czy się toczy? | Przykłady z codzienności |
|---|---|---|---|
| **Prostopadłościan** | 6 płaskich prostokątów | nie | pudełko po butach, cegła, książka, szafa |
| **Sześcian** | 6 jednakowych kwadratów | nie | kostka do gry, kostka Rubika, kostka cukru |
| **Graniastosłup** | 2 jednakowe podstawy i prostokątne ściany boczne | nie | trójkątne pudełko czekolady, sześciokątny ołówek |
| **Ostrosłup** | 1 podstawa i trójkątne ściany boczne w jednym czubku | nie | egipska piramida, namiot z czubkiem, dach wieżyczki |
| **Walec** | 2 koła (podstawy) i zakrzywiona powierzchnia boczna | tak, po prostej | puszka, rolka ręcznika papierowego, bateria paluszek |
| **Stożek** | 1 koło (podstawa), czubek i zakrzywiona powierzchnia | tak, po łuku | czapeczka urodzinowa, pachołek, zaostrzona końcówka ołówka |
| **Kula** | wyłącznie powierzchnia zakrzywiona | tak, w każdą stronę | piłka nożna, globus, kulka szklana |

```callout
kind: uwaga
title: Nie myl koła z kulą i kwadratu z sześcianem!
text: '**Koło** jest płaskie jak moneta odrysowana na kartce, a **kula** jest przestrzenna jak piłka. Podobnie **kwadrat** to płaska figura o czterech bokach, a **sześcian** to bryła złożona z sześciu kwadratowych ścian.'
```

```callout
kind: ciekawostka
title: Dlaczego koła pociągu i puszki mają kształt walca?
text: 'Gdy walec leży na boku, w każdym miejscu dotyka podłoża wzdłuż prostego odcinka i toczy się prosto do przodu. Gdy spróbujesz potoczyć stożek po stole, zacznie kręcić się w kółko wokół swojego czubka! Sprawdź to kiedyś na papierowej czapeczce albo pustym kubeczku.'
```

## Graniastosłup czy ostrosłup?

Te dwie nazwy czasem się mylą, bo obie kończą się na „słup” i obie bryły mają tylko płaskie ściany. Jak rozróżnić je w dwie sekundy?

```scene
model: matematyka/rodziny-bryl
title: Dwie podstawy czy jedna i czubek?
caption: Zielone ściany to podstawy. Obróć model i zajrzyj na bryły od góry.
height: 420
params: { wyroznij: podstawy, podpisy: false }
controls:
  - id: wyroznij
    label: Wyróżnij
    type: choice
    value: podstawy
    options:
      - { value: nic, label: nic }
      - { value: podstawy, label: podstawy }
steps:
  - title: Graniastosłup
    text: Na dole i na górze ma dwie jednakowe podstawy – tu dwa trójkąty. Ściany boczne są prostokątami. Wygląda jak równy słupek z płaskim dachem.
    focus: graniastoslup
    distance: 3.6
    state: { wyroznij: podstawy }
  - title: Ostrosłup
    text: Ma tylko jedną podstawę – tu kwadrat. Na górze zamiast drugiej podstawy jest ostry czubek, w którym spotykają się trójkątne ściany boczne.
    focus: ostroslup
    distance: 3.6
    state: { wyroznij: podstawy }
  - title: Prostopadłościan to też graniastosłup
    text: Ma dwie jednakowe podstawy i prostokątne ściany boczne. Pasuje do opisu graniastosłupa.
    focus: prostopadloscian
    distance: 3.6
    state: { wyroznij: podstawy }
parts:
  - id: graniastoslup
    name: Graniastosłup
    text: Dwie jednakowe podstawy i prostokątne ściany boczne.
  - id: ostroslup
    name: Ostrosłup
    text: Jedna podstawa, czubek i trójkątne ściany boczne.
  - id: prostopadloscian
    name: Prostopadłościan
    text: Graniastosłup, którego podstawy są prostokątami.
  - id: szescian
    name: Sześcian
    text: Graniastosłup, którego wszystkie ściany są jednakowymi kwadratami.
```

Spójrz na górę bryły! **Graniastosłup** wygląda jak równy słupek albo budynek z płaskim dachem: podłoga (dolna podstawa) i sufit (górna podstawa) są dokładnie takie same, a ściany boczne są prostokątami. **Ostrosłup** ma na górze ostry czubek (jak sama nazwa podpowiada: „ostro-słup”), w którym spotykają się trójkątne ściany boczne.

```callout
kind: zapamietaj
title: Prosta wskazówka
text: 'Graniastosłup ma **dwie** jednakowe podstawy i ściany boczne będące prostokątami. Ostrosłup ma **jedną** podstawę, **ostry czubek** i ściany boczne będące trójkątami.'
```

## Twoja kolej

```match
title: Połącz przedmiot z nazwą bryły
pairs:
  - { left: 'kostka do gry', right: 'sześcian' }
  - { left: 'pudełko po butach', right: 'prostopadłościan' }
  - { left: 'puszka z napojem', right: 'walec' }
  - { left: 'pachołek drogowy', right: 'stożek' }
  - { left: 'piłka do koszykówki', right: 'kula' }
  - { left: 'egipska piramida', right: 'ostrosłup' }
```

```reveal
title: Zadanie 1 – zagadka detektywistyczna
prompt: 'Maja schowała w worku jedną bryłę. Podaje trzy wskazówki: „Moja bryła nie ma czubka. Ma dokładnie dwie płaskie ściany. Kiedy ją położę na boku, toczy się po prostej”. Jaką bryłę trzyma Maja?'
hint: Które bryły potrafią się toczyć? Sprawdź, ile płaskich ścian ma każda z nich.
answer: 'To **walec**. Kula nie ma żadnej płaskiej ściany, a stożek ma tylko jedną płaską ścianę i ostry czubek. Jedynie walec ma dwie płaskie ściany (dwa koła), nie ma czubka i toczy się prosto po stole.'
```

```reveal
title: Zadanie 2 – dwa kształty w jednym przedmiocie
prompt: Przyjrzyj się dobrze zaostrzonemu okrągłemu ołówkowi. Z jakich dwóch poznanych brył składa się taki ołówek?
hint: Rozdziel w myślach długą, równą część do trzymania od zaostrzonej końcówki z grafitem.
answer: 'Długa, okrągła część ołówka ma kształt **walca**, a zaostrzona końcówka to **stożek**. (Jeśli ołówek jest sześciokątny, to jego długa część jest graniastosłupem o podstawie sześciokąta!)'
```

```reveal
title: Zadanie 3 – porządki w pokoju
prompt: Rozejrzyj się po swoim pokoju albo klasie i wymyśl po jednym przykładzie prostopadłościanu, walca i kuli. Wyjaśnij krótko, dlaczego nie zaliczysz ekranu telewizora do figur płaskich, mimo że jest bardzo cienki.
hint: Zastanów się, czy telewizor ma jakąkolwiek grubość.
answer: 'Przykłady: prostopadłościan – książka, biurko albo szafka; walec – kubek, klej w sztyfcie albo kosz na śmieci; kula – piłka, globus albo koralik. Nawet bardzo cienki telewizor ma pewną grubość (kilka centymetrów), więc w rzeczywistości jest bardzo płaskim **prostopadłościanem**, czyli bryłą, a nie idealną figurą płaską.'
```

## Sprawdź się

```quiz
title: Pięć pytań o bryły wokół nas
questions:
  - question: Który zestaw zawiera WYŁĄCZNIE bryły (figury przestrzenne)?
    options:
      - text: 'sześcian, walec, kula, ostrosłup'
        correct: true
      - text: 'kwadrat, koło, trójkąt, prostokąt'
        feedback: 'To są figury płaskie – mieszczą się w całości na płaskiej kartce.'
      - text: 'sześcian, koło, stożek, prostokąt'
        feedback: 'Koło i prostokąt są figurami płaskimi, a nie bryłami.'
      - text: 'kula, trójkąt, walec, prostopadłościan'
        feedback: 'Trójkąt jest figurą płaską.'
    explanation: 'Bryły to figury przestrzenne: prostopadłościan, sześcian, graniastosłup, ostrosłup, walec, stożek i kula.'
  - question: Która bryła ma dokładnie jedną okrągłą podstawę i jeden czubek?
    options:
      - text: 'stożek'
        correct: true
      - text: 'walec'
        feedback: 'Walec ma dwie okrągłe podstawy i nie ma czubka.'
      - text: 'ostrosłup'
        feedback: 'Ostrosłup ma czubek, ale jego podstawa jest wielokątem (np. kwadratem lub trójkątem), a nie kołem.'
      - text: 'kula'
        feedback: 'Kula nie ma żadnej płaskiej podstawy ani czubka.'
  - question: Czym ostrosłup różni się od graniastosłupa?
    options:
      - text: 'Ostrosłup ma jedną podstawę i trójkątne ściany boczne zbiegające się w czubku.'
        correct: true
      - text: 'Ostrosłup potrafi się toczyć, a graniastosłup nie.'
        feedback: 'Obie bryły mają tylko płaskie ściany, więc żadna z nich się nie toczy.'
      - text: 'Ostrosłup ma okrągłą podstawę.'
        feedback: 'Bryła z okrągłą podstawą i czubkiem to stożek, a nie ostrosłup.'
      - text: 'Ostrosłup zawsze ma wszystkie ściany kwadratowe.'
        feedback: 'Sześć kwadratowych ścian ma sześcian, który jest graniastosłupem.'
  - question: Który przedmiot ma kształt sześcianu?
    options:
      - text: 'kostka Rubika'
        correct: true
      - text: 'cegła'
        feedback: 'Cegła jest wydłużona – ma ściany prostokątne, więc jest prostopadłościanem, ale nie sześcianem.'
      - text: 'pudełko po płatkach śniadaniowych'
        feedback: 'To prostopadłościan o różnych długościach boków.'
      - text: 'szachownica narysowana na kartce'
        feedback: 'Rysunek na kartce to płaski kwadrat, nie bryła.'
  - question: Zaznacz WSZYSTKIE bryły, które mają co najmniej jedną płaską ścianę w kształcie koła.
    multiple: true
    options:
      - text: 'walec'
        correct: true
      - text: 'stożek'
        correct: true
      - text: 'kula'
        feedback: 'Kula jest cała zakrzywiona – nie ma żadnej płaskiej ściany.'
      - text: 'prostopadłościan'
        feedback: 'Wszystkie ściany prostopadłościanu to prostokąty.'
    explanation: 'Walec ma dwie kołowe podstawy, a stożek ma jedną kołową podstawę.'
```

## Podsumowanie

- **Bryła** (figura przestrzenna) zajmuje miejsce w przestrzeni – w odróżnieniu od figury płaskiej ma długość, szerokość i wysokość.
- **Graniastosłupy** (w tym **prostopadłościan** i **sześcian**) mają dwie jednakowe podstawy i prostokątne ściany boczne.
- **Ostrosłup** ma jedną podstawę i trójkątne ściany boczne zbiegające się w jednym czubku.
- **Walec**, **stożek** i **kula** mają zakrzywioną powierzchnię, dlatego potrafią się toczyć.
- Nie myl figur płaskich z bryłami: koło to nie kula, a kwadrat to nie sześcian.
