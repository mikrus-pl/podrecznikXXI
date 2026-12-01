---
title: "Sole w wodzie: dysocjacja elektrolityczna soli"
requirements: ["VII.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego wodny roztwór soli przewodzi prąd elektryczny,'
  - 'zapiszesz równania dysocjacji elektrolitycznej soli rozpuszczalnych w wodzie,'
  - 'odczytasz ze wzoru soli, ile kationów i ile anionów powstaje z jednej jej porcji,'
  - 'sprawdzisz w tabeli rozpuszczalności, czy sól w ogóle dysocjuje.'
keywords: [dysocjacja elektrolityczna, sól, kation metalu, anion reszty kwasowej, elektrolit, równanie dysocjacji, tabela rozpuszczalności, bilans ładunków]
---

## Żarówka w trzech zlewkach

Do trzech zlewek wlano wodę destylowaną. W pierwszej nie rozpuszczono nic, w drugiej – łyżeczkę cukru, w trzeciej – łyżeczkę soli kuchennej. W każdej zanurzono dwie elektrody połączone z baterią i żarówką.

Żarówka zaświeciła tylko w trzeciej zlewce. Roztwór soli przewodzi prąd, a roztwór cukru – nie. Z [lekcji o dysocjacji kwasów i zasad](/lekcja/pp2025-sp-8-chemia/dysocjacja-kwasow-i-zasad) wiesz, że prąd w roztworze niosą jony. Skąd biorą się jony w wodzie z solą?

## Co woda robi z kryształem soli

Z [lekcji o budowie soli](/lekcja/pp2025-sp-8-chemia/sole-budowa-wzory-nazwy) wiesz, że kryształ soli to kationy metalu i aniony reszty kwasowej ułożone na przemian. Zobacz, co się z nimi dzieje w wodzie.

```scene
model: chemia/hydratacja-jonow
title: Jak woda rozbiera kryształ soli
caption: 'Model płaski i umowny: prawdziwy kryształ jest trójwymiarowy, a cząsteczek wody jest nieporównanie więcej. Mniejsze kółka ze znakiem + to kationy, większe ze znakiem − to aniony.'
height: 470
controls:
  - id: sol
    label: Sól
    type: choice
    value: NaCl
    options: [{ value: NaCl, label: NaCl }, { value: CuSO4, label: CuSO₄ }]
  - { id: obwod, label: Elektrody i żarówka, type: toggle, value: false }
steps:
  - title: Kryształ wpada do wody
    text: 'Wycinek kryształu chlorku sodu: kationy $\text{Na}^+$ i aniony $\text{Cl}^-$ na przemian. Wokół krążą cząsteczki wody. Naciśnij **Wrzuć sól** albo idź dalej krok po kroku.'
    state: { sol: NaCl, obwod: false, start: 0 }
  - title: Woda ustawia się przy jonach
    text: 'Cząsteczka wody ma dwa końce: przy tlenie lekko ujemny, przy wodorach lekko dodatni. Do kationów woda zwraca się **tlenem**, do anionów – **wodorami**.'
    state: { sol: NaCl, obwod: false, start: 0.26 }
  - title: Jon odrywa się od kryształu
    text: 'Kilka cząsteczek wody naraz przyciąga jon mocniej niż sąsiedzi w krysztale. Jon odrywa się i odpływa, otoczony wodą.'
    state: { sol: NaCl, obwod: false, start: 0.4 }
  - title: Kryształu już nie ma
    text: 'Wszystkie jony poruszają się osobno. Zaszła **dysocjacja elektrolityczna**: $\text{NaCl} \xrightarrow{\text{H}_2\text{O}} \text{Na}^+ + \text{Cl}^-$.'
    state: { sol: NaCl, obwod: false, start: 1 }
  - title: Kryształ nie przewodzi prądu
    text: 'Zanurzamy elektrody. Dopóki jony są uwięzione w krysztale, nie mogą się przemieszczać – żarówka nie świeci.'
    state: { sol: NaCl, obwod: true, start: 0 }
  - title: Roztwór przewodzi prąd
    text: 'Swobodne jony wędrują: kationy do elektrody ujemnej, aniony do dodatniej. Żarówka świeci – roztwór soli jest **elektrolitem**.'
    state: { sol: NaCl, obwod: true, start: 1 }
  - title: 'Twoja kolej: siarczan(VI) miedzi(II)'
    text: 'Wrzuć do wody kryształ $\text{CuSO}_4$. Zauważ, że anion $\text{SO}_4^{2-}$ odrywa się w całości – atomy siarki i tlenu się nie rozdzielają.'
    state: { sol: CuSO4, obwod: false, start: 0 }
parts:
  - id: krysztal
    name: Kryształ soli
    text: 'Kationy i aniony ułożone na przemian, przyciągające się nawzajem. W krysztale jony tylko drgają w miejscu.'
  - id: kation
    name: Kation metalu
    text: 'Jon dodatni, np. $\text{Na}^+$ albo $\text{Cu}^{2+}$. Woda zwraca się do niego atomem tlenu.'
  - id: anion
    name: Anion reszty kwasowej
    text: 'Jon ujemny, np. $\text{Cl}^-$ albo $\text{SO}_4^{2-}$. Woda zwraca się do niego atomami wodoru.'
  - id: otoczka
    name: Otoczka z cząsteczek wody
    text: 'Cząsteczki wody wokół jonu. Oddzielają jony od siebie, więc nie łączą się one z powrotem w kryształ.'
  - id: rownanie
    name: Równanie dysocjacji
    text: 'Nad strzałką wzór wody. Suma ładunków jonów po prawej stronie wynosi zero – tak jak ładunek kryształu.'
  - id: obwod
    name: Elektrody, bateria i żarówka
    text: 'Żarówka świeci tylko wtedy, gdy między elektrodami mogą się poruszać jony.'
```

```callout
kind: definicja
title: Dysocjacja elektrolityczna soli
text: '**Dysocjacja elektrolityczna soli** to rozpad soli na **kationy metalu** i **aniony reszty kwasowej** pod wpływem wody. Dotyczy tylko soli, które rozpuszczają się w wodzie. Roztwór takiej soli przewodzi prąd – sól jest **elektrolitem**.'
```

Cukier też rozpuszcza się w wodzie, ale jego cząsteczki nie rozpadają się na jony. Dlatego roztwór cukru nie przewodzi prądu – cukier jest **nieelektrolitem**.

## Ile jonów daje jedna porcja soli?

W chlorku sodu na jeden kation przypada jeden anion. Ale w siarczanie(VI) glinu $\text{Al}_2(\text{SO}_4)_3$ są dwa kationy glinu i trzy aniony siarczanowe(VI). Liczby jonów odczytasz wprost ze wzoru – to indeksy.

```scene
model: chemia/dysocjacja-soli
title: Od wzoru soli do jonów w wodzie
caption: 'Jedna porcja soli – tyle jonów, ile mówi wzór. Wybierz sól i włącz „Wrzuć do wody”. Przerywane kółka wokół jonów to umowny znak otoczki z cząsteczek wody; wielkości jonów są umowne.'
height: 470
params: { sol: nacl, rozpad: false }
controls:
  - id: sol
    label: Sól
    type: choice
    options: [{ value: nacl, label: NaCl }, { value: kno3, label: KNO₃ }, { value: cacl2, label: CaCl₂ }, { value: na2so4, label: Na₂SO₄ }, { value: k3po4, label: K₃PO₄ }, { value: alno33, label: 'Al(NO₃)₃' }, { value: al2so43, label: 'Al₂(SO₄)₃' }, { value: cuso4, label: CuSO₄ }, { value: ch3coona, label: CH₃COONa }, { value: caco3, label: CaCO₃ }]
  - { id: rozpad, label: Wrzuć do wody, type: toggle, value: false }
steps:
  - title: Jeden kation, jeden anion
    text: 'Chlorek sodu: jeden kation $\text{Na}^+$ i jeden anion $\text{Cl}^-$. W wodzie rozchodzą się osobno. We wzorze nie ma indeksów, więc przed jonami nie ma liczb.'
    state: { sol: nacl, rozpad: true, zagadka: false }
    focus: rownanie
  - title: Indeks przy reszcie
    text: 'Chlorek wapnia $\text{CaCl}_2$: indeks $2$ przy chlorze mówi, że są dwa aniony $\text{Cl}^-$. Ten indeks staje się liczbą przed jonem: $2\,\text{Cl}^-$.'
    state: { sol: cacl2, rozpad: true, zagadka: false }
    focus: liczby
  - title: Indeks przy metalu
    text: 'Siarczan(VI) sodu $\text{Na}_2\text{SO}_4$: indeks $2$ jest przy sodzie. Powstają dwa kationy $\text{Na}^+$ i jeden anion $\text{SO}_4^{2-}$. Anion nie rozpada się na atomy.'
    state: { sol: na2so4, rozpad: true, zagadka: false }
    focus: anion
  - title: Indeks za nawiasem
    text: 'W $\text{Al}_2(\text{SO}_4)_3$ indeks $3$ za nawiasem mówi: trzy całe aniony $\text{SO}_4^{2-}$. Do tego dwa kationy $\text{Al}^{3+}$. Razem pięć jonów z jednej porcji soli.'
    state: { sol: al2so43, rozpad: true, zagadka: false }
    focus: liczby
  - title: Sprawdzamy ładunki
    text: 'Dwa kationy po $+3$ to $+6$. Trzy aniony po $-2$ to $-6$. Razem zero – tak jak w krysztale soli. Jeśli suma nie wynosi zero, w równaniu jest błąd.'
    state: { sol: al2so43, rozpad: true, zagadka: false }
    focus: liczby
  - title: Sól, która się nie rozpuszcza
    text: 'Węglan wapnia ma w tabeli rozpuszczalności literę **N**. W wodzie zostaje osadem na dnie, a jony prawie nie przechodzą do roztworu. Równania dysocjacji dla takiej soli nie piszemy.'
    state: { sol: caco3, rozpad: true, zagadka: false }
    focus: rozpuszczalnosc
  - title: Twoja kolej
    text: 'Wybierz $\text{K}_3\text{PO}_4$. Zanim wrzucisz sól do wody, przewidź, ile kationów i ile anionów zobaczysz. Potem sprawdź.'
    state: { sol: k3po4, rozpad: false, zagadka: true }
parts:
  - id: kation
    name: Kationy metalu
    text: 'Tyle kationów, ile wynosi indeks przy metalu we wzorze soli. Ładunek kationu jest równy wartościowości metalu.'
  - id: anion
    name: Aniony reszty kwasowej
    text: 'Tyle anionów, ile wynosi indeks przy reszcie kwasowej (albo za nawiasem). Reszta wieloatomowa przechodzi do roztworu w całości.'
  - id: woda
    name: Woda
    text: 'Rozpuszczalnik. Jej cząsteczki otaczają jony i oddzielają je od siebie.'
  - id: rownanie
    name: Równanie dysocjacji
    text: 'Po lewej wzór soli, nad strzałką $\text{H}_2\text{O}$, po prawej jony z liczbami przed nimi.'
  - id: liczby
    name: Skąd liczby jonów
    text: 'Indeksy ze wzoru soli stają się liczbami przed jonami. Na końcu sprawdzamy, czy suma ładunków wynosi zero.'
  - id: rozpuszczalnosc
    name: Tabela rozpuszczalności
    text: 'R – sól się rozpuszcza i dysocjuje. N – sól praktycznie się nie rozpuszcza, więc nie dysocjuje.'
```

## Równanie dysocjacji soli w czterech krokach

```steps
title: 'Jak zapisać równanie dysocjacji – na przykładzie $\text{Fe}_2(\text{SO}_4)_3$'
steps:
  - title: Sprawdź w tabeli, czy sól się rozpuszcza
    text: 'Siarczan(VI) żelaza(III) ma w tabeli rozpuszczalności literę R. Dysocjuje – możemy pisać równanie.'
  - title: Napisz wzór soli i strzałkę z wodą
    text: '$\text{Fe}_2(\text{SO}_4)_3 \xrightarrow{\text{H}_2\text{O}}$'
  - title: Kationy – tyle, ile indeks przy metalu
    text: 'Indeks $2$ przy żelazie. Żelazo ma tu wartościowość III, więc kation ma ładunek $3+$: $2\,\text{Fe}^{3+}$.'
  - title: Aniony – tyle, ile indeks przy reszcie
    text: 'Indeks $3$ za nawiasem. Reszta $\text{SO}_4$ ma wartościowość II, więc anion ma ładunek $2-$: $3\,\text{SO}_4^{2-}$.'
  - title: Sprawdź ładunki
    text: '$2 \cdot (+3) + 3 \cdot (-2) = +6 - 6 = 0$. Gotowe: $\text{Fe}_2(\text{SO}_4)_3 \xrightarrow{\text{H}_2\text{O}} 2\,\text{Fe}^{3+} + 3\,\text{SO}_4^{2-}$.'
done: Teraz przećwicz to na innych solach.
```

```callout
kind: uwaga
title: Reszta kwasowa zostaje w całości
text: 'W anionie $\text{SO}_4^{2-}$ atom siarki i cztery atomy tlenu są połączone wiązaniami, których woda nie rozrywa. Woda oddziela od siebie tylko **jony**. Dlatego zapis $\text{Na}_2\text{SO}_4 \xrightarrow{\text{H}_2\text{O}} 2\,\text{Na}^+ + \text{S}^{6+} + 4\,\text{O}^{2-}$ jest błędny. Indeks $4$ przy tlenie zostaje w anionie, nie przechodzi przed jon.'
```

Oto równania dysocjacji najczęściej spotykanych soli rozpuszczalnych w wodzie:

| Sól | Równanie dysocjacji | Jony |
|---|---|---|
| chlorek sodu | $\text{NaCl} \xrightarrow{\text{H}_2\text{O}} \text{Na}^+ + \text{Cl}^-$ | kation sodu, anion chlorkowy |
| siarczek sodu | $\text{Na}_2\text{S} \xrightarrow{\text{H}_2\text{O}} 2\,\text{Na}^+ + \text{S}^{2-}$ | kationy sodu, anion siarczkowy |
| azotan(V) potasu | $\text{KNO}_3 \xrightarrow{\text{H}_2\text{O}} \text{K}^+ + \text{NO}_3^-$ | kation potasu, anion azotanowy(V) |
| chlorek wapnia | $\text{CaCl}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ca}^{2+} + 2\,\text{Cl}^-$ | kation wapnia, aniony chlorkowe |
| siarczan(IV) potasu | $\text{K}_2\text{SO}_3 \xrightarrow{\text{H}_2\text{O}} 2\,\text{K}^+ + \text{SO}_3^{2-}$ | kationy potasu, anion siarczanowy(IV) |
| siarczan(VI) miedzi(II) | $\text{CuSO}_4 \xrightarrow{\text{H}_2\text{O}} \text{Cu}^{2+} + \text{SO}_4^{2-}$ | kation miedzi(II), anion siarczanowy(VI) |
| węglan sodu | $\text{Na}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} 2\,\text{Na}^+ + \text{CO}_3^{2-}$ | kationy sodu, anion węglanowy |
| fosforan(V) potasu | $\text{K}_3\text{PO}_4 \xrightarrow{\text{H}_2\text{O}} 3\,\text{K}^+ + \text{PO}_4^{3-}$ | kationy potasu, anion fosforanowy(V) |
| azotan(V) glinu | $\text{Al(NO}_3)_3 \xrightarrow{\text{H}_2\text{O}} \text{Al}^{3+} + 3\,\text{NO}_3^-$ | kation glinu, aniony azotanowe(V) |

## Gdy sól nie rozpuszcza się w wodzie

Kreda, marmur i wapień to węglan wapnia $\text{CaCO}_3$. Wrzucony do wody leży na dnie – jony zostają w krysztale. Tak samo zachowują się np. siarczan(VI) baru $\text{BaSO}_4$ i fosforan(V) wapnia $\text{Ca}_3(\text{PO}_4)_2$ – składnik kości.

Zanim napiszesz równanie dysocjacji, zajrzyj do **tabeli rozpuszczalności soli i wodorotlenków w wodzie**. Na przecięciu kationu i anionu jest litera:

- **R** – sól rozpuszczalna: dysocjuje, piszemy równanie,
- **T** – sól trudno rozpuszczalna: rozpuszcza się w niewielkiej ilości (np. $\text{CaSO}_4$),
- **N** – sól praktycznie nierozpuszczalna: nie piszemy równania dysocjacji.

Pełną tabelę i jej użycie w doświadczeniach poznasz na lekcji o [reakcjach strąceniowych](/lekcja/pp2025-sp-8-chemia/reakcje-straceniowe).

## Poćwicz

```reveal
title: Zadanie 1 – napisz równania dysocjacji
prompt: 'Wszystkie trzy sole są rozpuszczalne w wodzie. Zapisz równania ich dysocjacji: a) $\text{K}_2\text{CO}_3$, b) $\text{Mg(NO}_3)_2$, c) $\text{FeCl}_3$.'
parts:
  - label: 'a)'
    task: '\text{K}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}}\ ?'
    idea: 'Indeks $2$ przy potasie – dwa kationy $\text{K}^+$; reszta $\text{CO}_3$ bez indeksu – jeden anion o ładunku $2-$.'
    steps:
      - eq: '\text{K}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} 2\,\text{K}^+ + \text{CO}_3^{2-}'
        op: 'Sprawdzamy ładunki: $2 \cdot (+1) + (-2) = 0$'
    final: '\text{K}_2\text{CO}_3 \xrightarrow{\text{H}_2\text{O}} 2\,\text{K}^+ + \text{CO}_3^{2-}'
  - label: 'b)'
    task: '\text{Mg(NO}_3)_2 \xrightarrow{\text{H}_2\text{O}}\ ?'
    idea: 'Jeden kation magnezu o ładunku $2+$; indeks $2$ za nawiasem – dwa aniony $\text{NO}_3^-$.'
    steps:
      - eq: '\text{Mg(NO}_3)_2 \xrightarrow{\text{H}_2\text{O}} \text{Mg}^{2+} + 2\,\text{NO}_3^-'
        op: 'Sprawdzamy ładunki: $(+2) + 2 \cdot (-1) = 0$'
        why: 'Indeks $3$ przy tlenie zostaje wewnątrz anionu azotanowego(V). Przed jon przechodzi tylko indeks za nawiasem.'
    final: '\text{Mg(NO}_3)_2 \xrightarrow{\text{H}_2\text{O}} \text{Mg}^{2+} + 2\,\text{NO}_3^-'
  - label: 'c)'
    task: '\text{FeCl}_3 \xrightarrow{\text{H}_2\text{O}}\ ?'
    idea: 'Trzy aniony $\text{Cl}^-$ równoważy jeden kation żelaza o ładunku $3+$.'
    steps:
      - eq: '\text{FeCl}_3 \xrightarrow{\text{H}_2\text{O}} \text{Fe}^{3+} + 3\,\text{Cl}^-'
        op: 'Sprawdzamy ładunki: $(+3) + 3 \cdot (-1) = 0$'
    final: '\text{FeCl}_3 \xrightarrow{\text{H}_2\text{O}} \text{Fe}^{3+} + 3\,\text{Cl}^-'
```

```reveal
title: Zadanie 2 – znajdź błąd
prompt: 'Ola zapisała: $\text{Na}_3\text{PO}_4 \xrightarrow{\text{H}_2\text{O}} \text{Na}_3^+ + \text{PO}_4^-$. Wskaż dwa błędy i zapisz równanie poprawnie.'
hint: 'Indeks przy metalu ma stanąć przed kationem. Jaki ładunek ma anion fosforanowy(V)?'
answer: 'Błąd 1: indeks $3$ przy sodzie to liczba kationów – piszemy $3\,\text{Na}^+$, a nie $\text{Na}_3^+$. Błąd 2: reszta fosforanowa(V) ma wartościowość III, więc anion ma ładunek $3-$. Poprawnie: $\text{Na}_3\text{PO}_4 \xrightarrow{\text{H}_2\text{O}} 3\,\text{Na}^+ + \text{PO}_4^{3-}$. Sprawdzenie: $3 \cdot (+1) + (-3) = 0$.'
```

```match
title: Połącz sól z jonami, na które dysocjuje
pairs:
  - { left: '$\text{KCl}$', right: '$\text{K}^+ + \text{Cl}^-$' }
  - { left: '$\text{CaCl}_2$', right: '$\text{Ca}^{2+} + 2\,\text{Cl}^-$' }
  - { left: '$\text{Na}_2\text{SO}_4$', right: '$2\,\text{Na}^+ + \text{SO}_4^{2-}$' }
  - { left: '$\text{ZnSO}_4$', right: '$\text{Zn}^{2+} + \text{SO}_4^{2-}$' }
  - { left: '$\text{AlCl}_3$', right: '$\text{Al}^{3+} + 3\,\text{Cl}^-$' }
```

## Sprawdź się

```quiz
title: Dysocjacja soli
questions:
  - question: 'Dlaczego wodny roztwór chlorku sodu przewodzi prąd, a roztwór cukru – nie?'
    options:
      - text: 'W roztworze soli są swobodne jony, a cukier nie rozpada się na jony.'
        correct: true
        feedback: 'Tak. Prąd w roztworze niosą jony. Cząsteczki cukru zostają całe i nie mają ładunku.'
      - text: 'Sól rozpuszcza się w wodzie, a cukier nie.'
        feedback: 'Cukier też dobrze rozpuszcza się w wodzie. Różnica polega na tym, że nie rozpada się na jony.'
      - text: 'Roztwór soli jest cieplejszy.'
        feedback: 'Temperatura nie ma tu znaczenia. O przewodzeniu decydują jony.'
  - question: 'Które równanie dysocjacji jest poprawne?'
    options:
      - text: '$\text{Fe(NO}_3)_3 \xrightarrow{\text{H}_2\text{O}} \text{Fe}^{3+} + 3\,\text{NO}_3^-$'
        correct: true
        feedback: 'Ładunki: $(+3) + 3 \cdot (-1) = 0$. Indeks za nawiasem stał się liczbą przed anionem.'
      - text: '$\text{Fe(NO}_3)_3 \xrightarrow{\text{H}_2\text{O}} \text{Fe}^{3+} + (\text{NO}_3)_3^-$'
        feedback: 'Indeks za nawiasem zapisujemy jako liczbę **przed** jonem: $3\,\text{NO}_3^-$.'
      - text: '$\text{Fe(NO}_3)_3 \xrightarrow{\text{H}_2\text{O}} \text{Fe}^{3+} + 3\,\text{N}^{5+} + 9\,\text{O}^{2-}$'
        feedback: 'Reszta kwasowa przechodzi do roztworu w całości jako anion $\text{NO}_3^-$.'
  - question: 'Ile jonów powstaje z jednej porcji (jednego wzoru) $\text{Ca(NO}_3)_2$?'
    options:
      - text: 'trzy: jeden kation i dwa aniony'
        correct: true
        feedback: '$\text{Ca(NO}_3)_2 \xrightarrow{\text{H}_2\text{O}} \text{Ca}^{2+} + 2\,\text{NO}_3^-$.'
      - text: 'dwa: jeden kation i jeden anion'
        feedback: 'Indeks $2$ za nawiasem mówi, że anionów azotanowych(V) są dwa.'
      - text: 'dziewięć – tyle jest atomów we wzorze'
        feedback: 'Liczymy jony, nie atomy. Anion $\text{NO}_3^-$ to jeden jon, choć ma cztery atomy.'
  - question: 'Dla której soli nie piszemy równania dysocjacji?'
    options:
      - text: '$\text{BaSO}_4$'
        correct: true
        feedback: 'Siarczan(VI) baru ma w tabeli rozpuszczalności literę N – praktycznie się nie rozpuszcza, więc nie dysocjuje.'
      - text: '$\text{BaCl}_2$'
        feedback: 'Chlorek baru jest rozpuszczalny (R): $\text{BaCl}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ba}^{2+} + 2\,\text{Cl}^-$.'
      - text: '$\text{Na}_2\text{CO}_3$'
        feedback: 'Węglan sodu jest rozpuszczalny (R), jak wszystkie sole sodu.'
  - question: 'Jak nazywają się jony powstające w dysocjacji $\text{K}_2\text{SO}_3$?'
    options:
      - text: 'kationy potasu i anion siarczanowy(IV)'
        correct: true
        feedback: 'Reszta $\text{SO}_3$ pochodzi od kwasu siarkowego(IV), a anion ma ładunek $2-$.'
      - text: 'kationy potasu i anion siarczanowy(VI)'
        feedback: 'Anion siarczanowy(VI) to $\text{SO}_4^{2-}$ – ma cztery atomy tlenu.'
      - text: 'kation potasu i anion siarczkowy'
        feedback: 'Anion siarczkowy to $\text{S}^{2-}$ – bez tlenu.'
```

## Podsumowanie

- **Dysocjacja elektrolityczna soli** to rozpad soli rozpuszczalnej w wodzie na **kationy metalu** i **aniony reszty kwasowej**. Roztwór soli przewodzi prąd – sól jest elektrolitem.
- Przy zapisie równania: wzór soli, strzałka z $\text{H}_2\text{O}$, po prawej jony. **Indeks przy metalu** to liczba kationów, **indeks przy reszcie kwasowej** (albo za nawiasem) to liczba anionów.
- Ładunek kationu jest równy wartościowości metalu, a ładunek anionu – wartościowości reszty kwasowej. Suma ładunków po prawej stronie musi wynosić zero.
- Reszta kwasowa wieloatomowa ($\text{SO}_4^{2-}$, $\text{NO}_3^-$, $\text{PO}_4^{3-}$) przechodzi do roztworu w całości.
- Sole praktycznie nierozpuszczalne (w tabeli **N**, np. $\text{CaCO}_3$, $\text{BaSO}_4$) nie dysocjują – nie piszemy dla nich równania dysocjacji.
