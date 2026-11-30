---
title: 'Co to jest procent? 100%, 50%, 25%, 10% i 1%'
requirements: ["kl4-6.1.33"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, że procent oznacza jedną setną część całości,
  - powiążesz 100%, 50%, 25%, 10% i 1% z ułamkami zwykłymi oraz dziesiętnymi,
  - zobrazujesz wybrane procenty na siatce 10 na 10 oraz na pasku i osi liczbowej,
  - rozpoznasz, od jakiej całości liczony jest procent w codziennych sytuacjach.
keywords: [procent, setna część, siatka 10 na 10, ułamek zwykły, ułamek dziesiętny, całość, połowa, ćwierć]
---

## Znak %, który spotykasz codziennie

Spójrz na ekran telefonu: ikona baterii pokazuje **50%**. W kuchni stoi karton z napisem **„100% soku z jabłek”**, a na wystawie sklepu sportowego wisi baner **„Obniżka −25%”**. Na paczce płatków śniadaniowych producent dopisał **„10% gratis”**.

Znak **%** towarzyszy Ci niemal na każdym kroku. Co on właściwie oznacza? Słowo **procent** pochodzi z łaciny (*pro centum*) i znaczy dosłownie **„na sto”**.

```callout
kind: definicja
title: Czym jest procent?
text: |-
  **Jeden procent ($1\%$)** to dokładnie **jedna setna część całości**:

  $$
  1\% = \frac{1}{100} = 0{,}01
  $$

  Gdy mówimy, że coś stanowi $25\%$ całości, mamy na myśli $25$ części ze $100$ jednakowych części tej całości.
```

## Wyobraź sobie siatkę 10 na 10

```scene
model: matematyka/setka-procentow
title: Siatka 10 na 10 – jedna kratka to 1%
caption: Przesuń suwak albo kliknij kratkę. Grube linie dzielą całość na równe części, a pod siatką ten sam obszar zapisany na trzy sposoby.
height: 440
controls:
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 25, unit: "%" }
  - { id: czesci, label: Pokaż równe części, type: toggle, value: true }
steps:
  - title: 100% to całość
    text: 'Zamalowany jest cały kwadrat – $100$ kratek ze $100$. To **całość**: $100\% = \frac{100}{100} = 1$.'
    focus: siatka
    state: { p: 100, czesci: true }
  - title: Jedna kratka to 1%
    text: 'Teraz zamalowana jest tylko **jedna** kratka ze $100$. To jedna setna całości: $1\% = \frac{1}{100} = 0{,}01$.'
    focus: kratka
    state: { p: 1, czesci: true }
  - title: 10% to jeden wiersz
    text: 'Dziesięć kratek to pełny wiersz. Grube linie pokazują, że w kwadracie mieści się $10$ takich wierszy: $10\% = \frac{1}{10} = 0{,}1$.'
    focus: czesci
    state: { p: 10, czesci: true }
  - title: 50% to połowa
    text: 'Pięć wierszy to górna połowa kwadratu. Jedna gruba linia dzieli całość na $2$ równe części: $50\% = \frac{1}{2} = 0{,}5$.'
    focus: zamalowane
    state: { p: 50, czesci: true }
  - title: 25% to ćwiartka
    text: 'Kwadrat $5 \times 5$ w rogu. Całość mieści cztery takie ćwiartki: $25\% = \frac{25}{100} = \frac{1}{4} = 0{,}25$.'
    focus: zapis
    state: { p: 25, czesci: true }
  - title: Twoja kolej
    text: 'Ustaw suwakiem $75\%$, a potem $20\%$. Na ile równych części dzieli się wtedy kwadrat i ile z nich jest zamalowanych?'
    state: { p: 75, czesci: true }
parts:
  - id: siatka
    name: Całość – 100 kratek
    text: 'Cały kwadrat to **całość**, czyli $100\%$. Ma $10$ wierszy po $10$ jednakowych kratek.'
  - id: kratka
    name: Jedna kratka = 1%
    text: 'Jedna kratka to jedna setna całości: $1\% = \frac{1}{100} = 0{,}01$. Tyle co $1$ grosz w złotówce.'
  - id: zamalowane
    name: Zamalowana część
    text: 'Ile kratek zamalowano, tyle procent całości. Kliknij dowolną kratkę – suwak przesunie się sam.'
  - id: czesci
    name: Równe części
    text: 'Grube linie dzielą całość na tyle równych części, ile ma mianownik skróconego ułamka: $50\%$ – na $2$, $25\%$ – na $4$, $10\%$ – na $10$.'
  - id: zapis
    name: Trzy zapisy
    text: 'Ten sam obszar jako procent, ułamek zwykły i ułamek dziesiętny, np. $25\% = \frac{25}{100} = \frac{1}{4} = 0{,}25$.'
```

Najlepszy sposób, żeby poczuć procenty bez uczenia się tabelek na pamięć, to duży kwadrat podzielony na **10 wierszy po 10 małych kratek**. Taka siatka ma łącznie dokładnie $10 \cdot 10 = 100$ jednakowych kratek. Cały kwadrat to nasza **całość**, a każda pojedyncza kratka to dokładnie **$1\%$**.

Przejdź krok po kroku przez pięć najważniejszych procentów, które warto widzieć oczami wyobraźni od razu!

```steps
title: Pięć najważniejszych procentów na siatce 10 na 10
steps:
  - icon: '🟩'
    title: '100% to całość'
    text: 'Zamalowujemy wszystkie **100 kratek ze 100**. Mamy cały kwadrat: $100\% = \frac{100}{100} = 1$. Bateria naładowana w $100\%$ jest pełna, a sok $100\%$ nie ma żadnych dolewek wody.'
  - icon: '🌗'
    title: '50% to dokładnie połowa'
    text: 'Zamalowujemy **50 kratek ze 100** (czyli 5 pełnych wierszy z 10), czyli $\frac{50}{100}$. Po skróceniu ułamka dostajemy dokładnie połowę: $50\% = \frac{1}{2}$ (czyli $0{,}5$). Żeby policzyć $50\%$ czegoś, wystarczy podzielić przez $2$.'
  - icon: '🧩'
    title: '25% to jedna czwarta (ćwierć)'
    text: 'Zamalowujemy **25 kratek ze 100** (na przykład kwadrat $5 \times 5$ w rogu siatki), czyli $\frac{25}{100}$. Cała siatka mieści dokładnie cztery takie kwadraty! Stąd $25\% = \frac{1}{4}$ (czyli $0{,}25$). To połowa z połowy, czyli dzielenie przez $4$.'
  - icon: '📏'
    title: '10% to jedna dziesiąta'
    text: 'Zamalowujemy jeden pełny pasek, czyli **10 kratek ze 100** ($\frac{10}{100}$). W całej siatce jest 10 takich pasków, więc $10\% = \frac{1}{10}$ (czyli $0{,}1$). Żeby policzyć $10\%$, wystarczy podzielić przez $10$.'
  - icon: '🔹'
    title: '1% to jedna setna'
    text: 'Zamalowujemy zaledwie **1 pojedynczą kratkę ze 100**: $1\% = \frac{1}{100} = 0{,}01$. Tyle wynosi dokładnie 1 grosz w stosunku do 1 złotówki, bo $1\text{ zł} = 100\text{ gr}$!'
done: Widzę wszystkie pięć procentów!
```

## Procenty, ułamki zwykłe i dziesiętne – trzy zapisy tej samej części

```scene
model: matematyka/setka-procentow
title: Procent, ułamek zwykły i ułamek dziesiętny
caption: Ustaw dowolny procent – pod siatką od razu widać ułamek o mianowniku 100, ułamek skrócony i ułamek dziesiętny.
height: 440
controls:
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 25, unit: "%" }
  - { id: czesci, label: Pokaż równe części, type: toggle, value: true }
steps:
  - title: 37% – wiersz po wierszu
    text: 'Trzy pełne wiersze i jeszcze $7$ kratek: $37\% = \frac{37}{100} = 0{,}37$. Tego ułamka nie da się skrócić.'
    focus: zapis
    state: { p: 37, czesci: true }
  - title: 5% to pół wiersza
    text: 'Pięć kratek to połowa wiersza: $5\% = \frac{5}{100} = \frac{1}{20} = 0{,}05$. Uwaga: $0{,}5$ to aż pięć wierszy, czyli $50\%$!'
    focus: zamalowane
    state: { p: 5, czesci: true }
  - title: 20% to dwa wiersze
    text: 'Dwa wiersze to jedna z $5$ równych części kwadratu: $20\% = \frac{1}{5} = 0{,}2$.'
    focus: czesci
    state: { p: 20, czesci: true }
  - title: 75% to trzy ćwiartki
    text: 'Trzy ćwiartki po $25$ kratek: $75\% = \frac{3}{4} = 0{,}75$. Wolna została jedna ćwiartka, czyli $25\%$.'
    focus: zapis
    state: { p: 75, czesci: true }
parts:
  - id: siatka
    name: Całość – 100 kratek
    text: 'Cały kwadrat to **całość**, czyli $100\%$. Ma $10$ wierszy po $10$ jednakowych kratek.'
  - id: kratka
    name: Jedna kratka = 1%
    text: 'Jedna kratka to jedna setna całości: $1\% = \frac{1}{100} = 0{,}01$. Tyle co $1$ grosz w złotówce.'
  - id: zamalowane
    name: Zamalowana część
    text: 'Ile kratek zamalowano, tyle procent całości. Kliknij dowolną kratkę – suwak przesunie się sam.'
  - id: czesci
    name: Równe części
    text: 'Grube linie dzielą całość na tyle równych części, ile ma mianownik skróconego ułamka: $50\%$ – na $2$, $25\%$ – na $4$, $10\%$ – na $10$.'
  - id: zapis
    name: Trzy zapisy
    text: 'Ten sam obszar jako procent, ułamek zwykły i ułamek dziesiętny, np. $25\% = \frac{25}{100} = \frac{1}{4} = 0{,}25$.'
```

Procent nie jest żadnym nowym gatunkiem liczby. To po prostu inny, wygodny w codziennym życiu sposób zapisu ułamka o mianowniku $100$. Spójrz na tabelę – zobaczysz też dwa dodatkowe procenty ($20\%$ i $75\%$), które naturalnie wynikają z naszej podstawowej piątki!

| procent | ile kratek ze 100 | ułamek zwykły | ułamek dziesiętny | jak policzyć w głowie |
|---:|---:|---:|---:|---|
| $100\%$ | $100$ | $1$ | $1$ | całość |
| $50\%$ | $50$ | $\frac{1}{2}$ | $0{,}5$ | podziel przez $2$ |
| $25\%$ | $25$ | $\frac{1}{4}$ | $0{,}25$ | podziel przez $4$ |
| $75\%$ | $75$ | $\frac{3}{4}$ | $0{,}75$ | trzy ćwiartki ($3 \cdot 25\%$) |
| $20\%$ | $20$ | $\frac{1}{5}$ | $0{,}2$ | podziel przez $5$ (albo $2 \cdot 10\%$) |
| $10\%$ | $10$ | $\frac{1}{10}$ | $0{,}1$ | podziel przez $10$ |
| $1\%$ | $1$ | $\frac{1}{100}$ | $0{,}01$ | podziel przez $100$ |

```callout
kind: zapamietaj
title: Błyskawiczna zamiana między procentem a ułamkiem
text: |-
  Znak **%** działa jak skrót od „podziel przez $100$” (przesuń przecinek o **dwa miejsca w lewo**):
  - $37\%$ to $\frac{37}{100}$, czyli $0{,}37$,
  - $5\%$ to $\frac{5}{100}$, czyli $0{,}05$ (uważaj: $0{,}5$ to $50\%$, nie $5\%$!),
  - w drugą stronę, aby zamienić ułamek na procenty, rozszerz mianownik do $100$ – np. ułamek $\frac{3}{5}$ po rozszerzeniu przez $20$ daje $\frac{60}{100}$, czyli $60\%$.
```

```derivation
title: 'Zamiana procentów i ułamków krok po kroku'
intro: 'Zobacz w obie strony, jak przechodzić między procentem a ułamkiem zwykłym i dziesiętnym.'
steps:
  - label: 'Przykład a) – Zamiana $25\%$ na ułamek nieskracalny'
    eq: '25\% = \frac{25}{100}'
    op: 'Skracamy licznik i mianownik przez $25$'
    why: 'Znak procentu zamieniliśmy na mianownik $100$, a teraz doprowadzamy ułamek do najprostszej postaci.'
  - eq: '\frac{25 : 25}{100 : 25} = \frac{1}{4}'
    note: 'W postaci dziesiętnej $\frac{25}{100} = 0{,}25$ (przecinek o $2$ miejsca w lewo).'
  - label: 'Przykład b) – Zamiana ułamka $\frac{3}{5}$ na procenty'
    eq: '\frac{3}{5}'
    op: 'Rozszerzamy ułamek przez $20$, aby uzyskać mianownik $100$'
    why: 'Ponieważ $5 \cdot 20 = 100$, po pomnożeniu licznika i mianownika przez $20$ od razu dostaniemy setne części.'
  - eq: '\frac{3 \cdot 20}{5 \cdot 20} = \frac{60}{100}'
    op: 'Zapisujemy setne części za pomocą znaku procentu'
    why: 'Sześćdziesiąt setnych to dokładnie $60\%$.'
  - eq: '60\%'
result: 'Ten sam ułamek można zapisać na trzy sposoby: $25\% = \frac{1}{4} = 0{,}25$, a $\frac{3}{5} = 60\%$.'
```

Sprawdź teraz swoje wyczucie procentów na interaktywnych paskach i osi liczbowej!

```fraction
title: Pokaż 25% na pasku ćwiartek
task: 'Pasek podzielono na 4 równe części. Zamaluj dokładnie 25% całego paska.'
denominator: 4
lockDenominator: true
shape: bar
target:
  numerator: 1
  denominator: 4
```

```fraction
title: Pokaż 30% na pasku dziesiątek
task: 'Pasek podzielono na 10 równych części (każda część to 10%). Zamaluj dokładnie 30% paska.'
denominator: 10
lockDenominator: true
shape: bar
target:
  numerator: 3
  denominator: 10
```

```numberline
title: Gdzie na osi leży 75%?
task: 'Odcinek od 0 do 1 podzielono na 4 równe części. Zaznacz punkt odpowiadający 75% całości.'
min: 0
max: 1
subdivisions: 4
target: 0.75
tolerance: 0.02
```

## Uwaga na pułapkę: procent Z CZEGO?

Wyobraź sobie taką scenę: Maja kupiła małą pizzę ważącą $400\text{ g}$ i zjadła jej **$50\%$**. Kacper zamówił wielką pizzę rodzinną o masie $800\text{ g}$ i też zjadł **$50\%$**. Czy Maja i Kacper zjedli tyle samo pizzy?

Oczywiście, że nie! Połowa małej pizzy to $200\text{ g}$, a połowa wielkiej pizzy to aż $400\text{ g}$ – dwa razy więcej!

```callout
kind: uwaga
title: Procent zawsze odnosi się do konkretnej całości!
text: |-
  Samo zdanie „to było $50\%$ pizzy” jeszcze nie mówi, ile to gramów, dopóki nie wiadomo, **z jakiej całości** ten procent jest liczony.

  Tak samo $25\%$ z $40\text{ zł}$ to $10\text{ zł}$, ale $25\%$ ze $100\text{ zł}$ to już $25\text{ zł}$. Zanim porównasz dwa procenty, zawsze sprawdź, czy dotyczą tej samej całości!
```

```callout
kind: ciekawostka
title: Czy istnieje więcej niż 100%?
text: |-
  To zależy od sytuacji! Nie da się naładować baterii do $120\%$ ani sprawić, żeby $110\%$ uczniów klasy pojechało na wycieczkę – bo część całości nie przekroczy samej całości.

  Ale gdy porównujemy **zmianę** albo dwie różne wielkości, procent większy od $100\%$ ma pełny sens! Jeśli roślina miała $20\text{ cm}$ wysokości, a po miesiącu ma $40\text{ cm}$, to jej wysokość wynosi $200\%$ początkowej (urosła o $100\%$, czyli podwoiła się).
```

## Poćwicz w praktyce

```match
title: Połącz procent z właściwym ułamkiem lub opisem
pairs:
  - { left: '$100\%$', right: 'całość ($1$)' }
  - { left: '$50\%$', right: 'połowa ($\frac{1}{2} = 0{,}5$)' }
  - { left: '$25\%$', right: 'ćwierć ($\frac{1}{4} = 0{,}25$)' }
  - { left: '$10\%$', right: 'jedna dziesiąta ($\frac{1}{10} = 0{,}1$)' }
  - { left: '$1\%$', right: 'jedna setna ($\frac{1}{100} = 0{,}01$)' }
  - { left: '$75\%$', right: 'trzy czwarte ($\frac{3}{4} = 0{,}75$)' }
```

```order
task: 'Ułóż poniższe części tej samej całości od najmniejszej do największej.'
items: ['1%', '10%', '1/5', '25%', '50%', '3/4', '100%']
```

```reveal
title: Zadanie 1 – naładowanie baterii Mai
prompt: 'Telefon Mai ma baterię, która przy pełnym naładowaniu (100%) wystarcza na 20 godzin słuchania audiobooków. Na ile godzin wystarczy bateria, gdy wskaźnik pokazuje: a) 50%, b) 25%, c) 10%?'
hint: 'Zamień każdy procent na prosty ułamek całości: połowę, ćwierć i jedną dziesiątą z 20 godzin.'
steps:
  - label: 'Podpunkt a) – $50\%$ to dokładnie połowa całości'
    eq: '20 : 2 = 10'
    note: 'Dzielimy pełny czas pracy baterii przez $2$.'
  - label: 'Podpunkt b) – $25\%$ to jedna czwarta (ćwierć) całości'
    eq: '20 : 4 = 5'
    note: 'Dzielimy pełny czas pracy baterii przez $4$.'
  - label: 'Podpunkt c) – $10\%$ to jedna dziesiąta całości'
    eq: '20 : 10 = 2'
    note: 'Dzielimy pełny czas pracy baterii przez $10$.'
result: 'Bateria wystarczy na: a) **$10$ godzin**, b) **$5$ godzin**, c) **$2$ godziny**.'
```

```reveal
title: Zadanie 2 – czekolada i siatka kratek
prompt: 'Tabliczka czekolady ma 20 jednakowych kostek. Pola zjadła 5 kostek, a resztę schowała na później. Jaki procent tabliczki zjadła Pola, a jaki procent został w opakowaniu?'
hint: 'Najpierw zapisz zjedzoną część jako ułamek $\frac{5}{20}$, skróć go lub rozszerz do mianownika 100.'
steps:
  - label: 'Krok 1 – Zapisujemy zjedzoną część jako ułamek'
    eq: '\frac{5}{20}'
    op: 'Rozszerzamy ułamek przez $5$, aby uzyskać mianownik $100$'
    why: 'Procent oznacza liczbę setnych części, więc mianownik $100$ od razu pokaże wynik w procentach (można też skrócić $\frac{5}{20}$ przez $5$ do ćwiartki $\frac{1}{4}$).'
  - eq: '\frac{5 \cdot 5}{20 \cdot 5} = \frac{25}{100}'
    op: 'Zapisujemy setne części jako procent'
    why: 'Dwadzieścia pięć setnych całości to dokładnie $25\%$.'
  - eq: '25\%'
    op: 'Odejmujemy zjedzoną część od całej tabliczki ($100\%$)'
    why: 'Cała tabliczka to $100\%$, więc różnica pokaże, jaki procent został w opakowaniu.'
  - label: 'Krok 2 – Część pozostała w opakowaniu'
    eq: '100\% - 25\% = 75\%'
    note: 'To dokładnie $20 - 5 = 15$ kostek czekolady.'
result: 'Pola zjadła **$25\%$** tabliczki, a w opakowaniu zostało **$75\%$**.'
```

```reveal
title: Zadanie 3 – 1 grosz i 1 metr
prompt: 'Odpowiedz w procentach: a) jakim procentem 1 złotówki jest 7 groszy? b) jakim procentem 1 metra jest 50 centymetrów? c) jakim procentem 1 godziny jest kwadrans (15 minut)?'
hint: 'Przypomnij sobie, ile groszy ma złotówka, ile centymetrów ma metr i jaką częścią godziny jest 15 minut.'
steps:
  - label: 'Podpunkt a) – $7$ groszy jako część $1$ złotówki'
    text: 'Jedna złotówka ma $100$ groszy ($1\text{ zł} = 100\text{ gr}$):'
    eq: '7\text{ gr} = \frac{7}{100}\text{ zł}'
    op: 'Zapisujemy setne części za pomocą znaku procentu'
    why: 'Mianownik wynosi już $100$, więc licznik od razu wskazuje liczbę procentów.'
  - eq: '7\%'
  - label: 'Podpunkt b) – $50\text{ cm}$ jako część $1$ metra'
    text: 'Jeden metr ma $100$ centymetrów ($1\text{ m} = 100\text{ cm}$):'
    eq: '50\text{ cm} = \frac{50}{100}\text{ m}'
    op: 'Zapisujemy setne części jako procent'
    why: 'Pięćdziesiąt setnych to dokładnie połowa, czyli $50\%$.'
  - eq: '50\%'
  - label: 'Podpunkt c) – $15$ minut jako część $1$ godziny'
    text: 'Jedna godzina ma $60$ minut, więc zapisujemy kwadrans jako ułamek godziny:'
    eq: '\frac{15}{60}'
    op: 'Skracamy ułamek przez $15$'
    why: 'W $60$ minutach mieszczą się dokładnie $4$ kwadranse po $15$ minut.'
  - eq: '\frac{1}{4}'
    op: 'Zamieniamy ćwierć na procenty'
    why: 'Jedna czwarta całości to $\frac{25}{100}$, czyli $25\%$.'
  - eq: '25\%'
result: 'a) **$7\%$** złotówki, b) **$50\%$** metra, c) **$25\%$** godziny.'
```

## Sprawdź się

```quiz
title: Rozumienie procentów
questions:
  - question: 'Który ułamek dziesiętny jest równy $5\%$?'
    options:
      - text: '$0{,}05$'
        correct: true
      - text: '$0{,}5$'
        feedback: 'Uważaj! $0{,}5$ to pięć dziesiątych, czyli $\frac{50}{100}$ – to aż $50\%$, dziesięć razy więcej niż $5\%$.'
      - text: '$5{,}0$'
      - text: '$0{,}005$'
    explanation: |
      Jeden procent to jedna setna ($0{,}01$), więc pięć procent zapisujemy jako pięć setnych:

      $$
      5\% = \frac{5}{100}
      $$

      W zapisie dziesiętnym pięć setnych to:

      $$
      \frac{5}{100} = 0{,}05
      $$
  - question: 'Na siatce 10 na 10 zamalowano 2 pełne wiersze i jeszcze 5 pojedynczych kratek. Jaki procent kwadratu zamalowano?'
    options:
      - text: '$25\%$'
        correct: true
      - text: '$7\%$'
        feedback: 'Każdy pełny wiersz ma 10 kratek, więc 2 wiersze to $20$ kratek, a nie $2$.'
      - text: '$15\%$'
      - text: '$52\%$'
    explanation: 'Dwa pełne wiersze to $20$ kratek. Razem z $5$ dodatkowymi kratkami mamy $25$ kratek ze $100$, czyli $25\%$.'
  - question: 'Która z poniższych wielkości jest równa dokładnie jednej czwartej litra?'
    options:
      - text: '$25\%$ litra'
        correct: true
      - text: '$4\%$ litra'
        feedback: 'Ułamek $\frac{1}{4}$ rozszerzamy przez $25$ do mianownika $100$: otrzymujemy $\frac{25}{100}$, czyli $25\%$.'
      - text: '$40\%$ litra'
      - text: '$14\%$ litra'
    explanation: |
      Rozszerzamy ułamek $\frac{1}{4}$ przez $25$, aby otrzymać mianownik $100$:

      $$
      \frac{1}{4} = \frac{25}{100}
      $$

      Ćwierć to zawsze dokładnie $25\%$:

      $$
      \frac{25}{100} = 25\%
      $$
  - question: 'Klasę V tworzy 20 uczniów. Na basen poszło $10\%$ klasy. Ilu uczniów poszło na basen?'
    options:
      - text: '2 uczniów'
        correct: true
      - text: '10 uczniów'
        feedback: '$10$ z $20$ uczniów to połowa, czyli $50\%$, a nie $10\%$!'
      - text: '5 uczniów'
      - text: '1 uczeń'
    explanation: '$10\%$ to jedna dziesiąta całości, więc $20 : 10 = 2$ uczniów.'
  - question: 'Kacper ma 80 zł, a Maja ma 120 zł. Oboje przeznaczyli po $50\%$ swoich pieniędzy na prezent dla mamy. Kto dołożył więcej?'
    options:
      - text: 'Maja, bo $50\%$ ze 120 zł to 60 zł, a $50\%$ z 80 zł to 40 zł'
        correct: true
      - text: 'Oboje dołożyli tyle samo, bo oboje dali po $50\%$'
        feedback: 'Ten sam procent różnych kwot daje różne kwoty! Sprawdź połowę z 80 zł i połowę ze 120 zł.'
      - text: 'Kacper, bo miał mniej pieniędzy'
      - text: 'Nie da się tego ustalić'
    explanation: 'Procent zawsze zależy od całości. Połowa z 80 zł to 40 zł, a połowa ze 120 zł to 60 zł, więc Maja dołożyła o 20 zł więcej.'
```

## Podsumowanie

- **Procent (`%`)** oznacza część ze stu: $1\% = \frac{1}{100} = 0{,}01$ (jedna kratka na siatce $10 \times 10$).
- Pięć bazowych procentów, które warto znać od ręki: **$100\% = 1$** (całość), **$50\% = \frac{1}{2}$** (połowa), **$25\% = \frac{1}{4}$** (ćwierć), **$10\% = \frac{1}{10}$** (jedna dziesiąta) oraz **$1\% = \frac{1}{100}$** (jedna setna).
- Aby zamienić procent na ułamek dziesiętny, dzielimy przez $100$ (np. $25\% = 0{,}25$, $5\% = 0{,}05$).
- Ten sam procent z dwóch różnych całości oznacza różne wielkości – zawsze zwracaj uwagę, **z czego** liczony jest procent.
