---
title: "Iloczyn jonowy wody Kw, skala pH i obliczanie pH po zmieszaniu roztworów"
requirements: ["VI.3", "VI.4", "VI.6"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz pojęcie autodysocjacji wody i iloczynu jonowego wody Kw oraz związek pH + pOH = 14 w 25 °C,
  - obliczysz pH oraz pOH wodnych roztworów mocnych i słabych kwasów oraz zasad, a także przewidzisz zmianę pH podczas rozcieńczania,
  - wyznaczysz odczyn i pH roztworu po zmieszaniu kwasu z zasadą w ilościach stechiometrycznych i niestechiometrycznych,
  - dobierzesz wskaźniki kwasowo-zasadowe (oranż metylowy, fenoloftaleina, papierek uniwersalny) do określania odczynu roztworu i miareczkowania.
keywords: [autodysocjacja wody, iloczyn jonowy wody, skala pH, pOH, zobojętnianie, nadmiar reagenta, wskaźniki kwasowo-zasadowe, miareczkowanie]
---

## Dlaczego spadek pH krwi o 0,3 zagraża życiu?

Prawidłowe pH ludzkiej krwi mieści się w niezwykle wąskim przedziale $7{,}35$–$7{,}45$. Spadek o zaledwie $0{,}30$ jednostki (do $7{,}10$) oznacza już ciężką kwasicę wymagającą natychmiastowej pomocy medycznej. Skąd tak ogromna wrażliwość na pozornie drobną zmianę liczby?

Ponieważ skala pH jest **logarytmiczna**: spadek pH o $0{,}30$ oznacza **dwukrotny** wzrost stężenia jonów oksoniowych $\text{H}_3\text{O}^+$, a spadek o $1{,}0$ – aż **dziesięciokrotny** wzrost ich stężenia!

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli potrzebujesz szybkiego przypomnienia logarytmów dziesiętnych, wskaźników lub reakcji zobojętniania, wybierz kartę.
tabs:
  - label: Logarytm dziesiętny
    text: 'Logarytm o podstawie $10$ ($\log x$) to wykładnik potęgi, do której trzeba podnieść $10$, aby dostać $x$: $\log(10^{-a}) = -a$ oraz $\log(a \cdot b) = \log a + \log b$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/logarytm
    linkLabel: Przypomnij sobie logarytmy (matematyka LO)
  - label: Skala pH i wskaźniki
    text: 'Wskaźniki kwasowo-zasadowe zmieniają barwę w charakterystycznych przedziałach pH, pozwalając wizualnie ocenić odczyn roztworu.'
    link: /lekcja/pp2025-sp-8-chemia/laboratorium-skala-ph-i-wskazniki
    linkLabel: Wróć do laboratorium pH i wskaźników
  - label: Reakcja zobojętniania
    text: 'Istotą reakcji zobojętniania mocnego kwasu mocną zasadą jest łączenie się jonów $\text{H}^+ + \text{OH}^- \rightarrow \text{H}_2\text{O}$ w stosunku molowym $1 : 1$.'
    link: /lekcja/pp2025-sp-8-chemia/laboratorium-reakcja-zobojetniania
    linkLabel: Przypomnij sobie reakcję zobojętniania
```

## Autodysocjacja wody i iloczyn jonowy wody Kw

Nawet idealnie czysta, wielokrotnie destylowana woda wykazuje minimalne przewodnictwo elektryczne. Dzieje się tak, ponieważ cząsteczki wody są **amfiprotyczne** i ulegają w znikomym stopniu reakcji **autodysocjacji (autoprotolizy)**:

$$
\text{H}_2\text{O} + \text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + \text{OH}^- \qquad (\text{skrótowo: } \text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-)
$$

W stałej temperaturze iloczyn stężeń molowych jonów $\text{H}_3\text{O}^+$ i $\text{OH}^-$ w **każdym** roztworze wodnym (kwasowym, obojętnym i zasadowym!) jest stały i nazywa się **iloczynem jonowym wody $K_w$**.

```callout
kind: definicja
title: Iloczyn jonowy wody (Kw)
text: |
  $$
  K_w = [\text{H}_3\text{O}^+] \cdot [\text{OH}^-] = 1{,}0 \cdot 10^{-14} \qquad \text{(w temperaturze } 25\ ^\circ\text{C)}
  $$

  Ujemny logarytm dziesiętny z $K_w$ oznaczamy symbolem $\text{p}K_w$:

  $$
  \text{p}K_w = -\log K_w = 14{,}0 \qquad \text{(w } 25\ ^\circ\text{C)}
  $$

  W czystej wodzie w $25\ ^\circ\text{C}$ zachodzi $[\text{H}_3\text{O}^+] = [\text{OH}^-] = \sqrt{10^{-14}} = 1{,}0 \cdot 10^{-7}\ \text{mol/dm}^3$.
```

```callout
kind: ciekawostka
title: 'Czy czysta woda zawsze ma pH = 7?'
text: |
  Autodysocjacja wody jest procesem **endoenergetycznym ($\Delta H > 0$)**. Zgodnie z regułą przekory wzrost temperatury przesuwa ją w prawo, więc **ze wzrostem temperatury $K_w$ rośnie**! Na przykład w $100\ ^\circ\text{C}$ mamy $K_w \approx 5{,}1 \cdot 10^{-13}$, co daje $[\text{H}_3\text{O}^+] = [\text{OH}^-] \approx 7{,}2 \cdot 10^{-7}\ \text{mol/dm}^3$, czyli $\text{pH} \approx 6{,}14$. Wrząca czysta woda ma pH mniejsze od $7$, ale jej odczyn nadal jest **obojętny**, bo zawsze decyduje równość $[\text{H}_3\text{O}^+] = [\text{OH}^-]$!
```

## Definicja pH, pOH i skala odczynu

Operowanie potęgami typu $10^{-12}$ czy $3{,}2 \cdot 10^{-5}$ jest niewygodne, dlatego duński chemik Søren Sørensen wprowadził wykładniki **pH** i **pOH**:

$$
\text{pH} = -\log[\text{H}_3\text{O}^+] \iff [\text{H}_3\text{O}^+] = 10^{-\text{pH}}
$$

$$
\text{pOH} = -\log[\text{OH}^-] \iff [\text{OH}^-] = 10^{-\text{pOH}}
$$

Logarytmując obustronnie iloczyn jonowy wody $[\text{H}_3\text{O}^+] \cdot [\text{OH}^-] = 10^{-14}$, otrzymujemy podstawowe równanie wiążące pH i pOH w $25\ ^\circ\text{C}$:

$$
\text{pH} + \text{pOH} = \text{p}K_w = 14
$$

| Odczyn roztworu | Relacja stężeń jonów (każda $T$) | Wartość w $25\ ^\circ\text{C}$ |
| --- | --- | --- |
| **Kwasowy** | $[\text{H}_3\text{O}^+] > [\text{OH}^-]$ | $\text{pH} < 7$ (oraz $\text{pOH} > 7$) |
| **Obojętny** | $[\text{H}_3\text{O}^+] = [\text{OH}^-]$ | $\text{pH} = 7$ (oraz $\text{pOH} = 7$) |
| **Zasadowy** | $[\text{H}_3\text{O}^+] < [\text{OH}^-]$ | $\text{pH} > 7$ (oraz $\text{pOH} < 7$) |

Zwróć uwagę na relację stężeń jonów $\text{H}^+$ i $\text{OH}^-$ w poniższej scenie – w każdym roztworze wodnym obecne są **oba** jony naraz, ponieważ zawsze obowiązuje $K_w = [\text{H}_3\text{O}^+][\text{OH}^-] = 10^{-14}$.

```scene
model: chemia/skala-ph-i-zobojetnianie
title: Jony oksoniowe i wodorotlenkowe a odczyn roztworu
caption: 'W lupie widać jony $\text{H}^+$ i $\text{OH}^-$ oraz kilka cząsteczek wody (pominięto jony przeciwne). Liczby drobin są symboliczne – ilustrują przewagę jednego rodzaju jonów.'
height: 420
params: { widok: skala, skala: false, wskaznik: brak }
controls:
  - id: roztwor
    label: Roztwór
    type: choice
    options: [{ value: kwas, label: kwas }, { value: woda, label: woda }, { value: zasada, label: zasada }]
steps:
  - title: Czysta woda – równowaga jonów
    text: 'W wodzie destylowanej w $25\ ^\circ\text{C}$ zachodzi $[\text{H}_3\text{O}^+] = [\text{OH}^-] = 10^{-7}\ \text{mol/dm}^3$, więc $\text{pH} = 7$ – odczyn **obojętny**.'
    state: { roztwor: woda }
  - title: Roztwór kwasu
    text: 'Dodanie kwasu zwiększa $[\text{H}_3\text{O}^+]$, a ze względu na stałość $K_w$ jednocześnie maleje $[\text{OH}^-]$. Ponieważ $[\text{H}_3\text{O}^+] > [\text{OH}^-]$, mamy $\text{pH} < 7$.'
    state: { roztwor: kwas }
    focus: jon-h
  - title: Roztwór zasady
    text: 'Dodanie zasady zwiększa $[\text{OH}^-]$ i obniża $[\text{H}_3\text{O}^+]$. Ponieważ $[\text{OH}^-] > [\text{H}_3\text{O}^+]$, mamy $\text{pH} > 7$.'
    state: { roztwor: zasada }
    focus: jon-oh
  - title: Zawsze obecne są oba jony
    text: 'Przełączaj roztwory: nawet w silnym kwasie są śladowe ilości $\text{OH}^-$, a w silnej zasadzie – śladowe ilości $\text{H}_3\text{O}^+$, tak aby ich iloczyn zawsze wynosił $10^{-14}$.'
    state: { roztwor: woda }
parts:
  - id: zlewka
    name: Zlewka z roztworem
    text: 'Wszystkie trzy roztwory są bezbarwne – do odróżnienia odczynu potrzebny jest wskaźnik lub pehametr.'
  - id: lupa
    name: Podgląd drobinowy
    text: 'Uproszczony model ilustrujący relację między stężeniami $[\text{H}_3\text{O}^+]$ i $[\text{OH}^-]$.'
  - id: jon-h
    name: Kation oksoniowy (H⁺ / H₃O⁺)
    text: 'Jego przewaga nad $\text{OH}^-$ wyznacza odczyn kwasowy ($\text{pH} < 7$).'
  - id: jon-oh
    name: Anion wodorotlenkowy (OH⁻)
    text: 'Jego przewaga nad $\text{H}_3\text{O}^+$ wyznacza odczyn zasadowy ($\text{pH} > 7$).'
  - id: woda
    name: Cząsteczki wody
    text: 'Rozpuszczalnik i uczestnik równowagi autoprotolizy.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Praca z kwasami i zasadami wymaga okularów ochronnych i rękawic.'
```

## Wskaźniki kwasowo-zasadowe i miareczkowanie

W praktyce laboratoryjnej odczyn określamy za pomocą **wskaźników kwasowo-zasadowych** (słabych kwasów lub zasad organicznych, których forma zdysocjowana i niezdysocjowana mają różne barwy) albo **pehametru**. Zestawienie obowiązkowych wskaźników maturalnych:

| Wskaźnik | Odczyn kwasowy | Odczyn obojętny ($\text{pH} = 7$) | Odczyn zasadowy | Przybliżony zakres zmiany barwy |
| --- | --- | --- | --- | --- |
| **Oranż metylowy** | **czerwony** | **żółty** | **żółty** | $\text{pH}\; 3{,}1$–$4{,}4$ (pomarańczowy) |
| **Fenoloftaleina** | **bezbarwna** | **bezbarwna** | **malinowa** | $\text{pH}\; 8{,}3$–$10{,}0$ |
| **Papierek uniwersalny** | **czerwony / pomarańczowy** | **żółty / żółtozielony** | **zielony / niebieski / granatowy** | cała skala $\text{pH}\; 1$–$14$ |

**Miareczkowanie alkacymetryczne** (obowiązkowe doświadczenie uczniowskie): do kolby stożkowej z odmierzoną pipetą objętością analizowanego roztworu (np. zasady sodowej $\text{NaOH}$ o nieznanym stężeniu) dodajemy $2$–$3$ krople wskaźnika (np. fenoloftaleiny – roztwór staje się malinowy). Następnie z **biurety** wkraplamy powoli roztwór mianowany kwasu (np. $\text{HCl}$ o znanym stężeniu), cały czas mieszając, aż jedna kropla spowoduje trwałe odbarwienie roztworu (**punkt końcowy miareczkowania**). Na podstawie odczytanej z biurety objętości kwasu obliczamy nieznane stężenie zasady ze stechiometrii reakcji zobojętniania.

## Cztery typy obliczeń maturalnych z pH

### 1. Mocne kwasy i mocne zasady

Elektrolit mocny dysocjuje w $100\%$, więc:
- dla jednoprotonowego kwasu mocnego ($\text{HCl}$, $\text{HNO}_3$, $\text{HBr}$): $[\text{H}^+] = c_{\text{kwasu}}$;
- dla rozcieńczonego $\text{H}_2\text{SO}_4$ (w uproszczeniu maturalnym przy założeniu całkowitej dysocjacji obu stopni): $[\text{H}^+] = 2 \cdot c_{\text{H}_2\text{SO}_4}$;
- dla zasady mocnej typu $\text{MOH}$ ($\text{NaOH}$, $\text{KOH}$): $[\text{OH}^-] = c_{\text{zasady}}$;
- dla zasady mocnej typu $\text{M(OH)}_2$ ($\text{Ba(OH)}_2$, $\text{Ca(OH)}_2$): **$[\text{OH}^-] = 2 \cdot c_{\text{zasady}}$** (częsta pułapka – nie zapomnij pomnożyć przez $2$!).

### 2. Słabe kwasy i słabe zasady

Korzystamy z prawa rozcieńczeń Ostwalda z poprzedniej lekcji:
- dla słabego kwasu $\text{HA}$: $[\text{H}^+] = c_0 \alpha$ (lub $[\text{H}^+] \approx \sqrt{K_a \cdot c_0}$ gdy $\frac{c_0}{K_a} \ge 400$), a potem $\text{pH} = -\log[\text{H}^+]$;
- dla słabej zasady ($\text{NH}_3\text{(aq)}$): $[\text{OH}^-] = c_0 \alpha$ (lub $[\text{OH}^-] \approx \sqrt{K_b \cdot c_0}$ gdy $\frac{c_0}{K_b} \ge 400$), a potem $\text{pOH} = -\log[\text{OH}^-]$ i $\text{pH} = 14 - \text{pOH}$.

### 3. Rozcieńczanie roztworów – mocny vs słaby elektrolit

```callout
kind: zapamietaj
title: 'Zmiana pH przy rozcieńczaniu (klasyk CKE!)'
text: |
  - **Mocny kwas:** $10$-krotne rozcieńczenie zmniejsza $[\text{H}^+]$ dokładnie $10$-krotnie $\implies$ **pH rośnie o $1$** (np. z $2$ do $3$).
  - **Mocna zasada:** $10$-krotne rozcieńczenie zmniejsza $[\text{OH}^-]$ dokładnie $10$-krotnie $\implies$ **pH maleje o $1$** (np. z $12$ do $11$).
  - **Słaby kwas (gdy $c_0 / K_a \ge 400$):** ze wzoru $[\text{H}^+] \approx \sqrt{K_a \cdot c_0}$ wynika, że **$100$-krotne rozcieńczenie** zmniejsza $[\text{H}^+]$ dopiero **$10$-krotnie** (bo jednocześnie rośnie $\alpha$) $\implies$ aby pH słabego kwasu wzrosło o $1$, trzeba go rozcieńczyć **$100$-krotnie**, a nie $10$-krotnie!
  - **Granica fizyczna:** przez samo rozcieńczanie wodą destylowaną w $25\ ^\circ\text{C}$ kwas **nigdy nie przekroczy $\text{pH} = 7$** (a zasada nie spadnie poniżej $7$) – w skrajnie rozcieńczonych roztworach ($\le 10^{-6}\ \text{mol/dm}^3$) trzeba uwzględnić jony z autodysocjacji wody!
```

### 4. Odczyn i pH po zmieszaniu kwasu z zasadą

Zobacz najpierw, co dzieje się z jonami, gdy wlewamy kwas do zasady – na liczbach z Przykładu 2.

```scene
model: chemia/ph-mieszanie-kwasu-z-zasada
title: Zobojętnianie z nadmiarem – skąd bierze się odczyn mieszaniny?
caption: 'Kropki to porcje jonów: różowa – $\text{H}^+$, niebieska – $\text{OH}^-$, każda po $0{,}0025\ \text{mola}$ (jony $\text{Na}^+$, $\text{Ba}^{2+}$ i $\text{Cl}^-$ pominięto – nie biorą udziału w reakcji). Przycisk w scenie miesza roztwory; $25\ ^\circ\text{C}$, objętości się sumują.'
height: 500
controls:
  - { id: vZasady, label: Objętość zasady, type: slider, min: 100, max: 400, step: 50, value: 300, unit: ' cm³' }
  - id: zasada
    label: Zasada
    type: choice
    value: naoh
    options: [{ value: naoh, label: 'NaOH 0,15 mol/dm³' }, { value: baoh2, label: 'Ba(OH)₂ 0,10 mol/dm³' }]
  - id: wskaznik
    label: Wskaźnik
    type: choice
    value: fenoloftaleina
    options: [{ value: fenoloftaleina, label: fenoloftaleina }, { value: oranz, label: oranż metylowy }, { value: papierek, label: papierek uniwersalny }]
steps:
  - title: Najpierw liczymy mole jonów
    text: 'Z lewej $200\ \text{cm}^3$ $\text{HCl}$ o stężeniu $0{,}20\ \text{mol/dm}^3$, z prawej $300\ \text{cm}^3$ $\text{NaOH}$ o stężeniu $0{,}15\ \text{mol/dm}^3$. To $0{,}040\ \text{mola}$ $\text{H}^+$ ($16$ kropek) i $0{,}045\ \text{mola}$ $\text{OH}^-$ ($18$ kropek).'
    state: { vZasady: 300, zasada: naoh, wskaznik: fenoloftaleina, gotowe: false }
  - title: Pary H⁺ + OH⁻ łączą się w wodę
    text: 'Naciśnij **Zmieszaj**. Jony reagują w stosunku $1 : 1$: każda para $\text{H}^+ + \text{OH}^-$ daje cząsteczkę wody i znika z roztworu. Zobojętnia się $16$ par, zostają $2$ kropki $\text{OH}^-$ – nadmiar $0{,}0050\ \text{mola}$.'
    state: { vZasady: 300, zasada: naoh, wskaznik: fenoloftaleina, gotowe: false }
  - title: Nadmiar w całej objętości
    text: 'Nadmiar rozkłada się w $200 + 300 = 500\ \text{cm}^3$ mieszaniny: $[\text{OH}^-] = 0{,}010\ \text{mol/dm}^3$, $\text{pOH} = 2{,}0$, $\text{pH} = 12{,}0$. Fenoloftaleina barwi się na malinowo.'
    state: { vZasady: 300, zasada: naoh, wskaznik: fenoloftaleina, gotowe: true }
  - title: Za mało zasady
    text: 'Przy $200\ \text{cm}^3$ $\text{NaOH}$ ($0{,}030\ \text{mola}$ $\text{OH}^-$) zostaje nadmiar $0{,}010\ \text{mola}$ $\text{H}^+$ w $0{,}400\ \text{dm}^3$: $[\text{H}^+] = 0{,}025\ \text{mol/dm}^3$ i $\text{pH} = 1{,}6$. Fenoloftaleina pozostaje bezbarwna.'
    state: { vZasady: 200, zasada: naoh, wskaznik: fenoloftaleina, gotowe: true }
  - title: Ba(OH)₂ – dwa jony OH⁻ z jednej drobiny
    text: '$200\ \text{cm}^3$ $\text{Ba(OH)}_2$ o stężeniu $0{,}10\ \text{mol/dm}^3$ to $0{,}020\ \text{mola}$ zasady, ale aż $0{,}040\ \text{mola}$ jonów $\text{OH}^-$ – dokładnie tyle, ile $\text{H}^+$. Nadmiaru nie ma: $\text{pH} = 7{,}0$.'
    state: { vZasady: 200, zasada: baoh2, wskaznik: fenoloftaleina, gotowe: true }
  - title: Twoja kolej
    text: 'Zmieniaj objętość $\text{NaOH}$ suwakiem i za każdym razem przewidź odczyn, zanim naciśniesz **Zmieszaj**. Między którymi objętościami pH przeskakuje z kwasowego na zasadowe?'
    state: { vZasady: 250, zasada: naoh, wskaznik: papierek, gotowe: false }
parts:
  - id: kwas
    name: Roztwór kwasu
    text: '$n_{\text{H}^+} = c \cdot V$; objętość koniecznie w $\text{dm}^3$.'
  - id: zasada
    name: Roztwór zasady
    text: 'Dla $\text{Ba(OH)}_2$ liczba moli $\text{OH}^-$ to $2 \cdot c \cdot V$.'
  - id: mieszanina
    name: Mieszanina
    text: 'Objętość końcowa to suma objętości obu roztworów – w niej rozkłada się nadmiar.'
  - id: jony
    name: Porcje jonów
    text: 'Każda kropka to $0{,}0025\ \text{mola}$ jonów. Para $\text{H}^+ + \text{OH}^-$ znika, bo powstaje woda.'
  - id: rachunek
    name: Rachunek moli
    text: 'Mole $\text{H}^+$ i $\text{OH}^-$ przed reakcją oraz nadmiar po zobojętnieniu.'
  - id: wynik
    name: pH mieszaniny
    text: 'Stężenie nadmiaru w łącznej objętości, potem pOH i pH (w $25\ ^\circ\text{C}$: $\text{pH} + \text{pOH} = 14$).'
```

```steps
title: 'Algorytm obliczania pH po zmieszaniu roztworów kwasu i zasady'
steps:
  - title: '1. Policz mole jonów H⁺ i OH⁻ przed reakcją'
    text: 'Korzystaj z $n = c \cdot V$ (objętość koniecznie w $\text{dm}^3$!). Dla $\text{Ba(OH)}_2$ lub $\text{Ca(OH)}_2$ pomnóż liczbę moli zasady przez $2$ ($n_{\text{OH}^-} = 2 \cdot c \cdot V$).'
  - title: '2. Porównaj n(H⁺) i n(OH⁻) – zobojętnianie 1 : 1'
    text: 'Jony reagują według równania $\text{H}^+ + \text{OH}^- \rightarrow \text{H}_2\text{O}$. Jeśli $n_{\text{H}^+} = n_{\text{OH}^-}$: dla mocnego kwasu + mocnej zasady otrzymujemy $\text{pH} = 7$. Uwaga: jeśli jeden z reagentów był **słaby**, powstająca sól ulega hydrolizie (słaby kwas + mocna zasada $\Rightarrow$ odczyn **zasadowy**; mocny kwas + słaba zasada $\Rightarrow$ odczyn **kwasowy**)!'
  - title: '3. Oblicz nadmiar reagenta i całkowitą objętość'
    text: 'Gdy jeden z mocnych reagentów jest w nadmiarze, odejmij mniejszą liczbę moli od większej: $n_{\text{nadm}} = |n_{\text{H}^+} - n_{\text{OH}^-}|$. Zsumuj objętości obu roztworów: $V_{\text{całk}} = V_1 + V_2$.'
  - title: '4. Oblicz końcowe stężenie i pH'
    text: 'Podziel $n_{\text{nadm}}$ przez $V_{\text{całk}}$! Jeśli w nadmiarze pozostały jony $\text{H}^+$ $\Rightarrow$ liczysz od razu $\text{pH} = -\log[\text{H}^+]$. Jeśli pozostały jony $\text{OH}^-$ $\Rightarrow$ liczysz $\text{pOH} = -\log[\text{OH}^-]$, a następnie $\text{pH} = 14 - \text{pOH}$.'
done: Ten 4-etapowy schemat rozwiązuje każde maturalne zadanie na mieszanie mocnych kwasów i zasad!
```

## Przykłady obliczeniowe krok po kroku

```derivation
title: 'Przykład 1 – pH mocnej zasady Ba(OH)₂ oraz słabego kwasu CH₃COOH'
intro: 'Oblicz w temperaturze $25\ ^\circ\text{C}$ wartość pH: a) roztworu wodorotlenku baru $\text{Ba(OH)}_2$ o stężeniu $0{,}0050\ \text{mol/dm}^3$, b) roztworu kwasu octowego $\text{CH}_3\text{COOH}$ o stężeniu $0{,}10\ \text{mol/dm}^3$ ($K_a = 1{,}8 \cdot 10^{-5}$, $\log 1{,}34 \approx 0{,}13$).'
parts:
  - label: 'a) Mocna zasada Ba(OH)₂ (c = 0,0050 mol/dm³)'
    task: '\text{Ba(OH)}_2 \xrightarrow{\text{H}_2\text{O}} \text{Ba}^{2+} + 2\text{OH}^-'
    idea: 'Z $1\ \text{mola}$ $\text{Ba(OH)}_2$ powstają $2\ \text{mole}$ jonów $\text{OH}^-$, więc najpierw podwój stężenie, oblicz pOH, a potem $\text{pH} = 14 - \text{pOH}$.'
    steps:
      - eq: '[\text{OH}^-] = 2 \cdot 0{,}0050\ \frac{\text{mol}}{\text{dm}^3} = 0{,}010\ \frac{\text{mol}}{\text{dm}^3} = 1{,}0 \cdot 10^{-2}\ \frac{\text{mol}}{\text{dm}^3}'
        op: 'Obliczamy pOH, a następnie pH'
      - eq: '\text{pOH} = -\log(1{,}0 \cdot 10^{-2}) = 2{,}0 \implies \text{pH} = 14{,}0 - 2{,}0 = 12{,}0'
    final: '\text{pH} = 12{,}0'
  - label: 'b) Słaby kwas CH₃COOH (c₀ = 0,10 mol/dm³, Ka = 1,8 · 10⁻⁵)'
    task: '[\text{H}^+] = \sqrt{K_a \cdot c_0}'
    idea: 'Sprawdź warunek uproszczenia Ostwalda, wyznacz $[\text{H}^+]$ i oblicz $-\log[\text{H}^+]$.'
    steps:
      - eq: '\frac{c_0}{K_a} = \frac{0{,}10}{1{,}8 \cdot 10^{-5}} \approx 5556 \ge 400'
        op: 'Warunek spełniony – obliczamy $[\text{H}^+]$'
      - eq: '[\text{H}^+] = \sqrt{1{,}8 \cdot 10^{-5} \cdot 0{,}10} = \sqrt{1{,}8 \cdot 10^{-6}} \approx 1{,}34 \cdot 10^{-3}\ \frac{\text{mol}}{\text{dm}^3}'
        op: 'Logarytmujemy ze znakiem minus'
      - eq: '\text{pH} = -\log(1{,}34 \cdot 10^{-3}) = 3 - \log(1{,}34) \approx 3 - 0{,}13 = 2{,}87'
    final: '\text{pH} \approx 2{,}87'
```

```derivation
title: 'Przykład 2 – pH po zmieszaniu kwasu solnego z zasadą sodową w nadmiarze'
intro: 'Zmieszano $200\ \text{cm}^3$ roztworu $\text{HCl}$ o stężeniu $0{,}20\ \text{mol/dm}^3$ z $300\ \text{cm}^3$ roztworu $\text{NaOH}$ o stężeniu $0{,}15\ \text{mol/dm}^3$ w $25\ ^\circ\text{C}$ (przyjmij addytywność objętości). Oblicz pH otrzymanego roztworu i podaj barwę fenoloftaleiny.'
steps:
  - label: 'Krok 1 – Liczby moli jonów H⁺ i OH⁻'
    eq: 'n_{\text{H}^+} = 0{,}200\ \text{dm}^3 \cdot 0{,}20\ \frac{\text{mol}}{\text{dm}^3} = 0{,}040\ \text{mol}'
    op: 'Analogicznie dla zasady sodowej'
  - eq: 'n_{\text{OH}^-} = 0{,}300\ \text{dm}^3 \cdot 0{,}15\ \frac{\text{mol}}{\text{dm}^3} = 0{,}045\ \text{mol}'
    op: 'Porównujemy liczby moli i obliczamy nadmiar jonów $\text{OH}^-$'
  - label: 'Krok 2 – Nadmiar jonów OH⁻ po zobojętnieniu'
    eq: 'n_{\text{OH}^-,\text{nadm}} = 0{,}045\ \text{mol} - 0{,}040\ \text{mol} = 0{,}0050\ \text{mol}'
    op: 'Dzielimy przez łączną objętość mieszaniny $V_{\text{całk}} = 0{,}200 + 0{,}300 = 0{,}500\ \text{dm}^3$'
    why: 'Najczęstszy błąd to pominięcie rozcieńczenia w sumie objętości $V_1 + V_2$!'
  - label: 'Krok 3 – Stężenie OH⁻, pOH i pH'
    eq: '[\text{OH}^-] = \frac{0{,}0050\ \text{mol}}{0{,}500\ \text{dm}^3} = 0{,}010\ \frac{\text{mol}}{\text{dm}^3} = 1{,}0 \cdot 10^{-2}\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Wyznaczamy pOH i pH'
  - eq: '\text{pOH} = 2{,}0 \implies \text{pH} = 14{,}0 - 2{,}0 = 12{,}0'
final: '\text{pH} = 12{,}0'
result: 'Roztwór ma odczyn zasadowy ($\text{pH} = 12{,}0$), więc fenoloftaleina zabarwi się w nim na **malinowo**.'
```

```derivation
title: 'Przykład 3 – w jakim stosunku objętościowym zmieszać kwas i zasadę, aby uzyskać zadane pH?'
intro: 'W jakim stosunku objętościowym $V_1 : V_2$ należy zmieszać wodny roztwór $\text{HNO}_3$ o $\text{pH} = 1{,}0$ z wodnym roztworem $\text{KOH}$ o $\text{pH} = 13{,}0$, aby otrzymać roztwór o $\text{pH} = 2{,}0$ (w $25\ ^\circ\text{C}$, zakładając addytywność objętości)?'
steps:
  - label: 'Krok 1 – Stężenia molowe obu roztworów i stężenie końcowe'
    eq: 'c_1(\text{H}^+) = 10^{-1} = 0{,}10\ \frac{\text{mol}}{\text{dm}^3}, \qquad \text{pOH}_2 = 14 - 13 = 1 \implies c_2(\text{OH}^-) = 0{,}10\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Roztwór końcowy ma $\text{pH} = 2{,}0 < 7$, więc w nadmiarze pozostaną jony $\text{H}^+$ o stężeniu $10^{-2} = 0{,}010\ \text{mol/dm}^3$'
  - label: 'Krok 2 – Równanie bilansu jonów w mieszaninie'
    eq: '[\text{H}^+]_{\text{końc}} = \frac{c_1 V_1 - c_2 V_2}{V_1 + V_2} = \frac{0{,}10\,V_1 - 0{,}10\,V_2}{V_1 + V_2} = 0{,}010'
    op: 'Mnożymy obie strony przez $100(V_1 + V_2)$ i porządkujemy wyrazy'
  - eq: '10\,V_1 - 10\,V_2 = V_1 + V_2 \implies 9\,V_1 = 11\,V_2'
    op: 'Wyznaczamy stosunek objętości $V_1 : V_2$'
  - eq: '\frac{V_1}{V_2} = \frac{11}{9}'
final: 'V_1 : V_2 = 11 : 9'
result: 'Sprawdzenie dla $V_1 = 11\ \text{dm}^3$ i $V_2 = 9\ \text{dm}^3$: $n_{\text{H}^+,\text{nadm}} = 1{,}1 - 0{,}9 = 0{,}2\ \text{mol}$, $V_{\text{całk}} = 20\ \text{dm}^3$, $[\text{H}^+] = \frac{0{,}2}{20} = 0{,}01\ \text{mol/dm}^3 \Rightarrow \text{pH} = 2{,}0$.'
```

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – mieszanie HCl z Ba(OH)₂ (uwaga na stechiometrię!)'
prompt: 'Zmieszano $100\ \text{cm}^3$ wodnego roztworu $\text{HCl}$ o stężeniu $0{,}060\ \text{mol/dm}^3$ ze $100\ \text{cm}^3$ roztworu $\text{Ba(OH)}_2$ o stężeniu $0{,}020\ \text{mol/dm}^3$ (w $25\ ^\circ\text{C}$, addytywność objętości). Oblicz pH otrzymanego roztworu.'
hint: 'Pamiętaj, że $1\ \text{mol}$ $\text{Ba(OH)}_2$ dostarcza aż $2\ \text{moli}$ jonów $\text{OH}^-$!'
idea: 'Oblicz osobno $n_{\text{H}^+}$ i $n_{\text{OH}^-}$, wyznacz nadmiar i podziel przez łączną objętość $0{,}200\ \text{dm}^3$.'
steps:
  - eq: 'n_{\text{H}^+} = 0{,}100\ \text{dm}^3 \cdot 0{,}060\ \frac{\text{mol}}{\text{dm}^3} = 0{,}0060\ \text{mol}'
    op: 'Obliczamy liczbę moli $\text{OH}^-$ z uwzględnieniem współczynnika $2$'
  - eq: 'n_{\text{OH}^-} = 2 \cdot 0{,}100\ \text{dm}^3 \cdot 0{,}020\ \frac{\text{mol}}{\text{dm}^3} = 0{,}0040\ \text{mol}'
    op: 'W nadmiarze pozostają jony $\text{H}^+$'
  - eq: 'n_{\text{H}^+,\text{nadm}} = 0{,}0060 - 0{,}0040 = 0{,}0020\ \text{mol}, \qquad V_{\text{całk}} = 0{,}200\ \text{dm}^3'
    op: 'Obliczamy końcowe stężenie $\text{H}^+$ i pH'
  - eq: '[\text{H}^+] = \frac{0{,}0020\ \text{mol}}{0{,}200\ \text{dm}^3} = 0{,}010\ \frac{\text{mol}}{\text{dm}^3} = 10^{-2}\ \frac{\text{mol}}{\text{dm}^3} \implies \text{pH} = 2{,}0'
final: '\text{pH} = 2{,}0'
```

```reveal
title: 'Zadanie 2 – rozcieńczanie roztworu zasady sodowej'
prompt: 'Do $50\ \text{cm}^3$ roztworu $\text{NaOH}$ o $\text{pH} = 13{,}0$ dolano $450\ \text{cm}^3$ wody destylowanej (w $25\ ^\circ\text{C}$). Oblicz pH otrzymanego roztworu.'
hint: 'Najpierw oblicz całkowitą objętość po dolaniu wody ($50 + 450\ \text{cm}^3$) i sprawdź, ile razy roztwór został rozcieńczony.'
idea: 'Wyznacz $[\text{OH}^-]_1$ z pOH, podziel przez krotność rozcieńczenia ($10$) i przelicz z powrotem na pH.'
steps:
  - eq: 'V_2 = 50\ \text{cm}^3 + 450\ \text{cm}^3 = 500\ \text{cm}^3 = 10 \cdot V_1'
    op: 'Obliczamy początkowe i końcowe stężenie jonów $\text{OH}^-$'
  - eq: '\text{pOH}_1 = 14 - 13 = 1 \implies [\text{OH}^-]_1 = 0{,}10\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Po $10$-krotnym rozcieńczeniu stężenie spada $10$-krotnie'
  - eq: '[\text{OH}^-]_2 = \frac{0{,}10}{10} = 0{,}010 = 10^{-2}\ \frac{\text{mol}}{\text{dm}^3} \implies \text{pOH}_2 = 2{,}0 \implies \text{pH}_2 = 12{,}0'
final: '\text{pH}_2 = 12{,}0'
result: 'Dziesięciokrotne rozcieńczenie mocnej zasady obniżyło pH dokładnie o $1$ jednostkę (w kierunku $\text{pH} = 7$).'
```

```reveal
title: 'Zadanie 3 – odczyn po stechiometrycznym zmieszaniu kwasu i zasady'
prompt: 'Zmieszano w stosunku molowym $1 : 1$ wodne roztwory: a) $\text{CH}_3\text{COOH} + \text{NaOH}$, b) $\text{HCl} + \text{NH}_3\text{(aq)}$, c) $\text{HNO}_3 + \text{KOH}$. Określ odczyn każdego otrzymanego roztworu, krótko go uzasadnij (jaką sól otrzymano?) oraz podaj barwę fenoloftaleiny.'
hint: 'W stosunku stechiometrycznym w roztworze zostaje wyłącznie roztwór powstającej soli – o odczynie decyduje jej hydroliza!'
answer: |
  - **a) $\text{CH}_3\text{COOH} + \text{NaOH} \rightarrow \text{CH}_3\text{COONa} + \text{H}_2\text{O}$:** powstaje octan sodu (sól słabego kwasu i mocnej zasady), który ulega hydrolizie anionowej ($\text{CH}_3\text{COO}^- + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COOH} + \text{OH}^-$) $\Rightarrow$ odczyn **zasadowy**, fenoloftaleina **malinowa**.
  - **b) $\text{HCl} + \text{NH}_3\text{(aq)} \rightarrow \text{NH}_4\text{Cl}$:** powstaje chlorek amonu (sól mocnego kwasu i słabej zasady), który ulega hydrolizie kationowej ($\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_3 + \text{H}_3\text{O}^+$) $\Rightarrow$ odczyn **kwasowy**, fenoloftaleina **bezbarwna**.
  - **c) $\text{HNO}_3 + \text{KOH} \rightarrow \text{KNO}_3 + \text{H}_2\text{O}$:** powstaje azotan(V) potasu (sól mocnego kwasu i mocnej zasady), nieulegający hydrolizie $\Rightarrow$ odczyn **obojętny** ($\text{pH} = 7$), fenoloftaleina **bezbarwna**.
```

```match
title: Połącz roztwór (w 25 °C) z jego pH i barwą wskaźnika
task: Dopasuj każdy roztwór po lewej do właściwego opisu po prawej.
pairs:
  - left: '$0{,}010\ \text{mol/dm}^3\ \text{HCl}$'
    right: '$\text{pH} = 2{,}0$, oranż metylowy czerwony'
  - left: '$0{,}0050\ \text{mol/dm}^3\ \text{Ba(OH)}_2$'
    right: '$\text{pH} = 12{,}0$, fenoloftaleina malinowa'
  - left: '$0{,}0010\ \text{mol/dm}^3\ \text{NaOH}$'
    right: '$\text{pH} = 11{,}0$, papierek uniwersalny niebieski'
  - left: 'Czysta woda destylowana'
    right: '$\text{pH} = 7{,}0$, oranż metylowy żółty, fenoloftaleina bezbarwna'
  - left: '$0{,}0050\ \text{mol/dm}^3\ \text{H}_2\text{SO}_4$ (dysocjacja całkowita)'
    right: '$\text{pH} = 2{,}0$, fenoloftaleina bezbarwna'
```

## Sprawdź się

```quiz
title: Sprawdź się – iloczyn jonowy wody i obliczenia pH
questions:
  - question: 'Ile wynosi stężenie molowe jonów $\text{OH}^-$ w wodnym roztworze o $\text{pH} = 4{,}0$ w temperaturze $25\ ^\circ\text{C}$?'
    options:
      - text: '$1{,}0 \cdot 10^{-10}\ \text{mol/dm}^3$'
        correct: true
      - text: '$1{,}0 \cdot 10^{-4}\ \text{mol/dm}^3$'
        feedback: 'To stężenie jonów $\text{H}_3\text{O}^+$, a nie $\text{OH}^-$.'
      - text: '$1{,}0 \cdot 10^{-7}\ \text{mol/dm}^3$'
        feedback: 'Stężenie $10^{-7}\ \text{mol/dm}^3$ dotyczy tylko roztworu obojętnego ($\text{pH} = 7$).'
      - text: '$1{,}0 \cdot 10^{-14}\ \text{mol/dm}^3$'
        feedback: '$10^{-14}$ to iloczyn obu stężeń ($K_w$), a nie samo stężenie $[\text{OH}^-]$.'
    explanation: 'Skoro $\text{pH} = 4{,}0$, to $\text{pOH} = 14{,}0 - 4{,}0 = 10{,}0$, zatem $[\text{OH}^-] = 10^{-10}\ \text{mol/dm}^3$ (sprawdzenie: $10^{-4} \cdot 10^{-10} = 10^{-14}$).'

  - question: 'W temperaturze $60\ ^\circ\text{C}$ iloczyn jonowy wody wynosi $K_w = 1{,}0 \cdot 10^{-13}$. Jakie pH i jaki odczyn ma czysta woda w tej temperaturze?'
    options:
      - text: '$\text{pH} = 6{,}5$, odczyn obojętny'
        correct: true
      - text: '$\text{pH} = 6{,}5$, odczyn kwasowy'
        feedback: 'O odczynie obojętnym decyduje równość $[\text{H}_3\text{O}^+] = [\text{OH}^-]$, która w czystej wodzie zachodzi w każdej temperaturze!'
      - text: '$\text{pH} = 7{,}0$, odczyn obojętny'
        feedback: '$\text{pH} = 7{,}0$ dla czystej wody obowiązuje tylko w $25\ ^\circ\text{C}$, gdy $K_w = 10^{-14}$.'
      - text: '$\text{pH} = 7{,}5$, odczyn zasadowy'
        feedback: 'Skoro $K_w$ wzrosło do $10^{-13}$, stężenie $\text{H}_3\text{O}^+$ wzrosło do $10^{-6{,}5}$, czyli pH spadło poniżej $7$.'
    explanation: 'W czystej wodzie $[\text{H}_3\text{O}^+] = [\text{OH}^-] = \sqrt{10^{-13}} = 10^{-6{,}5}\ \text{mol/dm}^3$, więc $\text{pH} = 6{,}5$, a odczyn pozostaje dokładnie obojętny.'

  - question: 'Ile razy trzeba rozcieńczyć wodą roztwór słabego kwasu octowego (spełniający warunek $c_0 / K_a \ge 400$), aby jego pH wzrosło dokładnie o $1$ jednostkę?'
    options:
      - text: '$100$ razy'
        correct: true
      - text: '$10$ razy'
        feedback: '$10$-krotne rozcieńczenie zwiększa pH o $1$ dla mocnego kwasu; dla słabego kwasu jednocześnie rośnie stopień dysocjacji $\alpha$!'
      - text: '$2$ razy'
        feedback: 'Skala pH jest logarytmiczna – wzrost pH o $1$ wymaga $10$-krotnego spadku $[\text{H}^+]$.'
      - text: '$1000$ razy'
        feedback: '$1000$-krotne rozcieńczenie słabego kwasu zmniejszy $[\text{H}^+]$ o czynnik $\sqrt{1000} \approx 31{,}6$, czyli podniesie pH o $1{,}5$.'
    explanation: 'Ze wzoru $[\text{H}^+] \approx \sqrt{K_a \cdot c_0}$: aby $[\text{H}^+]$ zmalało $10$-krotnie ($\Delta \text{pH} = +1$), stężenie $c_0$ musi zmaleć $10^2 = 100$-krotnie.'

  - question: 'Do kolby zawierającej $100\ \text{cm}^3$ roztworu $\text{HCl}$ o stężeniu $0{,}10\ \text{mol/dm}^3$ dodano $100\ \text{cm}^3$ roztworu $\text{NaOH}$ o stężeniu $0{,}080\ \text{mol/dm}^3$. Jakie jest pH otrzymanej mieszaniny w $25\ ^\circ\text{C}$?'
    options:
      - text: '$\text{pH} = 2{,}0$'
        correct: true
      - text: '$\text{pH} = 1{,}7$'
        feedback: 'Pamiętaj o podzieleniu nadmiaru moli przez całkowitą objętość $0{,}200\ \text{dm}^3$, a nie $0{,}100\ \text{dm}^3$!'
      - text: '$\text{pH} = 12{,}0$'
        feedback: 'W nadmiarze pozostał kwas ($0{,}010 > 0{,}0080\ \text{mol}$), więc odczyn jest kwasowy ($\text{pH} < 7$).'
      - text: '$\text{pH} = 7{,}0$'
        feedback: 'Liczby moli kwasu i zasady nie są sobie równe – pozostaje nadmiar $\text{H}^+$.'
    explanation: '$n_{\text{H}^+} = 0{,}010\ \text{mol}$, $n_{\text{OH}^-} = 0{,}0080\ \text{mol}$. Nadmiar $\text{H}^+$ to $0{,}0020\ \text{mol}$ w $V_{\text{całk}} = 0{,}200\ \text{dm}^3$, więc $[\text{H}^+] = 0{,}010 = 10^{-2}\ \text{mol/dm}^3 \Rightarrow \text{pH} = 2{,}0$.'

  - question: 'W pewnym bezbarwnym roztworze wodnym oranż metylowy zabarwił się na **żółto**, a fenoloftaleina pozostała **bezbarwna**. Co można na tej podstawie wywnioskować o pH tego roztworu?'
    options:
      - text: 'Roztwór może mieć odczyn słabo kwasowy, obojętny lub bardzo słabo zasadowy (w przybliżeniu $4{,}4 < \text{pH} < 8{,}3$)'
        correct: true
      - text: 'Roztwór na pewno ma $\text{pH} = 7{,}0$'
        feedback: 'Oranż metylowy jest żółty już powyżej $\text{pH} \approx 4{,}4$, a fenoloftaleina bezbarwna aż do $\text{pH} \approx 8{,}3$, więc sam ten wynik nie przesądza o dokładnym $\text{pH} = 7$.'
      - text: 'Roztwór jest silnym kwasem o $\text{pH} < 3$'
        feedback: 'W silnym kwasie oranż metylowy byłby czerwony.'
      - text: 'Roztwór jest silną zasadą o $\text{pH} > 11$'
        feedback: 'W silnej zasadzie fenoloftaleina zabarwiłaby się na malinowo.'
    explanation: 'Żółty oranż metylowy wyklucza silnie kwasowe środowisko ($\text{pH} > 4{,}4$), a bezbarwna fenoloftaleina wyklucza wyraźnie zasadowe środowisko ($\text{pH} < 8{,}3$).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - **Iloczyn jonowy wody** w $25\ ^\circ\text{C}$ wynosi $K_w = [\text{H}_3\text{O}^+][\text{OH}^-] = 1{,}0 \cdot 10^{-14}$ ($\text{p}K_w = 14$), skąd wynika fundamentalna relacja **$\text{pH} + \text{pOH} = 14$**; ze wzrostem temperatury $K_w$ rośnie, ale czysta woda pozostaje obojętna ($[\text{H}_3\text{O}^+] = [\text{OH}^-]$).
  - Dla mocnych elektrolitów uwzględniamy stechiometrię dysocjacji (np. $[\text{OH}^-] = 2c$ dla $\text{Ba(OH)}_2$), a dla słabych korzystamy z prawa Ostwalda ($[\text{H}^+] \approx \sqrt{K_a c_0}$ gdy $c_0/K_a \ge 400$).
  - Przy rozcieńczaniu $10$-krotnym pH mocnego kwasu rośnie o $1$ (mocnej zasady maleje o $1$), natomiast dla słabego kwasu wzrost pH o $1$ wymaga aż **$100$-krotnego** rozcieńczenia.
  - Obliczając **pH po zmieszaniu kwasu z zasadą**, zawsze liczymy mole jonów $\text{H}^+$ i $\text{OH}^-$, wyznaczamy nadmiar po reakcji $1 : 1$, dzielimy go przez **łączną objętość $V_1 + V_2$**, a przy ilościach stechiometrycznych ze słabym reagentem uwzględniamy hydrolizę powstałej soli.
```
