---
title: "Aminokwasy białkowe szeregu L: jony obojnacze, amfoteryczność i punkt izoelektryczny pI"
requirements: ["XVIII.6", "XVIII.7"]
minutes: 50
status: recenzja
goals:
  - 'zapiszesz wzór ogólny i wzory wybranych $\alpha$-aminokwasów białkowych oraz wykażesz, które z nich są chiralne (i dlaczego glicyna jest achiralna),'
  - 'narysujesz wzory aminokwasów szeregu L i D w projekcji Fischera,'
  - 'wyjaśnisz mechanizm powstawania jonu obojnaczego i jego wpływ na wysoką temperaturę topnienia oraz rozpuszczalność aminokwasów w wodzie,'
  - 'zapiszesz równania reakcji aminokwasów z kwasami i zasadami, obliczysz punkt izoelektryczny $\text{pI}$ i przewidzisz kierunek migracji aminokwasu w elektroforezie.'
keywords: [aminokwasy, alfa-aminokwasy, szereg L, projekcja Fischera, chiralność, glicyna, jon obojnaczy, zwitterjon, amfoteryczność, punkt izoelektryczny, elektroforeza]
---

## Kwas i zasada w jednej cząsteczce – cegiełki budujące życie

Wyobraź sobie związek organiczny o masie molowej zaledwie $75\ \text{g/mol}$ – czyli niemal identycznej jak kwas propionowy ($\text{CH}_3\text{CH}_2\text{COOH}$, $M = 74\ \text{g/mol}$). Kwas propionowy jest cieczą i topi się już w $-21\,^\circ\text{C}$. Tymczasem **glicyna** ($\text{H}_2\text{N}-\text{CH}_2-\text{COOH}$) tworzy twarde, bezbarwne kryształy, które rozkładają się dopiero w okolicach **$233\,^\circ\text{C}$** i nie chcą rozpuszczać się w benzynie! Skąd ta przepaść ponad $250$ stopni? Odpowiedź tkwi w tym, że w jednej cząsteczce aminokwasu spotykają się kwas i zasada, które... zobojętniają się nawzajem.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'W tej lekcji łączymy chemię grup aminowej i karboksylowej ze skalą pH oraz stereochemią (izomerią optyczną).'
tabs:
  - label: 'Aminokwasy ze szkoły podstawowej'
    text: 'Najprostszy aminokwas to glicyna (kwas aminooctowy). Jej cząsteczka zawiera dwie przeciwstawne grupy funkcyjne: zasadową $-\text{NH}_2$ i kwasową $-\text{COOH}$.'
    link: /lekcja/pp2025-sp-8-chemia/aminokwasy-i-bialka
    linkLabel: 'Wróć do podstaw aminokwasów (klasa VIII)'
  - label: 'Grupy funkcyjne w cząsteczce'
    text: 'Związki wielofunkcyjne łączą właściwości wszystkich obecnych w nich grup – tu grupy karboksylowej (donor $\text{H}^+$) i aminowej (akceptor $\text{H}^+$).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: 'Wróć do grup funkcyjnych (klasa II)'
  - label: 'Skala pH i odczyn'
    text: 'Im niższe $\text{pH}$, tym większe stężenie kationów $\text{H}_3\text{O}^+$; im wyższe $\text{pH}$, tym większe stężenie anionów $\text{OH}^-$.'
    link: /lekcja/pp2025-sp-8-chemia/laboratorium-skala-ph-i-wskazniki
    linkLabel: 'Wróć do skali pH (klasa VIII)'
```

## Budowa α-aminokwasów białkowych

Wszystkie $20$ podstawowych aminokwasów budujących białka organizmów żywych to **$\alpha$-aminokwasy** (czyli kwasy 2-aminokarboksylowe). Przedrostek **$\alpha$** oznacza, że grupa aminowa ($-\text{NH}_2$) jest przyłączona do atomu węgla leżącego **bezpośrednio obok** grupy karboksylowej ($-\text{COOH}$), czyli do atomu węgla numer $2$ (zwanego węglem $\alpha$, $\text{C}_\alpha$).

```callout
kind: definicja
title: 'Wzór ogólny α-aminokwasów białkowych'
text: |
  $$
  \text{R}-\text{CH}(\text{NH}_2)-\text{COOH}
  $$
  Każdy $\alpha$-aminokwas białkowy zbudowany jest ze stałego szkieletu ($-\text{CH}(\text{NH}_2)-\text{COOH}$) oraz charakterystycznego **łańcucha bocznego $\text{R}$**, który decyduje o właściwościach fizykochemicznych i charakterze kwasowo-zasadowym reszty aminokwasowej (wyjątkiem jest cykliczna prolina z drugorzędową grupą aminową).
```

Poniższa tabela zestawia najważniejsze aminokwasy białkowe, które regularnie pojawiają się w zadaniach maturalnych:

| Nazwa (skrót) | Łańcuch boczny $\text{R}$ | Wzór półstrukturalny | Charakter chemiczny | Masa molowa ($\text{g/mol}$) |
| :--- | :--- | :--- | :--- | :--- |
| **Glicyna** (Gly) | $-\text{H}$ | $\text{H}_2\text{N}-\text{CH}_2-\text{COOH}$ | obojętny (**achiralny!**) | $75$ |
| **Alanina** (Ala) | $-\text{CH}_3$ | $\text{CH}_3-\text{CH}(\text{NH}_2)-\text{COOH}$ | obojętny (niepolarny) | $89$ |
| **Seryna** (Ser) | $-\text{CH}_2\text{OH}$ | $\text{HOCH}_2-\text{CH}(\text{NH}_2)-\text{COOH}$ | obojętny (polarny, ma $-\text{OH}$) | $105$ |
| **Cysteina** (Cys) | $-\text{CH}_2\text{SH}$ | $\text{HSCH}_2-\text{CH}(\text{NH}_2)-\text{COOH}$ | obojętny (tworzy mostki $-\text{S}-\text{S}-$) | $121$ |
| **Fenyloalanina** (Phe) | $-\text{CH}_2\text{C}_6\text{H}_5$ | $\text{C}_6\text{H}_5\text{CH}_2-\text{CH}(\text{NH}_2)-\text{COOH}$ | obojętny (aromatyczny) | $165$ |
| **Kwas asparaginowy** (Asp) | $-\text{CH}_2\text{COOH}$ | $\text{HOOC}-\text{CH}_2-\text{CH}(\text{NH}_2)-\text{COOH}$ | **kwasowy** (dwie grupy $-\text{COOH}$) | $133$ |
| **Kwas glutaminowy** (Glu) | $-(\text{CH}_2)_2\text{COOH}$ | $\text{HOOC}-(\text{CH}_2)_2-\text{CH}(\text{NH}_2)-\text{COOH}$ | **kwasowy** (dwie grupy $-\text{COOH}$) | $147$ |
| **Lizyna** (Lys) | $-(\text{CH}_2)_4\text{NH}_2$ | $\text{H}_2\text{N}-(\text{CH}_2)_4-\text{CH}(\text{NH}_2)-\text{COOH}$ | **zasadowy** (dwie grupy $-\text{NH}_2$) | $146$ |

## Chiralność i projekcja Fischera – szereg konfiguracyjny L

Spójrz na cztery podstawniki przy węglu $\alpha$: $-\text{COOH}$, $-\text{NH}_2$, $-\text{H}$ oraz $-\text{R}$. Dopóki $\text{R} \neq -\text{H}$, wszystkie cztery podstawniki są **różne**, więc atom węgla $\alpha$ jest **centrum stereogenicznym (asymetrycznym atomem węgla $\text{C}^*$)**. Taki aminokwas jest **chiralny** i istnieje w postaci pary **enancjomerów** (niepokrywających się odbić lustrzanych), skręcających płaszczyznę światła spolaryzowanego o taki sam kąt w przeciwne strony.

```callout
kind: zapamietaj
title: 'Glicyna jest jedynym achiralnym aminokwasem białkowym!'
text: |
  W glicynie ($\text{R} = -\text{H}$) atom węgla $\alpha$ ma **dwa jednakowe atomy wodoru** ($\text{H}_2\text{N}-\text{CH}_2-\text{COOH}$). Nie jest więc centrum stereogenicznym: glicyna jest **achiralna**, nie wykazuje czynności optycznej i nie należy ani do szeregu L, ani do szeregu D.
```

Aby jednoznacznie przedstawić konfigurację przestrzenną na płaszczyźnie, stosujemy **projekcję Fischera**:
1. Główny łańcuch węglowy rysujemy **pionowo**, umieszczając najbardziej utleniony atom węgla (grupę $-\text{COOH}$) **na górze**, a łańcuch boczny $-\text{R}$ **na dole** (wiązania pionowe skierowane są „za kartkę”, od obserwatora).
2. Podstawniki poziome ($-\text{NH}_2$ oraz $-\text{H}$) skierowane są „przed kartkę” (ku obserwatorowi).
3. Jeśli w poprawnie narysowanej projekcji Fischera grupa aminowa $-\text{NH}_2$ znajduje się **po lewej stronie**, związek należy do **szeregu konfiguracyjnego L** (od łac. *laevus* – lewy). Gdy $-\text{NH}_2$ leży **po prawej stronie**, mamy enancjomer **szeregu D** (*dexter* – prawy).

```text
         COOH                    COOH
          |                       |
   H2N — C* — H            H — C* — NH2
          |                       |
         CH3                     CH3

     L-alanina               D-alanina
  (-NH2 po lewej)         (-NH2 po prawej)
```

Wszystkie naturalne aminokwasy wbudowywane przez rybosomy w białka organizmów żywych należą do **szeregu konfiguracyjnego L** (z pominięciem achiralnej glicyny).

## Powstawanie jonu obojnaczego i właściwości fizyczne aminokwasów

Wewnątrz jednej cząsteczki (oraz między sąsiednimi cząsteczkami w krysztale i w roztworze wodnym) kwasowa grupa $-\text{COOH}$ przekazuje proton $\text{H}^+$ zasadowej grupie $-\text{NH}_2$. Powstaje **jon obojnaczy** (zwitterjon) – drobina mająca jednocześnie ładunek dodatni i ujemny, której całkowity ładunek elektryczny wynosi **zero**:

$$
\text{H}_2\text{N}-\text{CH}(\text{R})-\text{COOH} \rightleftharpoons {}^+\text{H}_3\text{N}-\text{CH}(\text{R})-\text{COO}^-
$$

Budowa jonu obojnaczego tłumaczy zagadkę ze wstępu lekcji:
- **Kryształy jonowe i wysoka temperatura topnienia:** w stanie stałym aminokwasy występują jako jony obojnacze powiązane silnymi oddziaływaniami elektrostatycznymi (jak w solach, np. $\text{NaCl}$). Rozerwanie sieci jonowej wymaga dużej energii, stąd $T_t > 200\,^\circ\text{C}$ (często z rozkładem).
- **Dobra rozpuszczalność w wodzie, słaba w rozpuszczalnikach niepolarnych:** silnie polarne jony obojnacze są świetnie hydratowane przez dipole wody, natomiast praktycznie nie rozpuszczają się w eterze czy heksanie.

## Amfoteryczność, równowagi jonowe i punkt izoelektryczny pI

Ponieważ jon obojnaczy ma zarówno kwasową grupę $-\text{NH}_3^+$ (donor protonu), jak i zasadową grupę $-\text{COO}^-$ (akceptor protonu), aminokwasy są związkami **amfoterycznymi** – reagują z mocnymi kwasami i z mocnymi zasadami!

- **Reakcja z kwasem ($\text{HCl}$) – powstaje kation aminokwasu (sól – chlorowodorek):**

$$
{}^+\text{H}_3\text{N}-\text{CH}(\text{R})-\text{COO}^- + \text{H}_3\text{O}^+ \rightleftharpoons {}^+\text{H}_3\text{N}-\text{CH}(\text{R})-\text{COOH} + \text{H}_2\text{O}
$$

$$
\text{H}_2\text{N}-\text{CH}_2-\text{COOH} + \text{HCl} \rightarrow [{}^+\text{H}_3\text{N}-\text{CH}_2-\text{COOH}]\text{Cl}^-
$$

- **Reakcja z zasadą ($\text{NaOH}$) – powstaje anion aminokwasu (sól sodowa):**

$$
{}^+\text{H}_3\text{N}-\text{CH}(\text{R})-\text{COO}^- + \text{OH}^- \rightleftharpoons \text{H}_2\text{N}-\text{CH}(\text{R})-\text{COO}^- + \text{H}_2\text{O}
$$

$$
\text{H}_2\text{N}-\text{CH}_2-\text{COOH} + \text{NaOH} \rightarrow \text{H}_2\text{N}-\text{CH}_2-\text{COONa} + \text{H}_2\text{O}
$$

Zobacz na modelu, jak zmienia się forma aminokwasu i jego zachowanie w polu elektrycznym, gdy zmieniamy $\text{pH}$ roztworu:

```scene
model: chemia/aminokwas-jon-obojnaczy-i-pi
title: Forma aminokwasu zależy od pH
caption: 'U góry forma, której w danym pH jest najwięcej, w środku udział wszystkich form (kropkowane linie – wartości pKₐ z lekcji), na dole pasek bibuły do elektroforezy. Plama odsuwa się od startu tym dalej, im większy jest średni ładunek drobin – długość przesunięcia jest umowna.'
height: 520
markers: false
params: { aminokwas: ala, ph: 1, wniosek: true }
controls:
  - id: aminokwas
    label: Aminokwas
    type: choice
    options: [{ value: ala, label: alanina }, { value: asp, label: kwas asparaginowy }, { value: lys, label: lizyna }]
  - { id: ph, label: pH roztworu, type: slider, min: 0, max: 14, step: 0.01, value: 1 }
steps:
  - title: Alanina w mocnym kwasie
    text: 'W $\text{pH} = 1$ obie grupy są sprotonowane: $-\text{NH}_3^+$ i $-\text{COOH}$. Przeważa kation o ładunku $+1$, więc plama na bibule wędruje do elektrody ujemnej – katody $(-)$.'
    state: { aminokwas: ala, ph: 1 }
  - title: Grupa karboksylowa oddaje proton
    text: 'Przy $\text{pH} = \text{p}K_{a1} = 2{,}34$ połowa drobin oddała już proton z grupy $-\text{COOH}$: krzywe kationu i jonu obojnaczego przecinają się na wysokości $50\%$. Średni ładunek spada do $+0{,}5$, a plama przesuwa się o połowę mniej.'
    state: { aminokwas: ala, ph: 2.34 }
  - title: Ładunek zero – punkt izoelektryczny
    text: 'W $\text{pH} = 6{,}02$ prawie wszystkie drobiny to jony obojnacze ${}^+\text{H}_3\text{N}-\text{CH}(\text{CH}_3)-\text{COO}^-$, a nieliczne kationy i aniony równoważą się. Średni ładunek wynosi $0$ i plama stoi na starcie. To $\text{pH}$ nazywamy **punktem izoelektrycznym** alaniny: $\text{pI} = \frac{2{,}34 + 9{,}69}{2}$.'
    state: { aminokwas: ala, ph: 6.02 }
  - title: Alanina w zasadzie
    text: 'Powyżej $\text{p}K_{a2} = 9{,}69$ jony $\text{OH}^-$ odebrały proton od grupy $-\text{NH}_3^+$. Przeważa anion $\text{H}_2\text{N}-\text{CH}(\text{CH}_3)-\text{COO}^-$ i plama wędruje do anody $(+)$.'
    state: { aminokwas: ala, ph: 11 }
  - title: Kwas asparaginowy w pH = 6,0
    text: 'Kwas asparaginowy ma drugą grupę $-\text{COOH}$ w łańcuchu bocznym ($\text{p}K_{aR} = 3{,}65$). W $\text{pH} = 6{,}0$ obie grupy karboksylowe oddały protony: ładunek $-1$, ruch do anody. Jego punkt izoelektryczny leży daleko po kwasowej stronie: $\text{pI} = 2{,}77$.'
    state: { aminokwas: asp, ph: 6 }
  - title: Lizyna w pH = 6,0
    text: 'Lizyna ma w łańcuchu bocznym drugą grupę aminową. W $\text{pH} = 6{,}0$ obie grupy aminowe są sprotonowane, a grupa karboksylowa – zdysocjowana: ładunek $+1$, ruch do katody. W tym samym buforze alanina stoi na starcie – tak rozdziela się mieszaninę z Przykładu 2.'
    state: { aminokwas: lys, ph: 6 }
  - title: Twoja kolej
    text: 'Wybierz kwas asparaginowy i przesuwaj suwak $\text{pH}$. Przy jakim $\text{pH}$ plama przestaje się przesuwać? Sprawdź, czy wynik zgadza się ze średnią $\text{p}K_{a1}$ i $\text{p}K_{aR}$.'
    state: { aminokwas: asp, ph: 7 }
parts:
  - id: forma
    name: Forma, której jest najwięcej
    text: 'Wzór półstrukturalny wokół atomu $\text{C}_\alpha$. Grupy z ładunkiem dodatnim są różowe, z ujemnym – niebieskie.'
  - id: wykres
    name: Udział form w zależności od pH
    text: 'Policzony z wartości $\text{p}K_a$ z lekcji. Przy $\text{pH} = \text{p}K_a$ dwie sąsiednie formy mają po $50\%$.'
  - id: pi
    name: Punkt izoelektryczny
    text: '$\text{pH}$, w którym średni ładunek drobin wynosi zero – średnia dwóch wartości $\text{p}K_a$ otaczających formę o ładunku $0$.'
  - id: elektroforeza
    name: Pasek do elektroforezy
    text: 'Bibuła nasączona buforem o danym $\text{pH}$: z lewej katoda $(-)$, z prawej anoda $(+)$. Drobiny o średnim ładunku dodatnim wędrują do katody, o ujemnym – do anody.'
```

To, która forma jonowa dominuje w roztworze, zależy od $\text{pH}$ względem **punktu izoelektrycznego ($\text{pI}$)** danego aminokwasu.

```callout
kind: definicja
title: 'Punkt izoelektryczny (pI)'
text: |
  **Punkt izoelektryczny ($\text{pI}$)** to taka wartość $\text{pH}$ roztworu, przy której średni ładunek elektryczny drobin aminokwasu wynosi **zero** (stężenie jonu obojnaczego jest maksymalne, a ewentualne śladowe stężenia kationów i anionów są sobie równe). W punkcie $\text{pI}$ aminokwas **nie porusza się w polu elektrycznym** i wykazuje najmniejszą rozpuszczalność w wodzie.
```

Zbierzmy w punktach to, co widać na modelu – formy jonowe aminokwasu w funkcji $\text{pH}$ i jego zachowanie podczas **elektroforezy** (rozdziału w polu elektrycznym):

```steps
title: 'Formy jonowe aminokwasu w funkcji pH i kierunek migracji w elektroforezie'
done: 'Potrafię określić dominującą formę aminokwasu i kierunek jego ruchu w polu elektrycznym!'
steps:
  - title: 'Środowisko silnie kwasowe: pH < pI (nadmiar jonów H₃O⁺)'
    text: 'Wysokie stężenie protonów powoduje protonowanie grupy $-\text{COO}^-$. Dominuje **kation** ${}^+\text{H}_3\text{N}-\text{CH}(\text{R})-\text{COOH}$ o ładunku wypadkowym $+1$. W polu elektrycznym kation wędruje w stronę elektrody ujemnej – **katody $(-)$**.'
  - title: 'Punkt izoelektryczny: pH = pI'
    text: 'Dominuje elektrycznie obojętny **jon obojnaczy** ${}^+\text{H}_3\text{N}-\text{CH}(\text{R})-\text{COO}^-$ (ładunek wypadkowy $0$). W polu elektrycznym drobina **pozostaje na linii startu** – brak migracji w stronę którejkolwiek elektrody.'
  - title: 'Środowisko zasadowe: pH > pI (nadmiar jonów OH⁻)'
    text: 'Jony $\text{OH}^-$ odbierają proton od grupy $-\text{NH}_3^+$. Dominuje **anion** $\text{H}_2\text{N}-\text{CH}(\text{R})-\text{COO}^-$ o ładunku wypadkowym $-1$. W polu elektrycznym anion wędruje w stronę elektrody dodatniej – **anody $(+)$**.'
  - title: 'Dlaczego aminokwasy mają różne wartości pI?'
    text: 'Dla **aminokwasów obojętnych** (Gly, Ala, Ser, Phe) $\text{pI} \approx 5{,}5\text{–}6{,}1$ (blisko $\text{pH} = 6$, lekko kwasowo, bo $-\text{COOH}$ jest nieco mocniejszym kwasem niż $-\text{NH}_2$ zasadą). Dla **aminokwasów kwasowych** (Asp, Glu – druga grupa $-\text{COOH}$) trzeba silnie zakwasić roztwór, by cofnąć jej dysocjację, więc $\text{pI} \approx 2{,}8\text{–}3{,}2$. Dla **aminokwasów zasadowych** (Lys – druga grupa $-\text{NH}_2$) trzeba zalkalizować roztwór, więc $\text{pI} \approx 9{,}7$.'
  - title: 'Jak obliczać pI z wartości pKa?'
    text: 'Zawsze bierzemy średnią arytmetyczną **dwóch wartości $\text{p}K_a$ otaczających formę o ładunku $0$**: dla aminokwasu obojętnego $\text{pI} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$; dla kwasowego $\text{pI} = \frac{\text{p}K_{a1} + \text{p}K_{aR}}{2}$; dla zasadowego $\text{pI} = \frac{\text{p}K_{a2} + \text{p}K_{aR}}{2}$.'
```

## Przykłady obliczeniowe i problemowe krok po kroku

```derivation
title: 'Przykład 1 – Obliczanie punktu izoelektrycznego alaniny i kwasu asparaginowego'
intro: 'Dane są wartości stałych kwasowych: dla alaniny $\text{p}K_{a1} = 2{,}34$, $\text{p}K_{a2} = 9{,}69$; dla kwasu asparaginowego $\text{p}K_{a1} = 1{,}88$ (grupa $\alpha$-$\text{COOH}$), $\text{p}K_{aR} = 3{,}65$ (grupa $-\text{COOH}$ w łańcuchu bocznym), $\text{p}K_{a2} = 9{,}60$ (grupa $-\text{NH}_3^+$). Oblicz $\text{pI}$ obu aminokwasów.'
parts:
  - label: 'a) Alanina (aminokwas obojętny)'
    task: '\text{pI}(\text{Ala}) = ?'
    idea: 'Alanina ma tylko dwie grupy jonizujące, które bezpośrednio otaczają jon obojnaczy – oblicz ich średnią arytmetyczną.'
    steps:
      - eq: '\text{Ala}^+ \xrightleftharpoons{\text{p}K_{a1}=2{,}34} \text{Ala}^0 \xrightleftharpoons{\text{p}K_{a2}=9{,}69} \text{Ala}^-'
        op: 'Liczymy średnią dwóch wartości $\text{p}K_a$'
      - eq: '\text{pI}(\text{Ala}) = \frac{2{,}34 + 9{,}69}{2} = \frac{12{,}03}{2} = 6{,}015 \approx 6{,}02'
    final: '\text{pI}(\text{Ala}) \approx 6{,}02'
  - label: 'b) Kwas asparaginowy (aminokwas kwasowy)'
    task: '\text{pI}(\text{Asp}) = ?'
    idea: 'Zapisz kolejność dysocjacji wszystkich trzech protonów i wybierz parę wartości $\text{p}K_a$ sąsiadującą z formą elektrycznie obojętną $\text{Asp}^0$.'
    steps:
      - eq: '\text{Asp}^+ \xrightleftharpoons{\text{p}K_{a1}=1{,}88} \text{Asp}^0 \xrightleftharpoons{\text{p}K_{aR}=3{,}65} \text{Asp}^- \xrightleftharpoons{\text{p}K_{a2}=9{,}60} \text{Asp}^{2-}'
        op: 'Formę $\text{Asp}^0$ otaczają $\text{p}K_{a1} = 1{,}88$ oraz $\text{p}K_{aR} = 3{,}65$'
        why: 'W silnie kwasowym roztworze obie grupy karboksylowe są sprotonowane (ładunek $+1$). Po oddaniu pierwszego protonu ($\text{p}K_{a1}$) powstaje jon obojnaczy o ładunku $0$, a po oddaniu drugiego ($\text{p}K_{aR}$) anion o ładunku $-1$.'
      - eq: '\text{pI}(\text{Asp}) = \frac{1{,}88 + 3{,}65}{2} = \frac{5{,}53}{2} = 2{,}765 \approx 2{,}77'
    final: '\text{pI}(\text{Asp}) \approx 2{,}77'
```

```derivation
title: 'Przykład 2 – Rozdział mieszaniny aminokwasów metodą elektroforezy'
intro: 'Mieszaninę kwasu asparaginowego ($\text{pI} = 2{,}77$), alaniny ($\text{pI} = 6{,}02$) i lizyny ($\text{pI} = 9{,}74$) naniesiono na środek paska bibuły nasączonego buforem o $\text{pH} = 6{,}0$ i podłączono prąd stały. Określ kierunek migracji każdego aminokwasu.'
task: '\text{Kierunek migracji Asp, Ala i Lys w buforze o }\text{pH} = 6{,}0'
idea: 'Dla każdego aminokwasu porównaj $\text{pH}$ buforu z jego punktem izoelektrycznym $\text{pI}$: gdy $\text{pH} > \text{pI}$ powstaje anion (idzie do anody $+$), a gdy $\text{pH} < \text{pI}$ powstaje kation (idzie do katody $-$).'
steps:
  - eq: '\text{Asp: }\text{pH} = 6{,}0 > \text{pI} = 2{,}77 \implies \text{dominuje anion }\text{Asp}^- \text{ (kierunek: anoda }+\text{)}'
    op: 'Sprawdzamy alaninę, której $\text{pI}$ jest niemal równe $\text{pH}$ buforu'
  - eq: '\text{Ala: }\text{pH} = 6{,}0 \approx \text{pI} = 6{,}02 \implies \text{dominuje jon obojnaczy }\text{Ala}^0 \text{ (pozostaje na starcie)}'
    op: 'Sprawdzamy zasadową lizynę'
  - eq: '\text{Lys: }\text{pH} = 6{,}0 < \text{pI} = 9{,}74 \implies \text{dominuje kation }\text{Lys}^+ \text{ (kierunek: katoda }-\text{)}'
final: '\text{Asp} \rightarrow \text{anoda }(+),\quad \text{Ala} \rightarrow \text{start},\quad \text{Lys} \rightarrow \text{katoda }(-)'
result: 'Elektroforeza w buforze o $\text{pH} = 6{,}0$ pozwala na całkowite rozdzielenie tej trójskładnikowej mieszaniny na trzy osobne plamy.'
```

```derivation
title: 'Przykład 3 – Identyfikacja aminokwasu na podstawie miareczkowania zasadą'
intro: 'Próbkę o masie $7{,}35\ \text{g}$ czystego białkowego $\alpha$-monoaminokwasu dikarboksylowego rozpuszczono w wodzie i całkowicie zobojętniono za pomocą $100\ \text{cm}^3$ roztworu $\text{NaOH}$ o stężeniu $1{,}0\ \text{mol/dm}^3$. Ustal masę molową i zidentyfikuj ten aminokwas.'
task: 'M(\text{aminokwasu}) = ?\quad \text{oraz wzór półstrukturalny}'
idea: 'Monoaminokwas dikarboksylowy ma $2$ grupy $-\text{COOH}$, więc reaguje z $\text{NaOH}$ w stosunku molowym $1:2$. Wyznacz liczbę moli aminokwasu, oblicz jego masę molową i dopasuj długość łańcucha węglowego.'
steps:
  - eq: 'n(\text{NaOH}) = c \cdot V = 1{,}0\ \frac{\text{mol}}{\text{dm}^3} \cdot 0{,}100\ \text{dm}^3 = 0{,}10\ \text{mol}'
    op: 'Uwzględniamy stosunek molowy $n(\text{aminokwas}) : n(\text{NaOH}) = 1 : 2$'
    why: 'Każda z dwóch grup karboksylowych oddaje po jednym protonie jonowi $\text{OH}^-$, tworząc sól disodową.'
  - eq: 'n(\text{aminokwas}) = \frac{0{,}10\ \text{mol}}{2} = 0{,}050\ \text{mol}'
    op: 'Obliczamy masę molową aminokwasu'
  - eq: 'M = \frac{m}{n} = \frac{7{,}35\ \text{g}}{0{,}050\ \text{mol}} = 147\ \frac{\text{g}}{\text{mol}}'
    op: 'Odejmujemy masę stałego fragmentu $-\text{CH}(\text{NH}_2)(\text{COOH})_2$ ($119\ \text{g/mol}$), aby wyznaczyć liczbę grup $-\text{CH}_2-$'
  - eq: 'M(\text{reszty węglowodorowej}) = 147 - 119 = 28\ \frac{\text{g}}{\text{mol}} \implies 2 \times (-\text{CH}_2-)'
final: '\text{HOOC}-\text{CH}_2-\text{CH}_2-\text{CH}(\text{NH}_2)-\text{COOH}\quad (\text{kwas glutaminowy, }M = 147\ \text{g/mol})'
```

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Chiralność i projekcja Fischera L-seryny'
prompt: 'Oceń, czy cząsteczka seryny ($\text{HOCH}_2-\text{CH}(\text{NH}_2)-\text{COOH}$) jest chiralna. Podaj położenie grup przy centrum stereogenicznym w projekcji Fischera dla enancjomeru L-seryny.'
hint: 'Wypisz wszystkie cztery podstawniki przy atomie węgla $\alpha$ i przypomnij sobie zasadę położenia grupy $-\text{NH}_2$ w szeregu L.'
idea: 'Sprawdź, czy cztery podstawniki przy $\text{C}_\alpha$ są różne, a następnie umieść $-\text{COOH}$ u góry, $-\text{CH}_2\text{OH}$ u dołu i $-\text{NH}_2$ po lewej.'
steps:
  - eq: '\text{Podstawniki przy C}_\alpha\text{: }-\text{COOH},\ -\text{NH}_2,\ -\text{H},\ -\text{CH}_2\text{OH}\ \text{(4 różne)}'
    op: 'Ustalamy układ w projekcji Fischera dla szeregu L'
  - eq: '\text{Góra: }-\text{COOH},\quad \text{Dół: }-\text{CH}_2\text{OH},\quad \text{Lewa: }-\text{NH}_2,\quad \text{Prawa: }-\text{H}'
final: '\text{L-seryna jest chiralna; grupa }-\text{NH}_2\text{ znajduje się po lewej stronie}'
```

```reveal
title: 'Ćwiczenie 2 – Równania amfoteryczności glicyny w formie jonowej'
prompt: 'Zapisz w formie jonowej skróconej równania reakcji jonu obojnaczego glicyny z: a) kwasem solnym ($\text{H}_3\text{O}^+$), b) wodorotlenkiem sodu ($\text{OH}^-$).'
hint: 'W kwasie proton przyłącza się do zasadowej grupy $-\text{COO}^-$, a w zasadzie jon $\text{OH}^-$ odbiera proton od kwasowej grupy $-\text{NH}_3^+$.'
parts:
  - label: 'a) Reakcja z kwasem (kationy oksoniowe)'
    task: '{}^+\text{H}_3\text{N}-\text{CH}_2-\text{COO}^- + \text{H}_3\text{O}^+ \rightleftharpoons ?'
    idea: 'Grupa karboksylanowa $-\text{COO}^-$ przyjmuje proton, powstaje kation glicyniowy.'
    steps:
      - eq: '{}^+\text{H}_3\text{N}-\text{CH}_2-\text{COO}^- + \text{H}_3\text{O}^+ \rightleftharpoons {}^+\text{H}_3\text{N}-\text{CH}_2-\text{COOH} + \text{H}_2\text{O}'
    final: '{}^+\text{H}_3\text{N}-\text{CH}_2-\text{COO}^- + \text{H}_3\text{O}^+ \rightleftharpoons {}^+\text{H}_3\text{N}-\text{CH}_2-\text{COOH} + \text{H}_2\text{O}'
  - label: 'b) Reakcja z zasadą (aniony wodorotlenkowe)'
    task: '{}^+\text{H}_3\text{N}-\text{CH}_2-\text{COO}^- + \text{OH}^- \rightleftharpoons ?'
    idea: 'Grupa $-\text{NH}_3^+$ oddaje proton jonowi $\text{OH}^-$, powstaje anion glicynianowy i woda.'
    steps:
      - eq: '{}^+\text{H}_3\text{N}-\text{CH}_2-\text{COO}^- + \text{OH}^- \rightleftharpoons \text{H}_2\text{N}-\text{CH}_2-\text{COO}^- + \text{H}_2\text{O}'
    final: '{}^+\text{H}_3\text{N}-\text{CH}_2-\text{COO}^- + \text{OH}^- \rightleftharpoons \text{H}_2\text{N}-\text{CH}_2-\text{COO}^- + \text{H}_2\text{O}'
```

```reveal
title: 'Ćwiczenie 3 – Punkt izoelektryczny lizyny i jej forma w pH krwi'
prompt: 'Dla lizyny (aminokwas zasadowy) wartości stałych kwasowych wynoszą: $\text{p}K_{a1} = 2{,}18$, $\text{p}K_{a2} = 8{,}95$, $\text{p}K_{aR} = 10{,}53$. Oblicz $\text{pI}$ lizyny i określ ładunek jej dominującej formy oraz kierunek migracji w polu elektrycznym przy fizjologicznym $\text{pH} = 7{,}4$.'
hint: 'W silnym kwasie obie grupy aminowe lizyny są sprotonowane, więc jej początkowy ładunek to $+2$. Wypisz po kolei ładunki: $+2 \to +1 \to 0 \to -1$.'
idea: 'Formę obojętną $\text{Lys}^0$ otaczają dwie wyższe wartości $\text{p}K_a$ (obie grupy aminowe), a w $\text{pH} = 7{,}4$ znajdujemy się pomiędzy $\text{p}K_{a1}$ a $\text{p}K_{a2}$.'
steps:
  - eq: '\text{Lys}^{2+} \xrightleftharpoons{2{,}18} \text{Lys}^+ \xrightleftharpoons{8{,}95} \text{Lys}^0 \xrightleftharpoons{10{,}53} \text{Lys}^-'
    op: 'Obliczamy średnią z dwóch wartości sąsiadujących z $\text{Lys}^0$'
  - eq: '\text{pI}(\text{Lys}) = \frac{8{,}95 + 10{,}53}{2} = \frac{19{,}48}{2} = 9{,}74'
    op: 'Porównujemy $\text{pH} = 7{,}4$ z $\text{pI} = 9{,}74$ oraz ze schematem form'
  - eq: '2{,}18 < 7{,}4 < 8{,}95 \implies \text{dominuje kation }\text{Lys}^+\text{ (ładunek }+1\text{)}'
final: '\text{pI}(\text{Lys}) = 9{,}74;\quad \text{w }\text{pH} = 7{,}4\text{ dominuje }\text{Lys}^+\text{ (migracja ku katodzie }-)'
```

## Utrwalenie pojęć

```match
title: 'Dopasuj aminokwas do jego cechy charakterystycznej'
pairs:
  - left: 'Glicyna (Gly)'
    right: 'Jedyny białkowy $\alpha$-aminokwas nieposiadający centrum stereogenicznego'
  - left: 'Cysteina (Cys)'
    right: 'Zawiera grupę tiolową $-\text{SH}$, zdolną do tworzenia mostków disiarczkowych'
  - left: 'Kwas asparaginowy (Asp)'
    right: 'Aminokwas kwasowy z dodatkową grupą $-\text{COOH}$; niskie $\text{pI} \approx 2{,}8$'
  - left: 'Lizyna (Lys)'
    right: 'Aminokwas zasadowy z dodatkową grupą $-\text{NH}_2$; wysokie $\text{pI} \approx 9{,}7$'
  - left: 'Fenyloalanina (Phe)'
    right: 'Aminokwas aromatyczny z pierścieniem benzenowym w łańcuchu bocznym'
```

```flashcards
title: 'Fiszki – aminokwasy i jony obojnacze'
cards:
  - front: 'Co oznacza litera $\alpha$ w nazwie „$\alpha$-aminokwas”?'
    back: 'Grupa aminowa $-\text{NH}_2$ jest połączona z atomem węgla C-2, czyli bezpośrednio sąsiadującym z grupą karboksylową $-\text{COOH}$.'
  - front: 'Jak rozpoznać aminokwas szeregu L w projekcji Fischera?'
    back: 'Gdy grupa $-\text{COOH}$ znajduje się na górze, a łańcuch boczny $\text{R}$ na dole, grupa $-\text{NH}_2$ leży po LEWEJ stronie.'
  - front: 'Dlaczego aminokwasy mają wysokie temperatury topnienia ($> 200\,^\circ\text{C}$)?'
    back: 'W stanie stałym tworzą kryształy jonowe zbudowane z jonów obojnaczych ${}^+\text{H}_3\text{N}-\text{CH}(\text{R})-\text{COO}^-$, silnie przyciągających się elektrostatycznie.'
  - front: 'W którą stronę migruje aminokwas podczas elektroforezy, gdy $\text{pH} < \text{pI}$?'
    back: 'Występuje głównie jako kation (ładunek dodatni), dlatego wędruje w stronę elektrody ujemnej – katody $(-)$.'
  - front: 'W którą stronę migruje aminokwas podczas elektroforezy, gdy $\text{pH} = \text{pI}$?'
    back: 'Nie migruje (pozostaje na linii startu), ponieważ dominuje elektrycznie obojętny jon obojnaczy o wypadkowym ładunku $0$.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – aminokwasy, jony obojnacze i punkt pI'
questions:
  - question: 'Który z wymienionych białkowych $\alpha$-aminokwasów **NIE** wykazuje czynności optycznej?'
    options:
      - text: 'glicyna'
        correct: true
      - text: 'alanina'
        feedback: 'Alanina ma przy węglu $\alpha$ cztery różne podstawniki ($-\text{COOH}$, $-\text{NH}_2$, $-\text{H}$, $-\text{CH}_3$), więc jest chiralna.'
      - text: 'seryna'
        feedback: 'Seryna ma łańcuch boczny $-\text{CH}_2\text{OH}$, różny od pozostałych trzech podstawników przy $\text{C}_\alpha$, więc jest chiralna.'
      - text: 'cysteina'
        feedback: 'Cysteina ma przy $\text{C}_\alpha$ grupę $-\text{CH}_2\text{SH}$, więc posiada centrum stereogeniczne i jest czynna optycznie.'
    explanation: 'W glicynie ($\text{H}_2\text{N}-\text{CH}_2-\text{COOH}$) przy węglu $\alpha$ znajdują się dwa identyczne atomy wodoru, dlatego cząsteczka nie ma centrum stereogenicznego i jest achiralna.'
  - question: 'Który zapis przedstawia dominującą formę alaniny w silnie zasadowym roztworze wodnym ($\text{pH} = 12$)?'
    options:
      - text: '$\text{CH}_3-\text{CH}(\text{NH}_2)-\text{COO}^-$'
        correct: true
      - text: '$\text{CH}_3-\text{CH}(\text{NH}_3^+)-\text{COO}^-$'
        feedback: 'To jon obojnaczy, który dominuje w pobliżu punktu izoelektrycznego ($\text{pH} \approx 6{,}0$).'
      - text: '$\text{CH}_3-\text{CH}(\text{NH}_3^+)-\text{COOH}$'
        feedback: 'To kation alaniniowy, który dominuje w środowisku silnie kwasowym ($\text{pH} < 2{,}3$).'
      - text: '$\text{CH}_3-\text{CH}(\text{NH}_2)-\text{COOH}$'
        feedback: 'Forma obojętna niejonowa praktycznie nie występuje w roztworze wodnym, a w $\text{pH} = 12$ grupa $-\text{COOH}$ jest całkowicie zdeprotonowana.'
    explanation: 'W środowisku silnie zasadowym ($\text{pH} > \text{pI}$) nadmiar jonów $\text{OH}^-$ odbiera proton od grupy $-\text{NH}_3^+$ jonu obojnaczego i powstaje anion alaninianowy.'
  - question: 'Dlaczego glicyna ($\text{H}_2\text{N}-\text{CH}_2-\text{COOH}$) topi się z rozkładem powyżej $230\,^\circ\text{C}$, podczas gdy jej izomer konstytucyjny – nitroetan ($\text{CH}_3\text{CH}_2\text{NO}_2$) – jest cieczą o temperaturze topnienia $-90\,^\circ\text{C}$?'
    options:
      - text: 'Glicyna w stanie stałym występuje w postaci jonów obojnaczych tworzących sieć jonową o silnych oddziaływaniach elektrostatycznych.'
        correct: true
      - text: 'Glicyna ma znacznie większą masę molową niż nitroetan.'
        feedback: 'Izomery konstytucyjne mają identyczny wzór sumaryczny ($\text{C}_2\text{H}_5\text{NO}_2$) i dokładnie taką samą masę molową ($75\ \text{g/mol}$).'
      - text: 'Cząsteczki glicyny łączą się w krysztale wiązaniami kowalencyjnymi w jeden gigantyczny polimer.'
        feedback: 'Krystaliczna glicyna nie tworzy wiązań peptydowych – jej kryształ budują pojedyncze jony obojnacze powiązane siłami elektrostatycznymi i wiązaniami wodorowymi.'
      - text: 'Nitroetan jest związkiem całkowicie niepolarnym, a glicyna tworzy wiązania metaliczne.'
        feedback: 'Wiązania metaliczne występują w metalach; w glicynie kluczową rolę odgrywają wiązania jonowe między jonami obojnaczymi.'
    explanation: 'Wewnątrzcząsteczkowy transfer protonu tworzy jony obojnacze ${}^+\text{H}_3\text{N}-\text{CH}_2-\text{COO}^-$, których silne przyciąganie elektrostatyczne w krysztale odpowiada za wysoką temperaturę topnienia.'
  - question: 'Punkt izoelektryczny kwasu glutaminowego wynosi $\text{pI} = 3{,}22$, a fenyloalaniny $\text{pI} = 5{,}48$. W elektroforezie prowadzonej w buforze o $\text{pH} = 5{,}5$:'
    options:
      - text: 'kwas glutaminowy powędruje ku anodzie $(+)$, a fenyloalanina pozostanie na linii startu.'
        correct: true
      - text: 'kwas glutaminowy powędruje ku katodzie $(-)$, a fenyloalanina ku anodzie $(+)$.'
        feedback: 'Sprawdź nierówność: dla Glu mamy $\text{pH} = 5{,}5 > \text{pI} = 3{,}22$, więc Glu jest anionem i wędruje do anody $(+)$, a nie katody.'
      - text: 'oba aminokwasy powędrują ku katodzie $(-)$, ponieważ $\text{pH} < 7$.'
        feedback: 'O ładunku aminokwasu decyduje relacja $\text{pH}$ do $\text{pI}$ danego aminokwasu, a nie do wartości $7$!'
      - text: 'oba aminokwasy pozostaną na linii startu.'
        feedback: 'Tylko aminokwas o $\text{pI} \approx \text{pH}$ nie migruje; dla kwasu glutaminowego różnica między $5{,}5$ a $3{,}22$ jest bardzo duża.'
    explanation: 'Ponieważ dla kwasu glutaminowego $\text{pH} > \text{pI}$, występuje on jako anion (migracja ku anodzie $+$). Dla fenyloalaniny $\text{pH} \approx \text{pI}$, więc dominuje jon obojnaczy (brak ruchu).'
  - question: 'Jaką objętość roztworu $\text{HCl}$ o stężeniu $0{,}50\ \text{mol/dm}^3$ zużyje się na całkowite przeprowadzenie $0{,}10\ \text{mol}$ lizyny (aminokwas z dwiema grupami $-\text{NH}_2$) z formy obojętnej w kation o ładunku $+2$?'
    options:
      - text: '$400\ \text{cm}^3$'
        correct: true
      - text: '$200\ \text{cm}^3$'
        feedback: 'To objętość odpowiadająca $0{,}10\ \text{mol}$ $\text{HCl}$ – wystarczyłaby na zaledwie jeden proton na cząsteczkę lizyny.'
      - text: '$100\ \text{cm}^3$'
        feedback: 'Policz ponownie: $0{,}10\ \text{dm}^3 \cdot 0{,}50\ \text{mol/dm}^3 = 0{,}05\ \text{mol}$ $\text{HCl}$, czyli czterokrotnie za mało.'
      - text: '$800\ \text{cm}^3$'
        feedback: 'Lizyna przechodzi z ładunku $0$ do $+2$, przyłączając $2\ \text{mol}$ $\text{H}^+$ na $1\ \text{mol}$ aminokwasu ($0{,}20\ \text{mol}$ $\text{HCl}$), a nie $4\ \text{mol}$.'
    explanation: 'Przejście z ładunku $0$ do $+2$ wymaga $2\ \text{mol}$ $\text{HCl}$ na $1\ \text{mol}$ lizyny, czyli $0{,}20\ \text{mol}$ $\text{HCl}$. Objętość roztworu to $V = \frac{0{,}20\ \text{mol}}{0{,}50\ \text{mol/dm}^3} = 0{,}40\ \text{dm}^3 = 400\ \text{cm}^3$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - Białkowe **$\alpha$-aminokwasy** mają wzór ogólny $\text{R}-\text{CH}(\text{NH}_2)-\text{COOH}$ i należą do **szeregu konfiguracyjnego L** ($-\text{NH}_2$ po lewej w projekcji Fischera). Wyjątkiem jest **glicyna**, która nie ma centrum stereogenicznego (jest achiralna).
  - W stanie stałym i w roztworze o $\text{pH} = \text{pI}$ aminokwasy istnieją jako **jony obojnacze** (${}^+\text{H}_3\text{N}-\text{CH}(\text{R})-\text{COO}^-$), co nadaje im wysokie temperatury topnienia i dobrą rozpuszczalność w wodzie.
  - Aminokwasy są **amfoteryczne**: z kwasami tworzą kationy (chlorowodorki), a z zasadami aniony (sole metali).
  - W **elektroforezie** o kierunku migracji decyduje relacja $\text{pH}$ do $\text{pI}$: dla $\text{pH} < \text{pI}$ kation idzie do **katody $(-)$**, dla $\text{pH} = \text{pI}$ aminokwas **stoi na starcie**, a dla $\text{pH} > \text{pI}$ anion idzie do **anody $(+)$**.
```
