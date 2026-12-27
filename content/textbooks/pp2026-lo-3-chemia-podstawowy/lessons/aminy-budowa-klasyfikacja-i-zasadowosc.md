---
title: "Aminy: budowa, klasyfikacja i przyczyna ich zasadowości"
requirements: ["XVIII.1", "XVIII.2", "XVIII.3", "XVIII.4", "XVIII.5", "XVIII.6"]
minutes: 45
status: recenzja
goals:
  - 'sklasyfikujesz aminy według rzędowości oraz rodzaju podstawnika węglowodorowego,'
  - 'porównasz budowę amoniaku, metyloaminy i fenyloaminy (aniliny) oraz zapiszesz wzory elektronowe amoniaku i metyloaminy,'
  - 'wyjaśnisz przyczynę zasadowych właściwości amin i zapiszesz równania reakcji metyloaminy z wodą i HCl oraz aniliny z HCl.'
keywords: [aminy, rzędowość amin, amoniak, metyloamina, fenyloamina, anilina, wolna para elektronowa, zasadowość amin]
---

## Dlaczego sok z cytryny błyskawicznie usuwa zapach ryby?

Związki zwane **aminami** spotykasz w codziennym życiu częściej, niż myślisz – od ostrego zapachu świeżej ryby na desce do krojenia po barwniki, leki i substancje przekazujące sygnały w ludzkim mózgu. Przetarcie rąk sokiem z cytryny błyskawicznie usuwa rybi zapach, ponieważ zasadowe aminy reagują z kwasem cytrynowym i zamieniają się w nielotne, bezwonne sole.

Dzięki tej lekcji zrozumiesz, dlaczego związki azotu wykazują odczyn zasadowy mimo braku grupy $-\text{OH}$ oraz jak ich budowa wpływa na moc zasadową. Ta wiedza stanowi bezpośredni fundament kolejnej lekcji o aminokwasach, z których zbudowane są wszystkie białka w Twoim organizmie.

```recap
title: Zanim zaczniesz – dwie podstawy z poprzednich klas
tabs:
  - label: Wolna para elektronowa i wzory elektronowe
    text: |
      Atom azotu ma $5$ elektronów walencyjnych. Tworzy trzy wiązania kowalencyjne, a dwa pozostałe elektrony tworzą **wolną parę elektronową**, gotową do przyłączenia kationu $\text{H}^+$.
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
  - label: Czym jest grupa funkcyjna (np. –NH₂)?
    text: |
      Grupa funkcyjna to mały, aktywny fragment złożony z kilku atomów przyłączony do szkieletu węglowego, **nie osobna cząsteczka**. Grupa aminowa ($-\text{NH}_2$) nadaje związkom organicznym charakter zasadowy i zdolność tworzenia wiązań wodorowych z wodą.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
```

## Budowa i klasyfikacja amin

**Aminy** to organiczne pochodne **amoniaku ($\text{NH}_3$)**, w których jeden, dwa lub wszystkie trzy atomy wodoru zastąpiono fragmentami węglowodorowymi. W najprostszych aminach przy łańcuchu węglowym znajduje się **grupa aminowa ($-\text{NH}_2$)** – to nie osobna cząsteczka amoniaku, lecz aktywna grupa funkcyjna połączona trwale ze szkieletem węglowym.

Aminy klasyfikujemy na dwa sposoby. Pierwszy podział dotyczy **rzędowości aminy**, czyli liczby atomów węgla połączonych **bezpośrednio z atomem azotu** (nie liczymy dalszych rozgałęzień w łańcuchu):
- **aminy pierwszorzędowe ($\text{R}-\text{NH}_2$):** z atomem azotu łączy się $1$ atom węgla (na przykład metyloamina $\text{CH}_3\text{NH}_2$);
- **aminy drugorzędowe ($\text{R}_2\text{NH}$):** z atomem azotu łączą się $2$ atomy węgla (na przykład dimetyloamina $(\text{CH}_3)_2\text{NH}$);
- **aminy trzeciorzędowe ($\text{R}_3\text{N}$):** z atomem azotu łączą się $3$ atomy węgla (na przykład trimetyloamina $(\text{CH}_3)_3\text{N}$).

Drugi podział zależy od kształtu fragmentu węglowodorowego. Gdy azot łączy się wyłącznie z otwartymi łańcuchami węglowymi (grupami alkilowymi), mówimy o **aminach alifatycznych** (na przykład metyloamina). Gdy przynajmniej jeden fragment przy azocie stanowi pierścień benzenowy, związek należy do **amin aromatycznych** (na przykład fenyloamina, czyli anilina).

```callout
kind: uwaga
title: Nie myl rzędowości aminy z rzędowością alkoholu!
text: 'W alkoholach rzędowość określa atom węgla połączony z grupą $-\text{OH}$. W aminach liczymy wyłącznie liczbę atomów węgla związanych **bezpośrednio z atomem azotu**. Dlatego *tert*-butyloamina $(\text{CH}_3)_3\text{C}-\text{NH}_2$ jest aminą **pierwszorzędową**, mimo że zawiera rozgałęziony łańcuch!'
```

Sprawdź na modelach przestrzennych, jak bezbłędnie określać rzędowość amin.

```scene
model: chemia/rzedowosc-amin
title: 'Policz wiązania N–C: rzędowość amin'
caption: 'Przeciągnij model, aby go obrócić. Policz atomy węgla połączone bezpośrednio z niebieskim atomem azotu, a potem włącz podświetlenie.'
height: 444
controls:
  - id: zwiazek
    label: Cząsteczka
    type: choice
    value: 1
    options:
      - { value: 0, label: 'NH₃' }
      - { value: 1, label: 'CH₃NH₂' }
      - { value: 2, label: '(CH₃)₂NH' }
      - { value: 3, label: '(CH₃)₃N' }
      - { value: 4, label: '(CH₃)₃C–NH₂' }
  - { id: sasiedzi, label: 'Pokaż wiązania N–C', type: toggle, value: false }
steps:
  - title: Punkt wyjścia – amoniak
    text: 'W cząsteczce amoniaku ($\text{NH}_3$) atom azotu łączy się z trzema atomami wodoru. Nie ma tu żadnego wiązania $\text{N}-\text{C}$.'
    state: { zwiazek: 0, sasiedzi: false }
  - title: Amina I-rzędowa – metyloamina
    text: 'Zastąpienie jednego atomu wodoru grupą metylową daje metyloaminę ($\text{CH}_3\text{NH}_2$). Atom azotu tworzy dokładnie jedno wiązanie z węglem.'
    state: { zwiazek: 1, sasiedzi: true }
  - title: Amina II-rzędowa – dimetyloamina
    text: 'W dimetyloaminie dwa atomy węgla łączą się bezpośrednio z azotem. Przy atomie azotu zostaje jeszcze jeden atom wodoru.'
    state: { zwiazek: 2, sasiedzi: true }
  - title: Amina III-rzędowa – trimetyloamina
    text: 'W trimetyloaminie wszystkie trzy wiązania azotu prowadzą do atomów węgla. To właśnie ten związek odpowiada za intensywny zapach nieświeżych ryb.'
    state: { zwiazek: 3, sasiedzi: true }
  - title: Pułapka z rozgałęzionym łańcuchem
    text: 'W *tert*-butyloaminie są aż cztery atomy węgla, ale bezpośrednio z azotem łączy się tylko jeden. To wciąż amina pierwszorzędowa!'
    state: { zwiazek: 4, sasiedzi: true }
```

## Porównanie amoniaku, metyloaminy i fenyloaminy (aniliny)

Spójrz na wzory elektronowe (kropkowo-kreskowe) amoniaku i metyloaminy. W obu cząsteczkach atom azotu ma pełny oktet elektronowy: trzy wspólne pary elektronowe tworzą wiązania kowalencyjne, a czwarta to **wolna para elektronowa** (oznaczona dwiema kropkami `:` nad symbolem `N`).

```text
      Amoniak (NH3)                      Metyloamina (CH3NH2)
                                                 H
          ..                                     |  ..
      H - N - H                              H - C - N - H
          |                                      |   |
          H                                      H   H
     (wolna para przy N)                 (wolna para przy N)
```

W obu cząsteczkach atom azotu tworzy w przestrzeni kształt niskiej piramidy (piramidy trygonalnej), ponieważ wolna para elektronowa odpycha wiązania od siebie. Zastąpienie jednego atomu wodoru grupą $-\text{CH}_3$ nie odbiera azotowi wolnej pary elektronowej.

Porównajmy teraz **metyloaminę ($\text{CH}_3\text{NH}_2$)** z najprostszą aminą aromatyczną – **fenyloaminą**, zwaną powszechnie **aniliną ($\text{C}_6\text{H}_5\text{NH}_2$)**.

| Cecha | Metyloamina ($\text{CH}_3\text{NH}_2$) | Fenyloamina / anilina ($\text{C}_6\text{H}_5\text{NH}_2$) |
| :--- | :--- | :--- |
| **Podobieństwa** | amina I-rzędowa, grupa $-\text{NH}_2$, wolna para elektronowa przy atomie azotu | amina I-rzędowa, grupa $-\text{NH}_2$, wolna para elektronowa przy atomie azotu |
| **Rodzaj podstawnika** | alifatyczny (grupa metylowa $-\text{CH}_3$) | aromatyczny (pierścień benzenowy $-\text{C}_6\text{H}_5$) |
| **Stan skupienia ($20^\circ\text{C}$)** | bezbarwny gaz o ostrym zapachu amoniaku i ryb | bezbarwna, oleista ciecz (ciemnieje na powietrzu), toksyczna |
| **Rozpuszczalność w wodzie** | bardzo dobrze rozpuszczalna w wodzie | bardzo słabo rozpuszczalna w wodzie |
| **Odczyn w wodzie** | wyraźnie zasadowy (barwi fenoloftaleinę na malinowo) | praktycznie obojętny wobec wskaźników (bardzo słaba zasada) |

## Skąd biorą się właściwości zasadowe amoniaku i amin?

Wszystkie aminy oraz amoniak zawdzięczają swój charakter zasadowy **wolnej parze elektronowej** na atomie azotu. Dzięki niej cząsteczka przyłącza kation wodorowy $\text{H}^+$ z wody lub kwasu. Powstaje wtedy **wiązanie koordynacyjne**, czyli wiązanie kowalencyjne, w którym oba wspólne elektrony pochodzą wyłącznie od atomu azotu.

Dlaczego jednak metyloamina jest mocniejszą zasadą niż amoniak, a anilina jest od amoniaku kilkadziesiąt tysięcy razy słabsza? Wszystko zależy od tego, jak łatwo wolna para elektronowa przy azocie może związać proton $\text{H}^+$:

- w **metyloaminie** grupa $-\text{CH}_3$ przesuwa gęstość elektronową w stronę atomu azotu, więc wolna para elektronowa jest łatwiej dostępna i chętniej wiąże proton $\text{H}^+$;
- w **anilinie** wolna para elektronowa azotu wchodzi w oddziaływanie (sprzężenie) z układem elektronów pierścienia benzenowego. Zostaje częściowo „wciągnięta” w pierścień, dlatego atom azotu bardzo słabo przyciąga protony $\text{H}^+$ z wody.

```scene
model: chemia/zasadowosc-amin
title: 'Wolna para elektronowa a moc zasadowa amin'
caption: 'Wybieraj kolejne zasady i włączaj przyłączenie protonu H⁺. Skala na dole porównuje moc zasadową w wodzie (zdolność wiązania protonów H⁺): im dalej w prawo, tym mocniejsza zasada.'
height: 478
controls:
  - id: zasada
    label: Zasada
    type: choice
    value: 1
    options:
      - { value: 0, label: 'NH₃' }
      - { value: 1, label: 'CH₃NH₂' }
      - { value: 2, label: '(CH₃)₂NH' }
      - { value: 3, label: 'C₆H₅NH₂' }
  - { id: proton, label: 'Przyłącz proton H⁺', type: toggle, value: false }
steps:
  - title: Amoniak – punkt odniesienia
    text: 'Nad atomem azotu widać zieloną wolną parę elektronową. Po włączeniu protonu powstaje kation amonowy $\text{NH}_4^+$.'
    state: { zasada: 0, proton: false }
  - title: Metyloamina – mocniejsza zasada niż amoniak
    text: 'Grupa $-\text{CH}_3$ zwiększa gęstość elektronową przy atomie azotu. Punkt na skali przesuwa się wyraźnie w prawo – metyloamina chętniej wiąże proton $\text{H}^+$.'
    state: { zasada: 1, proton: true }
  - title: Anilina – wolna para sprzężona z pierścieniem
    text: 'W fenyloaminie gęstość elektronowa wolnej pary rozpływa się częściowo po pierścieniu benzenowym. Zdolność wiązania protonów w wodzie jest około sto tysięcy razy mniejsza niż dla amoniaku.'
    state: { zasada: 3, proton: false }
  - title: Anilina reaguje dopiero z mocnym kwasem
    text: 'Woda nie wystarcza, aby sprotonować znaczącą część cząsteczek aniliny. Dopiero mocny kwas (na przykład $\text{HCl}$) zmusza anilinę do przyłączenia protonu $\text{H}^+$ i utworzenia soli.'
    state: { zasada: 3, proton: true }
```

## Równania reakcji amin z wodą i kwasem solnym

Prześledź krok po kroku, jak zapisujemy reakcje amoniaku, metyloaminy i aniliny. Zwróć uwagę, że w każdym równaniu proton $\text{H}^+$ dołącza się do atomu azotu, a cała grupa zyskuje ładunek dodatni $+1$.

```derivation
title: Reakcje zasadowe amoniaku, metyloaminy i fenyloaminy
intro: 'Porównaj zachowanie metyloaminy w wodzie i w kwasie solnym z zachowaniem aniliny w kwasie solnym.'
parts:
  - label: '1. Amoniak z wodą (przypomnienie)'
    task: '\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{?}'
    idea: 'Amoniak odbiera proton $\text{H}^+$ cząsteczce wody, dzięki czemu w roztworze pojawiają się aniony wodorotlenkowe $\text{OH}^-$.'
    steps:
      - eq: '\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-'
        op: 'Powstaje kation amonowy i anion wodorotlenkowy'
        why: 'Nadmiar anionów $\text{OH}^-$ nadaje wodnemu roztworowi amoniaku odczyn zasadowy.'
    final: '\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-'
  - label: '2. Metyloamina z wodą'
    task: '\text{CH}_3\text{NH}_2 + \text{H}_2\text{O} \rightleftharpoons \text{?}'
    idea: 'Metyloamina reaguje z wodą analogicznie do amoniaku – przyłącza proton $\text{H}^+$ do wolnej pary na azocie.'
    steps:
      - eq: '\text{CH}_3\text{NH}_2 + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{NH}_3^+ + \text{OH}^-'
        op: 'Powstaje kation metyloamoniowy i anion wodorotlenkowy'
        why: 'Reakcja jest odwracalna (strzałki w obie strony). Obecność jonów $\text{OH}^-$ sprawia, że wodny roztwór metyloaminy barwi fenoloftaleinę na malinowo.'
    final: '\text{CH}_3\text{NH}_2 + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{NH}_3^+ + \text{OH}^-'
  - label: '3. Metyloamina z kwasem solnym'
    task: '\text{CH}_3\text{NH}_2 + \text{HCl} \longrightarrow \text{?}'
    idea: 'Zasadowa metyloamina reaguje z mocnym kwasem solnym i tworzy jonową sól – chlorek metyloamoniowy.'
    steps:
      - eq: '\text{CH}_3\text{NH}_2 + \text{HCl} \longrightarrow \text{CH}_3\text{NH}_3^+\text{Cl}^-'
        op: 'Powstaje chlorek metyloamoniowy (sól dobrze rozpuszczalna w wodzie)'
        why: 'Proton $\text{H}^+$ z $\text{HCl}$ przechodzi na atom azotu, tworząc kation $\text{CH}_3\text{NH}_3^+$, któremu towarzyszy anion chlorkowy $\text{Cl}^-$. Zapis bywa też skracany jako $\text{CH}_3\text{NH}_3\text{Cl}$.'
    final: '\text{CH}_3\text{NH}_2 + \text{HCl} \longrightarrow \text{CH}_3\text{NH}_3^+\text{Cl}^-'
  - label: '4. Fenyloamina (anilina) z kwasem solnym'
    task: '\text{C}_6\text{H}_5\text{NH}_2 + \text{HCl} \longrightarrow \text{?}'
    idea: 'Anilina nie zmienia barwy wskaźników w wodzie, ale reaguje z mocnym kwasem solnym, tworząc rozpuszczalną sól.'
    steps:
      - eq: '\text{C}_6\text{H}_5\text{NH}_2 + \text{HCl} \longrightarrow \text{C}_6\text{H}_5\text{NH}_3^+\text{Cl}^-'
        op: 'Powstaje chlorek fenyloamoniowy (chlorowodorek aniliny)'
        why: 'Krople oleistej aniliny, które nie rozpuszczają się w czystej wodzie, po dolaniu kwasu solnego całkowicie znikają i tworzą klarowny roztwór jonowej soli.'
    final: '\text{C}_6\text{H}_5\text{NH}_2 + \text{HCl} \longrightarrow \text{C}_6\text{H}_5\text{NH}_3^+\text{Cl}^-'
```

```scene
model: chemia/proton-aminy
title: Czy przyłączenie protonu zwiększa liczbę grup węglowych?
experiment: Wybierz jon i zmieniaj liczbę grup CH₃. Czy po samym policzeniu wiązań przy N da się ustalić rzędowość wyjściowej aminy?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Etap
    type: choice
    value: 0
    options:
      - value: 0
        label: Amina
      - value: 1
        label: Proton
      - value: 2
        label: Jon
  - id: grupy
    label: Grupy CH₃
    type: slider
    value: 1
    min: 1
    max: 3
    step: 1
steps:
  - state:
      wartosc: 0
    title: Policz tylko grupy CH₃
    text: Zacznij od metyloaminy. Do azotu dołączona jest jedna grupa metylowa. Zamień kolejno oba niebieskie wodory na CH₃. Co zmienia się w nazwie rzędowości?
  - state:
      wartosc: 1
    title: Śledź żółtą parę
    text: Dwie kropki oznaczają wolną parę elektronową azotu. Dzięki niej amina może związać proton. Przewidź, ile grup węglowych będzie przy azocie po przyłączeniu H⁺.
  - state:
      wartosc: 2
    title: Jeszcze jedno wiązanie
    text: Powstało wiązanie N–H, a azot ma dodatni ładunek formalny. Sprawdź liczbę zielonych grup w tym jonie i w wyjściowej aminie.
```

## Przećwicz aminy i ich reakcje

```reveal
title: 'Zadanie 1: Określ rzędowość i typ aminy'
prompt: 'Dane są trzy związki: (a) $\text{CH}_3\text{CH}_2\text{NH}_2$, (b) $\text{CH}_3-\text{NH}-\text{CH}_2\text{CH}_3$, (c) $\text{C}_6\text{H}_5-\text{NH}_2$. Dla każdego związku podaj rzędowość oraz określ, czy jest to amina alifatyczna, czy aromatyczna.'
hint: 'Policz wyłącznie atomy węgla połączone bezpośrednio z atomem azotu. Obecność pierścienia $\text{C}_6\text{H}_5-$ wskazuje na aminę aromatyczną.'
answer: |
  **(a)** $\text{CH}_3\text{CH}_2\text{NH}_2$ (etyloamina): amina **I-rzędowa**, **alifatyczna** ($1$ atom węgla przy azocie).

  **(b)** $\text{CH}_3-\text{NH}-\text{CH}_2\text{CH}_3$ (etylometyloamina): amina **II-rzędowa**, **alifatyczna** ($2$ atomy węgla przy azocie).

  **(c)** $\text{C}_6\text{H}_5-\text{NH}_2$ (fenyloamina / anilina): amina **I-rzędowa**, **aromatyczna** ($1$ atom węgla pierścienia benzenowego przy azocie).
```

```reveal
title: 'Zadanie 2: Doświadczenie z aniliną i wodą'
prompt: 'Do probówki z wodą wkroplono kilka kropel bezbarwnej aniliny i dodano kroplę fenoloftaleiny. Zaobserwowano zmętnienie (kropelki na dnie) i brak zmiany barwy wskaźnika. Następnie dolano roztworu kwasu solnego i wstrząśnięto. Co zaobserwujesz w drugim kroku i jakie równanie to wyjaśnia?'
hint: 'Pomyśl o rozpuszczalności soli jonowych w wodzie oraz o reakcji aniliny z mocnym kwasem solnym.'
parts:
  - label: 'Obserwacja i równanie reakcji'
    task: '\text{C}_6\text{H}_5\text{NH}_2 + \text{HCl} \longrightarrow \text{?}'
    steps:
      - eq: '\text{C}_6\text{H}_5\text{NH}_2 + \text{HCl} \longrightarrow \text{C}_6\text{H}_5\text{NH}_3^+\text{Cl}^-'
        op: 'Zmętnienie znika i powstaje klarowny, bezbarwny roztwór chlorku fenyloamoniowego'
        why: 'Słabo rozpuszczalna w wodzie anilina zamienia się w związek o budowie jonowej, który świetnie rozpuszcza się w wodzie.'
    final: '\text{C}_6\text{H}_5\text{NH}_2 + \text{HCl} \longrightarrow \text{C}_6\text{H}_5\text{NH}_3^+\text{Cl}^-'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Co bezpośrednio odpowiada za zasadowy charakter amoniaku i amin?'
    options:
      - text: 'Wolna para elektronowa przy atomie azotu, zdolna do przyłączenia kationu H⁺.'
        correct: true
      - text: 'Obecność grupy hydroksylowej –OH w cząsteczce aminy.'
        feedback: 'Aminy nie zawierają grupy $-\text{OH}$; w wodzie wytwarzają jony $\text{OH}^-$ dopiero po odebraniu protonu $\text{H}^+$ cząsteczce wody.'
      - text: 'Obecność wiązań podwójnych między atomami węgla.'
        feedback: 'Zasadowość wykazują również nasycone aminy alifatyczne, takie jak metyloamina, oraz nieorganiczny amoniak.'
  - question: 'Dlaczego anilina (C₆H₅NH₂) jest znacznie słabszą zasadą niż metyloamina (CH₃NH₂)?'
    options:
      - text: 'Ponieważ w anilinie wolna para elektronowa azotu ulega sprzężeniu z pierścieniem benzenowym i trudniej przyłącza proton H⁺.'
        correct: true
      - text: 'Ponieważ anilina nie ma atomu azotu z wolną parą elektronową.'
        feedback: 'Atom azotu w anilinie posiada wolną parę elektronową, ale jej gęstość elektronowa jest częściowo rozłożona w pierścieniu aromatycznym.'
      - text: 'Ponieważ anilina jest aminą trzeciorzędową.'
        feedback: 'Anilina ma grupę $-\text{NH}_2$ połączoną z jednym atomem węgla pierścienia, więc jest aminą pierwszorzędową.'
  - question: 'Jaką rzędowość ma amina o wzorze (CH₃)₃C–NH₂?'
    options:
      - text: 'pierwszorzędowa'
        correct: true
      - text: 'trzeciorzędowa'
        feedback: 'O rzędowości aminy decyduje liczba atomów węgla połączonych bezpośrednio z atomem azotu – tutaj z azotem łączy się tylko jeden atom węgla.'
      - text: 'drugorzędowa'
        feedback: 'Amina drugorzędowa ma dwa wiązania $\text{N}-\text{C}$ i tylko jeden atom wodoru przy azocie.'
  - question: 'Wskaż wszystkie poprawne równania reakcji amin.'
    multiple: true
    options:
      - { text: '$\text{CH}_3\text{NH}_2 + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{NH}_3^+ + \text{OH}^-$', correct: true }
      - { text: '$\text{CH}_3\text{NH}_2 + \text{HCl} \longrightarrow \text{CH}_3\text{NH}_3^+\text{Cl}^-$', correct: true }
      - { text: '$\text{C}_6\text{H}_5\text{NH}_2 + \text{HCl} \longrightarrow \text{C}_6\text{H}_5\text{NH}_3^+\text{Cl}^-$', correct: true }
      - { text: '$\text{CH}_3\text{NH}_2 + \text{HCl} \longrightarrow \text{CH}_3\text{Cl} + \text{NH}_3$' }
    explanation: 'Aminy reagują z kwasem solnym przez przyłączenie protonu $\text{H}^+$ do azotu i utworzenie odpowiedniej soli amoniowej.'
```

## Podsumowanie

- **Aminy** to pochodne amoniaku ($\text{NH}_3$), w których atomy wodoru zastąpiono grupami węglowodorowymi. Dzielimy je na **I-, II- i III-rzędowe** (według liczby atomów węgla połączonych bezpośrednio z azotem) oraz na **alifatyczne** i **aromatyczne**.
- W cząsteczkach amoniaku, metyloaminy i aniliny atom azotu dysponuje **wolną parą elektronową**, która wiąże proton $\text{H}^+$ i odpowiada za ich **zasadowość**.
- **Metyloamina** ($\text{CH}_3\text{NH}_2$) jest mocniejszą zasadą niż amoniak, dobrze rozpuszcza się w wodzie, reaguje z wodą ($\text{CH}_3\text{NH}_3^+ + \text{OH}^-$) i z $\text{HCl}$ ($\text{CH}_3\text{NH}_3^+\text{Cl}^-$).
- **Fenyloamina (anilina, $\text{C}_6\text{H}_5\text{NH}_2$)** ma grupę $-\text{NH}_2$ przy pierścieniu benzenowym, przez co jest bardzo słabą zasadą (nie barwi wskaźników w wodzie), ale reaguje z mocnym kwasem solnym, tworząc rozpuszczalny chlorek fenyloamoniowy ($\text{C}_6\text{H}_5\text{NH}_3^+\text{Cl}^-$).
