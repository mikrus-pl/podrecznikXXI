---
title: "Powtórka maturalna klasy IV: związki tlenowe i azotowe, biopolimery, cukry i zielona chemia"
requirements: ["XV.2", "XV.3", "XVI.3", "XVI.6", "XVI.8", "XVII.3", "XVII.6", "XVII.8", "XVIII.3", "XVIII.7", "XVIII.9", "XIX.3", "XX.3", "XX.7", "XXI.4", "XXII.4"]
minutes: 60
status: recenzja
goals:
  - 'zestawisz w jednej tabeli dziewięć najważniejszych prób charakterystycznych chemii organicznej i bezbłędnie wskażesz wyjątki oraz pułapki maturalne,'
  - 'rozwiążesz cztery przekrojowe zadania maturalne obejmujące równowagę estryfikacji, punkt pI i hydrolizę peptydu, cukry redukujące kontra nieredukujące oraz ciąg przemian z ekonomią atomową,'
  - 'połączysz wiedzę z działów XV–XXII (związki karbonylowe, kwasy i hydroksykwasy, estry i mydła, aminy, aminokwasy, białka, cukry, fermentacja i zielona chemia),'
  - 'sprawdzisz swoją gotowość do arkusza maturalnego CKE w 8-pytaniowym sprawdzianie przekrojowym.'
keywords: [powtórka maturalna, próby charakterystyczne, próba Tollensa, próba Trommera, próba biuretowa, próba ksantoproteinowa, próba jodowa, równowaga estryfikacji, punkt izoelektryczny, cukry redukujące, ekonomia atomowa]
---

## Jeden arkusz, osiem działów – synteza chemii klasy IV przed maturą

Na egzaminie maturalnym zadania z chemii organicznej rzadko sprawdzają jeden izolowany dział. Jedno polecenie potrafi połączyć ciąg przemian od etenu do estru, pytanie o przesunięcie stanu równowagi, identyfikację nieoznakowanych probówek (z kwasem mrówkowym, fruktozą, sacharozą i dipeptydem!) oraz ocenę zgodności syntezy z zieloną chemią. Ta lekcja zbiera wszystkie nici klasy IV (działy XV–XXII) w jedną przejrzystą mapę prób, pułapek i wzorcowych zadań egzaminacyjnych.

```recap
title: 'Szybkie powroty do wcześniejszych podsumowań'
prompt: 'Jeśli w trakcie powtórki poczujesz potrzebę przypomnienia podstawowych mechanizmów z niższych klas, skorzystaj z tych lekcji.'
tabs:
  - label: 'Chemia organiczna w życiu (klasa III)'
    text: 'Paliwa, polimery, alkohole, estry, tłuszcze, mydła, leki i używki w jednym zwięzłym przeglądzie.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/powtorka-chemia-organiczna-w-zyciu
    linkLabel: 'Otwórz powtórkę klasy III'
  - label: 'Substancje biologiczne (klasa VIII)'
    text: 'Podstawy o tłuszczach, aminokwasach, białkach i cukrach – dobry punkt odniesienia dla szczegółów rozszerzonych.'
    link: /lekcja/pp2025-sp-8-chemia/powtorka-substancje-biologiczne
    linkLabel: 'Otwórz powtórkę biologiczną'
  - label: 'Kwaśne opady i atmosfera (klasa I)'
    text: 'Mechanizmy zakwaszania opadów przez $\text{SO}_2$ i $\text{NO}_x$ oraz rola $\text{CO}_2$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/kwasne-opady-i-zakwaszanie-oceanow
    linkLabel: 'Otwórz lekcję o kwaśnych opadach'
```

## Przypomnij sobie w obrazie

Dwa modele z lekcji klasy IV. W każdym najpierw przypomnij sobie zasadę, potem sprawdź się: w krokach z pytaniem wynik jest zakryty – odpowiedz, zanim przejdziesz dalej.

```scene
model: chemia/aminokwas-jon-obojnaczy-i-pi
title: Aminokwas w polu elektrycznym
caption: 'U góry forma, której jest najwięcej, w środku udział form w zależności od pH, na dole pasek bibuły do elektroforezy (długość przesunięcia umowna).'
height: 520
markers: false
params: { aminokwas: ala, ph: 6.02, wniosek: true }
controls:
  - id: aminokwas
    label: Aminokwas
    type: choice
    options: [{ value: ala, label: alanina }, { value: asp, label: kwas asparaginowy }, { value: lys, label: lizyna }]
  - { id: ph, label: pH roztworu, type: slider, min: 0, max: 14, step: 0.01, value: 6.02 }
steps:
  - title: 'Przypomnij: punkt izoelektryczny'
    text: 'W $\text{pH} = \text{pI}$ alaniny ($6{,}02$) prawie wszystkie drobiny to jony obojnacze. Średni ładunek wynosi zero, więc plama stoi na starcie.'
    state: { aminokwas: ala, ph: 6.02, wniosek: true }
  - title: 'Sprawdź: lizyna w pH = 12'
    text: 'Punkt izoelektryczny lizyny to $\text{pI} = 9{,}74$. Która forma przeważa w $\text{pH} = 12$ i w którą stronę przesunie się plama?'
    state: { aminokwas: lys, ph: 12, wniosek: false }
  - title: Odpowiedź
    text: '$\text{pH} > \text{pI}$: przeważa anion – obie grupy aminowe oddały protony, grupa karboksylowa jest zdysocjowana. Plama wędruje do anody $(+)$.'
    state: { aminokwas: lys, ph: 12, wniosek: true }
  - title: 'Sprawdź: kwas asparaginowy w pH = 1'
    text: 'Kwas asparaginowy ma $\text{pI} = 2{,}77$. Jaki ładunek ma przeważająca forma w $\text{pH} = 1$ i do której elektrody popłynie?'
    state: { aminokwas: asp, ph: 1, wniosek: false }
  - title: Odpowiedź
    text: '$\text{pH} < \text{pI}$: przeważa kation – obie grupy karboksylowe są sprotonowane, a grupa aminowa ma postać $-\text{NH}_3^+$. Plama wędruje do katody $(-)$.'
    state: { aminokwas: asp, ph: 1, wniosek: true }
parts:
  - id: forma
    name: Forma, której jest najwięcej
    text: 'Grupy z ładunkiem dodatnim są różowe, z ujemnym – niebieskie.'
  - id: wykres
    name: Udział form w zależności od pH
    text: 'Przy $\text{pH} = \text{p}K_a$ dwie sąsiednie formy mają po $50\%$.'
  - id: pi
    name: Punkt izoelektryczny
    text: '$\text{pH}$, w którym średni ładunek drobin wynosi zero.'
  - id: elektroforeza
    name: Pasek do elektroforezy
    text: 'Z lewej katoda $(-)$, z prawej anoda $(+)$.'
```

```scene
model: chemia/glikozyd-disacharydy
title: Który disacharyd redukuje
caption: 'Wzory Hawortha: atomy węgla to kółka z numerami, atomy H przy węglach pierścienia pominięto, gruba krawędź pierścienia jest bliżej nas.'
height: 520
markers: false
params: { cukier: maltoza, etap: 1, wniosek: true }
controls:
  - id: cukier
    label: Disacharyd
    type: choice
    options: [{ value: maltoza, label: maltoza }, { value: celobioza, label: celobioza }, { value: laktoza, label: laktoza }, { value: sacharoza, label: sacharoza }]
steps:
  - title: 'Przypomnij: maltoza'
    text: 'Mostek tlenowy łączy C-1 pierwszej reszty z C-4 drugiej (wiązanie $\alpha$-1,4). Węgiel C-1 drugiej reszty ma wolną grupę $-\text{OH}$ półacetalową, więc maltoza redukuje.'
    state: { cukier: maltoza, etap: 1, wniosek: true }
  - title: 'Sprawdź: laktoza'
    text: 'Znajdź węgle anomeryczne obu reszt laktozy. Czy laktoza da lustro srebrne w próbie Tollensa?'
    state: { cukier: laktoza, etap: 1, wniosek: false }
  - title: Odpowiedź
    text: 'C-1 galaktozy tkwi w wiązaniu $\beta$-1,4, ale C-1 reszty glukozy pozostaje wolny. Laktoza redukuje: daje dodatnią próbę Tollensa i Trommera.'
    state: { cukier: laktoza, etap: 1, wniosek: true }
  - title: 'Sprawdź: celobioza'
    text: 'Czym celobioza różni się od maltozy, skoro obie składają się z dwóch reszt glukozy? Czy jest cukrem redukującym?'
    state: { cukier: celobioza, etap: 1, wniosek: false }
  - title: Odpowiedź
    text: 'W celobiozie mostek wychodzi z C-1 w górę (wiązanie $\beta$-1,4), a druga reszta jest obrócona o $180^\circ$ – jak w celulozie. C-1 drugiej reszty jest wolny, więc celobioza też redukuje.'
    state: { cukier: celobioza, etap: 1, wniosek: true }
parts:
  - id: pierwsza-reszta
    name: Pierwsza reszta
    text: 'Monosacharyd, którego anomeryczna grupa $-\text{OH}$ tworzy wiązanie glikozydowe.'
  - id: druga-reszta
    name: Druga reszta
    text: 'Reszta połączona przez tlen przy C-4 (w sacharozie – przez anomeryczny C-2 fruktozy).'
  - id: mostek
    name: Wiązanie O-glikozydowe
    text: 'Mostek $\text{C}-\text{O}-\text{C}$ między pierścieniami.'
  - id: woda
    name: Cząsteczka wody
    text: 'Odchodzi przy tworzeniu każdego wiązania glikozydowego.'
  - id: wegiel-anomeryczny
    name: Wolny węgiel anomeryczny
    text: 'Węgiel z grupą $-\text{OH}$ półacetalową – dzięki niemu disacharyd redukuje.'
  - id: bilans
    name: Bilans
    text: '$\text{C}_6\text{H}_{12}\text{O}_6 + \text{C}_6\text{H}_{12}\text{O}_6 \rightarrow \text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O}$.'
```

## Wielka tabela zbiorcza prób charakterystycznych chemii organicznej

Zanim sięgniesz po zadania obliczeniowe, opanuj do perfekcji zestawienie **dziewięciu prób charakterystycznych**, które regularnie decydują o punktach w zadaniach z identyfikacją nieoznakowanych probówek:

| Lp. | Nazwa próby / odczynnik | Obserwacja (wynik dodatni) | Co wykrywa (klasa / grupa)? | Najważniejsze wyjątki i pułapki maturalne! |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Próba Tollensa** ($[\text{Ag(NH}_3)_2]^+\text{OH}^-$, $T$) | **Lustro srebrne** ($\text{Ag}\downarrow$) na ściankach probówki | Grupa aldehydowa ($-\text{CHO}$): aldehydy, aldozy, disacharydy redukujące (maltoza, laktoza, celobioza) | **DODATNIA** dla **kwasu mrówkowego** ($\text{HCOOH}$), mrówczanów i **D-fruktozy** (ketoza enolizuje w zasadzie!). **UJEMNA** dla ketonów i **sacharozy**! |
| **2** | **Próba Trommera** ($\text{Cu(OH)}_2$, $T$) | **Ceglastoczerwony osad** $\text{Cu}_2\text{O}\downarrow$ | Właściwości redukujące (jak w próbie Tollensa) | Jak wyżej: **dodatnia** dla $\text{HCOOH}$ i **D-fruktozy**; **ujemna** dla ketonów, alkoholi, **sacharozy** i skrobi. Po kwasowej hydrolizie cukru najpierw **zobojętnij $\text{NaOH}$**! |
| **3** | **$\text{Cu(OH)}_2$ na zimno** (temp. pokojowa) | Roztworzenie niebieskiego osadu $\rightarrow$ klarowny, **szafirowy roztwór** | Wiele sąsiednich grup $-\text{OH}$ (poliole: glikole, glicerol, monosacharydy, sacharoza, niektóre hydroksykwasy) | **DODATNIA** dla **sacharozy** (ma $8$ grup $-\text{OH}$!) i glicerolu, choć na gorąco nie dają $\text{Cu}_2\text{O}$! |
| **4** | **$\text{FeCl}_3(\text{aq})$** | Intensywne **fioletowe** (niebieskofioletowe) zabarwienie | Grupa fenolowa ($-\text{OH}$ przy pierścieniu aromatycznym): fenol, kwas salicylowy | **UJEMNA** dla alkoholi alifatycznych (nawet alkoholu benzylowego $\text{C}_6\text{H}_5\text{CH}_2\text{OH}$) i dla **aspiryny** (grupa fenolowa jest zestryfikowana!). |
| **5** | **Woda bromowa** ($\text{Br}_2(\text{aq})$) | **Odbarwienie** brunatnej cieczy (albo **biały osad**) | Wiązania wielokrotne $\text{C}=\text{C}$, $\text{C}\equiv\text{C}$ (alkeny, alkiny, kwas oleinowy, oleje) $\to$ odbarwienie; fenol/anilina $\to$ biały osad 2,4,6-tribromopochodnej | **Klucz do cukrów:** **D-glukoza odbarwia** wodę bromową, a **D-fruktoza NIE**! Benzen i alkany nie odbarwiają. |
| **6** | **Wodny roztwór $\text{KMnO}_4$** | Odbarwienie fioletowego roztworu (w $\text{H}^+$) lub brunatny osad $\text{MnO}_2$ (w obojętnym) | Łatwo utleniające się związki: alkeny, alkiny, alkohole I- i II-rz., aldehydy, kwas mrówkowy i szczawiowy, toluen (na gorąco) | **UJEMNA** dla benzenu, alkanów, alkoholi **III-rzędowych**, ketonów i kwasu octowego. |
| **7** | **Próba biuretowa** ($\text{CuSO}_4 + \text{nadmiar NaOH}$) | Intensywnie **fioletowe** zabarwienie roztworu | Co najmniej **dwa wiązania peptydowe** ($-\text{CO}-\text{NH}-$): tripeptydy, polipeptydy, białka, biuret | **UJEMNA** dla **dipeptydów** (tylko $1$ wiązanie peptydowe!), wolnych aminokwasów i mocznika! |
| **8** | **Próba ksantoproteinowa** (stęż. $\text{HNO}_3$) | Ścięcie białka i **żółty osad** (z zasadą $\to$ pomarańczowy) | Pierścienie aromatyczne w białkach (reszty **Phe, Tyr, Trp**) | **UJEMNA** dla polipeptydów złożonych wyłącznie z aminokwasów alifatycznych (np. poli-Ala)! |
| **9** | **Próba jodowa** ($\text{I}_2/\text{KI}$ – płyn Lugola) | Intensywnie **granatowoczarne** (niebieskofioletowe) zabarwienie | **Skrobia** (helisa amylozy wiąże $\text{I}_2$) | **UJEMNA** dla celulozy, glukozy, maltozy i sacharozy. Po ogrzaniu barwa znika, po ostudzeniu wraca! |

## Siedem ulubionych pułapek maturalnych z klasy IV

```steps
title: 'Checklista 7 pułapek CKE – sprawdź przed egzaminem!'
done: 'Znam wszystkie siedem pułapek i nie dam się na nie złapać!'
steps:
  - title: '1. Kwas mrówkowy i fruktoza w próbach Tollensa/Trommera'
    text: 'Kwas mrówkowy ($\text{HCOOH}$) ma w budowie ugrupowanie aldehydowe, więc utlenia się do $\text{CO}_2$ i daje dodatnią próbę Tollensa i Trommera. Fruktoza też daje obie próby dodatnie (enolizacja w zasadzie) – od glukozy odróżnisz ją wyłącznie **wodą bromową**.'
  - title: '2. Moc kwasów vs zasadowość amin'
    text: 'Elektroujemne podstawniki (np. $-\text{Cl}$) wywierają ujemny efekt indukcyjny ($-I$) i **wzmacniają kwasy**: $\text{CCl}_3\text{COOH} > \text{CH}_2\text{ClCOOH} > \text{HCOOH} > \text{CH}_3\text{COOH} > \text{H}_2\text{CO}_3 > \text{C}_6\text{H}_5\text{OH}$. Dla amin w wodzie działa $+I$ alkili i delokalizacja w anilinie: $(\text{CH}_3)_2\text{NH} > \text{CH}_3\text{NH}_2 > \text{NH}_3 \gg \text{C}_6\text{H}_5\text{NH}_2$.'
  - title: '3. Równowaga estryfikacji i rola stęż. H₂SO₄'
    text: 'Stężony $\text{H}_2\text{SO}_4$ jest katalizatorem (przyspiesza dojście do równowagi, **nie zmienia stałej $K$!**) oraz czynnikiem higroskopijnym (wiąże wodę, przesuwając równowagę w prawo). Wydajność podnosi też użycie nadmiaru jednego substratu lub oddestylowywanie estru.'
  - title: '4. Hydroliza zasadowa estru (zmydlanie) i peptydu'
    text: 'Hydroliza estru w $\text{NaOH}$ jest **nieodwracalna** (powstaje sól karboksylowa i alkohol). Hydroliza peptydu w $\text{NaOH}$ daje **aniony (sole sodowe)** aminokwasów oraz $+1\ \text{mol}\ \text{H}_2\text{O}$ po prawej (dla reszt obojętnych), a w $\text{HCl}$ – **kationy (chlorowodorki)**!'
  - title: '5. Glicyna i punkt izoelektryczny pI'
    text: 'Glicyna jest **achiralna** (nie należy do szeregu L). W elektroforezie porównuj $\text{pH}$ z **$\text{pI}$**, a nie z $7$: $\text{pH} < \text{pI} \to$ kation (katoda $-$), $\text{pH} = \text{pI} \to$ start, $\text{pH} > \text{pI} \to$ anion (anoda $+$).'
  - title: '6. Struktura białek: denaturacja nie zrywa wiązań peptydowych'
    text: 'Denaturacja niszczy struktury II-, III- i IV-rzędową, pozostawiając **strukturę I-rzędową** nietkniętą. Wysalanie (sole metali lekkich i $\text{NH}_4^+$) jest **odwracalne** (peptyzacja po dolaniu wody).'
  - title: '7. Ekonomia atomowa (AE) ≠ wydajność reakcji (W)'
    text: 'Wydajność $W$ mierzy straty praktyczne eksperymentu, natomiast ekonomia atomowa $\text{AE}$ wynika wyłącznie ze stechiometrii równania. Reakcja z $W = 95\%$ może mieć fatalne $\text{AE} = 40\%$, jeśli tworzy ciężkie odpady uboczne!'
```

## Cztery przekrojowe zadania maturalne z pełnymi rozwiązaniami

```derivation
title: 'Zadanie maturalne 1 – Równowaga estryfikacji (XVII.3)'
intro: 'W kolbie zmieszano $1{,}00\ \text{mol}$ kwasu octowego ($\text{CH}_3\text{COOH}$) oraz $1{,}60\ \text{mol}$ etanolu ($\text{C}_2\text{H}_5\text{OH}$) z dodatkiem katalitycznej ilości stężonego $\text{H}_2\text{SO}_4$ i ogrzewano do ustalenia stanu równowagi. Stała równowagi tej reakcji w danej temperaturze wynosi $K = 4{,}0$. Oblicz liczbę moli powstałego octanu etylu oraz wydajność estryfikacji względem kwasu octowego.'
task: 'n_{\text{równ}}(\text{CH}_3\text{COOC}_2\text{H}_5) = ?,\quad W = ?'
idea: 'Ponieważ po obu stronach równania estryfikacji stoją po $2$ cząsteczki, objętość $V$ skraca się w wyrażeniu na $K$ – możesz podstawić bezpośrednio liczby moli! Oznacz liczbę moli powstałego estru przez $x$ i rozwiąż równanie kwadratowe.'
steps:
  - eq: '\text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH} \rightleftharpoons \text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O}'
    op: 'Zapisujemy liczby moli w stanie równowagi: kwas $1{,}00 - x$, alkohol $1{,}60 - x$, ester $x$, woda $x$'
  - eq: 'K = \frac{n(\text{estru}) \cdot n(\text{H}_2\text{O})}{n(\text{kwasu}) \cdot n(\text{alkoholu})} = \frac{x^2}{(1{,}00 - x)(1{,}60 - x)} = 4{,}0'
    op: 'Mnożymy obustronnie przez mianownik i porządkujemy równanie kwadratowe'
    why: 'Objętość mieszaniny $V$ występuje w drugiej potędze zarówno w liczniku, jak i w mianowniku, więc skraca się całkowicie.'
  - eq: 'x^2 = 4{,}0(1{,}60 - 2{,}60x + x^2) \implies 3x^2 - 10{,}4x + 6{,}4 = 0'
    op: 'Obliczamy wyróżnik $\Delta$ i jego pierwiastek'
  - eq: '\Delta = (-10{,}4)^2 - 4 \cdot 3 \cdot 6{,}4 = 108{,}16 - 76{,}80 = 31{,}36 \implies \sqrt{\Delta} = 5{,}6'
    op: 'Wyznaczamy pierwiastki i odrzucamy wynik niefizyczny ($x > 1{,}00\ \text{mol}$)'
  - eq: 'x_1 = \frac{10{,}4 - 5{,}6}{6} = \frac{4{,}8}{6} = 0{,}80\ \text{mol},\qquad x_2 = \frac{10{,}4 + 5{,}6}{6} \approx 2{,}67\ \text{mol}\ (\text{odrzucamy})'
    op: 'Obliczamy wydajność estryfikacji względem substratu niedomiarowego (kwasu octowego)'
  - eq: 'W = \frac{0{,}80\ \text{mol}}{1{,}00\ \text{mol}} \cdot 100\% = 80{,}0\%'
final: 'n(\text{octanu etylu}) = 0{,}80\ \text{mol},\quad W = 80{,}0\%'
result: 'Przy stosunku równomolowym $1:1$ wydajność wyniosłaby $66{,}7\%$ – użycie $60$-procentowego nadmiaru etanolu przesunęło równowagę zgodnie z regułą Le Chateliera i podniosło wydajność do $80{,}0\%$.'
```

```derivation
title: 'Zadanie maturalne 2 – Punkt izoelektryczny pI i hydroliza tripeptydu (XVIII.7, XVIII.9)'
intro: 'Rozwiąż dwa powiązane polecenia z chemii aminokwasów i peptydów: a) Dla kwasu asparaginowego ($\text{p}K_{a1} = 1{,}88$, $\text{p}K_{aR} = 3{,}65$, $\text{p}K_{a2} = 9{,}60$) oblicz $\text{pI}$ i wskaż kierunek jego migracji w elektroforezie przy $\text{pH} = 6{,}0$. b) Zapisz równanie pełnej hydrolizy tripeptydu **Gly-Ala-Gly** w nadmiarze gorącego $\text{NaOH}$ i oblicz liczbę moli $\text{NaOH}$ potrzebną do zhydrolizowania $0{,}20\ \text{mol}$ tego tripeptydu.'
parts:
  - label: 'a) Punkt izoelektryczny i elektroforeza kwasu asparaginowego'
    task: '\text{pI}(\text{Asp}) = ?\quad \text{oraz migracja w }\text{pH} = 6{,}0'
    idea: 'Średnią liczymy z dwóch wartości $\text{p}K_a$ otaczających formę elektrycznie obojętną $\text{Asp}^0$ ($\text{p}K_{a1}$ i $\text{p}K_{aR}$).'
    steps:
      - eq: '\text{pI}(\text{Asp}) = \frac{1{,}88 + 3{,}65}{2} = \frac{5{,}53}{2} \approx 2{,}77'
        op: 'Porównujemy $\text{pH} = 6{,}0$ z $\text{pI} = 2{,}77$'
      - eq: '\text{pH} = 6{,}0 > \text{pI} = 2{,}77 \implies \text{dominuje anion }\text{Asp}^- \rightarrow \text{migracja ku anodzie }(+)'
    final: '\text{pI}(\text{Asp}) \approx 2{,}77;\quad \text{kierunek: anoda }(+)'
  - label: 'b) Hydroliza zasadowa tripeptydu Gly-Ala-Gly'
    task: '\text{Gly-Ala-Gly} + 3\,\text{NaOH} \xrightarrow{T} ?\quad \text{oraz }n(\text{NaOH})\text{ dla }0{,}20\ \text{mol}'
    idea: 'Tripeptyd z obojętnych aminokwasów daje $3$ grupy $-\text{COOH}$, więc zużywa $3\ \text{mol NaOH}$ na $1\ \text{mol}$ peptydu (z wydzieleniem $+1\ \text{mol H}_2\text{O}$ netto po prawej).'
    steps:
      - eq: '\text{Gly-Ala-Gly} + 3\,\text{NaOH} \xrightarrow{T} 2\,\text{H}_2\text{NCH}_2\text{COONa} + \text{H}_2\text{NCH}(\text{CH}_3)\text{COONa} + \text{H}_2\text{O}'
        op: 'Obliczamy liczbę moli $\text{NaOH}$ dla $0{,}20\ \text{mol}$ tripeptydu'
        why: 'Rozbicie $2$ wiązań peptydowych zużywa $2\,\text{H}_2\text{O}$, ale zobojętnienie $3$ grup $-\text{COOH}$ tworzy $3\,\text{H}_2\text{O}$ – w bilansie zostaje dokładnie $+1\,\text{H}_2\text{O}$ po stronie produktów.'
      - eq: 'n(\text{NaOH}) = 3 \cdot 0{,}20\ \text{mol} = 0{,}60\ \text{mol}'
    final: 'n(\text{NaOH}) = 0{,}60\ \text{mol}'
```

```derivation
title: 'Zadanie maturalne 3 – Cukry redukujące kontra nieredukujące w próbie Tollensa (XX.3, XX.7)'
intro: 'Przygotowano dwie identyczne porcje wodnego roztworu zawierające każda po $0{,}050\ \text{mol}$ maltozy i $0{,}050\ \text{mol}$ sacharozy. Pierwszą porcję poddano bezpośrednio próbie Tollensa. Drugą porcję najpierw poddano całkowitej hydrolizie kwasowej, zobojętniono nadmiarem zasady i dopiero wtedy wykonano próbę Tollensa. Oblicz masę srebra ($M_{\text{Ag}} = 108\ \text{g/mol}$) wydzielonego w obu doświadczeniach.'
parts:
  - label: 'a) Porcja I – bez hydrolizy'
    task: 'm_1(\text{Ag}) = ?'
    idea: 'Bez hydrolizy redukuje wyłącznie maltoza (ma $1$ wolny węgiel anomeryczny $\to 2\ \text{mol Ag}$ na mol maltozy), natomiast sacharoza jest cukrem nieredukującym!'
    steps:
      - eq: 'n_{\text{redukujących}} = n(\text{maltozy}) = 0{,}050\ \text{mol}\qquad (\text{sacharoza nie reaguje})'
        op: 'Z równania próby Tollensa ($1\ \text{mol grupy }-\text{CHO} \to 2\ \text{mol Ag}$) wyznaczamy mole i masę srebra'
      - eq: 'n_1(\text{Ag}) = 2 \cdot 0{,}050\ \text{mol} = 0{,}10\ \text{mol} \implies m_1(\text{Ag}) = 0{,}10\ \text{mol} \cdot 108\ \frac{\text{g}}{\text{mol}} = 10{,}8\ \text{g}'
    final: 'm_1(\text{Ag}) = 10{,}8\ \text{g}'
  - label: 'b) Porcja II – po całkowitej hydrolizie kwasowej i zobojętnieniu'
    task: 'm_2(\text{Ag}) = ?'
    idea: 'Z $0{,}050\ \text{mol}$ maltozy powstaje $0{,}10\ \text{mol}$ D-glukozy, a z $0{,}050\ \text{mol}$ sacharozy $0{,}050\ \text{mol}$ D-glukozy i $0{,}050\ \text{mol}$ D-fruktozy – w zasadowym odczynniku Tollensa redukują WSZYSTKIE powstałe monosacharydy!'
    steps:
      - eq: 'n_{\text{heksoz redukujących}} = 2 \cdot 0{,}050\ \text{mol} + 2 \cdot 0{,}050\ \text{mol} = 0{,}20\ \text{mol}'
        op: 'Obliczamy liczbę moli i masę wydzielonego srebra'
        why: 'Fruktoza w zasadowym odczynniku Tollensa ulega enolizacji do aldoz i redukuje $2\ \text{mol Ag}^+$ na $1\ \text{mol}$ cukru – tak samo jak glukoza!'
      - eq: 'n_2(\text{Ag}) = 2 \cdot 0{,}20\ \text{mol} = 0{,}40\ \text{mol} \implies m_2(\text{Ag}) = 0{,}40\ \text{mol} \cdot 108\ \frac{\text{g}}{\text{mol}} = 43{,}2\ \text{g}'
    final: 'm_2(\text{Ag}) = 43{,}2\ \text{g}'
result: 'Po całkowitej hydrolizie masa wydzielonego srebra wzrasta dokładnie czterokrotnie (z $10{,}8\ \text{g}$ do $43{,}2\ \text{g}$).'
```

```derivation
title: 'Zadanie maturalne 4 – Ciąg przemian organicznych i ekonomia atomowa (XVII.8, XXII.4)'
intro: 'Przeanalizuj czterostopniowy ciąg przemian prowadzący od etenu do octanu etylu: $\text{eten} \xrightarrow{1} \text{etanol} \xrightarrow{2} \text{etanal} \xrightarrow{3} \text{kwas octowy} \xrightarrow{4} \text{octan etylu}$. Podaj reagenty/warunki każdego etapu oraz porównaj ekonomię atomową ($\text{AE}$) otrzymywania octanu etylu ($M = 88\ \text{g/mol}$) metodą klasycznej estryfikacji z kwasem octowym ($M = 60\ \text{g/mol}$) oraz metodą z chlorkiem acetylu $\text{CH}_3\text{COCl}$ ($M = 78{,}5\ \text{g/mol}$).'
parts:
  - label: 'a) Dobór reagentów i warunków ciągu przemian'
    task: '\text{C}_2\text{H}_4 \xrightarrow{1} \text{C}_2\text{H}_5\text{OH} \xrightarrow{2} \text{CH}_3\text{CHO} \xrightarrow{3} \text{CH}_3\text{COOH} \xrightarrow{4} \text{CH}_3\text{COOC}_2\text{H}_5'
    idea: 'Kolejno: addycja wody, łagodne utlenienie alkoholu I-rzędowego, utlenienie aldehydu oraz estryfikacja Fischera.'
    steps:
      - eq: '\text{Etap 1: }+\,\text{H}_2\text{O}\ (\text{kat. }\text{H}_3\text{PO}_4/\text{H}_2\text{SO}_4,\ T);\qquad \text{Etap 2: }+\,\text{CuO}\ (T)'
        op: 'Dobieramy utleniacz etapu 3 oraz warunki estryfikacji etapu 4'
      - eq: '\text{Etap 3: }+\,\text{Ag}_2\text{O}/\text{NH}_3\text{ lub }\text{Cu(OH)}_2\ (T)\text{ albo }\text{O}_2/\text{kat.};\qquad \text{Etap 4: }+\,\text{C}_2\text{H}_5\text{OH}\ (\text{stęż. }\text{H}_2\text{SO}_4,\ T)'
    final: '1:\ \text{H}_2\text{O}/\text{H}^+;\quad 2:\ \text{CuO},T;\quad 3:\ [\text{O}];\quad 4:\ \text{C}_2\text{H}_5\text{OH}/\text{H}_2\text{SO}_4'
  - label: 'b) Porównanie ekonomii atomowej dwóch syntez octanu etylu'
    task: '\text{AE}_{\text{kwas}}\text{ vs }\text{AE}_{\text{chlorek}}'
    idea: 'Porównaj masę estru ($88\ \text{g/mol}$) z sumą mas substratów w obu reakcjach ($M_{\text{etanolu}} = 46\ \text{g/mol}$).'
    steps:
      - eq: '\text{Estryfikacja kwasem: }\text{AE}_1 = \frac{88\ \text{g/mol}}{(60 + 46)\ \text{g/mol}} \cdot 100\% = \frac{88}{106} \cdot 100\% \approx 83{,}0\%'
        op: 'Liczymy ekonomię atomową reakcji $\text{CH}_3\text{COCl} + \text{C}_2\text{H}_5\text{OH} \rightarrow \text{CH}_3\text{COOC}_2\text{H}_5 + \text{HCl}\uparrow$'
      - eq: '\text{Acylacja chlorkiem: }\text{AE}_2 = \frac{88\ \text{g/mol}}{(78{,}5 + 46)\ \text{g/mol}} \cdot 100\% = \frac{88}{124{,}5} \cdot 100\% \approx 70{,}7\%'
    final: '\text{AE}_1 \approx 83{,}0\%\ (\text{odpad: }\text{H}_2\text{O})\quad >\quad \text{AE}_2 \approx 70{,}7\%\ (\text{odpad: żrący }\text{HCl})'
result: 'Klasyczna estryfikacja Fischera jest nie tylko korzystniejsza pod względem ekonomii atomowej, ale też bezpieczniejsza dla środowiska – jedynym produktem ubocznym jest nieszkodliwa woda zamiast korozyjnego $\text{HCl}$.'
```

## Krótka rozgrzewka przed sprawdzianem

```reveal
title: 'Ćwiczenie 1 – Hydroksykwasy (laktyd) i usuwanie brudu w twardej wodzie (XVI.8, XVII.6)'
prompt: 'a) Wyjaśnij, czym różni się **laktyd** powstający z kwasu mlekowego ($\text{CH}_3\text{CH(OH)COOH}$) od **laktonu** i jakiego typu wiązanie powstaje przy jego tworzeniu. b) Zapisz równanie reakcji stearynianu sodu ($\text{C}_{17}\text{H}_{35}\text{COONa}$) z jonami $\text{Ca}^{2+}$ w twardej wodzie.'
hint: 'Kwas mlekowy jest $\alpha$-hydroksykwasem – dwie cząsteczki zamykają się w cykliczny diester; jony $\text{Ca}^{2+}$ strącają nierozpuszczalny osad mydła wapniowego.'
parts:
  - label: 'a) Laktyd z kwasu mlekowego'
    task: '2\,\text{CH}_3\text{CH(OH)COOH} \xrightarrow{\text{H}^+,\ T} \text{laktyd} + 2\,\text{H}_2\text{O}'
    idea: 'Lakton powstaje wewnątrzcząsteczkowo z $1$ cząsteczki ($\gamma$- lub $\delta$-hydroksykwasu), natomiast laktyd jest cyklicznym diestrem powstałym międzycząsteczkowo z $2$ cząsteczek $\alpha$-hydroksykwasu.'
    steps:
      - eq: '\text{Laktyd: cykliczny diester (2 wiązania estrowe }-\text{COO}-\text{ z 2 cząsteczek kwasu mlekowego)}'
    final: '\text{Powstają 2 wiązania estrowe; laktyd powstaje z 2 cząsteczek, a lakton z 1 cząsteczki}'
  - label: 'b) Mydło sodowe w twardej wodzie'
    task: '2\,\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Ca}^{2+} \rightarrow ?'
    idea: 'Dwa aniony stearynianowe wiążą jeden dwudodatni kation wapnia, dając nierozpuszczalny osad.'
    steps:
      - eq: '2\,\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Ca}^{2+} \rightarrow (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow'
    final: '2\,\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Ca}^{2+} \rightarrow (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow'
```

```reveal
title: 'Ćwiczenie 2 – Porównanie mocy kwasów i zasadowości amin (XVI.6, XVIII.3)'
prompt: 'Ułóż w kolejności **rosnącej** wartości $\text{pH}$ równomolowe ($0{,}10\ \text{mol/dm}^3$) wodne roztwory czterech związków: kwasu octowego ($\text{CH}_3\text{COOH}$), kwasu chlorooctowego ($\text{CH}_2\text{ClCOOH}$), metyloaminy ($\text{CH}_3\text{NH}_2$) i aniliny ($\text{C}_6\text{H}_5\text{NH}_2$).'
hint: 'Im mocniejszy kwas, tym NIŻSZE $\text{pH}$; im mocniejsza zasada, tym WYŻSZE $\text{pH}$.'
idea: 'Najniższe $\text{pH}$ ma najmocniejszy kwas (efekt $-I$ atomu chloru), wyższe ma słabszy kwas octowy, potem bardzo słaba zasada anilina, a najwyższe – mocniejsza zasada metyloamina.'
steps:
  - eq: '\text{Kwasy: }\text{CH}_2\text{ClCOOH}\ (\text{mocniejszy, niższe pH}) < \text{CH}_3\text{COOH}'
    op: 'Dopisujemy zasady – słabsza ma niższe $\text{pH}$ niż mocniejsza'
  - eq: '\text{Zasady: }\text{C}_6\text{H}_5\text{NH}_2\ (\text{bardzo słaba}) < \text{CH}_3\text{NH}_2\ (\text{wyższe pH})'
final: '\text{pH: }\text{CH}_2\text{ClCOOH} < \text{CH}_3\text{COOH} < \text{C}_6\text{H}_5\text{NH}_2 < \text{CH}_3\text{NH}_2'
```

```match
title: 'Szybki trening prób charakterystycznych przed sprawdzianem'
pairs:
  - left: 'Próba z $\text{FeCl}_3(\text{aq})$'
    right: 'Fioletowe zabarwienie – odróżnia fenol i kwas salicylowy od alkoholi i aspiryny'
  - left: 'Próba biuretowa'
    right: 'Fioletowy roztwór – dodatnia od tripeptydów i białek wzwyż, ujemna dla dipeptydów'
  - left: 'Próba ksantoproteinowa'
    right: 'Żółty osad ze stężonym $\text{HNO}_3$ – wykrywa reszty aromatyczne w białkach'
  - left: 'Woda bromowa wobec heksoz'
    right: 'Odbarwia ją D-glukoza, natomiast D-fruktoza nie reaguje'
  - left: 'Próba jodowa ($\text{I}_2/\text{KI}$)'
    right: 'Granatowoczarne zabarwienie ze skrobią (amylozą), brak zmiany z celulozą'
```

## Sprawdzian maturalny klasy IV (8 pytań przekrojowych)

```quiz
title: 'Sprawdzian maturalny – działy XV–XXII'
questions:
  - question: 'Która para związków da **dodatni wynik zarówno w próbie Tollensa, jak i w próbie Trommera**?'
    options:
      - text: 'kwas mrówkowy ($\text{HCOOH}$) oraz D-fruktoza'
        correct: true
      - text: 'aceton ($\text{CH}_3\text{COCH}_3$) oraz sacharoza'
        feedback: 'Ani keton (aceton), ani nieredukująca sacharoza nie dają dodatniej próby Tollensa ani Trommera.'
      - text: 'kwas octowy ($\text{CH}_3\text{COOH}$) oraz D-glukoza'
        feedback: 'Kwas octowy nie ma właściwości redukujących (w przeciwieństwie do kwasu mrówkowego).'
      - text: 'etanol ($\text{C}_2\text{H}_5\text{OH}$) oraz maltoza'
        feedback: 'Maltoza redukuje, ale etanol nie daje lustra srebrnego ani osadu $\text{Cu}_2\text{O}$ z odczynnikami Tollensa/Trommera.'
    explanation: 'Kwas mrówkowy ma ugrupowanie aldehydowe ($-\text{CHO}$), a D-fruktoza w zasadowym środowisku obu prób ulega enolizacji do aldoz – oba związki dają dodatnią próbę Tollensa i Trommera.'
  - question: 'W którym szeregu kwasy ułożono w kolejności **ROSNĄCEJ mocy kwasowej** (od najsłabszego do najmocniejszego)?'
    options:
      - text: '$\text{C}_6\text{H}_5\text{OH} < \text{CH}_3\text{COOH} < \text{HCOOH} < \text{CH}_2\text{ClCOOH}$'
        correct: true
      - text: '$\text{CH}_2\text{ClCOOH} < \text{HCOOH} < \text{CH}_3\text{COOH} < \text{C}_6\text{H}_5\text{OH}$'
        feedback: 'To kolejność malejąca, a nie rosnąca!'
      - text: '$\text{C}_6\text{H}_5\text{OH} < \text{HCOOH} < \text{CH}_3\text{COOH} < \text{CH}_2\text{ClCOOH}$'
        feedback: 'Kwas mrówkowy ($\text{HCOOH}$) jest ok. $10$-krotnie mocniejszy niż kwas octowy ($\text{CH}_3\text{COOH}$), bo grupa metylowa wywiera efekt $+I$ osłabiający kwasowość.'
      - text: '$\text{CH}_3\text{COOH} < \text{C}_6\text{H}_5\text{OH} < \text{CH}_2\text{ClCOOH} < \text{HCOOH}$'
        feedback: 'Fenol jest znacznie słabszym kwasem od kwasu octowego (a nawet od kwasu węglowego!), a kwas chlorooctowy jest mocniejszy od mrówkowego dzięki efektowi $-I$ chloru.'
    explanation: 'Fenol ($K_a \approx 10^{-10}$) jest najsłabszy; wśród kwasów karboksylowych grupa $-\text{CH}_3$ ($+I$) osłabia moc, a atom $-\text{Cl}$ ($-I$) silnie ją zwiększa.'
  - question: 'W reakcji estryfikacji $\text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH} \rightleftharpoons \text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O}$ ($\Delta H \approx 0$) który z poniższych zabiegów **ZWIĘKSZY końcową wydajność** estru w stanie równowagi?'
    options:
      - text: 'zastosowanie dużego nadmiaru etanolu lub ciągłe oddestylowywanie powstającego estru'
        correct: true
      - text: 'zwiększenie ilości katalizatora (stężonego kwasu siarkowego(VI) w małej ilości niezmieniającej aktywności wody) w samym celu przyspieszenia reakcji'
        feedback: 'Katalizator jedynie skraca czas dochodzenia do równowagi – nie zmienia jej położenia ani stałej $K$.'
      - text: 'dodanie wody do mieszaniny reakcyjnej'
        feedback: 'Dodatek wody (produktu!) przesuwa równowagę w lewo – sprzyja hydrolizie estru i OBNIŻA wydajność.'
      - text: 'zmniejszenie ciśnienia w zamkniętej kolbie z ciekłą mieszaniną reakcyjną'
        feedback: 'Wszystkie reagenty są w fazie ciekłej, więc zmiana ciśnienia praktycznie nie wpływa na stan równowagi.'
    explanation: 'Zgodnie z regułą Le Chateliera zwiększenie stężenia substratu lub usuwanie produktu przesuwa równowagę w stronę tworzenia estru.'
  - question: 'Które z poniższych zdań dotyczących amin i peptydów jest **PRAWDZIWE**?'
    options:
      - text: 'Anilina jest słabszą zasadą od amoniaku z powodu sprzężenia wolnej pary elektronowej azotu z pierścieniem benzenowym, ale reaguje z $\text{HCl}$, tworząc rozpuszczalny w wodzie chlorek aniliniowy.'
        correct: true
      - text: 'Dipeptyd Gly-Ala daje intensywnie fioletowe zabarwienie w próbie biuretowej.'
        feedback: 'Dipeptyd ma tylko $1$ wiązanie peptydowe, a próba biuretowa wymaga co najmniej $2$ wiązań peptydowych.'
      - text: 'Dipeptydy Gly-Ala i Ala-Gly są identycznymi cząsteczkami zapisanymi od prawej do lewej.'
        feedback: 'Peptydy mają kierunkowość (N-koniec i C-koniec) – Gly-Ala i Ala-Gly są różnymi izomerami konstytucyjnymi!'
      - text: 'Podczas hydrolizy zasadowej tripeptydu w nadmiarze $\text{NaOH}$ głównymi produktami są chlorowodorki aminokwasów.'
        feedback: 'W nadmiarze $\text{NaOH}$ powstają aniony (sole sodowe) aminokwasów; kationy (chlorowodorki) powstają w hydrolizie kwasowej w $\text{HCl}$.'
    explanation: 'Delokalizacja wolnej pary azotu osłabia zasadowość aniliny ($K_b \approx 4{,}3 \cdot 10^{-10}$), lecz mocny kwas ($\text{HCl}$) nadal ją protonuje do jonowej soli.'
  - question: 'Punkt izoelektryczny lizyny wynosi $\text{pI} = 9{,}74$, a alaniny $\text{pI} = 6{,}02$. W polu elektrycznym w buforze o $\text{pH} = 7{,}0$:'
    options:
      - text: 'lizyna powędruje ku katodzie $(-)$, a alanina ku anodzie $(+)$.'
        correct: true
      - text: 'oba aminokwasy pozostaną na linii startu, ponieważ $\text{pH} = 7{,}0$ jest obojętne.'
        feedback: 'O ładunku aminokwasu decyduje relacja $\text{pH}$ względem jego $\text{pI}$, a nie względem $7{,}0$!'
      - text: 'lizyna powędruje ku anodzie $(+)$, a alanina ku katodzie $(-)$.'
        feedback: 'Odwrotnie! Dla lizyny $\text{pH} = 7{,}0 < \text{pI} = 9{,}74$ (jest kationem $\to$ katoda $-$), a dla alaniny $\text{pH} = 7{,}0 > \text{pI} = 6{,}02$ (jest anionem $\to$ anoda $+$).'
      - text: 'oba aminokwasy powędrują ku katodzie $(-)$.'
        feedback: 'Alanina w $\text{pH} = 7{,}0$ jest powyżej swojego punktu $\text{pI} = 6{,}02$, więc przeważa jej forma anionowa.'
    explanation: 'Dla Lys: $\text{pH} < \text{pI} \implies \text{kation} \to \text{katoda }(-)$. Dla Ala: $\text{pH} > \text{pI} \implies \text{anion} \to \text{anoda }(+)$.'
  - question: 'Które z poniższych zestawień prawidłowo łączy poziom struktury białka ze stabilizującym go oddziaływaniem?'
    options:
      - text: 'struktura II-rzędowa – wiązania wodorowe w szkielecie łańcucha; struktura III-rzędowa – m.in. mostki disiarczkowe $-\text{S}-\text{S}-$ między resztami cysteiny'
        correct: true
      - text: 'struktura I-rzędowa – mostki disiarczkowe $-\text{S}-\text{S}-$; struktura II-rzędowa – wyłącznie wiązania jonowe'
        feedback: 'Strukturę I-rzędową tworzą wiązania peptydowe, a II-rzędową wiązania wodorowe w szkielecie głównym.'
      - text: 'struktura II-rzędowa – wiązania peptydowe; struktura IV-rzędowa – występuje w każdym białku niezależnie od liczby łańcuchów'
        feedback: 'Białka jednopodjednostkowe nie mają struktury IV-rzędowej, a wiązania peptydowe budują strukturę I-rzędową.'
      - text: 'denaturacja – zrywa wyłącznie wiązania peptydowe struktury I-rzędowej, pozostawiając $\alpha$-helisę nienaruszoną'
        feedback: 'Jest dokładnie odwrotnie: denaturacja niszczy struktury II–IV-rzędową, a wiązania peptydowe struktury I-rzędowej zostawia nienaruszone.'
    explanation: 'Wiązania wodorowe szkieletu ($\text{C}=\text{O}\cdots\text{H}-\text{N}$) budują $\alpha$-helisy i $\beta$-harmonijki (II-rz.), natomiast oddziaływania między łańcuchami bocznymi (w tym kowalencyjne mostki $-\text{S}-\text{S}-$ cysteiny) kształtują strukturę III-rzędową.'
  - question: 'Dlaczego wodny roztwór **sacharozy** z $\text{Cu(OH)}_2$ na zimno daje szafirowy roztwór, ale po ogrzaniu nie wytrąca ceglastoczerwonego $\text{Cu}_2\text{O}$?'
    options:
      - text: 'Sacharoza ma $8$ wolnych grup $-\text{OH}$ (tworzy kompleks na zimno), ale oba jej węgle anomeryczne (C-1 glukozy i C-2 fruktozy) są zablokowane w wiązaniu $\alpha$-1,2-$\beta$-$O$-glikozydowym.'
        correct: true
      - text: 'Sacharoza nie zawiera żadnych grup hydroksylowych $-\text{OH}$, a szafirowy kolor pochodzi od samego $\text{NaOH}$.'
        feedback: 'Bez sąsiednich grup $-\text{OH}$ nie powstaje szafirowy kompleks; sacharoza ma aż $8$ wolnych grup $-\text{OH}$.'
      - text: 'Sacharoza jest polisacharydem o wiązaniach $\beta$-1,4 i w ogóle nie rozpuszcza się w wodzie.'
        feedback: 'Sacharoza jest świetnie rozpuszczalnym w wodzie disacharydem ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$); opis dotyczy celulozy.'
      - text: 'Sacharoza podczas ogrzewania z $\text{Cu(OH)}_2$ ulega natychmiastowej hydrolizie do celulozy.'
        feedback: 'Wiązania $O$-glikozydowe nie hydrolizują w zasadowym środowisku próby Trommera, a produktami hydrolizy kwasowej sacharozy są glukoza i fruktoza.'
    explanation: 'Brak wolnego hydroksylu półacetalowego uniemożliwia otwarcie pierścienia do formy łańcuchowej z grupą $-\text{CHO}$, stąd brak właściwości redukujących.'
  - question: 'Rozważ produkcję octu z roztworu glukozy w dwóch etapach: fermentacja alkoholowa, a następnie fermentacja octowa. Które stwierdzenie o tych procesach i zasadach zielonej chemii jest **POPRAWNE**?'
    options:
      - text: 'Etap 1 zachodzi beztlenowo (drożdże, wydziela się $\text{CO}_2$), etap 2 wymaga tlenu z powietrza (bakterie octowe), a oba etapy wykorzystują biokatalizę enzymatyczną i surowce odnawialne.'
        correct: true
      - text: 'Oba etapy wymagają całkowitego braku tlenu, a ekonomia atomowa etapu 1 wynosi $100\%$.'
        feedback: 'Fermentacja octowa jest procesem TLENOWYM ($\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \to \text{CH}_3\text{COOH} + \text{H}_2\text{O}$), a w etapie 1 powstaje uboczny $\text{CO}_2$ ($\text{AE} \approx 51{,}1\%$).'
      - text: 'W etapie 1 z $1\ \text{mol}$ glukozy powstaje $1\ \text{mol}$ etanolu i $1\ \text{mol}$ kwasu mlekowego.'
        feedback: 'W fermentacji alkoholowej z $1\ \text{mol}$ glukozy powstają $2\ \text{mol}$ etanolu i $2\ \text{mol}\ \text{CO}_2$.'
      - text: 'Fermentacja octowa jest przykładem recyklingu energetycznego tworzyw sztucznych.'
        feedback: 'Fermentacja octowa to biochemiczne utlenianie etanolu do kwasu octowego, niezwiązane ze spalaniem tworzyw.'
    explanation: 'Połączenie beztlenowej fermentacji alkoholowej ($\text{C}_6\text{H}_{12}\text{O}_6 \to 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2$) z tlenową fermentacją octową ($\text{C}_2\text{H}_5\text{OH} + \text{O}_2 \to \text{CH}_3\text{COOH} + \text{H}_2\text{O}$) realizuje zasady zielonej chemii: odnawialny surowiec, wodne środowisko, łagodne warunki i biokatalizę.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie przed maturą z chemii'
text: |
  - **Identyfikacja związków organicznych** to najpewniejsze punkty na maturze: zawsze łącz wynik próby z jej wyjątkami ($\text{HCOOH}$ i fruktoza w Tollensie/Trommerze; sacharoza z $\text{Cu(OH)}_2$ na zimno vs na gorąco; dipeptyd vs tripeptyd w próbie biuretowej; glukoza vs fruktoza z wodą bromową).
  - W zadaniach rachunkowych pilnuj **środowiska i bilansu**: w estryfikacji objętość $V$ skraca się w $K$, w hydrolizie zasadowej peptydu powstają aniony i $+1\,\text{H}_2\text{O}$, w hydrolizie sacharozy po zakwaszeniu redukują oba powstałe cukry, a w elektroforezie porównuj $\text{pH}$ z $\text{pI}$.
  - Pamiętaj o spójności **ciągów przemian** i **zielonej chemii**: rozróżniaj wydajność eksperymentalną ($W$) od stechiometrycznej ekonomii atomowej ($\text{AE}$), która osiąga $100\%$ w reakcjach addycji.
```
