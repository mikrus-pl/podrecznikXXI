---
title: "Alkany: metan, etan, propan i butan"
requirements: ["VIII.1", "VIII.2", "VIII.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym są węglowodory nasycone (alkany) i skąd bierze się ich wzór ogólny CₙH₂ₙ₊₂,'
  - 'podasz nazwy, wzory sumaryczne oraz narysujesz wzory strukturalne metanu, etanu, propanu i butanu,'
  - 'opiszesz budowę modeli kulkowo-pręcikowych tych czterech alkanów i ich przestrzenny kształt,'
  - 'wskażesz, gdzie spotykamy metan, etan, propan i butan w codziennym życiu.'
keywords: [węglowodory, alkany, węglowodory nasycone, wiązanie pojedyncze, szereg homologiczny, metan, etan, propan, butan, model cząsteczki, LPG]
---

## Klocki o czterech i jednym zaczepie

Wyobraź sobie pudełko z dwoma rodzajami klocków konstrukcyjnych. Czarne kulki (atomy węgla) mają zawsze dokładnie **cztery** otwory do łączenia. Białe kulki (atomy wodoru) mają zawsze tylko **jeden** otwór. Zasada zabawy jest prosta: żaden otwór nie może zostać pusty, a czarne kulki łączymy ze sobą w prosty, pojedynczy szereg, po jednym łączniku między sąsiadami.

Weź jedną czarną kulkę – ile białych kulek musisz do niej doczepić, żeby zapełnić wszystkie otwory? Dokładnie cztery. A jeśli połączysz w szereg dwie czarne kulki? Każda zużyła po jednym otworze na połączenie z sąsiadką, więc zostaje po trzy wolne otwory na każdą z nich – razem potrzebujesz sześciu białych kulek.

Właśnie bez wkuwania na pamięć odkrywasz budowę **alkanów** – najprostszej rodziny związków organicznych, która na co dzień napędza domowe kuchenki gazowe, turystyczne palniki, zapalniczki i samochody na LPG!

## Czym są węglowodory i alkany?

Zacznijmy od rozłożenia dwóch kluczowych nazw na proste części:

- **Węglowodory** to związki chemiczne zbudowane **wyłącznie** z atomów dwóch pierwiastków: **węgla ($\text{C}$)** i **wodoru ($\text{H}$)**.
- W związkach organicznych atom węgla jest zawsze **czterowartościowy** – w każdym wzorze strukturalnym od symbolu $\text{C}$ muszą odchodzić dokładnie **4 kreski** (4 wiązania kowalencyjne).
- Atom wodoru jest zawsze **jednowartościowy** – od każdego symbolu $\text{H}$ odchodzi dokładnie **1 kreska** (1 wiązanie).

Kiedy atomy węgla łączą się ze sobą wyłącznie **wiązaniami pojedynczymi** ($\text{C}-\text{C}$), każdy z nich może przyłączyć maksymalną możliwą liczbę atomów wodoru. Mówimy wtedy, że cząsteczka jest całkowicie „nasycona” wodorem – stąd nazwa **węglowodory nasycone**, czyli **alkany**.

```callout
kind: definicja
title: Alkany (węglowodory nasycone)
text: '**Alkany** to węglowodory nasycone, w których wszystkie wiązania między atomami węgla są **pojedyncze** ($\text{C}-\text{C}$). Tworzą one uporządkowaną rodzinę – **szereg homologiczny** – opisany jednym wzorem ogólnym: $\text{C}_n\text{H}_{2n+2}$, gdzie $n$ oznacza liczbę atomów węgla w cząsteczce ($n = 1, 2, 3, \dots$).'
```

```scene
model: chemia/alkany-i-alkohole
title: 'Od metanu do butanu: wzór i model'
caption: 'Przesuń suwak, żeby dołożyć kolejny atom węgla, i przełącz zapis. Wzór strukturalny rysujemy płasko, model pokazuje kształt w przestrzeni (kąty i długości wiązań jak w prawdziwych cząsteczkach, wielkość kulek umowna).'
height: 460
params: { zagadka: true }
controls:
  - { id: n, label: Liczba atomów węgla (n), type: slider, min: 1, max: 4, step: 1, value: 1 }
  - id: widok
    label: Zapis
    type: choice
    options: [{ value: wzor, label: wzór strukturalny }, { value: model, label: model kulkowo-pręcikowy }]
steps:
  - title: Metan – jeden węgiel
    text: 'Jeden atom węgla i cztery atomy wodoru. Od symbolu C odchodzą **4 kreski**, od każdego H – dokładnie **1 kreska**.'
    state: { n: 1, widok: wzor, liczenie: false }
  - title: Dokładamy drugi węgiel
    text: 'Etan: dwa atomy C połączone jednym wiązaniem C–C. Każdy węgiel zużył jedną kreskę na sąsiada, więc zostały mu 3 kreski na atomy H.'
    state: { n: 2, widok: wzor, liczenie: false }
  - title: Nad, pod i na końcach
    text: 'Każdy atom C w łańcuchu ma jeden H **nad** sobą i jeden **pod** sobą – razem $2n$ atomów. Dwa skrajne węgle mają jeszcze po jednym H na końcach (limonkowe) – stąd **+ 2**.'
    state: { n: 3, widok: wzor, liczenie: true }
  - title: Wzór ogólny
    text: 'Dla butanu: $2 \cdot 4 + 2 = 10$, czyli $\text{C}_4\text{H}_{10}$. Każdy krok suwaka dokłada grupę $-\text{CH}_2-$ – tak powstaje **szereg homologiczny**.'
    state: { n: 4, widok: wzor, liczenie: true }
    focus: wzor-ogolny
  - title: Cząsteczka nie jest płaska
    text: 'W modelu kulkowo-pręcikowym metan to **czworościan**: cztery wiązania odpychają się i rozchodzą w przestrzeni co ok. $109{,}5^\circ$.'
    state: { n: 1, widok: model, liczenie: false }
  - title: Zygzak w łańcuchu
    text: 'W butanie łańcuch węglowy układa się w **zygzak**. Policz czarne i białe kulki oraz łączniki – wynik sprawdzisz w zadaniu „Detektyw wiązań”.'
    state: { n: 4, widok: model, liczenie: false }
  - title: Dłuższy łańcuch, łatwiej skroplić
    text: 'Wszystkie cztery alkany są w 20 °C gazami. Im dłuższy łańcuch, tym wyższa temperatura wrzenia – butan łatwo skroplić, dlatego w zapalniczce jest cieczą pod ciśnieniem.'
    state: { n: 4, widok: wzor, liczenie: false }
    focus: wlasciwosci
parts:
  - id: atom-c
    name: Atomy węgla
    text: 'Węgiel jest czterowartościowy – zawsze 4 wiązania. W modelu: czarne kulki z czterema otworami.'
  - id: atom-h
    name: Atomy wodoru
    text: 'Wodór jest jednowartościowy – zawsze 1 wiązanie. W modelu: białe kulki z jednym otworem.'
  - id: wiazania
    name: Wiązania pojedyncze
    text: 'Między atomami węgla są tylko wiązania pojedyncze C–C – dlatego alkany nazywamy węglowodorami nasyconymi.'
  - id: wzor-sumaryczny
    name: Wzór sumaryczny
    text: 'Mówi, ile atomów każdego pierwiastka jest w cząsteczce – ale nie mówi, jak są połączone.'
  - id: wzor-polstrukturalny
    name: Wzór półstrukturalny
    text: 'Skrócony zapis łańcucha: grupy $\text{CH}_3$ na końcach i $\text{CH}_2$ w środku, połączone kreskami C–C.'
  - id: wzor-ogolny
    name: Wzór ogólny alkanów
    text: '$\text{C}_n\text{H}_{2n+2}$ – liczba atomów H to dwa razy liczba atomów C plus 2.'
  - id: licznik
    name: Liczba wiązań
    text: 'Wiązań C–C jest zawsze o jedno mniej niż atomów węgla, a wiązań C–H – tyle, ile atomów wodoru.'
  - id: wlasciwosci
    name: Stan skupienia
    text: 'Metan, etan, propan i butan to w 20 °C bezbarwne, bezwonne, łatwopalne gazy, praktycznie nierozpuszczalne w wodzie.'
```

### Skąd bierze się wzór ogólny CₙH₂ₙ₊₂?

Nie trzeba uczyć się tego wzoru na pamięć – wystarczy spojrzeć na prosty łańcuch $n$ atomów węgla ustawionych w jednym rzędzie. Każdy atom węgla w rzędzie ma wolne miejsce na jeden atom wodoru **u góry** i jeden **u dołu** – to daje dokładnie $2n$ atomów wodoru. Dodatkowo dwa skrajne atomy węgla (pierwszy z lewej i ostatni z prawej) mają po jednym wolnym wiązaniu na końcach łańcucha – stąd właśnie bierze się dopisek $+2$!

Sprawdźmy krok po kroku, jak ten wzór tworzy cztery pierwsze alkany:

```derivation
title: 'Wzór ogólny alkanów w praktyce – od metanu do butanu'
intro: 'Podstawiamy kolejne liczby atomów węgla ($n = 1, 2, 3, 4$) do wzoru ogólnego $\text{C}_n\text{H}_{2n+2}$.'
idea: 'Węgiel tworzy zawsze $4$ wiązania, wodór – $1$. W prostym łańcuchu $n$ atomów węgla każdy ma jeden atom H u góry i jeden u dołu ($2n$), a dwa skrajne mają jeszcze po jednym na końcu ($+2$). Stąd liczba atomów wodoru $2n + 2$.'
parts:
  - label: 'Metan, $n = 1$'
    steps:
      - eq: '2 \cdot 1 + 2 = 4'
        op: 'Zapisujemy wzór sumaryczny'
        why: 'Jedyny atom węgla nie ma sąsiada węgla, więc wszystkie jego $4$ wiązania zajmują atomy wodoru.'
    final: '\text{C}_1\text{H}_{2 \cdot 1 + 2} = \text{CH}_4'
  - label: 'Etan, $n = 2$'
    steps:
      - eq: '2 \cdot 2 + 2 = 6'
        op: 'Zapisujemy wzór sumaryczny'
        why: 'Dwa atomy węgla łączy jedno wiązanie $\text{C}-\text{C}$. Każdemu zostają $3$ wolne wiązania na wodór: $3 + 3 = 6$.'
    final: '\text{C}_2\text{H}_{2 \cdot 2 + 2} = \text{C}_2\text{H}_6'
  - label: 'Propan, $n = 3$'
    steps:
      - eq: '2 \cdot 3 + 2 = 8'
        op: 'Zapisujemy wzór sumaryczny'
        why: 'Środkowy atom węgla ma dwóch sąsiadów C, więc zostają mu tylko $2$ wiązania na wodór; skrajne mają po $3$: $3 + 2 + 3 = 8$.'
    final: '\text{C}_3\text{H}_{2 \cdot 3 + 2} = \text{C}_3\text{H}_8'
  - label: 'Butan, $n = 4$'
    steps:
      - eq: '2 \cdot 4 + 2 = 10'
        op: 'Zapisujemy wzór sumaryczny'
        why: 'Dwa środkowe atomy węgla to grupy $\text{CH}_2$, skrajne – grupy $\text{CH}_3$: $3 + 2 + 2 + 3 = 10$.'
    final: '\text{C}_4\text{H}_{2 \cdot 4 + 2} = \text{C}_4\text{H}_{10}'
result: 'Każda kolejna cząsteczka w tym szeregu jest dłuższa od poprzedniej dokładnie o jedną grupę **$-\text{CH}_2-$** (o $1$ atom węgla i $2$ atomy wodoru)!'
```

## Cztery pierwsze alkany: nazwy, wzory strukturalne i modele

Nazwy wszystkich alkanów kończą się charakterystyczną końcówką **-an**. Cztery pierwsze mają nazwy zwyczajowe, które warto zapamiętać raz na zawsze: **metan, etan, propan, butan**. Przyjrzyj się uważnie ich wzorom strukturalnym i sprawdź, czy wokół każdego atomu $\text{C}$ zawsze są dokładnie 4 kreski, a przy każdym atomie $\text{H}$ dokładnie 1 kreska.

### 1. Metan – CH₄

Najprostszy ze wszystkich związków organicznych: 1 atom węgla połączony z 4 atomami wodoru.

```text
    H
    |
H - C - H
    |
    H
```

### 2. Etan – C₂H₆

Dwa atomy węgla połączone jednym wiązaniem pojedynczym $\text{C}-\text{C}$ oraz 6 atomów wodoru.

```text
    H   H
    |   |
H - C - C - H
    |   |
    H   H
```

### 3. Propan – C₃H₈

Prosty łańcuch trzech atomów węgla (dwa wiązania $\text{C}-\text{C}$) otoczony 8 atomami wodoru.

```text
    H   H   H
    |   |   |
H - C - C - C - H
    |   |   |
    H   H   H
```

### 4. Butan – C₄H₁₀

Prosty łańcuch czterech atomów węgla (trzy wiązania $\text{C}-\text{C}$) otoczony 10 atomami wodoru.

```text
    H   H   H   H
    |   |   |   |
H - C - C - C - C - H
    |   |   |   |
    H   H   H   H
```

### Jak budujemy modele kulkowo-pręcikowe?

W pracowni chemicznej budujemy cząsteczki z zestawów modeli kulkowo-pręcikowych (w międzynarodowym standardzie kolorów):
- **czarne kulki** z czterema otworami symbolizują atomy **węgla ($\text{C}$)**,
- **białe kulki** z jednym otworem symbolizują atomy **wodoru ($\text{H}$)**,
- **szare lub białe pręciki (łączniki)** przedstawiają pojedyncze wiązania kowalencyjne ($\text{C}-\text{C}$ oraz $\text{C}-\text{H}$).

Gdy połączysz jedną czarną kulkę z czterema białymi, zobaczysz coś ważnego: cząsteczka wcale nie leży płasko na ławce!

```callout
kind: uwaga
title: Kartka jest płaska, ale cząsteczki są trójwymiarowe!
text: 'Na papierze rysujemy wzory strukturalne płasko pod kątami $90^\circ$, bo tak łatwo policzyć wiązania. W rzeczywistości cztery wiązania wokół atomu węgla odpychają się możliwie najdalej od siebie w przestrzeni (pod kątem ok. $109{,}5^\circ$). Dlatego **cząsteczka metanu ma kształt przestrzennego czworościanu (tetraedru)**, a łańcuchy węglowe propanu i butanu układają się w kształt przestrzennego zygzaka!'
```

```steps
title: Jak samodzielnie narysować wzór strukturalny dowolnego alkanu?
steps:
  - icon: ⛓️
    title: Narysuj szkielet węglowy
    text: 'Zapisz w jednym rzędzie tyle atomów węgla ($\text{C}$), ile wymaga nazwa (metan = 1, etan = 2, propan = 3, butan = 4), i połącz sąsiednie atomy pojedynczą kreską `-`.'
  - icon: ➕
    title: Uzupełnij wiązania do czterech
    text: 'Przy każdym atomie węgla sprawdź, ile kresek już od niego odchodzi, i dorysuj brakujące kreski (w górę, w dół lub na boki), tak aby każdy węgiel miał łącznie dokładnie **4 wiązania**.'
  - icon: ⚪
    title: Dopisz atomy wodoru
    text: 'Na końcu każdej wolnej kreski zapisz symbol wodoru ($\text{H}$). Sprawdź, czy od każdego wodoru odchodzi dokładnie **1 kreska**.'
  - icon: ✅
    title: Kontrola ze wzorem ogólnym
    text: 'Policz wszystkie atomy $\text{C}$ i $\text{H}$ na rysunku i sprawdź, czy zgadzają się ze wzorem $\text{C}_n\text{H}_{2n+2}$. Jeśli tak – Twój wzór jest bezbłędny!'
done: Umiem rysować wzory alkanów!
```

## Gdzie spotykamy metan, etan, propan i butan na co dzień?

W temperaturze pokojowej (ok. $20\ ^\circ\text{C}$) i pod zwykłym ciśnieniem atmosferycznym wszystkie cztery omawiane alkany są **bezbarwnymi, bezwonnymi, bardzo łatwopalnymi gazami**, praktycznie nierozpuszczalnymi w wodzie. Różnią się jednak tym, jak łatwo dają się skroplić pod ciśnieniem – im dłuższy łańcuch węglowy, tym łatwiej zamienić gaz w ciecz.

| $n$ | Nazwa alkanu | Wzór sumaryczny | Liczba wiązań $\text{C}-\text{C}$ / $\text{C}-\text{H}$ | Stan skupienia (w $20\ ^\circ\text{C}$) | Gdzie go spotykamy w życiu codziennym? |
|---|---|---|---|---|---|
| 1 | **Metan** | $\text{CH}_4$ | 0 / 4 | gaz (lżejszy od powietrza) | główny składnik **gazu ziemnego** (ponad 90%) w domowych kuchenkach i kotłach; biogaz z biogazowni; gaz kopalniany |
| 2 | **Etan** | $\text{C}_2\text{H}_6$ | 1 / 6 | gaz | drugi pod względem ilości składnik gazu ziemnego; kluczowy surowiec przemysłu chemicznego (produkcja tworzyw sztucznych, np. polietylenu) |
| 3 | **Propan** | $\text{C}_3\text{H}_8$ | 2 / 8 | gaz (łatwo skraplany pod ciśnieniem) | składnik gazu **LPG** (mieszanina propan-butan) w butlach do kuchenek, grilli, palników turystycznych oraz w instalacjach samochodowych |
| 4 | **Butan** | $\text{C}_4\text{H}_{10}$ | 3 / 10 | gaz (skrapla się już pod niewielkim ciśnieniem) | paliwo w **zapalniczkach** (w przezroczystej obudowie widać go pod ciśnieniem jako bezbarwną ciecz!), składnik mieszaniny LPG i gazów pędnych w aerozolach |

```callout
kind: ciekawostka
title: Skąd bierze się zapach „gazu z kuchenki”?
text: 'Czysty metan, etan, propan i butan są całkowicie **bezwonne**. Gdyby ulatniały się z nieszczelnej rury w kuchni, nikt by tego nie zauważył aż do momentu groźnego wybuchu! Dlatego zakłady gazownicze i rozlewnie LPG celowo dodają do gazu mikroskopijne ilości bardzo intensywnie pachnących związków siarki (tzw. nawaniaczy), które ludzki nos wyczuwa natychmiast przy najmniejszym wycieku.'
```

## Poćwicz w praktyce

```flashcards
title: Fiszki – cztery podstawowe alkany
cards:
  - { front: 'Metan', back: 'Wzór sumaryczny: $\text{CH}_4$ (1 atom C, 4 atomy H, 4 wiązania $\text{C}-\text{H}$). Główny składnik gazu ziemnego.' }
  - { front: 'Etan', back: 'Wzór sumaryczny: $\text{C}_2\text{H}_6$ (2 atomy C, 6 atomów H, 1 wiązanie $\text{C}-\text{C}$ i 6 wiązań $\text{C}-\text{H}$). Składnik gazu ziemnego i surowiec do produkcji tworzyw.' }
  - { front: 'Propan', back: 'Wzór sumaryczny: $\text{C}_3\text{H}_8$ (3 atomy C, 8 atomów H, 2 wiązania $\text{C}-\text{C}$ i 8 wiązań $\text{C}-\text{H}$). Ważny składnik paliwa LPG i gazu w butlach.' }
  - { front: 'Butan', back: 'Wzór sumaryczny: $\text{C}_4\text{H}_{10}$ (4 atomy C, 10 atomów H, 3 wiązania $\text{C}-\text{C}$ i 10 wiązań $\text{C}-\text{H}$). Paliwo w zapalniczkach i składnik LPG.' }
```

```match
title: Połącz nazwę alkanu ze wzorem i liczbą wiązań
pairs:
  - { left: 'Metan', right: '$\text{CH}_4$ – brak wiązań $\text{C}-\text{C}$, 4 wiązania $\text{C}-\text{H}$' }
  - { left: 'Etan', right: '$\text{C}_2\text{H}_6$ – 1 wiązanie $\text{C}-\text{C}$, 6 wiązań $\text{C}-\text{H}$' }
  - { left: 'Propan', right: '$\text{C}_3\text{H}_8$ – 2 wiązania $\text{C}-\text{C}$, 8 wiązań $\text{C}-\text{H}$' }
  - { left: 'Butan', right: '$\text{C}_4\text{H}_{10}$ – 3 wiązania $\text{C}-\text{C}$, 10 wiązań $\text{C}-\text{H}$' }
```

```reveal
title: Detektyw wiązań i model butanu
prompt: |
  1. Ktoś narysował wzór sumaryczny $\text{C}_3\text{H}_6$ i podpisał go jako „propan”. Sprawdź za pomocą wzoru ogólnego alkanów $\text{C}_n\text{H}_{2n+2}$, czy ten podpis jest poprawny.
  2. Ile czarnych kulek (atomów C), ile białych kulek (atomów H) oraz ile wszystkich łączników (wiązań) potrzeba do zbudowania modelu kulkowo-pręcikowego jednej cząsteczki **butanu** ($\text{C}_4\text{H}_{10}$)?
hint: 'W zadaniu 1 podstaw $n = 3$ do wzoru $2n + 2$. W zadaniu 2 policz osobno łączniki między atomami węgla ($\text{C}-\text{C}$) oraz łączniki między węglem a wodorem ($\text{C}-\text{H}$).'
parts:
  - label: '1. Czy $\text{C}_3\text{H}_6$ to propan?'
    idea: 'Propan ma $3$ atomy węgla, więc $n = 3$. Wzór ogólny mówi, ile atomów wodoru musi mieć alkan o takim łańcuchu: $2n + 2$.'
    steps:
      - eq: '2 \cdot 3 + 2 = 8'
        op: 'Porównujemy z podpisem $\text{C}_3\text{H}_6$'
        why: 'W alkanie między atomami węgla są tylko wiązania pojedyncze, a każde pozostałe wiązanie węgla zajmuje wodór – atomów H musi być dokładnie $8$. W $\text{C}_3\text{H}_6$ brakuje $2$ atomów wodoru, więc to nie jest alkan i podpis „propan” jest błędny.'
    final: '\text{propan: C}_3\text{H}_8'
  - label: '2. Model butanu $\text{C}_4\text{H}_{10}$'
    idea: 'Indeksy we wzorze sumarycznym mówią, ile jest atomów: $4$ czarne kulki (C) i $10$ białych (H). Łączniki liczymy osobno: między węglami i między węglem a wodorem.'
    steps:
      - text: 'Cztery atomy węgla w rzędzie łączą się ze sobą w miejscach o jedno mniej niż atomów – wiązania $\text{C}-\text{C}$:'
        eq: '4 - 1 = 3'
        op: 'Dokładamy wiązania $\text{C}-\text{H}$'
        why: 'Wodór jest jednowartościowy – każdy z $10$ atomów H trzyma się szkieletu jednym łącznikiem. Wiązań $\text{C}-\text{H}$ jest więc tyle, ile atomów wodoru: $10$.'
    final: '\text{kulki: } 4\ \text{C} + 10\ \text{H}, \quad \text{łączniki: } 3 + 10 = 13'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Które zdanie najdokładniej wyjaśnia, dlaczego alkany nazywamy węglowodorami nasyconymi?
    options:
      - text: 'Składają się wyłącznie z węgla i wodoru, a między atomami węgla występują tylko wiązania pojedyncze, więc przyłączają maksymalną liczbę atomów wodoru.'
        correct: true
      - text: 'Tworzą w wodzie roztwory nasycone w temperaturze pokojowej.'
        feedback: 'Alkany praktycznie nie rozpuszczają się w wodzie – słowo „nasycone” odnosi się do pojedynczych wiązań C–C i maksymalnej liczby atomów wodoru.'
      - text: 'Zawierają oprócz węgla i wodoru także atomy tlenu i siarki.'
        feedback: 'Węglowodory zbudowane są wyłącznie z atomów węgla i wodoru.'
      - text: 'Wszystkie alkany są ciałami stałymi o bardzo dużej gęstości.'
        feedback: 'Cztery pierwsze alkany (metan, etan, propan, butan) w temperaturze pokojowej są gazami.'
  - question: Jaką wartościowość ma atom węgla i atom wodoru w cząsteczkach alkanów?
    options:
      - text: 'węgiel jest czterowartościowy (4 wiązania), a wodór jednowartościowy (1 wiązanie)'
        correct: true
      - text: 'węgiel jest dwuwartościowy (2 wiązania), a wodór czterowartościowy (4 wiązania)'
        feedback: 'Jest odwrotnie – od symbolu C w alkanach zawsze odchodzą 4 kreski, a od symbolu H zawsze 1 kreska.'
      - text: 'oba pierwiastki są jednowartościowe'
        feedback: 'Gdyby węgiel był jednowartościowy, nie mógłby tworzyć łańcuchów węglowych.'
  - question: Która para zawiera poprawnie dopasowaną nazwę alkanu i jego wzór sumaryczny?
    options:
      - text: 'propan – $\text{C}_3\text{H}_8$'
        correct: true
      - text: 'etan – $\text{C}_2\text{H}_4$'
        feedback: 'Ze wzoru $\text{C}_n\text{H}_{2n+2}$ dla $n = 2$ wychodzi $2 \cdot 2 + 2 = 6$, czyli etan ma wzór $\text{C}_2\text{H}_6$.'
      - text: 'butan – $\text{C}_4\text{H}_8$'
        feedback: 'Dla $n = 4$ liczba atomów wodoru to $2 \cdot 4 + 2 = 10$, więc butan to $\text{C}_4\text{H}_{10}$.'
      - text: 'metan – $\text{CH}_3$'
        feedback: 'Węgiel tworzy 4 wiązania, więc w metanie są 4 atomy wodoru ($\text{CH}_4$).'
  - question: Ile wiązań pojedynczych C–C znajduje się w prostołańcuchowej cząsteczce propanu ($\text{C}_3\text{H}_8$)?
    options:
      - text: '2'
        correct: true
      - text: '3'
        feedback: 'Trzy atomy węgla ustawione w rzędzie (`C - C - C`) łączą się za pomocą dwóch, a nie trzech wiązań.'
      - text: '8'
        feedback: '8 to liczba wiązań $\text{C}-\text{H}$ w propanie, nie wiązań $\text{C}-\text{C}$.'
      - text: '10'
        feedback: '10 to łączna liczba wszystkich wiązań (2 wiązania $\text{C}-\text{C}$ oraz 8 wiązań $\text{C}-\text{H}$).'
  - question: Które z poniższych codziennych zastosowań odpowiada gazowi w przezroczystej zapalniczce oraz mieszaninie LPG?
    options:
      - text: 'butan (w zapalniczkach) oraz mieszanina propanu i butanu (w LPG)'
        correct: true
      - text: 'wyłącznie czysty etan pod zwykłym ciśnieniem'
        feedback: 'Etan nie jest paliwem w zapalniczkach ani głównym składnikiem LPG.'
      - text: 'mieszanina tlenku węgla(IV) i azotu'
        feedback: '$\text{CO}_2$ i $\text{N}_2$ w ogóle się nie palą.'
```

## Podsumowanie

- **Węglowodory** to związki zbudowane wyłącznie z atomów węgla ($\text{C}$) i wodoru ($\text{H}$). W **alkanach** (węglowodorach nasyconych) między atomami węgla występują wyłącznie wiązania pojedyncze ($\text{C}-\text{C}$).
- W cząsteczkach alkanów węgiel jest zawsze **czterowartościowy** (4 wiązania), a wodór **jednowartościowy** (1 wiązanie).
- Wszystkie alkany spełniają wzór ogólny **$\text{C}_n\text{H}_{2n+2}$**, a każda kolejna cząsteczka różni się od poprzedniej o grupę $-\text{CH}_2-$.
- Cztery pierwsze alkany o łańcuchach prostych to gazowe w warunkach normalnych: **metan** ($\text{CH}_4$), **etan** ($\text{C}_2\text{H}_6$), **propan** ($\text{C}_3\text{H}_8$) i **butan** ($\text{C}_4\text{H}_{10}$).
- Na kartce rysujemy wzory płasko, ale w przestrzeni trójwymiarowej (co świetnie pokazują **modele kulkowo-pręcikowe**) wiązania wokół atomu węgla tworzą czworościan (kąt ok. $109{,}5^\circ$).
