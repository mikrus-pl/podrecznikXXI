---
title: "Detektyw cząsteczek: rozpoznawanie pierścieni, wiązań i grup funkcyjnych w lekach oraz naturze"
requirements: ["XII.1", "XII.4", "XXI.2"]
minutes: 45
status: szkic
goals:
  - 'odczytasz ze wzorów strukturalnych i szkieletowych dużych cząsteczek leków oraz związków naturalnych obecność pierścienia benzenowego, wiązań wielokrotnych, podstawników halogenowych oraz grup –OH, –COOH i estrowej,'
  - 'odróżnisz pierścień benzenowy (aromatyczny) od nasyconego pierścienia cykloheksanowego (np. w mentolu) oraz nienasyconego pierścienia alkenowego (np. w limonenie),'
  - 'powiążesz obecność rozpoznanych grup funkcyjnych z właściwościami substancji – m.in. dlaczego aspiryna mniej podrażnia żołądek niż kwas salicylowy oraz dlaczego witamina C rozpuszcza się w wodzie, a witamina E i beta-karoten w tłuszczach,'
  - 'przeliczysz na podstawie wzoru strukturalnego lub szkieletowego wzór sumaryczny wybranej cząsteczki organicznej.'
keywords: [grupa funkcyjna, pierścień benzenowy, kwas salicylowy, aspiryna, ibuprofen, mentol, limonen, witamina C, beta-karoten]
---

## Nie bój się dużych wzorów – każda cząsteczka to klocki, które już znasz!

Na ulotkach leków przeciwbólowych i opakowaniach witamin często widnieją rozbudowane wzory pełne sześciokątów i podwójnych kresek. Dobra wiadomość jest taka, że **nawet złożone leki i naturalne aromaty roślin składają się dokładnie z tych samych kilku klocków**, które już znasz. W tej lekcji nauczysz się szybko skanować duże wzory aspiryny, ibuprofenu, mentolu i witamin oraz przewidywać, czy rozpuszczą się w wodzie, czy w tłuszczach.

```recap
title: Zanim zaczniesz – odśwież wzory, grupy funkcyjne i rozpuszczalność
prompt: Jeśli potrzebujesz szybkiego przypomnienia wzorów szkieletowych, siedmiu kluczowych grup lub reguły „podobne rozpuszcza podobne”, otwórz wybraną kartę.
tabs:
  - label: Wzory szkieletowe
    text: 'Każdy koniec i załamanie zygzaka to atom węgla z ukrytymi wodorami dopełniającymi liczbę wiązań do $4$. Heteroatomy ($\text{O}, \text{Cl}, \text{Br}, \text{F}$) wpisujemy jawnie.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/teoria-strukturalna-i-wzory-organiczne
    linkLabel: Wróć do teorii strukturalnej i wzorów
  - label: Grupy funkcyjne i pierścień benzenowy
    text: 'O charakterze cząsteczki decydują wiązania $\text{C}=\text{C}$ i $\text{C}\equiv\text{C}$, pierścień benzenowy (sześciokąt z kółkiem), halogeny oraz grupy $-\text{OH}$, $-\text{COOH}$ i $-\text{COO}-$.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: Wróć do grup funkcyjnych i klas związków
  - label: Polarność i równowaga główka–ogon
    text: 'Krótkie cząsteczki z licznymi grupami $-\text{OH}$ lub $-\text{COOH}$ rozpuszczają się w wodzie, a długie szkielety węglowodorowe preferują tłuszcze i benzynę.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/fragmenty-polarne-i-niepolarne
    linkLabel: Wróć do fragmentów polarnych i niepolarnych
```

Chemik patrzący na duży wzór leku nie uczy się go na pamięć kreska po kresce. Działa jak detektyw – szuka we wzorze siedmiu znanych znaków rozpoznawczych:

1. **wiązania podwójnego ($\text{C}=\text{C}$)** – znak alkenów,
2. **wiązania potrójnego ($\text{C}\equiv\text{C}$)** – znak alkinów,
3. **pierścienia benzenowego** (sześciokąta z trzema naprzemiennymi wiązaniami podwójnymi lub kółkiem w środku) – znak związków aromatycznych,
4. **podstawników halogenowych ($-\text{F}$, $-\text{Cl}$, $-\text{Br}$, $-\text{I}$)**,
5. **grupy hydroksylowej ($-\text{OH}$)** – znak alkoholi (a gdy łączy się bezpośrednio z pierścieniem benzenowym – **fenoli**),
6. **grupy karboksylowej ($-\text{COOH}$)** – znak kwasów karboksylowych,
7. **grupy estrowej ($-\text{COO}-$)** – znak estrów.

## Jak skanować nieznany wzór krok po kroku?

Zanim przejdziesz do dużych cząsteczek, przypomnij sobie zasady czytania **wzoru szkieletowego**: wolne końce i załamania linii oznaczają atomy węgla z ukrytymi wodorami, a wszystkie atomy inne niż węgiel (z ich wodorami) zapisujemy jawnie. Przećwicz to najpierw na małym alkoholu:

```scene
model: chemia/wzory-i-izomery-wegla
title: 'Przypomnij sobie w obrazie: co kryje zygzak?'
caption: 'Wzór szkieletowy małego alkoholu. Odpowiedz w myślach, zanim klikniesz „Dalej”.'
height: 470
params: { widok: wzory, czasteczka: butan-2-ol, zapis: szkieletowy, sumaryczny: false, nazwy: false }
controls:
  - id: zapis
    label: Zapis
    type: choice
    value: szkieletowy
    options: [{ value: model, label: model 3D }, { value: strukturalny, label: strukturalny }, { value: polstrukturalny, label: półstrukturalny }, { value: szkieletowy, label: szkieletowy }]
  - { id: ukryte, label: Pokaż ukryte atomy, type: toggle, value: false }
steps:
  - title: Sam zygzak
    text: 'Trzy odcinki i grupa $\text{OH}$. Ile atomów węgla ma ta cząsteczka? Ile atomów wodoru?'
    state: { zapis: szkieletowy, ukryte: false, sumaryczny: false, nazwy: false }
  - title: Kropki na końcach i załamaniach
    text: 'Dwa końce i dwa załamania: **4 atomy węgla**. Kreska do $\text{OH}$ nie dodaje węgla. Przy każdym wierzchołku brakuje tylu wodorów, ile kresek brakuje do czterech.'
    state: { zapis: szkieletowy, ukryte: true, sumaryczny: false, nazwy: false }
  - title: Wzór sumaryczny
    text: 'Wodory: $3 + 1 + 2 + 3 = 9$ przy węglach i 1 przy tlenie. Razem $\text{C}_4\text{H}_{10}\text{O}$.'
    state: { zapis: szkieletowy, ukryte: true, sumaryczny: true, nazwy: false }
  - title: Grupa funkcyjna
    text: 'Jedyny heteroatom to tlen z wodorem, przy nasyconym węglu: grupa hydroksylowa. To alkohol – **butan-2-ol**.'
    state: { zapis: polstrukturalny, ukryte: false, sumaryczny: true, nazwy: true }
  - title: W przestrzeni
    text: 'Ten sam związek jako model. Duże cząsteczki leków czyta się dokładnie tak samo – tylko fragment po fragmencie.'
    state: { zapis: model, ukryte: false, sumaryczny: true, nazwy: true }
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
  - id: wzor-sumaryczny
    name: Wzór sumaryczny
    text: 'Podaje tylko, ile jest atomów każdego pierwiastka. Nie mówi nic o tym, jak są połączone – dlatego ten sam wzór sumaryczny może mieć kilka izomerów.'
  - id: nazwa
    name: Nazwa i klasa związku
    text: 'Nazwa systematyczna jednoznacznie opisuje kolejność połączeń atomów. Dwa rysunki o tej samej nazwie to ta sama cząsteczka.'
```

```steps
title: Algorytm detektywa cząsteczek (5 kroków)
steps:
  - icon: '🔍'
    title: 'Krok 1: Wypatrz wszystkie atomy INNE niż węgiel i wodór'
    text: 'Najpierw szukaj tlenów ($\text{O}$) i halogenów ($\text{F, Cl, Br, I}$). To właśnie w tych miejscach ukrywają się grupy funkcyjne decydujące o działaniu i polarności cząsteczki.'
  - icon: '🧩'
    title: 'Krok 2: Zidentyfikuj grupy tlenowe'
    text: 'Sprawdź otoczenie każdego tlenu: samo $-\text{OH}$ przy węglu (bez $=\text{O}$ na tym samym węglu!) to **grupa hydroksylowa**; $-\text{C}(=\text{O})-\text{OH}$ na końcu łańcucha to **grupa karboksylowa**; a $-\text{C}(=\text{O})-\text{O}-\text{C}$ z węglem po obu stronach to **grupa estrowa**!'
  - icon: '⬡'
    title: 'Krok 3: Przyjrzyj się uważnie pierścieniom!'
    text: 'Nie każdy sześciokąt to benzen! **Pierścień benzenowy** ma w środku trzy naprzemienne wiązania podwójne (albo okrąg). Sześciokąt bez wiązań podwójnych to nasycony pierścień cykloheksanowy (jak w mentolu), a z jednym wiązaniem podwójnym – cykliczny alken (jak w limonenie).'
  - icon: '✏️'
    title: 'Krok 4: Zaznacz wiązania wielokrotne C=C i C≡C poza pierścieniem benzenowym'
    text: 'Szukaj podwójnych kresek między dwoma atomami węgla (alken) oraz potrójnych kresek (alkin). Pamiętaj: podwójna kreska $\text{C}=\text{O}$ należy do grupy karboksylowej lub estrowej, a nie do alkenu!'
  - icon: '⚖️'
    title: 'Krok 5: Oceń bilans polarny i sprawdź wzór sumaryczny'
    text: 'Policz fragmenty polarne ($-\text{OH}$, $-\text{COOH}$) względem wielkości szkieletu węglowodorowego – od razu przewidzisz, czy substancja rozpuści się w wodzie, czy raczej w tłuszczach!'
done: 'Masz już kompletny zestaw narzędzi detektywa – pora otworzyć akta słynnych cząsteczek!'
```

## Akta nr 1: Kwas salicylowy i aspiryna – genialna podmiana jednej grupy

Od starożytności ludzie żuli korę wierzby (łac. *Salix*), aby uśmierzyć ból i zbić gorączkę. W XIX wieku chemicy wyizolowali z niej substancję czynną – **kwas salicylowy** ($\text{C}_7\text{H}_6\text{O}_3$). Problem polegał na tym, że czysty kwas salicylowy miał wstrętny smak i bardzo silnie podrażniał błonę śluzową żołądka.

W 1897 roku niemiecki chemik Felix Hoffmann wpadł na genialny pomysł: zamienił grupę hydroksylową ($-\text{OH}$) kwasu salicylowego w **grupę estrową** (w reakcji z pochodną kwasu octowego). Tak narodził się **kwas acetylosalicylowy**, znany na całym świecie jako **aspiryna** ($\text{C}_9\text{H}_8\text{O}_4$). Porównaj oba wzory – zobacz, jak łatwo wychwycić tę jedną kluczową zmianę:

```text
   KWAS SALICYLOWY (C7H6O3)                 ASPIRYNA / KWAS ACETYLOSALICYLOWY (C9H8O4)

               O                                            O
              //                                           //
      CH == C - C - OH  (grupa karboksylowa)       CH == C - C - OH  (grupa karboksylowa)
     /       \                                    /       \
   CH         C - OH    (grupa hydroksylowa)    CH         C - O - C - CH3  (grupa estrowa!)
     \\     //                                    \\     //       ||
      CH - CH                                      CH - CH         O
```

**Co wykrywa detektyw?**
- W **kwasie salicylowym**: (1) **pierścień benzenowy**, (2) **grupa karboksylowa ($-\text{COOH}$)**, (3) **grupa hydroksylowa ($-\text{OH}$)**.
- W **aspirynie**: (1) **pierścień benzenowy**, (2) **grupa karboksylowa ($-\text{COOH}$)**, (3) **grupa estrowa ($-\text{O}-\text{C}(=\text{O})-$)** w miejsce grupy $-\text{OH}$!

Ta niewielka przebudowa „zamaskowała” drażniącą grupę hydroksylową, czyniąc lek znacznie łatwiejszym do połknięcia i łagodniejszym dla przewodu pokarmowego (choć z powodu obecności grupy $-\text{COOH}$ aspiryny nadal nie należy przyjmować na pusty żołądek!).

## Akta nr 2: Ibuprofen – dlaczego tabletki muszą pomagać mu się rozpuścić?

**Ibuprofen** ($\text{C}_{13}\text{H}_{18}\text{O}_2$) to kolejny powszechnie znany lek przeciwbólowy i przeciwgorączkowy. Zeskanuj jego wzór naszym algorytmem:

```text
   IBUPROFEN (C13H18O2)

   CH3                  CH == CH              CH3     O
     \                 /        \              |     //
      CH - CH2 ------ C          C ---------- CH -- C - OH
     /                 \\      //
   CH3                  CH -- CH

   |<------- 12 atomow C: fragment NIEPOLARNY ------->|  |<-- 1 grupa -COOH
     (rozgaleziony ogon + pierscien benzenowy)            (fragment polarny)
```

**Co wykrywa detektyw?**
- **Pierścień benzenowy** w centrum cząsteczki.
- Jedną **grupę karboksylową ($-\text{COOH}$)** po prawej stronie.
- Aż **dwanaście atomów węgla** tworzących masywny, rozgałęziony **fragment niepolarny** (pierścień benzenowy + czterowęglowy rozgałęziony ogon po lewej + grupa $-\text{CH(CH}_3)-$ po prawej).

**Głębokie „dlaczego?” w farmacji:** Jedna grupa $-\text{COOH}$ nie zrównoważy aż $12$ niepolarnych atomów węgla. Czysty ibuprofen rozpuszcza się w wodzie skrajnie słabo (ok. $0{,}002\text{ g}$ w $100\text{ g}$ wody), więc wolno wchłania się w żołądku. Aby przyspieszyć działanie w lekach typu *express*, producenci zamieniają ibuprofen w jego **sól sodową lub lizynową** – wodór z $-\text{COOH}$ zastępują jonem dodatnim, dzięki czemu powstaje jon $-\text{COO}^-$ świetnie rozpuszczalny w wodzie.

## Akta nr 3: Mentol i limonen – dwa sześciokąty, które NIE SĄ benzenem!

To jedna z najczęstszych pułapek na sprawdzianach: wiele osób na widok każdego sześciokąta odruchowo krzyczy „benzen!”. Spójrz na dwie pachnące cząsteczki z natury – **mentol** (z liści mięty pieprzowej) i **limonen** (główny składnik olejku ze skórki cytryny i pomarańczy):

```text
   MENTOL (C10H20O)                           LIMONEN (C10H16)
   (pierscien NASYCONY + grupa -OH)           (alken cykliczny: 2 wiazania C=C)

            CH2 --- CH - OH                           CH2 --- CH2
           /          \                              /          \
   H3C - CH            CH - CH - CH3        H3C - C              CH - C = CH2
           \          /     |                      \\           /     |
            CH2 --- CH2     CH3                      CH ---- CH2      CH3
```

**Co wykrywa detektyw?**

- **Mentol** ($\text{C}_{10}\text{H}_{20}\text{O}$): sześciowęglowy **pierścień nasycony** (cykloheksan – same wiązania pojedyncze, nie benzen!) i jedna **grupa hydroksylowa ($-\text{OH}$)**. To alkohol **cykliczny** (oparty na zamkniętym pierścieniu). Ponieważ $10$ atomów węgla wygrywa z jedną grupą $-\text{OH}$, mentol nie rozpuszcza się w wodzie, lecz w benzynie i etanolu.
- **Limonen** ($\text{C}_{10}\text{H}_{16}$): pierścień z **jednym wiązaniem podwójnym $\text{C}=\text{C}$** oraz drugie wiązanie $\text{C}=\text{C}$ w bocznym podstawniku (zero tlenu). To całkowicie niepolarny alken cykliczny. Gdy wyciśniesz skórkę cytryny nad herbatą, na powierzchni widać oleiste oczka limonenu, a dzięki dużej lotności natychmiast czuć cytrusowy zapach.

```callout
kind: zapamietaj
title: Sześciokąt sześciokątowi nierówny!
text: 'Zanim nazwiesz pierścień sześcioczłonowy **pierścieniem benzenowym**, policz wiązania podwójne w środku: benzen ma ich **dokładnie trzy** (ułożone naprzemiennie lub zapisane jako kółko). Mentol ma **zero** wiązań podwójnych w pierścieniu, a limonen ma tylko **jedno** – żaden z nich NIE jest związkiem aromatycznym!'
```

## Akta nr 4: Witaminy w wodzie kontra witaminy w tłuszczach – zagadka z kuchni

Dlaczego dietetycy powtarzają, żeby do surówki z marchewki zawsze dodać łyżkę oliwy z oliwek albo kroplę oleju, podczas gdy sok z pomarańczy z witaminą C wchłania się świetnie sam z siebie? Wystarczy spojrzeć na budowę cząsteczek!

### Witamina C (kwas askorbinowy, C₆H₈O₆) – królowa rozpuszczalności w wodzie

```text
   WITAMINA C / KWAS ASKORBINOWY (C6H8O6)

              O = C ------ O      <-- cykliczna grupa estrowa (-C(=O)-O-)
                  |        |
            HO - C         CH - CH - CH2 - OH
                  ||      /     |
            HO - C ------/      OH
                                ^-- razem AZ 4 grupy -OH na 6 atomow C!
```

Spójrz na tę gęstość grup polarnych: na zaledwie **$6$ atomów węgla** przypadają aż **$4$ grupy hydroksylowe ($-\text{OH}$)**, **cykliczna grupa estrowa** ($-\text{C}(=\text{O})-\text{O}-$) oraz **wiązanie podwójne $\text{C}=\text{C}$**. Witamina C jest silnie hydrofilowa i szybko rozpuszcza się w wodzie. Organizm nie magazynuje jej więc w tkance tłuszczowej (nadmiar wydala z moczem), dlatego musimy dostarczać ją regularnie.

### Beta-karoten (C₄₀H₅₆) i witamina E (C₂₉H₅₀O₂) – giganci rozpuszczalni w tłuszczach

Porównaj witaminę C z dwoma związkami z przeciwnego bieguna polarności:

```text
   BETA-KAROTEN (C40H56) - barwnik marchwi (prowitamina A):
   [pierscien C6 z C=C] - (lancuch z 9 naprzemiennymi wiazaniami C=C!) - [pierscien C6 z C=C]
   -> 40 atomow C, 56 atomow H, ZERO atomow tlenu, ZERO grup -OH!

   WITAMINA E / alfa-tokoferol (C29H50O2):
   HO - [podwojny pierscien z 1 atomem O] - CH2-CH2-CH2-CH(CH3)-CH2-CH2-CH2-CH(CH3)-CH2-CH2-CH2-CH(CH3)2
   -> tylko 1 grupa -OH na az 29 atomow C (gigantyczny ogon weglowodorowy)!
```

- **Beta-karoten** ($\text{C}_{40}\text{H}_{56}$) to **prowitamina A** (związek, z którego organizm wytwarza witaminę A) i zarazem **polien** – węglowodór nienasycony z aż $11$ wiązaniami podwójnymi $\text{C}=\text{C}$, które nadają marchewce pomarańczową barwę. Nie ma ani jednego atomu tlenu, więc jest całkowicie niepolarny.
- **Witamina E** ($\text{C}_{29}\text{H}_{50}\text{O}_2$) ma jedną grupę $-\text{OH}$ (chroniącą komórki przed **wolnymi rodnikami**, czyli bardzo reaktywnymi cząstkami uszkadzającymi tkanki), ale przytłacza ją ogromny, $29$-węglowy szkielet niepolarny.

Oba związki należą do witamin rozpuszczalnych w tłuszczach (A, D, E, K). Bez odrobiny tłuszczu w posiłku układ pokarmowy wchłania z marchewki tylko ułamek beta-karotenu.

## Sprawdź oko detektywa – dwie specjalne sprawy!

Pozostały jeszcze dwa znaki rozpoznawcze, których nie widzieliśmy w powyższych aktach: **podstawniki halogenowe** i **wiązania potrójne**. Rozwiąż obie sprawy samodzielnie!

```reveal
title: 'Sprawa nr 5: Halotan – wziewny lek z sali operacyjnej'
prompt: 'Halotan jest lekiem stosowanym w anestezjologii (dziale medycyny zajmującym się znieczuleniem) do znieczulenia ogólnego. Jego wzór półstrukturalny to $\text{CF}_3-\text{CHBrCl}$. (a) Narysuj w zeszycie jego wzór strukturalny i sprawdź czterowartościowość obu atomów węgla. (b) Wskaż wszystkie podstawniki halogenowe w tej cząsteczce. (c) Zapisz wzór sumaryczny halotanu.'
hint: 'Każdy halogen ($\text{F, Cl, Br}$) jest jednowartościowy – dokładnie tak samo jak atom wodoru!'
idea: 'Atom węgla w związkach organicznych tworzy zawsze $4$ wiązania (jest czterowartościowy), a każdy halogen – tak jak wodór – dokładnie jedno. Wystarczy policzyć wiązania wokół każdego węgla.'
parts:
  - label: '(a) czterowartościowość obu atomów węgla'
    steps:
      - text: 'Pierwszy atom węgla ($\text{F}_3\text{C}-$): $1$ wiązanie z drugim węglem i $3$ wiązania z fluorami:'
        eq: 'W(\text{C}1) = 1 + 3 = 4'
        op: 'Teraz drugi atom węgla'
        why: 'Każdy halogen ($\text{F}$, $\text{Cl}$, $\text{Br}$) ma jeden niesparowany elektron do uwspólnienia – tworzy jedno wiązanie pojedyncze, tak jak wodór. Każde wiązanie liczymy więc jako $1$.'
      - text: 'Drugi atom węgla ($-\text{CHBrCl}$): wiązanie z pierwszym węglem, z wodorem, z bromem i z chlorem:'
        eq: 'W(\text{C}2) = 1 + 1 + 1 + 1 = 4'
    final: 'W(\text{C}1) = W(\text{C}2) = 4'
  - label: '(b) podstawniki halogenowe'
    steps:
      - eq: '\text{CF}_3-\text{CHBrCl}'
        op: 'Wypisujemy atomy z $17.$ grupy'
        why: 'Podstawnik halogenowy to atom fluorowca, który zajął w cząsteczce miejsce wodoru. Trzy fluory siedzą przy pierwszym atomie węgla, brom i chlor – przy drugim.'
    final: '3 \times (-\text{F}), \quad 1 \times (-\text{Cl}), \quad 1 \times (-\text{Br})'
  - label: '(c) wzór sumaryczny'
    steps:
      - text: 'Zliczamy atomy w $\text{CF}_3-\text{CHBrCl}$:'
        eq: '\text{C: } 2,\ \ \text{H: } 1,\ \ \text{Br: } 1,\ \ \text{Cl: } 1,\ \ \text{F: } 3'
        op: 'Zapisujemy w ustalonej kolejności'
        why: 'We wzorze sumarycznym związku organicznego piszemy najpierw $\text{C}$, potem $\text{H}$, a pozostałe pierwiastki alfabetycznie: $\text{Br}$, $\text{Cl}$, $\text{F}$. Dzięki tej umowie ten sam związek zawsze ma ten sam zapis.'
    final: '\text{C}_2\text{HBrClF}_3'
```

```reveal
title: 'Sprawa nr 6: Falkarinol – tajna broń marchewki przeciw grzybom'
prompt: 'W korzeniu marchewki i pietruszki oprócz beta-karotenu występuje naturalny związek ochronny zwany **falkarinolem**: $\text{CH}_2=\text{CH}-\text{CH(OH)}-\text{C}\equiv\text{C}-\text{C}\equiv\text{C}-\text{CH}_2-\text{CH}=\text{CH}-(\text{CH}_2)_6-\text{CH}_3$. Wypisz WSZYSTKIE rodzaje wiązań wielokrotnych i grup funkcyjnych obecne w tej cząsteczce oraz oceń, czy dobrze rozpuszcza się w wodzie.'
hint: 'Policz wiązania podwójne $\text{C}=\text{C}$, wiązania potrójne $\text{C}\equiv\text{C}$, grupy polarne oraz całkowitą liczbę atomów węgla ($17$).'
parts:
  - label: 'a) wiązania wielokrotne i grupy funkcyjne'
    steps:
      - text: 'Przeglądamy łańcuch od lewej do prawej:'
        eq: '\underbrace{\text{CH}_2=\text{CH}}_{\text{C}=\text{C}}-\text{CH}(\underbrace{\text{OH}}_{-\text{OH}})-\underbrace{\text{C}\equiv\text{C}}_{\text{C}\equiv\text{C}}-\underbrace{\text{C}\equiv\text{C}}_{\text{C}\equiv\text{C}}-\text{CH}_2-\underbrace{\text{CH}=\text{CH}}_{\text{C}=\text{C}}-(\text{CH}_2)_6-\text{CH}_3'
        op: 'Zliczamy wyróżnione fragmenty'
        why: 'Każdy wyróżniony fragment to miejsce, w którym cząsteczka różni się od zwykłego alkanu: dwie kreski między węglami to wiązanie podwójne, trzy – potrójne, a $-\text{OH}$ przy nasyconym węglu to grupa hydroksylowa.'
    final: '2 \times \text{C}=\text{C}, \quad 2 \times \text{C}\equiv\text{C}, \quad 1 \times (-\text{OH})'
  - label: 'b) rozpuszczalność w wodzie'
    steps:
      - text: 'Wiązania wielokrotne łączą jednakowe atomy węgla ($\Delta E = 0{,}00$), więc nie tworzą biegunów. Jedyną grupą polarną jest $-\text{OH}$:'
        eq: '\frac{1\text{ grupa } (-\text{OH})}{17\text{ atomów C}}'
        op: 'Oceniamy, która część przeważa'
        why: 'Dipole wody mogą się chwycić tylko jednej grupy $-\text{OH}$, a $17$-węglowy łańcuch nie ma biegunów. Woda nie wciągnie takiej cząsteczki między swoje; w niepolarnym tłuszczu falkarinol rozpuszcza się za to dobrze.'
    final: '\text{falkarinol – praktycznie nierozpuszczalny w wodzie}'
result: 'W cząsteczce falkarinolu występują: **$2$ wiązania podwójne ($\text{C}=\text{C}$)**, **$2$ wiązania potrójne ($\text{C}\equiv\text{C}$)** oraz **$1$ grupa hydroksylowa ($-\text{OH}$)**. Falkarinol jest **praktycznie nierozpuszczalny w wodzie**, a dobrze rozpuszcza się w tłuszczach i rozpuszczalnikach organicznych.'
```

```match
title: 'Dopasuj cząsteczkę z natury lub apteczki do jej zestawu znaków rozpoznawczych'
pairs:
  - { left: 'aspiryna (kwas acetylosalicylowy)', right: 'pierścień benzenowy + grupa karboksylowa + grupa estrowa' }
  - { left: 'kwas salicylowy', right: 'pierścień benzenowy + grupa karboksylowa + grupa hydroksylowa' }
  - { left: 'ibuprofen', right: 'pierścień benzenowy + grupa karboksylowa + długi rozgałęziony ogon niepolarny' }
  - { left: 'limonen (olejek ze skórki cytryny)', right: 'alken cykliczny z dwoma wiązaniami C=C, bez atomów tlenu' }
  - { left: 'witamina C (kwas askorbinowy)', right: '4 grupy –OH + cykliczna grupa estrowa + wiązanie C=C (rozpuszczalna w wodzie)' }
  - { left: 'beta-karoten (barwnik marchwi)', right: '40 atomów C, 11 wiązań C=C, zero tlenu (rozpuszczalny w tłuszczach)' }
```

## Sprawdź się

```quiz
title: Detektyw cząsteczek – test rozpoznawania struktur
questions:
  - question: 'Czym pod względem obecnych grup funkcyjnych różni się aspiryna (kwas acetylosalicylowy) od wyjściowego kwasu salicylowego?'
    options:
      - text: 'W kwasie salicylowym oprócz pierścienia benzenowego i grupy $-\text{COOH}$ jest grupa hydroksylowa ($-\text{OH}$), natomiast w aspirynie została ona zastąpiona grupą estrową ($-\text{O}-\text{C}(=\text{O})-\text{CH}_3$).'
        correct: true
      - text: 'W aspirynie usunięto pierścień benzenowy, a zostawiono tylko grupę $-\text{OH}$.'
        feedback: 'Obie cząsteczki mają w centrum ten sam pierścień benzenowy oraz grupę karboksylową $-\text{COOH}$.'
      - text: 'W aspirynie zamiast grupy karboksylowej $-\text{COOH}$ wprowadzono podstawniki halogenowe $-\text{Cl}$.'
        feedback: 'Aspiryna ($\text{C}_9\text{H}_8\text{O}_4$) nie zawiera żadnych halogenów i wciąż posiada nienaruszoną grupę $-\text{COOH}$.'
    explanation: 'Przekształcenie grupy $-\text{OH}$ kwasu salicylowego w grupę estrową stworzyło kwas acetylosalicylowy – aspirynę.'
  - question: 'Która z poniższych cząsteczek NIE zawiera pierścienia benzenowego, mimo że w jej wzorze znajduje się pierścień sześciowęglowy?'
    options:
      - text: 'mentol i limonen'
        correct: true
      - text: 'kwas salicylowy i aspiryna'
        feedback: 'Oba te związki są pochodnymi benzenu – ich sześciowęglowy pierścień ma trzy naprzemienne wiązania podwójne.'
      - text: 'ibuprofen i ksylen'
        feedback: 'Zarówno ibuprofen, jak i ksylen (dimetylobenzen) zawierają pełny pierścień benzenowy.'
    explanation: 'Mentol ma nasycony pierścień cykloheksanowy (zero wiązań $\text{C}=\text{C}$), a limonen ma pierścień cykloheksenowy (tylko jedno wiązanie $\text{C}=\text{C}$). Pierścień benzenowy wymaga trzech naprzemiennych wiązań podwójnych.'
  - question: 'Dlaczego witamina C ($\text{C}_6\text{H}_8\text{O}_6$) rozpuszcza się bardzo dobrze w wodzie, natomiast witamina E ($\text{C}_{29}\text{H}_{50}\text{O}_2$) rozpuszcza się w tłuszczach?'
    options:
      - text: 'Witamina C ma aż $4$ polarne grupy $-\text{OH}$ na zaledwie $6$ atomów węgla (silnie hydrofilowa), podczas gdy w witaminie E pojedynczą grupę $-\text{OH}$ całkowicie przytłacza gigantyczny, niepolarny szkielet z $29$ atomami węgla.'
        correct: true
      - text: 'Witamina C jest związkiem nieorganicznym, a witamina E organicznym.'
        feedback: 'Obie witaminy są związkami organicznymi zbudowanymi z atomów $\text{C}$, $\text{H}$ i $\text{O}$!'
      - text: 'Witamina E nie ma ani jednego atomu tlenu, a witamina C nie ma ani jednego atomu węgla.'
        feedback: 'Witamina E ma $2$ atomy tlenu (w tym $1$ grupę $-\text{OH}$), a witamina C ma $6$ atomów węgla – decyduje stosunek liczby grup polarnych do rozmiaru części niepolarnej.'
    explanation: 'O rozpuszczalności witamin w wodzie (np. C, grupa B) albo w tłuszczach (A, D, E, K) decyduje proporcja fragmentów polarnych do niepolarnego szkieletu węglowodorowego.'
  - question: 'Ibuprofen ma wzór sumaryczny $\text{C}_{13}\text{H}_{18}\text{O}_2$, pierścień benzenowy i grupę karboksylową ($-\text{COOH}$). Dlaczego czysty ibuprofen słabo rozpuszcza się w wodzie?'
    options:
      - text: 'Ponieważ pojedynczej grupie $-\text{COOH}$ przeciwstawia się bardzo duży, $12$-węglowy fragment niepolarny (pierścień benzenowy i rozgałęzione grupy alkilowe).'
        correct: true
      - text: 'Ponieważ grupa karboksylowa $-\text{COOH}$ jest fragmentem niepolarnym.'
        feedback: 'Grupa $-\text{COOH}$ jest bardzo silnie polarna – w ibuprofenie przegrywa jedynie z powodu ogromnych rozmiarów części niepolarnej.'
      - text: 'Ponieważ ibuprofen zawiera wyłącznie wiązania potrójne $\text{C}\equiv\text{C}$.'
        feedback: 'Ibuprofen nie zawiera żadnych wiązań potrójnych – składa się z pierścienia benzenowego, łańcuchów alkilowych i grupy $-\text{COOH}$.'
    explanation: 'Podobnie jak w mentolu i kwasie stearynowym, w ibuprofenie ogromny fragment niepolarny ($12$ atomów $\text{C}$) zdecydowanie dominuje nad pojedynczą grupą polarną.'
```

## Podsumowanie

- Duże wzory leków i cząsteczek naturalnych czytamy **etapami**, wyszukując siedem znanych elementów: wiązania $\text{C}=\text{C}$ i $\text{C}\equiv\text{C}$, pierścień benzenowy, podstawniki halogenowe oraz grupy $-\text{OH}$, $-\text{COOH}$ i estrową ($-\text{COO}-$).
- Zamiana jednej grupy zmienia właściwości leku: **kwas salicylowy** (pierścień benzenowy + $-\text{COOH}$ + $-\text{OH}$) po zamianie $-\text{OH}$ na **grupę estrową** staje się **aspiryną** ($\text{C}_9\text{H}_8\text{O}_4$).
- **Nie każdy sześciokąt to pierścień benzenowy!** W **mentolu** pierścień jest nasycony (alkohol cykliczny), a w **limonenie** zawiera tylko jedno wiązanie $\text{C}=\text{C}$ (alken cykliczny z dwoma wiązaniami podwójnymi).
- Analiza grup funkcyjnych pozwala natychmiast przewidzieć rozpuszczalność. **Witamina C** ($4$ grupy $-\text{OH}$ na $6$ atomów $\text{C}$) rozpuszcza się w wodzie, a **ibuprofen**, **witamina E** ($29$ atomów $\text{C}$) i całkowicie niepolarny **beta-karoten** ($\text{C}_{40}\text{H}_{56}$) rozpuszczają się w tłuszczach.
