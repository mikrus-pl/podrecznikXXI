---
title: "Disacharydy (sacharoza, maltoza, laktoza) i polisacharydy (skrobia, celuloza): wiązanie glikozydowe i hydroliza"
requirements: ["XX.6", "XX.7", "XX.8"]
minutes: 50
status: recenzja
goals:
  - 'wskażesz rodzaj wiązania $O$-glikozydowego ($\alpha$-1,4, $\beta$-1,4, $\alpha$-1,2-$\beta$) w cząsteczkach maltozy, celobiozy, laktozy, sacharozy, skrobi i celulozy,'
  - 'wyjaśnisz na podstawie budowy, dlaczego maltoza, laktoza i celobioza są cukrami redukującymi, a sacharoza NIE wykazuje właściwości redukujących,'
  - 'zapiszesz równania hydrolizy kwasowej i enzymatycznej disacharydów i polisacharydów (w tym inwersji sacharozy) oraz zaprojektujesz doświadczalne potwierdzenie przebiegu hydrolizy,'
  - 'porównasz budowę, właściwości i reakcje skrobi (amyloza, amylopektyna, próba jodowa) oraz celulozy (wiązania wodorowe, brak trawienia, estryfikacja).'
keywords: [disacharydy, polisacharydy, wiązanie O-glikozydowe, maltoza, laktoza, celobioza, sacharoza, cukry redukujące, inwersja sacharozy, skrobia, amyloza, amylopektyna, celuloza, próba jodowa, nitroceluloza]
---

## Jeden detal w wiązaniu, który dzieli cukier z cukiernicy od cukru ze słodu

Maltoza i sacharoza mają dokładnie ten sam wzór sumaryczny $\text{C}_{12}\text{H}_{22}\text{O}_{11}$, identyczną masę molową ($342\ \text{g/mol}$) i niemal taką samą budowę dwóch złączonych pierścieni. A jednak w próbie Tollensa maltoza błyskawicznie pokrywa probówkę srebrnym lustrem, podczas gdy sacharoza pozostaje zupełnie obojętna! Z kolei skrobia i celuloza zbudowane są wyłącznie z reszt D-glukozy – pierwszą trawimy z każdego ziemniaka, a z drugiej robimy papier i bawełniane koszulki. Wszystko rozstrzyga **jeden mostek tlenowy – wiązanie $O$-glikozydowe**.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja rozwija wiedzę o dwucukrach i wielocukrach o konkretny typ wiązania glikozydowego, redukcyjność i reakcje chemiczne.'
tabs:
  - label: 'Dwucukry – podstawy'
    text: 'Sacharoza powstaje z połączenia cząsteczki glukozy i fruktozy z odszczepieniem cząsteczki wody ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$).'
    link: /lekcja/pp2025-sp-8-chemia/cukry-proste-i-dwucukry
    linkLabel: 'Wróć do dwucukrów (klasa VIII)'
  - label: 'Skrobia, celuloza i próba jodowa'
    text: 'Skrobia tworzy kleik i barwi płyn Lugola na granatowo, a celuloza buduje włókna roślinne i daje ujemną próbę jodową.'
    link: /lekcja/pp2025-sp-8-chemia/wielocukry-skrobia-celuloza-i-proba-jodowa
    linkLabel: 'Wróć do skrobi i celulozy (klasa VIII)'
```

## Wiązanie O-glikozydowe i budowa disacharydów

**Disacharydy (dwucukry)** powstają w reakcji kondensacji dwóch cyklicznych cząsteczek monosacharydów z odszczepieniem jednej cząsteczki wody:

$$
\text{C}_6\text{H}_{12}\text{O}_6 + \text{C}_6\text{H}_{12}\text{O}_6 \rightarrow \text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O}
$$

Pierścienie łączą się przez atom tlenu – powstaje **wiązanie $O$-glikozydowe** ($\text{C}-\text{O}-\text{C}$), w którego utworzeniu zawsze uczestniczy **anomeryczna grupa $-\text{OH}$** (półacetalowa lub półketalowa) przynajmniej jednego monosacharydu. Zobacz, jak powstaje taki mostek tlenowy w czterech disacharydach z lekcji:

```scene
model: chemia/glikozyd-disacharydy
title: Mostek tlenowy w czterech disacharydach
caption: 'Wzory Hawortha: atomy węgla to kółka z numerami, atomy H przy węglach pierścienia pominięto, gruba krawędź pierścienia jest bliżej nas. Przy wolnym węglu anomerycznym grupa –OH może mieć położenie α albo β – narysowano β.'
height: 520
markers: false
params: { cukier: maltoza, etap: 0, wniosek: true }
controls:
  - id: cukier
    label: Disacharyd
    type: choice
    options: [{ value: maltoza, label: maltoza }, { value: celobioza, label: celobioza }, { value: laktoza, label: laktoza }, { value: sacharoza, label: sacharoza }]
  - { id: etap, label: Etap, type: slider, min: 0, max: 1, step: 1, value: 0 }
steps:
  - title: Dwie cząsteczki glukozy
    text: 'Z lewej $\alpha$-D-glukopiranoza, z prawej druga cząsteczka D-glukopiranozy. Limonkowe są fragmenty, które przereagują: anomeryczna grupa $-\text{OH}$ przy C-1 pierwszej cząsteczki i atom H z grupy $-\text{OH}$ przy C-4 drugiej.'
    state: { cukier: maltoza, etap: 0 }
  - title: Maltoza – wiązanie α-1,4
    text: 'Grupa $-\text{OH}$ z C-1 i atom H odchodzą jako woda, a tlen z C-4 łączy oba pierścienie: C-1 – O – C-4. Mostek wychodzi z C-1 w dół, tak jak grupa $-\text{OH}$ anomeru $\alpha$ – to wiązanie $\alpha$-1,4-glikozydowe.'
    state: { cukier: maltoza, etap: 1 }
    focus: mostek
  - title: Bilans – C₁₂H₂₂O₁₁
    text: 'Dwie heksozy mają razem $\text{C}_{12}\text{H}_{24}\text{O}_{12}$. Po odejściu $\text{H}_2\text{O}$ zostaje $\text{C}_{12}\text{H}_{22}\text{O}_{11}$ ($M = 342\ \text{g/mol}$) – ten sam wzór mają wszystkie cztery disacharydy z lekcji.'
    state: { cukier: maltoza, etap: 1 }
    focus: bilans
  - title: Wolny węgiel anomeryczny
    text: 'Węgiel C-1 drugiej reszty (w obwódce) nadal ma grupę $-\text{OH}$ półacetalową. Ten pierścień może się otworzyć do formy łańcuchowej z grupą $-\text{CHO}$, dlatego maltoza redukuje odczynnik Tollensa i Trommera.'
    state: { cukier: maltoza, etap: 1 }
  - title: Celobioza – wiązanie β-1,4
    text: 'W $\beta$-D-glukopiranozie grupa $-\text{OH}$ przy C-1 jest w górę. Żeby mostek połączył ją z C-4, druga reszta musi być obrócona o $180^\circ$ – „do góry nogami”, z tlenem pierścienia z przodu. Tak samo co druga reszta leży w łańcuchu celulozy.'
    state: { cukier: celobioza, etap: 1 }
  - title: Laktoza
    text: 'Pierwsza reszta to $\beta$-D-galaktopiranoza – od glukozy różni się tylko grupą $-\text{OH}$ przy C-4, skierowaną w górę. Wiązanie jest $\beta$-1,4, a C-1 reszty glukozy zostaje wolny: laktoza też redukuje.'
    state: { cukier: laktoza, etap: 1 }
  - title: Sacharoza – wiązanie α-1,2-β
    text: 'Tu łączą się obie grupy anomeryczne: $-\text{OH}$ przy C-1 $\alpha$-D-glukopiranozy i $-\text{OH}$ przy C-2 $\beta$-D-fruktofuranozy (pierścień fruktozy narysowano obrócony, z C-2 po lewej). Oba węgle anomeryczne są zajęte, żaden pierścień nie może się otworzyć – sacharoza nie redukuje.'
    state: { cukier: sacharoza, etap: 1 }
  - title: Twoja kolej
    text: 'Przełączaj disacharydy i przesuwaj suwak etapów. Dla każdego wskaż, które atomy węgla łączy mostek tlenowy i czy zostaje wolny węgiel anomeryczny. Policz też wolne grupy $-\text{OH}$ w sacharozie.'
    state: { cukier: maltoza, etap: 0 }
parts:
  - id: pierwsza-reszta
    name: Pierwsza reszta
    text: 'Monosacharyd, którego anomeryczna grupa $-\text{OH}$ tworzy wiązanie glikozydowe: $\alpha$-D-glukopiranoza (maltoza, sacharoza), $\beta$-D-glukopiranoza (celobioza) albo $\beta$-D-galaktopiranoza (laktoza).'
  - id: druga-reszta
    name: Druga reszta
    text: 'D-glukopiranoza połączona przez tlen przy C-4 albo – w sacharozie – $\beta$-D-fruktofuranoza połączona przez anomeryczny C-2.'
  - id: mostek
    name: Wiązanie O-glikozydowe
    text: 'Mostek $\text{C}-\text{O}-\text{C}$ między pierścieniami. Zawsze bierze w nim udział węgiel anomeryczny co najmniej jednej reszty.'
  - id: woda
    name: Cząsteczka wody
    text: 'Grupa $-\text{OH}$ z węgla anomerycznego pierwszej reszty i atom H z grupy $-\text{OH}$ drugiej: $1\ \text{mol}\ \text{H}_2\text{O}$ na każde wiązanie glikozydowe.'
  - id: wegiel-anomeryczny
    name: Wolny węgiel anomeryczny
    text: 'C-1 reszty glukozy z grupą $-\text{OH}$ półacetalową – dzięki niemu maltoza, celobioza i laktoza są cukrami redukującymi.'
  - id: bilans
    name: Bilans
    text: '$\text{C}_6\text{H}_{12}\text{O}_6 + \text{C}_6\text{H}_{12}\text{O}_6 \rightarrow \text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O}$.'
```

## Cukry redukujące kontra nieredukujące – cztery kluczowe disacharydy

Aby disacharyd wykazywał **właściwości redukujące** (dawał dodatnią próbę Tollensa i Trommera) oraz ulegał mutarotacji, musi zawierać przynajmniej **jeden wolny węgiel anomeryczny z wolną (niezablokowaną) półacetalową grupą $-\text{OH}$**. Tylko wtedy ten drugi pierścień może w roztworze wodnym otworzyć się do formy łańcuchowej z wolną grupą aldehydową $-\text{CHO}$!

| Disacharyd | Budujące reszty monosacharydów | Typ wiązania $O$-glikozydowego | Wolny hydroksyl półacetalowy? | Czy jest cukrem redukującym? | Występowanie |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Maltoza** | $\alpha$-D-glukopiranoza + D-glukopiranoza | **$\alpha$-1,4** | **TAK** (przy C-1 drugiej reszty) | **TAK** (dodatni Tollens i Trommer) | słód, produkt trawienia skrobi |
| **Celobioza** | $\beta$-D-glukopiranoza + D-glukopiranoza | **$\beta$-1,4** | **TAK** (przy C-1 drugiej reszty) | **TAK** (dodatni Tollens i Trommer) | produkt częściowej hydrolizy celulozy |
| **Laktoza** | $\beta$-D-galaktopiranoza + D-glukopiranoza | **$\beta$-1,4** | **TAK** (przy C-1 reszty glukozy) | **TAK** (dodatni Tollens i Trommer) | mleko ssaków (cukier mlekowy) |
| **Sacharoza** | $\alpha$-D-glukopiranoza + $\beta$-D-fruktofuranoza | **$\alpha$-1,2-$\beta$** | **NIE** (oba węgle anomeryczne C-1 i C-2 zajęte!) | **NIE** (ujemny Tollens i Trommer!) | buraki cukrowe, trzcina cukrowa |

```callout
kind: uwaga
title: 'Pułapka maturalna: sacharoza z Cu(OH)₂ na zimno kontra na gorąco!'
text: |
  Sacharoza ma aż **$8$ wolnych (nieanomerycznych) grup hydroksylowych $-\text{OH}$**! Dlatego:
  - z $\text{Cu(OH)}_2$ **na zimno** daje wynik **DODATNI** – roztwarza niebieski osad i tworzy klarowny, **szafirowy roztwór** (jak glicerol i glukoza!);
  - z $\text{Cu(OH)}_2$ **na gorąco (próba Trommera)** daje wynik **UJEMNY** – brak ceglastoczerwonego osadu $\text{Cu}_2\text{O}$ (nie ma wolnej grupy półacetalowej, pierścień nie może się otworzyć do $-\text{CHO}$).
```

## Hydroliza sacharozy (inwersja) – obowiązkowe doświadczenie nr 42

Wiązanie $O$-glikozydowe jest trwałe w środowisku obojętnym i zasadowym, ale ulega rozbiciu (**hydrolizie**) pod wpływem ogrzewania z kwasem (kataliza $\text{H}^+$) albo działania swoistego enzymu (sacharazy / inwertazy):

$$
\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O} \xrightarrow{\text{H}^+,\ T\ \text{lub inwertaza}} \text{C}_6\text{H}_{12}\text{O}_6\ (\text{D-glukoza}) + \text{C}_6\text{H}_{12}\text{O}_6\ (\text{D-fruktoza})
$$

Proces ten nazywa się **inwersją sacharozy**, a otrzymaną równomolową mieszaninę glukozy i fruktozy (główny składnik miodu!) – **cukrem inwertowanym**. Skąd nazwa „inwersja”? Czysta sacharoza skręca płaszczyznę światła spolaryzowanego w prawo ($+66{,}5^\circ$). Po hydrolizie powstaje równomolowa mieszanina prawoskrętnej D-glukozy ($+52{,}7^\circ$) i silniej lewoskrętnej D-fruktozy ($-92{,}4^\circ$), więc wypadkowa skręcalność roztworu zmienia znak na **lewoskrętny** (ok. $-20^\circ$)!

```callout
kind: wskazowka
title: 'Jak doświadczalnie potwierdzić hydrolizę sacharozy w laboratorium?'
text: |
  1. Do probówki z wodnym roztworem sacharozy dodajemy kilka kropli rozcieńczonego kwasu ($\text{HCl}$ lub $\text{H}_2\text{SO}_4$) i ogrzewamy kilka minut we wrzącej łaźni wodnej.
  2. **Krok obowiązkowy (częsty błąd na maturze!):** po ostudzeniu musimy **zobojętnić kwas nadmiarem roztworu $\text{NaOH}$** (do wyraźnie zasadowego odczynu!), zanim dodamy $\text{CuSO}_4$ do próby Trommera. Bez zobojętnienia kwas roztworzyłby $\text{Cu(OH)}_2$ i próba by nie wyszła!
  3. Po dodaniu $\text{CuSO}_4$ i ogrzaniu pojawia się **ceglastoczerwony osad $\text{Cu}_2\text{O}$** (w przeciwieństwie do próby kontrolnej z nieogrzewaną z kwasem sacharozą) – dowód, że powstały redukujące monosacharydy (glukoza i fruktoza).
```

## Polisacharydy: skrobia i celuloza – budowa, właściwości i reakcje

**Polisacharydy (wielocukry)** to naturalne polimery kondensacyjne monosacharydów o wzorze ogólnym $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ (masa molowa jednego meru $\text{C}_6\text{H}_{10}\text{O}_5$ wynosi $162\ \text{g/mol}$). Oba kluczowe polisacharydy – **skrobia** i **celuloza** – zbudowane są wyłącznie z reszt D-glukopiranozy, a mimo to różnią się diametralnie właściwościami z powodu konfiguracji wiązania glikozydowego ($\alpha$ vs $\beta$). Najprościej zobaczyć to w próbie jodowej:

```scene
model: chemia/proba-jodowa-skrobia
title: Próba jodowa – helisa skrobi i proste łańcuchy celulozy
caption: 'Na spodeczku kropla płynu Lugola (roztworu jodu w wodnym roztworze KI) na próbce, w lupie kilka cząsteczek. Kształty są uproszczone i nie w skali.'
height: 500
markers: false
params: { probka: ziemniak, etap: 1, wniosek: true }
controls:
  - id: probka
    label: Próbka
    type: choice
    options: [{ value: ziemniak, label: ziemniak (skrobia) }, { value: wata, label: wata (celuloza) }, { value: cukier, label: cukier (sacharoza) }, { value: woda, label: woda (kontrola) }]
steps:
  - title: Skrobia – łańcuch zwinięty w helisę
    text: 'Kropla płynu Lugola na ziemniaku ciemnieje do granatowoczarnej. W lupie łańcuch amylozy: wiązania $\alpha$-1,4 ustawiają kolejne reszty glukozy pod stałym kątem, więc łańcuch zwija się w helisę z kanałem w środku.'
    state: { probka: ziemniak, etap: 1 }
    focus: skrobia
  - title: Jod w kanale helisy
    text: 'Cząsteczki $\text{I}_2$ wsuwają się do kanału i układają w rzędzie – tak ułożony jod pochłania światło inaczej niż w roztworze, stąd granatowa barwa. Po ogrzaniu helisa się rozluźnia i barwa znika.'
    state: { probka: ziemniak, etap: 1 }
    focus: jod
  - title: Celuloza – proste łańcuchy
    text: 'W celulozie wiązania $\beta$-1,4 i co druga reszta obrócona o $180^\circ$ (jak w celobiozie) dają proste łańcuchy, ułożone ciasno obok siebie. Nie ma kanału dla jodu: barwa zostaje żółtobrunatna.'
    state: { probka: wata, etap: 1 }
    focus: celuloza
  - title: Małe cząsteczki cukrów
    text: 'Sacharoza (tak samo maltoza i glukoza) to małe cząsteczki – nie tworzą helisy i nie zatrzymują jodu. Dlatego próba jodowa staje się ujemna, gdy skrobia ulegnie całkowitej hydrolizie.'
    state: { probka: cukier, etap: 1 }
  - title: Twoja kolej
    text: 'Wybierz próbkę, przewidź wynik i sprawdź go przyciskiem **Dodaj płyn Lugola**. Z którą próbką porównujesz barwę, żeby ocenić wynik?'
    state: { probka: wata, etap: 0 }
parts:
  - id: probka
    name: Badana próbka
    text: 'Plasterek ziemniaka, wata bawełniana, cukier albo sama woda – na białym spodeczku.'
  - id: zakraplacz
    name: Płyn Lugola
    text: 'Roztwór jodu $\text{I}_2$ w wodnym roztworze $\text{KI}$, barwa żółtobrunatna.'
  - id: plama
    name: Kropla na próbce
    text: 'Granatowoczarna – w próbce jest skrobia; żółtobrunatna – skrobi nie ma.'
  - id: skrobia
    name: Łańcuch amylozy
    text: 'Reszty $\alpha$-D-glukozy połączone wiązaniami $\alpha$-1,4, zwinięte w helisę z wąskim kanałem w środku.'
  - id: celuloza
    name: Łańcuchy celulozy
    text: 'Reszty $\beta$-D-glukozy połączone wiązaniami $\beta$-1,4: łańcuchy proste, nierozgałęzione, ułożone równolegle.'
  - id: jod
    name: Cząsteczki jodu
    text: 'W skrobi wsuwają się do kanału helisy, w innych próbkach zostają w roztworze.'
  - id: wynik
    name: Wynik próby
    text: 'Porównanie barwy przed i po dodaniu płynu Lugola oraz wniosek.'
```

| Cecha | Skrobia | Celuloza |
| :--- | :--- | :--- |
| **Funkcja biologiczna** | Materiał zapasowy roślin (ziarna zbóż, bulwy ziemniaków). | Materiał budulcowy ścian komórkowych roślin (drewno, bawełna, len). |
| **Monomer i typ wiązań** | Reszty **$\alpha$-D-glukopiranozy**: mieszanina ok. $20\%$ **amylozy** (nierozgałęzione łańcuchy, wiązania **$\alpha$-1,4**, zwinięte w helisę) i ok. $80\%$ **amylopektyny** (rozgałęzione łańcuchy: wiązania **$\alpha$-1,4** i w rozgałęzieniach **$\alpha$-1,6**). | Reszty **$\beta$-D-glukopiranozy**: wyłącznie proste, nierozgałęzione łańcuchy połączone wiązaniami **$\beta$-1,4** (co druga reszta obrócona o $180^\circ$). |
| **Oddziaływania i struktura** | Łańcuchy amylozy zwinięte w pustą w środku spiralę (helisę). | Równoległe, sztywne łańcuchy spięte gęstą siecią **międzyłańcuchowych wiązań wodorowych** $\rightarrow$ wytrzymałe włókna. |
| **Zachowanie wobec wody** | Nierozpuszczalna w zimnej wodzie; w gorącej tworzy **kleik skrobiowy** (roztwór koloidalny). | Całkowicie **nierozpuszczalna** w wodzie zimnej i gorącej oraz w typowych rozpuszczalnikach organicznych. |
| **Próba jodowa ($\text{I}_2/\text{KI}$)** | **DODATNIA** – intensywne **granatowoczarne** (niebieskofioletowe) zabarwienie (cząsteczki $\text{I}_2$ wsuwają się w kanał helisy amylozy; po ogrzaniu helisa się rozwija i barwa znika, po ostudzeniu wraca!). | **UJEMNA** – brak tunelu helikalnego, pozostaje żółtobrunatna barwa płynu Lugola. |
| **Właściwości redukujące** | **Praktycznie brak** (ujemny Tollens i Trommer). | **Brak** (ujemny Tollens i Trommer). |
| **Trawienie przez człowieka** | Trawiona przez enzymy (amylazy śliny i trzustki): $\text{skrobia} \to \text{dekstryny} \to \text{maltoza} \to \alpha\text{-D-glukoza}$. | **Nie jest trawiona** (brak celulaz rozrywających wiązania $\beta$-1,4) – pełni ważną rolę jako błonnik pokarmowy. |

*(Warto dodać, że zwierzęcym odpowiednikiem skrobi jest **glikogen** magazynowany w wątrobie i mięśniach – zbudowany podobnie do amylopektyny z reszt $\alpha$-D-glukozy, ale jeszcze gęściej rozgałęziony wiązaniami $\alpha$-1,6.)*

### Hydroliza skrobi i reakcje estryfikacji celulozy

- **Hydroliza kwasowa skrobi** (lub celulozy w ostrzejszych warunkach):

$$
(\text{C}_6\text{H}_{10}\text{O}_5)_n + n\,\text{H}_2\text{O} \xrightarrow{\text{H}^+,\ T} n\,\text{C}_6\text{H}_{12}\text{O}_6
$$

Postęp hydrolizy skrobi łatwo śledzić w probówce: na początku próba jodowa jest dodatnia, a Trommera ujemna; po pełnej hydrolizie próba jodowa staje się **ujemna**, a próba Trommera (po zobojętnieniu kwasu!) staje się **dodatnia**.

- **Estryfikacja celulozy:** w każdym merze celulozy $(\text{C}_6\text{H}_{10}\text{O}_5)_n$ pozostają **trzy wolne grupy hydroksylowe $-\text{OH}$** (przy C-2, C-3 i C-6), dlatego wzór celulozy zapisuje się często jako $[\text{C}_6\text{H}_7\text{O}_2(\text{OH})_3]_n$. Reagują one z kwasami nieorganicznymi i organicznymi, tworząc cenne estry:
  - z mieszaniną nitrującą (stęż. $\text{HNO}_3$ / stęż. $\text{H}_2\text{SO}_4$) powstaje **triazotan(V) celulozy** (potocznie „nitroceluloza” – uwaga: chemicznie jest to **ester**, a nie związek nitrowy! Stosowany jako bawełna strzelnicza i dawniej w lakierach oraz taśmie filmowej):

$$
[\text{C}_6\text{H}_7\text{O}_2(\text{OH})_3]_n + 3n\,\text{HNO}_3 \xrightarrow{\text{stęż. H}_2\text{SO}_4} [\text{C}_6\text{H}_7\text{O}_2(\text{ONO}_2)_3]_n + 3n\,\text{H}_2\text{O}
$$

  - z bezwodnikiem octowym (lub kwasem octowym) powstaje **trioctan celulozy**, z którego przędzie się niepalny jedwab octanowy oraz produkuje membrany filtracyjne.

## Przykłady obliczeniowe i problemowe krok po kroku

```derivation
title: 'Przykład 1 – Obliczanie masy glukozy otrzymanej z hydrolizy skrobi'
intro: 'Poddano hydrolizie kwasowej $81{,}0\ \text{g}$ czystej skrobi. Oblicz masę otrzymanej D-glukozy, jeżeli reakcja przebiegła z wydajnością $W = 80\%$. ($M_{\text{C}} = 12\ \text{g/mol}$, $M_{\text{H}} = 1\ \text{g/mol}$, $M_{\text{O}} = 16\ \text{g/mol}$).'
task: 'm(\text{C}_6\text{H}_{12}\text{O}_6)\text{ z }81{,}0\ \text{g}\text{ skrobi }(W = 80\%) = ?'
idea: 'Z $1\ \text{mol}$ merów skrobi ($\text{C}_6\text{H}_{10}\text{O}_5$, $M = 162\ \text{g/mol}$) teoretycznie powstaje $1\ \text{mol}$ glukozy ($M = 180\ \text{g/mol}$). Zauważ, że masa produktu teoretycznego jest większa od masy skrobi, bo dołącza się woda!'
steps:
  - eq: '(\text{C}_6\text{H}_{10}\text{O}_5)_n + n\,\text{H}_2\text{O} \xrightarrow{\text{H}^+,\ T} n\,\text{C}_6\text{H}_{12}\text{O}_6'
    op: 'Obliczamy masę molową jednego meru skrobi i liczbę moli merów w $81{,}0\ \text{g}$'
  - eq: 'M(\text{C}_6\text{H}_{10}\text{O}_5) = 6 \cdot 12 + 10 \cdot 1 + 5 \cdot 16 = 162\ \frac{\text{g}}{\text{mol}}'
    op: 'Wyznaczamy liczbę moli merów'
  - eq: 'n_{\text{merów}} = \frac{81{,}0\ \text{g}}{162\ \text{g/mol}} = 0{,}50\ \text{mol}'
    op: 'Uwzględniamy wydajność $80\%$ i przeliczamy liczbę moli glukozy na gramy ($M = 180\ \text{g/mol}$)'
  - eq: 'n_{\text{rzecz}}(\text{glukozy}) = 0{,}50\ \text{mol} \cdot 0{,}80 = 0{,}40\ \text{mol}'
    op: 'Obliczamy masę otrzymanej glukozy'
  - eq: 'm(\text{glukozy}) = 0{,}40\ \text{mol} \cdot 180\ \frac{\text{g}}{\text{mol}} = 72{,}0\ \text{g}'
final: 'm(\text{C}_6\text{H}_{12}\text{O}_6) = 72{,}0\ \text{g}'
```

```derivation
title: 'Przykład 2 – Próba Trommera po całkowitej hydrolizie sacharozy'
intro: 'Próbkę $17{,}1\ \text{g}$ czystej sacharozy ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$, $M = 342\ \text{g/mol}$) poddano całkowitej hydrolizie kwasowej. Następnie mieszaninę poreakcyjną zalkalizowano nadmiarem $\text{NaOH}$ i ogrzano z nadmiarem świeżo strąconego $\text{Cu(OH)}_2$. Oblicz maksymalną masę ceglastoczerwonego osadu $\text{Cu}_2\text{O}$ ($M_{\text{Cu}} = 63{,}5\ \text{g/mol}$, $M_{\text{O}} = 16\ \text{g/mol}$).'
task: 'm(\text{Cu}_2\text{O})\text{ po hydrolizie }17{,}1\ \text{g}\text{ sacharozy} = ?'
idea: 'Pamiętaj o kluczowej pułapce: z $1\ \text{mol}$ sacharozy powstaje $1\ \text{mol}$ D-glukozy ORAZ $1\ \text{mol}$ D-fruktozy – w zasadowym środowisku próby Trommera redukują OBA monosacharydy, dając razem $2\ \text{mol}\ \text{Cu}_2\text{O}$!'
steps:
  - eq: 'n(\text{sacharozy}) = \frac{17{,}1\ \text{g}}{342\ \text{g/mol}} = 0{,}050\ \text{mol}'
    op: 'Z równania hydrolizy wyznaczamy łączną liczbę moli monosacharydów redukujących'
  - eq: 'n(\text{glukozy}) + n(\text{fruktozy}) = 0{,}050\ \text{mol} + 0{,}050\ \text{mol} = 0{,}10\ \text{mol}'
    op: 'Każdy $1\ \text{mol}$ heksozy redukującej daje w próbie Trommera $1\ \text{mol}\ \text{Cu}_2\text{O}$'
    why: 'Z równania $\text{R}-\text{CHO} + 2\,\text{Cu(OH)}_2 \to \text{R}-\text{COOH} + \text{Cu}_2\text{O}\downarrow + 2\,\text{H}_2\text{O}$ wynika stosunek $1\ \text{mol cukru} : 1\ \text{mol }\text{Cu}_2\text{O}$; fruktoza w zasadowym roztworze enolizuje do aldoz i reaguje w tym samym stosunku.'
  - eq: 'n(\text{Cu}_2\text{O}) = 0{,}10\ \text{mol},\qquad M(\text{Cu}_2\text{O}) = 2 \cdot 63{,}5 + 16 = 143\ \frac{\text{g}}{\text{mol}}'
    op: 'Obliczamy masę osadu tlenku miedzi(I)'
  - eq: 'm(\text{Cu}_2\text{O}) = 0{,}10\ \text{mol} \cdot 143\ \frac{\text{g}}{\text{mol}} = 14{,}3\ \text{g}'
final: 'm(\text{Cu}_2\text{O}) = 14{,}3\ \text{g}'
```

```derivation
title: 'Przykład 3 – Stechiometria estryfikacji celulozy do triazotanu(V) celulozy'
intro: 'Oblicz maksymalną masę triazotanu(V) celulozy $[\text{C}_6\text{H}_7\text{O}_2(\text{ONO}_2)_3]_n$, jaką można otrzymać z $16{,}2\ \text{g}$ czystej, bezwodnej waty bawełnianej (celulozy).'
task: 'm([\text{C}_6\text{H}_7\text{O}_2(\text{ONO}_2)_3]_n)\text{ z }16{,}2\ \text{g}\text{ celulozy} = ?'
idea: 'Porównaj masę molową jednego meru celulozy ($162\ \text{g/mol}$) z masą molową jednego meru triazotanu(V) celulozy (zamiana trzech atomów $\text{H}$ na trzy grupy $-\text{NO}_2$).'
steps:
  - eq: 'n_{\text{merów celulozy}} = \frac{16{,}2\ \text{g}}{162\ \text{g/mol}} = 0{,}10\ \text{mol}'
    op: 'Obliczamy masę molową meru estru $\text{C}_6\text{H}_7\text{O}_2(\text{ONO}_2)_3 = \text{C}_6\text{H}_7\text{N}_3\text{O}_{11}$'
  - eq: 'M(\text{meru estru}) = 6 \cdot 12 + 7 \cdot 1 + 3 \cdot 14 + 11 \cdot 16 = 72 + 7 + 42 + 176 = 297\ \frac{\text{g}}{\text{mol}}'
    op: 'Ponieważ stosunek molowy merów wynosi $1:1$, mnożymy $0{,}10\ \text{mol}$ przez $297\ \text{g/mol}$'
  - eq: 'm(\text{estru}) = 0{,}10\ \text{mol} \cdot 297\ \frac{\text{g}}{\text{mol}} = 29{,}7\ \text{g}'
final: 'm(\text{triazotanu(V) celulozy}) = 29{,}7\ \text{g}'
```

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Odróżnianie roztworów maltozy, sacharozy i kleiku skrobiowego'
prompt: 'W trzech nieoznakowanych probówkach znajdują się: roztwór maltozy, roztwór sacharozy oraz kleik skrobiowy. Zaprojektuj dwuetapowe doświadczenie z użyciem płynu Lugola ($\text{I}_2/\text{KI}$) i próby Tollensa (lub Trommera), pozwalające jednoznacznie zidentyfikować wszystkie trzy substancje.'
hint: 'Płyn Lugola wskaże skrobię, a próba redukcyjna odróżni redukującą maltozę od nieredukującej sacharozy.'
idea: 'Każda z trzech substancji daje inną parę wyników wobec płynu Lugola i odczynnika Tollensa.'
steps:
  - eq: '\text{Etap 1: }\text{I}_2/\text{KI} \rightarrow \text{granatowoczarne zabarwienie} \implies \text{skrobia}'
    op: 'Do dwóch pozostałych roztworów (maltozy i sacharozy) dodajemy odczynnik Tollensa i ogrzewamy'
  - eq: '\text{Etap 2: próba Tollensa} \rightarrow \text{lustro srebrne} \implies \text{maltoza};\quad \text{brak zmian} \implies \text{sacharoza}'
final: '\text{Skrobia: (+) Lugol;\quad Maltoza: (-) Lugol, (+) Tollens;\quad Sacharoza: (-) Lugol, (-) Tollens}'
```

```reveal
title: 'Ćwiczenie 2 – Dlaczego laktoza redukuje, a sacharoza nie?'
prompt: 'Wyjaśnij zwięźle na poziomie budowy cząsteczkowej, dlaczego laktoza (zbudowana z $\beta$-D-galaktopiranozy i D-glukopiranozy) daje dodatni wynik próby Trommera, natomiast sacharoza (zbudowana z $\alpha$-D-glukopiranozy i $\beta$-D-fruktofuranozy) daje wynik ujemny.'
hint: 'Porównaj numery atomów węgla zaangażowanych w wiązanie $O$-glikozydowe w obu disacharydach.'
idea: 'Sprawdź, w którym z nich pozostaje wolna anomeryczna grupa $-\text{OH}$ umożliwiająca otwarcie pierścienia do formy łańcuchowej z grupą $-\text{CHO}$.'
steps:
  - eq: '\text{Laktoza (wiązanie }\beta\text{-1,4): węgiel anomeryczny C-1 reszty glukozy jest WOLNY}'
    op: 'Pierścień reszty glukozy otwiera się odwracalnie w roztworze do formy łańcuchowej z grupą $-\text{CHO}$'
  - eq: '\text{Sacharoza (wiązanie }\alpha\text{-1,2-}\beta\text{): oba węgle anomeryczne (C-1 glukozy i C-2 fruktozy) są ZABLOKOWANE}'
final: '\text{Laktoza ma wolny hydroksyl półacetalowy (redukuje); sacharoza ma oba zablokowane (nie redukuje)}'
```

```reveal
title: 'Ćwiczenie 3 – Kontrola postępu hydrolizy skrobi'
prompt: 'Uczeń ogrzewał kleik skrobiowy z rozcieńczonym kwasem solnym i co $5$ minut pobierał dwie próbki do badania: jedną badał płynem Lugola, a drugą (po zobojętnieniu $\text{NaOH}$) poddawał próbie Trommera. Opisz, jak zmieniały się obserwacje od początku aż do całkowitego zakończenia hydrolizy.'
hint: 'Na starcie w kolbie jest sama skrobia, a na końcu wyłącznie D-glukoza.'
idea: 'W miarę rozpadu wiązań $\alpha$-1,4 i $\alpha$-1,6 zanika helisa amylozy (zanika barwa z jodem), a przybywa wolnych cząsteczek redukującej glukozy (pojawia się $\text{Cu}_2\text{O}$).'
steps:
  - eq: '\text{Początek (t = 0): płyn Lugola} \rightarrow \text{granatowy (+);\quad próba Trommera} \rightarrow \text{brak }\text{Cu}_2\text{O}\ (-)'
    op: 'W trakcie hydrolizy powstają krótsze dekstryny, maltoza i glukoza – barwa z jodem przechodzi od granatowej przez czerwonobrunatną do zaniku'
  - eq: '\text{Koniec hydrolizy: płyn Lugola} \rightarrow \text{żółtobrunatny (-);\quad próba Trommera} \rightarrow \text{ceglastoczerwony }\text{Cu}_2\text{O}\ (+)'
final: '\text{Zanik dodatniej próby jodowej i pojawienie się dodatniej próby Trommera potwierdzają pełną hydrolizę}'
```

## Utrwalenie pojęć

```match
title: 'Dopasuj cukier złożony do jego wiązania i właściwości'
pairs:
  - left: 'Maltoza'
    right: 'Dwie reszty D-glukozy, wiązanie $\alpha$-1,4; cukier redukujący'
  - left: 'Laktoza'
    right: 'D-galaktoza i D-glukoza, wiązanie $\beta$-1,4; cukier redukujący'
  - left: 'Sacharoza'
    right: '$\alpha$-D-glukoza i $\beta$-D-fruktoza, wiązanie $\alpha$-1,2-$\beta$; cukier nieredukujący'
  - left: 'Skrobia (amyloza)'
    right: 'Helikalny łańcuch $\alpha$-D-glukozy ($\alpha$-1,4); daje granatową próbę z $\text{I}_2/\text{KI}$'
  - left: 'Celuloza'
    right: 'Liniowe łańcuchy $\beta$-D-glukozy ($\beta$-1,4) spięte wiązaniami wodorowymi; ujemna próba jodowa'
```

```flashcards
title: 'Fiszki – disacharydy i polisacharydy'
cards:
  - front: 'Dlaczego sacharoza daje szafirowy roztwór z $\text{Cu(OH)}_2$ na zimno, ale nie daje osadu $\text{Cu}_2\text{O}$ na gorąco?'
    back: 'Ma $8$ wolnych grup $-\text{OH}$ (stąd kompleks szafirowy na zimno), ale oba jej węgle anomeryczne są zablokowane w wiązaniu $\alpha$-1,2-$\beta$ (brak właściwości redukujących).'
  - front: 'Czym jest cukier inwertowany?'
    back: 'Równomolową mieszaniną D-glukozy i D-fruktozy otrzymaną w wyniku hydrolizy sacharozy (zmienia znak skręcalności optycznej z dodatniego na ujemny).'
  - front: 'Czym różni się budowa amylozy od amylopektyny w skrobi?'
    back: 'Amyloza jest nierozgałęziona (tylko wiązania $\alpha$-1,4, tworzy helisę), a amylopektyna jest rozgałęziona (wiązania $\alpha$-1,4 oraz $\alpha$-1,6 w miejscach rozgałęzień).'
  - front: 'Dlaczego ludzie nie trawią celulozy, choć trawią skrobię?'
    back: 'Ludzkie enzymy trawienne (amylazy) hydrolizują wyłącznie wiązania $\alpha$-glikozydowe (skrobia), a nie rozpoznają wiązań $\beta$-1,4-glikozydowych obecnych w celulozie.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – wiązanie glikozydowe, disacharydy i polisacharydy'
questions:
  - question: 'Który zestaw zawiera **wyłącznie cukry redukujące** (dające dodatni wynik próby Tollensa i Trommera)?'
    options:
      - text: 'D-glukoza, D-fruktoza, maltoza, laktoza'
        correct: true
      - text: 'D-glukoza, sacharoza, maltoza, celobioza'
        feedback: 'Sacharoza jest cukrem nieredukującym – oba jej węgle anomeryczne są związane w wiązaniu $\alpha$-1,2-$\beta$.'
      - text: 'D-glukoza, laktoza, skrobia, celuloza'
        feedback: 'Polisacharydy (skrobia i celuloza) nie dają dodatnich prób Tollensa i Trommera.'
      - text: 'maltoza, sacharoza, laktoza, skrobia'
        feedback: 'Zarówno sacharoza, jak i skrobia dają ujemny wynik prób redukcyjnych.'
    explanation: 'Monosacharydy (glukoza, fruktoza) oraz disacharydy z wolnym hydroksylem półacetalowym (maltoza, laktoza, celobioza) są cukrami redukującymi.'
  - question: 'Jakie wiązanie łączy reszty monosacharydowe w cząsteczce **sacharozy**?'
    options:
      - text: 'wiązanie $\alpha$-1,2-$\beta$-$O$-glikozydowe między $\alpha$-D-glukopiranozą i $\beta$-D-fruktofuranozą'
        correct: true
      - text: 'wiązanie $\alpha$-1,4-$O$-glikozydowe między dwiema resztami D-glukopiranozy'
        feedback: 'To budowa maltozy, a nie sacharozy.'
      - text: 'wiązanie $\beta$-1,4-$O$-glikozydowe między D-galaktopiranozą i D-glukopiranozą'
        feedback: 'To budowa laktozy, a nie sacharozy.'
      - text: 'wiązanie $\beta$-1,4-$O$-glikozydowe między dwiema resztami D-glukopiranozy'
        feedback: 'To budowa celobiozy, a nie sacharozy.'
    explanation: 'W sacharozie mostek tlenowy łączy anomeryczny C-1 $\alpha$-D-glukopiranozy z anomerycznym C-2 $\beta$-D-fruktofuranozy.'
  - question: 'Dlaczego przed wykonaniem próby Trommera na produkcie kwasowej hydrolizy sacharozy trzeba dodać nadmiar roztworu $\text{NaOH}$?'
    options:
      - text: 'Aby zobojętnić kwas użyty jako katalizator hydrolizy i zapewnić środowisko zasadowe niezbędne do strącenia $\text{Cu(OH)}_2$ i redukcji.'
        correct: true
      - text: 'Ponieważ dopiero $\text{NaOH}$ rozrywa wiązanie $O$-glikozydowe w sacharozie.'
        feedback: 'Wiązania $O$-glikozydowe są trwałe w zasadach – hydrolizę katalizuje właśnie kwas (jony $\text{H}^+$), a nie $\text{NaOH}$!'
      - text: 'Aby utlenić fruktozę do dwutlenku węgla i zostawić samą glukozę.'
        feedback: '$\text{NaOH}$ nie spala fruktozy do $\text{CO}_2$, lecz zobojętnia kwas i tworzy środowisko próby Trommera.'
      - text: 'Aby strącić skrobię i oddzielić ją od roztworu.'
        feedback: 'W hydrolizie sacharozy nie powstaje skrobia – powstają wyłącznie D-glukoza i D-fruktoza.'
    explanation: 'W środowisku kwasowym wodorotlenek miedzi(II) natychmiast uległby roztworzeniu ($\text{Cu(OH)}_2 + 2\,\text{H}^+ \to \text{Cu}^{2+} + 2\,\text{H}_2\text{O}$), uniemożliwiając zajście próby Trommera.'
  - question: 'Co odpowiada za wysoką wytrzymałość mechaniczną i nierozpuszczalność włókien **celulozy** w wodzie?'
    options:
      - text: 'Liniowy układ łańcuchów połączonych wiązaniami $\beta$-1,4-$O$-glikozydowymi, umożliwiający tworzenie gęstej sieci międzyłańcuchowych wiązań wodorowych.'
        correct: true
      - text: 'Silne rozgałęzienia łańcucha poprzez wiązania $\alpha$-1,6 oraz brak wolnych grup $-\text{OH}$.'
        feedback: 'Wiązania $\alpha$-1,6 występują w amylopektynie i glikogenie, a celuloza jest nierozgałęziona i ma $3$ wolne grupy $-\text{OH}$ w każdym merze.'
      - text: 'Obecność kowalencyjnych mostków disiarczkowych $-\text{S}-\text{S}-$ między łańcuchami.'
        feedback: 'Celuloza nie zawiera siarki – jej skład to wyłącznie $\text{C}$, $\text{H}$ i $\text{O}$.'
      - text: 'Zwinięcie łańcucha w pustą w środku spiralę wiążącą cząsteczki jodu.'
        feedback: 'Helisę wiążącą jod tworzy amyloza (składnik skrobi), a nie celuloza.'
    explanation: 'Geometria wiązań $\beta$-1,4 prostuje łańcuchy celulozy w sztywne wstęgi układające się równolegle i spięte tysiącami wiązań wodorowych.'
  - question: 'Do jakiej klasy związków chemicznych należy produkt całkowitego działania mieszaniny nitrującej ($\text{HNO}_3/\text{H}_2\text{SO}_4$) na celulozę – tzw. bawełna strzelnicza $[\text{C}_6\text{H}_7\text{O}_2(\text{ONO}_2)_3]_n$?'
    options:
      - text: 'do estrów nieorganicznych (triazotan(V) celulozy)'
        correct: true
      - text: 'do aromatycznych związków nitrowych (wiązanie $\text{C}-\text{NO}_2$)'
        feedback: 'Mimo potocznej nazwy „nitroceluloza”, produkt ma wiązania estrowe $\text{C}-\text{O}-\text{NO}_2$, a nie nitrowe $\text{C}-\text{NO}_2$!'
      - text: 'do poliamidów'
        feedback: 'Poliamidy (jak nylon) zawierają wiązania amidowe $-\text{CO}-\text{NH}-$, których tu nie ma.'
      - text: 'do soli amoniowych'
        feedback: 'Celuloza nie ma grup zasadowych $-\text{NH}_2$, więc nie tworzy soli amoniowych.'
    explanation: 'Reakcja grup $-\text{OH}$ alkoholu (celulozy) z tlenowym kwasem nieorganicznym ($\text{HNO}_3$) jest estryfikacją prowadzącą do estru – azotanu(V) celulozy.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Wiązanie $O$-glikozydowe** łączy pierścienie cukrów przez mostek tlenowy: **maltoza** ($\alpha$-1,4), **celobioza** ($\beta$-1,4), **laktoza** ($\beta$-1,4) i **sacharoza** ($\alpha$-1,2-$\beta$).
  - **Maltoza, laktoza i celobioza są cukrami redukującymi** (mają wolną półacetalową grupę $-\text{OH}$), natomiast **sacharoza NIE jest redukująca** (oba węgle anomeryczne C-1 i C-2 są zablokowane), choć nadal tworzy szafirowy kompleks z $\text{Cu(OH)}_2$ na zimno.
  - Kwasowa lub enzymatyczna hydroliza sacharozy (**inwersja**) daje równomolową mieszaninę D-glukozy i D-fruktozy (cukier inwertowany), dającą już dodatnią próbę Trommera (po zobojętnieniu kwasu!).
  - **Skrobia** (amyloza $\alpha$-1,4 + amylopektyna $\alpha$-1,4 i $\alpha$-1,6) tworzy kleik i barwi $\text{I}_2/\text{KI}$ na granatowo, natomiast **celuloza** (liniowe łańcuchy $\beta$-1,4 spięte wiązaniami wodorowymi) tworzy nierozpuszczalne włókna, nie daje próby jodowej i ulega estryfikacji (m.in. do triazotanu(V) celulozy).
```
